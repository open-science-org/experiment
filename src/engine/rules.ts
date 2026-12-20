// Pluggable rules: visibility (when proofs are published), allocation (how each round's compute is
// split) and policy (how an agent chooses what to attempt). Each is a registry; see docs/simulator.md.
import { Registry } from './registry.ts';
import type { Rng } from './rng.ts';

/** What a visibility rule can do when an agent proves a result nobody has published. */
export interface ProofContext {
  round: number;
  isTarget: boolean;
  /** Publish the result with every private result of the agent's it depends on. */
  publish: () => void;
  /** Publish it at a later round (if nobody has by then). */
  schedule: (round: number) => void;
  /** The agent's own publish rule (docs/simulator.md, section 2.5). */
  agentWouldPublish: () => boolean;
  /** A draw from the run's random stream: true with chance p. */
  chance: (p: number) => boolean;
}

export interface Visibility {
  onProof: (ctx: ProofContext) => void;
}

export const visibilities = new Registry<Record<string, unknown>, Visibility>('visibility');

visibilities.register('finished-only', {
  description: 'A result stays private until its author proves a target that depends on it',
  defaults: {},
  create: () => ({ onProof: (ctx) => { if (ctx.isTarget) ctx.publish(); } }),
});

// The harness's publishing 'used' (2026-12-18): a lemma is public once a solved target of its author rests on it.
// In the simulation this is the finished-only rule under another name (simulated agents do not see failed tries,
// the one thing the harness's 'used' setups share beyond traditional's); kept as its own name so configs say which.
visibilities.register('when-used', {
  description: 'A result is public once a target its author proves rests on it (the Lean and code runs\' publishing "used"); the same rule as finished-only',
  defaults: {},
  create: () => ({ onProof: (ctx) => { if (ctx.isTarget) ctx.publish(); } }),
});

visibilities.register('immediate', {
  description: 'A result is published as soon as it is proved',
  defaults: {},
  create: () => ({ onProof: (ctx) => ctx.publish() }),
});

visibilities.register<{ d: number }>('delayed', {
  description: 'A result is published d rounds after it is proved',
  defaults: { d: 1 },
  create: ({ d }) => ({ onProof: (ctx) => ctx.schedule(ctx.round + d) }),
});

visibilities.register<{ beta: number }>('chance', {
  description: 'Targets are published; each other idea is published at once with chance beta, else with the target built on it (the simple model)',
  defaults: { beta: 0.5 },
  create: ({ beta }) => ({ onProof: (ctx) => { if (ctx.isTarget || ctx.chance(beta)) ctx.publish(); } }),
});

visibilities.register('choice', {
  description: "Targets are published; for each lemma the agent decides by its publish rule",
  defaults: {},
  create: () => ({ onProof: (ctx) => { if (ctx.isTarget || ctx.agentWouldPublish()) ctx.publish(); } }),
});

/** Splits a round's compute among agents and learns from their earnings. */
export interface Allocation {
  budgets: (perRound: number) => number[];
  update: (roundEarnings: Float64Array) => void;
}

export const allocations = new Registry<Record<string, unknown>, (n: number, rounds?: number) => Allocation>('allocation');

/**
 * Money released in epochs (`release: 'epoch'` here, and the Lean runs' --epoch; docs/equations.md, section 5): the
 * shares of one epoch's money. A share 1 − f is split equally among the agents still working, a share f in proportion
 * to what each earned in the epoch before; if none of them earned anything (as in the first epoch), all of it equally.
 * Agents not working get nothing. The one rule both sides use, so the simulation and the Lean runs cannot drift apart.
 */
export function epochShares(f: number, earnedLastEpoch: ArrayLike<number>, working: (i: number) => boolean = () => true): number[] {
  const ids = Array.from({ length: earnedLastEpoch.length }, (_, i) => i).filter(working);
  const total = ids.reduce((a, i) => a + earnedLastEpoch[i], 0);
  const out = new Array<number>(earnedLastEpoch.length).fill(0);
  for (const i of ids) out[i] = (1 - f) / ids.length + f * (total > 0 ? earnedLastEpoch[i] / total : 1 / ids.length);
  return out;
}

allocations.register<{ rho: number; smoothing: number; epochs: number | null; release: 'round' | 'epoch' }>('earnings-share', {
  description: 'A share 1 − rho split equally, a share rho in proportion to smoothed recent earnings; shares recomputed once per epoch',
  defaults: { rho: 0.5, smoothing: 0.7, epochs: null, release: 'round' },
  create: ({ rho, smoothing, epochs, release }) => (n, rounds = 1) => {
    // Epochs (turns of the feedback loop): the run's rounds fall into `epochs` equal blocks, and shares are set at the
    // start of each block from the earnings of the block before (smoothed across blocks). null: every round is an
    // epoch (the rule before 2026-11-08). 1: shares set once, before anyone has earned, so the loop never turns.
    const every = epochs ? Math.max(1, Math.round(rounds / epochs)) : 1;
    const ebar = new Float64Array(n), sinceLast = new Float64Array(n);
    let shares: number[] | null = null, round = 0;
    if (release === 'epoch') {
      // The Lean runs' --epoch (2026-12-06): the whole money is released in `epochs` equal parts, each at the start of
      // its block of rounds and none after the last, split by epochShares on the earnings of the epoch before (not
      // smoothed). What an agent does not spend carries over (model.ts).
      if (!epochs || rounds % epochs !== 0) throw new Error(`allocation earnings-share: release 'epoch' needs epochs that divide the ${rounds} rounds (got ${epochs})`);
      return {
        budgets: (perRound) => {
          if (round % every !== 0) return new Array<number>(n).fill(0);
          const s = epochShares(rho, sinceLast);
          sinceLast.fill(0);
          return s.map((x) => x * perRound * every);
        },
        update: (earned) => {
          for (let i = 0; i < n; i++) sinceLast[i] += earned[i];
          round++;
        },
      };
    }
    return {
      budgets: (perRound) => {
        if (shares === null || round % every === 0) {
          if (round > 0) for (let i = 0; i < n; i++) { ebar[i] = smoothing * ebar[i] + (1 - smoothing) * sinceLast[i]; sinceLast[i] = 0; }
          const total = ebar.reduce((a, b) => a + b, 0);
          shares = Array.from(ebar, (e) => (1 - rho) / n + rho * (total > 0 ? e / total : 1 / n));
        }
        return shares.map((x) => perRound * x);
      },
      update: (earned) => {
        for (let i = 0; i < n; i++) sinceLast[i] += earned[i];
        round++;
      },
    };
  },
});

allocations.register('equal', {
  description: 'Every agent gets the same compute every round',
  defaults: {},
  create: () => (n) => ({ budgets: (perRound) => new Array(n).fill(perRound / n), update: () => {} }),
});

/** Chooses one option index from scored options. */
export interface Policy {
  choose: (scores: number[], rng: Rng) => number;
}

export const policies = new Registry<Record<string, unknown>, Policy>('policy');

policies.register<{ tau: number; epsilon: number }>('softmax', {
  description: 'With chance epsilon a random option; otherwise softmax over scores at temperature tau × |best|',
  defaults: { tau: 0.3, epsilon: 0.05 },
  create: ({ tau, epsilon }) => ({
    choose: (scores, rng) => {
      if (rng.chance(epsilon)) return rng.int(scores.length);
      const best = Math.max(...scores);
      const scale = Math.max(1e-9, tau * Math.abs(best));
      const ws = scores.map((u) => Math.exp((u - best) / scale));
      let pick = rng.next() * ws.reduce((a, b) => a + b, 0);
      let idx = 0;
      while (pick > ws[idx] && idx < ws.length - 1) pick -= ws[idx++];
      return idx;
    },
  }),
});

policies.register('greedy', {
  description: 'Always the best-scoring option (ties to the first)',
  defaults: {},
  create: () => ({ choose: (scores) => scores.indexOf(Math.max(...scores)) }),
});

// One run (specification, section 2.6). This module is the environment only: frontier, success,
// publishing, payment and compute. Everything else comes from the scenario through plugins: the
// world, the success oracle, each agent's decider, visibility, allocation and measures.
import { makeAgents, skillIn, type Agent } from './agents.ts';
import type { Scenario } from './config.ts';
import { deciders, type Choice, type Decider } from './deciders.ts';
import { measure, type RunResult } from './measures.ts';
import { oracles, type Oracle } from './oracles.ts';
import { chanceOf, frontier, gatedFrontier, knowledgeOf, newBits } from './difficulty.ts';
import { Rng } from './rng.ts';
import { allocations, visibilities, type Visibility } from './rules.ts';
import { ledgerWeights, shares, worlds, type World } from './world.ts';

export type { RunResult } from './measures.ts';

/**
 * What happened in a run, for playback (viewer). Recorded only when asked; recording draws no random
 * numbers, so a traced run is the same run. r is the round; a an agent; x a result.
 */
export type TraceEvent =
  | { r: number; k: 'attempt'; a: number; x: number; ok: boolean; p: number; dup?: boolean; wrong?: boolean }
  | { r: number; k: 'trivial'; a: number; published: boolean }
  | { r: number; k: 'publish'; a: number; x: number }
  /** A bounty entering x, and the amount that reached each idea (flow-back). */
  | { r: number; k: 'pay'; x: number; to: [number, number][] }
  | { r: number; k: 'takeup'; a: number; x: number }
  | { r: number; k: 'rejected'; a: number; x: number }
  | { r: number; k: 'retract'; a: number; x: number; published: boolean }
  | { r: number; k: 'round'; spend: number; level: number; earnings: number[]; compute: number[] };

/** The state of a run, read by the measures. */
export interface State {
  sc: Scenario;
  world: World;
  agents: Agent[];
  rng: Rng;
  visibility: Visibility;
  oracle: Oracle;
  share: Float64Array[];
  /** Flow-back shares of the knowledge reward (absorption rate alpha0). */
  share0: Float64Array[];
  /** Bits in published ideas, so the knowledge reward pays only for new ones. */
  publicBits: Set<number>;
  w: number[][];
  known: Set<number>[];
  /** Each agent's lab mates (agents.groups): they learn its proofs at once, privately. */
  team: number[][];
  /** Bumped whenever an agent's knowledge changes (lets the bits it has resolved be cached). */
  knowVersion: Int32Array;
  proved: Set<number>[];
  author: Int32Array;
  pubRound: Int32Array;
  firstProof: Int32Array;
  /** Who first proved each idea (published or not), and money spent attempting ideas someone else had already proved. */
  firstProver: Int32Array;
  spendRepeated: number;
  scheduled: Map<number, [number, number][]>;
  earnings: Float64Array;
  roundEarnings: Float64Array;
  /** Earnings from bounties only, for credit accuracy. */
  bountyEarnings: Float64Array;
  spendOn: Map<number, number>;
  spendTrivial: number;
  spend: number;
  /** How many agents can attempt each result this round (all agents know this; used to estimate the race). */
  rivalsAt: Int32Array;
  /** Failed attempts by agent and result (key: agent × n + result), for oracles that learn. */
  failures: Map<number, number>;
  /** Failed attempts on each result that were made public (rules.publishFailures). */
  publicFailures: Int32Array;
  /** Compute each agent carries into the next round; negative after absorbing costly results. */
  carry: Float64Array;
  /** Compute spent absorbing others' published results (knowledge.absorbCost). */
  spendAbsorb: number;
  /** Results each agent knows in a wrong version (knowledge.errorRate). */
  flawed: Set<number>[];
  /** 1 if the published version of a result is wrong. */
  publishedFlawed: Uint8Array;
  /** Targets rejected because they rested on a wrong result, and results retracted as wrong. */
  rejectedTargets: number;
  retracted: number;
  duplicates: number;
  trivialPublished: number;
  round: number;
  /** Events for playback, when recording. */
  trace?: TraceEvent[];
}

/**
 * Pays value v entering idea x through flow-back to the authors of x and the ideas before it. An idea
 * nobody has published (possible when ideas have bits: an agent can solve x without its parents) has no
 * author; its share goes to `fallback`, by default x's author, who did that work.
 */
function payInto(s: State, x: number, v: number, bounty = false, fallback = s.author[x], shares = s.share) {
  const row = shares[x];
  const pay = (r: number) => {
    const amount = v * row[r];
    const who = s.author[r] >= 0 ? s.author[r] : fallback;
    if (who < 0) return;
    s.roundEarnings[who] += amount;
    if (bounty) s.bountyEarnings[who] += amount;
  };
  pay(x);
  for (const a of s.world.ancestors[x]) if (row[a] > 0) pay(a);
  if (bounty && s.trace) s.trace.push({ r: s.round, k: 'pay', x, to: [[x, v * row[x]], ...[...s.world.ancestors[x]].filter((a) => row[a] > 0).map((a): [number, number] => [a, v * row[a]])] });
}

function publishOne(s: State, i: number, x: number) {
  const { world } = s;
  const { mint } = s.sc.rules;
  s.author[x] = i;
  s.pubRound[x] = s.round;
  s.trace?.push({ r: s.round, k: 'publish', a: i, x });
  // The flat mint, like the knowledge reward below, flows back with absorption rate alpha0.
  if (mint > 0) payInto(s, x, mint, false, i, s.share0);
  if (world.isTarget[x]) payInto(s, x, world.bounty[x], true);
  // Knowledge reward: per new bit, flowing back with absorption rate alpha0.
  const mb = s.sc.rules.mintPerBit;
  if (mb > 0) {
    const fresh = newBits(s, x);
    if (world.bits) for (const b of world.bits[x]) s.publicBits.add(b);
    if (fresh > 0) payInto(s, x, mb * fresh, false, i, s.share0);
  } else if (world.bits) for (const b of world.bits[x]) s.publicBits.add(b);
  if (s.flawed[i].has(x)) s.publishedFlawed[x] = 1;
  // Free knowledge is taken up at once; costly knowledge at the start of the next round (absorb).
  if (s.sc.knowledge.absorbCost > 0) return;
  for (const a of s.agents) {
    if (a.id !== i && !s.known[a.id].has(x) && s.rng.chance(a.traits.reuse)) takeUp(s, a.id, x);
  }
}

/** Agent a takes up published result x: it can now build on it. */
function takeUp(s: State, a: number, x: number) {
  s.known[a].add(x);
  s.knowVersion[a]++;
  if (s.publishedFlawed[x]) s.flawed[a].add(x);
  s.trace?.push({ r: s.round, k: 'takeup', a, x });
}

/**
 * Costly knowledge (knowledge.absorbCost > 0): at the start of a round, each agent absorbs published
 * results it does not know, oldest level first, each with its reuse chance, paying from this round's
 * compute while it can afford to. Returns the compute left for attempts.
 */
function absorb(s: State, a: number, budget: number): number {
  const cost = s.sc.knowledge.absorbCost;
  const reuse = s.agents[a].traits.reuse;
  const pending = [];
  for (let r = 0; r < s.world.n; r++) if (s.author[r] >= 0 && !s.known[a].has(r)) pending.push(r);
  pending.sort((x, y) => s.world.level[x] - s.world.level[y] || x - y);
  for (const r of pending) {
    if (budget < cost) break;
    if (!s.rng.chance(reuse)) continue;
    takeUp(s, a, r);
    budget -= cost;
    s.spend += cost;
    s.spendAbsorb += cost;
  }
  return budget;
}

/**
 * Agent i has found that result x is wrong. It drops x; if the published version is the wrong one,
 * the publication is retracted and every agent that took it up drops it too (mints already paid stay).
 */
function retract(s: State, i: number, x: number) {
  const drop = (a: number) => {
    s.known[a].delete(x);
    s.knowVersion[a]++;
    s.proved[a].delete(x);
    s.flawed[a].delete(x);
  };
  drop(i);
  s.retracted++;
  s.trace?.push({ r: s.round, k: 'retract', a: i, x, published: s.author[x] >= 0 && s.publishedFlawed[x] === 1 });
  if (s.author[x] >= 0 && s.publishedFlawed[x]) {
    for (const a of s.agents) if (s.flawed[a.id].has(x)) drop(a.id);
    s.author[x] = -1;
    s.pubRound[x] = -1;
    s.publishedFlawed[x] = 0;
  }
}

/** Publishes x together with every private result of i's that x depends on, oldest first. */
function publishBundle(s: State, i: number, x: number) {
  // The agent's own private work behind x, and its lab mates' (each credited to whoever proved it).
  const lab = [i, ...s.team[i]];
  const bundle = [...s.world.ancestors[x], x].filter((r) => s.author[r] < 0 && lab.some((a) => s.proved[a].has(r)));
  bundle.sort((a, b) => s.world.level[a] - s.world.level[b] || a - b);
  for (const r of bundle) if (s.author[r] < 0) publishOne(s, s.proved[i].has(r) ? i : lab.find((a) => s.proved[a].has(r))!, r);
}

/** Lab mates for each agent from the group sizes (agents in order; the rest work alone). */
function teams(groups: number[], n: number): number[][] {
  if (!Array.isArray(groups) || groups.some((g) => !Number.isInteger(g) || g < 1)) throw new Error('agents.groups must be a list of whole numbers, 1 or more');
  if (groups.reduce((a, b) => a + b, 0) > n) throw new Error(`agents.groups adds up to more than the ${n} agents`);
  const out: number[][] = Array.from({ length: n }, () => []);
  let start = 0;
  for (const g of groups) {
    for (let a = start; a < start + g; a++) for (let b = start; b < start + g; b++) if (a !== b) out[a].push(b);
    start += g;
  }
  return out;
}

/** The ideas agent i can attempt now (difficulty.ts: all parents known, or any idea when ideas have bits). */
export function frontierOf(s: State, i: number): number[] {
  return frontier(s, i);
}

/** One attempt by agent i: its decider chooses, the oracle decides, the visibility rule publishes. */
function attempt(s: State, i: number, decider: Decider) {
  const { world } = s;
  const agent = s.agents[i];
  const k = agent.traits.cost;
  const choice: Choice = decider.choose(i, frontierOf(s, i));
  if (choice.kind === 'idle') return;
  if (choice.kind === 'trivial') {
    s.spend += k;
    s.spendTrivial += k;
    const published = !s.rng.chance(s.sc.rules.screen);
    if (published) {
      s.roundEarnings[i] += s.sc.rules.mint;
      s.trivialPublished++;
    }
    s.trace?.push({ r: s.round, k: 'trivial', a: i, published });
    return;
  }
  const r = choice.result;
  const key = i * world.n + r;
  s.spend += k;
  s.spendOn.set(key, (s.spendOn.get(key) ?? 0) + k);
  // Repeated work: someone else had already proved this idea, whether or not they published it.
  if (!world.deadEnd[r] && s.firstProver[r] >= 0 && s.firstProver[r] !== i) s.spendRepeated += k;
  const p = Math.min(1, skillIn(agent, world.area[r], s.sc.agents.specialist, !world.isTarget[r]) * chanceOf(s, i, r));
  const failures = s.failures.get(key) ?? 0;
  const othersFailures = s.publicFailures[r] - (s.sc.rules.publishFailures ? failures : 0);
  if (!s.oracle.succeeds({ agent: i, result: r, p, failures, othersFailures, rng: s.rng, payload: choice.payload })) {
    s.failures.set(key, failures + 1);
    if (s.sc.rules.publishFailures) s.publicFailures[r]++;
    s.trace?.push({ r: s.round, k: 'attempt', a: i, x: r, ok: false, p });
    return;
  }

  // A proof is wrong with chance errorRate, and anything built on a wrong result is wrong too.
  const { errorRate } = s.sc.knowledge;
  const wrong = (errorRate > 0 && s.rng.chance(errorRate)) || world.prereqs[r].some((j) => s.flawed[i].has(j));
  if (wrong && world.isTarget[r]) {
    // Targets are checked: the proof is rejected, and the wrong results it rested on come to light.
    s.rejectedTargets++;
    s.trace?.push({ r: s.round, k: 'rejected', a: i, x: r });
    for (const x of world.ancestors[r]) if (s.flawed[i].has(x)) retract(s, i, x);
    return;
  }
  if (wrong) s.flawed[i].add(r);
  s.trace?.push({ r: s.round, k: 'attempt', a: i, x: r, ok: true, p, ...(s.author[r] >= 0 ? { dup: true } : {}), ...(wrong ? { wrong: true } : {}) });

  s.proved[i].add(r);
  s.known[i].add(r);
  s.knowVersion[i]++;
  // Labs: lab mates know a new proof at once; it stays private to the lab.
  for (const t of s.team[i]) if (!s.known[t].has(r)) takeUp(s, t, r);
  if (s.firstProof[r] < 0) { s.firstProof[r] = s.round; s.firstProver[r] = i; }
  if (s.author[r] >= 0) {
    s.duplicates++;
    return;
  }
  s.visibility.onProof({
    round: s.round,
    isTarget: world.isTarget[r],
    publish: () => publishBundle(s, i, r),
    schedule: (at) => s.scheduled.set(at, [...(s.scheduled.get(at) ?? []), [i, r]]),
    agentWouldPublish: () => decider.wouldPublish(i, r, choice),
    chance: (p) => s.rng.chance(p),
  });
}

export interface Traced {
  world: World;
  agents: Agent[];
  events: TraceEvent[];
  result: RunResult;
}

/** A run with every event recorded, for playback. */
export function traceRun(sc: Scenario, seed: number): Traced {
  const events: TraceEvent[] = [];
  let world: World | undefined;
  let agents: Agent[] | undefined;
  const result = run(sc, seed, { events, onStart: (w, a) => { world = w; agents = a; } });
  return { world: world!, agents: agents!, events, result };
}

/**
 * One run. The seed sets everything random in it; graphSeed, when given, sets the idea graph alone, so several
 * runs can share one graph and differ only in the luck of their attempts. Without it (or equal to seed), the
 * graph comes from the seed, as before.
 */
export function run(sc: Scenario, seed: number, record?: { events: TraceEvent[]; onStart: (world: World, agents: Agent[]) => void }, graphSeed?: number): RunResult {
  const rng = new Rng(seed);
  const worldRng = rng.fork(1); // always drawn, so the other streams are the same whatever the graph seed
  const world = worlds.create(sc.world, 'world')(sc.success, graphSeed === undefined || graphSeed === seed ? worldRng : new Rng(graphSeed).fork(1));
  const areas = typeof sc.world.areas === 'number' ? sc.world.areas : Math.max(0, ...world.area) + 1;
  const agents = makeAgents(sc.agents, areas, rng.fork(2));
  if (!agents.length) throw new Error('scenario: agents.mix has no agents');
  const w = ledgerWeights(world, sc.attribution.noise, rng.fork(3));
  const share = shares(world, sc.rules.alpha, w);
  const alpha0 = sc.rules.alpha0 ?? sc.rules.alpha;
  const share0 = alpha0 === sc.rules.alpha ? share : shares(world, alpha0, w);
  const perception = rng.fork(4);
  const N = agents.length;
  const s: State = {
    sc, world, agents, rng: rng.fork(5), share, share0, publicBits: new Set<number>(), w,
    visibility: visibilities.create(sc.rules.visibility, 'rules.visibility'),
    oracle: oracles.create(sc.success.oracle, 'success.oracle'),
    known: agents.map(() => new Set()),
    team: teams(sc.agents.groups ?? [], agents.length),
    knowVersion: new Int32Array(agents.length),
    proved: agents.map(() => new Set()),
    author: new Int32Array(world.n).fill(-1),
    pubRound: new Int32Array(world.n).fill(-1),
    firstProof: new Int32Array(world.n).fill(-1),
    firstProver: new Int32Array(world.n).fill(-1),
    spendRepeated: 0,
    scheduled: new Map(),
    earnings: new Float64Array(N),
    roundEarnings: new Float64Array(N),
    bountyEarnings: new Float64Array(N),
    spendOn: new Map(),
    spendTrivial: 0,
    spend: 0,
    rivalsAt: new Int32Array(world.n),
    failures: new Map(),
    publicFailures: new Int32Array(world.n),
    carry: new Float64Array(agents.length),
    spendAbsorb: 0,
    flawed: agents.map(() => new Set()),
    publishedFlawed: new Uint8Array(world.n),
    rejectedTargets: 0,
    retracted: 0,
    duplicates: 0,
    trivialPublished: 0,
    round: 0,
    trace: record?.events,
  };
  record?.onStart(world, agents);
  // One decider per kind; an archetype may override the default (agents.deciders).
  const built = new Map<string, Decider>();
  const deciderFor = agents.map((a) => {
    const config = sc.agents.deciders[a.archetype] ?? sc.behaviour.decider;
    const name = JSON.stringify(config);
    if (!built.has(name)) built.set(name, deciders.create(config, `decider for ${a.archetype}`)({ s, perception }));
    return built.get(name)!;
  });

  const { X, perAgentPerRound } = sc.budget;
  const T = perAgentPerRound ? Math.round(X / (N * perAgentPerRound)) : sc.budget.rounds;
  if (!T || T < 1) throw new Error('scenario: set budget.rounds or budget.perAgentPerRound');
  const allocation = allocations.create(sc.budget.allocation, 'budget.allocation')(N, T);
  if (!['public', 'all'].includes(sc.behaviour.rivals)) throw new Error(`scenario: behaviour.rivals must be public or all, not ${sc.behaviour.rivals}`);
  const curve: RunResult['curve'] = [];
  const perRound = X / T;
  let speed: number | null = null;
  let cost: number | null = null;

  for (let t = 1; t <= T; t++) {
    s.round = t;
    const budgets = allocation.budgets(perRound);
    const compute = record ? Array.from(budgets) : [];
    const turns: number[] = [];
    for (const a of agents) {
      let budget = budgets[a.id] + s.carry[a.id];
      if (sc.knowledge.absorbCost > 0) budget = absorb(s, a.id, budget);
      const cap = sc.budget.maxPerRound ?? Infinity;
      const n = Math.max(0, Math.floor(Math.min(budget, cap) / a.traits.cost));
      s.carry[a.id] = budget - n * a.traits.cost;
      for (let k = 0; k < n; k++) turns.push(a.id);
    }
    s.rng.shuffle(turns);
    for (const [i, r] of s.scheduled.get(t) ?? []) if (s.author[r] < 0) publishBundle(s, i, r);
    s.scheduled.delete(t);
    // How many agents can currently attempt each result, to estimate the race for it.
    s.rivalsAt = new Int32Array(world.n);
    // Rivals are agents that know all of an idea's parents: the ones really racing for it. Agents see only
    // published work, so by default ('public') an idea counts its rivals only when all its parents are
    // published; one resting on unpublished work shows none, since nobody can see who holds it privately.
    // 'all' (models before v6) also counts private holders, which hidden agents could not know.
    const publicRivals = sc.behaviour.rivals !== 'all';
    for (const a of agents) for (const r of gatedFrontier(s, a.id)) if (!publicRivals || world.prereqs[r].every((j) => s.author[j] >= 0)) s.rivalsAt[r]++;
    for (const i of turns) attempt(s, i, deciderFor[i]);
    // Uptake of published results by agents who have not yet taken them up (reuse); costly
    // knowledge is absorbed at the start of each round instead.
    if (sc.knowledge.absorbCost === 0) for (const a of agents) {
      for (let r = 0; r < world.n; r++) {
        if (s.author[r] >= 0 && !s.known[a.id].has(r) && s.rng.chance(a.traits.reuse)) takeUp(s, a.id, r);
      }
    }
    allocation.update(s.roundEarnings);
    for (let i = 0; i < N; i++) {
      s.earnings[i] += s.roundEarnings[i];
      s.roundEarnings[i] = 0;
    }
    // Progress after this round: hardest level, bounty value found, ideas published, targets solved, and
    // knowledge in bits (all solved ideas, and published ones).
    let level = 0, value = 0, published = 0, targets = 0;
    const solved: number[] = [], shared: number[] = [];
    for (let r = 0; r < world.n; r++) { if (s.firstProver[r] >= 0 || s.author[r] >= 0) solved.push(r); if (s.author[r] >= 0) shared.push(r); }
    const knowledge = knowledgeOf(world, solved), knowledgePublished = knowledgeOf(world, shared);
    for (let r = 0; r < world.n; r++) {
      if (s.author[r] < 0) continue;
      published++;
      if (world.level[r] > level) level = world.level[r];
      if (world.isTarget[r]) { targets++; value += world.bounty[r]; }
    }
    curve.push({ round: t, spend: s.spend, level, value, published, targets, knowledge, knowledgePublished });
    s.trace?.push({ r: t, k: 'round', spend: s.spend, level, earnings: Array.from(s.earnings), compute });
    if (speed === null && level >= sc.measures.targetLevel) {
      speed = t;
      cost = s.spend;
    }
    if (sc.budget.stopWhenSolved && world.targets.length && targets >= Math.ceil((sc.budget.stopAtShare ?? 1) * world.targets.length)) break;
  }
  return measure(s, curve, speed, cost);
}

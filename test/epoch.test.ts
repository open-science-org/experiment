// Money in epochs (--epoch): the total money released in a few big parts, the first split equally, each later one
// partly by what labs earned in the epoch before; the same rule in the simulation (release 'epoch').
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { Community, checkOptions, LEAN_REWARDS, runCommunity } from '../src/lean/community.ts';
import { allocations, epochShares } from '../src/engine/rules.ts';
import { loadScenario } from '../src/engine/config.ts';
import { traceRun } from '../src/engine/model.ts';

const base = { rules: 'oso' as const, alpha: 0.2, follow: 0.5, epoch: 4, agents: ['a', 'b', 'c'], budget: 1, rounds: 8, repairs: 0, mint: 0, effort: 'low' as const, knowledge: 'off' as const };
const round3 = (xs: number[]) => xs.map((x) => Math.round(x * 1e9) / 1e9);

test('epochs: epoch 1 is split equally, later epochs follow the earnings of the epoch before, and nothing comes after the last', () => {
  const c = new Community(base);
  c.fund(1); // epoch 1: $3 / 4 epochs = $0.75, equal
  assert.deepEqual(round3(c.released), [0.25, 0.25, 0.25]);
  c.fund(2); // not the start of an epoch: nothing
  assert.deepEqual(round3(c.released), [0.25, 0.25, 0.25]);
  c.earnings[0] += 6; c.earnings[1] += 2; // earned in epoch 1
  c.fund(3); // epoch 2: half equally (0.125 each), half by epoch 1's earnings (6 : 2 : 0)
  assert.deepEqual(round3(c.released), [0.25 + 0.125 + 0.28125, 0.25 + 0.125 + 0.09375, 0.25 + 0.125]);
  c.earnings[2] += 4; // epoch 2: only lab 3 earns; lab 1's earlier earnings no longer count
  c.fund(5);
  assert.deepEqual(round3(c.released), [0.78125, 0.59375, 0.375 + 0.5]);
  c.fund(7); // epoch 4: nobody earned in epoch 3, so equal
  assert.deepEqual(round3(c.released), [1.03125, 0.84375, 1.125]);
  // Books balance: the whole money, and not a cent more, however often the funder is asked.
  for (let r = 8; r <= 20; r++) c.fund(r);
  assert.ok(Math.abs(c.released.reduce((a, b) => a + b, 0) - 3) < 1e-12);
  assert.equal(c.epochsReleased, 4);
  // After the last epoch a lab out of money is done for good.
  c.spent = [...c.released];
  assert.equal(c.done(), true);
});

test('epochs: a lab out of money waits for the next epoch, and a lab that passed gets nothing', () => {
  const c = new Community(base);
  c.fund(1);
  c.spent = [0.25, 0.25, 0.25];
  assert.equal(c.active(0), false);
  assert.equal(c.done(), false, 'more money comes at round 3');
  c.passed.add(2);
  c.earnings[0] += 1;
  c.fund(3); // equal part among labs 1 and 2 only; the followed part all to lab 1
  assert.deepEqual(round3(c.released), [0.25 + 0.1875 + 0.375, 0.25 + 0.1875, 0.25]);
});

test('epochs: what a lab is told about its money', () => {
  const c = new Community({ ...base, budgetTurns: true });
  assert.match(c.systemPrompt(0), /releases the money in 4 epochs of 2 rounds, \$0\.750 for all labs at the start of each, and nothing after the last\. The first epoch's money is split equally among the labs still working; of each later epoch's money, 50% is split equally and 50% in proportion to what each lab earned in the epoch before/);
  c.fund(1);
  const turn = { round: 1, agent: 0, model: 'a', kind: 'lemma', ok: true, turns: 1, cost: 0.01, usage: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 }, spentAfter: 0, t: 0, transcript: [] } as never;
  c.actions.push(turn, turn, turn); c.spent[0] = 0.03;
  c.earnings[0] += 3;
  const p = c.turnPrompt(0, 2);
  assert.match(p, /Budget left: \$0\.220\. Your turns have cost about \$0\.0100 each, so that is about 22 more turns with the money you have now\./);
  assert.match(p, /Epoch 1 of 4\. Money you get when the next epoch starts \(round 3, 1 round from now\), if your earnings this epoch stay as they are: about \$0\.500\./);
  for (const r of [3, 5, 7]) c.fund(r);
  assert.match(c.turnPrompt(0, 7), /This is the last epoch: no more money comes\./);
  // The gap with the simulation is listed with the run.
  assert.ok(LEAN_REWARDS.gaps({ ...base }).some((g) => /money in epochs/.test(g)));
});

test('epochs: bad settings stop the run before it starts', () => {
  assert.deepEqual(checkOptions(base), []);
  assert.ok(checkOptions({ ...base, epoch: 3 }).some((e) => /epoch must be a whole number that divides the rounds/.test(e)));
  assert.ok(checkOptions({ ...base, follow: undefined }).some((e) => /epoch needs follow/.test(e)));
});

test('epochs: a whole run spends in every epoch, stops after the last, and its books balance', async () => {
  const opts = { ...base, rules: 'shared' as const, alpha: 1, agents: ['a', 'b'], budget: 0.005, rounds: 40, mayStop: false };
  const passing = async () => ({ text: 'ACTION: pass', content: '', usage: { input: 0, output: 1, cacheRead: 0, cacheWrite: 0 }, stop: 'end_turn' });
  const r = await runCommunity(opts, () => passing as never, () => 0.001, 'test-epoch', () => {}, mkdtempSync(`${tmpdir()}/oso-epoch-`));
  assert.ok(r.audit?.ok, r.audit?.problems.join('; ') ?? 'no audit');
  assert.ok(Math.abs(r.released!.reduce((a, b) => a + b, 0) - 0.01) < 1e-12);
  // Each lab gets $0.00125 an epoch, about one $0.001 turn and a second it finishes on credit; then it waits.
  const rounds = (i: number) => r.actions.filter((a) => a.agent === i).map((a) => a.round);
  for (const i of [0, 1]) for (const start of [1, 11, 21, 31]) assert.ok(rounds(i).includes(start), `lab ${i + 1} works at round ${start}`);
  assert.ok(Math.max(...r.actions.map((a) => a.round)) < 40, 'the run ends once the last epoch is spent');
  for (const i of [0, 1]) assert.ok(r.spent[i] - r.released![i] <= 0.001 + 1e-12, 'a lab owes at most one turn');
});

test('epochs: the simulation and the Lean runs release the same money for the same earnings', () => {
  const n = 3, rounds = 8, epochs = 4, f = 0.5, total = 3;
  // Earnings each round, the same on both sides.
  const earned = [[0, 0, 0], [6, 2, 0], [0, 0, 0], [0, 0, 4], [1, 1, 1], [0, 0, 0], [0, 5, 0], [0, 0, 0]];
  const sim = allocations.create({ kind: 'earnings-share', rho: f, epochs, release: 'epoch' }, 'test')(n, rounds);
  const simTotals = new Array(n).fill(0);
  const c = new Community({ ...base, follow: f, epoch: epochs, rounds });
  for (let r = 1; r <= rounds; r++) {
    sim.budgets(total / rounds).forEach((x, i) => { simTotals[i] += x; });
    c.fund(r);
    assert.deepEqual(round3(simTotals), round3(c.released), `round ${r}`);
    sim.update(Float64Array.from(earned[r - 1]));
    earned[r - 1].forEach((x, i) => { c.earnings[i] += x; });
  }
  assert.ok(Math.abs(simTotals.reduce((a, b) => a + b, 0) - total) < 1e-12);
  // One rule on both sides.
  assert.deepEqual(epochShares(0.5, [0, 0, 0]), [1 / 3, 1 / 3, 1 / 3]);
  assert.throws(() => allocations.create({ kind: 'earnings-share', epochs: 3, release: 'epoch' }, 'test')(n, rounds), /divide/);
});

test('simulation: budget.maxPerRound paces money released in epochs, and the nt3 world loads', () => {
  const patch = { 'budget.X': 400, 'budget.stopWhenSolved': false, 'budget.allocation': { kind: 'earnings-share', rho: 0.5, smoothing: 0.7, epochs: 4, release: 'epoch' } };
  const steps = (cap: number | null) => {
    const { events, world } = traceRun(loadScenario('nt3-tree', { ...patch, 'budget.maxPerRound': cap }), 1);
    const spend = events.flatMap((e) => (e.k === 'round' ? [e.spend] : []));
    return { world, steps: spend.map((s, k) => s - (spend[k - 1] ?? 0)) };
  };
  const { world, steps: free } = steps(null);
  assert.equal(world.n, 142);
  assert.equal(world.targets.length, 23);
  // Without a cap, each epoch's money goes in its first round; with a cap of 5 a lab (4 labs), at most 20 a round.
  assert.equal(free.filter((x) => x > 0).length, 4);
  const { steps: paced } = steps(5);
  assert.ok(paced.every((x) => x <= 20 + 1e-9));
  assert.ok(paced.filter((x) => x > 0).length > 16);
});

// The Phase 0 checker and the next experiment's societies: the parts that do not need a model.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { BENCH_DIR, bannedTactics, compile, extractTactics, indentProof } from '../src/bench/check.ts';
import { SOCIETIES, checkerWords, osoParams, plannedAnswer, societyOptions, writeSocieties } from '../src/lean/societies.ts';
import { Community, runCommunity, stats, referenceAgent, type CommunityOptions } from '../src/lean/community.ts';
import { leanReady } from '../src/lean/tasks.ts';
import { RESULTS_DIR } from '../src/paths.ts';

const p = { id: 't', header: 'import Mathlib', statement: 'theorem t (a b : ℕ) : a + b = b + a := by' };

test('the proof is what follows the theorem\'s `:= by`; a different theorem is not an answer', () => {
  assert.equal(extractTactics('```lean\ntheorem t (a b : ℕ) : a + b = b + a := by\n  omega\n```', p), '  omega');
  assert.equal(extractTactics('Here:\n```lean\nomega\n```', p), 'omega');
  assert.equal(extractTactics('```lean\nby\n  omega\n```', p), '\n  omega');
  assert.equal(extractTactics('```lean\ntheorem other : True := by\n  trivial\n```', p), null);
  assert.equal(extractTactics('no code', p), null);
  assert.equal(extractTactics('by\n  omega', p), '\n  omega'); // all code, no fence
});

test('a proof moves as one block, so nested lines keep their depth', () => {
  assert.equal(indentProof('constructor\n· simp\n  ring\n· omega'), '  constructor\n  · simp\n    ring\n  · omega');
  assert.equal(indentProof('    induction n with\n    | zero => simp\n    | succ k ih =>\n      omega'), '  induction n with\n  | zero => simp\n  | succ k ih =>\n    omega');
  assert.equal(indentProof('\tsimp'), '  simp');
});

test('banned shortcuts and new declarations are refused', () => {
  assert.ok(bannedTactics('sorry').length);
  assert.ok(bannedTactics('native_decide').length);
  assert.ok(bannedTactics('omega\n#eval 1').length);
  assert.ok(bannedTactics('omega\ntheorem x : True := trivial').length);
  assert.deepEqual(bannedTactics('have h : 1 = 1 := rfl\nomega'), []);
});

test('with Mathlib: a proof starting at the margin with nested lines is accepted', { skip: !leanReady() || !existsSync(join(BENCH_DIR, '.lake', 'packages', 'mathlib')) || !process.env.BENCH_LEAN }, async () => {
  const q = { id: 'q', header: 'import Mathlib', statement: 'theorem q (a b : ℕ) (h : a = b) : a + 0 = b ∧ b = a := by' };
  assert.ok((await compile(q, 'constructor\n· simp\n  exact h\n· exact h.symm')).ok);
  assert.ok(!(await compile(q, 'constructor\n· simp')).ok);
});

const base: CommunityOptions = { agents: ['a', 'b', 'c', 'd'], budget: 0.5, rounds: 30, repairs: 2, alpha: 0.8, mint: 1, effort: 'medium', allowGrind: true, rules: 'oso' } as CommunityOptions;

test('every society but the half-money control has the same total money; the single agent has it all, with rounds to spend it', () => {
  for (const key of Object.keys(SOCIETIES)) {
    const o = societyOptions(key, base);
    assert.equal(o.budget * o.agents.length, key === 'single-half' ? 1 : 2, key);
    assert.equal(o.halfMoney, key === 'single-half' ? true : undefined, key);
  }
  const one = societyOptions('single', base);
  assert.deepEqual([one.agents.length, one.rounds], [1, 120]);
  assert.equal(societyOptions('oso-0.2', base).alpha, 0.2);
});

test('the half-money control is the single agent with half the money and nothing else changed, and says so', () => {
  const com: CommunityOptions = { ...base, budget: 0.3, rounds: 300 };
  const one = societyOptions('single', com), half = societyOptions('single-half', com);
  assert.deepEqual([one.agents, one.budget, one.rounds], [['a'], 1.2, 1200]);
  assert.deepEqual([half.budget, half.rounds], [0.6, 1200]);
  const { budget: _b, halfMoney: _h, ...rest } = half, { budget: _c, ...whole } = one;
  assert.deepEqual(rest, whole);
  assert.match(osoParams(one), /one lab, all the money$/);
  assert.match(osoParams(half), /one lab, half the money$/);
});

test('a summary with the half-money control says it has half, and draws the three contrasts', () => {
  const com: CommunityOptions = { ...base, budget: 0.3, problems: undefined };
  const run = (key: string) => {
    const opts = { ...societyOptions(key, com), counted: ['T1'] };
    return { key, rep: 1, runId: key, result: { opts, actions: [], library: [], earnings: opts.agents.map(() => 0), spent: opts.agents.map(() => 0) } };
  };
  const index = join(RESULTS_DIR, 'README.md'), kept = readFileSync(index, 'utf8');
  const effects = { measure: 'targetsSolved', name: 'targets solved', contrasts: [{ label: 'Collective gain', a: 'shared', b: 'single' }, { label: 'Control', a: 'single', b: 'single-half', control: true }, { label: 'Sharing', a: 'shared', b: 'independent' }] };
  const dir = writeSocieties(`test-half-${process.pid}`, ['single', 'single-half', 'independent', 'shared'].map(run), 1, '', true, effects);
  const summary = readFileSync(join(dir, 'summary.md'), 'utf8');
  assert.match(summary, /\*\*Answer:\*\* Not read yet\. Control: /); // the reading rule, not a winner
  assert.doesNotMatch(summary, /Most targets proved/)
  assert.match(summary, /\$1\.20 in all in every setup but one \(Single agent, half the money has \$0\.60\)/);
  const chart = readFileSync(join(dir, 'figures', 'effects.svg'), 'utf8');
  for (const c of effects.contrasts) assert.ok(chart.includes(c.label), c.label);
  renameSync(dir, join(tmpdir(), `oso-test-half-${process.pid}`));
  writeFileSync(index, kept);
});

test('with a control in the plan, the answer follows the reading rule: control first, nothing read while its range includes 0', () => {
  const contrasts = [{ label: 'Gain', a: 'shared', b: 'single' }, { label: 'Control', a: 'single', b: 'half', control: true }];
  const clear: Record<string, number[]> = { single: [14, 16, 15, 13], half: [8, 9, 7, 8], shared: [10, 9, 11, 10] };
  const read = plannedAnswer(contrasts, (k) => clear[k])!;
  assert.match(read, /^Control: 6\.50 \(95% range .* to .*\), clear of 0, so the planned comparisons are read\. Gain: -4\.50 \(95% range/);
  assert.doesNotMatch(read, /Most targets/);
  const unclear: Record<string, number[]> = { single: [14, 2, 15, 6], half: [8, 12, 3, 9], shared: [10, 9, 11, 10] };
  const not = plannedAnswer(contrasts, (k) => unclear[k])!;
  assert.match(not, /^Not read yet\. Control: .*; its range includes 0, so by the plan the other comparisons are not read\.$/);
  assert.doesNotMatch(not, /Gain/);
  assert.equal(plannedAnswer([{ label: 'Gain', a: 'shared', b: 'single' }], (k) => clear[k]), null); // no control: as before
});

test('a code run is checked by its tests, not Lean, in the summary words', () => {
  assert.equal(checkerWords('code').fixed, 'the tests check every function');
  assert.match(checkerWords('code').repairs, /tests/);
  assert.equal(checkerWords('lean').fixed, 'Lean checks every proof');
  assert.equal(checkerWords(undefined).fixed, 'Lean checks every proof');
});

test('the planner reads `LAB n:` lines and charges lab 1; a reply without them is an unusable plan, not a failed attempt', async () => {
  const com = new Community({ ...base, rules: 'planner' });
  const usage = { input: 1000, output: 100, cacheRead: 0, cacheWrite: 0 };
  await com.plan(1, async () => ({ text: 'LAB 2: target T1\nlab 3 : lemma `theorem x : True`\nLAB 4: target T2', content: '', usage, stop: 'end_turn' }), () => 0.01, () => {});
  assert.deepEqual([com.plans[1], com.plans[3], com.spent[0]], ['target T1', 'target T2', 0.01]);
  assert.match(com.plans[2], /lemma/);
  await com.plan(2, async () => ({ text: 'LAB 2: lemma `theorem a : True`\nLAB 2: lemma `theorem b : True`', content: '', usage, stop: 'end_turn' }), () => 0.01, () => {});
  assert.equal(com.plans[1], 'lemma `theorem a : True`\nlemma `theorem b : True`'); // several lines for one lab: all kept
  com.actions.pop();
  await com.plan(2, async () => ({ text: 'I suggest everyone works on T1.', content: '', usage, stop: 'end_turn' }), () => 0.01, () => {});
  const st = stats({ opts: com.opts, actions: com.actions, library: com.library, earnings: com.earnings, spent: com.spent });
  assert.deepEqual([st.failed, st.plansUnusable], [0, 1]);
});

test('a planner that runs out of credit stops the run instead of leaving the labs unassigned', async () => {
  const chat = (com: Community, i: number) => (i === 0 ? async () => { throw new Error('OpenRouter 402: Insufficient credits'); } : referenceAgent(com, i));
  const r = await runCommunity({ ...base, rules: 'planner' }, chat as never, () => 0.01, `test-planner-402-${process.pid}`, () => {}, join(process.env.TMPDIR ?? '/tmp', 'oso-test-runs'));
  assert.equal(r.stopped, 'out of credit');
  assert.equal(r.actions.length, 0);
});

test('the societies summary handles runs with no actions', () => {
  const empty = { opts: { ...base, counted: ['T1'] }, actions: [], library: [], earnings: [0, 0, 0, 0], spent: [0, 0, 0, 0] };
  const index = join(RESULTS_DIR, 'README.md'), kept = readFileSync(index, 'utf8'); // the card writer adds a line here
  const dir = writeSocieties(`test-empty-${process.pid}`, [{ key: 'oso', rep: 1, runId: 'x', result: empty }, { key: 'shared', rep: 1, runId: 'y', result: empty }], 1);
  // Every setup, not only OSO, is named with its OSO parameters in brackets.
  const summary = readFileSync(join(dir, 'summary.md'), 'utf8');
  for (const key of ['oso', 'shared']) assert.ok(summary.includes(`| ${SOCIETIES[key].name} (public at once · α `), `${key} with its parameters`);
  renameSync(dir, join(tmpdir(), `oso-test-empty-${process.pid}`)); // keep results/ for real runs
  writeFileSync(index, kept);
});

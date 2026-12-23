// Labs of different strength in one run (--labs strong,strong,weak,weak; src/lean/labs.ts): the kinds set each lab's
// model, effort and repairs, are saved with the run, and results are reported per kind. Stand-in coding labs only.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { checkOptions, costOf, referenceAgent, runCommunity, stats, type CommunityOptions } from '../src/lean/community.ts';
import { codeArgs } from '../src/lean/agent.ts';
import { LAB_KINDS, kindLines, labOptions, parseKind, statsByKind } from '../src/lean/labs.ts';
import { liveSnapshot, RUNS } from '../src/lean/live.ts';
import { byKindTable, societyOptions } from '../src/lean/societies.ts';
import { RESULTS_DIR, ROOT } from '../src/paths.ts';
import { skillIn } from '../src/engine/agents.ts';
import { loadScenario } from '../src/engine/config.ts';
import { traceRun } from '../src/engine/model.ts';
import { t975 } from '../src/report/student.ts';

test('labs: kinds give each lab its model, effort and repairs', () => {
  assert.deepEqual(LAB_KINDS.strong, { effort: 'high', repairs: 2 });
  assert.deepEqual(LAB_KINDS.weak, { effort: 'low', repairs: 0 });
  // One model for all labs: strength is effort and repairs.
  const same = labOptions(['strong', 'weak', 'weak'], LAB_KINDS, ['m']);
  assert.deepEqual(same.agents, ['m', 'm', 'm']);
  assert.deepEqual(same.effortByLab, ['high', 'low', 'low']);
  assert.deepEqual(same.repairsByLab, [2, 0, 0]);
  assert.deepEqual(same.labKinds, ['strong', 'weak', 'weak']);
  assert.deepEqual(Object.keys(same.kinds!), ['strong', 'weak']);
  // A kind can name its own model; the others keep their entry of --agents.
  const strong = parseKind('model=code:sonnet,repairs=3', LAB_KINDS.strong);
  assert.deepEqual(strong, { model: 'code:sonnet', effort: 'high', repairs: 3 });
  const mixed = labOptions(['strong', 'weak'], { ...LAB_KINDS, strong }, ['x', 'code:haiku']);
  assert.deepEqual(mixed.agents, ['code:sonnet', 'code:haiku']);
  assert.throws(() => labOptions(['strong', 'huge'], LAB_KINDS, ['m']), /unknown kind huge/);
  assert.throws(() => labOptions(['strong', 'weak', 'weak'], LAB_KINDS, ['a', 'b']), /one model for all labs or one per lab/);
  assert.throws(() => parseKind('effort=max', LAB_KINDS.weak), /cannot read/);
  // Claude Code labs: the kind's effort is passed on; without kinds the call is as before.
  assert.deepEqual(codeArgs('haiku', 's', 'low').slice(0, 5), ['-p', '--model', 'haiku', '--effort', 'low']);
  assert.ok(!codeArgs('haiku', 's').includes('--effort'));
  // No hook of the user's runs in a lab's call: the settings passed turn them all off.
  const args = codeArgs('haiku', 's', 'high');
  assert.deepEqual(JSON.parse(args[args.indexOf('--settings') + 1]), { disableAllHooks: true });
});

const base: CommunityOptions = { rules: 'shared', alpha: 1, agents: ['a'], budget: 0.2, rounds: 4, repairs: 1, mint: 0, effort: 'medium', knowledge: 'off', domain: 'code', problems: 'tiny' as never, mayStop: false, follow: 0.5, epoch: 2 };

test('labs: bad kinds stop the run before it starts', () => {
  const ok = { ...base, ...labOptions(['strong', 'weak'], LAB_KINDS, ['a']) };
  assert.deepEqual(checkOptions(ok), []);
  assert.ok(checkOptions({ ...ok, labKinds: ['strong'] }).some((e) => /one kind per lab/.test(e)));
  assert.ok(checkOptions({ ...ok, labKinds: ['strong', 'odd'] }).some((e) => /kind odd is not defined/.test(e)));
  // The single agent keeps the first lab's kind.
  assert.deepEqual(societyOptions('single', ok).labKinds, ['strong']);
});

test('labs: a run with strong and weak labs saves the kinds, prices each lab by its model, and reports per kind', async () => {
  const kinds = { ...LAB_KINDS, strong: parseKind('model=big', LAB_KINDS.strong) };
  const opts = { ...base, ...labOptions(['strong', 'strong', 'weak', 'weak'], kinds, ['small']) };
  const root = mkdtempSync(join(tmpdir(), 'oso-labs-'));
  // The reference price of each lab's own model: the strong model costs three times the weak one a call.
  const price = (m: string) => (m === 'big' ? 0.03 : 0.01);
  const r = await runCommunity(opts, (com, i) => referenceAgent(com, i), price, 'labs', () => {}, root);
  assert.ok(r.audit?.ok, r.audit?.problems.join('; ') ?? 'no audit');
  const saved = JSON.parse(readFileSync(join(root, 'labs', 'options.json'), 'utf8')) as CommunityOptions;
  assert.deepEqual(saved.labKinds, ['strong', 'strong', 'weak', 'weak']);
  assert.deepEqual(saved.kinds, { strong: { model: 'big', effort: 'high', repairs: 2 }, weak: { effort: 'low', repairs: 0 } });
  assert.deepEqual(saved.agents, ['big', 'big', 'small', 'small']);
  assert.deepEqual(saved.repairsByLab, [2, 2, 0, 0]);
  for (const a of r.actions.filter((x) => x.turns > 0)) {
    assert.equal(a.model, opts.agents[a.agent]);
    assert.ok(Math.abs(costOf(a) / a.turns - price(a.model)) < 1e-12, `lab ${a.agent + 1} pays its own model's price`);
  }
  // Money in epochs: one release an epoch, each adding up to that epoch's money; the first is equal.
  assert.equal(r.releases?.length, 2);
  for (const e of r.releases!) assert.ok(Math.abs(e.amounts.reduce((x, y) => x + y, 0) - 0.4) < 1e-12);
  const by = stats(r).byKind;
  assert.deepEqual(by.map((k) => [k.kind, k.labs]), [['strong', 2], ['weak', 2]]);
  assert.equal(by[0].moneyShare?.[0], 0.5);
  assert.ok(Math.abs(by[0].moneyShare![1] + by[1].moneyShare![1] - 1) < 1e-12);
  const sum = (f: (k: (typeof by)[number]) => number) => by.reduce((a, k) => a + f(k), 0);
  assert.equal(sum((k) => k.targets), stats(r).targetsSolved);
  assert.ok(Math.abs(sum((k) => k.earnings) - r.earnings.reduce((a, b) => a + b, 0)) < 1e-9);
  assert.ok(Math.abs(sum((k) => k.spent) - stats(r).spent) < 1e-9);
  assert.ok(Math.abs(sum((k) => k.money) - r.released!.reduce((a, b) => a + b, 0)) < 1e-9);
  // The summary's lines and table.
  assert.deepEqual(kindLines(opts), ['strong (labs 1, 2): `big`, effort high, 2 repairs', 'weak (labs 3, 4): `small`, effort low, 0 repairs']);
  const table = byKindTable([{ name: 'Shared library', results: [r] }]);
  assert.match(table, /\| Shared library \| strong \| 2 \|/);
  assert.match(table, /share of money by epoch/);
  assert.match(table, /50% → \d+%/);
  // A run without kinds reports none.
  assert.deepEqual(statsByKind({ ...r, opts: base }, costOf), []);
  assert.equal(byKindTable([{ name: 'x', results: [{ ...r, opts: base }] }]), '');
});

test('labs: the command takes --labs, with --follow and --epoch, and the summary and Live snapshot show the kinds', () => {
  const id = `stub-labs-${process.pid}`;
  const clean = () => { for (const dir of [RUNS, join(RESULTS_DIR, 'community')]) for (const n of existsSync(dir) ? readdirSync(dir) : []) if (n.startsWith(id)) rmSync(join(dir, n), { recursive: true, force: true }); };
  const cli = (...extra: string[]) => spawnSync(process.execPath, ['src/lean/cli.ts', 'community', '--stub', '--domain', 'code', '--problems', 'tiny', '--agents', 'a', '--repeats', '1', '--run', id, ...extra],
    { cwd: ROOT, encoding: 'utf8', env: { ...process.env, GIT_DIR: join(tmpdir(), 'no-such-repo') } });
  clean();
  try {
    const bad = cli('--societies', 'shared', '--labs', 'strong,huge', '--dry-run');
    assert.notEqual(bad.status, 0);
    assert.match(bad.stderr, /unknown kind huge/);
    const r = cli('--societies', 'shared,oso-0.2', '--labs', 'strong,weak,weak', '--weak', 'repairs=1', '--follow', '0.5', '--epoch', '2', '--rounds', '4', '--may-stop', 'no');
    assert.equal(r.status, 0, r.stderr);
    assert.match(r.stdout, /strong \(lab 1\): `a`, effort high, 2 repairs/);
    assert.match(r.stdout, /weak \(labs 2, 3\): `a`, effort low, 1 repair\b/);
    const summary = readFileSync(join(RESULTS_DIR, 'community', id, 'summary.md'), 'utf8');
    assert.match(summary, /labs of different strength\. strong \(lab 1\)/);
    assert.match(summary, /## By kind of lab/);
    assert.match(summary, /\| OSO, α 0\.2 \(public at once · α 0\.2 · [^)]*\) \| weak \| 2 \|/);
    const data = JSON.parse(readFileSync(join(RESULTS_DIR, 'community', id, 'data.json'), 'utf8')) as { runs: { stats: { byKind: { kind: string }[] } }[] };
    assert.deepEqual(data.runs[0].stats.byKind.map((k) => k.kind), ['strong', 'weak']);
    const snap = liveSnapshot(id);
    assert.deepEqual(snap.about?.labKinds, ['strong', 'weak', 'weak']);
    assert.equal(snap.about?.kinds?.length, 2);
    const rep = snap.setups[0].reps[0] as { byKind?: { kind: string; moneyShare?: number[] }[] };
    assert.deepEqual(rep.byKind?.map((k) => k.kind), ['strong', 'weak']);
    assert.equal(rep.byKind?.[0].moneyShare?.length, 2);
  } finally { clean(); }
});

test('simulation: a weak lab (lemmaSkill below 1) rarely proves a hidden lemma but proves targets; the default is unchanged', () => {
  const sc = loadScenario('nt3-tree');
  // Every archetype has lemmaSkill 1 unless it says otherwise, so runs without weak labs are as before.
  for (const t of Object.values(sc.agents.archetypes)) assert.equal(t.lemmaSkill, 1);
  const plain = sc.agents.archetypes.plain;
  const agent = (lemmaSkill: number) => ({ id: 0, archetype: 'x', traits: { ...plain, lemmaSkill }, specialty: null });
  assert.equal(skillIn(agent(0.1), 0, sc.agents.specialist, true), 0.1);
  assert.equal(skillIn(agent(0.1), 0, sc.agents.specialist, false), 1);
  assert.equal(skillIn(agent(1), 0, sc.agents.specialist, true), 1);
  // 2 strong and 2 weak labs, everything public at once: strong labs prove most hidden lemmas, weak labs still prove targets.
  const mixed = loadScenario('nt3-tree', { 'agents.archetypes.strong': plain, 'agents.archetypes.weak': { ...plain, lemmaSkill: 0.1 }, 'agents.mix.plain': 0, 'agents.mix.strong': 2, 'agents.mix.weak': 2,
    rules: { alpha: 1, visibility: { kind: 'immediate' } } });
  let lemmasWeak = 0, lemmas = 0, targetsWeak = 0;
  for (const seed of [1, 2, 3]) {
    const { world, events, agents } = traceRun(mixed, seed);
    assert.deepEqual(agents.map((a) => a.archetype), ['strong', 'strong', 'weak', 'weak']);
    const seen = new Set<number>();
    for (const e of events) if (e.k === 'attempt' && e.ok && !seen.has(e.x)) {
      seen.add(e.x);
      if (world.isTarget[e.x]) { if (e.a >= 2) targetsWeak++; } else { lemmas++; if (e.a >= 2) lemmasWeak++; }
    }
  }
  assert.ok(lemmasWeak / lemmas < 0.25, `weak labs first proved ${lemmasWeak} of ${lemmas} hidden lemmas`);
  assert.ok(targetsWeak > 0, 'weak labs prove targets');
});

test('nt3 simulation: ranges use Student t, one run prints no range, and the four money rules are reported', () => {
  // The 97.5% points of Student t (tables): 1, 2, 4, 9, 29 and 399 degrees of freedom.
  for (const [df, t] of [[1, 12.706], [2, 4.303], [4, 2.776], [9, 2.262], [29, 2.045], [399, 1.966]]) assert.ok(Math.abs(t975(df) - t) < 0.001, `df ${df}`);
  assert.ok(Number.isNaN(t975(0)));
  const run = (seeds: string) => spawnSync(process.execPath, ['scripts/sim-nt3.ts', '--seeds', seeds, '--x', '300'], { cwd: ROOT, encoding: 'utf8' }).stdout;
  const one = run('1');
  assert.match(one, /\| Setup \| f 0\.5, 4 epochs \| f 0, 4 epochs \| all at the start \| equal, each round \|/);
  const row = (text: string, name: string) => text.split('\n').find((l) => l.startsWith(`| ${name} |`))!;
  assert.ok(!/\(/.test(row(one, 'Sharing only')), 'one run: no range');
  assert.ok(!/\(/.test(row(one, 'OSO − sharing')), 'one run: no range on a gap');
  const two = run('2');
  assert.match(row(two, 'Sharing only'), /\(.* to .*\)/);
});

test('simulation: with fixed money the rules change results only through what labs choose; race skill is a check, off by default', () => {
  const plain = loadScenario('nt3-tree').agents.archetypes.plain;
  const mixed = (alpha: number, decider: Record<string, unknown>) => loadScenario('nt3-tree', { 'budget.X': 600, 'agents.archetypes.strong': plain, 'agents.archetypes.weak': { ...plain, lemmaSkill: 0.1 },
    'agents.mix.plain': 0, 'agents.mix.strong': 2, 'agents.mix.weak': 2, 'budget.allocation': { kind: 'earnings-share', rho: 0, smoothing: 0.7, epochs: 1, release: 'epoch' },
    'behaviour.decider': decider, rules: { alpha, visibility: { kind: 'immediate' } } });
  const tries = (sc: ReturnType<typeof loadScenario>) => traceRun(sc, 3).events.filter((e) => e.k === 'attempt').map((e) => (e.k === 'attempt' ? `${e.a}:${e.x}:${e.ok}` : '')).join(' ');
  // Labs that choose at random do the same at α 1 and α 0.2: flow-back moves money, and here money is fixed.
  assert.equal(tries(mixed(1, { kind: 'random', publish: 1 })), tries(mixed(0.2, { kind: 'random', publish: 1 })));
  // Labs that choose by expected value do not.
  assert.notEqual(tries(mixed(1, { kind: 'formula' })), tries(mixed(0.2, { kind: 'formula' })));
  // The default is race even; race skill changes what weak labs try.
  assert.equal(tries(mixed(0.2, { kind: 'formula' })), tries(mixed(0.2, { kind: 'formula', race: 'even' })));
  assert.notEqual(tries(mixed(0.2, { kind: 'formula' })), tries(mixed(0.2, { kind: 'formula', race: 'skill' })));
  assert.throws(() => traceRun(mixed(0.2, { kind: 'formula', race: 'odd' }), 1), /race must be even or skill/);
});

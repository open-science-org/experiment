// What the simulation predicts about getting past bottlenecks on a coding set's reference graph, free, before any
// paid run (no write-up in docs/ai-agent-results.md yet). The graph is the set's own: every reference function a result, its
// calls its prerequisites, every posted target a bounty of 100 (as in code runs). Labs as in the code runs: 2 strong
// and 6 weak (a weak lab's chance on results that are not posted targets × --gap), money follows earnings (f 0.5 in
// 4 epochs). Five setups. For each: the share of the named bottlenecks a run gets past (95% ranges, Student t),
// targets solved, and how much runs spread.
//
//   node scripts/sim-bottlenecks.ts [--seeds 300] [--eta 0.6] [--gap 0.1] [--sets trio:T5,T17,T29 sql40:T6,T15,T21,T31]
//
//   node scripts/sim-bottlenecks.ts --alone [--seeds 4000] [--eta 0.6] [--money 1] [--sets db]
//
// --alone: one lab against a group with the same total money, on targets solved (no bottlenecks named). Identical labs,
// equal fixed budgets: one lab with all the money; four labs that share nothing (four runs of one lab with a quarter
// each; a target counts when any of them solves it); four labs with everything public at once; one lab with half the
// money. Money in all: --money times one pass of the graph (the expected attempts to prove each result once).
//
// Needs each set's reference on this computer (code/<set>/reference.py; private for most sets, public for db); the graph
// is written to a temporary folder only, never into the repository.
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { codeDomain } from '../src/code/domain.ts';
import { loadScenario } from '../src/engine/config.ts';
import { traceRun } from '../src/engine/model.ts';
import { t975 } from '../src/report/student.ts';

const args = process.argv.slice(2);
const opt = (k: string, d: string) => (args.includes(`--${k}`) ? args[args.indexOf(`--${k}`) + 1] : d);
const alone = args.includes('--alone');
const seeds = Number(opt('seeds', alone ? '4000' : '300')), eta = Number(opt('eta', '0.6')), gap = Number(opt('gap', '0.1'));
const money = Number(opt('money', '1'));
if (!(money > 0)) throw new Error('--money must be above 0');
const sets = (args.includes('--sets') ? args.slice(args.indexOf('--sets') + 1).filter((a) => !a.startsWith('--')) : alone ? ['db'] : ['trio:T5,T17,T29', 'sql40:T6,T15,T21,T31'])
  .map((s) => { const [set, gates] = s.split(':'); return { set, gates: gates ? gates.split(',') : [] }; });

const SETUPS = [
  { label: 'Traditional', rules: { alpha: 1, visibility: { kind: 'finished-only' } } },
  { label: 'Sharing only', rules: { alpha: 1, visibility: { kind: 'immediate' } } },
  { label: 'OSO α 0.2', rules: { alpha: 0.2, visibility: { kind: 'immediate' } } },
  { label: 'Public when used', rules: { alpha: 1, visibility: { kind: 'when-used' } } },
  { label: 'OSO α 0.2, public when used', rules: { alpha: 0.2, visibility: { kind: 'when-used' } } },
];
const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / Math.max(1, xs.length);
const sd = (xs: number[]) => { const m = mean(xs); return Math.sqrt(xs.reduce((a, b) => a + (b - m) ** 2, 0) / Math.max(1, xs.length - 1)); };
const half = (xs: number[]) => (xs.length > 1 ? (t975(xs.length - 1) * sd(xs)) / Math.sqrt(xs.length) : NaN);
const est = (xs: number[], d = 1) => `${mean(xs).toFixed(d)} (${(mean(xs) - half(xs)).toFixed(d)} to ${(mean(xs) + half(xs)).toFixed(d)})`;
const pct = (xs: number[]) => `${Math.round(mean(xs) * 100)}% (${Math.round(Math.max(0, mean(xs) - half(xs)) * 100)} to ${Math.round(Math.min(1, mean(xs) + half(xs)) * 100)})`;

/** The set's reference graph as an anonymous world file: results by depth, calls as prerequisites. */
function worldOf(set: string): string {
  const d = codeDomain(set);
  const tasks = [...d.tasks].sort((a, b) => a.depth - b.depth);
  const id = new Map(tasks.map((t) => [t.name, t.publicId]));
  const nodes = tasks.map((t) => ({ id: id.get(t.name)!, area: 0, ...(t.uses.length ? { prereqs: t.uses.map((u) => id.get(u)!) } : {}), ...(t.posted ? { bounty: 100 } : {}) }));
  const file = join(mkdtempSync(join(tmpdir(), 'oso-sim-')), `${set}.json`);
  writeFileSync(file, JSON.stringify({ source: `code set ${set}, reference graph (anonymous)`, nodes }));
  return file;
}

/** --alone: targets solved by one lab, by four apart, by four sharing and by one lab with half the money. */
function againstOne(set: string): string[] {
  const path = worldOf(set);
  const plain = loadScenario('nt3-tree').agents.archetypes.plain;
  const patch = { 'world.path': path, 'world.areas': 1, 'success.eta': eta, 'agents.archetypes.plain': plain, 'agents.mix.plain': 1 };
  const probe = traceRun(loadScenario('nt3-tree', patch), 1).world;
  const pass = Math.round(probe.p.reduce((a, p) => a + 1 / p, 0)), X = Math.round(money * pass);
  const scenario = (labs: number, money: number) => loadScenario('nt3-tree', patch, { 'agents.mix.plain': labs, 'budget.X': money, 'budget.maxPerRound': null, 'budget.allocation': { kind: 'equal' }, rules: { alpha: 1, visibility: { kind: 'immediate' } } });
  const solved = (labs: number, money: number, seed: number) => {
    const { world, events } = traceRun(scenario(labs, money), seed);
    return events.flatMap((e) => (e.k === 'attempt' && e.ok && world.isTarget[e.x] ? [e.x] : []));
  };
  const each = Array.from({ length: seeds }, (_, i) => i + 1);
  const one = each.map((s) => new Set(solved(1, X, s)).size);
  const halved = each.map((s) => new Set(solved(1, X / 2, s)).size);
  // Four labs apart: four lone runs with seeds of their own.
  const apart = each.map((s) => new Set([0, 1, 2, 3].flatMap((k) => solved(1, X / 4, seeds + 4 * s + k))).size);
  const shared = each.map((s) => new Set(solved(4, X, s)).size);
  // Runs of different setups are not paired.
  const minus = (a: number[], b: number[]) => {
    const d = mean(a) - mean(b), h = t975(seeds - 1) * Math.sqrt((sd(a) ** 2 + sd(b) ** 2) / seeds);
    const n = (x: number) => x.toFixed(1).replace(/^-(?=0\.0$)/, '').replace('-', '−');
    return `${Number(d.toFixed(1)) > 0 ? '+' : ''}${n(d)} (${n(d - h)} to ${n(d + h)})`;
  };
  const nTargets = probe.isTarget.filter(Boolean).length;
  return [`## ${set}`, '', `${probe.n} results, ${nTargets} targets; identical labs; equal fixed budgets; money ${X} in all (${money === 1 ? 'one pass' : `${money} of one pass of ${pass}`}), half of it ${X / 2}; ${scenario(1, X).budget.rounds} rounds; p = 0.5 · ${eta}^(level − 1); ${seeds} runs a row, 95% ranges (Student t).`, '',
    `| Setup | Targets solved of ${nTargets} |`, '| --- | --- |',
    `| One lab, all the money | ${est(one)} |`, `| Four labs, nothing shared | ${est(apart)} |`, `| Four labs, everything public at once | ${est(shared)} |`, `| One lab, half the money | ${est(halved)} |`, '',
    '| Difference | Targets |', '| --- | --- |',
    `| Collective gain: four sharing minus one lab | ${minus(shared, one)} |`, `| Control: one lab minus one lab with half | ${minus(one, halved)} |`, `| What sharing adds: four sharing minus four apart | ${minus(shared, apart)} |`, ''];
}

const L: string[] = [];
for (const { set, gates } of sets) {
  if (alone) { L.push(...againstOne(set)); continue; }
  const path = worldOf(set);
  const plain = loadScenario('nt3-tree').agents.archetypes.plain;
  const patch = { 'world.path': path, 'world.areas': 1, 'success.eta': eta, 'agents.archetypes.strong': plain, 'agents.archetypes.weak': { ...plain, lemmaSkill: gap }, 'agents.mix.plain': 0, 'agents.mix.strong': 2, 'agents.mix.weak': 6 };
  const probe = traceRun(loadScenario('nt3-tree', patch), 1).world;
  const X = Math.round(probe.p.reduce((a, p) => a + 1 / p, 0));
  const rounds = loadScenario('nt3-tree', patch).budget.rounds!;
  const nTargets = probe.isTarget.filter(Boolean).length;
  L.push(`## ${set}`, '', `${probe.n} results, ${nTargets} targets; bottlenecks ${gates.join(', ')}; 2 strong and 6 weak labs (weak × ${gap} on results that are not targets); money ${X} (one pass), f 0.5 in 4 epochs, at most twice the even rate a round; ${rounds} rounds; p = 0.5 · ${eta}^(level − 1); ${seeds} runs a row, 95% ranges (Student t).`, '');
  L.push(`| Setup | Targets solved of ${nTargets} | Spread of targets (SD) | Share of bottlenecks past | ${gates.map((g) => `Past ${g}`).join(' | ')} | Runs past all or none |`, `| ${['---', '---', '---', '---', ...gates.map(() => '---'), '---'].join(' | ')} |`);
  for (const s of SETUPS) {
    const sc = loadScenario('nt3-tree', patch, { 'budget.X': X, 'budget.maxPerRound': 2 * X / (4 * rounds), 'budget.allocation': { kind: 'earnings-share', rho: 0.5, smoothing: 0.7, epochs: 4, release: 'epoch' }, rules: s.rules });
    const targets: number[] = [], share: number[] = [], each = gates.map(() => [] as number[]), allOrNone: number[] = [];
    for (let seed = 1; seed <= seeds; seed++) {
      const { world, events } = traceRun(sc, seed);
      const proved = new Set<number>();
      for (const e of events) if (e.k === 'attempt' && e.ok) proved.add(e.x);
      targets.push([...proved].filter((x) => world.isTarget[x]).length);
      const past = gates.map((g) => proved.has(world.names!.indexOf(g)) ? 1 : 0);
      past.forEach((p, k) => each[k].push(p));
      share.push(mean(past));
      allOrNone.push(past.every((p) => p === past[0]) ? 1 : 0);
    }
    L.push(`| ${s.label} | ${est(targets)} | ${sd(targets).toFixed(1)} | ${pct(share)} | ${each.map(pct).join(' | ')} | ${pct(allOrNone)} |`);
  }
  L.push('');
}
L.push(`Command: \`node scripts/sim-bottlenecks.ts${alone ? ' --alone' : ''}${alone && money !== 1 ? ` --money ${money}` : ''} --seeds ${seeds} --eta ${eta}${alone ? '' : ` --gap ${gap}`} --sets ${sets.map((s) => (s.gates.length ? `${s.set}:${s.gates.join(',')}` : s.set)).join(' ')}\`.`);
console.log(L.join('\n'));

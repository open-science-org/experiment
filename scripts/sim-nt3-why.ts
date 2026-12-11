// Where the attempts go on the nt3 tree (scripts/sim-nt3.ts): for sharing only and OSO α 0.2 under one money
// rule, what labs of each kind attempt (posted targets or hidden lemmas, and at which level), how often it works,
// how much money goes to results already proved, and which targets stay unproved. From the simulation's own trace.
//
//   node scripts/sim-nt3-why.ts [--seeds 200] [--eta 0.6] [--x 10694] [--labs 2s2w] [--gap 0.1]
//                               [--money start|epochs0|epochs|round] [--alpha 0.2] [--decider formula|random]
//                               [--race even|skill]
//
// --decider random: labs pick what to attempt at random, so the rules cannot change their choices.
// --race skill: a check, not the default. A lab counts its chance of being first by its skill against the others'
// (the formula decider's `race`), so a weak lab knows the strong ones will mostly get a hidden lemma first.
import { loadScenario } from '../src/engine/config.ts';
import { traceRun } from '../src/engine/model.ts';

const args = process.argv.slice(2);
const opt = (k: string, d: string) => (args.includes(`--${k}`) ? args[args.indexOf(`--${k}`) + 1] : d);
const seeds = Number(opt('seeds', '200')), eta = Number(opt('eta', '0.6')), X = Number(opt('x', '10694'));
const mix = /^(\d)s(\d)w$/.exec(opt('labs', '2s2w'))!;
const nStrong = Number(mix[1]), gap = Number(opt('gap', '0.1')), alpha = Number(opt('alpha', '0.2'));
const MONEY: Record<string, Record<string, unknown>> = {
  epochs: { kind: 'earnings-share', rho: 0.5, smoothing: 0.7, epochs: 4, release: 'epoch' },
  epochs0: { kind: 'earnings-share', rho: 0, smoothing: 0.7, epochs: 4, release: 'epoch' },
  start: { kind: 'earnings-share', rho: 0, smoothing: 0.7, epochs: 1, release: 'epoch' },
  round: { kind: 'earnings-share', rho: 0, smoothing: 0.7, epochs: null, release: 'round' },
};
const money = opt('money', 'start');
const plain = loadScenario('nt3-tree').agents.archetypes.plain;
const decider = opt('decider', 'formula');
const race = opt('race', 'even');
const base = {
  'success.eta': eta, 'budget.X': X, 'budget.maxPerRound': 2 * X / (4 * 40), 'budget.allocation': MONEY[money],
  'agents.archetypes.strong': plain, 'agents.archetypes.weak': { ...plain, lemmaSkill: gap }, 'agents.mix.plain': 0, 'agents.mix.strong': nStrong, 'agents.mix.weak': 4 - nStrong,
  'behaviour.decider': decider === 'random' ? { kind: 'random', publish: 1 } : { kind: 'formula', race },
};
const SETUPS = [
  { label: 'Sharing only', rules: { alpha: 1, visibility: { kind: 'immediate' } } },
  { label: `OSO α ${alpha}`, rules: { alpha, visibility: { kind: 'immediate' } } },
];
const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / Math.max(1, xs.length);

console.log(`nt3 tree, ${nStrong} strong + ${4 - nStrong} weak labs (weak × ${gap} on hidden lemmas), η ${eta}, money ${X} (${money}), decider ${decider}${race !== 'even' ? `, race by ${race}` : ''}; ${seeds} runs. Means a run.\n`);
for (const s of SETUPS) {
  const acc: Record<string, number[]> = {};
  const add = (k: string, v: number) => { (acc[k] ??= []).push(v); };
  const unproved: Record<number, number> = {}; let levels: number[] = [], isT: boolean[] = [];
  for (let seed = 1; seed <= seeds; seed++) {
    const { world, events, agents, result } = traceRun(loadScenario('nt3-tree', { ...base, rules: s.rules }), seed);
    levels = world.level; isT = world.isTarget;
    const strong = agents.map((a) => a.archetype !== 'weak');
    const c: Record<string, number> = {};
    const inc = (k: string, v = 1) => { c[k] = (c[k] ?? 0) + v; };
    const proved = new Set<number>();
    // What is within reach of everyone at each moment: results whose parents are all proved.
    for (const e of events) {
      if (e.k !== 'attempt') continue;
      const who = strong[e.a] ? 'strong' : 'weak', what = world.isTarget[e.x] ? 'target' : 'lemma';
      inc(`${who} tries, ${what}`);
      if (e.ok) inc(`${who} proofs, ${what}`);
      if (proved.has(e.x)) inc(`${who} tries on a result already proved`);
      inc(`${who} sum of level`, world.level[e.x]);
      inc(`${who} tries`);
      if (!world.isTarget[e.x] && world.level[e.x] >= 10) inc(`${who} tries, lemma at level 10+`);
      if (world.isTarget[e.x] && world.level[e.x] >= 13) inc(`${who} tries, target at level 13`);
      if (e.ok) proved.add(e.x);
    }
    for (const k of ['strong', 'weak']) for (const w of ['target', 'lemma']) { add(`${k} tries, ${w}`, c[`${k} tries, ${w}`] ?? 0); add(`${k} proofs, ${w}`, c[`${k} proofs, ${w}`] ?? 0); }
    for (const k of ['strong', 'weak']) {
      add(`${k} tries on a result already proved`, c[`${k} tries on a result already proved`] ?? 0);
      add(`${k} mean level tried`, (c[`${k} sum of level`] ?? 0) / Math.max(1, c[`${k} tries`] ?? 0));
      add(`${k} tries, lemma at level 10+`, c[`${k} tries, lemma at level 10+`] ?? 0);
      add(`${k} tries, target at level 13`, c[`${k} tries, target at level 13`] ?? 0);
    }
    add('targets proved', result.targetsSolved);
    add('lemmas proved', [...proved].filter((x) => !world.isTarget[x]).length);
    add('money spent', result.spend);
    add('targets within reach but unproved at the end', world.targets.filter((t) => !proved.has(t) && world.prereqs[t].every((p) => proved.has(p))).length);
    add('targets out of reach at the end', world.targets.filter((t) => !proved.has(t) && !world.prereqs[t].every((p) => proved.has(p))).length);
    for (let x = 0; x < world.n; x++) if (!proved.has(x)) unproved[x] = (unproved[x] ?? 0) + 1;
  }
  console.log(`## ${s.label}`);
  for (const [k, v] of Object.entries(acc)) console.log(`  ${k.padEnd(48)} ${mean(v).toFixed(1)}`);
  const byLevel: Record<string, number> = {};
  for (const [x, n] of Object.entries(unproved)) { const k = `${isT[Number(x)] ? 'target' : 'lemma'} level ${levels[Number(x)]}`; byLevel[k] = (byLevel[k] ?? 0) + n / seeds; }
  console.log(`  unproved at the end, by kind and level: ${Object.entries(byLevel).sort().map(([k, n]) => `${k}: ${n.toFixed(1)}`).join('; ')}\n`);
}

// The nt3 design's first check, free: the simulation on the number theory set's reference tree
// (config/scenarios/nt3-tree.yaml), with the Lean runs' rewards (no knowledge reward, m 0, bounty by depth).
// Three setups (traditional, sharing only, OSO α 0.2), each under four money rules:
//   f 0.5, 4 epochs     money follows earnings, released in 4 epochs (as --follow 0.5 --epoch 4)
//   f 0, 4 epochs       the clean control: the same 4 releases, always split equally
//   all at the start    as the Lean fixed-budget runs: each lab has its whole budget from round 1
//   equal, each round   equal money every round (the control of the first version of this check, for reference)
// Reports targets proved with 95% ranges (Student t), the gaps, how often each hub is proved and by whom, and
// whether money moves to hub authors.
//
//   node scripts/sim-nt3.ts [--seeds 400] [--eta 0.6] [--x <money>] [--cap <per round>] [--hubs T-14,T-29,T-24,T-05] [--save]
//                           [--labs 2s2w] [--gap 0.1] [--race skill] [--used] [--each-follow]
//
// --labs 2s2w: 2 strong and 2 weak labs (1s3w: 1 and 3) in place of 4 identical ones. A weak lab's success chance on
// results that are not posted targets is multiplied by --gap (lemmaSkill, docs/equations.md section 4): it rarely
// proves a hub, but finishes a posted target as well as a strong lab once it knows what the target rests on.
// The summary then also reports by kind; saved under results/sim-nt3/labs-<mix>-gap-<gap>/.
// --race skill: a check on the labs' choice rule (the formula decider's `race`): a lab counts its chance of being
// first by its skill against the others', so a weak lab knows the strong ones mostly get a hidden lemma first.
//
// --cap: most money an agent spends in one round (budget.maxPerRound), so money released at an epoch's start
// is spent through the epoch, as a Lean lab takes one turn a round; default twice the even rate X / (4 · 40).
// 0: no cap (an agent spends a whole epoch's money in its first round).
// --save writes results/sim-nt3/eta-<η>-x-<money>/summary.md and data.json. Hubs are named by anonymous id only.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { loadScenario } from '../src/engine/config.ts';
import { traceRun } from '../src/engine/model.ts';
import { RESULTS_DIR } from '../src/paths.ts';
import { t975 } from '../src/report/student.ts';

const args = process.argv.slice(2);
const opt = (k: string, d: string) => (args.includes(`--${k}`) ? args[args.indexOf(`--${k}`) + 1] : d);
const seeds = Number(opt('seeds', '400'));
const eta = Number(opt('eta', '0.6'));
const hubIds = opt('hubs', 'T-14,T-29,T-24,T-05').split(',');
// Strong and weak labs: how many of each, and the weak labs' factor on hidden lemmas.
const mixArg = opt('labs', '');
const mix = /^(\d)s(\d)w$/.exec(mixArg);
if (mixArg && (!mix || Number(mix[1]) + Number(mix[2]) !== 4)) throw new Error('--labs must be like 2s2w or 1s3w: strong and weak labs, 4 in all');
const nStrong = mix ? Number(mix[1]) : 4, lemmaGap = Number(opt('gap', '0.1'));
const plain = loadScenario('nt3-tree').agents.archetypes.plain;
const race = opt('race', 'even');
const labsPatch = mix ? { 'agents.archetypes.strong': plain, 'agents.archetypes.weak': { ...plain, lemmaSkill: lemmaGap }, 'agents.mix.plain': 0, 'agents.mix.strong': nStrong, 'agents.mix.weak': 4 - nStrong, ...(race !== 'even' ? { 'behaviour.decider': { kind: 'formula', race } } : {}) } : (race !== 'even' ? { 'behaviour.decider': { kind: 'formula', race } } : {});

const base = loadScenario('nt3-tree', { 'success.eta': eta });
// Money: one pass at this η (expected attempts to prove each result once) unless --x is given.
const probe = traceRun(base, 1).world;
const onePass = Math.round(probe.p.reduce((a, p) => a + 1 / p, 0));
const X = Number(opt('x', String(onePass)));
const rounds = base.budget.rounds!;
const capArg = Number(opt('cap', String(2 * X / (4 * rounds))));
const cap = capArg > 0 ? capArg : null;

const SETUPS = [
  { label: 'Traditional', rules: { alpha: 1, visibility: { kind: 'finished-only' } } },
  { label: 'Sharing only', rules: { alpha: 1, visibility: { kind: 'immediate' } } },
  { label: 'OSO α 0.2', rules: { alpha: 0.2, visibility: { kind: 'immediate' } } },
  // --used: public when used (a lemma is public once a target of its author rests on it), alone and with flow-back.
  ...(args.includes('--used') ? [
    { label: 'Public when used', rules: { alpha: 1, visibility: { kind: 'when-used' } } },
    { label: 'OSO α 0.2, public when used', rules: { alpha: 0.2, visibility: { kind: 'when-used' } } },
  ] : []),
];
const MONEY = [
  { label: 'f 0.5, 4 epochs', allocation: { kind: 'earnings-share', rho: 0.5, smoothing: 0.7, epochs: 4, release: 'epoch' } },
  { label: 'f 0, 4 epochs', allocation: { kind: 'earnings-share', rho: 0, smoothing: 0.7, epochs: 4, release: 'epoch' } },
  { label: 'all at the start', allocation: { kind: 'earnings-share', rho: 0, smoothing: 0.7, epochs: 1, release: 'epoch' } },
  { label: 'equal, each round', allocation: { kind: 'earnings-share', rho: 0, smoothing: 0.7, epochs: null, release: 'round' } },
  // --each-follow: f 0.5 released each round (as --follow 0.5 with no --epoch; the funding timing test, docs/funding-timing-test.md).
  ...(args.includes('--each-follow') ? [{ label: 'f 0.5, each round', allocation: { kind: 'earnings-share', rho: 0.5, smoothing: 0.7, epochs: null, release: 'round' } }] : []),
];
const head = MONEY.map((m) => m.label).join(' | '), rule = MONEY.map(() => '---').join(' | ');

const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / Math.max(1, xs.length);
const sd = (xs: number[]) => { const m = mean(xs); return Math.sqrt(xs.reduce((a, b) => a + (b - m) ** 2, 0) / Math.max(1, xs.length - 1)); };
/** Half the 95% range of a mean (Student t, n − 1 degrees of freedom); NaN for one run: no range. */
const half = (xs: number[]) => (xs.length > 1 ? (t975(xs.length - 1) * sd(xs)) / Math.sqrt(xs.length) : NaN);
const est = (xs: number[], d = 1) => (!xs.length ? '–' : xs.length < 2 ? mean(xs).toFixed(d) : `${mean(xs).toFixed(d)} (${(mean(xs) - half(xs)).toFixed(d)} to ${(mean(xs) + half(xs)).toFixed(d)})`);
const pct = (xs: number[]) => (!xs.length ? '–' : xs.length < 2 ? `${Math.round(mean(xs) * 100)}%` : `${Math.round(mean(xs) * 100)}% (${Math.round(Math.max(0, mean(xs) - half(xs)) * 100)} to ${Math.round(Math.min(1, mean(xs) + half(xs)) * 100)})`);
/** Difference of two independent means, with its 95% range (Student t, degrees of freedom from the smaller group, as in src/lean/societies.ts). */
const gap = (a: number[], b: number[]) => {
  const d = mean(a) - mean(b), n = Math.min(a.length, b.length), sign = `${d >= 0 ? '+' : ''}${d.toFixed(1)}`;
  if (n < 2) return sign;
  const h = t975(n - 1) * Math.sqrt(sd(a) ** 2 / a.length + sd(b) ** 2 / b.length);
  return `${sign} (${(d - h).toFixed(1)} to ${(d + h).toFixed(1)})`;
};

interface HubRun { proved: boolean; published: boolean; prover: number; author: number; byStrong: boolean; below: number; belowProved: number; belowByProver: number; flowBack: number; moneyShareAfter: number | null; earnShare: number | null }
interface RunOut { targets: number; spend: number; hubs: Record<string, HubRun>; topMoneyShare: number;
  /** Strong and weak labs: the strong labs' share of the money released after epoch 1, of all earnings, and of the targets first proved. */
  strongLater: number; strongEarn: number | null; strongTargets: number | null;
  /** Where the tries went: the share of each kind's tries that were on hidden lemmas (not posted targets), and the
   *  targets that could be tried at the end (all they rest on proved) but were not proved. */
  strongOnLemmas: number; weakOnLemmas: number | null; inReach: number }

function one(setup: (typeof SETUPS)[number], money: (typeof MONEY)[number], seed: number): RunOut {
  const sc = loadScenario('nt3-tree', { 'success.eta': eta, 'budget.X': X, 'budget.maxPerRound': cap, 'budget.allocation': money.allocation, rules: setup.rules, ...labsPatch });
  const { world, events, result, agents } = traceRun(sc, seed);
  const strong = agents.map((a) => a.archetype !== 'weak');
  const n = world.n, N = 4;
  const firstProver = new Array<number>(n).fill(-1), author = new Array<number>(n).fill(-1), pubRound = new Array<number>(n).fill(-1);
  const flow = new Array<number>(n).fill(0);
  const compute: number[][] = []; let earnings = new Array<number>(N).fill(0);
  const tries = { strong: [0, 0], weak: [0, 0] };
  for (const e of events) {
    if (e.k === 'attempt') tries[strong[e.a] ? 'strong' : 'weak'][world.isTarget[e.x] ? 0 : 1]++;
    if (e.k === 'attempt' && e.ok && firstProver[e.x] < 0) firstProver[e.x] = e.a;
    else if (e.k === 'publish' && author[e.x] < 0) { author[e.x] = e.a; pubRound[e.x] = e.r; }
    else if (e.k === 'pay') { for (const [y, v] of e.to) if (y !== e.x) flow[y] += v; }
    else if (e.k === 'round') { compute.push(e.compute); earnings = e.earnings; }
  }
  const totals = Array.from({ length: N }, (_, a) => compute.reduce((s, c) => s + c[a], 0));
  const all = totals.reduce((a, b) => a + b, 0);
  const hubs: Record<string, HubRun> = {};
  for (const id of hubIds) {
    const h = world.names!.indexOf(id);
    if (h < 0) throw new Error(`no result ${id} in the world`);
    const below = world.targetsBelow[h];
    const belowProved = below.filter((t) => firstProver[t] >= 0);
    const a = author[h];
    // The hub author's share of the money released after the hub was published (a quarter if money ignores it).
    const after = a >= 0 ? compute.slice(pubRound[h]) : [];
    const afterAll = after.reduce((s, c) => s + c.reduce((x, y) => x + y, 0), 0);
    const earnAll = earnings.reduce((x, y) => x + y, 0);
    hubs[id] = {
      proved: firstProver[h] >= 0, published: a >= 0, prover: firstProver[h], author: a, byStrong: firstProver[h] >= 0 && strong[firstProver[h]],
      below: below.length, belowProved: belowProved.length,
      belowByProver: belowProved.filter((t) => firstProver[t] === firstProver[h]).length,
      flowBack: flow[h],
      moneyShareAfter: a >= 0 && afterAll > 0 ? after.reduce((s, c) => s + c[a], 0) / afterAll : null,
      earnShare: a >= 0 && earnAll > 0 ? earnings[a] / earnAll : null,
    };
  }
  // Money released after the first epoch (the first quarter of the rounds), where earnings can have moved it.
  const later = compute.slice(sc.budget.rounds! / 4);
  const laterAll = later.reduce((s, c) => s + c.reduce((x, y) => x + y, 0), 0);
  const earnAll = earnings.reduce((x, y) => x + y, 0);
  const got = world.targets.filter((t) => firstProver[t] >= 0);
  return { targets: result.targetsSolved, spend: result.spend, hubs, topMoneyShare: Math.max(...totals) / all,
    strongLater: laterAll > 0 ? later.reduce((s, c) => s + c.reduce((x, y, a) => x + (strong[a] ? y : 0), 0), 0) / laterAll : nStrong / 4,
    strongEarn: earnAll > 0 ? earnings.reduce((x, y, a) => x + (strong[a] ? y : 0), 0) / earnAll : null,
    strongTargets: got.length ? got.filter((t) => strong[firstProver[t]]).length / got.length : null,
    strongOnLemmas: tries.strong[1] / Math.max(1, tries.strong[0] + tries.strong[1]),
    weakOnLemmas: tries.weak[0] + tries.weak[1] ? tries.weak[1] / (tries.weak[0] + tries.weak[1]) : null,
    inReach: world.targets.filter((t) => firstProver[t] < 0 && world.prereqs[t].every((p) => firstProver[p] >= 0)).length };
}

const out: Record<string, RunOut[]> = {};
const t0 = Date.now();
for (const m of MONEY) for (const s of SETUPS) {
  const key = `${s.label} | ${m.label}`;
  out[key] = Array.from({ length: seeds }, (_, k) => one(s, m, k + 1));
  console.error(`${key}: done (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
}

const L: string[] = [];
L.push(`# The nt3 tree in the simulation (η ${eta})`, '');
L.push(`142 results, 23 targets; ${mix ? `${nStrong} strong and ${4 - nStrong} weak labs (a weak lab's chance on results that are not posted targets is × ${lemmaGap})` : '4 identical labs'}; ${rounds} rounds; money ${X} (${X === onePass ? 'one pass: the expected attempts to prove each result once' : 'set by hand'}); success p = 0.5 · ${eta}^(level − 1); no knowledge reward, m 0, bounty 4 · 2^(depth − 1). ${cap ? `A lab spends at most ${cap.toFixed(0)} a round (twice the even rate), the rest carried over.` : 'No cap on spending per round.'}${race !== 'even' ? ' Check: labs count their chance of being first by skill (race skill).' : ''} ${seeds} run${seeds === 1 ? '' : 's'} per row${seeds > 1 ? '; ranges are 95% (Student t)' : ''}.`, '');
L.push('Money: **f 0.5, 4 epochs** follows earnings; **f 0, 4 epochs** is its clean control (the same 4 releases, split equally); **all at the start** is how the Lean fixed-budget runs work; **equal, each round** is kept for reference.', '');
L.push('## Targets proved (of 23)', '', `| Setup | ${head} |`, `| --- | ${rule} |`);
for (const s of SETUPS) L.push(`| ${s.label} | ${MONEY.map((m) => est(out[`${s.label} | ${m.label}`].map((r) => r.targets))).join(' | ')} |`);
L.push('', '## Gaps in targets proved', '', `| Gap | ${head} |`, `| --- | ${rule} |`);
const col = (s: string, m: string) => out[`${s} | ${m}`].map((r) => r.targets);
L.push(`| Sharing − traditional | ${MONEY.map((m) => gap(col('Sharing only', m.label), col('Traditional', m.label))).join(' | ')} |`);
L.push(`| OSO − sharing | ${MONEY.map((m) => gap(col('OSO α 0.2', m.label), col('Sharing only', m.label))).join(' | ')} |`);
L.push(`| OSO − traditional | ${MONEY.map((m) => gap(col('OSO α 0.2', m.label), col('Traditional', m.label))).join(' | ')} |`);
if (mix) {
  const eq = `${Math.round(nStrong / 4 * 100)}%`;
  L.push('', '## Strong and weak labs', '', `The strong labs' share (they are ${nStrong} of 4 labs: ${eq} if kind does not matter) of the money released in epochs 2 to 4, of all earnings, and of the targets first proved; and the share of runs where a strong lab was first to prove each hub. Where the tries went: the share of each kind's tries spent on hidden lemmas, and the targets left within reach (all they rest on proved) but unproved.`, '');
  L.push(`| Setup | Money | Later money to strong | Earnings to strong | Targets first proved by strong | Strong tries on lemmas | Weak tries on lemmas | Targets in reach, unproved | ${hubIds.map((id) => `${id} by strong`).join(' | ')} |`, `| --- | --- | --- | --- | --- | --- | --- | --- | ${hubIds.map(() => '---').join(' | ')} |`);
  for (const m of MONEY) for (const s of SETUPS) {
    const rs = out[`${s.label} | ${m.label}`];
    const some = (f: (r: RunOut) => number | null) => rs.map(f).filter((x): x is number => x !== null);
    L.push(`| ${s.label} | ${m.label} | ${pct(rs.map((r) => r.strongLater))} | ${pct(some((r) => r.strongEarn))} | ${pct(some((r) => r.strongTargets))} | ${pct(rs.map((r) => r.strongOnLemmas))} | ${pct(some((r) => r.weakOnLemmas))} | ${est(rs.map((r) => r.inReach))} | ${hubIds.map((id) => pct(rs.filter((r) => r.hubs[id].proved).map((r) => +r.hubs[id].byStrong))).join(' | ')} |`);
  }
}
L.push('', '## Hubs', '', 'Proved: share of runs where any lab proved it. Same lab: of the targets below it that were proved, the share proved first by the lab that proved the hub (a quarter if it does not matter). Flow-back: bounty money that reached the hub through targets above it, per run.', '');
L.push('| Hub (targets below) | Setup | Money | Proved | Published | Same lab | Flow-back |', '| --- | --- | --- | --- | --- | --- | --- |');
for (const id of hubIds) for (const m of MONEY) for (const s of SETUPS) {
  const rs = out[`${s.label} | ${m.label}`].map((r) => r.hubs[id]);
  const same = rs.filter((h) => h.proved && h.belowProved > 0).map((h) => h.belowByProver / h.belowProved);
  L.push(`| ${id} (${rs[0].below}) | ${s.label} | ${m.label} | ${pct(rs.map((h) => +h.proved))} | ${pct(rs.map((h) => +h.published))} | ${pct(same)} | ${est(rs.map((h) => h.flowBack), 0)} |`);
}
L.push('', '## Does money move to hub authors?', '', 'The hub author\'s share of the money released after the hub was published (a quarter is an equal split), and of all earnings. Only runs where the hub was published.', '');
L.push('| Hub | Setup | Money share after it, f 0.5 | Earnings share, f 0.5 | Money share after it, f 0 in 4 epochs |', '| --- | --- | --- | --- | --- |');
for (const id of hubIds) for (const s of SETUPS) {
  const get = (m: string, k: 'moneyShareAfter' | 'earnShare') => out[`${s.label} | ${m}`].map((r) => r.hubs[id][k]).filter((x): x is number => x !== null);
  L.push(`| ${id} | ${s.label} | ${pct(get(MONEY[0].label, 'moneyShareAfter'))} | ${pct(get(MONEY[0].label, 'earnShare'))} | ${pct(get(MONEY[1].label, 'moneyShareAfter'))} |`);
}
L.push('', `Richest lab's share of all money: ${SETUPS.map((s) => `${s.label} ${pct(out[`${s.label} | ${MONEY[0].label}`].map((r) => r.topMoneyShare))}`).join('; ')} (f 0.5, 4 epochs).`);
L.push('', `Command: \`node scripts/sim-nt3.ts --seeds ${seeds} --eta ${eta}${opt('x', '') ? ` --x ${X}` : ''}${opt('cap', '') ? ` --cap ${opt('cap', '')}` : ''}${mix ? ` --labs ${mixArg} --gap ${lemmaGap}` : ''}${race !== 'even' ? ` --race ${race}` : ''}${args.includes('--used') ? ' --used' : ''}${args.includes('--each-follow') ? ' --each-follow' : ''}\`.`);
const text = L.join('\n') + '\n';
console.log(text);
if (args.includes('--save')) {
  const dir = join(RESULTS_DIR, 'sim-nt3', ...(mix ? [`labs-${mixArg}-gap-${lemmaGap}`] : []), `eta-${eta}-x-${X}${cap ? '' : '-nocap'}${race !== 'even' ? `-race-${race}` : ''}${args.includes('--used') ? '-used' : ''}${args.includes('--each-follow') ? '-each-follow' : ''}`);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'summary.md'), text);
  const brief = Object.fromEntries(Object.entries(out).map(([k, rs]) => [k, rs.map((r) => [r.targets, ...hubIds.map((id) => r.hubs[id].author)])]));
  writeFileSync(join(dir, 'data.json'), JSON.stringify({ eta, X, rounds, cap, seeds, ...(mix ? { labs: mixArg, gap: lemmaGap } : {}), ...(race !== 'even' ? { race } : {}), columns: ["targets proved", ...hubIds.map((id) => `${id} author (-1: unpublished)`)], runs: brief }));
  console.error(`wrote ${dir}`);
}

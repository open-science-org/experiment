// The nt3 design's first check, free: the simulation on the number theory set's reference tree
// (config/scenarios/nt3-tree.yaml), with the Lean runs' rewards (no knowledge reward, m 0, bounty by depth).
// Three setups (traditional, sharing only, OSO α 0.2), each with money following earnings (f 0.5) in 4
// epochs, and with fixed equal money as the control. Reports targets proved with 95% ranges, the gaps,
// how often each hub is proved and by whom, and whether money moves to hub authors.
//
//   node scripts/sim-nt3.ts [--seeds 400] [--eta 0.6] [--x <money>] [--cap <per round>] [--hubs T-14,T-29,T-24,T-05] [--save]
//                           [--labs 2s2w] [--gap 0.1]
//
// --labs 2s2w: 2 strong and 2 weak labs (1s3w: 1 and 3) in place of 4 identical ones. A weak lab's success chance on
// results that are not posted targets is multiplied by --gap (lemmaSkill, docs/equations.md section 4): it rarely
// proves a hub, but finishes a posted target as well as a strong lab once it knows what the target rests on.
// The summary then also reports by kind; saved under results/sim-nt3/labs-<mix>-gap-<gap>/.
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
const labsPatch = mix ? { 'agents.archetypes.strong': plain, 'agents.archetypes.weak': { ...plain, lemmaSkill: lemmaGap }, 'agents.mix.plain': 0, 'agents.mix.strong': nStrong, 'agents.mix.weak': 4 - nStrong } : {};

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
];
const MONEY = [
  { label: 'f 0.5, 4 epochs', allocation: { kind: 'earnings-share', rho: 0.5, smoothing: 0.7, epochs: 4, release: 'epoch' } },
  { label: 'fixed', allocation: { kind: 'earnings-share', rho: 0, smoothing: 0.7, epochs: null, release: 'round' } },
];

const T95 = (n: number) => (n < 30 ? 2.1 : n < 99 ? 2.0 : 1.97);
const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / Math.max(1, xs.length);
const sd = (xs: number[]) => { const m = mean(xs); return Math.sqrt(xs.reduce((a, b) => a + (b - m) ** 2, 0) / Math.max(1, xs.length - 1)); };
const half = (xs: number[]) => (T95(xs.length) * sd(xs)) / Math.sqrt(xs.length);
const est = (xs: number[], d = 1) => (xs.length ? `${mean(xs).toFixed(d)} (${(mean(xs) - half(xs)).toFixed(d)} to ${(mean(xs) + half(xs)).toFixed(d)})` : '–');
const pct = (xs: number[]) => (xs.length ? `${Math.round(mean(xs) * 100)}% (${Math.round(Math.max(0, mean(xs) - half(xs)) * 100)} to ${Math.round(Math.min(1, mean(xs) + half(xs)) * 100)})` : '–');
/** Difference of two independent means, with its 95% range. */
const gap = (a: number[], b: number[]) => {
  const d = mean(a) - mean(b), h = 1.96 * Math.sqrt(sd(a) ** 2 / a.length + sd(b) ** 2 / b.length);
  return `${d >= 0 ? '+' : ''}${d.toFixed(1)} (${(d - h).toFixed(1)} to ${(d + h).toFixed(1)})`;
};

interface HubRun { proved: boolean; published: boolean; prover: number; author: number; byStrong: boolean; below: number; belowProved: number; belowByProver: number; flowBack: number; moneyShareAfter: number | null; earnShare: number | null }
interface RunOut { targets: number; spend: number; hubs: Record<string, HubRun>; topMoneyShare: number;
  /** Strong and weak labs: the strong labs' share of the money released after epoch 1, of all earnings, and of the targets first proved. */
  strongLater: number; strongEarn: number | null; strongTargets: number | null }

function one(setup: (typeof SETUPS)[number], money: (typeof MONEY)[number], seed: number): RunOut {
  const sc = loadScenario('nt3-tree', { 'success.eta': eta, 'budget.X': X, 'budget.maxPerRound': cap, 'budget.allocation': money.allocation, rules: setup.rules, ...labsPatch });
  const { world, events, result, agents } = traceRun(sc, seed);
  const strong = agents.map((a) => a.archetype !== 'weak');
  const n = world.n, N = 4;
  const firstProver = new Array<number>(n).fill(-1), author = new Array<number>(n).fill(-1), pubRound = new Array<number>(n).fill(-1);
  const flow = new Array<number>(n).fill(0);
  const compute: number[][] = []; let earnings = new Array<number>(N).fill(0);
  for (const e of events) {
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
    strongTargets: got.length ? got.filter((t) => strong[firstProver[t]]).length / got.length : null };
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
L.push(`142 results, 23 targets; ${mix ? `${nStrong} strong and ${4 - nStrong} weak labs (a weak lab's chance on results that are not posted targets is × ${lemmaGap})` : '4 identical labs'}; ${rounds} rounds; money ${X} (${X === onePass ? 'one pass: the expected attempts to prove each result once' : 'set by hand'}); success p = 0.5 · ${eta}^(level − 1); no knowledge reward, m 0, bounty 4 · 2^(depth − 1). ${cap ? `A lab spends at most ${cap.toFixed(0)} a round (twice the even rate), the rest carried over.` : 'No cap on spending per round.'} ${seeds} runs per row; ranges are 95%.`, '');
L.push('## Targets proved (of 23)', '', '| Setup | f 0.5, 4 epochs | fixed money |', '| --- | --- | --- |');
for (const s of SETUPS) L.push(`| ${s.label} | ${MONEY.map((m) => est(out[`${s.label} | ${m.label}`].map((r) => r.targets))).join(' | ')} |`);
L.push('', '## Gaps in targets proved', '', '| Gap | f 0.5, 4 epochs | fixed money |', '| --- | --- | --- |');
const col = (s: string, m: string) => out[`${s} | ${m}`].map((r) => r.targets);
L.push(`| Sharing − traditional | ${MONEY.map((m) => gap(col('Sharing only', m.label), col('Traditional', m.label))).join(' | ')} |`);
L.push(`| OSO − sharing | ${MONEY.map((m) => gap(col('OSO α 0.2', m.label), col('Sharing only', m.label))).join(' | ')} |`);
L.push(`| OSO − traditional | ${MONEY.map((m) => gap(col('OSO α 0.2', m.label), col('Traditional', m.label))).join(' | ')} |`);
if (mix) {
  const eq = `${Math.round(nStrong / 4 * 100)}%`;
  L.push('', '## Strong and weak labs', '', `The strong labs' share (they are ${nStrong} of 4 labs: ${eq} if kind does not matter) of the money released in epochs 2 to 4, of all earnings, and of the targets first proved; and the share of runs where a strong lab was first to prove each hub.`, '');
  L.push(`| Setup | Money | Later money to strong | Earnings to strong | Targets first proved by strong | ${hubIds.map((id) => `${id} by strong`).join(' | ')} |`, `| --- | --- | --- | --- | --- | ${hubIds.map(() => '---').join(' | ')} |`);
  for (const m of MONEY) for (const s of SETUPS) {
    const rs = out[`${s.label} | ${m.label}`];
    const some = (f: (r: RunOut) => number | null) => rs.map(f).filter((x): x is number => x !== null);
    L.push(`| ${s.label} | ${m.label} | ${pct(rs.map((r) => r.strongLater))} | ${pct(some((r) => r.strongEarn))} | ${pct(some((r) => r.strongTargets))} | ${hubIds.map((id) => pct(rs.filter((r) => r.hubs[id].proved).map((r) => +r.hubs[id].byStrong))).join(' | ')} |`);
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
L.push('| Hub | Setup | Money share after it, f 0.5 | Earnings share, f 0.5 | Money share after it, fixed |', '| --- | --- | --- | --- | --- |');
for (const id of hubIds) for (const s of SETUPS) {
  const get = (m: string, k: 'moneyShareAfter' | 'earnShare') => out[`${s.label} | ${m}`].map((r) => r.hubs[id][k]).filter((x): x is number => x !== null);
  L.push(`| ${id} | ${s.label} | ${pct(get(MONEY[0].label, 'moneyShareAfter'))} | ${pct(get(MONEY[0].label, 'earnShare'))} | ${pct(get(MONEY[1].label, 'moneyShareAfter'))} |`);
}
L.push('', `Richest lab's share of all money: ${SETUPS.map((s) => `${s.label} ${pct(out[`${s.label} | ${MONEY[0].label}`].map((r) => r.topMoneyShare))}`).join('; ')} (f 0.5, 4 epochs).`);
L.push('', `Command: \`node scripts/sim-nt3.ts --seeds ${seeds} --eta ${eta}${opt('x', '') ? ` --x ${X}` : ''}${opt('cap', '') ? ` --cap ${opt('cap', '')}` : ''}${mix ? ` --labs ${mixArg} --gap ${lemmaGap}` : ''}\`.`);
const text = L.join('\n') + '\n';
console.log(text);
if (args.includes('--save')) {
  const dir = join(RESULTS_DIR, 'sim-nt3', ...(mix ? [`labs-${mixArg}-gap-${lemmaGap}`] : []), `eta-${eta}-x-${X}${cap ? '' : '-nocap'}`);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'summary.md'), text);
  const brief = Object.fromEntries(Object.entries(out).map(([k, rs]) => [k, rs.map((r) => [r.targets, ...hubIds.map((id) => r.hubs[id].author)])]));
  writeFileSync(join(dir, 'data.json'), JSON.stringify({ eta, X, rounds, cap, seeds, ...(mix ? { labs: mixArg, gap: lemmaGap } : {}), columns: ["targets proved", ...hubIds.map((id) => `${id} author (-1: unpublished)`)], runs: brief }));
  console.error(`wrote ${dir}`);
}

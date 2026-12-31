// Do the two goal measures (docs/roadmap.md, "What is measured") rank the setups differently? From saved results
// only (results/community/<id>/), with no model calls.
//
//   node scripts/goal-measures.ts --all
//   node scripts/goal-measures.ts --run <id> [--k <count>]
//
// Cheap and efficient: money spent to reach k targets, lower is better. No file holds it per run, so it is read off
// each run's faint line in figures/progress.svg, which has 61 points: a value is at most 1/60 of the total money too
// high. A run that never reached k counts as all the money (as the summaries count it), so its value is too low.
// k, unless --k: the highest count that more than half the runs of every setup reached (reachK in societies.ts).
// Moonshot: the share of the named hard parts a run got past (runs[].passed in data.json). Where no hard parts
// were saved, the depth of the deepest target solved stands in (stats.deepestTarget); it is a different quantity.
// A pair of setups is ordered differently "clearly" when each measure's 95% range of the difference excludes 0
// (diffRange) and the signs disagree. Setups with less money than the most (a half-money control) are left out.
// A tie is two equal means; a pair tied on one measure only is counted apart, not as a disagreement.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { diffRange } from '../src/lean/societies.ts';
import { RESULTS_DIR } from '../src/paths.ts';

/** Each faint line (one run) of a progress chart, as targets solved at grid points 0, 1, … of the money. */
export function runCurves(svg: string): number[][] {
  // The scale from the lowest and highest labelled gridlines: the top one need not be the last target.
  const ticks = [...svg.matchAll(/<line class="grid"[^>]*\sy1="([\d.]+)"[^>]*\/>\s*<text class="tick"[^>]*>(\d+)<\/text>/g)].map((m) => [Number(m[1]), Number(m[2])]);
  const [y0, v0] = ticks[0] ?? [0, 0], [y1, v1] = ticks.at(-1) ?? [0, 0];
  return [...svg.matchAll(/<path class="line[^"]*" style="stroke-width:1;[^"]*" d="([^"]+)"/g)]
    .map((m) => [...m[1].matchAll(/[ML][\d.]+ ([\d.]+)/g)].map((p) => Math.round(v0 + ((y0 - Number(p[1])) / (y0 - y1)) * (v1 - v0))));
}

/** Money at which a run first had k targets, to the grid; `total` if it never did. */
export const moneyTo = (curve: number[], k: number, total: number, steps = 60) => {
  const i = curve.findIndex((y) => y >= k);
  return i < 0 ? total : (i / steps) * total;
};

export interface Run { setup: string; budget: number; solved: number; curve: number[]; moonshot: number }
/** Whether a run had k targets: its line may stop at the money offered, just short of a last solve paid over it. */
const got = (r: Run, k: number) => r.solved >= k;
export interface Experiment { id: string; counted: number; hardParts: boolean; runs: Run[] }

export type Verdict = 'clearly differ' | 'differ, not clearly' | 'same, clearly' | 'same' | 'tied on one';
/** How two measures order setups a and b; `cheap` in money (lower better), `moon` higher better. */
export function comparePair(cheapA: number[], cheapB: number[], moonA: number[], moonB: number[]): Verdict {
  const c = diffRange(cheapB, cheapA), m = diffRange(moonA, moonB); // both: above 0 favours a
  const sign = (x: number) => (Math.abs(x) < 1e-9 ? 0 : Math.sign(x));
  const sc = sign(c.est), sm = sign(m.est);
  if (sc !== sm && (!sc || !sm)) return 'tied on one';
  const clear = (r: { lo: number; hi: number }) => r.lo > 1e-9 || r.hi < -1e-9;
  const both = clear(c) && clear(m);
  if (sc !== sm) return both ? 'clearly differ' : 'differ, not clearly';
  return both ? 'same, clearly' : 'same';
}

const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;

export function analyse(e: Experiment, k?: number) {
  const bySetup = new Map<string, Run[]>();
  for (const r of e.runs) bySetup.set(r.setup, [...(bySetup.get(r.setup) ?? []), r]);
  const groups = [...bySetup].filter(([, rs]) => rs.length >= 3);
  const total = Math.max(...e.runs.map((r) => r.budget));
  const used = groups.filter(([, rs]) => rs[0].budget >= total - 1e-9);
  if (used.length < 2) return null;
  let K = k ?? e.counted;
  if (k === undefined) while (K > 0 && !used.every(([, rs]) => rs.filter((r) => got(r, K)).length > rs.length / 2)) K--;
  const setups = used.map(([name, rs]) => {
    const cheap = rs.map((r) => moneyTo(r.curve, K, total));
    const moon = rs.map((r) => r.moonshot);
    return { name, runs: rs.length, cheap, moon, reached: rs.filter((r) => got(r, K)).length, solved: mean(rs.map((r) => r.solved)) };
  });
  const pairs = setups.flatMap((a, i) => setups.slice(i + 1).map((b) => ({ a: a.name, b: b.name, verdict: comparePair(a.cheap, b.cheap, a.moon, b.moon) })));
  const count = (v: Verdict) => pairs.filter((p) => p.verdict === v).length;
  const verdict = count('clearly differ') ? 'differ clearly' : count('differ, not clearly') || count('tied on one') ? 'cannot tell' : 'same order';
  const leftOut = groups.filter((g) => !used.includes(g)).map(([name]) => name);
  return { k: K, total, setups, pairs, count, verdict, leftOut };
}

/** A saved experiment, or null if it has no runs or its chart holds no line per run. */
export function readExperiment(id: string, root = join(RESULTS_DIR, 'community')): Experiment | null {
  const file = join(root, id, 'data.json'), chart = join(root, id, 'figures', 'progress.svg');
  if (!existsSync(file) || !existsSync(chart)) return null;
  const data = JSON.parse(readFileSync(file, 'utf8')) as { counted?: unknown[]; runs?: { society?: string; passed?: Record<string, number | null>; stats?: { budget: number; spent: number; countedSolved: number; deepestTarget: number } }[] };
  if (!Array.isArray(data.runs) || !data.counted || !data.runs.every((r) => r.society && r.stats)) return null;
  const curves = runCurves(readFileSync(chart, 'utf8'));
  if (curves.length !== data.runs.length) return null;
  const hardParts = data.runs.every((r) => r.passed);
  // The chart draws the lines setup by setup (in the order the setups first appear), each setup's runs in order.
  const order = [...new Set(data.runs.map((r) => r.society))].flatMap((key) => data.runs!.filter((r) => r.society === key));
  const runs = order.map((r, i): Run => {
    const s = r.stats!, parts = hardParts ? Object.values(r.passed!) : [];
    // The line must end where the run's saved count does (or below it, if the run paid over its money), or it is
    // not this run's line.
    const end = curves[i].at(-1)!;
    if (end !== s.countedSolved && !(end < s.countedSolved && s.spent > s.budget)) throw new Error(`${id}: chart line ${i} ends at ${curves[i].at(-1)}, its run solved ${s.countedSolved}`);
    return { setup: r.society!, budget: s.budget, solved: s.countedSolved, curve: curves[i], moonshot: hardParts ? parts.filter((x) => x !== null).length / parts.length : s.deepestTarget };
  });
  return { id, counted: data.counted.length, hardParts, runs };
}

type Analysis = NonNullable<ReturnType<typeof analyse>>;
export function allLine(e: Experiment, a: Analysis): string {
  return [e.id, `moonshot: ${e.hardParts ? 'hard parts' : 'deepest target (stand-in)'}`, `k ${a.k} of ${e.counted}`, `${a.setups.length} setups`,
    `${a.pairs.length} pairs: ${a.count('clearly differ')} clearly differ, ${a.count('differ, not clearly')} differ not clearly, ${a.count('tied on one')} tied on one, ${a.count('same, clearly')} same clearly, ${a.count('same')} same`,
    a.verdict.toUpperCase(), ...(a.leftOut.length ? [`left out (less money): ${a.leftOut.join(', ')}`] : [])].join(' | ');
}

function table(e: Experiment, a: Analysis): string {
  const rank = (xs: number[], x: number) => 1 + xs.filter((y) => y < x - 1e-9).length; // smallest first
  const cheap = a.setups.map((s) => mean(s.cheap)), moon = a.setups.map((s) => mean(s.moon));
  const rows = a.setups.map((s, i) => `| ${s.name} | ${s.runs} | $${cheap[i].toFixed(2)} (${s.reached} of ${s.runs}) | ${rank(cheap, cheap[i])} | ${e.hardParts ? `${Math.round(moon[i] * 100)}%` : moon[i].toFixed(2)} | ${rank(moon.map((x) => -x), -moon[i])} | ${s.solved.toFixed(2)} |`);
  return [`${e.id}: $${a.total.toFixed(2)} in all, k = ${a.k} of ${e.counted} targets`,
    `| Setup | Runs | Money to ${a.k} (runs that got there) | Rank | ${e.hardParts ? 'Hard parts passed' : 'Deepest target (stand-in)'} | Rank | Targets solved |`,
    '| --- | --- | --- | --- | --- | --- | --- |', ...rows, '',
    ...a.pairs.filter((p) => p.verdict.includes('differ') || p.verdict === 'tied on one').map((p) => `${p.a} and ${p.b}: ${p.verdict}`),
    allLine(e, a)].join('\n');
}

function main(args: string[]) {
  const value = (name: string) => (args.includes(`--${name}`) ? args[args.indexOf(`--${name}`) + 1] : undefined);
  const id = value('run'), k = value('k') === undefined ? undefined : Number(value('k'));
  if (args.includes('--all')) {
    const tally: Record<string, number> = {};
    for (const name of readdirSync(join(RESULTS_DIR, 'community')).sort()) {
      const e = readExperiment(name), a = e && analyse(e, k);
      if (!e || !a) continue;
      console.log(allLine(e, a));
      const key = `${e.hardParts ? 'hard parts' : 'stand-in'}: ${a.verdict}`;
      tally[key] = (tally[key] ?? 0) + 1;
    }
    console.log(Object.entries(tally).sort().map(([key, n]) => `${key} ${n}`).join('; '));
    return;
  }
  const e = id ? readExperiment(id) : null, a = e && analyse(e, k);
  if (!e || !a) { console.error('usage: node scripts/goal-measures.ts --all | --run <id> [--k <count>] (needs 2 setups of 3 runs with the same money)'); process.exit(1); }
  console.log(table(e, a));
}

if (import.meta.main ?? process.argv[1]?.endsWith('goal-measures.ts')) main(process.argv.slice(2));

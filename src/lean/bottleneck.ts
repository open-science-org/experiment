// Bottlenecks: targets (or hidden parts) a run must get past before most other targets can be solved. For each
// run, the round it got past each named bottleneck; for each setup, the share of runs past it by given rounds and at
// the end (95% ranges by Wilson), and the median round. Optional: a summary without bottlenecks named is unchanged.
//
// A bottleneck is named in the run config (`"bottlenecks": ["T6"]`, copied to the plan). A name is either a posted
// target's id (past it: the round that target was first solved) or a hidden part's short name, such as `parse_expr`
// (past it: the round the first posted target resting on it was solved, by the reference's call graph).
import type { CommunityResult } from './community.ts';

/** What the graph needs of a task: its full name, posted id, public id and the tasks it uses directly. */
export interface GraphTask { name: string; short: string; posted: string; publicId: string; uses: string[] }

/** Every task each task rests on (directly or not), by full name. */
export function restsOn(tasks: GraphTask[]): Map<string, Set<string>> {
  const by = new Map(tasks.map((t) => [t.name, t])), memo = new Map<string, Set<string>>();
  const of = (name: string): Set<string> => {
    if (memo.has(name)) return memo.get(name)!;
    const s = new Set<string>();
    memo.set(name, s);
    for (const u of by.get(name)?.uses ?? []) if (u !== name) { s.add(u); for (const x of of(u)) s.add(x); }
    return s;
  };
  for (const t of tasks) of(t.name);
  return memo;
}

/** The posted targets (public ids) resting on each task, by full name: how many targets need it. */
export function targetsResting(tasks: GraphTask[]): Map<string, string[]> {
  const anc = restsOn(tasks), out = new Map<string, string[]>(tasks.map((t) => [t.name, []]));
  for (const t of tasks) if (t.posted) for (const a of anc.get(t.name)!) out.get(a)?.push(t.publicId);
  return out;
}

/** A bottleneck name resolved against the set: the posted ids that count as getting past it, and the targets resting on it. */
/** For a target: `resting`, the posted targets resting on it; `needsAll`, the other posted targets that rest on every
 *  hidden part it rests on (they need all it needs, so they wait for what it waits for). For a part: both are the
 *  targets resting on it. */
export function resolveBottleneck(tasks: GraphTask[], name: string): { name: string; part: boolean; passedBy: string[]; resting: string[]; needsAll: string[] } {
  const target = tasks.find((t) => t.posted && t.publicId === name);
  const resting = targetsResting(tasks);
  if (target) {
    const anc = restsOn(tasks), by = new Map(tasks.map((t) => [t.name, t]));
    const hidden = [...anc.get(target.name)!].filter((n) => !by.get(n)?.posted);
    const needsAll = tasks.filter((t) => t.posted && t !== target && hidden.every((h) => anc.get(t.name)!.has(h))).map((t) => t.publicId);
    return { name, part: false, passedBy: [name], resting: resting.get(target.name)!, needsAll };
  }
  const part = tasks.find((t) => t.short === name || t.name === name || t.publicId === name);
  if (!part) throw new Error(`bottleneck ${name}: not a posted target or a part of this set`);
  const on = resting.get(part.name)!;
  return { name, part: true, passedBy: part.posted ? [part.publicId, ...on] : on, resting: on, needsAll: on };
}

/** The round each target was first solved in a saved run. */
export function firstSolved(r: CommunityResult): Map<string, number> {
  const at = new Map<string, number>();
  for (const a of r.actions) if (a.kind === 'target' && a.ok && a.target && !(at.get(a.target)! <= a.round)) at.set(a.target, a.round);
  return at;
}

/** The round a run got past a bottleneck (the first of its targets solved), or null. */
export const passedAt = (solvedAt: Map<string, number>, passedBy: string[]) => {
  const xs = passedBy.flatMap((id) => (solvedAt.has(id) ? [solvedAt.get(id)!] : []));
  return xs.length ? Math.min(...xs) : null;
};

/** A 95% range for a share of k in n (Wilson score interval). */
export function wilson(k: number, n: number, z = 1.96): [number, number] {
  if (!n) return [0, 1];
  const p = k / n, d = 1 + z * z / n, c = (p + z * z / (2 * n)) / d, h = (z / d) * Math.sqrt(p * (1 - p) / n + z * z / (4 * n * n));
  return [Math.max(0, c - h), Math.min(1, c + h)];
}

/** The median of rounds, not solved counting as after every round (null: more than half not solved). */
export function medianRound(rounds: (number | null)[]): number | null {
  const s = rounds.map((x) => x ?? Infinity).sort((a, b) => a - b), n = s.length;
  if (!n) return null;
  const m = n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2;
  return Number.isFinite(m) ? m : null;
}

/** One run, as the measure needs it. */
export interface BottleneckRun { setup: string; rep: number; solvedAt: Map<string, number>; targets: number }

const pct = (x: number) => `${Math.round(x * 100)}%`;
const share = (k: number, n: number) => { const [lo, hi] = wilson(k, n); return `${k} of ${n}, ${pct(k / n)} (${pct(lo)} to ${pct(hi)})`; };
const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / Math.max(1, xs.length);

/** Per setup: the share of runs past the bottleneck by each round in `by` and at the end, and the median round. */
export function bottleneckRows(runs: BottleneckRun[], passedBy: string[], by = [100, 200]) {
  const setups = [...new Set(runs.map((r) => r.setup))];
  return setups.map((setup) => {
    const rs = runs.filter((r) => r.setup === setup), at = rs.map((r) => passedAt(r.solvedAt, passedBy));
    return { setup, runs: rs.length, at, byRound: by.map((x) => at.filter((a) => a !== null && a <= x).length), end: at.filter((a) => a !== null).length, median: medianRound(at) };
  });
}

/** Targets solved in runs past the bottleneck by round `cut`, and in the others (mean, lowest and highest). */
export function solvedGiven(runs: BottleneckRun[], passedBy: string[], cut: number) {
  const early = runs.filter((r) => { const a = passedAt(r.solvedAt, passedBy); return a !== null && a <= cut; }), late = runs.filter((r) => !early.includes(r));
  const sum = (xs: BottleneckRun[]) => ({ runs: xs.length, mean: mean(xs.map((r) => r.targets)), min: Math.min(...xs.map((r) => r.targets)), max: Math.max(...xs.map((r) => r.targets)) });
  return { early: sum(early), late: sum(late) };
}

/** How many of the bottlenecks a run got past by round `cut` (Infinity: by the end). */
export const passedCount = (r: BottleneckRun, necks: { passedBy: string[] }[], cut = Infinity) =>
  necks.filter((b) => { const a = passedAt(r.solvedAt, b.passedBy); return a !== null && a <= cut; }).length;

/** Each run's share of the bottlenecks it got past by the end (the measure `bottlenecksPassed` of a run config's
 *  effects), by setup key, in the order of `runs`. */
export function passedShares(runs: BottleneckRun[], necks: { passedBy: string[] }[]): Map<string, number[]> {
  const out = new Map<string, number[]>();
  for (const r of runs) out.set(r.setup, [...(out.get(r.setup) ?? []), necks.length ? passedCount(r, necks) / necks.length : 0]);
  return out;
}

/** With several bottlenecks: per setup, the share of them a run got past by each round in `by` and by the end (mean
 *  of the runs with its 95% range from `ci`), each run's count, and the rounds of the passes (mean and median). */
export function combinedRows(runs: BottleneckRun[], necks: { passedBy: string[] }[], by: number[], ci: (xs: number[]) => [number, number]) {
  const setups = [...new Set(runs.map((r) => r.setup))], n = necks.length;
  return setups.map((setup) => {
    const rs = runs.filter((r) => r.setup === setup);
    const at = (cut: number) => { const xs = rs.map((r) => passedCount(r, necks, cut) / n); return { mean: mean(xs), range: ci(xs) }; };
    const rounds = rs.flatMap((r) => necks.flatMap((b) => { const a = passedAt(r.solvedAt, b.passedBy); return a === null ? [] : [a]; })).sort((a, b) => a - b);
    return { setup, runs: rs.length, byRound: by.map(at), end: at(Infinity), counts: rs.map((r) => passedCount(r, necks)), rounds, meanRound: rounds.length ? mean(rounds) : null, medianRound: rounds.length ? medianRound(rounds) : null };
  });
}

/** The Markdown section for a summary: a table per bottleneck, and with several a table of them together first.
 *  `names` maps a setup key to its name; `ci` gives a mean's 95% range (the summary's Student t). */
export function bottleneckSection(runs: BottleneckRun[], bottlenecks: ReturnType<typeof resolveBottleneck>[], names: (key: string) => string, by = [100, 200], ci?: (xs: number[]) => [number, number]): string {
  if (!bottlenecks.length || !runs.length) return '';
  const parts = bottlenecks.map((b) => {
    const rows = bottleneckRows(runs, b.passedBy, by);
    const head = `| Setup | Runs | ${by.map((x) => `Past by round ${x}`).join(' | ')} | Past by the end | Median round |`;
    const lines = rows.map((r) => `| ${names(r.setup)} | ${r.runs} | ${r.byRound.map((k) => share(k, r.runs)).join(' | ')} | ${share(r.end, r.runs)} | ${r.median ?? 'not solved'} |`);
    const per = rows.map((r) => `${names(r.setup)}: ${r.at.map((a) => a ?? '–').join(', ')}`).join('; ');
    // Targets solved in runs past it by each round, and in the others (runs never past it count with the others).
    const given = by.map((x) => { const g = solvedGiven(runs, b.passedBy, x); return g.early.runs && g.late.runs ? `by round ${x}: ${g.early.mean.toFixed(1)} a run (${g.early.min} to ${g.early.max}, ${g.early.runs} runs), the others ${g.late.mean.toFixed(1)} (${g.late.min} to ${g.late.max}, ${g.late.runs} runs)` : ''; }).filter(Boolean);
    const never = solvedGiven(runs, b.passedBy, Infinity).late;
    const givenText = given.length ? `\n\nTargets solved, runs past it ${given.join('; ')}.${never.runs ? ` Runs never past it: ${never.mean.toFixed(1)} (${never.min} to ${never.max}, ${never.runs} runs).` : ''}` : '';
    const what = b.part ? `the hidden part \`${b.name}\` (past it: the first of the ${b.resting.length} targets resting on it solved)` : `target ${b.name} (${b.resting.length} posted target${b.resting.length === 1 ? '' : 's'} rest on it; ${b.needsAll.length} more rest on every hidden part it rests on)`;
    return `### ${b.name}\n\nBottleneck: ${what}. Shares with 95% ranges (Wilson); a run that never got past it counts as later than every round for the median.\n\n${head}\n| ${['---', '---', ...by.map(() => '---'), '---', '---'].join(' | ')} |\n${lines.join('\n')}\n\nRound past it, each run: ${per}.${givenText}`;
  });
  let together = '';
  if (bottlenecks.length > 1 && ci) {
    const n = bottlenecks.length, rows = combinedRows(runs, bottlenecks, by, ci);
    const cell = (x: { mean: number; range: [number, number] }) => `${pct(x.mean)} (${pct(Math.max(0, x.range[0]))} to ${pct(Math.min(1, x.range[1]))})`;
    const head = `| Setup | Runs | ${by.map((x) => `Share past by round ${x}`).join(' | ')} | Share past by the end | Passed, each run (of ${n}) | Round of the passes: mean, median |`;
    const lines = rows.map((r) => `| ${names(r.setup)} | ${r.runs} | ${r.byRound.map(cell).join(' | ')} | ${cell(r.end)} | ${r.counts.join(', ')} | ${r.meanRound === null ? '—' : `${r.meanRound.toFixed(1)}, ${r.medianRound}`} |`);
    together = `### All ${n} together (${bottlenecks.map((b) => b.name).join(', ')})\n\nThe share of the ${n} bottlenecks a run got past: the mean of the runs, with its 95% range (Student t). The rounds are those of every pass in the setup's runs.\n\n${head}\n| ${['---', '---', ...by.map(() => '---'), '---', '---', '---'].join(' | ')} |\n${lines.join('\n')}\n\n`;
  }
  return `\n## Bottlenecks\n\n${together}${parts.join('\n\n')}\n`;
}

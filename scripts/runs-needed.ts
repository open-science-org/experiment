// How many runs does a comparison need? From the spread of a saved experiment's runs (results/community/<id>/data.json),
// free, with no model calls.
//
//   node scripts/runs-needed.ts --run <id> --a <setup> --b <setup> --gap <G> [--measure targets]
//   node scripts/runs-needed.ts --all
//
// The spread is the standard deviation between runs of one setup, pooled over the setups used. With n runs per setup,
// a gap of spread × sqrt(15.7 ÷ n) between two setups is seen four times in five at the 5% level
// (15.7 = 2 × (1.96 + 0.84)²); a gap of G needs ceil(15.7 × (spread ÷ G)²) + 1 runs per setup.
// --measure: targets (targets solved, the default) or any other number in a run's stats.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { RESULTS_DIR } from '../src/paths.ts';

const FACTOR = 15.7;
/** The smallest difference of two means that n runs per setup see with 80% chance at the 5% level. */
export const smallestGap = (spread: number, n: number) => spread * Math.sqrt(FACTOR / n);
/** Runs per setup needed to see a difference of `gap`. */
export const runsNeeded = (spread: number, gap: number) => Math.ceil(FACTOR * (spread / gap) ** 2) + 1;

export const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;
/** Standard deviation (n − 1). */
export const sd = (xs: number[]) => { const m = mean(xs); return Math.sqrt(xs.reduce((a, b) => a + (b - m) ** 2, 0) / (xs.length - 1)); };
/** The pooled standard deviation of several setups' runs; a setup with one run says nothing about spread. */
export function pooledSd(groups: number[][]): number {
  const used = groups.filter((g) => g.length > 1);
  const df = used.reduce((a, g) => a + g.length - 1, 0);
  return Math.sqrt(used.reduce((a, g) => a + (g.length - 1) * sd(g) ** 2, 0) / df);
}

export interface Saved { id: string; setups: Map<string, number[]>; counted: number | null; problems: string | null; cutShort: boolean }

/** A saved experiment's runs by setup, on one measure; null if it has no runs in that form. */
export function readSaved(id: string, measure = 'targets', root = join(RESULTS_DIR, 'community')): Saved | null {
  const file = join(root, id, 'data.json');
  if (!existsSync(file)) return null;
  const data = JSON.parse(readFileSync(file, 'utf8')) as { counted?: unknown[]; problems?: string; runs?: { society?: string; stats?: Record<string, unknown> }[] };
  const key = measure === 'targets' ? 'targetsSolved' : measure;
  const setups = new Map<string, number[]>();
  for (const r of Array.isArray(data.runs) ? data.runs : []) {
    const x = r?.stats?.[key];
    if (r?.society === undefined || typeof x !== 'number') continue;
    setups.set(r.society, [...(setups.get(r.society) ?? []), x]);
  }
  if (!setups.size) return null;
  const card = join(root, id, 'card.json');
  const answer = existsSync(card) ? String((JSON.parse(readFileSync(card, 'utf8')) as { answer?: string }).answer ?? '') : '';
  // The scale of targets solved is the number of targets counted; other measures have none recorded.
  return { id, setups, counted: key === 'targetsSolved' && data.counted?.length ? data.counted.length : null, problems: data.problems ?? null, cutShort: answer.startsWith('Cut short') };
}

/** One line for --all, or null when fewer than two setups have at least 3 runs. */
export function allLine(e: Saved): string | null {
  if ([...e.setups.values()].filter((g) => g.length >= 3).length < 2) return null;
  const groups = [...e.setups.values()], ns = groups.map((g) => g.length).filter((n) => n >= 3);
  const spread = pooledSd(groups), lo = Math.min(...ns), hi = Math.max(...ns);
  return [e.id, ...(e.problems ? [`set ${e.problems}`] : []), `runs ${[...e.setups].map(([k, g]) => `${k} ${g.length}`).join(', ')}`,
    `scale ${e.counted ? `of ${e.counted}` : 'not known'}`, `pooled spread ${spread.toFixed(2)}`, `smallest gap ${smallestGap(spread, lo).toFixed(2)} (${lo}${hi > lo ? ' runs, the fewest' : ' runs'})`,
    ...(e.cutShort ? ['CUT SHORT: see its summary'] : [])].join(' | ');
}

function main(args: string[]) {
  const value = (k: string) => (args.includes(`--${k}`) ? args[args.indexOf(`--${k}`) + 1] : undefined);
  const measure = value('measure') ?? 'targets';
  const fail = (msg: string): never => { console.error(msg); process.exit(1); };
  if (args.includes('--all')) {
    const root = join(RESULTS_DIR, 'community');
    for (const id of readdirSync(root).sort()) {
      const e = readSaved(id, measure);
      const line = e && allLine(e);
      if (line) console.log(line);
    }
    return;
  }
  const id = value('run'), a = value('a'), b = value('b'), gap = Number(value('gap'));
  if (!id || !a || !b || !(gap > 0)) fail('usage: node scripts/runs-needed.ts --run <id> --a <setup> --b <setup> --gap <G> [--measure targets] | --all');
  const e = readSaved(id!, measure) ?? fail(`no runs with the measure ${measure} in results/community/${id}/data.json`);
  const groups = [a!, b!].map((key) => {
    const g = e.setups.get(key);
    if (!g || g.length < 2) fail(`${key}: ${g?.length ?? 0} runs in ${id}; at least 2 are needed (setups: ${[...e.setups.keys()].join(', ')})`);
    console.log(`${key}: ${g!.length} runs, mean ${mean(g!).toFixed(2)}, standard deviation ${sd(g!).toFixed(2)}`);
    return g!;
  });
  const spread = pooledSd(groups), n = Math.min(...groups.map((g) => g.length));
  console.log(`pooled standard deviation: ${spread.toFixed(2)}`);
  console.log(`smallest gap ${n} runs per setup could see (80% chance, 5% level): ${smallestGap(spread, n).toFixed(2)}`);
  console.log(`runs per setup a gap of ${gap} needs: ${runsNeeded(spread, gap)}`);
  if (e.cutShort) console.log('Note: this experiment was cut short; see its summary before using these numbers.');
}

if (import.meta.main ?? process.argv[1]?.endsWith('runs-needed.ts')) main(process.argv.slice(2));

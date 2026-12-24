// Getting past bottlenecks, across saved run sets, without running anything (src/lean/bottleneck.ts).
// Run: node scripts/bottlenecks.ts --set sql40 --bottlenecks T6,parse_expr [--by 100,200] [--pool] <source> ...
// A source is a Live page file (experiments/<id>.json on the live branch: each run's first-solve rounds) or
// <runs folder>:<experiment id> (saved runs, lean/runs/<id>.plan.json and its result.json files). Each source is shown
// on its own; with --pool, every run of a setup key is pooled too (only pool sources with the same labs and money).
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { domainFor } from '../src/domain.ts';
import { bottleneckSection, firstSolved, resolveBottleneck, type BottleneckRun, type GraphTask } from '../src/lean/bottleneck.ts';
import type { CommunityResult } from '../src/lean/community.ts';
import { osoParams } from '../src/lean/societies.ts';

const args = process.argv.slice(2);
const opt = (name: string, fallback: string) => { const i = args.indexOf(`--${name}`); return i >= 0 ? args.splice(i, 2)[1] : fallback; };
const set = opt('set', 'sql40'), names = opt('bottlenecks', '').split(',').filter(Boolean), by = opt('by', '100,200').split(',').map(Number);
const pool = args.includes('--pool') ? (args.splice(args.indexOf('--pool'), 1), true) : false;
if (!names.length || !args.length) throw new Error('usage: node scripts/bottlenecks.ts --set sql40 --bottlenecks T6 [--by 100,200] [--pool] <live json | runs dir:id> ...');

const graph = domainFor({ domain: 'code', problems: set }).tasks as unknown as GraphTask[];
const necks = names.map((n) => resolveBottleneck(graph, n));
const labels = new Map<string, string>();

function load(src: string): { id: string; runs: BottleneckRun[] } {
  if (src.endsWith('.json')) {
    const live = JSON.parse(readFileSync(src, 'utf8')) as { id: string; setups: { key: string; params: string; reps: { rep: number; status: string; cut: boolean; targets: string[]; provedAt: Record<string, number> }[] }[] };
    for (const s of live.setups) labels.set(s.key, s.params);
    // Only finished runs count; a run cut by a usage limit is left out.
    return { id: live.id, runs: live.setups.flatMap((s) => s.reps.filter((r) => r.status === 'done' && !r.cut).map((r) => ({ setup: s.key, rep: r.rep, solvedAt: new Map(Object.entries(r.provedAt)), targets: r.targets.length }))) };
  }
  const [dir, id] = src.split(/:(?=[^:]+$)/);
  const plan = JSON.parse(readFileSync(join(dir, `${id}.plan.json`), 'utf8')) as { societies: string[]; repeats: number };
  const runs: BottleneckRun[] = [];
  for (let rep = 1; rep <= plan.repeats; rep++) for (const key of plan.societies) {
    const r = JSON.parse(readFileSync(join(dir, `${id}-r${rep}-${key}`, 'result.json'), 'utf8')) as CommunityResult;
    if (r.stopped) continue;
    if (!labels.has(key)) labels.set(key, osoParams(r.opts));
    runs.push({ setup: key, rep, solvedAt: firstSolved(r), targets: new Set(r.actions.filter((a) => a.kind === 'target' && a.ok).map((a) => a.target)).size });
  }
  return { id, runs };
}

const sources = args.map(load);
const name = (key: string) => `${key} (${labels.get(key) ?? '?'})`;
for (const s of sources) console.log(`# ${s.id}\n${bottleneckSection(s.runs, necks, name, by)}`);
if (pool) console.log(`# Pooled: ${sources.map((s) => s.id).join(', ')}\n${bottleneckSection(sources.flatMap((s) => s.runs), necks, name, by)}`);

// Rewrite the summary of a finished society experiment from its saved runs, without running anything:
// after a change to how summaries are written. Run: node scripts/lean-summary.ts <experiment id> [design note]
// The design note is the paragraph the run was started with (--design or the config's "design"); pass it again.
// --bottlenecks T6,parse_expr: measure getting past these (src/lean/bottleneck.ts); without it, the plan's, if any.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { LEAN_DIR } from '../src/lean/tasks.ts';
import { readCommunity } from '../src/lean/community.ts';
import { writeSocieties, type Effects } from '../src/lean/societies.ts';
import { writeIndex } from '../src/card.ts';

const args = process.argv.slice(2), at = args.indexOf('--bottlenecks');
const named = at >= 0 ? args.splice(at, 2)[1]?.split(',').filter(Boolean) : undefined;
const id = args[0];
if (!id) throw new Error('usage: node scripts/lean-summary.ts <experiment id>');
const plan = JSON.parse(readFileSync(join(LEAN_DIR, 'runs', `${id}.plan.json`), 'utf8')) as { societies: string[]; repeats: number; k: number; effects?: Effects; bottlenecks?: string[] };
const runs = [];
for (let rep = 1; rep <= plan.repeats; rep++) for (const key of plan.societies) runs.push({ key, rep, runId: `${id}-r${rep}-${key}`, result: readCommunity(`${id}-r${rep}-${key}`) });
// The card keeps the date it was first written, so the results index stays in order.
const cardFile = join('results', 'community', id, 'card.json');
const date = existsSync(cardFile) ? JSON.parse(readFileSync(cardFile, 'utf8')).date : null;
// Without a design note given, the one in the current summary is kept (the paragraph just before the graph).
const summaryFile = join('results', 'community', id, 'summary.md');
const kept = existsSync(summaryFile) ? /<summary>Details<\/summary>\n\n([\s\S]*?)\n\n!\[Verified targets/.exec(readFileSync(summaryFile, 'utf8'))?.[1] ?? '' : '';
const dir = writeSocieties(id, runs, plan.k, args[1] ?? kept, false, plan.effects, named ?? plan.bottlenecks);
if (date) { const card = JSON.parse(readFileSync(cardFile, 'utf8')); writeFileSync(cardFile, JSON.stringify({ ...card, date }, null, 1) + '\n'); writeIndex(); }
console.log(`${dir}/summary.md`);

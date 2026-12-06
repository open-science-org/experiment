// What the harness-side lookup (option `lookup`, src/lean/lookup.ts) would have saved in finished runs, read from
// their logs alone: no model call, no checker. `node scripts/lookup-eval.ts <experiment id> [more ids]`.
//
// Per setup (mean over its runs): model replies; replies answered "already in the library"; replies the harness
// then asked for in the same turn (lookup makes none of these); replies refused for a name the checker did not
// know, and how many of those the library had under the same usual name (lookup matches these without a model
// call); and the size of the index a lab would be shown at the end of the run.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { LEAN_DIR } from '../src/lean/tasks.ts';
import type { Action, CommunityResult } from '../src/lean/community.ts';
import { candidates, libraryIndex, tokenEstimate, unknownNames, type Known } from '../src/lean/lookup.ts';

const ids = process.argv.slice(2);
if (!ids.length) { console.error('usage: node scripts/lookup-eval.ts <experiment id> [more ids]'); process.exit(1); }
const mean = (xs: number[]) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : NaN);
const pct = (a: number, b: number) => (b ? `${(100 * a / b).toFixed(0)}%` : '–');

console.log('| experiment | setup | runs | replies | "already in the library" | asked again after it | unknown name | of those, in the library | index at the end: names, tokens |');
console.log('| --- | --- | --- | --- | --- | --- | --- | --- | --- |');
for (const id of ids) {
  const root = join(LEAN_DIR, 'runs');
  const dirs = readdirSync(root).filter((d) => new RegExp(`^${id}-r\\d+-`).test(d) && existsSync(join(root, d, 'result.json')));
  const setups = [...new Set(dirs.map((d) => d.replace(new RegExp(`^${id}-r\\d+-`), '')))];
  for (const setup of setups) {
    const rows: { replies: number; dup: number; after: number; unknown: number; found: number; names: number; tokens: number }[] = [];
    for (const d of dirs.filter((x) => x.endsWith(`-${setup}`) && x.replace(new RegExp(`^${id}-r\\d+-`), '') === setup)) {
      const result = JSON.parse(readFileSync(join(root, d, 'result.json'), 'utf8')) as CommunityResult;
      const actions = readFileSync(join(root, d, 'actions.jsonl'), 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l) as Action).filter((a) => a.kind !== 'error');
      const lib = result.library;
      // What lab i could cite at the start of a round: its own results, and what was public by then.
      const visible = (i: number, round: number): Known[] => lib
        .filter((e) => (e.author === i && e.round < round) || (e.public && (e.publishedRound ?? e.round) < round))
        .map((e) => ({ name: `${e.ns}.${e.name}`, statement: e.signature, own: e.author === i }));
      const row = { replies: 0, dup: 0, after: 0, unknown: 0, found: 0, names: 0, tokens: 0 };
      for (const a of actions) {
        let told = false, known: Known[] | null = null;
        for (const t of a.transcript ?? []) {
          row.replies++;
          if (told) row.after++;
          if (t.errors?.some((e) => e.startsWith('Already in the library'))) { row.dup++; told = true; }
          const names = unknownNames(t.errors ?? []);
          if (names.length) { row.unknown++; known ??= visible(a.agent, a.round); if (names.some((n) => candidates(n, known!).length)) row.found++; }
        }
      }
      const last = Math.max(0, ...actions.map((a) => a.round)) + 1;
      const idx = result.opts.agents.map((_, i) => libraryIndex(visible(i, last)));
      row.names = mean(idx.map((x) => x.names)); row.tokens = mean(idx.map((x) => tokenEstimate(x.text)));
      rows.push(row);
    }
    const m = (k: keyof (typeof rows)[number]) => mean(rows.map((r) => r[k]));
    console.log(`| ${id} | ${setup} | ${rows.length} | ${m('replies').toFixed(0)} | ${m('dup').toFixed(0)} (${pct(m('dup'), m('replies'))}) | ${m('after').toFixed(0)} (${pct(m('after'), m('replies'))}) | ${m('unknown').toFixed(0)} (${pct(m('unknown'), m('replies'))}) | ${m('found').toFixed(0)} | ${m('names').toFixed(0)}, ${m('tokens').toFixed(0)} |`);
  }
}

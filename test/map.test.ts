// The map (docs/map.md) keeps up with the write-ups: every numbered section is on it, its links resolve, and its
// grades are the four the page defines.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const read = (name: string) => readFileSync(join(import.meta.dirname, '..', 'docs', name), 'utf8');
const map = read('map.md'), results = read('ai-agent-results.md');
/** A heading's anchor as GitHub makes it: lower case, punctuation gone but hyphens and spaces, spaces to hyphens. */
const anchor = (heading: string) => heading.toLowerCase().replace(/[^\p{L}\p{N}_\- ]/gu, '').replace(/ /g, '-');
const GRADES = ['Finding', 'Lead', 'First look', 'Not a fair test'];

test('every numbered section of the write-ups is on the map', () => {
  const ids = [...results.matchAll(/^## (\d+[a-z]*)\. /gm)].map((m) => m[1]);
  assert.ok(ids.length > 0, 'no numbered sections found in docs/ai-agent-results.md');
  const missing = ids.filter((id) => !map.includes(`[${id}](`));
  assert.deepEqual(missing, [], `docs/map.md does not link sections ${missing.join(', ')}: add a row to its group, or list it under "Sections that are not comparisons"`);
});

/** Sections with a "### Results" part that no row of a group table links: listing them elsewhere is not enough. */
function resultsWithoutRows(writeUps: string, page: string) {
  const tables = page.split(/^## The comparisons$/m)[1]?.split(/^## /m)[0] ?? '';
  const rows = tables.split('\n').filter((l) => l.startsWith('|')).join('\n');
  return writeUps.split(/^## /m).slice(1).filter((s) => /^### Results\b/m.test(s))
    .map((s) => s.match(/^(\d+[a-z]*)\. /)?.[1]).filter((id) => id !== undefined && !rows.includes(`[${id}](`));
}

test('every section with results has a row in a group table', () => {
  const missing = resultsWithoutRows(results, map);
  assert.deepEqual(missing, [], missing.map((id) => `section ${id} has results: add its rows to a group`).join('; '));
});

test('every link from the map into the write-ups resolves to a heading', () => {
  const anchors = new Set([...results.matchAll(/^#{1,6} (.+)$/gm)].map((m) => anchor(m[1].trim())));
  const links = [...map.matchAll(/ai-agent-results\.md#([^)\s]+)\)/g)].map((m) => m[1]);
  assert.ok(links.length > 0);
  assert.deepEqual([...new Set(links.filter((a) => !anchors.has(a)))], []);
});

test('every grade in the group tables is one of the four', () => {
  const cells = (line: string) => line.split('|').slice(1, -1).map((c) => c.trim());
  const bad: string[] = [];
  let column = -1, rows = 0;
  for (const line of map.split('\n')) {
    if (!line.startsWith('|')) { column = -1; continue; }
    const row = cells(line);
    if (row.includes('Grade')) { column = row.indexOf('Grade'); continue; }
    if (column < 0 || row.every((c) => /^-+$/.test(c))) continue;
    rows++;
    if (!GRADES.includes(row[column])) bad.push(line);
  }
  assert.ok(rows > 0, 'no graded rows found');
  assert.deepEqual(bad, []);
});

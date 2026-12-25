// The scorecard (docs/scorecard.md): its links resolve, no written prediction is left off, and its verdicts use the fixed words.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const docs = join(import.meta.dirname, '..', 'docs');
const results = readFileSync(join(docs, 'ai-agent-results.md'), 'utf8');
const card = readFileSync(join(docs, 'scorecard.md'), 'utf8');

const VERDICTS = ['Called', 'Missed', 'Not contradicted', 'Not settled', 'Pending', 'Not comparable'];
const HELD = ['Held', 'Reversed', 'Not shown', 'Pending', 'Not comparable'];

// GitHub's heading anchor: lower case, only letters, digits, hyphens, underscores and spaces kept, spaces to hyphens.
const anchor = (heading: string) => heading.toLowerCase().replace(/[^\p{L}\p{N}\p{M}_\- ]/gu, '').replace(/ /g, '-');

test('every link into the results resolves to a heading', () => {
  const anchors = new Set([...results.matchAll(/^#{1,6} (.+?)\s*$/gm)].map(m => anchor(m[1]!)));
  const links = [...card.matchAll(/ai-agent-results\.md#([^)\s]+)/g)].map(m => m[1]!);
  assert.ok(links.length > 0, 'the scorecard links to no section of the results');
  assert.deepEqual(links.filter(a => !anchors.has(a)), [], 'links in docs/scorecard.md with no matching heading in docs/ai-agent-results.md');
});

test('every section with a simulation prediction is on the scorecard', () => {
  const missing = results.split(/^(?=## )/m)
    .filter(s => /simulation predicts|What the simulation predicts/i.test(s))
    .map(s => /^## (\d+[a-z]*)\. /.exec(s)?.[1])
    .filter(id => id !== undefined)
    .filter(id => !card.includes(`[${id}](ai-agent-results.md#`));
  assert.deepEqual(missing, [], `add a row to docs/scorecard.md for the prediction in each of these sections of docs/ai-agent-results.md, linked as [id](ai-agent-results.md#anchor): ${missing.join(', ')}`);
  assert.ok(card.includes('](funding-timing-test.md'), 'add the predictions of docs/funding-timing-test.md to docs/scorecard.md and link to it');
});

// The cells of one column, from every table that has it as its last column, with their line numbers.
const lastColumn = (heading: string) => {
  const lines = card.split('\n');
  const found: { line: number, cell: string }[] = [];
  let column = -1;
  for (const [i, line] of lines.entries()) {
    if (!line.startsWith('|')) { column = -1; continue; }
    const cells = line.split('|').slice(1, -1).map(c => c.trim());
    if (!lines[i - 1]?.startsWith('|')) { column = cells.at(-1) === heading ? cells.length - 1 : -1; continue; }
    if (column < 0 || cells.every(c => /^-+$/.test(c))) continue;
    found.push({ line: i + 1, cell: cells[column] ?? '' });
  }
  return found;
};

test('every verdict cell uses one of the six verdict words', () => {
  const cells = lastColumn('Verdict');
  assert.ok(cells.length > 0, 'no verdict cells found');
  const bad = cells.filter(c => !VERDICTS.includes(c.cell)).map(c => `line ${c.line}: ${c.cell}`);
  assert.deepEqual(bad, [], `a verdict is one of: ${VERDICTS.join(', ')}`);
});

test('every "Did it hold?" cell of the first looks starts with one of its five words', () => {
  const cells = lastColumn('Did it hold?');
  assert.ok(cells.length > 0, 'no "Did it hold?" cells found');
  // The word, alone or followed by a full stop and which way the mean went.
  const bad = cells.filter(c => !HELD.includes(c.cell.split('.')[0]!)).map(c => `line ${c.line}: ${c.cell}`);
  assert.deepEqual(bad, [], `"Did it hold?" is one of: ${HELD.join(', ')}`);
});

test('no row is still Pending once its run is written up', () => {
  const written = new Set(results.split(/^(?=## )/m)
    .filter(s => /^### Results/m.test(s))
    .map(s => anchor(/^## (.+?)\s*$/m.exec(s)![1]!)));
  assert.ok(written.size > 0, 'found no section of docs/ai-agent-results.md with a "### Results" line');
  const stale = card.split('\n')
    .map((line, i) => ({ line, at: i + 1 }))
    .filter(l => l.line.startsWith('|') && l.line.split('|').some(c => c.trim() === 'Pending'))
    .filter(l => [...l.line.matchAll(/ai-agent-results\.md#([^)\s]+)/g)].some(m => written.has(m[1]!)))
    .map(l => `line ${l.at}`);
  assert.deepEqual(stale, [], `the run is written up: give the row its outcome (${stale.join(', ')} of docs/scorecard.md)`);
});

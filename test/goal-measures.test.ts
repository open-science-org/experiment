// The two goal measures on saved runs (scripts/goal-measures.ts).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { analyse, comparePair, moneyTo, readExperiment, runCurves, type Experiment } from '../scripts/goal-measures.ts';

test('a chart line is read back as targets, and money to k to the grid; never reached is all the money', () => {
  const svg = '<line class="grid" y1="100" x2="1"/>\n<text class="tick">0</text>\n<line class="grid" y1="60"/>\n<text class="tick">4</text>\n'
    + '<path class="line c1" style="stroke-width:1;opacity:.28" d="M0 100 L1 80 L2 60"/><path class="line c1" d="M0 100 L1 60"/>';
  assert.deepEqual(runCurves(svg), [[0, 2, 4]]);
  assert.equal(moneyTo([0, 2, 4], 3, 6, 60), 0.2);
  assert.equal(moneyTo([0, 2, 4], 5, 6, 60), 6);
});

test('a pair differs clearly only when both ranges exclude 0 and the signs disagree; ties are apart', () => {
  assert.equal(comparePair([1, 1.1, 1.2], [3, 3.1, 3.2], [1, 1.1, 1.2], [3, 3.1, 3.2]), 'clearly differ'); // a cheaper, b further
  assert.equal(comparePair([1, 1.1, 1.2], [3, 3.1, 3.2], [3, 3.1, 3.2], [1, 1.1, 1.2]), 'same, clearly');
  assert.equal(comparePair([1, 2, 3], [2, 3, 4], [1, 2, 3], [2, 3, 4]), 'differ, not clearly');
  assert.equal(comparePair([1, 1, 1], [2, 2, 2], [3, 3, 3], [3, 3, 3]), 'tied on one');
});

test('a tiny experiment: k is the highest count most runs of every setup reached; less money is left out', () => {
  const run = (setup: string, curve: number[], moonshot: number, budget = 1) => ({ setup, budget, curve, solved: curve.at(-1)!, moonshot });
  const e: Experiment = { id: 'tiny', counted: 4, hardParts: true, runs: [
    ...[1, 2, 3].map(() => run('quick', [0, 2, 2], 0)),
    ...[1, 2, 3].map(() => run('far', [0, 0, 4], 1)),
    ...[1, 2, 3].map(() => run('half', [0, 1], 0, 0.5)),
  ] };
  const a = analyse(e)!;
  assert.equal(a.k, 2);
  assert.deepEqual(a.leftOut, ['half']);
  assert.equal(a.verdict, 'differ clearly');
});

test('it reads a saved experiment with its hard parts', () => {
  const e = readExperiment('code-trio-1')!;
  assert.equal(e.hardParts, true);
  assert.equal(e.runs.length, 25);
  assert.equal(analyse(e)!.k, 28);
});

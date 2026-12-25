// How many runs a comparison needs (scripts/runs-needed.ts).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pooledSd, readSaved, runsNeeded, smallestGap } from '../scripts/runs-needed.ts';

test('db set at $1.20 of work (4ab): spread 1.87, and a gap of 3 needs 8 runs', () => {
  const spread = pooledSd([[7, 7, 8, 8, 9], [10, 6, 9, 3, 9], [9, 8, 9, 6, 8]]);
  assert.equal(spread.toFixed(2), '1.87');
  assert.equal(runsNeeded(spread, 3), 8);
});

test('the runs of 4an: spread 12.3, and a gap of 9 needs 31 runs', () => {
  const spread = pooledSd([[37, 9, 9, 33, 7], [40, 8, 11, 8, 30], [11, 28, 21, 26, 38], [8, 39, 31, 26, 20], [39, 17, 38, 39, 35]]);
  assert.equal(spread.toFixed(1), '12.3');
  assert.equal(runsNeeded(spread, 9), 31);
});

test('the smallest gap shrinks with the square root of the runs; a setup with one run adds no spread', () => {
  assert.equal(smallestGap(3, 15.7), 3);
  assert.equal(smallestGap(3, 4 * 15.7), 1.5);
  assert.equal(pooledSd([[1, 3], [9]]), Math.SQRT2);
});

test('it reads a saved experiment: code-sql40-confirm-1 has five setups with 5 runs each', () => {
  const e = readSaved('code-sql40-confirm-1')!;
  assert.deepEqual([...e.setups.keys()].sort(), ['oso-0.2', 'oso-0.2-used', 'shared', 'shared-used', 'traditional']);
  assert.ok([...e.setups.values()].every((g) => g.length === 5));
  assert.equal(e.counted, 40);
});

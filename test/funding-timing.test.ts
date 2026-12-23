// The measures of the funding timing test (scripts/funding-timing.ts, design docs/funding-timing-test.md).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { costOfLines, spentToTarget } from '../scripts/funding-timing-measures.ts';

test('a half-written last line, from a run killed mid-write, is skipped; the rest of the spend still counts', () => {
  const text = '{"kind":"lemma","ok":true,"cost":0.5,"coordCost":0.1}\n{"kind":"target","ok":true,"cost":0.25}\n{"kind":"target","ok":tr';
  assert.equal(Math.round(costOfLines(text) * 100) / 100, 0.85);
  assert.equal(costOfLines(''), 0);
});

test('money to reach the k-th target: spent up to and including the turn that proves it; null if never reached', () => {
  const actions = [
    { kind: 'lemma', ok: true, cost: 1 },
    { kind: 'target', ok: true, target: 'a', cost: 2, coordCost: 0.5 },
    { kind: 'target', ok: false, target: 'b', cost: 1 },
    { kind: 'target', ok: true, target: 'a', cost: 1 }, // a again: not a new target
    { kind: 'target', ok: true, target: 'b', cost: 3 },
    { kind: 'pass', ok: true, cost: 9 },
  ];
  assert.equal(spentToTarget(actions, 1), 3.5);
  assert.equal(spentToTarget(actions, 2), 8.5);
  assert.equal(spentToTarget(actions, 3), null);
});

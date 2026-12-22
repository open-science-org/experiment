// Points for research (scripts/research.ts): who is paid, when, and what the records must say.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { load, points, problems, statusOf, type Check, type Question, type Rec, type Result } from '../scripts/research.ts';

const q = (id: string, bounty = 100, at = '2026-01-01'): Question => ({ id, kind: 'question', by: 'owner', at, text: 'does it?', bounty, grade: 'finding' });
const r = (id: string, by: string, question: string, buildsOn: string[] = [], at = '2026-01-02'): Result => ({ id, kind: 'result', by, at, question, where: 'results/x', claim: 'it does', buildsOn });
const c = (id: string, by: string, of: string, verdict: Check['verdict'] = 'verified', at = '2026-01-03'): Check => ({ id, kind: 'check', by, at, of, verdict, recomputed: [{ what: 'targets', reported: '40', got: '40' }] });

test('the records in the repository are sound', () => {
  assert.deepEqual(problems(load()), []);
});

test('an unverified result earns nothing; once someone else verifies it, the bounty is paid and the check earns its share', () => {
  const recs: Rec[] = [q('Q-a'), r('R-a', 'alice', 'Q-a')];
  assert.equal(statusOf(recs[1] as Result, recs), 'unverified');
  assert.deepEqual(points(recs).people, {});
  recs.push(c('C-a', 'bob', 'R-a'));
  assert.equal(statusOf(recs[1] as Result, recs), 'verified');
  assert.deepEqual(points(recs).people, { alice: 100, bob: 10 });
});

test('the bounty flows back: the author keeps α, the rest goes in equal shares to what the result builds on, and on down', () => {
  const recs: Rec[] = [q('Q-a'), q('Q-b', 1000, '2026-01-04'),
    r('R-base', 'carol', 'Q-a'), r('R-mid', 'alice', 'Q-a', ['R-base']), r('R-top', 'dave', 'Q-b', ['R-mid', 'R-base'], '2026-01-05'),
    c('C-top', 'erin', 'R-top', 'verified', '2026-01-06')];
  const p = points(recs);
  // 1000: dave keeps 200; 400 to R-mid (alice keeps 80, 320 to R-base), 400 to R-base.
  assert.deepEqual(p.records, { 'R-top': 200, 'R-mid': 80, 'R-base': 720, 'C-top': 100 });
  assert.deepEqual(p.people, { dave: 200, alice: 80, carol: 720, erin: 100 });
  // What flows back is what the bounty paid: nothing is created on the way.
  assert.equal(200 + 80 + 720, 1000);
});

test('a contested result is paid nothing, its finder is paid, and the corrected result that builds on the check passes value back to it', () => {
  const recs: Rec[] = [q('Q-a'), r('R-wrong', 'alice', 'Q-a'), c('C-fault', 'bob', 'R-wrong', 'contested')];
  assert.equal(statusOf(recs[1] as Result, recs), 'contested');
  assert.deepEqual(points(recs).people, { bob: 10 });
  recs.push(r('R-fixed', 'alice', 'Q-a', ['R-wrong', 'C-fault'], '2026-01-04'), c('C-fixed', 'carol', 'R-fixed', 'verified', '2026-01-05'));
  // 100 to R-fixed: alice keeps 20, 40 to her first result (its data is what the fix rests on), 40 to the check
  // that found the fault. Each first check: 10.
  assert.deepEqual(points(recs).people, { bob: 50, alice: 60, carol: 10 });
});

test('a question is paid once, to the result verified first; a later check by the same account replaces its earlier one', () => {
  const recs: Rec[] = [q('Q-a'), r('R-1', 'alice', 'Q-a'), r('R-2', 'bob', 'Q-a'),
    c('C-2', 'carol', 'R-2', 'verified', '2026-01-03'), c('C-1', 'carol', 'R-1', 'verified', '2026-01-04')];
  assert.equal(points(recs).answered['Q-a'], 'R-2');
  assert.deepEqual(points(recs).people, { bob: 100, carol: 20 });
  recs.push(c('C-2b', 'carol', 'R-2', 'contested', '2026-01-05'));
  assert.equal(statusOf(recs[2] as Result, recs), 'contested');
  assert.equal(points(recs).answered['Q-a'], 'R-1');
  // Only the first check of a result earns: C-2b adds nothing.
  assert.deepEqual(points(recs).people, { alice: 100, carol: 20 });
});

test('records that break the rules are named: a check of your own result, a check that recomputed nothing, building on what is missing or later', () => {
  const own = problems([q('Q-a'), r('R-a', 'alice', 'Q-a'), c('C-a', 'Alice', 'R-a')]);
  assert.match(own.join('\n'), /C-a: Alice cannot check their own result/);
  const empty = problems([q('Q-a'), r('R-a', 'alice', 'Q-a'), { ...c('C-a', 'bob', 'R-a'), recomputed: [] }]);
  assert.match(empty.join('\n'), /must recompute at least one number/);
  const missing = problems([q('Q-a'), r('R-a', 'alice', 'Q-a', ['R-none'])]);
  assert.match(missing.join('\n'), /builds on R-none, which is not a result or a check/);
  const later = problems([q('Q-a'), r('R-a', 'alice', 'Q-a', ['R-b'], '2026-01-02'), r('R-b', 'bob', 'Q-a', [], '2026-01-09')]);
  assert.match(later.join('\n'), /builds on R-b, which is dated later/);
  const names = problems([{ ...q('Q-a'), id: 'R-a' }, { ...q('Q-b'), bounty: 0 }]);
  assert.match(names.join('\n'), /a question must be named Q-/);
  assert.match(names.join('\n'), /needs a bounty above 0/);
  assert.deepEqual(problems([q('Q-a'), r('R-a', 'alice', 'Q-a'), c('C-a', 'bob', 'R-a')]), []);
});

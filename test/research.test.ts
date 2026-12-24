// Points for research (scripts/research.ts): who is paid, when, and what the records must say.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { heldBy, load, points, problems, prProblems, statusOf, summary, type Check, type Claim, type Question, type Rec, type Result } from '../scripts/research.ts';

const q = (id: string, bounty = 100, at = '2026-01-01'): Question => ({ id, kind: 'question', by: 'owner', at, text: 'does it?', bounty, grade: 'finding' });
const r = (id: string, by: string, question: string, buildsOn: string[] = [], at = '2026-01-02'): Result => ({ id, kind: 'result', by, at, question, where: 'results/x', claim: 'it does', buildsOn });
const c = (id: string, by: string, of: string, verdict: Check['verdict'] = 'verified', at = '2026-01-03'): Check => ({ id, kind: 'check', by, at, of, verdict, recomputed: [{ what: 'targets', reported: '40', got: '40' }] });
const k = (id: string, by: string, of: string, at: string): Claim => ({ id, kind: 'claim', by, at, of });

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

test('a claim holds a result for its claimant for a week: nobody else can check or claim it meanwhile, and it cannot be renewed', () => {
  const base: Rec[] = [q('Q-a'), r('R-a', 'alice', 'Q-a'), k('K-bob', 'bob', 'R-a', '2026-01-03')];
  assert.deepEqual(problems(base), []);
  assert.equal(heldBy('R-a', '2026-01-09', base)?.by, 'bob');
  assert.equal(heldBy('R-a', '2026-01-10', base), undefined);
  assert.equal(summary(base, '2026-01-05').results[0].claimedUntil, '2026-01-10');
  // Carol's check inside bob's week is refused; bob's own is not, and after it the claim holds nothing.
  assert.match(problems([...base, c('C-carol', 'carol', 'R-a', 'verified', '2026-01-05')]).join(), /C-carol: R-a is claimed by bob until 2026-01-10/);
  const done = [...base, c('C-bob', 'bob', 'R-a', 'verified', '2026-01-05')];
  assert.deepEqual(problems(done), []);
  assert.deepEqual(problems([...done, c('C-carol', 'carol', 'R-a', 'verified', '2026-01-06')]), []);
  assert.deepEqual(points(done).people, { alice: 100, bob: 10 });
  // The week runs out: carol may check, or claim; bob may not claim again.
  assert.deepEqual(problems([...base, c('C-carol', 'carol', 'R-a', 'verified', '2026-01-10')]), []);
  assert.match(problems([...base, k('K-carol', 'carol', 'R-a', '2026-01-04')]).join(), /K-carol: R-a is already claimed by bob/);
  assert.deepEqual(problems([...base, k('K-carol', 'carol', 'R-a', '2026-01-10')]), []);
  assert.match(problems([...base, k('K-bob2', 'bob', 'R-a', '2026-01-10')]).join(), /cannot be renewed/);
  assert.match(problems([q('Q-a'), r('R-a', 'alice', 'Q-a'), k('K-own', 'Alice', 'R-a', '2026-01-03')]).join(), /cannot claim the check of their own result/);
});

test('a pull request adds only its own author\'s records, and changes none that are merged', () => {
  const files: Record<string, string> = { 'research/records/R-a.json': '{"by":"Alice","at":"2026-01-02"}', 'research/records/C-b.json': '{"by":"bob","at":"2026-01-02"}', 'research/records/C-c.json': '{' };
  const read = (f: string) => files[f];
  assert.deepEqual(prProblems('alice', 'A\tresearch/records/R-a.json\n', read, '2026-01-02'), []);
  const bad = prProblems('alice', 'A\tresearch/records/C-b.json\nM\tresearch/records/R-a.json\nD\tresearch/records/Q-x.json\nA\tresearch/records/C-c.json\nR100\tresearch/records/R-o.json\tresearch/records/R-n.json\n', read, '2026-01-02');
  assert.equal(bad.length, 5);
  assert.match(bad[0], /C-b.json: "by" is "bob", but the pull request is alice's/);
  assert.match(bad[1], /never changed/);
  assert.match(bad[3], /not valid JSON/);
});

test('a record must carry the day it is added: a backdated one is refused, since "at" decides who came first', () => {
  const read = (f: string) => ({ 'research/records/C-old.json': '{"by":"alice","at":"2025-12-20"}', 'research/records/C-ok.json': '{"by":"alice","at":"2026-01-01"}' } as Record<string, string>)[f];
  assert.deepEqual(prProblems('alice', 'A\tresearch/records/C-ok.json\n', read, '2026-01-02'), []);
  assert.match(prProblems('alice', 'A\tresearch/records/C-old.json\n', read, '2026-01-02')[0], /must carry the day it is added/);
});

test('a dispute settles itself: one contest stops payment, a third account verifying makes it verified again', () => {
  const recs: Rec[] = [q('Q-a'), r('R-a', 'alice', 'Q-a'), c('C-1', 'bob', 'R-a', 'verified'),
    { ...c('C-2', 'carol', 'R-a', 'contested', '2026-01-04'), recomputed: [{ what: 'targets', reported: '40', got: '31' }] }];
  assert.equal(statusOf(recs[1] as Result, recs), 'contested');
  assert.equal(points(recs).answered['Q-a'], undefined);
  recs.push(c('C-3', 'dave', 'R-a', 'verified', '2026-01-05'));
  assert.equal(statusOf(recs[1] as Result, recs), 'verified');
  // 100 to alice's result; the first check (bob's) earns 10.
  assert.deepEqual(points(recs).people, { alice: 100, bob: 10 });
  assert.deepEqual(problems(recs), []);
  // A contest that shows no number off and says nothing is refused.
  const bare = problems([q('Q-a'), r('R-a', 'alice', 'Q-a'), c('C-x', 'bob', 'R-a', 'contested')]);
  assert.match(bare.join('\n'), /must show a number that did not reproduce/);
});

test('the bounty goes to the result that became verified first, not the one checked first', () => {
  // R-A is contested on Jan 2 and becomes verified only on Jan 5, when a second account verifies it; R-B is verified on Jan 3.
  const contest = (id: string, by: string, of: string, at: string): Check => ({ ...c(id, by, of, 'contested', at), recomputed: [{ what: 'targets', reported: '40', got: '31' }] });
  const recs: Rec[] = [q('Q-a'), r('R-A', 'alice', 'Q-a', [], '2026-01-01'), r('R-B', 'bob', 'Q-a', [], '2026-01-01'),
    contest('C-A1', 'carol', 'R-A', '2026-01-02'), c('C-B', 'carol', 'R-B', 'verified', '2026-01-03'),
    c('C-A2', 'dave', 'R-A', 'verified', '2026-01-04'), c('C-A3', 'erin', 'R-A', 'verified', '2026-01-05')];
  assert.equal(statusOf(recs[1] as Result, recs), 'verified');
  assert.equal(points(recs).answered['Q-a'], 'R-B');
});

test('a result contested and then verified again does not take the bounty back from one that stood verified in between', () => {
  const contest = (id: string, by: string, of: string, at: string): Check => ({ ...c(id, by, of, 'contested', at), recomputed: [{ what: 'targets', reported: '40', got: '31' }] });
  const recs: Rec[] = [q('Q-a'), r('R-A', 'alice', 'Q-a'), r('R-B', 'bob', 'Q-a'),
    c('C-A1', 'carol', 'R-A', 'verified', '2026-01-03'), contest('C-A2', 'dave', 'R-A', '2026-01-04'), c('C-B', 'carol', 'R-B', 'verified', '2026-01-05')];
  assert.equal(points(recs).answered['Q-a'], 'R-B');
  recs.push(c('C-A3', 'erin', 'R-A', 'verified', '2026-01-06'));
  assert.equal(statusOf(recs[1] as Result, recs), 'verified');
  assert.equal(points(recs).answered['Q-a'], 'R-B');
  assert.deepEqual(points(recs).people, { bob: 100, carol: 20 });
  // If R-B is contested in its turn, R-A, verified since Jan 6, is the first standing answer.
  recs.push(contest('C-B2', 'dave', 'R-B', '2026-01-07'));
  assert.equal(points(recs).answered['Q-a'], 'R-A');
});

test('at most three checks are paid for one question, the earliest first: more results to check do not mint more', () => {
  const contest = (id: string, of: string, at: string): Check => ({ ...c(id, 'bob', of, 'contested', at), recomputed: [{ what: 'targets', reported: '40', got: '31' }] });
  const recs: Rec[] = [q('Q-a'), q('Q-b', 10), ...[1, 2, 3, 4, 5].map((i) => r(`R-${i}`, 'alice', 'Q-a')), ...[1, 2, 3, 4, 5].map((i) => contest(`C-${i}`, `R-${i}`, `2026-01-0${i + 2}`)),
    r('R-b', 'alice', 'Q-b'), contest('C-b', 'R-b', '2026-01-09')];
  assert.deepEqual(problems(recs), []);
  // Three of the five checks on Q-a at 10 each, and the one on Q-b at 1: the cap is per question.
  assert.deepEqual(points(recs).records, { 'C-1': 10, 'C-2': 10, 'C-3': 10, 'C-b': 1 });
  assert.deepEqual(points(recs).people, { bob: 31 });
});

test('a result on the day of its question is accepted, whether either carries a time or only the day', () => {
  assert.deepEqual(problems([q('Q-a', 100, '2026-01-02T10:00:00Z'), r('R-a', 'alice', 'Q-a')]), []);
  assert.match(problems([q('Q-a', 100, '2026-01-03'), r('R-a', 'alice', 'Q-a')]).join('\n'), /dated before its question/);
});

test('buildsOn names only results and checks, and never loops back, even through records of the same day', () => {
  const claimed = problems([q('Q-a'), r('R-a', 'alice', 'Q-a'), k('K-bob', 'bob', 'R-a', '2026-01-02'), r('R-b', 'bob', 'Q-a', ['K-bob'], '2026-01-03')]);
  assert.match(claimed.join('\n'), /R-b: builds on K-bob, which is not a result or a check/);
  const loop = problems([q('Q-a'), r('R-a', 'alice', 'Q-a', ['R-b']), r('R-b', 'bob', 'Q-a', ['R-a'])]);
  assert.match(loop.join('\n'), /R-a: builds on itself through R-a -> R-b -> R-a/);
  assert.match(problems([q('Q-a'), r('R-a', 'alice', 'Q-a', ['R-a'])]).join('\n'), /R-a: builds on itself/);
  // A same-day chain with no loop is fine.
  assert.deepEqual(problems([q('Q-a'), r('R-a', 'alice', 'Q-a'), r('R-b', 'bob', 'Q-a', ['R-a'])]), []);
});

test('a claimant\'s check does not free the hold for another account\'s check on the same day', () => {
  const base: Rec[] = [q('Q-a'), r('R-a', 'alice', 'Q-a'), k('K-bob', 'bob', 'R-a', '2026-01-02')];
  const recs = [...base, c('C-carol', 'carol', 'R-a', 'verified', '2026-01-03'), c('C-bob', 'bob', 'R-a', 'verified', '2026-01-03')];
  assert.match(problems(recs).join('\n'), /C-carol: R-a is claimed by bob until 2026-01-09/);
  // With full times on both, the order is known: carol after bob's check is accepted, carol before it is not.
  const timed = (carol: string) => problems([...base, c('C-bob', 'bob', 'R-a', 'verified', '2026-01-03T10:00:00Z'), c('C-carol', 'carol', 'R-a', 'verified', carol)]);
  assert.deepEqual(timed('2026-01-03T11:00:00Z'), []);
  assert.match(timed('2026-01-03T09:00:00Z').join('\n'), /C-carol: R-a is claimed by bob/);
  // A check before a claim on the same day, both timed, is accepted; dates only, it is refused.
  const early = [q('Q-a'), r('R-a', 'alice', 'Q-a'), k('K-bob', 'bob', 'R-a', '2026-01-02T12:00:00Z')];
  assert.deepEqual(problems([...early, c('C-carol', 'carol', 'R-a', 'verified', '2026-01-02T08:00:00Z')]), []);
  assert.match(problems([...base, c('C-carol', 'carol', 'R-a', 'verified', '2026-01-02')]).join('\n'), /claimed by bob/);
  // A check needs no claim.
  assert.deepEqual(problems([q('Q-a'), r('R-a', 'alice', 'Q-a'), c('C-carol', 'carol', 'R-a')]), []);
});

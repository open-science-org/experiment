// The points file for the leaderboard (scripts/points.ts): ranked people from both sources, and what is open now.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parts, pointsFile } from '../scripts/points.ts';
import { load, points, type Rec } from '../scripts/research.ts';
import { board, credit, library, type Entry, type Target } from '../scripts/shared.ts';

const t = (id: string, bounty: number, status: Target['status'] = 'open'): Target => ({ id, problem: id.split('.')[0], name: id, status, bounty, plain: id, statement: ': True' });
const e = (id: string, lab: string, target: string | null, uses: string[] = [], at = '2026-01-01'): Entry => ({ id, name: id, lab, pr: 1, at, kind: target ? 'target' : 'lemma', target, statement: ': True', proof: 'trivial', open: [], uses });

test('people are ranked by research and shared-run points together; open questions, checks and targets are listed', () => {
  const recs: Rec[] = [
    { id: 'Q-a', kind: 'question', by: 'owner', at: '2026-01-01', text: 'a?', bounty: 100, grade: 'finding' },
    { id: 'Q-b', kind: 'question', by: 'owner', at: '2026-01-01', text: 'b?', bounty: 10, grade: 'lead' },
    { id: 'R-a', kind: 'result', by: 'Alice', at: '2026-01-02', question: 'Q-a', where: 'results/x', claim: 'yes', buildsOn: [] },
    { id: 'C-a', kind: 'check', by: 'bob', at: '2026-01-03', of: 'R-a', verdict: 'verified', recomputed: [{ what: 'n', reported: '1', got: '1' }] },
    { id: 'R-b', kind: 'result', by: 'carol', at: '2026-01-04', question: 'Q-b', where: 'results/y', claim: 'no', buildsOn: [] },
  ];
  // The shared run: alice proves the target with bob's lemma (she keeps 20 of 100, bob gets 80).
  const f = pointsFile(recs, [e('L1', 'bob', null), e('T1', 'alice', '1.x', ['L1'])], [t('1.x', 100), t('2.main', 1000), t('3.t', 10, 'test')], new Date('2026-01-05T00:00:00Z'));
  assert.deepEqual(f.people.map((p) => [p.name, p.research, p.shared, p.total]), [['Alice', 100, 20, 120], ['bob', 10, 80, 90]]);
  assert.deepEqual(f.open.research.questions.map((q) => q.id), ['Q-b']);
  assert.deepEqual(f.open.research.checks.map((c) => [c.result, c.earns]), [['R-b', 1]]);
  assert.deepEqual(f.open.shared.targets.map((x) => x.id), ['2.main']);
  assert.equal(f.open.research.points, 11);
  assert.equal(f.open.shared.points, 1000);
  assert.equal(f.rules.alpha, 0.2);
});

test('no more paid checks than the rule allows are counted as open', () => {
  const recs: Rec[] = [{ id: 'Q-a', kind: 'question', by: 'owner', at: '2026-01-01', text: 'a?', bounty: 100, grade: 'finding' },
    ...[1, 2, 3, 4].map((i): Rec => ({ id: `R-${i}`, kind: 'result', by: 'alice', at: '2026-01-02', question: 'Q-a', where: 'x', claim: 'y', buildsOn: [] }))];
  assert.deepEqual(pointsFile(recs, [], []).open.research.checks.map((c) => c.earns), [10, 10, 10, 0]);
});

test('the repository\'s own points file has no one with zero points and no full local paths', () => {
  const f = pointsFile(load(), library(), board());
  assert.ok(f.people.every((p) => p.total > 0));
  assert.doesNotMatch(JSON.stringify(f), /\/Users\/|\/home\//);
});

// How points came to each account: kept for its own proofs and results, flowed back from its own later work or
// from other accounts' work, and paid for checks.
const split = (f: ReturnType<typeof pointsFile>, name: string) => {
  const p = f.people.find((x) => x.name.toLowerCase() === name.toLowerCase())!;
  return [p.kept, p.flowBackOwn, p.flowBackOthers, p.checks];
};

test('split: a prover citing another lab\'s lemma keeps α; the rest flows back to that lab, from others', () => {
  const f = pointsFile([], [e('L1', 'bob', null), e('T1', 'alice', '1.x', ['L1'])], [t('1.x', 100)]);
  assert.deepEqual(split(f, 'alice'), [20, 0, 0, 0]);
  assert.deepEqual(split(f, 'bob'), [0, 0, 80, 0]);
});

test('split: a chain of two lemmas; value from another lab\'s bounty counts as from others at every step', () => {
  // carol proves the target with bob's L2, which uses alice's L1: carol keeps 20, bob 16 of the 80, alice the 64.
  const f = pointsFile([], [e('L1', 'alice', null), e('L2', 'bob', null, ['L1']), e('T1', 'carol', '1.x', ['L2'])], [t('1.x', 100)]);
  assert.deepEqual(split(f, 'carol'), [20, 0, 0, 0]);
  assert.deepEqual(split(f, 'bob'), [0, 0, 16, 0]);
  assert.deepEqual(split(f, 'alice'), [0, 0, 64, 0]);
  // The same chain, but L2 is the prover's own: its 16 is from its own work, alice's 64 still from others.
  const g = pointsFile([], [e('L1', 'alice', null), e('L2', 'carol', null, ['L1']), e('T1', 'carol', '1.x', ['L2'])], [t('1.x', 100)]);
  assert.deepEqual(split(g, 'carol'), [20, 16, 0, 0]);
  assert.deepEqual(split(g, 'alice'), [0, 0, 64, 0]);
});

test('split: a prover citing its own lemma gets the flow-back as its own (case does not matter)', () => {
  const f = pointsFile([], [e('L1', 'Alice', null), e('T1', 'alice', '1.x', ['L1'])], [t('1.x', 100)]);
  assert.equal(f.people.length, 1);
  assert.deepEqual(split(f, 'Alice'), [20, 80, 0, 0]);
});

test('split in research: kept, flow-back through buildsOn by who earned the bounty, and checks', () => {
  const recs: Rec[] = [
    { id: 'Q-a', kind: 'question', by: 'owner', at: '2026-01-01', text: 'a?', bounty: 100, grade: 'finding' },
    { id: 'Q-b', kind: 'question', by: 'owner', at: '2026-01-01', text: 'b?', bounty: 100, grade: 'finding' },
    { id: 'R-a', kind: 'result', by: 'bob', at: '2026-01-02', question: 'Q-a', where: 'x', claim: 'y', buildsOn: [] },
    { id: 'R-b', kind: 'result', by: 'alice', at: '2026-01-03', question: 'Q-b', where: 'x', claim: 'y', buildsOn: ['R-a'] },
    { id: 'C-b', kind: 'check', by: 'bob', at: '2026-01-04', of: 'R-b', verdict: 'verified', recomputed: [{ what: 'n', reported: '1', got: '1' }] },
  ];
  // R-a is unverified, so only Q-b pays: alice keeps 20, bob gets 80 from alice's bounty and 10 for his check.
  const f = pointsFile(recs, [], []);
  assert.deepEqual(split(f, 'alice'), [20, 0, 0, 0]);
  assert.deepEqual(split(f, 'bob'), [0, 0, 80, 10]);
  assert.deepEqual(f.people.find((p) => p.name === 'bob')!.bySource.research, { kept: 0, flowBackOwn: 0, flowBackOthers: 80, checks: 10 });
});

test('rounded parts add up to the rounded total; what rounding leaves goes to the largest part', () => {
  assert.deepEqual(parts({ a: 0.04, b: 0.04, c: 10.04 }, 10.1), { a: 0, b: 0, c: 10.1 });
  assert.deepEqual(parts({ a: 1.25, b: 2.25 }, 3.5), { a: 1.3, b: 2.2 });
});

test('split on the repository\'s own state: the parts add up to every account\'s points, unrounded and rounded', () => {
  const lib = library(), targets = board(), recs = load(), c = credit(lib, targets), r = points(recs);
  for (const [lab, v] of Object.entries(c.labs)) {
    const s = c.split[lab];
    assert.ok(Math.abs(s.kept + s.flowBackOwn + s.flowBackOthers - v) < 1e-9, lab);
  }
  for (const [name, v] of Object.entries(r.people)) {
    const s = r.split[name];
    assert.ok(Math.abs(s.kept + s.flowBackOwn + s.flowBackOthers + s.checks - v) <= 0.05 + 1e-9, name);
  }
  const tenths = (xs: number[]) => xs.reduce((a, x) => a + Math.round(x * 10), 0);
  for (const p of pointsFile(recs, lib, targets).people) {
    assert.equal(tenths([p.kept, p.flowBackOwn, p.flowBackOthers, p.checks]), Math.round(p.total * 10), p.name);
    const { research: rs, shared: sh } = p.bySource;
    assert.equal(tenths([rs.kept, rs.flowBackOwn, rs.flowBackOthers, rs.checks]), Math.round(p.research * 10), p.name);
    assert.equal(tenths([sh.kept, sh.flowBackOwn, sh.flowBackOthers]), Math.round(p.shared * 10), p.name);
  }
});

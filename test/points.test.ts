// The points file for the leaderboard (scripts/points.ts): ranked people from both sources, and what is open now.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pointsFile } from '../scripts/points.ts';
import { load, type Rec } from '../scripts/research.ts';
import { board, library, type Entry, type Target } from '../scripts/shared.ts';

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

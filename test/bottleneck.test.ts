// Getting past bottlenecks (src/lean/bottleneck.ts): the graph, the shares and their ranges, and the summary section,
// which is there only when bottlenecks are named.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, renameSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { bottleneckRows, bottleneckSection, combinedRows, firstSolved, passedCount, passedShares, medianRound, passedAt, resolveBottleneck, solvedGiven, targetsResting, wilson, type BottleneckRun, type GraphTask } from '../src/lean/bottleneck.ts';
import { writeSocieties } from '../src/lean/societies.ts';
import type { CommunityOptions, CommunityResult } from '../src/lean/community.ts';
import { RESULTS_DIR } from '../src/paths.ts';

// A small set: hidden parts tok and parse; target A rests on tok only; B (the thinnest on parse) and C on parse; D on C.
const t = (short: string, posted: string, uses: string[]): GraphTask => ({ name: `s.${short}`, short, posted, publicId: posted || `H-${short}`, uses: uses.map((u) => `s.${u}`) });
const graph = [t('tok', '', []), t('parse', '', ['tok']), t('a', 'A', ['tok']), t('b', 'B', ['parse']), t('c', 'C', ['parse', 'tok']), t('d', 'D', ['c'])];

test('targets resting on each part follow the calls all the way down', () => {
  const r = targetsResting(graph);
  assert.deepEqual(r.get('s.tok'), ['A', 'B', 'C', 'D']);
  assert.deepEqual(r.get('s.parse'), ['B', 'C', 'D']);
  assert.deepEqual(r.get('s.c'), ['D']);
  assert.deepEqual(r.get('s.d'), []);
});

test('a bottleneck is a posted target or a hidden part', () => {
  const b = resolveBottleneck(graph, 'B');
  assert.deepEqual([b.part, b.passedBy, b.resting, b.needsAll], [false, ['B'], [], ['C', 'D']]); // C and D need tok and parse too
  const p = resolveBottleneck(graph, 'parse');
  assert.deepEqual([p.part, p.passedBy], [true, ['B', 'C', 'D']]); // past it when the first target resting on it is solved
  assert.throws(() => resolveBottleneck(graph, 'nope'), /not a posted target/);
});

test('Wilson ranges stay inside 0 and 1 and match the textbook values', () => {
  const [lo, hi] = wilson(3, 5);
  assert.ok(Math.abs(lo - 0.2307) < 1e-3 && Math.abs(hi - 0.8824) < 1e-3, `${lo} ${hi}`);
  assert.deepEqual(wilson(0, 5).map((x) => Math.round(x * 1000)), [0, 434]);
  assert.deepEqual(wilson(5, 5).map((x) => Math.round(x * 1000)), [566, 1000]);
  assert.deepEqual(wilson(0, 0), [0, 1]);
});

test('the median round counts a run never past it as later than every round', () => {
  assert.equal(medianRound([10, 20, null]), 20);
  assert.equal(medianRound([10, null, null]), null);
  assert.equal(medianRound([10, 20, 30, null]), 25);
  assert.equal(medianRound([]), null);
});

test('first solves, rounds past, shares by round and targets solved given an early pass', () => {
  const act = (round: number, target: string, ok = true) => ({ round, kind: 'target', target, ok });
  const r = { actions: [act(5, 'A'), act(7, 'B', false), act(9, 'B'), act(9, 'B'), act(3, 'C')] } as unknown as CommunityResult;
  assert.deepEqual([...firstSolved(r)].sort(), [['A', 5], ['B', 9], ['C', 3]]);
  assert.equal(passedAt(firstSolved(r), ['B', 'C', 'D']), 3);
  assert.equal(passedAt(firstSolved(r), ['D']), null);
  const run = (setup: string, rep: number, b: number | null, targets: number): BottleneckRun => ({ setup, rep, solvedAt: new Map(b === null ? [] : [['B', b]]), targets });
  const runs = [run('x', 1, 50, 30), run('x', 2, 150, 20), run('x', 3, null, 5), run('y', 1, 250, 10)];
  const rows = bottleneckRows(runs, ['B'], [100, 200]);
  assert.deepEqual(rows.map((x) => [x.setup, x.runs, x.byRound, x.end, x.median]), [['x', 3, [1, 2], 2, 150], ['y', 1, [0, 0], 1, 250]]);
  const g = solvedGiven(runs, ['B'], 100);
  assert.deepEqual([g.early.runs, g.early.mean, g.late.runs, g.late.min, g.late.max], [1, 30, 3, 5, 20]);
  const text = bottleneckSection(runs, [resolveBottleneck(graph, 'B')], (k) => `setup ${k}`);
  assert.match(text, /## Bottlenecks/);
  assert.match(text, /\| setup x \| 3 \| 1 of 3, 33% \(6% to 79%\) \| 2 of 3, 67% \(21% to 94%\) \| 2 of 3, 67% \(21% to 94%\) \| 150 \|/);
  assert.match(text, /Runs never past it: 5\.0 \(5 to 5, 1 runs\)/);
  assert.equal(bottleneckSection(runs, [], String), '');
});

test('the societies summary has a bottleneck section only when bottlenecks are named', () => {
  const opts = { agents: ['a', 'b'], budget: 0.5, rounds: 30, repairs: 2, alpha: 0.2, mint: 1, effort: 'medium', rules: 'oso', domain: 'code', problems: 'tiny' } as unknown as CommunityOptions;
  const solved = (round: number) => ({ opts, actions: [{ round, agent: 0, model: 'a', kind: 'target', target: 'T2', ok: true, turns: 1, usage: {}, cost: 0.01, spentAfter: 0.01, transcript: [], t: round }], library: [], earnings: [0, 0], spent: [0.01, 0] }) as unknown as CommunityResult;
  const runs = [{ key: 'oso', rep: 1, runId: 'x', result: solved(4) }, { key: 'shared', rep: 1, runId: 'y', result: solved(40) }];
  const index = join(RESULTS_DIR, 'README.md'), kept = readFileSync(index, 'utf8'); // the card writer adds a line here
  const id = `test-bottleneck-${process.pid}`;
  const plain = readFileSync(join(writeSocieties(id, runs, 1), 'summary.md'), 'utf8');
  assert.doesNotMatch(plain, /Bottlenecks/);
  assert.equal(JSON.parse(readFileSync(join(RESULTS_DIR, 'community', id, 'data.json'), 'utf8')).runs[0].passed, undefined);
  const dir = writeSocieties(id, runs, 1, '', false, undefined, ['T2']);
  const named = readFileSync(join(dir, 'summary.md'), 'utf8');
  assert.match(named, /## Bottlenecks\n\n### T2/);
  assert.deepEqual(JSON.parse(readFileSync(join(dir, 'data.json'), 'utf8')).runs.map((r: { passed: Record<string, number> }) => r.passed.T2), [4, 40]);
  renameSync(dir, join(tmpdir(), `oso-${id}`)); // keep results/ for real runs
  writeFileSync(index, kept);
});

test('several bottlenecks: each run counts the ones it got past, a setup the mean share with its range', () => {
  const run = (setup: string, b: number | null, c: number | null): BottleneckRun => ({ setup, rep: 1, solvedAt: new Map([...(b === null ? [] : [['B', b]]), ...(c === null ? [] : [['C', c]])] as [string, number][]), targets: 0 });
  const runs = [run('x', 50, 250), run('x', null, 150), run('y', null, null)];
  const necks = [resolveBottleneck(graph, 'B'), resolveBottleneck(graph, 'C')];
  assert.deepEqual([passedCount(runs[0], necks), passedCount(runs[0], necks, 200), passedCount(runs[2], necks)], [2, 1, 0]);
  assert.deepEqual([...passedShares(runs, necks)], [['x', [1, 0.5]], ['y', [0]]]);
  const rows = combinedRows(runs, necks, [200], (xs) => [Math.min(...xs), Math.max(...xs)]);
  assert.deepEqual(rows.map((r) => [r.setup, r.byRound[0].mean, r.end.mean, r.end.range, r.counts, r.rounds, r.medianRound]), [['x', 0.5, 0.75, [0.5, 1], [2, 1], [50, 150, 250], 150], ['y', 0, 0, [0, 0], [0], [], null]]);
  const text = bottleneckSection(runs, necks, (k) => `setup ${k}`, [200], (xs) => [Math.min(...xs), Math.max(...xs)]);
  assert.match(text, /### All 2 together \(B, C\)/);
  assert.match(text, /\| setup x \| 2 \| 50% \(50% to 50%\) \| 75% \(50% to 100%\) \| 2, 1 \| 150\.0, 150 \|/);
  // With one bottleneck, or no range given, there is no table of them together.
  assert.doesNotMatch(bottleneckSection(runs, necks.slice(0, 1), String, [200], () => [0, 1]), /together/);
  assert.doesNotMatch(bottleneckSection(runs, necks, String), /together/);
});

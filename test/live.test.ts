// The Live page stream (src/lean/live.ts): off when asked, one experiment across --continue pieces, paused runs.
// Runs stand-in coding labs (no model, no Lean), and never pushes: no test here streams.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawn, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { continuations, experimentOf, headOf, liveSnapshot, readPlan, resetTime, RUNS, streamLive, writeIndex } from '../src/lean/live.ts';
import { RESULTS_DIR, ROOT } from '../src/paths.ts';

const id = `stub-live-${process.pid}`;
const cli = (run: string, ...extra: string[]) => spawnSync(process.execPath, ['src/lean/cli.ts', 'community', '--stub', '--domain', 'code', '--problems', 'tiny', '--agents', 'a',
  '--societies', 'traditional', '--repeats', '1', '--run', run, ...extra], { cwd: ROOT, encoding: 'utf8', env: { ...process.env, GIT_DIR: join(tmpdir(), 'no-such-repo') } });
const clean = () => {
  for (const dir of [RUNS, join(RESULTS_DIR, 'community')]) for (const n of existsSync(dir) ? readdirSync(dir) : []) if (n.startsWith(id)) rmSync(join(dir, n), { recursive: true, force: true });
};

test('the community command streams unless told not to, and fails quietly with no git remote', () => {
  clean();
  try {
    const off = cli(id, '--rounds', '1', '--live', 'no');
    assert.equal(off.status, 0, off.stderr);
    assert.match(off.stdout, /Live page: not streaming \(--live no\)\./);
    assert.ok(!existsSync(join(RUNS, `${id}.live.log`)), 'no stream started');
    // In the test suite (and for --stub) it is off unless asked for.
    const quiet = cli(`${id}-b`, '--rounds', '1');
    assert.match(quiet.stdout, /Live page: not streaming \(a test run\)\./);
    // Asked for, with no git remote: one line, and the run goes on.
    const none = cli(`${id}-c`, '--rounds', '1', '--live', 'yes');
    assert.equal(none.status, 0, none.stderr);
    assert.match(none.stdout, /Live page: not streaming \(no git remote\)\./);
    assert.ok(!existsSync(join(RUNS, `${id}-c.live.log`)));
    const bad = cli(`${id}-d`, '--rounds', '1', '--live', 'maybe');
    assert.notEqual(bad.status, 0);
    assert.match(bad.stderr, /live must be yes or no/);
  } finally { clean(); }
});

test('a run carried on with --continue belongs to the first run: through links, other folders and plans', () => {
  const runs = mkdtempSync(join(tmpdir(), 'oso-live-'));
  try {
    const folder = (name: string, from?: string) => { mkdirSync(join(runs, name)); writeFileSync(join(runs, name, 'options.json'), JSON.stringify({ kind: 'community', ...(from ? { continuedFrom: from } : {}) })); };
    const plan = (pid: string, extra = {}) => writeFileSync(join(runs, `${pid}.plan.json`), JSON.stringify({ id: pid, societies: ['a'], repeats: 1, startedAt: 1, ...extra }));
    plan('exp', { repeats: 2 });
    folder('exp-r1-a'); folder('exp-r2-a');
    // A driver names repeat 2 as repeat 1 of another id, so --continue finds it; the pieces carry on from that name,
    // recorded as a path in the worktree the run was in (not this folder).
    symlinkSync(join(runs, 'exp-r2-a'), join(runs, 'exp-p2start-r1-a'));
    plan('exp-p2s0'); folder('exp-p2s0-r1-a', '/elsewhere/lean/runs/exp-p2start-r1-a');
    plan('exp-p2s1'); folder('exp-p2s1-r1-a', join(runs, 'exp-p2s0-r1-a'));
    // A piece whose folders are not made yet: its plan names the run it carries on.
    plan('exp-p2s2', { continues: 'exp-p2s1' });
    assert.equal(experimentOf('exp', runs), 'exp');
    assert.equal(experimentOf('exp-p2start', runs), 'exp');
    assert.equal(experimentOf('exp-p2s0', runs), 'exp');
    assert.equal(experimentOf('exp-p2s1', runs), 'exp');
    assert.equal(experimentOf('exp-p2s2', runs), 'exp');
    assert.equal(experimentOf('unknown', runs), 'unknown');
    const next = continuations(runs);
    assert.equal(headOf('exp-r2-a', next), 'exp-p2s1-r1-a');
    assert.equal(headOf('exp-r1-a', next), 'exp-r1-a');
  } finally { rmSync(runs, { recursive: true, force: true }); }
});

test('the snapshot shows the pieces of a run as one experiment, paused while a usage limit holds', () => {
  clean();
  try {
    assert.equal(cli(id, '--rounds', '1', '--live', 'no').status, 0);
    // Mark the first piece as stopped by a usage limit, so --continue can carry it on.
    const first = join(RUNS, `${id}-r1-traditional`, 'result.json');
    const limit = "usage limit (You've hit your 5-hour limit · resets 4:40pm (America/Los_Angeles)); carry on with --continue after it resets";
    writeFileSync(first, JSON.stringify({ ...JSON.parse(readFileSync(first, 'utf8')), stopped: limit }));
    let snap = liveSnapshot(id);
    assert.equal(snap.setups[0].reps[0].status, 'paused');
    assert.deepEqual(snap.setups[0].runs, { done: 0, running: 0, paused: 1, total: 1 });
    assert.equal(snap.paused?.resets, '4:40pm (America/Los_Angeles)');
    assert.ok(snap.paused?.until && snap.paused.until > Date.now() - 86_400_000);
    assert.ok(snap.updatedAt <= Date.now());

    const go = cli(`${id}-p1`, '--rounds', '2', '--continue', id, '--live', 'no');
    assert.equal(go.status, 0, go.stderr);
    assert.deepEqual(readPlan(`${id}-p1`), { ...readPlan(`${id}-p1`), continues: id, partOf: id });
    assert.equal(experimentOf(`${id}-p1`), id);
    snap = liveSnapshot(id);
    assert.equal(snap.id, id);
    assert.deepEqual(snap.pieces, [`${id}-p1`]);
    assert.equal(snap.paused, null);
    const rep = snap.setups[0].reps[0];
    assert.equal(rep.status, 'done');
    assert.equal(rep.piece, `${id}-p1`);
    assert.equal(rep.round, 2, 'both pieces, round 1 and round 2');

    // The list: a paused experiment is still in progress.
    const live = mkdtempSync(join(tmpdir(), 'oso-live-branch-'));
    try {
      mkdirSync(join(live, 'experiments'));
      writeFileSync(join(live, 'experiments', 'a.json'), JSON.stringify({ ...snap, id: 'a', updatedAt: 1 }));
      writeFileSync(join(live, 'experiments', 'b.json'), JSON.stringify({ ...snap, id: 'b', updatedAt: 2, paused: { until: 3, resets: '' }, setups: snap.setups.map((s) => ({ ...s, runs: { done: 0, running: 0, paused: 1, total: 1 } })) }));
      const list = writeIndex(live);
      assert.deepEqual(list.map((e) => [e.id, e.running, e.paused]), [['b', true, true], ['a', false, false]]);
      assert.ok(existsSync(join(live, 'live.json')));
    } finally { rmSync(live, { recursive: true, force: true }); }
  } finally { clean(); }
});

test('a push writes the live branch only, in the shared checkout, and lets go of the lock', async () => {
  clean();
  const tmp = mkdtempSync(join(tmpdir(), 'oso-live-git-'));
  const git = (cwd: string, ...a: string[]) => { const r = spawnSync('git', a, { cwd, encoding: 'utf8' }); assert.equal(r.status, 0, r.stderr); return r.stdout.trim(); };
  try {
    assert.equal(cli(id, '--rounds', '1', '--live', 'no').status, 0);
    const remote = join(tmp, 'remote.git'), repo = join(tmp, 'repo');
    git(tmp, 'init', '-q', '--bare', remote);
    git(tmp, 'init', '-q', '-b', 'master', repo);
    for (const [k, v] of [['user.name', 'test'], ['user.email', 'test@example.com'], ['commit.gpgsign', 'false']]) git(repo, 'config', k, v);
    writeFileSync(join(repo, 'a.txt'), 'a\n');
    git(repo, 'add', 'a.txt'); git(repo, 'commit', '-q', '-m', 'a'); git(repo, 'remote', 'add', 'origin', remote); git(repo, 'push', '-q', 'origin', 'master');
    const master = git(remote, 'rev-parse', 'master');
    // Git as on a clean machine: none of this machine's own settings.
    const { pushLive } = await import('../src/lean/live.ts');
    process.env.GIT_CONFIG_GLOBAL = join(tmp, 'gitconfig');
    writeFileSync(process.env.GIT_CONFIG_GLOBAL, '[user]\n\tname = test\n\temail = test@example.com\n[commit]\n\tgpgsign = false\n');
    assert.match(await pushLive(id, { repo, fetchPause: 10 }), /0 of 1 runs done|1 of 1 runs done/);
    await pushLive(id, { repo });
    assert.equal(git(remote, 'rev-parse', 'master'), master, 'master untouched');
    assert.equal(git(remote, 'rev-list', '--count', 'live'), '1', 'one commit, replaced each time');
    assert.deepEqual(git(remote, 'ls-tree', '-r', '--name-only', 'live').split('\n').sort(), ['experiments/' + id + '.json', 'index.json', 'live.json']);
    assert.ok(existsSync(join(repo, '.live')) && !existsSync(join(repo, '.live.lock')));
    // A second copy of the repo pushes another experiment from its own checkout: the next push here keeps it,
    // even when that page is bigger than Node's default 1 MB of output (a five-setup run's page is about 1.4 MB).
    const other = join(tmp, 'other');
    git(tmp, 'clone', '-q', '-b', 'live', remote, other);
    writeFileSync(join(other, 'experiments', 'elsewhere.json'), JSON.stringify({ id: 'elsewhere', title: 'elsewhere', updatedAt: 5, startedAt: 1, setups: [], targets: [], pad: 'x'.repeat(2 << 20) }) + '\n');
    git(other, 'add', '-A', '.'); git(other, 'commit', '-q', '--amend', '-m', 'live: elsewhere'); git(other, 'push', '-q', '-f', 'origin', 'live');
    await pushLive(id, { repo });
    assert.ok(git(remote, 'ls-tree', '-r', '--name-only', 'live').split('\n').includes('experiments/elsewhere.json'), 'the other copy\'s experiment is kept');
    assert.equal(git(remote, 'rev-list', '--count', 'live'), '1');
    // A page taken off the list stays off, though the other copy still has it and pushes it again.
    const { removePages } = await import('../src/lean/live.ts');
    removePages(join(repo, '.live'), ['elsewhere']);
    await pushLive(id, { repo });
    git(other, 'push', '-q', '-f', 'origin', 'live');
    await pushLive(id, { repo });
    assert.ok(!git(remote, 'ls-tree', '-r', '--name-only', 'live').split('\n').includes('experiments/elsewhere.json'), 'a removed page does not come back');
    // A fetch that keeps failing while the remote may have the branch: no push at all, never a forced one.
    const before = git(remote, 'rev-parse', 'live');
    git(join(repo, '.live'), 'remote', 'set-url', 'origin', join(tmp, 'nowhere.git'));
    await assert.rejects(pushLive(id, { repo, fetchPause: 10 }), /not pushing/);
    git(join(repo, '.live'), 'remote', 'set-url', 'origin', remote);
    assert.equal(git(remote, 'rev-parse', 'live'), before, 'nothing pushed');
    assert.ok(!existsSync(join(repo, '.live.lock')));
    const run = spawn(process.execPath, ['-e', 'setTimeout(() => {}, 1500)']);
    const lines: string[] = [];
    assert.equal(await streamLive(id, { every: 1, parent: run.pid, log: (l) => lines.push(l), repo }), 0);
    assert.ok(lines.filter((l) => /pushed/.test(l)).length >= 2, lines.join('\n'));
    assert.match(lines.at(-1)!, /stream ended/);
    assert.ok(!existsSync(join(repo, '.live.lock')));
  } finally { delete process.env.GIT_CONFIG_GLOBAL; rmSync(tmp, { recursive: true, force: true }); clean(); }
});

test('a push replaces the live branch only after a fetch, or by force when the remote has no branch yet', async () => {
  const { pushMode } = await import('../src/lean/live.ts');
  assert.equal(pushMode(true, true), 'lease');
  assert.equal(pushMode(false, false), 'create');
  assert.equal(pushMode(false, true), 'stop');
  assert.equal(pushMode(false, null), 'stop');
});

test('a usage limit message gives the time it resets', () => {
  // 12:00 in Los Angeles: 4:40pm the same day. 17:00 there: the next day.
  assert.deepEqual(resetTime("You've hit your 5-hour limit · resets 4:40pm (America/Los_Angeles)); carry on", Date.UTC(2026, 11, 6, 20)), { until: Date.UTC(2026, 11, 7, 0, 40), text: '4:40pm (America/Los_Angeles)' });
  assert.equal(resetTime('resets 4:40pm (America/Los_Angeles)', Date.UTC(2026, 11, 7, 1))?.until, Date.UTC(2026, 11, 8, 0, 40));
  assert.equal(resetTime('resets 3am (Europe/London)', Date.UTC(2026, 11, 6, 20))?.until, Date.UTC(2026, 11, 7, 3));
  assert.equal(resetTime('resets Dec 9, 5pm (UTC)', Date.UTC(2026, 11, 6, 20))?.until, Date.UTC(2026, 11, 9, 17));
  assert.ok(resetTime('try again at 1:33 PM.', Date.now())?.until);
  assert.equal(resetTime("You've hit your weekly limit", Date.now()), null);
});

test('a run a usage limit stopped that cannot be carried on (money follows earnings) is finished and cut, not paused', () => {
  clean();
  try {
    assert.equal(cli(id, '--rounds', '1', '--live', 'no').status, 0);
    const first = join(RUNS, `${id}-r1-traditional`, 'result.json');
    const limit = "usage limit (You've hit your 5-hour limit · resets 1am (America/Los_Angeles)); this run cannot be carried on (money follows earnings): run this repeat again after it resets";
    writeFileSync(first, JSON.stringify({ ...JSON.parse(readFileSync(first, 'utf8')), stopped: limit }));
    writeFileSync(join(RUNS, `${id}-r1-traditional`, 'stopped.json'), JSON.stringify({ reason: limit, round: 1 }));
    const snap = liveSnapshot(id);
    assert.equal(snap.setups[0].reps[0].status, 'done');
    assert.equal(snap.setups[0].reps[0].cut, true);
    assert.deepEqual(snap.setups[0].runs, { done: 1, running: 0, paused: 0, total: 1 });
    assert.equal(snap.paused, null);
  } finally { clean(); }
});

test('a run in batches carries the planned total of the whole experiment, and none without --planned-runs', () => {
  clean();
  try {
    assert.equal(cli(id, '--rounds', '1', '--live', 'no').status, 0);
    assert.equal('plannedRuns' in liveSnapshot(id), false, 'a plan without the option behaves as before');
    assert.equal(cli(id, '--rounds', '1', '--live', 'no', '--planned-runs', '45').status, 0);
    assert.equal(readPlan(id)?.plannedRuns, 45);
    const snap = liveSnapshot(id);
    assert.equal(snap.plannedRuns, 45);
    const live = mkdtempSync(join(tmpdir(), 'oso-live-branch-'));
    try {
      mkdirSync(join(live, 'experiments'));
      writeFileSync(join(live, 'experiments', 'a.json'), JSON.stringify(snap));
      assert.equal(writeIndex(live)[0].plannedRuns, 45);
    } finally { rmSync(live, { recursive: true, force: true }); }
  } finally { clean(); }
});

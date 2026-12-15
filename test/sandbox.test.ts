// The boxes lab work runs in (src/sandbox.ts): whichever one a machine has must keep the work off the network, away
// from the user's files, and writing only to its scratch folder; a machine with none refuses plainly, and a run checked
// with the box turned off says so.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { join } from 'node:path';
import { hasBox, localBoxed, pickBox } from '../src/sandbox.ts';
import { commandDomain, runChecker } from '../src/command/domain.ts';

/** Runs a short Python program in a local box; its exit status and output. */
function boxed(box: 'sandbox-exec' | 'bwrap', program: string, read: string, write: string) {
  const [cmd, args] = localBoxed(box, ['python3', '-c', program], { read, write });
  const r = spawnSync(cmd, args, { cwd: read, encoding: 'utf8', timeout: 30_000, env: { PATH: process.env.PATH ?? '/usr/bin:/bin', HOME: write, TMPDIR: write } });
  return { ok: r.status === 0, out: `${r.stdout}${r.stderr}` };
}

for (const box of ['sandbox-exec', 'bwrap'] as const) {
  test(`${box}: work reads its subject and writes its scratch folder, but not the network, the user's files, or elsewhere`, { skip: !hasBox(box) && `${box} is not on this machine` }, () => {
    const read = mkdtempSync(join(tmpdir(), 'oso-box-read-')), write = mkdtempSync(join(tmpdir(), 'oso-box-write-')), outside = mkdtempSync(join(tmpdir(), 'oso-box-outside-'));
    try {
      writeFileSync(join(read, 'subject.txt'), 'the subject');
      assert.ok(boxed(box, `print(open(${JSON.stringify(join(read, 'subject.txt'))}).read())`, read, write).ok, 'reads its subject');
      assert.ok(boxed(box, `open(${JSON.stringify(join(write, 'x'))}, 'w').write('ok')`, read, write).ok, 'writes its scratch folder');
      assert.ok(!boxed(box, `open(${JSON.stringify(join(read, 'y'))}, 'w').write('no')`, read, write).ok, 'the subject is read-only');
      assert.ok(!boxed(box, `open(${JSON.stringify(join(outside, 'z'))}, 'w').write('no')`, read, write).ok, 'no writes outside its scratch folder');
      // The user's own files (a probe in their home folder: /Users on a Mac, /home or /root on Linux) are hidden.
      // Not the repository: a collaborator may clone it anywhere, /tmp or /workspace included.
      if (/^\/(Users|home|root)(\/|$)/.test(homedir())) {
        const probe = mkdtempSync(join(homedir(), '.oso-box-probe-'));
        try {
          writeFileSync(join(probe, 'secret.txt'), 'private');
          assert.ok(!boxed(box, `open(${JSON.stringify(join(probe, 'secret.txt'))}).read()`, read, write).ok, "the user's files are hidden");
        } finally { rmSync(probe, { recursive: true, force: true }); }
      }
      assert.ok(!boxed(box, 'import socket; socket.create_connection(("1.1.1.1", 53), timeout=3)', read, write).ok, 'no network');
    } finally { for (const d of [read, write, outside]) rmSync(d, { recursive: true, force: true }); }
  });
}

test('the box: OSO_SANDBOX picks one by hand; otherwise the first in the order this machine has', () => {
  assert.equal(pickBox(['docker', 'sandbox-exec'], 'bwrap'), 'bwrap');
  assert.equal(pickBox(['docker'], 'none'), 'none');
  assert.equal(pickBox(['none']), 'none');
  const first = pickBox(['sandbox-exec', 'docker', 'bwrap'], undefined);
  assert.ok(first === 'none' || hasBox(first));
});

/** A subject whose checker runs lab work (sandbox "docker"): it accepts work containing "good". */
function subject() {
  const dir = mkdtempSync(join(tmpdir(), 'oso-boxed-subject-'));
  writeFileSync(join(dir, 'domain.json'), JSON.stringify({ id: 'boxed', work: 'testing the box', tasks: 'tasks.json', check: { command: ['python3', 'check.py'], timeout: 30, sandbox: 'docker', image: 'python:3.13-slim' } }));
  writeFileSync(join(dir, 'tasks.json'), JSON.stringify([{ id: 'T1', statement: 'say good', reference: 'good' }]));
  writeFileSync(join(dir, 'check.py'), 'import json, sys\nreq = json.load(sys.stdin)\nprint(json.dumps({"ok": "good" in req["work"]}))\n');
  return dir;
}
const request: Parameters<typeof runChecker>[2] = { kind: 'target', dir: '', set: 'main', task: { id: 'T1', statement: 'say good' }, work: 'good', uses: [], library: [] };

test('a subject that runs lab work, on a machine with no box: refused, saying what to install; with OSO_UNSANDBOXED, run and marked', async () => {
  const dir = subject(), saved = { box: process.env.OSO_SANDBOX, un: process.env.OSO_UNSANDBOXED };
  try {
    process.env.OSO_SANDBOX = 'none'; delete process.env.OSO_UNSANDBOXED;
    const check = { command: ['python3', 'check.py'], timeout: 30, sandbox: 'docker' as const, image: 'python:3.13-slim' };
    const refused = await runChecker(dir, check, request);
    assert.equal(refused.ok, false);
    assert.match((refused.errors ?? []).join(' '), /no sandbox on this machine/);
    assert.equal(commandDomain(dir).box?.(), 'none');
    assert.ok(!(commandDomain(dir).caveats ?? []).some((c) => /no sandbox/.test(c)));
    process.env.OSO_UNSANDBOXED = '1';
    assert.equal((await runChecker(dir, check, request)).ok, true);
    assert.ok((commandDomain(dir).caveats ?? []).some((c) => /Checked with no sandbox/.test(c)), 'the run says it was not boxed');
  } finally {
    if (saved.box === undefined) delete process.env.OSO_SANDBOX; else process.env.OSO_SANDBOX = saved.box;
    if (saved.un === undefined) delete process.env.OSO_UNSANDBOXED; else process.env.OSO_UNSANDBOXED = saved.un;
    rmSync(dir, { recursive: true, force: true });
  }
});

for (const box of ['sandbox-exec', 'bwrap'] as const) {
  test(`a subject that runs lab work is checked in ${box} where Docker is missing`, { skip: !hasBox(box) && `${box} is not on this machine` }, async () => {
    const dir = subject(), saved = process.env.OSO_SANDBOX;
    try {
      process.env.OSO_SANDBOX = box;
      const check = { command: ['python3', 'check.py'], timeout: 30, sandbox: 'docker' as const };
      assert.equal(commandDomain(dir).box?.(), box);
      assert.equal((await runChecker(dir, check, request)).ok, true);
      assert.equal((await runChecker(dir, check, { ...request, work: 'bad' } as typeof request)).ok, false);
    } finally {
      if (saved === undefined) delete process.env.OSO_SANDBOX; else process.env.OSO_SANDBOX = saved;
      rmSync(dir, { recursive: true, force: true });
    }
  });
}

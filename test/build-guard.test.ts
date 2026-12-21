// A run that checks Lean proofs refuses to start when the problem library is not compiled: with only `lake build axcheck`
// done, every attempt fails with "unknown module prefix 'Problems'" before its proof is read (seen 2026-12-14: a 40-round
// run on --problems big proved nothing and spent subscription usage on turns that could never succeed).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { leanBuildMissing, problemsBuilt } from '../src/lean/tasks.ts';
import { ROOT } from '../src/paths.ts';

test('build guard: the problem library counts as built only when Problems.olean is there', () => {
  const dir = mkdtempSync(join(tmpdir(), 'oso-lean-'));
  try {
    // A fresh clone with only the checker built.
    mkdirSync(join(dir, '.lake', 'build', 'bin'), { recursive: true });
    writeFileSync(join(dir, '.lake', 'build', 'bin', 'axcheck'), '');
    assert.equal(problemsBuilt(dir), false);
    const why = leanBuildMissing(dir);
    assert.ok(why && /Problems\.olean/.test(why) && why.includes('lake build Problems axcheck'), String(why));
    assert.ok(!why.includes('\n'), 'one line');
    // After `lake build Problems`.
    mkdirSync(join(dir, '.lake', 'build', 'lib', 'lean'), { recursive: true });
    writeFileSync(join(dir, '.lake', 'build', 'lib', 'lean', 'Problems.olean'), '');
    assert.equal(problemsBuilt(dir), true);
    assert.equal(leanBuildMissing(dir), null);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

const pilot = (...args: string[]) => spawnSync(process.execPath, ['src/lean/cli.ts', ...args], { cwd: ROOT, encoding: 'utf8', env: { ...process.env, OSO_LIVE: '0' } });

test('build guard: community and calibrate dry runs are refused without the problem library, and allowed with it', () => {
  const runs = [
    pilot('community', '--problems', 'big', '--societies', 'traditional,oso-0.2', '--agents', 'code:haiku,code:haiku', '--budget', '1', '--rounds', '40', '--live', 'no', '--run', 'test-guard', '--dry-run'),
    pilot('calibrate', '--problems', 'big', '--dry-run'),
  ];
  for (const r of runs) {
    const refused = /Not started:\n- the problem library is not (fully )?compiled .*lake build Problems( Problems\.\w+)* axcheck/.test(r.stderr);
    if (problemsBuilt()) assert.ok(!refused && r.status === 0, r.stderr);
    else assert.ok(refused && r.status === 1, `expected a refusal, got status ${r.status}: ${r.stderr}${r.stdout}`);
  }
});

test('build guard: a coding run needs no Lean build', () => {
  const r = pilot('community', '--stub', '--domain', 'code', '--problems', 'tiny', '--agents', 'a', '--live', 'no', '--run', 'test-guard-code', '--dry-run');
  assert.ok(!/problem library is not compiled/.test(r.stderr), r.stderr);
});

test('build guard: every module under Problems/ must be built, not only what Problems.lean imports', async () => {
  const { unbuiltModules } = await import('../src/lean/tasks.ts');
  const { utimesSync } = await import('node:fs');
  const dir = mkdtempSync(join(tmpdir(), 'oso-lean-'));
  try {
    const lib = join(dir, '.lake', 'build', 'lib', 'lean');
    mkdirSync(join(lib, 'Problems'), { recursive: true });
    mkdirSync(join(dir, 'Problems'));
    writeFileSync(join(lib, 'Problems.olean'), '');
    for (const m of ['Defs', 'NtDefs']) writeFileSync(join(dir, 'Problems', `${m}.lean`), '');
    writeFileSync(join(lib, 'Problems', 'Defs.olean'), '');
    // nt3's own definitions are not imported by Problems.lean, so `lake build Problems` leaves them out.
    assert.deepEqual(unbuiltModules(dir), ['Problems.NtDefs']);
    assert.equal(problemsBuilt(dir), false);
    const why = leanBuildMissing(dir)!;
    assert.ok(why.includes('lake build Problems Problems.NtDefs axcheck') && !why.includes('\n'), why);
    writeFileSync(join(lib, 'Problems', 'NtDefs.olean'), '');
    assert.equal(leanBuildMissing(dir), null);
    // A source changed after its build is stale.
    const later = new Date(Date.now() + 60_000);
    utimesSync(join(dir, 'Problems', 'Defs.lean'), later, later);
    assert.deepEqual(unbuiltModules(dir), ['Problems.Defs']);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

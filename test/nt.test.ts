// The number theory set (nt3). Its reference proofs are private (git-ignored, like QR's), so these run only where
// they are; Lean checks the proofs themselves (lake build Reference.NTCheck, and the pilot's selftest).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { definitions, LEAN_DIR, loadTasks } from '../src/lean/tasks.ts';

const here = existsSync(join(LEAN_DIR, 'Reference', 'NT.lean')) && existsSync(join(LEAN_DIR, 'reference-dag-nt3.md'));

test('nt3: 23 posted targets N1 to N23, stated as in the public targets file, with Bézout and unique factorization as hubs', { skip: !here }, () => {
  const tasks = loadTasks('nt3');
  const posted = tasks.filter((t) => t.posted);
  assert.deepEqual(posted.map((t) => t.publicId).sort((a, b) => Number(a.slice(1)) - Number(b.slice(1))), Array.from({ length: 23 }, (_, k) => `N${k + 1}`));
  // Every posted id has its statement in the public file, and the reference check proves each one.
  const pub = readFileSync(join(LEAN_DIR, 'Problems', 'NtTargets.lean'), 'utf8');
  const check = readFileSync(join(LEAN_DIR, 'Reference', 'NTCheck.lean'), 'utf8');
  for (const t of posted) {
    assert.match(pub, new RegExp(`def target_${t.publicId} : Prop`));
    assert.match(check, new RegExp(`check_${t.publicId} : target_${t.publicId} := (?:fun [^=]*=> )?${t.short}\\b`));
  }
  // Hubs: hidden lemmas that many targets rest on.
  const feeds = (name: string) => posted.filter((t) => t.ancestors.includes(`OSO.${name}`)).map((t) => t.publicId);
  assert.ok(feeds('bezout').length >= 5, `bezout feeds ${feeds('bezout')}`);
  assert.ok(feeds('factor_unique').length >= 5, `factor_unique feeds ${feeds('factor_unique')}`);
  assert.ok(!tasks.find((t) => t.short === 'bezout')!.posted && !tasks.find((t) => t.short === 'factor_unique')!.posted);
  // Labs see the gcd's definition along with the QR set's.
  assert.match(definitions('nt3'), /def gcd \(a b : N\)/);
  assert.match(definitions('nt3'), /def prod \(f : N → N\)/);
});

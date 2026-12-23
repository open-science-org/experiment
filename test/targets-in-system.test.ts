// --targets-in-system (2026-12-22): the posted targets' full text goes in the system prompt, which stays the same all
// run so the model service can cache it, and a turn's prompt lists only each target's id, name and status. For a
// set with ~100 targets (code/sheet) that is ~15k tokens a reply that were written to the cache afresh every time.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Community } from '../src/lean/community.ts';

const opts = { rules: 'shared' as const, agents: ['a', 'b'], budget: 1, rounds: 9, repairs: 0, alpha: 1, mint: 0, effort: 'low' as const, knowledge: 'off' as const, domain: 'code', problems: 'tiny' as never };

test('targets in the system prompt: full text there, only id, name and status in the turn prompt', () => {
  const on = new Community({ ...opts, targetsInSystem: true });
  const off = new Community(opts);
  const system = on.systemPrompt(0), turn = on.turnPrompt(0, 1);
  for (const t of on.targets) {
    const full = on.domain.statementLine(t);
    assert.ok(system.includes(`${t.publicId} (bounty ${on.bounty(t)}): ${full}`), `${t.publicId} in the system prompt`);
    assert.ok(!turn.includes(full), `${t.publicId}'s text is not in the turn prompt`);
    assert.match(turn, new RegExp(`^${t.publicId} ${t.short}: open$`, 'm'));
    // Off: as before, the text is in every turn's prompt and not in the system prompt.
    assert.ok(off.turnPrompt(0, 1).includes(full));
    assert.ok(!off.systemPrompt(0).includes(full));
  }
  // The system prompt does not change as the run goes on (so a cache keeps it); the turn prompt shows the status.
  const t = on.targets[0];
  on.library.push({ name: 'target_' + t.publicId, ns: 'tiny', signature: t.signature, author: 1, public: true, round: 1, uses: [], target: t.publicId } as never);
  assert.equal(on.systemPrompt(0), system);
  assert.match(on.turnPrompt(0, 2), new RegExp(`^${t.publicId} ${t.short}: solved by lab 2$`, 'm'));
  assert.ok(on.turnPrompt(0, 2).length < off.turnPrompt(0, 2).length);
});

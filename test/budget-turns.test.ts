// budgetTurns: a lab is told how many more turns its money pays for (not only the dollars left).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { hasSorry, saysBudgetIsLow } from '../src/lean/budget-talk.ts';

test('budget in turns: a lab is told how many more turns its money pays for', async () => {
  const { Community } = await import('../src/lean/community.ts');
  const opts = { rules: 'shared' as const, agents: ['a', 'b'], budget: 1, rounds: 9, repairs: 0, alpha: 1, mint: 0, effort: 'low' as const, knowledge: 'off' as const, problems: 'deep' as const };
  const turn = (agent: number, cost: number, kind = 'lemma') => ({ round: 1, agent, model: 'a', kind, ok: true, turns: 1, cost, usage: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 }, spentAfter: 0, t: 0, transcript: [] } as never);
  const off = new Community(opts);
  assert.match(off.turnPrompt(0, 1), /Budget left: \$1\.000\.\n/, 'unset: dollars only, as before');
  const on = new Community({ ...opts, budgetTurns: true });
  // Nothing to go by yet.
  assert.match(on.turnPrompt(0, 1), /Budget left: \$1\.000\. A turn costs little: your budget pays for many turns\.\n/);
  // Fewer than 3 turns of its own: the community's average.
  on.actions.push(turn(1, 0.004), turn(1, 0.006), turn(1, 0.005)); on.spent[1] = 0.015;
  assert.match(on.turnPrompt(0, 2), /Budget left: \$1\.000\. Turns have cost about \$0\.0050 each, so that is about 200 more turns\.\n/);
  // Its own average once it has 3.
  on.actions.push(turn(0, 0.01), turn(0, 0.01), turn(0, 0.01)); on.spent[0] = 0.03;
  assert.match(on.turnPrompt(0, 3), /Budget left: \$0\.970\. Your turns have cost about \$0\.0100 each, so that is about 97 more turns\.\n/);
  on.spent[0] = 0.985;
  assert.match(on.turnPrompt(0, 4), /Budget left: \$0\.015\. Your turns have cost about \$0\.0100 each, so that is about 1 more turn\.\n/);
  // A provider failure is not a turn.
  on.actions.push(turn(0, 0, 'error'));
  assert.match(on.turnPrompt(0, 4), /about \$0\.0100 each/);
  // Money released round by round: turns with the money in hand, before the next round's money is named.
  const follow = new Community({ ...opts, budgetTurns: true, follow: 0.5 });
  follow.fund(); follow.actions.push(turn(0, 0.01), turn(0, 0.01), turn(0, 0.01));
  assert.match(follow.turnPrompt(0, 2), /more turns? with the money you have now\. Money you get next round/);
});

test('what a lab says about its money is recognised', () => {
  for (const text of [
    'I have about $0.94 of budget left, which is enough for roughly one more attempt.',
    "I'm nearly out of budget ($0.70 left), so I'll make one targeted attempt.",
    'my budget is nearly gone, so this is a best-effort attempt',
    "I can't finish M4 within the remaining budget.",
    'This is my last attempt.',
  ]) assert.ok(saysBudgetIsLow(text), text);
  for (const text of ['Budget left is $0.94, about 150 more turns, so I will work on M5.', 'ACTION: lemma', 'The proof uses the last hypothesis.', 'I can finish this within my remaining budget.', 'My budget is not running low, so I will try the hard step.', 'There is plenty of budget for a few more attempts.']) assert.ok(!saysBudgetIsLow(text), text);
  assert.ok(hasSorry('  | succ n ih => sorry'));
  assert.ok(!hasSorry('exact Nat.sorry_free n'));
  assert.ok(!hasSorry('exact h -- no sorry needed'));
  assert.ok(!hasSorry('/- sorry was here -/ exact h'));
});

// --at-limit wait: a call refused by the usage limit waits for the reset and is sent again, so the run is the same as
// one never cut. The clock and the sleep are stand-ins: nothing really waits.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { LIMIT_WAIT, runCommunity, type CommunityOptions, type CommunityResult } from '../src/lean/community.ts';

const LIMIT = "Claude Code: You've hit your 5-hour limit · resets 4:40pm (America/Los_Angeles)";
const base: CommunityOptions = { rules: 'shared', alpha: 1, agents: ['a', 'b', 'c'], budget: 0.01, rounds: 6, repairs: 0, mint: 0, effort: 'low', knowledge: 'off', mayStop: false };

// A fake clock: 2026-12-06 20:00 UTC, so the limit resets 4 h 40 min later (00:40 UTC); a sleep moves it on.
let clock = 0;
const sleeps: number[] = [];
const fake = () => {
  clock = Date.UTC(2026, 11, 6, 20); sleeps.length = 0;
  Object.assign(LIMIT_WAIT, { now: () => clock, sleep: async (ms: number) => { sleeps.push(ms); clock += ms; }, random: () => 0 });
};

/** Every lab passes; a reply's cost follows from the call (its prompt), so a call sent again costs what it would have
 *  the first time, and lost or doubled money would show. `fail(n, tries)`: whether call n, sent `tries` times before,
 *  is refused (it returns nothing). */
const stub = (fail: (n: number, tries: number) => string | null = () => null) => {
  let n = 0;
  const calls = { made: 0 };
  const seen = new Map<string, number>();
  const chat = async (system: string, messages: unknown[]) => {
    const key = system + JSON.stringify(messages);
    const tries = seen.get(key) ?? 0;
    seen.set(key, tries + 1);
    const why = fail(++n, tries);
    if (why) throw new Error(why);
    calls.made++;
    return { text: 'ACTION: pass', content: '', usage: { input: 0, output: 1 + (key.length % 3), cacheRead: 0, cacheWrite: 0 }, stop: 'end_turn' };
  };
  return { chat, calls };
};
const price = (_model: string, u: { output: number }) => u.output / 1000;
const root = () => mkdtempSync(`${tmpdir()}/oso-at-limit-`);
// The run as booked: every action (in lab order within a round; a waited call ends later than its round's others),
// without the clock, and the money.
const books = (r: CommunityResult) => ({
  actions: r.actions.map(({ t: _t, ...a }) => a).sort((x, y) => x.round - y.round || x.agent - y.agent),
  spent: r.spent, earnings: r.earnings, released: r.released, releases: r.releases, ledger: r.ledger,
});

for (const follow of [undefined, 0.5]) {
  test(`at-limit wait${follow === undefined ? '' : ' with --follow'}: a call refused once by the limit is sent again after the reset, and the run is the same as one never cut`, async () => {
    fake();
    const opts = { ...base, ...(follow === undefined ? {} : { follow }) };
    const uncut = stub();
    const a = await runCommunity(opts, () => uncut.chat as never, price as never, 'uncut', () => {}, root());
    // Call 5 (round 2) is refused once with the real message, then goes through.
    let refused = 0;
    const cut = stub((n) => (n === 5 && !refused++ ? LIMIT : null));
    const dir = root();
    const b = await runCommunity({ ...opts, atLimit: 'wait' }, () => cut.chat as never, price as never, 'cut', () => {}, dir);
    assert.equal(refused, 1);
    assert.equal(b.stopped, undefined);
    assert.ok(!existsSync(join(dir, 'cut', 'stopped.json')) && !existsSync(join(dir, 'cut', 'waiting.json')));
    // No extra turn, no lost turn, the same money: the books match the uncut run's.
    assert.equal(cut.calls.made, uncut.calls.made);
    assert.equal(b.actions.length, a.actions.length);
    assert.ok(!b.actions.some((x) => x.kind === 'error'));
    assert.deepEqual(books(b), books(a));
    assert.ok(b.audit?.ok, b.audit?.problems.join('; ') ?? 'no audit');
    // One wait, from round 2 until a minute after the reset (00:40 UTC), recorded in the result.
    assert.deepEqual(b.limitWaits, { count: 1, ms: (4 * 60 + 41) * 60_000, waits: [{ at: Date.UTC(2026, 11, 6, 20), ms: (4 * 60 + 41) * 60_000, round: 2, resets: '4:40pm (America/Los_Angeles)' }] });
    if (follow !== undefined) assert.ok(b.released!.some((x) => x > 0));
  });
}

test('at-limit stop (the default): the limit stops the run as before, with stopped.json and no waits', async () => {
  fake();
  const s = stub((n) => (n === 5 ? LIMIT : null));
  const dir = root();
  const r = await runCommunity(base, () => s.chat as never, price as never, 'stop', () => {}, dir);
  assert.match(r.stopped!, /^usage limit \(You've hit your 5-hour limit.*--continue/);
  assert.ok(existsSync(join(dir, 'stop', 'stopped.json')));
  assert.equal(r.limitWaits, undefined);
  assert.equal(sleeps.length, 0);
  // The refused call is an error turn in round 2, and no round comes after it.
  assert.deepEqual(r.actions.filter((a) => a.kind === 'error').map((a) => a.round), [2]);
  assert.equal(Math.max(...r.actions.map((a) => a.round)), 2);
});

test('at-limit wait: no reset time in the message means a try every 5 minutes; past 6 hours the run stops as before', async () => {
  fake();
  // Refused three times with no time, then through: three waits of 5 minutes (plus jitter, 0 here).
  // Call 2 is refused, and so are its first two retries (only a refused call is ever sent again).
  const s = stub((n, tries) => (n === 2 || (tries > 0 && tries < 3) ? "Claude Code: You've hit your session limit" : null));
  const r = await runCommunity({ ...base, atLimit: 'wait' }, () => s.chat as never, price as never, 'notime', () => {}, root());
  assert.equal(r.stopped, undefined);
  assert.equal(r.limitWaits!.count, 3);
  assert.equal(r.limitWaits!.ms, 15 * 60_000);
  // A limit that never lifts (a weekly limit, no time): tries for 6 hours, then stops.
  fake();
  const never = stub((n) => (n >= 2 ? "Claude Code: You've hit your weekly limit" : null));
  const dir = root();
  const r2 = await runCommunity({ ...base, atLimit: 'wait' }, () => never.chat as never, price as never, 'never', () => {}, dir);
  assert.match(r2.stopped!, /^usage limit/);
  // The cap is per call: a lab whose first refused call came one try later may wait one try more.
  assert.ok(r2.limitWaits!.ms >= LIMIT_WAIT.maxMs && r2.limitWaits!.ms <= LIMIT_WAIT.maxMs + LIMIT_WAIT.retryMs, String(r2.limitWaits!.ms));
  assert.ok(existsSync(join(dir, 'never', 'stopped.json')) && !existsSync(join(dir, 'never', 'waiting.json')));
  // Out of credit never waits.
  fake();
  const broke = stub(() => 'OpenRouter 402: This request would exceed your available credits');
  const r3 = await runCommunity({ ...base, atLimit: 'wait' }, () => broke.chat as never, price as never, 'broke', () => {}, root());
  assert.equal(r3.stopped, 'out of credit');
  assert.equal(r3.limitWaits!.count, 0);
  assert.equal(sleeps.length, 0);
});

test('at-limit wait with setups in parallel: every lab of every run joins one wait, and each run records it once', async () => {
  fake();
  const uncut = await runCommunity(base, () => stub().chat as never, price as never, 'p0', () => {}, root());
  const runs = ['p1', 'p2', 'p3'].map((id) => {
    // Every call of round 2 (calls 4 to 6) is refused once.
    const s = stub((n, tries) => (n >= 4 && n <= 6 && tries === 0 ? LIMIT : null));
    return runCommunity({ ...base, atLimit: 'wait' }, () => s.chat as never, price as never, id, () => {}, root());
  });
  const rs = await Promise.all(runs);
  // One long sleep for all nine refused calls; the rest are the (zero) jitters.
  assert.equal(sleeps.filter((ms) => ms > 0).length, 1);
  for (const r of rs) { assert.equal(r.stopped, undefined); assert.equal(r.limitWaits!.count, 1); assert.deepEqual(books(r), books(uncut)); }
});

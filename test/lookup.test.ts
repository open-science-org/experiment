// Library lookup by the harness (src/lean/lookup.ts, option `lookup`): the text work, then whole turns with Lean.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { candidates, libraryIndex, naturalName, resolutions, substituteName, tokenEstimate, unknownNames, type Known } from '../src/lean/lookup.ts';

const k = (name: string, own = false, statement = '(a : N) : a = a'): Known => ({ name, statement, own });

test('a usual name drops the namespace and the endings labs add to make a name new', () => {
  for (const [name, usual] of [
    ['OSO.add_comm_N', 'add_comm'], ['add_comm_lab2_r91', 'add_comm'], ["add_comm'", 'add_comm'], ['add_comm_aux_2', 'add_comm'],
    ['modEq_refl_lemma', 'modeq_refl'], ['OSO.M2.det_mul', 'det_mul'], ['choose_zero_right_N2', 'choose_zero_right'], ['mul_one', 'mul_one'],
    // Never emptied, and a real word that looks like an ending is kept when nothing would be left.
    ['N', 'n'], ['aux', 'aux'], ['_2', '_2'],
  ]) assert.equal(naturalName(name), usual, name);
});

test('the index lists every name once, grouped by first word, with own results marked', () => {
  const lib = [k('OSO.add_comm_N'), k('OSO.add_assoc_N', true), k('OSO.mul_one_lab3'), k('OSO.add_zero_aux'), k('OSO.target_M1')];
  const idx = libraryIndex(lib);
  assert.equal(idx.names, 5); assert.equal(idx.shown, 5);
  assert.deepEqual(idx.text.split('\n'), ['add: add_comm_N, add_assoc_N*, add_zero_aux', 'mul: mul_one_lab3', 'target: target_M1']);
  assert.deepEqual(libraryIndex([]), { text: '', names: 0, shown: 0 });
});

test('an index over its token limit drops the oldest names of the largest groups and says so', () => {
  const lib = [...Array.from({ length: 300 }, (_, n) => k(`OSO.add_fact_number_${n}_lab1`)), k('OSO.mul_comm_N', true)];
  const idx = libraryIndex(lib, 600);
  assert.ok(tokenEstimate(idx.text) <= 600, String(tokenEstimate(idx.text)));
  assert.equal(idx.names, 301);
  assert.ok(idx.shown < 301 && idx.shown > 20);
  assert.match(idx.text, /add: .*add_fact_number_299_lab1, and \d+ older/);
  assert.doesNotMatch(idx.text, /add_fact_number_0_lab1,/);
  assert.match(idx.text, /mul: mul_comm_N\*/, 'small groups are kept whole');
});

test('unknown names are read from Lean and Python errors', () => {
  assert.deepEqual(unknownNames([
    'line 3: Unknown identifier `OSO.add_comm`', "Unknown constant `OSO.zero_add'`", 'unknown identifier \'mul_one\'', 'Unknown identifier `OSO.add_comm`',
    "NameError: name 'parse_term' is not defined", 'unsolved goals\n⊢ a = a',
  ]), ['OSO.add_comm', "OSO.zero_add'", 'mul_one', 'parse_term']);
  assert.deepEqual(unknownNames(['type mismatch']), []);
});

test('candidates for an unknown name: the same usual name, own results first, then the newest', () => {
  const lib = [k('OSO.add_comm_N'), k('OSO.add_comm_lab2', true), k('OSO.add_comm_aux'), k('OSO.add_comm_left_N'), k('OSO.mul_comm_N')];
  assert.deepEqual(candidates('OSO.add_comm', lib).map((e) => e.name), ['OSO.add_comm_lab2', 'OSO.add_comm_aux', 'OSO.add_comm_N']);
  assert.deepEqual(candidates('add_comm', lib, 1).map((e) => e.name), ['OSO.add_comm_lab2']);
  assert.deepEqual(candidates('OSO.sub_self', lib), []);
  // The very name that was unknown is not offered back.
  assert.deepEqual(candidates('OSO.mul_comm_N', lib), []);
});

test('a name is replaced as a whole word, with its namespace, and longer names are left alone', () => {
  const proof = ':= by\n  rw [OSO.add_comm, add_comm a b]\n  exact add_comm_left x (OSO.add_comm\' y) add_comm.symm';
  assert.equal(substituteName(proof, 'OSO.add_comm', 'OSO.add_comm_N'),
    ':= by\n  rw [OSO.add_comm_N, OSO.add_comm_N a b]\n  exact add_comm_left x (OSO.add_comm\' y) add_comm.symm');
  assert.equal(substituteName('return parse_term(x) + parse_terms(y)', 'parse_term', 'parse_term_2'), 'return parse_term_2(x) + parse_terms(y)');
});

test('resolutions: every unknown name takes its best candidate; other candidates of the first follow; none without a candidate', () => {
  const lib = [k('OSO.add_comm_N'), k('OSO.add_comm_lab2'), k('OSO.mul_one_N')];
  const errors = ['Unknown identifier `OSO.add_comm`', 'Unknown identifier `OSO.mul_one`', 'Unknown identifier `OSO.nothing_like_it`'];
  const out = resolutions(':= by rw [OSO.add_comm, OSO.mul_one, OSO.nothing_like_it]', errors, lib);
  assert.deepEqual(out.map((x) => x.code), [
    ':= by rw [OSO.add_comm_lab2, OSO.mul_one_N, OSO.nothing_like_it]',
    ':= by rw [OSO.add_comm_N, OSO.mul_one_N, OSO.nothing_like_it]',
  ]);
  assert.match(out[0].to, /add_comm_lab2, OSO\.mul_one_N/);
  assert.deepEqual(resolutions(':= by simp', ['Unknown identifier `OSO.nothing_like_it`'], lib), []);
  assert.deepEqual(resolutions(':= by simp', ['unsolved goals'], lib), []);
});

test('lookup in a prompt: the whole library by name, the lab\'s own marked, the harness\'s notes once; nothing without the option', async () => {
  const { Community } = await import('../src/lean/community.ts');
  const opts = { rules: 'shared' as const, agents: ['a', 'b'], budget: 1, rounds: 9, repairs: 0, alpha: 1, mint: 0, effort: 'low' as const, knowledge: 'off' as const, problems: 'deep' as const, librarySearch: 2 };
  const fill = (com: InstanceType<typeof Community>) => {
    for (const [name, author] of [['zero_add_N', 0], ['succ_add_N', 1], ['add_comm_lab2', 1], ['mul_one_N', 0]] as const) com.library.push({ name, ns: 'OSO', signature: '(a : N) : a = a', author, public: true, round: 1, uses: [] } as never);
  };
  const off = new Community(opts); fill(off);
  assert.equal(off.lookupBlock(0), '');
  assert.doesNotMatch(off.turnPrompt(0, 3), /All 4 results/);
  const on = new Community({ ...opts, lookup: true }); fill(on);
  on.notes[0].push('You proposed zero_add_x; it is already in the library as zero_add_N (your own result): (a : N) : 0 + a = a');
  const p = on.turnPrompt(0, 3);
  assert.match(p, /2 of 4 shown/, 'the shown part stays as it was');
  assert.match(p, /All 4 results you can cite, by name; yours are marked \*\. A name here exists already: cite it, do not prove it again\./);
  assert.match(p, /add: add_comm_lab2\nmul: mul_one_N\*\nsucc: succ_add_N\nzero: zero_add_N\*/);
  assert.match(p, /Found for you since your last turn:\n- You proposed zero_add_x; it is already in the library as zero_add_N/);
  assert.match(on.systemPrompt(0), /A name on that list exists: cite it, never prove it again/);
  // Private results of another lab are not listed (traditional).
  const trad = new Community({ ...opts, rules: 'traditional', lookup: true }); fill(trad);
  for (const e of trad.library) e.public = false;
  assert.match(trad.turnPrompt(0, 3), /All 2 results you can cite/);
  assert.doesNotMatch(trad.lookupBlock(0), /succ_add_N|add_comm_lab2/);
});

test('lookup and the retry after a duplicate are not set together', async () => {
  const { checkOptions } = await import('../src/lean/community.ts');
  const ok = { rules: 'shared' as const, agents: ['a'], budget: 1, rounds: 5, repairs: 0, alpha: 1, mint: 0, effort: 'low' as const };
  assert.deepEqual(checkOptions({ ...ok, lookup: true }), []);
  assert.ok(checkOptions({ ...ok, lookup: true, retryDuplicates: true }).some((b) => /lookup replaces retryDuplicates/.test(b)));
});

const leanReady = () => existsSync(join('lean', '.lake', 'build', 'bin', 'axcheck'));
// The checker reads the problem set from the environment when a call does not pass it (as the CLI sets it for a run).
const withDeep = async (f: () => Promise<void>) => { const was = process.env.OSO_PROBLEMS; process.env.OSO_PROBLEMS = 'deep'; try { await f(); } finally { if (was === undefined) delete process.env.OSO_PROBLEMS; else process.env.OSO_PROBLEMS = was; } };
const reply = (text: string, tokens = { input: 1000, output: 100 }) => ({ text, content: text, stop: 'stop', usage: { ...tokens, cacheRead: 0, cacheWrite: 0 } });
const lemma = (code: string) => 'ACTION: lemma\n```lean\n' + code + '\n```';
const ZERO_ADD = (name: string, v = 'a') => `theorem ${name} (${v} : N) : 0 + ${v} = ${v} := by\n  induction ${v} with\n  | zero => rfl\n  | succ n ih => rw [OSO.add_succ, ih]`;

test('with Lean: lookup settles a proposal already in the library with no further model call, and reminds the lab', { skip: !leanReady() }, () => withDeep(async () => {
  const { Community } = await import('../src/lean/community.ts');
  const base = { rules: 'shared' as const, agents: ['a', 'b'], budget: 1, rounds: 9, repairs: 2, alpha: 1, mint: 0, effort: 'low' as const, knowledge: 'off' as const, problems: 'deep' as const };
  const price = (u: { input: number; output: number }) => (u.input + 5 * u.output) * 1e-6;
  const run = async (opts: object, second: string) => {
    const com = new Community({ ...base, ...opts } as never);
    let calls = 0;
    const first = await com.act(0, 1, async () => { calls++; return reply(lemma(ZERO_ADD('zero_add_N'))); }, price as never, () => {});
    assert.equal(first.ok, true, JSON.stringify(first.transcript.at(-1)?.errors));
    calls = 0;
    const a = await com.act(1, 2, async () => { calls++; return reply(second); }, price as never, () => {});
    return { com, a, calls };
  };
  // The same statement with another variable name: before, the lab was asked again (and gave the same answer twice more).
  const renamed = lemma(ZERO_ADD('zero_add_lab2', 'b'));
  const before = await run({ retryDuplicates: true }, renamed);
  assert.equal(before.a.ok, true, 'without lookup a renamed statement passes as new');
  const same = lemma(ZERO_ADD('zero_add_lab2'));
  const old = await run({ retryDuplicates: true }, same);
  assert.equal(old.calls, 3, 'the retry after a duplicate: three model calls for nothing');
  for (const second of [same, renamed]) {
    const { com, a, calls } = await run({ lookup: true }, second);
    assert.equal(calls, 1, 'one model call, then the harness settles it');
    assert.equal(a.ok, false);
    assert.equal(a.reason, 'duplicate of zero_add_N, which you can already cite');
    assert.equal(com.library.length, 1);
    assert.match(com.turnPrompt(1, 3), /Found for you since your last turn:\n- You proposed zero_add_lab2; it is already in the library as zero_add_N: \(a : N\) : 0 \+ a = a/);
    // Shown once: after the next turn starts, the note is gone.
    await com.act(1, 3, async () => reply('ACTION: lemma\n```lean\ntheorem nonsense : (1 : N) = 2 := rfl\n```'), price as never, () => {});
    assert.doesNotMatch(com.turnPrompt(1, 4), /You proposed zero_add_lab2/);
  }
  // A result already there with a hypothesis it does not need, or with its variable filled in: not new either.
  const near = await run({ lookup: true }, lemma('theorem zero_add_given (x : N) (h : x = x) : 0 + x = x := by\n  induction x with\n  | zero => rfl\n  | succ n ih => rw [OSO.add_succ, ih (rfl)]'));
  assert.equal(near.calls, 1);
  assert.equal(near.a.reason, 'duplicate of zero_add_N, which you can already cite', JSON.stringify(near.a.transcript.at(-1)?.errors));
  const filled = await run({ lookup: true }, lemma('theorem zero_add_sum (a b : N) : 0 + (a + b) = a + b := by\n  generalize a + b = c\n  induction c with\n  | zero => rfl\n  | succ n ih => rw [OSO.add_succ, ih]'));
  assert.equal(filled.a.reason, 'duplicate of zero_add_N, which you can already cite', JSON.stringify(filled.a.transcript.at(-1)?.errors));
  // What follows only by unfolding a definition is a result of its own: 0 + a = a gives 0 + 0 = 0 by itself, but
  // a + 0 = a (true by the definition of +) is not "0 + a = a again".
  const own = await run({ lookup: true }, lemma('theorem add_zero_again (a : N) : a + 0 = a := rfl'));
  assert.equal(own.a.ok, true, JSON.stringify(own.a.transcript.at(-1)?.errors));
}));

test('with Lean: a result cited by its usual name is matched to the library by the checker, with no model call', { skip: !leanReady() }, () => withDeep(async () => {
  const { Community } = await import('../src/lean/community.ts');
  const base = { rules: 'shared' as const, agents: ['a', 'b'], budget: 1, rounds: 9, repairs: 0, alpha: 1, mint: 0, effort: 'low' as const, knowledge: 'off' as const, problems: 'deep' as const };
  const price = () => 0.001;
  const uses = lemma('theorem zero_add_twice (a : N) : 0 + (0 + a) = a := by\n  rw [OSO.zero_add, OSO.zero_add]');
  for (const lookup of [false, true]) {
    const com = new Community({ ...base, ...(lookup ? { lookup: true } : {}) } as never);
    assert.equal((await com.act(0, 1, async () => reply(lemma(ZERO_ADD('zero_add_N'))), price as never, () => {})).ok, true);
    let calls = 0;
    const a = await com.act(1, 2, async () => { calls++; return reply(uses); }, price as never, () => {});
    assert.equal(calls, 1);
    if (!lookup) { assert.equal(a.ok, false); assert.match(a.transcript[0].errors.join(' '), /[Uu]nknown/); continue; }
    assert.equal(a.ok, true, JSON.stringify(a.transcript.at(-1)?.errors));
    assert.deepEqual(a.uses, ['OSO.zero_add_N'], 'credit goes to the result the checker used');
    assert.match(a.transcript[0].resolved!.join(' '), /OSO\.zero_add is OSO\.zero_add_N in the library/);
    assert.match(com.turnPrompt(1, 3), /Found for you since your last turn:\n- OSO\.zero_add is OSO\.zero_add_N in the library/);
    // A name with nothing like it in the library is still an error, now with the close names said.
    const b = await com.act(0, 3, async () => reply(lemma('theorem zero_add_thrice (a : N) : 0 + (0 + (0 + a)) = a := by\n  rw [OSO.zero_plus, OSO.zero_add_N, OSO.zero_add_N]')), price as never, () => {});
    assert.equal(b.ok, false);
    assert.match(b.transcript[0].errors.join('\n'), /The library has no OSO\.zero_plus\. Close names: .*zero_add/);
  }
}));

test('with Lean: the harness pays for the library index in a prompt, and the lab for its work', { skip: !leanReady() }, () => withDeep(async () => {
  const { Community, costOf, coordOf } = await import('../src/lean/community.ts');
  const base = { rules: 'shared' as const, agents: ['a', 'b'], budget: 1, rounds: 9, repairs: 0, alpha: 1, mint: 0, effort: 'low' as const, knowledge: 'off' as const, problems: 'deep' as const, freeCoordination: true, lookup: true };
  const price = (u: { input: number; output: number; cacheRead: number; cacheWrite: number }) => (u.input + 0.1 * u.cacheRead + 1.25 * u.cacheWrite + 5 * u.output) * 1e-6;
  const com = new Community(base as never);
  // An empty library: no index, nothing for the harness to pay.
  const first = await com.act(0, 1, async () => reply(lemma(ZERO_ADD('zero_add_N')), { input: 4000, output: 200 }), price as never, () => {});
  assert.equal(first.coordCost, undefined);
  for (let n = 0; n < 40; n++) com.library.push({ name: `fact_${n}_lab1`, ns: 'OSO', signature: '(a : N) : a + 0 = a', author: 0, public: true, round: 1, uses: [] } as never);
  const index = Math.ceil(com.lookupBlock(1).length / 3.2);
  const a = await com.act(1, 2, async () => reply(lemma('theorem nonsense : (1 : N) = 2 := rfl'), { input: 4000, output: 200 }), price as never, () => {});
  const whole = (4000 + 5 * 200) * 1e-6;
  const paid = 4000e-6 * index / 4000;
  assert.ok(Math.abs(a.coordCost! - paid) < 1e-12, `${a.coordCost} ${paid}`);
  assert.ok(Math.abs(a.cost! - (whole - paid)) < 1e-12);
  assert.ok(Math.abs(com.spent[1] - (whole - paid)) < 1e-12, 'the lab is charged its work only');
  assert.ok(Math.abs(com.coord[1] - paid) < 1e-12);
  assert.ok(Math.abs(a.coordUsage!.input - index) < 1e-9, 'the index tokens are booked as coordination');
  // Nothing is lost: what the lab paid and what the harness paid add up to the reply.
  assert.ok(Math.abs(a.cost! + a.coordCost! - whole) < 1e-12);
  void costOf; void coordOf;
  // Without free coordination every token is the lab's, as before.
  const all = new Community({ ...base, freeCoordination: false } as never);
  for (let n = 0; n < 40; n++) all.library.push({ name: `fact_${n}_lab1`, ns: 'OSO', signature: '(a : N) : a + 0 = a', author: 0, public: true, round: 1, uses: [] } as never);
  const b = await all.act(1, 2, async () => reply(lemma('theorem nonsense : (1 : N) = 2 := rfl'), { input: 4000, output: 200 }), price as never, () => {});
  assert.equal(b.coordCost, undefined);
  assert.ok(Math.abs(b.cost! - whole) < 1e-12);
}));

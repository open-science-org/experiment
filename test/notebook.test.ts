// A lab's own notebook (src/lean/notebook.ts, option `notebook`): reading the NOTES block, the prompts, then whole turns with Lean.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fitNotes, notebooksFrom, splitNotes, NOTEBOOK_TOKENS } from '../src/lean/notebook.ts';
import { tokenEstimate } from '../src/lean/lookup.ts';
import { parseReply } from '../src/lean/reply.ts';
import { codeDomain } from '../src/code/domain.ts';

const lemma = (code: string) => 'ACTION: lemma\n```lean\n' + code + '\n```';
const ZERO_ADD = (name: string, v = 'a') => `theorem ${name} (${v} : N) : 0 + ${v} = ${v} := by\n  induction ${v} with\n  | zero => rfl\n  | succ n ih => rw [OSO.add_succ, ih]`;
const NOTES = 'NOTES:\n- two_pos : (0 : N) < two   (lab 3) is "zero_lt_two"\n- plan: M5 needs dvd_add_right, then prime_dvd_of_lt';
const BOOK = '- two_pos : (0 : N) < two   (lab 3) is "zero_lt_two"\n- plan: M5 needs dvd_add_right, then prime_dvd_of_lt';

test('a NOTES block after the code is the notebook; the rest of the reply is read as before', () => {
  const text = `${lemma(ZERO_ADD('zero_add_N'))}\n\n${NOTES}\n`;
  const { body, notes } = splitNotes(text);
  assert.equal(notes, BOOK);
  assert.equal(body, lemma(ZERO_ADD('zero_add_N')));
  assert.deepEqual(parseReply(body), parseReply(lemma(ZERO_ADD('zero_add_N'))));
  // Bold or a heading mark around the marker, as models write it.
  for (const mark of ['**NOTES:**', '### NOTES:', 'NOTES:   ', '  NOTES:']) assert.equal(splitNotes(`${lemma('x')}\n${mark}\n- a`).notes, '- a', mark);
  // Notes that begin on the marker's own line, as models often write them.
  assert.equal(splitNotes(`${lemma('x')}\nNOTES: budget is low. Plan: M5 next\n- two_pos is zero_lt_two`).notes, 'budget is low. Plan: M5 next\n- two_pos is zero_lt_two');
  assert.equal(splitNotes(`${lemma('x')}\n**NOTES:** one line`).notes, 'one line');
  // Notes wrapped in one code fence lose the fence; blank lines around them go.
  assert.equal(splitNotes(`${lemma('x')}\nNOTES:\n\n\`\`\`\n- a\n- b\n\`\`\`\n\n`).notes, '- a\n- b');
});

test('a reply without the block, or with a malformed one, has no notes and is left whole', () => {
  for (const text of [
    lemma(ZERO_ADD('zero_add_N')),
    `${lemma('x')}\nnotes:\n- lower case`,
    `${lemma('x')}\nNOTES\n- no colon`,
    `${lemma('x')}\nMy NOTES:\n- words before`,
    `${lemma('x')}\n-- NOTES:\n- a comment`,
    `${lemma('x')}\n- NOTES: in a list`,
    `${lemma('x')}\nNOTES:without a space`,
    '',
  ]) assert.deepEqual(splitNotes(text), { body: text, notes: null }, text);
  // An empty block is no notes (the notebook stays); the marker line is still not part of the answer.
  assert.deepEqual(splitNotes(`${lemma('x')}\nNOTES:\n\n`), { body: lemma('x'), notes: null });
});

test('NOTES: inside a code block is code, not notes; a code block inside the notes is not the answer', () => {
  // Inside the answer's own code block (a comment line a lab might write), closed or cut off.
  const inside = 'ACTION: lemma\n```lean\ntheorem t : True := by\n  /-\nNOTES:\n- not a notebook\n  -/\n  trivial\n```';
  assert.deepEqual(splitNotes(inside), { body: inside, notes: null });
  assert.match(parseReply(splitNotes(inside).body).code!, /NOTES:\n- not a notebook/);
  const unclosed = 'ACTION: lemma\n```lean\ntheorem t : True := by\nNOTES:\n- still code';
  assert.deepEqual(splitNotes(unclosed), { body: unclosed, notes: null });
  // Both: one inside the code (code), one after it (notes).
  const both = `${inside}\nNOTES:\n- real`;
  assert.deepEqual(splitNotes(both), { body: inside, notes: '- real' });
  // A code block inside the notes stays in the notes: the parser would otherwise take the last block as the answer.
  const snippet = `${lemma(ZERO_ADD('zero_add_N'))}\nNOTES:\n- tried:\n\`\`\`lean\ntheorem wrong : False := sorry\n\`\`\`\n- ACTION: lemma is what I did`;
  const s = splitNotes(snippet);
  assert.match(s.notes!, /theorem wrong/);
  assert.equal(parseReply(s.body).code, ZERO_ADD('zero_add_N'));
  assert.notEqual(parseReply(snippet).code, ZERO_ADD('zero_add_N'), 'without the split the snippet would be taken for the answer');
  // A reply with no code fence: the code is what follows the ACTION line, and the notes are not part of it.
  const bare = `ACTION: lemma\n${ZERO_ADD('zero_add_N')}\n${NOTES}`;
  assert.equal(parseReply(splitNotes(bare).body).code, ZERO_ADD('zero_add_N'));
  assert.equal(splitNotes(bare).notes, BOOK);
  // Notes written first: the block ends at the ACTION line, so the answer is not lost.
  const first = `NOTES:\n- plan first\n${lemma(ZERO_ADD('zero_add_N'))}`;
  assert.equal(splitNotes(first).notes, '- plan first');
  assert.equal(parseReply(splitNotes(first).body).code, ZERO_ADD('zero_add_N'));
});

test('the block is read the same way for the coding domain', () => {
  const d = codeDomain('tiny');
  const code = 'def double(n: int) -> int:\n    """Twice n.\n\n    double(2) == 4\n    double(3) == 6\n    """\n    # NOTES:\n    return 2 * n';
  const text = 'ACTION: lemma\n```python\n' + code + '\n```\nNOTES:\n- double(n) exists: do not write twice()\n```python\ndef other(): pass\n```';
  const { body, notes } = splitNotes(text);
  assert.equal(d.parseReply(body).code, code);
  assert.equal(d.parseReply(body).action?.[1], 'lemma');
  assert.match(notes!, /^- double\(n\) exists: do not write twice\(\)\n```python/);
});

test('notes over the size limit keep the first lines that fit', () => {
  assert.equal(NOTEBOOK_TOKENS, 600);
  assert.deepEqual(fitNotes(BOOK), { text: BOOK, dropped: 0 });
  const long = Array.from({ length: 200 }, (_, n) => `- fact_${n} : (a : N) : a + ${n} = ${n} + a`).join('\n');
  const fit = fitNotes(long, 600);
  assert.ok(tokenEstimate(fit.text) <= 600 && tokenEstimate(fit.text) > 560, String(tokenEstimate(fit.text)));
  assert.ok(long.startsWith(fit.text + '\n'), 'whole lines, from the top');
  assert.equal(fit.dropped, 200 - fit.text.split('\n').length);
  assert.ok(fit.dropped > 0);
  // One line longer than the whole limit is cut, never dropped to nothing.
  const one = fitNotes('x'.repeat(5000), 100);
  assert.ok(one.text.length > 0 && tokenEstimate(one.text) <= 100);
  assert.equal(one.dropped, 1);
});

test('notebooks are rebuilt from a run\'s turns: the last one each lab set', () => {
  const actions = [
    { agent: 0, transcript: [{ notebook: 'a1' }, {}] }, { agent: 1, transcript: [{}] },
    { agent: 0, transcript: [{ notebook: 'a2', notebookCut: 3 }] }, { agent: 2, transcript: [{ notebook: 'c1', notebookCut: 2 }, { notebook: 'c2' }] }, { agent: 0 },
  ];
  assert.deepEqual(notebooksFrom(actions, 3), { notebooks: ['a2', '', 'c2'], cut: [3, 0, 0] });
});

const opts = { rules: 'shared' as const, agents: ['a', 'b'], budget: 1, rounds: 9, repairs: 0, alpha: 1, mint: 0, effort: 'low' as const, knowledge: 'off' as const, problems: 'deep' as const, librarySearch: 2 };
const fill = (com: { library: unknown[] }) => {
  for (const [name, author] of [['zero_add_N', 0], ['succ_add_N', 1], ['add_comm_lab2', 1], ['mul_one_N', 0]] as const) com.library.push({ name, ns: 'OSO', signature: '(a : N) : a = a', author, public: true, round: 1, uses: [] } as never);
};

test('without the option the prompts are exactly as before: the notebook only adds its own two pieces', async () => {
  const { Community } = await import('../src/lean/community.ts');
  for (const extra of [{}, { lookup: true }, { rules: 'traditional' as const }, { rules: 'oso' as const, alpha: 0.2 }, { publishing: 'choose' as const }, { domain: 'code', problems: 'tiny' as never }]) {
    const off = new Community({ ...opts, ...extra }); fill(off);
    const no = new Community({ ...opts, ...extra, notebook: false }); fill(no);
    const on = new Community({ ...opts, ...extra, notebook: true }); fill(on);
    on.notebooks[0] = BOOK;
    for (const i of [0, 1]) {
      assert.equal(off.notebookBlock(i), '');
      for (const p of [off.systemPrompt(i), off.turnPrompt(i, 3)]) assert.doesNotMatch(p, /notebook|NOTES/i);
      assert.equal(no.systemPrompt(i), off.systemPrompt(i));
      assert.equal(no.turnPrompt(i, 3), off.turnPrompt(i, 3));
      // With the option: the same prompts with one rule line and one block added, nothing else moved.
      assert.ok(on.notebookBlock(i).length > 0);
      assert.equal(on.turnPrompt(i, 3).replace(on.notebookBlock(i), ''), off.turnPrompt(i, 3));
      const line = on.systemPrompt(i).split('\n').filter((l) => l.startsWith('- Your notebook:'));
      assert.equal(line.length, 1);
      assert.equal(on.systemPrompt(i).replace(line[0] + '\n', ''), off.systemPrompt(i));
    }
  }
});

test('with the option a lab sees its own notebook, and no other lab does, under every rule', async () => {
  const { Community, checkOptions } = await import('../src/lean/community.ts');
  for (const extra of [{ rules: 'shared' as const }, { rules: 'traditional' as const }, { rules: 'oso' as const, alpha: 0.2 }, { rules: 'shared' as const, lookup: true }]) {
    const com = new Community({ ...opts, ...extra, notebook: true }); fill(com);
    assert.match(com.turnPrompt(0, 3), /\nYour notebook \(only you see it; you wrote it\):\n\(empty: to write it, end your reply with a NOTES: block\)\n\nTake one action\.$/);
    com.notebooks[0] = BOOK;
    com.notebooks[1] = '- secret of lab 2: mul_one_N is the key';
    const mine = com.turnPrompt(0, 3), theirs = com.turnPrompt(1, 3);
    assert.ok(mine.includes(`\nYour notebook (only you see it; you wrote it):\n${BOOK}\n\nTake one action.`), mine.slice(-400));
    assert.ok(theirs.includes('Your notebook (only you see it; you wrote it):\n- secret of lab 2: mul_one_N is the key\n'));
    assert.doesNotMatch(mine, /secret of lab 2/);
    assert.doesNotMatch(theirs, /zero_lt_two|dvd_add_right/);
    for (const i of [0, 1]) assert.doesNotMatch(com.systemPrompt(i), /zero_lt_two|secret of lab 2/);
    // The index the harness pays for holds no part of a notebook.
    assert.doesNotMatch(com.lookupBlock(0), /zero_lt_two|notebook/);
    // A block that was cut is said once the lab sees its notebook again.
    com.notebookCut[0] = 4;
    assert.match(com.turnPrompt(0, 3), /Your last NOTES block was over the limit of 600 tokens: its last 4 lines were dropped\. Write a shorter one\.\n\nTake one action\.$/);
    assert.doesNotMatch(com.turnPrompt(1, 3), /over the limit/);
  }
  const sys = new Community({ ...opts, notebook: true, notebookTokens: 300 }).systemPrompt(0);
  assert.match(sys, /a line that starts with NOTES:/);
  assert.match(sys, /no other lab ever sees them/);
  assert.match(sys, /replaces your whole notebook/);
  assert.match(sys, /under about 300 tokens/);
  assert.match(sys, /the checker, not the notebook, decides what is true/);
  assert.match(new Community({ ...opts, notebook: true, publishing: 'choose' }).systemPrompt(0), /after the code block and the PUBLISH line/);
  // The options are checked.
  assert.deepEqual(checkOptions({ ...opts, notebook: true, notebookTokens: 300 }), []);
  assert.ok(checkOptions({ ...opts, notebook: true, notebookTokens: 0 }).some((b) => /notebookTokens must be a whole number, at least 1/.test(b)));
  assert.ok(checkOptions({ ...opts, notebook: true, notebookTokens: 1.5 }).some((b) => /notebookTokens must be/.test(b)));
  assert.ok(checkOptions({ ...opts, notebookTokens: 300 }).some((b) => /notebookTokens needs notebook/.test(b)));
});

const reply = (text: string, tokens = { input: 1000, output: 100 }) => ({ text, content: text, stop: 'stop', usage: { ...tokens, cacheRead: 0, cacheWrite: 0 } });

test('a reply with only notes still sets the notebook, in the coding domain too, and the lab is told where the block goes', async () => {
  const { Community } = await import('../src/lean/community.ts');
  for (const extra of [{}, { domain: 'code', problems: 'tiny' as never }]) {
    const com = new Community({ ...opts, ...extra, notebook: true } as never);
    const a = await com.act(0, 1, async () => reply('I will think first.\nNOTES:\n- plan: start with the basics'), (() => 0.001) as never, () => {});
    assert.equal(a.ok, false);
    assert.equal(com.notebooks[0], '- plan: start with the basics');
    assert.equal(a.transcript[0].notebook, '- plan: start with the basics');
    assert.match(a.transcript[0].errors[0], /The NOTES: block comes last, after the code block\.$/);
    assert.equal(com.notebooks[1], '');
  }
});

const leanReady = () => existsSync(join('lean', '.lake', 'build', 'bin', 'axcheck'));
// The checker reads the problem set from the environment when a call does not pass it (as the CLI sets it for a run).
const withDeep = async (f: () => Promise<void>) => { const was = process.env.OSO_PROBLEMS; process.env.OSO_PROBLEMS = 'deep'; try { await f(); } finally { if (was === undefined) delete process.env.OSO_PROBLEMS; else process.env.OSO_PROBLEMS = was; } };
const NONSENSE = 'theorem nonsense : (1 : N) = 2 := rfl';
const ADD_ZERO = 'theorem add_zero_again (a : N) : a + 0 = a := rfl';

test('with Lean: a lemma with a NOTES block is accepted and the notebook kept; a failed proof\'s notes count; no block keeps the old one', { skip: !leanReady() }, () => withDeep(async () => {
  const { Community } = await import('../src/lean/community.ts');
  const base = { rules: 'shared' as const, agents: ['a', 'b'], budget: 1, rounds: 9, repairs: 0, alpha: 1, mint: 0, effort: 'low' as const, knowledge: 'off' as const, problems: 'deep' as const };
  const price = () => 0.001;
  const com = new Community({ ...base, notebook: true } as never);
  const first = await com.act(0, 1, async () => reply(`${lemma(ZERO_ADD('zero_add_N'))}\n\n${NOTES}`), price as never, () => {});
  assert.equal(first.ok, true, JSON.stringify(first.transcript.at(-1)?.errors));
  assert.equal(first.kind, 'lemma');
  assert.equal(com.library.length, 1);
  assert.equal(first.transcript[0].proof, ZERO_ADD('zero_add_N'), 'the code is the lemma alone');
  assert.match(first.transcript[0].text, /NOTES:\n- two_pos/, 'the transcript keeps the whole reply');
  assert.equal(first.transcript[0].notebook, BOOK);
  assert.equal(first.transcript[0].notebookCut, undefined);
  assert.equal(com.notebooks[0], BOOK);
  assert.ok(com.turnPrompt(0, 2).includes(`Your notebook (only you see it; you wrote it):\n${BOOK}\n`), 'shown at its next turn');
  assert.doesNotMatch(com.turnPrompt(1, 2), /zero_lt_two/, 'never to another lab');
  // The next turn's prompt, as the model gets it, carries the notebook.
  let seen = '';
  const second = await com.act(0, 2, async (_s: string, m: { content: unknown }[]) => { seen = String(m[0].content); return reply(lemma(NONSENSE) + '\nNOTES:\n- tried 1 = 2 by rfl: false, do not try again'); }, price as never, () => {});
  assert.ok(seen.includes(BOOK));
  // A failed proof's notes still replace the notebook: they say what was tried.
  assert.equal(second.ok, false);
  assert.equal(com.notebooks[0], '- tried 1 = 2 by rfl: false, do not try again');
  assert.equal(second.transcript[0].notebook, '- tried 1 = 2 by rfl: false, do not try again');
  // A reply without the block leaves it as it is, accepted or not; and nothing is recorded for that reply.
  const third = await com.act(0, 3, async () => reply(lemma(ADD_ZERO)), price as never, () => {});
  assert.equal(third.ok, true, JSON.stringify(third.transcript.at(-1)?.errors));
  assert.equal(com.notebooks[0], '- tried 1 = 2 by rfl: false, do not try again');
  assert.ok(!('notebook' in third.transcript[0]));
  const fourth = await com.act(0, 4, async () => reply(lemma(NONSENSE)), price as never, () => {});
  assert.equal(fourth.ok, false);
  assert.equal(com.notebooks[0], '- tried 1 = 2 by rfl: false, do not try again');
  assert.equal(com.notebooks[1], '');

  // Within one turn: the first reply fails and writes notes, the repair succeeds without a block: the notes stand.
  const rep = new Community({ ...base, repairs: 1, notebook: true } as never);
  let n = 0;
  const a = await rep.act(0, 1, async () => reply(n++ === 0 ? `${lemma(NONSENSE)}\nNOTES:\n- first try failed` : lemma(ADD_ZERO)), price as never, () => {});
  assert.equal(a.ok, true); assert.equal(a.transcript.length, 2);
  assert.equal(rep.notebooks[0], '- first try failed');
  assert.deepEqual(a.transcript.map((t) => t.notebook), ['- first try failed', undefined]);

  // Over the limit: the first lines that fit are kept, the transcript says how many were dropped, and the lab is told.
  const small = new Community({ ...base, notebook: true, notebookTokens: 30 } as never);
  const long = Array.from({ length: 12 }, (_, k) => `- fact number ${k} worth keeping`).join('\n');
  const cut = await small.act(0, 1, async () => reply(`${lemma(ADD_ZERO)}\nNOTES:\n${long}`), price as never, () => {});
  assert.equal(cut.ok, true);
  assert.ok(tokenEstimate(small.notebooks[0]) <= 30 && small.notebooks[0].startsWith('- fact number 0 worth keeping\n- fact number 1'));
  const dropped = 12 - small.notebooks[0].split('\n').length;
  assert.equal(cut.transcript[0].notebookCut, dropped);
  assert.match(small.turnPrompt(0, 2), new RegExp(`over the limit of 30 tokens: its last ${dropped} lines were dropped`));
  // A later block within the limit clears the warning.
  await small.act(0, 2, async () => reply(`${lemma(NONSENSE)}\nNOTES:\n- short`), price as never, () => {});
  assert.doesNotMatch(small.turnPrompt(0, 3), /over the limit/);

  // Without the option a NOTES block is ignored as before: the lemma is read from the code block, nothing is kept.
  const off = new Community(base as never);
  const plain = await off.act(0, 1, async () => reply(`${lemma(ZERO_ADD('zero_add_N'))}\n\n${NOTES}`), price as never, () => {});
  assert.equal(plain.ok, true);
  assert.equal(off.notebooks[0], '');
  assert.ok(!('notebook' in plain.transcript[0]));
  assert.doesNotMatch(off.turnPrompt(0, 2), /notebook/i);
}));

test('with Lean: the lab pays for its notebook; only the library index is the harness\'s', { skip: !leanReady() }, () => withDeep(async () => {
  const { Community } = await import('../src/lean/community.ts');
  const base = { rules: 'shared' as const, agents: ['a', 'b'], budget: 1, rounds: 9, repairs: 0, alpha: 1, mint: 0, effort: 'low' as const, knowledge: 'off' as const, problems: 'deep' as const, freeCoordination: true, notebook: true };
  const price = (u: { input: number; output: number; cacheRead: number; cacheWrite: number }) => (u.input + 0.1 * u.cacheRead + 1.25 * u.cacheWrite + 5 * u.output) * 1e-6;
  const whole = (4000 + 5 * 200) * 1e-6;
  const big = Array.from({ length: 30 }, (_, k) => `- note ${k}: a result I use and its statement`).join('\n');
  // No lookup: nothing is coordination, with a notebook in the prompt and one in the reply.
  const com = new Community(base as never);
  com.notebooks[0] = big;
  const a = await com.act(0, 1, async () => reply(`${lemma(ZERO_ADD('zero_add_N'))}\nNOTES:\n${big}`, { input: 4000, output: 200 }), price as never, () => {});
  assert.equal(a.ok, true);
  assert.equal(a.coordCost, undefined);
  assert.equal(a.coordUsage, undefined);
  assert.ok(Math.abs(a.cost! - whole) < 1e-12);
  assert.ok(Math.abs(com.spent[0] - whole) < 1e-12);
  assert.equal(com.coord[0], 0);
  // With lookup: the harness pays for the index's share and not a token more, whatever the notebook's size.
  const paidWith = async (notebook: string) => {
    const c = new Community({ ...base, lookup: true } as never);
    for (let n = 0; n < 40; n++) c.library.push({ name: `fact_${n}_lab1`, ns: 'OSO', signature: '(a : N) : a + 0 = a', author: 0, public: true, round: 1, uses: [] } as never);
    c.notebooks[1] = notebook;
    const index = tokenEstimate(c.lookupBlock(1));
    const b = await c.act(1, 2, async () => reply(`${lemma(NONSENSE)}\nNOTES:\n${big}`, { input: 4000, output: 200 }), price as never, () => {});
    assert.ok(Math.abs(b.coordCost! - 4000e-6 * index / 4000) < 1e-12, `${b.coordCost}`);
    assert.ok(Math.abs(b.cost! + b.coordCost! - whole) < 1e-12);
    assert.ok(Math.abs(b.coordUsage!.input - index) < 1e-9);
    assert.equal(c.notebooks[1], big);
    return b.coordCost!;
  };
  assert.equal(await paidWith(''), await paidWith(big));
  // Notes in a reply that only searched (paid by the harness) are not taken: no part of a notebook is the harness's.
  const s = new Community({ ...base, librarySearch: 2 } as never);
  let n = 0;
  const t = await s.act(0, 1, async () => reply(n++ === 0 ? 'ACTION: search zero add\nNOTES:\n- from a search reply' : `${lemma(ADD_ZERO)}\nNOTES:\n- from the answer`, { input: 4000, output: 50 }), price as never, () => {});
  assert.equal(t.ok, true, JSON.stringify(t.transcript.at(-1)?.errors));
  assert.deepEqual(t.transcript.map((x) => x.notebook), [undefined, '- from the answer']);
  assert.equal(t.transcript[0].search, 'zero add');
}));

test('with Lean: a run\'s result holds the notebooks, and a continued run starts from them', { skip: !leanReady() }, () => withDeep(async () => {
  const { runCommunity } = await import('../src/lean/community.ts');
  const root = mkdtempSync(join(tmpdir(), 'oso-notebook-'));
  const base = { rules: 'traditional' as const, agents: ['a', 'b'], budget: 1, rounds: 1, repairs: 0, alpha: 1, mint: 0, effort: 'low' as const, knowledge: 'off' as const, problems: 'deep' as const, notebook: true };
  const prompts: string[][] = [[], []];
  // Lab 1 writes a notebook in round 1; lab 2 never does. Later rounds: no block.
  const chatFor = (_c: unknown, i: number) => async (_s: string, m: { content: unknown }[]) => {
    prompts[i].push(String(m[0].content));
    const round = Number(/^Round (\d+)\./.exec(String(m[0].content))![1]);
    if (round === 1) return reply(i === 0 ? `${lemma(ZERO_ADD('zero_add_N'))}\n${NOTES}` : lemma(ADD_ZERO));
    return reply(lemma(NONSENSE));
  };
  const one = await runCommunity(base, chatFor as never, () => 0.001, 'nb-1', () => {}, root);
  assert.deepEqual(one.notebooks, [BOOK, '']);
  assert.deepEqual(one.notebookCut, [0, 0]);
  const saved = JSON.parse(readFileSync(join(root, 'nb-1', 'result.json'), 'utf8'));
  assert.deepEqual(saved.notebooks, [BOOK, '']);
  assert.match(readFileSync(join(root, 'nb-1', 'actions.jsonl'), 'utf8'), /"notebook":"- two_pos/);
  // Carried on: round 2 starts with the notebook of round 1, for its lab only.
  const two = await runCommunity({ ...base, rounds: 2 }, chatFor as never, () => 0.001, 'nb-2', () => {}, root, join(root, 'nb-1'));
  assert.equal(prompts[0].length, 2); assert.equal(prompts[1].length, 2);
  assert.ok(prompts[0][1].startsWith('Round 2.') && prompts[0][1].includes(`Your notebook (only you see it; you wrote it):\n${BOOK}\n`));
  assert.doesNotMatch(prompts[1][1], /zero_lt_two/);
  assert.match(prompts[1][1], /\(empty: to write it/);
  assert.deepEqual(two.notebooks, [BOOK, '']);
  // A result without the notebooks (a run that stopped before writing them): rebuilt from its turns.
  delete saved.notebooks; delete saved.notebookCut;
  writeFileSync(join(root, 'nb-1', 'result.json'), JSON.stringify(saved));
  prompts[0].length = 0; prompts[1].length = 0;
  const again = await runCommunity({ ...base, rounds: 2 }, chatFor as never, () => 0.001, 'nb-3', () => {}, root, join(root, 'nb-1'));
  assert.ok(prompts[0][0].includes(BOOK));
  assert.deepEqual(again.notebooks, [BOOK, '']);
  // A run without the option writes no notebooks into its result.
  const { notebook: _n, ...plain } = base;
  const none = await runCommunity(plain, chatFor as never, () => 0.001, 'nb-0', () => {}, root);
  assert.ok(!('notebooks' in none));
}));

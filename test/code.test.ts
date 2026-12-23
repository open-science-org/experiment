// The coding domain (src/code/domain.ts): the tiny set's reference passes its own hidden tests, wrong and unsafe
// submissions are refused, and a community of stand-in labs solves every target through the same harness as Lean.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { codeDomain, codeSandbox, splitDef } from '../src/code/domain.ts';
import type { Citable } from '../src/domain.ts';

// Model-written code runs only inside the macOS sandbox; elsewhere these tests are skipped.
// Model-written code runs in the macOS sandbox, or in Docker elsewhere (src/code/domain.ts); with neither, these are skipped.
const sandbox = codeSandbox() !== 'none';
const d = codeDomain('tiny');
const source = (short: string) => d.referenceWork(d.tasks.find((t) => t.short === short)!, new Map());
const library = (without: string[] = []): Citable[] => d.tasks.filter((t) => !without.includes(t.short)).map((t) => ({ name: t.name, ns: t.ns, short: t.short, signature: t.signature, work: source(t.short) }));
const task = (short: string) => d.tasks.find((t) => t.short === short)!;

test('coding set: the map is read from the reference (targets, depths, what each function uses)', () => {
  assert.equal(d.tasks.length, 12);
  assert.deepEqual(d.tasks.filter((t) => t.posted).map((t) => `${t.publicId} ${t.short}`), ['T1 tokenize', 'T2 parse', 'T3 fold_constants', 'T4 evaluate']);
  assert.deepEqual(task('evaluate').uses.sort(), ['tiny.eval_tree', 'tiny.parse', 'tiny.tokenize']);
  assert.equal(task('evaluate').depth, 4);
  // A function's parts: what a lab is shown (parameters and docstring) and what it is not (the body).
  const w = splitDef('def f(a: int, b: dict) -> int:\n    """Adds.\n\n    f(1, {}) == 1\n    """\n    return a\n')!;
  assert.deepEqual([w.name, w.signature.split('\n')[0], w.proof], ['f', '(a: int, b: dict) -> int:', '    return a']);
  assert.equal(splitDef('x = 1'), null);
});

test('coding set: every reference function passes its hidden tests and its own examples', { skip: !sandbox }, async () => {
  for (const t of d.tasks) {
    const lib = library([t.short]);
    const a = await d.checkAnswer(t, source(t.short), lib);
    assert.ok(a.ok, `${t.short}: ${a.errors[0]}`);
    assert.deepEqual([...a.uses].sort(), [...t.uses].sort(), `${t.short}: what it uses`);
    assert.ok((await d.checkWritten(d.parseWritten(source(t.short))!, lib)).ok, `${t.short}: its docstring examples`);
  }
});

test('coding checks: wrong answers, answers written to the examples, and unsafe code are refused', { skip: !sandbox }, async () => {
  const refused = async (short: string, code: string, lib = library([short])) => { const r = await d.checkAnswer(task(short), code, lib); assert.equal(r.ok, false, code); return r.errors[0]; };
  assert.match(await refused('precedence', 'def precedence(op: str) -> int:\n    return 1\n'), /Failed 9 of 11 hidden tests/);
  // Passing the docstring's examples is not passing the hidden tests.
  assert.match(await refused('apply_op', 'def apply_op(op, a, b):\n    if (op, a, b) == ("/", 7, 2): return 3\n    if (op, a, b) == ("%", -7, 2): return 1\n    return 1024\n'), /hidden tests/);
  // What should have come back is not shown: the tests stay hidden.
  assert.doesNotMatch(await refused('precedence', 'def precedence(op: str) -> int:\n    return 1\n'), /expected|should return 2/);
  assert.match(await refused('precedence', 'def precedence(op):\n    return len(open("/etc/passwd").read())\n'), /`open` is not allowed/);
  assert.match(await refused('precedence', 'def precedence(op):\n    return ().__class__.__bases__\n'), /not allowed/);
  assert.match(await refused('precedence', 'def precedence(op):\n    import os\n    return 1\n'), /imports are not allowed/);
  assert.match(await refused('precedence', 'def prec(op):\n    return 1\n'), /must be named precedence/);
  // A function that calls a helper the lab cannot see is refused before it runs, naming it: the library is all it has.
  assert.match(await refused('tokenize', source('tokenize'), library(['tokenize', 'read_name'])), /Not run: tokenize calls read_name, but name 'read_name' is not defined/);
});

test('coding checks: a helper joins the library when its own examples hold', { skip: !sandbox }, async () => {
  const helper = (code: string) => d.checkWritten(d.parseWritten(code)!, library());
  const good = await helper('def is_op(c: str) -> bool:\n    """True when c is a binary operator.\n\n    is_op("+") == True\n    is_op("x") == False\n    """\n    try:\n        precedence(c)\n        return True\n    except ValueError:\n        return False\n');
  assert.ok(good.ok); assert.deepEqual(good.uses, ['tiny.precedence']); assert.match(good.keep ?? '', /^def is_op/);
  assert.match((await helper('def double(n: int) -> int:\n    """Twice n.\n\n    double(2) == 4\n    double(3) == 7\n    """\n    return 2 * n\n')).errors[0], /1 of the docstring's 2 examples do not hold/);
  assert.match((await helper('def double(n: int) -> int:\n    """Twice n."""\n    return 2 * n\n')).errors[0], /at least two example lines/);
});

test('coding community: stand-in labs solve every target, and value flows back to the helpers under OSO', { skip: !sandbox, timeout: 120_000 }, async () => {
  const { runCommunity, referenceAgent } = await import('../src/lean/community.ts');
  const root = mkdtempSync(join(tmpdir(), 'oso-code-run-'));
  const base = { domain: 'code', problems: 'tiny' as never, agents: ['a', 'b', 'c', 'd'], budget: 5, rounds: 12, repairs: 2, alpha: 0.2, mint: 1, knowledge: 'off' as const, split: 'lines-saved' as const, effort: 'medium' as const };
  const run = (rules: 'shared' | 'oso') => runCommunity({ ...base, rules }, (com, i) => referenceAgent(com, i), () => 0.01, `code-${rules}`, () => {}, root);
  const [shared, oso] = [await run('shared'), await run('oso')];
  for (const r of [shared, oso]) assert.deepEqual([...new Set(r.library.filter((e) => e.target).map((e) => e.target))].sort(), ['T1', 'T2', 'T3', 'T4']);
  // Bounties 8 + 16 + 8 + 32 = 64 in both; only under OSO do the helpers' authors earn from them.
  const total = (r: typeof oso) => Math.round(r.earnings.reduce((a, b) => a + b, 0));
  assert.equal(total(shared), 64); assert.equal(total(oso), 64);
  // Which lab gets which target is a race between labs acting at once; what the rules decide is what is paid for.
  // Shared library: only bounties, so each lab's earnings are whole bounties. OSO: helpers' authors get shares too.
  assert.ok(shared.earnings.every((e) => Number.isInteger(e)), `shared ${shared.earnings}`);
  assert.ok(oso.earnings.every((e) => e > 0) && oso.earnings.some((e) => !Number.isInteger(Math.round(e * 1e6) / 1e6)), `oso ${oso.earnings}`);
  // The run's manifest records the coding set's own files, not Lean's.
  assert.deepEqual(Object.keys(JSON.parse(readFileSync(join(root, 'code-oso', 'manifest.json'), 'utf8')).problems.files), ['code/tiny/reference.py', 'code/tiny/tests.json', 'code/tiny/set.json', 'code/runner.py']);
});

// The lang set: a small programming language in five layers, made to need helpers (the tiny set did not).
const lang = codeDomain('lang');
const langSource = (short: string) => lang.referenceWork(lang.tasks.find((t) => t.short === short)!, new Map());
const langLibrary = (without: string[] = []): Citable[] => lang.tasks.filter((t) => !without.includes(t.short)).map((t) => ({ name: t.name, ns: t.ns, short: t.short, signature: t.signature, work: langSource(t.short) }));

test('lang set: six targets on a map with no cycles; the interpreter is the deepest', () => {
  assert.equal(lang.tasks.length, 48);
  assert.deepEqual(lang.tasks.filter((t) => t.posted).map((t) => `${t.publicId} ${t.short}`), ['T1 tokenize', 'T2 parse_expression', 'T3 parse_program', 'T4 check_program', 'T5 run_program', 'T6 optimize_program']);
  const depth = (s: string) => lang.tasks.find((t) => t.short === s)!.depth;
  assert.ok(depth('run_program') > depth('parse_program') && depth('parse_program') > depth('tokenize'), `depths ${lang.tasks.map((t) => `${t.short} ${t.depth}`).join(', ')}`);
  assert.deepEqual(lang.tasks.find((t) => t.short === 'run_program')!.uses.sort(), ['lang.call_function', 'lang.check_program', 'lang.exec_statements', 'lang.parse_program', 'lang.tokenize']);
  // A parser handed on as an argument is used, though not called there.
  assert.ok(lang.tasks.find((t) => t.short === 'parse_statement')!.uses.includes('lang.parse_if'));
  assert.ok(lang.tasks.find((t) => t.short === 'parse_function')!.uses.includes('lang.parse_statement'));
});

test('lang set: every reference function passes its hidden tests and its own examples', { skip: !sandbox, timeout: 120_000 }, async () => {
  for (const t of lang.tasks) {
    const lib = langLibrary([t.short]);
    // Targets are checked by the hidden tests; helpers (some take a function to call back) by their examples.
    if (t.posted) { const a = await lang.checkAnswer(t, langSource(t.short), lib); assert.ok(a.ok, `${t.short}: ${a.errors[0]}`); }
    const w = await lang.checkWritten(lang.parseWritten(langSource(t.short))!, lib);
    assert.ok(w.ok, `${t.short}: its docstring examples: ${w.errors[0]}`);
  }
});

test('size limit: a function body over the limit is refused, with how long it is; the set must fit its own limit', { skip: !sandbox }, async () => {
  const run = lang.tasks.find((t) => t.short === 'run_program')!;
  // Writing the whole interpreter in one function: what labs did without a limit.
  const long = `def run_program(source: str) -> list:\n${langSource('exec_statements').split('\n').slice(1).join('\n')}\n    x = 1 + 2 + 3 + 4 + 5 + 6 + 7 + 8 + 9 + 10 + 11 + 12 + 13 + 14 + 15 + 16 + 17 + 18 + 19 + 20\n`;
  const r = await lang.checkAnswer(run, long, langLibrary(['run_program']));
  assert.equal(r.ok, false);
  assert.match(r.errors[0], /code tokens long; the limit is 200/);
  const h = await lang.checkWritten(lang.parseWritten(long.replace('def run_program', 'def big'))!, langLibrary());
  assert.match(h.errors[0], /the limit is 200/);
  assert.match(lang.rules(1), /at most 200 code tokens/);
  // A wider limit lets it through to the tests; one below the reference's largest function cannot be met.
  assert.doesNotMatch((await codeDomain('lang', 100000).checkAnswer(run, long, langLibrary(['run_program']))).errors[0] ?? '', /limit/);
  assert.throws(() => codeDomain('lang', 100), /limit 100 code tokens, but the reference/);
  assert.doesNotMatch(d.rules(1), /code tokens/);
});

// The db set: a small SQL database, 98 functions and 16 targets spread over its depth, so progress shows in finer
// steps than the lang set's 6 targets.
const db = codeDomain('db');
const dbSource = (short: string) => db.referenceWork(db.tasks.find((t) => t.short === short)!, new Map());
const dbLibrary = (without: string[] = []): Citable[] => db.tasks.filter((t) => !without.includes(t.short)).map((t) => ({ name: t.name, ns: t.ns, short: t.short, signature: t.signature, work: dbSource(t.short) }));

test('db set: sixteen targets at many depths on a map with no cycles', () => {
  assert.equal(db.tasks.length, 98);
  const posted = db.tasks.filter((t) => t.posted);
  assert.deepEqual(posted.map((t) => Number(t.publicId.slice(1))).sort((x, y) => x - y), Array.from({ length: 16 }, (_, i) => i + 1));
  const depth = (s: string) => db.tasks.find((t) => t.short === s)!.depth;
  assert.ok(new Set(posted.map((t) => t.depth)).size >= 8, `target depths ${posted.map((t) => `${t.short} ${t.depth}`).join(', ')}`);
  assert.ok(depth('run_and_show') > depth('run_script') && depth('run_script') > depth('run_select') && depth('run_select') > depth('eval_group'));
  // A target's posted text never names a hidden helper as a function to call: it must stand on the definitions.
  const hidden = db.tasks.filter((t) => !t.posted).map((t) => t.short);
  for (const t of posted) {
    const prose = t.signature.split('\n').filter((l) => !l.trim().startsWith(`${t.short}(`)).join('\n');
    const named = hidden.filter((h) => h.includes('_') && new RegExp(`\\b${h}\\b`).test(prose));
    assert.deepEqual(named, [], `${t.short} names hidden helpers`);
  }
});

test('db set: every reference function passes its hidden tests and its own examples', { skip: !sandbox, timeout: 300_000 }, async () => {
  for (const t of db.tasks) {
    const lib = dbLibrary([t.short]);
    if (t.posted) { const a = await db.checkAnswer(t, dbSource(t.short), lib); assert.ok(a.ok, `${t.short}: ${a.errors[0]}`); }
    const w = await db.checkWritten(db.parseWritten(dbSource(t.short))!, lib);
    assert.ok(w.ok, `${t.short}: its docstring examples: ${w.errors[0]}`);
  }
});

test('stand-in labs rename a library function that is handed on by name, not only one that is called', () => {
  const execute = db.tasks.find((t) => t.short === 'execute')!;
  const source = db.referenceWork(execute, new Map([['exec_insert', 'target_T9'], ['run_select', 'target_T12']]));
  assert.match(source, /"insert": target_T9,/);
  assert.match(source, /target_T12\(db, tree\)/);
  assert.match(source, /^def execute\(/);
  // Words inside text stay as they are.
  assert.match(db.referenceWork(execute, new Map([['kind', 'sort']])), /"not a statement to execute: " \+ sort\)/);
});

test('the code rules name every built-in the sandbox refuses, so a lab does not lose a turn finding out', () => {
  const banned = /BANNED_NAMES = \{([\s\S]*?)\}/.exec(readFileSync('code/runner.py', 'utf8'))![1].match(/'(\w+)'/g)!.map((n) => n.slice(1, -1));
  const rules = d.rules(1);
  // Left out on purpose: names no lab would reach for in a pure function.
  const unlikely = ['__import__', 'breakpoint', 'exit', 'quit', 'help', 'memoryview'];
  for (const name of banned) if (!unlikely.includes(name)) assert.match(rules, new RegExp(`\\b${name}\\b`), `${name} is refused by the sandbox but not named in the rules`);
});

test('a solved target can be called by its posted name or its library name, and either credits the same entry', { skip: !sandbox }, async () => {
  // tokenize (T1) solved by another lab: in the library as target_T1, with its posted name as an alias.
  const solved = { name: 'OSO.target_T1', ns: 'OSO', short: 'target_T1', signature: task('tokenize').signature, work: source('tokenize'), alias: 'tokenize' };
  const lib = [...library(['tokenize', 'evaluate']), solved];
  for (const call of ['tokenize', 'target_T1']) {
    const code = source('evaluate').replace(/(?<![\w.])tokenize\(/g, `${call}(`);
    const r = await d.checkAnswer(task('evaluate'), code, lib);
    assert.ok(r.ok, `${call}: ${r.errors[0]}`);
    assert.ok(r.uses.includes('OSO.target_T1'), `${call}: credited`);
    assert.ok(r.needs!.includes('OSO.target_T1'), `${call}: needed, so it is published with it`);
  }
  // Without the alias the posted name is refused by the missing-name check, naming it.
  const { alias: _a, ...bare } = solved;
  const r = await d.checkAnswer(task('evaluate'), source('evaluate'), [...library(['tokenize', 'evaluate']), bare]);
  assert.match(r.errors[0], /calls tokenize, but name 'tokenize' is not defined/);
  // What a lab sees: the library line names both.
  assert.match(d.libraryLine({ ns: 'OSO', name: 'target_T1', signature: solved.signature, target: 'T1' }), /^def target_T1\(.*# also callable as tokenize/);
});

test('the library a lab checks against gives a solved target its posted name, once per target', async () => {
  const { Community } = await import('../src/lean/community.ts');
  const com = new Community({ rules: 'shared', agents: ['a', 'b'], budget: 1, rounds: 4, repairs: 0, alpha: 1, mint: 0, effort: 'low', knowledge: 'off', domain: 'code', problems: 'tiny' as never });
  const entry = (name: string, author: number) => ({ name, ns: 'OSO', signature: task('tokenize').signature, author, target: 'T1', public: true, round: 1, uses: [], work: source('tokenize') });
  com.library.push(entry('target_T1', 0) as never, entry('target_T1_2', 1) as never);
  const lib = com.checkLibrary(1).filter((c) => c.short.startsWith('target_T1'));
  assert.deepEqual(lib.map((c) => [c.short, (c as { alias?: string }).alias]), [['target_T1', 'tokenize'], ['target_T1_2', undefined]]);
});

test('public when used: a helper goes public only once a solved target of its author rests on it; flow-back as under OSO', { skip: !sandbox, timeout: 120_000 }, async () => {
  const { runCommunity, referenceAgent, citable } = await import('../src/lean/community.ts');
  const { societyOptions, osoParams } = await import('../src/lean/societies.ts');
  const root = mkdtempSync(join(tmpdir(), 'oso-code-used-'));
  const base = { domain: 'code', problems: 'tiny' as never, agents: ['a', 'b', 'c', 'd'], budget: 5, rounds: 12, repairs: 2, alpha: 1, mint: 0, knowledge: 'off' as const, split: 'lines-saved' as const, effort: 'medium' as const, rules: 'shared' as const };
  for (const key of ['shared-used', 'oso-0.2-used']) {
    const o = societyOptions(key, base);
    assert.equal(o.publishing, 'used');
    assert.match(osoParams(o), /^public when used in a solved target · α (1|0\.2)/);
    const r = await runCommunity(o, (com, i) => referenceAgent(com, i), () => 0.01, `code-${key}`, () => {}, root);
    assert.deepEqual([...new Set(r.library.filter((e) => e.target).map((e) => e.target))].sort(), ['T1', 'T2', 'T3', 'T4']);
    // Every public helper is needed by a solved target of its own author, and was published in that target's round.
    const needed = new Map<string, number>();
    const walk = (e: (typeof r.library)[number], author: number, round: number) => {
      for (const n of e.needs ?? e.uses) { const u = r.library.find((y) => `${y.ns}.${y.name}` === n); if (u && u.author === author && !needed.has(u.name)) { needed.set(u.name, round); walk(u, author, round); } }
    };
    for (const t of r.library.filter((e) => e.target && !e.known)) walk(t, t.author, t.round);
    for (const e of r.library.filter((x) => !x.target)) {
      if (needed.has(e.name)) { assert.ok(e.public, `${key}: ${e.name} used, so public`); assert.equal(e.publishedRound, needed.get(e.name)); }
      else assert.ok(!e.public, `${key}: ${e.name} never used in a solved target, so private`);
    }
    // The replay of who could cite what agrees with the run: a lab's own results, and the public ones.
    const pub = new Set(r.library.filter((e) => e.public).map((e) => e.name));
    citable(r.actions, o).forEach((names, lab) => { for (const n of names) assert.ok(pub.has(n) || r.library.find((x) => x.name === n)?.author === lab, `${key}: ${n} citable by lab ${lab + 1}`); });
    const total = Math.round(r.earnings.reduce((a, b) => a + b, 0));
    assert.equal(total, 64, `${key}: the bounties in all`);
    if (key === 'oso-0.2-used') assert.ok(r.earnings.some((e) => !Number.isInteger(Math.round(e * 1e6) / 1e6)), 'flow-back reaches helpers');
  }
  // Only with shared or OSO rules; labs are told the rule.
  const { checkOptions, Community } = await import('../src/lean/community.ts');
  assert.ok(checkOptions({ ...base, rules: 'traditional', publishing: 'used' }).some((p) => /publishing 'used' goes with shared or OSO/.test(p)));
  assert.match(new Community(societyOptions('oso-0.2-used', base)).systemPrompt(0), /stays private to you until a posted target is proved with it/);
  // Labs are told they see other labs' failed tries only when the list is actually shown (showFailures).
  assert.doesNotMatch(new Community(societyOptions('oso-0.2-used', base)).systemPrompt(0), /failed tries/);
  assert.match(new Community({ ...societyOptions('oso-0.2-used', base), showFailures: 5 }).systemPrompt(0), /You see every lab's failed tries/);
});

test('track record: solved targets and failed tries that called a result, directly or through others; nothing else counts', async () => {
  const { recordStep } = await import('../src/lean/community.ts');
  type E = Parameters<typeof recordStep>[2][number];
  type A = Parameters<typeof recordStep>[1];
  const lib: E[] = [
    { name: 'scan', ns: 'OSO', signature: '', author: 0, public: true, round: 1, uses: [] },
    { name: 'tokens', ns: 'OSO', signature: '', author: 0, public: true, round: 2, uses: ['OSO.scan'] },
    { name: 'secret', ns: 'OSO', signature: '', author: 2, public: false, round: 2, uses: [] },
    { name: 'target_T1', ns: 'OSO', signature: '', author: 1, public: true, round: 3, uses: ['OSO.tokens'], target: 'T1' },
  ];
  const targets = [{ publicId: 'T1', short: 'tokenize' }, { publicId: 'T2', short: 'parse' }];
  const tr = (proof: string) => [{ text: '', proof, errors: ['no'] }];
  const act = (a: Partial<A>): A => ({ round: 4, agent: 1, model: 'm', kind: 'target', ok: false, turns: 1, usage: {} as never, cost: 0, spentAfter: 0, transcript: [], t: 0, ...a } as A);
  const counts = new Map<string, { solved: number; failed: number }>();
  const step = (a: A) => recordStep(counts, a, lib, targets, 'python');
  step(act({ ok: true, target: 'T2', entry: 'target_T2', uses: ['OSO.target_T1'] })); // solved: T1, and through it tokens and scan
  step(act({ target: 'T2', transcript: tr('def parse(s):\n    return tokenize(s)  # not scan(s)') })); // failed, by T1's posted name
  step(act({ kind: 'lemma', transcript: tr('def g(xs):\n    return list(map(tokens, xs)) + secret(xs)') })); // failed: tokens passed as a value; another lab's private secret is not citable
  step(act({ kind: 'lemma', transcript: tr('def scan(s):\n    return s') })); // defining a name is not calling it
  step(act({ kind: 'lemma', reason: 'duplicate of scan, which you can already cite', transcript: tr('def h(s):\n    return scan(s)') })); // a duplicate is not a failed try
  step(act({ ok: true, target: 'T1', reason: 'already solved by another lab: duplicate', uses: ['OSO.scan'] })); // nor a solved target
  step(act({ ok: true, kind: 'lemma', uses: ['OSO.scan'] })); // an accepted helper counts for nothing
  step(act({ kind: 'pass' }));
  assert.deepEqual(Object.fromEntries(counts), {
    'OSO.target_T1': { solved: 1, failed: 1 },
    'OSO.tokens': { solved: 1, failed: 2 },
    'OSO.scan': { solved: 1, failed: 2 },
  });
});

test('track record society: rewards and publishing as OSO α 0.2; labs see the counts and one line on what they mean', { skip: !sandbox, timeout: 120_000 }, async () => {
  const { runCommunity, referenceAgent, Community } = await import('../src/lean/community.ts');
  const { societyOptions, osoParams, osoLabel } = await import('../src/lean/societies.ts');
  const root = mkdtempSync(join(tmpdir(), 'oso-code-record-'));
  const base = { domain: 'code', problems: 'tiny' as never, agents: ['a', 'b', 'c', 'd'], budget: 5, rounds: 12, repairs: 2, alpha: 1, mint: 0, knowledge: 'off' as const, split: 'lines-saved' as const, effort: 'medium' as const, rules: 'shared' as const };
  const o = societyOptions('oso-0.2-record', base);
  assert.equal(o.record, true);
  assert.equal(osoParams(o), 'public at once · α 0.2 · m 0 · m_bit 0 · f 0 · record shown');
  assert.match(osoLabel('OSO, α 0.2, record shown', o), /record shown\)$/);
  let seen = '';
  const runs = [];
  for (const opts of [societyOptions('oso-0.2', base), o]) {
    runs.push(await runCommunity(opts, (com, i) => {
      const chat = referenceAgent(com, i);
      return (...args: Parameters<typeof chat>) => {
        if (opts.record && com.library.some((e) => e.public)) seen = com.turnPrompt(i, 1);
        return chat(...args);
      };
    }, () => 0.01, `code-${opts.record ? 'record' : 'plain'}`, () => {}, root));
  }
  // Labs act at once within a round, so two runs need not match lab by lab; what must match: every result public at
  // once, every target solved, all the bounties paid, and the option read only where labs' text is written.
  for (const r of runs) {
    for (const e of r.library.filter((x) => !x.known)) assert.ok(e.public && e.publishedRound === e.round, `${e.name} public at once: ${JSON.stringify(e).slice(0, 300)}`);
    assert.deepEqual([...new Set(r.library.filter((e) => e.target).map((e) => e.target))].sort(), ['T1', 'T2', 'T3', 'T4']);
    assert.equal(Math.round(r.earnings.reduce((a, b) => a + b, 0)), 64);
  }
  const src = readFileSync('src/lean/community.ts', 'utf8');
  assert.deepEqual([...src.matchAll(/\b(?:o|opts|this\.opts)\.record\b/g)].length, 2, 'read in libLine and systemPrompt only');
  assert.match(seen, /# (lab \d|yours, published) · used in \d+ solved targets?, \d+ failed tr(y|ies)/);
  assert.match(new Community(o).systemPrompt(0), /Track record: next to each public library result, how many solved targets and how many failed tries \(by any lab\) called it/);
  assert.doesNotMatch(new Community(societyOptions('oso-0.2', base)).systemPrompt(0), /Track record/);
});

test('board: the FOR line and what each lab sees next to an open target (other labs only, last rounds, no code)', async () => {
  const { aimOf, boardLine, BOARD_ROUNDS } = await import('../src/lean/community.ts');
  const targets = [{ publicId: 'T1' }, { publicId: 'T2' }];
  assert.equal(aimOf(['ACTION: lemma\n```python\ndef f(x): return x\n```\nFOR: T2'], targets), 'T2');
  assert.equal(aimOf(['ACTION: lemma\n```python\ndef f(x): return x\n```\n**FOR: t1**'], targets), 'T1');
  // Not a posted target, or the word inside a sentence: no aim.
  assert.equal(aimOf(['FOR: T9'], targets), undefined);
  assert.equal(aimOf(['This helper is FOR: T1 and T2 together'], targets), undefined);
  const acts = [
    { round: 3, agent: 2, kind: 'target' as const, target: 'T1' },
    { round: 7, agent: 2, kind: 'lemma' as const, aim: 'T1' },
    { round: 8, agent: 4, kind: 'lemma' as const, aim: 'T1' },
    { round: 8, agent: 0, kind: 'target' as const, target: 'T1' }, // the lab itself: not shown to it
    { round: 9, agent: 5, kind: 'lemma' as const, aim: 'T2' },
    { round: 10, agent: 6, kind: 'target' as const, target: 'T1' }, // this round: not yet seen
  ];
  assert.equal(boardLine(acts, 'T1', 0, 10), 'lab 3 tried it once and wrote 1 helper for it (rounds 3–7); lab 5 wrote 1 helper for it (round 8)');
  assert.equal(boardLine(acts, 'T2', 5, 10), '');
  // Work older than the window drops off.
  assert.equal(boardLine(acts, 'T1', 0, 8 + BOARD_ROUNDS), 'lab 5 wrote 1 helper for it (round 8); lab 7 tried it once (round 10)');
});

test('board society: rewards and publishing as OSO α 0.2 public when used; labs see the board and one line on it', { skip: !sandbox, timeout: 180_000 }, async () => {
  const { runCommunity, referenceAgent, Community, stats } = await import('../src/lean/community.ts');
  const { societyOptions, osoParams, osoLabel } = await import('../src/lean/societies.ts');
  const root = mkdtempSync(join(tmpdir(), 'oso-code-board-'));
  const base = { domain: 'code', problems: 'tiny' as never, agents: ['a', 'b', 'c', 'd'], budget: 5, rounds: 12, repairs: 2, alpha: 1, mint: 0, knowledge: 'off' as const, split: 'lines-saved' as const, effort: 'medium' as const, rules: 'shared' as const };
  const o = societyOptions('oso-0.2-used-board', base);
  assert.equal(o.board, true);
  assert.equal(o.publishing, 'used');
  assert.equal(osoParams(o), 'public when used in a solved target · α 0.2 · m 0 · m_bit 0 · f 0 · board shown');
  assert.match(osoLabel('OSO, α 0.2, public when used, board shown', o), /\(when used, α=0\.2, m=0, board shown\)$/);
  let seen = '';
  const runs = [];
  for (const opts of [societyOptions('oso-0.2-used', base), o]) {
    runs.push(await runCommunity(opts, (com, i) => {
      const chat = referenceAgent(com, i);
      return (...args: Parameters<typeof chat>) => {
        const p = com.turnPrompt(i, (com.actions.at(-1)?.round ?? 0) + 1);
        if (opts.board && /recent work by other labs/.test(p)) seen = p;
        return chat(...args);
      };
    }, () => 0.01, `code-${opts.board ? 'board' : 'plain'}`, () => {}, root));
  }
  // The same targets and the same bounties paid; the board changes what labs see, not what they earn.
  for (const r of runs) assert.deepEqual([...new Set(r.library.filter((e) => e.target).map((e) => e.target))].sort(), ['T1', 'T2', 'T3', 'T4']);
  assert.equal(Math.round(runs[0].earnings.reduce((a, b) => a + b, 0)), Math.round(runs[1].earnings.reduce((a, b) => a + b, 0)));
  assert.ok(runs[1].actions.some((a) => a.aim), 'helpers marked with FOR lines are recorded');
  assert.ok(!runs[0].actions.some((a) => a.aim), 'no aims without the board');
  assert.match(seen, /T\d \(bounty [\d.]+, open; recent work by other labs: lab \d (tried it|wrote)/);
  assert.match(new Community(o).systemPrompt(0), /Board: next to each open target, which other labs tried it or wrote helpers for it in the last 20 rounds/);
  assert.doesNotMatch(new Community(societyOptions('oso-0.2-used', base)).systemPrompt(0), /Board:/);
  // Read only where labs' text is written (target list, rules line), where a helper's FOR line is kept, and by the stand-in labs.
  const src = readFileSync('src/lean/community.ts', 'utf8');
  assert.equal([...src.matchAll(/\b(?:o|opts|this\.opts|com\.opts)\.board\b/g)].length, 5);
  // Duplicate counts: same-round duplicates are a part of all duplicates.
  for (const r of runs) { const s = stats(r); assert.ok(s.targetsDuplicateSameRound <= s.targetsDuplicate); assert.ok(s.helpersSameName >= 0 && s.helpersHiddenTwice >= 0 && s.duplicateCost >= 0); }
});

// The sql set (code/sql): the small size of the big software test (notes on the design: code/README.md). Its
// reference and hidden tests are private (git-ignored), so these tests run only where those files are, on a
// maintainer's Mac; elsewhere (CI) they are skipped.
//
// What they prove: the map is as designed (20 targets in three layers on shared hubs, no target names a hidden
// helper), every reference function passes its hidden tests and its own examples, and no target can be passed
// without its hubs: with any hub it rests on replaced by a stub, the reference target fails its hidden tests, and
// no target fits in one function under the size limit.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { codeDomain, codeSandbox, codeSize, usesOf, wraps } from '../src/code/domain.ts';
import type { Citable } from '../src/domain.ts';
import type { CodeTask } from '../src/code/domain.ts';

// Model-written code runs in the macOS sandbox, or in Docker elsewhere (src/code/domain.ts); with neither, these are skipped.
const sandbox = codeSandbox() !== 'none';
const ready = existsSync('code/sql/reference.py') && existsSync('code/sql/tests.json');
const meta = JSON.parse(readFileSync('code/sql/set.json', 'utf8')) as { maxSize: number; bounty?: number; foldUnder?: number; hubs: string[]; layers: Record<string, string[]>; targets: Record<string, string> };

test('sql set: private files are git-ignored and named in the CI check', () => {
  const ignored = readFileSync('.gitignore', 'utf8');
  const files = ['code/sql/reference.py', 'code/sql/tests.json', ...['sql40', 'sql70'].flatMap((x) => [`code/${x}/reference.py`, `code/${x}/tests.json`, `code/${x}/layers.py`])];
  for (const f of files) assert.match(ignored, new RegExp(`^${f.replace('.', '\\.')}$`, 'm'), `${f} must be git-ignored`);
  // The CI check's pattern catches every one of them.
  const pattern = new RegExp(/grep -E '([^']+)'/.exec(readFileSync('.github/workflows/ci.yml', 'utf8'))![1]);
  for (const f of files) assert.match(f, pattern, `${f} must be refused by CI`);
  for (const f of ['code/sql40/set.json', 'code/sql70/make_tests.py', 'code/sql_sizes.py']) assert.doesNotMatch(f, pattern);
});

test('sql set (private files): 20 targets in three layers, on hubs that are not posted', { skip: !ready }, () => {
  const d = codeDomain('sql');
  const by = new Map(d.tasks.map((t) => [t.short, t]));
  const posted = d.tasks.filter((t) => t.posted);
  assert.equal(posted.length, 20);
  assert.deepEqual(posted.map((t) => Number(t.publicId.slice(1))).sort((a, b) => a - b), Array.from({ length: 20 }, (_, i) => i + 1));
  assert.deepEqual(Object.values(meta.layers).flat().sort(), Object.keys(meta.targets).sort());
  // A target's posted text stands on the definitions: it never names a hidden helper.
  const hidden = d.tasks.filter((t) => !t.posted).map((t) => t.short);
  for (const t of posted) {
    const prose = t.signature.split('\n').filter((l) => !l.trim().startsWith(`${t.short}(`)).join('\n');
    assert.deepEqual(hidden.filter((h) => new RegExp(`\\b${h}\\b`).test(prose)), [], `${t.short} names hidden helpers`);
  }
  // Each hub is hidden, and needed (through what it calls) by many targets.
  const need = (t: CodeTask) => closure(by, t.short);
  const counts = Object.fromEntries(meta.hubs.map((h) => [h, posted.filter((t) => need(t).has(h)).length]));
  for (const h of meta.hubs) assert.ok(by.has(h) && !by.get(h)!.posted, `${h} is a hidden helper`);
  assert.deepEqual(counts, { tokenize: 20, parse_expr: 15, eval_expr: 9, render_expr: 8, parse_select: 6, run_query: 3 });
  // Later layers rest on earlier ones: every expression target needs the tokenizer and the parser, every query
  // target the query parser.
  for (const s of meta.layers['2 expressions']) assert.ok(need(by.get(s)!).has('parse_expr'), s);
  for (const s of meta.layers['3 one-table queries']) assert.ok(need(by.get(s)!).has('parse_select'), s);
});

test('sql set (private files): no target fits in one function; the hubs are big, most last steps small', { skip: !ready }, () => {
  const d = codeDomain('sql');
  const by = new Map(d.tasks.map((t) => [t.short, t]));
  const size = (s: string) => codeSize(by.get(s)!.reference);
  for (const t of d.tasks.filter((x) => x.posted)) {
    const all = [...closure(by, t.short)].reduce((a, n) => a + size(n), size(t.short));
    // Written out in one body, the target and everything it rests on is several times the limit.
    assert.ok(all > 3 * meta.maxSize, `${t.short}: ${all} code tokens in all`);
  }
  for (const h of meta.hubs) assert.ok([...closure(by, h)].reduce((a, n) => a + size(n), size(h)) > 600, h);
  const own = d.tasks.filter((t) => t.posted).map((t) => size(t.short)).sort((a, b) => a - b);
  assert.ok(own[Math.floor(own.length / 2)] <= 50, `median last step ${own[Math.floor(own.length / 2)]} code tokens`);
});

test('sql set (private files): every reference function passes its hidden tests and its own examples', { skip: !ready || !sandbox, timeout: 300_000 }, async () => {
  const d = codeDomain('sql');
  for (const t of d.tasks) {
    const lib = library(d, [t.short]);
    if (t.posted) { const a = await d.checkAnswer(t, source(d, t.short), lib); assert.ok(a.ok, `${t.short}: ${a.errors[0]}`); 

      // What it uses for flow-back: the map's uses, with each tiny function the set folds (or a wrapper) replaced by
      // what it uses in turn.
      const task = (u: string) => d.tasks.find((x) => x.name === u)!;
      const resolve = (u: string): string[] => (codeSize(task(u).reference) < meta.foldUnder! || wraps(task(u).reference) ? task(u).uses.flatMap(resolve) : [u]);
      assert.deepEqual([...a.uses].sort(), [...new Set(t.uses.flatMap(resolve))].sort(), `${t.short}: what it uses`); }
    const w = await d.checkWritten(d.parseWritten(source(d, t.short))!, lib);
    assert.ok(w.ok, `${t.short}: its docstring examples: ${w.errors[0]}`);
  }
});

test('sql set (private files): with any hub it rests on stubbed out, a target fails its hidden tests', { skip: !ready || !sandbox, timeout: 600_000 }, async () => {
  const d = codeDomain('sql');
  const by = new Map(d.tasks.map((t) => [t.short, t]));
  const tests = JSON.parse(readFileSync('code/sql/tests.json', 'utf8')) as Record<string, [unknown[], { ok?: unknown; error?: string }][]>;
  for (const t of d.tasks.filter((x) => x.posted)) {
    const valued = tests[t.short].filter(([, want]) => !('error' in want)).length;
    for (const h of meta.hubs.filter((h) => closure(by, t.short).has(h))) {
      // The hub keeps its name and parameters, but does nothing: every call raises the error the rules use.
      const stub = `def ${h}${by.get(h)!.signature}\n    raise ValueError("stub")\n`;
      const lib = library(d, [t.short]).map((c) => (c.short === h ? { ...c, work: stub } : c));
      const r = await d.checkAnswer(t, source(d, t.short), lib);
      assert.equal(r.ok, false, `${t.short} passed with ${h} stubbed`);
      const failed = Number(/Failed (\d+) of/.exec(r.errors[0])?.[1]);
      // It fails at least 40% of the tests whose answer is a value (fold_constants keeps what it cannot work out, so many
      // of its answers survive a stubbed evaluator).
      assert.ok(failed >= 0.4 * valued, `${t.short} with ${h} stubbed failed only ${failed} of ${valued} tests with a value`);
    }
  }
});

function closure(by: Map<string, CodeTask>, short: string, seen = new Set<string>()): Set<string> {
  for (const u of by.get(short)!.uses) { const n = u.slice(u.indexOf('.') + 1); if (!seen.has(n)) { seen.add(n); closure(by, n, seen); } }
  return seen;
}
function source(d: ReturnType<typeof codeDomain>, short: string) { return d.referenceWork(d.tasks.find((t) => t.short === short)!, new Map()); }
function library(d: ReturnType<typeof codeDomain>, without: string[] = []): Citable[] {
  return d.tasks.filter((t) => !without.includes(t.short)).map((t) => ({ name: t.name, ns: t.ns, short: t.short, signature: t.signature, work: source(d, t.short) }));
}

// --- Flow-back in code runs (2026-12-09): uses from real calls, wrappers pass through, tiny functions fold, equal bounties.

test('uses for flow-back: named and called; a wrapper passes its share to what it wraps; tiny functions fold when set', () => {
  const fn = (name: string, body: string) => ({ name: `s.${name}`, ns: 's', short: name, signature: '(x)', work: `def ${name}(x):\n    """Doc."""\n${body}\n` });
  const hub = fn('hub', '    y = x * 2\n    z = y + 1\n    w = [z, y, x, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17]\n    return w');
  const tiny = fn('tiny', '    return x + 1');
  const wrapper = fn('wrap', '    return hub(x)');
  const shuffled = fn('wrap2', '    return pair(b=x, a=1)');
  const pair = fn('pair', '    q = [a, b, a, b, a, b, a, b, a, b, a, b, a, b, a, b, a, b, a, b, a, b, a, b, a, b, a, b, a, b, 1, 2]\n    return q');
  const lib = [hub, tiny, wrapper, shuffled, pair];
  const all = new Set(lib.map((c) => c.short));
  // Named in dead code and never called: not a use.
  assert.deepEqual(usesOf('def t(x):\n    if False:\n        return hub(x)\n    return tiny(x)\n', lib, new Set(['tiny'])), ['s.tiny']);
  assert.deepEqual(usesOf('def t(x):\n    return hub(x)\n', lib, all), ['s.hub']);
  // A wrapper (renamed, or with its arguments moved) takes no share: its user uses what it wraps.
  assert.deepEqual(usesOf('def t(x):\n    return wrap(x) + 1\n', lib, all), ['s.hub']);
  assert.deepEqual(usesOf('def t(x):\n    return wrap2(x)\n', lib, all), ['s.pair']);
  // A body that does more than hand on its arguments is not a wrapper.
  assert.equal(wraps('    return hub(x + 1)'), null);
  assert.equal(wraps('    y = hub(x)\n    return y'), null);
  assert.equal(wraps('    return hub(x, "a", k=y)  # same'), 'hub');
  // Tiny functions count unless the set folds them; folded, their share goes to the other functions used.
  assert.deepEqual(usesOf('def t(x):\n    return hub(tiny(x))\n', lib, all).sort(), ['s.hub', 's.tiny']);
  assert.deepEqual(usesOf('def t(x):\n    return hub(tiny(x))\n', lib, all, 30), ['s.hub']);
  assert.deepEqual(usesOf('def t(x):\n    return tiny(x)\n', lib, all, 30), []);
});

test('uses for flow-back in the sandbox: dead code naming a library function earns it nothing; a wrapper passes through', { skip: !sandbox }, async () => {
  const d = codeDomain('tiny');
  const lib = library(d, ['evaluate']);
  const t = d.tasks.find((x) => x.short === 'evaluate')!;
  const dead = 'def evaluate(s: str, env: dict) -> int:\n    if len(s) < 0:\n        fold_constants(None)\n    return eval_tree(parse(tokenize(s)), env)\n';
  const a = await d.checkAnswer(t, dead, lib);
  assert.ok(a.ok, a.errors[0]);
  assert.deepEqual([...a.uses].sort(), ['tiny.eval_tree', 'tiny.parse', 'tiny.tokenize']);
  // Another lab's wrapper of parse: the target that calls it uses parse.
  const wrap = { name: 'tiny.parse_all', ns: 'tiny', short: 'parse_all', signature: '(tokens: list) -> list:', work: 'def parse_all(tokens: list) -> list:\n    """Parse."""\n    return parse(tokens)\n' };
  const b = await d.checkAnswer(t, 'def evaluate(s: str, env: dict) -> int:\n    return eval_tree(parse_all(tokenize(s)), env)\n', [...lib, wrap]);
  assert.ok(b.ok, b.errors[0]);
  assert.deepEqual([...b.uses].sort(), ['tiny.eval_tree', 'tiny.parse', 'tiny.tokenize']);
});

test('equal bounties: a set may pay every target the same (sql: 100); others pay 4 · 2^(depth − 1)', { skip: !ready }, async () => {
  const { Community } = await import('../src/lean/community.ts');
  const opts = { rules: 'oso' as const, agents: ['a'], budget: 1, rounds: 9, repairs: 0, alpha: 0.2, mint: 0, effort: 'low' as const, knowledge: 'off' as const, domain: 'code' };
  const sql = new Community({ ...opts, problems: 'sql' as never });
  assert.deepEqual([...new Set(sql.targets.map((t) => sql.bounty(t)))], [100]);
  assert.equal(meta.bounty, 100);
  assert.equal(meta.foldUnder, 30);
  const tiny = new Community({ ...opts, problems: 'tiny' as never });
  assert.deepEqual(tiny.targets.map((t) => tiny.bounty(t)), tiny.targets.map((t) => 4 * 2 ** (t.depth - 1)));
  assert.ok(new Set(tiny.targets.map((t) => tiny.bounty(t))).size > 1);
});

// --- The bigger sizes (2026-12-10): sql40 (layers 1-5) and sql70 (layers 1-8). Sizes nest, with the same target ids.

const SIZES: [string, string, number, Record<string, number>][] = [
  ['sql40', 'sql', 40, { tokenize: 39, parse_expr: 34, eval_expr: 22, render_expr: 22, parse_select: 15, run_query: 9, eval_group: 10, parse_grouped: 14, run_grouped: 9, parse_statement: 9, apply_statement: 6 }],
  ['sql70', 'sql40', 70, { tokenize: 65, parse_expr: 59, eval_expr: 42, render_expr: 43, parse_select: 28, run_query: 21, eval_group: 25, parse_grouped: 25, run_grouped: 20, parse_statement: 20, apply_statement: 17, parse_join_select: 18, join_rows: 19, run_join_select: 15, expand_subqueries: 12, run_tokens: 11, run_session_state: 4 }],
];
for (const [set, below, count, hubCounts] of SIZES) {
  const has = existsSync(`code/${set}/reference.py`) && existsSync(`code/${set}/tests.json`) && existsSync(`code/${below}/reference.py`);
  const m = JSON.parse(readFileSync(`code/${set}/set.json`, 'utf8')) as typeof meta;

  test(`${set}: the same reward rules as sql, and the size below is part of it with the same ids and text`, () => {
    const lower = JSON.parse(readFileSync(`code/${below}/set.json`, 'utf8')) as typeof meta & { definitions: string[] };
    assert.deepEqual([m.maxSize, m.bounty, m.foldUnder], [200, 100, 30]);
    assert.equal(Object.keys(m.targets).length, count);
    for (const [name, id] of Object.entries(lower.targets)) assert.equal(m.targets[name], id, `${name} keeps its id`);
    assert.deepEqual((m as unknown as { definitions: string[] }).definitions.slice(0, lower.definitions.length), lower.definitions);
    assert.deepEqual(m.hubs.slice(0, lower.hubs.length), lower.hubs);
  });

  test(`${set} (private files): the size below is in it unchanged, function for function and test for test`, { skip: !has }, () => {
    const d = codeDomain(set), lower = codeDomain(below);
    for (const t of lower.tasks) { const u = d.tasks.find((x) => x.short === t.short)!; assert.deepEqual([u.signature, u.reference, u.publicId.replace(/^H-.*/, 'H'), u.depth], [t.signature, t.reference, t.publicId.replace(/^H-.*/, 'H'), t.depth], t.short); }
    const tests = JSON.parse(readFileSync(`code/${set}/tests.json`, 'utf8')), lowerTests = JSON.parse(readFileSync(`code/${below}/tests.json`, 'utf8'));
    for (const name of Object.keys(lowerTests)) assert.deepEqual(tests[name], lowerTests[name], `${name}: same hidden tests`);
  });

  test(`${set} (private files): ${count} targets on hidden hubs; no posted text names a hidden helper`, { skip: !has }, () => {
    const d = codeDomain(set);
    const by = new Map(d.tasks.map((t) => [t.short, t]));
    const posted = d.tasks.filter((t) => t.posted);
    assert.deepEqual(posted.map((t) => Number(t.publicId.slice(1))).sort((a, b) => a - b), Array.from({ length: count }, (_, i) => i + 1));
    assert.deepEqual(Object.values(m.layers).flat().sort(), Object.keys(m.targets).sort());
    const hidden = d.tasks.filter((t) => !t.posted).map((t) => t.short);
    for (const t of posted) {
      const prose = t.signature.split('\n').filter((l) => !l.trim().startsWith(`${t.short}(`)).join('\n');
      assert.deepEqual(hidden.filter((h) => new RegExp(`\\b${h}\\b`).test(prose)), [], `${t.short} names hidden helpers`);
    }
    for (const h of m.hubs) assert.ok(by.has(h) && !by.get(h)!.posted, `${h} is a hidden helper`);
    assert.deepEqual(Object.fromEntries(m.hubs.map((h) => [h, posted.filter((t) => closure(by, t.short).has(h)).length])), hubCounts);
    // Every new hub is big; all but a few side targets (CSV reading, an index) rest on several times the size limit.
    const size = (s: string) => codeSize(by.get(s)!.reference);
    const all = (s: string) => [...closure(by, s)].reduce((a, n) => a + size(n), size(s));
    for (const h of m.hubs) assert.ok(all(h) > 600, `${h}: ${all(h)}`);
    const small = posted.filter((t) => all(t.short) <= 3 * m.maxSize).map((t) => t.short).sort();
    assert.deepEqual(small, set === 'sql40' ? ['dump_table'] : ['csv_rows', 'dump_table', 'index_find', 'load_csv', 'make_index']);
  });

  test(`${set} (private files): every reference function passes its hidden tests and its own examples`, { skip: !has || !sandbox, timeout: 900_000 }, async () => {
    const d = codeDomain(set), lower = new Set(codeDomain(below).tasks.map((t) => t.short));
    // The size below is checked by its own test: here the new layers.
    for (const t of d.tasks.filter((x) => !lower.has(x.short))) {
      const lib = library(d, [t.short]);
      if (t.posted) { const a = await d.checkAnswer(t, source(d, t.short), lib); assert.ok(a.ok, `${t.short}: ${a.errors[0]}`); }
      const w = await d.checkWritten(d.parseWritten(source(d, t.short))!, lib);
      assert.ok(w.ok, `${t.short}: its docstring examples: ${w.errors[0]}`);
    }
  });

  test(`${set} (private files): with any hub it rests on stubbed out, a new target fails its hidden tests`, { skip: !has || !sandbox, timeout: 1_800_000 }, async () => {
    const d = codeDomain(set), lower = new Set(codeDomain(below).tasks.map((t) => t.short));
    const by = new Map(d.tasks.map((t) => [t.short, t]));
    const tests = JSON.parse(readFileSync(`code/${set}/tests.json`, 'utf8')) as Record<string, [unknown[], { ok?: unknown; error?: string }][]>;
    const unused: string[] = [];
    for (const t of d.tasks.filter((x) => x.posted && !lower.has(x.short))) {
      const hubs = m.hubs.filter((h) => closure(by, t.short).has(h));
      let failed = 0;
      for (const h of hubs) {
        const stub = `def ${h}${by.get(h)!.signature}\n    raise ValueError("stub")\n`;
        const lib = library(d, [t.short]).map((c) => (c.short === h ? { ...c, work: stub } : c));
        const r = await d.checkAnswer(t, source(d, t.short), lib);
        if (r.ok) unused.push(`${t.short}/${h}`); else failed++;
      }
      // Every target that rests on hubs fails without at least one of them.
      assert.ok(failed > 0 || !hubs.length, `${t.short} passes with each of its hubs stubbed`);
      void tests;
    }
    // The map counts a hub for a target when any function on the way names it, also on a path the target's own
    // inputs never take (the printer, which names select items, under a statement that is not a query). Those pairs:
    console.log(`${set}: ${unused.length} target/hub pairs pass with the hub stubbed: ${unused.join(' ')}`);
    assert.ok(unused.length <= (set === 'sql40' ? 12 : 60), `${unused.length} pairs`);
  });
}

test('size for flow-back: a whole function is measured by its body, without its def line and docstring', () => {
  const d = codeDomain('tiny');
  const body = '    return a + b';
  const whole = `def add(a: int, b: int) -> int:\n    """Adds two numbers, with a long text here that must not count: one two three four five six.\n\n    add(1, 2) == 3\n    """\n${body}\n`;
  assert.equal(d.size(whole), codeSize(body));
  assert.equal(d.size(body), codeSize(body));
  assert.equal(d.size(whole), 4);
});

// --- Review fixes (2026-12-10): publishing follows what code needs to run, not the reward list; and smaller points.

test('publishing follows what the code needs: a private wrapper under a solved target goes public with it (traditional)', { skip: !sandbox }, async () => {
  const { Community } = await import('../src/lean/community.ts');
  const com = new Community({ rules: 'traditional', agents: ['a', 'b'], budget: 1, rounds: 9, repairs: 0, alpha: 1, mint: 0, effort: 'low', knowledge: 'off', domain: 'code', problems: 'tiny' as never });
  const d = codeDomain('tiny');
  const add = async (author: number, code: string, target?: string) => {
    const lib = com.checkLibrary(author);
    const r = target ? await d.checkAnswer(d.tasks.find((t) => t.publicId === target)!, code, lib) : await d.checkWritten(d.parseWritten(code)!, lib);
    assert.ok(r.ok, r.errors[0]);
    const e = { name: target ? `target_${target}` : d.parseWritten(code)!.name, ns: 'tiny', signature: d.parseWritten(code)!.signature, author, public: false, round: 1, uses: r.uses, needs: r.needs, work: r.keep, ...(target ? { target } : {}) };
    com.library.push(e as never);
    return e;
  };
  // Lab 1 keeps everything private: the reference helpers, its own evaluator, a wrapper around it.
  for (const short of ['skip_spaces', 'read_number', 'read_name', 'tokenize', 'precedence', 'expect', 'parse_expr', 'parse', 'apply_op', 'eval_tree']) await add(0, source(d, short));
  await add(0, 'def helper(s: str, env: dict) -> int:\n    """The value of s.\n\n    helper("1 + 2", {}) == 3\n    helper("x", {"x": 4}) == 4\n    """\n    return eval_tree(parse(tokenize(s)), env)\n');
  const wrap = await add(0, 'def wrap(s: str, env: dict) -> int:\n    """The value of s.\n\n    wrap("1 + 2", {}) == 3\n    wrap("x", {"x": 4}) == 4\n    """\n    return helper(s, env)\n');
  const target = await add(0, 'def evaluate(s: str, env: dict) -> int:\n    return wrap(s, env) + 0\n', 'T4');
  // The reward list passes through the wrapper; the list of what it needs to run names the wrapper.
  assert.deepEqual(target.uses, ['tiny.helper']);
  assert.deepEqual(target.needs, ['tiny.wrap']);
  assert.deepEqual(com.checkLibrary(1).map((c) => c.short), [], 'nothing is public yet');
  com.publishBundle(target as never, 1);
  assert.ok((wrap as { public: boolean }).public, 'the wrapper is published with the target');
  assert.ok(com.library.every((e) => e.public), 'and everything under it');
  // Another lab can now call the target: nothing it rests on is missing.
  const other = await d.checkWritten(d.parseWritten('def twice(s: str) -> int:\n    """Twice the value of s.\n\n    twice("1 + 2") == 6\n    twice("5") == 10\n    """\n    return 2 * target_T4(s, {})\n')!, com.checkLibrary(1));
  assert.ok(other.ok, other.errors[0]);
  // The replay of who could cite what (citable) follows the same list.
  const { citable } = await import('../src/lean/community.ts');
  const acts = [{ agent: 0, ok: true, entry: 'helper', uses: [] }, { agent: 0, ok: true, entry: 'wrap', uses: ['tiny.helper'], needs: ['tiny.helper'] }, { agent: 0, ok: true, kind: 'target', entry: 'target_T4', uses: ['tiny.helper'], needs: ['tiny.wrap'] }];
  assert.ok(citable(acts as never, { rules: 'traditional', agents: ['a', 'b'] })[1].includes('wrap'));
});

test('uses need the call to come from the function itself: a name in dead code earns nothing even if others call it', { skip: !sandbox }, async () => {
  const d = codeDomain('tiny');
  const t = d.tasks.find((x) => x.short === 'evaluate')!;
  // read_number runs during the tests (tokenize calls it), but evaluate names it only in dead code.
  const a = await d.checkAnswer(t, 'def evaluate(s: str, env: dict) -> int:\n    if len(s) < 0:\n        read_number(s, 0)\n    return eval_tree(parse(tokenize(s)), env)\n', library(d, ['evaluate']));
  assert.ok(a.ok, a.errors[0]);
  assert.deepEqual([...a.uses].sort(), ['tiny.eval_tree', 'tiny.parse', 'tiny.tokenize']);
  // What it needs to run still lists every name in its code.
  assert.deepEqual([...a.needs!].sort(), ['tiny.eval_tree', 'tiny.parse', 'tiny.read_number', 'tiny.tokenize']);
  // A function handed on (not called here) counts when it ran.
  const lib = [{ name: 's.hub', ns: 's', short: 'hub', signature: '(x)', work: 'def hub(x):\n    return x\n' }, { name: 's.each', ns: 's', short: 'each', signature: '(f, xs)', work: 'def each(f, xs):\n    return [f(x) for x in xs]\n' }];
  assert.deepEqual(usesOf('def t(xs):\n    return each(hub, xs)\n', lib, new Set(['hub', 'each']), undefined, new Set(['t>each', 'each>hub'])).sort(), ['s.each', 's.hub']);
  assert.deepEqual(usesOf('def t(xs):\n    if False:\n        hub(1)\n    return each(len, xs)\n', lib, new Set(['hub', 'each']), undefined, new Set(['t>each', 'u>hub'])), ['s.each']);
});

test('small points: a wrapper with a trailing comma, a # inside a string, name repair in code, the value of a run', async () => {
  assert.equal(wraps('    return helper(x,)'), 'helper');
  assert.equal(wraps('    return helper(x, y , )  # same'), 'helper');
  assert.equal(codeSize('    return "a # b" + x  # note'), codeSize('    return "a # b" + x'));
  assert.equal(codeSize('    return "a # b" + x'), 8);
  assert.equal(wraps('    return helper("#", x)'), 'helper');
  // Name repair: Python code gets the bare name, Lean the namespaced one.
  const { resolutions } = await import('../src/lean/lookup.ts');
  const known = [{ name: 'OSO.tokenize_aux', statement: '(s)', own: false }];
  const errors = ["Not run: the code does not load: NameError: name 'Tokenize_aux' is not defined."];
  assert.equal(resolutions('    return Tokenize_aux(s)', errors, known, 3, codeDomain('tiny').citeName)[0].code, '    return tokenize_aux(s)');
  assert.equal(resolutions('    return Tokenize_aux(s)', errors, known)[0].code, '    return OSO.tokenize_aux(s)');
  // A run's value uses the same bounty rule as its payouts.
  const { bountyOf } = await import('../src/lean/community.ts');
  assert.equal(bountyOf({ bounty: 100 }, { depth: 11 }), 100);
  assert.equal(bountyOf({}, { depth: 3 }), 16);
});

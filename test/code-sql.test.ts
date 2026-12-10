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
import { codeDomain, codeSize, usesOf, wraps } from '../src/code/domain.ts';
import type { Citable } from '../src/domain.ts';
import type { CodeTask } from '../src/code/domain.ts';

const sandbox = existsSync('/usr/bin/sandbox-exec');
const ready = existsSync('code/sql/reference.py') && existsSync('code/sql/tests.json');
const meta = JSON.parse(readFileSync('code/sql/set.json', 'utf8')) as { maxSize: number; bounty?: number; foldUnder?: number; hubs: string[]; layers: Record<string, string[]>; targets: Record<string, string> };

test('sql set: private files are git-ignored and named in the CI check', () => {
  const ignored = readFileSync('.gitignore', 'utf8');
  for (const f of ['code/sql/reference.py', 'code/sql/tests.json']) assert.match(ignored, new RegExp(`^${f.replace('.', '\\.')}$`, 'm'), `${f} must be git-ignored`);
  assert.match(readFileSync('.github/workflows/ci.yml', 'utf8'), /code\/sql\/reference\\\.py/);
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

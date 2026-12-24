// The trio set (code/trio): three small tools that share nothing (formulas, patterns, templates), each with one
// hard hidden part, its parser, under one thin posted target (notes on the design: code/README.md). Made so that a
// run gives three separate measures of getting past a hard part, not one (docs/ai-agent-results.md, 4ap and 4aq).
// Its reference and hidden tests are private (git-ignored), so most of these tests run only where those files are,
// on a maintainer's Mac; elsewhere (CI) they are skipped.
//
// What they prove: the map is as designed (40 targets: 4 starters and 12 a tool; the three tools share no function;
// each tool's first target is a thin wrapper on its parser and every other target of the tool rests on that parser;
// no posted text names a hidden helper), every reference function passes its hidden tests and its own examples, and
// a target fails its hidden tests when a hub it rests on is replaced by a stub.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { codeDomain, codeSandbox, codeSize, wraps } from '../src/code/domain.ts';
import type { Citable } from '../src/domain.ts';
import type { CodeTask } from '../src/code/domain.ts';

const sandbox = codeSandbox() !== 'none';
const ready = existsSync('code/trio/reference.py') && existsSync('code/trio/tests.json');
const meta = JSON.parse(readFileSync('code/trio/set.json', 'utf8')) as { maxSize: number; bounty: number; foldUnder: number; hubs: string[]; layers: Record<string, string[]>; targets: Record<string, string> };
const TOOLS = { '2 formulas': ['parse_formula', 'calc_expr', 'normalize_formula'], '3 patterns': ['parse_pattern', 'pat_alt', 'class_chars'], '4 templates': ['parse_template', 'tpl_block', 'template_text'] } as const;
// How many of the 40 targets rest on each hub (through what they call), as built on 2026-12-24.
const HUB_COUNTS: Record<string, number> = { calc_tokens: 13, calc_expr: 12, calc_eval: 6, calc_render: 2, pat_class: 13, pat_alt: 12, pat_ends: 7, pat_spans: 4, tpl_split: 13, tpl_cond: 12, tpl_block: 12, tpl_render: 4, tpl_reach: 2 };

test('trio set: private files are git-ignored and refused by CI; the public files are not', () => {
  const ignored = readFileSync('.gitignore', 'utf8');
  for (const f of ['code/trio/reference.py', 'code/trio/tests.json']) assert.match(ignored, new RegExp(`^${f.replace('.', '\\.')}$`, 'm'), `${f} must be git-ignored`);
  const pattern = new RegExp(/grep -E '([^']+)'/.exec(readFileSync('.github/workflows/ci.yml', 'utf8'))![1]);
  for (const f of ['code/trio/reference.py', 'code/trio/tests.json']) assert.match(f, pattern, `${f} must be refused by CI`);
  for (const f of ['code/trio/set.json', 'code/trio/make_tests.py']) assert.doesNotMatch(f, pattern);
});

test('trio set: the same reward rules as the sql sets; 40 targets, 4 starters and 12 a tool, ids in order', () => {
  assert.deepEqual([meta.maxSize, meta.bounty, meta.foldUnder], [200, 100, 30]);
  const names = Object.values(meta.layers).flat();
  assert.equal(names.length, 40);
  assert.deepEqual(Object.values(meta.layers).map((l) => l.length), [4, 12, 12, 12]);
  assert.deepEqual(names, Object.keys(meta.targets));
  assert.deepEqual(Object.values(meta.targets), names.map((_, k) => `T${k + 1}`));
  // The thin target on each parser is its tool's first: T5, T17, T29 (the bottlenecks a run config names).
  assert.deepEqual(Object.keys(TOOLS).map((l) => meta.targets[TOOLS[l as keyof typeof TOOLS][0]]), ['T5', 'T17', 'T29']);
  assert.deepEqual(Object.keys(HUB_COUNTS), meta.hubs);
});

test('trio set (private files): three tools that share nothing, each past one parser; no posted text names a hidden helper', { skip: !ready }, () => {
  const d = codeDomain('trio');
  const by = new Map(d.tasks.map((t) => [t.short, t]));
  const posted = d.tasks.filter((t) => t.posted);
  assert.equal(posted.length, 40);
  const hidden = d.tasks.filter((t) => !t.posted).map((t) => t.short);
  for (const t of posted) {
    const prose = t.signature.split('\n').filter((l) => !l.trim().startsWith(`${t.short}(`)).join('\n');
    assert.deepEqual(hidden.filter((h) => new RegExp(`\\b${h}\\b`).test(prose)), [], `${t.short} names hidden helpers`);
  }
  for (const h of meta.hubs) assert.ok(by.has(h) && !by.get(h)!.posted, `${h} is a hidden helper`);
  assert.deepEqual(Object.fromEntries(meta.hubs.map((h) => [h, posted.filter((t) => closure(by, t.short).has(h)).length])), HUB_COUNTS);
  // No target rests on another posted target.
  for (const t of posted) assert.deepEqual([...closure(by, t.short)].filter((n) => by.get(n)!.posted), [], t.short);
  // Each tool: everything its targets rest on, with the targets; no function is in two tools.
  const own = Object.entries(TOOLS).map(([layer, [gate, parser, starter]]) => {
    const names = [...meta.layers[layer], starter];
    for (const n of meta.layers[layer]) assert.ok(n === gate || closure(by, n).has(parser), `${n} rests on ${parser}`);
    // The gate only hands its work on: it stands for its parser.
    assert.ok(wraps(by.get(gate)!.reference) !== null, `${gate} is a thin wrapper`);
    assert.ok(closure(by, gate).has(parser));
    assert.ok(!closure(by, starter).has(parser), `${starter} is a starter: it does not need the parser`);
    return new Set(names.flatMap((n) => [n, ...closure(by, n)]));
  });
  for (let a = 0; a < 3; a++) for (let b = a + 1; b < 3; b++) assert.deepEqual([...own[a]].filter((n) => own[b].has(n)), [], `tools ${a + 1} and ${b + 1} share functions`);
  // No tool target fits in one function: each with what it rests on is over 1,000 code tokens.
  const size = (s: string) => codeSize(by.get(s)!.reference);
  const all = (s: string) => [...closure(by, s)].reduce((x, n) => x + size(n), size(s));
  for (const layer of Object.keys(TOOLS)) for (const n of meta.layers[layer]) assert.ok(all(n) > 1000, `${n}: ${all(n)} code tokens in all`);
});

test('trio set (private files): every reference function passes its hidden tests and its own examples', { skip: !ready || !sandbox, timeout: 1_800_000 }, async () => {
  const d = codeDomain('trio');
  for (const t of d.tasks) {
    const lib = library(d, [t.short]);
    if (t.posted) { const a = await d.checkAnswer(t, source(d, t.short), lib); assert.ok(a.ok, `${t.short}: ${a.errors[0]}`); }
    const w = await d.checkWritten(d.parseWritten(source(d, t.short))!, lib);
    assert.ok(w.ok, `${t.short}: its docstring examples: ${w.errors[0]}`);
  }
});

test('trio set (private files): with a hub it rests on stubbed out, a target fails its hidden tests', { skip: !ready || !sandbox, timeout: 3_600_000 }, async () => {
  const d = codeDomain('trio');
  const by = new Map(d.tasks.map((t) => [t.short, t]));
  for (const t of d.tasks.filter((x) => x.posted)) {
    for (const h of meta.hubs.filter((x) => closure(by, t.short).has(x))) {
      const stub = `def ${h}${by.get(h)!.signature}\n    raise ValueError("stub")\n`;
      const lib = library(d, [t.short]).map((c) => (c.short === h ? { ...c, work: stub } : c));
      const r = await d.checkAnswer(t, source(d, t.short), lib);
      assert.ok(!r.ok, `${t.short} passes with ${h} stubbed`);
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

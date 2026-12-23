// The sheet set (code/sheet): a spreadsheet engine in ten layers, a harder coding set than sql70 (notes on the design:
// code/README.md). Its reference and hidden tests are private (git-ignored), so most of these tests run only where
// those files are, on a maintainer's Mac; elsewhere (CI) they are skipped.
//
// What they prove: the map is as designed (97 targets in ten layers on hidden hubs, no posted text names a hidden
// helper, no target fits in one function), every reference function passes its hidden tests and its own examples,
// and a target fails its hidden tests when a hub it rests on is replaced by a stub.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { codeDomain, codeSandbox, codeSize } from '../src/code/domain.ts';
import type { Citable } from '../src/domain.ts';
import type { CodeTask } from '../src/code/domain.ts';

const sandbox = codeSandbox() !== 'none';
const ready = existsSync('code/sheet/reference.py') && existsSync('code/sheet/tests.json');
const meta = JSON.parse(readFileSync('code/sheet/set.json', 'utf8')) as { maxSize: number; bounty: number; foldUnder: number; hubs: string[]; layers: Record<string, string[]>; targets: Record<string, string>; definitions: string[] };

// How many of the 97 targets rest on each hub (through what they call), as built on 2026-12-22.
const HUB_COUNTS: Record<string, number> = { tokenize: 93, parse_formula: 83, render_with: 56, eval_tree: 41, basic_call: 34, book_values: 27, book_deps: 40, copy_entry: 8, change_lines: 8, full_call: 13 };

test('sheet set: private files are git-ignored and refused by CI; the public files are not', () => {
  const ignored = readFileSync('.gitignore', 'utf8');
  for (const f of ['code/sheet/reference.py', 'code/sheet/tests.json']) assert.match(ignored, new RegExp(`^${f.replace('.', '\\.')}$`, 'm'), `${f} must be git-ignored`);
  const pattern = new RegExp(/grep -E '([^']+)'/.exec(readFileSync('.github/workflows/ci.yml', 'utf8'))![1]);
  for (const f of ['code/sheet/reference.py', 'code/sheet/tests.json']) assert.match(f, pattern, `${f} must be refused by CI`);
  for (const f of ['code/sheet/set.json', 'code/sheet/make_tests.py']) assert.doesNotMatch(f, pattern);
});

test('sheet set: the same reward rules as the sql sets; 97 targets in ten layers, ids in order', () => {
  assert.deepEqual([meta.maxSize, meta.bounty, meta.foldUnder], [200, 100, 30]);
  const names = Object.values(meta.layers).flat();
  assert.equal(Object.keys(meta.layers).length, 10);
  assert.equal(names.length, 97);
  assert.deepEqual(names, Object.keys(meta.targets));
  assert.deepEqual(Object.values(meta.targets), names.map((_, k) => `T${k + 1}`));
  assert.deepEqual(Object.keys(HUB_COUNTS), meta.hubs);
});

test('sheet set (private files): targets on hidden hubs; no posted text names a hidden helper; none fits in one function', { skip: !ready }, () => {
  const d = codeDomain('sheet');
  const by = new Map(d.tasks.map((t) => [t.short, t]));
  const posted = d.tasks.filter((t) => t.posted);
  assert.equal(posted.length, 97);
  const hidden = d.tasks.filter((t) => !t.posted).map((t) => t.short);
  for (const t of posted) {
    const prose = t.signature.split('\n').filter((l) => !l.trim().startsWith(`${t.short}(`)).join('\n');
    assert.deepEqual(hidden.filter((h) => new RegExp(`\\b${h}\\b`).test(prose)), [], `${t.short} names hidden helpers`);
  }
  for (const h of meta.hubs) assert.ok(by.has(h) && !by.get(h)!.posted, `${h} is a hidden helper`);
  assert.deepEqual(Object.fromEntries(meta.hubs.map((h) => [h, posted.filter((t) => closure(by, t.short).has(h)).length])), HUB_COUNTS);
  // No target rests on another posted target: each is a last step on hidden parts.
  for (const t of posted) assert.deepEqual([...closure(by, t.short)].filter((n) => by.get(n)!.posted), [], t.short);
  const size = (s: string) => codeSize(by.get(s)!.reference);
  const all = (s: string) => [...closure(by, s)].reduce((a, n) => a + size(n), size(s));
  for (const t of posted) assert.ok(all(t.short) > 3 * meta.maxSize, `${t.short}: ${all(t.short)} code tokens in all`);
  const own = posted.map((t) => size(t.short)).sort((a, b) => a - b);
  assert.ok(own[Math.floor(own.length / 2)] <= 50, `median last step ${own[Math.floor(own.length / 2)]} code tokens`);
  // Deeper than sql70 (whose calls reach 13 deep).
  assert.ok(Math.max(...d.tasks.map((t) => t.depth)) >= 15);
});

test('sheet set (private files): every reference function passes its hidden tests and its own examples', { skip: !ready || !sandbox, timeout: 1_800_000 }, async () => {
  const d = codeDomain('sheet');
  for (const t of d.tasks) {
    const lib = library(d, [t.short]);
    if (t.posted) { const a = await d.checkAnswer(t, source(d, t.short), lib); assert.ok(a.ok, `${t.short}: ${a.errors[0]}`); }
    const w = await d.checkWritten(d.parseWritten(source(d, t.short))!, lib);
    assert.ok(w.ok, `${t.short}: its docstring examples: ${w.errors[0]}`);
  }
});

test('sheet set (private files): with a hub it rests on stubbed out, a target fails its hidden tests', { skip: !ready || !sandbox, timeout: 3_600_000 }, async () => {
  const d = codeDomain('sheet');
  const by = new Map(d.tasks.map((t) => [t.short, t]));
  const unused: string[] = [];
  for (const t of d.tasks.filter((x) => x.posted)) {
    const hubs = meta.hubs.filter((h) => closure(by, t.short).has(h));
    let failed = 0;
    for (const h of hubs) {
      const stub = `def ${h}${by.get(h)!.signature}\n    raise ValueError("stub")\n`;
      const lib = library(d, [t.short]).map((c) => (c.short === h ? { ...c, work: stub } : c));
      const r = await d.checkAnswer(t, source(d, t.short), lib);
      if (r.ok) unused.push(`${t.short}/${h}`); else failed++;
    }
    assert.ok(failed > 0 || !hubs.length, `${t.short} passes with each of its hubs stubbed`);
  }
  // The map counts a hub for a target when any function on the way names it, also on a path the target's own inputs
  // never take (mostly render_with, used only to show error texts, and the evaluator in table targets whose rows hold no formulas). Those pairs are few:
  console.log(`sheet: ${unused.length} target/hub pairs pass with the hub stubbed: ${unused.join(' ')}`);
  assert.ok(unused.length <= 45, `${unused.length} pairs`);
});

function closure(by: Map<string, CodeTask>, short: string, seen = new Set<string>()): Set<string> {
  for (const u of by.get(short)!.uses) { const n = u.slice(u.indexOf('.') + 1); if (!seen.has(n)) { seen.add(n); closure(by, n, seen); } }
  return seen;
}
function source(d: ReturnType<typeof codeDomain>, short: string) { return d.referenceWork(d.tasks.find((t) => t.short === short)!, new Map()); }
function library(d: ReturnType<typeof codeDomain>, without: string[] = []): Citable[] {
  return d.tasks.filter((t) => !without.includes(t.short)).map((t) => ({ name: t.name, ns: t.ns, short: t.short, signature: t.signature, work: source(d, t.short) }));
}

// code/runner.py on its own, with code written here (trusted, so run without the sandbox; the sandboxed path is in
// code.test.ts): errors carry their message, a call to a name defined nowhere is refused before running, and a call
// made from a nested def counts as the enclosing function's.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { sameOutcome, usesOf } from '../src/code/domain.ts';
import { unknownNames } from '../src/lean/lookup.ts';

type Result = { refused?: string[]; results?: ({ ok: unknown } | { error: string })[]; examples?: [string, boolean][]; called?: string[]; edges?: [string, string][] };
const run = (source: string, fn: string, cases: unknown[][] = [], examples = false): Result => {
  const r = spawnSync('python3', ['-I', 'code/runner.py'], { input: JSON.stringify({ source, function: fn, cases, examples }), encoding: 'utf8' });
  assert.equal(r.status, 0, r.stderr);
  return JSON.parse(r.stdout);
};

test('runner: an error carries its message, and a test that expects an error matches on the type only', () => {
  // The function under test is fine; a library function it calls names something that is not there.
  const r = run('def lib(x):\n    return missing(x)\n\ndef f(x):\n    if x < 0:\n        raise ValueError("negative " + str(x))\n    return lib(x)\n', 'f', [[1], [-2]]);
  assert.deepEqual(r.results, [{ error: "NameError: name 'missing' is not defined" }, { error: 'ValueError: negative -2' }]);
  // What lookup reads from the harness's feedback line.
  assert.deepEqual(unknownNames([`f(1) raised ${(r.results![0] as { error: string }).error}, but it should return a value`]), ['missing']);
  assert.ok(sameOutcome({ error: 'ValueError: negative -2' }, { error: 'ValueError' }));
  assert.ok(!sameOutcome({ error: 'KeyError: 3' }, { error: 'ValueError' }));
  assert.ok(!sameOutcome({ error: 'ValueError' }, { ok: 1 }));
  assert.ok(sameOutcome({ ok: [1, 2] }, { ok: [1, 2] }));
  // An error with no message is the type alone.
  assert.deepEqual(run('def f(x):\n    raise KeyError()\n', 'f', [[1]]).results, [{ error: 'KeyError' }]);
});

test('runner: a function that calls a name defined nowhere is refused before it runs, naming it', () => {
  const r = run('def h(x):\n    return x\n\ndef f(x):\n    """f(1) == 1\n    f(2) == 2\n    """\n    if x > 5:\n        return parse_or(x)\n    return h(x)\n', 'f', [], true);
  assert.deepEqual(r.refused, ["f calls parse_or, but name 'parse_or' is not defined: it is not in the library, not a Python built-in, and not defined in the function"]);
  assert.deepEqual(unknownNames(r.refused!), ['parse_or']);
  // Names bound in the function, the module's functions, and built-ins are all fine.
  const ok = run([
    'LIMIT = 3', '', 'def h(x):', '    return x', '',
    'def f(x, step=None, *more, **opts):',
    '    def inner(y):', '        return h(y)',
    '    add = lambda a: a + 1',
    '    for g in (h, inner):', '        x = g(x)',
    '    try:', '        x = int(str(x))', '    except ValueError as err:', '        x = 0',
    '    if step:', '        x = step(x)',
    '    return add(inner(x)) + len([k for k in range(LIMIT)])', '',
  ].join('\n'), 'f', [[1]]);
  assert.equal(ok.refused, undefined);
  assert.deepEqual(ok.results, [{ ok: 5 }]);
});

test('runner: a call made from a nested def counts as the enclosing function\'s, so it is credited', () => {
  const library = [{ name: 'OSO.h', ns: 'OSO', short: 'h', signature: '(x)', work: 'def h(x):\n    """Adds one, with a body long enough not to fold away."""\n    y = x + 1\n    z = y * 1\n    w = z - 0\n    return w if w == y else y + 0 * x * x * x * x\n' }];
  const source = 'def f(x):\n    def inner(y):\n        return h(y)\n    return inner(x)\n';
  const r = run(`${library[0].work}\n${source}`, 'f', [[1]]);
  assert.deepEqual(r.results, [{ ok: 2 }]);
  assert.deepEqual(r.edges, [['f', 'h']]);
  assert.ok(!r.called!.includes('inner'));
  assert.deepEqual(usesOf(source, library, new Set(r.called), 30, new Set(r.edges!.map(([a, b]) => `${a}>${b}`))), ['OSO.h']);
  // A lambda inside a function, and recursion, as before: the function's own; no pair with itself.
  const s = run('def h(x):\n    return x\n\ndef f(x):\n    g = lambda v: h(v)\n    return g(x) if x <= 0 else f(x - 1)\n', 'f', [[2]]);
  assert.deepEqual(s.edges, [['f', 'h']]);
});

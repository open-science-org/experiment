// Subjects as plug-ins (src/domain.ts, src/command/domain.ts, domains/): a subject is found by its folder, a mistake in
// one is said plainly, the checker protocol holds (answers, failures, time limits), the example subjects pass their
// own references through the whole harness, a lab can open a long statement, and the SWE-bench adapter turns the
// official evaluator's reports into answers (with a stand-in evaluator: no Docker images or dataset needed).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { domainFor, DOMAINS_DIR, listDomains, type Citable } from '../src/domain.ts';
import { commandDomain, splitHeader } from '../src/command/domain.ts';
import { ROOT } from '../src/paths.ts';
import { pickBox } from '../src/sandbox.ts';

// Subjects that run lab code do it in a box (src/sandbox.ts: Docker, macOS's sandbox or bubblewrap); on a machine with
// none the tests run the (trusted) reference code without one, as a contributor would with OSO_UNSANDBOXED=1.
// The tests take the fastest box first (a container per check is slow where Docker runs in a small VM, as on a Mac);
// runs keep Docker first. CI has neither local box, so there the tests check Docker.
if (!process.env.OSO_SANDBOX) process.env.OSO_SANDBOX = pickBox(['sandbox-exec', 'bwrap', 'docker']);
if (process.env.OSO_SANDBOX === 'none') { delete process.env.OSO_SANDBOX; process.env.OSO_UNSANDBOXED = '1'; }
const FAKE_EVAL = `python3 ${join(ROOT, 'test', 'fixtures', 'swebench', 'fake_eval.py')}`;
const base = { agents: ['a', 'b', 'c', 'd'], budget: 5, rounds: 12, repairs: 1, alpha: 0.2, mint: 1, knowledge: 'off' as const, split: 'lines-saved' as const, effort: 'medium' as const };

/** A subject in a temporary folder: its domain.json, tasks and checker (a Python script given as text). */
function subject(spec: object, tasks: object[], checker = 'import json, sys\nreq = json.load(sys.stdin)\nprint(json.dumps({"ok": "good" in req["work"]}))\n') {
  const dir = mkdtempSync(join(tmpdir(), 'oso-subject-'));
  writeFileSync(join(dir, 'domain.json'), JSON.stringify({ id: 'test-subject', work: 'testing the harness', tasks: 'tasks.json', check: { command: ['python3', 'check.py'], timeout: 20 }, ...spec }));
  writeFileSync(join(dir, 'tasks.json'), JSON.stringify(tasks));
  writeFileSync(join(dir, 'check.py'), checker);
  return dir;
}

test('subjects: the built-in ones and every folder under domains/ are listed; an unknown one says where to add it', () => {
  const ids = listDomains();
  for (const id of ['lean', 'code', 'patch-demo', 'swebench']) assert.ok(ids.includes(id), `${id} in ${ids}`);
  assert.ok(!ids.includes('_template'), 'the template is not a subject');
  assert.throws(() => domainFor({ domain: 'no-such-subject' }), /unknown domain no-such-subject; known: lean, code.*docs\/new-domain\.md/);
  assert.throws(() => domainFor({ domain: 'Bad Name' }), /lower-case letters/);
  // A subject whose data is made by a script says so, instead of failing somewhere later.
  if (!existsSync(join(DOMAINS_DIR, 'swebench', 'tasks', 'lite.jsonl'))) assert.throws(() => domainFor({ domain: 'swebench' }), /tasks\/lite\.jsonl is missing \(see domains\/swebench\/README\.md/);
});

test('subjects: a mistake in a subject is said plainly, before any run', () => {
  const t = (x: object) => ({ statement: 'do it', ...x });
  assert.throws(() => commandDomain(subject({ work: '' }, [t({})])), /work: say what the community does/);
  assert.throws(() => commandDomain(subject({ check: {} }, [t({})])), /check\.command/);
  assert.throws(() => commandDomain(subject({}, [t({ posted: false })])), /no task is posted as a target/);
  assert.throws(() => commandDomain(subject({}, [t({ uses: ['H-9'] })])), /uses H-9, which is not a task/);
  assert.throws(() => commandDomain(subject({}, [t({ id: 'T1', uses: ['T2'] }), t({ id: 'T2', uses: ['T1'] })])), /build on each other in a cycle/);
  assert.throws(() => commandDomain(subject({}, [t({ id: 'T1' }), t({ id: 'T1' })])), /two tasks are called T1/);
  assert.throws(() => commandDomain(subject({}, [{ id: 'T1' }])), /task 1 has no statement/);
  assert.throws(() => commandDomain(subject({}, [t({})]), 'other'), /no set other; its sets: main/);
  // A subject loads from any folder by path, and its options pass the harness's checks.
  const dir = subject({}, [t({ id: 'H-01', posted: false, title: 'a step' }), t({ id: 'T1', uses: ['H-01'] })]);
  const d = domainFor({ domain: dir });
  assert.deepEqual(d.tasks.map((x) => `${x.publicId} ${x.short} ${x.depth} ${x.uses}`), [`H-01 h_01 1 `, `T1 t1 2 ${d.id}.h_01`]);
});

test('checker protocol: the answer is the last JSON line; a crash, a hang or nonsense refuses the work and says why', async () => {
  const ask = (checker: string, spec: object = {}) => commandDomain(subject(spec, [{ statement: 'x' }], checker)).checkAnswer({ ns: '', signature: 'x', short: 't1' }, 'some work', []);
  const ok = await ask('import json, sys\nreq = json.load(sys.stdin)\nprint("working...")\nprint(json.dumps({"ok": req["kind"] == "target" and req["task"]["statement"] == "x" and req["work"] == "some work"}))\n');
  assert.equal(ok.ok, true, ok.errors.join());
  assert.deepEqual((await ask('import json\nprint(json.dumps({"ok": False, "errors": ["3 tests failed"]}))\n')).errors, ['3 tests failed']);
  assert.match((await ask('raise SystemExit("broken checker")\n')).errors[0], /checker gave no answer \(exit 1\)\. broken checker/);
  assert.match((await ask('import time\ntime.sleep(5)\n', { check: { command: ['python3', 'check.py'], timeout: 1 } })).errors[0], /did not finish within 1 seconds/);
  assert.match((await ask('', { check: { command: ['no-such-program-xyz'] } })).errors[0], /checker could not start/);
  // Secrets in the environment are not passed to a checker unless the subject names them.
  process.env.OSO_TEST_SECRET = 'hidden';
  const env = 'import json, os\nprint(json.dumps({"ok": "OSO_TEST_SECRET" not in os.environ}))\n';
  assert.equal((await ask(env)).ok, true);
  assert.equal((await ask(env, { check: { command: ['python3', 'check.py'], env: ['OSO_TEST_SECRET'] } })).ok, false);
});

test('replies: USES, NAME and CLAIM lines are read before the code block or inside it; the name may be on the ACTION line', () => {
  const d = domainFor({ domain: 'patch-demo' });
  const r = d.parseReply('Thinking.\nACTION: lemma fix_words\nCLAIM: words() splits on whitespace\nUSES: none\n```diff\n--- a/textstats.py\n+++ b/textstats.py\n```\n');
  assert.equal(r.action?.[1], 'lemma');
  const w = d.parseWritten(r.code!)!;
  assert.deepEqual([w.name, w.signature], ['fix_words', 'words() splits on whitespace']);
  assert.deepEqual(splitHeader(d.parseReply('ACTION: target T1\n```diff\nUSES: a, b\n--- a/x\n```').code!).uses, ['a', 'b']);
  assert.equal(d.parseReply('ACTION: target T1\nno code').code, null);
  assert.match(d.writtenError('CLAIM: x\nbody'), /Name it/);
});

test('patch-demo: every reference patch is accepted on top of what it builds on; a target needs its helper; nonsense is refused', { timeout: 180_000 }, async () => {
  const d = domainFor({ domain: 'patch-demo' });
  const lib: Citable[] = [];
  for (const t of [...d.tasks].sort((a, b) => a.depth - b.depth)) {
    const work = d.referenceWork(t as never, new Map());
    const r = t.posted ? await d.checkAnswer(t, work, lib) : await d.checkWritten(d.parseWritten(d.writtenCode(t as never, work))!, lib);
    assert.ok(r.ok, `${t.publicId}: ${r.errors.join(' | ')}`);
    assert.deepEqual(r.uses.sort(), [...t.uses].sort(), `${t.publicId}: what it used`);
    lib.push({ name: t.name, ns: t.ns, short: t.short, signature: t.signature, work: r.keep });
  }
  const t1 = d.tasks.find((t) => t.publicId === 'T1')!;
  const alone = await d.checkAnswer(t1, splitHeader(d.referenceWork(t1 as never, new Map())).body, []);
  assert.match(alone.errors[0], /2 tests failed \(test_empty, test_punctuation\)/);
  assert.match((await d.checkAnswer(t1, 'not a patch', [])).errors[0], /no file changes found/);
  assert.match((await d.checkAnswer(t1, 'USES: nothing_here\n--- a/x', [])).errors[0], /Unknown identifier 'nothing_here'/);
  assert.match((await d.checkAnswer(t1, '--- a/../../etc/passwd\n+++ b/../../etc/passwd\n@@ -1 +1 @@\n-a\n+b\n', [])).errors[0], /only change files inside the repository/);
});

test('patch-demo community: stand-in labs solve every target under each rule set, and under OSO the helper earns', { timeout: 300_000 }, async () => {
  const { runCommunity, referenceAgent, checkOptions } = await import('../src/lean/community.ts');
  const root = mkdtempSync(join(tmpdir(), 'oso-pd-run-'));
  const opts = { ...base, domain: 'patch-demo' };
  assert.deepEqual(checkOptions({ ...opts, rules: 'oso' }), []);
  const run = (rules: 'traditional' | 'shared' | 'oso') => runCommunity({ ...opts, rules }, (com, i) => referenceAgent(com, i), () => 0.01, `pd-${rules}`, () => {}, root);
  const runs = { traditional: await run('traditional'), shared: await run('shared'), oso: await run('oso') };
  for (const [rules, r] of Object.entries(runs)) {
    assert.deepEqual([...new Set(r.library.filter((e) => e.target).map((e) => e.target))].sort(), ['T1', 'T2', 'T3', 'T4'], rules);
    assert.ok(r.audit?.ok, `${rules}: ${r.audit?.problems}`);
  }
  // The helper (the one result that is not a target) is paid from the targets built on it only under OSO.
  const helperPaid = (r: typeof runs.oso) => (r.ledger ?? []).filter((p) => r.library.some((e) => e.name === p.result && !e.target)).reduce((a, p) => a + p.amount, 0);
  assert.ok(helperPaid(runs.oso) > 0, `oso ledger ${JSON.stringify(runs.oso.ledger)}`);
  assert.equal(helperPaid(runs.shared), 0);
  // The manifest records the subject's own files, and the summary carries its caveat.
  assert.ok(Object.keys(JSON.parse(readFileSync(join(root, 'pd-oso', 'manifest.json'), 'utf8')).problems.files).includes('domains/patch-demo/check.py'));
  assert.match(JSON.stringify(JSON.parse(readFileSync(join(root, 'pd-oso', 'options.json'), 'utf8')).rewards.gaps), /patch-demo is a plumbing example/);
});

/** The swebench subject on two made-up instances (test/fixtures/swebench), in a copy of its folder. */
function swebenchCopy() {
  const dir = join(mkdtempSync(join(tmpdir(), 'oso-swe-')), 'swebench');
  cpSync(join(DOMAINS_DIR, 'swebench'), dir, { recursive: true, filter: (src) => !src.includes(`${join(DOMAINS_DIR, 'swebench', 'tasks')}`) });
  execFileSync('python3', [join(dir, 'import.py'), '--from', join(ROOT, 'test', 'fixtures', 'swebench', 'instances.jsonl'), '--set', 'lite', '--context', 'none'], { stdio: 'ignore' });
  return dir;
}

test('swebench: import keeps the instance private and shows the issue; the checker reads SWE-bench reports', async () => {
  process.env.OSO_SWEBENCH_EVAL = FAKE_EVAL;
  const dir = swebenchCopy();
  const rows = readFileSync(join(dir, 'tasks', 'lite.jsonl'), 'utf8').trim().split('\n').map((l) => JSON.parse(l));
  assert.deepEqual(rows.map((r) => [r.id, r.name, r.area]), [['T1', 'widgets-100', 'example/widgets'], ['T2', 'gadgets-101', 'example/gadgets']]);
  assert.match(rows[0].statement, /^Repository: example\/widgets at commit 0{40}\.\n\nIssue:\nA made-up issue/);
  assert.ok(!rows[0].statement.includes('FIXES_ISSUE'), 'the gold patch is not shown');
  const d = commandDomain(dir, 'lite');
  const [t1, t2] = d.tasks;
  // Long statements: the list shows the title, ACTION: open gives the whole text.
  assert.match(d.statementLine(t1), /^example\/widgets: A made-up issue .* ACTION: open T1 to read it$/);
  assert.match(d.detail!('t1')!, /Rounding is wrong for halves/);
  assert.equal(d.detail!('T9'), null);
  const answer = async (w: string, lib: Citable[] = [], t = t1) => d.checkAnswer(t, w, lib);
  assert.equal((await answer('--- a/m\n+++ b/m\n+FIXES_ISSUE')).ok, true);
  assert.deepEqual((await answer('--- a/m\n+++ b/m\n+wrong')).errors, ["1 of the issue's 1 hidden tests still fail."]);
  assert.match((await answer('--- a/m BROKEN\n')).errors[0], /does not apply at T1's commit.*Hunk #1 FAILED/s);
  assert.deepEqual((await answer('+FIXES_ISSUE BREAKS_OTHER')).errors, ['1 test that passed before now fails.']);
  process.env.OSO_SWEBENCH_FEEDBACK = 'tests';
  assert.deepEqual((await answer('+wrong', [], t2)).errors, ["2 of the issue's 2 hidden tests still fail: tests/test_g.py::test_a, tests/test_g.py::test_b."]);
  delete process.env.OSO_SWEBENCH_FEEDBACK;
  // A partial fix is a helper for one target; a target can build on it, another target cannot.
  const helper = await d.checkWritten({ name: 'half', signature: 'T1: rounds the first half', proof: '--- a/m\n+++ b/m\n+half' }, []);
  assert.equal(helper.ok, true, helper.errors.join());
  assert.match((await d.checkWritten({ name: 'half', signature: 'rounds', proof: '+x' }, [])).errors[0], /Start the CLAIM with the target/);
  // A helper needs evidence its regression tests ran and passed: a report with no test results, or one missing a
  // test that passed before, is not accepted.
  assert.match((await d.checkWritten({ name: 'half', signature: 'T1: x', proof: '--- a/m\n+++ b/m\n+NO_STATUS' }, [])).errors[0], /no test results/);
  assert.match((await d.checkWritten({ name: 'half', signature: 'T1: x', proof: '--- a/m\n+++ b/m\n+SKIPS_TEST' }, [])).errors[0], /did not report 1 test that should still pass/);
  const lib = [{ name: 'swebench.half', ns: 'swebench', short: 'half', signature: 'T1: rounds the first half', work: helper.keep }];
  const built = await answer('USES: half\n+FIXES_ISSUE', lib);
  assert.deepEqual([built.ok, built.uses], [true, ['swebench.half']]);
  assert.match((await answer('USES: half\n+FIXES_ISSUE', lib, t2)).errors[0], /half is a patch for T1, not T2/);
});

test('swebench community: stand-in labs open targets and solve them through the harness', { timeout: 120_000 }, async () => {
  process.env.OSO_SWEBENCH_EVAL = FAKE_EVAL;
  const dir = swebenchCopy();
  const { runCommunity, referenceAgent } = await import('../src/lean/community.ts');
  const root = mkdtempSync(join(tmpdir(), 'oso-swe-run-'));
  const opts = { ...base, rules: 'oso' as const, domain: dir, problems: 'lite' as never };
  // A lab that opens T1 first, then plays the reference: the full statement comes back, and opening is no attempt.
  const seen: string[] = [];
  const r = await runCommunity(opts, (com, i) => {
    const ref = referenceAgent(com, i);
    let opened = false;
    return async (system, messages) => {
      if (i === 0 && !opened) { opened = true; return { text: 'ACTION: open T1', content: 'ACTION: open T1', usage: { input: 10, output: 5, cacheRead: 0, cacheWrite: 0 }, stop: 'end_turn' }; }
      if (i === 0) seen.push(String(messages.at(-1)?.content ?? ''));
      return ref(system, messages);
    };
  }, () => 0.01, 'swe-oso', () => {}, root);
  assert.deepEqual([...new Set(r.library.filter((e) => e.target).map((e) => e.target))].sort(), ['T1', 'T2']);
  assert.match(seen[0], /Rounding is wrong for halves[\s\S]*Open another target, or take your action/);
  const first = r.actions.find((a) => a.agent === 0)!;
  assert.equal(first.transcript[0].opened, 'T1');
  assert.ok(first.ok, 'the open did not use up the turn');
});

test('npm run domain: a new subject from the template passes its own check', { timeout: 180_000 }, () => {
  const id = `zz-test-${process.pid}`;
  try {
    execFileSync('node', [join(ROOT, 'scripts', 'domain.ts'), 'new', id], { encoding: 'utf8' });
    assert.equal(JSON.parse(readFileSync(join(DOMAINS_DIR, id, 'domain.json'), 'utf8')).id, id);
    assert.ok(listDomains().includes(id));
    const out = execFileSync('node', [join(ROOT, 'scripts', 'domain.ts'), 'check', id], { encoding: 'utf8', env: process.env });
    assert.match(out, /oso: all 1 targets solved[\s\S]*Ready: a run can use it/);
    assert.throws(() => execFileSync('node', [join(ROOT, 'scripts', 'domain.ts'), 'new', id], { stdio: 'pipe' }), /exists already/);
  } finally { rmSync(join(DOMAINS_DIR, id), { recursive: true, force: true }); }
  mkdirSync(DOMAINS_DIR, { recursive: true });
});

test('a patch keeps a trailing context line that holds a single space (an unchanged blank line counts in its hunk)', () => {
  const work = 'USES: none\n--- a/m.py\n+++ b/m.py\n@@ -1,2 +1,2 @@\n-x = 1\n+x = 2\n \n\n';
  assert.equal(splitHeader(work).body, '--- a/m.py\n+++ b/m.py\n@@ -1,2 +1,2 @@\n-x = 1\n+x = 2\n ');
});

test('a target is found by its name before its statement: two targets may share a statement', async () => {
  const dir = subject({}, [{ id: 'T1', statement: 'same words', reference: 'one' }, { id: 'T2', statement: 'same words', reference: 'two' }],
    'import json, sys\nreq = json.load(sys.stdin)\nprint(json.dumps({"ok": req["task"]["id"] == "T2" and "two" in req["work"]}))\n');
  const d = commandDomain(dir);
  const t2 = d.tasks.find((t) => t.publicId === 'T2')!;
  assert.equal((await d.checkAnswer(t2, 'two', [])).ok, true, 'checked as T2, not as T1 with the same statement');
});

test('patch-demo: a hunk with no old lines inserts after the line it names', () => {
  const work = mkdtempSync(join(tmpdir(), 'oso-hunk-'));
  writeFileSync(join(work, 'f.txt'), 'a\nb\nc\n');
  const program = `import sys, pathlib; sys.path.insert(0, ${JSON.stringify(join(DOMAINS_DIR, 'patch-demo'))}); import check
check.apply(pathlib.Path(${JSON.stringify(work)}), "--- a/f.txt\\n+++ b/f.txt\\n@@ -2,0 +3,1 @@\\n+new\\n")
print(open(${JSON.stringify(join(work, 'f.txt'))}).read(), end="")`;
  assert.equal(execFileSync('python3', ['-c', program], { encoding: 'utf8', env: { ...process.env, PYTHONDONTWRITEBYTECODE: '1' } }), 'a\nb\nnew\nc\n');
});

test('a check past its time limit stops its own children too, not only the checker', { timeout: 60_000 }, async () => {
  const pidFile = join(mkdtempSync(join(tmpdir(), 'oso-timeout-')), 'child.pid');
  const dir = subject({ check: { command: ['python3', 'check.py'], timeout: 2 } }, [{ id: 'T1', statement: 'wait', reference: 'x' }],
    `import subprocess, time\np = subprocess.Popen(["sleep", "60"])\nopen(${JSON.stringify(pidFile)}, "w").write(str(p.pid))\ntime.sleep(60)\n`);
  const r = await commandDomain(dir).checkAnswer(commandDomain(dir).tasks[0], 'x', []);
  assert.match(r.errors.join(' '), /did not finish within 2 seconds/);
  await new Promise((res) => setTimeout(res, 500));
  const pid = Number(readFileSync(pidFile, 'utf8'));
  assert.throws(() => process.kill(pid, 0), 'the checker\'s child is gone');
});

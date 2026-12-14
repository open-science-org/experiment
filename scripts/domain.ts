// Subjects of the community harness (src/domain.ts): list them, start a new one, and check one before it is run.
//
//   npm run domain -- list                     every subject a run can name, with its sets and targets
//   npm run domain -- new <id>                 a new subject in domains/<id>/, copied from domains/_template
//   npm run domain -- check-all                every subject under domains/ whose tasks are here (CI runs this);
//        a subject whose checker runs lab work is skipped, with a note, on a machine with no sandbox (src/sandbox.ts),
//        unless OSO_REQUIRE_SANDBOX=1 (CI), where that is a failure
//   npm run domain -- check <id|path> [--problems SET] [--run no]
//        loads the subject and says plainly what is wrong with it; plays every task's reference through its checker
//        (each must be accepted, in the order they build on each other); sends each target a piece of nonsense (it must
//        be refused); then runs stand-in labs (no model, no money) under traditional, shared and OSO rules, which must
//        solve every target. Run it on every new subject and after every change to one. Exit status 1 if anything fails.
import { cpSync, existsSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { domainFor, DOMAINS_DIR, listDomains, type Citable } from '../src/domain.ts';
import { subjectBox } from '../src/command/domain.ts';
import { noBoxHelp } from '../src/sandbox.ts';

const [cmd, arg, ...rest] = process.argv.slice(2);
const flag = (name: string, fallback: string) => { const k = rest.indexOf(`--${name}`); return k >= 0 && rest[k + 1] ? rest[k + 1] : fallback; };

if (cmd === 'list') {
  for (const id of listDomains()) {
    const where = id === 'lean' ? 'lean/ (Lean 4 proofs)' : id === 'code' ? 'code/ (Python functions)' : `domains/${id}/`;
    let line: string;
    try {
      const d = domainFor({ domain: id });
      line = `${d.tasks.filter((t) => t.posted).length} targets, ${d.tasks.filter((t) => !t.posted).length} hidden steps`;
    } catch (e) { line = `not ready: ${(e as Error).message.split('\n')[0]}`; }
    let sets = '';
    if (existsSync(join(DOMAINS_DIR, id, 'domain.json'))) { const s = JSON.parse(readFileSync(join(DOMAINS_DIR, id, 'domain.json'), 'utf8')); sets = Object.keys(s.sets ?? { main: s.tasks }).join(', '); }
    console.log(`${id.padEnd(14)} ${where.padEnd(28)} ${line}${sets ? `  sets: ${sets}` : ''}`);
  }
  process.exit(0);
}

if (cmd === 'new') {
  if (!arg || !/^[a-z0-9][a-z0-9_-]*$/.test(arg)) { console.error('usage: npm run domain -- new <id>   (lower-case letters, digits, - and _)'); process.exit(1); }
  const dir = join(DOMAINS_DIR, arg);
  if (existsSync(dir) || listDomains().includes(arg)) { console.error(`${arg} exists already`); process.exit(1); }
  cpSync(join(DOMAINS_DIR, '_template'), dir, { recursive: true });
  const spec = JSON.parse(readFileSync(join(dir, 'domain.json'), 'utf8'));
  spec.id = arg;
  writeFileSync(join(dir, 'domain.json'), JSON.stringify(spec, null, 2) + '\n');
  console.log(`Made domains/${arg}/ from the template. Next:
  1. Edit domains/${arg}/domain.json (what labs are told), tasks.json (the problems) and check.py (how work is checked).
     docs/new-domain.md says what each field means.
  2. npm run domain -- check ${arg}
  3. A pull request on a branch domain/${arg}.`);
  process.exit(0);
}

if (cmd === 'check-all') {
  // CI: every subject under domains/ whose tasks are here passes its check; one whose tasks a script makes on the
  // user's machine (swebench) is skipped with a note. Built-in subjects have their own tests.
  const { spawnSync } = await import('node:child_process');
  let bad = 0;
  for (const id of listDomains().filter((x) => x !== 'lean' && x !== 'code')) {
    try { domainFor({ domain: id }); } catch (e) {
      if (/is missing/.test((e as Error).message)) { console.log(`${id}: skipped (${(e as Error).message})`); continue; }
      console.log(`${id}: FAIL ${(e as Error).message}`); bad++; continue;
    }
    // No box on this machine for a checker that runs lab work: not this subject's fault, so a note, not a failure
    // (CI sets OSO_REQUIRE_SANDBOX=1: there it must run).
    const specFile = join(DOMAINS_DIR, id, 'domain.json');
    const check = existsSync(specFile) ? (JSON.parse(readFileSync(specFile, 'utf8')) as { check?: Parameters<typeof subjectBox>[0] }).check : undefined;
    if (check && subjectBox(check) === 'none' && !process.env.OSO_UNSANDBOXED) {
      if (process.env.OSO_REQUIRE_SANDBOX) { console.log(`${id}: FAIL ${noBoxHelp()}`); bad++; } else console.log(`${id}: skipped (${noBoxHelp()})`);
      continue;
    }
    const r = spawnSync(process.execPath, [new URL(import.meta.url).pathname, 'check', id], { encoding: 'utf8' });
    console.log(r.stdout.trimEnd());
    if (r.status !== 0) bad++;
  }
  process.exit(bad ? 1 : 0);
}

if (cmd !== 'check' || !arg) {
  console.log(readFileSync(new URL(import.meta.url), 'utf8').split('\n').filter((l) => l.startsWith('//')).map((l) => l.slice(3)).join('\n'));
  process.exit(cmd ? 1 : 0);
}

const problems = flag('problems', '');
let failed = 0;
const bad = (s: string) => { failed++; console.log(`  FAIL ${s}`); };
const good = (s: string) => console.log(`  ok   ${s}`);
const domain = arg;
let d;
try { d = domainFor({ domain, ...(problems ? { problems } : {}) }); } catch (e) { console.log(`The subject does not load:\n  ${(e as Error).message}`); process.exit(1); }
const targets = d.tasks.filter((t) => t.posted), steps = d.tasks.filter((t) => !t.posted);
console.log(`${d.id}${problems ? ` (${problems})` : ''}: ${targets.length} targets, ${steps.length} hidden steps, depth up to ${Math.max(...d.tasks.map((t) => t.depth))}`);
console.log(`  labs are told they are ${d.work}; the checker is "${d.checker}", work goes in \`\`\`${d.fence} blocks`);
if (d.box) console.log(`  lab work is checked in: ${{ docker: 'Docker', 'sandbox-exec': 'the macOS sandbox', bwrap: 'bubblewrap', none: 'no sandbox (OSO_UNSANDBOXED=1)', checker: 'the checker\'s own isolation' }[d.box()] ?? d.box()}`);

// 1. The reference, task by task, in the order they build on each other: each must be accepted.
console.log('\n1. Each task\'s reference through the checker');
const library: Citable[] = [];
const names = new Map<string, string>();
const byDepth = [...d.tasks].sort((a, b) => a.depth - b.depth);
const accepted = new Set<string>();
for (const t of byDepth) {
  if (!t.uses.every((u) => accepted.has(u))) { bad(`${t.publicId} ${t.short}: skipped, it builds on a task that was not accepted`); continue; }
  let work: string;
  try { work = d.referenceWork(t as never, names); } catch (e) { bad(`${t.publicId} ${t.short}: no reference (${(e as Error).message}); stand-in labs cannot play it`); continue; }
  if (!work.trim()) { bad(`${t.publicId} ${t.short}: no reference; stand-in labs cannot play it`); continue; }
  const started = Date.now();
  // A hidden step goes in as a lab's own result would: written out as a reply's code, then read back.
  const w = t.posted ? null : d.parseWritten(d.writtenCode(t as never, work));
  if (!t.posted && !w) { bad(`${t.publicId} ${t.short}: its reference, written as a lab's result, cannot be read back (${d.writtenError(d.writtenCode(t as never, work))})`); continue; }
  const r = t.posted ? await d.checkAnswer(t, work, library) : await d.checkWritten(w!, library);
  const secs = ((Date.now() - started) / 1000).toFixed(1);
  if (!r.ok) { bad(`${t.publicId} ${t.short} (${secs}s): refused: ${r.errors.join(' | ').slice(0, 400)}`); continue; }
  const missing = t.uses.filter((u) => !r.uses.includes(u));
  good(`${t.publicId} ${t.short} (${secs}s)${missing.length ? `; note: the checker did not count ${missing.join(', ')} as used, so no reward flows back to it` : ''}`);
  accepted.add(t.name);
  library.push({ name: t.name, ns: t.ns, short: t.short, signature: t.signature, ...(r.keep ? { work: r.keep } : {}) });
}

// 2. Nonsense must be refused: a checker that accepts anything would make every run meaningless.
console.log('\n2. Nonsense sent to each target');
for (const t of targets) {
  const r = await d.checkAnswer(t, 'this is not a solution', library.filter((c) => c.name !== t.name));
  if (r.ok) bad(`${t.publicId}: nonsense was accepted`); else good(`${t.publicId}: refused (${r.errors[0]?.split('\n')[0].slice(0, 120)})`);
}

// 3. Stand-in labs under three rule sets: every target solved, and the books balance.
if (flag('run', 'yes') !== 'no') {
  console.log('\n3. Stand-in labs (no model, no money): traditional, shared library, OSO α 0.2');
  const { runCommunity, referenceAgent, checkOptions } = await import('../src/lean/community.ts');
  const root = mkdtempSync(join(tmpdir(), 'oso-domain-check-'));
  const base = { domain, ...(problems ? { problems: problems as never } : {}), agents: ['a', 'b', 'c', 'd'], budget: 5, rounds: Math.max(12, 3 * d.tasks.length), repairs: 1, alpha: 0.2, mint: 1, knowledge: 'off' as const, split: 'lines-saved' as const, effort: 'medium' as const };
  const opts = checkOptions({ ...base, rules: 'oso' });
  if (opts.length) bad(`the run options are refused: ${opts.join('; ')}`);
  else for (const rules of ['traditional', 'shared', 'oso'] as const) {
    const r = await runCommunity({ ...base, rules }, (com, i) => referenceAgent(com, i), () => 0.01, `check-${rules}`, () => {}, root);
    const solved = new Set(r.library.filter((e) => e.target).map((e) => e.target));
    const open = targets.filter((t) => !solved.has(t.publicId)).map((t) => t.publicId);
    const total = r.earnings.reduce((a, b) => a + b, 0);
    if (open.length) bad(`${rules}: ${open.length} of ${targets.length} targets not solved (${open.join(', ')}); see ${join(root, `check-${rules}`, 'actions.jsonl')}`);
    else if (r.audit && !r.audit.ok) bad(`${rules}: the books do not balance: ${r.audit.problems.join('; ')}`);
    else good(`${rules}: all ${targets.length} targets solved in ${Math.max(...r.actions.map((a) => a.round))} rounds; earnings ${r.earnings.map((e) => e.toFixed(1)).join(', ')} (total ${total.toFixed(1)})`);
  }
}

console.log(failed ? `\n${failed} problem${failed === 1 ? '' : 's'}: fix ${failed === 1 ? 'it' : 'them'} before a run.` : '\nReady: a run can use it, e.g.\n  npm run pilot -- community --domain ' + domain + (problems ? ` --problems ${problems}` : '') + ' --societies traditional,shared,oso-0.2 --agents code:haiku,code:haiku,code:haiku,code:haiku --budget 1 --rounds 100 --run my-run-1 --dry-run');
process.exit(failed ? 1 : 0);

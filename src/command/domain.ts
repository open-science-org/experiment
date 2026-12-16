// A subject described as data and checked by any program: the way to add a benchmark (SWE-bench, a test suite, a
// grader) without writing TypeScript. A subject is a folder domains/<id>/ with
//   domain.json  what labs are told and how work is checked (see DomainSpec below and docs/new-domain.md)
//   tasks.json   the problems, a JSON array or one JSON object per line (see TaskRecord)
//   a checker    any program; the harness starts it once per check, writes one JSON request on its standard input and
//                reads one JSON answer from its standard output (see CheckRequest and CheckAnswer)
//
// A result is a named piece of work (a patch, a file, a function, a proof) with a one-line claim. A target is checked
// against the task's hidden part, which only the checker sees; a helper (a lab's own result, "lemma" in the harness)
// by whatever the checker asks of helpers. A submission says which library results it builds on with a USES line;
// the checker receives their work, and of everything they in turn build on, so it can apply them first.
import { spawn, spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, relative } from 'node:path';
import type { Checked, Citable, Domain, DomainTask, Written } from '../domain.ts';
import { ROOT } from '../paths.ts';
import { containerName, hasBox, track, localBoxed, noBoxHelp, pickBox, stopWork, type Box } from '../sandbox.ts';

/** domain.json. Only `work`, `tasks` (or `sets`) and `check` are required. */
export interface DomainSpec {
  /** The folder's name; checked. */ id?: string;
  /** One line on what the community builds, for the Live page. */ about?: string;
  /** What the community does, after "a research community": "fixing real bugs in Python projects". */ work: string;
  /** The checker's name in failure lines ("Tests"). Default: Checker. */ checker?: string;
  /** The code fence's language tag ("diff", "python") and what starts a comment in it. Defaults: text, #. */ fence?: string; comment?: string;
  /** What every lab is shown about the subject: text, lines, or { "file": "definitions.md" }. */ definitions?: string | string[] | { file: string };
  /** The paragraph on what a submission may and may not do. */ rules?: string;
  /** The problem set: one tasks file, or several sets by name (the first is the default; --problems picks one). */
  tasks?: string; sets?: Record<string, string>;
  check: {
    /** The program and its arguments, run from the subject's folder, e.g. ["python3", "check.py"]. */ command: string[];
    /** Seconds before a check is stopped and refused. Default 600. */ timeout?: number;
    /** Checks run at once at most (a check may be heavy: a container, a test suite). Default 4. */ parallel?: number;
    /** Where the checker runs. "none": as it is (it must isolate the lab's work itself, as SWE-bench's own harness does
     *  in containers). "docker": in a box (src/sandbox.ts), whichever this machine has: inside `image` with Docker
     *  (no network, the subject's folder read-only at /domain); otherwise macOS's sandbox-exec or Linux's bubblewrap
     *  around the host's own command (no network, the subject read-only, writes only to a scratch folder); with none,
     *  refused, unless OSO_UNSANDBOXED=1 (a subject you trust; the run then says so). Default: none. */ sandbox?: 'none' | 'docker'; image?: string;
    /** Environment variables passed on to the checker (everything else is left out). */ env?: string[];
  };
  /** May labs add results of their own (helpers)? Default true. Without them only targets are tried. */ helpers?: boolean;
  /** What a helper's CLAIM line must say, in the reply format (e.g. "the target it is for, then what it does"). */ helperClaim?: string;
  /** How the size of a work is measured, for flow-back's split and the proof-size reward: code tokens, or the lines a
   *  patch adds and removes. Default: tokens. */ size?: 'tokens' | 'lines';
  /** Every target pays this bounty. Unset: 4 · 2^(depth − 1), as in the Lean runs. */ bounty?: number;
  /** A library result counts as built on only when the USES line names it (default), or also when the work names it
   *  ("mention": for subjects whose work calls results by name, as code does). */ cite?: 'uses' | 'mention';
  /** Statements are long (a bug report with code): the target list shows each one's title, and a lab reads the whole
   *  statement with ACTION: open <ID>. Default: false. */ brief?: boolean;
  /** Words a lab might search the library for, as an example. */ searchExample?: string;
  /** Names a helper may not take. */ reserved?: string[];
  /** Files beyond domain.json, the tasks and the checker whose hashes a run's manifest records. */ files?: string[];
  /** Caveats every run on this subject carries in its summary. */ caveats?: string[];
}

/** One task: a posted target, or a hidden step of the reference solution (stand-in labs play the steps). */
export interface TaskRecord {
  /** The id labs call it by: T1, T2... for targets. Hidden steps get H-01... if they have none. */ id?: string;
  /** A short name, unique in the set (what a solved target or a step is cited as). Default: the id, lower-cased. */ name?: string;
  /** Posted as a target? Default true. */ posted?: boolean;
  /** One line, for the target list when `brief`, and the Live page. */ title?: string;
  /** What labs are shown. */ statement: string;
  /** The tasks (by id or name) its reference work builds on; its depth follows from them. */ uses?: string[];
  /** A group, for the Live page's map. */ area?: string;
  /** The reference work, for stand-in labs and `npm run domain -- check`; never shown to labs. Cite what it builds on by
   *  name in a USES line, as a lab would. */ reference?: string;
  /** Any other field is private: only the checker sees it (hidden tests, the repository and commit, gold answers). */
  [hidden: string]: unknown;
}

/** What the checker is sent: one JSON object on its standard input. */
export interface CheckRequest {
  kind: 'target' | 'helper';
  /** The subject's folder and the set. */ dir: string; set: string;
  /** A target: the whole task record, its hidden fields included. A helper: null. */ task: TaskRecord | null;
  /** A helper: its name and claim. */ name?: string; claim?: string;
  /** The work, without its USES line. */ work: string;
  /** What it says it builds on (names in the library), in the order given. */ uses: string[];
  /** Every library result it builds on, directly or through others, those first: apply them in this order. */
  library: { name: string; claim: string; work: string; uses: string[] }[];
}
/** The checker's answer: one JSON object on its standard output (anything else it prints goes to standard error). */
export interface CheckAnswer {
  ok: boolean;
  /** What the lab is told when it is refused. Keep hidden tests hidden: say what failed, not what was expected. */ errors?: string[];
  /** Which library results the work really used (names): rewards flow back along these. Unset: its USES line. */ uses?: string[];
}

export interface CommandTask extends DomainTask { record: TaskRecord }

/** A work's header lines and body: `USES: a, b` (what it builds on), and for a helper `NAME:` and `CLAIM:`. */
export function splitHeader(code: string): { name?: string; claim?: string; uses: string[]; body: string } {
  const lines = code.split('\n'), out: { name?: string; claim?: string; uses: string[] } = { uses: [] };
  let k = 0;
  for (; k < lines.length; k++) {
    const m = /^\s*(NAME|CLAIM|USES)\s*:\s*(.*)$/i.exec(lines[k]);
    if (!m) { if (!lines[k].trim() && k < 3) continue; break; }
    const key = m[1].toUpperCase(), v = m[2].trim();
    if (key === 'NAME') out.name = v.replace(/[`'"]/g, '');
    else if (key === 'CLAIM') out.claim = v;
    else out.uses.push(...v.split(/[,\s]+/).map((x) => x.replace(/[`'"]/g, '')).filter((x) => x && !/^(none|-)$/i.test(x)));
  }
  // Only blank lines go at either end: a trailing line holding a single space is an unchanged blank line of a diff
  // and counts in its hunk.
  return { ...out, body: lines.slice(k).join('\n').replace(/^\n+/, '').replace(/\n+$/, '') };
}
const header = (h: { name?: string; claim?: string; uses: string[] }) =>
  `${h.name ? `NAME: ${h.name}\n` : ''}${h.claim ? `CLAIM: ${h.claim}\n` : ''}${h.uses.length ? `USES: ${h.uses.join(', ')}\n` : ''}`;

/** Code tokens: names, numbers and symbols (comments count; a subject that minds sets size "lines"). */
const tokens = (s: string) => s.match(/[A-Za-z_][\w'.]*|\d+|[^\s\w]/g)?.length ?? 0;
/** A patch's size: the lines it adds and removes; text that is not a patch counts every non-empty line. */
const patchLines = (s: string) => {
  const ls = s.split('\n');
  const changed = ls.filter((l) => /^[+-](?![+-]{2} )/.test(l)).length;
  return /^(?:diff |--- |\+\+\+ |@@ )/m.test(s) ? changed : ls.filter((l) => l.trim()).length;
};
const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const mentions = (text: string, name: string) => new RegExp(`(?<![\\w.])${esc(name)}(?![\\w'])`).test(text);

/** Read a tasks file: a JSON array, or one object per line. */
export function readTasks(file: string): TaskRecord[] {
  const text = readFileSync(file, 'utf8').trim();
  const rows = text.startsWith('[') ? JSON.parse(text) as TaskRecord[] : text.split('\n').filter((l) => l.trim()).map((l, k) => { try { return JSON.parse(l) as TaskRecord; } catch (e) { throw new Error(`${file}, line ${k + 1}: ${(e as Error).message}`); } });
  return rows;
}

/** At most `n` checks at once. */
function limiter(n: number) {
  let running = 0;
  const queue: (() => void)[] = [];
  return async <T>(f: () => Promise<T>): Promise<T> => {
    if (running >= n) await new Promise<void>((r) => queue.push(r));
    running++;
    try { return await f(); } finally { running--; queue.shift()?.(); }
  };
}

/** Where a subject's checker runs on this machine: "checker" when it isolates the work itself (sandbox "none"),
 *  otherwise the box (src/sandbox.ts): Docker first, then sandbox-exec or bubblewrap; "none" only if OSO_UNSANDBOXED
 *  is set or the machine has no box (then nothing is run). */
export function subjectBox(check: DomainSpec['check']): Box | 'checker' {
  if ((check.sandbox ?? 'none') !== 'docker') return 'checker';
  if (process.env.OSO_UNSANDBOXED) return 'none';
  return pickBox(['docker', 'sandbox-exec', 'bwrap']);
}

/** Run the checker on one request. Never throws: a checker that fails, hangs or answers nonsense refuses the work,
 *  and says why (the run goes on). */
export function runChecker(dir: string, check: DomainSpec['check'], request: CheckRequest): Promise<CheckAnswer> {
  const seconds = check.timeout ?? 600;
  const env: Record<string, string> = { PATH: process.env.PATH ?? '/usr/bin:/bin', HOME: process.env.HOME ?? '/tmp', LANG: 'C.UTF-8', PYTHONDONTWRITEBYTECODE: '1' };
  for (const k of check.env ?? []) if (process.env[k] !== undefined) env[k] = process.env[k]!;
  let cmd: string, args: string[], scratch: string | undefined, container: string | undefined;
  const box = subjectBox(check);
  if (box === 'none' && !process.env.OSO_UNSANDBOXED) return Promise.resolve({ ok: false, errors: [`Not run: this subject's checker runs lab work, and there is ${noBoxHelp()}.`] });
  if (box === 'docker' && !hasBox('docker')) return Promise.resolve({ ok: false, errors: ['Not run: OSO_SANDBOX=docker, and Docker is not running on this machine.'] });
  if (box === 'sandbox-exec' || box === 'bwrap') {
    // The host's own command in a local box; it may write only to a scratch folder, removed after the check.
    scratch = mkdtempSync(join(tmpdir(), 'oso-check-'));
    env.HOME = env.TMPDIR = scratch;
    [cmd, args] = localBoxed(box, check.command, { read: dir, write: scratch });
  } else if (box === 'docker') {
    if (!check.image) return Promise.resolve({ ok: false, errors: ['Not run: domain.json sets check.sandbox "docker" but no check.image.'] });
    cmd = 'docker';
    container = containerName();
    args = ['run', '--rm', '-i', '--name', container, '--network', 'none', '--memory', '2g', '--pids-limit', '256', '--read-only', '--tmpfs', '/tmp:exec,size=512m', '-e', 'HOME=/tmp', '-e', 'TMPDIR=/tmp', '-e', 'PYTHONDONTWRITEBYTECODE=1',
      ...(check.env ?? []).flatMap((k) => (process.env[k] !== undefined ? ['-e', k] : [])), '-v', `${dir}:/domain:ro`, '-w', '/domain', check.image, ...check.command];
  } else [cmd, ...args] = check.command;
  return new Promise((resolve) => {
    let out = '', err = '', done = false;
    const finish = (a: CheckAnswer) => { if (!done) { done = true; clearTimeout(timer); if (scratch) rmSync(scratch, { recursive: true, force: true }); resolve(a); } };
    // Its own process group (detached), so a timeout stops the checker's children too, and the container by name.
    const p = track(spawn(cmd, args, { cwd: dir, env, stdio: ['pipe', 'pipe', 'pipe'], detached: true }), container);
    const timer = setTimeout(() => { stopWork(p, container); finish({ ok: false, errors: [`Not accepted: the check did not finish within ${seconds} seconds.`] }); }, seconds * 1000);
    p.stdout.on('data', (d) => { if (out.length < 4e6) out += d; });
    p.stderr.on('data', (d) => { if (err.length < 20_000) err += d; });
    p.on('error', (e) => finish({ ok: false, errors: [`Not run: the checker could not start (${cmd}: ${e.message}).`] }));
    p.on('close', (code) => {
      // The answer is the last line of standard output that is a JSON object, so a checker may print as it goes.
      const line = out.trim().split('\n').reverse().find((l) => l.trim().startsWith('{'));
      try {
        const a = JSON.parse(line ?? '') as CheckAnswer;
        if (typeof a.ok !== 'boolean') throw new Error('no ok');
        finish({ ok: a.ok, errors: Array.isArray(a.errors) ? a.errors.map(String) : a.ok ? [] : ['Not accepted.'], ...(Array.isArray(a.uses) ? { uses: a.uses.map(String) } : {}) });
      } catch {
        finish({ ok: false, errors: [`Not run: the checker gave no answer (exit ${code}). ${err.trim().split('\n').slice(-5).join('\n')}`.trim()] });
      }
    });
    p.stdin.on('error', () => {});
    p.stdin.end(JSON.stringify(request));
  });
}

/** A subject from its folder: domain.json, its tasks, and its checker. `set`: which of its sets (default: the first). */
export function commandDomain(dir: string, set?: string): Domain<CommandTask> {
  const folder = dir.split(/[\\/]/).filter(Boolean).pop()!;
  const specFile = join(dir, 'domain.json');
  let spec: DomainSpec;
  try { spec = JSON.parse(readFileSync(specFile, 'utf8')) as DomainSpec; } catch (e) { throw new Error(`domains/${folder}/domain.json: ${(e as Error).message}`); }
  // Its id is the folder's name under domains/ (domainFor checks the two agree); a folder loaded by path may differ.
  const id = spec.id ?? folder;
  const where = `domains/${id}`;
  const problems: string[] = [];
  if (!/^[a-z0-9][a-z0-9_-]*$/.test(id)) problems.push(`id ${id}: use lower-case letters, digits, - and _`);
  if (typeof spec.work !== 'string' || !spec.work) problems.push('work: say what the community does, e.g. "fixing real bugs in Python projects"');
  if (!spec.check || !Array.isArray(spec.check.command) || !spec.check.command.length) problems.push('check.command: the checker to run, e.g. ["python3", "check.py"]');
  const sets = spec.sets ?? (spec.tasks ? { main: spec.tasks } : {});
  if (!Object.keys(sets).length) problems.push('tasks: the tasks file, e.g. "tasks.json" (or sets: { "name": "file" })');
  if (problems.length) throw new Error(`${where}/domain.json: ${problems.join('; ')}`);
  const setName = set ?? Object.keys(sets)[0];
  if (!sets[setName]) throw new Error(`${where}: no set ${setName}; its sets: ${Object.keys(sets).join(', ')}`);
  const tasksFile = join(dir, sets[setName]);
  if (!existsSync(tasksFile)) throw new Error(`${where}: ${sets[setName]} is missing${existsSync(join(dir, 'README.md')) ? ` (see ${where}/README.md: it may be made by a script)` : ''}`);
  const records = readTasks(tasksFile);

  // --- The tasks, their names, and the map of what builds on what ---
  let hidden = 0, posted = 0;
  const rows = records.map((r, k) => {
    if (typeof r.statement !== 'string' || !r.statement.trim()) throw new Error(`${where}/${sets[setName]}: task ${k + 1} has no statement`);
    const isPosted = r.posted !== false;
    const publicId = String(r.id ?? (isPosted ? `T${++posted}` : `H-${String(++hidden).padStart(2, '0')}`));
    const short = String(r.name ?? publicId.toLowerCase().replace(/[^a-z0-9_]/g, '_'));
    if (!/^[A-Za-z_][\w-]*$/.test(short)) throw new Error(`${where}: task ${publicId}: name ${short} must be letters, digits, _ and -, starting with a letter`);
    return { r, publicId, short, isPosted };
  });
  const byKey = new Map<string, (typeof rows)[number]>();
  for (const x of rows) {
    for (const key of new Set([x.publicId, x.short])) {
      if (byKey.has(key) && byKey.get(key) !== x) throw new Error(`${where}: two tasks are called ${key}`);
      byKey.set(key, x);
    }
  }
  const usesOfRow = (x: (typeof rows)[number]) => (x.r.uses ?? []).map((u) => { const y = byKey.get(String(u)); if (!y) throw new Error(`${where}: task ${x.publicId} uses ${u}, which is not a task`); return y; });
  const depths = new Map<string, number>();
  const depth = (x: (typeof rows)[number], open: string[] = []): number => {
    if (depths.has(x.short)) return depths.get(x.short)!;
    if (open.includes(x.short)) throw new Error(`${where}: ${[...open, x.short].join(' → ')} build on each other in a cycle; no lab could add the first of them`);
    const d = 1 + Math.max(0, ...usesOfRow(x).map((y) => depth(y, [...open, x.short])));
    depths.set(x.short, d);
    return d;
  };
  const tasks: CommandTask[] = rows.map((x) => ({
    name: `${id}.${x.short}`, ns: id, short: x.short, signature: x.isPosted ? x.r.statement : (x.r.title ?? x.r.statement), depth: depth(x),
    posted: x.isPosted ? x.publicId : '', publicId: x.publicId, uses: usesOfRow(x).map((y) => `${id}.${y.short}`), area: String(x.r.area ?? id), record: x.r,
  }));
  if (!tasks.some((t) => t.posted)) throw new Error(`${where}/${sets[setName]}: no task is posted as a target`);

  const helpers = spec.helpers !== false;
  const fence = spec.fence ?? 'text', comment = spec.comment ?? '#', checker = spec.checker ?? 'Checker';
  const definitions = typeof spec.definitions === 'string' ? spec.definitions : Array.isArray(spec.definitions) ? spec.definitions.join('\n') : spec.definitions?.file ? readFileSync(join(dir, spec.definitions.file), 'utf8') : '';
  const size = (work: string) => { const body = splitHeader(work).body; return spec.size === 'lines' ? patchLines(body) : tokens(body); };
  const title = (t: CommandTask) => String(t.record.title ?? t.signature.split('\n')[0]).slice(0, 200);
  const limit = limiter(Math.max(1, spec.check.parallel ?? 4));
  const reserved = new Set([...(spec.reserved ?? []), ...tasks.filter((t) => t.posted).map((t) => t.short)]);

  /** The library results a work builds on, those they build on first, in an order that can be applied. */
  const closure = (names: string[], library: Citable[]) => {
    const byName = new Map(library.map((c) => [c.short, c]));
    const out: CheckRequest['library'] = [], seen = new Set<string>();
    const visit = (n: string, path: string[]) => {
      const c = byName.get(n);
      if (!c || seen.has(n) || path.includes(n)) return;
      const h = splitHeader(c.work ?? '');
      for (const u of h.uses) visit(u, [...path, n]);
      seen.add(n);
      out.push({ name: n, claim: c.signature, work: h.body, uses: h.uses });
    };
    for (const n of names) visit(n, []);
    return out;
  };
  /** Check one submission; `task` for a target, `w` for a helper. */
  const checkOne = async (task: CommandTask | null, w: { name?: string; claim?: string; code: string }, library: Citable[]): Promise<Checked> => {
    const h = splitHeader(w.code), known = new Set(library.map((c) => c.short));
    if (!h.body.trim()) return { ok: false, errors: ['The code block is empty: put the work in it.'], uses: [] };
    const missing = h.uses.filter((u) => !known.has(u));
    // Worded as the harness's name repair reads it, so a close library name is offered (or tried) in its place.
    if (missing.length) return { ok: false, errors: missing.map((u) => `Unknown identifier '${u}': USES names a result that is not in the library you can see.`), uses: [] };
    // What it builds on: its USES line, and with cite "mention" any library result its work names.
    const said = [...new Set([...h.uses, ...(spec.cite === 'mention' ? library.map((c) => c.short).filter((n) => n !== w.name && !h.uses.includes(n) && mentions(h.body, n)) : [])])];
    const request: CheckRequest = { kind: task ? 'target' : 'helper', dir, set: setName, task: task ? task.record : null, ...(w.name ? { name: w.name } : {}), ...(w.claim ? { claim: w.claim } : {}), work: h.body, uses: said, library: closure(said, library) };
    const a = await limit(() => runChecker(dir, spec.check, request));
    if (!a.ok) return { ok: false, errors: a.errors?.length ? a.errors : ['Not accepted.'], uses: [] };
    const full = (n: string) => library.find((c) => c.short === n)?.name;
    const uses = (a.uses ?? said).map(full).filter((x): x is string => !!x);
    // What it needs in order to be applied again: everything it builds on, whatever earned a share.
    const needs = said.map(full).filter((x): x is string => !!x);
    return { ok: true, errors: [], uses, needs, keep: header({ uses: said }) + h.body };
  };

  const unboxed = (spec.check.sandbox ?? 'none') === 'docker' && !!process.env.OSO_UNSANDBOXED;
  return {
    id,
    tasks,
    free: [], freeNames: [], isFree: () => false,
    files: [specFile, tasksFile, ...spec.check.command.map((c) => join(dir, c)).filter((f) => existsSync(f)), ...(spec.files ?? []).map((f) => join(dir, f))].map((f) => relative(ROOT, f)),
    plain: (publicId) => { const t = tasks.find((x) => x.publicId === publicId); return t ? title(t) : ''; },
    about: spec.about ? [spec.about] : [],
    reserved,
    ...(spec.bounty !== undefined ? { bounty: spec.bounty } : {}),
    citeName: (name) => name.split('.').pop()!,
    // A run says where its checks ran (its manifest), and one checked with no box says so in its summary.
    box: () => subjectBox(spec.check),
    ...(spec.caveats?.length || unboxed ? { caveats: [...(spec.caveats ?? []), ...(unboxed ? ['Checked with no sandbox (OSO_UNSANDBOXED=1): the lab work ran on the machine as it is. Fine for references and trusted work; not a safe setting for model-written work.'] : [])] } : {}),

    work: spec.work,
    fence, comment, checker,
    definitions,
    rules: () => spec.rules ?? `The check (${checker}) decides what is accepted. Build on library results by naming them in a USES line; their work is applied before yours.`,
    replyFormat: (o) => `Each turn, take exactly one action, and reply with exactly one \`\`\`${fence} code block holding the work. A reply looks like this:
ACTION: target <ID>
USES: <names of library results this builds on, or none>
\`\`\`${fence}
<the work>
\`\`\`
- To solve a posted target, start your reply with the line ACTION: target <ID>, then a USES line, then the work. ${checker} checks it against the target's hidden checks.${spec.brief ? ' The target list shows only titles: to read a target in full, reply with only the line ACTION: open <ID> (up to 3 a turn), then take your action.' : ''}
${o.conjectureBounty !== undefined ? `- To solve a posted conjecture, start with ACTION: conjecture <ID>, then a USES line, then the work. A conjecture is a result the community wants; it earns a bounty of ${o.conjectureBounty} when it is published.\n` : ''}${helpers ? `- To add a result of your own that others can build on (called a lemma here), start with ACTION: lemma <name> (letters, digits and _), then a line CLAIM: <one line: ${spec.helperClaim ?? 'what it gives'}>, then a USES line, then the work. It joins the library once it passes the check (${checker}). Choose results that bring a target within reach.${o.smallSteps ? ' Add one small result each turn.' : ''}` : '- Only targets can be submitted in this subject: there are no lemmas.'}
- The work of every result named in USES (and of what they build on) is applied before yours, in order: build on it, do not repeat it.`,
    statementLine: (t) => {
      const task = tasks.find((x) => x.short === t.short || (t.ns === id && x.signature === t.signature));
      if (spec.brief && task?.posted) return `${title(task)}   ${comment} ACTION: open ${task.publicId} to read it`;
      return t.signature.includes('\n') ? `\n${t.signature.replace(/^/gm, '    ')}` : t.signature;
    },
    libraryLine: (e) => `${e.name}: ${e.signature.split('\n')[0]}`,
    triedLine: (name, signature) => `${name ?? '?'}: ${signature.split('\n')[0]}`,
    plannerLemmaForm: 'lemma `<name>` and what its CLAIM should be',
    searchExample: spec.searchExample ?? 'parse error',
    ...(spec.brief ? { detail: (publicId: string) => { const t = tasks.find((x) => x.posted && x.publicId.toUpperCase() === publicId.toUpperCase()); return t ? `${t.publicId}: ${title(t)}\n\n${t.signature}` : null; } } : {}),

    parseReply: (text) => {
      const action = /ACTION:\s*(target|conjecture|lemma|helper)\b[ \t]*([A-Za-z0-9_-]*)/i.exec(text);
      if (action && action[1].toLowerCase() === 'helper') action[1] = 'lemma';
      const fences = [...text.matchAll(/```[^\n`]*\n([\s\S]*?)(?:```|$)/g)];
      const last = fences.at(-1);
      // Header lines may come before the fence (as asked) or as the block's first lines; the name may be on the ACTION line.
      const before = last ? text.slice(action ? action.index + action[0].length : 0, last.index) : '';
      const outside = splitHeader(before.split('\n').filter((l) => /^\s*(NAME|CLAIM|USES)\s*:/i.test(l)).join('\n'));
      const inside = splitHeader(last ? last[1] : '');
      const name = inside.name ?? outside.name ?? (action && action[1].toLowerCase() === 'lemma' && action[2] ? action[2] : undefined);
      const body = last ? inside.body : '';
      if (!body.trim()) return { action, code: null };
      return { action, code: header({ ...(name ? { name } : {}), ...((inside.claim ?? outside.claim) ? { claim: inside.claim ?? outside.claim } : {}), uses: [...new Set([...outside.uses, ...inside.uses])] }) + body };
    },
    formatError: `Start with ACTION: target <ID>${helpers ? ' or ACTION: lemma <name> with a CLAIM line' : ''}, then a USES line, then one \`\`\`${fence} code block holding the work.`,
    parseWritten: (code) => {
      const h = splitHeader(code);
      if (!helpers || !h.name || !/^[A-Za-z_]\w*$/.test(h.name) || !h.claim || !h.body.trim()) return null;
      return { name: h.name, signature: h.claim, proof: header({ uses: h.uses }) + h.body };
    },
    writtenError: (code) => {
      if (!helpers) return 'This subject has no lemmas: only posted targets can be submitted (ACTION: target <ID>).';
      const h = splitHeader(code);
      return !h.name ? 'Name it: ACTION: lemma <name> (letters, digits and _).' : !/^[A-Za-z_]\w*$/.test(h.name) ? `${h.name} is not a name: use letters, digits and _, starting with a letter.` : !h.claim ? 'Give a CLAIM: line saying in one line what it gives.' : 'Put the work in the code block.';
    },
    answerBody: (code) => { const h = splitHeader(code); return header({ uses: h.uses }) + h.body; },
    size,

    checkAnswer: (statement, work, library) => {
      // By name first: two targets could share a statement but not a name. The statement only when no name matches.
      const task = tasks.find((t) => t.posted && t.short === statement.short) ?? tasks.find((t) => t.posted && t.signature === statement.signature) ?? tasks.find((t) => t.short === statement.short);
      if (!task) return Promise.resolve({ ok: false, errors: ['That is not a posted target.'], uses: [] });
      return checkOne(task, { code: work }, library);
    },
    checkWritten: (w: Written, library) => checkOne(null, { name: w.name, claim: w.signature, code: w.proof }, library),
    trivial: async () => false,
    restates: async () => false,
    sameAs: async () => false,

    // The reference, citing what it builds on (the task's uses, and any USES line of its own) by the names those
    // results have in this community, as a lab would. With cite "mention" its work names them too, so they are renamed there.
    referenceWork: (task, names) => {
      const h = splitHeader(String(task.record.reference ?? ''));
      let body = h.body;
      if (spec.cite === 'mention') for (const [short, name] of names) if (name !== short) body = body.replace(new RegExp(`(?<![\\w.])${esc(short)}(?![\\w'])`, 'g'), name);
      const cites = [...new Set([...h.uses, ...task.uses.map((u) => u.split('.').pop()!)].map((u) => names.get(u) ?? u))];
      return header({ uses: cites }) + body;
    },
    writtenCode: (task, work) => { const h = splitHeader(work); return header({ name: task.short, claim: task.signature.split('\n')[0], uses: h.uses }) + h.body; },
  };
}

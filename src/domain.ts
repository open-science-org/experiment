// What the community harness needs from a subject (a "domain"): its problems, how a lab's reply is read, how a result
// is checked, and the few words in the prompts that are about the subject. Everything else in the harness (the rules,
// money, publishing, flow-back, search, the summaries) is the same for every subject.
//
// Lean theorem proving is the first domain (src/lean/domain.ts). A coding domain gives the same things for functions
// checked by hidden tests: a result is a function, its statement is its signature and contract, its "proof" its body.
import { existsSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join, resolve } from 'node:path';
import { codeDomain } from './code/domain.ts';
import { commandDomain } from './command/domain.ts';
import { leanDomain } from './lean/domain.ts';
import { ROOT } from './paths.ts';

/** One problem of a set: a posted target, or a hidden step of the reference solution. */
export interface DomainTask {
  /** Full name, unique in the set. */ name: string;
  /** Where it lives (a namespace or module), and its name there. */ ns: string; short: string;
  /** The statement, as written after the name. */ signature: string;
  /** How deep it sits in the reference solution (1: rests on nothing). */ depth: number;
  /** The id it is posted under as a target ('' for a hidden step), and the id labs and logs call it by. */ posted: string; publicId: string;
  /** The results its reference solution uses directly, by full name. */ uses: string[];
  /** The part of the set it belongs to (a short key; the map on the Live page groups by it). */ area?: string;
}
/** A result a submission may cite: something from the library, or given for free. */
export interface Citable { name: string; ns: string; short: string; signature: string; /** The result's own text, where a submission needs it to run (code; Lean cites by statement alone). */ work?: string; /** A second name it may be called by (code, since 2026-12-17: a solved target by its posted name, e.g. `balanced` for `target_T5`). */ alias?: string }
/** A new result as a lab wrote it: its name, statement, and the work that establishes it. */
export interface Written { name: string; signature: string; proof: string }
export interface Checked { ok: boolean; errors: string[]; /** Full names of the library results it used: the list rewards flow back along. */ uses: string[]; /** Full names of every library result it needs in order to run, when that is more than `uses` (code: wrappers and folded tiny functions earn nothing but must be there). Publishing follows this list. */ needs?: string[]; /** Text the library must keep with the result so later submissions can run with it. */ keep?: string }

export interface Domain<T extends DomainTask = DomainTask> {
  id: string;
  // --- The problem set ---
  tasks: T[];
  /** Results every lab may cite from the start, and their short names. */
  free: Citable[]; freeNames: string[];
  /** Is this full name one of the results given for free (they are not counted among what a submission used)? */
  isFree(name: string): boolean;
  /** The files that define the problem set, from the repository's root: a run's manifest records their hashes. */
  files: string[];
  /** For the Live page: a posted target in plain words, and a line about each part of the set. */
  plain(publicId: string): string;
  about: string[];
  /** Names a new result may not take. */
  reserved: Set<string>;

  // --- Words in the prompts ---
  /** What the community does, after "a research community": "proving theorems in Lean 4 (…)". */
  work: string;
  /** The code fence's language tag, and what starts a comment in it. */
  fence: string; comment: string;
  /** The definitions every lab is shown. */
  definitions: string;
  /** The paragraph on what a submission may and may not use; `mint`: what a new result earns by itself. */
  rules(mint: number): string;
  /** How a turn's reply is laid out: the example and the lines for a target, a conjecture and a new result. */
  replyFormat(o: { conjectureBounty?: number; smallSteps?: boolean }): string;
  /** A posted statement as labs see it. */
  statementLine(t: { ns: string; signature: string; short?: string }): string;
  /** A library result as labs see it (who holds it is added by the harness). */
  libraryLine(e: { ns: string; name: string; signature: string; target?: string }): string;
  /** A failed try at a new result, for the list of recent failures. */
  triedLine(name: string | undefined, signature: string): string;
  /** The planner's line for assigning a new result. */
  plannerLemmaForm: string;
  /** What the checker is called in a failure line ("Lean"). */
  checker: string;
  /** Words a lab might search the library for, as an example in the prompt. */
  searchExample: string;
  /** For subjects whose statements are long (a bug report with the code around it): the full text of a posted target,
   *  which a lab asks for with ACTION: open <ID>; the target list then shows only `statementLine`. Unset: every
   *  statement is short enough to be shown whole each turn (Lean, code). */
  detail?: (publicId: string) => string | null;
  /** Caveats every run on this subject carries in its summary (rules that differ from the Lean runs). */
  caveats?: string[];
  /** Where lab work runs while it is checked on this machine (src/sandbox.ts): docker, sandbox-exec, bwrap, none, or
   *  checker (the checker isolates it itself). A run's manifest records it. Lean proofs are only type-checked: unset. */
  box?: () => string;

  // --- Reading a reply ---
  parseReply(text: string): { action: RegExpExecArray | null; code: string | null };
  /** Said to a lab whose reply had no action or no code. */
  formatError: string;
  /** A new result from a reply's code, or null with the reason to tell the lab. */
  parseWritten(code: string): Written | null;
  writtenError(code: string): string;
  /** The work for a posted statement, from a reply's code (the statement in front, if any, dropped). */
  answerBody(code: string): string;
  /** The size of a piece of work: the measure flow-back is split by, and the proof-size reward. */
  size(work: string): number;
  /** Every target pays this bounty, whatever its depth. Unset: 4 · 2^(depth − 1), as in every run before 2026-12-09. */
  bounty?: number;
  /** The name a library result goes by inside a piece of work, from its full name. Unset: the full name (Lean). */
  citeName?: (name: string) => string;

  // --- Checking ---
  /** Does this work establish the posted statement, citing only the library given? */
  checkAnswer(statement: { ns: string; signature: string; short?: string }, work: string, library: Citable[], allowGrind?: boolean): Promise<Checked>;
  /** Does a new result's work establish its own statement? */
  checkWritten(w: Written, library: Citable[], allowGrind?: boolean): Promise<Checked>;
  /** A statement so easy it earns nothing by itself. */
  trivial(signature: string): Promise<boolean>;
  /** A statement one step from a published result (a renaming, say): not new. */
  restates(signature: string, published: string[], library: Citable[]): Promise<boolean>;
  /** Lookup: is the statement a result already in the library, as it stands (the same fact, or that fact with its
   *  variables filled in), without unfolding any definition? Stricter than `restates`, which also accepts what
   *  follows by unfolding (a ^ 1 = a from 1 * a = a): that is a result of its own. */
  sameAs(signature: string, existing: string[], library: Citable[]): Promise<boolean>;

  // --- Stand-in labs (tests without a model) ---
  /** The reference work for a task, citing results by the names given (short name -> name in this community). */
  referenceWork(task: T, names: Map<string, string>): string;
  /** A reply's code for a new result with this work. */
  writtenCode(task: T, work: string): string;
}

/** Where subjects added as plug-ins live: one folder each, `domains/<id>/` (docs/new-domain.md). */
export const DOMAINS_DIR = join(ROOT, 'domains');
/** The subjects built into the harness; every other one is a folder under domains/. */
export const BUILT_IN = ['lean', 'code'] as const;

/** Every subject a run can name: the built-in ones, then each folder under domains/ with a domain.json or domain.ts
 *  (folders starting with _ or . are not subjects: _template is the starting point for a new one). */
export function listDomains(): string[] {
  const plugins = existsSync(DOMAINS_DIR) ? readdirSync(DOMAINS_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory() && !/^[_.]/.test(d.name) && (existsSync(join(DOMAINS_DIR, d.name, 'domain.json')) || existsSync(join(DOMAINS_DIR, d.name, 'domain.ts'))))
    .map((d) => d.name).sort() : [];
  return [...BUILT_IN, ...plugins];
}

/** What a subject folder's domain.ts exports: a function from the run's options to the subject. */
export type DomainFactory = (o: { problems?: string; maxSize?: number; dir: string }) => Domain;

const loaded = new Map<string, Domain>();
/** The domain a run uses. Runs without the option are Lean runs (every run before 2026-12). A subject that is not
 *  built in is loaded from domains/<id>/: its domain.ts if it has one (full control, in TypeScript), otherwise its
 *  domain.json (a subject described as data, checked by any program: src/command/domain.ts). Loaded once per set. */
export function domainFor(o: { domain?: string; problems?: string; maxSize?: number }): Domain {
  const id = o.domain ?? 'lean';
  if (id === 'lean') return leanDomain(o.problems as never) as unknown as Domain;
  // A run with no set named is the smallest one ('main' is the Lean default the harness fills in).
  if (id === 'code') return codeDomain(o.problems && o.problems !== 'main' ? o.problems : 'tiny', o.maxSize) as unknown as Domain;
  // A path (./my-subject, /abs/path) loads a subject folder from anywhere: for working on one before it joins domains/.
  const isPath = /^(?:\.{1,2}[\\/]|[\\/]|[A-Za-z]:[\\/])/.test(id);
  if (!isPath && !/^[a-z0-9][a-z0-9_-]*$/.test(id)) throw new Error(`unknown domain ${id}: a subject's id is lower-case letters, digits, - and _ (or a path to its folder)`);
  const dir = isPath ? resolve(id) : join(DOMAINS_DIR, id), problems = o.problems && o.problems !== 'main' ? o.problems : undefined;
  const key = `${id}|${problems ?? ''}|${o.maxSize ?? ''}`;
  if (loaded.has(key)) return loaded.get(key)!;
  let d: Domain;
  if (existsSync(join(dir, 'domain.ts'))) {
    // Loaded synchronously (require of an ES module, Node 22.12+), so every caller can stay synchronous.
    const mod = createRequire(import.meta.url)(join(dir, 'domain.ts')) as { default?: DomainFactory };
    if (typeof mod.default !== 'function') throw new Error(`domains/${id}/domain.ts must export a default function (options) => Domain`);
    d = mod.default({ ...(problems ? { problems } : {}), ...(o.maxSize !== undefined ? { maxSize: o.maxSize } : {}), dir });
  } else if (existsSync(join(dir, 'domain.json'))) d = commandDomain(dir, problems) as unknown as Domain;
  else throw new Error(isPath ? `${dir} has no domain.json or domain.ts` : `unknown domain ${id}; known: ${listDomains().join(', ')} (a new one is a folder domains/<id>/: see docs/new-domain.md)`);
  if (!isPath && d.id !== id) throw new Error(`domains/${id}: the subject says its id is ${d.id}; it must be the folder's name, ${id}`);
  loaded.set(key, d);
  return d;
}

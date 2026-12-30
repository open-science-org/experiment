// Points for research: questions, results and checks, under the shared run's rule (scripts/shared.ts).
// One file per contribution in research/records/, added by a pull request; the file name is its id.
//
//   node scripts/research.ts            the status of every result and everyone's points
//   node scripts/research.ts --json     the same, as JSON
//   node scripts/research.ts --pr-author <account> --base <ref>
//                                       for CI: the records a pull request adds are its author's, and it changes no others
//
// Rules (research/README.md): a question carries a bounty. It is paid once, to the first result that answers it
// and is verified: checked by someone on another GitHub account, who recomputed its numbers. The author keeps α
// (0.2, as in the shared run); the rest flows back in equal shares to the records the result builds on, and on
// down. A record with nothing under it keeps all that reaches it. The first check of a result earns CHECK_SHARE
// of the question's bounty whatever its verdict, so that finding a fault pays as much as confirming; at most
// MAX_PAID_CHECKS checks are paid for one question, so posting results only to have them checked mints nothing more.
// A claim is optional: it says "I am checking this result", and for CLAIM_DAYS nobody else's check of it is accepted,
// so two people do not do the same check for one payment. A check needs no claim.
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { ALPHA } from './shared.ts';

export const CHECK_SHARE = 0.1;
/** The most checks paid for one question (the earliest first checks of its results). */
export const MAX_PAID_CHECKS = 3;
/** How long a claim holds a result for its claimant. One claim per account per result, so it cannot be renewed. */
export const CLAIM_DAYS = 7;
export const RECORDS = resolve('research', 'records');

interface Base { id: string; /** The GitHub account of the pull request that added the record. */ by: string; /** The day it was added (YYYY-MM-DD, or a full ISO time). */ at: string }
export interface Question extends Base { kind: 'question'; text: string; bounty: number; /** 'finding': design fixed in advance, 5 or more runs per setup; 'lead': a first look. */ grade: 'finding' | 'lead'; issue?: number }
export interface Result extends Base { kind: 'result'; question: string; /** Where the result is: a run folder under results/, or a section of a document. */ where: string; claim: string; /** Ids of the records it rests on: earlier results, or checks that found a fault it corrects. */ buildsOn: string[] }
export interface Check extends Base { kind: 'check'; of: string; verdict: 'verified' | 'contested'; /** What was recomputed from the saved data, and what came out. At least one. */ recomputed: { what: string; reported: string; got: string }[]; note?: string }
export interface Claim extends Base { kind: 'claim'; /** The result its author is about to check. */ of: string }
export type Rec = Question | Result | Check | Claim;

export function load(dir = RECORDS): Rec[] {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).filter((f) => f.endsWith('.json')).sort().map((f) => ({ ...JSON.parse(readFileSync(join(dir, f), 'utf8')), id: f.replace(/\.json$/, '') }) as Rec);
}

const LETTER: Record<string, string> = { question: 'Q', result: 'R', check: 'C', claim: 'K' };
const same = (a: string, b: string) => a.toLowerCase() === b.toLowerCase();
/** Checks in the order they were made (then by id, so the order never depends on the file system). */
const inOrder = <T extends Base>(xs: T[]) => [...xs].sort((a, b) => a.at.localeCompare(b.at) || a.id.localeCompare(b.id));

const DAY = 86_400_000;
/** The first day a claim no longer holds. */
export const claimEnds = (c: Claim) => new Date(Date.parse(c.at.slice(0, 10)) + CLAIM_DAYS * DAY).toISOString().slice(0, 10);
/** Whether time a is strictly before time b. Both full ISO times: compare them. Otherwise only by day, so two
 *  records on the same day count as neither before the other. */
const before = (a: string, b: string) => a.length > 10 && b.length > 10 ? Date.parse(a) < Date.parse(b) : a.slice(0, 10) < b.slice(0, 10);
/** The claim, if any, that holds a result at a time (a day, or a full ISO time): made by then, not run out, and its
 *  claimant has not checked before then. A claimant's check on the same day as another account's, with dates only,
 *  does not free the hold for that other check. */
export function heldBy(result: string, on: string, recs: Rec[]): Claim | undefined {
  return inOrder(recs.filter((r): r is Claim => r.kind === 'claim' && r.of === result)).find((k) => !before(on, k.at) && on.slice(0, 10) < claimEnds(k)
    && !recs.some((c) => c.kind === 'check' && c.of === result && same(c.by, k.by) && before(c.at, on)));
}

/** The result ids a result reaches by following buildsOn through results, if that path comes back to it. */
function cycleFrom(start: Result, byId: Map<string, Rec>): string[] | undefined {
  const walk = (id: string, path: string[]): string[] | undefined => {
    const r = byId.get(id);
    if (r?.kind !== 'result' || !Array.isArray(r.buildsOn)) return undefined;
    for (const b of r.buildsOn) {
      if (b === start.id) return [...path, b];
      if (path.includes(b)) continue;
      const found = walk(b, [...path, b]);
      if (found) return found;
    }
    return undefined;
  };
  return walk(start.id, [start.id]);
}

/** Everything wrong with the records; empty when they are sound. */
export function problems(recs: Rec[]): string[] {
  const bad: string[] = [], byId = new Map(recs.map((r) => [r.id, r]));
  for (const r of recs) {
    const say = (m: string) => bad.push(`${r.id}: ${m}`);
    if (!/^[QRCK]-[a-z0-9][a-z0-9.-]*$/.test(r.id)) say('the file name must be Q-, R-, C- or K- and then lower-case letters, digits, dots or dashes');
    else if (r.id[0] !== LETTER[r.kind]) say(`a ${r.kind} must be named ${LETTER[r.kind] ?? '?'}-...`);
    if (!r.by || !/^[A-Za-z0-9-]+$/.test(r.by)) say('"by" must be a GitHub account name');
    if (!/^\d{4}-\d{2}-\d{2}/.test(r.at ?? '') || Number.isNaN(Date.parse(r.at))) say('"at" must be a date (YYYY-MM-DD)');
    if (r.kind === 'question') {
      if (!r.text?.trim()) say('a question needs its text');
      if (!(r.bounty > 0)) say('a question needs a bounty above 0');
      if (r.grade !== 'finding' && r.grade !== 'lead') say('"grade" is finding or lead');
    } else if (r.kind === 'result') {
      const q = byId.get(r.question);
      if (q?.kind !== 'question') say(`its question ${r.question} is not a question record`);
      else if (before(r.at, q.at)) say(`it is dated before its question ${q.id}`);
      if (!r.where?.trim() || !r.claim?.trim()) say('a result needs "where" and "claim"');
      if (!Array.isArray(r.buildsOn)) say('"buildsOn" must be a list (empty if it rests on nothing here)');
      else for (const b of r.buildsOn) {
        const p = byId.get(b);
        if (!p || (p.kind !== 'result' && p.kind !== 'check')) say(`builds on ${b}, which is not a result or a check`);
        else if (b === r.id) say('builds on itself');
        else if (before(r.at, p.at)) say(`builds on ${b}, which is dated later`);
      }
      const loop = Array.isArray(r.buildsOn) && !r.buildsOn.includes(r.id) ? cycleFrom(r, byId) : undefined;
      if (loop) say(`builds on itself through ${loop.join(' -> ')}`);
      if (new Set(r.buildsOn ?? []).size !== (r.buildsOn ?? []).length) say('"buildsOn" names a record twice');
    } else if (r.kind === 'check') {
      const t = byId.get(r.of);
      if (t?.kind !== 'result') say(`checks ${r.of}, which is not a result`);
      else {
        if (same(t.by, r.by)) say(`${r.by} cannot check their own result`);
        if (before(r.at, t.at)) say(`it is dated before the result ${t.id}`);
        const held = heldBy(t.id, r.at, recs.filter((x) => x !== r));
        if (held && !same(held.by, r.by)) say(`${t.id} is claimed by ${held.by} until ${claimEnds(held)}`);
      }
      if (r.verdict !== 'verified' && r.verdict !== 'contested') say('"verdict" is verified or contested');
      if (!Array.isArray(r.recomputed) || !r.recomputed.length || r.recomputed.some((x) => !x?.what || x.reported === undefined || x.got === undefined)) say('a check must recompute at least one number: "recomputed" lists what, reported and got');
      else if (r.verdict === 'contested' && r.recomputed.every((x) => String(x.reported) === String(x.got)) && !r.note?.trim()) say('a contested check must show a number that did not reproduce, or say in "note" what is wrong');
    } else if (r.kind === 'claim') {
      const t = byId.get(r.of);
      if (t?.kind !== 'result') say(`claims ${r.of}, which is not a result`);
      else {
        if (same(t.by, r.by)) say(`${r.by} cannot claim the check of their own result`);
        if (before(r.at, t.at)) say(`it is dated before the result ${t.id}`);
        if (recs.some((x) => x !== r && x.kind === 'claim' && x.of === r.of && same(x.by, r.by))) say(`${r.by} has claimed ${t.id} before; a claim cannot be renewed`);
        const held = heldBy(t.id, r.at, recs.filter((x) => x !== r && !(x.kind === 'claim' && inOrder([x, r])[0] === r)));
        if (held && !same(held.by, r.by)) say(`${t.id} is already claimed by ${held.by} until ${claimEnds(held)}`);
      }
    } else say('"kind" is question, result, check or claim');
  }
  return bad;
}

export type Status = 'unverified' | 'verified' | 'contested';
/** A result's status: each account's latest check counts once. It is contested while as many accounts contest it
 *  as verify it, so one contest stops payment until another account's check settles it: a third account verifying
 *  makes it verified again, a second contest keeps it contested. */
export function statusOf(result: Result, recs: Rec[]): Status {
  const latest = new Map<string, Check>();
  for (const c of inOrder(recs.filter((r): r is Check => r.kind === 'check' && r.of === result.id))) latest.set(c.by.toLowerCase(), c);
  const verdicts = [...latest.values()].map((c) => c.verdict);
  if (!verdicts.length) return 'unverified';
  const against = verdicts.filter((v) => v === 'contested').length;
  return against && against >= verdicts.length - against ? 'contested' : 'verified';
}

/** How an account's research points came to it, as in the shared run (scripts/shared.ts, Split): `kept` is its
 *  own share of a bounty its verified result earned; `flowBackOwn` and `flowBackOthers` reached its earlier results
 *  and checks through buildsOn, from a bounty its own result earned (own) or another account's (others), whatever
 *  records the value passed through; `checks` is what its first checks earned. Not rounded; they add up to its points. */
export interface ResearchSplit { kept: number; flowBackOwn: number; flowBackOthers: number; checks: number }

/** Everyone's points. A result is paid when it is the first verified answer to its question; a contested result
 *  is paid nothing, and neither is what it builds on, until a later result puts it right. A result that was contested
 *  and then verified again counts from the day it was verified again, so it cannot take the bounty back from a
 *  result that stood verified in between. */
export function points(recs: Rec[]) {
  const byId = new Map(recs.map((r) => [r.id, r]));
  const earned = new Map<string, number>(), people = new Map<string, number>(), split = new Map<string, ResearchSplit>();
  const give = (id: string, by: string, v: number, part: keyof ResearchSplit) => {
    earned.set(id, (earned.get(id) ?? 0) + v); people.set(by, (people.get(by) ?? 0) + v);
    const sp = split.get(by) ?? { kept: 0, flowBackOwn: 0, flowBackOthers: 0, checks: 0 };
    split.set(by, sp); sp[part] += v;
  };
  // `from`: the account whose verified result earned the bounty this value is part of; `seen` is empty only for
  // that result itself.
  const pay = (id: string, v: number, seen: Set<string>, from: string) => {
    const r = byId.get(id)!;
    const parents = r.kind === 'result' ? r.buildsOn.filter((b) => byId.has(b) && !seen.has(b)) : [];
    give(id, r.by, parents.length ? ALPHA * v : v, !seen.size ? 'kept' : same(r.by, from) ? 'flowBackOwn' : 'flowBackOthers');
    for (const p of parents) pay(p, ((1 - ALPHA) * v) / parents.length, new Set([...seen, id]), from);
  };
  const results = recs.filter((r): r is Result => r.kind === 'result'), answered = new Map<string, string>();
  // Since when a result has stood verified: replay its checks in order and take the check that last turned its
  // status to verified. Only results that stand verified now are paid.
  const verifiedAt = (r: Result) => {
    const checks = inOrder(recs.filter((c): c is Check => c.kind === 'check' && c.of === r.id));
    let since = r.at, was: Status = 'unverified';
    for (let i = 0; i < checks.length; i++) {
      const now = statusOf(r, checks.slice(0, i + 1));
      if (now === 'verified' && was !== 'verified') since = checks[i].at;
      was = now;
    }
    return since;
  };
  for (const r of results.filter((x) => statusOf(x, recs) === 'verified').sort((a, b) => verifiedAt(a).localeCompare(verifiedAt(b)) || a.id.localeCompare(b.id))) {
    const q = byId.get(r.question);
    if (q?.kind !== 'question' || answered.has(q.id)) continue;
    answered.set(q.id, r.id);
    pay(r.id, q.bounty, new Set(), r.by);
  }
  // The first check of each result, whatever it found: the earliest MAX_PAID_CHECKS of them for each question.
  const firsts = results.flatMap((r) => { const first = inOrder(recs.filter((c): c is Check => c.kind === 'check' && c.of === r.id))[0]; return first ? [first] : []; });
  const paidChecks = new Map<string, number>();
  for (const first of inOrder(firsts)) {
    const q = byId.get((byId.get(first.of) as Result).question);
    if (q?.kind !== 'question' || (paidChecks.get(q.id) ?? 0) >= MAX_PAID_CHECKS) continue;
    paidChecks.set(q.id, (paidChecks.get(q.id) ?? 0) + 1);
    give(first.id, first.by, CHECK_SHARE * q.bounty, 'checks');
  }
  const round = (m: Map<string, number>) => Object.fromEntries([...m].map(([k, v]) => [k, Math.round(v * 10) / 10]));
  return { records: round(earned), people: round(people), split: Object.fromEntries(split), answered: Object.fromEntries(answered) };
}

/** What the command prints: open questions, each result's status, and the points. */
export function summary(recs: Rec[], today = new Date().toISOString().slice(0, 10)) {
  const p = points(recs), results = recs.filter((r): r is Result => r.kind === 'result');
  return {
    alpha: ALPHA, checkShare: CHECK_SHARE,
    questions: recs.filter((r): r is Question => r.kind === 'question').map((q) => ({ id: q.id, grade: q.grade, bounty: q.bounty, answeredBy: p.answered[q.id] ?? null, text: q.text })),
    results: results.map((r) => { const k0 = heldBy(r.id, today, recs), k = k0 && !recs.some((c) => c.kind === 'check' && c.of === r.id && same(c.by, k0.by)) ? k0 : undefined; return { id: r.id, by: r.by, question: r.question, status: statusOf(r, recs), claimedBy: k?.by ?? null, claimedUntil: k ? claimEnds(k) : null, buildsOn: r.buildsOn, points: p.records[r.id] ?? 0, where: r.where }; }),
    checks: recs.filter((r): r is Check => r.kind === 'check').map((c) => ({ id: c.id, by: c.by, of: c.of, verdict: c.verdict, points: p.records[c.id] ?? 0 })),
    people: Object.entries(p.people).sort((a, b) => b[1] - a[1]).map(([name, pts]) => ({ name, points: pts, split: p.split[name] })),
  };
}

/** What is wrong with the records a pull request touches: each added record must be its author's, and no merged
 *  record may change or go (a correction is a new record). `changes` is `git diff --name-status` of the records. */
export function prProblems(author: string, changes: string, read: (file: string) => string, today = new Date().toISOString().slice(0, 10)): string[] {
  const bad: string[] = [];
  for (const line of changes.split('\n').filter(Boolean)) {
    const [status, ...files] = line.split('\t'), file = files[files.length - 1];
    if (!file.endsWith('.json')) continue;
    if (status !== 'A') { bad.push(`${file}: a merged record is never changed, renamed or removed; add a new record that corrects it`); continue; }
    let rec: { by?: unknown; at?: unknown };
    try { rec = JSON.parse(read(file)); } catch { bad.push(`${file}: not valid JSON`); continue; }
    if (typeof rec.by !== 'string' || !same(rec.by, author)) bad.push(`${file}: "by" is ${JSON.stringify(rec.by)}, but the pull request is ${author}'s`);
    // Who came first is decided by "at", so it must be the day the record is added: within a day of this check.
    const at = typeof rec.at === 'string' ? Date.parse(rec.at.slice(0, 10)) : NaN, now = Date.parse(today);
    if (Number.isNaN(at) || Math.abs(at - now) > DAY) bad.push(`${file}: "at" is ${JSON.stringify(rec.at)}, but a record must carry the day it is added (${today}, give or take a day)`);
  }
  return bad;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const arg = (name: string) => { const i = process.argv.indexOf(name); return i < 0 ? undefined : process.argv[i + 1]; };
  const author = arg('--pr-author');
  if (author !== undefined) {
    const base = arg('--base');
    if (!author || !base) { console.error('usage: --pr-author <account> --base <ref>'); process.exit(2); }
    const changes = execFileSync('git', ['diff', '--name-status', `${base}...HEAD`, '--', 'research/records'], { encoding: 'utf8' });
    const wrong = prProblems(author, changes, (f) => readFileSync(f, 'utf8'));
    if (wrong.length) { console.error(wrong.join('\n')); process.exit(1); }
    console.log(`records in this pull request: ${changes.split('\n').filter(Boolean).length}, all added by ${author}`);
    process.exit(0);
  }
  const recs = load(), bad = problems(recs);
  if (bad.length) { console.error(bad.join('\n')); process.exit(1); }
  const s = summary(recs);
  if (process.argv.includes('--json')) console.log(JSON.stringify(s, null, 1));
  else {
    console.log(`Questions (α ${s.alpha}; the first check of a result earns ${s.checkShare * 100}% of the bounty, at most ${MAX_PAID_CHECKS} checks a question)`);
    for (const q of s.questions) console.log(`  ${q.id}  ${q.grade}, bounty ${q.bounty}, ${q.answeredBy ? `answered by ${q.answeredBy}` : 'open'}\n      ${q.text}`);
    console.log('\nResults');
    for (const r of s.results) console.log(`  ${r.id}  ${r.status}, by ${r.by}, for ${r.question}, ${r.points} points${r.claimedBy ? `  <- being checked by ${r.claimedBy} until ${r.claimedUntil}` : r.status === 'unverified' ? '  <- open for a check' : ''}`);
    if (s.checks.length) { console.log('\nChecks'); for (const c of s.checks) console.log(`  ${c.id}  ${c.verdict}, by ${c.by}, of ${c.of}, ${c.points} points`); }
    console.log('\nPoints');
    for (const x of s.people) console.log(`  ${x.name}  ${x.points}`);
    if (!s.people.length) console.log('  none paid yet');
  }
}

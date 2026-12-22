// Points for research: questions, results and checks, under the shared run's rule (scripts/shared.ts).
// One file per contribution in research/records/, added by a pull request; the file name is its id.
//
//   node scripts/research.ts            the status of every result and everyone's points
//   node scripts/research.ts --json     the same, as JSON
//
// Rules (research/README.md): a question carries a bounty. It is paid once, to the first result that answers it
// and is verified: checked by someone on another GitHub account, who recomputed its numbers. The author keeps α
// (0.2, as in the shared run); the rest flows back in equal shares to the records the result builds on, and on
// down. A record with nothing under it keeps all that reaches it. The first check of a result earns CHECK_SHARE
// of the question's bounty whatever its verdict, so that finding a fault pays as much as confirming.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { ALPHA } from './shared.ts';

export const CHECK_SHARE = 0.1;
export const RECORDS = resolve('research', 'records');

interface Base { id: string; /** The GitHub account of the pull request that added the record. */ by: string; /** The day it was added (YYYY-MM-DD, or a full ISO time). */ at: string }
export interface Question extends Base { kind: 'question'; text: string; bounty: number; /** 'finding': design fixed in advance, 5 or more runs per setup; 'lead': a first look. */ grade: 'finding' | 'lead'; issue?: number }
export interface Result extends Base { kind: 'result'; question: string; /** Where the result is: a run folder under results/, or a section of a document. */ where: string; claim: string; /** Ids of the records it rests on: earlier results, or checks that found a fault it corrects. */ buildsOn: string[] }
export interface Check extends Base { kind: 'check'; of: string; verdict: 'verified' | 'contested'; /** What was recomputed from the saved data, and what came out. At least one. */ recomputed: { what: string; reported: string; got: string }[]; note?: string }
export type Rec = Question | Result | Check;

export function load(dir = RECORDS): Rec[] {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).filter((f) => f.endsWith('.json')).sort().map((f) => ({ ...JSON.parse(readFileSync(join(dir, f), 'utf8')), id: f.replace(/\.json$/, '') }) as Rec);
}

const same = (a: string, b: string) => a.toLowerCase() === b.toLowerCase();
/** Checks in the order they were made (then by id, so the order never depends on the file system). */
const inOrder = <T extends Base>(xs: T[]) => [...xs].sort((a, b) => a.at.localeCompare(b.at) || a.id.localeCompare(b.id));

/** Everything wrong with the records; empty when they are sound. */
export function problems(recs: Rec[]): string[] {
  const bad: string[] = [], byId = new Map(recs.map((r) => [r.id, r]));
  for (const r of recs) {
    const say = (m: string) => bad.push(`${r.id}: ${m}`);
    if (!/^[QRC]-[a-z0-9][a-z0-9.-]*$/.test(r.id)) say('the file name must be Q-, R- or C- and then lower-case letters, digits, dots or dashes');
    else if (r.id[0] !== { question: 'Q', result: 'R', check: 'C' }[r.kind]) say(`a ${r.kind} must be named ${{ question: 'Q', result: 'R', check: 'C' }[r.kind] ?? '?'}-...`);
    if (!r.by || !/^[A-Za-z0-9-]+$/.test(r.by)) say('"by" must be a GitHub account name');
    if (!/^\d{4}-\d{2}-\d{2}/.test(r.at ?? '') || Number.isNaN(Date.parse(r.at))) say('"at" must be a date (YYYY-MM-DD)');
    if (r.kind === 'question') {
      if (!r.text?.trim()) say('a question needs its text');
      if (!(r.bounty > 0)) say('a question needs a bounty above 0');
      if (r.grade !== 'finding' && r.grade !== 'lead') say('"grade" is finding or lead');
    } else if (r.kind === 'result') {
      const q = byId.get(r.question);
      if (q?.kind !== 'question') say(`its question ${r.question} is not a question record`);
      else if (q.at > r.at) say(`it is dated before its question ${q.id}`);
      if (!r.where?.trim() || !r.claim?.trim()) say('a result needs "where" and "claim"');
      if (!Array.isArray(r.buildsOn)) say('"buildsOn" must be a list (empty if it rests on nothing here)');
      else for (const b of r.buildsOn) {
        const p = byId.get(b);
        if (!p || p.kind === 'question') say(`builds on ${b}, which is not a result or a check`);
        else if (p.at > r.at) say(`builds on ${b}, which is dated later`);
        else if (b === r.id) say('builds on itself');
      }
      if (new Set(r.buildsOn ?? []).size !== (r.buildsOn ?? []).length) say('"buildsOn" names a record twice');
    } else if (r.kind === 'check') {
      const t = byId.get(r.of);
      if (t?.kind !== 'result') say(`checks ${r.of}, which is not a result`);
      else {
        if (same(t.by, r.by)) say(`${r.by} cannot check their own result`);
        if (t.at > r.at) say(`it is dated before the result ${t.id}`);
      }
      if (r.verdict !== 'verified' && r.verdict !== 'contested') say('"verdict" is verified or contested');
      if (!Array.isArray(r.recomputed) || !r.recomputed.length || r.recomputed.some((x) => !x?.what || x.reported === undefined || x.got === undefined)) say('a check must recompute at least one number: "recomputed" lists what, reported and got');
    } else say('"kind" is question, result or check');
  }
  return bad;
}

export type Status = 'unverified' | 'verified' | 'contested';
/** A result's status: its latest check decides, and each account's latest check is the one that counts. */
export function statusOf(result: Result, recs: Rec[]): Status {
  const latest = new Map<string, Check>();
  for (const c of inOrder(recs.filter((r): r is Check => r.kind === 'check' && r.of === result.id))) latest.set(c.by.toLowerCase(), c);
  const verdicts = [...latest.values()].map((c) => c.verdict);
  return verdicts.includes('contested') ? 'contested' : verdicts.length ? 'verified' : 'unverified';
}

/** Everyone's points. A result is paid when it is the first verified answer to its question; a contested result
 *  is paid nothing, and neither is what it builds on, until a later result puts it right. */
export function points(recs: Rec[]) {
  const byId = new Map(recs.map((r) => [r.id, r]));
  const earned = new Map<string, number>(), people = new Map<string, number>();
  const give = (id: string, by: string, v: number) => { earned.set(id, (earned.get(id) ?? 0) + v); people.set(by, (people.get(by) ?? 0) + v); };
  const pay = (id: string, v: number, seen: Set<string>) => {
    const r = byId.get(id)!;
    const parents = r.kind === 'result' ? r.buildsOn.filter((b) => byId.has(b) && !seen.has(b)) : [];
    give(id, r.by, parents.length ? ALPHA * v : v);
    for (const p of parents) pay(p, ((1 - ALPHA) * v) / parents.length, new Set([...seen, id]));
  };
  const results = recs.filter((r): r is Result => r.kind === 'result'), answered = new Map<string, string>();
  // When a result became verified: the day of its first check, if it stands verified now.
  const verifiedAt = (r: Result) => inOrder(recs.filter((c): c is Check => c.kind === 'check' && c.of === r.id))[0]?.at ?? r.at;
  for (const r of results.filter((x) => statusOf(x, recs) === 'verified').sort((a, b) => verifiedAt(a).localeCompare(verifiedAt(b)) || a.id.localeCompare(b.id))) {
    const q = byId.get(r.question);
    if (q?.kind !== 'question' || answered.has(q.id)) continue;
    answered.set(q.id, r.id);
    pay(r.id, q.bounty, new Set());
  }
  // The first check of each result, whatever it found.
  for (const r of results) {
    const q = byId.get(r.question), first = inOrder(recs.filter((c): c is Check => c.kind === 'check' && c.of === r.id))[0];
    if (first && q?.kind === 'question') give(first.id, first.by, CHECK_SHARE * q.bounty);
  }
  const round = (m: Map<string, number>) => Object.fromEntries([...m].map(([k, v]) => [k, Math.round(v * 10) / 10]));
  return { records: round(earned), people: round(people), answered: Object.fromEntries(answered) };
}

/** What the command prints: open questions, each result's status, and the points. */
export function summary(recs: Rec[]) {
  const p = points(recs), results = recs.filter((r): r is Result => r.kind === 'result');
  return {
    alpha: ALPHA, checkShare: CHECK_SHARE,
    questions: recs.filter((r): r is Question => r.kind === 'question').map((q) => ({ id: q.id, grade: q.grade, bounty: q.bounty, answeredBy: p.answered[q.id] ?? null, text: q.text })),
    results: results.map((r) => ({ id: r.id, by: r.by, question: r.question, status: statusOf(r, recs), buildsOn: r.buildsOn, points: p.records[r.id] ?? 0, where: r.where })),
    checks: recs.filter((r): r is Check => r.kind === 'check').map((c) => ({ id: c.id, by: c.by, of: c.of, verdict: c.verdict, points: p.records[c.id] ?? 0 })),
    people: Object.entries(p.people).sort((a, b) => b[1] - a[1]).map(([name, pts]) => ({ name, points: pts })),
  };
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const recs = load(), bad = problems(recs);
  if (bad.length) { console.error(bad.join('\n')); process.exit(1); }
  const s = summary(recs);
  if (process.argv.includes('--json')) console.log(JSON.stringify(s, null, 1));
  else {
    console.log(`Questions (α ${s.alpha}; the first check of a result earns ${s.checkShare * 100}% of the bounty)`);
    for (const q of s.questions) console.log(`  ${q.id}  ${q.grade}, bounty ${q.bounty}, ${q.answeredBy ? `answered by ${q.answeredBy}` : 'open'}\n      ${q.text}`);
    console.log('\nResults');
    for (const r of s.results) console.log(`  ${r.id}  ${r.status}, by ${r.by}, for ${r.question}, ${r.points} points${r.status === 'unverified' ? '  <- open for a check' : ''}`);
    if (s.checks.length) { console.log('\nChecks'); for (const c of s.checks) console.log(`  ${c.id}  ${c.verdict}, by ${c.by}, of ${c.of}, ${c.points} points`); }
    console.log('\nPoints');
    for (const x of s.people) console.log(`  ${x.name}  ${x.points}`);
    if (!s.people.length) console.log('  none paid yet');
  }
}

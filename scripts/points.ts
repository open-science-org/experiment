// Everyone's points and the points open now, as one small public file: site/data/api/points.json (npm run site).
// The front page of www.oso.network reads it to show the leaderboard. Two sources, one rule (α 0.2, points only):
// research records (scripts/research.ts) and proofs in the shared run (scripts/shared.ts). Nothing here is typed in
// by hand: every number comes from those scripts' own rules.
//
//   node scripts/points.ts      prints the file
import { pathToFileURL } from 'node:url';
import { CHECK_SHARE, CLAIM_DAYS, load, MAX_PAID_CHECKS, summary, type Rec, type ResearchSplit } from './research.ts';
import { ALPHA, board, credit, library, type Entry, type Split, type Target } from './shared.ts';

const REPO = 'https://github.com/open-science-org/experiment';
const round = (v: number) => Math.round(v * 10) / 10;

/** Parts rounded to one decimal so that they add up to `total` (already rounded): each is rounded, and what is left
 *  over from rounding goes to the largest part. */
export function parts<T extends object>(split: T, total: number): T {
  const xs = split as Record<string, number>;
  const tenths = Object.fromEntries(Object.entries(xs).map(([k, v]) => [k, Math.round(v * 10)])) as Record<string, number>;
  const keys = Object.keys(tenths);
  if (!keys.length) return split;
  const largest = keys.reduce((a, k) => (Math.abs(xs[k]) > Math.abs(xs[a]) ? k : a));
  tenths[largest] += Math.round(total * 10) - keys.reduce((a, k) => a + tenths[k], 0);
  return Object.fromEntries(keys.map((k) => [k, tenths[k] / 10])) as T;
}

export function pointsFile(recs: Rec[], lib: Entry[], targets: Target[], now = new Date()) {
  const today = now.toISOString().slice(0, 10), s = summary(recs, today), c = credit(lib, targets);
  // People: research points and shared-run points, by GitHub account (case does not matter), ranked by the total.
  // Each also gets how its points came to it (Split in shared.ts, ResearchSplit in research.ts): kept for its own
  // proofs and results; flowed back to its earlier work from a bounty it earned itself (own) or another account
  // earned (others); and, in research, paid for checks.
  const zero = () => ({ kept: 0, flowBackOwn: 0, flowBackOthers: 0 });
  const people = new Map<string, { name: string; research: number; shared: number; proofs: number; r: ResearchSplit; s: Split }>();
  const person = (name: string) => { const k = name.toLowerCase(), p = people.get(k) ?? { name, research: 0, shared: 0, proofs: 0, r: { ...zero(), checks: 0 }, s: zero() }; people.set(k, p); return p; };
  for (const x of s.people) { const p = person(x.name); p.research += x.points; for (const [k, v] of Object.entries(x.split ?? {})) p.r[k as keyof ResearchSplit] += v; }
  for (const [name, v] of Object.entries(c.labs)) person(name).shared += v;
  for (const [name, v] of Object.entries(c.split)) { const p = person(name); for (const k of ['kept', 'flowBackOwn', 'flowBackOthers'] as const) p.s[k] += v[k]; }
  for (const e of lib) person(e.lab).proofs++;
  const ranked = [...people.values()].map(({ r, s: sh, ...p }) => {
    const research = round(p.research), shared = round(p.shared), total = round(p.research + p.shared);
    const all = { kept: r.kept + sh.kept, flowBackOwn: r.flowBackOwn + sh.flowBackOwn, flowBackOthers: r.flowBackOthers + sh.flowBackOthers, checks: r.checks };
    return { ...p, research, shared, proofs: p.proofs, total, ...parts(all, total), bySource: { research: parts(r, research), shared: parts(sh, shared) } };
  }).filter((p) => p.total > 0).sort((a, b) => b.total - a.total || b.proofs - a.proofs || a.name.localeCompare(b.name));

  // Open questions: not yet answered by a verified result.
  const issue = new Map(recs.flatMap((r) => (r.kind === 'question' && r.issue ? [[r.id, r.issue] as const] : [])));
  const questions = s.questions.filter((q) => !q.answeredBy).map((q) => ({
    id: q.id, grade: q.grade, bounty: q.bounty, text: q.text,
    url: issue.has(q.id) ? `${REPO}/issues/${issue.get(q.id)}` : `${REPO}/blob/master/research/records/${q.id}.json`,
  }));
  // Results open for a check: no check yet. The first check earns CHECK_SHARE of the bounty while its question has
  // fewer than MAX_PAID_CHECKS first checks (research.ts pays the earliest first checks of its results), so when
  // more results of one question wait than paid checks are left, only that many are counted as earning.
  const bounty = new Map(s.questions.map((q) => [q.id, q.bounty]));
  const checked = new Map<string, number>();
  for (const r of s.results) if (s.checks.some((x) => x.of === r.id)) checked.set(r.question, (checked.get(r.question) ?? 0) + 1);
  const slot = (q: string) => { const n = checked.get(q) ?? 0; checked.set(q, n + 1); return n < MAX_PAID_CHECKS; };
  const checks = s.results.filter((r) => r.status === 'unverified').map((r) => ({
    result: r.id, by: r.by, question: r.question, where: r.where,
    earns: slot(r.question) ? round(CHECK_SHARE * (bounty.get(r.question) ?? 0)) : 0,
    claimedBy: r.claimedBy, claimedUntil: r.claimedUntil,
    url: `${REPO}/blob/master/research/records/${r.id}.json`,
  }));
  // Shared-run targets no lab has proved yet (test targets left out: they are for trying the setup).
  const solved = new Set(c.solved);
  const shared = targets.filter((t) => !solved.has(t.id) && t.status !== 'test').map((t) => ({ id: t.id, problem: t.problem, status: t.status, bounty: t.bounty, plain: t.plain }));
  const sum = (xs: { bounty?: number; earns?: number }[]) => round(xs.reduce((a, x) => a + (x.bounty ?? x.earns ?? 0), 0));
  return {
    generatedAt: now.toISOString(),
    rules: { alpha: ALPHA, checkShare: CHECK_SHARE, maxPaidChecks: MAX_PAID_CHECKS, claimDays: CLAIM_DAYS },
    people: ranked,
    paid: { research: round(s.people.reduce((a, x) => a + x.points, 0)), shared: round(Object.values(c.labs).reduce((a, v) => a + v, 0)) },
    open: {
      research: { questions, checks, points: round(sum(questions) + sum(checks.filter((x) => !x.claimedBy))) },
      shared: { targets: shared, points: sum(shared), url: 'https://www.oso.network/shared.html' },
    },
    links: { research: `${REPO}/tree/master/research`, rules: `${REPO}/blob/master/research/README.md`, takePart: `${REPO}/blob/master/CONTRIBUTING.md` },
  };
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) console.log(JSON.stringify(pointsFile(load(), library(), board()), null, 1));

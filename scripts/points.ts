// Everyone's points and the points open now, as one small public file: site/data/api/points.json (npm run site).
// The front page of www.oso.network reads it to show the leaderboard. Two sources, one rule (α 0.2, points only):
// research records (scripts/research.ts) and proofs in the shared run (scripts/shared.ts). Nothing here is typed in
// by hand: every number comes from those scripts' own rules.
//
//   node scripts/points.ts      prints the file
import { pathToFileURL } from 'node:url';
import { CHECK_SHARE, CLAIM_DAYS, load, MAX_PAID_CHECKS, summary, type Rec } from './research.ts';
import { ALPHA, board, credit, library, type Entry, type Target } from './shared.ts';

const REPO = 'https://github.com/open-science-org/experiment';
const round = (v: number) => Math.round(v * 10) / 10;

export function pointsFile(recs: Rec[], lib: Entry[], targets: Target[], now = new Date()) {
  const today = now.toISOString().slice(0, 10), s = summary(recs, today), c = credit(lib, targets);
  // People: research points and shared-run points, by GitHub account (case does not matter), ranked by the total.
  const people = new Map<string, { name: string; research: number; shared: number; proofs: number }>();
  const person = (name: string) => { const k = name.toLowerCase(), p = people.get(k) ?? { name, research: 0, shared: 0, proofs: 0 }; people.set(k, p); return p; };
  for (const x of s.people) person(x.name).research += x.points;
  for (const [name, v] of Object.entries(c.labs)) person(name).shared += v;
  for (const e of lib) person(e.lab).proofs++;
  const ranked = [...people.values()].map((p) => ({ ...p, research: round(p.research), shared: round(p.shared), total: round(p.research + p.shared) }))
    .filter((p) => p.total > 0).sort((a, b) => b.total - a.total || b.proofs - a.proofs || a.name.localeCompare(b.name));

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

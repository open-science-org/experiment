// The Live page on oso.network: a snapshot of an experiment, the list of experiments, and the stream that pushes
// them to the `live` branch while a run goes (the `community` command starts it; scripts/live-push.sh by hand).
//
// A snapshot reads lean/runs/<id>.plan.json and each run's action log. Only what the checker decided goes out
// (targets and lemmas proved or not, money spent): no proofs, no model thinking.
//
// One experiment, one name: a run carried on after a usage limit (--continue) is a new piece with its own id, but
// it streams under the first piece's id, and the snapshot reads each run's newest piece (which holds every turn
// before it), so the page shows one experiment from start to finish.
import { execFile, execFileSync, spawn } from 'node:child_process';
import { existsSync, mkdirSync, openSync, readdirSync, readFileSync, realpathSync, rmdirSync, rmSync, statSync, unlinkSync, writeFileSync, copyFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import { atOnce, citable, coordOf, costOf, mintOf, type Action, type CommunityOptions, type CommunityResult } from './community.ts';
import { ROOT } from '../paths.ts';
import { EXPERIMENT_ANSWERS, EXPERIMENT_NAMES, EXPERIMENT_QUESTIONS } from './names.ts';
import { osoLabel, osoParams } from './societies.ts';
import { kindLines, statsByKind } from './labs.ts';
import { statementKey } from './search.ts';
import { LEAN_DIR } from './tasks.ts';
import { domainFor } from '../domain.ts';
import { notify } from './awake.ts';
import { marked } from 'marked';

export const RUNS = join(LEAN_DIR, 'runs');

export interface Plan { id: string; societies: string[]; repeats: number; startedAt: number;
  /** All the runs the experiment is planned to have, when it goes in batches (--planned-runs); absent: the runs of the plan. */
  plannedRuns?: number; compare?: { experiment: string; setup: string }[];
  /** A piece carried on from another run (--continue): the run it carries on, and the experiment it belongs to. */
  continues?: string; partOf?: string }

export const readPlan = (id: string, runs = RUNS): Plan | null => {
  try { return JSON.parse(readFileSync(join(runs, `${id}.plan.json`), 'utf8')) as Plan; } catch { return null; }
};

/** A run folder's name, `<id>-r<repeat>-<setup>`, split up. */
export const runName = (name: string) => { const m = /^(.*)-r(\d+)-(.+)$/.exec(name); return m ? { id: m[1], rep: Number(m[2]), key: m[3] } : null; };
const realDir = (dir: string) => { try { return realpathSync(dir); } catch { return dir; } };
/** A folder in `runs` by name, symlinks followed (the name of the folder it points to). */
const realName = (runs: string, name: string) => basename(realDir(join(runs, name)));
/** The folder a run folder was carried on from (options.json `continuedFrom`), by name in `runs`; null for a first piece. */
function parentOf(runs: string, name: string): string | null {
  try {
    const from = (JSON.parse(readFileSync(join(runs, name, 'options.json'), 'utf8')) as { continuedFrom?: string }).continuedFrom;
    return from ? realName(runs, basename(from)) : null;
  } catch { return null; }
}

/** Every run folder that was carried on, to the folder that carries it on (the newest, if there are several). */
export function continuations(runs = RUNS): Map<string, string> {
  const kids = new Map<string, { name: string; at: number }>();
  for (const name of existsSync(runs) ? readdirSync(runs) : []) {
    let at: number;
    try { at = statSync(join(runs, name, 'options.json')).mtimeMs; } catch { continue; }
    // A link to another folder (a driver may name an earlier run so --continue finds it) is read under that folder's name.
    if (realName(runs, name) !== name) continue;
    const parent = parentOf(runs, name);
    if (!parent || parent === name) continue;
    const k = kids.get(parent);
    if (!k || at > k.at) kids.set(parent, { name, at });
  }
  return new Map([...kids].map(([p, k]) => [p, k.name]));
}

/** The newest piece of a run: follow `--continue` from the folder `name` to the last folder that carries it on. */
export function headOf(name: string, next: Map<string, string>): string {
  const seen = new Set<string>();
  let at = name;
  while (next.has(at) && !seen.has(at)) { seen.add(at); at = next.get(at)!; }
  return at;
}

/** The experiment a run belongs to: back through --continue to the first piece with a plan (the run itself if it is not a piece). */
export function experimentOf(id: string, runs = RUNS): string {
  const plan = readPlan(id, runs);
  if (plan?.partOf) return plan.partOf;
  const dir = (existsSync(runs) ? readdirSync(runs) : []).find((n) => runName(n)?.id === id && existsSync(join(runs, n, 'options.json')));
  if (!dir) return plan?.continues ? experimentOf(plan.continues, runs) : id;
  let name = realName(runs, dir);
  const seen = new Set<string>();
  for (let p = parentOf(runs, name); p && !seen.has(p); p = parentOf(runs, name)) { seen.add(name); name = p; }
  const root = runName(name)?.id;
  return root && readPlan(root, runs) ? root : id;
}

/** When a usage limit resets, from its message ("… resets 4:40pm (America/Los_Angeles)", or Codex's "try again at
 *  1:33 PM"): the first such time after `after` (ms), and the words as written. Null when the message names no time. */
export function resetTime(message: string, after: number): { until: number | null; text: string } | null {
  const m = /(?:resets|try again at)\s+((?:([A-Z][a-z]{2})[a-z]*\.?\s+(\d{1,2}),?\s+(?:at\s+)?)?(\d{1,2})(?::(\d{2}))?\s*([ap]\.?m\.?)(?:\s*\(([^)]+)\))?)/i.exec(message);
  if (!m) return null;
  const [, text, mon, day, h, min, ap, zone] = m;
  const tz = zone ?? Intl.DateTimeFormat().resolvedOptions().timeZone;
  // A time zone's clock at an instant, read as if it were UTC.
  const wall = (t: number) => {
    const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric' }).formatToParts(t).map((x) => [x.type, x.value]));
    return Date.UTC(Number(p.year), Number(p.month) - 1, Number(p.day), Number(p.hour), Number(p.minute));
  };
  try {
    const now = new Date(wall(after)), offset = wall(after) - Math.floor(after / 60_000) * 60_000;
    const month = mon ? ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'].indexOf(mon.toLowerCase()) : now.getUTCMonth();
    if (month < 0) return { until: null, text: text.trim() };
    const hour = Number(h) % 12 + (/^p/i.test(ap) ? 12 : 0);
    let until = Date.UTC(now.getUTCFullYear(), month, day ? Number(day) : now.getUTCDate(), hour, Number(min ?? 0)) - offset;
    // A time of day already past is tomorrow's; a date already past is next year's.
    if (until < after - 60_000) until = mon ? Date.UTC(now.getUTCFullYear() + 1, month, Number(day), hour, Number(min ?? 0)) - offset : until + 86_400_000;
    return { until, text: text.trim() };
  } catch { return { until: null, text: text.trim() }; }
}

// The experiment's write-up in docs/ai-agent-results.md: the section that opens with a link to its result folder.
// As HTML for the Live page, links pointed at GitHub. Null until it is written up.
function resultsSection(id: string): { heading: string; html: string } | null {
  const doc = join(ROOT, 'docs', 'ai-agent-results.md');
  if (!existsSync(doc)) return null;
  const sections = readFileSync(doc, 'utf8').split(/^(?=## )/m);
  const sec = sections.find((x) => x.split('\n').slice(1).find((l) => l.trim())?.includes(`(../results/community/${id}/summary.md)`));
  if (!sec) return null;
  const [head, ...body] = sec.split('\n');
  const gh = 'https://github.com/open-science-org/experiment/blob/master/';
  const md = body.join('\n').trim().replace(/\]\((?!https?:|#)([^)]+)\)/g, (_, u: string) => `](${gh}${u.startsWith('../') ? u.slice(3) : 'docs/' + u})`)
    .replace(/\]\(#([^)]+)\)/g, (_, a: string) => `](${gh}docs/ai-agent-results.md#${a})`);
  return { heading: head.replace(/^##\s*/, '').replace(/^[0-9]+[a-z]?\.\s*/, ''), html: marked.parse(md, { async: false }) as string };
}

/** The Live page's snapshot of experiment `id` (its first piece's id): every run read from its newest piece. */
export function liveSnapshot(id: string, runs = RUNS) {
  const plan = readPlan(id, runs);
    if (!plan) throw new Error(`no plan for ${id} in ${runs}`);
    const next = continuations(runs);
    const dirOf = (from: string, rep: number, key: string) => join(runs, headOf(`${from}-r${rep}-${key}`, next));
  // The setups drawn: this experiment's, then any earlier runs it names to compare against (`compare` in the plan),
  // read from that experiment's run folders. Same charts, same scales, so the setups can be compared.
  const sources = [
    ...plan.societies.map((key) => ({ key, from: id, repeats: plan.repeats, earlier: false })),
    ...(plan.compare ?? []).map((c) => ({ key: c.setup, from: c.experiment, earlier: true,
      repeats: readPlan(c.experiment, runs)?.repeats ?? 0 })),
  ];
  const lines = (f: string) => (existsSync(f) ? readFileSync(f, 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l)) : []);

  // Money points for the line graph: mean targets proved by each setup once each run has spent that much.
  const GRID = 40;
  let problems: CommunityOptions['problems'] = 'main', cap = 0, firstOpts: CommunityOptions | null = null;
  /** A by-round list with its gaps filled from the round before, rounded (per: 1e4 for dollars, 1 for counts). */
  const filled = (xs: number[], per: number) => { let last = 0; return Array.from({ length: xs.length }, (_, i) => { if (xs[i] !== undefined) last = xs[i]; return Math.round(per * last) / per; }); };
  const setups = sources.map(({ key, from, repeats, earlier }) => {
    let opts: CommunityOptions | null = null;
    const tried: Record<string, Record<number, [number, number]>> = {};
    const reps = Array.from({ length: repeats }, (_, k) => {
      const dir = dirOf(from, k + 1, key);
      if (!existsSync(join(dir, 'options.json'))) return { rep: k + 1, status: 'waiting' as const, piece: undefined as string | undefined, until: undefined as number | null | undefined, resets: undefined as string | undefined, round: 0, spent: 0, targets: [] as string[], lemmas: 0, steps: [] as [number, number][], provedAt: {} as Record<string, number>, spentBy: [] as number[],
        lsteps: [] as [number, number][], tests: [] as [number, number][], library: [] as never[], covered: {} as Record<string, [number, number, string]>, combined: [] as string[] };
      opts ??= JSON.parse(readFileSync(join(dir, 'options.json'), 'utf8')) as CommunityOptions;
      problems = opts.problems ?? 'main';
      cap = opts.budget * opts.agents.length;
      firstOpts ??= opts;
      const actions = lines(join(dir, 'actions.jsonl')) as Action[];
      const result = join(dir, 'result.json');
      const ended = existsSync(result) ? (JSON.parse(readFileSync(result, 'utf8')) as Partial<CommunityResult>) : undefined;
      const stopped = ended?.stopped;
      // A usage limit pauses a run, unless it cannot be carried on (money follows earnings): then it is finished, cut short.
      const pause = stopped && /usage limit/.test(stopped) && !/cannot be carried on/.test(stopped) ? resetTime(stopped, statSync(result).mtimeMs) ?? { until: null, text: '' } : null;
      // Lab lemma -> the hidden steps it gives (scripts/match-steps.ts; empty until it has run).
      // Steps given by several lab lemmas together (second pass): reached when the last of them was proved.
      // Unreadable (an older matcher wrote it in place): the push goes ahead without step matches, the next one has them.
      const m = (() => { try { return existsSync(join(dir, 'matches.json')) ? (JSON.parse(readFileSync(join(dir, 'matches.json'), 'utf8')) as { covers: Record<string, string[]>; combos?: Record<string, string[]> }) : null; } catch { return null; } })();
      const covers = m?.covers ?? {}, combos = m?.combos ?? {};
      const inCombo = new Set(Object.values(combos).flat());
      let spent = 0;
      const targets: string[] = [], steps: [number, number][] = [[0, 0]], lsteps: [number, number][] = [[0, 0]];
      // Coding: progress on targets not yet solved. For each target, the largest share of its hidden tests any try in
      // the run has passed (a solved target counts 1), summed over the targets.
      const best: Record<string, number> = {}, tests: [number, number][] = [[0, 0]];
      // For the round-by-round view: the round each target was first proved, money spent by the end of each round,
      // and every attempt at a target (round, accepted or not).
      const provedAt: Record<string, number> = {}, spentBy: number[] = [];
      const seen = new Set<string>(), reached = new Set<string>();
      // Why setups differ: by the end of each round, all money (work and the searches we paid for), turns taken and
      // turns that ended on a duplicate with nothing gained; and where the turns went over the whole run.
      let total = 0, turnsN = 0, lost = 0;
      const totalBy: number[] = [], turnsBy: number[] = [], lostBy: number[] = [];
      const why = { turns: 0, accepted: 0, repeats: 0, lost: 0, failed: 0, retries: 0, searches: 0, tries: 0 };
      for (const a of actions) {
        spent += costOf(a);
        spentBy[a.round] = spent;
        // All money counts every action, the planner's too (turns and duplicates below do not).
        total += costOf(a) + coordOf(a); totalBy[a.round] = total;
        if (a.kind !== 'plan') {
          const dupEnd = !a.ok && /duplicate/.test(a.reason ?? '');
          turnsN++; if (dupEnd) lost++;
          turnsBy[a.round] = turnsN; lostBy[a.round] = lost;
          why.turns++;
          if (a.ok) why.accepted++; else if (dupEnd) why.lost++; else why.failed++;
          // Proved again what another lab holds and this one cannot see: accepted, but work done twice.
          if (a.ok && /duplicate of lab \d+'s/.test(a.reason ?? '')) why.repeats++;
          for (const t of a.transcript ?? []) {
            if ((t as { search?: string }).search !== undefined || (t as { opened?: string }).opened !== undefined) why.searches++; else why.tries++;
            if (t.errors?.some((e) => e.startsWith('Already in the library'))) why.retries++;
          }
        }
        if (a.kind === 'target' && a.target) {
          const share = a.ok ? 1 : Math.max(0, ...(a.transcript ?? []).flatMap((t) => (t.errors ?? []).map((e) => { const f = /Failed (\d+) of (\d+) hidden tests/.exec(e); return f ? 1 - Number(f[1]) / Number(f[2]) : 0; })));
          if (share > (best[a.target] ?? 0)) { best[a.target] = share; tests.push([spent, Object.values(best).reduce((x, y) => x + y, 0)]); }
          if (a.ok && provedAt[a.target] === undefined) provedAt[a.target] = a.round;
          ((tried[a.target] ??= {})[a.round] ??= [0, 0])[a.ok ? 0 : 1]++;
        }
        // Unique lemmas only. A repeat: a statement any lab in the run proved before (variables renamed aside), or a
        // rewording whose hidden steps (scripts/match-steps.ts) were all reached before. Off-map rewordings still count.
        if (a.kind === 'lemma' && a.ok && a.entry && a.signature) {
          const key = statementKey(a.signature), gives = covers[a.entry] ?? [];
          const repeat = seen.has(key) || (gives.length > 0 && gives.every((s) => reached.has(s)));
          seen.add(key); for (const s of gives) reached.add(s);
          if (!repeat) lsteps.push([spent, lsteps.length]);
        }
        if (a.kind === 'target' && a.ok && a.target && !a.reason?.includes('duplicate') && !targets.includes(a.target)) { targets.push(a.target); steps.push([spent, targets.length]); }
      }
      return {
        // A run stopped by hand has no result.json; stopped.json ({ at, reason }) marks it finished where it stopped.
        // One a usage limit stopped is paused: --continue carries it on, as a new piece read in its place.
        piece: /^(.*)-r\d+-/.exec(basename(realDir(dir)))?.[1], rep: k + 1, status: pause ? 'paused' as const : existsSync(join(dir, 'result.json')) || existsSync(join(dir, 'stopped.json')) ? 'done' as const : 'running' as const,
        ...(pause ? { until: pause.until, resets: pause.text } : {}),
        // --at-limit wait: still running, asleep until the usage limit resets (waiting.json, while the wait lasts).
        ...(!pause && !existsSync(result) && existsSync(join(dir, 'waiting.json')) ? (() => { try { const w = JSON.parse(readFileSync(join(dir, 'waiting.json'), 'utf8')) as { until: number; resets: string }; return { waitUntil: w.until, resets: w.resets }; } catch { return {}; } })() : {}),
        // Ended before its money or rounds ran out and before every target was proved: stopped by hand or by a usage limit.
        cut: existsSync(join(dir, 'stopped.json')) || !!stopped,
        round: Math.max(0, ...actions.map((a) => a.round)), spent, targets,
        // Labs of different strength: results per kind of lab so far (earnings and money once the run has ended).
        ...(opts.labKinds?.length ? { byKind: statsByKind({ opts, actions, library: [], spent: [], earnings: ended?.earnings ?? [], released: ended?.released, releases: ended?.releases } as CommunityResult, costOf) } : {}),
        lemmas: actions.filter((a) => a.kind === 'lemma' && a.ok).length, steps, lsteps, tests, provedAt,
        // Coordination the harness paid for (freeCoordination: searches), not in `spent`, at the same price.
        coord: actions.reduce((x, a) => x + coordOf(a), 0),
        // What the labs built: every new result Lean accepted, who proved it and when, and the earlier results its
        // proof cites (read from Lean, so exact). Statements, not proofs.
        // Hidden steps the labs have proved (scripts/match-steps.ts): step name -> [round, lab, lab's lemma], earliest.
        covered: (() => {
          const out: Record<string, [number, number, string]> = {};
          for (const a of actions) if (a.ok && a.entry) for (const step of covers[a.entry] ?? []) if (!out[step] || out[step][0] > a.round) out[step] = [a.round, a.agent + 1, a.entry];
          const first = new Map<string, Action>();
          for (const a of actions) if (a.ok && a.entry && !first.has(a.entry)) first.set(a.entry, a);
          for (const [step, used] of Object.entries(combos)) {
            const last = used.map((e) => first.get(e)).filter((a): a is Action => !!a).sort((x, y) => y.round - x.round)[0];
            if (last && !out[step]) out[step] = [last.round, last.agent + 1, last.entry!];
          }
          return out;
        })(),
        // Steps credited only to several lemmas together (the matcher's second pass): shown apart, not in the main count.
        combined: Object.keys(combos).filter((step) => !Object.values(covers).some((c) => c.includes(step))),
        // Where results are private, no lab holds the union: the steps each lab can cite (one lemma gives the step),
        // from its own lemmas and those other labs have published (with a proved target, or by choice).
        labSteps: opts && !(atOnce(opts.rules) && opts.publishing !== 'choose' && opts.publishing !== 'used')
          ? citable(actions, opts).map((names) => new Set(names.flatMap((n) => covers[n] ?? [])).size) : undefined,
        library: (() => {
          const got = actions.filter((a) => a.ok && a.entry);
          const names = new Set(got.map((a) => a.entry!));
          return got.map((a) => ({ n: a.entry!, lab: a.agent + 1, round: a.round, target: a.kind === 'target' ? a.target : undefined, s: a.signature, onMap: !!covers[a.entry!]?.length || inCombo.has(a.entry!),
            uses: [...new Set((a.uses ?? []).map((u) => u.replace(/^OSO\./, '')).filter((u) => names.has(u) && u !== a.entry))] }));
        })(),
        spentBy: filled(spentBy, 1e4),
        totalBy: filled(totalBy, 1e4), turnsBy: filled(turnsBy, 1), lostBy: filled(lostBy, 1), why,
      };
    });
    const o = opts as CommunityOptions | null;
    return { key, from, earlier, repeats, label: (o ? osoLabel(key, o) : key) + (earlier ? ` (earlier run: ${from})` : ''), params: o ? osoParams(o) : '', reps, tried,
      // What a new lemma earns by itself (0: only targets pay) and whether labs see their earnings.
      lemmaPay: o ? mintOf(o) + (o.knowledge === 'proof-size' ? 1 : 0) : null };
  });

  const at = (steps: [number, number][], money: number) => steps.filter(([m]) => m <= money).at(-1)?.[1] ?? 0;
  // The subject (Lean, or coding) gives the problem set and its words.
  const first = firstOpts as CommunityOptions | null;
  const domain = domainFor(first ?? { problems });
  const all = domain.tasks, tasks = all.filter((t) => t.posted);
  // The problem's structure: every theorem in the reference proofs, by anonymous id (the hidden stepping stones keep
  // no names), with what each one's reference proof uses. Posted targets are the ones with bounties.
  const idOf = new Map(all.map((t) => [t.name, t.publicId]));
  const dag = all.map((t) => ({ id: t.publicId, depth: t.depth, area: t.area ?? '', posted: !!t.posted, uses: t.uses.map((u) => idOf.get(u) ?? idOf.get(`OSO.${u}`)).filter(Boolean) }));
  // The feed: each lab's checked results, and whose results a proof built on (the lab that first proved each one cited).
  const built: Record<string, { on: number; scratch: number }> = Object.fromEntries(sources.map((s) => [s.key, { on: 0, scratch: 0 }]));
  const feed = sources.flatMap(({ key, from, repeats }) => Array.from({ length: repeats }, (_, k) => {
    const author = new Map<string, number>();
    return (lines(join(dirOf(from, k + 1, key), 'actions.jsonl')) as Action[])
      .filter((a) => a.kind === 'target' || a.kind === 'lemma')
      .map((a) => {
        const duplicate = !!a.reason?.includes('duplicate');
        const cites = [...new Set((a.ok ? a.uses ?? [] : []).map((u) => author.get(u.split('.').at(-1)!)).filter((l): l is number => l !== undefined && l !== a.agent))].map((l) => l + 1);
        if (a.ok && !duplicate) {
          if (a.entry && !author.has(a.entry)) author.set(a.entry, a.agent);
          if (cites.length) built[key].on++; else built[key].scratch++;
        }
        return { t: a.t, setup: key, run: k + 1, lab: a.agent + 1, kind: a.kind, item: a.kind === 'target' ? a.target : a.name, ok: a.ok, duplicate, cites };
      });
  }).flat()).sort((a, b) => (b.t ?? 0) - (a.t ?? 0)).slice(0, 60);

  // The graph runs to the most any run has spent so far (all the money once runs finish), so early progress is visible.
  const reach = Math.min(cap, Math.max(cap / 400, ...setups.flatMap((s) => s.reps.map((r) => r.spent))));
  const snapshot = {
    id, title: EXPERIMENT_NAMES[id] ?? id,
    // The runs this one was carried on in after usage limits (--continue), shown here as one experiment.
    pieces: [...new Set(setups.filter((s) => !s.earlier).flatMap((s) => s.reps.map((r) => r.piece)).filter((p) => p && p !== id))],
    // Stopped by a usage limit, with nothing running: when it can go on (until: ms, null when the message has no time).
    paused: (() => {
      const own = setups.filter((s) => !s.earlier).flatMap((s) => s.reps);
      if (own.some((r) => r.status === 'running')) return null;
      const p = own.filter((r) => r.status === 'paused').sort((a, b) => (b.until ?? 0) - (a.until ?? 0))[0];
      return p ? { until: p.until ?? null, resets: p.resets ?? '' } : null;
    })(),
    // --at-limit wait: running, but asleep until the usage limit resets (until: ms; resets: the time as the message wrote it).
    waitingAtLimit: (() => {
      const w = setups.filter((s) => !s.earlier).flatMap((s) => s.reps).filter((r) => r.status === 'running' && 'waitUntil' in r && r.waitUntil).sort((a, b) => ((b as { waitUntil: number }).waitUntil) - ((a as { waitUntil: number }).waitUntil))[0] as { waitUntil: number; resets?: string } | undefined;
      return w ? { until: w.waitUntil, resets: w.resets ?? '' } : null;
    })(), question: EXPERIMENT_QUESTIONS[id] ?? null, answer: EXPERIMENT_ANSWERS[id] ?? null, results: resultsSection(id), updatedAt: Date.now(), startedAt: plan.startedAt, ...(plan.plannedRuns ? { plannedRuns: plan.plannedRuns } : {}),
    problems, moneyPerRun: cap,
    // What checks a result ("Lean", or "Tests" for code): the page's feed names it.
    checker: domain.checker,
    // The subject ('lean' or 'code'): the page picks its measures and words by it.
    subject: domain.id,
    targets: tasks.map((t) => ({ id: t.publicId, depth: t.depth, bounty: domain.bounty ?? 4 * 2 ** (t.depth - 1), area: t.area ?? '', text: domain.plain(t.publicId), statement: t.signature.replace(/\s+/g, ' ').trim() })),
    // Who the labs are and how a run goes, for the page's "About this run".
    about: first && {
      labs: first.agents.length, models: [...new Set(first.agents.map((m) => m.split('/').pop()!))], budget: first.budget,
      rounds: first.rounds, mayStop: first.mayStop !== false, repairs: first.repairs, hidden: all.length - tasks.length,
      // Labs of different strength: each lab's kind (in lab order) and what each kind is, in words.
      ...(first.labKinds?.length ? { labKinds: first.labKinds, kinds: kindLines(first) } : {}),
      areas: domain.about,
    },
    dag,
    // Labs paid only for their own tries (freeCoordination): the money axis is work, and coordination is shown apart.
    freeCoordination: !!first?.freeCoordination,
    setups: setups.map((s) => {
      const started = s.reps.filter((r) => r.status !== 'waiting');
      // Each setup's lines stop at the most one of its runs has spent, so a setup that has spent less is not drawn
      // as if it had spent more and stalled.
      const upTo = Math.max(0, ...started.map((r) => r.spent)) * (1 + 1e-9);
      // The grid, then one last point at the setup's own spend, so a proof just before the line ends still shows.
      const own = upTo / (1 + 1e-9);
      // The mean at money m is over the runs that have got that far (spent m, or finished): a run that has only just
      // begun, or that a usage limit stopped, must not count, at its first few steps, for every amount of money it has not yet spent.
      const reached = (m: number) => { const got = started.filter((r) => r.spent >= m * (1 - 1e-9) || (r.status === 'done' && !r.cut)); return got.length ? got : started; };
      const meanAt = (pick: (r: (typeof started)[number]) => [number, number][]) => (m: number) => { const rs = reached(m); return rs.reduce((a, r) => a + at(pick(r), m), 0) / rs.length; };
      const grid = (f: (m: number) => number) => [...Array.from({ length: GRID + 1 }, (_, g) => reach * g / GRID).filter((m, g) => g === 0 || m < own), ...(own > 0 ? [own] : [])].map((m) => [m, f(m)]);
      return {
        key: s.key, label: s.label, params: s.params, from: s.from, earlier: s.earlier, lemmaPay: s.lemmaPay,
        // Mean coordination cost a run, paid by the harness (0 when coordination was not free).
        coord: started.length ? started.reduce((a, r) => a + (r.coord ?? 0), 0) / started.length : 0,
        runs: { done: s.reps.filter((r) => r.status === 'done').length, running: s.reps.filter((r) => r.status === 'running').length, paused: s.reps.filter((r) => r.status === 'paused').length, total: s.repeats },
        // Line graph: mean, over the runs that have got that far, of targets proved for the money spent, money as a share of a run's money.
        curve: started.length ? grid(meanAt((r) => r.steps)) : [],
        // The same for new lemmas: the page shows it when a run has one target, so the climb toward it shows.
        lemmaCurve: started.length ? grid(meanAt((r) => r.lsteps)) : [],
        // Coding: the targets' hidden tests passed (best try of each target, summed), the same way.
        testCurve: started.length ? grid(meanAt((r) => r.tests ?? [])) : [],
        // How many runs proved each target.
        proved: Object.fromEntries(tasks.map((t) => [t.publicId, s.reps.filter((r) => r.targets.includes(t.publicId)).length])),
        // The library one run built (the first started run of this setup), for the page's graph of it.
        library: started[0]?.library ?? [],
        reps: s.reps.map(({ steps: _, lsteps: __, tests: _t, library: ___, covered, combined, ...r }) => ({ ...r, combined: (combined ?? []).flatMap((k) => (idOf.has(k) ? [idOf.get(k)!] : [])), covered: Object.fromEntries(Object.entries(covered ?? {}).flatMap(([k, v]) => (idOf.has(k) ? [[idOf.get(k)!, v]] : []))) })),
        // Attempts at each target by round, over all runs: [accepted, not accepted].
        tried: s.tried,
      };
    }),
    feed,
    // Accepted new results, by setup (all its runs): how many cite another lab's result, and how many do not.
    built,
  };
  return snapshot;
}

type Snapshot = ReturnType<typeof liveSnapshot>;

/** The list of experiments on the Live page: reads every experiments/<id>.json in the live branch folder `dir` and
 *  writes index.json (running first, then newest). live.json stays a copy of the first, for pages that still read it. */
export function writeIndex(dir: string) {
  const folder = join(dir, 'experiments');
  const experiments = (existsSync(folder) ? readdirSync(folder) : []).filter((f) => f.endsWith('.json')).map((f) => {
    const d = JSON.parse(readFileSync(join(folder, f), 'utf8')) as Snapshot;
    const runs = d.setups.reduce((a, s) => ({ done: a.done + s.runs.done, total: a.total + s.runs.total }), { done: 0, total: 0 });
    return { id: d.id, title: d.title, file: `experiments/${f}`, updatedAt: d.updatedAt, startedAt: d.startedAt, ...(d.plannedRuns ? { plannedRuns: d.plannedRuns } : {}), running: runs.done < runs.total, paused: !!d.paused, runs, setups: d.setups.length, problems: d.targets.length };
  }).sort((a, b) => Number(b.running) - Number(a.running) || b.updatedAt - a.updatedAt);
  writeFileSync(join(dir, 'index.json'), JSON.stringify({ updatedAt: Date.now(), experiments }) + '\n');
  if (experiments[0]) copyFileSync(join(dir, experiments[0].file), join(dir, 'live.json'));
  return experiments;
}

// maxBuffer: `git show` of another experiment's page reads the whole page, and a five-setup run's is over 1 MB.
const sh = (cmd: string, args: string[], cwd: string, timeout = 60_000) => new Promise<string>((ok, fail) =>
  execFile(cmd, args, { cwd, timeout, killSignal: 'SIGKILL', encoding: 'utf8', maxBuffer: 256 << 20 }, (e, out, err) => (e ? fail(new Error(`${cmd} ${args.find((a, i) => !a.startsWith('-') && args[i - 1] !== '-c') ?? ''}: ${(err || e.message).trim().split('\n').at(-1)}`)) : ok(out))));
const sleep = (ms: number) => new Promise((ok) => setTimeout(ok, ms));
const alive = (pid: number) => { try { process.kill(pid, 0); return true; } catch (e) { return (e as NodeJS.ErrnoException).code === 'EPERM'; } };

/** The lock on the shared live checkout, the same as scripts/live-push.sh's before 2026-12-06 (a folder holding its
 *  owner's process id), so streams of either kind take turns. A lock whose owner is gone is taken over; one with no
 *  owner written, after two minutes. Gives up after `wait` ms. */
async function takeLock(lock: string, wait = 180_000) {
  const start = Date.now();
  for (;;) {
    try { mkdirSync(lock); writeFileSync(join(lock, 'pid'), String(process.pid)); return; } catch (e) { if ((e as NodeJS.ErrnoException).code !== 'EEXIST') throw e; }
    const owner = Number((() => { try { return readFileSync(join(lock, 'pid'), 'utf8').trim(); } catch { return ''; } })());
    if (owner && !alive(owner)) { dropLock(lock); continue; }
    if (!owner && (() => { try { return Date.now() - statSync(lock).mtimeMs > 120_000; } catch { return false; } })()) { dropLock(lock); continue; }
    if (Date.now() - start > wait) throw new Error('the live checkout stayed locked by another stream');
    await sleep(5000);
  }
}
const dropLock = (lock: string) => { rmSync(join(lock, 'pid'), { force: true }); try { rmdirSync(lock); } catch { /* gone */ } };

// A push gives up after about 30 seconds without the network (a Mac waking briefly from sleep), so it cannot hold the lock.
const NET = ['-c', 'core.sshCommand=ssh -o ConnectTimeout=20 -o ServerAliveInterval=15 -o ServerAliveCountMax=2', '-c', 'http.lowSpeedLimit=1000', '-c', 'http.lowSpeedTime=20'];

/** The ids of pages taken off the Live page's list (removed.json in the live checkout). */
export const removedPages = (live: string): string[] => { try { return JSON.parse(readFileSync(join(live, 'removed.json'), 'utf8')); } catch { return []; } };
/** Takes pages off the list for good: deletes them and records their ids, so no other copy's push brings them back. */
export function removePages(live: string, ids: string[]) {
  if (!ids.length) return;
  writeFileSync(join(live, 'removed.json'), JSON.stringify([...new Set([...removedPages(live), ...ids])].sort()) + '\n');
  for (const g of ids) rmSync(join(live, 'experiments', `${g}.json`), { force: true });
}

/** Whether the remote has a `live` branch: true, false (ls-remote says it has none: exit code 2), or null when that
 *  cannot be told (no network). */
const remoteHasLive = (cwd: string) => new Promise<boolean | null>((ok) =>
  execFile('git', [...NET, 'ls-remote', '--exit-code', '--heads', 'origin', 'live'], { cwd, timeout: 60_000, killSignal: 'SIGKILL' }, (e) => ok(!e ? true : (e as NodeJS.ErrnoException & { code?: number }).code === 2 ? false : null)));

/** How a push may replace the branch (2026-12-11): after a fetch, only if it is still what was fetched (a lease);
 *  with no fetch, by force only when the remote has no branch yet; otherwise not at all, since a forced push would
 *  wipe out pages another copy pushed that this checkout never took in. */
export const pushMode = (fetched: boolean, remote: boolean | null): 'lease' | 'create' | 'stop' => (fetched ? 'lease' : remote === false ? 'create' : 'stop');

/** Writes experiment `id`'s snapshot and the index to the `live` branch and pushes that branch only (one commit,
 *  replaced each time; master is never touched). The branch has one checkout, `.live` in the main folder, shared by
 *  every stream on this machine whichever worktree it runs in, with one lock. Returns what it pushed; throws on failure. */
export async function pushLive(id: string, { repo = ROOT, runs = RUNS, fetchPause = 5000 }: { repo?: string; runs?: string; fetchPause?: number } = {}) {
  const main = (await sh('git', ['worktree', 'list', '--porcelain'], repo)).split('\n')[0].replace(/^worktree /, '');
  const live = join(main, '.live'), lock = join(main, '.live.lock');
  // The snapshot first, outside the lock: on a big run it is the slow part.
  const snap = liveSnapshot(id, runs);
  await takeLock(lock);
  try {
    if (!existsSync(live)) {
      const remote = await sh('git', [...NET, 'ls-remote', '--exit-code', '--heads', 'origin', 'live'], main).then(() => true, () => false);
      if (remote) { await sh('git', [...NET, 'fetch', '-q', 'origin', 'live'], main); await sh('git', ['worktree', 'add', '-q', live, 'live'], main); }
      else await sh('git', ['worktree', 'add', '-q', '--orphan', '-b', 'live', live], main);
    }
    mkdirSync(join(live, 'experiments'), { recursive: true });
    // Another copy of the repo (a second clone, another machine) pushes the same branch from its own checkout, and each
    // push replaces the branch: take in the pages it pushed that this checkout lacks or holds an older copy of, so no
    // stream wipes out another's experiments. Without the network the push below fails anyway.
    // The push replaces the branch only if it is still what was just fetched (--force-with-lease): if another copy
    // pushed in between, fetch and merge again, so neither stream erases the other's page. Three tries.
    for (let attempt = 0; ; attempt++) {
    let seen = '';
    // A failed fetch is tried again twice (a network blip); see pushMode for what happens if it still fails.
    const fetch = async () => { for (let k = 0; k < 3; k++) { if (await sh('git', [...NET, 'fetch', '-q', 'origin', '+live:refs/remotes/origin/live'], live).then(() => true, () => false)) return; if (k < 2) await sleep(fetchPause); } throw new Error('fetch failed'); };
    await fetch().then(async () => {
      for (const f of (await sh('git', ['ls-tree', '-r', '--name-only', 'origin/live', 'experiments/'], live)).split('\n').filter((f) => f.endsWith('.json') && f !== `experiments/${id}.json`)) {
        const theirs = await sh('git', ['show', `origin/live:${f}`], live), at = (t: string) => { try { return Number(JSON.parse(t).updatedAt) || 0; } catch { return 0; } };
        if (!existsSync(join(live, f)) || at(theirs) > at(readFileSync(join(live, f), 'utf8'))) writeFileSync(join(live, f), theirs);
      }
      // Pages taken off the list stay off: removed.json names them, here and on the branch, and both lists are joined.
      const theirGone = await sh('git', ['show', 'origin/live:removed.json'], live).then((t) => JSON.parse(t) as string[], () => []);
      // The page this stream pushes is never taken off here, even if removed.json names it: a page still streaming
      // stays on by design (taking off a running experiment's page would only last until its next push anyway).
      const gone = [...new Set([...removedPages(live), ...theirGone])].filter((g) => g !== id).sort();
      if (gone.length) writeFileSync(join(live, 'removed.json'), JSON.stringify(gone) + '\n');
      for (const g of gone) rmSync(join(live, 'experiments', `${g}.json`), { force: true });
    seen = (await sh('git', ['rev-parse', 'origin/live'], live)).trim();
    }, () => { /* no such branch yet, or no network: pushMode decides below */ });
    const mode = pushMode(!!seen, seen ? true : await remoteHasLive(live));
    if (mode === 'stop') throw new Error('could not fetch the live branch, so not pushing (a forced push could erase pages pushed from elsewhere)');
    writeFileSync(join(live, 'experiments', `${id}.json`), JSON.stringify(snap) + '\n');
    // Pieces streamed under their own ids before (runs before 2026-12-06) go: this file shows them.
    removePages(live, snap.pieces.filter((p): p is string => !!p && existsSync(join(live, 'experiments', `${p}.json`))));
    writeIndex(live);
    await sh('git', ['add', '-A', '.'], live);
    const head = await sh('git', ['rev-parse', '-q', '--verify', 'HEAD'], live).then(() => true, () => false);
    await sh('git', ['commit', '-q', ...(head ? ['--amend'] : []), '-m', `live: ${id}`], live);
    const pushed = await sh('git', [...NET, 'push', '-q', mode === 'lease' ? `--force-with-lease=live:${seen}` : '-f', 'origin', 'live'], live, 90_000).then(() => true, (e: Error) => { if (attempt < 2 && /stale info|rejected|fetch first|failed to push/i.test(e.message)) return false; throw e; });
    if (pushed) break;
    }
  } finally { dropLock(lock); }
  const all = snap.setups.filter((s) => !s.earlier), runsOf = (k: 'done' | 'paused' | 'total') => all.reduce((a, s) => a + s.runs[k], 0);
  return `${runsOf('done')} of ${runsOf('total')} runs done${runsOf('paused') ? `, ${runsOf('paused')} paused` : ''}`;
}

/** The run folders of experiment `id`, each its newest piece. */
export function runFolders(id: string, runs = RUNS) {
  const plan = readPlan(id, runs), next = continuations(runs);
  return plan ? plan.societies.flatMap((key) => Array.from({ length: plan.repeats }, (_, k) => headOf(`${id}-r${k + 1}-${key}`, next))) : [];
}
/** Have all of run `id`'s own folders (not its experiment's) finished? */
const finished = (id: string, runs: string) => {
  const plan = readPlan(id, runs);
  return !!plan && plan.societies.every((key) => Array.from({ length: plan.repeats }, (_, k) => join(runs, `${id}-r${k + 1}-${key}`)).every((d) => existsSync(join(d, 'result.json')) || existsSync(join(d, 'stopped.json'))));
};
const matching = (name: string) => sh('pgrep', ['-f', `match-steps.ts lean/runs/${name}`], ROOT).then(() => true, () => false);

/** The exit code of a stream that stopped because it may not push: the run does not start it again. */
export const NO_PUSH = 3;

/**
 * Streams run `id` to the Live page under its experiment's id, every `every` seconds and once at the end, with the
 * hidden steps the labs have proved (scripts/match-steps.ts, in the background, one at a time per run folder).
 * With `parent`, it ends when that process (the run) ends; without, when every run of `id` has finished. A failing
 * push is retried each time; after 5 in a row it says so by notification (and text message, src/lean/awake.ts).
 */
export async function streamLive(id: string, { every = 60, parent, log = console.log, repo = ROOT }: { every?: number; parent?: number; log?: (s: string) => void; repo?: string } = {}) {
  const runs = RUNS, at = () => new Date().toTimeString().slice(0, 5);
  // A stream started with its run may come before the run has written its plan: wait for it (up to 10 minutes).
  for (let i = 0; i < 120 && !readPlan(id, runs); i++) await sleep(5000);
  if (!readPlan(id, runs)) { log(`${at()} no plan for ${id} (lean/runs/${id}.plan.json): not streaming`); return 1; }
  const exp = experimentOf(id, runs);
  log(`${at()} streaming ${id}${exp !== id ? ` as ${exp}` : ''} to the Live page every ${every}s`);
  let stop = false, fails = 0;
  for (const sig of ['SIGTERM', 'SIGINT', 'SIGHUP'] as const) process.on(sig, () => { stop = true; });
  const matchAll = async () => {
    for (const name of runFolders(exp, runs)) {
      if (!existsSync(join(runs, name, 'options.json')) || (await matching(name))) continue;
      spawn(process.execPath, [join('scripts', 'match-steps.ts'), `lean/runs/${name}/`], { cwd: ROOT, stdio: 'ignore', detached: true }).unref();
    }
  };
  let denied = false;
  const push = async () => {
    try { log(`${at()} pushed: ${await pushLive(exp, { repo })}`); fails = 0; }
    catch (e) {
      // No right to push (a contributor's clone): nothing to retry.
      if (/denied|403|not allowed|authentication failed|could not read username/i.test((e as Error).message)) { denied = true; log(`${at()} no permission to push the live branch: not streaming (${(e as Error).message})`); notify(`Live page: ${exp} is not streaming: no permission to push the live branch.`); return; }
      fails++;
      log(`${at()} push failed (${fails} in a row): ${(e as Error).message}`);
      if (fails === 5) notify(`Live page: ${exp} has not updated for ${fails} tries: ${(e as Error).message}`.slice(0, 300));
    }
  };
  for (;;) {
    await matchAll();
    await push();
    if (denied) return NO_PUSH;
    const ended = stop || (parent ? !alive(parent) : finished(id, runs));
    if (ended) {
      // The last push waits for the final matches (up to 10 minutes; at once when stopped by a signal).
      for (let i = 0; i < 120 && !stop && (await Promise.all(runFolders(exp, runs).map(matching))).some(Boolean); i++) await sleep(5000);
      await push();
      log(`${at()} stream ended`);
      return fails ? 1 : 0;
    }
    for (let t = 0; t < every && !stop && !(parent && !alive(parent)); t += 2) await sleep(2000);
  }
}

/**
 * Starts streaming run `id` to the Live page alongside the run (the `community` command, after it writes the plan):
 * a child process (scripts/live-stream.ts), so the snapshot and the push never hold up the labs. It ends with the run,
 * after a last push. Its lines go to lean/runs/<id>.live.log. Off with no git remote (one line says so). If it dies
 * while the run goes, the run says so and starts it again (up to 5 times).
 */
export function startLiveStream(id: string, log = console.log) {
  try { execFileSync('git', ['remote', 'get-url', 'origin'], { cwd: ROOT, stdio: 'ignore' }); } catch { log('Live page: not streaming (no git remote).'); return; }
  const exp = experimentOf(id);
  log(`Live page: streaming${exp !== id ? ` as ${exp}` : ''} every minute (lean/runs/${id}.live.log; --live no turns it off).`);
  let restarts = 0;
  const go = () => {
    const out = openSync(join(RUNS, `${id}.live.log`), 'a');
    const child = spawn(process.execPath, [join(ROOT, 'scripts', 'live-stream.ts'), id, '--parent', String(process.pid)], { cwd: ROOT, detached: true, stdio: ['ignore', out, out] });
    child.unref();
    child.on('exit', (code, sig) => {
      if (code === NO_PUSH) { log('Live page: not streaming (no permission to push the live branch).'); return; }
      const msg = `Live page: the stream for ${id} stopped (${sig ?? `exit ${code}`}; see lean/runs/${id}.live.log)`;
      if (restarts++ < 5) { log(`${msg}; starting it again in a minute.`); setTimeout(go, 60_000).unref(); }
      else { log(`${msg}; not starting it again.`); notify(msg); }
    });
  };
  go();
}

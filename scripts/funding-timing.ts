// The planned test in docs/funding-timing-test.md: does the timing of money, or paying by earnings, change what
// sharing does? Three setups (traditional, sharing only, OSO α 0.2), each under three money rules, 5 runs each (45).
// The runs go in 8 batches, one batch a 5-hour window, so the usage limit does not cut them (see BATCHES).
//
//   node scripts/funding-timing.ts            check everything and show the plan; spends nothing
//   node scripts/funding-timing.ts --go       run the next batch not yet complete (at most $24 of Claude Haiku)
//   node scripts/funding-timing.ts --report   means with 95% ranges, from the runs done so far
//
//   --max-spend DOLLARS (195): stop before a batch that could pass this, cut runs included
//   --live yes|no (yes)    stream to the public Live page
//   --stub --problems SET --rounds N --budget D --name ID   free pipeline test with the reference proofs
//
// Exit codes of --go: 0 the batch is complete, 3 the usage limit cut runs (moved to lean/runs/void/, never deleted;
// run --go again after the reset and only those are run again), 1 a fault or the cap (stop and look).
import { spawn, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, renameSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { costOfLines, spentToTarget } from './funding-timing-measures.ts';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..'), RUNS = join(ROOT, 'lean', 'runs'), VOID = join(RUNS, 'void');
const args = process.argv.slice(2);
const VALUES = ['max-spend', 'live', 'problems', 'rounds', 'budget', 'name'], FLAGS = ['go', 'report', 'stub'];
for (let i = 0; i < args.length; i++) {
  const k = args[i].replace(/^--/, '');
  if (VALUES.includes(k) && args[i + 1] !== undefined) i++;
  else if (!FLAGS.includes(k)) { console.error(`Unknown or incomplete option ${args[i]}`); process.exit(1); }
}
const flag = (k: string) => args.includes(`--${k}`);
const value = (k: string, d: string) => (flag(k) ? args[args.indexOf(`--${k}`) + 1] : d);
const stub = flag('stub');
if (!stub && ['problems', 'rounds', 'budget', 'name'].some(flag)) { console.error('--problems, --rounds, --budget and --name are for --stub only: the test is fixed in advance.'); process.exit(1); }
const maxSpend = Number(value('max-spend', '195')), budget = Number(value('budget', '1'));
if (!(maxSpend > 0) || !(budget > 0)) { console.error('--max-spend and --budget must be above 0.'); process.exit(1); }
const name = value('name', stub ? 'stub-timing' : 'qrm3-timing-1'), LABS = 4, REPEATS = 5, KTH = 12;
// A run's most: its labs' budgets, and the library lookup the harness pays for (about 5 to 10% in nt3-haiku-1).
const perRun = LABS * budget * 1.1;

/** The setups, in OSO's parameters (m 0 and m_bit 0 in all). */
const SETUPS = [
  { key: 'traditional', label: 'Traditional (public when a target is proved, α 1)' },
  { key: 'shared', label: 'Sharing only (public at once, α 1)' },
  { key: 'oso-0.2', label: 'OSO α 0.2 (public at once, α 0.2)' },
];
/** The money rules: the same $1 a lab in all, released differently. The suffix picks the setup's key in src/lean/societies.ts. */
const MONEY = [
  { suffix: '', label: 'f 0, all at the start' },
  { suffix: '-each', label: 'f 0, released each round' },
  { suffix: '-follow', label: 'f 0.5, released each round' },
];
const keysOf = (setup: string) => MONEY.map((m) => setup + m.suffix);
/** One batch a window: a setup's three money rules always run together, so they meet the same window and model.
 *  6 runs ($24) a batch; 9 at once ($36) is more than one window has held (code-sql40-five-1 hit the limit at about $60
 *  in two windows back to back). */
const BATCHES: { setups: string[]; reps: number[] }[] = [
  { setups: ['traditional'], reps: [1, 2] }, { setups: ['shared'], reps: [1, 2] }, { setups: ['oso-0.2'], reps: [1, 2] },
  { setups: ['traditional'], reps: [3, 4] }, { setups: ['shared'], reps: [3, 4] }, { setups: ['oso-0.2'], reps: [3, 4] },
  { setups: ['traditional', 'shared'], reps: [5] }, { setups: ['oso-0.2'], reps: [5] },
];
const runsOf = (b: (typeof BATCHES)[number]) => b.setups.flatMap((s) => b.reps.flatMap((rep) => keysOf(s).map((key) => ({ key, rep }))));

const common = ['community', '--domain', 'lean', '--problems', value('problems', 'qrm3'), '--budget', String(budget),
  '--rounds', value('rounds', '300'), '--may-stop', 'no', '--lookup', 'yes', '--agents', Array(LABS).fill('code:haiku').join(','), ...(stub ? ['--stub'] : [])];
const cli = (extra: string[]) => ['--env-file-if-exists=.env', 'src/lean/cli.ts', ...common, ...extra];
const runId = (key: string, rep: number) => `${name}-r${rep}-${key}`;

interface Result { spent: number[]; stopped?: string; audit?: { ok: boolean }; actions: { kind: string; ok: boolean; target?: string; cost?: number; coordCost?: number }[] }
const read = (dir: string): Result | null => { try { return JSON.parse(readFileSync(join(dir, 'result.json'), 'utf8')) as Result; } catch { return null; } };
const complete = (r: Result | null): r is Result => !!r && !r.stopped && r.audit?.ok === true;
const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0);
/** What a run spent, the library lookup included, from its turns as they were written (so a run cut short counts too).
 *  A half-written line, from a run killed mid-write, is skipped; the rest still count. */
const costOf = (dir: string) => { try { return costOfLines(readFileSync(join(dir, 'actions.jsonl'), 'utf8')); } catch { return 0; } };
const ours = (dir: string) => (existsSync(dir) ? readdirSync(dir).filter((d) => d.startsWith(`${name}-r`)).map((d) => join(dir, d)).filter((d) => statSync(d).isDirectory()) : []);
const spentSoFar = () => sum([...ours(RUNS), ...ours(VOID)].map(costOf));
const doneRun = (key: string, rep: number) => complete(read(join(RUNS, runId(key, rep))));
const doneBatch = (b: (typeof BATCHES)[number]) => runsOf(b).every((r) => doneRun(r.key, r.rep));

function report() {
  const T = [NaN, 12.706, 4.303, 3.182, 2.776, 2.571, 2.447, 2.365, 2.306, 2.262, 2.228];
  const mean = (xs: number[]) => sum(xs) / xs.length, variance = (xs: number[]) => sum(xs.map((x) => (x - mean(xs)) ** 2)) / (xs.length - 1);
  const targets = (key: string, rep: number) => new Set(read(join(RUNS, runId(key, rep)))!.actions.filter((x) => x.kind === 'target' && x.ok).map((x) => x.target)).size;
  const scores = (key: string) => Array.from({ length: REPEATS }, (_, i) => i + 1).filter((rep) => doneRun(key, rep)).map((rep) => targets(key, rep));
  const est = (xs: number[]) => !xs.length ? 'no runs yet' : xs.length < 2 ? `${xs[0]} (one run)` : `${mean(xs).toFixed(1)} (95% range ${(mean(xs) - T[xs.length - 1] * Math.sqrt(variance(xs) / xs.length)).toFixed(1)} to ${(mean(xs) + T[xs.length - 1] * Math.sqrt(variance(xs) / xs.length)).toFixed(1)}; runs ${xs.join(', ')})`;
  // A gap between two money rules: Welch's range with the smaller df (n − 1), as the earlier sections of ai-agent-results.md.
  const gap = (a: number[], b: number[]) => {
    if (a.length < 2 || b.length < 2) return 'too few runs';
    const d = mean(a) - mean(b), h = (T[Math.min(a.length, b.length) - 1] ?? 2.228) * Math.sqrt(variance(a) / a.length + variance(b) / b.length);
    return `${d >= 0 ? '+' : ''}${d.toFixed(1)} (95% range ${(d - h).toFixed(1)} to ${(d + h).toFixed(1)})`;
  };
  const done = BATCHES.filter(doneBatch).length;
  console.log(`\n${name}: ${done} of ${BATCHES.length} batches complete. Spent so far, cut runs included: $${spentSoFar().toFixed(2)}, cap $${maxSpend.toFixed(2)}.`);
  console.log('Targets proved of 14 (mean, 95% range):');
  for (const s of SETUPS) {
    console.log(`  ${s.label}`);
    for (const m of MONEY) console.log(`    ${m.label}: ${est(scores(s.key + m.suffix))}`);
    const [start, each, follow] = keysOf(s.key).map(scores);
    console.log(`    timing (all at the start minus released each round, both f 0): ${gap(start, each)}`);
    console.log(`    earnings (f 0 minus f 0.5, both released each round): ${gap(each, follow)}`);
  }
  // Money spent to reach the 12th target: the runs that got there, as a mean; the others are counted as not reached.
  console.log(`Money spent to reach the ${KTH}th target (all labs, library lookup included; mean, 95% range):`);
  for (const s of SETUPS) {
    console.log(`  ${s.label}`);
    for (const m of MONEY) {
      const key = s.key + m.suffix, reps = Array.from({ length: REPEATS }, (_, i) => i + 1).filter((rep) => doneRun(key, rep));
      const got = reps.map((rep) => spentToTarget(read(join(RUNS, runId(key, rep)))!.actions, KTH));
      const reached = got.filter((x): x is number => x !== null), not = got.length - reached.length;
      const money = (xs: number[]) => !xs.length ? 'none reached' : xs.length < 2 ? `$${xs[0].toFixed(2)} (one run)`
        : `$${mean(xs).toFixed(2)} (95% range $${(mean(xs) - T[xs.length - 1] * Math.sqrt(variance(xs) / xs.length)).toFixed(2)} to $${(mean(xs) + T[xs.length - 1] * Math.sqrt(variance(xs) / xs.length)).toFixed(2)}; runs ${xs.map((x) => `$${x.toFixed(2)}`).join(', ')})`;
      console.log(`    ${m.label}: ${!got.length ? 'no runs yet' : `${money(reached)}${not ? `; not reached in ${not} of ${got.length}` : ''}`}`);
    }
  }
}
if (flag('report')) { report(); process.exit(0); }

/* Checks, before anything is spent. */
const bad: string[] = [];
const allKeys = SETUPS.flatMap((s) => keysOf(s.key));
{
  const r = spawnSync(process.execPath, cli(['--societies', allKeys.join(','), '--dry-run']), { cwd: ROOT, encoding: 'utf8' });
  if (r.status !== 0) bad.push((r.stderr || r.stdout).trim().slice(0, 900));
}
if (!stub) {
  // `claude auth status` reads the local login (no model call, nothing spent) and says whether it is signed in.
  const auth = spawnSync('claude', ['auth', 'status'], { encoding: 'utf8' });
  let loggedIn = false;
  try { loggedIn = auth.status === 0 && JSON.parse(auth.stdout).loggedIn === true; } catch { /* not JSON: not signed in */ }
  if (auth.error) bad.push('the `claude` command is missing: the labs run through your Claude Code login');
  else if (!loggedIn) bad.push('Claude Code is not logged in (`claude auth status`): run `claude auth login` first');
  if (spawnSync('git', ['status', '--porcelain', '--untracked-files=no', '--', 'src', 'lean', 'scripts'], { cwd: ROOT, encoding: 'utf8' }).stdout?.trim()) bad.push('src/, lean/ or scripts/ has uncommitted changes: commit them first, so every run uses one known version');
}
const next = BATCHES.findIndex((b) => !doneBatch(b));
console.log(`${name}: 3 setups × 3 money rules × ${REPEATS} runs = ${SETUPS.length * MONEY.length * REPEATS} runs, ${LABS} labs at $${budget} each. Spent so far: $${spentSoFar().toFixed(2)}, cap $${maxSpend.toFixed(2)}.`);
BATCHES.forEach((b, i) => console.log(`  batch ${i + 1}: ${b.setups.join(' + ')}, repeat${b.reps.length > 1 ? 's' : ''} ${b.reps.join(' and ')} (${runsOf(b).length} runs)${doneBatch(b) ? ': complete' : i === next ? ': next' : ''}`));
if (bad.length) { console.error(`Not started:\n- ${bad.join('\n- ')}`); process.exit(1); }
if (next < 0) { console.log('Every batch is complete.'); report(); process.exit(0); }
if (!flag('go')) { console.log('Checks passed. Nothing was run; add --go to run the next batch.'); process.exit(0); }

const batch = BATCHES[next], todo = runsOf(batch).filter((r) => !doneRun(r.key, r.rep));
// Every earlier repeat of these setups must be complete: the CLI reads them (--from-rep) and runs only what is missing.
const top = Math.max(...batch.reps), keys = batch.setups.flatMap(keysOf);
const missing = keys.flatMap((key) => Array.from({ length: top }, (_, i) => i + 1).filter((rep) => !batch.reps.includes(rep) && !doneRun(key, rep)).map((rep) => runId(key, rep)));
if (missing.length) { console.error(`Not started: earlier runs are not complete: ${missing.join(', ')}`); process.exit(1); }
if (spentSoFar() + todo.length * perRun > maxSpend + 1e-9) { console.error(`Stopped before batch ${next + 1}: its ${todo.length} runs could pass the cap of $${maxSpend.toFixed(2)} (spent $${spentSoFar().toFixed(2)}). Raise --max-spend to go on.`); report(); process.exit(1); }
// A run of this batch left half done (cut, or stopped) is moved aside, never deleted, and run again from the start:
// a run whose money comes round by round cannot be carried on, and the fixed-budget runs are treated the same way.
for (const r of todo) {
  const from = join(RUNS, runId(r.key, r.rep));
  if (!existsSync(from)) continue;
  mkdirSync(VOID, { recursive: true });
  renameSync(from, join(VOID, `${runId(r.key, r.rep)}-${Date.now()}`));
}
console.log(`\nBatch ${next + 1} of ${BATCHES.length}: ${todo.length} runs at once (${todo.map((r) => `r${r.rep} ${r.key}`).join(', ')}).`);
const design = `Approved by the user on 2026-12-23 (about $180, stop at $195); design fixed in advance in docs/funding-timing-test.md. Three setups, each under three money rules: traditional (public when a target is proved, α 1), sharing only (public at once, α 1) and OSO α 0.2 (public at once, α 0.2); m 0, m_bit 0; f 0 with all money at the start, f 0 released each round, f 0.5 released each round. 4 Claude Haiku labs, $1 a lab, 300 rounds, labs may not stop, library lookup on. 5 runs per setup and money rule, 45 in all, in 8 batches of one 5-hour window each. Measure: targets proved of 14, means with 95% ranges.`;
const code = await new Promise<number>((ok) => {
  // --from-rep top + 1: every earlier run of these setups is read, not rerun; only the ones missing are run.
  const p = spawn(process.execPath, cli(['--societies', keys.join(','), '--parallel', '--run', name, '--repeats', String(top), '--from-rep', String(top + 1), '--live', value('live', stub ? 'no' : 'yes'), '--design', design, '--planned-runs', String(SETUPS.length * MONEY.length * REPEATS)]), { cwd: ROOT, stdio: ['ignore', 'inherit', 'inherit'] });
  p.on('error', () => ok(1)); p.on('close', (c) => ok(c ?? 1));
});
const cut: string[] = [], faults: string[] = [];
for (const r of todo) {
  const id = runId(r.key, r.rep), res = read(join(RUNS, id));
  if (complete(res)) continue;
  if (res?.stopped && /^usage limit/.test(res.stopped)) {
    cut.push(id);
    mkdirSync(VOID, { recursive: true });
    renameSync(join(RUNS, id), join(VOID, `${id}-cut-${Date.now()}`));
  } else faults.push(`${id}: ${res ? res.stopped ?? (res.audit ? 'payout audit failed' : 'no payout audit in result.json') : 'no result'}`);
}
if (faults.length) { console.error(`\nBatch ${next + 1}: runs ended without a clean result (CLI exit ${code}); left in place to look at:\n  ${faults.join('\n  ')}`); report(); process.exit(1); }
if (cut.length) { console.error(`\nBatch ${next + 1}: the usage limit cut ${cut.length} run(s), moved to lean/runs/void/: ${cut.join(', ')}. Run --go again after the reset; only those run again.`); report(); process.exit(3); }
console.log(`\nBatch ${next + 1} complete.`);
if (BATCHES.every(doneBatch)) {
  // The whole experiment's summary, from every run (none is run again).
  spawnSync(process.execPath, cli(['--societies', allKeys.join(','), '--parallel', '--run', name, '--repeats', String(REPEATS), '--from-rep', String(REPEATS + 1), '--live', 'no', '--design', design]), { cwd: ROOT, stdio: 'inherit' });
}
report();

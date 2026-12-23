// The planned test in docs/funding-timing-test.md: does the timing of money, or paying by earnings, hurt sharing?
// Three arms of the shared library, side by side, one repeat at a time.
//
//   node scripts/funding-timing.ts            check everything; spends nothing
//   node scripts/funding-timing.ts --go       run what is still to do (about $96 of Claude Haiku at list price)
//   node scripts/funding-timing.ts --report   the two comparisons, from the runs done so far
//
//   --repeats N (8)    --max-spend DOLLARS (110): stop before a repeat that could pass this, void runs included
//   --live yes (no)    stream to the public Live page
//   --accept-options   go on although the options differ from the earlier runs (qrm3-follow-2)
//   --stub --problems SET --rounds N --budget D --name ID   free pipeline test with the reference proofs
//
// A run cut short (usage limit, crash) cannot be carried on when money comes round by round. Its whole repeat, all
// three arms, is moved to lean/runs/void/ (never deleted) and run again: start the same command after the limit resets.
import { spawn, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, renameSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..'), RUNS = join(ROOT, 'lean', 'runs'), VOID = join(RUNS, 'void');
const args = process.argv.slice(2);
const VALUES = ['repeats', 'max-spend', 'live', 'problems', 'rounds', 'budget', 'name'], FLAGS = ['go', 'report', 'stub', 'accept-options'];
for (let i = 0; i < args.length; i++) {
  const k = args[i].replace(/^--/, '');
  if (VALUES.includes(k) && args[i + 1] !== undefined) i++;
  else if (!FLAGS.includes(k)) { console.error(`Unknown or incomplete option ${args[i]}`); process.exit(1); }
}
const flag = (k: string) => args.includes(`--${k}`);
const value = (k: string, d: string) => (flag(k) ? args[args.indexOf(`--${k}`) + 1] : d);
const stub = flag('stub');
if (!stub && ['problems', 'rounds', 'budget', 'name'].some(flag)) { console.error('--problems, --rounds, --budget and --name are for --stub only: the test is fixed in advance.'); process.exit(1); }
const repeats = Number(value('repeats', '8')), maxSpend = Number(value('max-spend', '110')), budget = Number(value('budget', '1'));
if (!Number.isInteger(repeats) || repeats < 1 || !(maxSpend > 0) || !(budget > 0)) { console.error('--repeats must be a whole number, --max-spend and --budget above 0.'); process.exit(1); }
const name = value('name', stub ? 'stub-timing' : 'qrm3-timing'), LABS = 4;

const ARMS = [
  { id: 'fixed', label: 'Fixed budgets', extra: [] as string[] },
  { id: 'equal', label: 'Equal money each round', extra: ['--follow', '0'] },
  { id: 'earnings', label: 'Half by earnings each round', extra: ['--follow', '0.5'] },
];
const common = ['community', '--domain', 'lean', '--problems', value('problems', 'qrm3'), '--societies', 'shared', '--budget', String(budget),
  '--rounds', value('rounds', '300'), '--may-stop', 'no', '--lookup', 'no', '--budget-turns', 'no', '--agents', Array(LABS).fill('code:haiku').join(','), ...(stub ? ['--stub'] : [])];
const cli = (extra: string[]) => ['--env-file-if-exists=.env', 'src/lean/cli.ts', ...common, ...extra];
const runId = (arm: string, rep: number) => `${name}-${arm}-r${rep}-shared`;

interface Result { spent: number[]; coord?: number[]; stopped?: string; audit?: { ok: boolean }; actions: { kind: string; ok: boolean; target?: string }[] }
const read = (dir: string): Result | null => { try { return JSON.parse(readFileSync(join(dir, 'result.json'), 'utf8')) as Result; } catch { return null; } };
const complete = (r: Result | null): r is Result => !!r && !r.stopped && r.audit?.ok !== false;
const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0);
/** What a run spent; a run that left no result counts as its whole budget. */
const costOf = (dir: string) => { const r = read(dir); return r ? sum(r.spent) + sum(r.coord ?? []) : budget * LABS; };
const ours = (dir: string) => (existsSync(dir) ? readdirSync(dir).filter((d) => ARMS.some((a) => d.startsWith(`${name}-${a.id}-r`) && !d.endsWith('.json'))).map((d) => join(dir, d)) : []);
const spentSoFar = () => sum([...ours(RUNS), ...ours(VOID)].map(costOf));
const done = (rep: number) => ARMS.every((a) => complete(read(join(RUNS, runId(a.id, rep)))));

function report() {
  const T = [NaN, 12.706, 4.303, 3.182, 2.776, 2.571, 2.447, 2.365, 2.306, 2.262, 2.228];
  const reps = Array.from({ length: repeats }, (_, i) => i + 1).filter(done);
  const scores = ARMS.map((a) => reps.map((rep) => new Set(read(join(RUNS, runId(a.id, rep)))!.actions.filter((x) => x.kind === 'target' && x.ok).map((x) => x.target)).size));
  console.log(`\nComplete repeats: ${reps.length} of ${repeats}. Spent so far, void runs included: $${spentSoFar().toFixed(2)}.`);
  if (!reps.length) return;
  const mean = (xs: number[]) => sum(xs) / xs.length, variance = (xs: number[]) => sum(xs.map((x) => (x - mean(xs)) ** 2)) / (xs.length - 1);
  ARMS.forEach((a, i) => console.log(`  ${a.label}: ${mean(scores[i]).toFixed(1)} targets (${scores[i].join(', ')})`));
  if (reps.length < repeats) { console.log('The comparisons are read once, when every repeat is complete.'); return; }
  if (reps.length < 2) { console.log('One repeat gives no range.'); return; }
  const compare = (label: string, a: number[], b: number[]) => {
    const d = mean(a) - mean(b), h = (T[a.length - 1] ?? 2.228) * Math.sqrt(variance(a) / a.length + variance(b) / b.length);
    // No spread in either arm: the range would be zero wide and mean nothing.
    console.log(`  ${label}: ${d.toFixed(1)} targets${h === 0 ? ', no range (every run scored the same)' : `, 95% range ${(d - h).toFixed(1)} to ${(d + h).toFixed(1)}: ${Math.abs(d) > h ? 'clear' : 'not clear (which is not "no effect")'}`}`);
  };
  compare('Timing (fixed minus equal)', scores[0], scores[1]);
  compare('Paying by earnings (equal minus by earnings)', scores[1], scores[2]);
}
if (flag('report')) { report(); process.exit(0); }

/* Checks, before anything is spent. */
const bad: string[] = [];
for (const a of ARMS) {
  const r = spawnSync(process.execPath, cli([...a.extra, '--dry-run']), { cwd: ROOT, encoding: 'utf8' });
  if (r.status !== 0) { bad.push(`${a.label}: ${(r.stderr || r.stdout).trim().slice(0, 900)}`); break; }
}
if (!stub) {
  if (spawnSync('claude', ['--version']).status !== 0) bad.push('the `claude` command is missing: the labs run through your Claude Code login');
  if (spawnSync('git', ['status', '--porcelain', '--untracked-files=no', '--', 'src', 'lean'], { cwd: ROOT, encoding: 'utf8' }).stdout?.trim()) bad.push('src/ or lean/ has uncommitted changes: commit them first, so every run uses one known version');
  // The earlier runs' options, when this machine has them: anything but money, rounds or names that differs is shown.
  const old = join(RUNS, 'qrm3-follow-2-r1-shared', 'options.json');
  if (!existsSync(old)) console.log('Note: the runs of qrm3-follow-2 are not on this machine, so their options were not compared.');
  else {
    const was = JSON.parse(readFileSync(old, 'utf8')) as Record<string, unknown>;
    const want: Record<string, unknown> = { problems: 'qrm3', budget: 1, rounds: 300, repairs: 2, effort: 'medium', mayStop: false, stuckNote: 4, librarySearch: 60, relatedLemmas: true, retryDuplicates: true, freeCoordination: true, freeSearchTokens: 100, knowledge: 'off' };
    const diff = Object.entries(want).filter(([k, v]) => JSON.stringify(was[k]) !== JSON.stringify(v)).map(([k, v]) => `${k}: was ${JSON.stringify(was[k])}, now ${JSON.stringify(v)}`);
    if (diff.length && !flag('accept-options')) bad.push(`options differ from qrm3-follow-2 (add --accept-options to go on):\n    ${diff.join('\n    ')}`);
  }
}
const left = Array.from({ length: repeats }, (_, i) => i + 1).filter((r) => !done(r)), block = ARMS.length * LABS * budget;
console.log(`${repeats - left.length} of ${repeats} repeats complete. To do: ${left.length} × $${block.toFixed(2)} = $${(left.length * block).toFixed(2)}. Spent so far: $${spentSoFar().toFixed(2)}, cap $${maxSpend.toFixed(2)}.`);
if (bad.length) { console.error(`Not started:\n- ${bad.join('\n- ')}`); process.exit(1); }
if (!flag('go')) { console.log('Checks passed. Nothing was run; add --go to start.'); process.exit(0); }

for (const rep of left) {
  if (spentSoFar() + block > maxSpend + 1e-9) { console.error(`Stopped before repeat ${rep}: it could pass the cap of $${maxSpend.toFixed(2)}. Raise --max-spend to go on.`); report(); process.exit(1); }
  for (const a of ARMS) {
    const from = join(RUNS, runId(a.id, rep));
    if (!existsSync(from)) continue;
    mkdirSync(VOID, { recursive: true });
    renameSync(from, join(VOID, `${runId(a.id, rep)}-${Date.now()}`));
  }
  console.log(`\nRepeat ${rep} of ${repeats}: three arms side by side.`);
  // --from-rep: earlier repeats are read, not rerun, so each arm's summary grows with every repeat.
  await Promise.all(ARMS.map((a) => new Promise<void>((ok) => {
    const p = spawn(process.execPath, cli([...a.extra, '--run', `${name}-${a.id}`, '--repeats', String(rep), '--from-rep', String(rep), '--live', value('live', 'no')]), { cwd: ROOT, stdio: ['ignore', 'pipe', 'pipe'] });
    for (const s of [p.stdout, p.stderr]) { let rest = ''; s.on('data', (d) => { const lines = (rest + d).split('\n'); rest = lines.pop()!; for (const l of lines) if (l.trim()) console.log(`[${a.id}] ${l}`); }); }
    p.on('error', () => ok()); p.on('close', () => ok());
  })));
  if (!done(rep)) {
    console.error(`\nRepeat ${rep} was cut short:\n${ARMS.map((a) => { const r = read(join(RUNS, runId(a.id, rep))); return `  ${a.label}: ${complete(r) ? 'complete' : r?.stopped ?? (r ? 'payout audit failed' : 'no result')}`; }).join('\n')}\nStart the same command again after the cause is gone: this repeat is run again in all three arms.`);
    report(); process.exit(1);
  }
}
report();

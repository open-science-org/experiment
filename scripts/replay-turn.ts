// Replay one moment of a finished run with a changed prompt: `node scripts/replay-turn.ts <run dir> <rounds> <tries> [variants] [turns]`.
//
// Rebuilds the community as it stood at the start of each round given (library, earnings, money spent, past actions,
// all from the saved run), then lets the run's own model take that turn again, `tries` times per variant, labs in turn.
// Variants (comma list, default all): as-run, small (one small lemma a turn), small+failures (also the last 20
// failed tries shown). Lean checks every reply as in a run. Reports, per variant: turns with an answer, lemmas
// accepted, replies cut off, money a turn. Writes every turn to <run dir>/replay-<rounds>.jsonl. Costs real money.
//
// `turns` (default 1): how many rounds in a row are played from each rebuilt moment. With 1, every try is one turn of
// one lab on its own copy of the community. With more, the tries are taken in groups of one per lab (a "start"): the
// labs of a start share one community, which keeps running for `turns` rounds as in a run: each lab acts once a
// round, all at the same time, and what they prove joins the library for the next round. So 8 tries of 4 labs over
// 6 turns is 2 starts × 4 labs × 6 rounds = 48 turns per variant. Needed for what only shows over several turns
// (the lab's notebook: variant lookup+notebook). Stops at the model's usage limit.
import { appendFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { codeChat, codePrice, CODE_PREFIX, openRouterChat } from '../src/lean/agent.ts';
import { Community, costOf, stopsRun, type Action, type CommunityOptions, type CommunityResult } from '../src/lean/community.ts';
import { tokenEstimate } from '../src/lean/lookup.ts';
import { referenceCost } from '../src/lean/prices.ts';
import { hasSorry, saysBudgetIsLow } from '../src/lean/budget-talk.ts';

const [dir, roundsArg, triesArg, variantsArg, turnsArg] = process.argv.slice(2);
if (!dir || !roundsArg || !triesArg) { console.error('usage: node scripts/replay-turn.ts <run dir> <round[,round]> <tries> [as-run,small,small+failures] [turns]'); process.exit(1); }
const rounds = roundsArg.split(',').map(Number), tries = Number(triesArg), turns = Number(turnsArg ?? '1');
if (!Number.isInteger(turns) || turns < 1) { console.error(`turns must be a whole number, at least 1 (got ${turnsArg})`); process.exit(1); }
const VARIANTS: Record<string, Partial<CommunityOptions>> = { 'as-run': {}, small: { smallSteps: true }, 'small+failures': { smallSteps: true, showFailures: 20 }, 'small+failures+search': { smallSteps: true, showFailures: 20, librarySearch: 60 }, lookup: { lookup: true, retryDuplicates: false }, 'budget-turns': { budgetTurns: true }, 'lookup+notebook': { lookup: true, retryDuplicates: false, notebook: true } };
const variants = (variantsArg ?? Object.keys(VARIANTS).join(',')).split(',');
for (const v of variants) if (!VARIANTS[v]) { console.error(`unknown variant ${v}`); process.exit(1); }

const opts = JSON.parse(readFileSync(join(dir, 'options.json'), 'utf8')) as CommunityOptions;
// The checker reads the problem set from the environment when it is not passed (as the CLI sets it for a run).
process.env.OSO_PROBLEMS = opts.problems ?? 'main';
const result = JSON.parse(readFileSync(join(dir, 'result.json'), 'utf8')) as CommunityResult;
const actions = readFileSync(join(dir, 'actions.jsonl'), 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l)) as Action[];
const out = join(dir, `replay-${rounds.join('-')}-${Date.now()}.jsonl`);

/** The community at the start of `round`, with a variant's options. */
function rebuild(round: number, extra: Partial<CommunityOptions>): Community {
  const com = new Community({ ...opts, ...extra });
  com.library.push(...result.library.filter((e) => e.round < round).map((e) => ({ ...e, public: e.public && (e.publishedRound ?? e.round) < round })));
  com.actions.push(...actions.filter((a) => a.round < round));
  for (const p of result.ledger ?? []) if (p.round < round) com.earnings[p.lab] += p.amount;
  for (const a of actions) if (a.round < round) com.spent[a.agent] += costOf(a);
  return com;
}

// Labs on Claude through Claude Code (code:haiku) are priced as in a run: the list cost Claude Code reports.
const isCode = (m: string) => m.startsWith(CODE_PREFIX);
const price = (u: Parameters<typeof referenceCost>[1] & { cost?: number }) => (isCode(opts.agents[0]) ? codePrice(u as never) : referenceCost(opts.agents[0], u) ?? u.cost ?? 0);
const labs = opts.agents.length;
// One job: with turns 1, one lab's one turn; otherwise one start (a group of up to `labs` tries) played for `turns` rounds.
const jobs = rounds.flatMap((round) => variants.flatMap((variant) => (turns === 1
  ? Array.from({ length: tries }, (_, k) => ({ round, variant, start: k, labs: [k % labs] }))
  : Array.from({ length: Math.ceil(tries / labs) }, (_, s) => ({ round, variant, start: s, labs: Array.from({ length: Math.min(labs, tries - s * labs) }, (_, k) => k) })))));
const planned = jobs.reduce((n, j) => n + j.labs.length * turns, 0);
console.log(`${planned} turns: rounds ${rounds.join(', ')} × ${variants.join(', ')} × ${tries}${turns > 1 ? ` × ${turns} rounds in a row` : ''}. Writing ${out}`);

const rows: { round: number; variant: string; start: number; a: Action }[] = [];
// Each start's notebooks when it ended (variants with the notebook).
const books: { round: number; variant: string; start: number; lab: number; notebook: string }[] = [];
let next = 0, stopped: string | null = null;
const chatFor = (lab: number) => (isCode(opts.agents[lab]) ? codeChat({ provider: 'local', model: opts.agents[lab].slice(CODE_PREFIX.length), effort: opts.effort, maxTokens: 32_000 })
  : openRouterChat({ provider: 'openrouter', model: opts.agents[lab], effort: opts.effort, maxTokens: 32_000, providers: opts.providers }));
async function worker() {
  while (next < jobs.length && !stopped) {
    const { round, variant, start, labs: acting } = jobs[next++];
    const com = rebuild(round, VARIANTS[variant]);
    const chats = acting.map(chatFor);
    for (let r = round; r < round + turns && !stopped; r++) {
      // As in a run (runCommunity): the labs with money left act at the same time, then the round is settled.
      if (turns > 1) com.fund();
      const before = [...com.earnings];
      await Promise.all(acting.map(async (lab, k) => {
        if (turns > 1 && !com.active(lab)) return;
        try {
          const a = await com.act(lab, r, chats[k], price, () => {});
          rows.push({ round, variant, start, a });
          appendFileSync(out, JSON.stringify({ round, variant, start, lab, played: r, kind: a.kind, ok: a.ok, reason: a.reason, name: a.name, signature: a.signature, cost: a.cost, coordCost: a.coordCost, replies: a.transcript?.length, cut: a.transcript?.filter((t) => t.stop === 'length').length, transcript: a.transcript?.map((t) => ({ stop: t.stop, output: t.output, errors: t.errors, text: t.text, ...(t.notebook !== undefined ? { notebook: t.notebook, notebookCut: t.notebookCut } : {}) })) }) + '\n');
          process.stdout.write(`${a.ok ? '+' : a.kind === 'none' ? '.' : 'x'}`);
        } catch (e) {
          process.stdout.write('!'); appendFileSync(out, JSON.stringify({ round, variant, start, lab, played: r, error: String(e) }) + '\n');
          // The subscription's usage limit: every later call would fail too.
          if (/usage limit/.test(stopsRun(String(e)) ?? '')) stopped = String(e).slice(0, 300);
        }
      }));
      if (turns > 1) com.settle(before);
    }
    if (com.opts.notebook) for (const lab of acting) { books.push({ round, variant, start, lab, notebook: com.notebooks[lab] }); appendFileSync(out, JSON.stringify({ round, variant, start, lab, finalNotebook: com.notebooks[lab] }) + '\n'); }
  }
}
// With several rounds in a row a job runs a whole start (its labs act at the same time): fewer jobs at once.
await Promise.all(Array.from({ length: turns === 1 ? 12 : 3 }, worker));
if (stopped) console.log(`\nStopped at the usage limit: ${stopped}`);
console.log('\n');

for (const round of rounds) for (const variant of variants) {
  const rs = rows.filter((r) => r.round === round && r.variant === variant).map((r) => r.a);
  const replies = rs.reduce((s, a) => s + (a.transcript?.length ?? 0), 0), cut = rs.reduce((s, a) => s + (a.transcript?.filter((t) => t.stop === 'length').length ?? 0), 0);
  const ok = rs.filter((a) => a.ok && !/duplicate/.test(a.reason ?? ''));
  console.log(`round ${round}, ${variant.padEnd(15)} turns ${rs.length} | gave an answer ${rs.filter((a) => a.kind !== 'none').length} | accepted ${ok.length} | replies cut off ${cut}/${replies} | $${(rs.reduce((s, a) => s + a.cost, 0) / Math.max(1, rs.length)).toFixed(4)} a turn`);
  for (const a of ok) console.log(`    + lab ${a.agent + 1}: ${a.name} ${a.signature?.replace(/\s+/g, ' ').slice(0, 110)}`);
}

// What labs say about their money, and proofs left unfinished on purpose: what budgetTurns is judged on.
console.log('\n| variant | turns | says the budget is nearly gone | ended on a proof with sorry | output tokens a reply |');
console.log('| --- | --- | --- | --- | --- |');
for (const variant of variants) {
  const rs = rows.filter((r) => r.variant === variant).map((r) => r.a);
  if (!rs.length) continue;
  const replies = rs.reduce((x, a) => x + (a.transcript?.length ?? 0), 0);
  const low = rs.filter((a) => saysBudgetIsLow((a.transcript ?? []).map((t) => t.text ?? '').join(' '))).length;
  // The proof a turn ended on: a hole in an earlier try that the lab then filled does not count.
  const holes = rs.filter((a) => hasSorry((a.transcript ?? []).at(-1)?.proof ?? '')).length;
  console.log(`| ${variant} | ${rs.length} | ${low} | ${holes} | ${(rs.reduce((x, a) => x + (a.transcript ?? []).reduce((y, t) => y + (t.output ?? 0), 0), 0) / Math.max(1, replies)).toFixed(0)} |`);
}

// Across the rounds, per variant: what the lookup is judged on.
console.log('\n| variant | turns | replies a turn | answered "already in the library" | turns ended as a duplicate | lemmas accepted | target tries | targets proved | lab work a turn | harness-paid a turn |');
console.log('| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |');
for (const variant of variants) {
  const rs = rows.filter((r) => r.variant === variant).map((r) => r.a);
  if (!rs.length) continue;
  const n = rs.length, sum = (f: (a: Action) => number) => rs.reduce((x, a) => x + f(a), 0);
  const told = sum((a) => (a.transcript ?? []).filter((t) => t.errors?.some((e) => e.startsWith('Already in the library'))).length);
  const ended = rs.filter((a) => /^duplicate of .*which you can already cite/.test(a.reason ?? '')).length;
  console.log(`| ${variant} | ${n} | ${(sum((a) => a.transcript?.length ?? 0) / n).toFixed(2)} | ${told} | ${ended} (${(100 * ended / n).toFixed(0)}%) | ${rs.filter((a) => a.kind === 'lemma' && a.ok).length} | ${rs.filter((a) => a.kind === 'target').length} | ${rs.filter((a) => a.kind === 'target' && a.ok).length} | $${(sum((a) => a.cost ?? 0) / n).toFixed(4)} | $${(sum((a) => a.coordCost ?? 0) / n).toFixed(4)} |`);
}

// The lab's notebook (variants that have it): how often a reply wrote it, and how large it was.
for (const variant of variants.filter((v) => VARIANTS[v].notebook)) {
  const rs = rows.filter((r) => r.variant === variant).map((r) => r.a);
  const replies = rs.flatMap((a) => a.transcript ?? []), wrote = replies.filter((t) => t.notebook !== undefined);
  const mean = (xs: number[]) => (xs.length ? xs.reduce((x, y) => x + y, 0) / xs.length : 0);
  console.log(`\n${variant}: ${wrote.length} of ${replies.length} replies wrote a notebook (${(100 * wrote.length / Math.max(1, replies.length)).toFixed(0)}%); ${rs.filter((a) => a.transcript?.some((t) => t.notebook !== undefined)).length} of ${rs.length} turns did; mean size written ${mean(wrote.map((t) => tokenEstimate(t.notebook!))).toFixed(0)} tokens; over the limit ${wrote.filter((t) => t.notebookCut).length}; at the end ${books.filter((b) => b.variant === variant && b.notebook).length} of ${books.filter((b) => b.variant === variant).length} labs had one, mean ${mean(books.filter((b) => b.variant === variant && b.notebook).map((b) => tokenEstimate(b.notebook))).toFixed(0)} tokens`);
}

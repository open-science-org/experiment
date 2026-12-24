# Planned test: does the timing of money, or paying by earnings, change what sharing does?

**Status: designed, and approved by the owner on 2026-12-23 (about $180, stop at $195). Run id `qrm3-timing-1`. Not run yet.**

## The question

With fixed budgets, sharing at once proved 12.8 of 14 targets ([4ae](ai-agent-results.md)). When money followed earnings, it proved 6.4 ([4ac](ai-agent-results.md)). Two things changed between those runs:

1. **Timing:** money came a little each round, not all at the start.
2. **Earnings:** half of each round's money went to the labs that had earned most recently.

No run separates them. The missing case is the same money, released each round and split equally (f 0).

## The setups

Three setups, each under three money rules: 9 setups in all. m 0 and m_bit 0 in every one.

| Setup | Public when | α | f 0, all at the start | f 0, released each round | f 0.5, released each round |
| --- | --- | --- | --- | --- | --- |
| Traditional (baseline) | a target is proved | 1 | `traditional` | `traditional-each` | `traditional-follow` |
| Sharing only | at once | 1 | `shared` | `shared-each` | `shared-follow` |
| OSO α 0.2 | at once | 0.2 | `oso-0.2` | `oso-0.2-each` | `oso-0.2-follow` |

- **f 0, all at the start:** each lab's $1 from round 1 (as 4ae).
- **f 0, released each round:** the same $4 released over the 300 rounds, split equally.
- **f 0.5, released each round:** the same release, half of it by recent earnings (as 4ac).

Everything else: `--problems qrm3` (13 milestones and the theorem, 14 targets), four Claude Haiku labs, $1 a lab, 300 rounds, labs may not stop, and today's harness with its defaults, `--lookup yes` (the harness looks the library up for the labs).

**This loses the direct link to 4ac and 4ae.** Those runs used the old harness (`--lookup no`), under which sharing labs lost 9 to 29% of their turns to lemmas already in the library ([section 5](ai-agent-results.md#turns-lost-to-lemmas-already-in-the-library-looked-at-2026-12-06)). That fault may be part of why sharing did badly in 4ac. So these runs answer the question for today's harness; they do not explain the 4ac numbers, and they are not pooled with them.

## Runs and cost

5 runs per setup, 45 in all, at $4 of work each: **about $180 at list price**, plus the library lookup the harness pays for. The script stops before a batch that could pass **$195**, cut runs included. It counts each run still to do at $4.40 ($4 and 10% for the lookup), so 45 runs at that rate come to $198: if runs spend their whole budgets and the lookup passes about 8%, the script refuses batch 8 (OSO α 0.2, repeat 5) until `--max-spend` is raised.

## Fixed in advance

- **Main measure:** targets proved of 14 at the end of a run. Reported as means with 95% ranges (Student's t, 4 degrees of freedom), for all 9 setups.
- **Two gaps, in each of the three setups:** timing = all at the start minus released each round (both f 0); earnings = f 0 minus f 0.5 (both released each round). Each reported as a mean gap with its 95% range, whatever it shows. No p-values, and no rule that turns a range into a yes or no.
- **Also reported:** share of turns on targets, turns lost to lemmas already in the library, turns waited for money, the best-paid lab's share, and money spent to reach the 12th target (all labs, library lookup included; `--report` prints it, with the runs that never got there counted as not reached).
- **Validity:** payout audits balance, and no counted run was stopped by the usage limit or a harness fault; the script checks both. A lab's last turn may end because its money ran out: with fixed budgets and labs that may not stop, that is how a run normally ends, not a fault. A run with a harness fault is rerun; no run is dropped for its result.

## What the simulation predicts (free, before any run)

The simulation has no qrm3 tree, so this is the nt3 tree ([4ah](ai-agent-results.md)): 4 identical labs, 40 rounds, 400 runs a row, η 0.6. Targets proved of 23, 95% ranges:

| Setup | f 0, all at the start | f 0, released each round | f 0.5, released each round |
| --- | --- | --- | --- |
| Traditional | 5.1 (4.9 to 5.4) | 5.3 (5.0 to 5.5) | 10.2 (9.9 to 10.4) |
| Sharing only | 21.6 (21.4 to 21.8) | 21.6 (21.5 to 21.8) | 21.6 (21.5 to 21.8) |
| OSO α 0.2 | 21.5 (21.3 to 21.7) | 21.6 (21.4 to 21.8) | 21.6 (21.4 to 21.8) |

In the simulation, when money comes changes nothing. Paying by earnings helps traditional, where money gathers in the lab that proves, and does nothing to the sharing setups, which are near the ceiling. It does not predict the drop sharing showed in 4ac. Command: `node scripts/sim-nt3.ts --seeds 400 --each-follow`.

## Running it

The runs share the owner's 5-hour Claude limit, so they go in batches of one window each. A setup's three money rules always run together, so they meet the same window and model. One whole repeat (9 runs, $36) at once is more than a window has held, so each batch is 6 runs ($24) at most:

| Batch | Runs |
| --- | --- |
| 1 | traditional, all three money rules, repeats 1 and 2 |
| 2 | sharing only, the same |
| 3 | OSO α 0.2, the same |
| 4 to 6 | the same three, repeats 3 and 4 |
| 7 | traditional and sharing only, repeat 5 |
| 8 | OSO α 0.2, repeat 5 (3 runs) |

```sh
node scripts/funding-timing.ts            # checks everything and shows the plan, spends nothing
node scripts/funding-timing.ts --go       # runs the next batch
node scripts/funding-timing.ts --report   # means with 95% ranges, from the runs done so far
```

- **Usage limits:** a run cut by the limit is moved to `lean/runs/void/` (never deleted) and run again from the start in the next window; the other runs of the batch are kept. A run whose money comes each round cannot be carried on, and the fixed-budget runs are treated the same way.
- **Before it starts** it checks for uncommitted code, a missing or signed-out Claude Code login (`claude auth status`, which costs nothing) or library, and that every earlier batch of the same setups is complete.
- **Live page:** on.

**Checked without a model:** with the money rule's own code, four labs, $1 each and 300 rounds, f 0 released each round gave each lab exactly $1 even when only one had earned; f 0.5 gave that lab $2.50 and the others $0.50. The script was tested end to end with the stand-in labs on the main problem set: a full pass, a run cut by a usage limit and run again, and the cap. Those runs say nothing about the question.

## What it will not show

- What caused the drop in 4ac: the harness has changed since (see above).
- Whether labs understand the funding rule: the prompt states it, and labs paid each round also see the money due next round.
- Whether windows differ. Repeats 1 and 2 of a setup share a window, as do 3 and 4, so a setup's five runs are not fully independent; if windows differ (load, model version), the 95% ranges (df 4) are too narrow. The two gaps are compared within a window, so they are protected; a setup's own mean is less so.
- Anything about people. This is one model on one set of targets, where fixed budgets are near the maximum, so harm shows more easily than gain.

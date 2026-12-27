# Planned test: does the timing of money, or paying by earnings, change what sharing does?

**Status: designed, and approved by the owner on 2026-12-23 (about $180, stop at $195). Run id `qrm3-timing-1`. Run 2026-12-24 to 26; [results below](#results-run-2026-12-24-to-26-written-up-2026-12-26), and in [section 4as](ai-agent-results.md#4as-qr-with-13-milestones-timing-of-money-against-paying-by-earnings-design-fixed-in-advance-5-runs-per-setup-run-2026-12-24-to-26).**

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

## Results (run 2026-12-24 to 26, written up 2026-12-26)

[Run page](../results/community/qrm3-timing-1/summary.md), with the [progress graph](../results/community/qrm3-timing-1/figures/progress.svg) and the [planned gaps](../results/community/qrm3-timing-1/figures/effects.svg). 45 valid runs, 5 per setup. Every one has a payout audit that balances (`node scripts/audit-runs.ts qrm3-timing-1`: 45 balance, 0 do not; labs spent $0.25 past their budgets in all, 0.1%) and none was stopped by the usage limit or a fault. Runs that were cut or voided are kept in `lean/runs/void/` and not counted.

On the run page the setups are named by their money rule: "all at the start" is f 0 paid up front; "f 0.5, released each round" is what earlier pages call "money follows earnings".

### Targets proved of 14

Means with 95% ranges (Student t, df 4); the five runs after the semicolon. m 0 and m_bit 0 in all.

| Setup | f 0, all at the start | f 0, released each round | f 0.5, released each round |
| --- | --- | --- | --- |
| Traditional (public when a target is proved, α 1) | **13.0** (13.0 to 13.0); 13, 13, 13, 13, 13 | **3.2** (2.6 to 3.8); 3, 3, 3, 3, 4 | **13.0** (13.0 to 13.0); 13, 13, 13, 13, 13 |
| Sharing only (public at once, α 1) | **13.0** (13.0 to 13.0); 13, 13, 13, 13, 13 | **3.2** (2.6 to 3.8); 4, 3, 3, 3, 3 | **11.8** (8.5 to 15.1); 13, 7, 13, 13, 13 |
| OSO α 0.2 (public at once, α 0.2) | **13.0** (13.0 to 13.0); 13, 13, 13, 13, 13 | **3.4** (2.7 to 4.1); 3, 4, 4, 3, 3 | **7.2** (3.0 to 11.4); 7, 6, 13, 6, 4 |

No run proved the theorem itself (Q1), so 13 is the top any run reached. A range that passes 14 is the method, not a possible result.

### The two planned gaps

Difference of means with its 95% range (variances not pooled, t with df 4, as `--report` prints them). "All setups" puts the 15 runs of each money rule together (df 14).

| Setup | Timing: all at the start minus released each round (both f 0) | Earnings: f 0 minus f 0.5 (both released each round) |
| --- | --- | --- |
| Traditional | +9.8 (+9.2 to +10.4) | −9.8 (−10.4 to −9.2) |
| Sharing only | +9.8 (+9.2 to +10.4) | −8.6 (−12.0 to −5.2) |
| OSO α 0.2 | +9.6 (+8.9 to +10.3) | −3.8 (−8.1 to +0.5) |
| All setups | +9.7 (+9.5 to +10.0) | −7.4 (−9.3 to −5.5) |

**Smallest gap the run could have seen** (`node scripts/runs-needed.ts`, 80% chance at the 5% level, 5 runs per setup): 2.6 targets of 14 on the spread of all nine setups (1.48). For each gap on its own two setups: timing 0.6 to 0.7; earnings 0.6 for traditional, 3.4 for sharing only, and 4.3 for OSO α 0.2. Each timing gap, and the earnings gaps for traditional and sharing only, are many times larger than that. The OSO α 0.2 earnings gap (−3.8) is just under the 4.3 it could see.

### What it says

- **Timing did it.** The same $4, released equally a little each round, proved about 3 targets of 14 in every setup; all at the start, 13 in every run. The gap is about 10 targets in all three setups, and no run overlaps.
- **Paying half by earnings did not lower targets by itself; it raised them.** Against the same money released equally each round, f 0.5 proved more: about 10 more for traditional (every run at 13), 8.6 more for sharing only, and 3.8 more for OSO α 0.2, where the range includes 0.
- **For the next plan:** on this set, paying half the money by earnings (f 0.5) does not lower targets by itself; against the same money released equally each round it raised them (by 7.4 of 14 overall, 95% range 5.5 to 9.3; clear for traditional and sharing only, not clear for OSO α 0.2). Releasing the money each round, not all at the start, is what lowered them, by about 10 targets in every setup (+9.7, 95% range 9.5 to 10.0).
- **Where the released-each-round runs stopped:** all 15 runs with f 0 released each round proved M1, M2, M7 and sometimes M3, then tried M3 and M4 for the rest of the run: about 3,400 failed tries at those two, in runs that never proved them, across the 15 runs. Replies were shorter in them (about 1,800 to 2,100 output tokens a model call, against 3,000 to 4,900 with money at the start). Why equal slices stall the labs here and f 0.5 slices do not is not settled by this run.
- **Back to 4ac and 4ae.** Here sharing only with f 0.5 proved 11.8, not 6.4 as in 4ac; the harness differs (lookup on, whole turns), as the design said it would. The two money changes between 4ae and 4ac go in opposite directions here: releasing each round costs about 10 targets, and paying half of it by earnings wins most of that back, all of it for traditional.

### What QR's ceiling does to the reading

- Every run with money at the start, and every traditional run with f 0.5, ended at 13, the top any run reached. A money rule that helps cannot show against "all at the start", and setups cannot be told apart there: traditional, sharing only and OSO α 0.2 all score 13.0.
- Those groups have no spread at all, so the ranges of gaps that use them carry only the other group's spread. They are a little too narrow, though with gaps of about 10 that changes nothing.
- The money spent to reach the 12th target (all labs, lookup included) still separates the setups with money at the start: sharing only $0.97 (0.88 to 1.07), OSO α 0.2 $1.36 (1.08 to 1.64), traditional $1.68 (1.39 to 1.98). With f 0.5: traditional $1.75 (5 of 5 got there), sharing only $2.02 (4 of 5), OSO α 0.2 $3.37 (1 of 5). No run with f 0 released each round got there.

### Also reported (described only)

Means over 5 runs a setup, with 95% ranges.

| Setup | Turns on targets | Turns lost to lemmas already in the library | Best-paid lab's share of the money spent | Lab-rounds with no turn, to the run's last round |
| --- | --- | --- | --- | --- |
| Traditional, f 0, all at the start | 5% (3 to 8) | 14% (9 to 20) | 25% | 13% (6 to 20) |
| Traditional, f 0, released each round | 48% (38 to 57) | 10% (7 to 12) | 25% | 7% (3 to 12) |
| Traditional, f 0.5, released each round | 48% (40 to 56) | 8% (6 to 9) | 49% (48 to 49) | 28% (24 to 32) |
| Sharing only, f 0, all at the start | 5% (4 to 6) | 34% (28 to 41) | 25% | 4% (2 to 7) |
| Sharing only, f 0, released each round | 27% (19 to 35) | 30% (25 to 34) | 25% | 14% (7 to 21) |
| Sharing only, f 0.5, released each round | 25% (19 to 31) | 19% (17 to 22) | 45% (38 to 53) | 36% (30 to 42) |
| OSO α 0.2, f 0, all at the start | 10% (6 to 15) | 29% (21 to 37) | 25% | 6% (0 to 11) |
| OSO α 0.2, f 0, released each round | 17% (10 to 24) | 31% (28 to 35) | 25% | 11% (4 to 18) |
| OSO α 0.2, f 0.5, released each round | 29% (16 to 41) | 26% (12 to 40) | 37% (28 to 47) | 21% (10 to 32) |

With money at the start, runs ended when the money did (rounds 213 to 289); with money released each round, every run went to round 300. A lab-round with no turn is mostly a lab waiting for money. Counted by a one-off script from the saved runs.

### How it was run, and where that departs from the design

All 45 counted runs ran on the same code (commit `e9d78eb1`, the design's). 39 of their manifests record the checkout as changed: the only change to tracked files there was `results/README.md`, which the summary rewrites; the script checked `src/`, `lean/` and `scripts/` clean before each batch. Times are Pacific.

- **Batch 1 voided once.** Batch 1 (traditional, repeats 1 and 2) started at 01:02 on Dec 24. The Mac slept with the lid closed from 01:28 to 10:23; 2 runs stopped on no reply and 4 lost turns. All 6 were moved to `lean/runs/void/` (`-sleep-0124`) and the batch was run again from 10:25 to 13:17.
- **Overfilled windows cut runs.** At 16:11 on Dec 24, two extra batches (OSO α 0.2 repeats 1 and 2; traditional repeats 3 and 4) were started beside batch 2 (sharing only, repeats 1 and 2): 18 runs in one window, against the design's 6. The usage limit cut all 18 at about 19:00. In the next window (opened by hand at 22:50) batch 2 ran again and the limit cut 4 of its 6 runs at 01:21 on Dec 25; those 4 ran again from 04:06 and finished. In all, 22 cut runs were moved to `lean/runs/void/` and run again from the start.
- **Not every setup's three money rules met the same window.** For sharing only, repeats 1 and 2, the f 0 released-each-round runs finished in the window of Dec 24 at 22:56, and the other four in the window of Dec 25 at 04:06. Every other batch ran its three money rules together, as planned.
- **Batches 3 to 8** ran one a window, from 09:17 on Dec 25 to 16:25 on Dec 26, with no runs cut. Batch 6 was held to 03:20 on Dec 26 so that another experiment's run could use the window before it.
- **The cap was raised twice by the owner:** from $195 to $240 (Dec 24, 21:10) and to $275 (Dec 25, 20:55).
- **Spend, at list price with the library lookup: $261.45 in all.** The 45 counted runs: $210.14 ($172.43 for the labs' turns, $37.71 for the lookups), against the design's estimate of $180 plus lookup. The 22 runs cut by the limit: $44.71. The 6 voided runs of batch 1: $6.57.

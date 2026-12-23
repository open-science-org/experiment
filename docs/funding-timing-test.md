# Planned test: does the timing of money, or paying by earnings, hurt sharing?

**Status: a design, written 2026-12-23. Nothing has run, and no money has been spent.**

## The question

With fixed budgets, the shared library proved 12.8 of 14 targets ([4ae](ai-agent-results.md)). When money followed earnings, it proved 6.4 ([4ac](ai-agent-results.md)). Two things changed between those runs:

1. **Timing:** money came a little each round, not all at the start.
2. **Earnings:** half of each round's money went to the labs that had earned most recently.

No run separates them. The missing case is equal money, released each round: `--follow 0`.

## The setups

Shared library only (public at once, α 1, m 0, m_bit 0). It carries most of the reversal: it lost 6.4 targets between the two funding rules, traditional lost 1.2. One arm for each funding rule:

| Arm | Money | Option |
| --- | --- | --- |
| **Fixed** | each lab's $1 at the start | no `--follow` |
| **Equal each round** | the same $4, released over 300 rounds, split equally | `--follow 0` |
| **By earnings** | the same release, half of it by recent earnings | `--follow 0.5` |

Everything else is as in 4ac: `--problems qrm3`, four Claude Haiku labs, 300 rounds, whole turns, stuck note on, `--lookup no`, `--budget-turns no`. Run all three arms afresh and side by side: the harness has changed since 4ac, and the provider may have changed the model.

## Runs and cost

8 runs per arm, 24 in all, at $4 of work each: **$96 at list price**, plus any searches the harness pays for. Only the equal arm at 8 runs would cost $32, but would be compared with runs from three weeks earlier.

Chance that each comparison comes out clear (Welch's test, 95%), from simulated runs with the spread seen in 4ac and 4ae. The middle row assumes the equal arm varies as much as 4ac did.

| If the truth is | Equal arm proves | Timing clear, 5 runs | Timing clear, 8 runs | Earnings clear, 5 runs | Earnings clear, 8 runs |
| --- | --- | --- | --- | --- | --- |
| Only earnings matter | 12.8 | no effect to find | no effect to find | 100% | 100% |
| Half each | 9.7 | 76% | 98% | 65% | 89% |
| Only timing matters | 6.4 | 100% | 100% | no effect to find | no effect to find |

Five runs would be too few if the two causes share the blame.

## Fixed in advance

- **Main measure:** targets proved of 14 at the end of a run.
- **Two comparisons:** timing = fixed minus equal; earnings = equal minus by earnings. Report both with 95% ranges, whatever they show. Clear means the range excludes zero.
- **Reading:**

| Timing | Earnings | Then |
| --- | --- | --- |
| clear | not clear | Slow release does the harm. Give labs enough money to work with before testing rules for who gets it. |
| not clear | clear | Paying by earnings does the harm. Test a smaller share, or a different measure of merit. |
| clear | clear | Both do harm. Compare the sizes. |
| not clear | not clear | The gap did not repeat, or 8 runs were too few. Do not claim either cause. |

- **"Not clear" is not "no effect".** Report the range.
- **Also reported, not used to decide:** share of turns on targets, turns lost to lemmas already in the library, turns waited for money, the best-paid lab's share, work to the 12th target.
- **Validity:** no turn cut short by funding, payout audits balance, no usage-limit errors. A run with a harness fault is rerun; no run is dropped for its result.

## Commands

The options of a batch apply to all its setups, so each arm is its own batch. Start all three together, two repeats at a time only if the machine allows it.

```sh
COMMON="--domain lean --problems qrm3 --societies shared --budget 1 --rounds 300 --repeats 8 --may-stop no --lookup no --budget-turns no --agents code:haiku,code:haiku,code:haiku,code:haiku"
npm run pilot -- community $COMMON --run qrm3-timing-fixed
npm run pilot -- community $COMMON --follow 0 --run qrm3-timing-equal
npm run pilot -- community $COMMON --follow 0.5 --run qrm3-timing-earnings
```

**Checked without a model:** with the money rule's own code, four labs, $1 each and 300 rounds, `follow 0` gave each lab exactly $1 even when only one had earned. `follow 0.5` gave that lab $2.50 and the others $0.50.

**Still to check before paying:** a dry run (`--dry-run`) on a machine with Lean built and the private `lean/Reference/QR.lean`, then a comparison of the options above with `options.json` of the 4ac runs. Neither file is in this repository.

## What it will not show

- Whether the same holds for traditional or OSO. If timing is the cause, add both under `--follow 0` next.
- Whether labs understand the funding rule: the prompt states it, and the equal arm also sees the money due next round.
- Anything about people. This is one model on one set of targets, where the fixed arm is near the maximum, so harm shows more easily than gain.

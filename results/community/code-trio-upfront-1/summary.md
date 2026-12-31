# Why does a group fall short of one lab? Trio set (40 targets), 8 strong Claude Haiku labs with $0.75 each, sharing only, all money at the start (f 0); 5 runs (planned Dec 27)

**Question:** On the trio set, does giving all the money at the start do better than money that follows earnings, for 8 strong labs? Measure fixed in advance: targets solved of 40; then the share of the 3 parser targets (T5, T17, T29) a run solves.

**Answer:** 8 strong labs, Shared library with all the money at the start (public at once · α 1 · m 0 · m_bit 0 · f 0), solved 34.80 (95% range 34.24 to 35.36) targets of 40 a run, passed 2 of the 3 parsers in every run (never T29), and spent all $6 by round 49 to 59. Minus 8 strong labs with $0.75 each, sharing only with money following earnings (code-trio-strong-1, run Dec 26 to 27, so not side by side): 3.80 (95% range 0.70 to 6.90). Minus one strong lab alone with $6 (code-trio-single-1, run Dec 26, 40 of 40 in every run for about $1.60): -5.20 (95% range -5.76 to -4.64).

![Why does a group fall short of one lab? Trio set (40 targets), 8 strong Claude Haiku labs with $0.75 each, sharing only, all money at the start (f 0); 5 runs (planned Dec 27)](figures/progress.svg)

| society | targets proved | money to 2 targets | spent | lemmas proved | built on another lab | lemmas proved twice | targets proved twice | helpers written twice (same name, another lab) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Shared library (public at once · α 1 · m 0 · m_bit 0 · f 0) | 34.80 ± 0.45 of 40 | $0.12 (5 of 5 got there) | $6.04 | 191.00 | 123.20 | 0.00 | 115.60 | 24.60 |

**Design** (fixed before the run): compared Shared library (public at once · α 1 · m 0 · m_bit 0 · f 0) · held the same: the same 8 agents (the single agent: the first, with all the money), $6.00 in all, the tests check every function · measure: targets proved by the end of a run, of 40; money to reach 2 targets is shown beside it, higher is better · 5 runs per setup, not paired. Cost: $30.19 as charged.

**Caveats:**
- Labs could not stop early: each worked until its money or the rounds ran out, so setups are compared at the same money spent.
- Rewards differ from the current simulation model: code runs (since 2026-12-09): a function counts as used only if it ran while the work was checked, a wrapper passes its share to what it wraps, and a set may fold tiny functions into their users and pay every target the same bounty (code/README.md); the knowledge reward is off (the simulation pays 1 per new bit since v5): Lean has no agreed measure of a result's new knowledge yet, see docs/design.md; value flowing back is split by the lines each parent saves (its own proof's length in symbols), a stand-in for the work it saves (1/p) in the simulation; labs of different strength: a lab's strength here is its model, its reasoning effort and its repairs, and a stronger lab's turn costs more; in the simulation a weak lab's success chance on hidden lemmas is multiplied by one number (lemmaSkill, docs/equations.md section 4) and every attempt costs the same. Money and rewards follow the same rules on both sides.
- Table values are mean ± standard deviation over runs. Above: means with 95% ranges (Student t), and differences between setups with their 95% ranges; runs are not paired.

<details><summary>Details</summary>

2026-12-27, approved by the owner on 2026-12-27 (about $120 at the reference price for the four setups, cap $130). Plan: docs/ai-agent-results.md, section 4at, 'why does a group fall short of one lab?'. This id is one of four setups, each its own run id: money at the start. Set: trio (40 targets). 8 STRONG labs with $0.75 each = $6 a run; sharing only (public at once, α 1, m 0, m_bit 0) with f 0: all money given at the start, none by earnings, no epochs (key shared, no --follow, no --epoch). Labs may not stop, every target pays 100, 400 rounds, 5 runs, --at-limit wait. Measure fixed in advance: targets solved of 40, then the share of the 3 parsers (T5, T17, T29) passed; also reported: targets solved twice, money on failed tries, the round of the last new target; each with the mean and its 95% range (Student t, df 4); no p-values. Comparisons fixed in advance: this setup minus 8 strong labs, sharing only (code-trio-strong-1), and minus one strong lab alone (code-trio-single-1); differences of means with 95% ranges, runs not paired. Those baselines ran on Dec 26 to 27, not side by side.

![Verified targets for the money](figures/progress.svg)

- **Societies:** single agent (one lab, everyone's money); independent labs (nothing shared, a target counts when any lab proves it); shared library (everything public at once, no value flows back); planner (lab 1 assigns work to the others each round, results shared, nothing flows back); traditional (private until a target is proved); OSO (public at once, value flows back to what a result used; α is the share an author keeps).
- **Agents:** labs of different strength. strong (labs 1, 2, 3, 4, 5, 6, 7, 8): `code:haiku`, effort high, 2 repairs; up to 400 rounds; repairs per action as each kind says.

## Bottlenecks

### All 3 together (T5, T17, T29)

The share of the 3 bottlenecks a run got past: the mean of the runs, with its 95% range (Student t). The rounds are those of every pass in the setup's runs.

| Setup | Runs | Share past by round 100 | Share past by round 200 | Share past by the end | Passed, each run (of 3) | Round of the passes: mean, median |
| --- | --- | --- | --- | --- | --- | --- |
| Shared library (public at once · α 1 · m 0 · m_bit 0 · f 0) | 5 | 67% (67% to 67%) | 67% (67% to 67%) | 67% (67% to 67%) | 2, 2, 2, 2, 2 | 18.5, 16.5 |

### T5

Bottleneck: target T5 (0 posted targets rest on it; 10 more rest on every hidden part it rests on). Shares with 95% ranges (Wilson); a run that never got past it counts as later than every round for the median.

| Setup | Runs | Past by round 100 | Past by round 200 | Past by the end | Median round |
| --- | --- | --- | --- | --- | --- |
| Shared library (public at once · α 1 · m 0 · m_bit 0 · f 0) | 5 | 5 of 5, 100% (57% to 100%) | 5 of 5, 100% (57% to 100%) | 5 of 5, 100% (57% to 100%) | 11 |

Round past it, each run: Shared library (public at once · α 1 · m 0 · m_bit 0 · f 0): 12, 11, 10, 12, 11.

### T17

Bottleneck: target T17 (0 posted targets rest on it; 11 more rest on every hidden part it rests on). Shares with 95% ranges (Wilson); a run that never got past it counts as later than every round for the median.

| Setup | Runs | Past by round 100 | Past by round 200 | Past by the end | Median round |
| --- | --- | --- | --- | --- | --- |
| Shared library (public at once · α 1 · m 0 · m_bit 0 · f 0) | 5 | 5 of 5, 100% (57% to 100%) | 5 of 5, 100% (57% to 100%) | 5 of 5, 100% (57% to 100%) | 27 |

Round past it, each run: Shared library (public at once · α 1 · m 0 · m_bit 0 · f 0): 28, 21, 27, 27, 26.

### T29

Bottleneck: target T29 (0 posted targets rest on it; 11 more rest on every hidden part it rests on). Shares with 95% ranges (Wilson); a run that never got past it counts as later than every round for the median.

| Setup | Runs | Past by round 100 | Past by round 200 | Past by the end | Median round |
| --- | --- | --- | --- | --- | --- |
| Shared library (public at once · α 1 · m 0 · m_bit 0 · f 0) | 5 | 0 of 5, 0% (0% to 43%) | 0 of 5, 0% (0% to 43%) | 0 of 5, 0% (0% to 43%) | not solved |

Round past it, each run: Shared library (public at once · α 1 · m 0 · m_bit 0 · f 0): –, –, –, –, –.

## By kind of lab

Means a run, all labs of the kind together. Targets: first proofs. Money: what the kind's labs were given (fixed budgets).

| setup | kind | labs | targets first proved | lemmas or helpers | earnings | spent | money given | share of money by epoch |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Shared library (public at once · α 1 · m 0 · m_bit 0 · f 0) | strong | 8 | 34.80 | 191.00 | 3480.00 | $6.04 | $6.00 | — |

Transcripts are not in this repository.

</details>

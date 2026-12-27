# Late arm of code-trio-1 (added after its design was fixed): three tools that share nothing (40 targets), a group of 8 STRONG Claude Haiku labs, $0.75 a lab, f 0.5 in 4 epochs: traditional and sharing only; 5 runs per setup, 10 in all (planned Dec 26)

**Question:** For the same agents, checker and money, does a community prove more targets when value flows back (OSO) than when results are only shared, or kept private until a target is proved?

**Answer:** Traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) proved 31.60 (95% range 28.02 to 35.18) targets of 40 a run; Shared library (public at once · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) 31.00 (95% range 27.95 to 34.05). Difference (planned, shared library minus traditional): -0.60 (95% range -5.30 to 4.10), no clear difference. Both are below one strong lab alone with the same $6 (code-trio-single-1, 40 of 40 in every run): traditional -8.40 (95% range -11.98 to -4.82), shared library -9.00 (-12.05 to -5.95).

![Late arm of code-trio-1 (added after its design was fixed): three tools that share nothing (40 targets), a group of 8 STRONG Claude Haiku labs, $0.75 a lab, f 0.5 in 4 epochs: traditional and sharing only; 5 runs per setup, 10 in all (planned Dec 26)](figures/progress.svg)

| society | targets proved | money to 2 targets | spent | lemmas proved | built on another lab | lemmas proved twice | targets proved twice | helpers written twice (same name, another lab) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | 31.60 ± 2.88 of 40 | $0.08 (5 of 5 got there) | $6.02 | 174.40 | 36.20 | 0.00 | 37.80 | 23.40 |
| Shared library (public at once · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | 31.00 ± 2.45 of 40 | $0.09 (5 of 5 got there) | $6.03 | 139.40 | 92.20 | 0.00 | 75.80 | 14.60 |

**Design** (fixed before the run): compared Traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs); Shared library (public at once · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) · held the same: the same 8 agents (the single agent: the first, with all the money), $6.00 in all, the tests check every function · measure: targets proved by the end of a run, of 40; money to reach 2 targets is shown beside it, higher is better · 5 runs per setup, not paired. Cost: $60.24 as charged.

**Caveats:**
- Labs could not stop early: each worked until its money or the rounds ran out, so setups are compared at the same money spent.
- Rewards differ from the current simulation model: code runs (since 2026-12-09): a function counts as used only if it ran while the work was checked, a wrapper passes its share to what it wraps, and a set may fold tiny functions into their users and pay every target the same bounty (code/README.md); the knowledge reward is off (the simulation pays 1 per new bit since v5): Lean has no agreed measure of a result's new knowledge yet, see docs/design.md; value flowing back is split by the lines each parent saves (its own proof's length in symbols), a stand-in for the work it saves (1/p) in the simulation; money follows earnings: the equal part of each epoch's money goes to the labs that have not passed, not to all labs as in the simulation; money in epochs: the same rule as the simulation's release 'epoch' (epochShares, src/engine/rules.ts), but a lab takes at most one turn a round, while a simulated agent spends all the money it has at once, so its attempts bunch at the start of each epoch; labs of different strength: a lab's strength here is its model, its reasoning effort and its repairs, and a stronger lab's turn costs more; in the simulation a weak lab's success chance on hidden lemmas is multiplied by one number (lemmaSkill, docs/equations.md section 4) and every attempt costs the same. Money and rewards follow the same rules on both sides; money follows earnings: since 2026-12-03 a lab finishes a turn it has started and may owe up to one turn's cost, then waits; in the simulation an agent makes only the attempts it can pay for.
- Table values are mean ± standard deviation over runs. Above: means with 95% ranges (Student t), and differences between setups with their 95% ranges; runs are not paired.

<details><summary>Details</summary>

2026-12-26, approved by the owner on 2026-12-26 (about $63 at the reference price, cap $70). A late arm of code-trio-1, added after its design was fixed and after code-trio-1 and code-trio-single-1 were seen, so a follow-up and not a confirmation (docs/ai-agent-results.md, section 4aq, second addendum). Set: trio (40 targets). Setups: traditional (public when a target is proved, α 1) and sharing only (public at once, α 1); m 0, m_bit 0, f 0.5 in 4 epochs in both. 8 STRONG Claude Haiku labs (effort high, 2 repairs), $0.75 a lab = $6 a run, labs may not stop, every target pays 100, 400 rounds. OSO α 0.2 is left out on purpose: this arm tests the labs, not flow-back, and OSO α 0.2 belongs in the next full comparison. 5 runs per setup, 10 in all, --at-limit wait. Measure fixed in advance: the share of the 3 bottlenecks (T5, T17, T29) a run gets past, then targets solved of 40, and money spent when a run ends; each with the mean and its 95% range (Student t, df 4); no p-values. One planned contrast: sharing only minus traditional. Gaps to the other trio runs are differences of means with 95% ranges, runs not paired.

![The comparisons fixed in advance](figures/effects.svg)

![Verified targets for the money](figures/progress.svg)

- **Societies:** single agent (one lab, everyone's money); independent labs (nothing shared, a target counts when any lab proves it); shared library (everything public at once, no value flows back); planner (lab 1 assigns work to the others each round, results shared, nothing flows back); traditional (private until a target is proved); OSO (public at once, value flows back to what a result used; α is the share an author keeps).
- **Agents:** labs of different strength. strong (labs 1, 2, 3, 4, 5, 6, 7, 8): `code:haiku`, effort high, 2 repairs; up to 400 rounds; repairs per action as each kind says.

## Bottlenecks

### All 3 together (T5, T17, T29)

The share of the 3 bottlenecks a run got past: the mean of the runs, with its 95% range (Student t). The rounds are those of every pass in the setup's runs.

| Setup | Runs | Share past by round 100 | Share past by round 200 | Share past by the end | Passed, each run (of 3) | Round of the passes: mean, median |
| --- | --- | --- | --- | --- | --- | --- |
| Traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | 5 | 7% (0% to 25%) | 47% (24% to 69%) | 73% (55% to 92%) | 2, 2, 3, 2, 2 | 148.1, 115 |
| Shared library (public at once · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | 5 | 33% (33% to 33%) | 67% (67% to 67%) | 67% (67% to 67%) | 2, 2, 2, 2, 2 | 59.7, 58 |

### T5

Bottleneck: target T5 (0 posted targets rest on it; 10 more rest on every hidden part it rests on). Shares with 95% ranges (Wilson); a run that never got past it counts as later than every round for the median.

| Setup | Runs | Past by round 100 | Past by round 200 | Past by the end | Median round |
| --- | --- | --- | --- | --- | --- |
| Traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | 5 | 1 of 5, 20% (4% to 62%) | 5 of 5, 100% (57% to 100%) | 5 of 5, 100% (57% to 100%) | 101 |
| Shared library (public at once · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | 5 | 5 of 5, 100% (57% to 100%) | 5 of 5, 100% (57% to 100%) | 5 of 5, 100% (57% to 100%) | 12 |

Round past it, each run: Traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs): 110, 101, 15, 101, 103; Shared library (public at once · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs): 12, 12, 12, 11, 11.

Targets solved, runs past it by round 100: 31.8 a run (28 to 36, 6 runs), the others 30.5 (29 to 33, 4 runs).

### T17

Bottleneck: target T17 (0 posted targets rest on it; 11 more rest on every hidden part it rests on). Shares with 95% ranges (Wilson); a run that never got past it counts as later than every round for the median.

| Setup | Runs | Past by round 100 | Past by round 200 | Past by the end | Median round |
| --- | --- | --- | --- | --- | --- |
| Traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | 5 | 0 of 5, 0% (0% to 43%) | 2 of 5, 40% (12% to 77%) | 5 of 5, 100% (57% to 100%) | 211 |
| Shared library (public at once · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | 5 | 0 of 5, 0% (0% to 43%) | 5 of 5, 100% (57% to 100%) | 5 of 5, 100% (57% to 100%) | 107 |

Round past it, each run: Traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs): 213, 212, 115, 125, 211; Shared library (public at once · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs): 104, 107, 115, 106, 107.

Targets solved, runs past it by round 200: 31.6 a run (28 to 36, 7 runs), the others 30.7 (29 to 33, 3 runs).

### T29

Bottleneck: target T29 (0 posted targets rest on it; 11 more rest on every hidden part it rests on). Shares with 95% ranges (Wilson); a run that never got past it counts as later than every round for the median.

| Setup | Runs | Past by round 100 | Past by round 200 | Past by the end | Median round |
| --- | --- | --- | --- | --- | --- |
| Traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | 5 | 0 of 5, 0% (0% to 43%) | 0 of 5, 0% (0% to 43%) | 1 of 5, 20% (4% to 62%) | not solved |
| Shared library (public at once · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | 5 | 0 of 5, 0% (0% to 43%) | 0 of 5, 0% (0% to 43%) | 0 of 5, 0% (0% to 43%) | not solved |

Round past it, each run: Traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs): –, –, 323, –, –; Shared library (public at once · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs): –, –, –, –, –.

## By kind of lab

Means a run, all labs of the kind together. Targets: first proofs. Money: what the kind's labs were given; its share of each release shows whether money moves to a kind.

| setup | kind | labs | targets first proved | lemmas or helpers | earnings | spent | money given | share of money by epoch |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | strong | 8 | 31.60 | 174.40 | 3160.00 | $6.02 | $6.00 | 100% → 100% → 100% → 100% |
| Shared library (public at once · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | strong | 8 | 31.00 | 139.40 | 3100.00 | $6.03 | $6.00 | 100% → 100% → 100% → 100% |

Transcripts are not in this repository.

</details>

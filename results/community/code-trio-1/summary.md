# Three tools that share nothing (formulas, patterns, templates; 40 targets), each behind its own parser: traditional, shared library, OSO α 0.2, public when used (α 1), OSO α 0.2 public when used; 2 strong and 6 weak Claude Haiku labs, $0.75 a lab, f 0.5 in 4 epochs; 5 runs per setup, two repeats at a time (from Dec 26)

**Question:** For the same agents, checker and money, does a community prove more targets when value flows back (OSO) than when results are only shared, or kept private until a target is proved?

**Answer:** OSO, α 0.2 (public at once · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) proved 22.40 (95% range 8.62 to 36.18) targets of 40 a run; Shared library (public at once · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) 23.20 (95% range 7.49 to 38.91). Difference: -0.80 (95% range -21.70 to 20.10). OSO, α 0.2, public when used (public when used in a solved target · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) proved 30.80 (95% range 21.60 to 40.00) targets of 40 a run; Shared library (public at once · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) 23.20 (95% range 7.49 to 38.91). Difference: 7.60 (95% range -10.60 to 25.80).

![Three tools that share nothing (formulas, patterns, templates; 40 targets), each behind its own parser: traditional, shared library, OSO α 0.2, public when used (α 1), OSO α 0.2 public when used; 2 strong and 6 weak Claude Haiku labs, $0.75 a lab, f 0.5 in 4 epochs; 5 runs per setup, two repeats at a time (from Dec 26)](figures/progress.svg)

| society | targets proved | money to 2 targets | spent | lemmas proved | built on another lab | lemmas proved twice | targets proved twice | helpers written twice (same name, another lab) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | 30.00 ± 3.46 of 40 | $0.06 (5 of 5 got there) | $6.00 | 372.40 | 49.40 | 0.00 | 45.80 | 58.20 |
| Shared library (public at once · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | 23.20 ± 12.64 of 40 | $0.06 (5 of 5 got there) | $6.01 | 357.80 | 123.00 | 0.20 | 50.00 | 25.60 |
| OSO, α 0.2 (public at once · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | 22.40 ± 11.08 of 40 | $0.05 (5 of 5 got there) | $6.01 | 237.80 | 121.60 | 0.00 | 56.00 | 19.60 |
| Public when used (public when used in a solved target · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | 24.20 ± 10.96 of 40 | $0.06 (5 of 5 got there) | $5.99 | 529.20 | 63.60 | 0.20 | 30.00 | 92.20 |
| OSO, α 0.2, public when used (public when used in a solved target · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | 30.80 ± 7.40 of 40 | $0.05 (5 of 5 got there) | $6.01 | 524.20 | 50.60 | 0.60 | 22.60 | 102.80 |

**Design** (fixed before the run): compared Traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs); Shared library (public at once · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs); OSO, α 0.2 (public at once · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs); Public when used (public when used in a solved target · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs); OSO, α 0.2, public when used (public when used in a solved target · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) · held the same: the same 8 agents (the single agent: the first, with all the money), $6.00 in all, Lean checks every proof · measure: targets proved by the end of a run, of 40; money to reach 2 targets is shown beside it, higher is better · 5 runs per setup, not paired. Cost: $150.12 as charged.

**Caveats:**
- Labs could not stop early: each worked until its money or the rounds ran out, so setups are compared at the same money spent.
- Rewards differ from the current simulation model: code runs (since 2026-12-09): a function counts as used only if it ran while the work was checked, a wrapper passes its share to what it wraps, and a set may fold tiny functions into their users and pay every target the same bounty (code/README.md); the knowledge reward is off (the simulation pays 1 per new bit since v5): Lean has no agreed measure of a result's new knowledge yet, see docs/design.md; value flowing back is split by the lines each parent saves (its own proof's length in symbols), a stand-in for the work it saves (1/p) in the simulation; money follows earnings: the equal part of each epoch's money goes to the labs that have not passed, not to all labs as in the simulation; money in epochs: the same rule as the simulation's release 'epoch' (epochShares, src/engine/rules.ts), but a lab takes at most one turn a round, while a simulated agent spends all the money it has at once, so its attempts bunch at the start of each epoch; labs of different strength: a lab's strength here is its model, its reasoning effort and its repairs, and a stronger lab's turn costs more; in the simulation a weak lab's success chance on hidden lemmas is multiplied by one number (lemmaSkill, docs/equations.md section 4) and every attempt costs the same. Money and rewards follow the same rules on both sides; money follows earnings: since 2026-12-03 a lab finishes a turn it has started and may owe up to one turn's cost, then waits; in the simulation an agent makes only the attempts it can pay for.
- Table values are mean ± standard deviation over runs. Above: means with 95% ranges (Student t), and differences between setups with their 95% ranges; runs are not paired.

<details><summary>Details</summary>

2026-12-24, approved by the user (about $160 at the reference price, hard cap $175). Design fixed in advance (docs/ai-agent-results.md, section 4aq). Set: trio (three tools that share no function, 40 targets), with three bottlenecks that do not rest on each other: T5 parse_formula, T17 parse_pattern, T29 parse_template. Setups: traditional (public when a target is proved, α 1), sharing only (public at once, α 1), OSO α 0.2 (public at once, α 0.2), public when used (a helper is public once a solved target of its author uses it, α 1), OSO α 0.2 public when used (α 0.2); m 0, m_bit 0, f 0.5 in 4 epochs in all. Same labs and money as code-sql40-confirm-1: 8 Claude Haiku labs, 2 strong (effort high, 2 repairs), 6 weak (effort low, 0 repairs), $0.75 a lab, labs may not stop, every target pays 100, 400 rounds. 5 runs per setup (25 in all), in 3 fresh Claude 5-hour windows: repeats 1 and 2 (10 runs at once), 3 and 4 (10), 5 (5); a run cut by the usage limit is run again from the start in the next window and the cut run is not counted. Measure fixed in advance: the share of the 3 bottlenecks a run gets past by the end (0, 1/3, 2/3 or 1), each setup's mean with its 95% range (Student t, df 4), no p-values. Second measure: targets solved of 40. Main comparisons as in 4an: flow-back (OSO α 0.2 public when used minus public when used); when helpers go public at α 0.2 (OSO α 0.2 public when used minus OSO α 0.2); when helpers go public at α 1 (sharing only minus traditional); a check expected near 0 (public when used minus traditional). Described only: rounds of the passes, each bottleneck alone, strong labs' share of earnings, helpers made public and how often used in solved targets.

![The comparisons fixed in advance](figures/effects.svg)

![Verified targets for the money](figures/progress.svg)

- **Societies:** single agent (one lab, everyone's money); independent labs (nothing shared, a target counts when any lab proves it); shared library (everything public at once, no value flows back); planner (lab 1 assigns work to the others each round, results shared, nothing flows back); traditional (private until a target is proved); OSO (public at once, value flows back to what a result used; α is the share an author keeps).
- **Agents:** labs of different strength. strong (labs 1, 2): `code:haiku`, effort high, 2 repairs; weak (labs 3, 4, 5, 6, 7, 8): `code:haiku`, effort low, 0 repairs; up to 400 rounds; repairs per action as each kind says.

## Bottlenecks

### All 3 together (T5, T17, T29)

The share of the 3 bottlenecks a run got past: the mean of the runs, with its 95% range (Student t). The rounds are those of every pass in the setup's runs.

| Setup | Runs | Share past by round 100 | Share past by round 200 | Share past by the end | Passed, each run (of 3) | Round of the passes: mean, median |
| --- | --- | --- | --- | --- | --- | --- |
| Traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | 5 | 0% (0% to 0%) | 40% (21% to 59%) | 73% (55% to 92%) | 2, 3, 2, 2, 2 | 166.5, 146 |
| Shared library (public at once · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | 5 | 20% (0% to 43%) | 20% (0% to 43%) | 47% (10% to 84%) | 2, 0, 1, 2, 2 | 142.3, 208 |
| OSO, α 0.2 (public at once · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | 5 | 7% (0% to 25%) | 33% (4% to 63%) | 47% (10% to 84%) | 2, 2, 2, 0, 1 | 123.0, 105 |
| Public when used (public when used in a solved target · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | 5 | 0% (0% to 0%) | 27% (8% to 45%) | 53% (16% to 90%) | 2, 2, 0, 2, 2 | 180.3, 165.5 |
| OSO, α 0.2, public when used (public when used in a solved target · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | 5 | 7% (0% to 25%) | 33% (4% to 63%) | 67% (37% to 96%) | 2, 2, 2, 1, 3 | 189.5, 172.5 |

### T5

Bottleneck: target T5 (0 posted targets rest on it; 10 more rest on every hidden part it rests on). Shares with 95% ranges (Wilson); a run that never got past it counts as later than every round for the median.

| Setup | Runs | Past by round 100 | Past by round 200 | Past by the end | Median round |
| --- | --- | --- | --- | --- | --- |
| Traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | 5 | 0 of 5, 0% (0% to 43%) | 5 of 5, 100% (57% to 100%) | 5 of 5, 100% (57% to 100%) | 108 |
| Shared library (public at once · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | 5 | 3 of 5, 60% (23% to 88%) | 3 of 5, 60% (23% to 88%) | 4 of 5, 80% (38% to 96%) | 21 |
| OSO, α 0.2 (public at once · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | 5 | 1 of 5, 20% (4% to 62%) | 4 of 5, 80% (38% to 96%) | 4 of 5, 80% (38% to 96%) | 105 |
| Public when used (public when used in a solved target · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | 5 | 0 of 5, 0% (0% to 43%) | 4 of 5, 80% (38% to 96%) | 4 of 5, 80% (38% to 96%) | 115 |
| OSO, α 0.2, public when used (public when used in a solved target · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | 5 | 1 of 5, 20% (4% to 62%) | 4 of 5, 80% (38% to 96%) | 5 of 5, 100% (57% to 100%) | 115 |

Round past it, each run: Traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs): 110, 108, 110, 101, 106; Shared library (public at once · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs): 14, –, 209, 18, 21; OSO, α 0.2 (public at once · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs): 105, 17, 105, –, 102; Public when used (public when used in a solved target · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs): 115, 105, –, 112, 117; OSO, α 0.2, public when used (public when used in a solved target · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs): 113, 17, 222, 115, 123.

Targets solved, runs past it by round 100: 31.6 a run (30 to 35, 5 runs), the others 24.8 (4 to 40, 20 runs); by round 200: 29.7 a run (20 to 40, 20 runs), the others 11.8 (4 to 28, 5 runs). Runs never past it: 4.7 (4 to 6, 3 runs).

### T17

Bottleneck: target T17 (0 posted targets rest on it; 11 more rest on every hidden part it rests on). Shares with 95% ranges (Wilson); a run that never got past it counts as later than every round for the median.

| Setup | Runs | Past by round 100 | Past by round 200 | Past by the end | Median round |
| --- | --- | --- | --- | --- | --- |
| Traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | 5 | 0 of 5, 0% (0% to 43%) | 1 of 5, 20% (4% to 62%) | 5 of 5, 100% (57% to 100%) | 208 |
| Shared library (public at once · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | 5 | 0 of 5, 0% (0% to 43%) | 0 of 5, 0% (0% to 43%) | 3 of 5, 60% (23% to 88%) | 306 |
| OSO, α 0.2 (public at once · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | 5 | 0 of 5, 0% (0% to 43%) | 1 of 5, 20% (4% to 62%) | 3 of 5, 60% (23% to 88%) | 216 |
| Public when used (public when used in a solved target · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | 5 | 0 of 5, 0% (0% to 43%) | 0 of 5, 0% (0% to 43%) | 4 of 5, 80% (38% to 96%) | 251 |
| OSO, α 0.2, public when used (public when used in a solved target · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | 5 | 0 of 5, 0% (0% to 43%) | 1 of 5, 20% (4% to 62%) | 4 of 5, 80% (38% to 96%) | 319 |

Round past it, each run: Traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs): 212, 146, 216, 208, 204; Shared library (public at once · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs): 208, –, –, 220, 306; OSO, α 0.2 (public at once · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs): 207, 109, 216, –, –; Public when used (public when used in a solved target · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs): 217, 214, –, 251, 311; OSO, α 0.2, public when used (public when used in a solved target · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs): 232, 319, 327, –, 110.

Targets solved, runs past it by round 200: 35.3 a run (30 to 40, 3 runs), the others 24.9 (4 to 35, 22 runs). Runs never past it: 11.8 (4 to 20, 6 runs).

### T29

Bottleneck: target T29 (0 posted targets rest on it; 11 more rest on every hidden part it rests on). Shares with 95% ranges (Wilson); a run that never got past it counts as later than every round for the median.

| Setup | Runs | Past by round 100 | Past by round 200 | Past by the end | Median round |
| --- | --- | --- | --- | --- | --- |
| Traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | 5 | 0 of 5, 0% (0% to 43%) | 0 of 5, 0% (0% to 43%) | 1 of 5, 20% (4% to 62%) | not solved |
| Shared library (public at once · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | 5 | 0 of 5, 0% (0% to 43%) | 0 of 5, 0% (0% to 43%) | 0 of 5, 0% (0% to 43%) | not solved |
| OSO, α 0.2 (public at once · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | 5 | 0 of 5, 0% (0% to 43%) | 0 of 5, 0% (0% to 43%) | 0 of 5, 0% (0% to 43%) | not solved |
| Public when used (public when used in a solved target · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | 5 | 0 of 5, 0% (0% to 43%) | 0 of 5, 0% (0% to 43%) | 0 of 5, 0% (0% to 43%) | not solved |
| OSO, α 0.2, public when used (public when used in a solved target · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | 5 | 0 of 5, 0% (0% to 43%) | 0 of 5, 0% (0% to 43%) | 1 of 5, 20% (4% to 62%) | not solved |

Round past it, each run: Traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs): –, 311, –, –, –; Shared library (public at once · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs): –, –, –, –, –; OSO, α 0.2 (public at once · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs): –, –, –, –, –; Public when used (public when used in a solved target · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs): –, –, –, –, –; OSO, α 0.2, public when used (public when used in a solved target · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs): –, –, –, –, 317.

## By kind of lab

Means a run, all labs of the kind together. Targets: first proofs. Money: what the kind's labs were given; its share of each release shows whether money moves to a kind.

| setup | kind | labs | targets first proved | lemmas or helpers | earnings | spent | money given | share of money by epoch |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | strong | 2 | 13.80 | 70.40 | 1380.00 | $2.05 | $2.02 | 25% → 42% → 38% → 31% |
| Traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | weak | 6 | 16.20 | 302.00 | 1620.00 | $3.96 | $3.98 | 75% → 59% → 62% → 69% |
| Shared library (public at once · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | strong | 2 | 6.20 | 63.80 | 620.00 | $1.59 | $1.57 | 25% → 19% → 35% → 26% |
| Shared library (public at once · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | weak | 6 | 17.00 | 294.00 | 1700.00 | $4.42 | $4.43 | 75% → 81% → 65% → 74% |
| OSO, α 0.2 (public at once · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | strong | 2 | 5.00 | 64.20 | 1066.65 | $1.87 | $1.86 | 25% → 31% → 36% → 32% |
| OSO, α 0.2 (public at once · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | weak | 6 | 17.40 | 173.60 | 1173.35 | $4.14 | $4.14 | 75% → 69% → 64% → 68% |
| Public when used (public when used in a solved target · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | strong | 2 | 12.60 | 87.80 | 1260.00 | $1.99 | $1.96 | 25% → 37% → 32% → 37% |
| Public when used (public when used in a solved target · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | weak | 6 | 11.60 | 441.20 | 1160.00 | $4.00 | $4.04 | 75% → 63% → 68% → 63% |
| OSO, α 0.2, public when used (public when used in a solved target · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | strong | 2 | 21.40 | 110.60 | 2513.56 | $2.50 | $2.50 | 25% → 40% → 47% → 55% |
| OSO, α 0.2, public when used (public when used in a solved target · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | weak | 6 | 9.40 | 413.00 | 566.44 | $3.51 | $3.50 | 75% → 60% → 53% → 45% |

Transcripts are not in this repository.

</details>

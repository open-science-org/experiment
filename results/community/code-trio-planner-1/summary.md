# Why does a group fall short of one lab? Trio set (40 targets), 8 strong Claude Haiku labs with $0.75 each, a plain planner (lab 1 assigns targets, 7 labs work), f 0.5 in 4 epochs; 5 runs (planned Dec 27)

**Question:** On the trio set, does a planner that assigns targets each round, with the same information as the labs, get 8 strong labs further? Measure fixed in advance: targets solved of 40; then the share of the 3 parser targets (T5, T17, T29) a run solves.

**Answer:** Plain planner (public at once · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs · lab 1 assigns targets, the other 7 labs work; same information as the labs) solved 31.40 (95% range 20.65 to 42.15) targets of 40 a run, spread widely: 20, 40, 40, 27 and 30. Minus 8 strong labs with $0.75 each, sharing only with money following earnings (code-trio-strong-1, run Dec 26 to 27, so not side by side): 0.40 (95% range -10.78 to 11.58), no clear difference. Minus one strong lab alone with $6 (code-trio-single-1, run Dec 26, 40 of 40 in every run for about $1.60): -8.60 (95% range -19.35 to 2.15).

![Why does a group fall short of one lab? Trio set (40 targets), 8 strong Claude Haiku labs with $0.75 each, a plain planner (lab 1 assigns targets, 7 labs work), f 0.5 in 4 epochs; 5 runs (planned Dec 27)](figures/progress.svg)

| society | targets proved | money to 2 targets | spent | lemmas proved | built on another lab | lemmas proved twice | targets proved twice | helpers written twice (same name, another lab) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Plain planner (public at once · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs · lab 1 plans, the others prove; same information as the labs) | 31.40 ± 8.65 of 40 | $0.28 (5 of 5 got there) | $5.47 | 150.20 | 76.60 | 0.00 | 0.40 | 1.20 |

**Design** (fixed before the run): compared Plain planner (public at once · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs · lab 1 plans, the others prove; same information as the labs) · held the same: the same 8 agents (the single agent: the first, with all the money), $6.00 in all, the tests check every function · measure: targets proved by the end of a run, of 40; money to reach 2 targets is shown beside it, higher is better · 5 runs per setup, not paired. Cost: $27.35 as charged.

**Caveats:**
- Labs could not stop early: each worked until its money or the rounds ran out, so setups are compared at the same money spent.
- Rewards differ from the current simulation model: code runs (since 2026-12-09): a function counts as used only if it ran while the work was checked, a wrapper passes its share to what it wraps, and a set may fold tiny functions into their users and pay every target the same bounty (code/README.md); the knowledge reward is off (the simulation pays 1 per new bit since v5): Lean has no agreed measure of a result's new knowledge yet, see docs/design.md; value flowing back is split by the lines each parent saves (its own proof's length in symbols), a stand-in for the work it saves (1/p) in the simulation; money follows earnings: the equal part of each epoch's money goes to the labs that have not passed, not to all labs as in the simulation; money in epochs: the same rule as the simulation's release 'epoch' (epochShares, src/engine/rules.ts), but a lab takes at most one turn a round, while a simulated agent spends all the money it has at once, so its attempts bunch at the start of each epoch; labs of different strength: a lab's strength here is its model, its reasoning effort and its repairs, and a stronger lab's turn costs more; in the simulation a weak lab's success chance on hidden lemmas is multiplied by one number (lemmaSkill, docs/equations.md section 4) and every attempt costs the same. Money and rewards follow the same rules on both sides; money follows earnings: since 2026-12-03 a lab finishes a turn it has started and may owe up to one turn's cost, then waits; in the simulation an agent makes only the attempts it can pay for.
- Table values are mean ± standard deviation over runs. Above: means with 95% ranges (Student t), and differences between setups with their 95% ranges; runs are not paired.

<details><summary>Details</summary>

2026-12-27, approved by the owner on 2026-12-27 (about $120 at the reference price for the four setups, cap $130). Plan: docs/ai-agent-results.md, section 4at, 'why does a group fall short of one lab?'. This id is one of four setups, each its own run id: plain planner. Set: trio (40 targets). 8 STRONG labs with $0.75 each = $6 a run; key planner-plain (lab 1 assigns targets each round and does not prove, the other 7 work; same information as the labs; public at once, α 1, m 0, m_bit 0, f 0.5 in 4 epochs). Labs may not stop, every target pays 100, 400 rounds, 5 runs, --at-limit wait. Measure fixed in advance: targets solved of 40, then the share of the 3 parsers (T5, T17, T29) passed; also reported: targets solved twice, money on failed tries, the round of the last new target; each with the mean and its 95% range (Student t, df 4); no p-values. Comparisons fixed in advance: this setup minus 8 strong labs, sharing only (code-trio-strong-1), and minus one strong lab alone (code-trio-single-1); differences of means with 95% ranges, runs not paired. Those baselines ran on Dec 26 to 27, not side by side.

![Verified targets for the money](figures/progress.svg)

- **Societies:** single agent (one lab, everyone's money); independent labs (nothing shared, a target counts when any lab proves it); shared library (everything public at once, no value flows back); planner (lab 1 assigns work to the others each round, results shared, nothing flows back); traditional (private until a target is proved); OSO (public at once, value flows back to what a result used; α is the share an author keeps).
- **Agents:** labs of different strength. strong (labs 1, 2, 3, 4, 5, 6, 7, 8): `code:haiku`, effort high, 2 repairs; up to 400 rounds; repairs per action as each kind says.

## Bottlenecks

### All 3 together (T5, T17, T29)

The share of the 3 bottlenecks a run got past: the mean of the runs, with its 95% range (Student t). The rounds are those of every pass in the setup's runs.

| Setup | Runs | Share past by round 100 | Share past by round 200 | Share past by the end | Passed, each run (of 3) | Round of the passes: mean, median |
| --- | --- | --- | --- | --- | --- | --- |
| Plain planner (public at once · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs · lab 1 plans, the others prove; same information as the labs) | 5 | 27% (0% to 61%) | 67% (37% to 96%) | 73% (39% to 100%) | 1, 3, 3, 2, 2 | 81.3, 103 |

### T5

Bottleneck: target T5 (0 posted targets rest on it; 10 more rest on every hidden part it rests on). Shares with 95% ranges (Wilson); a run that never got past it counts as later than every round for the median.

| Setup | Runs | Past by round 100 | Past by round 200 | Past by the end | Median round |
| --- | --- | --- | --- | --- | --- |
| Plain planner (public at once · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs · lab 1 plans, the others prove; same information as the labs) | 5 | 1 of 5, 20% (4% to 62%) | 3 of 5, 60% (23% to 88%) | 3 of 5, 60% (23% to 88%) | 103 |

Round past it, each run: Plain planner (public at once · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs · lab 1 plans, the others prove; same information as the labs): –, 13, 103, –, 102.

Targets solved, runs past it by round 100: 40.0 a run (40 to 40, 1 runs), the others 29.3 (20 to 40, 4 runs); by round 200: 36.7 a run (30 to 40, 3 runs), the others 23.5 (20 to 27, 2 runs). Runs never past it: 23.5 (20 to 27, 2 runs).

### T17

Bottleneck: target T17 (0 posted targets rest on it; 11 more rest on every hidden part it rests on). Shares with 95% ranges (Wilson); a run that never got past it counts as later than every round for the median.

| Setup | Runs | Past by round 100 | Past by round 200 | Past by the end | Median round |
| --- | --- | --- | --- | --- | --- |
| Plain planner (public at once · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs · lab 1 plans, the others prove; same information as the labs) | 5 | 3 of 5, 60% (23% to 88%) | 5 of 5, 100% (57% to 100%) | 5 of 5, 100% (57% to 100%) | 9 |

Round past it, each run: Plain planner (public at once · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs · lab 1 plans, the others prove; same information as the labs): 8, 8, 9, 104, 105.

Targets solved, runs past it by round 100: 33.3 a run (20 to 40, 3 runs), the others 28.5 (27 to 30, 2 runs).

### T29

Bottleneck: target T29 (0 posted targets rest on it; 11 more rest on every hidden part it rests on). Shares with 95% ranges (Wilson); a run that never got past it counts as later than every round for the median.

| Setup | Runs | Past by round 100 | Past by round 200 | Past by the end | Median round |
| --- | --- | --- | --- | --- | --- |
| Plain planner (public at once · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs · lab 1 plans, the others prove; same information as the labs) | 5 | 0 of 5, 0% (0% to 43%) | 2 of 5, 40% (12% to 77%) | 3 of 5, 60% (23% to 88%) | 216 |

Round past it, each run: Plain planner (public at once · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs · lab 1 plans, the others prove; same information as the labs): –, 108, 216, 118, –.

Targets solved, runs past it by round 200: 33.5 a run (27 to 40, 2 runs), the others 30.0 (20 to 40, 3 runs). Runs never past it: 25.0 (20 to 30, 2 runs).

## By kind of lab

Means a run, all labs of the kind together. Targets: first proofs. Money: what the kind's labs were given; its share of each release shows whether money moves to a kind.

| setup | kind | labs | targets first proved | lemmas or helpers | earnings | spent | money given | share of money by epoch |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Plain planner (public at once · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs · lab 1 plans, the others prove; same information as the labs) | strong | 8 | 31.40 | 150.20 | 3140.00 | $5.47 | $5.70 | 100% → 100% → 100% → 100% |

Transcripts are not in this repository.

</details>

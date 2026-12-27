# Late arm of code-trio-1 (added after its design was fixed): three tools that share nothing (40 targets), one Claude Haiku lab alone with all $6 (the other runs have 8 labs with $0.75 each); 5 runs (planned Dec 25)

**Question:** For the same agents, checker and money, does a community prove more targets when value flows back (OSO) than when results are only shared, or kept private until a target is proved?

**Answer:** Most targets proved: Single agent (never shared · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs · one lab, all the money), 40.00 of 40.

![Late arm of code-trio-1 (added after its design was fixed): three tools that share nothing (40 targets), one Claude Haiku lab alone with all $6 (the other runs have 8 labs with $0.75 each); 5 runs (planned Dec 25)](figures/progress.svg)

| society | targets proved | money to 2 targets | spent | lemmas proved | built on another lab | lemmas proved twice | targets proved twice | helpers written twice (same name, another lab) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Single agent (never shared · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs · one lab, all the money) | 40.00 ± 0.00 of 40 | $0.04 (5 of 5 got there) | $1.58 | 87.20 | 0.00 | 0.00 | 0.00 | 0.00 |

**Design** (fixed before the run): compared Single agent (never shared · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs · one lab, all the money) · held the same: the same 1 agents (the single agent: the first, with all the money), $6.00 in all, Lean checks every proof · measure: targets proved by the end of a run, of 40; money to reach 2 targets is shown beside it, higher is better · 5 runs per setup, not paired. Cost: $7.92 as charged.

**Caveats:**
- Labs could not stop early: each worked until its money or the rounds ran out, so setups are compared at the same money spent.
- Rewards differ from the current simulation model: code runs (since 2026-12-09): a function counts as used only if it ran while the work was checked, a wrapper passes its share to what it wraps, and a set may fold tiny functions into their users and pay every target the same bounty (code/README.md); the knowledge reward is off (the simulation pays 1 per new bit since v5): Lean has no agreed measure of a result's new knowledge yet, see docs/design.md; value flowing back is split by the lines each parent saves (its own proof's length in symbols), a stand-in for the work it saves (1/p) in the simulation; money follows earnings: the equal part of each epoch's money goes to the labs that have not passed, not to all labs as in the simulation; money in epochs: the same rule as the simulation's release 'epoch' (epochShares, src/engine/rules.ts), but a lab takes at most one turn a round, while a simulated agent spends all the money it has at once, so its attempts bunch at the start of each epoch; labs of different strength: a lab's strength here is its model, its reasoning effort and its repairs, and a stronger lab's turn costs more; in the simulation a weak lab's success chance on hidden lemmas is multiplied by one number (lemmaSkill, docs/equations.md section 4) and every attempt costs the same. Money and rewards follow the same rules on both sides; money follows earnings: since 2026-12-03 a lab finishes a turn it has started and may owe up to one turn's cost, then waits; in the simulation an agent makes only the attempts it can pay for.
- Table values are mean ± standard deviation over runs. Above: means with 95% ranges (Student t), and differences between setups with their 95% ranges; runs are not paired.

<details><summary>Details</summary>

2026-12-25, approved by the user on 2026-12-24 (about $30 at the reference price). A late arm of code-trio-1, added after its design was fixed (docs/ai-agent-results.md, section 4aq, addendum). Set: trio (40 targets). Setup: single (one lab alone with all $6 = 8 × $0.75; never shared, α 1, m 0, m_bit 0, f 0.5 in 4 epochs; 3,200 rounds, one action a round, so money is its only limit). The lab is the first of code-trio-1's labs (strong: effort high, 2 repairs). Labs may not stop, every target pays 100. 5 runs. Measure fixed in advance: the share of the 3 bottlenecks (T5, T17, T29) a run gets past (0, 1/3, 2/3 or 1), then targets solved of 40; each with the mean and its 95% range (Student t, df 4); no p-values. The comparison with the code-trio-1 setups is made across the two runs, as a difference of means with its 95% range, and reported as a late arm.

![Verified targets for the money](figures/progress.svg)

- **Societies:** single agent (one lab, everyone's money); independent labs (nothing shared, a target counts when any lab proves it); shared library (everything public at once, no value flows back); planner (lab 1 assigns work to the others each round, results shared, nothing flows back); traditional (private until a target is proved); OSO (public at once, value flows back to what a result used; α is the share an author keeps).
- **Agents:** labs of different strength. strong (lab 1): `code:haiku`, effort high, 2 repairs; up to 3200 rounds; repairs per action as each kind says.

## Bottlenecks

### All 3 together (T5, T17, T29)

The share of the 3 bottlenecks a run got past: the mean of the runs, with its 95% range (Student t). The rounds are those of every pass in the setup's runs.

| Setup | Runs | Share past by round 100 | Share past by round 200 | Share past by the end | Passed, each run (of 3) | Round of the passes: mean, median |
| --- | --- | --- | --- | --- | --- | --- |
| Single agent (never shared · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs · one lab, all the money) | 5 | 67% (67% to 67%) | 100% (100% to 100%) | 100% (100% to 100%) | 3, 3, 3, 3, 3 | 66.2, 63 |

### T5

Bottleneck: target T5 (0 posted targets rest on it; 10 more rest on every hidden part it rests on). Shares with 95% ranges (Wilson); a run that never got past it counts as later than every round for the median.

| Setup | Runs | Past by round 100 | Past by round 200 | Past by the end | Median round |
| --- | --- | --- | --- | --- | --- |
| Single agent (never shared · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs · one lab, all the money) | 5 | 5 of 5, 100% (57% to 100%) | 5 of 5, 100% (57% to 100%) | 5 of 5, 100% (57% to 100%) | 22 |

Round past it, each run: Single agent (never shared · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs · one lab, all the money): 22, 27, 25, 20, 22.

### T17

Bottleneck: target T17 (0 posted targets rest on it; 11 more rest on every hidden part it rests on). Shares with 95% ranges (Wilson); a run that never got past it counts as later than every round for the median.

| Setup | Runs | Past by round 100 | Past by round 200 | Past by the end | Median round |
| --- | --- | --- | --- | --- | --- |
| Single agent (never shared · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs · one lab, all the money) | 5 | 5 of 5, 100% (57% to 100%) | 5 of 5, 100% (57% to 100%) | 5 of 5, 100% (57% to 100%) | 63 |

Round past it, each run: Single agent (never shared · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs · one lab, all the money): 57, 71, 59, 63, 67.

### T29

Bottleneck: target T29 (0 posted targets rest on it; 11 more rest on every hidden part it rests on). Shares with 95% ranges (Wilson); a run that never got past it counts as later than every round for the median.

| Setup | Runs | Past by round 100 | Past by round 200 | Past by the end | Median round |
| --- | --- | --- | --- | --- | --- |
| Single agent (never shared · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs · one lab, all the money) | 5 | 0 of 5, 0% (0% to 43%) | 5 of 5, 100% (57% to 100%) | 5 of 5, 100% (57% to 100%) | 111 |

Round past it, each run: Single agent (never shared · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs · one lab, all the money): 111, 113, 123, 106, 107.

## By kind of lab

Means a run, all labs of the kind together. Targets: first proofs. Money: what the kind's labs were given; its share of each release shows whether money moves to a kind.

| setup | kind | labs | targets first proved | lemmas or helpers | earnings | spent | money given | share of money by epoch |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Single agent (never shared · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs · one lab, all the money) | strong | 1 | 40.00 | 87.20 | 4000.00 | $1.58 | $2.40 | 100% → 100% |

Transcripts are not in this repository.

</details>

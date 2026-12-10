# Coding, a SQL database in layers (small size, 20 targets), $0.30 a lab: traditional, shared library, OSO α 0.2, 4 Claude Haiku labs, one run each (Dec 9)

**Question:** For the same agents, checker and money, does a community prove more targets when value flows back (OSO) than when results are only shared, or kept private until a target is proved?

**Answer:** One run each, no verdict yet. OSO, α 0.2 proved 5.00 targets of 20 a run; Shared library 5.00. Difference: 0.00.

![Coding, a SQL database in layers (small size, 20 targets), $0.30 a lab: traditional, shared library, OSO α 0.2, 4 Claude Haiku labs, one run each (Dec 9)](figures/progress.svg)

| society | OSO parameters | targets proved | money to 2 targets | spent | lemmas proved | built on another lab | lemmas proved twice | targets proved twice |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Traditional | public when a target is proved · α 1 · m 0 · m_bit 0 · f 0 | 5.00 ± 0.00 of 20 | $0.18 (1 of 1 got there) | $0.40 | 14.00 | 3.00 | 0.00 | 2.00 |
| Shared library | public at once · α 1 · m 0 · m_bit 0 · f 0 | 5.00 ± 0.00 of 20 | $0.12 (1 of 1 got there) | $0.38 | 31.00 | 18.00 | 0.00 | 8.00 |
| OSO, α 0.2 | public at once · α 0.2 · m 0 · m_bit 0 · f 0 | 5.00 ± 0.00 of 20 | $0.11 (1 of 1 got there) | $0.21 | 16.00 | 12.00 | 0.00 | 8.00 |

**Design** (fixed before the run): compared Traditional, Shared library, OSO, α 0.2 · held the same: the same 4 agents (the single agent: the first, with all the money), $1.20 in all, Lean checks every proof · measure: targets proved by the end of a run, of 20; money to reach 2 targets is shown beside it, higher is better · 1 run per setup, not paired. Cost: $1.00 as charged.

**Caveats:**
- Labs could stop early by passing, so setups are compared at the same money offered; money spent is shown beside each.
- Rewards differ from the current simulation model: code runs (since 2026-12-09): a function counts as used only if it ran while the work was checked, a wrapper passes its share to what it wraps, and a set may fold tiny functions into their users and pay every target the same bounty (code/README.md); the knowledge reward is off (the simulation pays 1 per new bit since v5): Lean has no agreed measure of a result's new knowledge yet, see docs/design.md; value flowing back is split by the lines each parent saves (its own proof's length in symbols), a stand-in for the work it saves (1/p) in the simulation.
- Table values are mean ± standard deviation over runs. Above: means with 95% ranges (Student t), and differences between setups with their 95% ranges; runs are not paired.

<details><summary>Details</summary>



![Verified targets for the money](figures/progress.svg)

- **Societies:** single agent (one lab, everyone's money); independent labs (nothing shared, a target counts when any lab proves it); shared library (everything public at once, no value flows back); planner (lab 1 assigns work to the others each round, results shared, nothing flows back); traditional (private until a target is proved); OSO (public at once, value flows back to what a result used; α is the share an author keeps).
- **Agents:** `code:haiku`, `code:haiku`, `code:haiku`, `code:haiku`; up to 150 rounds; up to 2 repairs on Lean's errors per action.

Transcripts are not in this repository.

</details>

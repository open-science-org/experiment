# Societies compared: targets proved for the money (test-sql40-kind-strong-high)

**Question:** For the same agents, checker and money, does a community prove more targets when value flows back (OSO) than when results are only shared, or kept private until a target is proved?

**Answer:** Most targets proved: Shared library, 21.00 of 40.

![Societies compared: targets proved for the money (test-sql40-kind-strong-high)](figures/progress.svg)

| society | OSO parameters | targets proved | money to 2 targets | spent | lemmas proved | built on another lab | lemmas proved twice | targets proved twice |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Shared library | public at once · α 1 · m 0 · m_bit 0 · f 0 · one lab, all the money | 21.00 ± 0.00 of 40 | $0.05 (1 of 1 got there) | $0.70 | 46.00 | 0.00 | 0.00 | 0.00 |

**Design** (fixed before the run): compared Shared library · held the same: the same 1 agents (the single agent: the first, with all the money), $0.70 in all, Lean checks every proof · measure: targets proved by the end of a run, of 40; money to reach 2 targets is shown beside it, higher is better · 1 run per setup, not paired. Cost: $0.70 as charged.

**Caveats:**
- Labs could not stop early: each worked until its money or the rounds ran out, so setups are compared at the same money spent.
- Rewards differ from the current simulation model: code runs (since 2026-12-09): a function counts as used only if it ran while the work was checked, a wrapper passes its share to what it wraps, and a set may fold tiny functions into their users and pay every target the same bounty (code/README.md); the knowledge reward is off (the simulation pays 1 per new bit since v5): Lean has no agreed measure of a result's new knowledge yet, see docs/design.md; value flowing back is split by the lines each parent saves (its own proof's length in symbols), a stand-in for the work it saves (1/p) in the simulation; labs of different strength: a lab's strength here is its model, its reasoning effort and its repairs, and a stronger lab's turn costs more; in the simulation a weak lab's success chance on hidden lemmas is multiplied by one number (lemmaSkill, docs/equations.md section 4) and every attempt costs the same. Money and rewards follow the same rules on both sides.
- Table values are mean ± standard deviation over runs. Above: means with 95% ranges (Student t), and differences between setups with their 95% ranges; runs are not paired.

<details><summary>Details</summary>



![Verified targets for the money](figures/progress.svg)

- **Societies:** single agent (one lab, everyone's money); independent labs (nothing shared, a target counts when any lab proves it); shared library (everything public at once, no value flows back); planner (lab 1 assigns work to the others each round, results shared, nothing flows back); traditional (private until a target is proved); OSO (public at once, value flows back to what a result used; α is the share an author keeps).
- **Agents:** labs of different strength. strong (lab 1): `code:haiku`, effort high, 2 repairs; up to 300 rounds; repairs per action as each kind says.

## By kind of lab

Means a run, all labs of the kind together. Targets: first proofs. Money: what the kind's labs were given (fixed budgets).

| setup | kind | labs | targets first proved | lemmas or helpers | earnings | spent | money given | share of money by epoch |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Shared library | strong | 1 | 21.00 | 46.00 | 2100.00 | $0.70 | $0.70 | — |

Transcripts are not in this repository.

</details>

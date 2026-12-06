# Quadratic reciprocity, 13 milestones, money follows earnings, with whole turns: traditional, shared library and OSO α 0.2, 4 Claude Haiku labs, five runs each (Dec 3; traditional added Dec 5)

**Question:** For the same agents, checker and money, does a community prove more targets when value flows back (OSO) than when results are only shared, or kept private until a target is proved?

**Answer:** With money following earnings (f 0.5), working alone did best. Targets proved of 14 (5 runs each): traditional 10.2 (11, 6, 11, 11, 12), shared library 6.4 (6, 9, 4, 7, 6), OSO α 0.2 3.8 (3, 4, 5, 3, 4). Traditional minus shared +3.8 (95% range +0.1 to +7.5); traditional minus OSO +6.4 (+3.3 to +9.5); OSO minus shared −2.6 (−5.1 to −0.1). All runs were clean: no turn cut short by round funding, no provider errors, payout audits balance. Under every rule one lab ended with most of the money ($2.4 to $2.5 of $4 under traditional). Under traditional that lab proved nearly all the targets (9.8 of 10.2 a run). What differed, looked at afterwards: traditional labs spent 26% of their turns on targets, shared-library labs 9%, OSO labs 5%; and the sharing setups lost 17% and 29% of their turns to lemmas already in the public library, traditional 3%. With fixed budgets the order is the other way round (qrm3-fixed-1b: traditional 11.4, shared 12.8, OSO 12.2), so it is this funding rule together with sharing that hurts, not sharing. The traditional runs were added two days after the others.

**The numbers as first written:** OSO, α 0.2, money follows earnings proved 3.80 (95% range 2.76 to 4.84) targets of 14 a run; Shared library, money follows earnings 6.40 (95% range 4.14 to 8.66). Difference: -2.60 (95% range -5.09 to -0.11).

![Quadratic reciprocity, 13 milestones, money follows earnings, with whole turns: traditional, shared library and OSO α 0.2, 4 Claude Haiku labs, five runs each (Dec 3; traditional added Dec 5)](figures/progress.svg)

| society | OSO parameters | targets proved | money to 2 targets | spent | lemmas proved | built on another lab | lemmas proved twice | targets proved twice |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Traditional, money follows earnings | public when a target is proved · α 1 · m 0 · m_bit 0 · f 0.5 | 10.20 ± 2.39 of 14 | $0.09 (5 of 5 got there) | $3.97 | 327.00 | 25.60 | 110.00 | 47.00 |
| Shared library, money follows earnings | public at once · α 1 · m 0 · m_bit 0 · f 0.5 | 6.40 ± 1.82 of 14 | $0.08 (5 of 5 got there) | $4.01 | 236.40 | 124.00 | 91.40 | 5.00 |
| OSO, α 0.2, money follows earnings | public at once · α 0.2 · m 0 · m_bit 0 · f 0.5 | 3.80 ± 0.84 of 14 | $0.09 (5 of 5 got there) | $4.01 | 251.80 | 117.20 | 172.40 | 7.80 |

**Design** (fixed before the run): compared Traditional, money follows earnings, Shared library, money follows earnings, OSO, α 0.2, money follows earnings · held the same: the same 4 agents (the single agent: the first, with all the money), $4.00 in all, Lean checks every proof · measure: targets proved by the end of a run, of 14; money to reach 2 targets is shown beside it, higher is better · 5 runs per setup, not paired. Cost: $59.96 as charged.

**Caveats:**
- Labs could not stop early: each worked until its money or the rounds ran out, so setups are compared at the same money spent.
- Rewards differ from the current simulation model: the knowledge reward is off (the simulation pays 1 per new bit since v5): Lean has no agreed measure of a result's new knowledge yet, see docs/design.md; value flowing back is split by the lines each parent saves (its own proof's length in symbols), a stand-in for the work it saves (1/p) in the simulation; money follows earnings: the equal part of each round's money goes to the labs that have not passed, not to all labs as in the simulation; money follows earnings: since 2026-12-03 a lab finishes a turn it has started and may owe up to one turn's cost, then waits; in the simulation an agent makes only the attempts it can pay for.
- Table values are mean ± standard deviation over runs. Above: means with 95% ranges (Student t), and differences between setups with their 95% ranges; runs are not paired.

<details><summary>Details</summary>



![Verified targets for the money](figures/progress.svg)

- **Societies:** single agent (one lab, everyone's money); independent labs (nothing shared, a target counts when any lab proves it); shared library (everything public at once, no value flows back); planner (lab 1 assigns work to the others each round, results shared, nothing flows back); traditional (private until a target is proved); OSO (public at once, value flows back to what a result used; α is the share an author keeps).
- **Agents:** `code:haiku`, `code:haiku`, `code:haiku`, `code:haiku`; up to 300 rounds; up to 2 repairs on Lean's errors per action.

Transcripts are not in this repository.

</details>

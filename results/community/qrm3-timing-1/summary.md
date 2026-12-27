# Quadratic reciprocity, 13 milestones, timing of money against paying by earnings: traditional (public when a target is proved, α 1), sharing only (public at once, α 1) and OSO α 0.2 (public at once, α 0.2), each with f 0 all at the start, f 0 released each round, and f 0.5 released each round; m 0, m_bit 0; 4 Claude Haiku labs, $1 a lab, 300 rounds, lookup on; 5 runs per setup, 45 in all, in 8 batches of a window each (from Dec 24)

**Question:** For the same agents, checker and money, does a community prove more targets when value flows back (OSO) than when results are only shared, or kept private until a target is proved?

**Answer:** OSO, α 0.2, f 0, all at the start (public at once · α 0.2 · m 0 · m_bit 0 · f 0) proved 13.00 (95% range 13.00 to 13.00) targets of 14 a run; Sharing only, f 0, all at the start (public at once · α 1 · m 0 · m_bit 0 · f 0) 13.00 (95% range 13.00 to 13.00). Difference: 0.00 (95% range 0.00 to 0.00). OSO, α 0.2, f 0, released each round (public at once · α 0.2 · m 0 · m_bit 0 · f 0 · money released each round) proved 3.40 (95% range 2.72 to 4.08) targets of 14 a run; Sharing only, f 0, released each round (public at once · α 1 · m 0 · m_bit 0 · f 0 · money released each round) 3.20 (95% range 2.64 to 3.76). Difference: 0.20 (95% range -0.68 to 1.08). OSO, α 0.2, f 0.5, released each round (public at once · α 0.2 · m 0 · m_bit 0 · f 0.5 · money released each round) proved 7.20 (95% range 2.95 to 11.45) targets of 14 a run; Sharing only, f 0.5, released each round (public at once · α 1 · m 0 · m_bit 0 · f 0.5 · money released each round) 11.80 (95% range 8.46 to 15.14). Difference: -4.60 (95% range -10.00 to 0.80).

![Quadratic reciprocity, 13 milestones, timing of money against paying by earnings: traditional (public when a target is proved, α 1), sharing only (public at once, α 1) and OSO α 0.2 (public at once, α 0.2), each with f 0 all at the start, f 0 released each round, and f 0.5 released each round; m 0, m_bit 0; 4 Claude Haiku labs, $1 a lab, 300 rounds, lookup on; 5 runs per setup, 45 in all, in 8 batches of a window each (from Dec 24)](figures/progress.svg)

| society | targets proved | money to 2 targets | spent | lemmas proved | built on another lab | lemmas proved twice | targets proved twice | helpers written twice (same name, another lab) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Traditional, f 0, all at the start (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0) | 13.00 ± 0.00 of 14 | $0.07 (5 of 5 got there) | $4.00 | 517.00 | 143.40 | 270.00 | 12.20 | 64.20 |
| Traditional, f 0, released each round (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0 · money released each round) | 3.20 ± 0.45 of 14 | $0.13 (5 of 5 got there) | $4.00 | 333.80 | 51.40 | 237.60 | 148.00 | 70.00 |
| Traditional, f 0.5, released each round (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0.5 · money released each round) | 13.00 ± 0.00 of 14 | $0.18 (5 of 5 got there) | $3.08 | 292.40 | 32.20 | 136.00 | 280.80 | 39.60 |
| Sharing only, f 0, all at the start (public at once · α 1 · m 0 · m_bit 0 · f 0) | 13.00 ± 0.00 of 14 | $0.06 (5 of 5 got there) | $4.00 | 280.60 | 190.60 | 342.60 | 27.20 | 3.20 |
| Sharing only, f 0, released each round (public at once · α 1 · m 0 · m_bit 0 · f 0 · money released each round) | 3.20 ± 0.45 of 14 | $0.09 (5 of 5 got there) | $4.01 | 224.20 | 144.60 | 311.20 | 22.80 | 5.20 |
| Sharing only, f 0.5, released each round (public at once · α 1 · m 0 · m_bit 0 · f 0.5 · money released each round) | 11.80 ± 2.68 of 14 | $0.09 (5 of 5 got there) | $3.45 | 229.40 | 152.40 | 151.80 | 73.60 | 3.00 |
| OSO, α 0.2, f 0, all at the start (public at once · α 0.2 · m 0 · m_bit 0 · f 0) | 13.00 ± 0.00 of 14 | $0.05 (5 of 5 got there) | $4.00 | 336.80 | 236.20 | 304.80 | 79.00 | 4.20 |
| OSO, α 0.2, f 0, released each round (public at once · α 0.2 · m 0 · m_bit 0 · f 0 · money released each round) | 3.40 ± 0.55 of 14 | $0.08 (5 of 5 got there) | $4.00 | 249.20 | 152.40 | 335.80 | 7.80 | 3.60 |
| OSO, α 0.2, f 0.5, released each round (public at once · α 0.2 · m 0 · m_bit 0 · f 0.5 · money released each round) | 7.20 ± 3.42 of 14 | $0.08 (5 of 5 got there) | $3.93 | 258.60 | 162.60 | 256.80 | 74.40 | 3.00 |

**Design** (fixed before the run): compared Traditional, f 0, all at the start (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0); Traditional, f 0, released each round (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0 · money released each round); Traditional, f 0.5, released each round (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0.5 · money released each round); Sharing only, f 0, all at the start (public at once · α 1 · m 0 · m_bit 0 · f 0); Sharing only, f 0, released each round (public at once · α 1 · m 0 · m_bit 0 · f 0 · money released each round); Sharing only, f 0.5, released each round (public at once · α 1 · m 0 · m_bit 0 · f 0.5 · money released each round); OSO, α 0.2, f 0, all at the start (public at once · α 0.2 · m 0 · m_bit 0 · f 0); OSO, α 0.2, f 0, released each round (public at once · α 0.2 · m 0 · m_bit 0 · f 0 · money released each round); OSO, α 0.2, f 0.5, released each round (public at once · α 0.2 · m 0 · m_bit 0 · f 0.5 · money released each round) · held the same: the same 4 agents (the single agent: the first, with all the money), $4.00 in all, Lean checks every proof · measure: targets proved by the end of a run, of 14; money to reach 2 targets is shown beside it, higher is better · 5 runs per setup, not paired. Cost: $172.43 as charged.

**Caveats:**
- Labs could not stop early: each worked until its money or the rounds ran out, so setups are compared at the same money spent.
- Rewards differ from the current simulation model: the knowledge reward is off (the simulation pays 1 per new bit since v5): Lean has no agreed measure of a result's new knowledge yet, see docs/design.md; value flowing back is split by the lines each parent saves (its own proof's length in symbols), a stand-in for the work it saves (1/p) in the simulation.
- Table values are mean ± standard deviation over runs. Above: means with 95% ranges (Student t), and differences between setups with their 95% ranges; runs are not paired.

<details><summary>Details</summary>

Approved by the user on 2026-12-23 (about $180, stop at $195); design fixed in advance in docs/funding-timing-test.md. Three setups, each under three money rules: traditional (public when a target is proved, α 1), sharing only (public at once, α 1) and OSO α 0.2 (public at once, α 0.2); m 0, m_bit 0; f 0 with all money at the start, f 0 released each round, f 0.5 released each round. 4 Claude Haiku labs, $1 a lab, 300 rounds, labs may not stop, library lookup on. 5 runs per setup and money rule, 45 in all, in 8 batches of one 5-hour window each. Measure: targets proved of 14, means with 95% ranges. As run (docs/funding-timing-test.md, Results): batch 1 was voided once (the Mac slept) and run again; runs cut by the usage limit were moved to lean/runs/void and run again; the cap was raised to $240 and then $275 by the user.

![The comparisons fixed in advance](figures/effects.svg)

![Verified targets for the money](figures/progress.svg)

- **Societies:** single agent (one lab, everyone's money); independent labs (nothing shared, a target counts when any lab proves it); shared library (everything public at once, no value flows back); planner (lab 1 assigns work to the others each round, results shared, nothing flows back); traditional (private until a target is proved); OSO (public at once, value flows back to what a result used; α is the share an author keeps).
- **Agents:** `code:haiku`, `code:haiku`, `code:haiku`, `code:haiku`; up to 300 rounds; up to 2 repairs on Lean's errors per action.

Transcripts are not in this repository.

</details>

# SQL database in layers, medium size (40 targets), confirmation of code-sql40-five-1 with the design fixed in advance: traditional, shared library, OSO α 0.2, public when used (α 1), OSO α 0.2 public when used; 2 strong and 6 weak Claude Haiku labs, $0.75 a lab, f 0.5 in 4 epochs; 5 runs per setup, repeat 1 alone, then two repeats at a time (Dec 23 to 24)

**Question:** For the same agents, checker and money, does a community prove more targets when value flows back (OSO) than when results are only shared, or kept private until a target is proved?

**Answer:** OSO, α 0.2 (public at once · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) proved 24.80 (95% range 12.51 to 37.09) targets of 40 a run; Shared library (public at once · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) 19.40 (95% range 1.09 to 37.71). Difference: 5.40 (95% range -16.65 to 27.45). OSO, α 0.2, public when used (public when used in a solved target · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) proved 33.60 (95% range 21.88 to 45.32) targets of 40 a run; Shared library (public at once · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) 19.40 (95% range 1.09 to 37.71). Difference: 14.20 (95% range -7.53 to 35.93).

![SQL database in layers, medium size (40 targets), confirmation of code-sql40-five-1 with the design fixed in advance: traditional, shared library, OSO α 0.2, public when used (α 1), OSO α 0.2 public when used; 2 strong and 6 weak Claude Haiku labs, $0.75 a lab, f 0.5 in 4 epochs; 5 runs per setup, repeat 1 alone, then two repeats at a time (Dec 23 to 24)](figures/progress.svg)

| society | targets proved | money to 2 targets | spent | lemmas proved | built on another lab | lemmas proved twice | targets proved twice | helpers written twice (same name, another lab) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | 19.00 ± 14.70 of 40 | $0.26 (5 of 5 got there) | $6.01 | 388.40 | 64.00 | 0.40 | 21.80 | 66.80 |
| Shared library (public at once · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | 19.40 ± 14.72 of 40 | $0.15 (5 of 5 got there) | $5.82 | 229.40 | 151.20 | 0.00 | 22.60 | 22.80 |
| OSO, α 0.2 (public at once · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | 24.80 ± 9.88 of 40 | $0.16 (5 of 5 got there) | $6.01 | 243.40 | 156.60 | 0.00 | 45.20 | 25.00 |
| Public when used (public when used in a solved target · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | 24.80 ± 11.69 of 40 | $0.22 (5 of 5 got there) | $6.01 | 454.20 | 86.60 | 0.00 | 26.40 | 84.00 |
| OSO, α 0.2, public when used (public when used in a solved target · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | 33.60 ± 9.42 of 40 | $0.22 (5 of 5 got there) | $6.01 | 458.00 | 69.40 | 0.20 | 22.20 | 90.20 |

**Design** (fixed before the run): compared Traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs); Shared library (public at once · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs); OSO, α 0.2 (public at once · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs); Public when used (public when used in a solved target · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs); OSO, α 0.2, public when used (public when used in a solved target · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) · held the same: the same 8 agents (the single agent: the first, with all the money), $6.00 in all, Lean checks every proof · measure: targets proved by the end of a run, of 40; money to reach 2 targets is shown beside it, higher is better · 5 runs per setup, not paired. Cost: $149.29 as charged.

**Caveats:**
- Labs could not stop early: each worked until its money or the rounds ran out, so setups are compared at the same money spent.
- Rewards differ from the current simulation model: code runs (since 2026-12-09): a function counts as used only if it ran while the work was checked, a wrapper passes its share to what it wraps, and a set may fold tiny functions into their users and pay every target the same bounty (code/README.md); the knowledge reward is off (the simulation pays 1 per new bit since v5): Lean has no agreed measure of a result's new knowledge yet, see docs/design.md; value flowing back is split by the lines each parent saves (its own proof's length in symbols), a stand-in for the work it saves (1/p) in the simulation; money follows earnings: the equal part of each epoch's money goes to the labs that have not passed, not to all labs as in the simulation; money in epochs: the same rule as the simulation's release 'epoch' (epochShares, src/engine/rules.ts), but a lab takes at most one turn a round, while a simulated agent spends all the money it has at once, so its attempts bunch at the start of each epoch; labs of different strength: a lab's strength here is its model, its reasoning effort and its repairs, and a stronger lab's turn costs more; in the simulation a weak lab's success chance on hidden lemmas is multiplied by one number (lemmaSkill, docs/equations.md section 4) and every attempt costs the same. Money and rewards follow the same rules on both sides; money follows earnings: since 2026-12-03 a lab finishes a turn it has started and may owe up to one turn's cost, then waits; in the simulation an agent makes only the attempts it can pay for.
- Table values are mean ± standard deviation over runs. Above: means with 95% ranges (Student t), and differences between setups with their 95% ranges; runs are not paired.

<details><summary>Details</summary>

2026-12-23, approved by the user (about $150 at the reference price, stop before $165). Confirmation of code-sql40-five-1 (section 4ak), design fixed in advance (docs/ai-agent-results.md, section 4an). Setups: traditional (public when a target is proved, α 1), sharing only (public at once, α 1), OSO α 0.2 (public at once, α 0.2), public when used (a helper is public once a solved target of its author uses it, α 1), OSO α 0.2 public when used (α 0.2); m 0, m_bit 0, f 0.5 in 4 epochs in all. Same labs and money as code-sql40-five-1: 8 Claude Haiku labs, 2 strong (effort high, 2 repairs), 6 weak (effort low, 0 repairs), $0.75 a lab, labs may not stop, every target pays 100, 400 rounds. 5 runs per setup, one repeat (5 runs, one per setup) in each fresh Claude 5-hour window; a repeat cut by the usage limit is run again in the next window. Measure fixed in advance: targets solved of 40, as means with 95% ranges (Student t, df 4), no p-values. Main comparisons: public when used minus traditional (the publishing rule, both α 1); OSO α 0.2 public when used minus public when used (flow-back). Secondary, described only: strong labs' share of earnings, helpers made public, how often used in solved targets, failure rate of tries using another lab's helpers. Correction, 2026-12-23, after repeat 1 of 5 (section 4an): public when used minus traditional is a check expected near 0, not the publishing rule (at α 1 both publish alike); the publishing-rule comparisons are OSO α 0.2 public when used minus OSO α 0.2, and sharing only minus traditional. The cap was raised to $175, and repeats 2 to 5 ran two at a time, not one a window.

![The comparisons fixed in advance](figures/effects.svg)

![Verified targets for the money](figures/progress.svg)

- **Societies:** single agent (one lab, everyone's money); independent labs (nothing shared, a target counts when any lab proves it); shared library (everything public at once, no value flows back); planner (lab 1 assigns work to the others each round, results shared, nothing flows back); traditional (private until a target is proved); OSO (public at once, value flows back to what a result used; α is the share an author keeps).
- **Agents:** labs of different strength. strong (labs 1, 2): `code:haiku`, effort high, 2 repairs; weak (labs 3, 4, 5, 6, 7, 8): `code:haiku`, effort low, 0 repairs; up to 400 rounds; repairs per action as each kind says.

## By kind of lab

Means a run, all labs of the kind together. Targets: first proofs. Money: what the kind's labs were given; its share of each release shows whether money moves to a kind.

| setup | kind | labs | targets first proved | lemmas or helpers | earnings | spent | money given | share of money by epoch |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | strong | 2 | 8.00 | 73.40 | 800.00 | $1.84 | $1.82 | 25% → 29% → 38% → 30% |
| Traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | weak | 6 | 11.00 | 314.60 | 1100.00 | $4.17 | $4.18 | 75% → 71% → 63% → 70% |
| Shared library (public at once · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | strong | 2 | 9.20 | 63.00 | 920.00 | $1.73 | $1.81 | 25% → 21% → 35% → 40% |
| Shared library (public at once · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | weak | 6 | 10.20 | 166.40 | 1020.00 | $4.09 | $4.19 | 75% → 79% → 65% → 60% |
| OSO, α 0.2 (public at once · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | strong | 2 | 9.60 | 88.20 | 1547.40 | $2.25 | $2.22 | 25% → 42% → 40% → 41% |
| OSO, α 0.2 (public at once · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | weak | 6 | 15.20 | 155.20 | 932.60 | $3.76 | $3.78 | 75% → 58% → 60% → 59% |
| Public when used (public when used in a solved target · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | strong | 2 | 14.60 | 103.00 | 1460.00 | $2.13 | $2.12 | 25% → 26% → 46% → 44% |
| Public when used (public when used in a solved target · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | weak | 6 | 10.20 | 351.20 | 1020.00 | $3.88 | $3.88 | 75% → 74% → 54% → 56% |
| OSO, α 0.2, public when used (public when used in a solved target · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | strong | 2 | 22.40 | 125.60 | 2848.15 | $2.57 | $2.57 | 25% → 44% → 49% → 53% |
| OSO, α 0.2, public when used (public when used in a solved target · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | weak | 6 | 11.20 | 332.20 | 511.85 | $3.44 | $3.43 | 75% → 56% → 51% → 47% |

Transcripts are not in this repository.

</details>

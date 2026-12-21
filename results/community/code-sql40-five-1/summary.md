# SQL database in layers, medium size (40 targets), strong and weak labs, money follows earnings, five setups: traditional, shared library, OSO α 0.2, OSO α 0.2 public when used, OSO α 0.2 with the track record shown; 2 strong and 6 weak Claude Haiku labs, $0.75 a lab, f 0.5 in 4 epochs; cut at 2 runs per setup by choice (repeat 3 was stopped by the Claude usage limit and not rerun) (Dec 20 to 21)

**Question:** For the same agents, checker and money, does a community prove more targets when value flows back (OSO) than when results are only shared, or kept private until a target is proved?

**Answer:** OSO, α 0.2 proved 12.50 (95% range -57.41 to 82.41) targets of 40 a run; Shared library 21.50 (95% range 2.44 to 40.56). Difference: -9.00 (95% range -81.46 to 63.46). OSO, α 0.2, public when used proved 39.50 (95% range 33.14 to 45.86) targets of 40 a run; Shared library 21.50 (95% range 2.44 to 40.56). Difference: 18.00 (95% range -2.10 to 38.10). OSO, α 0.2, record shown proved 8.50 (95% range 2.14 to 14.86) targets of 40 a run; Shared library 21.50 (95% range 2.44 to 40.56). Difference: -13.00 (95% range -33.10 to 7.10).

![SQL database in layers, medium size (40 targets), strong and weak labs, money follows earnings, five setups: traditional, shared library, OSO α 0.2, OSO α 0.2 public when used, OSO α 0.2 with the track record shown; 2 strong and 6 weak Claude Haiku labs, $0.75 a lab, f 0.5 in 4 epochs; cut at 2 runs per setup by choice (repeat 3 was stopped by the Claude usage limit and not rerun) (Dec 20 to 21)](figures/progress.svg)

| society | OSO parameters | targets proved | money to 2 targets | spent | lemmas proved | built on another lab | lemmas proved twice | targets proved twice |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Traditional | public when a target is proved · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs | 21.00 ± 9.90 of 40 | $0.26 (2 of 2 got there) | $6.02 | 400.00 | 44.00 | 0.50 | 9.00 |
| Shared library | public at once · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs | 21.50 ± 2.12 of 40 | $0.17 (2 of 2 got there) | $6.00 | 230.50 | 148.50 | 0.00 | 36.00 |
| OSO, α 0.2 | public at once · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs | 12.50 ± 7.78 of 40 | $0.17 (2 of 2 got there) | $6.01 | 198.00 | 116.00 | 0.00 | 12.00 |
| OSO, α 0.2, public when used | public when used in a solved target · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs | 39.50 ± 0.71 of 40 | $0.18 (2 of 2 got there) | $5.99 | 327.00 | 79.00 | 0.00 | 24.00 |
| OSO, α 0.2, record shown | public at once · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs · record shown | 8.50 ± 0.71 of 40 | $0.20 (2 of 2 got there) | $6.01 | 274.50 | 113.50 | 0.00 | 24.50 |

**Design** (fixed before the run): compared Traditional, Shared library, OSO, α 0.2, OSO, α 0.2, public when used, OSO, α 0.2, record shown · held the same: the same 8 agents (the single agent: the first, with all the money), $6.00 in all, Lean checks every proof · measure: targets proved by the end of a run, of 40; money to reach 2 targets is shown beside it, higher is better · 2 runs per setup, not paired. Cost: $60.07 as charged.

**Caveats:**
- Labs could not stop early: each worked until its money or the rounds ran out, so setups are compared at the same money spent.
- Rewards differ from the current simulation model: code runs (since 2026-12-09): a function counts as used only if it ran while the work was checked, a wrapper passes its share to what it wraps, and a set may fold tiny functions into their users and pay every target the same bounty (code/README.md); the knowledge reward is off (the simulation pays 1 per new bit since v5): Lean has no agreed measure of a result's new knowledge yet, see docs/design.md; value flowing back is split by the lines each parent saves (its own proof's length in symbols), a stand-in for the work it saves (1/p) in the simulation; money follows earnings: the equal part of each epoch's money goes to the labs that have not passed, not to all labs as in the simulation; money in epochs: the same rule as the simulation's release 'epoch' (epochShares, src/engine/rules.ts), but a lab takes at most one turn a round, while a simulated agent spends all the money it has at once, so its attempts bunch at the start of each epoch; labs of different strength: a lab's strength here is its model, its reasoning effort and its repairs, and a stronger lab's turn costs more; in the simulation a weak lab's success chance on hidden lemmas is multiplied by one number (lemmaSkill, docs/equations.md section 4) and every attempt costs the same. Money and rewards follow the same rules on both sides; money follows earnings: since 2026-12-03 a lab finishes a turn it has started and may owe up to one turn's cost, then waits; in the simulation an agent makes only the attempts it can pay for.
- Table values are mean ± standard deviation over runs. Above: means with 95% ranges (Student t), and differences between setups with their 95% ranges; runs are not paired.

<details><summary>Details</summary>

2026-12-20, approved by the user (about $150). Setups side by side: traditional (baseline), sharing only, OSO α 0.2, OSO α 0.2 public when used (a helper is public once a solved target of its author uses it), OSO α 0.2 with the track record shown (next to each public result, the solved targets and failed tries that called it). Same labs and money as code-sql40-haiku-3: 8 Claude Haiku labs, 2 strong (effort high, 2 repairs), 6 weak (effort low, 0 repairs), $0.75 a lab, money follows earnings f 0.5 in 4 epochs, labs may not stop, every target pays 100. 5 runs per setup, one repeat at a time (5 runs at once), 95% ranges by Student t (df 4). Primary measure: targets solved of 40. Secondary: strong labs' share of earnings, helpers made public, how often used, failure rate of tries using shared helpers. Ended at 2 runs per setup by the user's choice (2026-12-21): repeat 3 was stopped by the Claude usage limit and not rerun. Two runs per setup are too few for useful ranges.

![Verified targets for the money](figures/progress.svg)

- **Societies:** single agent (one lab, everyone's money); independent labs (nothing shared, a target counts when any lab proves it); shared library (everything public at once, no value flows back); planner (lab 1 assigns work to the others each round, results shared, nothing flows back); traditional (private until a target is proved); OSO (public at once, value flows back to what a result used; α is the share an author keeps).
- **Agents:** labs of different strength. strong (labs 1, 2): `code:haiku`, effort high, 2 repairs; weak (labs 3, 4, 5, 6, 7, 8): `code:haiku`, effort low, 0 repairs; up to 400 rounds; repairs per action as each kind says.

## By kind of lab

Means a run, all labs of the kind together. Targets: first proofs. Money: what the kind's labs were given; its share of each release shows whether money moves to a kind.

| setup | kind | labs | targets first proved | lemmas or helpers | earnings | spent | money given | share of money by epoch |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Traditional | strong | 2 | 14.00 | 91.00 | 1400.00 | $2.13 | $2.13 | 25% → 27% → 27% → 63% |
| Traditional | weak | 6 | 7.00 | 308.50 | 700.00 | $3.89 | $3.88 | 75% → 73% → 73% → 38% |
| Shared library | strong | 2 | 9.00 | 57.00 | 900.00 | $1.64 | $1.63 | 25% → 24% → 25% → 35% |
| Shared library | weak | 6 | 12.50 | 173.50 | 1250.00 | $4.36 | $4.37 | 75% → 76% → 75% → 65% |
| OSO, α 0.2 | strong | 2 | 6.50 | 64.00 | 929.85 | $2.29 | $2.27 | 25% → 48% → 42% → 37% |
| OSO, α 0.2 | weak | 6 | 6.00 | 134.00 | 320.15 | $3.72 | $3.73 | 75% → 52% → 58% → 63% |
| OSO, α 0.2, public when used | strong | 2 | 28.00 | 122.50 | 3541.14 | $2.86 | $2.89 | 25% → 52% → 56% → 59% |
| OSO, α 0.2, public when used | weak | 6 | 11.50 | 204.50 | 408.86 | $3.13 | $3.11 | 75% → 48% → 44% → 41% |
| OSO, α 0.2, record shown | strong | 2 | 1.50 | 59.00 | 427.23 | $1.87 | $1.85 | 25% → 36% → 38% → 25% |
| OSO, α 0.2, record shown | weak | 6 | 7.00 | 215.50 | 422.77 | $4.14 | $4.15 | 75% → 64% → 62% → 75% |

Transcripts are not in this repository.

</details>

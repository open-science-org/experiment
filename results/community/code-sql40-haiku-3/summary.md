# SQL database in layers, medium size (40 targets), strong and weak labs, money follows earnings: traditional, shared library, OSO α 0.2, 2 strong and 6 weak Claude Haiku labs, $0.75 a lab, f 0.5 in 4 epochs, five runs each, one repeat at a time (Dec 13)

> **In progress (2026-12-14): repeat 1 only counts so far.** Repeat 2 (Dec 13) was stopped by the no-reply guard and is not counted: in sharing only, 11 of the last 50 model calls came back empty at round 24 (most were the user's terminal session-end hook being cancelled; lab calls now run with hooks off). Its traditional (25 of 40) and OSO (8 of 40) runs ran to the end but are thrown out with it, since a run where money follows earnings cannot be carried on. The numbers below include that stopped repeat and will be replaced: repeat 2 is rerun from the start, then repeats 3 to 5. Repeat 1: traditional 38, sharing only 7, OSO α 0.2 20 of 40, $6 each.

**Question:** For the same agents, checker and money, does a community prove more targets when value flows back (OSO) than when results are only shared, or kept private until a target is proved?

**Answer:** OSO, α 0.2 proved 14.00 (95% range -62.26 to 90.26) targets of 40 a run; Shared library 6.50 (95% range 0.14 to 12.86). Difference: 7.50 (95% range -69.02 to 84.02).

![SQL database in layers, medium size (40 targets), strong and weak labs, money follows earnings: traditional, shared library, OSO α 0.2, 2 strong and 6 weak Claude Haiku labs, $0.75 a lab, f 0.5 in 4 epochs, five runs each, one repeat at a time (Dec 13)](figures/progress.svg)

| society | OSO parameters | targets proved | money to 2 targets | spent | lemmas proved | built on another lab | lemmas proved twice | targets proved twice | turns lost to errors |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Traditional | public when a target is proved · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs | 31.50 ± 9.19 of 40 | $0.21 (2 of 2 got there) | $6.01 | 397.00 | 49.00 | 1.50 | 29.50 | 15.50 |
| Shared library | public at once · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs | 6.50 ± 0.71 of 40 | $0.18 (2 of 2 got there) | $3.53 | 148.00 | 87.00 | 1.00 | 20.50 | 9.50 |
| OSO, α 0.2 | public at once · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs | 14.00 ± 8.49 of 40 | $0.22 (2 of 2 got there) | $6.00 | 237.00 | 139.50 | 0.00 | 16.50 | 20.00 |

**Design** (fixed before the run): compared Traditional, Shared library, OSO, α 0.2 · held the same: the same 8 agents (the single agent: the first, with all the money), $6.00 in all, Lean checks every proof · measure: targets proved by the end of a run, of 40; money to reach 2 targets is shown beside it, higher is better · 2 runs per setup, not paired. Cost: $31.09 as charged.

**Caveats:**
- Labs could not stop early: each worked until its money or the rounds ran out, so setups are compared at the same money spent.
- Rewards differ from the current simulation model: code runs (since 2026-12-09): a function counts as used only if it ran while the work was checked, a wrapper passes its share to what it wraps, and a set may fold tiny functions into their users and pay every target the same bounty (code/README.md); the knowledge reward is off (the simulation pays 1 per new bit since v5): Lean has no agreed measure of a result's new knowledge yet, see docs/design.md; value flowing back is split by the lines each parent saves (its own proof's length in symbols), a stand-in for the work it saves (1/p) in the simulation; money follows earnings: the equal part of each epoch's money goes to the labs that have not passed, not to all labs as in the simulation; money in epochs: the same rule as the simulation's release 'epoch' (epochShares, src/engine/rules.ts), but a lab takes at most one turn a round, while a simulated agent spends all the money it has at once, so its attempts bunch at the start of each epoch; labs of different strength: a lab's strength here is its model, its reasoning effort and its repairs, and a stronger lab's turn costs more; in the simulation a weak lab's success chance on hidden lemmas is multiplied by one number (lemmaSkill, docs/equations.md section 4) and every attempt costs the same. Money and rewards follow the same rules on both sides; money follows earnings: since 2026-12-03 a lab finishes a turn it has started and may owe up to one turn's cost, then waits; in the simulation an agent makes only the attempts it can pay for.
- Table values are mean ± standard deviation over runs. Above: means with 95% ranges (Student t), and differences between setups with their 95% ranges; runs are not paired.

<details><summary>Details</summary>

Fixed 2026-12-11 (rerun of code-sql40-haiku-1, void, and code-sql40-haiku-2, stopped). Setups side by side: traditional (baseline), sharing only, OSO α 0.2. 8 Claude Haiku labs: 2 strong (effort high, 2 repairs), 6 weak (effort low, 0 repairs), chosen by a kind check at equal spend. $0.75 a lab, money follows earnings f 0.5 in 4 epochs, labs may not stop, lookup and budget in turns on, every target pays 100. 5 runs per setup, one repeat at a time (3 runs at once), 95% ranges by Student t (df 4). Primary measure: targets solved of 40 at equal money; gaps sharing − traditional and OSO − sharing. Secondary: work to 20 targets, hub functions by kind of lab, strong labs' share of money in epochs 2 to 4, flow-back to strong labs.

![Verified targets for the money](figures/progress.svg)

- **Societies:** single agent (one lab, everyone's money); independent labs (nothing shared, a target counts when any lab proves it); shared library (everything public at once, no value flows back); planner (lab 1 assigns work to the others each round, results shared, nothing flows back); traditional (private until a target is proved); OSO (public at once, value flows back to what a result used; α is the share an author keeps).
- **Agents:** labs of different strength. strong (labs 1, 2): `code:haiku`, effort high, 2 repairs; weak (labs 3, 4, 5, 6, 7, 8): `code:haiku`, effort low, 0 repairs; up to 400 rounds; repairs per action as each kind says.

## By kind of lab

Means a run, all labs of the kind together. Targets: first proofs. Money: what the kind's labs were given; its share of each release shows whether money moves to a kind.

| setup | kind | labs | targets first proved | lemmas or helpers | earnings | spent | money given | share of money by epoch |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Traditional | strong | 2 | 19.00 | 86.50 | 1900.00 | $2.02 | $1.99 | 25% → 29% → 31% → 47% |
| Traditional | weak | 6 | 12.50 | 309.00 | 1250.00 | $3.99 | $4.01 | 75% → 71% → 69% → 53% |
| Shared library | strong | 2 | 0.50 | 27.00 | 50.00 | $0.74 | $0.75 | 25% → 13% → 13% → 25% |
| Shared library | weak | 6 | 6.00 | 121.00 | 600.00 | $2.79 | $3.00 | 75% → 88% → 88% → 75% |
| OSO, α 0.2 | strong | 2 | 7.00 | 84.00 | 1020.26 | $2.36 | $2.34 | 25% → 50% → 44% → 37% |
| OSO, α 0.2 | weak | 6 | 7.00 | 153.00 | 379.74 | $3.65 | $3.66 | 75% → 50% → 56% → 63% |

Transcripts are not in this repository.

</details>

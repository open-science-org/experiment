# SQL database in layers, medium size (40 targets), strong and weak labs, money follows earnings: traditional, shared library, OSO α 0.2, 2 strong and 6 weak Claude Haiku labs, $0.75 a lab, f 0.5 in 4 epochs, five runs each, one repeat at a time (Dec 13)

> Repeat 2 was first stopped by the no-reply guard (Dec 13: the user's terminal hook was cancelled on many calls) and was run again from the start with hooks off (Dec 14); only the rerun counts. Write-up: [docs/ai-agent-results.md, 4aj](../../../docs/ai-agent-results.md#4aj-coding-sql-set-medium-size-strong-and-weak-labs-money-follows-earnings-five-runs-each-2026-12-11-to-15).

**Question:** For the same agents, checker and money, does a community prove more targets when value flows back (OSO) than when results are only shared, or kept private until a target is proved?

**Answer:** OSO, α 0.2 proved 20.00 (95% range 4.25 to 35.75) targets of 40 a run; Shared library 14.40 (95% range 2.92 to 25.88). Difference: 5.60 (95% range -13.89 to 25.09).

![SQL database in layers, medium size (40 targets), strong and weak labs, money follows earnings: traditional, shared library, OSO α 0.2, 2 strong and 6 weak Claude Haiku labs, $0.75 a lab, f 0.5 in 4 epochs, five runs each, one repeat at a time (Dec 13)](figures/progress.svg)

| society | OSO parameters | targets proved | money to 2 targets | spent | lemmas proved | built on another lab | lemmas proved twice | targets proved twice | turns lost to errors |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Traditional | public when a target is proved · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs | 33.60 ± 7.13 of 40 | $0.20 (5 of 5 got there) | $5.85 | 382.40 | 79.60 | 0.40 | 35.20 | 0.40 |
| Shared library | public at once · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs | 14.40 ± 9.24 of 40 | $0.17 (5 of 5 got there) | $6.01 | 287.00 | 148.40 | 0.40 | 26.80 | 0.20 |
| OSO, α 0.2 | public at once · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs | 20.00 ± 12.67 of 40 | $0.16 (5 of 5 got there) | $6.02 | 256.20 | 154.60 | 0.20 | 38.80 | 1.00 |

**Design** (fixed before the run): compared Traditional, Shared library, OSO, α 0.2 · held the same: the same 8 agents (the single agent: the first, with all the money), $6.00 in all, Lean checks every proof · measure: targets proved by the end of a run, of 40; money to reach 2 targets is shown beside it, higher is better · 5 runs per setup, not paired. Cost: $89.41 as charged.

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
| Traditional | strong | 2 | 20.80 | 110.20 | 2080.00 | $2.27 | $2.35 | 25% → 32% → 55% → 45% |
| Traditional | weak | 6 | 12.80 | 272.00 | 1280.00 | $3.58 | $3.65 | 75% → 68% → 45% → 55% |
| Shared library | strong | 2 | 3.60 | 61.60 | 360.00 | $1.51 | $1.49 | 25% → 17% → 23% → 33% |
| Shared library | weak | 6 | 10.80 | 225.40 | 1080.00 | $4.50 | $4.51 | 75% → 83% → 77% → 67% |
| OSO, α 0.2 | strong | 2 | 7.00 | 95.40 | 1356.66 | $2.23 | $2.20 | 25% → 44% → 37% → 40% |
| OSO, α 0.2 | weak | 6 | 13.00 | 160.80 | 643.34 | $3.79 | $3.80 | 75% → 56% → 63% → 60% |

Transcripts are not in this repository.

</details>

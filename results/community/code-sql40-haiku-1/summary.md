# SQL database in layers, medium size (40 targets), strong and weak labs, money follows earnings: VOID, repeat 1 only, a runner fault (Dec 11)

> **Void (2026-12-11): a fault in the code runner, not a result.** Repeat 1 only; repeats 2 to 5 were not run.
> - Under OSO, the public helper `parse_call` (lab 2, round 10) called `parse_or`, which no lab ever wrote. It was accepted because its docstring examples never reached that line. From round 13, every expression with a function call in it (COALESCE and the like) raised a NameError, and the runner reported only the word "NameError", not the missing name, so no lab could find it. **438 of OSO's 517 failed turns, $3.29 of its $6, went to it**; weak labs were stuck on T6 (162 failures) and T9 (135).
> - The same thin error text hurt sharing only less: 118 failed turns ($0.75) showed only "AttributeError". Traditional lost 10 turns ($0.09) to NameErrors.
> - Also found: a call made from a nested def was credited to the nested def, not to the function holding it (1 of 485 accepted functions under traditional, 4 of 305 under sharing only, 0 under OSO).
> - Fixed the same day: errors carry their message, a function that calls a name defined nowhere is refused before it runs, and calls from nested defs count as the enclosing function's. Rerun as `code-sql40-haiku-2`.
> - Strong labs: Claude Haiku at effort high with 2 repairs, chosen by a kind check at equal spend ($0.70): it alone built the expression parser (21 targets, 93% of turns accepted); effort medium got stuck on it (5 targets) and the weak kind (effort low, 0 repairs) never started it (6 targets).

**Question:** For the same agents, checker and money, does a community prove more targets when value flows back (OSO) than when results are only shared, or kept private until a target is proved?

**Answer:** Void: a fault in the code runner, not a result. One run each: traditional 38 of 40, sharing only 28, OSO α 0.2 20. Under OSO a public helper called a function that did not exist; errors showed only "NameError", so no lab could see which name was missing: 438 of OSO's 517 failed turns ($3.29 of its $6) were lost to it. Fixed 2026-12-11 and rerun as code-sql40-haiku-2.

![SQL database in layers, medium size (40 targets), strong and weak labs, money follows earnings: traditional, shared library, OSO α 0.2, 2 strong and 6 weak Claude Haiku labs, $0.75 a lab, f 0.5 in 4 epochs, five runs each (Dec 11)](figures/progress.svg)

| society | OSO parameters | targets proved | money to 2 targets | spent | lemmas proved | built on another lab | lemmas proved twice | targets proved twice |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Traditional | public when a target is proved · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs | 38.00 ± 0.00 of 40 | $0.23 (1 of 1 got there) | $6.02 | 417.00 | 45.00 | 0.00 | 30.00 |
| Shared library | public at once · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs | 28.00 ± 0.00 of 40 | $0.10 (1 of 1 got there) | $6.00 | 226.00 | 157.00 | 0.00 | 51.00 |
| OSO, α 0.2 | public at once · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs | 20.00 ± 0.00 of 40 | $0.13 (1 of 1 got there) | $6.00 | 138.00 | 83.00 | 0.00 | 31.00 |

**Design** (fixed before the run): compared Traditional, Shared library, OSO, α 0.2 · held the same: the same 8 agents (the single agent: the first, with all the money), $6.00 in all, Lean checks every proof · measure: targets proved by the end of a run, of 40; money to reach 2 targets is shown beside it, higher is better · 1 run per setup, not paired. Cost: $18.03 as charged.

**Caveats:**
- Labs could not stop early: each worked until its money or the rounds ran out, so setups are compared at the same money spent.
- Rewards differ from the current simulation model: code runs (since 2026-12-09): a function counts as used only if it ran while the work was checked, a wrapper passes its share to what it wraps, and a set may fold tiny functions into their users and pay every target the same bounty (code/README.md); the knowledge reward is off (the simulation pays 1 per new bit since v5): Lean has no agreed measure of a result's new knowledge yet, see docs/design.md; value flowing back is split by the lines each parent saves (its own proof's length in symbols), a stand-in for the work it saves (1/p) in the simulation; money follows earnings: the equal part of each epoch's money goes to the labs that have not passed, not to all labs as in the simulation; money in epochs: the same rule as the simulation's release 'epoch' (epochShares, src/engine/rules.ts), but a lab takes at most one turn a round, while a simulated agent spends all the money it has at once, so its attempts bunch at the start of each epoch; labs of different strength: a lab's strength here is its model, its reasoning effort and its repairs, and a stronger lab's turn costs more; in the simulation a weak lab's success chance on hidden lemmas is multiplied by one number (lemmaSkill, docs/equations.md section 4) and every attempt costs the same. Money and rewards follow the same rules on both sides; money follows earnings: since 2026-12-03 a lab finishes a turn it has started and may owe up to one turn's cost, then waits; in the simulation an agent makes only the attempts it can pay for.
- Table values are mean ± standard deviation over runs. Above: means with 95% ranges (Student t), and differences between setups with their 95% ranges; runs are not paired.

<details><summary>Details</summary>

Fixed 2026-12-11. Setups side by side: traditional (baseline), sharing only, OSO α 0.2. 8 Claude Haiku labs: 2 strong (effort high, 2 repairs), 6 weak (effort low, 0 repairs), chosen by a kind check at equal spend. $0.75 a lab, money follows earnings f 0.5 in 4 epochs, labs may not stop, lookup and budget in turns on, every target pays 100. 5 runs per setup, 95% ranges by Student t. Primary measure: targets solved of 40 at equal money; gaps sharing − traditional and OSO − sharing. Secondary: work to 20 targets, hub functions by kind of lab, strong labs' share of money in epochs 2 to 4, flow-back to strong labs.

![Verified targets for the money](figures/progress.svg)

- **Societies:** single agent (one lab, everyone's money); independent labs (nothing shared, a target counts when any lab proves it); shared library (everything public at once, no value flows back); planner (lab 1 assigns work to the others each round, results shared, nothing flows back); traditional (private until a target is proved); OSO (public at once, value flows back to what a result used; α is the share an author keeps).
- **Agents:** labs of different strength. strong (labs 1, 2): `code:haiku`, effort high, 2 repairs; weak (labs 3, 4, 5, 6, 7, 8): `code:haiku`, effort low, 0 repairs; up to 400 rounds; repairs per action as each kind says.

## By kind of lab

Means a run, all labs of the kind together. Targets: first proofs. Money: what the kind's labs were given; its share of each release shows whether money moves to a kind.

| setup | kind | labs | targets first proved | lemmas or helpers | earnings | spent | money given | share of money by epoch |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Traditional | strong | 2 | 25.00 | 117.00 | 2500.00 | $2.32 | $2.32 | 25% → 29% → 50% → 51% |
| Traditional | weak | 6 | 13.00 | 300.00 | 1300.00 | $3.70 | $3.68 | 75% → 71% → 50% → 49% |
| Shared library | strong | 2 | 12.00 | 67.00 | 1200.00 | $1.87 | $1.85 | 25% → 18% → 46% → 35% |
| Shared library | weak | 6 | 16.00 | 159.00 | 1600.00 | $4.14 | $4.15 | 75% → 82% → 54% → 65% |
| OSO, α 0.2 | strong | 2 | 9.00 | 73.00 | 1400.78 | $2.59 | $2.61 | 25% → 39% → 51% → 59% |
| OSO, α 0.2 | weak | 6 | 11.00 | 65.00 | 599.22 | $3.41 | $3.39 | 75% → 61% → 49% → 41% |

Transcripts are not in this repository.

</details>

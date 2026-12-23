# SQL database in layers, large size (70 targets), strong and weak labs, money follows earnings, five setups: traditional, shared library, OSO α 0.2, OSO α 0.2 public when used, the same with the board shown; 2 strong and 6 weak Claude Haiku labs, $1.50 a lab, f 0.5 in 4 epochs; one run each (Dec 21 to 22)

**Question:** For the same agents, checker and money, does a community prove more targets when value flows back (OSO) than when results are only shared, or kept private until a target is proved?

**Answer:** One run each, no verdict yet. OSO, α 0.2 (public at once · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) proved 46.00 targets of 70 a run; Shared library (public at once · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) 47.00. Difference: -1.00. OSO, α 0.2, public when used (public when used in a solved target · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) proved 69.00 targets of 70 a run; Shared library (public at once · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) 47.00. Difference: 22.00. OSO, α 0.2, public when used, board shown (public when used in a solved target · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs · board shown) proved 67.00 targets of 70 a run; Shared library (public at once · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) 47.00. Difference: 20.00.

![SQL database in layers, large size (70 targets), strong and weak labs, money follows earnings, five setups: traditional, shared library, OSO α 0.2, OSO α 0.2 public when used, the same with the board shown; 2 strong and 6 weak Claude Haiku labs, $1.50 a lab, f 0.5 in 4 epochs; one run each (Dec 21 to 22)](figures/progress.svg)

| society | targets proved | money to 2 targets | spent | lemmas proved | built on another lab | lemmas proved twice | targets proved twice | helpers written twice (same name, another lab) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | 58.00 ± 0.00 of 70 | $0.15 (1 of 1 got there) | $12.01 | 416.00 | 118.00 | 0.00 | 65.00 | 81.00 |
| Shared library (public at once · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | 47.00 ± 0.00 of 70 | $0.12 (1 of 1 got there) | $12.00 | 245.00 | 173.00 | 0.00 | 88.00 | 24.00 |
| OSO, α 0.2 (public at once · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | 46.00 ± 0.00 of 70 | $0.12 (1 of 1 got there) | $12.00 | 304.00 | 206.00 | 0.00 | 88.00 | 13.00 |
| OSO, α 0.2, public when used (public when used in a solved target · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | 69.00 ± 0.00 of 70 | $0.42 (1 of 1 got there) | $12.02 | 571.00 | 159.00 | 0.00 | 43.00 | 109.00 |
| OSO, α 0.2, public when used, board shown (public when used in a solved target · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs · board shown) | 67.00 ± 0.00 of 70 | $0.26 (1 of 1 got there) | $12.00 | 458.00 | 147.00 | 0.00 | 58.00 | 85.00 |

**Design** (fixed before the run): compared Traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs); Shared library (public at once · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs); OSO, α 0.2 (public at once · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs); OSO, α 0.2, public when used (public when used in a solved target · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs); OSO, α 0.2, public when used, board shown (public when used in a solved target · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs · board shown) · held the same: the same 8 agents (the single agent: the first, with all the money), $12.00 in all, Lean checks every proof · measure: targets proved by the end of a run, of 70; money to reach 2 targets is shown beside it, higher is better · 1 run per setup, not paired. Cost: $60.04 as charged.

**Caveats:**
- Labs could not stop early: each worked until its money or the rounds ran out, so setups are compared at the same money spent.
- Rewards differ from the current simulation model: code runs (since 2026-12-09): a function counts as used only if it ran while the work was checked, a wrapper passes its share to what it wraps, and a set may fold tiny functions into their users and pay every target the same bounty (code/README.md); the knowledge reward is off (the simulation pays 1 per new bit since v5): Lean has no agreed measure of a result's new knowledge yet, see docs/design.md; value flowing back is split by the lines each parent saves (its own proof's length in symbols), a stand-in for the work it saves (1/p) in the simulation; money follows earnings: the equal part of each epoch's money goes to the labs that have not passed, not to all labs as in the simulation; money in epochs: the same rule as the simulation's release 'epoch' (epochShares, src/engine/rules.ts), but a lab takes at most one turn a round, while a simulated agent spends all the money it has at once, so its attempts bunch at the start of each epoch; labs of different strength: a lab's strength here is its model, its reasoning effort and its repairs, and a stronger lab's turn costs more; in the simulation a weak lab's success chance on hidden lemmas is multiplied by one number (lemmaSkill, docs/equations.md section 4) and every attempt costs the same. Money and rewards follow the same rules on both sides; money follows earnings: since 2026-12-03 a lab finishes a turn it has started and may owe up to one turn's cost, then waits; in the simulation an agent makes only the attempts it can pay for.
- Table values are mean ± standard deviation over runs. Above: means with 95% ranges (Student t), and differences between setups with their 95% ranges; runs are not paired.

<details><summary>Details</summary>

2026-12-21, approved by the user (about $50). One run per setup, a first look. Setups: traditional (public when a target is proved, α 1), sharing only (public at once, α 1), OSO α 0.2 (public at once), OSO α 0.2 public when used (a helper is public once a solved target of its author uses it); m 0, m_bit 0, f 0.5 in 4 epochs. sql70: 70 targets, 200 functions, layers 1 to 8. 8 Claude Haiku labs: 2 strong (effort high, 2 repairs), 6 weak (effort low, 0 repairs), $1.50 a lab, labs may not stop, every target pays 100, 600 rounds. Two setups at a time, each pair in a fresh Claude 5-hour window. Measures: targets solved of 70; strong labs' share of earnings; helpers made public, how often used, failure rate of tries using shared helpers. Fifth setup, 2026-12-22, approved by the user (about $13): OSO α 0.2, public when used, board shown (next to each open target, which other labs tried it or wrote helpers for it in the last 20 rounds; no code), the same labs and money, one run, a day after the other four on a newer harness (PR #165) that changes nothing for them.

![Verified targets for the money](figures/progress.svg)

- **Societies:** single agent (one lab, everyone's money); independent labs (nothing shared, a target counts when any lab proves it); shared library (everything public at once, no value flows back); planner (lab 1 assigns work to the others each round, results shared, nothing flows back); traditional (private until a target is proved); OSO (public at once, value flows back to what a result used; α is the share an author keeps).
- **Agents:** labs of different strength. strong (labs 1, 2): `code:haiku`, effort high, 2 repairs; weak (labs 3, 4, 5, 6, 7, 8): `code:haiku`, effort low, 0 repairs; up to 600 rounds; repairs per action as each kind says.

## By kind of lab

Means a run, all labs of the kind together. Targets: first proofs. Money: what the kind's labs were given; its share of each release shows whether money moves to a kind.

| setup | kind | labs | targets first proved | lemmas or helpers | earnings | spent | money given | share of money by epoch |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | strong | 2 | 28.00 | 148.00 | 2800.00 | $3.95 | $3.93 | 25% → 34% → 36% → 36% |
| Traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | weak | 6 | 30.00 | 268.00 | 3000.00 | $8.06 | $8.07 | 75% → 66% → 64% → 64% |
| Shared library (public at once · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | strong | 2 | 16.00 | 77.00 | 1600.00 | $3.48 | $3.45 | 25% → 18% → 29% → 43% |
| Shared library (public at once · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | weak | 6 | 31.00 | 168.00 | 3100.00 | $8.52 | $8.55 | 75% → 82% → 71% → 58% |
| OSO, α 0.2 (public at once · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | strong | 2 | 17.00 | 169.00 | 3223.92 | $5.02 | $5.01 | 25% → 44% → 46% → 52% |
| OSO, α 0.2 (public at once · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | weak | 6 | 29.00 | 135.00 | 1376.08 | $6.99 | $6.99 | 75% → 56% → 54% → 48% |
| OSO, α 0.2, public when used (public when used in a solved target · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | strong | 2 | 54.00 | 204.00 | 6089.33 | $5.70 | $5.71 | 25% → 47% → 59% → 59% |
| OSO, α 0.2, public when used (public when used in a solved target · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | weak | 6 | 15.00 | 367.00 | 810.67 | $6.32 | $6.29 | 75% → 53% → 41% → 41% |
| OSO, α 0.2, public when used, board shown (public when used in a solved target · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs · board shown) | strong | 2 | 44.00 | 179.00 | 5817.91 | $5.67 | $5.69 | 25% → 47% → 58% → 59% |
| OSO, α 0.2, public when used, board shown (public when used in a solved target · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs · board shown) | weak | 6 | 23.00 | 279.00 | 882.09 | $6.33 | $6.31 | 75% → 53% → 42% → 41% |

Transcripts are not in this repository.

</details>

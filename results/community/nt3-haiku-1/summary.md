# Number theory, chapters 1 to 3 (23 targets), Lean, four setups: traditional, shared library, OSO α 0.2, OSO α 0.2 public when used; 2 strong and 2 weak Claude Haiku labs, $1 a lab, f 0.5 in 4 epochs; one run each (Dec 22)

**Question:** For the same agents, checker and money, does a community prove more targets when value flows back (OSO) than when results are only shared, or kept private until a target is proved?

**Answer:** One run each, no verdict yet. OSO, α 0.2 proved 23.00 targets of 23 a run; Shared library 23.00. Difference: 0.00. OSO, α 0.2, public when used proved 23.00 targets of 23 a run; Shared library 23.00. Difference: 0.00.

![Number theory, chapters 1 to 3 (23 targets), Lean, four setups: traditional, shared library, OSO α 0.2, OSO α 0.2 public when used; 2 strong and 2 weak Claude Haiku labs, $1 a lab, f 0.5 in 4 epochs; one run each (Dec 22)](figures/progress.svg)

| society | OSO parameters | targets proved | money to 2 targets | spent | lemmas proved | built on another lab | lemmas proved twice | targets proved twice | helpers written twice (same name, another lab) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Traditional | public when a target is proved · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs | 23.00 ± 0.00 of 23 | $0.22 (1 of 1 got there) | $2.89 | 269.00 | 68.00 | 77.00 | 10.00 | 46.00 |
| Shared library | public at once · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs | 23.00 ± 0.00 of 23 | $0.09 (1 of 1 got there) | $1.69 | 159.00 | 139.00 | 29.00 | 17.00 | 3.00 |
| OSO, α 0.2 | public at once · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs | 23.00 ± 0.00 of 23 | $0.13 (1 of 1 got there) | $1.53 | 171.00 | 137.00 | 28.00 | 13.00 | 1.00 |
| OSO, α 0.2, public when used | public when used in a solved target · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs | 23.00 ± 0.00 of 23 | $0.12 (1 of 1 got there) | $2.51 | 301.00 | 86.00 | 70.00 | 3.00 | 25.00 |

**Design** (fixed before the run): compared Traditional, Shared library, OSO, α 0.2, OSO, α 0.2, public when used · held the same: the same 4 agents (the single agent: the first, with all the money), $4.00 in all, Lean checks every proof · measure: targets proved by the end of a run, of 23; money to reach 2 targets is shown beside it, higher is better · 1 run per setup, not paired. Cost: $8.62 as charged.

**Caveats:**
- Labs could not stop early: each worked until its money or the rounds ran out, so setups are compared at the same money spent.
- Rewards differ from the current simulation model: the knowledge reward is off (the simulation pays 1 per new bit since v5): Lean has no agreed measure of a result's new knowledge yet, see docs/design.md; value flowing back is split by the lines each parent saves (its own proof's length in symbols), a stand-in for the work it saves (1/p) in the simulation; money follows earnings: the equal part of each epoch's money goes to the labs that have not passed, not to all labs as in the simulation; money in epochs: the same rule as the simulation's release 'epoch' (epochShares, src/engine/rules.ts), but a lab takes at most one turn a round, while a simulated agent spends all the money it has at once, so its attempts bunch at the start of each epoch; labs of different strength: a lab's strength here is its model, its reasoning effort and its repairs, and a stronger lab's turn costs more; in the simulation a weak lab's success chance on hidden lemmas is multiplied by one number (lemmaSkill, docs/equations.md section 4) and every attempt costs the same. Money and rewards follow the same rules on both sides; money follows earnings: since 2026-12-03 a lab finishes a turn it has started and may owe up to one turn's cost, then waits; in the simulation an agent makes only the attempts it can pay for.
- Table values are mean ± standard deviation over runs. Above: means with 95% ranges (Student t), and differences between setups with their 95% ranges; runs are not paired.

<details><summary>Details</summary>

2026-12-21, approved by the user (Claude subscription, no OpenRouter spend). One run per setup, a first look. nt3 (number theory chapters 1 to 3, 23 targets). Setups: traditional (public when a target is proved, α 1), sharing only (public at once, α 1), OSO α 0.2 (public at once), OSO α 0.2 public when used (a lemma is public once a solved target of its author rests on it); m 0, m_bit 0, f 0.5 in 4 epochs. 4 Claude Haiku labs (Claude Code, hooks off): 2 strong (effort high, 2 repairs), 2 weak (effort low, 0 repairs). The nt3 simulation (4ah) assumed DeepSeek labs; its reward rules are unchanged and this run follows them. $1 a lab in reference money, 400 rounds (a Haiku turn costs about $0.003, so money ends the run), labs may not stop, library lookup on. Measures: targets proved of 23; strong labs' share of earnings; lemmas made public and how often used.

![Verified targets for the money](figures/progress.svg)

- **Societies:** single agent (one lab, everyone's money); independent labs (nothing shared, a target counts when any lab proves it); shared library (everything public at once, no value flows back); planner (lab 1 assigns work to the others each round, results shared, nothing flows back); traditional (private until a target is proved); OSO (public at once, value flows back to what a result used; α is the share an author keeps).
- **Agents:** labs of different strength. strong (labs 1, 2): `code:haiku`, effort high, 2 repairs; weak (labs 3, 4): `code:haiku`, effort low, 0 repairs; up to 400 rounds; repairs per action as each kind says.

## By kind of lab

Means a run, all labs of the kind together. Targets: first proofs. Money: what the kind's labs were given; its share of each release shows whether money moves to a kind.

| setup | kind | labs | targets first proved | lemmas or helpers | earnings | spent | money given | share of money by epoch |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Traditional | strong | 2 | 22.00 | 145.00 | 101120.00 | $1.87 | $1.97 | 50% → 75% → 72% |
| Traditional | weak | 2 | 1.00 | 68.00 | 2048.00 | $1.02 | $1.03 | 50% → 25% → 28% |
| Shared library | strong | 2 | 16.00 | 96.00 | 64768.00 | $1.07 | $1.19 | 50% → 69% |
| Shared library | weak | 2 | 7.00 | 62.00 | 38400.00 | $0.61 | $0.81 | 50% → 31% |
| OSO, α 0.2 | strong | 2 | 21.00 | 104.00 | 71853.20 | $1.01 | $1.14 | 50% → 64% |
| OSO, α 0.2 | weak | 2 | 2.00 | 67.00 | 31314.80 | $0.52 | $0.86 | 50% → 36% |
| OSO, α 0.2, public when used | strong | 2 | 21.00 | 160.00 | 102501.59 | $1.68 | $1.99 | 50% → 75% → 74% |
| OSO, α 0.2, public when used | weak | 2 | 2.00 | 90.00 | 666.41 | $0.83 | $1.01 | 50% → 25% → 26% |

Transcripts are not in this repository.

</details>

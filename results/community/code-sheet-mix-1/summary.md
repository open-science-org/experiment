# Spreadsheet engine in ten layers (97 targets), strong and weak labs, money follows earnings, four setups: traditional, shared library, OSO α 0.2, OSO α 0.2 public when used; 2 strong Claude Sonnet and 6 weak Claude Haiku labs, $1.50 a lab, f 0.5 in 4 epochs; one run each (Dec 22 to 23)

**Question:** For the same agents, checker and money, does a community prove more targets when value flows back (OSO) than when results are only shared, or kept private until a target is proved?

**Answer:** One run each, no verdict yet. OSO, α 0.2 (public at once · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) proved 9.00 targets of 97 a run; Shared library (public at once · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) 13.00. Difference: -4.00. OSO, α 0.2, public when used (public when used in a solved target · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) proved 7.00 targets of 97 a run; Shared library (public at once · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) 13.00. Difference: -6.00.

![Spreadsheet engine in ten layers (97 targets), strong and weak labs, money follows earnings, four setups: traditional, shared library, OSO α 0.2, OSO α 0.2 public when used; 2 strong Claude Sonnet and 6 weak Claude Haiku labs, $1.50 a lab, f 0.5 in 4 epochs; one run each (Dec 22 to 23)](figures/progress.svg)

| society | targets proved | money to 2 targets | spent | lemmas proved | built on another lab | lemmas proved twice | targets proved twice | helpers written twice (same name, another lab) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | 5.00 ± 0.00 of 97 | $2.50 (1 of 1 got there) | $8.68 | 230.00 | 73.00 | 0.00 | 0.00 | 37.00 |
| Shared library (public at once · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | 13.00 ± 0.00 of 97 | $1.00 (1 of 1 got there) | $10.32 | 273.00 | 136.00 | 1.00 | 12.00 | 15.00 |
| OSO, α 0.2 (public at once · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | 9.00 ± 0.00 of 97 | $1.48 (1 of 1 got there) | $11.53 | 343.00 | 157.00 | 0.00 | 7.00 | 26.00 |
| OSO, α 0.2, public when used (public when used in a solved target · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | 7.00 ± 0.00 of 97 | $1.60 (1 of 1 got there) | $9.08 | 415.00 | 118.00 | 0.00 | 1.00 | 86.00 |

**Design** (fixed before the run): compared Traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs); Shared library (public at once · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs); OSO, α 0.2 (public at once · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs); OSO, α 0.2, public when used (public when used in a solved target · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) · held the same: the same 8 agents (the single agent: the first, with all the money), $12.00 in all, Lean checks every proof · measure: targets proved by the end of a run, of 97; money to reach 2 targets is shown beside it, higher is better · 1 run per setup, not paired. Cost: $39.62 as charged.

**Caveats:**
- Labs could not stop early: each worked until its money or the rounds ran out, so setups are compared at the same money spent.
- Rewards differ from the current simulation model: code runs (since 2026-12-09): a function counts as used only if it ran while the work was checked, a wrapper passes its share to what it wraps, and a set may fold tiny functions into their users and pay every target the same bounty (code/README.md); the knowledge reward is off (the simulation pays 1 per new bit since v5): Lean has no agreed measure of a result's new knowledge yet, see docs/design.md; value flowing back is split by the lines each parent saves (its own proof's length in symbols), a stand-in for the work it saves (1/p) in the simulation; money follows earnings: the equal part of each epoch's money goes to the labs that have not passed, not to all labs as in the simulation; money in epochs: the same rule as the simulation's release 'epoch' (epochShares, src/engine/rules.ts), but a lab takes at most one turn a round, while a simulated agent spends all the money it has at once, so its attempts bunch at the start of each epoch; labs of different strength: a lab's strength here is its model, its reasoning effort and its repairs, and a stronger lab's turn costs more; in the simulation a weak lab's success chance on hidden lemmas is multiplied by one number (lemmaSkill, docs/equations.md section 4) and every attempt costs the same. Money and rewards follow the same rules on both sides; money follows earnings: since 2026-12-03 a lab finishes a turn it has started and may owe up to one turn's cost, then waits; in the simulation an agent makes only the attempts it can pay for.
- Table values are mean ± standard deviation over runs. Above: means with 95% ranges (Student t), and differences between setups with their 95% ranges; runs are not paired.

<details><summary>Details</summary>

2026-12-22, approved by the user (about $48, stop before $55). One run per setup, a first look. sheet: a spreadsheet engine, 97 targets in 10 layers on hidden shared parts, 290 functions. Setups: traditional (public when a target is proved, α 1), sharing only (public at once, α 1), OSO α 0.2 (public at once), OSO α 0.2 public when used (a helper is public once a solved target of its author uses it); m 0, m_bit 0, f 0.5 in 4 epochs. 8 labs: 2 strong on Claude Sonnet (effort low, 2 repairs), 6 weak on Claude Haiku (effort low, 0 repairs); all labs asked for one small helper a turn; target text in the cached system prompt. $1.50 a lab, labs may not stop, every target pays 100, 400 rounds. Two setups at a time, each pair in a fresh Claude 5-hour window. Measures: targets solved of 97; strong labs' share of earnings; helpers made public and how often used in solved targets. Pair 1 was cut by the Claude usage limit in round 1 (nothing spent) and run again from the start at 23:44. Both pairs ran with PR #170 (labs are told they see every lab's failed tries only when that list is shown).

![Verified targets for the money](figures/progress.svg)

- **Societies:** single agent (one lab, everyone's money); independent labs (nothing shared, a target counts when any lab proves it); shared library (everything public at once, no value flows back); planner (lab 1 assigns work to the others each round, results shared, nothing flows back); traditional (private until a target is proved); OSO (public at once, value flows back to what a result used; α is the share an author keeps).
- **Agents:** labs of different strength. strong (labs 1, 2): `code:sonnet`, effort low, 2 repairs; weak (labs 3, 4, 5, 6, 7, 8): `code:haiku`, effort low, 0 repairs; up to 400 rounds; repairs per action as each kind says.

## By kind of lab

Means a run, all labs of the kind together. Targets: first proofs. Money: what the kind's labs were given; its share of each release shows whether money moves to a kind.

| setup | kind | labs | targets first proved | lemmas or helpers | earnings | spent | money given | share of money by epoch |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | strong | 2 | 0.00 | 21.00 | 0.00 | $2.32 | $2.25 | 25% → 13% → 13% → 25% |
| Traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | weak | 6 | 5.00 | 209.00 | 500.00 | $6.37 | $9.75 | 75% → 88% → 88% → 75% |
| Shared library (public at once · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | strong | 2 | 1.00 | 18.00 | 100.00 | $2.19 | $2.09 | 25% → 20% → 13% → 13% |
| Shared library (public at once · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | weak | 6 | 12.00 | 255.00 | 1200.00 | $8.13 | $9.91 | 75% → 80% → 88% → 88% |
| OSO, α 0.2 (public at once · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | strong | 2 | 1.00 | 42.00 | 229.64 | $3.16 | $3.09 | 25% → 35% → 25% → 18% |
| OSO, α 0.2 (public at once · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | weak | 6 | 8.00 | 301.00 | 670.36 | $8.37 | $8.91 | 75% → 65% → 75% → 82% |
| OSO, α 0.2, public when used (public when used in a solved target · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | strong | 2 | 0.00 | 34.00 | 0.00 | $2.04 | $1.88 | 25% → 13% → 13% → 13% |
| OSO, α 0.2, public when used (public when used in a solved target · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) | weak | 6 | 7.00 | 381.00 | 700.00 | $7.04 | $10.13 | 75% → 88% → 88% → 88% |

Transcripts are not in this repository.

</details>

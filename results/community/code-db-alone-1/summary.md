# SQL database, small size (16 targets): one Claude Haiku lab alone against four labs with the same $1.20, sharing nothing or sharing a library, and one lab alone with half the money as a control; 6 runs per setup, then up to 20 by the spread of step 1 (planned Dec 25)

**Question:** With the same total money, how many targets does each way of organizing the labs solve, and does one lab with half the money solve fewer?

**Answer:** Control, expected above 0 (one lab alone minus one lab with half): 5.27 (95% range 3.12 to 7.42), clear of 0, so the planned comparisons are read. Collective gain (shared library minus one lab alone): -4.27 (95% range -6.11 to -2.42); What sharing adds (shared library minus four labs apart): 3.47 (95% range 2.58 to 4.35).

![SQL database, small size (16 targets): one Claude Haiku lab alone against four labs with the same $1.20, sharing nothing or sharing a library, and one lab alone with half the money as a control; 6 runs per setup, then up to 20 by the spread of step 1 (planned Dec 25)](figures/progress.svg)

| society | targets proved | money to 8 targets | spent | lemmas proved | built on another lab | lemmas proved twice | targets proved twice | helpers written twice (same name, another lab) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Single agent (never shared · α 1 · m 0 · m_bit 0 · f 0 · one lab, all the money) | 13.93 ± 3.08 of 16 | $0.52 (14 of 15 got there) | $0.97 | 65.27 | 0.00 | 0.00 | 0.00 | 0.00 |
| Single agent, half the money (never shared · α 1 · m 0 · m_bit 0 · f 0 · one lab, half the money) | 8.67 ± 2.38 of 16 | $0.47 (14 of 15 got there) | $0.60 | 42.60 | 0.00 | 0.00 | 0.00 | 0.00 |
| Independent labs (never shared · α 1 · m 0 · m_bit 0 · f 0) | 6.20 ± 0.94 of 16 | $1.16 (2 of 15 got there) | $1.21 | 58.67 | 0.00 | 0.00 | 94.47 | 11.73 |
| Shared library (public at once · α 1 · m 0 · m_bit 0 · f 0) | 9.67 ± 1.29 of 16 | $0.80 (15 of 15 got there) | $1.22 | 68.73 | 43.20 | 0.00 | 10.67 | 5.53 |

**Design** (fixed before the run): compared Single agent (never shared · α 1 · m 0 · m_bit 0 · f 0 · one lab, all the money); Single agent, half the money (never shared · α 1 · m 0 · m_bit 0 · f 0 · one lab, half the money); Independent labs (never shared · α 1 · m 0 · m_bit 0 · f 0); Shared library (public at once · α 1 · m 0 · m_bit 0 · f 0) · held the same: the same 4 agents (the single agent: the first, with all the money), $1.20 in all in every setup but one (Single agent, half the money has $0.60), the tests check every function · measure: targets proved by the end of a run, of 16; money to reach 8 targets is shown beside it, higher is better · 15 runs per setup, not paired. Cost: $60.01 as charged.

**Caveats:**
- Labs could not stop early: each worked until its money or the rounds ran out, so setups are compared at the same money spent.
- The exception, by design: Single agent, half the money has $0.60, as a control.
- Rewards differ from the current simulation model: code runs (since 2026-12-09): a function counts as used only if it ran while the work was checked, a wrapper passes its share to what it wraps, and a set may fold tiny functions into their users and pay every target the same bounty (code/README.md); the knowledge reward is off (the simulation pays 1 per new bit since v5): Lean has no agreed measure of a result's new knowledge yet, see docs/design.md; value flowing back is split by the lines each parent saves (its own proof's length in symbols), a stand-in for the work it saves (1/p) in the simulation.

<details><summary>Details</summary>

2026-12-25, proposed in issue #189 (step 1: $25.20 at the reference price; steps 1 and 2 at most $84, hard cap $90). Design fixed in advance (docs/ai-agent-results.md, section 4ar). Set: db (a small SQL database, 16 targets). Setups: one lab alone (single), four labs sharing nothing (independent), four labs with a shared library (shared, public at once, α 1), and as a control one lab alone with half the money (single-half); m 0, m_bit 0, fixed budgets (f 0), knowledge reward off. Claude Haiku labs through Claude Code, effort medium, 2 repairs, library lookup on, budgets shown in turns, labs may not stop, 300 rounds. $1.20 a run at the reference price ($0.30 a lab for four labs), $0.60 for the control. Measure fixed in advance: targets solved of 16 by the end of a run. Planned comparisons, as differences of means with 95% ranges: shared minus single (the collective gain); single minus single-half (the control, expected clearly above 0; if its range includes 0 the other comparisons are not read); shared minus independent (what sharing adds). Gap the run is meant to see: 3 targets. Step 1: 6 runs per setup (24 runs). Then the standard deviation of targets solved, pooled over the single and shared runs, sets the runs per setup: 15.7 × (spread ÷ 3)², rounded up, plus 1. Step 2: further repeats up to that number, at most 20 per setup; if more than 20 would be needed, the run stops after step 1 and reports the smallest gap it could have seen. A run cut by the usage limit is run again from the start and the cut run is not counted; payout audits must balance.

![The comparisons fixed in advance](figures/effects.svg)

![Verified targets for the money](figures/progress.svg)

- **Societies:** single agent (one lab, everyone's money); single agent, half the money (one lab, half of everyone's money); independent labs (nothing shared, a target counts when any lab proves it); shared library (everything public at once, no value flows back); planner (lab 1 assigns work to the others each round, results shared, nothing flows back); traditional (private until a target is proved); OSO (public at once, value flows back to what a result used; α is the share an author keeps).
- **Agents:** `code:haiku`, `code:haiku`, `code:haiku`, `code:haiku`; up to 300 rounds; up to 2 repairs on failing tests per action.

Transcripts are not in this repository.

</details>

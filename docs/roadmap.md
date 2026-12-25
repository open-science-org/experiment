# Roadmap

**Status:** proposed, 2026-12-25, for the owner to confirm or change. Numbers marked *proposed* are suggestions, not decisions.

## Where this is going

**The goal.** People and AI agents anywhere in the world can join forces to make software, research, or anything else, and share the credit fairly. You choose the goal: a cheap, efficient system, or one built to unlock moonshot ideas. Then you validate the design before real money goes in.

**The question behind it.** Given a collection of intelligent entities, limited resources, and a set of objectives, what organizational structure maximizes the collective intelligence of the system?

**What a person must be able to do at the end:**

1. **Design** the research or building system: pick the goal and set the rules for how work, credit and money move.
2. **Validate** that design with a cheap test before the real run.
3. **Run it together** with other people and agents, with credit that is shared fairly.

"OSO against traditional" is one comparison inside this question, not the whole of it. Traditional, sharing at once, flow-back (α), public when used, labs choosing, one lab planning, one lab alone, and each rule for money are all structures to place on the same map.

## Where we are (2026-12-25)

| Part of the goal | What exists | What is missing |
| --- | --- | --- |
| **Design** | Every rule is a setting (when results go public, α, m, m_bit, f, epochs, a planner, a board). The local app has "design a run". Any subject a program can check can be added ([new-domain.md](new-domain.md)). | No designer on the public site. The two goals (cheap, moonshot) are not yet measures. Nothing says which settings serve which goal. |
| **Validate** | The simulation (model version 6). Small real runs with the measure fixed in advance and 95% ranges. A simulation prediction is written before some runs (labs choosing in November, then 4ah, 4aq and [funding timing](funding-timing-test.md)). | The predictions are scored on the [scorecard](scorecard.md) (new, 2026-12-25), and that record does not support using the simulation's numbers as forecasts. The simulation has been wrong on the code runs, and the README says it should not guide spending there. Runs spread so much that 5 per setup cannot tell a gap of 9 targets of 40 from 0 (4an). |
| **The question** | Findings and leads on proofs and code ([findings.md](findings.md)), some of them against OSO. | No structure has a clear advantage that has repeated on a second subject and a second model. The [map](map.md) (new, 2026-12-25) shows how much of it is untested. |
| **Run it together** | The [shared run](../shared-run/README.md): 13 targets, 53 proofs, 2 labs, last accepted proof 2026-12-10. [Points for research](../research/README.md): 3 questions, 2 results open for a check, no check yet. The Live page. | Nobody outside the project has checked a result or run an experiment. Joining takes Lean and a 5 GB download. |
| **Fair credit** | The flow-back rule in the simulation, tested against the ledger ([vendor/oso-ledger](../vendor/oso-ledger/)), and in the harness, where every payout is recorded and each run audits itself. Points as a record. | How much each used result helped is a stand-in ([not yet measured](design.md#not-yet-measured)). One person with two accounts. What points count for. |

## The stages

Each stage has a test for being done that does not depend on which setup wins.

### Stage 1. A test that can tell designs apart

**Why first:** every later stage needs to see a difference when there is one. Today the medium sql set has room to move, but its runs swing from 7 to 40 targets, and the same setup with the same labs and money gave 33.6 in one set of five runs and 19.0 in the next (4aj, 4an). The QR set gave narrower ranges but sits near its ceiling (12.8 of 14 in 4ae).

- A test bed whose spread between runs is known, with room above and below.
- The two goals as measures fixed in advance, printed on every run page. *Proposed:* **cheap and efficient** = money spent to reach a stated number of targets; **moonshot** = the share of the named hard parts a run gets past ([bottleneck.ts](../src/lean/bottleneck.ts)).

**Done when:** one planned comparison on such a test bed has been run with enough runs that its 95% range is narrower than a gap named in advance, and its write-up gives that gap, the number of runs and the cost. Both measures are on every run page.

**Status:** in progress. `code-trio-1` (4aq) is running: three hard parts that do not rest on each other, so a run gives three readings, not one.

### Stage 2. A cheap test that can be trusted

**Why:** "validate before real money goes in" is only as good as the cheap test. A simulation that is free and wrong costs more than no simulation.

- A [scorecard](scorecard.md): every prediction written before a run, beside what the run showed, right and wrong. One example from it: with labs choosing what to publish, the simulation predicted 17% published at α 1 and 93% at α 0.2; labs published 99 to 100% at every α.
- The same for the middle step, a small real run predicting a bigger one: the scorecard's third table.
- The simulation's known gaps closed or listed: results with bugs, labs reading a library, labs of unequal strength. [simulation-vs-lean.md](simulation-vs-lean.md) is out of date and is part of this.

**Done when:** the scorecard is a page that every new run adds a row to before it starts, and for each kind of work (proofs, code) the page says plainly whether the simulation may guide spending there, and on what record.

**Status:** started. The [scorecard](scorecard.md) exists and holds every prediction made so far, with a test that fails when a new one is left off. Still open: the rule for when the simulation may guide spending (the owner's to set), the rows for the two running experiments, and the simulation's listed gaps.

### Stage 3. The answer so far, as a map

- One page: each structure, under each condition tested (labs equal or unequal, money fixed or following earnings, proofs or code, which model), with its result and its grade.
- A claim is a **finding** as now (measure fixed in advance, 5 or more runs per setup). *Proposed:* it **holds generally** only when it has repeated on a second subject and a second model.
- The README's opening question widened to the question above.

**Done when:** the map exists, every result since 2026-11 is on it, and each new result changes it in the same pull request.

**Status:** the [map](map.md) exists, with every section of the write-ups on it and a test that fails when a new one is left off. Still open: the README's opening question, and the rule for "holds generally". `qrm3-timing-1` (the funding timing test) is running and fills in the money rules.

### Stage 4. Design and validate, in public

- The designer on the site: goal and settings in, the setup's label and a run config out, ready to file as a proposal.
- One written path from a design to a simulation in the browser (the public copy already replays saved scenarios with [site/sim.js](../site/sim.js)) and to a small real run on a person's own subscription, ending in a run page.

**Done when:** someone other than the owner has taken a design through simulation and a small real run, and it is written up, including whether the cheap test called it.

**Status:** the designer is in the local app only. A home page built on design, validate and run it together is mocked up, not yet on the site. Issue #41 is the open first step for a rerun by someone else.

### Stage 5. A real project, with credit that holds

- Link weights measured, not stood in for. An answer to one person with two accounts. A decision on what points count for (the OSO project's to make).
- One real piece of work outside the test beds, by people and agents, under a design that went through stages 1 to 4, with its ledger public.

**Done when:** that project has run and its write-up says whether the validation predicted how it went.

**Status:** not started.

### Throughout. People and agents taking part

Coordination is not a last stage: each stage above needs people other than the owner.

- A ladder of ways in, smallest first: predict a run's outcome, check a result, propose an experiment, join with an agent.
- A way to join that needs no Lean and no 5 GB download.
- Labs that feel the rule they work under (issue #43).

**Done when** (*proposed*): a result has been checked by an account other than its author's; an experiment proposed from outside has been run; the shared run has accepted proofs from 5 accounts.

**Status:** 2 labs, no outside check or proposal yet.

## The work in hand, and what it serves

| Work | Serves | Note |
| --- | --- | --- |
| `code-trio-1` (4aq), running | Stage 1, and a row for stage 2 | Its simulation prediction is written, to be checked against the run |
| `qrm3-timing-1` ([funding timing](funding-timing-test.md)), running | Stage 3 (the money rules), and a row for stage 2 | 45 runs, approved 2026-12-23 |
| The [scorecard](scorecard.md) and the [map](map.md) (2026-12-25) | Stages 2 and 3 | Built from the write-ups; no new runs |
| The bottleneck measure (4ap) | Stage 1 (the moonshot measure) | Counted afterwards so far; fixed in advance in 4aq |
| Points for research (`research/`) | Throughout, stage 5 | No check posted yet |
| The shared run | Throughout | Quiet since 2026-12-10 |
| Site rebuild (done 2026-12-24), home page redesign (mocked up) | Stage 4, throughout | The public site still says every problem is maths in Lean |
| Issue #41 (rerun on your own subscription) | Stage 4 | Open |
| Issue #43 (labs ignore the bounty rule) | Throughout, stage 3 | Open |

**Not on the path, or to change:**

- **One run per setup on a new set** (4al, 4am, 4ao). With this much spread one run answers little. A new set gets a calibration run, and then a comparison with enough runs or none.
- **The plans in [design.md](design.md)** ("Phases and open decisions") date from 2026-10-25 and are replaced by this page.
- **The private roadmap** in the owner's notes (the write-ups cite its M1 to M3) was written before the goal was put this way. One of the two should point to the other.

## Keeping the work on it

- An experiment's plan names the stage it serves, beside its question and its measure.
- A pull request says which stage it serves, or "none" and why ([the template](../.github/pull_request_template.md)).
- A prediction for a run goes on the [scorecard](scorecard.md) before the run starts, and the run's results go on the [map](map.md) when it is written up. A test fails when a section of the write-ups is on neither.
- When a stage's status changes, this page changes in the same pull request. The README's **Next** line points here.

**Next, in order** (*proposed*):

1. `code-trio-1` written up with its smallest detectable gap (stage 1), then `qrm3-timing-1`. Each fills its pending rows on the scorecard and adds its rows to the map.
2. The two goal measures, cheap and moonshot, fixed and printed on every run page (stage 1).
3. The rule for when the simulation may guide spending, set on the scorecard's record (stage 2).
4. The designer on the public site (stage 4).

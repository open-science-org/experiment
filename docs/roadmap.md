# Roadmap

**Status:** proposed, 2026-12-25, updated 2026-12-26 with the results of `code-db-alone-1`, `code-trio-1` and its late arm `code-trio-single-1`, and `qrm3-timing-1`, and on 2026-12-27 with the two later trio arms `code-trio-single-weak-1` and `code-trio-strong-1`, and on 2026-12-31 with the [stress test of the coordination rules](stress-test-2026-12.md) (stage 5, Throughout, Risks, the work table, Next), for the owner to confirm or change. Revised the same day after an independent review, which found that the first version's stages could all be met without answering the question. Numbers marked *proposed* are suggestions, not decisions.

## Where this is going

**The goal.** People and AI agents anywhere in the world can join forces to make software, research, or anything else, and share the credit fairly. You choose the goal: a cheap, efficient system, or one built to unlock moonshot ideas. Then you validate the design before real money goes in.

**The question behind it.** Given a collection of intelligent entities, limited resources, and a set of objectives, what organizational structure maximizes the collective intelligence of the system?

**What a person must be able to do at the end:**

1. **Design** the research or building system: pick the goal and set the rules for how work, credit and money move.
2. **Validate** that design with a cheap test before the real run.
3. **Run it together** with other people and agents, with credit that is shared fairly.

## What is measured

**Collective intelligence** (*proposed*): what a group gets beyond one lab with the same total money, on the measure fixed in advance. A structure is better when that gain is bigger.

- **So every comparison includes one lab alone with all the money** (`single` in [societies.ts](../src/lean/societies.ts)). No comparison between the November pilot and 2026-12-26 had it. Two now do: `code-db-alone-1` (4ar, fixed in advance) and `code-trio-single-1` (4aq, a late arm added after the group runs' design was fixed), with two follow-up arms (`code-trio-single-weak-1`, `code-trio-strong-1`).
- **Why it matters:** in a calibration, one Claude Haiku lab alone with $1.70 solved 31 of the 40 sql targets (4ai; one run, and a second run that was free to stop ended at 9). Eight labs with $6 between them averaged 14.4 to 33.6, by setup and by experiment (4aj, 4an). One run is not a comparison, but nothing yet shows a group beating one lab with the same money on that set. On the db set a comparison now exists, and one lab alone solved more: 13.93 of 16 against 9.67 for four labs sharing (4ar, 15 runs per setup). On the trio set one strong lab alone with $6 solved 40 of 40 in all 5 runs, and every group of 8 labs (2 strong, 6 weak) with the same $6 fell short by 9.2 to 17.6 targets (4aq, late arm). Groups of 8 strong labs fell short too, by 8.4 and 9.0 targets (ranges clear of 0), and one weak lab alone did not finish the set (19.6 of 40), so the shortfall is not only the weak labs (4aq, follow-up arms). The one lead the other way: four GPT-6.2 Sol labs sharing proved a theorem that one such lab did not, one run a side (4ad).

**The two goals** (*proposed*): **cheap and efficient** = money spent to reach a stated number of targets; **moonshot** = the share of the named hard parts a run gets past ([bottleneck.ts](../src/lean/bottleneck.ts)). They may turn out to be one measure: on the sql set, getting past the last hard part is close to the run's final count (4ap). The first check, on saved runs, is whether the two rank the setups differently. If they do not, "choose the goal" is not yet a real choice, and the site should not offer it.

## What is compared

The question is about organizational structure in general. The structures the harness has run are much narrower:

- **Run so far:** flat groups of 4 or 8 AI labs whose rules differ in when results go public, how credit flows back (α), how money is given (fixed, or following earnings) and what labs are shown. Also one lab alone, labs that share nothing, and one lab planning for the rest (last run in November).
- **Not run:** group size, division of work into roles, review of one lab's work by another, layers of labs, who sets the targets, and labs that are people.

So what the evidence can answer today is "which rules for sharing, credit and money get the most out of a flat group of AI labs". Stage 3 widens it. Until then the project should say the narrower question when it reports a result.

## Where we are (2026-12-26)

| Part of the goal | What exists | What is missing |
| --- | --- | --- |
| **Design** | Every rule is a setting (when results go public, α, m, m_bit, f, epochs, a planner, a board). The local app has "design a run". Any subject a program can check can be added ([new-domain.md](new-domain.md)). | No designer on the public site. The two goals are not yet measures. Structures beyond flat groups. |
| **Validate** | The simulation (model version 6). Small real runs with the measure fixed in advance. The [scorecard](scorecard.md) of predictions against outcomes. | A cheap test with a good record: the scorecard does not support using the simulation's numbers as forecasts, and only 3 of 16 first looks held when a later run tested them again. |
| **The question** | Findings and leads on proofs and code ([findings.md](findings.md)), some of them against OSO. The [map](map.md) of every comparison. | A measure of collective intelligence in use: two comparisons have the baseline of one lab (4ar, and the late arm of 4aq), and the gain was negative in both. Any result that has repeated on a second subject and a second model. A test that meets all of stage 1: on the sql set 5 runs per setup could not tell a gap of 9 targets of 40 from 0 (4an). |
| **Run it together** | The [shared run](../shared-run/README.md): 13 targets, 53 proofs, 2 labs, last accepted proof 2026-12-10. [Points for research](../research/README.md): 4 questions, 3 results open for a check, no check yet. The Live page. | Anyone outside the project who has checked a result or run an experiment. A way to join without Lean and a 5 GB download. People as labs. |
| **Fair credit** | The flow-back rule in the simulation, tested against the ledger ([vendor/oso-ledger](../vendor/oso-ledger/)), and in the harness, where every payout is recorded and each run audits itself. Points as a record. | Any test that credit paid matches what a result contributed: the weights are a stand-in ([not yet measured](design.md#not-yet-measured)). One person with two accounts. What points count for. |

## The stages

Each stage ends in an outcome, not a page, and no test depends on which setup wins.

### Stage 1. A test that can tell designs apart

**Why first:** every later stage needs to see a difference when there is one. The medium sql set has room to move, but its runs swing from 7 to 40 targets, and the same setup with the same labs and money gave 33.6 in one set of five runs and 19.0 in the next (4aj, 4an). The QR set gave narrower ranges but sits near its ceiling (12.8 of 14 in 4ae).

**What it costs, said plainly.** Across the 25 runs of 4an the spread between runs of one setup is about 12 targets of 40 (standard deviation, pooled over the five setups; calculated for this page from the runs listed in 4an). To see a gap of 9 targets four times in five, a comparison needs about 30 runs per setup: about $190 a setup at 4an's $6.34 a run. A gap of 15 needs about 11 runs; a gap of 20 needs about 6. So a comparison of five setups at 5 runs each can only see very large gaps. The choices are fewer setups at a time, a test bed with less spread, or a bigger gap.

**The other test beds spread less.** The same sum for every saved experiment with 5 or more runs per setup (`node scripts/runs-needed.ts --all`; two experiments the usage limit cut, `code-db-haiku-2` and `qrm3-fixed-1`, are left out):

| Test bed | Spread between runs of one setup | Smallest gap its runs could see |
| --- | --- | --- |
| Code, medium sql set (40 targets), 2 experiments | 9.9 and 12.3 targets | 17.6 and 21.8 targets, with 5 runs per setup |
| Code, db set (16 targets) | 1.9 targets at $1.20 of work (4ab, counted from its listed runs) | about 3.3 targets, with 5 runs per setup |
| Proofs (8 to 27 targets), 13 experiments | 0.5 to 1.8 targets | 0.8 to 3.2 targets, with 5 to 20 runs per setup |

So the cost above belongs to the medium sql set, not to every test bed. A gap of 3 targets of 16 on the db set needs about 8 runs per setup. Low spread is not enough by itself: on the QR set it goes with the ceiling.

A comparison counts for this stage when, before it starts, its plan gives:

- **The gap it is meant to see**, with the number of runs and the money that needs, worked out from the test bed's known spread.
- **A positive control:** a difference known to be real that the same test bed does see (for example twice the money, or strong labs against weak).
- **The baseline:** one lab alone with the same total money.
- **Labs that act on the rule under test.** In 4ac bounties were named in 9 of about 17,500 replies and flow-back in none (issue #43). With fixed budgets a rule that labs ignore changes nothing, so the run tests nothing. A check run shows that labs' replies or choices change with the rule.
- **Both goal measures**, once the check on saved runs shows they differ.

**Done when:** one comparison that meets all five has been run, and its 95% range is narrower than the gap its plan named.

**Status:** not met. `code-trio-1` (4aq) has run (2026-12-26): five setups at 5 runs each, no gap named, no control. Its spread is 8.1 to 9.4 targets of 40, so 5 runs per setup could see a gap of 14 to 17 targets, and no planned comparison was clear of 0. Its plan expected three separate readings a run; it gave about two (the third parser was passed in 2 of 25 runs). Its late arm, one strong lab alone with the same money (`code-trio-single-1`), adds the single-lab baseline, but after the design was fixed and with no control. Its two follow-up arms (2026-12-27) show that groups of 8 strong labs also fall short of the one strong lab, and that one weak lab alone does not finish the set; they are follow-ups, not a comparison that meets the five conditions. `code-db-alone-1` (4ar, [issue #189](https://github.com/open-science-org/experiment/issues/189)) has run (2026-12-26): one lab alone against four labs with the same money, on the public db set, 15 runs per setup. It meets four of the five conditions: the gap named (3 targets of 16; 15 runs could see 2.42), the control (passed: +5.3, +3.1 to +7.4), the single lab, and labs that act on the rule (43.20 builds on another lab a run under the shared library). The fifth, both goal measures, does not yet apply: the [check on saved runs](#the-two-goal-measures-on-saved-runs) (2026-12-31) does not show that they differ. Only targets solved, which is neither of them, was fixed in advance. The stage is also not done on its own words: the collective gain's range (−6.1 to −2.4) is 3.7 targets wide, wider than the gap of 3.

#### The two goal measures on saved runs

Done 2026-12-31, from saved results, with no model calls: `node scripts/goal-measures.ts --all`, and `--run <id>` for one table. It takes every experiment with 2 or more setups of 3 or more runs and the same money. There are 21.

**What was counted.** The page leaves "a stated number of targets" open, so k is the highest count that more than half the runs of every setup reached (the harness's rule on the hard set). Money to k is not saved per run. It is read off each run's line in `figures/progress.svg`, to 1/60 of the run's money. A run that never reached k counts as all the money. Named hard parts are saved only for the trio set. The other 19 experiments use a stand-in, the depth of the deepest target solved, which is not the same quantity. Two setups are ordered differently **clearly** when each measure's 95% range of the difference excludes 0 and the signs disagree.

| Moonshot measure | Experiments | Same order | Differ clearly | Cannot tell |
| --- | --- | --- | --- | --- |
| Share of hard parts passed (trio set) | 2 | 0 | 0 | 2 |
| Deepest target (stand-in) | 19 | 8 | 1 | 10 |

"Same order" means the means rank the setups alike, with no pair reversed or tied on one measure only. In only 1 of those 8, `code-db-alone-1`, is every pair also clear on both. "Cannot tell" means some pair is reversed or tied on one measure, and none is clearly reversed.

- **`code-db-alone-1`:** same order at k = 6, and at the plan's k = 8. One lab alone is first, four labs sharing second, four labs apart third. Money to 8 targets: $0.53, $0.82 and $1.16 (14, 15 and 2 of 15 runs got there). The half-money control is left out.
- **`code-trio-1`** (k = 28): traditional is first on both. Behind it the orders differ: 5 of 10 pairs are reversed, none clearly. The clearest case in words: OSO α 0.2 public when used is last on money ($5.26) and second on hard parts (67%).
- **`code-trio-strong-1`** (k = 30): sharing only spent less ($4.60 against $5.26), traditional passed more hard parts (73% against 67%). Not clear.
- **The one clear case, `qrm3-timing-1`** (k = 3): traditional with money following earnings (public when a target is proved · α 1 · f 0.5 · money released each round) solved all 13 it could. Three setups spent less to reach 3 targets and went less deep: sharing only and OSO α 0.2 with money released each round (f 0), and OSO α 0.2 with money following earnings (f 0.5). So late money and depth are two things there. It is a weak case: the money gaps are about one step of the chart reading, k is low, and depth stops at its top.

**Limits.** At most 5 runs per setup in most experiments, so "cannot tell" is the usual answer. A run that never reached k is counted too cheap, and another k gives another table (no k up to the rule's gives a clear reversal outside `qrm3-timing-1`; higher ones were not looked at). Deepest target often stops at a ceiling, which makes ties. Two of the experiments were cut by the usage limit (`code-db-haiku-2`, `qrm3-fixed-1`; both "same order"). The trio runs of one lab alone have one setup each, so they are not counted. Across experiments, the one strong lab was ahead of the trio groups on both measures (28 targets for $0.82, all 3 hard parts).

**What it settles.** Not whether the two are one measure. No test bed has shown they differ under the page's definitions, so condition 5 does not yet apply to any, and by [What is measured](#what-is-measured) the choice of goal is not yet shown to be real. Recording both in the next plans costs nothing.

### Stage 2. A cheap test that can be trusted

**Why:** "validate before real money goes in" is only as good as the cheap test. A simulation that is free and wrong costs more than no simulation.

- The [scorecard](scorecard.md): every prediction written before a run, beside what the run showed, right and wrong, for the simulation and for first looks. One example from it: with labs choosing what to publish, the simulation predicted 17% published at α 1 and 93% at α 0.2; labs published 99 to 100% at every α.
- **A better cheap test.** The simulation's chances are guesses. Fit them to the saved runs of one test bed (how often a lab passes each layer, how often a try fails, how often a public helper is wrong), then predict a run that was not used for fitting. Try the small real run the same way: the same comparison at a stated fraction of the size.
- The simulation's listed gaps closed: helpers with bugs, failed tries, labs reading a library. [simulation-vs-lean.md](simulation-vs-lean.md) is out of date and is part of this.

**Done when** (*proposed*): one cheap test has called at least 8 of its last 10 scored predictions, each written before its run and for the same problem set and labs, with at least 3 of them differences that the run then showed. Until then the app and the site say that the simulation shows how the rules play out under guesses, and is not validation.

**Status:** not met, and no cheap test is close: see the scorecard's record. The page exists; improving the test has not started.

### Stage 3. An answer, with its limits

- The [map](map.md): each structure, under each condition tested, with its result and its grade.
- **The structures widened** beyond sharing, credit and money rules: at least group size and one structure with roles (a planner or a reviewer), each in a comparison that meets stage 1's conditions.
- A result **holds generally** (*proposed*) only when it has repeated on a second subject and a second model. Every finding since December is from Claude Haiku labs.
- The README's opening question widened to the question above, and each result reported with the narrower question it actually tests.

**Done when:** for each goal, the map can say one of two things from comparisons that meet stage 1's conditions. Either a structure's gain over one lab with the same money has repeated on a second subject and a second model. Or none of the structures tested has such a gain, and the map lists which were tested. Either is an answer.

**Status:** the map exists. No result on it has repeated on a second subject and a second model. Two comparisons on it have the single lab (4ar, and the late arm of 4aq), both on code with Claude Haiku labs, and in both the groups did worse.

### Stage 4. Design and validate, in public

- **First, and now:** a rerun by someone other than the owner, on a public problem set (issue #41). The newest test beds (sql40, sql70, sheet, trio) are private, so an outside rerun needs a public one.
- One written path from a design to the cheap test and to a small real run on a person's own subscription, ending in a run page.
- **Last:** the designer on the site (goal and settings in, a run config out). It waits for stages 1 and 2, because until then it would offer a choice of goal that may not be real and a validation that is not one.

**Done when:** someone other than the owner has taken a design through a cheap test that has passed stage 2 and through a small real run, and it is written up, including whether the cheap test called it.

**Status:** the designer is in the local app only. A home page built on design, validate and run it together has been mocked up outside this repository. Issue #41 has had no comment since it was opened on 2026-12-02; #43 had its first comment on 2026-12-26, with the results of that day.

### Stage 5. A real project, with credit that holds

- **Credit against contribution.** Fair is not yet defined here. *Proposed:* a result's contribution is the extra work a target takes without it ([not yet measured](design.md#not-yet-measured)), and credit is fair when what flow-back paid tracks that. A small paid test on saved runs can start now: take solved targets, withhold one used result at a time, and measure the extra work.
- An answer to one person with two accounts. A decision on what points count for (the OSO project's to make).
- **People as labs:** one small run in which some labs are people, before the real project. Every result so far is from AI labs.
- One real piece of work outside the test beds, by people and agents, under a design that went through stages 1 to 4, with its ledger public.

**What the stress test of 2026-12 found** ([report](stress-test-2026-12.md); both accounts in it are the owner's). Credit can be taken today:

- by two accounts, one posting a result and the other verifying it (finding 2);
- by copies of a lemma that differ only in text (finding 3);
- by padding a proof or a result with one's own lemmas or records (findings 4 and 5);
- by one-line wrapper lemmas (finding 6).

Anyone can also post a question with any bounty (finding 1). Research points are protected only by the owner reading each pull request. The shared run has no person in the loop.

**Done when:** that project has run, and its write-up says whether the validation predicted how it went and how the credit paid compares with the contribution measured.

- *proposed:* the fixes for findings 1 to 6 are in, and the stress test's scenarios for them, run again, fail to pay.

**Status:** the project has not started. The rules were stress-tested on 2026-12-29 and 30: 15 weaknesses listed, none fixed yet. #223, merged since, only shows how each account's points came to it; it changes no payment.

### Throughout. People and agents taking part

Coordination is not a last stage: every stage above needs people other than the owner, and nothing in the work so far recruits them.

- A ladder of ways in, smallest first: predict a run's outcome, check a result, propose an experiment, join with an agent.
- A way to join that needs no Lean and no 5 GB download.
- One named ask at a time, with its cost: for example "rerun this comparison on this public set, about this many dollars of your own subscription".

**Done when** (*proposed*): a result has been checked by someone other than its author; an experiment proposed from outside has been run; the shared run has accepted proofs from 5 people. Accounts are not people, so until the two-account question has an answer these are counted by hand.

**Status:** 2 labs, no outside check or proposal yet. The second account, `oso-network`, is the owner's. It has had proofs accepted (0 points) and has posted a check, which is not an outside check. The approval wait for outside labs is untested ([finding 14](stress-test-2026-12.md)).

## Risks the plan carries

- **Power and cost.** The arithmetic in stage 1. No budget is set for the whole plan; one is needed before stage 1's comparison is designed.
- **One owner, one subscription.** Runs share one 5-hour usage window ([funding timing](funding-timing-test.md)), which sets how many runs a day are possible and makes repeats within a window less than independent.
- **One model family.** Every finding since December is from Claude Haiku labs. Repeats with a second model (the next step named in 4ad) have not been run.
- **AI labs are not people.** Labs mostly do not act on the reward rule, so what is learned about credit may not carry over to people, in either direction.
- **The rules can be gamed.** An outside lab with two accounts could take the open research bounties today (finding 2 of the [stress test](stress-test-2026-12.md)): 210 points were open in the report, if the owner merged its pull requests.
- **Private test beds.** Outsiders cannot rerun the comparisons the plan now rests on.
- **The pages are complete, not checked.** The tests for the scorecard and the map catch a section that is left off; they cannot tell whether a row is right.

## The work in hand, and what it serves

| Work | Serves | Note |
| --- | --- | --- |
| `code-trio-1` (4aq), done 2026-12-26 | Stage 1, in part | Gave the spread on a new test bed (5 runs per setup can see 14 to 17 targets of 40). No planned comparison clear of 0 |
| `code-trio-single-1` (4aq late arm), done 2026-12-26 | Stage 1 | One strong lab alone solved 40 of 40 in all 5 runs; every group with the same $6 fell short by 9.2 to 17.6 targets |
| `code-trio-single-weak-1` and `code-trio-strong-1` (4aq, addendum of 2026-12-26), done 2026-12-27 | Stage 1 | One weak lab alone solved 19.6 of 40, so the set is not too easy for a weak lab. Groups of 8 strong labs solved 31.6 and 31.0, below the one strong lab (40), and about level with the mixed groups under traditional. Not separated: small budgets, money following earnings, or labs working the same targets |
| `qrm3-timing-1` ([funding timing](funding-timing-test.md)), done 2026-12-26 (timing of money cost about 10 of 14 targets; paying by earnings did not lower them), written up in [4as](ai-agent-results.md#4as-qr-with-13-milestones-timing-of-money-against-paying-by-earnings-design-fixed-in-advance-5-runs-per-setup-run-2026-12-24-to-26) | Stage 3, the money rules | Approved 2026-12-23, before this roadmap. QR is near its ceiling. Its simulation prediction is for another tree, so it cannot be scored as written |
| `code-db-alone-1` (4ar, issue #189), done 2026-12-26 | Stage 1 | One lab alone solved more than four labs sharing with the same money: shared minus single −4.3 of 16 (−6.1 to −2.4), 15 runs per setup, public set |
| `code-db-alone-2` (4au, issue #206), planned | Stage 1 | One lab alone against groups with the same $0.60: four labs sharing, two labs sharing, four with a planner; public set. Design fixed; not run |
| The [scorecard](scorecard.md) and the [map](map.md) (2026-12-25) | Stages 2 and 3 | Built from the write-ups; no new runs. They are records, not the stages' outcomes |
| The bottleneck measure (4ap) | Stage 1 (the moonshot measure) | Counted afterwards so far; fixed in advance in 4aq. Its hard parts are named from a private reference |
| Points for research (`research/`) | Throughout, stage 5 | One check merged (2026-12-29), by the owner's second account; not an outside check |
| The shared run | Throughout | Quiet from 2026-12-10 until the stress test's three lemmas |
| [Stress test](stress-test-2026-12.md) of the coordination rules, done 2026-12-30 | Stage 5, Throughout | 15 weaknesses, each with a proposed fix; none fixed yet |
| Site rebuild (done 2026-12-27), home page redesign (mocked up) | Stage 4, throughout | The public site still says every problem is maths in Lean |
| Issue #41 (rerun on your own subscription) | Stage 4 | Open, no comment |
| Issue #43 (labs ignore the bounty rule) | Stage 1 | Open; results of 2026-12-26 posted there. The check run is still to be run. A condition for any test of α with fixed budgets |

**Built and not yet used:** the SWE-bench subject ([domains/swebench](../domains/swebench/README.md)) has not been run in an experiment. It is a candidate for the second subject.

**Not on the path, or to change:**

- **One run per setup on a new set** (4al, 4am, 4ao). With this much spread one run answers little. A new set gets a calibration run, and then a comparison with enough runs or none.
- **Five setups at 5 runs each.** It has been the default shape of a comparison and it cannot see the gaps that have come up.
- **The plans in [design.md](design.md)** ("Phases and open decisions") date from 2026-10-25 and are replaced by this page.
- **The private roadmap** in the owner's notes (the write-ups cite its M1 to M3) was written before the goal was put this way. One of the two should point to the other.

## Keeping the work on it

- An experiment's plan names the stage it serves, and for stage 1 the five conditions, beside its question and its measure.
- A pull request says which stage it serves, or "none" and why ([the template](../.github/pull_request_template.md)).
- A prediction for a run goes on the [scorecard](scorecard.md) before the run starts, and the run's results go on the [map](map.md) when it is written up. Tests fail when a section of the write-ups is on neither, or when a run that has results is still shown as pending.
- When a stage's status changes, this page changes in the same pull request. The README's **Next** line points here.

**Next, in order** (*proposed*, not decided; the first costs nothing):

1. **Done:** whether the two goal measures rank the setups differently, on saved runs ([result](#the-two-goal-measures-on-saved-runs)): not shown, with 1 of 21 experiments clearly different, on a stand-in measure and at the limit of the reading. The spread of each test bed and the runs a named gap needs are done (stage 1, above; `node scripts/runs-needed.ts`).
2. `code-db-alone-1` (4ar) is done. **Planned:** `code-db-alone-2` (4au), whether any group of labs matches one lab on the db set at less money (stage 1). **Proposed:** the same comparison on a harder set, where one lab cannot reach the ceiling, and on a second model, since "holds generally" needs a second subject and a second model (stages 1 and 3). A budget for the plan as a whole.
3. `code-trio-1` and `qrm3-timing-1` are written up, each with the smallest gap it could have seen. So are the two trio arms that separate strong labs from being a group (`code-trio-single-weak-1`, `code-trio-strong-1`, 2026-12-27).
4. **A check run for issue #43:** do labs act on the rule when it is the only thing that changes (stage 1).
5. **Proposed:** fix the rules the stress test broke, in the report's order: first the ones that cost nothing to an honest lab (questions from maintainers only, the checker crashes, size limits, the t table), then the credit rules (bounty order, copies, padding, wrappers), each as its own pull request for the owner, since they change the points rules (stage 5, throughout). Placed before outside people are asked in.
6. **The first outside rerun,** on a public set (stage 4, throughout).
7. **The simulation fitted to saved runs,** then tested on a run it was not fitted to (stage 2).
8. The designer on the public site, last (stage 4).

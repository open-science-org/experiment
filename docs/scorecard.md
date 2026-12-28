# Scorecard: predictions against outcomes

**Status:** 2026-12-26.

The project wants a design checked by a cheap test before real money goes in. That is only as good as the cheap test's record. This page puts what was predicted before a real run beside what the run then showed, right and wrong alike. It is the first step of [Stage 2 of the roadmap](roadmap.md#stage-2-a-cheap-test-that-can-be-trusted).

## How a row is scored

- There is one row per experiment per claim, not per run. A claim is one predicted difference between two setups, or one set of predicted levels (such as shares).
- A prediction is **written for a run** when the run's own plan or write-up names it as its prediction or as the reason for its design.
- **Written before** means the prediction was committed before the run it is compared with started. "git" means the commit history shows it. "As the write-up says" means git cannot show it and the write-up's word is used. Dates are commit dates.
- A simulation run after the real result on the same question is listed in [its own table](#run-afterwards-not-scored) and not scored.
- Only measures that the plan or write-up named as predicted are scored. Other columns in a saved simulation output are not.

| Verdict | Meaning |
| --- | --- |
| Called | A difference was predicted, and the run's 95% range excludes 0 on the predicted side. Or no range of the difference was computed and the two setups' own 95% ranges do not overlap, on the predicted side. |
| Missed | The range excludes 0 on the other side. Or "no difference" was predicted and the range excludes 0. Or a level was predicted on the same scale as the run measures, and it lies outside the run's 95% range or far from what every run showed. Or, in Table A only, a difference of a stated size was predicted for this run, the run's 95% range includes 0, and the predicted size lies outside that range: the run could have seen a gap that size and did not. |
| Not contradicted | "No clear difference" was predicted and the run, with 5 or more runs per setup, has a range that includes 0 and is narrow enough to test it (*proposed*: half-width at most 10% of the measure's scale). |
| Not settled | A difference was predicted and the run's range includes 0 (in Table A, the range includes the predicted size as well). Or "no difference" was predicted and the range is too wide to test it, or the measure has no fixed scale. Or a difference, or no difference, was predicted and the run had fewer than 5 runs per setup. |
| Pending | The run has not finished. |
| Not comparable | The prediction was not written for this run, and the run differs from it in problem set or money rule. A prediction written for a run is scored against that run even when the labs turned out stronger or weaker than guessed: guessing the labs is part of predicting. |

Table B, and any row whose prediction was made on another problem set, are scored on direction only, because the sizes come from other graphs.

The margin for "no difference" is *proposed*. The scale of targets of N is N, and of a share is 100 points. Lemmas cited and dollars have no fixed scale. For future runs, the gap named in the run's plan ([roadmap, stage 1](roadmap.md#stage-1-a-test-that-can-tell-designs-apart)) takes the margin's place.

The rules are applied as written. Where a row does not fit them, its note says so. One thing to know about Table B: its claims were made on generated idea graphs with formula agents, with equal money each round (f 0) and a knowledge reward. They are stated as general claims and were not written for any one run. A different money rule is not used to set a row aside: each row gives its f, and [the record](#the-record-so-far) counts f 0 apart. This is stricter on the simulation than the Not comparable rule above.

A range is the 95% range as the source gives it. A difference is "first minus second". Widths are the upper end minus the lower end.

## Setups

| Name used here | When results go public | α | m | m_bit | f |
| --- | --- | --- | --- | --- | --- |
| Traditional | when a target is proved | 1 | 0 | 0 | 0 or 0.5 |
| Sharing only (also "shared library") | at once | 1 | 0 | 0 | 0 or 0.5 |
| OSO α 0.8 | at once | 0.8 | 0 | 0 | 0 |
| OSO α 0.2 | at once | 0.2 | 0 | 0 | 0 or 0.5 |
| Public when used, α 1 | when used in a solved target | 1 | 0 | 0 | 0.5 |
| OSO α 0.2, public when used | when used in a solved target | 0.2 | 0 | 0 | 0.5 |
| Labs choose | when the lab says so | 1, 0.8 or 0.2 | 0 | by proof size, or 0 | 0 |

f is 0 or 0.5 as each row says. The pilot and the first cheap race paid m 1. The simulation behind the README's claims pays a knowledge reward of 1 per new bit.

## Table A: predictions written for a run

### Proofs (Lean)

| Prediction | Written | Run | What the run showed | Verdict |
| --- | --- | --- | --- | --- |
| Labs choose: 17%, 20% and 93% of lemmas published at once at α 1, 0.8 and 0.2, a rise of 76 points from α 1 to α 0.2 | 2026-11-07: [matched simulation](../results/lean-tree-choice-matched/summary.md). git shows it before the results; before the start, as the write-up says | lean-m3, [4c](ai-agent-results.md#4c-labs-choose-what-to-publish-2026-11-08-roadmap-m3), 10 per setup | 99% (98–100%), 99% (97–100%) and 100% (99–100%). α 0.2 minus α 1: +1 point (−1 to +2). The share was at the top at every α. All three levels are outside their ranges, and the range of the difference includes 0 and leaves out the predicted gap. | Missed |
| Reward off: 16%, 16% and 93% of lemmas published at once at α 1, 0.8 and 0.2; the plan's measure is α 0.2 minus α 1 | 2026-11-08: [matched simulation, reward off](../results/lean-tree-choice-matched-off/summary.md). git shows it before the results; before the start, as the write-up says | lean-m3-off, [4h](ai-agent-results.md#4h-labs-choose-knowledge-reward-off-2026-11-09-to-10), 10 per setup | +35 points (−18 to +87). Went the predicted way; the range includes both 0 and the predicted gap (93% against 16%). The levels: α 0.2 93% (84–100%), matched; α 1 58% (7–100%), with 16% inside a 93-point range; α 0.8 63% (31–94%), with 16% outside it. | Not settled |
| nt3, 2 strong and 2 weak labs, money follows earnings: traditional 6.8, sharing only 18.5, OSO α 0.2 18.9 targets of 23 (the write-up of the run reads this as "about 19 of 23" and 7) | 2026-12-10, git: [4ah](ai-agent-results.md#4ah-before-the-nt3-runs-what-the-simulation-predicts-no-model-runs-2026-12-10), written "before the nt3 runs", run of 2026-12-22 | nt3-haiku-1, [4al](ai-agent-results.md#4al-lean-number-theory-set-strong-and-weak-labs-money-follows-earnings-one-run-each-2026-12-22), 1 | 23, 23, 23. Every setup was at the ceiling, far above what was predicted: the guessed labs were weaker than Claude Haiku. | Missed |
| nt3: sharing only far ahead of traditional (18.5 against 6.8) | the same | nt3-haiku-1, [4al](ai-agent-results.md#4al-lean-number-theory-set-strong-and-weak-labs-money-follows-earnings-one-run-each-2026-12-22), 1 | 23 and 23 targets; money to all 23: $1.68 and $2.88. One run each. On money it went the predicted way; targets were tied at the ceiling. | Not settled |
| nt3: OSO α 0.2 a little ahead of sharing only, +0.4 (0.0 to +0.8) | the same | nt3-haiku-1, [4al](ai-agent-results.md#4al-lean-number-theory-set-strong-and-weak-labs-money-follows-earnings-one-run-each-2026-12-22), 1 | 23 and 23; money to all 23: $1.53 and $1.68; to 12: $0.92 and $0.57. One run each. Mixed: OSO ahead to all 23, behind to 12. | Not settled |
| nt3: public when used gives no gain over traditional (public when used 6.8, OSO α 0.2 public when used 6.1, traditional 6.8) | 2026-12-18, git: [simulation](../results/sim-nt3/labs-2s2w-gap-0.1/eta-0.6-x-10694-used/summary.md) | nt3-haiku-1, [4al](ai-agent-results.md#4al-lean-number-theory-set-strong-and-weak-labs-money-follows-earnings-one-run-each-2026-12-22), 1 | 23 targets in both; money to all 23: traditional $2.88, OSO α 0.2 public when used $2.51. One run each. It went a little toward a gain on money; the write-up reads the two as alike. | Not settled |
| Funding rules: the timing of money changes nothing (traditional 5.1 at the start and 5.3 each round; sharing only 21.6 and 21.6; OSO α 0.2 21.5 and 21.6) | 2026-12-23, git: [funding timing test](funding-timing-test.md#what-the-simulation-predicts-free-before-any-run) | qrm3-timing-1, [4as](ai-agent-results.md#4as-qr-with-13-milestones-timing-of-money-against-paying-by-earnings-design-fixed-in-advance-5-runs-per-setup-run-2026-12-24-to-26), 5 per setup | All at the start minus released each round (both f 0): traditional +9.8 (+9.2 to +10.4), sharing only +9.8 (+9.2 to +10.4), OSO α 0.2 +9.6 (+8.9 to +10.3) targets of 14. Releasing money each round cut targets in every setup. Written for this run on the nt3 tree, while the run is on qrm3, so scored on direction only: no difference was predicted, and every range excludes 0. | Missed |
| Funding rules: paying by earnings helps traditional only (5.3 at f 0 and 10.2 at f 0.5; sharing only 21.6 and 21.6; OSO α 0.2 21.6 and 21.6) | the same | qrm3-timing-1, [4as](ai-agent-results.md#4as-qr-with-13-milestones-timing-of-money-against-paying-by-earnings-design-fixed-in-advance-5-runs-per-setup-run-2026-12-24-to-26), 5 per setup | f 0.5 minus f 0 (both released each round): traditional +9.8 (+9.2 to +10.4), sharing only +8.6 (+5.2 to +12.0), OSO α 0.2 +3.8 (−0.5 to +8.1). Traditional went the predicted way; but paying by earnings also raised sharing only, where no difference was predicted, and its range excludes 0. Scored on direction only (same note). | Missed |

An earlier simulation of 12 mixed agents on the Lean tree (36%, 43% and 91% published at once, [first simulation](../results/lean-tree-choice/summary.md)) was replaced by the matched one before the results, so it has no row of its own.

Predicted for nt3 and never run, so not scored ([4ah](ai-agent-results.md#4ah-before-the-nt3-runs-what-the-simulation-predicts-no-model-runs-2026-12-10)): with 4 identical labs OSO α 0.2 adds nothing to sharing only; with equal money and labs of different strength it is worse.

### Code

[4aj](ai-agent-results.md#4aj-coding-sql-set-medium-size-strong-and-weak-labs-money-follows-earnings-five-runs-each-2026-12-11-to-15) calls itself the case the simulation picked for OSO ([4ah](ai-agent-results.md#4ah-before-the-nt3-runs-what-the-simulation-predicts-no-model-runs-2026-12-10)), so that prediction was written for it. It was made on the nt3 proof tree, not on the sql set, so its rows are scored on direction only. Its claim that sharing only is far ahead of traditional is scored once, in Table B claim 1.

| Prediction | Written | Run | What the run showed | Verdict |
| --- | --- | --- | --- | --- |
| Strong and weak labs, money follows earnings: OSO α 0.2 ahead of sharing only (+0.4 with 2 strong of 4, +3.0 with 1 strong of 4, nt3) | 2026-12-10, git: [4ah](ai-agent-results.md#4ah-before-the-nt3-runs-what-the-simulation-predicts-no-model-runs-2026-12-10) | code-sql40-haiku-3, [4aj](ai-agent-results.md#4aj-coding-sql-set-medium-size-strong-and-weak-labs-money-follows-earnings-five-runs-each-2026-12-11-to-15), 5 | +5.6 (−13.9 to +25.1) targets of 40, 2 strong of 8. Went the predicted way. | Not settled |
| Flow-back keeps money with the strong labs: 65% of later money under OSO α 0.2, 34% under sharing only (nt3) | the same | code-sql40-haiku-3, [4aj](ai-agent-results.md#4aj-coding-sql-set-medium-size-strong-and-weak-labs-money-follows-earnings-five-runs-each-2026-12-11-to-15), 5 | Strong labs' share of all earnings 66% (58 to 75) against 21% (1 to 41); of the epoch 2 money 44% against 17%. No range of the difference was computed; the two ranges do not overlap. A share of money, not targets. | Called |
| Public when used gives no gain over traditional (nt3) | 2026-12-18, git: [simulation](../results/sim-nt3/labs-2s2w-gap-0.1/eta-0.6-x-10694-used/summary.md), before the run of 2026-12-20 | code-sql40-five-1, [4ak](ai-agent-results.md#4ak-coding-sql-set-medium-size-public-when-used-and-the-track-record-two-runs-each-2026-12-20-to-21), 2 | Written for this run: the run's write-up names it as what the simulation predicted, and it was saved with the change that added the setup. Another problem set, so direction only. OSO α 0.2 public when used 40 and 39 of 40, traditional 14 and 28: it went against the prediction, on 2 runs. [4am](ai-agent-results.md#4am-coding-sql-set-large-size-five-setups-the-board-included-one-run-each-2026-12-21-to-22) (one run) and [4an](ai-agent-results.md#4an-coding-sql-set-medium-size-confirmation-of-4ak-design-fixed-in-advance-5-runs-per-setup-planned-2026-12-23) (5 runs, OSO α 0.2 public when used 33.6 against traditional 19.0, not a planned comparison) followed. | Not settled |
| trio set: OSO α 0.2 public when used and public when used α 1 share of the 3 parsers passed: 50% (47 to 52) against 54% (52 to 57) | 2026-12-24, git and the write-up: [4aq](ai-agent-results.md#4aq-coding-trio-set-three-tools-that-share-nothing-getting-past-three-separate-parsers-design-fixed-in-advance-5-runs-per-setup-planned-2026-12-24) | code-trio-1, [4aq](ai-agent-results.md#4aq-coding-trio-set-three-tools-that-share-nothing-getting-past-three-separate-parsers-design-fixed-in-advance-5-runs-per-setup-planned-2026-12-24), 5 | 67% (37 to 96) against 53% (16 to 90); the difference +13 points (−34 to +61). Both levels are inside the run's ranges, and the predicted −4 points is inside the range of the difference, which is too wide to test it. | Not settled |
| trio set: OSO α 0.2 public when used well behind OSO α 0.2: 50% (47 to 52) against 95% (94 to 97) | the same | code-trio-1, [4aq](ai-agent-results.md#4aq-coding-trio-set-three-tools-that-share-nothing-getting-past-three-separate-parsers-design-fixed-in-advance-5-runs-per-setup-planned-2026-12-24), 5 | 67% (37 to 96) against 47% (10 to 84): the difference +20 points (−27 to +67) went the other way. The predicted −45 points lies outside that range, and 95% lies outside OSO α 0.2's range. | Missed |
| trio set: sharing only far ahead of traditional: 99% (99 to 100) against 54% (52 to 57); targets of 40: 35.2 against 24.2 | the same | code-trio-1, [4aq](ai-agent-results.md#4aq-coding-trio-set-three-tools-that-share-nothing-getting-past-three-separate-parsers-design-fixed-in-advance-5-runs-per-setup-planned-2026-12-24), 5 | 47% (10 to 84) against 73% (55 to 92): −27 points (−68 to +15); targets 23.2 against 30.0, −6.8 (−23.1 to +9.5). It went the other way. The predicted +45 points and +11.0 targets lie outside the ranges, and 99% lies outside sharing only's range. | Missed |
| trio set: public when used α 1 the same as traditional: 54% (52 to 57) in both | the same | code-trio-1, [4aq](ai-agent-results.md#4aq-coding-trio-set-three-tools-that-share-nothing-getting-past-three-separate-parsers-design-fixed-in-advance-5-runs-per-setup-planned-2026-12-24), 5 | 53% (16 to 90) against 73% (55 to 92): −20 points (−61 to +21), too wide to test "no difference". The predicted 54% for traditional lies just outside its range (54.8% to 91.9%), so the rule for a level gives Missed, by under one point; on the difference alone it would be Not settled. | Missed |
| db set, simulation: collective gain, shared library minus one lab alone, 0.0 (0.0 to 0.0) targets of 16, at money set so that four sharing labs solve 7.4 (4ab at $1.20 of work) | 2026-12-25, [4ar](ai-agent-results.md#4ar-coding-db-set-one-lab-alone-against-four-labs-with-the-same-money-design-fixed-in-advance-6-to-20-runs-per-setup-planned-2026-12-25), before any run | code-db-alone-1, [4ar](ai-agent-results.md#4ar-coding-db-set-one-lab-alone-against-four-labs-with-the-same-money-design-fixed-in-advance-6-to-20-runs-per-setup-planned-2026-12-25), 15 | Shared minus single −4.3 (−6.1 to −2.4) targets of 16. "No difference" was predicted and the range excludes 0: one lab alone was ahead. | Missed |
| db set, simulation: control, one lab minus one lab with half the money, +1.3 (1.3 to 1.3) targets of 16, at the same fitted money | 2026-12-25, [4ar](ai-agent-results.md#4ar-coding-db-set-one-lab-alone-against-four-labs-with-the-same-money-design-fixed-in-advance-6-to-20-runs-per-setup-planned-2026-12-25), before any run | code-db-alone-1, [4ar](ai-agent-results.md#4ar-coding-db-set-one-lab-alone-against-four-labs-with-the-same-money-design-fixed-in-advance-6-to-20-runs-per-setup-planned-2026-12-25), 15 | +5.3 (+3.1 to +7.4). The range excludes 0 on the predicted side. The size was far too small: the range leaves out +1.3. By the rules above, a size outside the range counts as a miss only when the range includes 0. | Called |
| db set, simulation: what sharing adds, shared library minus four labs sharing nothing, +3.8 (3.7 to 3.8) targets of 16, at the same fitted money | 2026-12-25, [4ar](ai-agent-results.md#4ar-coding-db-set-one-lab-alone-against-four-labs-with-the-same-money-design-fixed-in-advance-6-to-20-runs-per-setup-planned-2026-12-25), before any run | code-db-alone-1, [4ar](ai-agent-results.md#4ar-coding-db-set-one-lab-alone-against-four-labs-with-the-same-money-design-fixed-in-advance-6-to-20-runs-per-setup-planned-2026-12-25), 15 | +3.5 (+2.6 to +4.3). The range excludes 0 on the predicted side. The predicted size is inside it. | Called |
| db set at $0.80, simulation: control, one lab minus one lab with half the money, +2.2 (2.2 to 2.3) targets of 16, at the money fitted for 4ar, mapped in proportion | 2026-12-28, [4au](ai-agent-results.md#4au-coding-db-set-can-any-way-of-organising-four-labs-match-one-lab-alone-design-fixed-in-advance-planned-2026-12-28), before any run | code-db-alone-2, [4au](ai-agent-results.md#4au-coding-db-set-can-any-way-of-organising-four-labs-match-one-lab-alone-design-fixed-in-advance-planned-2026-12-28), planned, 6 to 15 | Not run yet. | Pending |
| db set at $0.80, simulation: shared library minus one lab alone, 0.0 (0.0 to 0.0) targets of 16, at the same money | 2026-12-28, [4au](ai-agent-results.md#4au-coding-db-set-can-any-way-of-organising-four-labs-match-one-lab-alone-design-fixed-in-advance-planned-2026-12-28), before any run | code-db-alone-2, [4au](ai-agent-results.md#4au-coding-db-set-can-any-way-of-organising-four-labs-match-one-lab-alone-design-fixed-in-advance-planned-2026-12-28), planned, 6 to 15 | Not run yet. | Pending |

### Stated expectations of a proposer (not the simulation)

These are a proposer's own expectations, written before the run, in the issue that proposed it. They are scored by the same rules and counted apart from the simulation's record, so the two can be compared.

| Prediction | Written | Run | What the run showed | Verdict |
| --- | --- | --- | --- | --- |
| db set, the proposer's stated expectation (a), control: one lab with $1.20 solves at least 3 more targets than one lab with $0.60 | 2026-12-25, [issue #189](https://github.com/open-science-org/experiment/issues/189) and [4ar](ai-agent-results.md#4ar-coding-db-set-one-lab-alone-against-four-labs-with-the-same-money-design-fixed-in-advance-6-to-20-runs-per-setup-planned-2026-12-25), before any run | code-db-alone-1, [4ar](ai-agent-results.md#4ar-coding-db-set-one-lab-alone-against-four-labs-with-the-same-money-design-fixed-in-advance-6-to-20-runs-per-setup-planned-2026-12-25), 15 | +5.3 (+3.1 to +7.4). The range excludes 0 on the predicted side, and all of it is above 3. | Called |
| db set, the proposer's stated expectation (b), collective gain: no gap of 3; shared library minus one lab alone between 0 and +3 targets of 16, with a range that includes 0 or sits below 3 | 2026-12-25, [issue #189](https://github.com/open-science-org/experiment/issues/189) and [4ar](ai-agent-results.md#4ar-coding-db-set-one-lab-alone-against-four-labs-with-the-same-money-design-fixed-in-advance-6-to-20-runs-per-setup-planned-2026-12-25), before any run | code-db-alone-1, [4ar](ai-agent-results.md#4ar-coding-db-set-one-lab-alone-against-four-labs-with-the-same-money-design-fixed-in-advance-6-to-20-runs-per-setup-planned-2026-12-25), 15 | −4.3 (−6.1 to −2.4). No gap, and a difference of 0 to +3, was expected; the range excludes 0 on the other side. The range does sit below 3, as the last words of the prediction allow, but only because it is below 0. One lab solved 13.93 (near 6 was expected) and the shared library 9.67 (near 7 to 8). | Missed |
| db set, the proposer's stated expectation (c), what sharing adds: the shared library solves at least 3 more targets than four labs sharing nothing (expected about 4 of 16) | 2026-12-25, [issue #189](https://github.com/open-science-org/experiment/issues/189) and [4ar](ai-agent-results.md#4ar-coding-db-set-one-lab-alone-against-four-labs-with-the-same-money-design-fixed-in-advance-6-to-20-runs-per-setup-planned-2026-12-25), before any run | code-db-alone-1, [4ar](ai-agent-results.md#4ar-coding-db-set-one-lab-alone-against-four-labs-with-the-same-money-design-fixed-in-advance-6-to-20-runs-per-setup-planned-2026-12-25), 15 | +3.5 (+2.6 to +4.3). The range excludes 0 on the predicted side. The mean is above 3; the range reaches below 3, to +2.6. About 4 was expected. | Called |
| db set at $0.80, the proposer's stated expectation (a), control: one lab alone solves at least 3 more targets than one lab with half the money | 2026-12-28, [issue #206](https://github.com/open-science-org/experiment/issues/206) and [4au](ai-agent-results.md#4au-coding-db-set-can-any-way-of-organising-four-labs-match-one-lab-alone-design-fixed-in-advance-planned-2026-12-28), before any run | code-db-alone-2, [4au](ai-agent-results.md#4au-coding-db-set-can-any-way-of-organising-four-labs-match-one-lab-alone-design-fixed-in-advance-planned-2026-12-28), planned, 6 to 15 | Not run yet. | Pending |
| db set at $0.80, the proposer's stated expectation (b): shared library minus one lab alone is −3 or lower | 2026-12-28, [issue #206](https://github.com/open-science-org/experiment/issues/206) and [4au](ai-agent-results.md#4au-coding-db-set-can-any-way-of-organising-four-labs-match-one-lab-alone-design-fixed-in-advance-planned-2026-12-28), before any run | code-db-alone-2, [4au](ai-agent-results.md#4au-coding-db-set-can-any-way-of-organising-four-labs-match-one-lab-alone-design-fixed-in-advance-planned-2026-12-28), planned, 6 to 15 | Not run yet. | Pending |
| db set at $0.80, the proposer's stated expectation (c): OSO α 0.2 minus shared library is between −2 and +2 | 2026-12-28, [issue #206](https://github.com/open-science-org/experiment/issues/206) and [4au](ai-agent-results.md#4au-coding-db-set-can-any-way-of-organising-four-labs-match-one-lab-alone-design-fixed-in-advance-planned-2026-12-28), before any run | code-db-alone-2, [4au](ai-agent-results.md#4au-coding-db-set-can-any-way-of-organising-four-labs-match-one-lab-alone-design-fixed-in-advance-planned-2026-12-28), planned, 6 to 15 | Not run yet. | Pending |
| db set at $0.80, the proposer's stated expectation (d): plain planner minus shared library is between −3 and +1 | 2026-12-28, [issue #206](https://github.com/open-science-org/experiment/issues/206) and [4au](ai-agent-results.md#4au-coding-db-set-can-any-way-of-organising-four-labs-match-one-lab-alone-design-fixed-in-advance-planned-2026-12-28), before any run | code-db-alone-2, [4au](ai-agent-results.md#4au-coding-db-set-can-any-way-of-organising-four-labs-match-one-lab-alone-design-fixed-in-advance-planned-2026-12-28), planned, 6 to 15 | Not run yet. | Pending |

## Table B: the standing claims against the real comparisons

The claims are the [README's simulation findings](../README.md#simulations-model-version-6-october-2026) 2 to 5 and the [findings list](findings.md#simulation), written in October, before most AI-lab runs. A real comparison is listed when its measure was fixed in advance and it had 5 or more runs per setup. Many of these runs also appear in Table A or C, so the rows on this page are not independent.

### Proofs (Lean)

**Claim 1. Sharing at once gets further than traditional** (README 2: both targets solved, against 0.1). Sharing only against traditional.

| Run | f | What the run showed | Verdict |
| --- | --- | --- | --- |
| Spend all, lean-main-b, [4](ai-agent-results.md#4-spend-all-labs-must-spend-all-their-money-2026-11-07), 20 per setup | 0 | Traditional minus shared −0.05 (−0.50 to +0.40) targets of 8. Traditional ran later, and the prompts differed by more than the rules. | Not settled |
| May quit, lean-part-a, [4b](ai-agent-results.md#4b-may-quit-labs-may-stop-early-2026-11-08), 10 | 0 | 5.0 (4.3–5.7) shared, 5.0 (4.4–5.6) traditional. No range of the difference was computed. | Not settled |
| QR fixed budgets, qrm3-fixed-1b, [4ae](ai-agent-results.md#4ae-qr-with-13-milestones-fixed-budgets-five-runs-each-2026-12-04), 5 | 0 | +1.4 (+0.5 to +2.3) targets of 14. Near a ceiling; sharing was handicapped by a library fault; traditional ran a day later. | Called |
| The same with the library looked up, qrm3-lookup-1f, [4ag](ai-agent-results.md#4ag-qr-with-13-milestones-fixed-budgets-with-the-harness-looking-the-library-up-five-runs-each-2026-12-06-to-10), 5 | 0 | Work to the 12th target, the measure fixed in advance: sharing only minus traditional −$1.86 (−3.05 to −0.68). Targets, not the fixed measure: +1.6 (+0.9 to +2.3). Near a ceiling for sharing. | Called |
| QR money follows earnings, qrm3-follow-2, [4ac](ai-agent-results.md#4ac-qr-with-13-milestones-money-follows-earnings-repeat-with-whole-turns-five-runs-each-2026-12-03-to-04), 5 | 0.5 | Traditional minus shared +3.8 (+0.1 to +7.5). The library fault was present; [4ag](ai-agent-results.md#4ag-qr-with-13-milestones-fixed-budgets-with-the-harness-looking-the-library-up-five-runs-each-2026-12-06-to-10) later found it was not the main cause. Traditional ran two days later. | Missed |

Not counted: test-qrm2-haiku-3 ([4x](ai-agent-results.md#4x-qr-with-milestones-claude-haiku-labs-five-runs-each-2026-12-01-to-02), 5 per setup), an exploratory `test-` run that the write-up heads "Not a test of OSO: the labs ignored its rule". Shared library 7.0 of 11, traditional 5.0 (sd 1.9).

The same claim with OSO α 0.2 in place of sharing only, from the same runs and not counted: OSO minus traditional +0.8 (−0.1 to +1.7) in [4ae](ai-agent-results.md#4ae-qr-with-13-milestones-fixed-budgets-five-runs-each-2026-12-04) and +1.2 (+0.2 to +2.2) in [4ag](ai-agent-results.md#4ag-qr-with-13-milestones-fixed-budgets-with-the-harness-looking-the-library-up-five-runs-each-2026-12-06-to-10); traditional minus OSO +6.4 (+3.3 to +9.5) in [4ac](ai-agent-results.md#4ac-qr-with-13-milestones-money-follows-earnings-repeat-with-whole-turns-five-runs-each-2026-12-03-to-04). The first cheap race ([2](ai-agent-results.md#2-oso-against-traditional-4-deepseek-labs), 5 paired runs, m 1) had OSO at 2.0 hard targets of 4 and traditional at 1.6, no clear difference. [4i](ai-agent-results.md#4i-labs-choose-on-the-bigger-set-knowledge-reward-off-2026-11-22-to-23) compared labs who chose what to publish with traditional (+1.2, range −0.3 to +2.7); sharing there was not set by the rules, so it is not counted.

**Claim 2. With the sharing rule set, α barely matters** (README 2; findings: "With the rules deciding, α changes little"). OSO α 0.2 against sharing only. Read as a prediction of no clear difference.

| Run | f | What the run showed | Verdict |
| --- | --- | --- | --- |
| Spend all, lean-main-b, [4](ai-agent-results.md#4-spend-all-labs-must-spend-all-their-money-2026-11-07), 20 | 0 | +0.40 (−0.13 to +0.93) targets of 8, half-width 6.6% of the scale. OSO α 0.8 −0.05 (−0.59 to +0.49). Prompts differed by more than the rules. | Not contradicted |
| Fair-prompt check, lean-b5, [4a](ai-agent-results.md#4a-fair-prompt-check-2026-11-07-to-08), 10 | 0 | The planned measure, B5: +0.10 (−0.28 to +0.45), half-width 36.5% of the scale: too wide to test a prediction of no difference. Targets +0.5 (−0.4 to +1.4), half-width 11.25%, also too wide. | Not settled |
| May quit, lean-part-a, [4b](ai-agent-results.md#4b-may-quit-labs-may-stop-early-2026-11-08), 10 | 0 | +0.0 (−0.8 to +0.8) targets of 8, half-width 10% of the scale, just inside the margin. | Not contradicted |
| Harder targets, lean-hard-2, [4g](ai-agent-results.md#4g-harder-targets-main-run-2026-11-09), 5 | 0 | Median money to 7 targets: $0.484 against $0.335. No range, and dollars have no scale. | Not settled |
| E1, lean-e1, [4k](ai-agent-results.md#4k-e1-reward-instruction-or-seeing-earnings-2026-11-24-to-25), 5 | 0 | Lemmas cited later, the measure fixed in advance: +3.8 (−1.9 to +9.5). No scale. It measures groundwork, not how far research gets. | Not settled |
| The repeat with whole turns, qrm3-follow-2, [4ac](ai-agent-results.md#4ac-qr-with-13-milestones-money-follows-earnings-repeat-with-whole-turns-five-runs-each-2026-12-03-to-04), 5 | 0.5 | −2.6 (−5.1 to −0.1). Clean runs; the library fault was present. | Missed |
| QR fixed budgets, qrm3-fixed-1b, [4ae](ai-agent-results.md#4ae-qr-with-13-milestones-fixed-budgets-five-runs-each-2026-12-04), 5 | 0 | −0.6 (−1.4 to +0.2) targets of 14, half-width 5.7% of the scale. Near a ceiling; library fault. | Not contradicted |
| The same with the library looked up, qrm3-lookup-1f, [4ag](ai-agent-results.md#4ag-qr-with-13-milestones-fixed-budgets-with-the-harness-looking-the-library-up-five-runs-each-2026-12-06-to-10), 5 | 0 | Work to the 12th target, the measure fixed in advance: +$0.50 (−0.09 to +1.09), no scale. Targets, not the fixed measure: −0.4 (−1.1 to +0.3). | Not settled |

Not counted, two runs. test-qrm2-haiku-3 ([4x](ai-agent-results.md#4x-qr-with-milestones-claude-haiku-labs-five-runs-each-2026-12-01-to-02)): OSO minus shared −2.8 (95% range −5.5 to −0.1). The write-up heads it "Not a test of OSO: the labs ignored its rule", reads no evidence about flow-back either way, and finds the gap consistent with chance. qrm3-follow-1 ([4aa](ai-agent-results.md#4aa-qr-with-13-milestones-money-follows-earnings-five-runs-each-2026-12-02-to-03), f 0.5): −0.8 (−2.4 to +0.8). The write-up heads it "Not a clean test of flow-back: the funding rule starved the labs" and says the range is too narrow because OSO's score never moved.

**Claim 3. Flow-back makes agents choose to share** (README 3: 24% of ideas at α 1, 66% at α 0.2). Share of lemmas published at once, α 0.2 minus α 1, labs choosing.

| Run | f | What the run showed | Verdict |
| --- | --- | --- | --- |
| Labs choose, lean-m3, [4c](ai-agent-results.md#4c-labs-choose-what-to-publish-2026-11-08-roadmap-m3), 10 | 0 | +1 point (−1 to +2). Publishing was paid, and labs published nearly everything at every α. | Not settled |
| Reward off, lean-m3-off, [4h](ai-agent-results.md#4h-labs-choose-knowledge-reward-off-2026-11-09-to-10), 10 | 0 | +35 points (−18 to +87). Labs proved only 8 lemmas at α 1. | Not settled |
| Bigger set, reward off, lean-big-1, [4i](ai-agent-results.md#4i-labs-choose-on-the-bigger-set-knowledge-reward-off-2026-11-22-to-23), 5 | 0 | +4 points (−3 to +12). | Not settled |

**Claim 4. Traditional needs 3.5× to 5.7× the money to solve half the targets** (README 4). The sets differ from the simulation's graphs, so only the direction is scored, on runs whose fixed measure was money.

| Run | f | What the run showed | Verdict |
| --- | --- | --- | --- |
| Harder targets, lean-hard-2, [4g](ai-agent-results.md#4g-harder-targets-main-run-2026-11-09), 5 | 0 | Median money to 7 of 11: traditional $0.418, sharing only $0.335, OSO α 0.2 $0.484. No range. Traditional ran later at a higher price per token. | Not settled |

The library-lookup run (qrm3-lookup-1f, [4ag](ai-agent-results.md#4ag-qr-with-13-milestones-fixed-budgets-with-the-harness-looking-the-library-up-five-runs-each-2026-12-06-to-10)) had money as its fixed measure too. It is scored once, under claim 1. As a size it was $3.35 traditional against $1.48 sharing only, with a run that did not get there counted as $4: well short of 3.5 times.

### Code

**Claim 1. Sharing at once gets further than traditional.**

| Run | f | What the run showed | Verdict |
| --- | --- | --- | --- |
| sql medium, code-sql40-haiku-3, [4aj](ai-agent-results.md#4aj-coding-sql-set-medium-size-strong-and-weak-labs-money-follows-earnings-five-runs-each-2026-12-11-to-15), 5 | 0.5 | Sharing only minus traditional −19.2 (−33.7 to −4.7) targets of 40. Labs of two strengths. | Missed |
| sql medium again, code-sql40-confirm-1, [4an](ai-agent-results.md#4an-coding-sql-set-medium-size-confirmation-of-4ak-design-fixed-in-advance-5-runs-per-setup-planned-2026-12-23), 5 | 0.5 | +0.4 (−25.5 to +26.3). | Not settled |
| trio set, code-trio-1, [4aq](ai-agent-results.md#4aq-coding-trio-set-three-tools-that-share-nothing-getting-past-three-separate-parsers-design-fixed-in-advance-5-runs-per-setup-planned-2026-12-24), 5 | 0.5 | The plan's measure, share of the 3 parsers passed: sharing only minus traditional −27 points (−68 to +15); targets of 40 −6.8 (−23.1 to +9.5). Went the other way; both ranges include 0. | Not settled |

The db set's five-run comparison ([4ab](ai-agent-results.md#4ab-coding-db-set-five-runs-each-cut-short-by-the-usage-limit-2026-12-03)) was cut short before its fixed measure was obtained, so it is not counted. Looked at afterwards, shared minus traditional was −0.4 (−4.1 to +3.3).

**Claim 2. With the sharing rule set, α barely matters.**

| Run | f | What the run showed | Verdict |
| --- | --- | --- | --- |
| sql medium again, code-sql40-confirm-1, [4an](ai-agent-results.md#4an-coding-sql-set-medium-size-confirmation-of-4ak-design-fixed-in-advance-5-runs-per-setup-planned-2026-12-23), 5 | 0.5 | OSO α 0.2 minus sharing only +5.4 (−16.7 to +27.5) targets of 40, half-width 55.25% of the scale: too wide to test a prediction of no difference. Not a planned comparison. | Not settled |
| The same run, public when used, [4an](ai-agent-results.md#4an-coding-sql-set-medium-size-confirmation-of-4ak-design-fixed-in-advance-5-runs-per-setup-planned-2026-12-23), 5 | 0.5 | OSO α 0.2 public when used minus public when used α 1: +8.8 (−9.9 to +27.5), half-width 46.75% of the scale: too wide to test a prediction of no difference. The planned flow-back comparison. | Not settled |
| trio set, code-trio-1, [4aq](ai-agent-results.md#4aq-coding-trio-set-three-tools-that-share-nothing-getting-past-three-separate-parsers-design-fixed-in-advance-5-runs-per-setup-planned-2026-12-24), 5 | 0.5 | Share of the 3 parsers passed, OSO α 0.2 minus sharing only: 0 points (−52 to +52), half-width 52 points of 100: too wide to test a prediction of no difference. Not a planned comparison. | Not settled |
| The same run, public when used, [4aq](ai-agent-results.md#4aq-coding-trio-set-three-tools-that-share-nothing-getting-past-three-separate-parsers-design-fixed-in-advance-5-runs-per-setup-planned-2026-12-24), 5 | 0.5 | OSO α 0.2 public when used minus public when used α 1: +13 points (−34 to +61), half-width 47 points of 100: too wide. The planned flow-back comparison. | Not settled |

Not counted here: code-sql40-haiku-3 ([4aj](ai-agent-results.md#4aj-coding-sql-set-medium-size-strong-and-weak-labs-money-follows-earnings-five-runs-each-2026-12-11-to-15)), OSO α 0.2 minus sharing only +5.6 (−13.9 to +25.1). For that mix of labs and money rule the simulation's own, more specific prediction was a gain for OSO ([4ah](ai-agent-results.md#4ah-before-the-nt3-runs-what-the-simulation-predicts-no-model-runs-2026-12-10)), scored in Table A.

Claims 3 and 4 have no real comparison on code.

### Claims with no real test yet

- README 5, where OSO does not win: on easy graphs sharing is cheaper but gets no further, and at α 0 agents drift into dead ends. α 0 has not been run. No run named a set as easy in advance. ([4ae](ai-agent-results.md#4ae-qr-with-13-milestones-fixed-budgets-five-runs-each-2026-12-04) ran near a ceiling and sharing still got further; it is not scored here.)
- Findings: the knowledge reward matters once agents choose and money follows earnings. Not run with AI labs.
- Findings: the nt3 lead is scored in Table A.

## Table C: first looks against their confirmations

The middle step: does a small or exploratory real run predict a later one? The last column uses these words, applied as written.

| Word | Meaning |
| --- | --- |
| Held | The later run's 95% range excludes 0 on the first look's side. |
| Reversed | It excludes 0 on the other side. |
| Not shown | The later run's range includes 0, or it gave no range, or it had fewer than 5 runs per setup, or it was cut short. |
| Pending | The later run has not finished. |
| Not comparable | The later run changes the money rule, though the first look was not about money, so it cannot test it. A bigger or different set does not count: it is a fair test of a first look. |

| First look | Later run | What it showed | Did it hold? |
| --- | --- | --- | --- |
| Pilot, 2 runs: OSO α 0.2 proved the most targets, 6 of 8 ([3](ai-agent-results.md#3-seven-setups-pilot-2026-11-07)) | Spend all, 20 per setup ([4](ai-agent-results.md#4-spend-all-labs-must-spend-all-their-money-2026-11-07)) | +0.40 (−0.13 to +0.93) over sharing only | Not shown. Mean went the first look's way. |
| Cheap race: traditional proved the same work twice about 20 times a run ([2](ai-agent-results.md#2-oso-against-traditional-4-deepseek-labs)) | Spend all ([4](ai-agent-results.md#4-spend-all-labs-must-spend-all-their-money-2026-11-07)) | 0.4 times, shared library 0.2; repeated work was not the fixed measure | Not shown. No range; traditional still a little higher, by far less. |
| Spend all, picked afterwards: B5 proved 11 of 20 under OSO α 0.2, 0 under sharing only ([4](ai-agent-results.md#4-spend-all-labs-must-spend-all-their-money-2026-11-07)) | Fair-prompt check, B5 fixed in advance, 10 per setup ([4a](ai-agent-results.md#4a-fair-prompt-check-2026-11-07-to-08)) | +0.10 (−0.28 to +0.45). The money a lab got changed too. | Not shown. Mean went the first look's way. |
| Spend all: more lemmas with flow-back, 13.8 against 7.2 ([4](ai-agent-results.md#4-spend-all-labs-must-spend-all-their-money-2026-11-07)) | E1, lemmas cited later fixed in advance, bigger set ([4k](ai-agent-results.md#4k-e1-reward-instruction-or-seeing-earnings-2026-11-24-to-25)) | +3.8 (−1.9 to +9.5) | Not shown. Mean went the first look's way on the fixed measure. |
| OSO α 0.2 reached 5 targets for the least money in four experiments ([4e](ai-agent-results.md#4e-how-soon-setups-reach-the-targets-looked-at-after-the-results)) | Harder targets ([4g](ai-agent-results.md#4g-harder-targets-main-run-2026-11-09)) | Money to 7: OSO $0.484, shared library $0.335. No range. | Not shown. No range; went the other way. |
| One-run leads: sharing got further than working alone ([4m](ai-agent-results.md#4m-deep-set-traditional-shared-library-and-oso-side-by-side-one-run-each-2026-11-25), [4p](ai-agent-results.md#4p-qr-set-traditional-shared-library-and-oso-side-by-side-one-run-each-2026-11-26)) | Fixed budgets, 5 per setup ([4ae](ai-agent-results.md#4ae-qr-with-13-milestones-fixed-budgets-five-runs-each-2026-12-04)) | +1.4 (+0.5 to +2.3). With money following earnings ([4ac](ai-agent-results.md#4ac-qr-with-13-milestones-money-follows-earnings-repeat-with-whole-turns-five-runs-each-2026-12-03-to-04)) the order was the other way. | Held |
| Sharing beat traditional by 1.4 targets, with a library fault ([4ae](ai-agent-results.md#4ae-qr-with-13-milestones-fixed-budgets-five-runs-each-2026-12-04)) | The same with the fault removed ([4ag](ai-agent-results.md#4ag-qr-with-13-milestones-fixed-budgets-with-the-harness-looking-the-library-up-five-runs-each-2026-12-06-to-10)) | +1.6 (+0.9 to +2.3) | Held |
| Under money following earnings the shared library did better than OSO α 0.2 ([4aa](ai-agent-results.md#4aa-qr-with-13-milestones-money-follows-earnings-five-runs-each-2026-12-02-to-03)) | The repeat with whole turns ([4ac](ai-agent-results.md#4ac-qr-with-13-milestones-money-follows-earnings-repeat-with-whole-turns-five-runs-each-2026-12-03-to-04)) | OSO minus shared −2.6 (−5.1 to −0.1) | Held |
| Money gathering in one lab helps ([4ac](ai-agent-results.md#4ac-qr-with-13-milestones-money-follows-earnings-repeat-with-whole-turns-five-runs-each-2026-12-03-to-04)) | Equal fixed budgets ([4ae](ai-agent-results.md#4ae-qr-with-13-milestones-fixed-budgets-five-runs-each-2026-12-04)) | Shared library: +6.4 (+4.1 to +8.7) with fixed budgets over f 0.5. Compared across runs. | Reversed |
| db set, one run each: sharing finished for about 28% less work ([4z](ai-agent-results.md#4z-coding-db-set-first-look-one-run-each-2026-12-03)) | Five runs each ([4ab](ai-agent-results.md#4ab-coding-db-set-five-runs-each-cut-short-by-the-usage-limit-2026-12-03)) | Cut short; the fixed measure was not obtained. Looked at afterwards, shared minus traditional −0.4 (−4.1 to +3.3). | Not shown. Cut short; looked at afterwards, the mean went the other way. |
| Small sql set, one run each: sharing 20 of 20, traditional 14 ([4af](ai-agent-results.md#4af-coding-sql-set-small-size-of-the-big-software-test-first-look-one-run-each-2026-12-09)) | Medium set, 5 per setup ([4aj](ai-agent-results.md#4aj-coding-sql-set-medium-size-strong-and-weak-labs-money-follows-earnings-five-runs-each-2026-12-11-to-15)) | −19.2 (−33.7 to −4.7). Money rule and labs differ. | Not comparable |
| Finding: traditional far ahead of sharing only, −19.2 (−33.7 to −4.7) ([4aj](ai-agent-results.md#4aj-coding-sql-set-medium-size-strong-and-weak-labs-money-follows-earnings-five-runs-each-2026-12-11-to-15)) | The same labs and money again ([4an](ai-agent-results.md#4an-coding-sql-set-medium-size-confirmation-of-4ak-design-fixed-in-advance-5-runs-per-setup-planned-2026-12-23)) | +0.4 (−25.5 to +26.3) | Not shown. Mean went the other way. |
| OSO α 0.2 public when used solved 40 and 39 of 40, 2 runs ([4ak](ai-agent-results.md#4ak-coding-sql-set-medium-size-public-when-used-and-the-track-record-two-runs-each-2026-12-20-to-21)) | Fixed in advance, 5 per setup ([4an](ai-agent-results.md#4an-coding-sql-set-medium-size-confirmation-of-4ak-design-fixed-in-advance-5-runs-per-setup-planned-2026-12-23)) | Mean 33.6; flow-back +8.8 (−9.9 to +27.5), when helpers go public +8.8 (−8.2 to +25.8) | Not shown. The lead's setup had the highest mean. |
| The same lead ([4ak](ai-agent-results.md#4ak-coding-sql-set-medium-size-public-when-used-and-the-track-record-two-runs-each-2026-12-20-to-21)) | Large sql set, one run each ([4am](ai-agent-results.md#4am-coding-sql-set-large-size-five-setups-the-board-included-one-run-each-2026-12-21-to-22)) | 69 of 70 against 58 for traditional | Not shown. One run; went the first look's way. |
| The same lead ([4ak](ai-agent-results.md#4ak-coding-sql-set-medium-size-public-when-used-and-the-track-record-two-runs-each-2026-12-20-to-21), [4am](ai-agent-results.md#4am-coding-sql-set-large-size-five-setups-the-board-included-one-run-each-2026-12-21-to-22)) | Sheet set, one run each ([4ao](ai-agent-results.md#4ao-coding-sheet-set-spreadsheet-engine-97-targets-sonnet-and-haiku-labs-four-setups-one-run-each-2026-12-22-to-23)) | 7 of 97 against traditional 5, sharing only 13 | Not shown. One run; above traditional, below sharing only. |
| Picked afterwards: OSO α 0.2 public when used got past the statement parser in 6 of 7 runs ([4ap](ai-agent-results.md#4ap-coding-sql-set-medium-size-getting-past-the-expression-parser-by-setup-no-model-runs-2026-12-24)) | trio set ([4aq](ai-agent-results.md#4aq-coding-trio-set-three-tools-that-share-nothing-getting-past-three-separate-parsers-design-fixed-in-advance-5-runs-per-setup-planned-2026-12-24)), another set with three parsers | Share of the 3 parsers passed: 67% (37 to 96), against traditional 73%, sharing only 47%, OSO α 0.2 47% and public when used α 1 53%; flow-back +13 points (−34 to +61), when helpers go public +20 (−27 to +67) | Not shown. Above three setups, below traditional. |

Leads not yet tested again include B5 under labs choose ([4c](ai-agent-results.md#4c-labs-choose-what-to-publish-2026-11-08-roadmap-m3)), the planner's hints ([4g](ai-agent-results.md#4g-harder-targets-main-run-2026-11-09)) and the number theory money gap ([4al](ai-agent-results.md#4al-lean-number-theory-set-strong-and-weak-labs-money-follows-earnings-one-run-each-2026-12-22)).

Calibrations are small runs too, and some misled: one lab solved 2 of 16 db targets, then four labs solved all 16 ([4z](ai-agent-results.md#4z-coding-db-set-first-look-one-run-each-2026-12-03)); a check run passed every rule set for it and missed that turns were being cut short ([4aa](ai-agent-results.md#4aa-qr-with-13-milestones-money-follows-earnings-five-runs-each-2026-12-02-to-03)).

## Run afterwards: not scored

| Prediction, and when written | Real runs it sits beside | What each said |
| --- | --- | --- |
| Funding rules on the nt3 tree, 2026-12-23: paying by earnings helps traditional and does nothing to the sharing setups ([funding timing test](funding-timing-test.md#what-the-simulation-predicts-free-before-any-run)) | [4ac](ai-agent-results.md#4ac-qr-with-13-milestones-money-follows-earnings-repeat-with-whole-turns-five-runs-each-2026-12-03-to-04) and [4ae](ai-agent-results.md#4ae-qr-with-13-milestones-fixed-budgets-five-runs-each-2026-12-04), run 2026-12-03 to 05 | Real: traditional 11.4 with fixed budgets and 10.2 with f 0.5, shared library 12.8 and 6.4. The simulation does not show the drop in sharing. |
| 4 identical labs on nt3, 2026-12-10: OSO α 0.2 adds nothing to sharing only, +0.1 (−0.2 to +0.4) ([4ah](ai-agent-results.md#4ah-before-the-nt3-runs-what-the-simulation-predicts-no-model-runs-2026-12-10)) | [4ae](ai-agent-results.md#4ae-qr-with-13-milestones-fixed-budgets-five-runs-each-2026-12-04) and [4ag](ai-agent-results.md#4ag-qr-with-13-milestones-fixed-budgets-with-the-harness-looking-the-library-up-five-runs-each-2026-12-06-to-10), QR | Real: −0.6 (−1.4 to +0.2) and −0.4 (−1.1 to +0.3). |
| sql set graph, 2026-12-24: sharing at once 88 to 93% of the bottlenecks, traditional and public when used 37 to 48% ([4aq](ai-agent-results.md#4aq-coding-trio-set-three-tools-that-share-nothing-getting-past-three-separate-parsers-design-fixed-in-advance-5-runs-per-setup-planned-2026-12-24)) | [4aj](ai-agent-results.md#4aj-coding-sql-set-medium-size-strong-and-weak-labs-money-follows-earnings-five-runs-each-2026-12-11-to-15), [4ak](ai-agent-results.md#4ak-coding-sql-set-medium-size-public-when-used-and-the-track-record-two-runs-each-2026-12-20-to-21), [4an](ai-agent-results.md#4an-coding-sql-set-medium-size-confirmation-of-4ak-design-fixed-in-advance-5-runs-per-setup-planned-2026-12-23), counted in [4ap](ai-agent-results.md#4ap-coding-sql-set-medium-size-getting-past-the-expression-parser-by-setup-no-model-runs-2026-12-24) | Past the statement parser by the end: sharing only 1 of 12, traditional 5 of 12, OSO α 0.2 public when used 6 of 7. The write-up says the simulation has been wrong this way before. |
| 2026-12-23, after repeat 1 of 5: public when used α 1 against traditional expected near 0 (a stated expectation, not a simulation) ([4an](ai-agent-results.md#4an-coding-sql-set-medium-size-confirmation-of-4ak-design-fixed-in-advance-5-runs-per-setup-planned-2026-12-23)) | code-sql40-confirm-1 ([4an](ai-agent-results.md#4an-coding-sql-set-medium-size-confirmation-of-4ak-design-fixed-in-advance-5-runs-per-setup-planned-2026-12-23)) | +5.8 (−17.5 to +29.1). Written after the run had started. |

## The record so far

Counted from Tables A and B. The same run can give a row in both.

| Verdict | Proofs (Lean) | Code |
| --- | --- | --- |
| Called | 2 | 3 |
| Missed | 6 | 5 |
| Not contradicted | 3 | 0 |
| Not settled | 14 | 9 |
| Pending | 0 | 2 |
| Not comparable | 0 | 0 |
| All rows | 25 | 19 |

Stated expectations of a proposer, counted apart: Called 2, Missed 1, Pending 4.

Table B alone, by money rule. Proofs with f 0: Called 2, Not contradicted 3, Not settled 10. Proofs with f 0.5: Missed 2. Every code row in Table B has f 0.5, so none of them was run under the money rule the claims were made with.

Table C, the middle step:

| Did it hold? | First looks |
| --- | --- |
| Held | 3 |
| Reversed | 1 |
| Not shown | 11 |
| Pending | 0 |
| Not comparable | 1 |
| All rows | 16 |

**Proofs.** The record does not support using the simulation's numbers as forecasts. Both sets of levels scored on their own were missed: the shares published by labs paid to publish (and with them the gap between α 0.2 and α 1), because by the write-up's account the labs rarely weighed helping rivals, and the target counts on nt3, where the guessed labs were far weaker than the real ones. With the reward off, the planned gap could not be settled, though one share matched. The Called rows for sharing against traditional are one comparison on one test bed near its ceiling: [4ae](ai-agent-results.md#4ae-qr-with-13-milestones-fixed-budgets-five-runs-each-2026-12-04) and its rerun [4ag](ai-agent-results.md#4ag-qr-with-13-milestones-fixed-budgets-with-the-harness-looking-the-library-up-five-runs-each-2026-12-06-to-10). With money following earnings the same claim was missed. That α barely matters was not contradicted three times and missed once; the other ranges were too wide, or had no scale, to test it. The funding timing test ([4as](ai-agent-results.md#4as-qr-with-13-milestones-timing-of-money-against-paying-by-earnings-design-fixed-in-advance-5-runs-per-setup-run-2026-12-24-to-26)) missed both its rows: the simulation said when money comes changes nothing and paying by earnings helps only traditional; on QR, releasing money each round cut targets by about 10 of 14 in every setup, and paying half by earnings raised them for sharing only too.

**Code.** The record does not support using the simulation to guide spending. Of the three Called rows, one is about where money goes (flow-back keeps it with the strong labs, [4aj](ai-agent-results.md#4aj-coding-sql-set-medium-size-strong-and-weak-labs-money-follows-earnings-five-runs-each-2026-12-11-to-15)). The other two are on the db set ([4ar](ai-agent-results.md#4ar-coding-db-set-one-lab-alone-against-four-labs-with-the-same-money-design-fixed-in-advance-6-to-20-runs-per-setup-planned-2026-12-25)): the control and what sharing adds went the predicted way, though the control's size was far too small, and its collective gain was missed (one lab alone was ahead). The standing claim that sharing gets further than traditional was missed on the one comparison that was clear, and the next two runs could not settle it. On the trio set ([4aq](ai-agent-results.md#4aq-coding-trio-set-three-tools-that-share-nothing-getting-past-three-separate-parsers-design-fixed-in-advance-5-runs-per-setup-planned-2026-12-24)) the simulation's levels were missed: it put sharing at once near 99% of the parsers passed, and the runs gave 47%. That α barely matters could not be tested: the ranges were tens of targets wide out of 40. The other rows are not settled or not yet run. This agrees with the [README](../README.md#simulations-model-version-6-october-2026) and [findings](findings.md#simulation), which say the simulation should not guide spending on code.

**The middle step.** Of 16 first looks tested again, 3 held, 1 reversed and 11 were not shown; 1 is not comparable. The 3 that held are sharing beating working alone with fixed budgets, the same result with the library fault removed, and the shared library doing better than OSO α 0.2 when money follows earnings. Two of them started from 5 runs per setup, not from one or two. The one that reversed was the reading that money gathering in one lab helps. Not shown does not mean wrong: of those 11, 7 went the first look's way and 3 the other, and the trio run (4aq) was mixed, but the later run could not tell. The most important case: the Finding of [4aj](ai-agent-results.md#4aj-coding-sql-set-medium-size-strong-and-weak-labs-money-follows-earnings-five-runs-each-2026-12-11-to-15), that traditional did far better than sharing only, did not repeat in [4an](ai-agent-results.md#4an-coding-sql-set-medium-size-confirmation-of-4ak-design-fixed-in-advance-5-runs-per-setup-planned-2026-12-23) with the same labs and money. So a small real run has not been a reliable guide to a bigger one, and one result with 5 runs per setup has not always repeated.

The rule for when the simulation may guide spending is the owner's to set. It would be set on the record in this section and the rows behind it.

The tests keep the page complete; they cannot tell whether a row is right.

## What the simulation leaves out

| Gap | Source |
| --- | --- |
| Helpers and results with bugs, failed tries, and labs reading a library | [README](../README.md#simulations-model-version-6-october-2026), the [findings caveat](findings.md#simulation), [4ak](ai-agent-results.md#4ak-coding-sql-set-medium-size-public-when-used-and-the-track-record-two-runs-each-2026-12-20-to-21) |
| Success chances and the skill gap of a weak lab are guesses; a weak lab is one number | [4ah](ai-agent-results.md#4ah-before-the-nt3-runs-what-the-simulation-predicts-no-model-runs-2026-12-10) |
| Simulated weak labs do not know they are outclassed, and how labs choose what to try is assumed | [4ah](ai-agent-results.md#4ah-before-the-nt3-runs-what-the-simulation-predicts-no-model-runs-2026-12-10) |
| AI labs publish to collect a reward and rarely weigh helping a rival; simulated agents weigh it | [4c](ai-agent-results.md#4c-labs-choose-what-to-publish-2026-11-08-roadmap-m3) |
| AI labs often do not act on the bounty rule at all | [4x](ai-agent-results.md#4x-qr-with-milestones-claude-haiku-labs-five-runs-each-2026-12-01-to-02), [4ac](ai-agent-results.md#4ac-qr-with-13-milestones-money-follows-earnings-repeat-with-whole-turns-five-runs-each-2026-12-03-to-04) |
| Replies that run out of length and give no answer (about 23% in the early runs); the simulation wastes no effort this way | [simulation and Lean](simulation-vs-lean.md), [5](ai-agent-results.md#5-is-the-test-setup-sound-harness-checks) |
| The knowledge reward is off in the real runs and on in the README's simulations; link weights are a stand-in | [not yet measured](design.md#not-yet-measured), run summaries |
| Real runs spread far more than 5 runs per setup can resolve, and hang on single bottlenecks | [4an](ai-agent-results.md#4an-coding-sql-set-medium-size-confirmation-of-4ak-design-fixed-in-advance-5-runs-per-setup-planned-2026-12-23), [4ap](ai-agent-results.md#4ap-coding-sql-set-medium-size-getting-past-the-expression-parser-by-setup-no-model-runs-2026-12-24) |

[simulation-vs-lean.md](simulation-vs-lean.md) describes the November setup and is out of date. It says every run so far is one epoch and money following earnings has not been used; [4aa](ai-agent-results.md#4aa-qr-with-13-milestones-money-follows-earnings-five-runs-each-2026-12-02-to-03), [4ac](ai-agent-results.md#4ac-qr-with-13-milestones-money-follows-earnings-repeat-with-whole-turns-five-runs-each-2026-12-03-to-04) and [4aj](ai-agent-results.md#4aj-coding-sql-set-medium-size-strong-and-weak-labs-money-follows-earnings-five-runs-each-2026-12-11-to-15) used f 0.5. It says the agents are one cheap model (DeepSeek V4.1 Flash) in 4 labs; [4aj](ai-agent-results.md#4aj-coding-sql-set-medium-size-strong-and-weak-labs-money-follows-earnings-five-runs-each-2026-12-11-to-15) used 8 Claude Haiku labs and [4ad](ai-agent-results.md#4ad-qr-with-stronger-labs-four-gpt-62-sol-labs-prove-the-theorem-under-the-shared-library-not-under-oso-one-run-each-2026-12-04) used GPT-6.2 Sol labs.

## Adding a row

Before a run starts, its prediction goes on this page as a Pending row, in the same pull request that fixes the run's design. When the run is written up, the row gets its outcome and verdict. A proposer's own expectation goes in [its own table](#stated-expectations-of-a-proposer-not-the-simulation), not with the simulation's.

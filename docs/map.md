# The map: what each structure did, under each condition tested

**Status:** 2026-12-31. Stage 3 of the [roadmap](roadmap.md).

This page puts the planned comparisons of the AI-agent experiments on one page, grouped by the rule that was varied. It adds no new result: every number is copied from [the write-ups](ai-agent-results.md), and the grades use the words of [Findings](findings.md), by the rule below. Simulations are not on it.

## How to read a row

A row is one comparison, setup A minus setup B, on one measure. Each group says which is A and which is B. A difference of means has its 95% range in brackets. A range that includes 0 means no clear difference, not that the two are the same. Where no range was published for the difference, the row gives the two numbers. Where the write-up gives the difference the other way round, the row says "written as B minus A". For money and work, lower is better, and "favours A" below means better for A.

"Runs" is runs per setup. "QR" is the quadratic reciprocity set. "Money" is what each lab (or each run) was offered, as fixed budgets or with a share f that follows earnings.

- **Finding:** the measure was fixed in advance (the rule in [Findings](findings.md)) and there were 5 or more runs per setup (a condition this page adds).
- **Lead:** noticed afterwards, or a planned comparison the write-up calls a lead.
- **First look:** fewer than 5 runs per setup. Findings calls some of these leads.
- **Not a fair test:** the write-up says something spoiled it. The numbers stay, with the reason.

Findings calls the advantage of OSO α 0.2 public when used in 4an “a lead, not a finding” because no planned range excluded 0. The four planned comparisons themselves meet this page’s rule, so they are Findings whose ranges include 0.

Two faults apply to many rows. Runs that showed labs a budget in dollars and not what a turn costs (the fix is from 2026-12-06, and the 4ag run did not have it) likely lost turns in every setup, at different rates, to labs believing the money nearly gone ([section 5](ai-agent-results.md#labs-take-their-budget-for-almost-nothing-looked-at-2026-12-06)). In the DeepSeek experiments many replies gave no answer at all, in every setup (same section).

## What the map does not cover

The structures run so far are flat groups of 4 or 8 AI labs whose rules differ in when results go public, how credit flows back, how money is given, what a new result earns and what labs are shown, plus one lab alone, labs that share nothing and one lab planning for the rest. Group size has been varied once, 2 labs against 8 with the same $6 (4at), and the money per lab changed with it. Not run: group size with the money per lab held fixed, roles beyond the one planner, review of one lab’s work by another, layers of labs, and labs that are people.

## The setups

Parameters are when results go public · α · m · m_bit · f. α is the share an author keeps (1: nothing flows back). f is the share of money that follows earnings, "run's" where the run sets it.

| Short name | When public | α | m | m_bit | f |
| --- | --- | --- | --- | --- | --- |
| Traditional | when a target is proved | 1 | 0 | 0 | run’s |
| Sharing only (shared library) | at once | 1 | 0 | 0 | run’s |
| OSO α 0.8, OSO α 0.2 | at once | 0.8 or 0.2 | 0 | 0 | run’s |
| Public when used | when used in a solved target | 1 | 0 | 0 | run’s |
| OSO α 0.2, public when used | when used in a solved target | 0.2 | 0 | 0 | run’s |
| Labs choose | the lab chooses | 1, 0.8 or 0.2 | 0 | by proof size, or 0 (reward off) | run’s |
| Pay per lemma | at once | 1 | 1 | 0 | run’s |
| Single agent | never shared, one lab with all the money | 1 | 0 | 0 | run’s |
| Independent labs | never shared | 1 | 0 | 0 | run’s |
| Planner with a good strategy, plain planner | at once, lab 1 assigns the work | 1 | 0 | 0 | run’s |

Variants change what labs are told or shown, not these values: told to prove, earnings hidden, record shown, board shown. The earliest runs (the races and the seven-setup pilot) paid m 1 in every setup.

## The map at a glance

The first four count columns are Finding-grade rows only. The next three count the other rows.

| Group | Findings that favour A | Favour B | Range includes 0 | Range not given | Leads | First looks | Not fair tests | Subjects of the Findings | Models of the Findings |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A. Sharing: sharing only against traditional | 2 | 2 | 4 | 1 | 1 | 9 | 6 | proofs, code | Claude Haiku, DeepSeek V4.1 Flash |
| B. Flow-back with results public at once | 0 | 1 | 10 | 0 | 3 | 10 | 8 | proofs, code | Claude Haiku, DeepSeek V4.1 Flash |
| C. OSO against traditional | 0 | 1 | 2 | 3 | 3 | 10 | 9 | proofs, code | Claude Haiku, DeepSeek V4.1 Flash |
| D. When results go public | 0 | 0 | 4 | 0 | 2 | 4 | 0 | code | Claude Haiku |
| E. Flow-back with public when used | 0 | 0 | 2 | 0 | 2 | 4 | 0 | code | Claude Haiku |
| F. Labs choose what to publish | 0 | 0 | 3 | 0 | 4 | 1 | 0 | proofs | DeepSeek V4.1 Flash |
| G. Money | 6 | 2 | 1 | 2 | 2 | 0 | 0 | proofs, code | Claude Haiku |
| H. A community against one lab, and one lab planning | 12 | 1 | 3 | 0 | 1 | 4 | 1 | code | Claude Haiku |
| I. What labs are shown or told | 0 | 0 | 2 | 0 | 2 | 2 | 1 | proofs | DeepSeek V4.1 Flash |
| J. Rewards for a new result | 0 | 0 | 0 | 0 | 3 | 0 | 0 | none | none |

- **A.** With fixed budgets, sharing only was ahead on proofs with Claude Haiku labs (4ae, 4ag) but showed no clear difference with DeepSeek labs (4); with money following earnings, traditional was ahead on proofs (4ac) and on code (4aj), but the next run with the same labs and money and 5 runs per setup, with this comparison planned, showed no clear difference on code (4an: sharing only minus traditional +0.4, −25.5 to +26.3), nor did the trio set (4aq: −27 points, −68 to +15, in the share of three parsers passed), nor the trio set with 8 strong labs (4aq follow-up arm: −7 points, −25 to +12; −0.6 targets, −5.3 to +4.1).
- **B.** No Finding shows flow-back ahead of sharing only: most ranges include 0, and the one that does not (4ac, money following earnings) is against flow-back. With 8 strong labs on the trio set (4at) it shows none either: +1.8 targets (−3.6 to +7.2), not side by side.
- **C.** The only Finding with a range clear of 0 is against OSO (4ac, money following earnings); the others include 0 or give no range. One lead has a range clear of 0 in favour of OSO: 4ag, targets proved, +1.2 (+0.2 to +2.2), fixed budgets (targets were not that run’s fixed measure).
- **D.** The two Findings (4an: code, strong and weak Claude Haiku labs, money following earnings) show no clear difference: public when used minus public at once at α 0.2, +8.8 (−8.2 to +25.8), and the check, public when used at α 1 minus traditional, +5.8 (−17.5 to +29.1). These ranges are 34.0 and 46.6 targets wide out of 40. On the trio set (4aq, same labs and money) the same two show no clear difference either: +20 points (−27 to +67) and −20 points (−61 to +21) in the share of three parsers passed. The other rows are leads and first looks.
- **E.** The one Finding (4an: code, strong and weak Claude Haiku labs, money following earnings) shows no clear difference: public when used at α 0.2 minus α 1, +8.8 (−9.9 to +27.5), a range 37.4 targets wide out of 40. On the trio set (4aq, same labs and money) it shows none either: +13 points (−34 to +61) in the share of three parsers passed. The other rows are leads and first looks.
- **F.** No Finding shows that α changed what share of lemmas labs published, and these Findings are all on proofs with DeepSeek labs.
- **G.** For the shared library on proofs with Claude Haiku labs, fixed budgets beat money following earnings; for OSO and traditional no range is given. Two leads have ranges clear of 0 (4b against 4): labs that had to spend proved more targets than labs that might stop, with the shared library (may stop minus must spend −0.85, −1.6 to −0.1) and with OSO α 0.2 (−1.25, −1.9 to −0.6). On code, one Claude Haiku lab with twice the money solved more (4ar, the control: +5.3, +3.1 to +7.4). qrm3-timing-1 (4as, the same set and labs) splits that change in two: releasing the money equally each round, not all at the start, cut targets by about 10 of 14 in all three setups; paying half of it by earnings then raised them for traditional and sharing only (for OSO α 0.2 the range includes 0). Two leads have ranges clear of 0 (4b against 4): labs that had to spend proved more targets than labs that might stop, with the shared library (may stop minus must spend −0.85, −1.6 to −0.1) and with OSO α 0.2 (−1.25, −1.9 to −0.6). On code, with 8 strong Claude Haiku labs on the trio set (4at), all the money at the start gained a little over f 0.5 in 4 epochs: +3.8 targets (+0.7 to +6.9), not side by side, with the timing of money and f changed together.
- **H.** On the db set with Claude Haiku labs and the same total money, one lab alone solved more than four labs sharing (4ar: shared library minus single agent −4.3, −6.1 to −2.4), and four labs sharing solved more than four sharing nothing (+3.5, +2.6 to +4.3). One set, one model, one money level. On the trio set (4aq, late arm) one strong Claude Haiku lab alone with $6 solved all 40 targets in every run and was ahead of each group of 2 strong and 6 weak labs (for example +27 points, +8 to +45, against traditional). Two follow-up arms separate part of this: groups of 8 strong labs also fell short of the one lab (+27 points, +8 to +45, against traditional; +8.4 targets, +4.8 to +12.0), and one weak lab alone solved fewer than the strong one (+53 points, +31 to +76). So being a group, not only having weak labs, cost targets here. In 4at, 2 strong labs with $3 each solved all 40 in every run, 9.0 (+6.0 to +12.0) more than 8 with $0.75 each, and so matched the one lab (both at the top of the scale); the money per lab and the number of labs changed together, so which of them mattered is not shown. A plain planner showed no clear difference against sharing only (+0.4, −10.8 to +11.6), and the one lab stayed ahead of 8 labs with all the money at the start (+5.2, +4.6 to +5.8) and with OSO α 0.2 (+7.2, +2.8 to +11.6). The 4at baselines ran on other days. The other rows are a lead, first looks and unfair tests.
- **I.** No Finding shows that what labs were shown or told changed the measure; the Findings are all from one experiment (4k), on proofs with DeepSeek labs.
- **J.** Nothing is established: there are only leads.

## The comparisons

### A. Sharing: sharing only against traditional

A is sharing only (public at once · α 1). B is traditional (public when a target is proved · α 1).

| Experiment | Subject | Labs | Money | Runs | Measure | A minus B (95% range) | Grade | Note |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| code-trio-strong-1 [4aq](ai-agent-results.md#4aq-coding-trio-set-three-tools-that-share-nothing-getting-past-three-separate-parsers-design-fixed-in-advance-5-runs-per-setup-planned-2026-12-24) | code, trio set, 40 targets | 8 strong Claude Haiku, equal | $0.75 a lab, f 0.5 in 4 epochs, may not stop | 5 | share of the 3 parsers passed | −7 points (−25 to +12); targets of 40 −0.6 (−5.3 to +4.1) | Finding | 21 |
| code-trio-1 [4aq](ai-agent-results.md#4aq-coding-trio-set-three-tools-that-share-nothing-getting-past-three-separate-parsers-design-fixed-in-advance-5-runs-per-setup-planned-2026-12-24) | code, trio set, 40 targets | 2 strong, 6 weak Claude Haiku | $0.75 a lab, f 0.5 in 4 epochs, may not stop | 5 | share of the 3 parsers passed | −27 points (−68 to +15); targets of 40 −6.8 (−23.1 to +9.5) | Finding | 2 |
| code-sheet-mix-1 [4ao](ai-agent-results.md#4ao-coding-sheet-set-spreadsheet-engine-97-targets-sonnet-and-haiku-labs-four-setups-one-run-each-2026-12-22-to-23) | code, sheet set, 97 targets | 2 strong Claude Sonnet, 6 weak Claude Haiku | $1.50 a lab, f 0.5 in 4 epochs, may not stop | 1 | targets solved of 97 | 13 against 5; range not given | First look | 1 |
| code-sql40-confirm-1 [4an](ai-agent-results.md#4an-coding-sql-set-medium-size-confirmation-of-4ak-design-fixed-in-advance-5-runs-per-setup-planned-2026-12-23) | code, sql set, 40 targets | 2 strong, 6 weak Claude Haiku | $0.75 a lab, f 0.5 in 4 epochs, may not stop | 5 | targets solved of 40 | +0.4 (−25.5 to +26.3) | Finding | 2 |
| code-sql70-haiku-1 [4am](ai-agent-results.md#4am-coding-sql-set-large-size-five-setups-the-board-included-one-run-each-2026-12-21-to-22) | code, sql set, 70 targets | 2 strong, 6 weak Claude Haiku | $1.50 a lab, f 0.5 in 4 epochs, may not stop | 1 | targets solved of 70 | 47 against 58; range not given | First look |  |
| nt3-haiku-1 [4al](ai-agent-results.md#4al-lean-number-theory-set-strong-and-weak-labs-money-follows-earnings-one-run-each-2026-12-22) | Lean, nt3, 23 targets | 2 strong, 2 weak Claude Haiku | $1 a lab, f 0.5 in 4 epochs, may not stop | 1 | money to prove all 23 | $1.68 against $2.88; range not given | First look | 3 |
| code-sql40-five-1 [4ak](ai-agent-results.md#4ak-coding-sql-set-medium-size-public-when-used-and-the-track-record-two-runs-each-2026-12-20-to-21) | code, sql set, 40 targets | 2 strong, 6 weak Claude Haiku | $0.75 a lab, f 0.5 in 4 epochs, may not stop | 2 | targets solved of 40 | 21.5 against 21.0; range not given | First look | 4 |
| code-sql40-haiku-3 [4aj](ai-agent-results.md#4aj-coding-sql-set-medium-size-strong-and-weak-labs-money-follows-earnings-five-runs-each-2026-12-11-to-15) | code, sql set, 40 targets | 2 strong, 6 weak Claude Haiku | $0.75 a lab, f 0.5 in 4 epochs, may not stop | 5 | targets solved of 40 | −19.2 (−33.7 to −4.7) | Finding |  |
| qrm3-lookup-1f [4ag](ai-agent-results.md#4ag-qr-with-13-milestones-fixed-budgets-with-the-harness-looking-the-library-up-five-runs-each-2026-12-06-to-10) | Lean, QR milestones, 14 targets | 4 Claude Haiku, equal | $1 a lab, fixed | 5 | work to the 12th target | −$1.86 (−3.05 to −0.68) | Finding | 5 |
| code-sql-haiku-2 [4af](ai-agent-results.md#4af-coding-sql-set-small-size-of-the-big-software-test-first-look-one-run-each-2026-12-09) | code, sql set, 20 targets | 4 Claude Haiku, equal | $0.50 a lab, fixed, may not stop | 1 | targets solved of 20 | 20 of 20 against 14 of 20; range not given | First look | 6 |
| qrm3-fixed-1b [4ae](ai-agent-results.md#4ae-qr-with-13-milestones-fixed-budgets-five-runs-each-2026-12-04) | Lean, QR milestones, 14 targets | 4 Claude Haiku, equal | $1 a lab, fixed | 5 | targets proved of 14 | +1.4 (+0.5 to +2.3) | Finding | 7 |
| qrm3-follow-2 [4ac](ai-agent-results.md#4ac-qr-with-13-milestones-money-follows-earnings-repeat-with-whole-turns-five-runs-each-2026-12-03-to-04) | Lean, QR milestones, 14 targets | 4 Claude Haiku, equal | $4 a run, f 0.5 each round | 5 | targets proved of 14 | written as B minus A: +3.8 (+0.1 to +7.5) | Finding | 8 |
| code-db-haiku-2 [4ab](ai-agent-results.md#4ab-coding-db-set-five-runs-each-cut-short-by-the-usage-limit-2026-12-03) | code, db set, 16 targets | 4 Claude Haiku, equal | $3 a lab, fixed | 5 | targets solved of 16 | −0.4 (−4.1 to +3.3) | Not a fair test | 9 |
| code-db-haiku-1 [4z](ai-agent-results.md#4z-coding-db-set-first-look-one-run-each-2026-12-03) | code, db set, 16 targets | 4 Claude Haiku, equal | $3 a lab, fixed | 1 | work to solve all 16 | $1.86 against $2.58; range not given | First look | 10 |
| code-lang-haiku-1 [4y](ai-agent-results.md#4y-coding-with-a-size-limit-lang-set-a-rule-missing-from-the-posted-text-one-run-each-2026-12-02-to-03) | code, lang set, 6 targets | 4 Claude Haiku, equal | $1 a lab, fixed | 1 | targets solved of 6 | 2 of 6 against 2 of 6; range not given | Not a fair test | 11 |
| test-qrm2-haiku-3 [4x](ai-agent-results.md#4x-qr-with-milestones-claude-haiku-labs-five-runs-each-2026-12-01-to-02) | Lean, QR milestones, 11 targets | 4 Claude Haiku, equal | $1 a lab, fixed | 5 | targets proved of 11 | 7.0 against 5.0; range not given | Lead | 12 |
| qr-4 [4v](ai-agent-results.md#4v-qr-set-qr-4-fair-prompts-and-free-searches-one-run-each-stopped-2026-11-29) | Lean, QR, 1 target | 4 DeepSeek V4.1 Flash, equal | $1 a lab, fixed | 1 | hidden steps of 206 at $2.80 of work | 54 against 59; range not given | Not a fair test | 13 |
| qr-3 [4u](ai-agent-results.md#4u-qr-set-qr-3-second-fair-prompt-run-stopped-2026-11-27) | Lean, QR, 1 target | 4 DeepSeek V4.1 Flash, equal | $4 a run, fixed | 1 | hidden steps when stopped | 54 against 58; range not given | Not a fair test | 14 |
| qr-1 carried on [4s](ai-agent-results.md#4s-qr-set-qr-1-carried-on-to-600-rounds-one-run-each-stopped-2026-11-27) | Lean, QR, 1 target | 4 DeepSeek V4.1 Flash, equal | $2 a lab, fixed, may not stop | 1 | hidden steps of 206 by $6.80 | 81 against 96; range not given | Not a fair test | 15 |
| qr-1 [4p](ai-agent-results.md#4p-qr-set-traditional-shared-library-and-oso-side-by-side-one-run-each-2026-11-26) | Lean, QR, 1 target | 4 DeepSeek V4.1 Flash, equal | $2 a lab, fixed, may not stop | 1 | hidden steps of 206 | 69 against 56; range not given | First look | 16 |
| deep-fermat-2 [4m](ai-agent-results.md#4m-deep-set-traditional-shared-library-and-oso-side-by-side-one-run-each-2026-11-25) | Lean, deep set, 1 target | 4 DeepSeek V4.1 Flash, equal | $2 a lab, fixed, may not stop | 1 | hidden steps of 95 by $2 | 51 against 34; range not given | First look | 16 |
| lean-hard-2 [4g](ai-agent-results.md#4g-harder-targets-main-run-2026-11-09) | Lean, hard set, 11 targets | 4 DeepSeek, equal | $0.40 a lab, fixed, may not stop | 5 | median money to 7 targets | $0.335 against $0.418; range not given | Not a fair test | 17 |
| lean-part-a [4b](ai-agent-results.md#4b-may-quit-labs-may-stop-early-2026-11-08) | Lean, 8 targets | 4 DeepSeek, equal | $0.15 a lab, fixed, may stop | 10 | targets proved of 8 | 5.0 against 5.0; range not given | Finding | 18 |
| lean-main-b [4](ai-agent-results.md#4-spend-all-labs-must-spend-all-their-money-2026-11-07) | Lean, 8 targets | 4 DeepSeek V4.1 Flash, equal | $0.15 a lab, fixed, may not stop | 20 | targets proved of 8 | written as B minus A: −0.05 (−0.50 to +0.40) | Finding | 19 |
| pilot-societies-1 [3](ai-agent-results.md#3-seven-setups-pilot-2026-11-07) | Lean, 8 targets | 4 DeepSeek, equal | $0.15 a lab, fixed | 2 | targets proved of 8 | 5.0 against 3.5; range not given | First look | 20 |

Notes:

1. Every setup solved few targets; the set may be too hard for these labs.
2. Planned, with 5 runs per setup and the design fixed in advance.
3. Every setup proved all 23 targets, so money is compared. Lower is better.
4. Two runs per setup.
5. Lower is better. Targets proved: +1.6 (+0.9 to +2.3).
6. A harness fault may have held traditional back; its rerun with the fix gave 14 of 20 again. Sharing only is from the earlier run.
7. Traditional ran a day later. The sharing setups lost turns to lemmas they could not see; 4ag ran the comparison again with the fix.
8. Traditional ran two days later. The sharing setups lost turns to lemmas they could not see; this run has not been repeated with the fix.
9. Cut short by the usage limit; the measure fixed in advance was not obtained. These are counts at the same $1.20 of work a run.
10. Lower is better. The measure fixed in advance (targets) hit its ceiling; work was looked at afterwards.
11. A rule was missing from the posted text, so T3 could not be passed and the targets above it were out of reach.
12. The section does not say a measure was fixed in advance. Each run turned on one milestone, and the split looks like chance.
13. Stopped by hand. Traditional is the count between its four labs; what one of its labs holds is lower.
14. Stopped early; the write-up says it is not a result. Turns cost the sharing labs about a quarter more.
15. Shared and OSO labs paid about twice as much a turn, because they read the whole library.
16. One run each. Hidden steps are not targets.
17. Traditional and the plain planner ran later, at a higher price per token: their budgets bought about a quarter less thinking. Money is repriced, thinking cannot be.
18. Each setup has its own range in the section; none is given for the difference.
19. Traditional was added afterwards and ran later. The prompts differed by more than the rules.
20. m 1.
21. Follow-up arm of 4aq (addendum of 2026-12-26), planned before its runs but after code-trio-1 and code-trio-single-1 were seen, so a follow-up, not a confirmation. All 8 labs are strong (effort high, 2 repairs).

### B. Flow-back with results public at once

A is OSO (public at once, α below 1). B is sharing only (α 1). Lemmas are not in this table unless they were the measure: with flow-back labs proved more of them in several runs, a lead looked at afterwards (listed below under sections that are not comparisons).

| Experiment | Subject | Labs | Money | Runs | Measure | A minus B (95% range) | Grade | Note |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| code-trio-oso-1 against code-trio-strong-1 [4at](ai-agent-results.md#4at-coding-trio-set-why-does-a-group-fall-short-of-one-lab-design-fixed-in-advance-5-runs-per-setup-planned-2026-12-27) | code, trio set, 40 targets | 8 strong Claude Haiku, equal | $0.75 a lab, f 0.5 in 4 epochs, may not stop | 5 | targets solved of 40 | α 0.2: +1.8 (−3.6 to +7.2); share of the 3 parsers passed +13 points (−9 to +36) | Finding | 22 |
| code-trio-1 [4aq](ai-agent-results.md#4aq-coding-trio-set-three-tools-that-share-nothing-getting-past-three-separate-parsers-design-fixed-in-advance-5-runs-per-setup-planned-2026-12-24) | code, trio set, 40 targets | 2 strong, 6 weak Claude Haiku | $0.75 a lab, f 0.5 in 4 epochs, may not stop | 5 | share of the 3 parsers passed | α 0.2: 0 points (−52 to +52); targets of 40 −0.8 (−21.7 to +20.1) | Lead | 1 |
| code-sheet-mix-1 [4ao](ai-agent-results.md#4ao-coding-sheet-set-spreadsheet-engine-97-targets-sonnet-and-haiku-labs-four-setups-one-run-each-2026-12-22-to-23) | code, sheet set, 97 targets | 2 strong Claude Sonnet, 6 weak Claude Haiku | $1.50 a lab, f 0.5 in 4 epochs, may not stop | 1 | targets solved of 97 | α 0.2: 9 against 13; range not given | First look |  |
| code-sql40-confirm-1 [4an](ai-agent-results.md#4an-coding-sql-set-medium-size-confirmation-of-4ak-design-fixed-in-advance-5-runs-per-setup-planned-2026-12-23) | code, sql set, 40 targets | 2 strong, 6 weak Claude Haiku | $0.75 a lab, f 0.5 in 4 epochs, may not stop | 5 | targets solved of 40 | α 0.2: +5.4 (−16.7 to +27.5) | Lead | 1 |
| code-sql70-haiku-1 [4am](ai-agent-results.md#4am-coding-sql-set-large-size-five-setups-the-board-included-one-run-each-2026-12-21-to-22) | code, sql set, 70 targets | 2 strong, 6 weak Claude Haiku | $1.50 a lab, f 0.5 in 4 epochs, may not stop | 1 | targets solved of 70 | α 0.2: 46 against 47; range not given | First look |  |
| nt3-haiku-1 [4al](ai-agent-results.md#4al-lean-number-theory-set-strong-and-weak-labs-money-follows-earnings-one-run-each-2026-12-22) | Lean, nt3, 23 targets | 2 strong, 2 weak Claude Haiku | $1 a lab, f 0.5 in 4 epochs, may not stop | 1 | money to prove all 23 | α 0.2: $1.53 against $1.68; range not given | First look | 2 |
| code-sql40-five-1 [4ak](ai-agent-results.md#4ak-coding-sql-set-medium-size-public-when-used-and-the-track-record-two-runs-each-2026-12-20-to-21) | code, sql set, 40 targets | 2 strong, 6 weak Claude Haiku | $0.75 a lab, f 0.5 in 4 epochs, may not stop | 2 | targets solved of 40 | α 0.2: 12.5 against 21.5; range not given | First look | 3 |
| code-sql40-haiku-3 [4aj](ai-agent-results.md#4aj-coding-sql-set-medium-size-strong-and-weak-labs-money-follows-earnings-five-runs-each-2026-12-11-to-15) | code, sql set, 40 targets | 2 strong, 6 weak Claude Haiku | $0.75 a lab, f 0.5 in 4 epochs, may not stop | 5 | targets solved of 40 | α 0.2: +5.6 (−13.9 to +25.1) | Finding |  |
| qrm3-lookup-1f [4ag](ai-agent-results.md#4ag-qr-with-13-milestones-fixed-budgets-with-the-harness-looking-the-library-up-five-runs-each-2026-12-06-to-10) | Lean, QR milestones, 14 targets | 4 Claude Haiku, equal | $1 a lab, fixed | 5 | work to the 12th target | α 0.2: +$0.50 (−0.09 to +1.09) | Finding | 4 |
| code-sql-haiku-2 [4af](ai-agent-results.md#4af-coding-sql-set-small-size-of-the-big-software-test-first-look-one-run-each-2026-12-09) | code, sql set, 20 targets | 4 Claude Haiku, equal | $0.50 a lab, fixed, may not stop | 1 | targets solved of 20 | α 0.2: 20 of 20 against 20 of 20; range not given | First look | 5 |
| qrm3-fixed-1b [4ae](ai-agent-results.md#4ae-qr-with-13-milestones-fixed-budgets-five-runs-each-2026-12-04) | Lean, QR milestones, 14 targets | 4 Claude Haiku, equal | $1 a lab, fixed | 5 | targets proved of 14 | α 0.2: −0.6 (−1.4 to +0.2) | Finding | 6 |
| qrm3-sol-1b [4ad](ai-agent-results.md#4ad-qr-with-stronger-labs-four-gpt-62-sol-labs-prove-the-theorem-under-the-shared-library-not-under-oso-one-run-each-2026-12-04) | Lean, QR milestones, 14 targets | 4 GPT-6.2 Sol, equal | $5 a lab, fixed | 1 | targets proved of 14 | α 0.2: 13 of 14 against all 13 milestones and the theorem; range not given | First look |  |
| qrm3-follow-2 [4ac](ai-agent-results.md#4ac-qr-with-13-milestones-money-follows-earnings-repeat-with-whole-turns-five-runs-each-2026-12-03-to-04) | Lean, QR milestones, 14 targets | 4 Claude Haiku, equal | $4 a run, f 0.5 each round | 5 | targets proved of 14 | α 0.2: −2.6 (−5.1 to −0.1) | Finding | 7 |
| code-db-haiku-2 [4ab](ai-agent-results.md#4ab-coding-db-set-five-runs-each-cut-short-by-the-usage-limit-2026-12-03) | code, db set, 16 targets | 4 Claude Haiku, equal | $3 a lab, fixed | 5 | targets solved of 16 | α 0.2: +0.6 (−3.0 to +4.2) | Not a fair test | 8 |
| qrm3-follow-1 [4aa](ai-agent-results.md#4aa-qr-with-13-milestones-money-follows-earnings-five-runs-each-2026-12-02-to-03) | Lean, QR milestones, 14 targets | 4 Claude Haiku, equal | $4 a run, f 0.5 each round | 5 | targets proved of 14 | α 0.2: −0.8 (−2.4 to +0.8) | Not a fair test | 9 |
| code-db-haiku-1 [4z](ai-agent-results.md#4z-coding-db-set-first-look-one-run-each-2026-12-03) | code, db set, 16 targets | 4 Claude Haiku, equal | $3 a lab, fixed | 1 | work to solve all 16 | α 0.2: $1.84 against $1.86; range not given | Not a fair test | 10 |
| code-lang-haiku-1 [4y](ai-agent-results.md#4y-coding-with-a-size-limit-lang-set-a-rule-missing-from-the-posted-text-one-run-each-2026-12-02-to-03) | code, lang set, 6 targets | 4 Claude Haiku, equal | $1 a lab, fixed | 1 | targets solved of 6 | α 0.2: 2 of 6 against 2 of 6; range not given | Not a fair test | 11 |
| test-qrm2-haiku-3 [4x](ai-agent-results.md#4x-qr-with-milestones-claude-haiku-labs-five-runs-each-2026-12-01-to-02) | Lean, QR milestones, 11 targets | 4 Claude Haiku, equal | $1 a lab, fixed | 5 | targets proved of 11 | α 0.2: −2.8 (−5.5 to −0.1) | Not a fair test | 12 |
| qr-4 [4v](ai-agent-results.md#4v-qr-set-qr-4-fair-prompts-and-free-searches-one-run-each-stopped-2026-11-29) | Lean, QR, 1 target | 4 DeepSeek V4.1 Flash, equal | $1 a lab, fixed | 1 | hidden steps of 206 at $2.80 of work | α 0.2: 52 against 54; range not given | Not a fair test | 10 |
| qr-3 [4u](ai-agent-results.md#4u-qr-set-qr-3-second-fair-prompt-run-stopped-2026-11-27) | Lean, QR, 1 target | 4 DeepSeek V4.1 Flash, equal | $4 a run, fixed | 1 | hidden steps when stopped | α 0.2: 48 against 54; range not given | Not a fair test | 13 |
| qr-1 carried on [4s](ai-agent-results.md#4s-qr-set-qr-1-carried-on-to-600-rounds-one-run-each-stopped-2026-11-27) | Lean, QR, 1 target | 4 DeepSeek V4.1 Flash, equal | $2 a lab, fixed, may not stop | 1 | hidden steps of 206 by $6.80 | α 0.2: 78 against 81; range not given | Not a fair test | 14 |
| qr-1 [4p](ai-agent-results.md#4p-qr-set-traditional-shared-library-and-oso-side-by-side-one-run-each-2026-11-26) | Lean, QR, 1 target | 4 DeepSeek V4.1 Flash, equal | $2 a lab, fixed, may not stop | 1 | hidden steps of 206 | α 0.2: 70 against 69; range not given | First look | 15 |
| deep-fermat-2 [4m](ai-agent-results.md#4m-deep-set-traditional-shared-library-and-oso-side-by-side-one-run-each-2026-11-25) | Lean, deep set, 1 target | 4 DeepSeek V4.1 Flash, equal | $2 a lab, fixed, may not stop | 1 | hidden steps of 95 by $2 | α 0.2: 38 against 51; range not given | First look | 15 |
| lean-e1 [4k](ai-agent-results.md#4k-e1-reward-instruction-or-seeing-earnings-2026-11-24-to-25) | Lean, 27 targets | 4 DeepSeek V4.1 Flash, equal | $0.40 a lab, fixed, may not stop | 5 | lemmas cited later | α 0.2: +3.8 (−1.9 to +9.5) | Finding | 16 |
| lean-hard-2 [4g](ai-agent-results.md#4g-harder-targets-main-run-2026-11-09) | Lean, hard set, 11 targets | 4 DeepSeek, equal | $0.40 a lab, fixed, may not stop | 5 | median money to 7 targets | α 0.2: $0.484 against $0.335; range not given | Lead | 17 |
| lean-part-a [4b](ai-agent-results.md#4b-may-quit-labs-may-stop-early-2026-11-08) | Lean, 8 targets | 4 DeepSeek, equal | $0.15 a lab, fixed, may stop | 10 | targets proved of 8 | α 0.2: +0.0 (−0.8 to +0.8) | Finding | 18 |
| lean-part-a [4b](ai-agent-results.md#4b-may-quit-labs-may-stop-early-2026-11-08) | Lean, 8 targets | 4 DeepSeek, equal | $0.15 a lab, fixed, may stop | 10 | targets proved of 8 | α 0.8: +0.1 (−0.8 to +1.0) | Finding | 18 |
| lean-b5 [4a](ai-agent-results.md#4a-fair-prompt-check-2026-11-07-to-08) | Lean, 8 targets | 4 DeepSeek, equal | $0.20 a lab, fixed, may not stop | 10 | B5 proved, share of runs | α 0.2: +0.10 (−0.28 to +0.45) | Finding | 19 |
| lean-main-b [4](ai-agent-results.md#4-spend-all-labs-must-spend-all-their-money-2026-11-07) | Lean, 8 targets | 4 DeepSeek V4.1 Flash, equal | $0.15 a lab, fixed, may not stop | 20 | targets proved of 8 | α 0.2: +0.40 (−0.13 to +0.93) | Finding | 20 |
| lean-main-b [4](ai-agent-results.md#4-spend-all-labs-must-spend-all-their-money-2026-11-07) | Lean, 8 targets | 4 DeepSeek V4.1 Flash, equal | $0.15 a lab, fixed, may not stop | 20 | targets proved of 8 | α 0.8: −0.05 (−0.59 to +0.49) | Finding | 20 |
| pilot-societies-1 [3](ai-agent-results.md#3-seven-setups-pilot-2026-11-07) | Lean, 8 targets | 4 DeepSeek, equal | $0.15 a lab, fixed | 2 | targets proved of 8 | α 0.2: 6.0 against 5.0; range not given | First look | 21 |
| pilot-societies-1 [3](ai-agent-results.md#3-seven-setups-pilot-2026-11-07) | Lean, 8 targets | 4 DeepSeek, equal | $0.15 a lab, fixed | 2 | targets proved of 8 | α 0.8: 4.5 against 5.0; range not given | First look | 21 |

Notes:

1. Not a planned comparison.
2. Lower is better. At 12 targets sharing only was ahead ($0.57 against $0.92).
3. Two runs per setup.
4. Lower is better. Targets proved: −0.4 (−1.1 to +0.3).
5. Both at the ceiling.
6. Near a ceiling. See 4ag for the library fault.
7. This run has not been repeated with the library fix.
8. Cut short by the usage limit; the measure fixed in advance was not obtained. These are counts at the same $1.20 of work a run.
9. Money was released so thinly that most turns got one try and no second one.
10. OSO labs did not act on the rule, or nothing was ever paid under it, so OSO ran as the shared library.
11. A rule was missing from the posted text, so T3 could not be passed and the targets above it were out of reach.
12. OSO labs did not act on the rule, or nothing was ever paid under it, so OSO ran as the shared library. The range is too narrow, the section says.
13. Stopped early; the write-up says it is not a result.
14. Turns cost the sharing labs about twice as much as traditional.
15. One run each. Hidden steps are not targets.
16. Not targets: the measure fixed in advance here is lemmas cited later. Both told to earn.
17. Lower is better. Too few runs for a range on a median.
18. Run before 2026-11-08: flow-back was split by money spent, not lines saved. The write-up says the counts stand; what labs did could have differed a little.
19. Targets proved: +0.5 (−0.4 to +1.4). Run before 2026-11-08: flow-back was split by money spent, not lines saved. The write-up says the counts stand; what labs did could have differed a little.
20. The prompts differed by more than the rules. Run before 2026-11-08: flow-back was split by money spent, not lines saved. The write-up says the counts stand; what labs did could have differed a little.
21. m 1. Run before 2026-11-08: flow-back was split by money spent, not lines saved. The write-up says the counts stand; what labs did could have differed a little.
22. Planned (4at). Sharing only is the 4aq follow-up arm, run Dec 26 to 27, so not side by side with OSO α 0.2 (Dec 27 to 30). 5 runs per setup could see a gap of 5.4 targets.

### C. OSO against traditional

A is OSO (public at once, α 0.2 unless said). B is traditional. Both rules change together.

| Experiment | Subject | Labs | Money | Runs | Measure | A minus B (95% range) | Grade | Note |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| code-trio-1 [4aq](ai-agent-results.md#4aq-coding-trio-set-three-tools-that-share-nothing-getting-past-three-separate-parsers-design-fixed-in-advance-5-runs-per-setup-planned-2026-12-24) | code, trio set, 40 targets | 2 strong, 6 weak Claude Haiku | $0.75 a lab, f 0.5 in 4 epochs, may not stop | 5 | share of the 3 parsers passed | 47% against 73%; targets of 40 22.4 against 30.0; range not given | Lead | 1 |
| code-sheet-mix-1 [4ao](ai-agent-results.md#4ao-coding-sheet-set-spreadsheet-engine-97-targets-sonnet-and-haiku-labs-four-setups-one-run-each-2026-12-22-to-23) | code, sheet set, 97 targets | 2 strong Claude Sonnet, 6 weak Claude Haiku | $1.50 a lab, f 0.5 in 4 epochs, may not stop | 1 | targets solved of 97 | 9 against 5; range not given | First look |  |
| code-sql40-confirm-1 [4an](ai-agent-results.md#4an-coding-sql-set-medium-size-confirmation-of-4ak-design-fixed-in-advance-5-runs-per-setup-planned-2026-12-23) | code, sql set, 40 targets | 2 strong, 6 weak Claude Haiku | $0.75 a lab, f 0.5 in 4 epochs, may not stop | 5 | targets solved of 40 | 24.8 against 19.0; range not given | Lead | 1 |
| code-sql70-haiku-1 [4am](ai-agent-results.md#4am-coding-sql-set-large-size-five-setups-the-board-included-one-run-each-2026-12-21-to-22) | code, sql set, 70 targets | 2 strong, 6 weak Claude Haiku | $1.50 a lab, f 0.5 in 4 epochs, may not stop | 1 | targets solved of 70 | 46 against 58; range not given | First look |  |
| nt3-haiku-1 [4al](ai-agent-results.md#4al-lean-number-theory-set-strong-and-weak-labs-money-follows-earnings-one-run-each-2026-12-22) | Lean, nt3, 23 targets | 2 strong, 2 weak Claude Haiku | $1 a lab, f 0.5 in 4 epochs, may not stop | 1 | money to prove all 23 | $1.53 against $2.88; range not given | First look | 2 |
| code-sql40-five-1 [4ak](ai-agent-results.md#4ak-coding-sql-set-medium-size-public-when-used-and-the-track-record-two-runs-each-2026-12-20-to-21) | code, sql set, 40 targets | 2 strong, 6 weak Claude Haiku | $0.75 a lab, f 0.5 in 4 epochs, may not stop | 2 | targets solved of 40 | 12.5 against 21.0; range not given | First look | 3 |
| code-sql40-haiku-3 [4aj](ai-agent-results.md#4aj-coding-sql-set-medium-size-strong-and-weak-labs-money-follows-earnings-five-runs-each-2026-12-11-to-15) | code, sql set, 40 targets | 2 strong, 6 weak Claude Haiku | $0.75 a lab, f 0.5 in 4 epochs, may not stop | 5 | targets solved of 40 | −13.6 (−31.6 to +4.4) | Finding |  |
| qrm3-lookup-1f [4ag](ai-agent-results.md#4ag-qr-with-13-milestones-fixed-budgets-with-the-harness-looking-the-library-up-five-runs-each-2026-12-06-to-10) | Lean, QR milestones, 14 targets | 4 Claude Haiku, equal | $1 a lab, fixed | 5 | targets proved of 14 | +1.2 (+0.2 to +2.2) | Lead | 4 |
| code-sql-haiku-2 [4af](ai-agent-results.md#4af-coding-sql-set-small-size-of-the-big-software-test-first-look-one-run-each-2026-12-09) | code, sql set, 20 targets | 4 Claude Haiku, equal | $0.50 a lab, fixed, may not stop | 1 | targets solved of 20 | 20 of 20 against 14 of 20; range not given | First look | 5 |
| qrm3-fixed-1b [4ae](ai-agent-results.md#4ae-qr-with-13-milestones-fixed-budgets-five-runs-each-2026-12-04) | Lean, QR milestones, 14 targets | 4 Claude Haiku, equal | $1 a lab, fixed | 5 | targets proved of 14 | +0.8 (−0.1 to +1.7) | Finding | 6 |
| qrm3-follow-2 [4ac](ai-agent-results.md#4ac-qr-with-13-milestones-money-follows-earnings-repeat-with-whole-turns-five-runs-each-2026-12-03-to-04) | Lean, QR milestones, 14 targets | 4 Claude Haiku, equal | $4 a run, f 0.5 each round | 5 | targets proved of 14 | written as B minus A: +6.4 (+3.3 to +9.5) | Finding | 7 |
| code-db-haiku-2 [4ab](ai-agent-results.md#4ab-coding-db-set-five-runs-each-cut-short-by-the-usage-limit-2026-12-03) | code, db set, 16 targets | 4 Claude Haiku, equal | $3 a lab, fixed | 5 | targets solved of 16 | 8.0 against 7.8; range not given | Not a fair test | 8 |
| code-db-haiku-1 [4z](ai-agent-results.md#4z-coding-db-set-first-look-one-run-each-2026-12-03) | code, db set, 16 targets | 4 Claude Haiku, equal | $3 a lab, fixed | 1 | work to solve all 16 | $1.84 against $2.58; range not given | Not a fair test | 9 |
| code-lang-haiku-1 [4y](ai-agent-results.md#4y-coding-with-a-size-limit-lang-set-a-rule-missing-from-the-posted-text-one-run-each-2026-12-02-to-03) | code, lang set, 6 targets | 4 Claude Haiku, equal | $1 a lab, fixed | 1 | targets solved of 6 | 2 of 6 against 2 of 6; range not given | Not a fair test | 10 |
| test-qrm2-haiku-3 [4x](ai-agent-results.md#4x-qr-with-milestones-claude-haiku-labs-five-runs-each-2026-12-01-to-02) | Lean, QR milestones, 11 targets | 4 Claude Haiku, equal | $1 a lab, fixed | 5 | targets proved of 11 | 4.2 against 5.0; range not given | Not a fair test | 9 |
| qr-4 [4v](ai-agent-results.md#4v-qr-set-qr-4-fair-prompts-and-free-searches-one-run-each-stopped-2026-11-29) | Lean, QR, 1 target | 4 DeepSeek V4.1 Flash, equal | $1 a lab, fixed | 1 | hidden steps of 206 at $2.80 of work | 52 against 59; range not given | Not a fair test | 9 |
| qr-3 [4u](ai-agent-results.md#4u-qr-set-qr-3-second-fair-prompt-run-stopped-2026-11-27) | Lean, QR, 1 target | 4 DeepSeek V4.1 Flash, equal | $4 a run, fixed | 1 | hidden steps when stopped | 48 against 58; range not given | Not a fair test | 11 |
| qr-1 carried on [4s](ai-agent-results.md#4s-qr-set-qr-1-carried-on-to-600-rounds-one-run-each-stopped-2026-11-27) | Lean, QR, 1 target | 4 DeepSeek V4.1 Flash, equal | $2 a lab, fixed, may not stop | 1 | hidden steps of 206 by $6.80 | 78 against 96; range not given | Not a fair test | 12 |
| qr-1 [4p](ai-agent-results.md#4p-qr-set-traditional-shared-library-and-oso-side-by-side-one-run-each-2026-11-26) | Lean, QR, 1 target | 4 DeepSeek V4.1 Flash, equal | $2 a lab, fixed, may not stop | 1 | hidden steps of 206 | 70 against 56; range not given | First look | 13 |
| deep-fermat-2 [4m](ai-agent-results.md#4m-deep-set-traditional-shared-library-and-oso-side-by-side-one-run-each-2026-11-25) | Lean, deep set, 1 target | 4 DeepSeek V4.1 Flash, equal | $2 a lab, fixed, may not stop | 1 | hidden steps of 95 by $2 | 38 against 34; range not given | First look | 13 |
| deep-fermat-trad-1 against deep-fermat-1 [4l](ai-agent-results.md#4l-deep-set-traditional-on-fermats-little-theorem-one-run-2026-11-24-to-25) [4j](ai-agent-results.md#4j-deep-set-fermats-little-theorem-from-scratch-one-run-2026-11-23-to-24) | Lean, deep set, 1 target | 4 DeepSeek V4.1 Flash, equal | $2 a lab, fixed, may not stop | 1 | hidden steps of 95 by $2 | 52 against 27; range not given | First look | 14 |
| lean-hard-2 [4g](ai-agent-results.md#4g-harder-targets-main-run-2026-11-09) | Lean, hard set, 11 targets | 4 DeepSeek, equal | $0.40 a lab, fixed, may not stop | 5 | median money to 7 targets | $0.484 against $0.418; range not given | Not a fair test | 15 |
| lean-part-a [4b](ai-agent-results.md#4b-may-quit-labs-may-stop-early-2026-11-08) | Lean, 8 targets | 4 DeepSeek, equal | $0.15 a lab, fixed, may stop | 10 | targets proved of 8 | 5.0 against 5.0; range not given | Finding | 16 |
| lean-main-b [4](ai-agent-results.md#4-spend-all-labs-must-spend-all-their-money-2026-11-07) | Lean, 8 targets | 4 DeepSeek V4.1 Flash, equal | $0.15 a lab, fixed, may not stop | 20 | targets proved of 8 | 6.25 against 5.80; range not given | Finding | 17 |
| pilot-societies-1 [3](ai-agent-results.md#3-seven-setups-pilot-2026-11-07) | Lean, 8 targets | 4 DeepSeek, equal | $0.15 a lab, fixed | 2 | targets proved of 8 | 6.0 against 3.5; range not given | First look | 18 |
| race-speed [2](ai-agent-results.md#2-oso-against-traditional-4-deepseek-labs) | Lean, speed race | 4 DeepSeek, equal | fixed | 5 paired | no measure given | no difference; no numbers given | Not a fair test | 19 |
| race-cheap [2](ai-agent-results.md#2-oso-against-traditional-4-deepseek-labs) | Lean, 4 counted targets | 4 DeepSeek, equal | $0.15 a lab, fixed | 5 paired | counted targets proved of 4 | 2.0 against 1.6; range not given | Finding | 20 |
| community-2026-10-20b [2](ai-agent-results.md#2-oso-against-traditional-4-deepseek-labs) | Lean, 8 targets | 4, mixed models | $0.40 a lab, fixed | 1 | targets proved of 8 | 4 of 8 against 4 of 8; range not given | First look | 21 |

Notes:

1. Not a planned comparison.
2. Lower is better. Every setup proved all 23.
3. Two runs per setup.
4. Not the measure fixed in advance. Work to the 12th target: $1.99 against $3.35.
5. Traditional rerun with a harness fix gave 14 of 20 again. OSO is from the earlier run.
6. Traditional ran a day later.
7. Traditional ran two days later.
8. Cut short by the usage limit; the measure fixed in advance was not obtained. These are counts at the same $1.20 of work a run.
9. OSO labs did not act on the rule, or nothing was ever paid under it, so OSO ran as the shared library.
10. A rule was missing from the posted text, so T3 could not be passed and the targets above it were out of reach.
11. Stopped early; the write-up says it is not a result.
12. Turns cost the sharing labs about twice as much as traditional.
13. One run each. Hidden steps are not targets.
14. One run a side on different days. OSO proved the target for $2.53; traditional did not.
15. Traditional and the plain planner ran later, at a higher price per token: their budgets bought about a quarter less thinking. Money is repriced, thinking cannot be.
16. Run before 2026-11-08: flow-back was split by money spent, not lines saved. The write-up says the counts stand; what labs did could have differed a little.
17. Traditional was added afterwards and ran later. Run before 2026-11-08: flow-back was split by money spent, not lines saved. The write-up says the counts stand; what labs did could have differed a little.
18. m 1.
19. Not valid: the key ran out of money and calls were refused.
20. m 1. Money to reach 2 counted targets ($0.13 against $0.24) was chosen after the run. Run before 2026-11-08: flow-back was split by money spent, not lines saved. The write-up says the counts stand; what labs did could have differed a little.
21. Mixed models, one run a side.

### D. When results go public

A is public when used (in a solved target). B is public at once, or traditional in the check.

| Experiment | Subject | Labs | Money | Runs | Measure | A minus B (95% range) | Grade | Note |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| code-trio-1 [4aq](ai-agent-results.md#4aq-coding-trio-set-three-tools-that-share-nothing-getting-past-three-separate-parsers-design-fixed-in-advance-5-runs-per-setup-planned-2026-12-24) | code, trio set, 40 targets | 2 strong, 6 weak Claude Haiku | $0.75 a lab, f 0.5 in 4 epochs, may not stop | 5 | share of the 3 parsers passed | α 0.2, used − at once: +20 points (−27 to +67); targets of 40 +8.4 (−8.2 to +25.0) | Finding | 1 |
| code-trio-1 [4aq](ai-agent-results.md#4aq-coding-trio-set-three-tools-that-share-nothing-getting-past-three-separate-parsers-design-fixed-in-advance-5-runs-per-setup-planned-2026-12-24) | code, trio set, 40 targets | 2 strong, 6 weak Claude Haiku | $0.75 a lab, f 0.5 in 4 epochs, may not stop | 5 | share of the 3 parsers passed | α 1, used − at once: 53% against 47%; range not given | Lead | 2 |
| code-trio-1 [4aq](ai-agent-results.md#4aq-coding-trio-set-three-tools-that-share-nothing-getting-past-three-separate-parsers-design-fixed-in-advance-5-runs-per-setup-planned-2026-12-24) | code, trio set, 40 targets | 2 strong, 6 weak Claude Haiku | $0.75 a lab, f 0.5 in 4 epochs, may not stop | 5 | share of the 3 parsers passed | check, used α 1 − traditional: −20 points (−61 to +21); targets of 40 −5.8 (−20.1 to +8.5) | Finding | 3 |
| code-sheet-mix-1 [4ao](ai-agent-results.md#4ao-coding-sheet-set-spreadsheet-engine-97-targets-sonnet-and-haiku-labs-four-setups-one-run-each-2026-12-22-to-23) | code, sheet set, 97 targets | 2 strong Claude Sonnet, 6 weak Claude Haiku | $1.50 a lab, f 0.5 in 4 epochs, may not stop | 1 | targets solved of 97 | α 0.2, used − at once: 7 against 9; range not given | First look |  |
| code-sql40-confirm-1 [4an](ai-agent-results.md#4an-coding-sql-set-medium-size-confirmation-of-4ak-design-fixed-in-advance-5-runs-per-setup-planned-2026-12-23) | code, sql set, 40 targets | 2 strong, 6 weak Claude Haiku | $0.75 a lab, f 0.5 in 4 epochs, may not stop | 5 | targets solved of 40 | α 0.2, used − at once: +8.8 (−8.2 to +25.8) | Finding | 1 |
| code-sql40-confirm-1 [4an](ai-agent-results.md#4an-coding-sql-set-medium-size-confirmation-of-4ak-design-fixed-in-advance-5-runs-per-setup-planned-2026-12-23) | code, sql set, 40 targets | 2 strong, 6 weak Claude Haiku | $0.75 a lab, f 0.5 in 4 epochs, may not stop | 5 | targets solved of 40 | α 1, used − at once: 24.8 against 19.4; range not given | Lead | 2 |
| code-sql40-confirm-1 [4an](ai-agent-results.md#4an-coding-sql-set-medium-size-confirmation-of-4ak-design-fixed-in-advance-5-runs-per-setup-planned-2026-12-23) | code, sql set, 40 targets | 2 strong, 6 weak Claude Haiku | $0.75 a lab, f 0.5 in 4 epochs, may not stop | 5 | targets solved of 40 | check, used α 1 − traditional: +5.8 (−17.5 to +29.1) | Finding | 3 |
| code-sql70-haiku-1 [4am](ai-agent-results.md#4am-coding-sql-set-large-size-five-setups-the-board-included-one-run-each-2026-12-21-to-22) | code, sql set, 70 targets | 2 strong, 6 weak Claude Haiku | $1.50 a lab, f 0.5 in 4 epochs, may not stop | 1 | targets solved of 70 | α 0.2, used − at once: 69 against 46; range not given | First look |  |
| nt3-haiku-1 [4al](ai-agent-results.md#4al-lean-number-theory-set-strong-and-weak-labs-money-follows-earnings-one-run-each-2026-12-22) | Lean, nt3, 23 targets | 2 strong, 2 weak Claude Haiku | $1 a lab, f 0.5 in 4 epochs, may not stop | 1 | money to prove all 23 | α 0.2, used − at once: $2.51 against $1.53; range not given | First look | 4 |
| code-sql40-five-1 [4ak](ai-agent-results.md#4ak-coding-sql-set-medium-size-public-when-used-and-the-track-record-two-runs-each-2026-12-20-to-21) | code, sql set, 40 targets | 2 strong, 6 weak Claude Haiku | $0.75 a lab, f 0.5 in 4 epochs, may not stop | 2 | targets solved of 40 | α 0.2, used − at once: 39.5 against 12.5; range not given | First look | 5 |

Notes:

1. Planned, with 5 runs per setup and the design fixed in advance.
2. Not a planned comparison. The plan’s own test of publishing at α 1 is sharing only against traditional, in group A.
3. Planned. A check expected near 0: at α 1 the two publish the same way.
4. Lower is better.
5. Two runs per setup. In 4ak the labs under public when used were told they see failed tries, but that list was off.

### E. Flow-back with public when used

A is public when used at α 0.2. B is public when used at α 1, or traditional where a row says so.

| Experiment | Subject | Labs | Money | Runs | Measure | A minus B (95% range) | Grade | Note |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| code-trio-1 [4aq](ai-agent-results.md#4aq-coding-trio-set-three-tools-that-share-nothing-getting-past-three-separate-parsers-design-fixed-in-advance-5-runs-per-setup-planned-2026-12-24) | code, trio set, 40 targets | 2 strong, 6 weak Claude Haiku | $0.75 a lab, f 0.5 in 4 epochs, may not stop | 5 | share of the 3 parsers passed | α 0.2 − α 1: +13 points (−34 to +61); targets of 40 +6.6 (−9.8 to +23.0) | Finding | 2 |
| code-trio-1 [4aq](ai-agent-results.md#4aq-coding-trio-set-three-tools-that-share-nothing-getting-past-three-separate-parsers-design-fixed-in-advance-5-runs-per-setup-planned-2026-12-24) | code, trio set, 40 targets | 2 strong, 6 weak Claude Haiku | $0.75 a lab, f 0.5 in 4 epochs, may not stop | 5 | share of the 3 parsers passed | α 0.2 − traditional: 67% against 73%; range not given | Lead | 1 |
| code-sheet-mix-1 [4ao](ai-agent-results.md#4ao-coding-sheet-set-spreadsheet-engine-97-targets-sonnet-and-haiku-labs-four-setups-one-run-each-2026-12-22-to-23) | code, sheet set, 97 targets | 2 strong Claude Sonnet, 6 weak Claude Haiku | $1.50 a lab, f 0.5 in 4 epochs, may not stop | 1 | targets solved of 97 | α 0.2 − traditional: 7 against 5; range not given | First look | 1 |
| code-sql40-confirm-1 [4an](ai-agent-results.md#4an-coding-sql-set-medium-size-confirmation-of-4ak-design-fixed-in-advance-5-runs-per-setup-planned-2026-12-23) | code, sql set, 40 targets | 2 strong, 6 weak Claude Haiku | $0.75 a lab, f 0.5 in 4 epochs, may not stop | 5 | targets solved of 40 | α 0.2 − α 1: +8.8 (−9.9 to +27.5) | Finding | 2 |
| code-sql40-confirm-1 [4an](ai-agent-results.md#4an-coding-sql-set-medium-size-confirmation-of-4ak-design-fixed-in-advance-5-runs-per-setup-planned-2026-12-23) | code, sql set, 40 targets | 2 strong, 6 weak Claude Haiku | $0.75 a lab, f 0.5 in 4 epochs, may not stop | 5 | targets solved of 40 | α 0.2 − traditional: 33.6 against 19.0; range not given | Lead | 1 |
| code-sql70-haiku-1 [4am](ai-agent-results.md#4am-coding-sql-set-large-size-five-setups-the-board-included-one-run-each-2026-12-21-to-22) | code, sql set, 70 targets | 2 strong, 6 weak Claude Haiku | $1.50 a lab, f 0.5 in 4 epochs, may not stop | 1 | targets solved of 70 | α 0.2 − traditional: 69 against 58; range not given | First look | 1 |
| nt3-haiku-1 [4al](ai-agent-results.md#4al-lean-number-theory-set-strong-and-weak-labs-money-follows-earnings-one-run-each-2026-12-22) | Lean, nt3, 23 targets | 2 strong, 2 weak Claude Haiku | $1 a lab, f 0.5 in 4 epochs, may not stop | 1 | money to prove all 23 | α 0.2 − traditional: $2.51 against $2.88; range not given | First look | 1 |
| code-sql40-five-1 [4ak](ai-agent-results.md#4ak-coding-sql-set-medium-size-public-when-used-and-the-track-record-two-runs-each-2026-12-20-to-21) | code, sql set, 40 targets | 2 strong, 6 weak Claude Haiku | $0.75 a lab, f 0.5 in 4 epochs, may not stop | 2 | targets solved of 40 | α 0.2 − traditional: 39.5 against 21.0; range not given | First look | 1 |

Notes:

1. Against traditional, not against public when used at α 1 (not run or not planned), so it is the nearest group. At α 1 public when used publishes as traditional does.
2. Planned, with 5 runs per setup and the design fixed in advance.

### F. Labs choose what to publish

A is labs choose at α 0.2. B is labs choose at α 1, or traditional where a row says so.

| Experiment | Subject | Labs | Money | Runs | Measure | A minus B (95% range) | Grade | Note |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| qr-choose-1 [4q](ai-agent-results.md#4q-qr-set-labs-choose-what-to-publish-α-1-vs-α-02-one-run-each-2026-11-27) | Lean, QR, 1 target | 4 DeepSeek V4.1 Flash, equal | $2 a lab, fixed, may not stop | 1 | lemmas published at once | α 0.2 against α 1: 100% against 96%; +3 points; range not given | First look | 1 |
| lean-big-1 [4i](ai-agent-results.md#4i-labs-choose-on-the-bigger-set-knowledge-reward-off-2026-11-22-to-23) | Lean, 27 targets | 4 DeepSeek V4.1 Flash, equal | $0.40 a lab, fixed, may not stop | 5 | lemmas published at once | α 0.2 − α 1: +4 points (−3 to +12) | Finding | 2 |
| lean-big-1 [4i](ai-agent-results.md#4i-labs-choose-on-the-bigger-set-knowledge-reward-off-2026-11-22-to-23) | Lean, 27 targets | 4 DeepSeek V4.1 Flash, equal | $0.40 a lab, fixed, may not stop | 5 | targets proved of 27 | α 0.2 − α 1: +0.6 (−0.5 to +1.7) | Lead | 3 |
| lean-big-1 [4i](ai-agent-results.md#4i-labs-choose-on-the-bigger-set-knowledge-reward-off-2026-11-22-to-23) | Lean, 27 targets | 4 DeepSeek V4.1 Flash, equal | $0.40 a lab, fixed, may not stop | 5 | targets proved of 27 | α 0.2 − traditional: +1.2 (−0.3 to +2.7) | Lead | 3 |
| lean-m3-off [4h](ai-agent-results.md#4h-labs-choose-knowledge-reward-off-2026-11-09-to-10) | Lean, 8 targets | 4 DeepSeek, equal | $0.15 a lab, fixed, may not stop | 10 | lemmas published at once | α 0.2 − α 1: +35 points (−18 to +87) | Finding | 4 |
| lean-m3-off [4h](ai-agent-results.md#4h-labs-choose-knowledge-reward-off-2026-11-09-to-10) | Lean, 8 targets | 4 DeepSeek, equal | $0.15 a lab, fixed, may not stop | 10 | targets proved of 8 | α 0.2 − α 1: +0.7 (−0.3 to +1.7) | Lead | 3 |
| lean-m3 [4c](ai-agent-results.md#4c-labs-choose-what-to-publish-2026-11-08-roadmap-m3) | Lean, 8 targets | 4 DeepSeek, equal | $0.15 a lab, fixed, may not stop | 10 | lemmas published at once | α 0.2 − α 1: +1 point (−1 to +2) | Finding | 5 |
| lean-m3 [4c](ai-agent-results.md#4c-labs-choose-what-to-publish-2026-11-08-roadmap-m3) | Lean, 8 targets | 4 DeepSeek, equal | $0.15 a lab, fixed, may not stop | 10 | targets proved of 8 | α 0.2 − α 1: +0.4 (−0.6 to +1.4) | Lead | 6 |

Notes:

1. Reward off. Hidden steps by $2 a run: 76 against 78.
2. Reward off.
3. Targets were not the measure fixed in advance.
4. Reward off. The α 1 share rests on few lemmas. α 0.8: 63% (31–94%).
5. Reward on, by proof size. α 0.8: 99% (97–100%). Run before 2026-11-08: flow-back was split by money spent, not lines saved. The write-up says the counts stand; what labs did could have differed a little.
6. Targets were not the measure fixed in advance. Run before 2026-11-08: flow-back was split by money spent, not lines saved. The write-up says the counts stand; what labs did could have differed a little.

### G. Money

A is fixed budgets, or labs that must spend. B is money that follows earnings, or labs that may stop. In the last row A is one lab with twice B’s money (a positive control). In qrm3-timing-1, A is f 0 all at the start and B f 0 released each round (timing), or A is f 0 and B f 0.5, both released each round (earnings).

| Experiment | Subject | Labs | Money | Runs | Measure | A minus B (95% range) | Grade | Note |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| code-trio-upfront-1 against code-trio-strong-1 [4at](ai-agent-results.md#4at-coding-trio-set-why-does-a-group-fall-short-of-one-lab-design-fixed-in-advance-5-runs-per-setup-planned-2026-12-27) | code, trio set, 40 targets | 8 strong Claude Haiku, equal | $0.75 a lab: f 0 all at the start against f 0.5 in 4 epochs, may not stop | 5 | targets solved of 40 | sharing only: +3.8 (+0.7 to +6.9); share of the 3 parsers passed 0 points (0 to 0) | Finding | 6 |
| qrm3-fixed-1b against qrm3-follow-2 [4ae](ai-agent-results.md#4ae-qr-with-13-milestones-fixed-budgets-five-runs-each-2026-12-04) [4ac](ai-agent-results.md#4ac-qr-with-13-milestones-money-follows-earnings-repeat-with-whole-turns-five-runs-each-2026-12-03-to-04) | Lean, QR milestones, 14 targets | 4 Claude Haiku, equal | $4 a run: fixed against f 0.5 each round | 5 | targets proved of 14 | shared library: +6.4 (+4.1 to +8.7) | Finding | 1 |
| qrm3-fixed-1b against qrm3-follow-2 [4ae](ai-agent-results.md#4ae-qr-with-13-milestones-fixed-budgets-five-runs-each-2026-12-04) [4ac](ai-agent-results.md#4ac-qr-with-13-milestones-money-follows-earnings-repeat-with-whole-turns-five-runs-each-2026-12-03-to-04) | Lean, QR milestones, 14 targets | 4 Claude Haiku, equal | $4 a run: fixed against f 0.5 each round | 5 | targets proved of 14 | OSO α 0.2: 12.2 against 3.8; range not given | Finding | 1 |
| qrm3-fixed-1b against qrm3-follow-2 [4ae](ai-agent-results.md#4ae-qr-with-13-milestones-fixed-budgets-five-runs-each-2026-12-04) [4ac](ai-agent-results.md#4ac-qr-with-13-milestones-money-follows-earnings-repeat-with-whole-turns-five-runs-each-2026-12-03-to-04) | Lean, QR milestones, 14 targets | 4 Claude Haiku, equal | $4 a run: fixed against f 0.5 each round | 5 | targets proved of 14 | traditional: 11.4 against 10.2; range not given | Finding | 1 |
| qrm3-timing-1 [4as](ai-agent-results.md#4as-qr-with-13-milestones-timing-of-money-against-paying-by-earnings-design-fixed-in-advance-5-runs-per-setup-run-2026-12-24-to-26) | Lean, QR milestones, 14 targets | 4 Claude Haiku, equal | $1 a lab, f 0: all at the start against released each round | 5 | targets proved of 14 | traditional: +9.8 (+9.2 to +10.4) | Finding | 4 |
| qrm3-timing-1 [4as](ai-agent-results.md#4as-qr-with-13-milestones-timing-of-money-against-paying-by-earnings-design-fixed-in-advance-5-runs-per-setup-run-2026-12-24-to-26) | Lean, QR milestones, 14 targets | 4 Claude Haiku, equal | $1 a lab, f 0: all at the start against released each round | 5 | targets proved of 14 | sharing only: +9.8 (+9.2 to +10.4) | Finding | 4 |
| qrm3-timing-1 [4as](ai-agent-results.md#4as-qr-with-13-milestones-timing-of-money-against-paying-by-earnings-design-fixed-in-advance-5-runs-per-setup-run-2026-12-24-to-26) | Lean, QR milestones, 14 targets | 4 Claude Haiku, equal | $1 a lab, f 0: all at the start against released each round | 5 | targets proved of 14 | OSO α 0.2: +9.6 (+8.9 to +10.3) | Finding | 4 |
| qrm3-timing-1 [4as](ai-agent-results.md#4as-qr-with-13-milestones-timing-of-money-against-paying-by-earnings-design-fixed-in-advance-5-runs-per-setup-run-2026-12-24-to-26) | Lean, QR milestones, 14 targets | 4 Claude Haiku, equal | $1 a lab, released each round: f 0 against f 0.5 | 5 | targets proved of 14 | traditional: −9.8 (−10.4 to −9.2) | Finding | 5 |
| qrm3-timing-1 [4as](ai-agent-results.md#4as-qr-with-13-milestones-timing-of-money-against-paying-by-earnings-design-fixed-in-advance-5-runs-per-setup-run-2026-12-24-to-26) | Lean, QR milestones, 14 targets | 4 Claude Haiku, equal | $1 a lab, released each round: f 0 against f 0.5 | 5 | targets proved of 14 | sharing only: −8.6 (−12.0 to −5.2) | Finding | 5 |
| qrm3-timing-1 [4as](ai-agent-results.md#4as-qr-with-13-milestones-timing-of-money-against-paying-by-earnings-design-fixed-in-advance-5-runs-per-setup-run-2026-12-24-to-26) | Lean, QR milestones, 14 targets | 4 Claude Haiku, equal | $1 a lab, released each round: f 0 against f 0.5 | 5 | targets proved of 14 | OSO α 0.2: −3.8 (−8.1 to +0.5) | Finding | 5 |
| lean-part-a against lean-main-b [4b](ai-agent-results.md#4b-may-quit-labs-may-stop-early-2026-11-08) [4](ai-agent-results.md#4-spend-all-labs-must-spend-all-their-money-2026-11-07) | Lean, 8 targets | 4 DeepSeek, equal | $0.15 a lab, fixed: may stop against may not | 10 against 20 | targets proved of 8 | shared library, written as B minus A: −0.85 (−1.6 to −0.1) | Lead | 2 |
| lean-part-a against lean-main-b [4b](ai-agent-results.md#4b-may-quit-labs-may-stop-early-2026-11-08) [4](ai-agent-results.md#4-spend-all-labs-must-spend-all-their-money-2026-11-07) | Lean, 8 targets | 4 DeepSeek, equal | $0.15 a lab, fixed: may stop against may not | 10 against 20 | targets proved of 8 | OSO α 0.2, written as B minus A: −1.25 (−1.9 to −0.6) | Lead | 2 |
| code-db-alone-1 [4ar](ai-agent-results.md#4ar-coding-db-set-one-lab-alone-against-four-labs-with-the-same-money-design-fixed-in-advance-6-to-20-runs-per-setup-planned-2026-12-25) | code, db set, 16 targets | 1 Claude Haiku | $1.20 against $0.60 a run, fixed, may not stop | 15 | targets solved of 16 | single agent, all the money − single agent, half: +5.3 (+3.1 to +7.4) | Finding | 3 |

Notes:

1. Across two experiments, not side by side.
2. Written as may stop minus must spend. Noticed afterwards; the prompts differ too, so this is not only the effect of stopping.
3. The planned control of the run, expected above 0.
4. All at the start sat at the ceiling: 13 in every run, the top any run reached.
5. Paying half by earnings raised targets here; the measure was fixed in advance with the gap written as f 0 minus f 0.5.
6. Planned (4at). The f 0.5 runs are the 4aq follow-up arm (Dec 26 to 27), so not side by side. All at the start also has no epochs, so f and the timing of money change together. Both passed the same 2 of the 3 parsers in every run, so that range is a point.

### H. A community against one lab, and one lab planning

A is the structure named first in the row. B is the one named second.

| Experiment | Subject | Labs | Money | Runs | Measure | A minus B (95% range) | Grade | Note |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| code-trio-two-1 against code-trio-strong-1 [4at](ai-agent-results.md#4at-coding-trio-set-why-does-a-group-fall-short-of-one-lab-design-fixed-in-advance-5-runs-per-setup-planned-2026-12-27) | code, trio set, 40 targets | 2 strong Claude Haiku, against 8 strong | $6 a run in both ($3 against $0.75 a lab), f 0.5 in 4 epochs, may not stop | 5 | targets solved of 40 | 2 labs − 8 labs, both sharing only: +9.0 (+6.0 to +12.0); share of the 3 parsers passed +33 points (+33 to +33) | Finding | 11 |
| code-trio-planner-1 against code-trio-strong-1 [4at](ai-agent-results.md#4at-coding-trio-set-why-does-a-group-fall-short-of-one-lab-design-fixed-in-advance-5-runs-per-setup-planned-2026-12-27) | code, trio set, 40 targets | 8 strong Claude Haiku (lab 1 plans, 7 work), against 8 strong | $0.75 a lab, f 0.5 in 4 epochs, may not stop | 5 | targets solved of 40 | plain planner − sharing only: +0.4 (−10.8 to +11.6); share +7 points (−28 to +41) | Finding | 12 |
| code-trio-two-1 against code-trio-single-1 [4at](ai-agent-results.md#4at-coding-trio-set-why-does-a-group-fall-short-of-one-lab-design-fixed-in-advance-5-runs-per-setup-planned-2026-12-27) | code, trio set, 40 targets | 1 strong Claude Haiku, against 2 strong | $6 a run in both, f 0.5 in 4 epochs, may not stop | 5 | targets solved of 40 | single agent − 2 labs, sharing only: 0.0 (0.0 to 0.0); share 0 points (0 to 0) | Finding | 13 |
| code-trio-upfront-1 against code-trio-single-1 [4at](ai-agent-results.md#4at-coding-trio-set-why-does-a-group-fall-short-of-one-lab-design-fixed-in-advance-5-runs-per-setup-planned-2026-12-27) | code, trio set, 40 targets | 1 strong Claude Haiku, against 8 strong | $6 a run in both; the 8 labs f 0, all at the start | 5 | targets solved of 40 | single agent − 8 labs, money at the start: +5.2 (+4.6 to +5.8); share +33 points (+33 to +33) | Finding | 14 |
| code-trio-planner-1 against code-trio-single-1 [4at](ai-agent-results.md#4at-coding-trio-set-why-does-a-group-fall-short-of-one-lab-design-fixed-in-advance-5-runs-per-setup-planned-2026-12-27) | code, trio set, 40 targets | 1 strong Claude Haiku, against 8 strong (lab 1 plans) | $6 a run in both, f 0.5 in 4 epochs, may not stop | 5 | targets solved of 40 | single agent − plain planner: +8.6 (−2.2 to +19.4); share +27 points (−8 to +61) | Finding | 14 |
| code-trio-oso-1 against code-trio-single-1 [4at](ai-agent-results.md#4at-coding-trio-set-why-does-a-group-fall-short-of-one-lab-design-fixed-in-advance-5-runs-per-setup-planned-2026-12-27) | code, trio set, 40 targets | 1 strong Claude Haiku, against 8 strong | $6 a run in both, f 0.5 in 4 epochs, may not stop | 5 | targets solved of 40 | single agent − OSO α 0.2: +7.2 (+2.8 to +11.6); share +20 points (−3 to +43) | Finding | 14 |
| code-trio-strong-1 [4aq](ai-agent-results.md#4aq-coding-trio-set-three-tools-that-share-nothing-getting-past-three-separate-parsers-design-fixed-in-advance-5-runs-per-setup-planned-2026-12-24) | code, trio set, 40 targets | 1 strong Claude Haiku, against 8 strong | $6 a run in both, f 0.5 in 4 epochs, may not stop | 5 | share of the 3 parsers passed | single agent − traditional, 8 strong: +27 points (+8 to +45); targets of 40 +8.4 (+4.8 to +12.0) | Finding | 9 |
| code-trio-strong-1 [4aq](ai-agent-results.md#4aq-coding-trio-set-three-tools-that-share-nothing-getting-past-three-separate-parsers-design-fixed-in-advance-5-runs-per-setup-planned-2026-12-24) | code, trio set, 40 targets | 1 strong Claude Haiku, against 8 strong | $6 a run in both, f 0.5 in 4 epochs, may not stop | 5 | share of the 3 parsers passed | single agent − sharing only, 8 strong: +33 points (+33 to +33); targets +9.0 (+6.0 to +12.0) | Finding | 9 |
| code-trio-single-weak-1 [4aq](ai-agent-results.md#4aq-coding-trio-set-three-tools-that-share-nothing-getting-past-three-separate-parsers-design-fixed-in-advance-5-runs-per-setup-planned-2026-12-24) | code, trio set, 40 targets | 1 strong Claude Haiku, against 1 weak | $6 a run in both, f 0.5 in 4 epochs, may not stop | 5 | share of the 3 parsers passed | single agent, strong − single agent, weak: +53 points (+31 to +76); targets +20.4 (+10.9 to +29.9) | Finding | 10 |
| code-db-alone-1 [4ar](ai-agent-results.md#4ar-coding-db-set-one-lab-alone-against-four-labs-with-the-same-money-design-fixed-in-advance-6-to-20-runs-per-setup-planned-2026-12-25) | code, db set, 16 targets | 4 Claude Haiku, equal, against 1 | $1.20 a run in both, fixed, may not stop | 15 | targets solved of 16 | shared library − single agent: −4.3 (−6.1 to −2.4) | Finding | 6 |
| code-db-alone-1 [4ar](ai-agent-results.md#4ar-coding-db-set-one-lab-alone-against-four-labs-with-the-same-money-design-fixed-in-advance-6-to-20-runs-per-setup-planned-2026-12-25) | code, db set, 16 targets | 4 Claude Haiku, equal | $0.30 a lab, fixed, may not stop | 15 | targets solved of 16 | shared library − independent labs: +3.5 (+2.6 to +4.3) | Finding | 7 |
| code-trio-single-1 [4aq](ai-agent-results.md#4aq-coding-trio-set-three-tools-that-share-nothing-getting-past-three-separate-parsers-design-fixed-in-advance-5-runs-per-setup-planned-2026-12-24) | code, trio set, 40 targets | 1 strong Claude Haiku, against 2 strong and 6 weak | $6 a run in both, f 0.5 in 4 epochs, may not stop | 5 | share of the 3 parsers passed | single agent − traditional: +27 points (+8 to +45); targets of 40 +10.0 (+5.7 to +14.3) | Finding | 8 |
| code-trio-single-1 [4aq](ai-agent-results.md#4aq-coding-trio-set-three-tools-that-share-nothing-getting-past-three-separate-parsers-design-fixed-in-advance-5-runs-per-setup-planned-2026-12-24) | code, trio set, 40 targets | 1 strong Claude Haiku, against 2 strong and 6 weak | $6 a run in both, f 0.5 in 4 epochs, may not stop | 5 | share of the 3 parsers passed | single agent − sharing only: +53 points (+16 to +90); targets +16.8 (+1.1 to +32.5) | Finding | 8 |
| code-trio-single-1 [4aq](ai-agent-results.md#4aq-coding-trio-set-three-tools-that-share-nothing-getting-past-three-separate-parsers-design-fixed-in-advance-5-runs-per-setup-planned-2026-12-24) | code, trio set, 40 targets | 1 strong Claude Haiku, against 2 strong and 6 weak | $6 a run in both, f 0.5 in 4 epochs, may not stop | 5 | share of the 3 parsers passed | single agent − OSO α 0.2: +53 points (+16 to +90); targets +17.6 (+3.8 to +31.4) | Finding | 8 |
| code-trio-single-1 [4aq](ai-agent-results.md#4aq-coding-trio-set-three-tools-that-share-nothing-getting-past-three-separate-parsers-design-fixed-in-advance-5-runs-per-setup-planned-2026-12-24) | code, trio set, 40 targets | 1 strong Claude Haiku, against 2 strong and 6 weak | $6 a run in both, f 0.5 in 4 epochs, may not stop | 5 | share of the 3 parsers passed | single agent − public when used α 1: +47 points (+10 to +84); targets +15.8 (+2.2 to +29.4) | Finding | 8 |
| code-trio-single-1 [4aq](ai-agent-results.md#4aq-coding-trio-set-three-tools-that-share-nothing-getting-past-three-separate-parsers-design-fixed-in-advance-5-runs-per-setup-planned-2026-12-24) | code, trio set, 40 targets | 1 strong Claude Haiku, against 2 strong and 6 weak | $6 a run in both, f 0.5 in 4 epochs, may not stop | 5 | share of the 3 parsers passed | single agent − OSO α 0.2 public when used: +33 points (+4 to +63); targets +9.2 (0.0 to +18.4) | Finding | 8 |
| qrm3-sol-1b [4ad](ai-agent-results.md#4ad-qr-with-stronger-labs-four-gpt-62-sol-labs-prove-the-theorem-under-the-shared-library-not-under-oso-one-run-each-2026-12-04) | Lean, QR milestones, 14 targets | 4 GPT-6.2 Sol, equal | $5 a lab, fixed | 1 | the theorem proved | 4 labs sharing − one lab: proved for $6.03 against not proved for $5; range not given | First look | 1 |
| lean-hard-2 [4g](ai-agent-results.md#4g-harder-targets-main-run-2026-11-09) | Lean, hard set, 11 targets | 4 DeepSeek, equal | $0.40 a lab, fixed, may not stop | 5 | median money to 7 targets | planner with a good strategy − shared library: $0.134 against $0.335; range not given | Lead | 2 |
| lean-hard-2 [4g](ai-agent-results.md#4g-harder-targets-main-run-2026-11-09) | Lean, hard set, 11 targets | 4 DeepSeek, equal | $0.40 a lab, fixed, may not stop | 5 | median money to 7 targets | plain planner − shared library: $0.587 against $0.335; range not given | Not a fair test | 3 |
| pilot-societies-1 [3](ai-agent-results.md#3-seven-setups-pilot-2026-11-07) | Lean, 8 targets | 4 DeepSeek, equal | $0.15 a lab, fixed | 2 | targets proved of 8 | shared library − single agent: 5.0 against 4.0; range not given | First look | 4 |
| pilot-societies-1 [3](ai-agent-results.md#3-seven-setups-pilot-2026-11-07) | Lean, 8 targets | 4 DeepSeek, equal | $0.15 a lab, fixed | 2 | targets proved of 8 | shared library − independent labs: 5.0 against 3.0; range not given | First look | 4 |
| pilot-societies-1 [3](ai-agent-results.md#3-seven-setups-pilot-2026-11-07) | Lean, 8 targets | 4 DeepSeek, equal | $0.15 a lab, fixed | 2 | targets proved of 8 | planner with a good strategy − shared library: 3.5 against 5.0; range not given | First look | 5 |

Notes:

1. The one lab is a calibration run (test-qr-sol-cal), not run side by side.
2. Lower is better. The planner also gets strategy advice and failure reports, which the labs do not.
3. Traditional and the plain planner ran later, at a higher price per token: their budgets bought about a quarter less thinking. Money is repriced, thinking cannot be.
4. m 1.
5. m 1. The planner also gets strategy advice and failure reports, which the labs do not.
6. The collective gain, planned. Means 9.67 and 13.93. The one lab solved all 16 in 9 of 15 runs, so the true gap may be larger.
7. Planned. Means 9.67 and 6.20.
8. Late arm of 4aq, planned before its runs but run on Dec 26 after the group runs, so not side by side. The one lab is strong (effort high, 2 repairs); each group is 2 strong and 6 weak labs with money following earnings, so lab strength and the group are not separated. Every run of the lab solved all 40 (100% of the parsers), so its own range is a point. It spent $1.59 a run of its $6.
9. Follow-up arm of 4aq (addendum of 2026-12-26), planned before its runs but after code-trio-1 and code-trio-single-1 were seen, so a follow-up, not a confirmation. Run Dec 26 to 27, not side by side with the lab alone (Dec 26). All 8 labs of each group are strong (effort high, 2 repairs). The groups spent all $6 a run; the lab alone $1.59. Sharing only passed 2 of the 3 parsers in every run, so that range is a point.
10. Follow-up arm of 4aq, as note 9. One lab against one lab, not a group: it checks whether the set is too easy for a weak lab (effort low, 0 repairs). The weak lab spent all $6 in every run.
11. Planned (4at). The 8 labs are the 4aq follow-up arm (Dec 26 to 27), so not side by side. Two things change together: the money per lab ($3 against $0.75) and the number of labs on the same targets. The 2 labs solved all 40 in every run, spending $2.37 to $3.15.
12. Planned (4at). Not side by side, as note 11. Lab 1 plans and does not prove, with the same information as the labs. Its runs spread widely (20 to 40), so 5 runs per setup could see only a gap of 11.3 targets. Targets solved twice fell to 0 to 1 a run (39 to 101 under sharing only).
13. Planned (4at). Both solved all 40 in every run, the top of the scale, so neither can be shown ahead. The lab alone ran on Dec 26, not side by side.
14. Planned (4at). The lab alone ran on Dec 26, not side by side. Every run of the lab solved all 40, so each range comes from the group's spread alone.

### I. What labs are shown or told

A is the structure named first in the row. B is the one named second.

| Experiment | Subject | Labs | Money | Runs | Measure | A minus B (95% range) | Grade | Note |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| code-sql70-haiku-1 [4am](ai-agent-results.md#4am-coding-sql-set-large-size-five-setups-the-board-included-one-run-each-2026-12-21-to-22) | code, sql set, 70 targets | 2 strong, 6 weak Claude Haiku | $1.50 a lab, f 0.5 in 4 epochs, may not stop | 1 | targets solved of 70 | board shown − not shown: 67 against 69; range not given | First look | 1 |
| code-sql40-five-1 [4ak](ai-agent-results.md#4ak-coding-sql-set-medium-size-public-when-used-and-the-track-record-two-runs-each-2026-12-20-to-21) | code, sql set, 40 targets | 2 strong, 6 weak Claude Haiku | $0.75 a lab, f 0.5 in 4 epochs, may not stop | 2 | targets solved of 40 | track record shown − not shown: 8.5 against 12.5; range not given | First look | 2 |
| qrm3-lookup-1f against qrm3-fixed-1b [4ag](ai-agent-results.md#4ag-qr-with-13-milestones-fixed-budgets-with-the-harness-looking-the-library-up-five-runs-each-2026-12-06-to-10) [4ae](ai-agent-results.md#4ae-qr-with-13-milestones-fixed-budgets-five-runs-each-2026-12-04) | Lean, QR milestones, 14 targets | 4 Claude Haiku, equal | $1 a lab, fixed | 5 | work to the 12th target | lookup on − off, shared library: +$0.13 (−0.29 to +0.55) | Lead | 3 |
| qrm3-lookup-1f against qrm3-fixed-1b [4ag](ai-agent-results.md#4ag-qr-with-13-milestones-fixed-budgets-with-the-harness-looking-the-library-up-five-runs-each-2026-12-06-to-10) [4ae](ai-agent-results.md#4ae-qr-with-13-milestones-fixed-budgets-five-runs-each-2026-12-04) | Lean, QR milestones, 14 targets | 4 Claude Haiku, equal | $1 a lab, fixed | 5 | work to the 12th target | lookup on − off, OSO α 0.2: +$0.10 (−0.47 to +0.67) | Lead | 3 |
| lean-e1 [4k](ai-agent-results.md#4k-e1-reward-instruction-or-seeing-earnings-2026-11-24-to-25) | Lean, 27 targets | 4 DeepSeek V4.1 Flash, equal | $0.40 a lab, fixed, may not stop | 5 | lemmas cited later | told to earn − told to prove: −1.8 (−6.2 to +2.6) | Finding | 4 |
| lean-e1 [4k](ai-agent-results.md#4k-e1-reward-instruction-or-seeing-earnings-2026-11-24-to-25) | Lean, 27 targets | 4 DeepSeek V4.1 Flash, equal | $0.40 a lab, fixed, may not stop | 5 | lemmas cited later | earnings shown − hidden: −0.8 (−6.1 to +4.5) | Finding | 5 |
| lean-hard-2 [4g](ai-agent-results.md#4g-harder-targets-main-run-2026-11-09) | Lean, hard set, 11 targets | 4 DeepSeek, equal | $0.40 a lab, fixed, may not stop | 5 | median money to 7 targets | planner with strategy advice − plain planner: $0.134 against $0.587; range not given | Not a fair test | 6 |

Notes:

1. The board run was a day later, on a newer harness.
2. Two runs per setup.
3. Across two experiments, and in 4ae work to the 12th target was looked at afterwards, not fixed in advance. Lower is better.
4. Shared library, no reward in either. Counting all lemmas: −6.8, range −12.6 to −1.0 (a lead).
5. OSO α 0.2.
6. Traditional and the plain planner ran later, at a higher price per token: their budgets bought about a quarter less thinking. Money is repriced, thinking cannot be. Lower is better.

### J. Rewards for a new result

A is the structure named first in the row. B is the one named second.

| Experiment | Subject | Labs | Money | Runs | Measure | A minus B (95% range) | Grade | Note |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| lean-m3 against lean-m3-off [4c](ai-agent-results.md#4c-labs-choose-what-to-publish-2026-11-08-roadmap-m3) [4h](ai-agent-results.md#4h-labs-choose-knowledge-reward-off-2026-11-09-to-10) | Lean, 8 targets | 4 DeepSeek, equal | $0.15 a lab, fixed, may not stop | 10 | lemmas published at once, α 1 | reward on − off: 99% against 58%; range not given | Lead | 1 |
| lean-m3 against lean-m3-off [4c](ai-agent-results.md#4c-labs-choose-what-to-publish-2026-11-08-roadmap-m3) [4h](ai-agent-results.md#4h-labs-choose-knowledge-reward-off-2026-11-09-to-10) | Lean, 8 targets | 4 DeepSeek, equal | $0.15 a lab, fixed, may not stop | 10 | targets proved of 8 | reward on − off: 6.1–6.7 against 4.1–4.8; range not given | Lead | 1 |
| lean-hard-2 [4g](ai-agent-results.md#4g-harder-targets-main-run-2026-11-09) | Lean, hard set, 11 targets | 4 DeepSeek, equal | $0.40 a lab, fixed, may not stop | 5 | median money to 7 targets | pay per lemma (m 1) − shared library (m 0): $0.453 against $0.335; range not given | Lead | 2 |

Notes:

1. Not a planned comparison. The runs were a day apart and differ in the flow-back split and the prompt.
2. Lower is better. Lemmas proved: 63.0 against 21.8.

## What has not been tested

Read from the tables above. A group with no Finding has every subject and lab mix open. The models counted are the four that appear in any row: Claude Haiku, Claude Sonnet, DeepSeek V4.1 Flash and GPT-6.2 Sol.

| Group | Subjects with no Finding | Lab mix with no Finding | Models with no row at all |
| --- | --- | --- | --- |
| A | none | none | GPT-6.2 Sol |
| B | none | none | none |
| C | none | none | GPT-6.2 Sol |
| D | proofs | equal | DeepSeek V4.1 Flash, GPT-6.2 Sol |
| E | proofs | equal | DeepSeek V4.1 Flash, GPT-6.2 Sol |
| F | code | strong and weak | Claude Haiku, Claude Sonnet, GPT-6.2 Sol |
| G | none | strong and weak | Claude Sonnet, GPT-6.2 Sol |
| H | proofs | none | Claude Sonnet |
| I | code | strong and weak | Claude Sonnet, GPT-6.2 Sol |
| J | proofs, code | equal, strong and weak | Claude Haiku, Claude Sonnet, GPT-6.2 Sol |

Across all groups, the Findings on code are from five experiments: three with strong and weak labs and money following earnings, two on the same sql set of 40 targets (4aj and 4an) and one on the trio set (4aq, whose follow-up arms have equal strong labs); one on the db set of 16 targets, with equal labs and fixed budgets (4ar); and one on the trio set with equal strong labs (4at). The only Findings with strong and weak labs are those three, so none is on proofs with strong and weak labs. None uses Claude Sonnet or GPT-6.2 Sol.

These setups in [src/lean/societies.ts](../src/lean/societies.ts) have never had 5 runs per setup in a written-up experiment:

- OSO α 0.2 with the record shown;
- OSO α 0.2, public when used, with the board shown;
- traditional, shared library and OSO α 0.2 with f 0 and money released each round.

## Against one lab alone

The [roadmap](roadmap.md) proposes to measure collective intelligence as what a group gets beyond one lab alone with the same total money. One comparison here with 5 or more runs per setup now includes that lab, and it goes against the group. `code-db-alone-1` ([4ar](ai-agent-results.md#4ar-coding-db-set-one-lab-alone-against-four-labs-with-the-same-money-design-fixed-in-advance-6-to-20-runs-per-setup-planned-2026-12-25); db set, 16 targets, Claude Haiku labs, fixed budgets, 15 runs per setup, design fixed in advance): one lab alone with $1.20 solved 13.93 targets, four labs sharing a library with the same $1.20 in all solved 9.67, and four labs sharing nothing 6.20. Shared library minus one lab alone: −4.3 (−6.1 to −2.4). It settles this for one set, one model and one money level, not for harder sets where one lab cannot finish, or for mixed models. The one lab hit the ceiling in 9 of 15 runs. What else exists:

- **The November pilot** ([3](ai-agent-results.md#3-seven-setups-pilot-2026-11-07), 2 runs per setup, group H): shared library against single agent, one lab with all the money, 5.0 against 4.0 targets of 8.
- **Four labs against one on the theorem** ([4ad](ai-agent-results.md#4ad-qr-with-stronger-labs-four-gpt-62-sol-labs-prove-the-theorem-under-the-shared-library-not-under-oso-one-run-each-2026-12-04), group H): four GPT-6.2 Sol labs sharing proved it for $6.03; one such lab, in a separate calibration, did not for $5. One run a side, and the four were offered more money.
- **A calibration on the medium sql set** ([4ai](ai-agent-results.md#4ai-coding-sql-set-medium-and-full-sizes-one-lab-alone-calibration-one-run-each-2026-12-10)): one Claude Haiku lab alone. Beside it, the means of eight labs on the same set:

| Run | Who | Money given | Money spent | Targets solved of 40 | Runs |
| --- | --- | --- | --- | --- | --- |
| code-sql40-haiku-cal2 | one lab, may not stop | $1.70 | $1.70 | 31 | 1 |
| code-sql40-haiku-cal | one lab, could stop | $3 | $1.30 | 9 | 1 |
| [4aj](ai-agent-results.md#4aj-coding-sql-set-medium-size-strong-and-weak-labs-money-follows-earnings-five-runs-each-2026-12-11-to-15) | eight labs: traditional, sharing only, OSO α 0.2 | $0.75 a lab ($6 a setup) | $89.41 for all 15 runs | 33.6, 14.4, 20.0 | 5 |
| [4an](ai-agent-results.md#4an-coding-sql-set-medium-size-confirmation-of-4ak-design-fixed-in-advance-5-runs-per-setup-planned-2026-12-23) | eight labs: traditional, sharing only, OSO α 0.2, public when used, OSO α 0.2 public when used | $0.75 a lab | about $6.34 a run | 19.0, 19.4, 24.8, 24.8, 33.6 | 5 |

The one-lab runs are one run each, on other days and with other money than the eight-lab runs. They are not side by side, so they show nothing either way.

- **The trio set** ([4aq](ai-agent-results.md#4aq-coding-trio-set-three-tools-that-share-nothing-getting-past-three-separate-parsers-design-fixed-in-advance-5-runs-per-setup-planned-2026-12-24), late arm, group H): one strong Claude Haiku lab alone with $6 solved all 40 targets in all 5 runs for $1.59 a run; groups of 2 strong and 6 weak labs with the same $6 solved 22.4 to 30.8 a run. Run on a later day, and the lab alone is strong while those groups are mostly weak. In two follow-up arms, groups of 8 strong labs solved 31.6 and 31.0, still short of the one lab, and one weak lab alone solved 19.6.
- **The trio set, why groups fall short** ([4at](ai-agent-results.md#4at-coding-trio-set-why-does-a-group-fall-short-of-one-lab-design-fixed-in-advance-5-runs-per-setup-planned-2026-12-27), group H, design fixed in advance): 2 strong labs with $3 each solved all 40 in all 5 runs, as the lab alone does; 8 strong labs with all the money at the start solved 34.8, with a plain planner 31.4, and with OSO α 0.2 32.8, all short of the lab. The lab alone ran on Dec 26, not side by side; since it finishes the set, matching it is the most any group can show here.

## Nothing here holds generally yet

The roadmap proposes that a claim holds generally only when it has repeated on a second subject and a second model. No Finding that one setup is ahead of another has done so.

| Group | Repeated on a second subject and a second model? |
| --- | --- |
| A | No. Traditional ahead with money following earnings appears on proofs and on code (with different lab mixes and release schedules), but only with Claude Haiku, and on code the next run with the same labs and money and 5 runs per setup did not repeat it (4an: +0.4, −25.5 to +26.3). Sharing only ahead with fixed budgets appears only on proofs with Claude Haiku. |
| B | No advantage to repeat for flow-back. "No clear difference" appears on proofs and code and with two models, but a range that includes 0 does not show the two are equal, and some ranges are wide. The one Finding against flow-back is on one subject and one model. |
| C | No. The one Finding with a range clear of 0 is on proofs with Claude Haiku. |
| D | No. No difference to repeat: the Findings are from 4an and 4aq, on code with Claude Haiku, and their ranges include 0 (34.0 and 46.6 targets wide out of 40 in 4an; 94 and 82 points wide in 4aq). |
| E | No. No difference to repeat: the Findings are from 4an and 4aq, on code with Claude Haiku, and their ranges include 0 (37.4 targets wide out of 40 in 4an; 95 points wide in 4aq). |
| F | No. Proofs and DeepSeek only. |
| G | No. The Findings on money following earnings are with Claude Haiku only: on proofs, and on code in one experiment (4at). The Finding on code is 4ar’s control (twice the money), a different comparison. |
| H | No. The Findings are from three experiments (4ar, the late arm and follow-up arms of 4aq, and 4at), all on code with Claude Haiku. |
| I | No. The Findings are from one experiment, on proofs with DeepSeek only. |
| J | No Finding. |

## Sections that are not comparisons

These sections of [the write-ups](ai-agent-results.md) add no row.

| Section | What it is |
| --- | --- |
| [1](ai-agent-results.md#1-do-lemmas-help-a-model-single-model-no-community) | Single models, no community |
| [4d](ai-agent-results.md#4d-lemmas-a-later-proof-cites-looked-at-after-the-results) | Lemmas cited, looked afterwards |
| [4e](ai-agent-results.md#4e-how-soon-setups-reach-the-targets-looked-at-after-the-results) | Speed to targets, looked afterwards |
| [4f](ai-agent-results.md#4f-harder-targets-stage-1-pilot-2026-11-09-left-out) | Pilot of harder targets |
| [4n](ai-agent-results.md#4n-qr-set-test-run-one-cheap-run-2026-11-25) | QR set test run |
| [4o](ai-agent-results.md#4o-replay-test-one-small-lemma-a-turn-and-showing-failures-2026-11-26) | Replay test of prompts |
| [4r](ai-agent-results.md#4r-replay-test-library-search-2026-11-27) | Replay test of search |
| [4t](ai-agent-results.md#4t-qr-set-qr-2-first-fair-prompt-run-stopped-2026-11-27) | Run stopped early |
| [4w](ai-agent-results.md#4w-coding-first-run-plumbing-test-one-run-each-2026-11-30) | Coding plumbing test |
| [4ah](ai-agent-results.md#4ah-before-the-nt3-runs-what-the-simulation-predicts-no-model-runs-2026-12-10) | Simulation, no model runs |
| [4ai](ai-agent-results.md#4ai-coding-sql-set-medium-and-full-sizes-one-lab-alone-calibration-one-run-each-2026-12-10) | Calibration, one lab alone |
| [4ap](ai-agent-results.md#4ap-coding-sql-set-medium-size-getting-past-the-expression-parser-by-setup-no-model-runs-2026-12-24) | Recount, no model runs |
| [5](ai-agent-results.md#5-is-the-test-setup-sound-harness-checks) | Harness checks |
| [6](ai-agent-results.md#6-what-is-still-open) | Open questions |

## Keeping this page current

A pull request that adds a result also adds its rows here, updates the counts and, if a condition was new, the untested table. A section with no comparison goes in the list above. `test/map.test.ts` fails when a numbered section of the write-ups is linked nowhere on this page, when a section with a “Results” part has no row in a group table, when a link to it is broken, or when a grade is not one of the four.

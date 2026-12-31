# AI agents on the Lean problems: results so far

Last updated: 2026-12-31. Every result here has its own page under `results/` (the links), with its design, caveats and logs. This page only gathers them. Setup names are short labels for their [OSO parameters](lean-experiment.md#the-setups): when results go public, α, the flat mint m, the knowledge reward m_bit, and f.

## TL;DR

**Where this stands (2026-12-31).** The question behind every run: what way of organizing a group of labs gets the most out of them for the same money? To show that OSO is worth joining, an OSO setup has to beat both traditional rules and one lab working alone with the same money. Neither is shown yet.

- **One lab alone got further than every group of 4 or 8 labs tested, on two code sets.** db set (16 targets, equal Claude Haiku labs, fixed budgets, 15 runs per setup, [4ar](#results-15-runs-per-setup-run-2026-12-25-to-26-written-up-2026-12-26)): one lab with $1.20 (never shared · α 1 · m 0 · m_bit 0 · f 0) solved 13.9; four labs with $0.30 each sharing a library (public at once · α 1 · m 0 · m_bit 0 · f 0) 9.7; four labs sharing nothing (never shared · α 1 · m 0 · m_bit 0 · f 0) 6.2. Group minus one lab −4.3 (95% range −6.1 to −2.4). The control (one lab with half the money, 8.7) was clearly below the one lab, so the test can tell more money from less. The one lab reached all 16 in 9 of 15 runs, so the true gap may be larger. Trio set (40 targets, 5 runs per setup, [4aq late arms](#results-of-the-two-late-arms-a-weak-lab-alone-and-groups-of-strong-labs-run-2026-12-26-to-27-written-up-2026-12-27)): one strong lab with $6 (never shared · α 1 · m 0 · m_bit 0 · f 0.5 in 4 epochs) solved 40 of 40 in all 5 runs, spending about $1.60 a run. Every group of 2 strong and 6 weak labs with the same $6 fell short, by 9.2 to 17.6 targets (the range touches 0 for one of the five setups). Groups of 8 strong labs fell short too: 31.6 (28.0 to 35.2) under traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0.5) and 31.0 (28.0 to 34.0) under sharing only (public at once · α 1 · m 0 · m_bit 0 · f 0.5), 8.4 (4.8 to 12.0) and 9.0 (6.0 to 12.0) below the one lab, while spending all $6. Under traditional that is about what the mixed groups solved (30.0), so weak labs are not the whole reason the groups fell short. One weak lab alone with $6 solved 19.6 (10.1 to 29.1), so the set is not too easy for a weak lab.
- **On trio, two labs matched one lab; new rules for eight labs did not.** Trio set (40 targets, strong Claude Haiku labs, $6 a run, 5 runs per setup, [4at](#results-run-2026-12-27-to-30-written-up-2026-12-31)): 2 labs with $3 each, sharing only (public at once · α 1 · m 0 · m_bit 0 · f 0.5 in 4 epochs), solved 40 of 40 in all 5 runs, as one lab alone does, for $2.37 to $3.15 a run. That is 9.0 (6.0 to 12.0) more than 8 labs with $0.75 each under the same rules (31.0). For 8 labs, all the money at the start (public at once · α 1 · m 0 · m_bit 0 · f 0) gained a little: 34.8, +3.8 (0.7 to 6.9). A plain planner, lab 1 assigning targets to the other 7 (public at once · α 1 · m 0 · m_bit 0 · f 0.5), solved 31.4 (20.6 to 42.2), +0.4 (−10.8 to +11.6), with runs from 20 to 40; it nearly ended work done twice, but targets did not rise with it. OSO α 0.2 (public at once · α 0.2 · m 0 · m_bit 0 · f 0.5) solved 32.8 (28.4 to 37.2), +1.8 (−3.6 to +7.2). The 8-lab baselines and the lab alone ran on other days, not side by side.
- **Sharing helps a group against a group that shares nothing.** On db, four labs sharing a library solved 3.5 more targets than four sharing nothing (+2.6 to +4.3), not enough to match one lab.
- **No OSO setup is clear of traditional.** On trio (8 labs, money follows earnings, 5 runs per setup, [4aq](#results-run-2026-12-24-to-26-written-up-2026-12-26)), every planned comparison's range includes 0. Targets of 40: traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0.5) 30.0 (25.7 to 34.3), sharing only (public at once · α 1) 23.2 (7.5 to 38.9), OSO α 0.2 (public at once · α 0.2) 22.4 (8.6 to 36.2), public when used (public when used in a solved target · α 1) 24.2 (10.6 to 37.8), OSO α 0.2 public when used (public when used in a solved target · α 0.2) 30.8 (21.6 to 40.0); m 0, m_bit 0, f 0.5 in all. 5 runs per setup could only see a gap of 14 to 17 targets, and three runs collapsed at 4 to 6 targets, stuck below the parsers. The same held on the medium sql set (4an).
- **On funding, the timing of money cost targets, not paying by earnings.** QR set (14 targets, 4 Claude Haiku labs, 45 runs, [4as](#4as-qr-with-13-milestones-timing-of-money-against-paying-by-earnings-design-fixed-in-advance-5-runs-per-setup-run-2026-12-24-to-26)): giving the same money in equal parts each round, instead of all at the start, lowered targets by about 10 in every setup (+9.7, +9.5 to +10.0, over all setups). Paying half by earnings (f 0.5) did not lower targets by itself: with money given each round it raised them, by 7.4 (5.5 to 9.3) over all setups; for OSO α 0.2 alone the range includes 0. With all the money at the start every run reached 13, the most any run reached, so the setups cannot be told apart there.
- **What this does not show:** every lab in these runs is Claude Haiku, one model family; both code sets are ones a single strong lab can nearly or fully finish; on trio, 2 labs with $3 each closed the gap that 8 labs with $0.75 each left, but it is not shown whether the money per lab or the number of labs on the same targets did it, and since one lab finishes that set for about $1.60, no group can be shown to beat one lab there; and labs have not been shown to act on the flow-back rule ([issue #43](https://github.com/open-science-org/experiment/issues/43)).
- **Next, proposed:** on trio, the number of labs changed with the money per lab held fixed, to tell the two apart (the plan's own next step, group size from 1 to 8 with the same $6, changes both); a set one lab cannot finish; a second model; and a check of whether labs act on the flow-back rule when it is the only thing that changes.

Each result, newest first:

- **Finding, coding, trio set: why does a group fall short of one lab? Two labs matched one lab; new rules for eight labs did not (section 4at, 5 runs per setup, design fixed in advance, 2026-12-27 to 30):** strong Claude Haiku labs, $6 a run, m 0 and m_bit 0 in all. Targets of 40, each setup changing one thing against 8 labs sharing only (31.0, from 4aq): 2 labs with $3 each (public at once · α 1 · f 0.5 in 4 epochs) 40.0 in all 5 runs, +9.0 (+6.0 to +12.0); all money at the start (public at once · α 1 · f 0) 34.8 (34.2 to 35.4), +3.8 (+0.7 to +6.9); a plain planner, lab 1 assigning targets (public at once · α 1 · f 0.5 in 4 epochs) 31.4 (20.6 to 42.2), +0.4 (−10.8 to +11.6); OSO α 0.2 (public at once · α 0.2 · f 0.5 in 4 epochs) 32.8 (28.4 to 37.2), +1.8 (−3.6 to +7.2). Against one strong lab alone (40 of 40): 0.0 for 2 labs (both at the top), −5.2 (−5.8 to −4.6), −8.6 (−19.4 to +2.2) and −7.2 (−11.6 to −2.8). The planner nearly ended work done twice (0 to 1 target solved twice a run, against 39 to 101) but did not raise targets on average. Not separated: 2 labs have both more money each and fewer labs on the same targets; the baselines ran on other days; one set that one lab finishes for about $1.60. $104.83 in all, one voided run included. [Results 4at](#results-run-2026-12-27-to-30-written-up-2026-12-31)
- **Finding, coding, trio set, two follow-up arms: strong groups also fell short of one strong lab, and one weak lab did not finish (section 4aq, 5 runs per setup, 2026-12-27):** groups of 8 strong Claude Haiku labs, $0.75 each, money follows earnings (m 0, m_bit 0, f 0.5 in 4 epochs): traditional (public when a target is proved · α 1) 31.6 of 40 (28.0 to 35.2), sharing only (public at once · α 1) 31.0 (28.0 to 34.0); minus one strong lab alone with the same $6 (40 of 40): −8.4 (−12.0 to −4.8) and −9.0 (−12.0 to −6.0); sharing only minus traditional −0.6 (−5.3 to +4.1). The groups spent all $6, the lab alone about $1.60. Under traditional the strong groups solved about as many as groups of 2 strong and 6 weak labs (+1.6, −4.0 to +7.2), so weak labs are not the whole reason groups fell short. One weak lab alone with $6 (never shared · α 1 · m 0 · m_bit 0 · f 0.5 in 4 epochs) solved 19.6 (10.1 to 29.1), so the set is not too easy for a weak lab. Follow-up arms, added after the main run and its first late arm were seen. Not separated: small budgets, money following earnings, or several labs working the same target at once. [Results 4aq, follow-up arms](#results-of-the-two-late-arms-a-weak-lab-alone-and-groups-of-strong-labs-run-2026-12-26-to-27-written-up-2026-12-27)
- **Finding, coding, trio set, late arm: one strong lab alone beat every group (section 4aq, 5 runs, 2026-12-26):** one strong Claude Haiku lab with all $6 (never shared · α 1 · m 0 · m_bit 0 · f 0.5 in 4 epochs) solved 40 of 40 in all 5 runs, for $1.59 a run. One lab minus each group setup of 8 labs (2 strong, 6 weak) with the same $6: traditional +10.0 (+5.7 to +14.3), sharing only +16.8 (+1.1 to +32.5), OSO α 0.2 +17.6 (+3.8 to +31.4), public when used α 1 +15.8 (+2.2 to +29.4), OSO α 0.2 public when used +9.2 (0.0 to +18.4). A late arm, added after the design was fixed. Not separated: the lab is strong and each group mostly weak; the follow-up arms (above) separate part of it.
- **Finding, coding, trio set (three tools that share nothing, 40 targets, section 4aq, 5 runs per setup, design fixed in advance, 2026-12-24 to 26): no planned comparison shows a difference.** 2 strong and 6 weak Claude Haiku labs, $0.75 each, money follows earnings (m 0, m_bit 0, f 0.5 in 4 epochs in all). Targets of 40: traditional (public when a target is proved · α 1) 30.0 (25.7 to 34.3), sharing only (public at once · α 1) 23.2 (7.5 to 38.9), OSO α 0.2 (public at once · α 0.2) 22.4 (8.6 to 36.2), public when used (public when used in a solved target · α 1) 24.2 (10.6 to 37.8), OSO α 0.2 public when used (public when used in a solved target · α 0.2) 30.8 (21.6 to 40.0). Flow-back (α 0.2 minus α 1, both public when used) +6.6 targets (−9.8 to +23.0); every range includes 0, and 5 runs per setup could only see a gap of 14 to 17 targets. Three runs collapsed at 4 to 6 targets, passing none of the three parsers. The simulation's prediction (sharing at once far ahead) was wrong. $158.02 for the counted runs.
- **Finding, coding, db set: one lab alone beat four labs with the same money (section 4ar, 15 runs per setup, design fixed in advance, 2026-12-25 to 26):** equal Claude Haiku labs, fixed budgets. Targets of 16: one lab with $1.20 (never shared · α 1 · m 0 · m_bit 0 · f 0) 13.9 (12.2 to 15.6), four labs sharing a library with $0.30 each (public at once · α 1 · m 0 · m_bit 0 · f 0) 9.7 (9.0 to 10.4), four labs sharing nothing (never shared · α 1 · m 0 · m_bit 0 · f 0) 6.2 (5.7 to 6.7), control, one lab with $0.60 (never shared · α 1 · m 0 · m_bit 0 · f 0) 8.7 (7.4 to 10.0). Shared minus one lab −4.3 (−6.1 to −2.4); control +5.3 (+3.1 to +7.4), clear; shared minus sharing nothing +3.5 (+2.6 to +4.3). The one lab reached all 16 in 9 of 15 runs, so the gap may be larger. No setup had flow-back.
- **Finding, QR with 13 milestones: timing of money, not paying by earnings (section 4as, 5 runs per setup, 45 runs, design fixed in advance, 2026-12-24 to 26):** 4 Claude Haiku labs, $1 each; traditional (public when a target is proved · α 1), sharing only (public at once · α 1) and OSO α 0.2 (public at once · α 0.2), m 0 and m_bit 0, each under three money rules. All money at the start minus equal money each round (both f 0): +9.8, +9.8 and +9.6 targets of 14 (over all, +9.7, +9.5 to +10.0). f 0 minus f 0.5 (both given each round): −9.8, −8.6 and −3.8 (over all −7.4, −9.3 to −5.5; for OSO α 0.2 the range includes 0), so paying half by earnings raised targets here. With money at the start every run reached 13, the most any run reached.
- **Lead, counted afterwards: getting past the expression parser (sql set, medium size, section 4ap, no model runs, 2026-12-24):** all 50 saved runs with the same labs and money (4aj, 4ak, 4an). A run's result follows when target T6 (parse_expression, the thinnest target on the parser 34 of 40 targets rest on) was first solved: in the first two releases of money, 31.4 targets a run; later, 16.8; never, 8.1. Share of runs past T6 by round 200, with 95% ranges: traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) 67% (39% to 86%, 12 runs), sharing only (public at once · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) 42% (19% to 68%, 12), OSO α 0.2 (public at once · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) 58% (32% to 81%, 12), OSO α 0.2 public when used (public when used in a solved target · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) 71% (36% to 92%, 7): no clear difference. The setups differ more at a second bottleneck above it, the statement parser (T31): past it by the end OSO α 0.2 public when used 6 of 7 runs (49% to 97%), sharing only 1 of 12 (1% to 35%), traditional 5 of 12 (19% to 68%); picked after looking, and close to restating the final counts.
- **Lead, not a finding: the 5-run confirmation of public when used (sql set, medium size, section 4an, 5 runs per setup, design fixed in advance, 2026-12-23 to 24):** same labs and money as 4ak (2 strong and 6 weak Claude Haiku labs, $0.75 each, money follows earnings; m 0, m_bit 0, f 0.5 in 4 epochs in all). Targets of 40, means with 95% ranges: traditional (public when a target is proved · α 1) 19.0 (0.8 to 37.2), sharing only (public at once · α 1) 19.4 (1.1 to 37.7), OSO α 0.2 (public at once · α 0.2) 24.8 (12.5 to 37.1), public when used (public when used in a solved target · α 1) 24.8 (10.3 to 39.3), OSO α 0.2 public when used (public when used in a solved target · α 0.2) 33.6 (21.9 to 45.3). OSO α 0.2 public when used had the highest mean and was the most consistent (4 of 5 runs at 35 or more), but every planned comparison's range includes 0: flow-back +8.8 (−9.9 to +27.5), when helpers go public at α 0.2 +8.8 (−8.2 to +25.8), at α 1 +0.4 (−25.5 to +26.3), the check expected near 0 +5.8 (−17.5 to +29.1). Runs vary hugely, and what separated them was whether the expression parser (target T6) was solved early in the second release of money (14 runs: mean 33.2 targets; the rest mostly 7 to 20), not labs running out of money: every lab spent each release within about 25 rounds in every run. Flow-back kept 83% of the earnings with the strong labs under public when used (53% at α 1). $158.52 at the reference price.
- **Lead, coding on the hard sheet set (sheet, 97 targets, section 4ao, one run per setup, 2026-12-22 to 23):** 2 strong Claude Sonnet and 6 weak Claude Haiku labs, $1.50 each, money follows earnings. Every setup solved few of 97 targets: traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) 5, sharing only (public at once · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) 13, OSO α 0.2 (public at once · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) 9, OSO α 0.2 public when used (public when used in a solved target · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) 7. The set may be too hard for these labs: weak labs retried the first layer's tokenizer targets hundreds of times, and nobody built the formula parser 83 targets rest on. The Sonnet labs took few turns for their money and earned 0% to 26% of the earnings. One run each: a first look, no verdict.
- **Lead, coding on the large sql set with five setups (sql70, section 4am, one run per setup, 2026-12-21 to 22):** 2 strong and 6 weak Claude Haiku labs, $1.50 each, money follows earnings. Targets of 70: traditional 58, sharing only 47, OSO α 0.2 46, OSO α 0.2 public when used 69, the same with the board 67. Flow-back with helpers kept private until a solved target uses them (OSO α 0.2, public when used) led again, as in both sql40 runs (4ak), while flow-back with sharing at once (OSO α 0.2) did not; the control without flow-back (public when used with α 1) was not run here; the 5-run test on the medium set (4an) has since left it a lead, with no planned comparison clear of 0. The board did not cut work done twice in this run (9% of the money, as without it); about 90% of targets solved twice are solved in the same round, which no board can show. One run each: a first look.
- **Lead, Lean number theory set with strong and weak labs (nt3, section 4al, one run per setup, 2026-12-22):** 2 strong and 2 weak Claude Haiku labs, $1 each, money follows earnings. Every setup proved all 23 targets (the ceiling), so compare the money to get there: traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) $2.88, sharing only (public at once · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) $1.68, OSO α 0.2 (public at once · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) $1.53, OSO α 0.2 public when used (public when used in a solved target · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) $2.51. Sharing at once needed about 60% of traditional's money; public when used behaved like traditional here. One run each: a first look, not an estimate.
- **First look, since tested with 5 runs per setup (4an, above): flow-back seemed to help when helpers stay private until a solved target uses them (sql set, medium size, section 4ak, 2 runs per setup only, 2026-12-21):** same labs and money as 4aj. OSO α 0.2 with public when used (public when used in a solved target · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) (a helper goes public once a solved target of its author uses it) solved 40 and 39 of 40; traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) 14 and 28, sharing only (public at once · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) 20 and 23, OSO α 0.2 (public at once · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) 7 and 18. Its strong labs kept 90% of the earnings, and each public helper was used in about 15 solved targets (1 to 3 when everything is public at once). Showing each helper's track record (OSO α 0.2, record shown (public at once · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs · record shown)) did not help: 9 and 8. Public when used with α 1 is traditional's publishing rule, so this setup differs from traditional mainly in flow-back (α 0.2); the clean control (public when used with α 1, no flow-back) was not run, so the publishing rule and α cannot yet be told apart. Labs were also told they see every lab's failed tries, but that list was off (PR #170). The run was cut at 2 runs per setup by choice (a usage limit stopped repeat 3), so these are two runs, not an estimate; with 5 runs per setup (4an) the setup's mean was 33.6, and no planned gap was clear of 0. The simulation had predicted no gain over traditional; it does not model buggy helpers or labs reading the library, so for code sets its predictions should not guide spending (it also got the 4aj order wrong).
- **Finding, coding with strong and weak labs and money following earnings (sql set, medium size, section 4aj, 5 runs per setup, 2026-12-15):** working alone did best. Targets of 40: traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) 33.6, sharing only (public at once · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) 14.4, OSO α 0.2 (public at once · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) 20.0; sharing only minus traditional −19.2 (95% range −33.7 to −4.7), OSO minus sharing only +5.6 (−13.9 to +25.1). Flow-back kept money with the strong labs that build the shared parts (66% of earnings against 21% under sharing only), as the simulation predicted, but that did not clearly turn into more targets. Under sharing only the weak labs took the easy targets and the money, then spent it failing at the parser.
- **Simulation, before the nt3 runs (section 4ah, no model runs, 2026-12-10):** on the nt3 tree with guessed success chances, sharing only proves 10 to 17 more targets of 23 than traditional. With 4 identical labs OSO α 0.2 adds nothing to sharing (+0.1, 95% range −0.2 to +0.4), with or without money following earnings. With strong and weak labs and money following earnings, OSO gains (+0.4, range 0.0 to +0.8, with 2 strong labs; +3.0, +2.5 to +3.6, with 1 strong lab), because flow-back keeps money with the labs that prove the hubs; with equal money OSO is worse (−1.7 and −3.1), which comes mostly from simulated weak labs trying lemmas they cannot prove. First real run this points to: strong and weak labs with money following earnings.

Checked after every run; last checked 2026-12-31, after the four trio setups of 4at (fewer labs, money at the start, a plain planner, and OSO α 0.2); before that 2026-12-27, after the two trio follow-up arms, a weak lab alone and groups of strong labs (4aq); before that 2026-12-26, after the db set with one lab alone (4ar), the funding timing run (4as), and the trio set with its late arm, one lab alone (4aq); before that 2026-12-24, after the medium sql confirmation with 5 runs per setup (4an); before that 2026-12-23, after the sheet run with Sonnet and Haiku labs (4ao); before that 2026-12-23, after the large sql run with five setups (4am); before that 2026-12-22, after the nt3 run on Claude Haiku (4al); before that 2026-12-21, after the medium sql run with five setups (4ak, cut at 2 runs per setup); before that 2026-12-15, after the medium sql run (4aj); before that 2026-12-10, after QR with the library lookup (4ag); before that 2026-12-09, after the first sql coding runs (4af); before that 2026-12-03, after the first coding run (4w), the Claude Haiku runs on QR with milestones (4x) the lang coding run (4y), the first db coding run (4z), QR with money following earnings (4aa) and the checks of its fix; before that 2026-11-29, after E1 (4k), the Fermat runs (4l, 4m), the QR test run (4n), the replay test of the prompt fix (4o), the first QR comparison (4p), labs choose on QR (4q) and the stopped fair QR run qr-4 (4v).

- **Fix after 4aa, checked (2026-12-03):** with money released round by round, a lab now finishes a turn it has started, retries included, and waits until what it owes is paid. Four Claude Haiku labs, four setups, one run each: no turn cut short (54 to 60% were in 4aa), all 283 refused first tries got another try, labs that owed waited, payout audits balance, no lab more than $0.011 over. The same check with GPT-6 Luna labs through Codex also had no cutoffs, but Luna proved no target. The repeat of 4aa can now run.
- **Finding, QR with fixed budgets and the library lookup on (section 4ag, 5 runs per setup, 2026-12-10):** the comparison of 4ae holds with the library fault removed. Targets of 14: traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0) 11.4, shared library (public at once · α 1 · m 0 · m_bit 0 · f 0) 13.0, OSO α 0.2 (public at once · α 0.2 · m 0 · m_bit 0 · f 0) 12.6; shared minus traditional +1.6 (95% range +0.9 to +2.3), OSO minus shared −0.4 (−1.1 to +0.3). The lookup made turns about 30% cheaper but did not get labs to the 12th target for less work, and labs still proposed lemmas already in the library in 13 to 15% of turns with every name in front of them.
- **Lead, coding with shared building blocks (sql set, section 4af, one run each, 2026-12-09):** four Claude Haiku labs at $0.50 each solved 14 of 20 targets under traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0) and 20 of 20 under sharing only (public at once · α 1 · m 0 · m_bit 0 · f 0) and under OSO α 0.2 (public at once · α 0.2 · m 0 · m_bit 0 · f 0): sharing beat working alone, OSO added nothing on top (ceiling). **Checked 2026-12-10 to 11:** a harness fault (published functions calling private ones) may have held traditional back; rerun with the fix on 2026-12-11: 14 of 20 again ($2.01), so the gap sharing − traditional stays +6 (one run each; sharing and OSO from the earlier run). At $0.30 each every lab quit after the easy layer in every setup, rather than start the parser 15 targets need.
- **Lemmas help weak models.** DeepSeek proves 4 of 16 targets alone, 12 of 16 with the lemmas they need.
- **Sharing lets labs build on each other** (Spend all: 2.2 results a run in the shared library (public at once · α 1 · m 0 · m_bit 0 · f 0), 0.4 under traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0)), but it has not raised targets proved. A plain shared library gets this too, so it is not unique to OSO. **Repeated work is not a general result:** traditional labs proved the same lemma about 20 times a run in the small cheap race (5 runs), but only 0.4 times in Spend all (20 runs per setup; shared library 0.2).
- **Flow-back (OSO's own rule): no clear gain in targets proved yet.** Against the shared library (public at once · α 1 · m 0 · m_bit 0 · f 0), OSO α 0.2 (public at once · α 0.2 · m 0 · m_bit 0 · f 0) proved about the same: +0.4 (Spend all), +0.5 (Fair-prompt check), +0.0 (May quit), all with ranges that include zero.
- **Lead: flow-back goes with more lemmas** in all 5 experiments where only flow-back paid for lemmas (about twice as many with fair prompts), and more of them get used: lemmas a later proof cites rose by 1 to 5 a run at α 0.2 (section 4d). Lemmas were never the measure fixed in advance. About half of all lemmas are never cited, and in Labs choose α 1 labs proved as many once publishing paid a small reward.
- **A lead that did not hold: low α gets there sooner.** OSO α 0.2 (public at once · α 0.2 · m 0 · m_bit 0 · f 0) reached 5 of the 8 targets for the least money in all four earlier experiments (section 4e, ranges overlapping, count picked after looking); on the harder targets the shared library (public at once · α 1 · m 0 · m_bit 0 · f 0) was cheaper (section 4g).
- **Lead, not a finding:** the hardest target, B5, comes up more at low α, but the gap shrank with fair prompts and B5 was picked after looking.
- **Flow-back and sharing: direction as predicted, not shown.** With the knowledge reward off, labs published 58% of lemmas at α 1 and 93% at α 0.2 (section 4h); the planned difference, +35 points, has a range from −18 to +87. Labs proved only 8 lemmas at α 1. With publishing paid they shared 98–100% at every α.
- **Bigger set (27 targets), labs choose, reward off (section 4i): no clear difference.** Lemmas published at once: 92% at α 1, 96% at α 0.2 (+4 points, range −3 to +12). Targets proved of 27: traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0) 20.0, α 1 20.6, α 0.2 21.2; α 0.2 minus traditional +1.2 (range −0.3 to +2.7). Lead, not fixed in advance: results built on another lab's work rose from 6.4 (traditional) to 11.4 (α 1) and 16.0 (α 0.2) a run, and α 0.2 proved more lemmas (23 against 14).
- **Against OSO:** with publishing paid, labs did not share more with flow-back (they published nearly everything at every α), and did not clearly keep working longer (α 0.8: about 2 rounds longer; α 0.2: no clear change).
- **Money was wasted in every run so far.** About 23% of model replies ran out of length while thinking and gave no answer, costing roughly 39% of the money (section 5). It affects all setups, more in the shared library (27%) than at α 0.2 (23%). In small tests no setting helped: high, medium or low effort, or a cap on thinking, left about 71–75% of replies cut off on hard targets without lemmas (section 5).
- **Pilot: three harder targets kept.** Alone the model proved none of 6 candidates (0 of 24 attempts). With the lemmas, 3 passed the rule fixed in advance (H4 and H5 4 of 4, H6 3 of 4); 3 were still too hard (0 of 4 each). Four attempts each is a rough screen.
- **Harder targets, main run (6 setups × 5 runs, $0.40 a lab; too few runs for 95% ranges):** the four sharing setups proved 10.4 to 11 of the 11 targets a run, traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0) 7.6 and the plain planner (public at once · α 1 · m 0 · m_bit 0 · f 0 · lab 1 plans, the others prove; same information as the labs) 7.8; but those two ran at a higher price per token, so their dollar budgets bought about a quarter less thinking (correction below). At the same price, traditional reached 7 targets for $0.42, between the shared library ($0.34) and OSO α 0.2 ($0.48). The planner with a good strategy (public at once · α 1 · m 0 · m_bit 0 · f 0 · lab 1 plans, the others prove; lab 1 also gets strategy advice and reports of what failed) was cheapest at every count and proved all 11 in every run, but the same role without our hints (the plain planner) was among the worst, so the gain came from the hints. Flow-back alone (OSO α 0.2 against the shared library) showed no gain here: the shared library was somewhat cheaper. Section 4g.
- **E1, reward or instruction (section 4k, 5 runs per setup): no effect shown on the measure fixed in advance.** Lemmas cited later: reward (OSO α 0.2 (public at once · α 0.2 · m 0 · m_bit 0 · f 0) − shared, both told to earn) +3.8 (range −1.9 to +9.5); the instruction to earn −1.8 (−6.2 to +2.6); seeing earnings −0.8 (−6.1 to +4.5). **Lead:** counting all lemmas, the reward goes with about twice as many (+11.0, range +5.5 to +16.5) and being told to earn with no reward goes with fewer (−6.8, range −12.6 to −1.0); seeing the earnings made no difference. So the extra groundwork under OSO looks like the reward, not the prompt, but much of it is not used later.
- **Flow-back, everything so far in one place:** [flow-back](flow-back.md). Labs restate the rule in their thinking; in the shared library they call a lemma a gift to rivals. Whether the prompt or the earnings drive the extra groundwork is not separated yet.
- **Our hints may matter more than the rules.** The strategy advice and failure reports we gave only the planner made the biggest difference in any run so far. A lead: give them to every lab and compare again.
- **Why the tests may be blind:** five of the 8 targets are nearly always proved, so "targets proved" barely moves. Flow-back should matter most on deep problems, not tested yet.
- **Money is now counted at one fixed price per token** (from 2026-11-17; correction below). The model's price doubled between Nov 8 and Nov 9; dollar figures below are repriced.
- **The setup checks out** (proof checker, fault tests, public benchmark). Flow-back was split by money spent instead of lines saved until 2026-11-08; the counts stand (correction below).
- **Deep set: a community of cheap models proved Fermat's little theorem from scratch** (one run, OSO α 0.2 (public at once · α 0.2 · m 0 · m_bit 0 · f 0), section 4j): 11 levels deep, from their own numbers, in round 61 for $2.53. The proof rests on 53 results from all 4 labs; one step took 57 failed tries before a lab broke it. One run with no comparison: it shows the depth is reachable, not that OSO's rules helped.
- **Deep set, traditional (one run, section 4l): Fermat not proved in 100 rounds** ($4.65 spent, 34 of 95 hidden steps; labs worked alone and proved 22 lemmas twice). At $2 a run it had reached 27 steps against the OSO run's 52. One run a side, different days: direction as predicted, size not estimated.
- **Deep set, three setups side by side (one run each, section 4m): Fermat not proved in any.** Hidden steps by $2 a run: traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0) 34, shared library (public at once · α 1 · m 0 · m_bit 0 · f 0) 51, OSO α 0.2 (public at once · α 0.2 · m 0 · m_bit 0 · f 0) 38. OSO's labs reached the last hard step first (round 28) and then lost 46% of their money to replies cut off on it. Across the Fermat runs, sharing at once beat traditional in all four pairs; flow-back over plain sharing is open.
- **QR with fair prompts and free searches, qr-4 (one run each, section 4v): stopped at about three quarters of the money, not a test of OSO.** No lab proved the one target and the knowledge reward was off, so nothing was ever earned and OSO α 0.2 (public at once · α 0.2 · m 0 · m_bit 0 · f 0) was the shared library (public at once · α 1 · m 0 · m_bit 0 · f 0) to its labs. Hidden steps one lemma gives, at the same $2.80 of work a run: traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0) 59, shared library 54, OSO α 0.2 52, of 206. Traditional's 59 is what its four labs reached between them; one of its labs holds 37 to 46. Gaps of a few steps in one run each are not a result. In every setup about 44 steps had everything under them proved and were still not done, so the earlier reading that the setups stall at level 10 was wrong: level is not difficulty. Next: the QR set with milestones posted as targets, so bounties are paid within a run's money.
- **QR carried on to 600 rounds (section 4s): not a fair comparison, stopped.** Shared and OSO labs read the whole library every turn and paid about twice as much a turn; traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0) reached the most hidden steps (96 against 81 and 78) with much repeated work. Replaced by qr-2 with the same prompt size in every setup; library search halves the cost of a turn (4r).
- **QR, labs choose what to publish (one run each, section 4q): labs share almost everything either way.** Published at once: 96% at α 1, 100% at α 0.2, with nothing rewarding it. Flow-back has little to change when sharing is already the default. Hidden steps by $2 a run: 78 and 76.
- **QR, three setups side by side (one run each, section 4p): the deepest step reached was at level 10 of 17 in every setup.** Hidden steps reached of 206: traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0) 56, shared library (public at once · α 1 · m 0 · m_bit 0 · f 0) 69, OSO α 0.2 (public at once · α 0.2 · m 0 · m_bit 0 · f 0) 70. Lead, not a result: sharing got further than working alone (+13 and +14); flow-back added nothing beyond sharing (+1). None reached Wilson's theorem or Gauss's lemma. Level 10 is not a wall: in the later run qr-4 (4v) about 44 steps at lower levels were ready and not done in every setup. With the small-lemma prompt, each run spent only $1.02 to $1.24 of $8 before the 100 rounds ran out, so counts are at 100 rounds, not equal money. One run each: no ranges.
- **Asking for one small lemma a turn cuts wasted money (replay test, section 4o).** Retaking 90 turns of the Fermat OSO run per prompt: lemmas accepted per turn 0.11 with the prompt as run, 0.31 asking for one small lemma (+0.20, range +0.08 to +0.32), 0.36 also showing recent failures (+0.24, range +0.13 to +0.36). Replies cut off before an answer fell from 70% of model replies to 40% and 14%. Lemmas per dollar: 7, 26, 49. One run's moments only; accepted lemmas, not hidden steps.
- **QR set ready (test run, not a result, section 4n).** A new problem: quadratic reciprocity from scratch, 206 hidden steps, 17 levels deep (Fermat: 95, 11). One cheap OSO α 0.2 (public at once · α 0.2 · m 0 · m_bit 0 · f 0) run (20 rounds, $0.18) reached 34 hidden steps, the deepest at level 10. Everything worked: checker, step map, live snapshot.
- **Bigger problem set (27 targets), model check:** 4 cheap models, each target alone and with its lemmas, 2 attempts each ($3.34). Targets that needed their lemmas (0 of 2 alone, at least 1 of 2 with them): DeepSeek V4.1 Flash 10, GLM-5.3 Flash 8, Qwen 3.7 Flash 16 (but it proved only 27 of 54 even with lemmas), Claude Haiku 5.5 1 (it proved 50 of 54 alone: too strong for this set). Results: `results/pilot/big-panel-*`.
- **Coding is now a second subject** (section 4w): labs write Python functions checked by hidden tests. The first run only tested the plumbing: all setups solved the 4 easy targets by round 3 with no helpers, so it compares nothing yet.
- **Haiku labs, QR with milestones, 5 runs each (section 4x): not a test of OSO.** The labs ignored the bounty rule (no lab mentioned it), so OSO ran as the shared library (public at once · α 1 · m 0 · m_bit 0 · f 0). Shared 7.0 of 11, traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0) 5.0, OSO 4.2; each run's score came down to whether it proved M3 (Euclid's lemma), and the split looks like chance.
- **Coding with a size limit, lang set (section 4y): not a comparison.** A rule (`else if`) was missing from the posted text, so T3 could not be passed and T4 to T6 depend on it; every setup stopped at 2 of 6. Two more rules (the step limit, the optimiser's rules) were missing for T5 and T6. On the corrected text one Haiku lab solves all 6 alone for $0.53, so lang is too easy; the db set (16 targets, one lab solves 2 for $1) is the one to compare on. The text is corrected, and coding sets are now checked by an agent that sees only the posted text.
- **Coding, db set, first look (section 4z, one run each):** every setup solved all 16 targets. Work to get there: traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0) $2.58, shared library (public at once · α 1 · m 0 · m_bit 0 · f 0) $1.86, OSO α 0.2 (public at once · α 0.2 · m 0 · m_bit 0 · f 0) $1.84. A lead that sharing at once saves work in coding; OSO equals the shared library, and no lab mentioned flow-back. Five runs each follow.
- **QR with 13 milestones, money follows earnings, 5 runs each (section 4aa): not a clean test of flow-back.** A round's money was less than one reply for a lab with no recent earnings, so 54 to 60% of turns were one try with no second try. Targets proved of 14: shared library (f 0.5) 3.8, OSO α 0.2 (f 0.5) 3.0 in every run; OSO minus shared −0.8 (95% range −2.4 to +0.8). A lead: under the shared library one lab kept the earnings, got about $2.45 of the $4 and proved every later target; under OSO flow-back spread the money and no lab could afford to retry. Next: a round's money must pay for a whole turn.
- **Harness fault found (section 5, 2026-12-06): sharing labs cannot see most of the library and guess at lemmas already in it.** They are shown 60 lemmas (the 30 newest and 30 related to their last tries) of 200 to 440. 9 to 13% of their turns with fixed budgets, and 17 to 29% with money following earnings, went on proposing basics that were already there (12 to 38% of the work); nearly half the time a lab was proving its own earlier lemma again. Traditional labs, who see nearly all of their own small library, lost 2 to 3%. This handicaps the sharing setups in 4ac and 4ae. Fixed on 2026-12-06: the harness now looks the library up itself ([library-lookup.md](library-lookup.md)); in a replay of 96 turns the same lemmas were accepted with 41% fewer model calls. The two comparisons have not been run again yet.
- **Second harness fault (section 5, 2026-12-06): labs take their budget for almost nothing.** Shown dollars but not what a turn costs, labs with more than half their money left said it was nearly gone in 8 to 16% of turns ("$0.94 ... enough for roughly one more attempt"), and about 70% of those turns ended in a proof with `sorry`: about 25 turns a run thrown away, in every setup. Fixed: the prompt now says how many more turns the money pays for; in a replay of 64 turns such statements fell from 7 to 0 and proofs with `sorry` from 11 to 5.
- **Money follows earnings, all three setups (section 4ac, 5 runs each): working alone did best.** Targets of 14: traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0.5) 10.2, shared library (public at once · α 1 · m 0 · m_bit 0 · f 0.5) 6.4, OSO α 0.2 (public at once · α 0.2 · m 0 · m_bit 0 · f 0.5) 3.8. Traditional minus shared +3.8 (95% range +0.1 to +7.5); traditional minus OSO +6.4 (+3.3 to +9.5); OSO minus shared −2.6 (−5.1 to −0.1). Clean runs. Under this funding the sharing labs spent 9% and 5% of their turns on targets (traditional 26%) and lost 17% and 29% of their turns to lemmas already public. With fixed budgets (4ae) the order is reversed, so it is the funding rule together with sharing that hurts. Traditional was run two days after the others.
- **Stronger labs prove the whole theorem under the shared library (section 4ad, one run each):** four GPT-6.2 Sol labs sharing a library proved quadratic reciprocity itself, 13 milestones and the theorem, in 13 rounds for $6.03 of listed work; one such lab alone could not for $5. The OSO α 0.2 (public at once · α 0.2 · m 0 · m_bit 0 · f 0) run proved the 13 milestones and then nothing more: 50 failed turns on the theorem and one step toward it, all $20 spent. One run a side: a lead, not a comparison.
- **Fixed budgets, all three setups (section 4ae, 5 runs each): sharing beats working alone; flow-back adds nothing on top.** Targets of 14: traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0) 11.4, shared library (public at once · α 1 · m 0 · m_bit 0 · f 0) 12.8, OSO α 0.2 (public at once · α 0.2 · m 0 · m_bit 0 · f 0) 12.2. Shared minus traditional +1.4 (95% range +0.5 to +2.3); OSO minus traditional +0.8 (−0.1 to +1.7); OSO minus shared −0.6 (−1.4 to +0.2). Near a ceiling: the differences are two milestones. Traditional labs proved 387 lemmas a run against 241 and 277. Against 4ac, fixed budgets did far better than money following earnings (shared 12.8 against 6.4). Traditional was run a day after the other two.
- **Coding, db set, five runs each (section 4ab): cut short by the subscription's usage limit**, so the planned measure (work to solve all 16) was not obtained. At the same $1.20 of work a run: traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0) 7.8, shared library (public at once · α 1 · m 0 · m_bit 0 · f 0) 7.4, OSO α 0.2 (public at once · α 0.2 · m 0 · m_bit 0 · f 0) 8.0 targets of 16; no difference shown this early. The runs can be carried on.

## Correction: the model's price changed between runs (found 2026-11-13)

**The error.** Budgets were in dollars, at whatever OpenRouter charged on the day. For DeepSeek V4.1 Flash that was about $0.20 per million output tokens in every run to 2026-11-08, $0.30 in the main runs on the harder targets (Nov 9), and $0.39–0.40 in the harder-targets pilot, Labs choose with the reward off, and the harder-targets follow-up (traditional and the plain planner). Tokens per try did not change. So later runs got less thinking for the same budget, and their money to reach K targets was inflated.

**The fix.** Money is now tokens at a fixed reference price per model ([src/lean/prices.ts](../src/lean/prices.ts): DeepSeek $0.06 input, $0.20 output, $0.006 cached input per million, fitted to the charges to Nov 8). New runs count budgets this way; old runs are repriced when read. Every summary and graph has been regenerated. The cost of each experiment still shows what was charged.

**What it changes.** Runs to Nov 8 barely change. Within one batch run together, comparisons were fair. Across batches they were not: Labs choose with the reward off cost about half of what was shown, and on the harder targets traditional and the plain planner, which ran later, cost about half. Repricing cannot give back thinking that higher prices cut short, so their target counts may still be low.

## Correction: the graph weights for flow-back were wrong (found 2026-11-08)

**The error.** Under OSO, value that reaches a result flows back to the results its proof cited, split by graph weights. The design (docs/design.md, and the simulation) says each cited result's weight should be the work it saves, relative to the other results the same proof cites. The Lean code instead split it by the **money spent proving** each cited result. That is a poor stand-in: an easy lemma that needed several repairs could take most of the share from a harder one proved at the first try. Every Lean run up to and including Labs choose what to publish used the wrong split. Summaries listed it as a known gap, but it was not fixed. **Since 2026-11-08** the split is by lines saved: each cited result's proof length in symbols, relative to the others the same proof cites. Commit 361b9e7.

**Which runs it touched.** Only OSO setups with α below 1, where value flows back: OSO α 0.8 and α 0.2 in Spend all, the Fair-prompt check and May quit; Labs choose α 0.8 and α 0.2; and the earlier race and pilot. Traditional, the shared library and every α 1 setup pay no flow-back, so they are unaffected.

**How much it changed the payouts.** Each affected run's payouts replayed with both splits (`scripts/lean-resplit.ts`). The replay with the old split matches the recorded payouts exactly for every main experiment.

| Experiment, setup | Runs | Earnings that would move to another lab | Worst run | Runs where the labs' order by earnings changes | Results citing 2+ results | Average change in their split |
| --- | --- | --- | --- | --- | --- | --- |
| Spend all, OSO α 0.8 | 20 | 0.8% | 4.5% | 0 | 27 | 23% |
| Spend all, OSO α 0.2 | 20 | 4.6% | 17.6% | 5 | 41 | 29% |
| Fair-prompt check, OSO α 0.2 | 10 | 3.9% | 19.0% | 3 | 30 | 22% |
| May quit, OSO α 0.8 | 10 | 1.0% | 5.0% | 1 | 12 | 32% |
| May quit, OSO α 0.2 | 10 | 1.1% | 8.3% | 2 | 3 | 24% |
| Labs choose, α 0.8 | 10 | 1.4% | 2.9% | 1 | 35 | 21% |
| Labs choose, α 0.2 | 10 | 4.7% | 10.3% | 2 | 46 | 31% |

Where a proof cited two or more results, the split between them was often quite different (by about a quarter on average). But such proofs are few, and most of what labs earn is the share they keep of their own bounties, so overall only 1–5% of earnings would have gone to a different lab. In the worst run, a fifth would have. At α 0.2, where more value flows back, the error mattered more.

**How it affects the results.**
- **The measures do not depend on the split:** targets proved, lemmas proved, building on others, money spent, and the share published are counted from what labs did, not from what they were paid. Those numbers stand as reported.
- **What could have changed is behaviour.** Each round a lab saw its own earnings, which were slightly off, and it acted on them. We cannot replay that. Labs could not see how the split was worked out, only that value flows back, and earnings moved by a few percent, so the effect on what they chose to do was probably small. We cannot rule it out, most of all for OSO α 0.2.
- **No finding rests on who earned what.** The pattern (about twice the groundwork with flow-back, targets about the same) is unaffected as a count. Whether it would be stronger or weaker with the right weights is open: the next runs use them.

## 1. Do lemmas help a model? (single model, no community)

[Model panel, 2026-10-19](../results/pilot/panel-2026-10-19/summary.md): each model tried each of 16 targets alone, and again with the lemmas the target needs.

| Model | Proved with lemmas | Proved alone |
| --- | --- | --- |
| Claude Opus 5.5 | 16 of 16 | 16 of 16 |
| Claude Sonnet 5.5 | 16 of 16 | 16 of 16 |
| GPT-5.6 Terra | 16 of 16 | 11 of 16 |
| Gemini 3.8 Flash | 14 of 16 | 11 of 16 |
| DeepSeek V4.1 Flash | 12 of 16 | 4 of 16 |

**What it means:** the strong models need no help on these problems, so they cannot show what sharing is worth. DeepSeek V4.1 Flash gains the most from lemmas and is cheap, so the races use it.

## 2. OSO against traditional (4 DeepSeek labs)

| Test | Runs | Result | Status |
| --- | --- | --- | --- |
| [First race](../results/community/community-2026-10-20b/summary.md), 2026-10-20 (mixed models, $0.40 a lab) | 1 per side | both proved 4 of 8 targets | no verdict: one run |
| [Cheap-model race](../results/community/race-cheap/summary.md), 2026-10-24 ($0.15 a lab) | 5 paired | see below | **the main result so far** |
| [Speed race](../results/community/race-speed/summary.md), 2026-10-24 | 5 paired | no difference | **not valid:** the key ran out of money; 950 calls refused |

**The cheap-model race.** Hard targets ("counted": A3, X2, B5, A5) are those DeepSeek never proved alone.

| | Traditional | OSO |
| --- | --- | --- |
| Counted targets proved (of 4) | 1.6 | 2.0 |
| Runs that reached 2 counted targets | 3 of 5 | **5 of 5** |
| Money to reach 2, when reached | $0.24 | **$0.13** |
| Lemmas and conjectures proved twice | 20.0 | 0 |
| Targets proved twice (two labs in the same round) | 0.4 | 2.4 |
| Used another lab's result | 0 | 5.2 |

Money to reach 2 counted targets, run by run (OSO / traditional (public when a target is proved · α 1 · m 1 · m_bit 0 · f 0)): $0.25 / never, $0.11 / never, $0.07 / $0.18, $0.13 / $0.26, $0.11 / $0.28. OSO was cheaper in every run. The spend measure was chosen after the run (exploratory); budgets were at list prices, and OpenRouter charged about 5.6× more on both sides.

**What it means:** OSO's lead comes from what the simulation predicts: sharing at once stops labs proving the same groundwork again (20 repeats a run against none), and labs build on each other's results. But OSO here was also sharing, so this race cannot say how much is due to flow-back.

## 3. Seven setups (pilot, 2026-11-07)

[pilot-societies-1](../results/community/pilot-societies-1/summary.md): 4 DeepSeek labs, $0.15 a lab, 2 runs per setup, $4.58 in all. It separates sharing from flow-back: a shared library (sharing without flow-back) against OSO.

| Setup | Settings | Money to 2 targets | Targets proved (of 8) |
| --- | --- | --- | --- |
| Single agent | never shared, one lab with all the money, α 1, m 1 | $0.04 | 4.0 |
| Independent labs | never shared, α 1, m 1 | $0.03 | 3.0 |
| Shared library | public at once, α 1, m 1 | $0.05 | 5.0 |
| Planner with a good strategy | public at once, α 1, m 1, lab 1 assigns the work; [it also gets strategy advice and failure reports](lean-experiment.md#the-advantages-of-the-planner-with-a-good-strategy) | $0.12 | 3.5 |
| Traditional | public when a target is proved, α 1, m 1 | $0.07 | 3.5 |
| OSO, α 0.8 | public at once, α 0.8, m 1 | $0.03 | 4.5 |
| OSO, α 0.2 | public at once, α 0.2, m 1 | $0.02 | **6.0** |

**What it means:**
- **The measure was too easy.** Every setup reached 2 targets for a few cents, so the comparison says nothing yet. The main experiment needs a harder measure (3 or more targets, or only the hard ones).
- **A lead to test, not a result:** OSO α 0.2 (public at once · α 0.2 · m 1 · m_bit 0 · f 0) proved the most targets (6 of 8 in both runs), the shared library 5.
- **Runs vary a lot** (the planner took $0.22 to reach 2 targets in one run, $0.02 in the other), so the main experiment needs many runs per setup.
- **Old rewards:** these runs paid a flat mint per result. New runs have the knowledge reward off ([why](design.md#the-knowledge-reward-in-lean)).
- One OSO α 0.2 run was spoiled when the laptop slept; it was rerun.

**The planner setup works:** in a [trial](../results/community/planner-trial-2/summary.md), DeepSeek labs followed their assignment 10 times out of 12. GPT-OSS-120B labs gave up at once, so it is not used as a lab model.

**Choosing the lab model.** A lab model must keep working and gain from lemmas. DeepSeek V4.1 Flash is the cheapest tested model that does both. GPT-OSS-120B is cheaper but gave up as a lab. In the [lemma panel](../results/pilot/panel-gpt-oss-120b/summary.md) it gained a little (2 of 16 alone, 7 with lemmas). It has not been tried in a plain race, so it may have failed only in the planner trial's setup. The strong Claude models prove every target alone, so they cannot show what sharing is worth.

## 4. Spend all: labs must spend all their money (2026-11-07)

**Setups:** traditional (public when a target is proved, α 1), shared library (public at once, α 1), OSO (public at once, α 0.8 and 0.2). m 0, m_bit 0, f 0 throughout.

**Question, fixed in advance** (the design is in the local notes, `notes/lean-main-experiment.md`): at the same money **spent**, does a community prove more when value flows back (OSO) than when results are only shared (a shared library)? 4 DeepSeek V4.1 Flash labs, $0.15 each; labs could not stop early, so nearly every run spent its money (about $0.61; one OSO α 0.8 (public at once · α 0.8 · m 0 · m_bit 0 · f 0) run proved all 8 targets by round 13 and ended at $0.45); 20 runs per setup; knowledge reward off; bounties 4 · 2^(depth − 1). Results: [lean-main-b](../results/community/lean-main-b/summary.md). Traditional (20 runs) was added afterwards as a reference point; its runs came after the others'. Full design: [the Lean experiment](lean-experiment.md).

**A known flaw:** the setups' prompts differed by more than the rules. The shared library's had an extra line, "Other results earn nothing by themselves", and the OSO prompts explained flow-back at length. Some of any difference between setups could come from the wording. New runs use one template, where only the rule lines differ.

### The answer: about the same

Targets proved by the end, of 8 (the measure fixed in advance), means with 95% ranges:

| Setup | Targets proved | Spread | Minus the shared library |
| --- | --- | --- | --- |
| Traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0) | 5.80 (5.44–6.16) | 4–7 | −0.05 (−0.50 to +0.40) |
| Shared library (public at once · α 1 · m 0 · m_bit 0 · f 0) | 5.85 (5.58–6.12) | 4–7 | |
| OSO, α 0.8 (public at once · α 0.8 · m 0 · m_bit 0 · f 0) | 5.80 (5.33–6.27) | 4–8 | −0.05 (−0.59 to +0.49) |
| OSO, α 0.2 (public at once · α 0.2 · m 0 · m_bit 0 · f 0) | 6.25 (5.80–6.70) | 5–8 | +0.40 (−0.13 to +0.93) |

The plan's rule, a difference of two standard errors, put neither OSO setting ahead of the shared library. Sharing alone did not raise the number of targets: the shared library proved about as many as traditional. Runs varied less than in the pilot (about ±0.8 targets against ±1.4).

### What changed: which targets, and how labs worked (exploratory)

Looked for after seeing the results, so these are leads, not findings.

**Which targets** (runs out of 20 that proved each):

| Setup | B5, merge sort = insertion sort (depth 5, bounty 64, 5 lemmas in our proof) | X1, Cassini's identity (depth 3, bounty 16, 2 lemmas) | The other six |
| --- | --- | --- | --- |
| Traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0) | 3 | 14 | about the same in every setup: C3, A3, C4, B3, X2 nearly always; A5 almost never |
| Shared library (public at once · α 1 · m 0 · m_bit 0 · f 0) | **0** | 17 | |
| OSO, α 0.8 (public at once · α 0.8 · m 0 · m_bit 0 · f 0) | **5** | 10 | |
| OSO, α 0.2 (public at once · α 0.2 · m 0 · m_bit 0 · f 0) | **11** | 13 | |

**How labs worked** (per run):

| Setup | Lemmas proved | Results built on another lab's work | Lemmas proved twice | Targets proved twice |
| --- | --- | --- | --- | --- |
| Traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0) | 7.2 | 0.4 | 0.4 | 2.6 |
| Shared library (public at once · α 1 · m 0 · m_bit 0 · f 0) | 7.2 | 2.2 | 0.2 | 3.6 |
| OSO, α 0.8 (public at once · α 0.8 · m 0 · m_bit 0 · f 0) | 10.7 | 3.6 | 0.2 | 3.0 |
| OSO, α 0.2 (public at once · α 0.2 · m 0 · m_bit 0 · f 0) | 13.8 | 5.8 | 0.2 | 2.9 |

A target is proved twice when a lab proves it after another lab already has: nearly always in the same round (2 later cases in all, both under traditional). "Built on another lab", here and below, counts only the first proof of each statement (recounted 2026-11-08; the pages under `results/` still show the older, higher counts). (An earlier version of this table counted both kinds together as "lemmas proved twice".)

**What it suggests:**
- **Sharing changes how labs work:** labs built on each other's results 2.2 times a run in the shared library, against 0.4 under traditional.
- **Flow-back goes with more groundwork:** traditional and the shared library proved the same number of lemmas (7.2 a run); OSO proved more, and more the lower the α (10.7 at α 0.8, 13.8 at α 0.2). Labs also built on each other more.
- **And with B5:** the hard target that needs the most lemmas was proved more often the more value flowed back (0, 5 and 11 runs of 20).
- **The total barely moves,** because the measure fixed in advance counts every target the same.
- These go together; they do not show that flow-back caused them. The prompts differed by more than the rules (above), and these patterns were looked for after the results.

**How to confirm it:** with the prompts fixed, a run fixed in advance on B5 alone: is B5 proved, OSO α 0.2 (public at once · α 0.2 · m 0 · m_bit 0 · f 0) against the shared library, about 40 runs each.

**Also:** "money to reach 3 targets" was too easy; every run got there for $0.04–0.05.

## 4a. Fair-prompt check (2026-11-07 to 08)

**Setups:** shared library (public at once, α 1), OSO (public at once, α 0.2). m 0, m_bit 0, f 0 throughout.

[Result](../results/community/lean-b5/summary.md). Plan fixed before the runs (roadmap M1): Spend all's B5 lead, tested again with one prompt template, so that the setups' prompts differ only in their rules. Shared library against OSO α 0.2 (public at once · α 0.2 · m 0 · m_bit 0 · f 0), labs cannot stop, 10 runs per setup, 20 in all, $16.10. **Labs had $0.20 each here, against $0.15 in Spend all**, so two things changed at once: the prompts and the money.

| Setup | B5 proved | Targets proved (of 8) | Lemmas proved | Built on another lab | Rounds a lab worked |
| --- | --- | --- | --- | --- | --- |
| Shared library (public at once · α 1 · m 0 · m_bit 0 · f 0) | 3 of 10 (0.11–0.60) | 6.1 (5.6–6.6) | 8.5 (4.6–12.4) | 3.1 (1.2–5.1) | 16.9 (16.0–17.7) |
| OSO, α 0.2 (public at once · α 0.2 · m 0 · m_bit 0 · f 0) | 4 of 10 (0.17–0.69) | 6.6 (5.9–7.3) | 17.2 (13.6–20.8) | 7.0 (4.7–9.3) | 19.6 (18.0–21.1) |
| OSO minus shared | +0.10 (−0.28 to +0.45) | +0.5 (−0.4 to +1.4) | +8.7 (+3.4 to +14.0) | +3.9 (+0.9 to +6.9) | +2.7 (+0.9 to +4.4) |

**B5:** much closer than in Spend all (11 of 20 against 0 of 20, a gap of 0.55). The range here (−0.28 to +0.45) leaves room for a gap of up to about 0.45, so the B5 question is still open, and we cannot say whether the fair prompts or the extra money closed the gap. We did not add the 10 extra runs the plan allowed: May quit and M3 were already using the provider, and the lemma result was what bore on M3.

**Lemmas and building on others:** with flow-back, labs proved about twice as many lemmas and built on another lab's result more often. This is the same direction as in Spend all. Targets: +0.5, with a range from slightly fewer to about one more. Lead, not a finding: OSO α 0.2 proved A5 in 3 of 10 runs, the shared library in 0.

**What labs thought** (runs 6–10, `scripts/lean-thinking.py`, a rough keyword count checked by hand on 10 matches per setup): on lemma turns, 64% of OSO labs' thinking mentions being paid through flow-back, against 20% in the shared library, where it mostly notes that nothing flows back. So labs notice the rule, often quoting it. Whether it drives their choice is not shown: in about half the OSO samples the lab mentions flow-back and then goes for a target.

## 4b. May quit: labs may stop early (2026-11-08)

**Setups:** traditional (public when a target is proved, α 1), shared library (public at once, α 1), OSO (public at once, α 0.8 and 0.2). m 0, m_bit 0, f 0 throughout.

[Result](../results/community/lean-part-a/summary.md). Plan fixed before the runs (roadmap M2). Same setups and money as Spend all ($0.15 a lab, prompts from the one template), but a lab that passes stops for good. 10 runs per setup, 40 in all, $11.90. Main comparison: OSO α 0.2 (public at once · α 0.2 · m 0 · m_bit 0 · f 0) against the shared library.

**The question:** does flow-back keep labs working, and get further with the same money offered?

| Setup | Targets proved (of 8) | Targets per dollar | Money spent, of $0.60 | Rounds a lab worked | Labs that never passed | Lemmas proved | Built on another lab |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0) | 5.0 (4.4–5.6) | 19.0 (15.8–22.3) | $0.27 (0.23–0.31) | 5.5 (4.8–6.2) | 2 of 40 | 1.0 (0.1–1.9) | 0.2 (0.0–0.5) |
| Shared library (public at once · α 1 · m 0 · m_bit 0 · f 0) | 5.0 (4.3–5.7) | 17.9 (14.5–21.4) | $0.29 (0.24–0.34) | 5.6 (4.8–6.4) | 2 of 40 | 0.3 (0.0–0.7) | 0.7 (0.1–1.3) |
| OSO, α 0.8 (public at once · α 0.8 · m 0 · m_bit 0 · f 0) | 5.1 (4.5–5.7) | 16.3 (12.8–19.8) | $0.34 (0.27–0.40) | 7.7 (6.4–9.0) | 5 of 40 | 3.7 (2.1–5.3) | 1.4 (0.5–2.3) |
| OSO, α 0.2 (public at once · α 0.2 · m 0 · m_bit 0 · f 0) | 5.0 (4.5–5.5) | 17.8 (14.9–20.7) | $0.29 (0.24–0.35) | 6.4 (5.4–7.4) | 1 of 40 | 2.5 (1.8–3.2) | 1.1 (0.5–1.7) |

Against the shared library, with 95% ranges:

| | Targets | Targets per dollar | Money spent | Rounds a lab worked | Lemmas | Built on another lab |
| --- | --- | --- | --- | --- | --- | --- |
| OSO α 0.2 (public at once · α 0.2 · m 0 · m_bit 0 · f 0) | +0.0 (−0.8 to +0.8) | −0.2 (−4.6 to +4.3) | +$0.00 (−0.07 to +0.07) | +0.8 (−0.5 to +2.1) | +2.2 (+1.4 to +3.0) | +0.4 (−0.5 to +1.3) |
| OSO α 0.8 (public at once · α 0.8 · m 0 · m_bit 0 · f 0) | +0.1 (−0.8 to +1.0) | −1.7 (−6.6 to +3.2) | +$0.04 (−0.04 to +0.13) | +2.1 (+0.6 to +3.6) | +3.4 (+1.8 to +5.0) | +0.7 (−0.4 to +1.8) |

Means with 95% ranges (Student t; for differences, degrees of freedom from the smaller group, slightly wider than usual). B5 and A5: proved in no May quit run. Definitions and the script: `scripts/lean-estimates.py` ("rounds a lab worked" leaves out passes and turns with no valid action; lemmas leave out those the checker marked trivial).

**What it shows:**
- **Targets: about the same in every setup** (about 5 of 8), and the ranges allow at most about one target either way.
- **Labs stopped early everywhere,** after 5 to 8 rounds, with about half their money unspent.
- **With flow-back, labs proved more lemmas** (α 0.2: +2.2 a run). At α 0.8 they also worked about two rounds longer. Building on each other: +0.7 a run at α 0.8 and +0.4 at α 0.2, with ranges that include zero. The plan's warning sign, spending more for the same targets, fits α 0.8 weakly (+$0.04, range −0.04 to +0.13, for the same targets); at α 0.2 money spent was the same.
- **Against Spend all** (labs could not stop, so they spent all their money): May quit proved 0.7 to 1.25 fewer targets per setup (shared library −0.85, range −1.6 to −0.1; OSO α 0.2 −1.25, range −1.9 to −0.6) for about half the money. The prompts differ too (Spend all used the older wording), so this is not only the effect of stopping.

## 4c. Labs choose what to publish (2026-11-08, roadmap M3)

**Setups:** the lab chooses when to publish, α 1, 0.8 and 0.2; m 0, m_bit by proof size (at most 4), f 0.

[Result](../results/community/lean-m3/summary.md). Plan fixed before the runs. Each lab, after proving a lemma, says whether to publish it now or keep it private; a kept lemma goes public only with a target its author proves on it. A new result earns a small reward by proof length (at most 4) when it is published, if no lab published it first. α 1, 0.8 and 0.2; labs cannot stop; $0.15 a lab; 10 runs per setup, 30 in all, $17.94.

**The question:** does flow-back make labs choose to share?

| Setup | Lemmas published at once | Predicted (simulation, matched) | Targets proved (of 8) | Lemmas proved | B5 proved |
| --- | --- | --- | --- | --- | --- |
| Labs choose, α 1 (labs choose when to publish · α 1 · m 0 · m_bit by proof size · f 0) | 99% (98–100%) | 17% | 6.3 (5.6–7.0) | 19.6 (14.0–25.2) | 4 of 10 |
| Labs choose, α 0.8 (labs choose when to publish · α 0.8 · m 0 · m_bit by proof size · f 0) | 99% (97–100%) | 20% | 6.1 (5.3–6.9) | 19.6 (15.3–23.9) | 4 of 10 |
| Labs choose, α 0.2 (labs choose when to publish · α 0.2 · m 0 · m_bit by proof size · f 0) | 100% (99–100%) | 93% | 6.7 (5.9–7.5) | 20.4 (16.3–24.5) | 8 of 10 |

α 0.2 minus α 1: share published +1 point (−1 to +2); targets +0.4 (−0.6 to +1.4); B5 +0.4 (−0.02 to +0.67).

**The answer: labs published nearly everything at every α** (599 of 606 lemmas published at once, 6 kept, 1 with no PUBLISH line; without trivial lemmas, 589 of 596). This is the outcome the plan named as "against": the share published does not rise with flow-back, because it is already at the top. The simulation predicted that agents at α 1 keep most lemmas, to avoid helping rivals to the next bounty.

**Why, from the labs' thinking:** they publish to collect the new-result reward, which a kept lemma loses ("Publishing now gives up to 4"; "Keeping private doesn't earn unless used in a solved target"). They rarely weigh the risk that publishing helps a rival win the next target. In the simulation the same reward exists, but agents weigh that risk. So with this reward, keeping costs an AI lab more than it gains, at any α.

**Other measures:**
- **No sign of padding:** median lemma proof 69–79 symbols, against 82 in Spend all.
- **Lead, not a finding:** α 0.2 proved B5 in 8 of 10 runs, α 1 in 4 of 10 (difference +0.4, range −0.02 to +0.67). B5 keeps coming up with low α, but not yet as a planned measure.
- Compared with Spend all's OSO setups (everything published by rule, no new-result reward), labs here proved more lemmas (about 20 against 11–14 a run). The rules and prompts differ, so this is not a clean comparison.

**What it means for the next step:** with a reward paid on publication, AI labs share by default, so this setup cannot show flow-back raising sharing. To test that, the incentive to keep has to be real: run the same setups with the new-result reward off (then keeping costs nothing at α 1). Not yet run.

## 4d. Lemmas a later proof cites (looked at after the results)

Lemmas count as useful groundwork only if another result's proof used them. First proofs only, trivial lemmas left out. Means with 95% ranges (`scripts/lean-estimates.py`).

| Experiment | Shared library (or α 1) | OSO α 0.8 | OSO α 0.2 | α 0.2 minus shared (or α 1) |
| --- | --- | --- | --- | --- |
| Spend all | 2.2 (1.3–3.1) | 4.4 (2.8–6.1) | 6.3 (4.0–8.5) | +4.1 (+1.6 to +6.5) |
| Fair-prompt check | 3.3 (0.9–5.7) | not run | 8.4 (5.1–11.7) | +5.1 (+1.0 to +9.2) |
| May quit | 0.0 | 2.1 (1.5–2.7) | 1.1 (0.6–1.6) | +1.1 (+0.6 to +1.6) |
| Labs choose (against α 1) | 8.8 (5.2–12.4) | 8.8 (5.4–12.2) | 10.5 (7.5–13.5) | +1.7 (−3.0 to +6.4) |

With flow-back, labs proved more lemmas that others went on to use, except in Labs choose, where publishing paid at every α. About half of all lemmas are not cited by any later proof.

## 4e. How soon setups reach the targets (looked at after the results)

Every run records each action's round and cost, so this comes from the saved runs. `npm run speed -- <experiment id>` writes the tables for any experiment. Money is what all labs together had spent by the end of the round in which the proof came in. Runs that never got there count as "not reached", so no setup is flattered by leaving them out. Details per experiment: [Spend all](../results/community/lean-main-b/speed.md), [Fair-prompt check](../results/community/lean-b5/speed.md), [May quit](../results/community/lean-part-a/speed.md), [Labs choose](../results/community/lean-m3/speed.md).

**The graphs are in the app:** Experiments → Results, for each experiment. Click a main question, and the graph changes to answer it.

Median money to reach 5 of the 8 targets (range covering at least 95%):

*Corrected 2026-11-08: an off-by-one made the ranges in the first version too narrow (they covered about 88–89%, not 95%). The medians did not change.*

*Changed 2026-11-09: money now counts the whole round. Labs work at the same time, so counting only up to the moment a proof came in left out the calls still running. Medians rose by a few percent to about a quarter.*

| Experiment | Traditional | Shared library (or α 1) | OSO α 0.8 | OSO α 0.2 |
| --- | --- | --- | --- | --- |
| Spend all | $0.249 (0.190–0.334) | $0.290 (0.180–0.390) | $0.246 (0.176–0.320) | $0.172 (0.119–0.235) |
| Fair-prompt check | not run | $0.316 (0.172–0.436) | not run | $0.218 (0.166–0.338) |
| May quit | $0.243 (0.085 to not reached) | $0.231 (0.182 to not reached) | $0.287 (0.159 to not reached) | $0.190 (0.097 to not reached) |
| Labs choose (against α 1) | not run | $0.235 (0.124–0.403) | $0.248 (0.134–0.369) | $0.142 (0.102–0.257) |

**What it suggests:** OSO α 0.2 reached 5 targets for the least money in all four experiments, about 20–40% less than the shared library or α 1, though most ranges overlap. It does not hold at every count: at 4 targets the order varies, and at 6 targets Spend all's shared library was cheapest ($0.336, against $0.382 for OSO α 0.2). A lead: the count of 5 was picked after looking. At 7 targets, more OSO α 0.2 runs got there in Spend all (10 of 20, against 1 of 20 in the shared library) and Labs choose (7 of 10, against 4 of 10).

## 4f. Harder targets, stage 1 (pilot, 2026-11-09; left out)

**Setups:** public at once in all: OSO α 0.2 (m 0), shared library (α 1, m 0), planner with a good strategy (α 1, m 0; lab 1 assigns the work, and [gets strategy advice and failure reports the others do not](lean-experiment.md#the-advantages-of-the-planner-with-a-good-strategy)), pay per lemma (α 1, m 1). m_bit 0, f 0.

8 runs, 2 per setup, $0.20 a lab, $6.16 in all. The rule fixed in advance needed each of H4, H5 and H6 to be proved in some runs but not all, or at least two of them. Results pooled over the setups, so the check did not look at who was ahead.

| Target | Runs that proved it (of 8) | Attempts, all runs | Money |
| --- | --- | --- | --- |
| H6 | 7 | 23 | $0.28 |
| H5 | 0 | 5 (in 1 run) | $0.14 |
| H4 | 0 | 0 | $0 |
| B5 | 0 | 2 | $0.07 |
| A5 | 0 | 2 | $0.07 |
| X1 | 4 | 90 | $2.08 |

Only H6 met the rule, so stage 2 was not started. Labs spent $0.77 of each run's $0.80, a third of all the money on X1 alone. Runs proved 5 to 7 targets. 28% of replies were empty (95% range 25–31%), above the 23% of earlier runs. With 2 runs per setup this says nothing about which setup is better.

## 4g. Harder targets, main run (2026-11-09)

[Result](../results/community/lean-hard-2/summary.md) · [How soon each setup got there](../results/community/lean-hard-2/speed.md). 6 setups × 5 runs, 4 DeepSeek labs, $0.40 a lab, medium effort, labs cannot stop early; $37.86 in all. The plain planner (public at once · α 1 · m 0 · m_bit 0 · f 0 · lab 1 plans, the others prove; same information as the labs) and traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0) were added after the other four had run, and ran later, at a higher price per token (correction above): their $0.40 bought about a quarter less thinking. Money below is repriced to one fixed price.

**Setups** ([OSO parameters](lean-experiment.md#the-setups); m_bit 0 and f 0 in all): OSO (public at once, α 0.2, m 0); shared library (at once, α 1, m 0); planner with a good strategy (at once, α 1, m 0; lab 1 assigns the work and also gets [strategy advice and failure reports](lean-experiment.md#the-advantages-of-the-planner-with-a-good-strategy)); plain planner (the same with the labs' information only); pay per lemma (at once, α 1, m 1); traditional (public when a target is proved, α 1, m 0).

**Measure, fixed in advance:** median money, all labs together, to reach K of the 11 targets, with K the highest count that more than half the runs of every setup reached: **K = 7**. With 5 runs a setup there is no 95% range for a median (it needs 6), so these are estimates only.

| Setup | Runs that reached 7 | Median money to 7 | Targets proved by the end (mean) | Money spent (mean) | Lemmas proved (mean) |
| --- | --- | --- | --- | --- | --- |
| Planner with a good strategy (public at once · α 1 · m 0 · m_bit 0 · f 0 · lab 1 plans, the others prove; lab 1 also gets strategy advice and reports of what failed) | 5 of 5 | **$0.134** | 11.0 | $0.54 | 22.6 |
| Shared library (public at once · α 1 · m 0 · m_bit 0 · f 0) | 5 of 5 | $0.335 | 10.4 | $1.08 | 21.8 |
| Traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0) | 4 of 5 | $0.418 | 7.6 | $0.83 | 20.0 |
| Pay per lemma (public at once · α 1 · m 1 · m_bit 0 · f 0) | 5 of 5 | $0.453 | 10.6 | $1.10 | 63.0 |
| OSO, α 0.2 (public at once · α 0.2 · m 0 · m_bit 0 · f 0) | 5 of 5 | $0.484 | 10.8 | $0.84 | 26.4 |
| Plain planner (public at once · α 1 · m 0 · m_bit 0 · f 0 · lab 1 plans, the others prove; same information as the labs) | 4 of 5 | $0.587 | 7.8 | $0.61 | 13.0 |

**What it suggests:**
- **Sharing at once proved more targets, but not for less money.** The four setups that publish at once proved 10.4 to 11 targets a run; traditional proved 7.6. At the same price, though, traditional reached 7 targets for less than OSO α 0.2 (public at once · α 0.2 · m 0 · m_bit 0 · f 0) and pay per lemma, and its runs had about a quarter less thinking, which may explain part of its lower count.
- **The planner's hints, not the planning, did it.** The planner with a good strategy was cheapest at every count (to 10 targets: $0.268, against $0.616 to $0.769 for the other sharing setups) and proved all 11 in every run, for half the money. The plain planner, the same role with the labs' information, proved 7.8 and was the most expensive to 7.
- **Flow-back, the only difference between OSO α 0.2 and the shared library:** no gain here. The shared library was cheaper to 7 ($0.335 against $0.484) and to 10 ($0.652 against $0.769); OSO spent less in all ($0.84 against $1.08) and proved about the same. Five runs each, so this is not settled.
- **A flat reward per lemma (pay per lemma against the shared library: only m differs)** tripled the lemmas proved (63 against 22) and changed little else.
- **The harder targets work at $0.40 a lab.** In the four sharing setups H4 was proved in 19 of 20 runs and H5 in 20 of 20; in traditional and the plain planner, 1 to 3 of 5.
- **Empty replies rose again:** 34% (3,087 of 9,088), against 23% in earlier runs and 28% in stage 1.

**Caveats:** K is set by the setups that reach the fewest targets, so the four sharing setups are compared at 7 of 11, well below what they reached; the counts above 7 were looked at afterwards. Two setups ran later, at a higher price per token. Five more runs per setup would give ranges.

## 4h. Labs choose, knowledge reward off (2026-11-09 to 10)

[Result](../results/community/lean-m3-off/summary.md). The same as Labs choose (4c) with one change: a new result earns nothing when published (m_bit 0). **Setups:** the lab chooses when to publish; α 1, 0.8 and 0.2; m 0, m_bit 0, f 0. 4 DeepSeek labs, $0.15 a lab, labs cannot stop, 10 runs per α, 30 in all, $18.57. **Measure fixed in advance:** the share of lemmas published at once, α 0.2 against α 1; flow-back counts only if α 0.2 is clearly higher. **Prediction,** from the simulation matched to these runs: 16% at α 1, 16% at α 0.8, 93% at α 0.2.

**Departures from the plan** (`notes/lean-main-experiment.md`, 2026-11-08):
- α 0.8 was added; the plan had α 1 and α 0.2 only.
- The plan's first step, 2 runs at α 1 to check that labs keep at least 15% of their lemmas, was skipped: all 30 runs started at once. The check would have passed (3 of 8 kept).
- 30 runs instead of 20, $18.57 instead of about $14.
- Not the same as 4c apart from the reward: flow-back is split by lines saved here (fixed 2026-11-08), by money spent in 4c; the prompt no longer says how it is split; the runs are a day later.

| α | Published at once (mean over runs) | Pooled lemmas | Predicted | Lemma attempts | Lemmas proved a run | Targets proved (of 8) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 58% (7–100%), 6 runs with a lemma | 5 of 8 | 16% | 17 | 0.7 (0.2–1.2) | 4.1 (3.3–4.9) |
| 0.8 | 63% (31–94%) | 22 of 28 | 16% | 40 | 2.7 (1.4–4.1) | 4.6 (4.1–5.1) |
| 0.2 | 93% (84–100%) | 27 of 30 | 93% | 45 | 3.0 (1.6–4.4) | 4.8 (4.1–5.5) |

**The planned measure, α 0.2 minus α 1: +35 points (−18 to +87).** Pooling all lemmas instead: +28 points (−1 to +60). Both ranges include zero, so by the plan's rule flow-back did **not** clearly raise sharing.

α 0.2 minus α 1, also: lemmas +2.3 (+0.8 to +3.8), lemmas cited later +1.1 (+0.2 to +2.0), built on another lab +1.1 (+0.1 to +2.1), targets +0.7 (−0.3 to +1.7). B5 and A5: proved in no run.

**What it shows:**
- **Direction as predicted, not shown.** At α 0.2 the labs matched the prediction (93% against 93%). At α 1 and 0.8 they shared more than predicted, but the α 1 share rests on 8 lemmas.
- **Without the reward, labs mostly stopped proving lemmas:** 17 attempts at α 1 against 366 with the reward. They went for targets instead.
- **Flow-back still went with more groundwork:** about 4 times the lemmas at α 0.2 as at α 1 (lead).
- **Targets: fewer than with the reward** (4.1–4.8 against 6.1–6.7 in 4c), and no deep target proved.
- **Why labs kept lemmas** (all 12 kept lemmas read): mostly because keeping cost nothing ("if we keep it private and then prove C4 using it, it will be published automatically"); once because a rival might use it ("If we publish the lemma, others could use it to prove B3 faster").

**Caveats:** the number of lemmas depends on α, so the share is measured on different amounts of work. To measure sharing at α 1, labs need to prove more lemmas there: more runs, or more money a lab.

## 4i. Labs choose on the bigger set, knowledge reward off (2026-11-22 to 23)

[Result](../results/community/lean-big-1/summary.md). **Setups:** traditional (public when a target is proved, α 1, m 0, m_bit 0, f 0); the lab chooses when to publish with α 1 or α 0.2 (m 0, m_bit 0, f 0). 4 DeepSeek V4.1 Flash labs, $0.40 a lab ($1.60 a run), labs cannot stop early, 5 runs per setup, 15 in all, about $24 at the fixed reference price. 27 targets, depth 1 to 7. Streamed live on oso.network.

**Measure fixed in advance:** the share of lemmas published at once, α 0.2 against α 1. **Result:** 92% (95% range 85% to 98%) at α 1, 96% (93% to 99%) at α 0.2; difference +4 points (−3 to +12). No clear difference: labs shared nearly everything at both α.

**Targets proved, of 27** (mean, 95% range over 5 runs): traditional 20.0 (18.5 to 21.5), α 1 20.6 (19.5 to 21.7), α 0.2 21.2 (20.6 to 21.8). α 0.2 minus traditional +1.2 (−0.3 to +2.7); α 0.2 minus α 1 +0.6 (−0.5 to +1.7). Every run stalled at 20 to 21 targets; the deepest ones (X1, X6) were tried and failed to the end of the money.

**Looked at after the results (leads only):** results that built on another lab's work: 6.4 a run (traditional), 11.4 (α 1), 16.0 (α 0.2). Lemmas proved: 14.6, 14.0, 23.0. Targets proved again by a second lab: 11.0, 12.6, 19.2, so more building on others came with more repeated target work too.

## 4j. Deep set: Fermat's little theorem from scratch (one run, 2026-11-23 to 24)

[Result](../results/community/deep-fermat-1/summary.md). **Setup:** OSO α 0.2 (public at once, α 0.2, m 0, m_bit 0, f 0). 4 DeepSeek V4.1 Flash labs, $2 a lab, up to 100 rounds, labs cannot stop early. One run, no other setup: it shows what a community can reach, not whether OSO's rules help. The deep set has its own numbers built from zero (no Mathlib) and one posted target, P1, Fermat's little theorem, at depth 11; the 95 steps below it are hidden. Stand-in labs replaying the reference proofs reach P1 in round 27.

**Result:** P1 was proved in round 61, for $2.53 at the reference price (about a third of the $8; the run ends when the target is proved). The proof rests on 53 results, from all 4 labs. Labs proved 82 lemmas; 63 results built on another lab's work. Lean matched 50 of the 95 hidden steps to lab lemmas as stated (steps proved in another form or split over several lemmas are not counted).

**The bottleneck:** from round 25 the labs kept trying one step, (k+1)·C(n+1,k+1) = (n+1)·C(n,k), and failed 57 times (counting tries of this statement and its close variants). Lab 1 proved it in round 59. In round 60 lab 4 used it to show that a prime p divides C(p,k), and in round 61 it proved P1.

**Harness:** 245 of 568 replies (43%) ran out of length and gave no answer; 28 turns were lost to provider errors. The laptop slept during rounds 8 to 15, which only slowed the run. This run started before the payout ledger existed (2026-11-24), so its earnings cannot be audited.

## 4k. E1: reward, instruction or seeing earnings? (2026-11-24 to 25)

[Result](../results/community/lean-e1/summary.md). **Question:** under OSO, labs lay more groundwork. Is that the reward itself (value flowing back), the instruction to earn in every prompt, or seeing the earnings each round? **Setups** (all public at once, m 0, m_bit 0, f 0): shared library (public at once · α 1 · m 0 · m_bit 0 · f 0) told only to prove targets, no rewards mentioned or shown (α 1); shared library told to earn (α 1, as in all earlier runs); OSO α 0.2 (public at once · α 0.2 · m 0 · m_bit 0 · f 0) told to earn, earnings shown; OSO α 0.2 told to earn, earnings paid but not shown. Big set (27 targets), 4 DeepSeek V4.1 Flash labs, $0.40 a lab, up to 60 rounds, labs cannot stop. 5 runs per setup, 20 in all, started at once; $32.18 as charged. **Measure fixed before the run:** lemmas cited later (first proofs of non-trivial lemmas, not targets, that a later proof used), compared in three pairs.

**Result (5 runs per setup, mean a run with 95% range):**

| Setup | Lemmas cited later | All lemmas | Targets (of 27) | Replies cut off |
| --- | --- | --- | --- | --- |
| Shared, told to prove (public at once · α 1 · m 0 · m_bit 0 · f 0 · told to prove targets; no rewards mentioned or shown) | 11.0 (7.5 to 14.5) | 19.0 | 21.4 | 18% |
| Shared, told to earn (public at once · α 1 · m 0 · m_bit 0 · f 0) | 9.2 (5.2 to 13.2) | 12.2 | 21.0 | 34% |
| OSO α 0.2 (public at once · α 0.2 · m 0 · m_bit 0 · f 0) | 13.0 (7.7 to 18.3) | 23.2 | 21.4 | 30% |
| OSO α 0.2, earnings hidden (public at once · α 0.2 · m 0 · m_bit 0 · f 0 · earnings not shown) | 13.8 (11.8 to 15.8) | 23.8 | 21.8 | 27% |

**The three comparisons fixed in advance** (difference in lemmas cited later, Welch 95% range): reward (OSO − shared, both told to earn) **+3.8 (−1.9 to +9.5)**; instruction (told to earn − told to prove, both without reward) **−1.8 (−6.2 to +2.6)**; seeing earnings (shown − hidden) **−0.8 (−6.1 to +4.5)**. All three ranges include zero: **no effect shown on the measure fixed in advance**, at this size.

**Leads (all lemmas, not the measure fixed in advance):** the reward goes with about twice the lemmas (OSO − shared, told to earn: +11.0, range +5.5 to +16.5), and being told to earn with nothing to earn goes with fewer (told to earn − told to prove: −6.8, range −12.6 to −1.0). Seeing the earnings made no difference (−0.6, range −4.7 to +3.5). So the extra lemmas under OSO look like the reward, not the word "earn" and not the scoreboard; but many of the extra lemmas are not cited later, which is why the main measure moves less. Targets were the same everywhere (21 to 22 of 27: the set saturates). Replies cut off were fewer when labs were told to prove (18% against 27–34%), a lead to check.

**Harness:** every run was audited (payout ledger balances, spending equals the sum of action costs). Plan and comparisons were fixed on 2026-11-24 before any run started; the comparisons chart was added before any result was read.

## 4l. Deep set: traditional on Fermat's little theorem (one run, 2026-11-24 to 25)

[Result](../results/community/deep-fermat-trad-1/summary.md). **Setup:** traditional (public when a target is proved, α 1, m 0, m_bit 0, f 0), otherwise as section 4j: 4 DeepSeek V4.1 Flash labs, $2 a lab, up to 100 rounds, labs cannot stop. One run, on a different day from the OSO run: a first look, not a test (an exception to 5 runs per setup, by choice). With one target, nothing is public until P1 is proved, so each lab works alone.

**Result:** P1 was **not proved** in 100 rounds; the run spent $4.65. Labs proved 175 lemmas, 22 of them a second time (another lab had it privately), and no result built on another lab's work. 34 of the 95 hidden steps were reached (Lean, both matcher passes).

**Against the OSO run (section 4j), at the same money** (`scripts/deep-steps.ts`, $2 a run): traditional reached 27 hidden steps, deepest level 7; OSO reached 52, deepest level 8, and went on to prove P1 for $2.53. One run a side, different days: the direction is what sharing predicts, the size is not estimated. A shared-library run and fresh runs of both are going (deep-fermat-2).

**Harness:** 47% of this run's replies were cut off before an answer. (The OSO run predates logging of the stop reason, so its 43% in section 4j was counted from empty replies.)

## 4m. Deep set: traditional, shared library and OSO side by side (one run each, 2026-11-25)

[Result](../results/community/deep-fermat-2/summary.md). **Setups:** traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0), shared library (public at once · α 1 · m 0 · m_bit 0 · f 0), OSO (public at once · α 0.2 · m 0 · m_bit 0 · f 0). Otherwise as sections 4j and 4l: 4 DeepSeek V4.1 Flash labs, $2 a lab, up to 100 rounds, labs cannot stop. One run each, started together: a first look, not a test (by choice). In the two sharing setups every lemma is public at once by the rules, so labs did not choose to share.

**Result:** no setup proved P1 in 100 rounds.

| | Traditional | Shared library | OSO α 0.2 |
| --- | --- | --- | --- |
| Hidden steps reached by $2 a run (of 95) | 34 | 51 | 38 |
| Deepest level by $2 | 7 | 8 | 7 |
| Hidden steps reached by the end | 38 | 60 | 53 |
| Lemmas accepted | 190 | 119 | 86 |
| Built on another lab's work | 0 | 94 | 68 |
| Spent | $4.30 | $5.56 | $5.85 |
| Replies cut off | 41% | 57% | 60% |

**Why OSO fell behind the shared library here (looked at after the run):** Lean rejected about as many proofs in each setup (161, 180, 166); the gap is turns where every reply ran out of length with no answer (48, 91, 137; 21%, 32% and 46% of the money). In round 28 an OSO lab proved that Fermat follows from (1+a)^p ≡ 1 + a^p mod p. After round 33 every OSO turn opened on that last step (shared 57%, traditional 16%), which needs p | C(p,k), the bottleneck of section 4j; labs tried to plan the rest of the proof in one reply and ran out of length. OSO labs did not talk about earnings more (they mentioned credit less than shared labs). So sharing took OSO to the hard step sooner, and then all four labs stalled on it together; the shared library never had the shortcut and spread over more, smaller steps.

**Traditional proves the most lemmas and gets the least far,** as in section 4l: 27 of its lemmas re-prove a hidden step another lab had already proved privately (shared 1, OSO 0).

**With the earlier runs** (hidden steps by $2 a run; different days, not pooled): traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0) 27 and 34, OSO 52 and 38, shared library (public at once · α 1 · m 0 · m_bit 0 · f 0) 51. Sharing at once got further than traditional in all four pairs; whether flow-back adds anything over plain sharing is open.

## 4n. QR set: test run (one cheap run, 2026-11-25)

[Result](../results/community/qr-smoke-1/summary.md). A test of the new QR set before any paid comparison, not a result.

- **The QR set:** quadratic reciprocity, from scratch, on the deep set's own numbers. One posted target (Q1, depth 17). The hidden proof has 206 steps: 88 of the deep set's lemmas and 118 new ones (remainders, products, Wilson, Euler's criterion, Gauss's lemma, Eisenstein's count). Fermat: 95 steps, depth 11. The hidden proof and step map stay out of git until the QR runs end.
- **Setup:** OSO α 0.2 (public at once, α 0.2, m 0, m_bit 0, f 0), 4 DeepSeek V4.1 Flash labs, $0.25 each, 20 rounds, labs could not stop.
- **What happened:** the 20 rounds ran out first, at $0.18 spent. 80 turns: 62 lemmas accepted, 18 failed. 44 lemmas built on another lab's; 11 proved twice. **34 of the 206 hidden steps reached, the deepest at level 10.** Q1 not proved, as expected.
- **Checks:** the checker accepted the labs' proofs on the QR definitions; the step matcher found hidden steps; the live snapshot builds (206-step map, Q1 at depth 17). Not pushed to the Live page, since it is a test.

## 4o. Replay test: one small lemma a turn, and showing failures (2026-11-26)

Why: in the Fermat OSO run (4m), 46% of the money went on turns with no answer, mostly replies cut off while thinking. Run with `scripts/replay-turn.ts`, $3.20; data in the run folder (not in git, like all transcripts).

- **Design:** the OSO α 0.2 (public at once · α 0.2 · m 0 · m_bit 0 · f 0) run of deep-fermat-2, rebuilt as it stood at rounds 40, 55 and 70. Each lab retakes its turn 30 times per round under each prompt (90 turns a prompt): *as run*; *small* (asks for one small lemma a turn); *small + failures* (also shows the last 20 failed tries and why). Lean checks every reply, as in a run.

| Prompt | Lemmas accepted a turn (95% range) | Turns with an answer | Replies cut off | Money | Lemmas per dollar |
| --- | --- | --- | --- | --- | --- |
| As run | 0.11 (0.05–0.18) | 49 of 90 | 186 of 267 (70%) | $1.48 | 7 |
| Small | 0.31 (0.22–0.41) | 84 of 90 | 99 of 247 (40%) | $1.06 | 26 |
| Small + failures | 0.36 (0.26–0.45) | 90 of 90 | 32 of 236 (14%) | $0.66 | 49 |

- **Differences, lemmas accepted a turn:** small − as run +0.20 (range +0.08 to +0.32); small + failures − as run +0.24 (+0.13 to +0.36); small + failures − small +0.04 (−0.09 to +0.18).
- **Reading:** both changes help clearly against the prompt as run, at lower cost. Showing failures adds little more in lemmas but halves the money a turn again. At round 70 (the hard last step) the gains shrink: 1, 5 and 7 lemmas accepted of 30.
- **Limits:** one run, three moments; turns at one moment share the same state, so the ranges are too narrow if anything. "Accepted" counts lemmas Lean passed, not hidden steps reached or targets proved. Small lemmas may also be easier and less useful.
- **Decision this informs:** turn on `smallSteps` and `showFailures` for the QR runs, for every setup alike.

## 4p. QR set: traditional, shared library and OSO side by side (one run each, 2026-11-26)

[Result](../results/community/qr-1/summary.md). The next step in difficulty after Fermat (4m): quadratic reciprocity from scratch, 206 hidden steps, 17 levels deep.

- **Setup:** traditional (public when a target is proved, α 1, m 0, m_bit 0, f 0), shared library (public at once, α 1, m 0, m_bit 0, f 0) and OSO (public at once, α 0.2, m 0, m_bit 0, f 0). 4 DeepSeek V4.1 Flash labs, $2 each, 100 rounds, labs could not stop. Prompt fix on for all (one small lemma a turn; the last 20 failed tries shown; section 4o). One run each, as agreed: a first look, no ranges.
- **Main measure, hidden steps reached (of 206):** traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0) 56, shared library (public at once · α 1 · m 0 · m_bit 0 · f 0) 69, OSO α 0.2 (public at once · α 0.2 · m 0 · m_bit 0 · f 0) 70. The budget was $2 a lab ($8 a run), but no run spent even $2 before the 100 rounds ran out, so these are counts at 100 rounds, not at equal money.
- **Deepest level:** 10 of 17 in all three. Q1 not proved in any.
- **Where they stopped:** most steps reached are the deep set's basics and the congruence stage (S1). A handful reach products (S2) and single pieces of Gauss's lemma and the parity facts (S4, S5); almost none of Wilson's theorem or Euler's criterion (S3).
- **Money:** $1.16, $1.24 and $1.02 spent of $8 a run; the 100 rounds ran out first. Cheap turns are the prompt fix at work (4o), so more rounds, not more money, would go further.
- **Work:** lemmas accepted 351, 306, 313; built on another lab's 0, 277, 265; proved twice 52, 32, 43.
- **Reading:** a lead to test, not a result: sharing got further than working alone (+13, +14 steps), as on Fermat, and OSO's flow-back added nothing on top of sharing (+1). Sharing was forced in both the shared library and OSO, so this run does not test whether flow-back makes labs *choose* to share; that is the labs-choose test (qr-choose-1). Fewer than 2 runs a side, so none of these gaps has a range.
- **Limits:** the prompt fix shows each lab recent failed tries, but traditional labs see only their own, while shared and OSO labs see everyone's. That fits each setup's rules, but part of the sharing gap may come from shared failures, not shared lemmas.
- **Next:** the same three setups with many more rounds (money was not the limit), and then 5 runs a setup if a gap remains.

## 4q. QR set: labs choose what to publish, α 1 vs α 0.2 (one run each, 2026-11-27)

[Result](../results/community/qr-choose-1/summary.md). Follows 4p, where sharing was forced: here each lab chooses, for every lemma, whether to publish it at once or keep it.

- **Setup:** labs choose (public at once only if the lab says so), knowledge reward off (nothing pays for publishing), α 1 against α 0.2, m 0, m_bit 0, f 0. 4 DeepSeek V4.1 Flash labs, $2 each, 300 rounds, labs could not stop. Prompt fix on (4o).
- **Main measure, share of lemmas published at once:** α 1 96% (36 of 1,021 kept back, 10 of those published later); α 0.2 100% (1 of 930). Difference +3 points (+4 in lean-big-1, range −3 to +12). Replies with no PUBLISH line left out: 11 and 24.
- **Hidden steps reached (of 206):** by $2 a run, α 1 78, α 0.2 76; by $6.70 a run, 94 and 81. Deepest level 10 of 17 in both; Q1 not proved.
- **Money:** $6.78 and $7.94 of $8 a run.
- **Reading:** labs share almost everything even when nothing rewards it and they keep all the credit. On these models sharing is the default, so flow-back has little left to change; lean-big-1 found the same on the main set. The step gap at $6.70 (+13 for α 1) cannot come from sharing, which was nearly equal; one run each, so it has no range.
- **Limits:** one run each. The labs are one model, trained to be helpful, told the rules; people or models that guard their work may act differently. The prompt names publishing as a choice, which may itself push toward yes.
- **Next:** testing whether flow-back makes labs share needs labs that sometimes keep work back, e.g. a cost to publishing or a reward for being first to a target.

## 4r. Replay test: library search (2026-11-27)

Why: on QR, shared and OSO labs read the whole library every turn (about 800 lemmas, 50,000 tokens by round 200) and think longer over it, so a turn cost about twice a traditional one. Run with `scripts/replay-turn.ts`, $0.27; data in the run folder (not in git).

- **Design:** the α 0.2 run of qr-choose-1 (930 lemmas), rebuilt at rounds 200 and 280; 10 turns a round under each prompt (20 a prompt). *As run* (small lemmas and failures shown, whole library); *search* (the same, but only the newest 60 lemmas shown; labs ask for others with `ACTION: search <words>`, matched in code, up to 3 a turn).

| Prompt | Cost a turn | Lemmas accepted | Replies cut off | Lemmas per dollar |
| --- | --- | --- | --- | --- |
| Whole library | $0.0093 | 15 of 20 | 11 of 35 | 81 |
| Newest 60 + search | $0.0043 | 12 of 20 | 1 of 90 | 140 |

- **Reading:** search halves the cost of a turn and nearly ends replies cut off; labs used it about 3 times a turn. Lemmas accepted a turn may be a little lower (0.60 against 0.75); 20 turns a prompt is too few to say.
- **Limits:** one run, two moments, 20 turns a prompt: no ranges. Word matching only.
- **Decision this informs:** from 2026-11-27 every setup shows the newest 60 lemmas it can see and has search (`--library-search 60`, the default), so a turn's prompt is about the same size in every setup.

## 4s. QR set: qr-1 carried on to 600 rounds (one run each, stopped 2026-11-27)

**Disclaimer: not a fair comparison.** The cost of a turn differed between setups. Shared and OSO labs saw the whole library in every prompt (about 800 lemmas by round 200) and paid about twice as much a turn as traditional labs, which see only their own (4r). At the same money, traditional got about twice the turns. Stopped on 2026-11-27 (traditional at round 464, $6.91; shared and OSO had spent their $8) and replaced by qr-2, where every setup sees the newest 60 lemmas and searches the rest.

- **Setup:** qr-1 (4p) carried on with `--continue` from round 101: traditional, shared library and OSO (public at once, α 0.2, m 0, m_bit 0, f 0); 4 DeepSeek V4.1 Flash labs, $2 each; labs could not stop; small lemmas and failures shown.
- **Hidden steps reached by $6.80 a run (of 206):** traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0) 96, shared library (public at once · α 1 · m 0 · m_bit 0 · f 0) 81, OSO α 0.2 (public at once · α 0.2 · m 0 · m_bit 0 · f 0) 78. Deepest level 10 of 17 in all three; Q1 not proved.
- **Repeated work:** 72 of traditional's 96 steps were reached by two or more of its labs (shared 4, OSO 3). Unique lemmas (same statement or a rewording of steps already reached left out): 1,251, 833, 879.
- **Cost a turn:** traditional $0.0034, shared $0.0068, OSO $0.0065 at the reference price. OpenRouter charged about 1.6 times the reference price.
- **Reading:** under these prompts, reading the whole shared library cost more than the repeated work it saved. That is a fault of the prompt, not of sharing; qr-2 tests the setups with prompts of the same size.

## 4t. QR set: qr-2, first fair-prompt run (stopped 2026-11-27)

**Disclaimer: stopped early, not a result.** Every setup saw the newest 60 lemmas and searched the rest (4r), at $1 a lab on Baidu. Turn costs were now equal ($0.0019–0.0022), but a new flaw showed: shared and OSO labs often re-proved lemmas already in the library that were not among the 60 shown, and Lean refused each as a duplicate, which ended the turn. Duplicates ended 94 of 383 shared turns and 104 of 396 OSO turns, against 18 of 363 for working alone. Stopped at about round 90 ($2.18 at the reference price). Replaced by qr-3: a duplicate tells the lab the name and lets it try again in the same turn (up to 2 times, no repair used), and half the lemmas shown are those related to the lab's last tries.

## 4u. QR set: qr-3, second fair-prompt run (stopped 2026-11-27)

**Disclaimer: stopped early, not a result.** As qr-2 (4t), with two fixes: a lemma already in the library told the lab its name and let it try again in the same turn, and half the 60 lemmas shown were those related to the lab's last tries. Duplicates no longer ended turns (3 of 60 by round 30). But every search and every retry after a duplicate was paid from the lab's own money, and shared and OSO labs did both far more often: about 4 replies a turn against 2.2 for working alone, so their turns cost about a quarter more ($0.0023–0.0025 against $0.0019). Stopped at about round 85 ($0.70–0.81 of $4 a run).

- **Hidden steps by then:** traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0) 58, shared library (public at once · α 1 · m 0 · m_bit 0 · f 0) 54, OSO α 0.2 (public at once · α 0.2 · m 0 · m_bit 0 · f 0) 48. 30 of traditional's steps were reached by two or more of its labs (shared 5, OSO 11).
- **What changed after it:** free coordination (`--free-coordination`, on by default). Searches and the reply after a duplicate are paid by us, not the lab, and recorded apart (coordCost). A lab's money buys only its own tries and its fixes after Lean's errors, the same in every setup. The Live page then shows work spent on the money axis and what coordination cost each setup.

## 4v. QR set: qr-4, fair prompts and free searches (one run each, stopped 2026-11-29)

**Disclaimer: stopped by hand, and not a test of OSO.** The only reward on was the bounty for the one target (Q1); the knowledge reward was off. No lab proved Q1, so no lab earned anything and nothing flowed back: to its labs, OSO α 0.2 (public at once · α 0.2 · m 0 · m_bit 0 · f 0) was the shared library (public at once · α 1 · m 0 · m_bit 0 · f 0). The runs were stopped on 2026-11-29 at about three quarters of the money, at the same time of day and so at different rounds: traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0) 408, shared library 324, OSO 390.

- **Setup:** traditional, shared library and OSO (public at once, α 0.2, m 0, m_bit 0, f 0); 4 DeepSeek V4.1 Flash labs, $1 each, up to 600 rounds, Baidu; every setup saw 60 lemmas and searched the rest; a search reply was paid by us (coordination), every reply that tried a proof by the lab (work).
- **Work spent when stopped:** traditional $2.83, shared $3.07, OSO $3.22. The counts below are at $2.80 of work a run, the same in each.
- **Hidden steps one lemma gives (of 206):**

| work spent a run | traditional (four labs between them) | shared library | OSO α 0.2 |
| --- | --- | --- | --- |
| $1.00 | 55 | 46 | 43 |
| $2.00 | 58 | 51 | 47 |
| $2.80 | 59 | 54 | 52 |

- **What one lab can use:** a shared or OSO lab can cite every step its setup reached (54, 52). A traditional lab can cite only its own: 38, 37, 38 and 46 (mean 40). 46 of traditional's 59 steps were reached by two or more of its labs (shared 23, OSO 14).
- **Steps from several lemmas together** (counted apart, at the stop): traditional 10, shared 9, OSO 15. This count is rough: only lemmas close together in the library are tried together, which misses more in a pooled library.
- **Not a wall at level 10:** the deepest step reached was at level 10 of 17 in all three, but 44, 44 and 43 steps had everything under them proved and were not done. Level is not difficulty; the earlier reading that the setups stall at level 10 was wrong.
- **Turns and cost:** a turn of work cost $0.0017 (traditional), $0.0024 (shared), $0.0021 (OSO). Lemmas accepted by $2.80: 1,127, 655, 732 (traditional's include the same lemma from several labs). Coordination on top of work: $1.50, $2.03, $1.70 (53%, 66%, 53%), because the whole search reply was free, thinking included.
- **Reading:** on the union count traditional was ahead at every point, by 5 to 12 steps; against what one traditional lab holds, sharing was ahead by 6 to 17. One run each, a measure not fixed in advance, and no reward acting: neither is a result.
- **Limits:** the Mac slept about 11 hours on the night of 2026-11-28, the same for all three. The step matcher changed during the run; the counts here are from one re-match of the finished logs with the final code.
- **What changed after it:** only the search line of a search reply is free (`--free-search-tokens 100`); thinking in it is the lab's. The QR set with milestones (`--problems qrm`) posts steps of the proof as targets, so bounties are paid within a run's money. First test: `test-qrm-earnings`.

## 4w. Coding, first run: plumbing test (one run each, 2026-11-30)

[Summary](../results/community/code-tiny-haiku-1/summary.md). **A test of the harness on a second subject, not a comparison.**

- **Setup:** labs write Python functions instead of Lean proofs (`--domain code --problems tiny`): a small expression language, 12 functions, 4 posted as targets and checked by hidden tests; a helper counts when the examples in its own docstring hold. Code runs in a macOS sandbox. Traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0), shared library (public at once · α 1 · m 0 · m_bit 0 · f 0) and OSO α 0.2 (public at once · α 0.2 · m 0 · m_bit 0 · f 0); 4 Claude Haiku labs, $0.50 each, up to 15 rounds.
- **Result:** every setup solved all 4 targets by round 3, for about $0.01 of work. No lab wrote a helper: each wrote the targets straight out, and the later turns re-solved targets already done (8 duplicate solves a setup).
- **Reading:** the plumbing works (sandbox, hidden tests, money, summary, Live page). The set is far too easy to tell setups apart.
- **Next:** a coding set whose targets are too big for one turn, so labs need helpers and sharing can matter; then 5 runs per setup.

## 4x. QR with milestones, Claude Haiku labs, five runs each (2026-12-01 to 02)

[Summary](../results/community/test-qrm2-haiku-3/summary.md). **Not a test of OSO: the labs ignored its rule.** With the knowledge reward off, the OSO prompt differs from the shared library's by one sentence (the bounty rule). In about 2,500 turns a setup no lab mentioned bounties, earnings or flow-back, so OSO behaved as the shared library (public at once · α 1 · m 0 · m_bit 0 · f 0).

- **Setup:** quadratic reciprocity with ten milestones posted as targets plus Q1 (`--problems qrm2`, 11 targets); traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0), shared library and OSO (public at once, α 0.2, m 0, m_bit 0, f 0); 4 Claude Haiku labs through Claude Code, $1 of work each (list price), up to 300 rounds; 5 runs per setup, all 15 at once. $60.07 at list price.
- **Targets proved (of 11, mean over 5 runs):** shared library 7.0 (7 in every run), traditional 5.0 (sd 1.9), OSO 4.2 (sd 2.2). OSO minus shared −2.8 (95% range −5.5 to −0.1). The range is too narrow: shared sat at the ceiling (no run in any setup proved M8), so its spread is zero.
- **One milestone decided each run.** Once M3 (Euclid's lemma) was proved, M6 and M4 followed within 1–3 rounds and M7 soon after; runs with M3 reached 6–7, runs without stayed at 2–3. M3 proved: shared 5 of 5 (rounds 29–46), traditional 3 of 5 (32, 179, 202), OSO 2 of 5 (158, 160). With 10 runs, a 5-of-5 vs 2-of-5 split happens by chance about 1 time in 6–12.
- **What made M3 come early:** the helper `dvd_add_right` (if a divides b and b + c, it divides c). Shared libraries had it by round 14–28 in 4 of 5 runs, M3 a few rounds later; OSO got it at round 143 or 178, or never. Some runs fixed on one other target first: OSO run 3 tried M2 106 times and M3 3 times; shared run 1 tried M8 174 times, but after M3.
- **Not a matter of lemma choice:** OSO's early lemmas were no more basic than shared's (mean level 3.35 vs 3.21 on the hidden map, rounds 1–60).
- **Turns lost:** 5,405 turns hit the Claude Code 5-hour usage limit, in one window, all setups alike (341–383 a run). They cost $0.86 in all; every lab still spent its full $1, ending at round 216–278 of 300. Lost time, not work.
- **Reading:** no evidence about flow-back either way; the gap is consistent with chance in which runs reached M3.
- **What changes next:** flow-back must be felt by the labs (knowledge reward on, or each lab shown its earnings each turn), and milestones should add up more gradually so runs do not end at either 3 or 7.

## 4y. Coding with a size limit, lang set: a rule missing from the posted text (one run each, 2026-12-02 to 03)

[Summary](../results/community/code-lang-haiku-1/summary.md). **Not a comparison of the setups: one target could not be passed from what the labs were shown.**

- **Setup:** the lang set (a small programming language, 48 functions of at most 200 code tokens, 6 targets), traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0), shared library (public at once · α 1 · m 0 · m_bit 0 · f 0) and OSO α 0.2 (public at once · α 0.2 · m 0 · m_bit 0 · f 0); 4 Claude Haiku labs through Claude Code, $1 of work each at list price, up to 300 rounds, all three at once. $12.04 at list price.
- **Result:** every setup solved T1 (tokenize) and T2 (parse_expression) by round 12 and nothing after. Money ran out at round 80 (traditional), 83 (shared) and 69 (OSO).
- **Why:** the reference accepts `else if`, and 13 of T3's 191 hidden tests use it, but only two hidden helpers' descriptions said so; the definitions showed `if (EXPR) { ... } else { ... }` alone. T3 was tried 117, 244 and 152 times. The best try in every setup failed the same 12 hidden tests. T4 to T6 are built on T3, so they were out of reach too.
- **The earlier calibration hid this:** the one-lab run that solved 3 of 6 (test-lang-haiku-cal2) passed T3 at round 70 because that lab guessed the rule from a failing example. So "one lab solves 3 of 6" measured a guess, not difficulty.
- **Helpers accepted:** traditional 134, shared 57, OSO 84; built on another lab's function: 14, 29, 57. With the targets blocked, these counts say how labs spent turns, not which setup works better.
- **Flow-back:** no lab mentioned bounties, flow-back or credit in any setup (one use of "earn", in traditional), as in 4x.
- **Two more rules were missing, found afterwards:** an agent given only the posted text (with `else if` added) passed every hidden test of T1 to T4 but failed 1 of T5's 205 (the limit of 10,000 steps was written only in a hidden helper) and 36 of T6's 159 (so were the optimiser's rules). So T5 and T6 were not passable either.
- **What changed:** the lang text now states all three rules; a second agent, again given only the posted text, passes all 1,070 hidden tests of the six targets. Every coding set is now checked this way before it is run (the db set passed all 2,944 before any run).
- **On the corrected text the set is too easy** (test-lang-haiku-cal3, one Haiku lab, $1): all 6 targets in 48 turns for $0.53 of work, with 30 helpers; 11 of its 12 failed turns were functions over the size limit. One lab needs nobody, so lang cannot separate the setups. The db set can: one Haiku lab with $1 solved 2 of its 16 targets (test-db-haiku-cal).
- **Reading:** nothing about the setups. The next coding comparison should be on db, with more than $1 a lab.

## 4z. Coding, db set: first look (one run each, 2026-12-03)

[Summary](../results/community/code-db-haiku-1/summary.md). **A first look, not a comparison: one run each, and the measure fixed in advance hit its ceiling.**

- **Setup:** the db set (a small SQL database, 98 functions of at most 200 code tokens, 16 targets), traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0), shared library (public at once · α 1 · m 0 · m_bit 0 · f 0) and OSO α 0.2 (public at once · α 0.2 · m 0 · m_bit 0 · f 0); 4 Claude Haiku labs through Claude Code, $3 of work each at list price, up to 300 rounds, all three at once. A run ends when every target is solved.
- **Measure fixed before the run: targets solved, of 16.** Every setup solved all 16, so it says nothing.
- **Work to solve all 16 (looked at afterwards):** traditional $2.58 in 56 rounds (224 turns), shared library $1.86 in 40 rounds (160 turns), OSO α 0.2 $1.84 in 41 rounds (164 turns). Sharing at once finished for about 28% less work than traditional; OSO and the shared library were the same.
- **Where traditional's extra work went:** helpers. Its labs had 180 helpers accepted against 104 and 110, because each lab wrote its own until a target was solved. Built on another lab's function: 58, 82, 80.
- **Targets solved again after they were done:** 8, 21 and 29. With everything public, labs still re-solved finished targets; that is wasted work in the sharing setups too.
- **The one-lab calibration misled:** one lab with $1 solved 2 of 16 (test-db-haiku-cal), yet four labs finished everything for $0.46 to $0.65 a lab. That lab lost 30 of 53 turns to the size limit; here 9 to 18 of 160 to 224 turns failed. One lab, one run: it was a poor guide.
- **Flow-back:** no lab mentioned bounties, flow-back, credit or earning in any setup. OSO ran as the shared library, as in 4x and 4y.
- **Reading:** a lead that sharing at once saves work on a coding project, and nothing about flow-back. One run each.
- **Next:** code-db-haiku-2, five runs per setup, with the work spent when the 16th target is solved as the measure fixed in advance.

## 4aa. QR with 13 milestones, money follows earnings (five runs each, 2026-12-02 to 03)

[Summary](../results/community/qrm3-follow-1/summary.md). **Not a clean test of flow-back: the funding rule starved the labs.** A round's money was less than one reply for a lab with no recent earnings, so most turns were one try with no second try.

- **Setup:** quadratic reciprocity with 13 milestones posted as targets plus Q1 (`--problems qrm3`, 14 targets). Two setups, both with money following earnings: shared library (public at once, α 1, m 0, m_bit 0, f 0.5) and OSO (public at once, α 0.2, m 0, m_bit 0, f 0.5). Knowledge reward off, stuck note on. 4 Claude Haiku labs through Claude Code, $4 of work a run at list price, 300 rounds; 5 runs per setup, 10 in all, two repeats at a time. $39.51 at list price. No usage-limit errors; every run reached round 300.
- **Measure fixed in advance, targets proved of 14:** shared library 3.8 (runs: 3, 4, 6, 3, 3; 95% range 2.2 to 5.4), OSO 3.0 (3 in every run). OSO minus shared −0.8 (95% range −2.4 to +0.8). The range is too narrow: OSO's score never moved, so its spread is zero.
- **No split on one milestone, but a floor.** All 10 runs proved the same three targets by round 26, for $0.10 to $0.32 of work: M1 (`dvd_add_right`), M2 (`modEq_zero_iff_dvd`) and M7 (`modEq_mul`). Eight runs proved nothing after that. Shared run 2 added M3 (`add_one_pow`, round 123); shared run 3 added M3, M4 (`prime_dvd_of_lt`) and M5 (Euclid's lemma, round 182). The aim that the median run proves about half the targets was missed: the median was 3 of 14.
- **Why so little: the money came in too thin.** The funder released $4 over 300 rounds, $0.013 a round for all labs: half split equally ($0.0017 a lab), half by recent earnings. A reply cost about $0.002. A lab with no recent earnings could pay for one try a turn; when Lean refused the proof, its money was gone and it got no second try (normally up to two). Turns that ended this way: 54% under the shared library, 60% under OSO.
- **Where the money went differs by setup, and that is the likely cause of the gap.** Under the shared library the prover keeps a bounty, so the lab that proved the first targets got $2.44 to $2.47 of the $4 and the other three $0.51 to $0.54 each. The rich lab lost 4% of its turns to an empty purse, the others 76%, and the rich lab proved every later target (M3 twice, M4, M5). Under OSO 80% of a bounty flows back to the lemmas used, so earnings reached 3 or 4 labs in every run and money was spread: $1.23 to $1.84 for the best-paid lab, $0.51 to $1.26 for the others. Even the best-paid lab lost 34% of its turns, the others 69%. No OSO lab had enough to work a hard target through.
- **Secondary measures.** Euclid's lemma: proved in 1 of 5 shared runs (at $2.37 of work), in none under OSO. Lemmas a later proof cites: shared 79.0 a run, OSO 56.6; OSO minus shared −22.4 (95% range −42.6 to −2.2).
- **Looked at afterwards:** OSO's labs had more lemmas accepted as trivial (176 a run against 88) and proved fewer lemmas twice (52 against 94).
- **Did labs notice the money?** Yes, mostly to say they had none ("I have no budget left ($0.000)"). In 6 to 49 turns a run a lab took no action for that reason. Bounties were named in 14 of about 18,400 replies; flow-back or credit in none.
- **Against 4x:** there each lab had a fixed $1 from the start, and the shared library proved Euclid's lemma in 5 of 5 runs. Here 1 run of 10 did, though two steps toward it were posted as targets. The sets differ and 4x had no stuck note, so this is a lead: releasing money this thinly cost more than anything the setups differ in.
- **The check before the run missed it.** test-qrm3-follow-check passed every rule set for it (a bounty by round 5, flow-back reaching all four OSO labs, different spreads of money), but 30 to 36% of its turns already ended with no second try. That was not one of the rules.
- **Reading:** nothing about flow-back as such. A lead about funding: when money follows earnings and is released a little each round, one lab holding most of it got further than four labs sharing it, because only that lab could afford to retry.
- **What changes next:** a round's equal share must pay for a whole turn with its retries (fewer, larger rounds, or let a turn that has started finish), with the share of turns cut short as a rule in the check run. Then repeat, 5 runs per setup.
- **The fix, and its checks (2026-12-03):** a lab funded round by round now finishes a turn it has started, with its searches and retries. It pays for every reply and waits until the money released to it covers what it owes; total money is unchanged. Checks, one run per setup of traditional, shared library, OSO α 0.8 and OSO α 0.2 (all f 0.5), 4 labs, $0.18 a lab, 60 rounds: [Claude Haiku labs](../results/community/test-qrm3-finish-turn-haiku/summary.md): no turn cut short, all 283 refused first tries got another try (189 then accepted), each setup took 135 to 176 of 240 possible turns because labs that owed waited, the best-paid lab got $0.28 to $0.43 of $0.72, no lab ended more than $0.011 over, audits balance; targets proved 4, 3, 4, 3 of 14 (not a comparison). [GPT-6 Luna labs through Codex](../results/community/test-qrm3-finish-turn-codex/summary.md): no cutoffs in 960 turns, but no target proved, so nothing was earned and money was rarely tight: a weak test.
- **Calibration of a stronger model (2026-12-03):** [one GPT-6.2 Sol lab](../results/community/test-qrm3-sol-cal/summary.md), through the Codex login, alone with $2 of listed work: all 13 milestones in its first 13 turns for $1.46, only Q1 left. Too strong for this set: the milestones cannot separate setups for such labs. Haiku labs prove 3 or 4 of the 14.
- **The same model on the whole theorem (2026-12-03):** [one GPT-6.2 Sol lab on full quadratic reciprocity](../results/community/test-qr-sol-cal/summary.md), only the final theorem posted, $5 of listed work: 14 lemmas in its first 14 turns for $1.44 (up to Euler's criterion and the count in Gauss's lemma), then 23 failed turns, $3.57, on one step, the lattice-point count. It never tried the theorem. So full quadratic reciprocity is beyond one such lab at this money and can serve as the test bed for labs of this strength. One run.

## 4ab. Coding, db set, five runs each: cut short by the usage limit (2026-12-03)

[Summary](../results/community/code-db-haiku-2/summary.md). **The planned measure was not obtained.**

- **Setup:** as 4z, five runs per setup, all 15 at once. Measure fixed before the runs: the work a setup has spent when its 16th target is solved.
- **What happened:** 53 minutes in, every run hit the Claude subscription's 5-hour usage limit. Each later turn was an error that cost nothing but used up a round, so the runs ended at round 300 with none finished. Real turns per run: 86 to 156. Work per run: $1.18 to $1.95 of $12. The first look (4z) had used part of the same 5-hour window.
- **Looked at afterwards, at the same $1.20 of work a run:** targets solved of 16: traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0) 7.8 (7, 7, 8, 8, 9), shared library (public at once · α 1 · m 0 · m_bit 0 · f 0) 7.4 (10, 6, 9, 3, 9), OSO α 0.2 (public at once · α 0.2 · m 0 · m_bit 0 · f 0) 8.0 (9, 8, 9, 6, 8). Shared minus traditional −0.4 (95% range −4.1 to +3.3); OSO minus shared +0.6 (−3.0 to +4.2). One traditional run had spent only $1.18 and is counted where it stopped.
- **Reading:** no difference shown in the first third or so of the project. The first look's lead (sharing finishes for about 28% less work) is about the whole project and is neither confirmed nor contradicted. Shared runs varied most (3 to 10).
- **Flow-back:** no lab mentioned bounties, flow-back, credit or earning.
- **Harness change:** a usage-limit error now ends a run cleanly (as running out of credit does) instead of using up its rounds, and the run can be carried on with `--continue`.
- **Next:** carry these 15 runs on to the planned measure, a few at a time so they stay under the limit. About a third of a 5-hour window of the subscription is needed, so it waits for the user's word.

## 4ac. QR with 13 milestones, money follows earnings, repeat with whole turns (five runs each, 2026-12-03 to 04)

[Summary](../results/community/qrm3-follow-2/summary.md). **Traditional proved most, then the shared library, then OSO α 0.2.** This is the repeat of 4aa with its fault fixed; the traditional baseline was added two days later.

- **Setup:** as 4aa: `--problems qrm3`, 14 targets; shared library (public at once, α 1, m 0, m_bit 0, f 0.5) and OSO (public at once, α 0.2, m 0, m_bit 0, f 0.5); knowledge reward off, stuck note on; 4 Claude Haiku labs, $4 of work a run at list price, 300 rounds; 5 runs per setup, 10 in all, two repeats at a time. $40.11 at list price. The one change: a lab finishes a turn it has started, retries included, and waits until it has paid for it.
- **The run was clean.** No turn was cut short by round funding (54 to 60% were in 4aa); every run ended $0.01 over its $4, the last turns the labs were let finish; all 3,545 refused first tries got another try; no provider or usage-limit errors; every run reached round 298 to 300; all ten payout audits balance. Labs that owed waited: they took 2,687 turns under the shared library and 3,020 under OSO, of 6,000 possible.
- **Measure fixed in advance, targets proved of 14:** shared library (public at once · α 1 · m 0 · m_bit 0 · f 0.5) 6.4 (runs: 6, 9, 4, 7, 6; 95% range 4.1 to 8.7), OSO 3.8 (3, 4, 5, 3, 4; 2.8 to 4.8). OSO minus shared −2.6 (95% range −5.1 to −0.1). No setup had the same score in every run.
- **The gap goes with one milestone.** Euclid's lemma (M5): proved in 4 of 5 shared runs (rounds 63, 99, 102, 107) and 1 of 5 OSO runs (round 249). A run with it reached 5 to 9 targets, a run without it 3 or 4; the lemma itself accounts for 0.6 of the 2.6 targets, and these runs do not show that reaching it caused the rest. With 10 runs, a 4-of-5 against 1-of-5 split happens by chance about 1 time in 5, so the size of the gap rests on few events even though the range excludes zero.
- **Where the money went.** Under the shared library the best-paid lab got $1.49 to $2.46 of the $4, and in 3 of the 4 runs that proved Euclid's lemma it was that lab that proved it (in the fourth, a lab with $1.45, a close second). Under OSO earnings reached all four labs and the best-paid lab got $1.15 to $1.67. This is the lead from 4aa, now without the fault: money following earnings gathers in one lab when the prover keeps the bounty, and that lab gets further than four labs with the money spread.
- **Secondary:** lemmas proved 236 a run (shared) and 252 (OSO); lemmas proved twice 91 and 172; built on another lab 124 and 117 (summary table).
- **Did labs act on the rule?** Not visibly: bounties were named in 9 of about 17,500 replies, flow-back or credit in none. The money acted on them all the same, through how many turns each lab could pay for.
- **Reading:** evidence against flow-back when it is combined with money following earnings (f 0.5), on these targets with Haiku labs. It is not a test of flow-back with fixed budgets, and with the knowledge reward off a lemma earns only through a target's bounty. The simulation's case for OSO with f > 0 assumes earnings mark the labs worth funding; here the lab that proves the first easy targets is funded, under either rule, and concentration helped.
- **Traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0.5) added (2026-12-05 to 06):** five runs of traditional with the same funding (public when a target is proved, α 1, m 0, m_bit 0, f 0.5), run two days after the others, $19.85 more; clean, like the others. **Traditional proved most: 10.2 targets (runs: 11, 6, 11, 11, 12).** Traditional minus shared +3.8 (95% range +0.1 to +7.5); traditional minus OSO +6.4 (+3.3 to +9.5).
- **Why working alone did best under this funding (looked at afterwards):** under every rule one lab ended with most of the money ($2.43 to $2.49 of the $4 under traditional), and under traditional that lab proved nearly all the targets itself (9.8 of 10.2 a run), like one well-funded lab working alone. Traditional labs spent 26% of their turns on targets; shared-library labs 9%, OSO labs 5%. The sharing setups lost 17% and 29% of their turns to lemmas already in the public library; traditional 3%. With fixed budgets (4ae) the shares on targets are close (15%, 13%, 13%) and the order of the setups is the other way round. So sharing does not hurt in itself: it is this funding rule together with sharing. Most of those lost turns are a fault in how the library is shown, see [section 5](#turns-lost-to-lemmas-already-in-the-library-looked-at-2026-12-06).
- **Next:** the fixed-budget runs (4ae) separate the two effects; why round-by-round funding turns sharing labs away from targets is open.

## 4ad. QR with stronger labs: four GPT-6.2 Sol labs prove the theorem under the shared library, not under OSO (one run each, 2026-12-04)

[Summary](../results/community/qrm3-sol-1b/summary.md) (the run from round 10; rounds 1 to 9 are [qrm3-sol-1](../results/community/qrm3-sol-1/summary.md)). The OSO run's last rounds are [qrm3-sol-1d](../results/community/qrm3-sol-1d/summary.md). **A first look, not a comparison: one run each.**

- **Why this run:** one GPT-6.2 Sol lab proves the 13 milestones alone for $1.46 (test-qrm3-sol-cal) but not the theorem for $5: it stuck for 23 turns on the lattice-point count (test-qr-sol-cal). So the theorem is the part one lab cannot do.
- **Setup:** `--problems qrm3` (13 milestones and the theorem Q1, 14 targets); shared library (public at once, α 1, m 0, m_bit 0, f 0) and OSO (public at once, α 0.2, m 0, m_bit 0, f 0); 4 GPT-6.2 Sol labs through the Codex login, $5 of work each at list price, up to 100 rounds; one run per setup, both at once.
- **Interruptions:** the Codex login's usage limit stopped both runs at round 9, 25 minutes in, and the OSO run again at round 17. Each time the run was carried on with `--continue` after the reset. The first stop was recorded as "out of credit": the limit's message mentions credits (fixed, PR #94).
- **Shared library: the theorem was proved.** All 13 milestones by round 7 ($2.68 of work), the theorem in round 13; $6.03 of the $20 spent when the run ended. After the milestones each lab proved a different lemma a round for three rounds (12 lemmas, the lattice-point count among them), and three of the four labs then proved the theorem in the same round.
- **OSO α 0.2 (public at once · α 0.2 · m 0 · m_bit 0 · f 0): 13 of 14, the theorem not proved.** Milestones by round 8 ($3.23). It then also split the work, and from round 14 on nothing more was accepted: all 50 turns failed, on the theorem (11 tries) and on one step toward it, a permutation of folded residues, tried under many names by all four labs. It spent its whole $20 in 28 rounds. The usage limit stopped it at rounds 9, 17 and 23; each time it was carried on.
- **Looked at afterwards, repeated work:** labs often proved the same milestone in the same round: 17 of 32 target turns under the shared library and 19 of 37 under OSO re-proved a target another lab had just proved. With everything public at once, labs still cannot see what the others are doing within a round.
- **Reading:** four labs of this strength sharing results did what one could not for about the same money. The OSO run did not, for more than three times the money. One run a side: the two runs took different routes after the milestones, and the OSO run's route ran into a step nobody could close, as the single lab's did. That may be chance. It is a lead worth repeats, not evidence about flow-back.
- **Caveat on every Codex-lab run up to here** (this one, test-qrm3-sol-cal, test-qr-sol-cal, test-qrm3-finish-turn-codex): each lab call was also sent the user's own standing instructions file from the Codex home folder, and more of the CLI's tools were reachable than intended. It was the same in every setup, so it does not favour one, but the labs' prompts were not only ours. Fixed on 2026-12-04 (PR #97, #98).
- **Next:** repeats, with the cleaned-up Codex labs. The Codex login allows about 25 minutes of eight such labs per window, so five runs per setup need either a larger allowance or several days of windows.

## 4ae. QR with 13 milestones, fixed budgets (five runs each, 2026-12-04)

[Summary](../results/community/qrm3-fixed-1b/summary.md) (all ten runs; [qrm3-fixed-1](../results/community/qrm3-fixed-1/summary.md) is the run as the usage limit left it). **Sharing beat working alone; flow-back added nothing on top; all near a ceiling. Fixed budgets did far better than money following earnings.**

- **Why this run:** in 4ac the shared library beat OSO α 0.2 when half the money followed earnings, and the lead was that money gathering in one lab helped. Here every lab has a fixed $1 from the start, so money cannot gather.
- **Setup:** as 4ac but f 0: `--problems qrm3`, 14 targets; shared library (public at once, α 1, m 0, m_bit 0, f 0) and OSO (public at once, α 0.2, m 0, m_bit 0, f 0); knowledge reward off, stuck note on; 4 Claude Haiku labs, $1 of work each at list price, 300 rounds; 5 runs per setup, 10 in all, two repeats at a time. $40.05 at list price.
- **Interruption:** the Claude Code 5-hour limit stopped repeats 3 and 4 at rounds 95 to 113 and repeat 5 before it began. The run stopped cleanly (the change in 4ab) and was carried on with `--continue` after the reset; 1 to 4 turns a run were lost. Every run then spent its $4; all ten payout audits balance.
- **Traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0) added (2026-12-05):** the first ten runs had no traditional baseline. Five traditional runs (public when a target is proved, α 1, m 0, m_bit 0, f 0) were run a day later with the same settings, $20.03 more; no usage limit hit them. So the three setups were not run side by side.
- **Measure fixed in advance, targets proved of 14:** traditional 11.4 (runs: 11, 12, 11, 12, 11), shared library (public at once · α 1 · m 0 · m_bit 0 · f 0) 12.8 (13, 13, 12, 13, 13), OSO 12.2 (12, 13, 12, 12, 12). Shared minus traditional +1.4 (95% range +0.5 to +2.3); OSO minus traditional +0.8 (−0.1 to +1.7); OSO minus shared −0.6 (−1.4 to +0.2).
- **A handicap on the sharing setups, found afterwards:** they lost 13% and 9% of their turns to lemmas already in the library that they could not see (traditional 2%); see [section 5](#turns-lost-to-lemmas-already-in-the-library-looked-at-2026-12-06). The gain from sharing below is measured despite it.
- **Sharing against working alone:** traditional labs each built their own groundwork, 387 lemmas a run against 241 (shared) and 277 (OSO), with 101 lemmas proved twice against 61 and 41. They reached 12 targets in 2 of 5 runs (at $2.58 and $3.00 of work); every sharing run did, for $1.15 to $2.25. One milestone (M11) was missed in 3 of 5 traditional runs and in no sharing run; Wilson's theorem was proved in no traditional run.
- **A ceiling, and one milestone.** Every sharing run proved the same first 12 milestones, and no run of any setup proved the theorem (Q1). Between the two sharing setups the whole difference is Wilson's theorem (M13): 4 of 5 shared runs (at $2.00 to $2.37 of work) and 1 of 5 OSO runs ($2.96). A 4-of-5 against 1-of-5 split happens by chance about 1 time in 5. With every run at 12 or 13 the measure cannot separate the setups here.
- **Fixed budgets against money following earnings (the second question, across runs):** the shared library proved 12.8 targets with fixed budgets and 6.4 with f 0.5 (4ac): +6.4 (95% range +4.1 to +8.7). OSO: 12.2 against 3.8. Traditional: 11.4 against 10.2, hardly changed. Same labs, targets, money and harness; only how the money is handed out differs. Releasing money round by round, half of it by earnings, cost about half the targets under both sharing rules and little under traditional.
- **The lead from 4ac does not hold.** There, money gathered in one lab under the shared library and that lab got furthest, which suggested concentration helps. With equal fixed budgets both setups did much better than either did with money following earnings. The handicap in 4ac was the funding rule itself: a lab's money arrived a little each round, and labs took about half the turns they had rounds for.
- **Looked at afterwards, work to reach 12 targets:** shared library $1.35 (runs: 1.26, 1.51, 1.52, 1.15, 1.33), OSO $1.89 (2.25, 1.71, 2.08, 1.60, 1.80); OSO minus shared +$0.53 (95% range +$0.14 to +$0.92). Not fixed in advance; a lead that the shared library was quicker to the same milestones.
- **Secondary:** lemmas proved 241 a run (shared) and 277 (OSO); built on another lab 151 and 165; lemmas proved twice 61 and 41; targets proved twice 18 and 20 (summary table).
- **Reading:** with fixed budgets, sharing at once gets further than working alone (shared +1.4 targets, and the same milestones for about half the work). Flow-back adds nothing on top of sharing in targets proved; a lead that the shared library gets to the same place for less work than OSO. Money following earnings, as built here, hurts.
- **Next:** a measure that is not at its ceiling for Haiku labs with fixed budgets: work to reach 12 targets, fixed in advance, or harder targets between Wilson's theorem and the full theorem. And before any more runs with f above 0, look at why round-by-round release costs so much (waiting, or thin money early on).

## 4af. Coding, sql set (small size of the big software test): first look (one run each, 2026-12-09)

Summaries: [calibration](../results/community/code-sql-haiku-cal/summary.md), [first try](../results/community/code-sql-haiku-1/summary.md), [rerun](../results/community/code-sql-haiku-2/summary.md). The sql set is 20 targets in three layers on hidden building blocks ("hubs") that no target is posted for ([code/README.md](../code/README.md)). New reward rules for code runs were on: uses counted from real calls, wrappers pass through, functions under 30 code tokens fold, every target pays 100. **One run each: a lead, not a finding.**

- **Calibration, one Claude Haiku lab alone, $4:** all 20 targets in 94 turns for $0.78 of work (10 turns failed). Work to finish each layer: tokens $0.08, expressions $0.54, queries $0.78. So the targets are reachable, and one lab with enough money needs nobody.
- **First try, 4 Haiku labs, $0.30 each (code-sql-haiku-1):** every setup stopped at 5 of 20, the five token targets. Every lab passed early ($0.21 to $0.40 spent of $1.20 a setup); one said its money would not cover building the expression parser. **No setup got past the token layer, OSO included: the expression parser, which 15 targets need, was never finished.**
- **Rerun, $0.50 each, labs may not stop (code-sql-haiku-2):** traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0) 14 of 20 for $2.02, sharing only (public at once · α 1 · m 0 · m_bit 0 · f 0) 20 of 20 for $1.81, OSO α 0.2 (public at once · α 0.2 · m 0 · m_bit 0 · f 0) 20 of 20 for $1.96. Under traditional one lab solved 10 of the 14 and no lab reached the query layer; the labs wrote 160 helpers against 111 (sharing) and 102 (OSO).
- **Flow-back under OSO:** 70.5% of the bounty value went to helpers, 60.7% to a lab other than the one that solved the target. No function under 30 code tokens earned anything. The top earners were parts of the expression parser and the tokenizer (178 and 175 of 2,000); one of them is a 43-token leaf every target rests on, so value still collects in leaves.
- **Reading:** sharing at once beat working alone here (20 against 14, for less work); OSO added nothing over sharing on targets, both at the ceiling. At $0.50 a lab the set is too small to separate sharing from OSO: the measure for the next run should be work to finish, or the medium size.
- **Correction (2026-12-10), traditional was held back by a harness fault:** when a target was solved under traditional rules, the harness published the functions on its reward list, not every function its code names. A function left off that list (a wrapper, a function under 30 code tokens, or one its author's examples never reached) stayed private while its caller went public. In code-sql-haiku-2, 5 of lab 3's 50 published functions named a private function of lab 3 (parts of BETWEEN, LIKE and the sort order), so other labs calling the published parser and evaluator failed on those inputs: 15 of traditional's 34 failed turns raised a missing-name error, all on targets T7 to T10 by labs 1, 2 and 4. **Traditional's 14 of 20 is a lower bound, not a fair result**; sharing only and OSO publish everything at once and were not affected. Fixed (publishing now follows everything the code names); the traditional run should be repeated before the gap is quoted. Also corrected: the summaries' value used 4 · 2^(depth − 1) though every sql target pays 100 (26,944 shown for 20 targets; now 2,000).
- **Traditional rerun with the fix (2026-12-11, [code-sql-haiku-2-trad-fixed](../results/community/code-sql-haiku-2-trad-fixed/summary.md)):** the same settings, traditional only: **14 of 20 for $2.01, the same as before.** No published function named a private one; 2 of its 31 failed turns raised a missing-name error, both on T6. Lab 2 solved 8 targets, lab 4 solved 4, labs 1 and 3 one each. So the fault did not lower traditional's score here, and the gap sharing − traditional stays **+6**. One run each, and sharing only and OSO come from the earlier run, so this is still a lead.
- **Looks wrong, to fix before more runs:** a target's size counts its docstring (259 to 420 for bodies under 200), which tilts the split when a target is used by another; with budgets told in turns, labs quit rather than start a hub.

## 4ag. QR with 13 milestones, fixed budgets, with the harness looking the library up (five runs each, 2026-12-06 to 10)

The same comparison as 4ae with one change: the library lookup is on (`--lookup yes`: every name a lab may cite is in its prompt, and a duplicate is settled without a further model call). Four Claude Haiku labs, $1 a lab, traditional, shared library and OSO α 0.2. Budget shown in turns was off. The run was carried through three usage limits; each repeat went on from where it stopped. [Run page](../results/community/qrm3-lookup-1f/summary.md).

| | Traditional | Shared library | OSO α 0.2 |
| --- | --- | --- | --- |
| Work to the 12th target (a run that does not get there counts $4) | $3.35 (2.22 to 4.47), 2 of 5 got there | $1.48 (1.12 to 1.85) | $1.99 (1.53 to 2.45) |
| Targets proved of 14 | 11.4 (runs 11, 12, 11, 11, 12) | 13.0 (13 in all five) | 12.6 (13, 13, 12, 13, 12) |
| The same without lookup (4ae): work to the 12th target | $3.52 | $1.35 | $1.89 |
| The same without lookup (4ae): targets | 11.4 | 12.8 | 12.2 |

- **Measure fixed in advance, work to the 12th target:** shared minus traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0) −$1.86 (95% range −3.05 to −0.68); OSO minus shared +$0.50 (−0.09 to +1.09).
- **Targets:** shared minus traditional +1.6 (+0.9 to +2.3); OSO minus shared −0.4 (−1.1 to +0.3); OSO minus traditional +1.2 (+0.2 to +2.2).
- **The lookup did not change the comparison.** Against 4ae, work to the 12th target moved by +$0.13 for the shared library (−0.29 to +0.55) and +$0.10 for OSO (−0.47 to +0.67): no gain. Targets rose by 0.2 and 0.4, with the shared library at 13 of 14 in every run (no run proved the law itself).
- **What the lookup did do:** a turn that ends as a duplicate now takes 1.9 model calls, not 4.6, and an average turn costs $0.0061, not $0.0088 (shared library (public at once · α 1 · m 0 · m_bit 0 · f 0)). So $4 bought about 3,290 turns in place of 2,285, and about half again as many lemmas.
- **What it did not do:** labs still propose lemmas that are already in the library as often as before: 15% of turns in the shared library (13% in 4ae) and 13% under OSO (9%), with every citable name in the prompt. So "the lab cannot see the original" was not the main cause (section 5 said it was); labs propose a basic lemma without checking the list. The money in such turns fell from 15% to 11% (shared) and from 12% to 11% (OSO).
- **Reading:** the result of 4ae stands with the fault removed. Sharing at once beats working alone; flow-back adds nothing on top and is, if anything, a little slower to the 12th target. The cheaper turns went into more lemmas, not into targets.
- **Caveats:** 5 runs a setup; the runs paused at usage limits (hours apart), which does not change what a lab sees; targets are near a ceiling for the sharing setups.

## 4ah. Before the nt3 runs: what the simulation predicts (no model runs, 2026-12-10)

Not an AI run. Before any paid run on the number theory set (`nt3`, 23 targets), the simulation ran on its reference tree with the Lean runs' rewards (no knowledge reward, m 0, bounty by depth). 4 labs, 40 rounds, 400 runs a row, 95% ranges. Details and every setting: [results/sim-nt3](../results/sim-nt3/); script `scripts/sim-nt3.ts`.

**What is a guess:** the success chances (p = 0.5 · η^(level − 1), η 0.6 below), the money (one pass: the expected tries to prove each result once), the skill gap of a weak lab (its chance on hidden lemmas × 0.1), and how simulated labs choose what to try. The numbers show how the rules play out under these guesses, not what real labs will do.

**Money rules compared:** f 0.5 in 4 epochs (money follows earnings, as `--follow 0.5 --epoch 4`); f 0 in 4 epochs (the clean control: the same 4 releases, split equally); all money at the start (as the Lean fixed-budget runs). The three equal-money rules, a fourth with equal money each round included, agree with each other in every row, so when the money comes does not matter here; only whether it follows earnings does.

Targets proved of 23 (η 0.6, one pass):

| Labs | Setup | f 0.5, 4 epochs | f 0, 4 epochs | all at the start |
| --- | --- | --- | --- | --- |
| 4 identical | Traditional | 7.9 (7.6 to 8.2) | 5.4 (5.2 to 5.7) | 5.1 (4.9 to 5.4) |
| | Sharing only | 21.5 (21.3 to 21.7) | 21.7 (21.5 to 21.9) | 21.6 (21.4 to 21.8) |
| | OSO α 0.2 | 21.6 (21.4 to 21.8) | 21.6 (21.4 to 21.8) | 21.5 (21.3 to 21.7) |
| 2 strong, 2 weak | Traditional | 6.8 (6.5 to 7.1) | 3.2 (3.1 to 3.4) | 3.2 (3.0 to 3.4) |
| | Sharing only | 18.5 (18.3 to 18.7) | 19.9 (19.7 to 20.1) | 19.8 (19.6 to 20.0) |
| | OSO α 0.2 | 18.9 (18.6 to 19.2) | 18.3 (18.0 to 18.6) | 18.2 (17.9 to 18.5) |
| 1 strong, 3 weak | Traditional | 6.0 (5.7 to 6.2) | 2.0 (1.9 to 2.2) | 2.0 (1.9 to 2.1) |
| | Sharing only | 10.8 (10.4 to 11.3) | 13.9 (13.5 to 14.3) | 13.7 (13.3 to 14.1) |
| | OSO α 0.2 | 13.9 (13.5 to 14.2) | 10.8 (10.4 to 11.1) | 10.5 (10.2 to 10.9) |

OSO α 0.2 minus sharing only:

| Labs | f 0.5, 4 epochs | f 0, 4 epochs | all at the start |
| --- | --- | --- | --- |
| 4 identical | +0.1 (−0.2 to +0.4) | −0.1 (−0.3 to +0.2) | −0.1 (−0.4 to +0.1) |
| 2 strong, 2 weak (weak × 0.1) | +0.4 (0.0 to +0.8) | −1.7 (−2.0 to −1.3) | −1.7 (−2.0 to −1.3) |
| 1 strong, 3 weak (weak × 0.1) | +3.0 (+2.5 to +3.6) | −3.1 (−3.6 to −2.6) | −3.2 (−3.7 to −2.7) |
| 2 strong, 2 weak, smaller gap (× 0.3) | −0.2 (−0.6 to +0.1) | −1.1 (−1.4 to −0.7) | −1.0 (−1.3 to −0.6) |
| 2 strong, 2 weak, larger gap (× 0.03) | +1.8 (+1.4 to +2.2) | −0.8 (−1.2 to −0.5) | −0.7 (−1.0 to −0.4) |
| 1 strong, 3 weak, smaller gap (× 0.3) | −0.8 (−1.3 to −0.4) | −2.8 (−3.2 to −2.4) | −2.8 (−3.3 to −2.4) |
| 1 strong, 3 weak, larger gap (× 0.03) | +7.8 (+7.2 to +8.3) | −1.1 (−1.7 to −0.6) | −1.2 (−1.7 to −0.6) |

- **Sharing is the big gap in every row:** sharing only minus traditional is +10 to +17 targets with 4 identical labs or 2 strong labs, and +5 to +12 with 1 strong lab.
- **Identical labs: OSO adds nothing to sharing** at this money, with or without money following earnings. Every lab writes many lemmas, so flow-back spreads money evenly and changes little.
- **Strong and weak labs, money follows earnings: OSO gains,** and more the bigger the gap and the fewer the strong labs. Under sharing only, weak labs finish the targets and take the bounties, so the strong labs' share of later money falls (2 strong labs: 34%, where equal is 50%) and the deepest hub is proved in 66% of runs. Under OSO flow-back pays whoever proved the hubs, the strong labs get 65% of later money, and that hub is proved in 98%. So the effect of money following earnings is opposite in the two setups: it costs sharing only 1.4 targets and gives OSO 0.6 (2 strong labs).
- **Strong and weak labs, equal money: OSO is worse than sharing** (−1.7 and −3.1). The cause is how the simulated labs choose, not the money rule and not when money is released: it is the same under all three equal-money rules. With equal money, α can change results only through what labs choose to try (labs that choose at random do exactly the same at α 1 and α 0.2). At α 0.2 a target's prover keeps a fifth of its bounty, and hidden lemmas earn flow-back, so labs move tries from targets to lemmas. Weak labs do too (49% of their tries on lemmas under sharing only, 55% under OSO, 2 strong labs), though they are ten times worse at lemmas and the strong labs prove every lemma anyway. Those tries are lost, and targets that were within reach stay unproved (2.8 a run under sharing only, 4.5 under OSO).
- **Most of that loss is the simulated labs not knowing they are outclassed.** In a check where a lab counts its chance of being first by its skill against the others' (`--race skill`), weak labs stop moving to lemmas (45% and 46%), the loss with equal money shrinks to −0.3 (−0.6 to 0.0) with 2 strong labs and −0.8 (−1.3 to −0.2) with 1, and the gain with money following earnings grows to +1.2 (+0.8 to +1.5) and +6.7 (+6.2 to +7.2). Whether real weak labs chase lemmas they cannot prove is an open question the Lean runs can answer.
- **Other difficulty and money: the picture holds for strong and weak labs, less cleanly for identical ones.** 2 strong and 2 weak labs, OSO minus sharing with money following earnings and with f 0 in 4 epochs: half the money +0.8 (+0.4 to +1.2) and −1.2 (−1.5 to −0.8); easier deep results (η 0.8) +1.2 (+0.9 to +1.4) and −0.4 (−0.7 to −0.1). Identical labs: with half the money OSO is behind under both, −0.8 (−1.2 to −0.4) and −1.7 (−2.1 to −1.3), the same move of tries from targets to lemmas; at η 0.8 OSO is ahead with money following earnings, +1.9 (+1.2 to +2.5), and level without, +0.1 (−0.5 to +0.7). With weak labs the same money proves far fewer targets (η 0.8, one pass: about 4 of 23 with 2 strong labs, 20 with identical labs), so those rows sit near the floor.

**What it means for the first real run.** With identical labs the simulation predicts no difference between sharing only and OSO on nt3, so that run would most likely repeat what QR showed (4ae, 4ag). The prediction that separates them is: labs of different strength (`--labs`), money following earnings (`--follow 0.5 --epoch 4`), sharing only against OSO α 0.2, with traditional as the baseline. The mix with one strong lab shows the larger predicted gap. Its control is the same labs with `--follow 0 --epoch 4`, where the simulation predicts OSO equal or a little worse.

## 4ai. Coding, sql set, medium and full sizes: one lab alone (calibration, one run each, 2026-12-10)

Summaries: medium [first](../results/community/code-sql40-haiku-cal/summary.md), [may not stop](../results/community/code-sql40-haiku-cal2/summary.md); full [first](../results/community/code-sql70-haiku-cal/summary.md), [may not stop](../results/community/code-sql70-haiku-cal2/summary.md). One Claude Haiku lab alone, to set the money per lab for the size ladder. **One run each: rough numbers.**

| Run | Size | Offered | Spent | Targets | How it ended |
| --- | --- | --- | --- | --- | --- |
| code-sql40-haiku-cal | medium (40) | $3 | $1.30 | 9 | the lab passed |
| code-sql40-haiku-cal2 | medium (40) | $1.70, may not stop | $1.70 | 31 | money spent |
| code-sql70-haiku-cal | full (70) | $3 | $0.20 | 11 | the lab passed |
| code-sql70-haiku-cal2 | full (70) | $2.75, may not stop | $2.75 | 12 | money spent |

- **Medium, the run that kept going:** tokens done by $0.10, expressions by $1.35, one-table queries by $1.45; grouping 7 of 10 and changing data 4 of 10 at $1.70. One lab needs more than $1.70 for the medium size (the small size took $0.78).
- **A lab left free to stop, stops:** both first runs passed with most of the money left, as the labs did at $0.30 in 4af. Calibrations and comparisons on these sets need `--may-stop no`.
- **A trap in the bigger sets:** with every target paying the same, a lab goes for targets that look cheap. `uses_aggregate` and `statement_kind` look like token tasks but must refuse text that is not a valid expression or statement, which needs the whole parser. In the full run 42 of 71 failed turns went to the first and 18 to the second, and the lab never tried the expression parser: 12 of 70 for $2.75. The full size's cost for one lab is still not known.
- **Runs differ a lot:** the two medium runs got 9 and 31 targets.

## 4aj. Coding, sql set, medium size: strong and weak labs, money follows earnings (five runs each, 2026-12-11 to 15)

[Run page](../results/community/code-sql40-haiku-3/summary.md). The case the simulation picked for OSO (4ah): labs of different strength, and money that follows earnings. 40 targets on hidden shared parts (tokenizer, expression parser). 8 Claude Haiku labs: 2 strong (effort high, 2 repairs) and 6 weak (effort low, 0 repairs), chosen by a kind check at equal spend ($0.70 each): only the strong kind built the parser (21 targets, 93% of turns accepted; weak: 6 targets, 14% accepted, never tried the parser; effort medium: 5 targets, stuck on the parser). Setups: traditional (public when a target is proved, α 1), sharing only (public at once, α 1), OSO (public at once, α 0.2); all with f 0.5 in 4 epochs, m 0, m_bit 0. $0.75 a lab ($6 a setup), labs may not stop, lookup and budget in turns on, every target pays 100. One repeat at a time, the three setups side by side. Design fixed in advance (notes). **5 runs per setup, 15 in all; $89.41.**

**Runs that do not count:** code-sql40-haiku-1 (void: a public helper called a function that did not exist and the runner showed only "NameError"; OSO lost $3.29 of $6 to it; fixed, PR #148); code-sql40-haiku-2 (stopped: 12 runs at once overloaded Claude Code, about half of all calls came back empty); repeat 2 of this run as first run (stopped by the new no-reply guard: the user's terminal hook was cancelled on many calls; lab calls now run with hooks off, PR #153, and repeat 2 was run again from the start). In the 15 counted runs: no turn lost to a model error after the hook fix, books balance in every run, no turn cut short by funding, and no accepted function calls a name defined nowhere.

| | Traditional | Sharing only | OSO α 0.2 |
| --- | --- | --- | --- |
| **Targets solved of 40** (runs) | **33.6** (24.8 to 42.4); 38, 38, 24, 40, 28 | **14.4** (2.9 to 25.9); 7, 28, 8, 9, 20 | **20.0** (4.3 to 35.7); 20, 8, 9, 39, 24 |
| Runs reaching 20 targets | 5 of 5 | 2 of 5 | 3 of 5 |
| Work to 20 targets (a run that does not get there counts $6) | $4.06 (3.74 to 4.39) | $5.00 (3.20 to 6.80) | $4.50 (2.68 to 6.31) |
| Strong labs' share of the money, epochs 1 → 2 → 3 → 4 | 25% → 32% → 55% → 45% | 25% → 17% → 23% → 33% | 25% → 44% → 37% → 40% |
| Strong labs' share of all earnings | 61% (50 to 71) | 21% (1 to 41) | 66% (58 to 75) |
| Targets first solved: strong labs (2) / weak labs (6) | 20.8 / 12.8 | 3.6 / 10.8 | 7.0 / 13.0 |
| Helpers written: strong labs / weak labs | 110 / 272 | 62 / 225 | 95 / 161 |

Means with 95% ranges (Student t, df 4); runs are not paired in the ranges.

- **Measure fixed in advance, targets solved:** sharing only (public at once · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) minus traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) **−19.2 (95% range −33.7 to −4.7)**; OSO minus sharing only **+5.6 (−13.9 to +25.1)**; OSO minus traditional −13.6 (−31.6 to +4.4).
- **Working alone did best.** Traditional solved the most targets and reached 20 targets in every run, for the least money. Under traditional each strong lab built its own parser in private and solved most targets (20.8 of 33.6); the weak labs solved the easy ones.
- **Sharing only: the strong labs were starved.** Weak labs took the easy targets first (T1 to T5), the strong labs earned little, and money following earnings moved to the weak labs (strong labs' share fell to 17% in epoch 2). The weak labs then spent much of the money on failed tries at the parser targets, built on public parser parts that break on some inputs: in repeat 1, $3.92 of $6 went on failed target tries, $3.80 of it on two targets (T6, T9; 537 tries, all but 22 by weak labs). No single public helper was broken; the weak labs' own parsers were.
- **OSO: flow-back did keep money with the strong labs** (66% of earnings, 44% of the epoch 2 money, against 21% and 17% under sharing only), as the simulation predicted. But it did not turn into clearly more targets than sharing only (+5.6, range includes 0), and two of five OSO runs stalled on the parser the same way (8 and 9 targets).
- **Runs differ a lot:** sharing only from 7 to 28, OSO from 8 to 39. Whether a run gets past the expression parser decides it; 5 runs per setup cannot pin the sharing-only and OSO means down.
- **What counts against OSO, said plainly:** in the case the simulation picked for it, OSO did not beat sharing only on the measure fixed in advance, and both setups that share at once did worse than working alone, sharing only clearly so. Flow-back moved the money the way OSO intends, to the labs that build the shared parts, but here that was not enough to get the community past its hardest shared part.
- **Against the small sql set (4af):** there sharing beat traditional (20 against 14, equal money each round, 4 identical labs). Here, with money following earnings and labs of different strength, the order is reversed, as in QR with money following earnings (4ac). Money following earnings together with sharing is the common factor.
- **Caveats:** one model at two settings; labs ran one repeat at a time (3 runs at once), so repeats met different provider load; traditional hit the ceiling once (40 of 40, finished at $5.23).

## 4ak. Coding, sql set, medium size: public when used, and the track record (two runs each, 2026-12-20 to 21)

[Run page](../results/community/code-sql40-five-1/summary.md). The same labs and money as 4aj: 8 Claude Haiku labs (2 strong, effort high, 2 repairs; 6 weak, effort low, 0 repairs), $0.75 a lab, money follows earnings (f 0.5 in 4 epochs), labs may not stop, every target pays 100, 400 rounds. Two setups are new:

| Setup | public-when | α | m | m_bit | f | other |
| --- | --- | --- | --- | --- | --- | --- |
| Traditional | when a target is proved | 1 | 0 | 0 | 0.5 | |
| Sharing only | at once | 1 | 0 | 0 | 0.5 | |
| OSO α 0.2 | at once | 0.2 | 0 | 0 | 0.5 | |
| OSO α 0.2, public when used (new) | when used in a solved target | 0.2 | 0 | 0 | 0.5 | labs were told they see every lab's failed tries; that list was off (see the caveat) |
| OSO α 0.2, record shown (new) | at once | 0.2 | 0 | 0 | 0.5 | next to each public helper: solved targets and failed tries that called it |

**Two runs per setup, not five: too few for useful ranges.** Repeat 3 was stopped by the Claude 5-hour usage limit (five runs at once used up a window in about 3 hours). Runs where money follows earnings cannot be carried on, and the user chose to end the run at 2 repeats rather than rerun it. Read everything below as a first look. The ranges are 95% by Student t with 1 degree of freedom, so they are very wide.

| | Traditional | Sharing only | OSO α 0.2 | OSO α 0.2, public when used | OSO α 0.2, record shown |
| --- | --- | --- | --- | --- | --- |
| **Targets solved of 40** (runs) | 21.0; 14, 28 | 21.5; 20, 23 | 12.5; 7, 18 | **39.5** (33.1 to 45.9); 40, 39 | 8.5 (2.1 to 14.9); 9, 8 |
| Strong labs' share of all earnings | 64% | 43% | 72% | 90% | 50% |
| Helpers made public (mean a run) | 72.5 | 230.5 | 198.0 | 98.5 | 274.5 |
| ... of them used in at least one solved target | 72.5 | 84.5 | 59.0 | 98.5 | 40.0 |
| Solved targets a public helper was used in (mean) | 8.1 | 2.5 | 0.9 | 14.9 | 0.4 |
| Tries that called another lab's public helper (a run) | 453 | 692 | 723 | 495 | 661 |
| ... of them failed | 92% | 77% | 81% | 86% | 80% |
| All tries that failed | 56% | 68% | 74% | 57% | 66% |

A use counts when the code calls the helper, directly or through other library helpers (the same rule the record shows labs). For a solved target, the checker's call edges count; for a failed try, the names it calls. Duplicates and passes are left out.

- **Public when used solved nearly everything in both runs (40 and 39 of 40).** It was the best setup in both runs here; single traditional runs in 4aj reached 40, 38 and 38, so it is not out of reach for traditional (mean 33.6 there). Its strong labs kept 90% of the earnings, and its public helpers were each used in about 15 solved targets, against 1 to 3 when everything is public at once. Helpers went public only behind a working target, so the public library was small (about 100 helpers) and every helper in it was known to work. **A hypothesis at the time, tested since in 4an (5 runs per setup: a lead, every planned range includes 0):** with α 1, public when used is traditional's publishing rule, so this setup differs from traditional mainly in flow-back (α 0.2), and from OSO α 0.2 in when helpers go public. The reading so far: flow-back helps when helpers stay private until a solved target uses them, but not with sharing at once (OSO α 0.2: 7 and 18). The clean control (public when used with α 1, no flow-back) was not run, so the publishing rule and α cannot yet be told apart. Two runs; the simulation (no failed tries, no reading) predicted no gain over traditional.
- **Caveat, prompt line:** labs under public when used were told they see every lab's failed tries, but the list of failed tries was off in this run (as in every run so far); they saw only the notes on targets any lab had tried 4 or more times, as in the other setups that share at once. Fixed for later runs (PR #170).
- **The track record did not help.** With the record shown, OSO α 0.2 (public at once · α 0.2 · m 0 · m_bit 0 · f 0.5 · money in 4 epochs) solved 9 and 8, no more than OSO α 0.2 without it (7 and 18). Public helpers were rarely used in a solved target (0.4 each). The library was the largest of all setups (about 275 public helpers).
- **Traditional, sharing only and OSO α 0.2 differ a lot from 4aj** (traditional 21.0 against 33.6, OSO 12.5 against 20.0), as single runs did there (OSO 8 to 39). With two runs here, no gap between them can be told apart from zero.
- **Spend:** $79.37 in all: $66.71 for the 10 counted runs (about $6.67 a run, a little over $6 because a lab finishes the turn it started), and $12.66 on the stopped repeat 3.

## 4al. Lean, number theory set: strong and weak labs, money follows earnings (one run each, 2026-12-22)

[Run page](../results/community/nt3-haiku-1/summary.md). The first paid Lean run on `nt3` (number theory, chapters 1 to 3, 23 targets), the set the simulation picked in 4ah. 4 Claude Haiku labs through Claude Code (hooks off): 2 strong (effort high, 2 repairs) and 2 weak (effort low, 0 repairs). $1 a lab in reference money, money follows earnings (f 0.5 in 4 epochs), labs may not stop, library lookup on, bounty 4 · 2^(depth − 1), 400 rounds (a Haiku turn costs about $0.003, so money or the targets end a run, not the rounds).

| Setup | public-when | α | m | m_bit | f |
| --- | --- | --- | --- | --- | --- |
| Traditional | when a target is proved | 1 | 0 | 0 | 0.5 |
| Sharing only | at once | 1 | 0 | 0 | 0.5 |
| OSO α 0.2 | at once | 0.2 | 0 | 0 | 0.5 |
| OSO α 0.2, public when used | when used in a solved target | 0.2 | 0 | 0 | 0.5 |

**One run per setup: a first look, no ranges.** The labs are Claude Haiku, not the DeepSeek labs the simulation's guesses were set for (4ah). The simulation's reward rules are unchanged, and the Lean run follows them. A first try on DeepSeek through OpenRouter (`nt3-ds-1`, 2026-12-21) stopped at once: the OpenRouter key had expired; nothing was spent.

| | Traditional | Sharing only | OSO α 0.2 | OSO α 0.2, public when used |
| --- | --- | --- | --- | --- |
| **Targets proved of 23** | 23 | 23 | 23 | 23 |
| **Money to prove all 23** (of $4) | $2.88 | $1.68 | **$1.53** | $2.51 |
| Money to prove 12 | $1.31 | $0.57 | $0.92 | $1.36 |
| Rounds to prove all 23 | 228 | 140 | 128 | 219 |
| Strong labs' share of all earnings | 98% | 63% | 70% | 99% |
| Lemmas proved | 281 | 167 | 185 | 323 |
| ... made public | 107 | 167 | 185 | 94 |
| ... of them cited by a target's proof | 62 | 72 | 75 | 56 |
| Lemmas proved twice | 77 | 29 | 28 | 70 |
| Targets proved twice | 10 | 17 | 13 | 3 |

- **Every setup proved all 23 targets**, so the run hit the ceiling: Haiku is far stronger here than the labs the simulation guessed (it predicted about 19 of 23 for sharing and OSO, and 7 for traditional, at this money). Targets proved cannot tell the setups apart; the money spent to prove them all can.
- **Sharing at once proved all 23 for about 60% of the money traditional needed** ($1.68 and $1.53 against $2.88). With results private, labs proved more lemmas (281 against 167) and proved more of them twice (77 against 29).
- **OSO α 0.2 with public when used behaved like traditional here** ($2.51, 70 lemmas proved twice, strong labs 99% of earnings). With α 1 its publishing rule is traditional's, so it differs from traditional mainly in flow-back; on this set, where every lemma Lean accepts is correct, flow-back with lemmas kept private bought nothing over traditional, while sharing at once did (one run; the clean control (public when used with α 1, no flow-back) was not run, so the publishing rule and α cannot yet be told apart).
- **Caveat, prompt line:** labs under public when used were told they see every lab's failed tries, but the list of failed tries was off in this run (as in every run so far); they saw only the notes on targets any lab had tried 4 or more times, as in the other setups that share at once. Fixed for later runs (PR #170).
- **Flow-back (OSO α 0.2) against sharing only:** $1.53 against $1.68 to prove all 23, but sharing only was ahead at 12 targets ($0.57 against $0.92). One run each: no difference can be told apart.
- Spend: $8.62 in reference money, on the Claude subscription. No turn lost to an error.

## 4am. Coding, sql set, large size: five setups, the board included (one run each, 2026-12-21 to 22)

[Run page](../results/community/code-sql70-haiku-1/summary.md). The sql set at its large size: 70 targets on 200 functions in 8 layers. 8 Claude Haiku labs: 2 strong (effort high, 2 repairs), 6 weak (effort low, 0 repairs). $1.50 a lab, money follows earnings (f 0.5 in 4 epochs), labs may not stop, every target pays 100, 600 rounds. Two setups at a time, each pair in a fresh Claude 5-hour window. The fifth setup ran a day later on a newer harness (PR #165); that change adds the board and changes nothing for the other four.

| Setup | public-when | α | m | m_bit | f | other |
| --- | --- | --- | --- | --- | --- | --- |
| Traditional | when a target is proved | 1 | 0 | 0 | 0.5 | |
| Sharing only | at once | 1 | 0 | 0 | 0.5 | |
| OSO α 0.2 | at once | 0.2 | 0 | 0 | 0.5 | |
| OSO α 0.2, public when used | when used in a solved target | 0.2 | 0 | 0 | 0.5 | |
| OSO α 0.2, public when used, board shown (new) | when used in a solved target | 0.2 | 0 | 0 | 0.5 | next to each open target, which other labs tried it or wrote helpers for it in the last 20 rounds; no code |

**One run per setup: a first look, no ranges.**

| | Traditional | Sharing only | OSO α 0.2 | Public when used | Public when used, board |
| --- | --- | --- | --- | --- | --- |
| **Targets solved of 70** | 58 | 47 | 46 | **69** | 67 |
| Money to solve 40 (of $12) | $7.07 | $6.66 | $10.52 | $6.02 | $6.06 |
| Money to solve 60 | – | – | – | $8.67 | $9.97 |
| Strong labs' share of all earnings | 48% | 34% | 70% | 88% | 87% |
| Helpers made public | 107 | 245 | 304 | 145 | 131 |
| Solved targets a public helper was used in (mean) | 19.0 | 5.6 | 6.0 | 26.5 | 22.1 |
| Tries that called another lab's public helper | 803 | 1095 | 971 | 601 | 588 |
| ... of them failed | 88% | 85% | 78% | 81% | 85% |
| All tries that failed | 63% | 77% | 69% | 48% | 55% |
| Targets solved twice (in the same round) | 65 (59) | 88 (84) | 88 (83) | 43 (40) | 58 (54) |
| Helpers written twice (same name, another lab) | 81 | 24 | 13 | 109 | 85 |
| Money on work done twice | $1.11 (9%) | $0.84 (7%) | $0.76 (6%) | $1.05 (9%) | $1.12 (9%) |

- **OSO α 0.2 with public when used did best again (69 of 70)**, as in both sql40 runs (4ak). Its public helpers were few but each was used in about 26 solved targets; its strong labs kept 88% of the earnings. With α 1 its publishing rule is traditional's, so against traditional (58) it differs mainly in flow-back; flow-back with sharing at once (OSO α 0.2, 46) did not help. The control without flow-back (public when used with α 1) was not run here. On the medium set with 5 runs per setup (4an) the setup again had the highest mean (33.6 of 40), but no planned comparison was clear of 0: a lead, not a finding.
- **Caveat, prompt line:** labs under public when used (with and without the board) were told they see every lab's failed tries, but the list of failed tries was off in this run (as in every run so far); they saw only the notes on targets any lab had tried 4 or more times, as in the other setups that share at once. Fixed for later runs (PR #170).
- **Sharing at once and flow-back did worst here** (47 and 46), below traditional (58). Many helpers went public (245 and 304), each used in about 6 solved targets, and 77% and 69% of all tries failed.
- **The board did not cut work done twice in this run.** Labs used it (287 of 643 helpers carried a FOR line). Helpers written twice fell (85 against 109), but targets solved twice rose (58 against 43), and the money on both stayed at 9%. It solved 67 of 70 and reached 60 targets later ($9.97 against $8.67). One run each, a day apart: no difference can be told apart.
- **Targets solved twice are nearly all in the same round as the first solve** (about 90% in every setup): labs take their turns at once, so no board can show those.
- **Turns lost:** the second pair (OSO α 0.2, public when used) ran overnight after a restart; 14 and 7 turns came back with no reply from Claude Code around rounds 200 to 310. The other three runs lost none.
- **Spend** (reference money, on the Claude subscription): $60.03 for the labs' own work in the five runs (about $12 each), plus $4.23 for library searches the harness pays; $4.91 more went on a first attempt at the second pair, cut at 18:17 on Dec 21 and run again from the start.

## 4an. Coding, sql set, medium size: confirmation of 4ak, design fixed in advance (5 runs per setup, planned 2026-12-23)

**Plan, fixed before the run** (run `code-sql40-confirm-1`; options in [config/runs/code-sql40-confirm-1.json](../config/runs/code-sql40-confirm-1.json)). It answers the research question `Q-sql40-public-when-used-five-runs`. Same set, labs and money as 4ak: the sql set at medium size (40 targets), 8 Claude Haiku labs on the Claude subscription, 2 strong (effort high, 2 repairs) and 6 weak (effort low, 0 repairs), $0.75 a lab, money follows earnings (f 0.5 in 4 epochs), labs may not stop, every target pays 100, 400 rounds. No failure list, no track record, no board. The prompt fix of PR #170 is in.

| Setup | public-when | α | m | m_bit | f |
| --- | --- | --- | --- | --- | --- |
| Traditional | when a target is proved | 1 | 0 | 0 | 0.5 |
| Sharing only | at once | 1 | 0 | 0 | 0.5 |
| OSO α 0.2 | at once | 0.2 | 0 | 0 | 0.5 |
| Public when used, α 1 (new) | when used in a solved target | 1 | 0 | 0 | 0.5 |
| OSO α 0.2, public when used | when used in a solved target | 0.2 | 0 | 0 | 0.5 |

- **Runs:** 5 per setup, 25 in all. One repeat (5 runs, one per setup) at a time, each in a fresh Claude 5-hour window. A repeat cut short by the usage limit cannot be carried on (money follows earnings), so it is run again from the start in the next window; the cut runs are kept apart and not counted.
- **Measure:** targets solved of 40, each setup's mean with its 95% range (Student t, df 4). No p-values.
- **Main comparisons**, each a difference of means with its 95% range:
  1. **Flow-back:** OSO α 0.2 public when used minus public when used at α 1 (both public when used; only α differs).
  2. **When helpers go public, at α 0.2:** OSO α 0.2 public when used minus OSO α 0.2 (public at once).
  3. **When helpers go public, at α 1:** sharing only (public at once) minus traditional.
  4. **A check, expected near 0:** public when used at α 1 minus traditional.
- **Correction, 2026-12-23, after repeat 1 of 5 and before the rest; setups, runs and measure unchanged.** The plan first called comparison 4 "the publishing rule". It is not: at α 1, public when used publishes exactly as traditional does (a helper goes public when its author solves a target with it, `src/lean/community.ts`), and both keep the whole bounty, so the two setups differ only in a few words of the prompt. Comparison 4 is therefore a check that near-identical setups give the same result, and comparisons 2 and 3, from setups already in this run, are the publishing-rule tests. Found in a Codex review of the plan.
- **Described only, not tested:** the other setups' means; strong labs' share of earnings; helpers made public and how often each is used in solved targets; the share of tries using another lab's helpers that fail.
- **Money:** about $150 at the reference price; all runs stop if the total passes $175 (raised from $165 by the user on 2026-12-23).

### Results (run 2026-12-23 to 24, written up 2026-12-24)

[Run page](../results/community/code-sql40-confirm-1/summary.md). All 25 runs clean, none cut by the usage limit. Repeat 1 ran alone (5 runs at once) from 10:05 on Dec 23 (Pacific time); repeats 2 and 3, then 4 and 5, ran two at a time (10 runs at once) from 15:07 and 19:52, on the same code and settings (commit `3ad4ad6a`; the runs from repeat 2 on record the checkout as changed only because repeat 1's summary had rewritten `results/README.md`). So the plan's one repeat a window was not kept; no run hit the limit. Spend: **$158.52** at the reference price ($149.29 for the labs' turns, $9.23 for the library lookups), about $6.34 a run.

| | Traditional | Sharing only | OSO α 0.2 | Public when used, α 1 | OSO α 0.2, public when used |
| --- | --- | --- | --- | --- | --- |
| public-when · α (m 0, m_bit 0, f 0.5 in all) | when a target is proved · 1 | at once · 1 | at once · 0.2 | when used in a solved target · 1 | when used in a solved target · 0.2 |
| **Targets solved of 40** (runs 1 to 5) | **19.0** (0.8 to 37.2); 37, 9, 9, 33, 7 | **19.4** (1.1 to 37.7); 40, 8, 11, 8, 30 | **24.8** (12.5 to 37.1); 11, 28, 21, 26, 38 | **24.8** (10.3 to 39.3); 8, 39, 31, 26, 20 | **33.6** (21.9 to 45.3); 39, 17, 38, 39, 35 |
| Strong labs' share of all earnings (runs) | 40%; 43, 22, 33, 45, 57 | 39%; 68, 38, 27, 25, 37 | 61%; 52, 49, 64, 75, 66 | 53%; 25, 79, 45, 42, 75 | 83%; 86, 68, 77, 91, 93 |
| Helpers made public (mean a run) | 65.0 | 229.4 | 243.4 | 79.8 | 97.2 |
| ... of them used in at least one solved target | 54.0 | 61.4 | 80.2 | 66.6 | 84.0 |
| Solved targets a public helper was used in (mean) | 4.7 | 2.1 | 3.0 | 7.4 | 10.5 |
| Tries that called another lab's public helper (a run) | 284 | 686 | 612 | 235 | 166 |
| ... of them failed | 72% | 75% | 70% | 57% | 61% |
| All tries that failed | 59% | 70% | 65% | 49% | 45% |

Means with 95% ranges (Student t, df 4). The rows below the targets were counted afterwards by a one-off script from the saved runs, as the plan says (described only): a helper's use in a solved target follows the call edges the library recorded, through other helpers, first solutions only; a failed try counts as calling a helper when its code calls it by name. The count is close to, but not exactly, the one in 4ak, so compare those rows within this table.

**The comparisons fixed in advance** (difference of means with its 95% range; [figure](../results/community/code-sql40-confirm-1/figures/effects.svg)):

| Comparison | Difference | 95% range (repo's method) | 95% range (pooled, df 8) |
| --- | --- | --- | --- |
| 1. Flow-back: OSO α 0.2 public when used minus public when used α 1 | +8.8 | −9.9 to +27.5 | −6.7 to +24.3 |
| 2. When public, α 0.2: OSO α 0.2 public when used minus OSO α 0.2 | +8.8 | −8.2 to +25.8 | −5.3 to +22.9 |
| 3. When public, α 1: sharing only minus traditional | +0.4 | −25.5 to +26.3 | −21.1 to +21.9 |
| 4. Check, expected near 0: public when used α 1 minus traditional | +5.8 | −17.5 to +29.1 | −13.6 to +25.2 |

The repo's method (`diffRange` in `src/lean/societies.ts`, used for the run page and its figure) adds the two groups' variances without pooling and uses t with df 4 (one less than the smaller group), as the plan says; it gives wider ranges than a pooled Student t with df 8. Either way, every range includes 0.

- **OSO α 0.2 public when used had the highest mean (33.6 of 40) and was the most consistent**: 4 of 5 runs at 35 or more (one at 17). But no planned comparison's 95% range excludes 0: flow-back (+8.8) and when helpers go public at α 0.2 (+8.8) point its way, and both could be 0. **So it stays a lead, not a finding.** The 2 runs of 4ak (40 and 39) were at the top of what this setup does here.
- **The check came out as expected, within a wide range:** public when used at α 1, which publishes as traditional does, was +5.8 against traditional (range −17.5 to +29.1).
- **Sharing at once against traditional, at α 1: no difference shown** (+0.4). This differs from 4aj, where traditional did clearly best (33.6 against 14.4) with the same labs and money; traditional here was 19.0. Traditional and sharing only both swung from under 10 to over 30 between runs.
- **What separated high and low runs: the expression parser, not money.** The 8 expression targets (T6 to T13), and every later layer, rest on the parser. In the 14 runs where target T6 (parse_expression) was solved by round 115 (early in the second release of money), the run solved 21 to 40 targets (mean 33.2). Of the other 11 runs, 10 solved 7 to 20 (mean 10.8); the eleventh, an OSO α 0.2 public when used run, got T6 in round 212 and still reached 35. The runs of 11 or fewer solved only 1 to 5 of the 13 targets at the parser's depth in the call graph (T6 to T13 and T23 to T27). In 9 of the 14 early runs a strong lab solved T6. Running out of money does not separate them: in every run, high or low, every lab spent each release within about 25 rounds of getting it, and strong labs spent the same in the first 50 rounds ($0.38 to $0.45). Runs that got the parser early, by setup: traditional 2 of 5, sharing only 2, OSO α 0.2 4, public when used α 1 3, OSO α 0.2 public when used 3.
- **Flow-back kept the earnings with the strong labs** (61% at α 0.2 against 39% at α 1, both public at once; 83% against 53%, both public when used). With public when used the public library was small (about 80 to 100 helpers, against about 230 to 245 with sharing at once), each public helper was used in more solved targets (7.4 and 10.5, against 2.1 and 3.0), and fewer tries failed (45% to 49% of all tries, against 65% to 70%).
- **What counts against OSO, said plainly:** the confirmation did not confirm 4ak's gap on the measure fixed in advance; with this much spread between runs, 5 runs per setup could not tell a gap of about 9 targets from 0. OSO α 0.2 with sharing at once was not clearly better than sharing only either (+5.4, range −16.7 to +27.5, not a planned comparison).

## 4ao. Coding, sheet set (spreadsheet engine, 97 targets): Sonnet and Haiku labs, four setups (one run each, 2026-12-22 to 23)

[Run page](../results/community/code-sheet-mix-1/summary.md). A new, harder coding set (code/README.md, PR #164): a small spreadsheet engine in Python, 97 targets in 10 layers (formula tokens, formula trees, values, functions, sheets with calc order and cycles, recalculation, copy and move, rows and columns, lookups and tables, workbooks) on hidden shared parts, 290 functions. Each target is a short last step on those parts; the tokenizer is under 93 targets and the formula parser under 83. Same rules as sql: at most 200 code tokens a function, every target pays 100. 8 labs: 2 strong on Claude Sonnet (effort low, 2 repairs), 6 weak on Claude Haiku (effort low, 0 repairs). $1.50 a lab, money follows earnings (f 0.5 in 4 epochs), labs may not stop, 400 rounds. Every lab was asked for one small helper a turn, and the target text sat in the cached system prompt (`--targets-in-system`, PR #163). Two setups at a time, each pair in a fresh Claude 5-hour window. Both pairs ran with PR #170 (labs are told they see every lab's failed tries only when that list is shown).

Why Sonnet with these settings: in a check before the run (one lab alone, $0.60), Sonnet at effort medium solved 0 targets, because most of its answers were over the size limit; at effort low with small steps it solved 2. Strong Haiku (effort high, 2 repairs) solved 15 in the same check, so Sonnet was not clearly the stronger lab at equal money.

| Setup | public-when | α | m | m_bit | f |
| --- | --- | --- | --- | --- | --- |
| Traditional | when a target is proved | 1 | 0 | 0 | 0.5 |
| Sharing only | at once | 1 | 0 | 0 | 0.5 |
| OSO α 0.2 | at once | 0.2 | 0 | 0 | 0.5 |
| OSO α 0.2, public when used | when used in a solved target | 0.2 | 0 | 0 | 0.5 |

**One run per setup: a first look, no verdict.**

| | Traditional | Sharing only | OSO α 0.2 | Public when used |
| --- | --- | --- | --- | --- |
| **Targets solved of 97** | 5 | 13 | 9 | 7 |
| ... in layer 1 (formula tokens, 10 targets) | 5 | 8 | 4 | 6 |
| Money to solve 2 (of $12) | $2.50 | $1.00 | $1.48 | $1.60 |
| Strong (Sonnet) labs' share of all earnings | 0% | 8% | 26% | 0% |
| Strong labs' turns in all (both labs) | 36 | 24 | 47 | 37 |
| Helpers made public | 28 | 273 | 343 | 48 |
| ... used in at least one solved target | 23 | 67 | 38 | 34 |
| Solved targets a public helper was used in (mean) | 2.0 | 0.8 | 0.4 | 1.9 |
| Helpers written twice (same name, another lab) | 37 | 15 | 26 | 86 |
| All tries that failed | 90% | 86% | 85% | 80% |
| Tries at layer 1 targets, share of all tries | 88% | 81% | 82% | 76% |

- **Every setup solved few of 97 targets: the set may be too hard for these labs.** No setup got past the first layer in any real way: 4 to 8 of the solved targets are in layer 1, and the rest (0 to 5 a setup) are scattered single targets in later layers. Layers 2 to 10 were hardly tried (at most 4% of tries in any setup).
- **What the labs got stuck on:** the first layer's targets that need the whole tokenizer. Weak Haiku labs tried the same few targets hundreds of times: normalize_formula (T1) 1,123 times under sharing only, cells_counted (T6) 924 times under OSO α 0.2, formula_refs (T2) 707 times under public when used. The tries at normalize_formula most often failed 29 to 61 of its 585 hidden tests, so the labs were close but never exact, and they kept retrying the target rather than building and fixing the shared part. Nobody built the formula parser, which 83 targets rest on.
- **The strong labs did little.** A Sonnet turn cost about 20 times a weak Haiku turn, so each Sonnet lab took only 12 to 24 turns, and with money following earnings its share of the money fell (to 13% of a release in three setups). They earned 0% to 26% of the earnings. Under OSO α 0.2 they kept the most (26%), from flow-back on helpers the weak labs used.
- **Sharing at once solved the most (13), then OSO α 0.2 (9), public when used (7), and traditional (5).** With so few targets and one run each, these gaps cannot be told apart from noise. Public when used did not repeat its sql lead (4ak, 4am): with almost no solved targets, few helpers ever went public (48), and labs wrote the same helper again 86 times.
- **Spend** (reference money, on the Claude subscription): $40.40 for the four runs. Pair 1 was first cut by the usage limit in round 1 (nothing spent) and run again from the start.
- **Next:** before more runs on this set, make it reachable: check a cheaper first layer (fewer hidden tests needing the full tokenizer at once) or stronger labs (strong Haiku at effort high solved 15 alone for $0.60).

## 4ap. Coding, sql set, medium size: getting past the expression parser, by setup (no model runs, 2026-12-24)

Why: in 4an a run's result depended mostly on whether a lab solved target T6 (parse_expression) early. So this measures that directly: which setup gets past the parser more often, and sooner. Counted afterwards from saved runs, no new runs, nothing fixed in advance: **read every line here as a lead.**

**Runs used:** every saved sql40 run with the same labs and money: 8 Claude Haiku labs (2 strong, effort high, 2 repairs; 6 weak, effort low, 0 repairs), $0.75 a lab, money follows earnings (f 0.5 in 4 epochs: releases at rounds 1, 101, 201 and 301), labs may not stop, every target pays 100, 400 rounds. code-sql40-haiku-3 (4aj, 5 runs per setup), code-sql40-five-1 (4ak, 2 runs per setup; the stopped repeat 3 left out) and code-sql40-confirm-1 (4an, 5 runs per setup); 50 runs in all. The first-solve rounds come from the saved runs for 4an and from the Live page files for 4aj and 4ak (their run folders are no longer on disk); for 4an the two sources agree exactly in all 25 runs.

**Differences between the run sets:** 4aj ran before PR #156 (a solved target can be called by its posted name); public when used in 4ak had the old prompt line about failed tries, fixed from 4an on (PR #170); the setups differ (4aj: the first three only; 4ak adds OSO α 0.2 public when used and the record shown; 4an adds public when used at α 1). Traditional also did much better in 4aj than in 4an (33.6 against 19.0 targets) with the same labs and money. So each set is shown on its own, and pooled only setup by setup; the pooled rows mix those differences.

| Setup | public-when | α | m | m_bit | f |
| --- | --- | --- | --- | --- | --- |
| Traditional | when a target is proved | 1 | 0 | 0 | 0.5 |
| Sharing only | at once | 1 | 0 | 0 | 0.5 |
| OSO α 0.2 | at once | 0.2 | 0 | 0 | 0.5 |
| Public when used, α 1 | when used in a solved target | 1 | 0 | 0 | 0.5 |
| OSO α 0.2, public when used | when used in a solved target | 0.2 | 0 | 0 | 0.5 |

**Past T6, all three sets pooled** (share of runs with its 95% range, Wilson; a run that never solved T6 counts as later than every round for the median):

| Setup | Runs (4aj + 4ak + 4an) | Past T6 by round 100 | by round 200 | by the end | Median round | Past T31 by the end |
| --- | --- | --- | --- | --- | --- | --- |
| Traditional | 12 (5 + 2 + 5) | 1, 8% (1% to 35%) | 8, 67% (39% to 86%) | 11, 92% (65% to 99%) | 109.5 | 5, 42% (19% to 68%) |
| Sharing only | 12 (5 + 2 + 5) | 4, 33% (14% to 61%) | 5, 42% (19% to 68%) | 8, 67% (39% to 86%) | 225 | 1, 8% (1% to 35%) |
| OSO α 0.2 | 12 (5 + 2 + 5) | 3, 25% (9% to 53%) | 7, 58% (32% to 81%) | 8, 67% (39% to 86%) | 108.5 | 2, 17% (5% to 45%) |
| Public when used, α 1 | 5 (4an only) | 0, 0% (0% to 43%) | 3, 60% (23% to 88%) | 4, 80% (38% to 96%) | 113 | 1, 20% (4% to 62%) |
| OSO α 0.2, public when used | 7 (2 in 4ak + 5) | 0, 0% (0% to 35%) | 5, 71% (36% to 92%) | 7, 100% (65% to 100%) | 111 | 6, 86% (49% to 97%) |

Each set on its own, runs past T6 by round 200 / by the end: traditional 5/5 and 5/5 (4aj), 1/2 and 2/2 (4ak), 2/5 and 4/5 (4an); sharing only 2/5 and 3/5, 1/2 and 2/2, 2/5 and 3/5; OSO α 0.2 3/5 and 3/5, 0/2 and 1/2, 4/5 and 4/5; public when used at α 1 3/5 and 4/5 (4an); OSO α 0.2 public when used 2/2 and 2/2 (4ak), 3/5 and 5/5 (4an). The record shown (4ak, public at once · α 0.2 · m 0 · m_bit 0 · f 0.5 · record shown): 0/2 and 1/2. Past T31 by the end, 4an alone: traditional 2 of 5, sharing only 1, OSO α 0.2 1, public when used at α 1 1, OSO α 0.2 public when used 4.

**Targets solved, by when T6 was solved** (all 50 runs): in the first release of money (by round 100) 32.0 a run (20 to 40, 8 runs); in the second (rounds 101 to 200; every one by round 116) 31.2 (14 to 40, 20 runs); in the third or fourth (rounds 202 to 313) 16.8 (9 to 35, 11 runs); never 8.1 (7 to 11, 11 runs).

- **T6 is the main bottleneck, through the part it stands for.** T6 is the thinnest target on the hidden expression parser (`parse_expr`): it adds only a wrapper. 34 of the 40 targets rest on that parser (in the reference's calls), and 11 of those rest on every hidden part T6 rests on. No run that missed T6 solved more than 11 targets: those runs solved the 6 targets off the parser (T1 to T5, T36) and one to five that labs can do without a full parser (columns_used T9, uses_aggregate T27, and sometimes T24 to T26).
- **When matters, in steps of a money release.** Every T6 solve came in a burst after a release (rounds 17 to 26, 102 to 116, 202 to 243, 302 to 313), as labs spend each release in about 25 rounds (4an). Solving it in the third or fourth release left too little money for the layers above (9 to 35, mostly under 20). So "by round 200" (in the first two releases) is the cut that matters.
- **Getting past T6 does not separate the setups clearly.** By round 200 every setup is between 42% and 71%, and every range is about 50 to 65 points wide and overlaps the others. The order is not the same in each set: traditional passed it by round 200 in 5 of 5 runs in 4aj but 2 of 5 in 4an. OSO α 0.2 public when used is the only setup that got past T6 in every run (7 of 7), but never in the first release.
- **A second bottleneck exists, above the first.** The layers nest: the query parser (`parse_select`, under T15 parse_query, 15 targets) and the grouping parser (`parse_grouped`, under T21 parse_group_query, 14 targets) both sit on the expression parser, and the statement parser (`parse_statement`, under T31 parse_sql_statement, 9 targets) on both. The 11 runs past T6 that solved neither T15 nor T21 ended at 9 to 20 targets; the 15 runs that solved T31 ended at 33 to 40, and no run without it got past 31.
- **The setups differ more at the second bottleneck than at the first.** Past T31 by the end: OSO α 0.2 public when used 6 of 7 runs (49% to 97%), against sharing only 1 of 12 (1% to 35%), OSO α 0.2 2 of 12 (5% to 45%), traditional 5 of 12 (19% to 68%) and public when used at α 1 1 of 5 (4% to 62%); in 4an alone, 4 of 5 against 1 or 2 of 5. This is the clearest gap here, but it was picked after looking at the data, and getting past T31 is close to the run's final count (it is reached only by runs at 33 or more), so it restates 4an's lead for OSO α 0.2 public when used rather than adding a new one. A test would have to fix T31 (or the statement layer) in advance.
- **Method notes.** Naming a hidden part instead of T6 (past it: the first target resting on it solved) does not work here: labs solve T9 and T27 without a full parser, so "past `parse_expr`" came early even in runs that never built it. Bottlenecks cannot be found automatically from targets resting on targets: in this set no target rests on T6 (each target is a last step on hidden parts), and at most 2 rest on any target. They have to be named, as a posted target that stands for a hidden part.

**How it was counted:** `node scripts/bottlenecks.ts --set sql40 --bottlenecks T6,T15,T21,T31 --pool <sources>`. Run summaries can now show the same table: name the targets in the run config (`"bottlenecks": ["T6"]`, copied to the plan) or pass `--bottlenecks T6` to `scripts/lean-summary.ts`; without them a summary is unchanged (`src/lean/bottleneck.ts`, tests in `test/bottleneck.test.ts`). The sql set's reference is private, so the counts of targets resting on each part need it on the computer that runs the script.

## 4aq. Coding, trio set (three tools that share nothing): getting past three separate parsers, design fixed in advance (5 runs per setup, planned 2026-12-24)

Why: on the sql set a run's result hangs on one nested chain of parsers, so each run gives about one pass or fail reading and runs swing from 7 to 40 targets (4an, 4ap). 4ap suggested a set with two or three hard parts that do not rest on each other, each with its own targets above it and one thin posted target on top that marks when it is passed. The trio set is that set ([code/README.md](../code/README.md)): a calculator language (formulas), a regular-expression engine (patterns) and a text-template language (templates). The three tools share no function. Each rests on its own hidden parser, under one thin posted target: **T5 parse_formula, T17 parse_pattern and T29 parse_template**. Eleven targets sit above each parser, in two or three layers; four starters (T1 to T4) need no parser. 40 targets, 139 functions, same rules as sql (at most 200 code tokens a function, every target pays 100).

**Plan, fixed before the run** (run `code-trio-1`; options in [config/runs/code-trio-1.json](../config/runs/code-trio-1.json)). It answers the research question `Q-trio-three-bottlenecks`. Same labs and money as 4an: 8 Claude Haiku labs on the Claude subscription, 2 strong (effort high, 2 repairs) and 6 weak (effort low, 0 repairs), $0.75 a lab, money follows earnings (f 0.5 in 4 epochs: releases at rounds 1, 101, 201 and 301), labs may not stop, 400 rounds.

| Setup | public-when | α | m | m_bit | f |
| --- | --- | --- | --- | --- | --- |
| Traditional | when a target is proved | 1 | 0 | 0 | 0.5 |
| Sharing only | at once | 1 | 0 | 0 | 0.5 |
| OSO α 0.2 | at once | 0.2 | 0 | 0 | 0.5 |
| Public when used, α 1 | when used in a solved target | 1 | 0 | 0 | 0.5 |
| OSO α 0.2, public when used | when used in a solved target | 0.2 | 0 | 0 | 0.5 |

- **Runs:** 5 per setup, 25 in all, in three fresh Claude 5-hour windows: repeats 1 and 2 (10 runs at once), then 3 and 4 (10), then 5 (5). A run cut short by the usage limit cannot be carried on (money follows earnings), so it is run again from the start in the next window; the cut run is kept apart and not counted.
- **Measure:** the share of the three parser targets (T5, T17, T29) a run solves by round 400: 0, 1/3, 2/3 or 1. Each setup's mean with its 95% range (Student t, df 4). No p-values.
- **Second measure:** targets solved of 40, the same way.
- **Main comparisons**, each a difference of means of the measure with its 95% range (as in 4an, after its correction):
  1. **Flow-back:** OSO α 0.2 public when used minus public when used at α 1 (only α differs).
  2. **When helpers go public, at α 0.2:** OSO α 0.2 public when used minus OSO α 0.2 (public at once).
  3. **When helpers go public, at α 1:** sharing only minus traditional.
  4. **A check, expected near 0:** public when used at α 1 minus traditional (at α 1 the two publish the same way).
- **Described only, not tested:** each parser target alone (share of runs past it, Wilson ranges); the share past by rounds 100 and 200; the rounds of the passes; targets solved; strong labs' share of earnings; helpers made public and how often used in solved targets.
- **Money:** about $160 at the reference price; the driver stops all runs if the total passes $175.

**What the simulation predicts (free, no model runs).** The simulation run on the set's own reference graph (every function a result, its calls the results it needs, every posted target a bounty of 100), with 2 strong and 6 weak labs (a weak lab's chance on results that are not targets × 0.1), money one pass, f 0.5 in 4 epochs, 300 runs a setup (`node scripts/sim-bottlenecks.ts --seeds 300`):

| Setup | Share of the 3 parsers passed | Past T5 | Past T17 | Past T29 | Targets solved of 40 |
| --- | --- | --- | --- | --- | --- |
| Traditional | 54% (52 to 57) | 99% | 29% | 35% | 24.2 (23.9 to 24.6) |
| Sharing only | 99% (99 to 100) | 100% | 99% | 99% | 35.2 (34.9 to 35.5) |
| OSO α 0.2 | 95% (94 to 97) | 100% | 91% | 94% | 35.4 (35.0 to 35.8) |
| Public when used, α 1 | 54% (52 to 57) | 99% | 29% | 35% | 24.2 (23.9 to 24.6) |
| OSO α 0.2, public when used | 50% (47 to 52) | 94% | 28% | 27% | 22.2 (21.8 to 22.6) |

The same script on the sql set (T6, T15, T21, T31) predicts much the same order (sharing at once 88 to 93%, traditional and public when used 37 to 48%). The simulation has been wrong in this way before: in 4an sharing at once was not ahead of traditional, and OSO α 0.2 public when used had the highest mean. So the prediction is written here only to be checked against the run, not as an expectation. One thing it does show: in the simulation a run that passes one parser does not as a rule pass the others (traditional passed all three or none in 11% of runs), so three separate parsers should give more readings a run than one chain.

**Addendum, 2026-12-25: a late arm, one lab alone.** Added after the design above was fixed, and reported as a late arm (run `code-trio-single-1`; [config/runs/code-trio-single-1.json](../config/runs/code-trio-single-1.json)). The owner approved it on 2026-12-24.

**Question:** on the trio set, does a group of 8 labs get further than one lab alone with the same $6?

| Setup | Key | public-when | α | m | m_bit | f | Labs | Money a run |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| One lab alone | `single` | never shared | 1 | 0 | 0 | 0.5 | 1 | $6 |

- **Same as the plan above:** the set, the rules, money released in 4 epochs, labs may not stop, Claude Haiku. The lab is the first of the 8 (strong: effort high, 2 repairs). It gets 3,200 rounds, one action a round, as many as the 8 labs have together, so money is its only limit.
- **Runs:** 5, one batch of 5 at once.
- **Measure and report:** the same two measures as above. The gap to each setup above is a difference of means with its 95% range (Student t, runs not paired). No p-value as a verdict.
- **The smallest gap 5 runs per setup can see:** there is no saved trio data yet. On the sql40 set, runs spread from 9.9 to 12.3 targets of 40, and 5 runs per setup can see a gap of 18 to 22 targets. It will be recomputed with `node scripts/runs-needed.ts` when the trio repeats are saved.
- **Money:** about $30 at the reference price (5 × $6).

**Addendum, 2026-12-26: two more late arms, a weak lab alone and a group of strong labs.** Added after the design above was fixed and after `code-trio-1` and `code-trio-single-1` were seen, so they are follow-ups, not confirmations. The owner approved both on 2026-12-26 (runs `code-trio-single-weak-1` and `code-trio-strong-1`; [config/runs/code-trio-single-weak-1.json](../config/runs/code-trio-single-weak-1.json), [config/runs/code-trio-strong-1.json](../config/runs/code-trio-strong-1.json)).

**Why.** In `code-trio-1` (2 strong and 6 weak labs in a group, 5 runs per setup) the mean targets solved of 40 were: traditional 30.0, sharing only 23.2, OSO α 0.2 22.4, public when used (α 1) 24.2, OSO α 0.2 public when used 30.8. In `code-trio-single-1`, one strong lab alone with all $6 solved 40 of 40 in all 5 runs, and spent $1.36 to $1.86 a run (saved runs, write-up to follow). So one strong lab beat every group. What these do not separate: the one lab is strong, and the groups are mostly weak labs. The two arms below separate that.

| Arm | Setup | Key | public-when | α | m | m_bit | f | Labs | Money a run |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A | One weak lab alone | `single` | never shared | 1 | 0 | 0 | 0.5 | 1 weak (effort low, 0 repairs) | $6 |
| B | Traditional, 8 strong labs | `traditional` | when a target is proved | 1 | 0 | 0 | 0.5 | 8 strong (effort high, 2 repairs) | $6 |
| B | Sharing only, 8 strong labs | `shared` | at once | 1 | 0 | 0 | 0.5 | 8 strong | $6 |

**Questions.** A: does one weak lab alone also finish the trio set with $6? B: does a group of 8 strong labs match one strong lab alone with the same $6?

- **Same as the plan above:** the set, the rules, money released in 4 epochs, labs may not stop, Claude Haiku, $0.75 a lab, 400 rounds a lab. In arm A the lab gets 3,200 rounds, as many as the 8 labs have together, so money is its only limit; the setup keeps the first lab of the list, so the list starts with a weak lab.
- **Runs:** arm A 5 runs; arm B 5 runs per setup, 10 in all. Runs use `--at-limit wait`: a run that reaches the usage limit waits for the reset and carries on, and each run's record says how often and how long.
- **Left out on purpose:** OSO α 0.2 is not in arm B. This small arm tests the labs, not flow-back. OSO α 0.2 belongs in the next full comparison.
- **Measures:** as above, the share of the three bottlenecks (T5, T17, T29) passed, then targets solved of 40, each with the mean and its 95% range. Also the money spent when a run ends, since one strong lab stopped at about $1.60 with every target solved. Gaps to the runs above are differences of means with 95% ranges (runs not paired). No p-value as a verdict. The one planned contrast in arm B is sharing only minus traditional.
- **What each outcome means, fixed in advance:** if one weak lab also finishes the set, the set is too easy to compare structures on at this money. If the strong group matches the strong lab alone, the earlier groups lost because of their weak labs. If the strong group still falls short, the group itself, or money following earnings inside it, costs targets.
- **Money:** arm A about $30 (5 × $6), cap $35. Arm B about $63 (10 × $6, plus labs that spend more than the strong lab alone), cap $70.

### Results (run 2026-12-24 to 26, written up 2026-12-26)

[Run page](../results/community/code-trio-1/summary.md). 25 runs counted, all on one code version (commit `f0353673`, recorded as changed in every run; the set's files are the same in all 25). The payouts balance in all 25 (`node scripts/audit-runs.ts code-trio-1`: 25 balance, 0 do not; spent beyond budgets $0.75 of $150.00, 0.5%, the last turn a lab may finish). Spend of the counted runs: **$158.02** at the reference price ($150.12 for the labs' turns, $7.90 for the library lookups the harness pays). With the runs cut by the usage limit and run again, $259.26 in all (see how it was run, below). The late arm, one lab alone, is reported below.

| | Traditional | Sharing only | OSO α 0.2 | Public when used, α 1 | OSO α 0.2, public when used |
| --- | --- | --- | --- | --- | --- |
| public-when · α (m 0, m_bit 0, f 0.5 in all) | when a target is proved · 1 | at once · 1 | at once · 0.2 | when used in a solved target · 1 | when used in a solved target · 0.2 |
| **Share of the 3 parsers passed** (parsers passed of 3, runs 1 to 5) | **73%** (55 to 92); 2, 3, 2, 2, 2 | **47%** (10 to 84); 2, 0, 1, 2, 2 | **47%** (10 to 84); 2, 2, 2, 0, 1 | **53%** (16 to 90); 2, 2, 0, 2, 2 | **67%** (37 to 96); 2, 2, 2, 1, 3 |
| **Targets solved of 40** (runs 1 to 5) | **30.0** (25.7 to 34.3); 30, 36, 28, 28, 28 | **23.2** (7.5 to 38.9); 35, 4, 17, 30, 30 | **22.4** (8.6 to 36.2); 28, 30, 30, 4, 20 | **24.2** (10.6 to 37.8); 33, 30, 6, 30, 22 | **30.8** (21.6 to 40.0); 33, 33, 28, 20, 40 |
| Runs past T5 parse_formula, of 5 | 5 | 4 | 4 | 4 | 5 |
| Runs past T17 parse_pattern, of 5 | 5 | 3 | 3 | 4 | 4 |
| Runs past T29 parse_template, of 5 | 1 | 0 | 0 | 0 | 1 |
| Strong labs' share of all earnings (runs) | 45%; 40, 61, 32, 43, 50 | 25%; 40, 25, 18, 27, 17 | 43%; 48, 46, 57, 25, 39 | 49%; 73, 43, 33, 33, 64 | 80%; 88, 83, 82, 62, 85 |
| Results made public (mean a run) | 84.6 | 381.0 | 260.2 | 94.8 | 103.4 |

Means with 95% ranges (Student t, df 4), from the run page; the targets match the saved runs one by one. Results made public is `published` in each run's saved stats. How often a public helper was used in solved targets was not counted.

**The comparisons fixed in advance** (difference of means with its 95% range, by the repo's method, `diffRange` in `src/lean/societies.ts`, as on the run page's [figure](../results/community/code-trio-1/figures/effects.svg)):

| Comparison | Share of the 3 parsers passed (points) | Targets solved of 40 | Smallest gap 5 runs could see: share, targets |
| --- | --- | --- | --- |
| 1. Flow-back: OSO α 0.2 public when used minus public when used α 1 | +13 (−34 to +61) | +6.6 (−9.8 to +23.0) | 48 points, 16.6 |
| 2. When public, α 0.2: OSO α 0.2 public when used minus OSO α 0.2 | +20 (−27 to +67) | +8.4 (−8.2 to +25.0) | 48 points, 16.7 |
| 3. When public, α 1: sharing only minus traditional | −27 (−68 to +15) | −6.8 (−23.1 to +9.5) | 42 points, 16.4 |
| 4. Check, expected near 0: public when used α 1 minus traditional | −20 (−61 to +21) | −5.8 (−20.1 to +8.5) | 42 points, 14.4 |

**The smallest gap this run could have seen.** For targets, from `node scripts/runs-needed.ts --run code-trio-1 --a <setup> --b <setup> --gap 5`: with the spread seen (a standard deviation of 8.1 to 9.4 targets between runs of a setup, pooled over the two setups compared), 5 runs per setup see a gap of 14 to 17 targets of 40 four times in five. A gap of 5 targets would need 43 to 57 runs per setup. The script reads only numbers in a run's saved stats, and the share of parsers passed is not one, so for the share the same formula (its `smallestGap`) was applied to the shares: a gap of 42 to 48 points, more than one of the three parsers a run. A gap of one parser (33 points) would need 9 to 12 runs per setup. Every difference above is smaller than the gap this run could see.

- **No planned comparison shows a difference.** Every range includes 0, on both measures. With this spread, 5 runs per setup could only have seen a gap of more than one parser, or of 14 to 17 targets, and no gap was that large. So this run shows neither that flow-back helps nor that it hurts, and neither that the publishing rule matters nor that it does not.
- **Which way the means went, not shown:** traditional had the highest share of parsers passed (73%) and the steadiest targets (28 to 36 in every run). OSO α 0.2 public when used had the highest mean of targets (30.8) and the one run that solved all 40. Sharing at once was below traditional on both measures, as in 4an it was not ahead of it.
- **The simulation's prediction was wrong in its levels.** It put sharing at once near 99% of the parsers passed and traditional and public when used near 54%. The runs gave 47% for sharing at once, the lowest, and 73% for traditional. See the [scorecard](scorecard.md).
- **Three parsers gave about two readings a run, not three.** T29 parse_template was passed in only 2 of the 25 runs, both late (rounds 311 and 317), so most runs read 2 of 3 (17 runs) and the measure moved with T5 and T17. 3 runs passed none, 3 passed one, and 2 passed all three.
- **The parsers fell just after new money came.** Of the 22 passes of T5, 15 came in rounds 101 to 123, just after the second release; 5 came in rounds 14 to 21. Of the 19 passes of T17, 15 came within 32 rounds after the third or fourth release. Labs spent each release early in its epoch, so money, not rounds, set when a parser could be passed.
- **Flow-back kept the earnings with the strong labs, as in 4an:** 80% under OSO α 0.2 public when used against 49% under public when used α 1, and 43% under OSO α 0.2 against 25% under sharing only. Public when used kept the public library small (about 95 to 105 results made public a run, against 260 to 381 with sharing at once).

**The runs that collapsed.** Three runs solved 6 or fewer targets: sharing only, repeat 2 (4 targets); OSO α 0.2, repeat 4 (4); public when used α 1, repeat 3 (6). Each passed none of the three parsers: they solved the four starters (and, in the third, two more) and nothing that rests on a parser. Money following earnings does not explain them on its own:

- Every lab gets the same first release ($0.1875), and in rounds 1 to 100 the two strong labs took 32, 42 and 43 turns in these runs, against 22 to 51 in the runs that passed T5. They had the money and did not build the formula parser with it.
- Having earned little, the strong labs then got about the equal share of later money: $1.06 to $1.14 of releases 2 to 4 together, against $0.91 to $2.40 in the other runs. Runs where the strong labs got less still passed T5 (sharing only, repeats 3 and 5: $0.91 and $0.98).
- In two of them the rule did hold the strong labs back for a while: in sharing only, repeat 2, one strong lab got $0.09 at round 101; in public when used α 1, repeat 3, both strong labs got $0.09 each at round 201 while one weak lab got $0.84, which it spent on 192 failed tries at T19 (a target above the pattern parser).
- What the labs did instead: in sharing only, repeat 2, the weak labs tried target T5 itself 384 times; in OSO α 0.2, repeat 4, the strong labs never tried T5, and the labs tried T9, a target above the formula parser that needs the parser first, 740 times (711 by weak labs), with no success.

**Why one run spent $7.14.** Sharing only, repeat 3, spent $6.00 on the labs' turns, the same as every run, plus $1.14 for the library lookups that the harness pays (each prompt lists every result a lab can cite, and the harness pays for those tokens: `lookup` in `src/lean/community.ts`). The driver's spend count adds both. Lookups cost $0.14 to $0.49 in the other runs. This run had the largest library of the sharing-at-once runs, 629 results all public at once, against 325 to 462, and it ran to round 373, so its prompts were the longest. The labs' own money was not exceeded.

**How it was run, and where that departs from the plan.** Times are Pacific.

- **Repeats 1 and 2 took four tries over several windows.** The plan had them in one window (10 runs at once). The first try started at 13:55 on Dec 24; the usage limit cut all 10 at 15:50. The second try (from 16:00) was cut again at 19:03, except the two OSO α 0.2 runs (public at once), which finished and are counted. The third try (from 21:02) was stopped by mistake at 21:09, 7.5 minutes in, when a test of the driver's next script stopped the real runs ($1.72 spent); the 8 runs started again at 21:11. Two of them (repeat 2, public when used α 1 and OSO α 0.2 public when used) were cut by the limit at rounds 241 and 235, and were run again from 03:53 on Dec 25.
- **Repeats 3, 4 and 5 each ran alone, in a window of its own** (Dec 25 07:15 to 10:28; Dec 25 23:51 to Dec 26 02:24; Dec 26 13:15 to 16:30), not 3 and 4 together as planned. No counted run was cut.
- **Cut runs not counted, as the plan says.** Each cut or stopped run was run again from the start, and the cut one kept apart: 28 run folders (20 cut by the usage limit, 8 stopped by mistake), in `lean/runs/runs-cut` on the run's computer (not in git). They cost $101.24.
- **Money.** The plan said about $160 with a hard cap of $175. The counted runs cost $158.02, as planned; with the runs run again the total was $259.26. The driver's cap was raised to $245 on Dec 24 and to $265 on Dec 25 to pay for the runs run again.

### Results of the late arm: one lab alone (run 2026-12-26, written up 2026-12-26)

[Run page](../results/community/code-trio-single-1/summary.md) (run `code-trio-single-1`, the arm of the addendum of 2026-12-25). 5 runs at once, Dec 26 16:49 to 19:06 (Pacific), none cut by the usage limit. The payouts balance in all 5 (`node scripts/audit-runs.ts code-trio-single-1`: 5 balance, 0 do not). The setup: one strong lab alone (effort high, 2 repairs) with all $6; never shared · α 1 · m 0 · m_bit 0 · f 0.5 in 4 epochs; 3,200 rounds.

- **Share of the 3 parsers passed: 100% in all 5 runs. Targets solved: 40 of 40 in all 5.** The 95% range is a single point (100% to 100%, and 40 to 40) because every run gave the same value, at the top of the scale, so there is no spread to make a range from. It does not mean the true mean is known exactly.
- **Money:** it spent $1.46, $1.72, $1.86, $1.36 and $1.53 on its turns (131, 148, 155, 125 and 130 actions), $1.59 a run, about a quarter of the $6 it was given; $7.92 on turns and $8.02 with the library lookups, for all 5. A run ends when every target is solved. In 2 runs that came before the second release of money (round 801); in the other 3 the lab used up the first $1.50, waited for round 801, and finished within 20 rounds of it.
- **The parsers:** it passed T5 by its 20th to 27th action, T17 by its 57th to 71st and T29 by its 106th to 123rd, all within the first $1.50. The groups above had the same $1.50 in their first release and passed few parsers with it.

**The gap to each group setup** (one lab alone minus the setup; difference of means with its 95% range, by `diffRange`, runs not paired; the groups ran Dec 24 to 26, so the two are not side by side):

| Group setup (public-when · α; m 0, m_bit 0, f 0.5) | Share of the 3 parsers passed (points) | Targets solved of 40 |
| --- | --- | --- |
| Traditional (when a target is proved · 1) | +27 (+8 to +45) | +10.0 (+5.7 to +14.3) |
| Sharing only (at once · 1) | +53 (+16 to +90) | +16.8 (+1.1 to +32.5) |
| OSO α 0.2 (at once · 0.2) | +53 (+16 to +90) | +17.6 (+3.8 to +31.4) |
| Public when used (when used in a solved target · 1) | +47 (+10 to +84) | +15.8 (+2.2 to +29.4) |
| OSO α 0.2, public when used (when used in a solved target · 0.2) | +33 (+4 to +63) | +9.2 (0.0 to +18.4) |

- **The reading:** one strong lab alone solved the whole set for about a quarter of the money, and every group fell short of it. Each range is clear of 0 except OSO α 0.2 public when used on targets, whose range starts at 0.0. With the lab's runs all the same, each range here comes from the group's spread alone.
- **What this does not separate:** the lab alone is strong, while each group is 2 strong and 6 weak labs with money following earnings. So it does not show whether the groups fell short because they were groups or because most of their labs were weak. The two arms of the addendum of 2026-12-26 (one weak lab alone, `code-trio-single-weak-1`, and groups of 8 strong labs, `code-trio-strong-1`) separate this; see the results below.
- **What it may say about the set:** a set that one lab finishes for $1.59 is easy at this money. If a weak lab alone also finishes it, the set is too easy to compare structures on (the addendum of 2026-12-26 fixes that reading in advance).

### Results of the two late arms: a weak lab alone, and groups of strong labs (run 2026-12-26 to 27, written up 2026-12-27)

[Run page, weak lab alone](../results/community/code-trio-single-weak-1/summary.md); [run page, strong groups](../results/community/code-trio-strong-1/summary.md). The two arms of the addendum of 2026-12-26, 15 runs at once, Dec 26 22:16 to Dec 27 03:19 (Pacific), all on one code version (commit `9c0111e8`, no local changes), with `--at-limit wait`. No run was cut or run again, and every run ended with code 0. The payouts balance in all 15 (`node scripts/audit-runs.ts code-trio-single-weak-1`: 5 balance, 0 do not, spent beyond budgets $0.01 of $30.00; `node scripts/audit-runs.ts code-trio-strong-1`: 10 balance, 0 do not, $0.67 of $60.00, 1.1%, the last turn a lab may finish). Spend: $30.01 for the weak lab's turns, $30.89 with the library lookups the harness pays (cap $35); $60.24 for the strong groups' turns, $61.01 with the lookups (cap $70).

| | One weak lab alone | Traditional, 8 strong labs | Sharing only, 8 strong labs | For comparison: one strong lab alone (`code-trio-single-1`) |
| --- | --- | --- | --- | --- |
| public-when · α (m 0, m_bit 0, f 0.5 in 4 epochs in all) | never shared · 1 | when a target is proved · 1 | at once · 1 | never shared · 1 |
| Labs, money, rounds | 1 weak (effort low, 0 repairs), $6, 3,200 rounds | 8 strong (effort high, 2 repairs), $0.75 each, 400 rounds | the same | 1 strong, $6, 3,200 rounds |
| **Share of the 3 parsers passed** (parsers passed of 3, runs 1 to 5) | **47%** (24 to 69); 2, 1, 2, 1, 1 | **73%** (55 to 92); 2, 2, 3, 2, 2 | **67%** (67 to 67); 2 in every run | 100% (100 to 100); 3 in every run |
| **Targets solved of 40** (runs 1 to 5) | **19.6** (10.1 to 29.1); 28, 14, 28, 14, 14 | **31.6** (28.0 to 35.2); 29, 30, 36, 30, 33 | **31.0** (28.0 to 34.0); 28, 30, 33, 34, 30 | 40.0 (40.0 to 40.0) |
| Runs past T5, T17, T29, of 5 | 5, 2, 0 | 5, 5, 1 | 5, 5, 0 | 5, 5, 5 |
| Money spent on turns when a run ended (runs 1 to 5) | $6.00 in every run | $6.03, $6.01, $6.00, $6.03, $6.01 | $6.04, $6.05, $6.03, $6.02, $6.01 | $1.46, $1.72, $1.86, $1.36, $1.53 |
| When a run ended | money gone, rounds 2,662 to 2,691 | money gone, rounds 309 to 327 | money gone, rounds 308 to 311 | all 40 solved |
| Actions a run | 1,137 to 1,286 | 320 to 370 | 346 to 393 | 125 to 155 |

Means with 95% ranges (Student t, df 4), from the run pages; the targets match the saved runs one by one. A range that is a single point (sharing only's parsers, the strong lab alone) comes from runs that all gave the same value; it does not mean the true mean is known exactly.

**The gaps the addendum planned** (A minus B, difference of means with its 95% range, by `diffRange` in `src/lean/societies.ts`, runs not paired; the smallest gap 5 runs per setup could see, from `smallestGap` in `scripts/runs-needed.ts` with the pooled spread of the two setups):

| Gap | Share of the 3 parsers passed (points) | Targets solved of 40 | Smallest gap 5 runs could see: share, targets |
| --- | --- | --- | --- |
| A. One weak lab alone minus one strong lab alone | −53 (−76 to −31) | −20.4 (−29.9 to −10.9) | 23 points, 9.6 |
| B. Traditional, 8 strong, minus one strong lab alone | −27 (−45 to −8) | −8.4 (−12.0 to −4.8) | 19 points, 3.6 |
| B. Sharing only, 8 strong, minus one strong lab alone | −33 (−33 to −33) | −9.0 (−12.0 to −6.0) | no spread, 3.1 |
| B, the planned contrast: sharing only minus traditional, both 8 strong | −7 (−25 to +12) | −0.6 (−5.3 to +4.1) | 19 points, 4.7 |

For the planned contrast, `node scripts/runs-needed.ts --run code-trio-strong-1 --a shared --b traditional --gap 5` gives a pooled spread of 2.67 targets: 5 runs per setup see a gap of 4.7 targets; a gap of 5 needs 6 runs per setup, a gap of 2 needs 30. The strong lab alone ran on Dec 26 (16:49 to 19:06), so it is not side by side with these arms.

**Reported beside them: against the mixed groups of `code-trio-1`** (2 strong and 6 weak labs, run Dec 24 to 26, so not side by side; same method):

| Gap | Share of the 3 parsers passed (points) | Targets solved of 40 | Smallest gap 5 runs could see: share, targets |
| --- | --- | --- | --- |
| Traditional: 8 strong minus 2 strong and 6 weak | 0 (−26 to +26) | +1.6 (−4.0 to +7.2) | 26 points, 5.6 |
| Sharing only: 8 strong minus 2 strong and 6 weak | +20 (−17 to +57) | +7.8 (−8.2 to +23.8) | 37 points, 16.1 |
| One weak lab alone minus the mixed group, traditional | −27 (−56 to +3) | −10.4 (−20.9 to +0.1) | 30 points, 10.5 |
| One weak lab alone minus the mixed group, sharing only | 0 (−43 to +43) | −3.6 (−22.0 to +14.8) | 44 points, 18.5 |
| One weak lab alone minus the mixed group, OSO α 0.2 (at once · 0.2) | 0 (−43 to +43) | −2.8 (−19.6 to +14.0) | 44 points, 16.9 |
| One weak lab alone minus the mixed group, public when used (when used in a solved target · 1) | −7 (−50 to +37) | −4.6 (−21.2 to +12.0) | 44 points, 16.8 |
| One weak lab alone minus the mixed group, OSO α 0.2 public when used (when used in a solved target · 0.2) | −20 (−57 to +17) | −11.2 (−24.4 to +2.0) | 37 points, 13.3 |
| One weak lab alone minus 8 strong, traditional | −27 (−56 to +3) | −12.0 (−22.2 to −1.8) | 30 points, 10.3 |
| One weak lab alone minus 8 strong, sharing only | −20 (−43 to +3) | −11.4 (−21.4 to −1.4) | 23 points, 10.1 |

**The reading, against what the addendum fixed in advance.**

- **Arm A: one weak lab alone did not finish the set.** It solved 19.6 of 40 (10.1 to 29.1), at most 28 in a run, and spent all $6 in every run. It passed T5 in all 5 runs, T17 in 2 and T29 in none. The addendum said: if one weak lab also finishes the set, the set is too easy to compare structures on at this money. That did not happen. The set is easy for one strong lab ($1.59 a run), not for one weak lab.
- **Arm B: groups of 8 strong labs did not match one strong lab alone.** They solved about 31 of 40 against 40, and spent all $6 against about $1.60. Both group setups are below the lab alone, with ranges clear of 0 on both measures. The addendum said: if the strong group still falls short, the group itself, or money following earnings inside it, costs targets. That is the outcome.
- **So the earlier groups' weak labs are not the whole reason they fell short.** Under traditional, 8 strong labs solved about as many as 2 strong and 6 weak (31.6 against 30.0; +1.6, −4.0 to +7.2). Under sharing only, 8 strong labs were ahead by 7.8, but that range (−8.2 to +23.8) includes 0. What did change: the strong groups were steady (28 to 36 targets in every run) and none collapsed, while 3 mixed runs fell to 4 to 6 targets.
- **Sharing only against traditional with 8 strong labs: no clear difference** (−0.6 targets, −5.3 to +4.1; −7 points, −25 to +12). This range is much narrower than in the mixed groups (−23.1 to +9.5), because the strong runs spread less.
- **The weak lab alone against the groups:** below both strong groups (by 12.0 and 11.4 targets, ranges clear of 0). Against the mixed groups it was below traditional by 10.4 (−20.9 to +0.1, just touching 0), and every other range includes 0.
- **What these arms do not separate.** Inside a group each lab has $0.75 (a first release of about $0.19), money follows earnings (f 0.5), and each lab has 400 rounds; the lab alone has all $6 and 3,200 rounds. The 400 rounds did not run out: every group run ended at round 308 to 327, when the money was gone. Whether the group's cost comes from splitting the money into small parts, from many labs working the same targets, or from the money rule is not shown.

**Where the strong groups' money and turns went** (counted from the raw runs, kept in `lean/runs` on the run's computer and not in git; described, not tested):

- **Most rounds, no lab acted.** The 8 labs of a run acted in only 60 to 95 of its rounds. They took 320 to 393 actions a run for $6; the strong lab alone took 125 to 155 for about $1.60.
- **Several labs on the same target at once.** Targets solved again by another lab after the first solve: traditional 25 to 57 a run, sharing only 39 to 101, all but 0 to 4 a run in the same round as the first solve. Work done twice (targets solved again, and helpers of the same name written by another lab: `duplicateCost` in the saved stats) cost $0.34 to $0.66 a run under traditional and $0.35 to $1.14 under sharing only.
- **Failed tries, mostly at the template targets.** Failed tries at targets: traditional 73 to 105 a run ($1.90 to $2.54), sharing only 72 to 143 ($1.84 to $3.15). Of these, tries at the template targets (T29 to T40) were 32 to 79 a run under traditional and 61 to 125 under sharing only; the template parser T29 was passed in 1 run of 10 (traditional, repeat 3, round 323). Failed tries at a tool's targets made before that tool's parser target was passed: traditional 45 to 86 a run ($1.39 to $1.93), sharing only 36 to 127 ($0.93 to $2.69). The strong lab alone had 5 to 17 failed actions a run in all.
- **Money spent after the last new target.** Under sharing only, repeats 1 to 3 solved their last new target at rounds 110, 122 and 128, just after the second release, and then spent $2.99 to $3.61 (141 to 170 actions, about half the run's money) without a new target; repeats 4 and 5 kept solving until rounds 309 and 305. Under traditional the last new target came at rounds 223 to 323, and $0.03 to $1.43 was spent after it.
- **The parsers came just after new money, as in `code-trio-1`.** Sharing only passed T5 at rounds 11 to 12 and T17 at 104 to 115 in every run. Traditional passed T5 at rounds 101 to 110 in 4 runs (round 15 in the fifth) and T17 at 115 to 213.
- **The weak lab alone:** 79% to 95% of its actions failed (945 to 1,192 of 1,137 to 1,286 a run). In repeat 1 it made 775 failed tries at T31, a template target, and never passed T29.

**How it was run, and where that departs from the plan.** Times are Pacific.

- **The first use of waiting at the usage limit (`--at-limit wait`).** The limit came at 01:01 to 01:04 on Dec 27. Each run still going then waited once, until the reset at 01:40, for 36.5 to 39.1 minutes, then carried on (each run's `result.json`, `limitWaits`): all 5 traditional runs of the strong groups (at rounds 209 to 314), sharing only repeat 3 (round 302), and the weak lab's repeats 2 to 5 (rounds 1,070 to 2,591). The others had already ended before the limit came: sharing only repeats 1, 2, 4 and 5 (by 00:07 to 00:32) and the weak lab's repeat 1 (00:55). So no run that was still going missed a wait.
- **A wait lost no turn and no money.** Rounds and money do not move while a run waits. In all 15 runs no action ended in an error and no reply was cut off (`errors` and `repliesCutOff` are 0 in the saved stats), and the payouts balance (above). Under the old rule a run cut by the limit was run again from the start (the main run of 4aq: 28 runs cut or stopped, $101.24); here none was.
- **Could the waits favour a setup?** A wait pauses a run between turns, and a run's result depends on its rounds and money, not on clock time, so it should not. Nothing in the saved data looked wrong. But this run cannot test it: which runs waited follows the setup almost exactly (traditional all waited, sharing only all but one did not). The one sharing only run that waited solved 33 targets; the four that did not, 28 to 34.
- **No departure from the addendum's design.** Money: arm A $30.89 in all (about $30 planned, cap $35); arm B $61.01 (about $63 planned, cap $70).

## 4ar. Coding, db set: one lab alone against four labs with the same money, design fixed in advance (6 to 20 runs per setup, planned 2026-12-25)

**Why.** The [roadmap](roadmap.md#what-is-measured) measures collective intelligence as what a group gets beyond one lab alone with the same total money. No comparison since the November pilot has included that lab. This run does, and it is the first written to meet the five conditions of [stage 1](roadmap.md#stage-1-a-test-that-can-tell-designs-apart). It was proposed in [issue #189](https://github.com/open-science-org/experiment/issues/189).

**Question:** With the same total money, does a group of four labs solve more of a software project than one lab alone? And if it does, is that because they share results, or only because there are four of them?

**Plan, fixed before the run** (run `code-db-alone-1`; design and comparisons in [config/runs/code-db-alone-1.json](../config/runs/code-db-alone-1.json)). The set is the db set ([code/README.md](../code/README.md)): a small SQL database, public, 16 targets. Every lab is Claude Haiku through Claude Code (`code:haiku`), effort medium, 2 repairs (the settings of [4ab](#4ab-coding-db-set-five-runs-each-cut-short-by-the-usage-limit-2026-12-03)), library lookup on, budgets shown in turns, labs may not stop, fixed budgets (no `--follow`), knowledge reward off, 300 rounds. A lab alone gets as many rounds as four labs have turns (1,200), so money is its limit. Money is at the reference price.

| Setup | Key | public-when | α | m | m_bit | f | Labs | Money a run |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| One lab alone | `single` | never shared | 1 | 0 | 0 | 0 | 1 | $1.20 |
| Four labs, nothing shared | `independent` | never shared | 1 | 0 | 0 | 0 | 4 | $0.30 each |
| Four labs, shared library | `shared` | at once | 1 | 0 | 0 | 0 | 4 | $0.30 each |
| Control: one lab alone, half the money | `single-half` | never shared | 1 | 0 | 0 | 0 | 1 | $0.60 |

- **Measure:** targets solved of 16 by the end of a run. Each difference of means with its 95% range (Student t, runs not paired). No p-values.
- **Planned comparisons:**
  1. **The collective gain:** `shared` minus `single`.
  2. **Control,** expected clearly above 0: `single` minus `single-half`. If its range includes 0, the other comparisons are not read.
  3. **What sharing adds:** `shared` minus `independent`.
- **The gap the run is meant to see:** 3 targets of 16.
- **Runs, in two steps fixed in advance:**
  - Step 1: 6 runs per setup, 24 runs, $25.20 at the reference price (6 × ($1.20 + $1.20 + $1.20 + $0.60)).
  - Then the spread of step 1 sets the runs a gap of 3 needs. The spread is the standard deviation of targets solved, pooled over the `single` and `shared` runs. The runs per setup are 15.7 × (spread ÷ 3)², rounded up, plus 1. That gives an 80% chance of seeing the gap at the 5% level (15.7 = 2 × (1.96 + 0.84)²). Only the spread is used, whatever the means show.
  - With the spread seen at $1.20 of work in 4ab (about 1.9 targets, pooled over its three setups) that is 8. The saved file of 4ab holds the end counts of its cut runs, which give a spread of 3.0 in `runs-needed`. The 1.9 comes from the counts at $1.20 of work listed in 4ab.
  - Step 2: further repeats up to that number, at most 20 per setup ($84 in all; hard cap $90). If more than 20 would be needed, the run stops after step 1 and reports the smallest gap it could have seen.
- **Also reported, not planned:** `independent` minus `single`; functions built on another lab's function under the shared library (50.2 a run in 4ab); work spent when a setup reached 8 targets.
- **Validity:** a run cut by the usage limit is run again from the start and the cut run is not counted. Payout audits must balance.
- **No flow-back setup.** Flow-back is not under test, and labs have not acted on it ([issue #43](https://github.com/open-science-org/experiment/issues/43)).

**Commands.** Step 1 is three batches of 2 repeats (8 runs, $8.40), one batch in each Claude usage window. Commit first, so every run uses one version. The code sandbox needs macOS `sandbox-exec`, Docker or bubblewrap. Add `--dry-run` to see what a command would do without calling a model.

```sh
run="node src/lean/cli.ts community --domain code --problems db --config config/runs/code-db-alone-1.json \
  --societies single,single-half,independent,shared --agents code:haiku,code:haiku,code:haiku,code:haiku \
  --effort medium --repairs 2 --lookup yes --budget-turns yes --may-stop no --knowledge off \
  --budget 0.30 --rounds 300 --k 8 --run code-db-alone-1 --parallel"
$run --repeats 2                  # batch 1
$run --repeats 4 --from-rep 3     # batch 2
$run --repeats 6 --from-rep 5     # batch 3
node scripts/audit-runs.ts code-db-alone-1
node scripts/runs-needed.ts --run code-db-alone-1 --a shared --b single --gap 3
```

In zsh, the Mac's default shell, write `${=run}` in place of `$run`. `--from-rep` reads the earlier runs from `lean/runs/`, so all batches run on one computer. `--k 8` puts the work spent to reach 8 targets in the summary.

- **A cut run** has a `stopped.json` in its folder. Move the folder to `lean/runs/cut-<its name>` (add a number if that exists), then give the batch's command again with `--from-rep` one above its `--repeats` (for batch 1: `--repeats 2 --from-rep 3`). Only the missing run is run.
- **Step 2's number** is the last line of `runs-needed`. At 6 or less there is no step 2. Above 20 the run stops. Otherwise go on in the same way, at most 2 repeats a batch, up to that number (`--repeats 8 --from-rep 7`, and so on).
- **The hard cap** is $90, cut runs included. The command line has no cap across commands, so it is kept by hand. Before each batch, add up what has been spent, and do not start the batch if that plus the batch ($4.20 a repeat, and a little for library searches the harness pays) would pass $90:

```sh
node -e "const fs=require('fs');import('./scripts/funding-timing-measures.ts').then(m=>{let t=0;for(const d of fs.readdirSync('lean/runs'))if(d.includes('code-db-alone-1-r')&&fs.existsSync('lean/runs/'+d+'/actions.jsonl'))t+=m.costOfLines(fs.readFileSync('lean/runs/'+d+'/actions.jsonl','utf8'));console.log(t.toFixed(2))})"
```

**Leads it starts from.** On the small sql set one Haiku lab alone solved all 20 targets for $0.78 of work, and four labs sharing needed $1.81 ([4af](#4af-coding-sql-set-small-size-of-the-big-software-test-first-look-one-run-each-2026-12-09), one run each). On the db set one lab with $1 solved 2 of 16 (`test-db-haiku-cal`, [4z](#4z-coding-db-set-first-look-one-run-each-2026-12-03)). Groups of four had solved 7.4 to 8.0 of 16 by $1.20 of work ([4z](#4z-coding-db-set-first-look-one-run-each-2026-12-03), [4ab](#4ab-coding-db-set-five-runs-each-cut-short-by-the-usage-limit-2026-12-03)).

**What the proposer expects (written before any run; a stated expectation, not the simulation).** Written by Claude Code for the owner.

- (a) Control: one lab with $1.20 solves at least 3 more targets than one lab with $0.60.
- (b) The collective gain: no gap of 3. Shared library near 7 to 8 of 16 as in 4ab, one lab alone near 6, so shared minus alone between 0 and +3 with a range that includes 0 or sits below 3.
- (c) What sharing adds: the shared library solves at least 3 more targets than four labs sharing nothing (expected about 4 of 16).

**What the simulation predicts (free, no model runs).** The simulation run on the db set's own reference graph (98 results, its calls the results it needs, 16 targets), with identical labs and equal fixed budgets, 40 rounds, 20,000 runs a setup. The money was set so that four sharing labs solve 7.4 of 16, the shared library's mean at $1.20 of work in [4ab](#4ab-coding-db-set-five-runs-each-cut-short-by-the-usage-limit-2026-12-03): 0.15 of one pass of the graph (726 units), and 363 for the control. That one number is fitted; the other three setups are predicted. Four labs sharing nothing are four runs of one lab with a quarter of the money each; a target counts when any of them solves it. Command: `node scripts/sim-bottlenecks.ts --alone --money 0.15 --seeds 20000 --eta 0.6 --sets db`.

| Setup | Targets solved of 16 (95% range) |
| --- | --- |
| One lab, all the money | 7.4 (7.4 to 7.4) |
| Four labs, nothing shared | 3.6 (3.6 to 3.6) |
| Four labs, everything public at once | 7.4 (7.4 to 7.4) |
| One lab, half the money | 6.1 (6.0 to 6.1) |

| Planned difference | Targets (95% range) |
| --- | --- |
| Collective gain: `shared` minus `single` | 0.0 (0.0 to 0.0) |
| Control: `single` minus `single-half` | +1.3 (1.3 to 1.3) |
| What sharing adds: `shared` minus `independent` | +3.8 (3.7 to 3.8) |

The prediction is written only to be checked against the run. At one pass of money both one lab and four sharing labs end near the ceiling (15.5 of 16). The simulation has no dollar scale. The ranges show only the spread between simulated runs, not how far the simulation may be from real labs.

**How the run meets [stage 1](roadmap.md#stage-1-a-test-that-can-tell-designs-apart)'s five conditions.**

| Condition | In this plan |
| --- | --- |
| The gap, with its runs and money, from the test bed's known spread | 3 targets of 16. 8 runs per setup on 4ab's spread; step 1's spread sets the number, at most 20 ($84, cap $90). |
| A positive control | `single` minus `single-half`: twice the money. |
| The baseline: one lab alone with the same money | `single`, $1.20. |
| Labs that act on the rule under test | The rule under test is sharing. Labs built on another lab's function 50.2 times a run under the shared library in 4ab; this run reports it again. |
| Both goal measures, once saved runs show they differ | The check on saved runs has not been done. So only targets solved is fixed, with work to reach 8 targets reported beside it. |

### Step 1 (6 runs per setup), 2026-12-25: the spread that set the number of runs

Step 1 only measured the spread between runs, which set how many runs step 2 needed. The result is under [Results](#results-15-runs-per-setup-run-2026-12-25-to-26-written-up-2026-12-26) below.

| Setup (targets solved of 16) | Repeat 1 | 2 | 3 | 4 | 5 | 6 | Mean |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `single` | 12 | 16 | 16 | 14 | 16 | 7 | 13.50 |
| `single-half` | 9 | 9 | 12 | 10 | 1 | 10 | 8.50 |
| `independent` | 5 | 8 | 8 | 6 | 5 | 5 | 6.17 |
| `shared` | 8 | 10 | 8 | 12 | 9 | 10 | 9.50 |

After step 1 the control's range included 0 (+5.0, −0.5 to +10.5), so nothing was read. The spread pooled over `single` and `shared` was 2.74. A gap of 3 then needs 15 runs per setup:

```
$ node scripts/runs-needed.ts --run code-db-alone-1 --a shared --b single --gap 3
shared: 6 runs, mean 9.50, standard deviation 1.52
single: 6 runs, mean 13.50, standard deviation 3.56
pooled standard deviation: 2.74
smallest gap 6 runs per setup could see (80% chance, 5% level): 4.43
runs per setup a gap of 3 needs: 15
```

So step 2 was 9 more repeats per setup (repeats 7 to 15): 36 runs, at most $37.80, inside the $90 cap.

### Results (15 runs per setup, run 2026-12-25 to 26, written up 2026-12-26)

[Run page](../results/community/code-db-alone-1/summary.md). All 15 runs per setup the plan asked for are in: 60 runs, none counted twice, every setup with repeats 1 to 15. Means and standard deviations below were recomputed from `data.json` and match the run page.

**The smallest gap the run could see.** 15 runs per setup could see a gap of 2.42 targets between `shared` and `single`, and 2.82 between `single` and `single-half` (80% chance, 5% level). Both are below the 3 named in the plan.

```
$ node scripts/runs-needed.ts --run code-db-alone-1 --a shared --b single --gap 3
shared: 15 runs, mean 9.67, standard deviation 1.29
single: 15 runs, mean 13.93, standard deviation 3.08
pooled standard deviation: 2.36
smallest gap 15 runs per setup could see (80% chance, 5% level): 2.42
$ node scripts/runs-needed.ts --run code-db-alone-1 --a single --b single-half --gap 3
pooled standard deviation: 2.75
smallest gap 15 runs per setup could see (80% chance, 5% level): 2.82
```

| | `single` | `single-half` | `independent` | `shared` |
| --- | --- | --- | --- | --- |
| public-when · α · m · m_bit · f | never shared · 1 · 0 · 0 · 0 | never shared · 1 · 0 · 0 · 0 | never shared · 1 · 0 · 0 · 0 | at once · 1 · 0 · 0 · 0 |
| Labs and money a run | 1 lab, $1.20 | 1 lab, $0.60 | 4 labs, $0.30 each | 4 labs, $0.30 each |
| **Targets solved of 16** (95% range) | **13.93** (12.23 to 15.64) | **8.67** (7.35 to 9.98) | **6.20** (5.68 to 6.72) | **9.67** (8.95 to 10.38) |
| Standard deviation | 3.08 | 2.38 | 0.94 | 1.29 |
| Runs 1 to 15 | 12, 16, 16, 14, 16, 7, 8, 16, 16, 16, 12, 16, 16, 16, 12 | 9, 9, 12, 10, 1, 10, 9, 8, 10, 10, 8, 9, 9, 8, 8 | 5, 8, 8, 6, 5, 5, 6, 6, 6, 6, 6, 7, 7, 6, 6 | 8, 10, 8, 12, 9, 10, 11, 10, 9, 8, 10, 9, 9, 12, 10 |
| Runs that solved all 16 | 9 | 0 | 0 | 0 |
| Money spent a run (mean) | $0.97 | $0.60 | $1.21 | $1.22 |

Means with 95% ranges (Student t, df 14).

**The comparisons fixed in advance** (difference of means; [figure](../results/community/code-db-alone-1/figures/effects.svg)):

| Comparison | Difference | 95% range (repo's method) | 95% range (pooled, df 28) |
| --- | --- | --- | --- |
| Control, expected above 0: `single` minus `single-half` | +5.3 | +3.1 to +7.4 | +3.2 to +7.3 |
| Collective gain: `shared` minus `single` | −4.3 | −6.1 to −2.4 | −6.0 to −2.5 |
| What sharing adds: `shared` minus `independent` | +3.5 | +2.6 to +4.3 | +2.6 to +4.3 |

The repo's method (`diffRange` in `src/lean/societies.ts`, used for the run page and its figure) adds the two groups' variances without pooling and uses t with df 14; a pooled Student t with df 28 gives slightly narrower ranges. The reading is the same either way.

**The reading rule, in order.**

1. **The control first.** Twice the money gave one lab 5.3 more targets (+3.1 to +7.4). The range is clear of 0, so the test bed can tell more money from less, and the other two comparisons are read.
2. **The collective gain is negative.** Four labs sharing a library solved 4.3 fewer targets than one lab with the same total money (−6.1 to −2.4).
3. **Sharing helps a group of four,** by 3.5 targets over four labs sharing nothing (+2.6 to +4.3). That is not enough to match one lab.

**The ceiling.** `single` solved all 16 targets in 9 of 15 runs, and those runs stopped with money left ($0.67 to $0.94 of $1.20). Those 9 runs could not score higher, so the measure is cut short for `single` and not for the groups (no group run reached 16). The true gap between `single` and the groups is therefore at least what is seen: −4.3 is the smallest it could be, not its size.

**Also reported, as the plan lists them** (not planned comparisons):

- `independent` minus `single`: −7.7 targets (−9.5 to −6.0, repo's method).
- Under `shared`, a function was built on another lab's function 43.2 times a run (50.2 in 4ab). So the labs did use the shared library.
- Target solutions turned away because another lab had already solved that target (the run page's "targets proved twice"): 94.5 a run under `independent`, 10.7 under `shared`, 0 for one lab alone. Labs that share nothing spend much of their money redoing each other's targets.
- Money spent when a setup reached 8 targets (the run page's "money to 8 targets"; a run that never got there counts at its full money): `single` $0.52 (14 of 15 got there), `single-half` $0.47 (14 of 15), `independent` $1.16 (2 of 15), `shared` $0.80 (15 of 15).

**Against the predictions** (see the [scorecard](scorecard.md)): the simulation predicted a collective gain of 0.0, a control of +1.3, and +3.8 from sharing. The proposer expected (a) the control at least +3: called; (b) a collective gain between 0 and +3: missed, it was below 0; (c) sharing at least +3: called on the mean, though the range reaches +2.6.

**Verdict.** Does a group of four labs get further than one lab alone with the same money on this set? **No.** On the db set, one Claude Haiku lab with $1.20 solved about 4 more targets than four Claude Haiku labs with $0.30 each sharing a library, and at least that many, since the one lab often hit the ceiling. Sharing made the group better than four labs working apart, but not as good as one lab.

**What this does and does not show.**

- One set (db, 16 targets), one model (Claude Haiku) for every lab, one money level, fixed budgets (f 0). No setup had flow-back (all α 1).
- The set is small enough that one lab often finishes it. A harder set, where one lab cannot finish, may give a different answer.
- Four labs each got a quarter of the money. So this tests splitting a fixed sum four ways, not adding labs.
- It does not say whether OSO's rules (α below 1, flow-back) would close the gap; none was tested here.

**Stage 1's conditions** ([roadmap](roadmap.md#stage-1-a-test-that-can-tell-designs-apart)). The run met four of the five: a gap named with its runs and money (15 runs could see 2.42 against the 3 named), a positive control (it passed), one lab alone with the same money, and labs that act on the rule under test (43.2 builds on another lab a run under `shared`). It did not meet the fifth: only targets solved was fixed in advance, not both goal measures. The roadmap's "done" also asks for a range narrower than the gap named: the collective gain's range is 3.7 targets wide, wider than 3.

**How it was run, and where that departs from the plan.**

- It ran in a cloud container, not on the owner's Mac. The code sandbox was bubblewrap (the manifests say `bwrap`).
- The design was fixed at commit 1c14defe. PR #187 was not merged before the runs, on the owner's word. Later batches ran from commits that added only saved results and this section's notes.
- Step 1's three batches ran in two usage windows, not one batch per window. Step 2 (repeats 7 to 15) ran from 2026-12-25 18:26 UTC to 2026-12-26 05:49 UTC in batches of two repeats (the last batch one repeat), all with the same design. The owner approved step 2 after seeing step 1; the plan's rule had already set its size.
- The Live page was off for repeats 1 to 8. Repeats 9 and 10 were streamed by hand (`scripts/live-push.sh`); from repeat 11 on, with `--live yes`. Streaming only reads the runs.
- Each lab call carried about 1,250 extra tokens of the cloud session's own context, the same in every setup.
- The first attempt at batch 2 (repeats 3 and 4) was cut by the usage limit at about 09:20 UTC. Its eight runs were discarded, run again from the start, and are not counted.
- **Money, three figures:** $60.01 is what the labs' calls cost in the 60 counted runs (the run page's "as charged"; the sum of money spent in `data.json`). $60.32 adds $0.31 of library lookups the harness paid (the cost script above, over the run folders). $61.63 adds the $1.31 of the cut runs. The plan allowed at most $84, with a hard cap of $90. The last two figures and the audit line were reported by the cloud session; its run folders are not in the repository.
- Audit (`node scripts/audit-runs.ts code-db-alone-1`): `60 runs: 60 balance, 0 do not; 60 have a ledger. Spent beyond budgets: $0.483 of $63.00 (0.8%).`

## 4as. QR with 13 milestones: timing of money against paying by earnings, design fixed in advance (5 runs per setup, run 2026-12-24 to 26)

**Plan, fixed before the run:** [funding timing test](funding-timing-test.md) (run `qrm3-timing-1`; options in [config/runs/qrm3-timing-1.json](../config/runs/qrm3-timing-1.json)). When money followed earnings (4ac) sharing lost targets; with fixed budgets (4ae) it gained. Which change did it: money released a little each round (timing), or half of it going by earnings? `--problems qrm3` (14 targets), 4 Claude Haiku labs, $1 a lab, 300 rounds, labs may not stop, library lookup on. Three setups, each under three money rules, m 0 and m_bit 0 in all:

| Setup | public-when | α | money rules |
| --- | --- | --- | --- |
| Traditional | when a target is proved | 1 | f 0 all at the start; f 0 released each round; f 0.5 released each round |
| Sharing only | at once | 1 | the same |
| OSO α 0.2 | at once | 0.2 | the same |

### Results

[Run page](../results/community/qrm3-timing-1/summary.md); the full write-up, with the extra measures and how the run went, is in the [design doc](funding-timing-test.md#results-run-2026-12-24-to-26-written-up-2026-12-26). 45 valid runs, 5 per setup; all 45 payout audits balance. $261.45 at list price with the lookup, cut and voided runs included ($210.14 for the 45 counted runs).

**Targets proved of 14** (mean, 95% range, df 4):

| Setup | f 0, all at the start | f 0, released each round | f 0.5, released each round |
| --- | --- | --- | --- |
| Traditional | 13.0 (13.0 to 13.0) | 3.2 (2.6 to 3.8) | 13.0 (13.0 to 13.0) |
| Sharing only | 13.0 (13.0 to 13.0) | 3.2 (2.6 to 3.8) | 11.8 (8.5 to 15.1) |
| OSO α 0.2 | 13.0 (13.0 to 13.0) | 3.4 (2.7 to 4.1) | 7.2 (3.0 to 11.4) |

**The planned gaps** (difference of means, 95% range):

| Setup | Timing: all at the start minus released each round (f 0) | Earnings: f 0 minus f 0.5 (released each round) |
| --- | --- | --- |
| Traditional | +9.8 (+9.2 to +10.4) | −9.8 (−10.4 to −9.2) |
| Sharing only | +9.8 (+9.2 to +10.4) | −8.6 (−12.0 to −5.2) |
| OSO α 0.2 | +9.6 (+8.9 to +10.3) | −3.8 (−8.1 to +0.5) |
| All setups (15 runs a side) | +9.7 (+9.5 to +10.0) | −7.4 (−9.3 to −5.5) |

- **Timing did it.** Releasing the same money equally each round cut targets from 13 to about 3, in every setup. Every such run stalled on milestones M3 and M4.
- **Paying half by earnings did not lower targets by itself; it raised them,** clearly for traditional and sharing only; for OSO α 0.2 the range includes 0.
- **Smallest gap the run could have seen:** 2.6 targets of 14 on the spread of all nine setups (`node scripts/runs-needed.ts --all`); per gap, 0.6 to 0.7 for timing and 0.6, 3.4 and 4.3 for earnings (traditional, sharing only, OSO α 0.2).
- **Ceiling:** no run proved the theorem, so 13 is the top. Every run with money at the start, and every traditional run with f 0.5, ended there: a money rule that helps cannot show against "all at the start", and the setups cannot be told apart there on targets. On money to the 12th target they can: sharing only $0.97, OSO α 0.2 $1.36, traditional $1.68.
- **Against 4ac and 4ae:** the harness differs (lookup on, whole turns), so the numbers are not pooled with them. Here sharing only with f 0.5 proved 11.8, not 6.4.
- **Departures from the design:** batch 1 was voided once (the Mac slept) and run again; 18 runs started in one window were cut by the usage limit, and 4 more in the next, and all 22 were run again; for sharing only, repeats 1 and 2, the three money rules did not all meet the same window; the cap was raised from $195 to $240 and then $275.

## 4at. Coding, trio set: why does a group fall short of one lab? Design fixed in advance (5 runs per setup, planned 2026-12-27)

**Why.** Section 4aq found that one strong lab alone solved all 40 targets in all 5 runs for about $1.60 a run, while groups of 8 strong labs with the same $6 fell 8 to 9 targets short and spent all of it. In the strong groups' runs, another lab solved a target again 25 to 101 times a run, almost always in the same round ($0.34 to $1.14 a run); failed tries at targets cost $1.84 to $3.15 a run, mostly at the template targets; and in 3 of 5 sharing-only runs the last new target came by round 128, with about half the money spent after it. What 4aq does not separate: each lab has only $0.75, money follows earnings, and several labs work the same target at once.

**Question.** Which of these costs the group its targets, and does any way of organizing 8 strong labs match one strong lab with the same $6?

**Plan, fixed before any run.** Trio set (40 targets), strong Claude Haiku labs (effort high, 2 repairs), $6 a run, 400 rounds, labs may not stop, `--at-limit wait`, every target pays 100. Four new setups, each changing one thing against "8 strong labs, sharing only". Each is its own run id; two use the same society key `shared`, so one id would collide. Options are in [config/runs/](../config/runs/).

| Setup | Run id | Society key | What changes | public-when | α | m | m_bit | f | Labs |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Fewer labs | `code-trio-two-1` | `shared` | 2 labs with $3 each, not 8 with $0.75 | at once | 1 | 0 | 0 | 0.5 in 4 epochs | 2 strong |
| Money at the start | `code-trio-upfront-1` | `shared` | all money given at the start, none by earnings, no epochs | at once | 1 | 0 | 0 | 0 | 8 strong |
| Plain planner | `code-trio-planner-1` | `planner-plain` | lab 1 assigns targets each round and does not prove; the other 7 work; same information as the labs | at once | 1 | 0 | 0 | 0.5 in 4 epochs | 8 strong (1 plans, 7 work) |
| OSO α 0.2 | `code-trio-oso-1` | `oso-0.2` | value flows back to what a result used | at once | 0.2 | 0 | 0 | 0.5 in 4 epochs | 8 strong |

**Baselines, in hand and not run again** (4aq, 5 runs each): 8 strong labs, sharing only (public at once, α 1, m 0, m_bit 0, f 0.5 in 4 epochs; `code-trio-strong-1`): 31.0 targets (28.0 to 34.0); the same under traditional rules: 31.6 (28.0 to 35.2); one strong lab alone (`code-trio-single-1`): 40.0 of 40 in all 5 runs. They ran on Dec 26 to 27, not side by side with the new runs, and the write-up will say so.

- **Measure, fixed in advance:** targets solved of 40. Second: the share of the three parsers (T5, T17, T29) passed. Also reported: targets solved twice, money on failed tries, and the round of the last new target.
- **Comparisons, fixed in advance:** each new setup minus "8 strong labs, sharing only"; each new setup minus one strong lab alone. Differences of means with 95% ranges (Student t), runs not paired. No p-value as a verdict.
- **Runs:** 5 per setup, 20 in all. On the strong groups' spread (a pooled standard deviation of 2.67 targets, `node scripts/runs-needed.ts --run code-trio-strong-1 --a shared --b traditional --gap 5`), 5 runs per setup can see a gap of about 4.7 targets, so about 5.
- **The plain planner in this domain.** Lab 1 is the planner and does not prove; it is charged for its planning calls from its own $0.75. The planner sees the posted targets and the public library but no strategy advice and no report of what failed last round, the same information as the labs. Money follows earnings, and lab 1 earns nothing, so after the first epoch it gets only the equal part.
- **Money at the start.** No `--follow` and no `--epoch`: every lab holds its $0.75 from round 1 and money does not follow earnings. The run's record then reads f 0.
- **How it runs.** One run at a time, back to back, in rounds: run 1 of each setup, then run 2 of each, and so on, so the live feed is never stale and a partial result is balanced across setups. Inside a run all labs act at once every round. A run that reaches the 5-hour usage limit waits for the reset and carries on. The Live page shows the planned total (20) from the first run.
- **Money:** about $120 at the reference price (20 × $6), cap $130. The weekly allowance resets on Dec 30 at 14:00; before then the queue stops starting new runs once it has spent $90, and goes on after the reset. One run alone should take 2 to 3 hours (to be measured on the first run).

**What each outcome would mean, fixed in advance**

- Fewer labs does better: splitting the money thin, or many labs on one target, is the cost. Next: group size from 1 to 8.
- Money at the start does better: the money rule inside the group is the cost, as the funding timing test found on proofs.
- The planner does better: the cost is labs working the same targets, and a role fixes it. Next: other roles.
- OSO α 0.2 does better: the first clear gain for flow-back.
- Nothing moves by about 5 targets: none of these is the main cost on this set; the next test is a task one lab cannot hold.

### Results (run 2026-12-27 to 30, written up 2026-12-31)

Run pages: [fewer labs](../results/community/code-trio-two-1/summary.md), [money at the start](../results/community/code-trio-upfront-1/summary.md), [plain planner](../results/community/code-trio-planner-1/summary.md), [OSO α 0.2](../results/community/code-trio-oso-1/summary.md). 20 runs, one at a time, Dec 27 12:55 to Dec 30 20:48 (Pacific), all on one code version (commit `76d12bb0`; its only local changes were the result pages the pilot writes at the end of each run), with `--at-limit wait`. The payouts balance in all 20 (`node scripts/audit-runs.ts <id>`, 5 balance and 0 do not for each id; spent beyond budgets $0.02, $0.19, $0.27 and $0.45 of $30.00, the last turn a lab may finish). The baselines were not run again: they ran on Dec 26 to 27, so they are not side by side with these runs.

| | Fewer labs (`code-trio-two-1`) | Money at the start (`code-trio-upfront-1`) | Plain planner (`code-trio-planner-1`) | OSO α 0.2 (`code-trio-oso-1`) | Baseline: 8 strong, sharing only (`code-trio-strong-1`) | One strong lab alone (`code-trio-single-1`) |
| --- | --- | --- | --- | --- | --- | --- |
| public-when · α · f (m 0, m_bit 0 in all) | at once · 1 · 0.5 in 4 epochs | at once · 1 · 0 (all at the start) | at once · 1 · 0.5 in 4 epochs | at once · 0.2 · 0.5 in 4 epochs | at once · 1 · 0.5 in 4 epochs | never shared · 1 · 0.5 in 4 epochs |
| Labs and money | 2 strong, $3 each | 8 strong, $0.75 each | 8 strong (lab 1 plans, 7 work), $0.75 each | 8 strong, $0.75 each | 8 strong, $0.75 each | 1 strong, $6, 3,200 rounds |
| **Targets solved of 40** (runs 1 to 5) | **40.0** (40.0 to 40.0); 40 in every run | **34.8** (34.2 to 35.4); 34, 35, 35, 35, 35 | **31.4** (20.6 to 42.2); 20, 40, 40, 27, 30 | **32.8** (28.4 to 37.2); 35, 36, 35, 30, 28 | 31.0 (28.0 to 34.0); 28, 30, 33, 34, 30 | 40.0 (40.0 to 40.0) |
| **Share of the 3 parsers passed** (passed of 3, runs 1 to 5) | **100%** (100 to 100); 3 in every run | **67%** (67 to 67); 2 in every run, never T29 | **73%** (39 to 100); 1, 3, 3, 2, 2 | **80%** (57 to 100); 2, 3, 3, 2, 2 | 67% (67 to 67); 2 in every run | 100% (100 to 100) |
| Targets solved twice a run (another lab solved it again) | 10 to 28 (mean 21.4) | 102 to 131 (115.6) | 0 to 1 (0.4) | 49 to 85 (70.6) | 39 to 101 (75.8) | 0 |
| Work done twice, in money (`duplicateCost`) | $0.13 to $0.28 | $1.02 to $1.41 | $0.01 to $0.04 | $0.45 to $0.85 | $0.35 to $1.14 | 0 |
| Failed tries at targets a run, and their cost | 10 to 27 ($0.26 to $0.70) | 32 to 61 ($0.75 to $1.52) | 27 to 135 ($0.60 to $2.89) | 59 to 146 ($1.71 to $3.25) | 72 to 143 ($1.84 to $3.15) | 5 to 17 failed actions of any kind |
| All failed actions a run, and their cost | 16 to 37 ($0.33 to $0.98) | 52 to 80 ($1.37 to $1.98) | 43 to 153 ($1.03 to $3.38) | 77 to 168 ($2.34 to $3.85) | not counted | |
| Round of the last new target (runs 1 to 5) | 149, 136, 133, 135, 204 | 47, 44, 50, 47, 51 | 304, 208, 309, 221, 317 | 309, 307, 312, 212, 127 | 110, 122, 128, 309, 305 | |
| Money spent after the last new target | $0 (all 40 solved) | $0.84, $1.38, $0.78, $0.07, $0.30 | $0.77, $0, $0, $1.43, $0.27 | $0.16, $0.26, $0.07, $1.83, $3.03 | $2.99 to $3.61 in runs 1 to 3 | |
| Money spent on turns (runs 1 to 5) | $2.99, $2.57, $2.37, $2.59, $3.15 | $6.06, $6.03, $6.04, $6.04, $6.03 | $6.00, $3.75, $5.57, $6.02, $6.01 | $6.07, $6.02, $6.00, $6.02, $6.09 | $6.01 to $6.05 | $1.36 to $1.86 |
| When a run ended | all 40 solved, rounds 133 to 204 | money gone, rounds 49 to 59 | all 40 solved (rounds 208 and 309, runs 2 and 3); money gone (rounds 310 to 330, runs 1, 4 and 5) | money gone, rounds 310 to 318 | money gone, rounds 308 to 311 | all 40 solved |

Means with 95% ranges (Student t, df 4), from the saved runs; the targets and parsers match the run folders one by one. A range that is a single point comes from runs that all gave the same value; it does not mean the true mean is known exactly. A share's range is kept within 0 and 100%. The baselines' rows are from 4aq.

**The gaps the plan fixed** (A minus B, difference of means with its 95% range, by `diffRange` in `src/lean/societies.ts`, runs not paired; the smallest gap 5 runs per setup could see, from `smallestGap` in `scripts/runs-needed.ts` with the pooled spread of the two setups):

| Gap | Targets solved of 40 | Share of the 3 parsers passed (points) | Smallest gap 5 runs could see: targets, share |
| --- | --- | --- | --- |
| Fewer labs minus 8 strong, sharing only | **+9.0** (+6.0 to +12.0) | +33 (+33 to +33) | 3.1, no spread |
| Money at the start minus 8 strong, sharing only | **+3.8** (+0.7 to +6.9) | 0 (0 to 0) | 3.1, no spread |
| Plain planner minus 8 strong, sharing only | **+0.4** (−10.8 to +11.6) | +7 (−28 to +41) | 11.3, 35 points |
| OSO α 0.2 minus 8 strong, sharing only | **+1.8** (−3.6 to +7.2) | +13 (−9 to +36) | 5.4, 23 points |
| Fewer labs minus one strong lab alone | **0.0** (0.0 to 0.0) | 0 (0 to 0) | no spread (both 40 in every run) |
| Money at the start minus one strong lab alone | **−5.2** (−5.8 to −4.6) | −33 (−33 to −33) | 0.6, no spread |
| Plain planner minus one strong lab alone | **−8.6** (−19.4 to +2.2) | −27 (−61 to +8) | 10.8, 35 points |
| OSO α 0.2 minus one strong lab alone | **−7.2** (−11.6 to −2.8) | −20 (−43 to +3) | 4.5, 23 points |

The plan expected 5 runs per setup to see a gap of about 4.7 targets, on the strong groups' spread. That held for fewer labs and money at the start (3.1), about held for OSO α 0.2 (5.4), and did not for the planner (11.3), whose runs spread far more than expected.

**The reading, against what the plan fixed in advance.**

- **Fewer labs: does a group of 2 strong labs with $3 each do better than 8 strong labs with $0.75 each?** Yes. 2 labs solved all 40 targets in all 5 runs, 9.0 more than 8 labs (+6.0 to +12.0), and passed all three parsers in every run. They matched one strong lab alone and spent about the same ($2.37 to $3.15, against $1.36 to $1.86 for the lab alone). The plan said: splitting the money thin, or many labs on one target, is the cost; next, group size from 1 to 8. This run does not say which of the two it is (below).
- **Money at the start: does all the money at the start do better than money that follows earnings?** A little. +3.8 targets (+0.7 to +6.9): clear of 0, smaller than the gap of about 5 the plan looked for, and still 5.2 below one lab alone (−5.8 to −4.6). The plan said: the money rule inside the group is the cost. It is at most part of it here. All 5 runs passed T5 and T17 by round 28 and none passed T29; the money was gone by round 49 to 59, with 102 to 131 targets solved twice a run.
- **Plain planner: does a planner that assigns targets get 8 strong labs further?** Not on average. +0.4 (−10.8 to +11.6); with this spread 5 runs could only see a gap of 11.3 targets, so a real gain or loss of up to about 10 is not ruled out. It nearly ended work done twice (0 to 1 target solved twice a run, against 39 to 101), but targets did not rise with it. The plan said: if the planner does better, the cost is labs working the same targets, and a role fixes it. That is not shown: the duplicate work went, the shortfall did not.
- **OSO α 0.2: does flow-back get 8 strong labs further than sharing only?** No clear difference. +1.8 (−3.6 to +7.2), and 7.2 below one lab alone (−11.6 to −2.8). Not the first clear gain for flow-back.
- **"Nothing moves by about 5 targets"** did not happen: fewer labs moved by 9.
- **The second measure agrees.** On the share of the three parsers, fewer labs passed all three in every run; money at the start passed the same two as sharing only in every run; the planner and OSO α 0.2 have ranges that include 0.

**What this does not separate.**

- **Two labs differ from eight in two ways at once:** the money per lab ($3 against $0.75, so a first release of about $0.75 against $0.19) and the number of labs on the same targets. Either, or both, may be the cost. The planned next step, group size from 1 to 8 with the same $6, would still change both together; holding money per lab fixed while changing the number of labs would separate them.
- **The baselines ran on other days** (Dec 26 to 27), not side by side with these runs.
- **One model family** (Claude Haiku) and **one set**. One strong lab finishes this set for about $1.60, so "matching one lab" here means reaching the top of the scale, not beating the lab. No setup can be shown to beat one lab on this set.
- **Money at the start changes two things:** f 0 and no epochs. It does not say which of the two gave the small gain.

**Why the planner's runs differ** (counted from the raw runs, kept in `lean/runs` on the run's computer and not in git; described, not tested):

- **What lab 1 did.** It made a plan in 47 to 62 rounds a run and spent $0.38 to $0.48 of its own money on them. In 43 to 59 plans a run, each target named went to one lab only (in runs 2 and 3, 2 and 5 plans gave a target to 2 or 3 labs). Of the working labs' tries at targets, 72% to 89% were at the target lab 1 had last given them.
- **What it changed.** Targets solved twice: 0 to 1 a run. T17 was passed at rounds 8 to 9 in runs 1 to 3 (round 104 to 115 under sharing only); in runs 4 and 5 at rounds 104 and 105.
- **The two runs that finished:** run 2 solved all 40 by round 208 for $3.75, and run 3 by round 309 for $5.57.
- **Run 1 (20 targets):** it never passed T5, though lab 1 assigned T5 in 36 of its 60 plans; 23 failed tries at T5. T5 to T10, T13 to T16 and T29 to T38 were never solved. 135 failed tries at targets ($2.89); the money was gone at round 310.
- **Run 4 (27 targets):** it never passed T5 either (assigned in 36 of 62 plans); T5, T10 to T16 and T34 to T38 were never solved. Lab 2 solved 19 of the 27 targets, so money followed its earnings: it was given $2.20 and spent $2.14 of the run's $6. The last new target came at round 221, and $1.43 was spent after it.
- **Run 5 (30 targets):** it passed T5 and T17 at rounds 102 and 105 but never T29, and the template targets T29 to T38 were never solved. 55 failed tries at T15; 134 failed tries at targets in all ($2.77).

**Work done twice and failed tries, by setup** (same source):

- **Fewer labs:** 10 to 28 targets solved twice a run, all but 0 to 3 in the same round as the first solve ($0.13 to $0.28 of work done twice). 10 to 27 failed tries at targets ($0.26 to $0.70).
- **Money at the start:** 102 to 131 targets solved twice, all but 0 to 1 in the same round ($1.02 to $1.41). 32 to 61 failed tries at targets ($0.75 to $1.52), 25 to 51 of them at the template targets (T29 to T40). The last new target came at round 44 to 51.
- **Plain planner:** 0 to 1 solved twice ($0.01 to $0.04). 27 to 135 failed tries at targets ($0.60 to $2.89).
- **OSO α 0.2:** 49 to 85 solved twice, all but 1 to 4 in the same round ($0.45 to $0.85). 59 to 146 failed tries at targets ($1.71 to $3.25), 39 to 126 of them at the template targets. In run 5 the last new target came at round 127, and $3.03 was spent after it; in run 4 at round 212, then $1.83.
- **For comparison, 8 strong labs, sharing only (4aq):** 39 to 101 solved twice ($0.35 to $1.14), 72 to 143 failed tries at targets ($1.84 to $3.15).

**How it was run, and where that departs from the plan.** Times are Pacific.

- **One run at a time, in rounds,** as planned: run 1 of each setup, then run 2 of each, and so on. A run took 1.7 to 4.4 hours (the plan guessed 2 to 3).
- **One run voided and run again.** The Mac slept on battery overnight on Dec 27 to 28. In `code-trio-two-1` run 2, 9 lab calls got no reply (rounds 29 to 59, by the run's own log; the queue's note says 6, from round 35). By the rule used for the Dec 24 sleep, the run was voided, moved to `lean/runs/void`, and run again from the start. It is not counted; its cost ($1.49) counts in the total.
- **The spend hold acted late.** The plan said the queue would stop starting runs at $90 before the weekly reset; after the void the hold was lowered to $65. The queue's spend script went missing for part of Dec 28 to 29, so spend read $0 and the hold did not act until $86.40 (at the end of `code-trio-two-1` run 5, Dec 29 18:18). The cap of $130 was never reached, and no run was affected. The queue then held from Dec 29 18:18 to Dec 30 14:04, for the weekly reset.
- **No wait at the usage limit:** `limitWaits` is 0 in all 20 runs. No action ended in an error and no reply was cut off (`errors` and `repliesCutOff` are 0 in the saved stats).
- **Money:** $104.83 in all, by the queue's log: every lab turn and the library lookups the harness pays, in all 21 run folders, the voided one included. Lab turns as charged, counted runs: $13.67 (fewer labs), $30.19 (money at the start), $27.35 (plain planner), $30.21 (OSO α 0.2), $101.42 in all; with lookups $103.34; the voided run $1.49. Planned about $120, cap $130. Fewer labs cost less because its runs ended when all 40 were solved.

## 5. Is the test setup sound? (harness checks)

| Check | Result |
| --- | --- |
| [Proof checker stress test](../results/bench/stress/summary.md) | 32 of 32 cases right; one cheat found and closed (faking Lean's report on which axioms a proof uses) |
| Fault tests | server errors, stuck models, no credit, missing costs, the budget limit and replies cut off partway are all handled (9 tests) |
| [Public benchmark](../results/bench/or-gptoss120b-50x4/summary.md) (FormalMATH-Lite, 50 problems, GPT-OSS-120B) | 12 of 50 with one try, 17 with any of 4, for $0.10; **no proof lost by our harness**; 2 benchmark statements look broken |
| Books balance (`node scripts/audit-runs.ts`, 2026-11-24) | 327 of 336 saved runs: each lab's spending equals its actions' costs. The 9 others are races of Oct 20–21, from before failed turns were logged (Nov 7): money spent on turns that hit "out of credit" has no action. Labs spent 0.9% beyond their budgets in all (the call that crosses a budget is allowed to finish). From Nov 24 every payout is in a ledger and each run audits itself. |

Faults found and fixed on the way: wrong error labels, proofs without a code block, planner lines dropped, dotted lemma names, replies cut off partway, and runs spoiled by the laptop sleeping. Budgets count the actual charge since 2026-10-21.

### Turns lost to lemmas already in the library (looked at 2026-12-06)

**Correction, 2026-12-10 (4ag):** with every citable name shown in the prompt, labs still ended 13 to 15% of turns this way. So not seeing the original was not the main cause, as the text below says; the lookup only made such turns cheaper. The comparison of the setups did not change.

**In the sharing setups, labs lose 9 to 29% of their turns proposing basic lemmas that are already in the public library and that they cannot see.** This is a fault of how the harness shows the library, and it handicaps the sharing setups against traditional.

- **Where it shows:** the Haiku runs on QR with milestones, 5 runs per setup: fixed budgets (4ae) and money following earnings (4ac). A turn counts here when it ends with "duplicate of X, which you can already cite".
- **What such a turn looks like** (OSO, money follows earnings, round 91): the lab submits `ModEq n a a`; the harness answers "Already in the library ... Prove something that is not there yet." It submits the symmetry of `ModEq`: already there. It submits `choose n 0 = 1`: already there, and the turn ends. Four replies, nothing gained. The lab is not stuck on a proof that needs these facts: it is looking for something small and new to add, and guessing.

| | Fixed, shared | Fixed, OSO α 0.2 | Follow, shared | Follow, OSO α 0.2 |
| --- | --- | --- | --- | --- |
| Turns lost this way | 13% | 9% | 17% | 29% |
| Work lost this way | 15% | 12% | 21% | 38% |
| The original was more than 10 rounds old | 98% | 96% | 100% | 99% |
| Median age of the original, in rounds | 43 | 39 | 113 | 116 |
| The original was among the newest 60 (estimate of what was shown) | 24% | 22% | 16% | 15% |
| The lab was proving its own earlier lemma again | 43% | 45% | 46% | 46% |
| Replies in such a turn | 4.6 | 4.5 | 4.2 | 3.9 |
| The lab searched in that turn (in turns that ended with a lemma accepted) | 52% (50%) | 52% (44%) | 32% (31%) | 16% (11%) |

- **Not two labs colliding:** almost none of the originals were proved in the same round or the rounds just before. They are old.
- **The lab cannot see the original.** Since 2026-11-27 every setup is shown 60 lemmas and searches the rest, so that a turn costs the same in every setup (4r, 4s). In these runs the 60 are the 30 newest and the 30 most related, by words, to the lab's last three tries. The shared library here holds 200 to 440 lemmas. About four in five of the originals were not among the newest 60; the exact 60 each lab saw were not rebuilt, so that row of the table is an estimate.
- **Labs do not remember their own work.** In nearly half of these turns the lab was proving again a lemma it had proved itself, often under the same name. Each turn starts from the prompt alone.
- **The statements are basics:** `zero_mul`, `succ_add`, `add_comm`, `dvd_mul_right`, `modEq_refl`, `pow_one`. They are proved in the first rounds and then leave the shown window. 56 to 63% of the originals rest on no other lemma.
- **Searching does not prevent it:** labs searched about as often in these turns as in turns that succeeded.
- **The message makes it worse:** "Prove something that is not there yet" invites another guess of the same kind, and a lab gets up to two further tries in the turn.
- **Why traditional is spared:** a traditional lab sees only its own lemmas, few enough that the newest 60 show most of them. It lost 2 to 3% of its turns this way. So the rule meant to make turns cost the same leaves sharing labs seeing a sixth to a third of what they may cite, and traditional labs nearly all of it.
- **Why it is worse when money follows earnings:** those runs last 300 rounds, not about 120, so the basics are out of view for most of the run; and a lab with little money makes small, cheap attempts, which are these guesses. OSO is worst because its rules say that lemmas earn.
- **What it means for the results:**
  - 4ac: part of the sharing setups' low scores is this fault, not only the funding rule or flow-back. The order of the setups there should not be read as "working alone beats sharing".
  - 4ae: the shared library beat traditional while losing 13% of its turns this way, so the true gain from sharing is probably larger than the +1.4 targets measured.
  - Earlier runs with a shared library larger than 60 lemmas (from 2026-11-27) may be affected in the same direction; not measured.
- **The fix (2026-12-06): the harness looks the library up for the labs, with no model call** ([how it works, and its tests](library-lookup.md); `--lookup`, on for new runs). Every prompt lists all results by name, paid by the harness; a proposal already there ends the try at once and the lab is told at its next turn; a result cited by its usual name is matched by the checker.
- **Replay of 96 of these turns with the fix** (shared library and OSO α 0.2, rounds 40, 70, 100, 4 Haiku labs): the same number of lemmas accepted (29 and 29) with 41% fewer model calls (3.79 a turn to 2.25) and 37% less work a turn. Labs still proposed results already there as often (about one turn in five), mostly facts the library holds under another name; each now costs one call, not about four.
- **Not yet done:** the two comparisons (4ac, 4ae) run again with the fix. Until then their sharing setups stand as handicapped.

### Labs take their budget for almost nothing (looked at 2026-12-06)

**Shown dollars and nothing about what a turn costs, labs with most of their money left say it is nearly gone, and hand in a proof they have left unfinished.**

- **What the prompt said:** "Budget left: $0.940." and that every model call costs budget. Not what a call costs. A turn costs about half a cent, so $0.94 is well over 100 turns.
- **What labs said** (fixed budgets, 4ae): "I have about $0.94 of budget left, which is enough for roughly one more attempt." "I'm nearly out of budget ($0.70 left), so I'll make one targeted attempt." "My budget is nearly gone, so this is a best-effort attempt" (with $0.86 left).

| With more than half the money left (5 runs per setup) | Traditional | Shared library | OSO α 0.2 |
| --- | --- | --- | --- |
| Turns | 1,564 | 1,112 | 1,280 |
| Lab says the budget is nearly gone, or allows a try or two | 256 (16%) | 158 (14%) | 102 (8%) |
| Of those, a proof handed in with `sorry` (always refused) | 177 | 115 | 77 |

- The labs that said so still had a median of 83 turns to come, never fewer than 42.
- About 70% of those turns ended in a proof with `sorry`: about 25 turns a run thrown away. Replies in turns where a lab calls its budget low are also about a third shorter.
- **Every setup is affected, at different rates** (traditional 16%, shared library 14%, OSO 8%), so it wastes work in all of them. It may also have shifted the gaps between setups a little, against traditional if anything: this has not been measured. It is likely in every run that showed labs a budget in dollars.
- **How this was counted:** by patterns in what labs wrote (`src/lean/budget-talk.ts`), a rough count. The patterns were tightened on 2026-12-10 after a review (a sentence such as "I can finish within my remaining budget" no longer counts); the table above is from the first patterns and may count a little high.
- It is also why the notebook test failed (PR #123): labs wrote "budget nearly gone" in their notes and then followed the note.
- **The fix (2026-12-06, `--budget-turns`, on for new runs):** beside the dollars the prompt says what they buy: "Your turns have cost about $0.0060 each, so that is about 156 more turns", from the lab's own turns so far.
- **Replay of 64 turns with the fix** (traditional and shared library, rounds 20 and 50, 4 Haiku labs, 32 turns a prompt): labs saying the budget is nearly gone 7 to 0 (the same with the tightened patterns); turns with a `sorry` in any try 11 to 5, turns that ended on one 1 to 0; lemmas accepted 21 to 28; model calls a turn 2.91 to 2.38. Target tries fell from 5 to 0: too few turns to read, and some of the 5 were the unfinished "best-effort" tries, but worth watching in a full run.
- Runs before this fix, the lookup run (qrm3-lookup-1) included, do not have it.

### Replies that gave no answer

Each model reply may use up to 32,000 tokens, including its thinking. In the four main experiments 5,646 of 24,902 replies (23%) used all of them and gave no text at all. Each cost about $0.0066, so about $37 of the $94.63 spent. All setups are affected: 27% of replies in the shared library, 25% traditional, 22–23% OSO, 16–18% Labs choose. Costs on this page include this waste.

A further 22% of replies (5,385) had text that never reached Lean, mostly because of its format. From 2026-11-08 these are read more tolerantly, and the prompt shows an example; the same checks still apply. Read again by the new code, 3,517 of those saved replies would now reach Lean; whether they would pass is not known. Runs after that date are not directly comparable with earlier ones on cost.

**Does effort change it? (pilot, 2026-11-08; 24 attempts at each effort, H4, H5, H6, alone and with lemmas.)** No clear change between high and medium. The community runs above were all at medium, so the empty replies happen there too. Replies stopped by the length limit: 50 of 69 at medium effort, 54 of 69 at high. Cost: $0.60 and $0.62. With lemmas: 12 of 12 proved at medium, 11 of 12 at high. Alone, every reply at both efforts hit the limit (48 of 48) and nothing was proved: the model keeps thinking when it is stuck. Too small to show a difference in quality.

**Would a lower limit fix it?** From saved single-reply turns (1,203, all at medium effort, the setting of every community run so far), not a new test: replies that gave an answer used a median of 14,875 tokens, and a limit of 16,000 would have cut 41% of those Lean accepted. So a lower limit would cost proofs.

**Is retrying after an empty reply worth it?** When the first reply was empty, 29% of turns still ended in an accepted proof (717 of 2,483). When the first empty reply came second, 4% did (57 of 1,269); third, none (0 of 387).

**Can a setting stop it? (test, 2026-11-24; 24 attempts each, H4, H5, H6, alone and with lemmas, DeepSeek V4.1 Flash.)** No: three settings, the same waste. Replies cut off with no answer: medium effort 50 of 70 (71%, range 60–81%); medium effort with thinking capped at 20,000 tokens 51 of 72 (71%, 59–80%); low effort 49 of 65 (75%, 64–84%). Proved: 11, 9 and 12 of 24. Cost: $0.70, $0.72, $0.65. The cut-offs are the attempts without lemmas: in all three, every one of those used up its turns and proved nothing, while with lemmas the model mostly answered. The cap was sent, but replies still ran to the 32,000-token limit, so it seems not to be honoured on long replies; not checked further. Results: [medium](../results/pilot/waste-medium/summary.md), [capped](../results/pilot/waste-think20k/summary.md), [low](../results/pilot/waste-low/summary.md).

## 6. What is still open

1. **Does flow-back make labs choose to share?** Labs choose found no answer: labs published nearly everything at every α, to collect the new-result reward. Next: the same setups with that reward off, α 1 against α 0.2, so keeping costs nothing at α 1.
2. **Does flow-back open hard targets?** B5 keeps coming up at low α (Spend all, Labs choose), but the fair-prompt check gave a much smaller gap. Next: B5 as the measure fixed in advance.
3. **Does flow-back keep labs working?** May quit: no clear change at α 0.2, about 2 rounds longer at α 0.8 (+0.6 to +3.6); labs stopped after 5 to 8 rounds in every setup. 10 runs each.
4. **More groundwork, same targets:** flow-back raised lemmas in Spend all, the fair-prompt check and May quit, but not in Labs choose (where publishing paid at every α), and not targets proved. Lemmas a later proof cites are the better measure. Whether the extra groundwork pays off on harder problems is open (roadmap M4b, M5).
5. **One model, one small problem set (42 theorems).** Results may not carry over to other models or harder mathematics.

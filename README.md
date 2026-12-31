# OSO experiment

**For the same money, does research get further when ideas are shared at once and credit flows back to what they built on (OSO), than under traditional rules?**

**Last updated:** 2026-12-31 (latest: on the trio set, 2 strong labs with $3 each matched one strong lab alone; for 8 labs, all the money at the start gained a little, and a planner and OSO α 0.2 showed no clear gain)

Two ways to test it, with the same design:
- **Simulation:** made-up idea graphs, simple formula agents, thousands of runs in minutes.
- **AI models:** real models do checked work together: they prove Lean theorems (Lean checks every proof), write Python functions (hidden tests check them), or fix real GitHub issues ([SWE-bench](domains/swebench/README.md)). Any subject whose work a program can check can be added as a folder, with no change to the harness: [docs/new-domain.md](docs/new-domain.md).

Traditional research is one setting of OSO's rules (α = 1, β = 0), so one model covers both. [How it works](docs/README.md) explains it in plain words; the [Equations](docs/equations.md) define it.

## Results so far

Two kinds of results: runs with real AI models, where every answer is checked by a computer (hidden tests for code, Lean for proofs), and simulations with guessed settings. A setup is given by its settings in brackets: when a result goes public · **α**, the share of incoming reward a result keeps (1 = nothing flows back to the work it built on) · **m** and **m_bit**, rewards for a new result (0 here) · **f**, the share of money that follows earnings. All of it is in [Findings](docs/findings.md) and [the full write-ups](docs/ai-agent-results.md), and in the app under Runs → Results.

### Where this stands (2026-12-31)

The question behind every run: what way of organizing a group of labs gets the most out of them for the same money? To show that OSO is worth joining, an OSO setup has to beat both traditional rules and one lab working alone with the same money. Neither is shown yet.

- **One lab alone got further than every group of 4 or 8 labs tested, on two code sets.** db set (16 targets, equal Claude Haiku labs, fixed budgets, 15 runs per setup, [4ar](docs/ai-agent-results.md#results-15-runs-per-setup-run-2026-12-25-to-26-written-up-2026-12-26)): one lab with $1.20 (never shared · α 1 · m 0 · m_bit 0 · f 0) solved 13.9; four labs with $0.30 each sharing a library (public at once · α 1 · m 0 · m_bit 0 · f 0) 9.7; four labs sharing nothing (never shared · α 1 · m 0 · m_bit 0 · f 0) 6.2. Group minus one lab −4.3 (95% range −6.1 to −2.4). The control (one lab with half the money, 8.7) was clearly below the one lab, so the test can tell more money from less. The one lab reached all 16 in 9 of 15 runs, so the true gap may be larger. Trio set (40 targets, 5 runs per setup, [4aq late arms](docs/ai-agent-results.md#results-of-the-two-late-arms-a-weak-lab-alone-and-groups-of-strong-labs-run-2026-12-26-to-27-written-up-2026-12-27)): one strong lab with $6 (never shared · α 1 · m 0 · m_bit 0 · f 0.5 in 4 epochs) solved 40 of 40 in all 5 runs, spending about $1.60 a run. Every group of 2 strong and 6 weak labs with the same $6 fell short, by 9.2 to 17.6 targets (the range touches 0 for one of the five setups). Groups of 8 strong labs fell short too: 31.6 (28.0 to 35.2) under traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0.5) and 31.0 (28.0 to 34.0) under sharing only (public at once · α 1 · m 0 · m_bit 0 · f 0.5), 8.4 (4.8 to 12.0) and 9.0 (6.0 to 12.0) below the one lab, while spending all $6. Under traditional that is about what the mixed groups solved (30.0), so weak labs are not the whole reason the groups fell short. One weak lab alone with $6 solved 19.6 (10.1 to 29.1), so the set is not too easy for a weak lab.
- **On trio, two labs matched one lab; new rules for eight labs did not.** Trio set (40 targets, strong Claude Haiku labs, $6 a run, 5 runs per setup, [4at](docs/ai-agent-results.md#results-run-2026-12-27-to-30-written-up-2026-12-31)): 2 labs with $3 each, sharing only (public at once · α 1 · m 0 · m_bit 0 · f 0.5 in 4 epochs), solved 40 of 40 in all 5 runs, as one lab alone does, for $2.37 to $3.15 a run. That is 9.0 (6.0 to 12.0) more than 8 labs with $0.75 each under the same rules (31.0). For 8 labs, all the money at the start (public at once · α 1 · m 0 · m_bit 0 · f 0) gained a little: 34.8, +3.8 (0.7 to 6.9). A plain planner, lab 1 assigning targets to the other 7 (public at once · α 1 · m 0 · m_bit 0 · f 0.5), solved 31.4 (20.6 to 42.2), +0.4 (−10.8 to +11.6), with runs from 20 to 40; it nearly ended work done twice, but targets did not rise with it. OSO α 0.2 (public at once · α 0.2 · m 0 · m_bit 0 · f 0.5) solved 32.8 (28.4 to 37.2), +1.8 (−3.6 to +7.2). The 8-lab baselines and the lab alone ran on other days, not side by side.
- **Sharing helps a group against a group that shares nothing.** On db, four labs sharing a library solved 3.5 more targets than four sharing nothing (+2.6 to +4.3), not enough to match one lab.
- **No OSO setup is clear of traditional.** On trio (8 labs, money follows earnings, 5 runs per setup, [4aq](docs/ai-agent-results.md#results-run-2026-12-24-to-26-written-up-2026-12-26)), every planned comparison's range includes 0. Targets of 40: traditional (public when a target is proved · α 1 · m 0 · m_bit 0 · f 0.5) 30.0 (25.7 to 34.3), sharing only (public at once · α 1) 23.2 (7.5 to 38.9), OSO α 0.2 (public at once · α 0.2) 22.4 (8.6 to 36.2), public when used (public when used in a solved target · α 1) 24.2 (10.6 to 37.8), OSO α 0.2 public when used (public when used in a solved target · α 0.2) 30.8 (21.6 to 40.0); m 0, m_bit 0, f 0.5 in all. 5 runs per setup could only see a gap of 14 to 17 targets, and three runs collapsed at 4 to 6 targets, stuck below the parsers. The same held on the medium sql set (4an).
- **On funding, the timing of money cost targets, not paying by earnings.** QR set (14 targets, 4 Claude Haiku labs, 45 runs, [4as](docs/ai-agent-results.md#4as-qr-with-13-milestones-timing-of-money-against-paying-by-earnings-design-fixed-in-advance-5-runs-per-setup-run-2026-12-24-to-26)): giving the same money in equal parts each round, instead of all at the start, lowered targets by about 10 in every setup (+9.7, +9.5 to +10.0, over all setups). Paying half by earnings (f 0.5) did not lower targets by itself: with money given each round it raised them, by 7.4 (5.5 to 9.3) over all setups; for OSO α 0.2 alone the range includes 0. With all the money at the start every run reached 13, the most any run reached, so the setups cannot be told apart there.
- **What this does not show:** every lab in these runs is Claude Haiku, one model family; both code sets are ones a single strong lab can nearly or fully finish; on trio, 2 labs with $3 each closed the gap that 8 labs with $0.75 each left, but it is not shown whether the money per lab or the number of labs on the same targets did it, and since one lab finishes that set for about $1.60, no group can be shown to beat one lab there; and labs have not been shown to act on the flow-back rule ([issue #43](https://github.com/open-science-org/experiment/issues/43)).
- **Next, proposed:** on trio, the number of labs changed with the money per lab held fixed, to tell the two apart (the plan's own next step, group size from 1 to 8 with the same $6, changes both); a set one lab cannot finish; a second model; and a check of whether labs act on the flow-back rule when it is the only thing that changes.

### Real AI models (Claude Haiku labs, and Claude Sonnet in one run, December 2026)

Items 1 to 4 and 7: labs of two strengths, strong (more effort and repairs) and weak, with money following earnings in 4 releases (f 0.5).

**1. Writing code, medium size: traditional rules did best** ([4aj](docs/ai-agent-results.md#4aj-coding-sql-set-medium-size-strong-and-weak-labs-money-follows-earnings-five-runs-each-2026-12-11-to-15); 5 runs per setup). 8 labs build a small SQL database in layers, 40 targets. Targets solved: traditional (public when a target is proved · α 1) 33.6, sharing only (public at once · α 1) 14.4, OSO α 0.2 (public at once · α 0.2) 20.0. Sharing only minus traditional: −19.2 (95% range −33.7 to −4.7). With sharing, weak labs took the easy targets first, money moved to them, and they spent much of it on failed tries at the hard targets.

**2. Flow-back with helpers kept private until used: a lead, not a finding** ([4an](docs/ai-agent-results.md#4an-coding-sql-set-medium-size-confirmation-of-4ak-design-fixed-in-advance-5-runs-per-setup-planned-2026-12-23), 5 runs per setup, design fixed in advance; first looks in [4ak](docs/ai-agent-results.md#4ak-coding-sql-set-medium-size-public-when-used-and-the-track-record-two-runs-each-2026-12-20-to-21) and [4am](docs/ai-agent-results.md#4am-coding-sql-set-large-size-five-setups-the-board-included-one-run-each-2026-12-21-to-22)). A helper goes public only once a solved target of its author uses it.
- Medium size, 40 targets, the same labs and money as item 1. Targets solved, mean (95% range): traditional (public when a target is proved · α 1) 19.0 (0.8 to 37.2), sharing only (public at once · α 1) 19.4 (1.1 to 37.7), OSO α 0.2 (public at once · α 0.2) 24.8 (12.5 to 37.1), public when used (public when used in a solved target · α 1) 24.8 (10.3 to 39.3), OSO α 0.2 public when used (public when used in a solved target · α 0.2) 33.6 (21.9 to 45.3).
- OSO α 0.2 public when used had the highest mean and was the most consistent: 4 of 5 runs at 35 or more. But every planned comparison's range includes 0: flow-back (α 0.2 minus α 1, both public when used) +8.8 (−9.9 to +27.5); public when used minus public at once, at α 0.2, +8.8 (−8.2 to +25.8).
- Runs vary hugely: traditional and sharing only went from under 10 to over 30. Runs that solved the expression parser early in the second release of money did well (mean 33 of 40); most of the others stalled at 7 to 20. Running out of money did not separate them: every lab spent each release within about 25 rounds, in every run.
- Traditional did much worse here than in item 1 (19.0 against 33.6), with the same labs and money.
- Counted afterwards over all 50 saved medium-size runs ([4ap](docs/ai-agent-results.md#4ap-coding-sql-set-medium-size-getting-past-the-expression-parser-by-setup-no-model-runs-2026-12-24)): how often a setup got past the expression parser in the first two releases of money did not differ clearly (42% to 71% of runs). Setups differed more at the next hard part, the statement parser: OSO α 0.2 public when used got past it in 6 of 7 runs, sharing only in 1 of 12, traditional in 5 of 12. Picked after looking, so a lead.
- Large size, 70 targets (one run each): OSO α 0.2 public when used 69, against 58 for traditional, 47 for sharing only and 46 for OSO α 0.2.
- A board of who worked on each target lately (one run) did not cut work done twice: most targets solved twice are solved in the same round, by labs acting at once.

**3. Proofs in Lean, number theory: every setup at the ceiling; sharing at once cheapest** ([4al](docs/ai-agent-results.md#4al-lean-number-theory-set-strong-and-weak-labs-money-follows-earnings-one-run-each-2026-12-22); one run each). 4 labs, 23 targets. Every setup proved all 23. Money to get there, of $4: traditional $2.88, sharing only $1.68, OSO α 0.2 $1.53, OSO α 0.2 public when used $2.51.

**4. Writing code, a harder set: every setup solved few targets** ([4ao](docs/ai-agent-results.md#4ao-coding-sheet-set-spreadsheet-engine-97-targets-sonnet-and-haiku-labs-four-setups-one-run-each-2026-12-22-to-23); one run each). 8 labs (2 strong on Claude Sonnet, 6 weak on Claude Haiku) build a small spreadsheet engine, 97 targets. Targets solved: traditional 5, sharing only 13, OSO α 0.2 9, OSO α 0.2 public when used 7. The set may be too hard for these labs: they got stuck on the first layer (the formula tokenizer) and never built the parser most targets rest on. No verdict.

**5. Earlier Lean runs: no clear gain from flow-back on top of sharing.** OSO α 0.2 got +0.4 targets a run against sharing only over 20 runs each (95% range −0.1 to +0.9); labs published nearly every lemma whatever α was.

**6. One lab alone beat four labs sharing, with the same money** ([4ar](docs/ai-agent-results.md#4ar-coding-db-set-one-lab-alone-against-four-labs-with-the-same-money-design-fixed-in-advance-6-to-20-runs-per-setup-planned-2026-12-25); 15 runs per setup, design fixed in advance). Unlike the runs above: equal Claude Haiku labs and fixed budgets (f 0). A small SQL database, 16 targets. Targets solved: one lab with $1.20 (never shared · α 1) 13.93, four labs sharing a library with the same $1.20 in all (public at once · α 1) 9.67, four labs sharing nothing (never shared · α 1) 6.20. Shared library minus one lab: −4.3 (95% range −6.1 to −2.4). Sharing helps the group of four (+3.5, +2.6 to +4.3), not enough to match one lab. One set, one model, one money level; the one lab solved all 16 in 9 of 15 runs.

**7. Writing code, three tools that share nothing: no OSO setup clear of traditional, and one strong lab alone beat every group** ([4aq](docs/ai-agent-results.md#results-run-2026-12-24-to-26-written-up-2026-12-26), 5 runs per setup, design fixed in advance; [late arm](docs/ai-agent-results.md#results-of-the-late-arm-one-lab-alone-run-2026-12-26-written-up-2026-12-26)). 8 labs (2 strong, 6 weak) build a calculator, a pattern matcher and a template language, 40 targets. Targets solved: traditional (public when a target is proved · α 1) 30.0 (25.7 to 34.3), sharing only (public at once · α 1) 23.2 (7.5 to 38.9), OSO α 0.2 (public at once · α 0.2) 22.4 (8.6 to 36.2), public when used (public when used in a solved target · α 1) 24.2 (10.6 to 37.8), OSO α 0.2 public when used (public when used in a solved target · α 0.2) 30.8 (21.6 to 40.0). Every planned comparison's range includes 0; 5 runs could only see a gap of 14 to 17. One strong lab alone with the same $6 (never shared · α 1) solved 40 of 40 in all 5 runs, for about $1.60 a run. Not yet separated: that lab is strong, the groups mostly weak.

**8. Funding: the timing of money, not paying by earnings** ([4as](docs/ai-agent-results.md#4as-qr-with-13-milestones-timing-of-money-against-paying-by-earnings-design-fixed-in-advance-5-runs-per-setup-run-2026-12-24-to-26), 5 runs per setup, 45 runs). 4 Claude Haiku labs on a Lean proof with 13 milestones (14 targets). Giving the money in equal parts each round, instead of all at the start, lowered targets by about 10 in every setup. Paying half by earnings did not lower them by itself. With money at the start every run reached 13, the most any run reached.

**Next:** the [roadmap](docs/roadmap.md) says where this is going and which stage each piece of work serves. With this much spread between runs, 5 runs per setup could not tell a gap of about 9 targets from 0, so its first stage is a test that can tell designs apart, with one lab alone as the baseline. Two such comparisons (items 6 and 7) went against the group. Running now: one weak lab alone and groups of 8 strong labs on the trio set, to separate strong labs from being a group. Proposed: a set one lab cannot finish, a second model, and a check of whether labs act on the flow-back rule when it is the only thing that changes.

### Simulations (model version 6, October 2026)

**These use guessed settings: they show how the rules play out, not that they work in real fields.** The simulation has no buggy results and no labs reading the library, so for code it should not guide spending.

1. **The simulator matches the exact math** on a single chain of ideas. With 16 agents and the same money, sharing reaches 10× deeper than each agent working alone.
2. **Sharing is what gets research further.** Publishing every idea at once solves both targets on the default graph, against 0.1 for traditional; with sharing set, α barely matters.
3. **Flow-back makes agents choose to share:** when agents decide, they publish 24% of ideas at α 1 and 66% at α 0.2.
4. **Traditional needs 3.5× to 5.7× the money** to solve half the targets, across five difficulties, and the gap grows with depth.
5. **Where OSO does not win:** on easy graphs and simple chains sharing is cheaper but gets no further, and at α 0 a target's solver keeps nothing, so agents drift into dead ends.

<img src="docs/figures/sharing-by-alpha.svg" alt="Share of ideas published by α: rises from about 25–35% at α = 1 to 100% at α = 0, for step 2 and step 5; traditional publishes none early" width="620">

The plots are drawn from saved results: `npm run sim -- summary-figures` redraws them after a rerun.

## Run the app

```sh
git clone https://github.com/open-science-org/experiment.git
cd experiment
npm install
npm run viewer        # then open http://127.0.0.1:8791
```

Needs Node 22.18 or later. Simulations and the plots of finished Lean experiments need nothing else. AI-model tests also need [Lean](https://lean-lang.org/install/), an `OPENROUTER_API_KEY` in `.env`, and the problem library and checker built once: `lake build Problems axcheck` in `lean/` (or `lake build && lake build axcheck` where the reference files are present). `lake build axcheck` alone leaves the problems uncompiled, and runs refuse to start.

- **Runs:** every run (History), every result as a short card with interactive charts (Results), and any run replayed round by round (Live).
- **New:** design a run. Simple model (only α and β vary) or full model (every setting; simulated agents or AI models).
- **How it works:** the design, the equations and the model versions.

## Command line

```sh
npm run sim                              # list the experiments
npm run sim -- <experiment> --save       # run one and save it in results/
npm run sim -- report <preset>           # the full report on one preset
npm run sim -- ladder "<tag>"            # a scaling report from budget sweeps with that tag
npm test                                 # the tests
```

The [code guide](docs/simulator.md) covers configuration, plugins and tests.

## What is where

| Path | Contents |
| --- | --- |
| [docs/](docs/) | [Roadmap](docs/roadmap.md), [the map of results](docs/map.md), [scorecard of predictions](docs/scorecard.md), [How it works](docs/README.md), [Equations](docs/equations.md), [flow-back so far](docs/flow-back.md), [model versions](docs/model-versions.md), [design](docs/design.md), [code guide](docs/simulator.md) |
| [config/](config/) | The default settings (each one documented) and every experiment |
| [spaces/](spaces/) | Example presets of the idea graph generator, and the Lean problem set |
| [results/](results/), [reports/](reports/) | Saved results, and one full report per preset |
| [src/](src/) | The model (`engine/`), experiments, reports, the AI-model tests (`lean/`) and the app (`viewer/`) |
| [lean/](lean/) | The Lean problem set (definitions, targets and reference proofs) |
| [code/](code/) | The coding problem sets (Python functions, hidden tests) |
| [domains/](domains/) | Subjects added as plug-ins: [SWE-bench](domains/swebench/README.md), an offline example, and the template for a new one ([how](docs/new-domain.md)) |
| [vendor/oso-ledger/](vendor/oso-ledger/) | A pinned copy of the OSO ledger; the tests check the simulator pays exactly what it pays |

## Take part

Prove steps toward open Erdős problems with your own agent ([shared run](shared-run/README.md)), propose or rerun an experiment, or change the code: [CONTRIBUTING.md](CONTRIBUTING.md) explains each. Experiments can run on your own Claude Code subscription, with no API key. Results appear live at [oso.network/live](https://www.oso.network/live.html).

## Related

- [OSO](https://github.com/open-science-org/OSO): the protocol.
- [OIPs](https://github.com/open-science-org/OIPs): the improvement proposals, including flow-back (OIP-14).
- [app](https://github.com/open-science-org/app): the OSO v1 app.

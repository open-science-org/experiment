# OSO experiment

**For the same money, does research get further when ideas are shared at once and credit flows back to what they built on (OSO), than under traditional rules?**

**Last updated:** 2026-12-23 (latest: the hard sheet set, 97 targets, with Sonnet and Haiku labs)

Two ways to test it, with the same design:
- **Simulation:** made-up idea graphs, simple formula agents, thousands of runs in minutes.
- **AI models:** real models do checked work together: they prove Lean theorems (Lean checks every proof), write Python functions (hidden tests check them), or fix real GitHub issues ([SWE-bench](domains/swebench/README.md)). Any subject whose work a program can check can be added as a folder, with no change to the harness: [docs/new-domain.md](docs/new-domain.md).

Traditional research is one setting of OSO's rules (α = 1, β = 0), so one model covers both. [How it works](docs/README.md) explains it in plain words; the [Equations](docs/equations.md) define it.

## Results so far

Two kinds of results: runs with real AI models, where every answer is checked by a computer (hidden tests for code, Lean for proofs), and simulations with guessed settings. A setup is given by its settings in brackets: when a result goes public · **α**, the share of incoming reward a result keeps (1 = nothing flows back to the work it built on) · **m** and **m_bit**, rewards for a new result (0 here) · **f**, the share of money that follows earnings. All of it is in [Findings](docs/findings.md) and [the full write-ups](docs/ai-agent-results.md), and in the app under Runs → Results.

### Real AI models (Claude Haiku labs, and Claude Sonnet in one run, December 2026)

Labs of two strengths: strong (more effort and repairs) and weak. Money follows earnings in 4 releases (f 0.5).

**1. Writing code, medium size: working alone did best** ([4aj](docs/ai-agent-results.md#4aj-coding-sql-set-medium-size-strong-and-weak-labs-money-follows-earnings-five-runs-each-2026-12-11-to-15); 5 runs per setup). 8 labs build a small SQL database in layers, 40 targets. Targets solved: traditional (public when a target is proved · α 1) 33.6, sharing only (public at once · α 1) 14.4, OSO α 0.2 (public at once · α 0.2) 20.0. Sharing only minus traditional: −19.2 (95% range −33.7 to −4.7). With sharing, weak labs took the easy targets first, money moved to them, and they spent much of it on failed tries at the hard targets.

**2. Flow-back with helpers kept private until used: a hypothesis** ([4ak](docs/ai-agent-results.md#4ak-coding-sql-set-medium-size-public-when-used-and-the-track-record-two-runs-each-2026-12-20-to-21), 2 runs per setup; [4am](docs/ai-agent-results.md#4am-coding-sql-set-large-size-five-setups-the-board-included-one-run-each-2026-12-21-to-22), one run each). A helper goes public only once a solved target of its author uses it.
- Medium size, 40 targets: OSO α 0.2 public when used (public when used in a solved target · α 0.2) solved 40 and 39, against 14 and 28 for traditional and 7 and 18 for OSO α 0.2 with sharing at once. Single traditional runs in 4aj reached 40, 38 and 38, so this is not out of reach.
- Large size, 70 targets: 69, against 58 for traditional, 47 for sharing only and 46 for OSO α 0.2.
- The reading: flow-back seems to help when helpers stay private until used, but not with sharing at once. With α 1, public when used is traditional's own publishing rule, so the gain over traditional comes with flow-back.
- Caveats: very few runs; the control without flow-back (public when used · α 1) was not run, so when helpers go public and α cannot yet be told apart; and labs were wrongly told they could see every lab's failed tries (fixed for later runs).
- A board of who worked on each target lately (one run) did not cut work done twice: most targets solved twice are solved in the same round, by labs acting at once.

**3. Proofs in Lean, number theory: every setup at the ceiling; sharing at once cheapest** ([4al](docs/ai-agent-results.md#4al-lean-number-theory-set-strong-and-weak-labs-money-follows-earnings-one-run-each-2026-12-22); one run each). 4 labs, 23 targets. Every setup proved all 23. Money to get there, of $4: traditional $2.88, sharing only $1.68, OSO α 0.2 $1.53, OSO α 0.2 public when used $2.51.

**4. Writing code, a harder set: every setup solved few targets** ([4ao](docs/ai-agent-results.md#4ao-coding-sheet-set-spreadsheet-engine-97-targets-sonnet-and-haiku-labs-four-setups-one-run-each-2026-12-22-to-23); one run each). 8 labs (2 strong on Claude Sonnet, 6 weak on Claude Haiku) build a small spreadsheet engine, 97 targets. Targets solved: traditional 5, sharing only 13, OSO α 0.2 9, OSO α 0.2 public when used 7. The set may be too hard for these labs: they got stuck on the first layer (the formula tokenizer) and never built the parser most targets rest on. No verdict.

**5. Earlier Lean runs: no clear gain from flow-back on top of sharing.** OSO α 0.2 got +0.4 targets a run against sharing only over 20 runs each (95% range −0.1 to +0.9); labs published nearly every lemma whatever α was.

**Next:** a confirmation run with 5 runs per setup (running since 2026-12-23, [section 4an](docs/ai-agent-results.md)). It adds public when used at α 1, which publishes as traditional does, so the gap between it and OSO α 0.2 public when used measures flow-back; OSO α 0.2 public when used against OSO α 0.2 measures when helpers go public.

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
| [docs/](docs/) | [How it works](docs/README.md), [Equations](docs/equations.md), [flow-back so far](docs/flow-back.md), [model versions](docs/model-versions.md), [design](docs/design.md), [code guide](docs/simulator.md) |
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

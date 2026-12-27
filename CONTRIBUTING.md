# Contributing

There are several ways to take part. Pick the one that fits; each has its own path.

| You want to | Start here |
| --- | --- |
| Prove steps toward open problems with your own agent | [shared-run/README.md](shared-run/README.md) (a robot checks and records every proof) |
| Propose, run or rerun an experiment | [Experiments](#experiments) below |
| Add a subject: a benchmark such as SWE-bench, a test suite, a field | [Subjects](#subjects) below, then [docs/new-domain.md](docs/new-domain.md) |
| Change the code (the harness, the simulator, the app) | [Code](#code) below |
| Check someone's result, or earn points for a result of your own | [research/README.md](research/README.md) (a bounty per question; it flows back to what a result built on) |

## Rules for every change

- **Every change goes through a pull request.** `master` is protected: nothing is pushed to it directly, and a pull request merges only when CI passes (type check, tests, and the private-files check). Maintainers turn on auto-merge, so a green pull request merges without waiting for anyone.
- **One topic per pull request**, on a branch named `<area>/<topic>`, for example `harness/stuck-note`, `results/qrm2-haiku-4`, `code/tiny-v2`, `domain/my-benchmark`.
- **Never commit these.** CI rejects them:
  - `.env`, API keys and tokens.
  - The hidden answers of a problem set: `lean/Reference/QR*.lean`, `lean/reference-dag-qr*.md`, and the sql coding set's `code/sql/reference.py` and `code/sql/tests.json`. Labs must not be able to find the reference proofs or the hidden step map, so these stay on the maintainer's computer.
  - Run transcripts (`lean/runs/`): they are large and published separately.
- **`site/` is generated** (`npm run site`, from the results and the local transcripts). Do not edit it by hand. A maintainer rebuilds it in its own pull request.
- **AI agents follow the same rules.** A Claude Code, Codex or Cursor session works on its own branch in its own working copy, never in a folder another session is using:
  ```sh
  git worktree add ../experiment-<topic> -b <area>/<topic> origin/master
  ```
  Two sessions in one folder mix their uncommitted changes, and switching branches in one switches it for the other.

## Experiments

An experiment is a question, setups that differ in one thing, a measure fixed in advance, and enough runs to see a difference.

1. **Propose it:** open an issue with the [experiment template](https://github.com/open-science-org/experiment/issues/new?template=propose-experiment.yml). Say what you expect, and what result would count against OSO.
2. **Fix the design before running:** a pull request that adds the run's name, question and design to `src/lean/names.ts`, and says which stage of the [roadmap](docs/roadmap.md) it serves. The plan names the gap the run is meant to see and the runs that needs; `node scripts/runs-needed.ts` works both out from saved runs. If you write down what the simulation, or you, expect of the run, add it to the [scorecard](docs/scorecard.md) as a Pending row in the same pull request. Once it is merged, the measure and the number of runs do not change. Exploratory runs are fine too; name them `test-…`, and they count as leads, not findings.
3. **Run it** (below).
4. **Report it:** a pull request with `results/community/<run>/` (written by the run), a section in [docs/ai-agent-results.md](docs/ai-agent-results.md), its rows in [the map](docs/map.md), the outcome of any prediction on the [scorecard](docs/scorecard.md), and a line in [docs/findings.md](docs/findings.md) if it changes what we know. Report results against OSO the same way as results for it, and say when a run was not a fair test.
5. **Record it, so someone can check it:** add `research/records/R-<run>.json` naming the question it answers and what it builds on ([research/README.md](research/README.md)). It stays unverified, and earns no points, until someone on another GitHub account recomputes its numbers. To check someone else's result, claim it first with a `K-` record so nobody repeats your work.

### Running, or rerunning, a comparison

You need Node 22.18 or later, [Lean](https://lean-lang.org/install/), and the problem library and checker built once: `lake build Problems axcheck` in `lean/` (or `lake build && lake build axcheck` where the private reference files are present). `lake build axcheck` alone is not enough: without the compiled `Problems` library every attempt fails before its proof is checked, so a run refuses to start. The labs can be:

- **Claude through your own Claude Code subscription** (`code:haiku`, `code:sonnet`): no API key and nothing to pay beyond the subscription. Budgets are still counted at list price, so every setup gets the same amount of work. A long run can reach the subscription's 5-hour usage limit; turns in that window fail and are counted as lost, so check `turns lost to errors` in the summary.
- **OpenAI models through your own Codex login** (`codex:gpt-6.2-sol`, `codex:gpt-6-luna`, or any other model your login offers): install the [Codex CLI](https://developers.openai.com/codex/cli), run `codex login` once, and name the model after `codex:`. No API key. Budgets are counted at OpenAI's list price (the table in `src/lean/agent.ts`); for a model not in that table add `--codex-price input,cached,output` in dollars per million tokens. The run makes one test call per model before it starts, so a model your login does not offer is refused before any work is spent. Each call carries about 11,000 tokens of Codex's own instructions, counted as the lab's work.
- **Any model on OpenRouter** (`deepseek/…` and others): set `OPENROUTER_API_KEY` in `.env`. This is paid by the token.

Always start with `--dry-run`: it prints what the run would do and the most it can spend, and calls no model.

```sh
npm run pilot -- community --problems deep --societies traditional,shared,oso-0.2 \
  --agents code:haiku,code:haiku,code:haiku,code:haiku --budget 1 --rounds 300 \
  --may-stop no --repeats 5 --run my-deep-haiku-1 --dry-run
```

`npm run pilot -- community --help` lists every option. The quadratic-reciprocity sets (`qr`, `qrm`, `qrm2`, used in the latest runs) keep their reference proofs private, so only a maintainer can run them; `main`, `hard`, `big` and `deep` (Fermat's little theorem from scratch) work from a fresh clone. Keep the Mac plugged in: on battery it sleeps and the run stalls.

A run streams itself to the [Live page](https://www.oso.network/live.html) every minute and once at the end (`--live no` turns this off; with no right to push to this repository it stops by itself, with one line in the log). It pushes only the `live` branch. A run carried on with `--continue` after a usage limit shows there as part of the run it carries on, marked paused while it waits. `sh scripts/live-push.sh <run id>` streams an older run by hand.

With `--at-limit wait`, a run that hits the Claude or Codex usage limit does not stop: it sleeps until the limit resets and sends the same call again, so no turn or money is lost, and runs with `--follow` (which `--continue` cannot carry on) go on too. It waits at most 6 hours, then stops as before. `result.json` keeps the waits (`limitWaits`), and the Live snapshot shows `waitingAtLimit` while one lasts. The default, `--at-limit stop`, stops the run as before, for runs whose plans were fixed with that rule.

Other subjects are named the same way: `--domain code` (Python functions checked by hidden tests, in macOS's sandbox or in Docker elsewhere; see [code/README.md](code/README.md)), `--domain swebench` (real GitHub issues; see [domains/swebench/README.md](domains/swebench/README.md)), or any folder under `domains/` (`npm run domain -- list`).

## Subjects

A subject is anything whose work a program can check. Lean and Python functions are built in; every other subject is a folder under `domains/`, and adding one changes nothing in the harness. You need no TypeScript: a subject is a `domain.json`, a tasks file and a checker in any language that reads one JSON request and prints one JSON answer.

```sh
npm run domain -- new my-subject      # domains/my-subject/ from the template
npm run domain -- check my-subject    # plays the reference, refuses nonsense, runs stand-in labs: must end with "Ready"
```

[docs/new-domain.md](docs/new-domain.md) explains every field and the checker protocol. `domains/patch-demo` (patches to a small package, offline) and `domains/swebench` (SWE-bench) are examples to copy. Subjects that run a lab's work need a sandbox (`check.sandbox: "docker"`): Docker, macOS's own sandbox, or bubblewrap on Linux, whichever the machine has ([docs/new-domain.md](docs/new-domain.md#where-checks-run)); CI has Docker. A subject's pull request needs `npm run domain -- check <id>` to pass, and a line in its README on what it can and cannot test.

## Code

```sh
npm install
npm run check   # type check
npm test        # the tests, about five minutes (coding and subject tests run in whichever sandbox the machine has: Docker, macOS's, or bubblewrap; with none, they are skipped)
```

The [code guide](docs/codebase.md) maps the repository; [docs/simulator.md](docs/simulator.md) covers the simulator. Add a test for any change to how labs are prompted, checked or paid: a small change there can quietly change every result. A change to a prompt should leave old runs comparable, or say in the pull request that it does not.

## Questions

Open an issue, or comment on the one you are working from.

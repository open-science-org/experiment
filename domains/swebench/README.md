# SWE-bench as a subject

Real GitHub issues from [SWE-bench](https://www.swebench.com): each posted target is one issue in an open-source Python project. A lab solves it with a patch. SWE-bench's own evaluation harness then runs the project's tests in Docker, the same way a leaderboard entry is checked.

| | |
| --- | --- |
| A target | one SWE-bench instance (`T1`, `T2`, ...). Accepted when SWE-bench reports it **resolved**: the issue's hidden tests (FAIL_TO_PASS) pass and no test that passed before (PASS_TO_PASS) fails. |
| A lemma (helper) | a partial fix for one target, `CLAIM: T3: what it does`. Accepted when it applies at that target's commit and every PASS_TO_PASS test still passes. Others can finish it: `USES: <its name>` applies it first. |
| What labs see | the issue, and with `--context oracle` (the default) the files the gold patch changes, at the base commit, with line numbers. The target list shows titles only; `ACTION: open T3` reads one in full. |
| What labs never see | the tests, the gold patch, hints. They sit in each task's `instance` field, which only `check.py` reads. |
| Bounty | 100 for every target. |

## Set it up once

SWE-bench runs only on a machine with Docker (Docker Desktop, Colima or OrbStack on a Mac, Docker on Linux): its own harness builds a container for each issue. A Mac's own sandbox or bubblewrap is not enough. Collaborators without Docker, including most cloud sessions, can work on the other subjects.


1. Docker running, and the evaluation harness installed: `pip install swebench` (into the `python3` on your PATH, or set `OSO_SWEBENCH_PYTHON` to the interpreter that has it).
2. Get the instances. Either download a SWE-bench file (`.jsonl`, `.json` or `.parquet`) and use `--from`, or let the importer fetch it from Hugging Face (`pip install datasets`):

   ```sh
   python3 domains/swebench/import.py --dataset SWE-bench/SWE-bench_Lite --set lite --limit 20
   python3 domains/swebench/import.py --from swe-bench-verified.jsonl --set verified --repos psf/requests,pallets/flask
   ```

   This writes `domains/swebench/tasks/<set>.jsonl`. That file is git-ignored: it is made on your machine, from data anyone can download.
3. Check it before spending anything. This plays every gold patch through the real evaluation, sends each target a patch that cannot apply, and runs stand-in labs:

   ```sh
   npm run domain -- check swebench --problems lite
   ```

   The first check of each instance pulls its Docker image (about 1 to 3 GB), so start with `--limit 5`.

## Run

```sh
npm run pilot -- community --domain swebench --problems lite \
  --societies traditional,shared,oso-0.2 --agents code:sonnet,code:sonnet,code:sonnet,code:sonnet \
  --budget 2 --rounds 100 --run swe-lite-sonnet-1 --dry-run
```

Checks are slow: a few minutes each, two at once (`check.parallel` in `domain.json`). Raise that if your machine has the memory.

## Settings (environment)

| Variable | What it does |
| --- | --- |
| `OSO_SWEBENCH_FEEDBACK` | `summary` (default): labs learn whether the patch applied and how many tests failed. `tests`: also the names of the failing tests. |
| `OSO_SWEBENCH_PYTHON` | The interpreter that has the `swebench` package. |
| `OSO_SWEBENCH_ARGS` | More arguments for `swebench.harness.run_evaluation`, e.g. `--task_repo <path>` to build images instead of pulling them. |
| `OSO_SWEBENCH_TIMEOUT` | Seconds the tests of one check may run (default 1800). |
| `OSO_SWEBENCH_EVAL` | Replaces the evaluation command. The tests use it with a stand-in (`test/fixtures/swebench/fake_eval.py`). |

## What this subject can and cannot test

- **Targets are separate.** In the Lean and code sets, targets share hidden steps, so one lab's lemma helps many targets. SWE-bench issues are separate problems in separate projects at separate commits. The only building-on here is partial fixes for the same issue. Expect flow-back to matter less than in the Lean and code sets. A run is still a fair test of sharing at once against keeping work private.
- **One reply per turn, no tools.** Labs see the issue and the relevant files, then write a patch. That is close to SWE-bench's "oracle retrieval" setting, not to the agents on the leaderboard that explore the repository with tools. Scores are not comparable with the leaderboard.
- **Contamination.** SWE-bench is public, and models may have seen the fixes. This hits every setup alike, so comparisons between setups are still fair; absolute scores are not.
- **Checked by:** `test/domains.test.ts` runs the importer and the checker against two made-up instances with a stand-in evaluator. A real evaluation needs the dataset and Docker images, so it is not part of CI. Run `npm run domain -- check swebench` after any change to `check.py`.

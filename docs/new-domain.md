# Adding a subject (a benchmark, a test suite, a field)

The community harness runs any subject in which work can be checked by a program. Lean proofs and Python functions are built in. Anything else is a folder under `domains/`. Adding one needs no change to the harness: the rules, money, publishing, flow-back, library search, summaries and the Live page are the same for every subject.

```sh
npm run domain -- new my-subject      # domains/my-subject/, copied from domains/_template
# edit domain.json, tasks.json and check.py
npm run domain -- check my-subject    # must end with "Ready"
```

Then open a pull request on a branch `domain/my-subject`. `npm run domain -- list` shows every subject. To work on a subject outside the repository first, name its folder by path: `--domain ./path/to/folder`.

Two examples to copy from:

| Folder | What it shows |
| --- | --- |
| [`domains/patch-demo/`](../domains/patch-demo/) | Patches to a small Python package, checked by its tests in Docker. One hidden step (a helper patch) that three targets build on. Runs offline, in seconds; CI runs it. |
| [`domains/swebench/`](../domains/swebench/) | [SWE-bench](https://www.swebench.com): real GitHub issues, checked by SWE-bench's own evaluation harness. Shows long statements (`brief`), private fields, and a checker that calls another tool. |

## The three files

A subject has three files: `domain.json` says what labs are told and how work is checked, `tasks.json` lists the problems, and a checker program decides what is accepted.

### `domain.json`

Only `work`, `tasks` and `check` are required.

| Field | What it is | Example |
| --- | --- | --- |
| `id` | The folder's name. | `"patch-demo"` |
| `work` | What the community does. Labs read "a research community …". | `"fixing real GitHub issues, by writing patches"` |
| `tasks` or `sets` | The tasks file, or several sets by name (`--problems` picks one; the first is the default). | `"tasks.json"`, `{"lite": "tasks/lite.jsonl"}` |
| `check.command` | The checker, run from the subject's folder. | `["python3", "check.py"]` |
| `check.timeout` | Seconds before a check is stopped and refused (600). | `120` |
| `check.parallel` | Checks at once at most (4). | `2` |
| `check.sandbox`, `check.image` | `"docker"`: the checker runs in a box, whichever the machine has (see *Where checks run* below): inside `image` with Docker, otherwise in macOS's sandbox or Linux's bubblewrap around the host's own command. No network, the subject read-only, writes only to a scratch folder. Use it whenever the checker runs the lab's work. `"none"` (default): the checker isolates the work itself, as SWE-bench's harness does. | `"docker"`, `"python:3.13-slim"` |
| `check.env` | Environment variables passed to the checker. Nothing else is passed, so API keys stay out. | `["DOCKER_HOST"]` |
| `definitions` | What every lab is shown: text, a list of lines, or `{"file": "definitions.md"}`. | |
| `rules` | One paragraph on what a submission may and may not do. | |
| `fence`, `comment` | The code block's language tag, and what starts a comment in it (`text`, `#`). | `"diff"` |
| `checker` | The checker's name in failure lines ("Checker"). | `"Tests"` |
| `helpers` | May labs add results of their own (lemmas)? (`true`) | |
| `helperClaim` | What a helper's CLAIM line must say. | `"the target it is for, then what it does"` |
| `cite` | `"uses"` (default): a result counts as built on only when the USES line names it. `"mention"`: also when the work names it. Use `"mention"` where work calls results by name, as code does. | |
| `size` | `"tokens"` (default) or `"lines"` (lines a patch adds and removes). Flow-back is split by it. | |
| `bounty` | Every target pays this. Unset: 4 · 2^(depth − 1), as in the Lean runs. | `100` |
| `brief` | Statements are long: the target list shows titles, and a lab reads one with `ACTION: open <ID>`. | `true` |
| `caveats` | How this subject differs from the Lean runs. Every run's summary lists them. | |
| `files` | More files whose hashes a run's manifest records. | `["repo/app.py"]` |

### `tasks.json`

A JSON array, or one JSON object per line (`.jsonl`). Each object is one task:

| Field | What it is |
| --- | --- |
| `statement` | What labs are shown. Required. |
| `id` | What labs call it: `T1`, `T2`… for targets. Hidden steps get `H-01`… if they have none. |
| `name` | A short name, unique in the set. Default: the id. |
| `posted` | `false` for a hidden step of the reference solution: not shown to labs, played by stand-in labs. Default `true`. |
| `title` | One line for the target list (with `brief`) and the Live page. |
| `uses` | The tasks (by id or name) its reference builds on. Depth comes from these, and so do the hidden map and stand-in play. No cycles. |
| `area` | A group, for the Live page's map. |
| `reference` | The reference work. Stand-in labs and `npm run domain -- check` use it; labs never see it. |
| anything else | Private: only the checker sees it. Hidden tests, a repository and commit, a gold answer. |

A subject whose problems come from a public dataset can make this file with a script (see `domains/swebench/import.py`) and git-ignore it. A subject whose answers must stay private can do the same: CI rejects listed private files (see CONTRIBUTING.md).

### The checker

Any program, in any language. The harness starts it once per check, writes one JSON request on its standard input and reads one JSON answer from the last line of its standard output that is a JSON object. Anything it prints to standard error is shown only if it fails.

The request:

```json
{
  "kind": "target",
  "dir": "/abs/path/domains/my-subject", "set": "main",
  "task": { "id": "T1", "statement": "...", "tests": ["...hidden fields too..."] },
  "work": "the lab's code block, without its header lines",
  "uses": ["fix_parser"],
  "library": [ { "name": "fix_parser", "claim": "T1: the parser keeps blank lines", "work": "...", "uses": [] } ]
}
```

For a helper, `kind` is `"helper"`, `task` is null, and `name` and `claim` are the lab's. `library` holds every result the work builds on, directly or through others, those first: apply them in that order.

The answer:

```json
{ "ok": false, "errors": ["2 of 9 hidden tests failed: test_empty, test_unicode"] }
```

`errors` is what the lab is told. Say what failed, not what was expected: hidden tests stay hidden. An optional `"uses": ["fix_parser"]` says which library results really counted. Flow-back follows it; without it, flow-back follows the USES line.

A checker that crashes, hangs past `check.timeout` or prints no answer refuses the work, and says why. The run goes on.


## Where checks run

Collaborators run OSO on Macs, on Linux machines and in cloud sessions, so a subject whose checker runs lab work (`check.sandbox: "docker"`) uses whichever box the machine has, in this order (`src/sandbox.ts`):

| Box | Where | Notes |
| --- | --- | --- |
| Docker | Docker Desktop, Colima or OrbStack on a Mac; Docker on Linux; CI | Runs `check.image`, so results do not depend on the machine's own Python |
| macOS sandbox (`sandbox-exec`) | every Mac | Runs the machine's own `python3`; it must not live under `/Users` (Homebrew's or the system's is fine) |
| bubblewrap (`bwrap`) | Linux, including many cloud containers that cannot run Docker (`apt install bubblewrap`) | Runs the machine's own `python3` |

With none of them, the check is not run: the error says what to install, and `npm run domain -- check-all` skips the subject with a note (CI sets `OSO_REQUIRE_SANDBOX=1`, so there it fails instead). `OSO_UNSANDBOXED=1` runs the checker as it is, for work you trust (a subject's own references); a run checked that way says so in its summary. `OSO_SANDBOX=docker|sandbox-exec|bwrap|none` picks a box by hand. Every run's `manifest.json` records the box its checks ran in (`sandbox`).

A subject that needs Docker itself (SWE-bench: its harness builds a container per issue) can run only where Docker is; collaborators without it can work on the other subjects.
## What labs see and write

Labs get the subject's `work`, `definitions`, `rules` and the reply format, then each turn the posted targets and the library. A reply is:

~~~
ACTION: target T3
USES: fix_parser, add_header
```diff
--- a/app.py
+++ b/app.py
...
```
~~~

A helper:

~~~
ACTION: lemma fix_parser
CLAIM: T3: the parser keeps blank lines
USES: none
```diff
...
```
~~~

Searching the library, the lab's notebook, passing, the planner and money following earnings all work as in the Lean runs. Nothing in a subject needs to know about them.

## Checks before a run

`npm run domain -- check <id>` loads the subject and reports any mistake in it. It then:

1. plays every task's reference through the checker, in the order they build on each other: each must be accepted;
2. sends each target a piece of nonsense: each must be refused, because a checker that accepts anything makes every run meaningless;
3. runs stand-in labs (no model, no money) under traditional, shared-library and OSO rules: every target must be solved, and the books must balance.

What it cannot check is whether a target can be solved from what labs are shown. The coding sets were caught by this: a rule was written only in a hidden helper. Before a paid run, give an agent only the posted text and run what it writes against the checker (see "Checking a set before it is run" in [code/README.md](../code/README.md)).

## When data is not enough: `domain.ts`

A subject whose replies or checks do not fit the protocol can give a `domain.ts` instead of `domain.json`. It default-exports a function from the run's options (`{ problems, maxSize, dir }`) to a `Domain`. The interface is in [src/domain.ts](../src/domain.ts); [src/lean/domain.ts](../src/lean/domain.ts) and [src/code/domain.ts](../src/code/domain.ts) implement it. It is loaded the same way and checked by the same command.

## Not done yet

- Labs take one action a turn and use no tools. A subject where an agent should explore (run commands, read files) needs the harness to give labs a workspace. Today the statement must carry what a lab needs to read (`domains/swebench` shows the files a fix touches).
- The step chart on the Live page (which hidden steps a lab's results match) is drawn for Lean only.
- The harness's own sentences still say "prove" and "lemma" in places. Subjects word their own parts.

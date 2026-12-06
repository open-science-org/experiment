# How a lab finds what is already proved: lookup by the harness

2026-12-06. The option `lookup` (`--lookup yes`, the default for new runs). Code: `src/lean/lookup.ts`, used in `src/lean/community.ts`. Tests: `test/lookup.test.ts`. The fault it answers: [results, section 5](ai-agent-results.md#turns-lost-to-lemmas-already-in-the-library-looked-at-2026-12-06).

## The problem

A lab knows what has been proved only from its prompt. It has no memory between turns.

| Before | What happened |
| --- | --- |
| The prompt showed 60 results of a library of 200 to 440 | labs could not tell which basics existed |
| A lab that proposed an existing lemma was told "already in the library" and asked for another | it guessed another basic, and another: a model call each time |
| A lab could search, by replying with a search line | each search was a model call, and labs searched no more before a duplicate than before a success |

In the sharing setups a fifth to nearly half of all model calls came after an "already in the library" answer. Nearly half of the proposals repeated the lab's own earlier lemma.

## The rule

**The harness does the looking up. No lookup costs a model call.**

| Part | What the harness does | Cost |
| --- | --- | --- |
| Index | Every prompt lists every result the lab can cite, by name, grouped by the first word of the name, the lab's own marked `*` | about 1,700 to 2,300 tokens for 300 to 370 results; paid by the harness |
| Settle | A proposal already in the library ends the try at once: no further model call that turn | none |
| Remember | At its next turn the lab is told what it proposed and the name it has in the library | one line |
| Match | A proof that cites a result by its usual name (`add_comm` for `add_comm_N`) is tried again with the library's result of that name; the checker decides | checker time only |
| Suggest | If no name matches, the error the lab gets back names the closest results | none |

"Already in the library" means, in this order:

1. the same statement;
2. the same statement with other variable names;
3. by the checker: a library result as it stands, or with its variables filled in, **with no definition unfolded**. So `0 + (a + b) = a + b` is `0 + a = a` again, but `a ^ 1 = a` is not `1 * a = a` again (it follows only by unfolding the power). Looked for among the 6 results closest in words.

## What stays the same

- The checker decides everything: a matched name counts only if the proof then checks, and credit goes to the result the checker says was used.
- The 60 results shown in full (30 newest, 30 related to the lab's last tries) and the lab's own search stay.
- A traditional lab gets the same, over its own results and what is public.
- It works on names and statements only, so it serves the coding subject too (an unknown Python name is matched the same way; the "already there" check by statement applies, the checker's version does not yet).

## Who pays

The index is the harness's doing, so the harness pays for it: for each reply, the index's share of the prompt's tokens, taken from what the prompt (not the answer) cost. It is booked as coordination, beside the searches (`coordCost`, `coordUsage`). A lab's budget then buys the same work whether its library has 40 results or 400. This needs `freeCoordination` (on by default).

## Why this design

| Choice | Reason |
| --- | --- |
| An index of names, not a better choice of 60 | With 340 to 440 results no choice of 60 shows most of them: showing the 30 most cited and the 30 newest would have had the re-proposed lemma in view 20 to 29% of the time, against 15 to 23% (from the logs) |
| Names, not statements | names are short (about 5 tokens), and labs already use the library's own usual name in 57 to 77% of their re-proposals |
| The harness settles a duplicate | it has already found it; asking the model again buys another guess |
| Lean confirms near-duplicates | text rules alone miss a reordered or filled-in statement; the checker cannot be wrong about it |
| No unfolding in that check | with unfolding, distinct basics count as each other (found in the first replay: `a ^ 1 = a` was refused as `1 * a = a`) |
| No trained retrieval | the library is hundreds of results, and word overlap weighted by rarity is the strongest signal that needs no model |

From the literature (read 2026-12-06; numbers as their authors report them):

- Symbol overlap weighted by rarity is the best selection of premises without a trained model (MePo in Isabelle's Sledgehammer; SInE's "rarest symbol" rule). On Mathlib it finds 38% of the needed premises in the top 16, a trained selector 64% ([Premise selection for a Lean hammer](https://arxiv.org/html/2506.07477v2)). Plain word match on text is weaker: 17% in the top 10 ([LeanDojo](https://arxiv.org/pdf/2306.15626)).
- Systems that grow a lemma library remove near-duplicates before adding: LEGO-Prover by text similarity ([paper](https://ar5iv.labs.arxiv.org/html/2310.00656)), Mathlib's own duplicate check by comparing types with binder names erased.
- Agents that build a skill library show the agent a short ranked list of what exists (Voyager; Aider's repository map shows names and signatures in about 1,000 tokens: [docs](https://aider.chat/docs/repomap.html)).
- Models invent names that follow the convention; suggesting close names after an unknown-name error helps.

## Tests

| Test | What it shows |
| --- | --- |
| `test/lookup.test.ts`, 9 without Lean | usual names; the index (grouping, own results, the token limit); reading unknown names from Lean and Python errors; candidates; whole-word replacement; the prompt with and without the option; private results stay unlisted |
| 3 with Lean (whole turns) | a duplicate costs 1 model call, not 3; a renamed statement and a filled-in one are caught, one that needs unfolding is not; a usual name is matched and credit goes to the result used; the index's cost is the harness's and nothing is lost |
| `scripts/lookup-eval.ts` | from finished runs' logs, with no model call: the replies the lookup removes |
| `scripts/replay-turn.ts … as-run,lookup` | real turns of finished runs taken again by the same model, with and without the lookup |

### From the logs (5 runs per setup)

| Experiment | Setup | Replies a run | Asked again after "already in the library" | Unknown name; of those, in the library | Index at the end |
| --- | --- | --- | --- | --- | --- |
| qrm3-fixed-1b | traditional | 1,653 | 149 (9%) | 62; 13 | 174 names, 941 tokens |
| | shared library | 1,500 | 341 (23%) | 47; 22 | 309 names, 1,695 tokens |
| | OSO α 0.2 | 1,431 | 320 (22%) | 46; 21 | 343 names, 1,905 tokens |
| qrm3-follow-2 | traditional | 1,825 | 155 (9%) | 70; 21 | 164 names, 916 tokens |
| | shared library | 1,765 | 492 (28%) | 74; 34 | 309 names, 1,844 tokens |
| | OSO α 0.2 | 1,738 | 823 (47%) | 88; 44 | 371 names, 2,324 tokens |

The lookup makes none of the "asked again" calls.

### Replay with the model

96 turns: the shared-library and OSO α 0.2 runs of qrm3-fixed-1b (repeat 1), rebuilt at rounds 40, 70 and 100; 8 turns a round under each rule, 4 Claude Haiku labs in turn. About $1 of work.

| | As run | Lookup |
| --- | --- | --- |
| Turns | 48 | 48 |
| Model calls a turn | 3.79 | 2.25 |
| Calls answered "already in the library" and asked again | 35 | 0 |
| Turns that ended on a result already there | 9 (19%) | 10 (21%) |
| Lemmas accepted | 29 | 29 |
| Target tries; targets proved | 4; 0 | 7; 3 |
| Lab's work a turn | $0.0089 | $0.0056 |
| Paid by the harness a turn (searches, index) | $0.0017 | $0.0011 |

- **Same lemmas, 41% fewer model calls, 37% less work a turn.** The harness paid less too: fewer calls means fewer searches, and that outweighs the index.
- **Labs still propose results that are already there, as often as before** (about one turn in five; at round 100 of the shared run, 7 of 8 turns). Now it costs one model call, not about four. The proposals that remain are facts the library has under another name (`zero_lt_two` is there as `two_pos`, `le_refl` as `le_self`) or a library result with its variables filled in. An index of names cannot show these; the settle rule catches them.
- Targets tried and proved differ by a few turns: too few to read.
- A first replay, with a check that unfolded definitions, refused distinct basics as duplicates (`a ^ 1 = a` as `1 * a = a`); the check was made stricter and the replay run again. The numbers above are from the second.

## Limits

- The index names results; it does not show their statements. A lab that cites a result with the wrong arguments learns it from the checker.
- Past about 700 results the index reaches its limit of 4,000 tokens and drops the oldest names of its largest groups (it says how many). The settle and match rules still cover those.
- A lab can still spend its one reply on a lemma that is already there, and in the replay labs did so as often as before (one turn in five), mostly facts the library holds under another name. The lookup limits that to one model call and tells the lab. Stopping the proposal itself needs the lab to see statements, not only names, or the library to hold one name per fact: not built.
- Results under the lookup do not compare with earlier runs: labs waste fewer calls, and a lemma that is a library result with its variables filled in no longer counts as new.
- To carry on a run made before the lookup, pass `--lookup no` (a continued run must keep its options).

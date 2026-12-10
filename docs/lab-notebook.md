# A lab's own notebook

2026-12-06. The option `notebook` (`--notebook yes`; off by default for now). Code: `src/lean/notebook.ts`, used in `src/lean/community.ts`. Tests: `test/notebook.test.ts`. It follows [lookup by the harness](library-lookup.md).

## The problem

A lab has no memory. Each turn it starts from the prompt the harness writes.

| With the lookup | What still happened |
| --- | --- |
| Every prompt lists every result by name | labs still proposed results that exist under another name, about one turn in five (`zero_lt_two` when the library has `two_pos`) |
| A duplicate is settled with no further model call | nearly half of all duplicate proposals repeated the lab's own earlier lemma |

A list of names cannot fix this. The lab knows the fact by one name, the library holds it under another, and the lab forgets by its next turn what it learned in this one.

## The rule

**Each lab keeps a small notebook. It writes it in its normal reply. The harness gives it back at the start of every turn.**

A reply may end with a notes block, after the code:

````
ACTION: lemma
```lean
theorem dvd_add_right_lab2 (a b c : N) (h : a ∣ b) (k : a ∣ c) : a ∣ b + c := by
  …
```
NOTES:
- two_pos : (0 : N) < two   (lab 3) is "zero_lt_two"
- plan: M5 needs dvd_add_right, then prime_dvd_of_lt
````

| Part | Rule |
| --- | --- |
| Start | a line that starts with `NOTES:`, in capitals, outside a code block. Bold or a heading mark around it is fine (`**NOTES:**`). Notes may begin on that line |
| End | the end of the reply |
| Effect | the block **replaces** the whole notebook |
| No block | the notebook stays as it is. An empty block also leaves it |
| Size | at most 600 tokens (`notebookTokens`, `--notebook-tokens N`). Of a longer block the first lines that fit are kept; the lab is told at its next turn how many lines were dropped |
| Shown | every turn, to its own lab: "Your notebook (only you see it; you wrote it):" |
| Private | no other lab sees it, under any rule (traditional, shared, OSO) |
| Model calls | none extra |
| Truth | the checker decides what is true, not the notebook. The system prompt says so |

The notes count whatever becomes of the answer. A failed proof's notes still replace the notebook: they say what was tried.

### What cannot be confused

| Case | How it is read |
| --- | --- |
| `NOTES:` inside the code block (also one the reply never closed) | code, not notes |
| A code block inside the notes | notes. The harness reads the action and the code from the reply without the notes, so it is never taken for the answer |
| An `ACTION:` line inside the notes | notes |
| Notes written before the answer | the block ends at the `ACTION:` line, so the answer is not lost |
| `notes:`, `NOTES` with no colon, `- NOTES:`, `-- NOTES:` | not a block; the notebook stays |
| A reply with notes and no code | the notebook is set; the lab is told the block comes last |
| Notes in a reply that only searched | not taken (the harness pays for that reply; see below) |

Reading the block is plain text work. It is the same for Lean and for the coding subject.

## Who pays

The lab. The notebook is the lab's choice, unlike the harness's index.

| Tokens | Paid by |
| --- | --- |
| The notes a lab writes (part of its reply) | the lab |
| The notebook in its prompt | the lab |
| The library index (lookup) | the harness, as before: its share does not grow with the notebook |

Nothing of a notebook is booked as coordination (`coordCost`). One existing rule is unchanged: a reply that only searched is paid by the harness, prompt included. So that no part of a notebook is the harness's doing, notes in a search reply are not taken.

## Why this design

| Choice | Reason |
| --- | --- |
| Written in the normal reply | no extra model call; the lab decides if a note is worth its tokens |
| Replaces, not appends | the lab keeps it short and current; an appended notebook only grows, and old plans stay in view |
| A hard size limit | a lab pays for its notebook every turn; 600 tokens is about a tenth of a prompt here |
| Whole lines kept from the top | a cut line is worse than a missing one; labs put what matters first |
| Notes begin at a line that starts with `NOTES:` | in the first replay every lab wrote "NOTES: text" on one line; a rule that wanted the word alone on its line took none of them |
| Runs to the end of the reply | one rule, no closing mark to forget |

## In the record

| Where | What |
| --- | --- |
| `actions.jsonl`, each reply that set the notebook | `notebook` (as kept, after the limit) and `notebookCut` (lines dropped) in that reply's transcript entry. The whole reply stays in `text` |
| `result.json` | `notebooks` and `notebookCut`, one per lab, at the end of the run. Runs without the option have neither |
| `--continue` | restores them from the result, or from the turns if the result has none |

## Tests

| Test | What it shows |
| --- | --- |
| `test/notebook.test.ts`, 9 without Lean | the block present, absent, malformed, after a code block, with `NOTES:` inside the code, with code inside the notes, over the limit; the coding subject; prompts without the option exactly as before; with it, shown to its own lab only (shared, traditional, OSO); the options are checked |
| 3 with Lean (whole turns) | a lemma with notes is accepted and the notebook kept and shown next turn; a failed proof's notes count; a reply without the block keeps the old one; a block over the limit is cut and the lab told; the lab pays (no coordination cost from it; the index's cost is the same with and without a notebook); a run's result holds the notebooks and a continued run starts from them |
| By hand, once | 96 prompts (2 finished runs, 3 setups, 2 rounds, 4 labs) are the same, character for character, as those of the code before this change |
| `scripts/replay-turn.ts … lookup,lookup+notebook 6` | real turns of finished runs taken again by the same model, 6 rounds in a row, with and without the notebook |

### Replay with the model

192 turns: the shared-library and OSO α 0.2 runs of qrm3-fixed-1b (repeat 1), rebuilt at round 70. Each variant: 2 starts in each run, 4 Claude Haiku labs, 6 rounds in a row (rounds 70 to 75), the labs of a start acting together as in a run. No turn was lost to an error. About $1.30 of work in all.

| | Lookup | Lookup + notebook |
| --- | --- | --- |
| Turns | 96 | 96 |
| Model calls a turn | 2.03 | 1.89 |
| Turns that ended "duplicate of … which you can already cite" | 3 (3%) | 16 (17%) |
| … of those, the result was proved by another lab in the same round | 0 | 8 |
| … of a result that was there when the round began | 3 | 8 |
| … of those, the lab's own result | 1 | 3 |
| Lemmas accepted | 86 | 71 |
| Target tries; targets proved | 5; 0 | 0; 0 |
| Turns with no answer | 1 | 9 |
| Lab's work a turn | $0.0051 | $0.0047 |
| Paid by the harness a turn (searches, index) | $0.0018 | $0.0016 |
| Replies that set the notebook | | 128 of 181 (71%) |
| Mean size of a notebook as written | | 144 tokens (limit 600; none over) |
| Labs with a notebook at the end | | 16 of 16, mean 145 tokens |

- **The notebook did not help here. It made things a little worse.** More turns ended on a duplicate, fewer lemmas were accepted, and no target was tried. 96 turns a side is small, and half of the duplicates were labs proving the same next step in the same round, which a notebook cannot prevent. But nothing here points the other way. So the option stays off.
- **Labs use it.** 128 of the 132 replies that did not only search wrote notes. The notes hold what was asked for: names they can cite, what failed and why, a plan.
- **The notebook keeps a wrong belief alive.** Almost every notebook opens with "budget nearly gone", with $0.25 to $0.45 of $1 left and a turn costing half a cent. Once written, the lab reads it back every turn and follows it: one cheap lemma, or one search, then stop. That is where the turns with no answer come from (9 against 1): the lab searches three times and gives no proof.
- **Notes in a search reply are lost.** 35 of the 49 replies that only searched carried a NOTES block; by the rule above it is not taken. The lab is not told.
- A lab still proposed its own result again (3 times, against 1).
- Targets tried and proved differ by a few turns: too few to read.
- A first small replay (8 turns, not counted above) wrote no notebook at all: every lab wrote "NOTES: text" on one line and the rule wanted the word alone on its line. The rule was changed; the numbers above are from the run after.

Three notebooks as the labs left them after round 75:

> Round 75 (lab 1). prime_ne_zero_N is published, so that try landed. All posted M-targets are solved; only Q1 (open, 262144) is left, and it is out of reach on this budget. Trying prime_two_le_N (two ≤ p from Prime p), which should follow from prime_one_lt_N by definitional unfolding of two = succ 1 and of < as succ 1 ≤ p. If it fails, the fix is `by have h := prime_one_lt_N hp; exact h`. Do not re-propose published names: prime_ne_zero_N, modeq_add_mul_self_N, modeq_mul_self_add_N, modeq_add_self_N, isSq_iff_modeq_N, modeq_pow_congr_N. Keep turns cheap: one small new lemma per turn, and stop spending if the budget gets low.

(shared library, lab 1, 198 tokens)

> Budget nearly gone. le_of_eq_N is already published (listed as yours), so my earlier submission was a duplicate. Q1 is out of reach and all other targets are solved by other labs. This turn submits two_mul_one_N (rfl), a small new lemma. Citable: two_mul_N, mul_two_N, add_comm_N, mul_comm_N, le_of_eq_N, le_add_right_N, le_trans_N. Next turn: stop, or give at most one trivial lemma not in the citable list.

(shared library, lab 3, 128 tokens)

> Budget nearly gone. M13 (Wilson) plan: use M11 with S = (k ≠ 0), f = id, c = p-1, and an inverse pairing σ with x*σx ≡ 1 (mod p), σx ≠ x unless x = ±1. Need parity of count S p = p-1 = j+j. Usable: prod_nonzero_zero_lab2, prod_nonzero_one_N, prod_nonzero_two_N, prod_nonzero_three_N, prod_nonzero_succ_N, zero_lt_two_lab2, two_ne_zero_N, nonzero_succ_N (just submitted, for pairing). Avoid simp on decide (k ≠ 0). Q1 out of reach with this budget.

(OSO α 0.2, lab 2, 140 tokens)

What to try next, not built: take notes from a search reply too (or tell the lab they were not taken); say in the prompt how many turns the budget left still buys, so "nearly gone" is not written down; a longer replay, since six rounds may be too few for notes to pay back.

## Limits

- Off by default. Results with the notebook do not compare with earlier runs: the prompt and the reply are both longer.
- A lab may write wrong notes. The checker still decides; a wrong note costs the lab a failed try.
- A lab that never writes a block gets nothing from the option but one more rule line in its prompt.
- A cut-off reply can cut the notes too. What arrived is kept.
- The size is an estimate (characters / 3.2, as for the index), not the model's own count.
- To carry on a run, keep the option as it was (a continued run must keep its options).

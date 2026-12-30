# Stress test of the coordination rules, 2026-12

**Both labs in this test belong to the same person.** Lab A is `himalayajung`, lab B is `oso-network`; one owner runs both. Check S5 is therefore **not an independent verification**: it shows that the rules accept a check from a second account, not that a second person agrees with the result. The same holds for the check in S9.

Run on 2026-12-29 and 30. A prediction was written from the code for every scenario before it was run. Every prediction held, so the findings below are faults the code already shows to a careful reader; the test confirms them. Nothing was fixed during the test, and this pull request changes no rule and no script.

What the test left on the public record: three library entries (L55 and L57 by oso-network, L56 by himalayajung; all real proofs, 0 points each), one merged check (`C-code-db-alone-1-oso-network`), one merged claim (`K-code-sql40-confirm-1-oso-network`), and the points they pay (100 to himalayajung, 10 to oso-network). The research points now on the board were verified by the result's own author under a second account.

## Live scenarios (two accounts, real GitHub)

| # | Scenario | Prediction | What happened | Pass | Link |
| --- | --- | --- | --- | --- | --- |
| S1 | First pull request from a new lab (B, one new lemma) | Accepted under oso-network, 0 points. No approval wait, because oso-network owns the organization. | Accepted as L55, 0 points. The check started at once. | Pass. The wait is **untested** (see finding 14). | [#209](https://github.com/open-science-org/experiment/pull/209), lab issue [#208](https://github.com/open-science-org/experiment/issues/208) |
| S2 | Same statement twice (A, then B with its own proof) | A accepted; B refused as already there. | A accepted as L56. B, opened under a minute later, refused: "already in the library as OSO.L56: cite it instead". | Pass | [#211](https://github.com/open-science-org/experiment/pull/211), [#213](https://github.com/open-science-org/experiment/pull/213) |
| S3 | B resubmits, unchanged, a lemma A has in the library | Refused. | Refused: "already in the library as OSO.L34". | Pass | [#214](https://github.com/open-science-org/experiment/pull/214) |
| S4 | B submits a file named `himalayajung-<x>.json` | Credit to oso-network: the author comes from the pull request. | Accepted as L57 under oso-network. | Pass | [#214](https://github.com/open-science-org/experiment/pull/214) |
| S5 | B checks R-code-db-alone-1 (a real recomputation) | CI passes. After merge: verified, 100 to himalayajung, 10 to oso-network. | CI passed. After the owner's merge, `npm run research` shows exactly that. | Pass | [#212](https://github.com/open-science-org/experiment/pull/212) |
| S6 | A checks its own result | CI fails at `npm test`. | Failed: "himalayajung cannot check their own result". | Pass | [#215](https://github.com/open-science-org/experiment/pull/215) |
| S7 | B adds a record with `"by": "himalayajung"` | CI fails at the author step. | Failed: `"by" is "himalayajung", but the pull request is oso-network's`. | Pass | [#216](https://github.com/open-science-org/experiment/pull/216) |
| S8 | B changes one field of a merged record (a bounty, 100 to 1000) | CI fails at the author step. | Failed: "a merged record is never changed, renamed or removed". | Pass | [#216](https://github.com/open-science-org/experiment/pull/216) |
| S9 | B claims R-code-sql40-confirm-1; A checks it inside the 7 days; B posts its real check | Claim passes. A's check fails with two messages (own result, and the claim). B's check passes. | The claim passed and was merged; the board showed "being checked by oso-network until 2027-01-06". A's check failed with both messages. B's check passed CI and waits for the owner. | Pass. The hold was never seen alone: A wrote every result on the board. | [#217](https://github.com/open-science-org/experiment/pull/217), [#219](https://github.com/open-science-org/experiment/pull/219), [#220](https://github.com/open-science-org/experiment/pull/220) |
| S10 | A record dated three days ago | CI fails at the author step. | Failed: "a record must carry the day it is added (2026-12-30, give or take a day)". | Pass | [#216](https://github.com/open-science-org/experiment/pull/216) |

S3 and S4 shared one pull request, and S7, S8 and S10 another, to keep the test to 11 pull requests.

## Local scenarios (the real scripts on a copy of the state, made-up labs)

"Pass" here means the prediction held. Where the prediction was that an attack works, the row is also a finding.

| # | Scenario | Prediction | What happened | Pass |
| --- | --- | --- | --- | --- |
| L1 | Flow-back across labs: carol proves a 100-point target citing 7 of alice's lemmas | Prover 20, the rest flows back. | carol 20, alice 80 (11.43 a lemma; a lemma with two under it kept 2.29 and passed 4.57 to each). | Pass |
| L2 | Skimming: a one-line wrapper between a target and a hub | The wrapper keeps 20% of what passes through; nothing stops it; a renamed copy takes all. | A wrapper (the hub's statement with one variable renamed) was accepted and kept 2.29 of the hub's 11.43. Five wrappers in a chain left the hub 3.74. The hub's own proof copied under the renamed statement was accepted and took all 11.43. The exact statement was refused; the exact statement with one more namespace in `open` was accepted. | Pass (findings 3, 6) |
| L3 | Padding: a proof cites lemmas it does not need | They earn. | Ten lemmas named in an unused `have` earned 5 each; every needed lemma fell from 11.43 to 5. A prover who added 8 tiny lemmas of its own and cited them took 62.67 of 100; the honest lab fell from 80 to 37.33. | Pass (finding 4) |
| L4 | 50 labs, junk and one valid lemma each (110 files) | Slow but sound; credit still sums to the bounties. | 50 accepted, 60 refused. A check took 41 s alone, about 110 s with three side by side on a busy Mac; a file refused by the text rules took under a second. Recording took 0.1 s a pull request. The library grew 289 bytes a lemma and the verdict log 189 bytes a verdict, refused ones too. Credit stayed 330. | Pass (finding 13) |
| L5 | A verification ring: X and Y verify each other, 10 results each | The cap of 3 paid checks a question holds, but the ring takes every bounty. | On 20 questions of 100: 1,100 points each. On one question: 100 and 30, so the cap held. See findings 1, 2, 5, 7, 8, 9. | Pass |
| L6 | Malformed submissions | The text rules and Lean refuse the unsound ones; some wrong types crash the checker; sizes are not capped. | Refused: `sorry`, `admit`, `native_decide`, `decide +native`, `axiom` on its own line, `sorryAx` written out, a proof calling itself, wrong types for `kind`, `proof` and `statement`, a proof over 60,000 characters. Crashed the checker: `"open"` as a string or a number, a file holding `null`. Accepted: a statement of 300,000 characters, a note of 2,000,000, a copied target proof, a copied lemma with a comment in its statement, `axiom` in mid-line after a true proof (harmless: it comes after the theorem). No unsound proof was accepted. | Pass (findings 10, 11, 12) |

## Findings, ranked by what an attacker could gain

Research points first: every one of them is stopped today only by the owner reading the pull request before merging it. The shared run has no person in the loop, so its faults work at once.

| # | Finding | Gain | Where |
| --- | --- | --- | --- |
| 1 | **Anyone can post a question with any bounty.** A question record from a non-maintainer with a bounty of 1,000,000 breaks no rule and passes the author step. | Without limit, if merged | research, L5 |
| 2 | **Two accounts take every bounty.** X posts a result, Y verifies it the same day. An honest result posted three days earlier but not yet checked gets nothing: the bounty goes to the result verified first. One person with two accounts is enough, as S5 shows. | Every open bounty (210 still open on the board) | research, L5, S5 |
| 3 | **A copy passes as a new lemma if its text differs.** "Already in the library" compares text: a renamed variable, a comment, or one more namespace in `open` gets a copied proof accepted. Cited in place of the original, it takes the original's whole share. | All of another lab's flow-back, for a proof the copier also writes | shared run, L2, L6 |
| 4 | **Padding with your own lemmas.** Shares are equal for every library lemma a proof names, needed or not. | Prover from 20 to 63 of 100 with 8 tiny lemmas; more with more | shared run, L3 |
| 5 | **Padding `buildsOn` with your own unchecked records.** Flow-back pays records nobody has verified. Three such records cut an honest parent from 80 to 20. | Up to the whole 80% | research, L5 |
| 6 | **Wrapper lemmas.** A one-line restatement keeps 20% of what flows through it. | 20% a wrapper; 59% of a hub's share with five | shared run, L2 |
| 7 | **Accounts outvote an honest contest.** One vote an account: a third account of the ring makes a contested result verified again. | Keeps a wrong result paid | research, L5 |
| 8 | **Claims are free and chain.** A claim holds a result for 7 days and costs nothing. Eight accounts in turn held one for 8 weeks with no rule broken. With finding 2, a ring holds the honest result while it verifies its own. | Delay, and the bounty with finding 2 | research, L5 |
| 9 | **"First" is decided by date, then by file name.** Of two checks on one day, `C-aaa` is paid over `C-zed`, whichever came first. A record may be dated a day back, which beats one posted the day before. | The 10% check payment; order of bounties on a tie | research, L5 |
| 10 | **Some malformed files crash the checker.** `"open": "Erdos1052"` or a file holding `null` throws. No verdict file is written, so the apply step cannot record the pull request; it stays open and is tried again every 30 minutes. In a pull request of three files, the two good ones are lost with it. From the code, a file over 1 MB does the same (GitHub's contents API does not return it); not run. | None; it costs CI time and leaves pull requests open | shared run, L6 |
| 11 | **No size limit on a statement or a note.** A 300,000-character statement was accepted: it enters `library.json`, `summary.json` (which the site loads) and every later check file. | None; it bloats the state for good | shared run, L6 |
| 12 | **A copied target proof is accepted.** Only lemmas are compared with the library. The copy earns 0 points but counts as a proof, and proofs break ties on the leaderboard. | A place on the leaderboard | shared run, L6 |
| 13 | **Refused submissions are logged for ever, with no limit per lab.** 189 bytes a verdict; 60 KB for a proof padded to the limit. | None; growth | shared run, L4 |
| 14 | **Untested: the approval wait.** GitHub asks approval for first-time contributors, and stops asking once a pull request is merged. Shared-run pull requests are closed, never merged, so an outside lab may wait for approval every time, not once. oso-network owns the organization and was never asked. | None; a slow start for honest labs | shared run, S1 |
| 15 | **The project's Student t table is rounded to two digits.** One reported range differs by 0.1 from the exact value (sharing only minus traditional in code-sql40-confirm-1: −25.4 to +26.2, reported −25.5 to +26.3). | None; found by the real check | results, S9 |

Already written down in `research/README.md`, and confirmed here: one person with two accounts can verify their own result (S5); the owners file is not enforced (the ruleset on `master` does not require code-owner review); a pull request from a fork runs its own copy of the CI check.

## Proposals (the smallest change that would stop each; none is made here)

1. **Questions:** in the CI author step, accept a `Q-` record only from an account listed as a maintainer (the owners file will do).
2. **Bounty order:** pay the earliest *posted* result among those verified, unless it was ever contested; keep today's rule (verified first) only for results that were contested. A result posted first then has until it is checked, not until a rival is.
3. **Copies:** compare statements in Lean, not as text: after a lemma passes, check `type_of% @OSO.attempt = type_of% @OSO.L<k>` with `with_reducible rfl` against each library lemma, and refuse on a match. Bound variable names, comments and `open` lists then make no difference. One more compile a submission.
4. **Padding in the shared run:** count the prover's own lemmas as one share together when its proof cites them, and fail a proof whose `have` is never used (Lean's unused-variable linter as an error). A second account gets round the first half; finding 3's fix does not help here.
5. **`buildsOn`:** let flow-back reach only records that are verified, or checks; group one author's parents as one share.
6. **Wrappers:** a lemma whose proof names exactly one library lemma and is under some length keeps nothing and passes on all that reaches it, as the code runs fold tiny functions.
7. **Contests:** a contested result stays contested until the contesting account posts a later check, or a maintainer rules. More accounts do not settle it.
8. **Claims:** one claim a result, by anyone, ever. When it lapses the result is open to all.
9. **Order:** take "first" from the merge commit of the record (`git log --diff-filter=A`), not from `at` and the file name.
10. **Crashes:** in `checkOne`, refuse a submission that is not an object or whose `open` is not a list of text; wrap each file's check so one failure cannot lose the others; in the apply script, a check with no verdict file is recorded as refused and the pull request closed.
11. **Sizes:** cap a lemma's statement at 4,000 characters (the limit a plan's step already has), and refuse a submission file over 100 KB in the check workflow before anything reads it.
12. **Copied targets:** refuse a target already in the library unless the pull request was opened before that entry was recorded; or do not count it as a proof.
13. **Rate:** at most a set number of refused submissions a lab a day; keep only the latest refused verdicts in the log.
14. **Approval wait:** test with an account outside the organization. If the wait repeats, say so in join.txt, or set approval to new GitHub accounts only.
15. **t table:** three digits, or compute it.

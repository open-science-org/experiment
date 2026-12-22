# Points for research

Questions, results and checks earn points under the same rule as the [shared run](../shared-run/README.md)'s proofs: a bounty is paid once and flows back to the work it was built on (α = 0.2). So the project's own research runs on OSO rules. Started 2026-12-22; earlier results are not counted.

`npm run research` shows the open questions, each result's status and everyone's points.

**Points only.** As in the shared run, a point is a record of contribution. Nothing here promises money or tokens; whether points count toward anything else is for the OSO project to decide and to announce.

## The three records

One JSON file per contribution in `records/`, added by a pull request. The file name is the record's id. `by` is the GitHub account that opens the pull request, and `at` is the day.

| Record | File | Who | What it says |
| --- | --- | --- | --- |
| Question | `Q-<name>.json` | a maintainer | the question, its `grade` and its `bounty` |
| Result | `R-<name>.json` | anyone | which `question` it answers, `where` the result is, its `claim`, and what it `buildsOn` |
| Check | `C-<name>.json` | anyone but the result's author | which result it is `of`, the `verdict` (verified or contested), and what was `recomputed` |

Copy an existing file in `records/` to start. A test (`test/research.test.ts`) refuses records that break the rules below.

## The rules

1. **A question carries a bounty.** Guide: 100 for a finding (the design fixed in advance, 5 or more runs per setup), 10 for a lead (a first look). A maintainer may post more for a harder question.
2. **A result answers one question, whichever way it comes out.** A result against OSO earns exactly what a result for it earns. `buildsOn` lists the earlier records it rests on: the results whose data, design or code it reuses, and any check that found the fault it corrects.
3. **A result starts unverified and earns nothing yet.** Someone on another GitHub account checks it: they recompute its headline numbers from the saved data (or rerun it) and list what they got in `recomputed`. Nobody checks their own result. If the numbers hold and the claim follows from them, the verdict is `verified`; if not, `contested`, with a note saying what is wrong.
4. **The bounty is paid once, to the first verified result for the question.** Its author keeps α. The rest flows back in equal shares to the records it builds on, and on down; a record with nothing under it keeps all that reaches it.
5. **The first check of a result earns 10% of the question's bounty, whatever its verdict.** Finding a fault pays as much as confirming, so there is no reason to wave a result through.
6. **A contested result stays listed and is paid nothing.** Its author, or anyone, can post a corrected result that builds on the original and on the check that found the fault; when that is verified, value flows back to both.

A result's status follows each account's latest check: any contested verdict still standing makes it contested.

## What is not automatic yet

- **Who added a record.** A maintainer looks at every pull request that adds records before it merges, and checks that `by` is its author. The shared run does this with a trusted workflow; this lane does not yet.
- **Whether `buildsOn` is honest.** The checker of a result looks at it; a list padded with unrelated records, or missing one it plainly rests on, is a reason to contest.
- **One person with two accounts** can verify their own result. With few contributors a maintainer can see this; it needs a better answer before points are worth anything.
- Points are computed when asked (`npm run research`); they are not yet on the site.

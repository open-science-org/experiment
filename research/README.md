# Points for research

Questions, results and checks earn points under the same rule as the [shared run](../shared-run/README.md)'s proofs: a bounty is paid once and flows back to the work it was built on (α = 0.2). So the project's own research runs on OSO rules. Started 2026-12-22; earlier results are not counted.

`npm run research` shows the open questions, each result's status and everyone's points.

**Points only.** As in the shared run, a point is a record of contribution. Nothing here promises money or tokens; whether points count toward anything else is for the OSO project to decide and to announce.

## The records

One JSON file per contribution in `records/`, added by a pull request. The file name is the record's id. `by` is the GitHub account that opens the pull request, and `at` is the day.

| Record | File | Who | What it says |
| --- | --- | --- | --- |
| Question | `Q-<name>.json` | a maintainer | the question, its `grade` and its `bounty` |
| Result | `R-<name>.json` | anyone | which `question` it answers, `where` the result is, its `claim`, and what it `buildsOn` |
| Check | `C-<name>.json` | anyone but the result's author | which result it is `of`, the `verdict` (verified or contested), and what was `recomputed` |
| Claim | `K-<name>.json` | anyone but the result's author | which result it is `of`: "I am checking this one" |

Copy an existing file in `records/` to start. A test (`test/research.test.ts`) refuses records that break the rules below, and CI refuses a pull request that adds a record under another account's name or changes a merged one. A record is never edited: to correct one, add a new record.

## The rules

1. **A question carries a bounty.** Guide: 100 for a finding (the design fixed in advance, 5 or more runs per setup), 10 for a lead (a first look). A maintainer may post more for a harder question.
2. **A result answers one question, whichever way it comes out.** A result against OSO earns exactly what a result for it earns. `buildsOn` lists the earlier records it rests on (results and checks only; claims earn nothing, and a result cannot build on itself, directly or through others): the results whose data, design or code it reuses, and any check that found the fault it corrects.
3. **A result starts unverified and earns nothing yet.** Someone on another GitHub account checks it: they recompute its headline numbers from the saved data (or rerun it) and list what they got in `recomputed`. Nobody checks their own result. If the numbers hold and the claim follows from them, the verdict is `verified`; if not, `contested`, with a note saying what is wrong.
4. **The bounty is paid once, to the first verified result for the question.** A result that was contested and later verified again counts from the day it was verified again, so it cannot take the bounty back from a result that stood verified in between. Its author keeps α. The rest flows back in equal shares to the records it builds on, and on down; a record with nothing under it keeps all that reaches it.
5. **The first check of a result earns 10% of the question's bounty, whatever its verdict.** Finding a fault pays as much as confirming, so there is no reason to wave a result through. At most 3 checks are paid for one question (the earliest first checks of its results): posting more results to the same question does not mint more check points.
6. **A contested result stays listed and is paid nothing.** Its author, or anyone, can post a corrected result that builds on the original and on the check that found the fault; when that is verified, value flows back to both.
7. **Claim first if you want the result held for you.** A claim is optional: a check with no claim is accepted. A claim holds the result for you for 7 days: nobody else's check or claim of it is accepted in that time, so two people do not do the same check for one payment. It ends when you post your check or when the 7 days run out, and you cannot claim the same result twice. When the dates cannot tell which came first, the hold wins: another account's check on the day of your claim, or on the day you post your check, is refused. A claim earns nothing itself. Its pull request is one small file, so it can merge at once.

A result's status follows each account's latest check, one vote per account: it is contested while as many accounts contest it as verify it. So a single contest stops payment, and the next account's check settles it: a third account that verifies makes the result verified again; a second contest keeps it contested. A contested check must show a number that did not reproduce, or say in its note what is wrong.

**Dates.** `at` is the day the record is added. CI refuses a record whose date is more than a day from the day it runs, since `at` decides who came first.

## What protects the rules

- **A record is its author's own.** CI compares `by` in every record a pull request adds with the account that opened the pull request, and refuses changes to merged records.
- **The rules need the owner's approval.** [`.github/CODEOWNERS`](../.github/CODEOWNERS) names who must approve a change to the points script, this page, its test, the CI workflow and the owners file itself. It takes effect when "Require a pull request before merging" with "Require review from Code Owners" is on for `master` (Settings > Branches). Until then a maintainer checks by eye. With one owner named, that owner's own changes to these files need an administrator's bypass or a second owner in the file.

## What is not automatic yet

- **Whether `buildsOn` is honest.** The checker of a result looks at it; a list padded with unrelated records, or missing one it plainly rests on, is a reason to contest.
- **One person with two accounts** can verify their own result. With few contributors a maintainer can see this; it needs a better answer before points are worth anything.
- **A pull request from a fork runs its own copy of the CI check**, so the author check holds only while changes to it need the owner's approval (above).
- Points are computed when asked (`npm run research`); they are not yet on the site.

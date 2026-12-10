# The nt3 tree in the simulation (η 0.8)

142 results, 23 targets; 1 strong and 3 weak labs (a weak lab's chance on results that are not posted targets is × 0.1); 40 rounds; money 991 (one pass: the expected attempts to prove each result once); success p = 0.5 · 0.8^(level − 1); no knowledge reward, m 0, bounty 4 · 2^(depth − 1). A lab spends at most 12 a round (twice the even rate), the rest carried over. 400 runs per row; ranges are 95% (Student t).

Money: **f 0.5, 4 epochs** follows earnings; **f 0, 4 epochs** is its clean control (the same 4 releases, split equally); **all at the start** is how the Lean fixed-budget runs work; **equal, each round** is kept for reference.

## Targets proved (of 23)

| Setup | f 0.5, 4 epochs | f 0, 4 epochs | all at the start | equal, each round |
| --- | --- | --- | --- | --- |
| Traditional | 0.1 (0.1 to 0.1) | 0.1 (0.1 to 0.1) | 0.1 (0.1 to 0.2) | 0.1 (0.1 to 0.1) |
| Sharing only | 0.9 (0.8 to 0.9) | 0.9 (0.8 to 0.9) | 0.9 (0.8 to 0.9) | 0.9 (0.9 to 1.0) |
| OSO α 0.2 | 1.1 (1.0 to 1.1) | 1.0 (1.0 to 1.1) | 1.0 (1.0 to 1.1) | 1.0 (1.0 to 1.0) |

## Gaps in targets proved

| Gap | f 0.5, 4 epochs | f 0, 4 epochs | all at the start | equal, each round |
| --- | --- | --- | --- | --- |
| Sharing − traditional | +0.8 (0.7 to 0.8) | +0.8 (0.7 to 0.8) | +0.8 (0.7 to 0.8) | +0.8 (0.8 to 0.9) |
| OSO − sharing | +0.2 (0.2 to 0.3) | +0.2 (0.1 to 0.2) | +0.2 (0.1 to 0.2) | +0.1 (0.1 to 0.1) |
| OSO − traditional | +1.0 (0.9 to 1.0) | +0.9 (0.9 to 1.0) | +0.9 (0.9 to 1.0) | +0.9 (0.9 to 1.0) |

## Strong and weak labs

The strong labs' share (they are 1 of 4 labs: 25% if kind does not matter) of the money released in epochs 2 to 4, of all earnings, and of the targets first proved; and the share of runs where a strong lab was first to prove each hub. Where the tries went: the share of each kind's tries spent on hidden lemmas, and the targets left within reach (all they rest on proved) but unproved.

| Setup | Money | Later money to strong | Earnings to strong | Targets first proved by strong | Strong tries on lemmas | Weak tries on lemmas | Targets in reach, unproved | T-14 by strong | T-29 by strong | T-24 by strong | T-05 by strong |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Traditional | f 0.5, 4 epochs | 25% (25 to 25) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) | 0.4 (0.4 to 0.5) | – | – | 100% | 100% (100 to 100) |
| Sharing only | f 0.5, 4 epochs | 24% (24 to 24) | 5% (3 to 8) | 5% (3 to 8) | 100% (100 to 100) | 99% (99 to 99) | 0.1 (0.1 to 0.1) | 100% | – | 100% (100 to 100) | 71% (44 to 98) |
| OSO α 0.2 | f 0.5, 4 epochs | 30% (30 to 30) | 63% (62 to 64) | 6% (4 to 9) | 100% (100 to 100) | 99% (99 to 99) | 0.3 (0.2 to 0.3) | – | – | 93% (84 to 100) | 95% (84 to 100) |
| Traditional | f 0, 4 epochs | 25% (25 to 25) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) | 0.4 (0.4 to 0.5) | – | – | 100% | 100% (100 to 100) |
| Sharing only | f 0, 4 epochs | 25% (25 to 25) | 6% (3 to 8) | 5% (3 to 8) | 100% (100 to 100) | 99% (99 to 99) | 0.1 (0.1 to 0.1) | – | – | 80% (24 to 100) | 79% (59 to 99) |
| OSO α 0.2 | f 0, 4 epochs | 25% (25 to 25) | 63% (62 to 64) | 5% (3 to 7) | 100% (100 to 100) | 99% (99 to 99) | 0.1 (0.1 to 0.1) | – | – | 83% (40 to 100) | 100% (100 to 100) |
| Traditional | all at the start | 25% (25 to 25) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) | 0.4 (0.3 to 0.4) | – | – | – | 100% (100 to 100) |
| Sharing only | all at the start | 25% (25 to 25) | 7% (5 to 10) | 8% (5 to 10) | 100% (100 to 100) | 99% (99 to 99) | 0.1 (0.1 to 0.1) | – | – | 67% (12 to 100) | 57% (27 to 87) |
| OSO α 0.2 | all at the start | 25% (25 to 25) | 63% (62 to 64) | 7% (4 to 9) | 100% (100 to 100) | 99% (99 to 99) | 0.1 (0.1 to 0.2) | – | – | 83% (64 to 100) | 83% (59 to 100) |
| Traditional | equal, each round | 25% (25 to 25) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) | 0.4 (0.3 to 0.4) | – | – | – | 100% (100 to 100) |
| Sharing only | equal, each round | 25% (25 to 25) | 7% (5 to 10) | 7% (5 to 10) | 100% (100 to 100) | 99% (99 to 99) | 0.1 (0.0 to 0.1) | – | – | 88% (58 to 100) | 73% (41 to 100) |
| OSO α 0.2 | equal, each round | 25% (25 to 25) | 63% (62 to 64) | 5% (3 to 7) | 100% (100 to 100) | 99% (99 to 99) | 0.1 (0.1 to 0.2) | – | – | 50% (5 to 95) | 90% (67 to 100) |

## Hubs

Proved: share of runs where any lab proved it. Same lab: of the targets below it that were proved, the share proved first by the lab that proved the hub (a quarter if it does not matter). Flow-back: bounty money that reached the hub through targets above it, per run.

| Hub (targets below) | Setup | Money | Proved | Published | Same lab | Flow-back |
| --- | --- | --- | --- | --- | --- | --- |
| T-14 (6) | Traditional | f 0.5, 4 epochs | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-14 (6) | Sharing only | f 0.5, 4 epochs | 0% (0 to 1) | 0% (0 to 1) | – | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | f 0.5, 4 epochs | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-14 (6) | Traditional | f 0, 4 epochs | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-14 (6) | Sharing only | f 0, 4 epochs | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | f 0, 4 epochs | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-14 (6) | Traditional | all at the start | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-14 (6) | Sharing only | all at the start | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | all at the start | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-14 (6) | Traditional | equal, each round | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-14 (6) | Sharing only | equal, each round | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | equal, each round | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | Traditional | f 0.5, 4 epochs | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | Sharing only | f 0.5, 4 epochs | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | f 0.5, 4 epochs | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | Traditional | f 0, 4 epochs | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | Sharing only | f 0, 4 epochs | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | f 0, 4 epochs | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | Traditional | all at the start | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | Sharing only | all at the start | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | all at the start | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | Traditional | equal, each round | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | Sharing only | equal, each round | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | equal, each round | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-24 (7) | Traditional | f 0.5, 4 epochs | 0% (0 to 1) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-24 (7) | Sharing only | f 0.5, 4 epochs | 2% (0 to 3) | 2% (0 to 3) | – | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | f 0.5, 4 epochs | 8% (5 to 10) | 8% (5 to 10) | 73% (41 to 100) | 1 (1 to 2) |
| T-24 (7) | Traditional | f 0, 4 epochs | 0% (0 to 1) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-24 (7) | Sharing only | f 0, 4 epochs | 1% (0 to 2) | 1% (0 to 2) | – | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | f 0, 4 epochs | 2% (0 to 3) | 2% (0 to 3) | – | 0 (0 to 0) |
| T-24 (7) | Traditional | all at the start | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-24 (7) | Sharing only | all at the start | 2% (0 to 3) | 2% (0 to 3) | 0% (0 to 0) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | all at the start | 5% (2 to 7) | 5% (2 to 7) | 83% (12 to 100) | 1 (-0 to 1) |
| T-24 (7) | Traditional | equal, each round | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-24 (7) | Sharing only | equal, each round | 2% (1 to 3) | 2% (1 to 3) | – | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | equal, each round | 2% (1 to 3) | 2% (1 to 3) | 0% (0 to 0) | 0 (-0 to 1) |
| T-05 (10) | Traditional | f 0.5, 4 epochs | 1% (0 to 2) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-05 (10) | Sharing only | f 0.5, 4 epochs | 4% (2 to 5) | 4% (2 to 5) | – | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | f 0.5, 4 epochs | 5% (3 to 7) | 5% (3 to 7) | – | 0 (0 to 0) |
| T-05 (10) | Traditional | f 0, 4 epochs | 1% (0 to 2) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-05 (10) | Sharing only | f 0, 4 epochs | 5% (3 to 7) | 5% (3 to 7) | – | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | f 0, 4 epochs | 2% (1 to 3) | 2% (1 to 3) | – | 0 (0 to 0) |
| T-05 (10) | Traditional | all at the start | 1% (0 to 1) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-05 (10) | Sharing only | all at the start | 4% (2 to 5) | 4% (2 to 5) | – | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | all at the start | 3% (1 to 5) | 3% (1 to 5) | – | 0 (0 to 0) |
| T-05 (10) | Traditional | equal, each round | 1% (0 to 2) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-05 (10) | Sharing only | equal, each round | 3% (1 to 4) | 3% (1 to 4) | – | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | equal, each round | 3% (1 to 4) | 3% (1 to 4) | – | 0 (0 to 0) |

## Does money move to hub authors?

The hub author's share of the money released after the hub was published (a quarter is an equal split), and of all earnings. Only runs where the hub was published.

| Hub | Setup | Money share after it, f 0.5 | Earnings share, f 0.5 | Money share after it, f 0 in 4 epochs |
| --- | --- | --- | --- | --- |
| T-14 | Traditional | – | – | – |
| T-14 | Sharing only | – | 100% | – |
| T-14 | OSO α 0.2 | – | – | – |
| T-29 | Traditional | – | – | – |
| T-29 | Sharing only | – | – | – |
| T-29 | OSO α 0.2 | – | – | – |
| T-24 | Traditional | – | – | – |
| T-24 | Sharing only | – | 29% (0 to 74) | – |
| T-24 | OSO α 0.2 | – | 68% (61 to 75) | – |
| T-05 | Traditional | – | – | – |
| T-05 | Sharing only | 25% (25 to 25) | 25% (0 to 54) | 25% (25 to 25) |
| T-05 | OSO α 0.2 | 31% (0 to 100) | 63% (56 to 71) | 25% (25 to 25) |

Richest lab's share of all money: Traditional 25% (25 to 25); Sharing only 28% (28 to 28); OSO α 0.2 29% (29 to 29) (f 0.5, 4 epochs).

Command: `node scripts/sim-nt3.ts --seeds 400 --eta 0.8 --x 991 --labs 1s3w --gap 0.1`.

# The nt3 tree in the simulation (η 0.8)

142 results, 23 targets; 2 strong and 2 weak labs (a weak lab's chance on results that are not posted targets is × 0.1); 40 rounds; money 495 (set by hand); success p = 0.5 · 0.8^(level − 1); no knowledge reward, m 0, bounty 4 · 2^(depth − 1). A lab spends at most 6 a round (twice the even rate), the rest carried over. 400 runs per row; ranges are 95% (Student t).

Money: **f 0.5, 4 epochs** follows earnings; **f 0, 4 epochs** is its clean control (the same 4 releases, split equally); **all at the start** is how the Lean fixed-budget runs work; **equal, each round** is kept for reference.

## Targets proved (of 23)

| Setup | f 0.5, 4 epochs | f 0, 4 epochs | all at the start | equal, each round |
| --- | --- | --- | --- | --- |
| Traditional | 0.0 (0.0 to 0.0) | 0.0 (0.0 to 0.0) | 0.0 (0.0 to 0.0) | 0.0 (0.0 to 0.0) |
| Sharing only | 0.5 (0.5 to 0.6) | 0.5 (0.5 to 0.6) | 0.5 (0.5 to 0.6) | 0.5 (0.5 to 0.6) |
| OSO α 0.2 | 0.9 (0.9 to 1.0) | 0.9 (0.9 to 1.0) | 0.9 (0.9 to 1.0) | 0.9 (0.9 to 1.0) |

## Gaps in targets proved

| Gap | f 0.5, 4 epochs | f 0, 4 epochs | all at the start | equal, each round |
| --- | --- | --- | --- | --- |
| Sharing − traditional | +0.5 (0.5 to 0.6) | +0.5 (0.5 to 0.6) | +0.5 (0.5 to 0.6) | +0.5 (0.5 to 0.6) |
| OSO − sharing | +0.4 (0.4 to 0.5) | +0.4 (0.4 to 0.5) | +0.4 (0.4 to 0.5) | +0.4 (0.3 to 0.4) |
| OSO − traditional | +0.9 (0.9 to 1.0) | +0.9 (0.9 to 1.0) | +0.9 (0.9 to 1.0) | +0.9 (0.9 to 1.0) |

## Strong and weak labs

The strong labs' share (they are 2 of 4 labs: 50% if kind does not matter) of the money released in epochs 2 to 4, of all earnings, and of the targets first proved; and the share of runs where a strong lab was first to prove each hub. Where the tries went: the share of each kind's tries spent on hidden lemmas, and the targets left within reach (all they rest on proved) but unproved.

| Setup | Money | Later money to strong | Earnings to strong | Targets first proved by strong | Strong tries on lemmas | Weak tries on lemmas | Targets in reach, unproved | T-14 by strong | T-29 by strong | T-24 by strong | T-05 by strong |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Traditional | f 0.5, 4 epochs | 50% (50 to 50) | – | – | 100% (100 to 100) | 100% (100 to 100) | 0.0 (0.0 to 0.0) | – | – | – | – |
| Sharing only | f 0.5, 4 epochs | 49% (49 to 49) | 13% (8 to 17) | 13% (8 to 17) | 100% (100 to 100) | 99% (98 to 99) | 0.1 (0.1 to 0.1) | – | – | 100% | 100% (100 to 100) |
| OSO α 0.2 | f 0.5, 4 epochs | 52% (52 to 52) | 75% (74 to 76) | 9% (6 to 12) | 100% (100 to 100) | 97% (97 to 97) | 0.1 (0.1 to 0.1) | – | – | 100% (100 to 100) | 100% (100 to 100) |
| Traditional | f 0, 4 epochs | 50% (50 to 50) | – | – | 100% (100 to 100) | 100% (100 to 100) | 0.0 (0.0 to 0.0) | – | – | – | – |
| Sharing only | f 0, 4 epochs | 50% (50 to 50) | 13% (8 to 17) | 13% (8 to 17) | 100% (100 to 100) | 99% (98 to 99) | 0.1 (0.1 to 0.1) | – | – | 100% | 100% (100 to 100) |
| OSO α 0.2 | f 0, 4 epochs | 50% (50 to 50) | 75% (74 to 76) | 9% (6 to 12) | 100% (100 to 100) | 97% (97 to 97) | 0.1 (0.0 to 0.1) | – | – | 100% (100 to 100) | 100% (100 to 100) |
| Traditional | all at the start | 50% (50 to 50) | – | – | 100% (100 to 100) | 100% (100 to 100) | 0.0 (0.0 to 0.0) | – | – | – | – |
| Sharing only | all at the start | 50% (50 to 50) | 12% (7 to 16) | 12% (7 to 16) | 100% (100 to 100) | 98% (98 to 99) | 0.1 (0.1 to 0.1) | – | – | 100% | 88% (58 to 100) |
| OSO α 0.2 | all at the start | 50% (50 to 50) | 76% (75 to 77) | 16% (12 to 20) | 100% (100 to 100) | 97% (97 to 97) | 0.1 (0.0 to 0.1) | – | – | 100% (100 to 100) | 100% (100 to 100) |
| Traditional | equal, each round | 50% (50 to 50) | – | – | 100% (100 to 100) | 100% (100 to 100) | 0.0 (-0.0 to 0.0) | – | – | – | – |
| Sharing only | equal, each round | 50% (50 to 50) | 12% (7 to 16) | 11% (7 to 16) | 100% (100 to 100) | 98% (98 to 99) | 0.1 (0.1 to 0.1) | – | – | 100% (100 to 100) | 100% (100 to 100) |
| OSO α 0.2 | equal, each round | 50% (50 to 50) | 74% (74 to 75) | 10% (7 to 13) | 100% (100 to 100) | 97% (97 to 98) | 0.1 (0.1 to 0.1) | – | – | 100% (100 to 100) | 100% (100 to 100) |

## Hubs

Proved: share of runs where any lab proved it. Same lab: of the targets below it that were proved, the share proved first by the lab that proved the hub (a quarter if it does not matter). Flow-back: bounty money that reached the hub through targets above it, per run.

| Hub (targets below) | Setup | Money | Proved | Published | Same lab | Flow-back |
| --- | --- | --- | --- | --- | --- | --- |
| T-14 (6) | Traditional | f 0.5, 4 epochs | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-14 (6) | Sharing only | f 0.5, 4 epochs | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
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
| T-24 (7) | Traditional | f 0.5, 4 epochs | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-24 (7) | Sharing only | f 0.5, 4 epochs | 0% (0 to 1) | 0% (0 to 1) | – | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | f 0.5, 4 epochs | 1% (0 to 2) | 1% (0 to 2) | – | 0 (0 to 0) |
| T-24 (7) | Traditional | f 0, 4 epochs | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-24 (7) | Sharing only | f 0, 4 epochs | 0% (0 to 1) | 0% (0 to 1) | – | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | f 0, 4 epochs | 1% (0 to 2) | 1% (0 to 2) | – | 0 (0 to 0) |
| T-24 (7) | Traditional | all at the start | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-24 (7) | Sharing only | all at the start | 0% (0 to 1) | 0% (0 to 1) | – | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | all at the start | 1% (0 to 1) | 1% (0 to 1) | – | 0 (0 to 0) |
| T-24 (7) | Traditional | equal, each round | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-24 (7) | Sharing only | equal, each round | 1% (0 to 1) | 1% (0 to 1) | – | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | equal, each round | 1% (0 to 1) | 1% (0 to 1) | – | 0 (0 to 0) |
| T-05 (10) | Traditional | f 0.5, 4 epochs | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-05 (10) | Sharing only | f 0.5, 4 epochs | 1% (0 to 2) | 1% (0 to 2) | – | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | f 0.5, 4 epochs | 2% (1 to 3) | 2% (1 to 3) | – | 0 (0 to 0) |
| T-05 (10) | Traditional | f 0, 4 epochs | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-05 (10) | Sharing only | f 0, 4 epochs | 1% (0 to 2) | 1% (0 to 2) | – | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | f 0, 4 epochs | 2% (0 to 3) | 2% (0 to 3) | – | 0 (0 to 0) |
| T-05 (10) | Traditional | all at the start | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-05 (10) | Sharing only | all at the start | 2% (1 to 3) | 2% (1 to 3) | – | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | all at the start | 1% (0 to 2) | 1% (0 to 2) | – | 0 (0 to 0) |
| T-05 (10) | Traditional | equal, each round | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-05 (10) | Sharing only | equal, each round | 1% (0 to 2) | 1% (0 to 2) | – | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | equal, each round | 1% (0 to 2) | 1% (0 to 2) | – | 0 (0 to 0) |

## Does money move to hub authors?

The hub author's share of the money released after the hub was published (a quarter is an equal split), and of all earnings. Only runs where the hub was published.

| Hub | Setup | Money share after it, f 0.5 | Earnings share, f 0.5 | Money share after it, f 0 in 4 epochs |
| --- | --- | --- | --- | --- |
| T-14 | Traditional | – | – | – |
| T-14 | Sharing only | – | – | – |
| T-14 | OSO α 0.2 | – | – | – |
| T-29 | Traditional | – | – | – |
| T-29 | Sharing only | – | – | – |
| T-29 | OSO α 0.2 | – | – | – |
| T-24 | Traditional | – | – | – |
| T-24 | Sharing only | – | 0% | – |
| T-24 | OSO α 0.2 | – | 39% (24 to 54) | – |
| T-05 | Traditional | – | – | – |
| T-05 | Sharing only | – | 100% | – |
| T-05 | OSO α 0.2 | 37% | 43% (32 to 55) | 25% |

Richest lab's share of all money: Traditional 25% (25 to 25); Sharing only 26% (26 to 27); OSO α 0.2 26% (26 to 26) (f 0.5, 4 epochs).

Command: `node scripts/sim-nt3.ts --seeds 400 --eta 0.8 --x 495 --labs 2s2w --gap 0.1`.

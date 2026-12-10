# The nt3 tree in the simulation (η 0.6)

142 results, 23 targets; 1 strong and 3 weak labs (a weak lab's chance on results that are not posted targets is × 0.1); 40 rounds; money 5347 (set by hand); success p = 0.5 · 0.6^(level − 1); no knowledge reward, m 0, bounty 4 · 2^(depth − 1). A lab spends at most 67 a round (twice the even rate), the rest carried over. 400 runs per row; ranges are 95% (Student t).

Money: **f 0.5, 4 epochs** follows earnings; **f 0, 4 epochs** is its clean control (the same 4 releases, split equally); **all at the start** is how the Lean fixed-budget runs work; **equal, each round** is kept for reference.

## Targets proved (of 23)

| Setup | f 0.5, 4 epochs | f 0, 4 epochs | all at the start | equal, each round |
| --- | --- | --- | --- | --- |
| Traditional | 1.0 (0.9 to 1.0) | 0.9 (0.9 to 1.0) | 0.9 (0.9 to 0.9) | 0.9 (0.9 to 0.9) |
| Sharing only | 1.4 (1.3 to 1.5) | 1.5 (1.4 to 1.6) | 1.6 (1.5 to 1.6) | 1.6 (1.5 to 1.7) |
| OSO α 0.2 | 1.9 (1.8 to 2.0) | 1.4 (1.3 to 1.5) | 1.5 (1.4 to 1.6) | 1.5 (1.4 to 1.6) |

## Gaps in targets proved

| Gap | f 0.5, 4 epochs | f 0, 4 epochs | all at the start | equal, each round |
| --- | --- | --- | --- | --- |
| Sharing − traditional | +0.4 (0.3 to 0.5) | +0.6 (0.5 to 0.7) | +0.7 (0.6 to 0.7) | +0.7 (0.6 to 0.8) |
| OSO − sharing | +0.5 (0.4 to 0.7) | -0.1 (-0.2 to -0.0) | -0.1 (-0.2 to 0.0) | -0.1 (-0.2 to 0.0) |
| OSO − traditional | +1.0 (0.9 to 1.1) | +0.5 (0.4 to 0.6) | +0.6 (0.5 to 0.7) | +0.6 (0.5 to 0.6) |

## Strong and weak labs

The strong labs' share (they are 1 of 4 labs: 25% if kind does not matter) of the money released in epochs 2 to 4, of all earnings, and of the targets first proved; and the share of runs where a strong lab was first to prove each hub. Where the tries went: the share of each kind's tries spent on hidden lemmas, and the targets left within reach (all they rest on proved) but unproved.

| Setup | Money | Later money to strong | Earnings to strong | Targets first proved by strong | Strong tries on lemmas | Weak tries on lemmas | Targets in reach, unproved | T-14 by strong | T-29 by strong | T-24 by strong | T-05 by strong |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Traditional | f 0.5, 4 epochs | 32% (31 to 33) | 100% (100 to 100) | 100% (100 to 100) | 97% (97 to 97) | 100% (100 to 100) | 1.2 (1.1 to 1.3) | 100% (100 to 100) | – | 100% (100 to 100) | 100% (100 to 100) |
| Sharing only | f 0.5, 4 epochs | 22% (21 to 22) | 6% (4 to 8) | 6% (4 to 8) | 99% (99 to 99) | 98% (98 to 98) | 0.8 (0.7 to 0.9) | 83% (40 to 100) | – | 70% (58 to 82) | 76% (69 to 83) |
| OSO α 0.2 | f 0.5, 4 epochs | 32% (32 to 32) | 64% (63 to 65) | 8% (6 to 10) | 99% (99 to 99) | 96% (96 to 97) | 2.0 (1.8 to 2.2) | 78% (63 to 93) | 100% | 82% (76 to 88) | 85% (81 to 89) |
| Traditional | f 0, 4 epochs | 25% (25 to 25) | 100% (100 to 100) | 100% (100 to 100) | 97% (97 to 97) | 100% (100 to 100) | 0.6 (0.5 to 0.7) | 100% | – | 100% (100 to 100) | 100% (100 to 100) |
| Sharing only | f 0, 4 epochs | 25% (25 to 25) | 8% (6 to 11) | 8% (6 to 10) | 99% (99 to 99) | 97% (97 to 98) | 1.1 (1.0 to 1.2) | 75% (46 to 100) | – | 82% (72 to 91) | 76% (70 to 82) |
| OSO α 0.2 | f 0, 4 epochs | 25% (25 to 25) | 63% (62 to 64) | 7% (4 to 9) | 99% (99 to 99) | 98% (97 to 98) | 1.2 (1.1 to 1.4) | 63% (36 to 89) | – | 72% (62 to 82) | 74% (68 to 80) |
| Traditional | all at the start | 25% (25 to 25) | 100% (100 to 100) | 100% (100 to 100) | 97% (97 to 97) | 100% (100 to 100) | 0.6 (0.5 to 0.6) | – | – | 100% (100 to 100) | 100% (100 to 100) |
| Sharing only | all at the start | 25% (25 to 25) | 8% (6 to 11) | 8% (6 to 10) | 99% (99 to 99) | 97% (97 to 98) | 1.1 (1.0 to 1.2) | 100% (100 to 100) | – | 73% (63 to 84) | 77% (71 to 83) |
| OSO α 0.2 | all at the start | 25% (25 to 25) | 63% (62 to 64) | 6% (4 to 7) | 99% (99 to 99) | 97% (97 to 98) | 1.2 (1.1 to 1.3) | 77% (50 to 100) | – | 74% (65 to 84) | 78% (72 to 83) |
| Traditional | equal, each round | 25% (25 to 25) | 100% (100 to 100) | 100% (100 to 100) | 97% (97 to 97) | 100% (100 to 100) | 0.6 (0.5 to 0.6) | 100% | – | 100% (100 to 100) | 100% (100 to 100) |
| Sharing only | equal, each round | 25% (25 to 25) | 8% (6 to 10) | 8% (6 to 10) | 99% (99 to 99) | 97% (97 to 98) | 1.2 (1.0 to 1.3) | 60% (0 to 100) | – | 77% (67 to 86) | 84% (79 to 89) |
| OSO α 0.2 | equal, each round | 25% (25 to 25) | 63% (62 to 64) | 7% (5 to 9) | 99% (99 to 99) | 98% (97 to 98) | 1.2 (1.1 to 1.3) | 85% (62 to 100) | – | 69% (59 to 79) | 80% (75 to 85) |

## Hubs

Proved: share of runs where any lab proved it. Same lab: of the targets below it that were proved, the share proved first by the lab that proved the hub (a quarter if it does not matter). Flow-back: bounty money that reached the hub through targets above it, per run.

| Hub (targets below) | Setup | Money | Proved | Published | Same lab | Flow-back |
| --- | --- | --- | --- | --- | --- | --- |
| T-14 (6) | Traditional | f 0.5, 4 epochs | 1% (0 to 2) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-14 (6) | Sharing only | f 0.5, 4 epochs | 2% (0 to 3) | 2% (0 to 3) | 0% (0 to 0) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | f 0.5, 4 epochs | 8% (5 to 11) | 8% (5 to 11) | 23% (0 to 50) | 4 (1 to 7) |
| T-14 (6) | Traditional | f 0, 4 epochs | 0% (0 to 1) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-14 (6) | Sharing only | f 0, 4 epochs | 3% (1 to 5) | 3% (1 to 5) | 0% (0 to 0) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | f 0, 4 epochs | 4% (2 to 6) | 4% (2 to 6) | 20% (0 to 76) | 1 (0 to 3) |
| T-14 (6) | Traditional | all at the start | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-14 (6) | Sharing only | all at the start | 2% (0 to 3) | 2% (0 to 3) | 0% | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | all at the start | 3% (2 to 5) | 3% (2 to 5) | 17% (0 to 88) | 0 (-0 to 1) |
| T-14 (6) | Traditional | equal, each round | 0% (0 to 1) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-14 (6) | Sharing only | equal, each round | 1% (0 to 2) | 1% (0 to 2) | – | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | equal, each round | 3% (2 to 5) | 3% (2 to 5) | 43% (0 to 92) | 2 (0 to 3) |
| T-29 (5) | Traditional | f 0.5, 4 epochs | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | Sharing only | f 0.5, 4 epochs | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | f 0.5, 4 epochs | 0% (0 to 1) | 0% (0 to 1) | – | 0 (0 to 0) |
| T-29 (5) | Traditional | f 0, 4 epochs | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | Sharing only | f 0, 4 epochs | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | f 0, 4 epochs | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | Traditional | all at the start | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | Sharing only | all at the start | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | all at the start | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | Traditional | equal, each round | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | Sharing only | equal, each round | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | equal, each round | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-24 (7) | Traditional | f 0.5, 4 epochs | 12% (9 to 15) | 2% (0 to 3) | 100% (100 to 100) | 0 (0 to 0) |
| T-24 (7) | Sharing only | f 0.5, 4 epochs | 14% (11 to 18) | 14% (11 to 18) | 5% (0 to 13) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | f 0.5, 4 epochs | 36% (32 to 41) | 36% (32 to 41) | 16% (9 to 23) | 28 (23 to 33) |
| T-24 (7) | Traditional | f 0, 4 epochs | 2% (0 to 3) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-24 (7) | Sharing only | f 0, 4 epochs | 16% (13 to 20) | 16% (13 to 20) | 4% (0 to 13) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | f 0, 4 epochs | 19% (15 to 23) | 19% (15 to 23) | 19% (7 to 31) | 11 (8 to 15) |
| T-24 (7) | Traditional | all at the start | 2% (1 to 4) | 0% (0 to 1) | 100% | 0 (0 to 0) |
| T-24 (7) | Sharing only | all at the start | 18% (14 to 22) | 18% (14 to 22) | 13% (2 to 23) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | all at the start | 23% (18 to 27) | 23% (18 to 27) | 17% (7 to 27) | 14 (11 to 18) |
| T-24 (7) | Traditional | equal, each round | 4% (2 to 5) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-24 (7) | Sharing only | equal, each round | 20% (16 to 24) | 20% (16 to 24) | 14% (3 to 25) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | equal, each round | 20% (16 to 24) | 20% (16 to 24) | 10% (1 to 18) | 13 (10 to 17) |
| T-05 (10) | Traditional | f 0.5, 4 epochs | 33% (29 to 38) | 1% (0 to 1) | 100% (100 to 100) | 0 (0 to 0) |
| T-05 (10) | Sharing only | f 0.5, 4 epochs | 39% (34 to 43) | 39% (34 to 43) | 8% (0 to 19) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | f 0.5, 4 epochs | 75% (71 to 79) | 75% (71 to 79) | 13% (5 to 21) | 4 (3 to 5) |
| T-05 (10) | Traditional | f 0, 4 epochs | 16% (13 to 20) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-05 (10) | Sharing only | f 0, 4 epochs | 51% (46 to 55) | 51% (46 to 55) | 22% (8 to 37) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | f 0, 4 epochs | 61% (56 to 65) | 61% (56 to 65) | 23% (8 to 37) | 2 (1 to 3) |
| T-05 (10) | Traditional | all at the start | 21% (17 to 25) | 0% (0 to 1) | 100% | 0 (0 to 0) |
| T-05 (10) | Sharing only | all at the start | 52% (47 to 56) | 52% (47 to 56) | 5% (0 to 15) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | all at the start | 61% (56 to 66) | 61% (56 to 66) | 27% (10 to 44) | 2 (1 to 2) |
| T-05 (10) | Traditional | equal, each round | 19% (15 to 22) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-05 (10) | Sharing only | equal, each round | 49% (44 to 54) | 49% (44 to 54) | 20% (3 to 37) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | equal, each round | 60% (55 to 64) | 60% (55 to 64) | 13% (2 to 25) | 2 (1 to 2) |

## Does money move to hub authors?

The hub author's share of the money released after the hub was published (a quarter is an equal split), and of all earnings. Only runs where the hub was published.

| Hub | Setup | Money share after it, f 0.5 | Earnings share, f 0.5 | Money share after it, f 0 in 4 epochs |
| --- | --- | --- | --- | --- |
| T-14 | Traditional | – | – | – |
| T-14 | Sharing only | – | 37% (0 to 89) | 25% |
| T-14 | OSO α 0.2 | 25% (25 to 25) | 56% (48 to 64) | 25% (25 to 25) |
| T-29 | Traditional | – | – | – |
| T-29 | Sharing only | – | – | – |
| T-29 | OSO α 0.2 | – | 76% | – |
| T-24 | Traditional | – | 100% (100 to 100) | – |
| T-24 | Sharing only | 32% (18 to 46) | 15% (7 to 24) | 25% (25 to 25) |
| T-24 | OSO α 0.2 | 31% (28 to 34) | 57% (54 to 61) | 25% (25 to 25) |
| T-05 | Traditional | – | 100% (100 to 100) | – |
| T-05 | Sharing only | 24% (22 to 26) | 21% (15 to 27) | 25% (25 to 25) |
| T-05 | OSO α 0.2 | 27% (26 to 28) | 56% (54 to 58) | 25% (25 to 25) |

Richest lab's share of all money: Traditional 30% (30 to 31); Sharing only 35% (34 to 35); OSO α 0.2 30% (30 to 31) (f 0.5, 4 epochs).

Command: `node scripts/sim-nt3.ts --seeds 400 --eta 0.6 --x 5347 --labs 1s3w --gap 0.1`.

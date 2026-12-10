# The nt3 tree in the simulation (η 0.8)

142 results, 23 targets; 2 strong and 2 weak labs (a weak lab's chance on results that are not posted targets is × 0.1); 40 rounds; money 991 (one pass: the expected attempts to prove each result once); success p = 0.5 · 0.8^(level − 1); no knowledge reward, m 0, bounty 4 · 2^(depth − 1). A lab spends at most 12 a round (twice the even rate), the rest carried over. 400 runs per row; ranges are 95% (Student t).

Money: **f 0.5, 4 epochs** follows earnings; **f 0, 4 epochs** is its clean control (the same 4 releases, split equally); **all at the start** is how the Lean fixed-budget runs work; **equal, each round** is kept for reference.

## Targets proved (of 23)

| Setup | f 0.5, 4 epochs | f 0, 4 epochs | all at the start | equal, each round |
| --- | --- | --- | --- | --- |
| Traditional | 0.2 (0.2 to 0.3) | 0.2 (0.2 to 0.3) | 0.2 (0.2 to 0.3) | 0.2 (0.2 to 0.3) |
| Sharing only | 2.9 (2.8 to 3.1) | 4.0 (3.7 to 4.2) | 3.9 (3.7 to 4.1) | 3.9 (3.7 to 4.1) |
| OSO α 0.2 | 4.1 (3.9 to 4.3) | 3.5 (3.3 to 3.7) | 3.6 (3.4 to 3.8) | 3.7 (3.5 to 3.9) |

## Gaps in targets proved

| Gap | f 0.5, 4 epochs | f 0, 4 epochs | all at the start | equal, each round |
| --- | --- | --- | --- | --- |
| Sharing − traditional | +2.7 (2.5 to 2.9) | +3.7 (3.5 to 4.0) | +3.7 (3.5 to 3.9) | +3.7 (3.5 to 3.9) |
| OSO − sharing | +1.2 (0.9 to 1.4) | -0.4 (-0.7 to -0.1) | -0.3 (-0.6 to -0.0) | -0.2 (-0.5 to 0.1) |
| OSO − traditional | +3.9 (3.7 to 4.1) | +3.3 (3.1 to 3.5) | +3.4 (3.2 to 3.6) | +3.5 (3.3 to 3.7) |

## Strong and weak labs

The strong labs' share (they are 2 of 4 labs: 50% if kind does not matter) of the money released in epochs 2 to 4, of all earnings, and of the targets first proved; and the share of runs where a strong lab was first to prove each hub. Where the tries went: the share of each kind's tries spent on hidden lemmas, and the targets left within reach (all they rest on proved) but unproved.

| Setup | Money | Later money to strong | Earnings to strong | Targets first proved by strong | Strong tries on lemmas | Weak tries on lemmas | Targets in reach, unproved | T-14 by strong | T-29 by strong | T-24 by strong | T-05 by strong |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Traditional | f 0.5, 4 epochs | 50% (50 to 50) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) | 0.6 (0.5 to 0.6) | – | – | – | 100% (100 to 100) |
| Sharing only | f 0.5, 4 epochs | 44% (44 to 45) | 21% (18 to 24) | 19% (16 to 22) | 98% (98 to 98) | 95% (95 to 95) | 1.2 (1.1 to 1.4) | 92% (73 to 100) | 91% (79 to 100) | 89% (85 to 93) | 88% (83 to 94) |
| OSO α 0.2 | f 0.5, 4 epochs | 55% (55 to 56) | 81% (81 to 82) | 32% (30 to 35) | 96% (95 to 96) | 93% (93 to 93) | 4.1 (3.8 to 4.5) | 100% (100 to 100) | 93% (89 to 98) | 95% (92 to 97) | 95% (93 to 98) |
| Traditional | f 0, 4 epochs | 50% (50 to 50) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) | 0.6 (0.5 to 0.6) | – | – | – | 100% (100 to 100) |
| Sharing only | f 0, 4 epochs | 50% (50 to 50) | 24% (21 to 27) | 21% (18 to 23) | 97% (97 to 98) | 92% (92 to 93) | 2.1 (1.9 to 2.3) | 94% (84 to 100) | 94% (87 to 100) | 91% (88 to 94) | 92% (88 to 96) |
| OSO α 0.2 | f 0, 4 epochs | 50% (50 to 50) | 78% (77 to 79) | 23% (21 to 25) | 97% (97 to 98) | 93% (93 to 94) | 2.7 (2.5 to 2.9) | 87% (76 to 97) | 97% (92 to 100) | 89% (85 to 92) | 95% (92 to 98) |
| Traditional | all at the start | 50% (50 to 50) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) | 0.6 (0.5 to 0.6) | – | – | – | 100% (100 to 100) |
| Sharing only | all at the start | 50% (50 to 50) | 26% (23 to 29) | 22% (20 to 24) | 97% (97 to 97) | 92% (92 to 93) | 2.0 (1.8 to 2.2) | 97% (89 to 100) | 97% (92 to 100) | 92% (89 to 95) | 94% (91 to 98) |
| OSO α 0.2 | all at the start | 50% (50 to 50) | 79% (78 to 80) | 26% (23 to 28) | 97% (97 to 97) | 93% (93 to 94) | 2.8 (2.5 to 3.1) | 96% (90 to 100) | 91% (84 to 97) | 89% (86 to 93) | 89% (84 to 93) |
| Traditional | equal, each round | 50% (50 to 50) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) | 0.5 (0.5 to 0.6) | – | – | – | 100% (100 to 100) |
| Sharing only | equal, each round | 50% (50 to 50) | 27% (24 to 30) | 23% (20 to 25) | 97% (97 to 98) | 92% (92 to 92) | 2.1 (1.9 to 2.3) | 93% (82 to 100) | 95% (90 to 100) | 90% (87 to 93) | 90% (85 to 94) |
| OSO α 0.2 | equal, each round | 50% (50 to 50) | 79% (78 to 79) | 24% (22 to 27) | 97% (97 to 97) | 93% (93 to 94) | 2.9 (2.7 to 3.2) | 94% (86 to 100) | 95% (90 to 100) | 92% (89 to 95) | 91% (86 to 95) |

## Hubs

Proved: share of runs where any lab proved it. Same lab: of the targets below it that were proved, the share proved first by the lab that proved the hub (a quarter if it does not matter). Flow-back: bounty money that reached the hub through targets above it, per run.

| Hub (targets below) | Setup | Money | Proved | Published | Same lab | Flow-back |
| --- | --- | --- | --- | --- | --- | --- |
| T-14 (6) | Traditional | f 0.5, 4 epochs | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-14 (6) | Sharing only | f 0.5, 4 epochs | 3% (1 to 5) | 3% (1 to 5) | 24% (0 to 55) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | f 0.5, 4 epochs | 16% (12 to 20) | 16% (12 to 20) | 39% (24 to 54) | 9 (5 to 13) |
| T-14 (6) | Traditional | f 0, 4 epochs | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-14 (6) | Sharing only | f 0, 4 epochs | 8% (5 to 10) | 8% (5 to 10) | 14% (1 to 26) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | f 0, 4 epochs | 11% (8 to 14) | 11% (8 to 14) | 19% (6 to 32) | 9 (5 to 12) |
| T-14 (6) | Traditional | all at the start | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-14 (6) | Sharing only | all at the start | 7% (5 to 10) | 7% (5 to 10) | 2% (0 to 6) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | all at the start | 13% (9 to 16) | 13% (9 to 16) | 9% (0 to 18) | 10 (6 to 14) |
| T-14 (6) | Traditional | equal, each round | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-14 (6) | Sharing only | equal, each round | 7% (4 to 9) | 7% (4 to 9) | 11% (0 to 23) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | equal, each round | 9% (6 to 12) | 9% (6 to 12) | 10% (0 to 23) | 4 (2 to 7) |
| T-29 (5) | Traditional | f 0.5, 4 epochs | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | Sharing only | f 0.5, 4 epochs | 6% (3 to 8) | 6% (3 to 8) | 58% (34 to 83) | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | f 0.5, 4 epochs | 33% (28 to 38) | 33% (28 to 38) | 32% (23 to 41) | 369 (279 to 459) |
| T-29 (5) | Traditional | f 0, 4 epochs | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | Sharing only | f 0, 4 epochs | 16% (12 to 19) | 16% (12 to 19) | 29% (18 to 41) | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | f 0, 4 epochs | 16% (12 to 20) | 16% (12 to 20) | 12% (5 to 18) | 253 (168 to 337) |
| T-29 (5) | Traditional | all at the start | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | Sharing only | all at the start | 15% (11 to 19) | 15% (11 to 19) | 23% (12 to 33) | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | all at the start | 19% (15 to 23) | 19% (15 to 23) | 17% (8 to 25) | 280 (193 to 367) |
| T-29 (5) | Traditional | equal, each round | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | Sharing only | equal, each round | 16% (12 to 20) | 16% (12 to 20) | 18% (8 to 27) | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | equal, each round | 20% (16 to 24) | 20% (16 to 24) | 16% (8 to 24) | 334 (235 to 434) |
| T-24 (7) | Traditional | f 0.5, 4 epochs | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-24 (7) | Sharing only | f 0.5, 4 epochs | 62% (57 to 66) | 62% (57 to 66) | 24% (19 to 30) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | f 0.5, 4 epochs | 91% (88 to 94) | 91% (88 to 94) | 25% (21 to 29) | 82 (76 to 89) |
| T-24 (7) | Traditional | f 0, 4 epochs | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-24 (7) | Sharing only | f 0, 4 epochs | 83% (79 to 86) | 83% (79 to 86) | 18% (14 to 22) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | f 0, 4 epochs | 82% (78 to 86) | 82% (78 to 86) | 19% (15 to 23) | 65 (59 to 71) |
| T-24 (7) | Traditional | all at the start | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-24 (7) | Sharing only | all at the start | 83% (79 to 86) | 83% (79 to 86) | 13% (10 to 17) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | all at the start | 83% (79 to 86) | 83% (79 to 86) | 20% (16 to 24) | 71 (64 to 79) |
| T-24 (7) | Traditional | equal, each round | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-24 (7) | Sharing only | equal, each round | 87% (84 to 90) | 87% (84 to 90) | 17% (13 to 21) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | equal, each round | 88% (84 to 91) | 88% (84 to 91) | 20% (16 to 24) | 73 (66 to 80) |
| T-05 (10) | Traditional | f 0.5, 4 epochs | 1% (0 to 2) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-05 (10) | Sharing only | f 0.5, 4 epochs | 30% (25 to 35) | 30% (25 to 35) | 20% (4 to 35) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | f 0.5, 4 epochs | 60% (55 to 65) | 60% (55 to 65) | 17% (10 to 23) | 5 (4 to 6) |
| T-05 (10) | Traditional | f 0, 4 epochs | 1% (0 to 2) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-05 (10) | Sharing only | f 0, 4 epochs | 46% (41 to 51) | 46% (41 to 51) | 19% (10 to 29) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | f 0, 4 epochs | 51% (46 to 56) | 51% (46 to 56) | 17% (10 to 24) | 4 (3 to 5) |
| T-05 (10) | Traditional | all at the start | 2% (1 to 4) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-05 (10) | Sharing only | all at the start | 44% (39 to 49) | 44% (39 to 49) | 7% (1 to 12) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | all at the start | 49% (44 to 53) | 49% (44 to 53) | 15% (8 to 23) | 3 (2 to 4) |
| T-05 (10) | Traditional | equal, each round | 1% (0 to 2) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-05 (10) | Sharing only | equal, each round | 44% (39 to 49) | 44% (39 to 49) | 18% (9 to 27) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | equal, each round | 48% (43 to 53) | 48% (43 to 53) | 24% (14 to 35) | 3 (2 to 4) |

## Does money move to hub authors?

The hub author's share of the money released after the hub was published (a quarter is an equal split), and of all earnings. Only runs where the hub was published.

| Hub | Setup | Money share after it, f 0.5 | Earnings share, f 0.5 | Money share after it, f 0 in 4 epochs |
| --- | --- | --- | --- | --- |
| T-14 | Traditional | – | – | – |
| T-14 | Sharing only | 25% | 18% (0 to 36) | 25% (25 to 25) |
| T-14 | OSO α 0.2 | 35% (0 to 100) | 47% (44 to 49) | 25% |
| T-29 | Traditional | – | – | – |
| T-29 | Sharing only | – | 56% (41 to 72) | – |
| T-29 | OSO α 0.2 | 25% | 43% (41 to 46) | – |
| T-24 | Traditional | – | – | – |
| T-24 | Sharing only | 25% (19 to 30) | 23% (19 to 27) | 25% (25 to 25) |
| T-24 | OSO α 0.2 | 31% (30 to 33) | 41% (39 to 42) | 25% (25 to 25) |
| T-05 | Traditional | – | – | – |
| T-05 | Sharing only | 22% (17 to 27) | 25% (18 to 31) | 25% (25 to 25) |
| T-05 | OSO α 0.2 | 28% (26 to 30) | 40% (39 to 42) | 25% (25 to 25) |

Richest lab's share of all money: Traditional 25% (25 to 25); Sharing only 34% (34 to 35); OSO α 0.2 28% (28 to 29) (f 0.5, 4 epochs).

Command: `node scripts/sim-nt3.ts --seeds 400 --eta 0.8 --x 991 --labs 2s2w --gap 0.1`.

# The nt3 tree in the simulation (η 0.6)

142 results, 23 targets; 1 strong and 3 weak labs (a weak lab's chance on results that are not posted targets is × 0.03); 40 rounds; money 10694 (one pass: the expected attempts to prove each result once); success p = 0.5 · 0.6^(level − 1); no knowledge reward, m 0, bounty 4 · 2^(depth − 1). A lab spends at most 134 a round (twice the even rate), the rest carried over. 400 runs per row; ranges are 95% (Student t).

Money: **f 0.5, 4 epochs** follows earnings; **f 0, 4 epochs** is its clean control (the same 4 releases, split equally); **all at the start** is how the Lean fixed-budget runs work; **equal, each round** is kept for reference.

## Targets proved (of 23)

| Setup | f 0.5, 4 epochs | f 0, 4 epochs | all at the start | equal, each round |
| --- | --- | --- | --- | --- |
| Traditional | 6.0 (5.7 to 6.3) | 2.2 (2.0 to 2.3) | 2.1 (2.0 to 2.2) | 2.2 (2.0 to 2.3) |
| Sharing only | 6.3 (5.9 to 6.7) | 10.6 (10.1 to 11.0) | 10.8 (10.4 to 11.2) | 10.3 (9.9 to 10.7) |
| OSO α 0.2 | 14.1 (13.8 to 14.5) | 9.4 (9.0 to 9.8) | 9.6 (9.2 to 10.0) | 9.5 (9.2 to 9.9) |

## Gaps in targets proved

| Gap | f 0.5, 4 epochs | f 0, 4 epochs | all at the start | equal, each round |
| --- | --- | --- | --- | --- |
| Sharing − traditional | +0.3 (-0.2 to 0.8) | +8.4 (7.9 to 8.9) | +8.7 (8.2 to 9.1) | +8.2 (7.7 to 8.6) |
| OSO − sharing | +7.8 (7.2 to 8.3) | -1.1 (-1.7 to -0.6) | -1.2 (-1.7 to -0.6) | -0.8 (-1.3 to -0.2) |
| OSO − traditional | +8.1 (7.6 to 8.5) | +7.2 (6.8 to 7.6) | +7.5 (7.1 to 7.9) | +7.4 (7.0 to 7.8) |

## Strong and weak labs

The strong labs' share (they are 1 of 4 labs: 25% if kind does not matter) of the money released in epochs 2 to 4, of all earnings, and of the targets first proved; and the share of runs where a strong lab was first to prove each hub. Where the tries went: the share of each kind's tries spent on hidden lemmas, and the targets left within reach (all they rest on proved) but unproved.

| Setup | Money | Later money to strong | Earnings to strong | Targets first proved by strong | Strong tries on lemmas | Weak tries on lemmas | Targets in reach, unproved | T-14 by strong | T-29 by strong | T-24 by strong | T-05 by strong |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Traditional | f 0.5, 4 epochs | 45% (44 to 46) | 99% (98 to 99) | 98% (98 to 99) | 81% (80 to 82) | 100% (100 to 100) | 10.1 (9.8 to 10.5) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) |
| Sharing only | f 0.5, 4 epochs | 19% (18 to 19) | 4% (3 to 5) | 4% (3 to 5) | 98% (97 to 98) | 91% (90 to 92) | 0.6 (0.4 to 0.7) | 92% (86 to 99) | 100% (100 to 100) | 90% (87 to 94) | 88% (85 to 92) |
| OSO α 0.2 | f 0.5, 4 epochs | 45% (44 to 45) | 78% (77 to 79) | 21% (20 to 22) | 83% (82 to 84) | 77% (76 to 78) | 6.2 (5.8 to 6.5) | 95% (93 to 98) | 98% (96 to 100) | 96% (95 to 98) | 98% (97 to 100) |
| Traditional | f 0, 4 epochs | 25% (25 to 25) | 99% (98 to 99) | 99% (98 to 99) | 93% (92 to 93) | 100% (100 to 100) | 5.6 (5.3 to 5.9) | 100% (100 to 100) | 100% | 100% (100 to 100) | 100% (100 to 100) |
| Sharing only | f 0, 4 epochs | 25% (25 to 25) | 7% (6 to 8) | 7% (6 to 7) | 96% (96 to 97) | 85% (84 to 86) | 1.9 (1.6 to 2.1) | 92% (88 to 95) | 97% (90 to 100) | 95% (92 to 97) | 90% (87 to 93) |
| OSO α 0.2 | f 0, 4 epochs | 25% (25 to 25) | 73% (73 to 74) | 6% (5 to 7) | 97% (97 to 97) | 87% (86 to 87) | 2.0 (1.7 to 2.2) | 91% (87 to 95) | 100% (100 to 100) | 93% (90 to 96) | 95% (92 to 97) |
| Traditional | all at the start | 25% (25 to 25) | 99% (99 to 100) | 99% (99 to 100) | 93% (92 to 93) | 100% (100 to 100) | 5.8 (5.5 to 6.1) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) |
| Sharing only | all at the start | 25% (25 to 25) | 7% (6 to 8) | 6% (6 to 7) | 96% (96 to 97) | 84% (83 to 85) | 1.8 (1.5 to 2.0) | 91% (87 to 95) | 88% (73 to 100) | 95% (93 to 97) | 92% (89 to 95) |
| OSO α 0.2 | all at the start | 25% (25 to 25) | 73% (73 to 74) | 6% (5 to 7) | 97% (97 to 97) | 86% (85 to 86) | 2.5 (2.2 to 2.7) | 95% (91 to 98) | 90% (80 to 100) | 93% (91 to 96) | 93% (90 to 95) |
| Traditional | equal, each round | 25% (25 to 25) | 99% (98 to 99) | 99% (98 to 99) | 93% (92 to 93) | 100% (100 to 100) | 5.5 (5.2 to 5.8) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) |
| Sharing only | equal, each round | 25% (25 to 25) | 6% (5 to 7) | 6% (5 to 7) | 97% (96 to 97) | 85% (84 to 85) | 1.8 (1.5 to 2.0) | 93% (89 to 97) | 95% (86 to 100) | 93% (91 to 96) | 90% (87 to 93) |
| OSO α 0.2 | equal, each round | 25% (25 to 25) | 73% (73 to 74) | 6% (5 to 7) | 97% (97 to 97) | 86% (85 to 87) | 2.5 (2.2 to 2.8) | 94% (91 to 97) | 98% (93 to 100) | 96% (94 to 98) | 92% (89 to 95) |

## Hubs

Proved: share of runs where any lab proved it. Same lab: of the targets below it that were proved, the share proved first by the lab that proved the hub (a quarter if it does not matter). Flow-back: bounty money that reached the hub through targets above it, per run.

| Hub (targets below) | Setup | Money | Proved | Published | Same lab | Flow-back |
| --- | --- | --- | --- | --- | --- | --- |
| T-14 (6) | Traditional | f 0.5, 4 epochs | 81% (77 to 85) | 61% (56 to 66) | 99% (98 to 99) | 0 (0 to 0) |
| T-14 (6) | Sharing only | f 0.5, 4 epochs | 16% (13 to 20) | 16% (13 to 20) | 11% (6 to 17) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | f 0.5, 4 epochs | 94% (92 to 97) | 94% (92 to 97) | 35% (31 to 39) | 263 (247 to 279) |
| T-14 (6) | Traditional | f 0, 4 epochs | 24% (20 to 28) | 9% (6 to 12) | 91% (85 to 97) | 0 (0 to 0) |
| T-14 (6) | Sharing only | f 0, 4 epochs | 50% (45 to 55) | 50% (45 to 55) | 12% (9 to 15) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | f 0, 4 epochs | 46% (41 to 51) | 46% (41 to 51) | 10% (7 to 13) | 130 (113 to 146) |
| T-14 (6) | Traditional | all at the start | 24% (20 to 28) | 6% (3 to 8) | 96% (89 to 100) | 0 (0 to 0) |
| T-14 (6) | Sharing only | all at the start | 54% (49 to 59) | 54% (49 to 59) | 12% (9 to 14) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | all at the start | 50% (45 to 55) | 50% (45 to 55) | 10% (7 to 12) | 132 (116 to 148) |
| T-14 (6) | Traditional | equal, each round | 24% (19 to 28) | 7% (4 to 9) | 92% (84 to 100) | 0 (0 to 0) |
| T-14 (6) | Sharing only | equal, each round | 49% (44 to 54) | 49% (44 to 54) | 11% (8 to 14) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | equal, each round | 51% (46 to 56) | 51% (46 to 56) | 10% (7 to 12) | 130 (115 to 146) |
| T-29 (5) | Traditional | f 0.5, 4 epochs | 23% (19 to 27) | 5% (3 to 7) | 100% (100 to 100) | 0 (0 to 0) |
| T-29 (5) | Sharing only | f 0.5, 4 epochs | 4% (2 to 6) | 4% (2 to 6) | 20% (0 to 50) | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | f 0.5, 4 epochs | 65% (60 to 70) | 65% (60 to 70) | 72% (65 to 79) | 894 (722 to 1066) |
| T-29 (5) | Traditional | f 0, 4 epochs | 0% (0 to 1) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | Sharing only | f 0, 4 epochs | 8% (5 to 10) | 8% (5 to 10) | 19% (3 to 34) | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | f 0, 4 epochs | 7% (4 to 10) | 7% (4 to 10) | 29% (1 to 58) | 73 (29 to 117) |
| T-29 (5) | Traditional | all at the start | 1% (0 to 2) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | Sharing only | all at the start | 6% (4 to 8) | 6% (4 to 8) | 27% (2 to 51) | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | all at the start | 10% (7 to 13) | 10% (7 to 13) | 15% (0 to 32) | 109 (48 to 170) |
| T-29 (5) | Traditional | equal, each round | 1% (0 to 2) | 0% (0 to 1) | 100% | 0 (0 to 0) |
| T-29 (5) | Sharing only | equal, each round | 6% (3 to 8) | 6% (3 to 8) | 25% (0 to 64) | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | equal, each round | 11% (7 to 14) | 11% (7 to 14) | 6% (0 to 15) | 90 (43 to 137) |
| T-24 (7) | Traditional | f 0.5, 4 epochs | 100% (99 to 100) | 93% (90 to 95) | 100% (100 to 100) | 0 (0 to 0) |
| T-24 (7) | Sharing only | f 0.5, 4 epochs | 63% (58 to 67) | 63% (58 to 67) | 14% (10 to 18) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | f 0.5, 4 epochs | 99% (98 to 100) | 99% (98 to 100) | 26% (23 to 29) | 282 (268 to 296) |
| T-24 (7) | Traditional | f 0, 4 epochs | 81% (77 to 85) | 38% (33 to 43) | 100% (100 to 100) | 0 (0 to 0) |
| T-24 (7) | Sharing only | f 0, 4 epochs | 90% (86 to 93) | 90% (86 to 93) | 9% (7 to 12) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | f 0, 4 epochs | 84% (80 to 88) | 84% (80 to 88) | 10% (8 to 13) | 169 (158 to 180) |
| T-24 (7) | Traditional | all at the start | 83% (79 to 86) | 39% (34 to 44) | 100% (100 to 100) | 0 (0 to 0) |
| T-24 (7) | Sharing only | all at the start | 90% (87 to 93) | 90% (87 to 93) | 11% (8 to 13) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | all at the start | 84% (81 to 88) | 84% (81 to 88) | 11% (8 to 13) | 163 (152 to 173) |
| T-24 (7) | Traditional | equal, each round | 85% (82 to 89) | 39% (34 to 43) | 100% (100 to 100) | 0 (0 to 0) |
| T-24 (7) | Sharing only | equal, each round | 94% (91 to 96) | 94% (91 to 96) | 10% (8 to 12) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | equal, each round | 88% (85 to 91) | 88% (85 to 91) | 12% (9 to 15) | 171 (161 to 181) |
| T-05 (10) | Traditional | f 0.5, 4 epochs | 100% (100 to 100) | 83% (79 to 87) | 96% (95 to 97) | 0 (0 to 0) |
| T-05 (10) | Sharing only | f 0.5, 4 epochs | 87% (83 to 90) | 87% (83 to 90) | 8% (5 to 11) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | f 0.5, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 24% (22 to 27) | 118 (114 to 123) |
| T-05 (10) | Traditional | f 0, 4 epochs | 97% (95 to 99) | 23% (19 to 27) | 93% (90 to 96) | 0 (0 to 0) |
| T-05 (10) | Sharing only | f 0, 4 epochs | 100% (99 to 100) | 100% (99 to 100) | 9% (8 to 11) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | f 0, 4 epochs | 99% (98 to 100) | 99% (98 to 100) | 8% (6 to 9) | 71 (66 to 75) |
| T-05 (10) | Traditional | all at the start | 96% (94 to 98) | 18% (14 to 22) | 92% (88 to 96) | 0 (0 to 0) |
| T-05 (10) | Sharing only | all at the start | 99% (98 to 100) | 99% (98 to 100) | 9% (7 to 10) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | all at the start | 100% (99 to 100) | 100% (99 to 100) | 9% (7 to 11) | 72 (67 to 76) |
| T-05 (10) | Traditional | equal, each round | 97% (95 to 98) | 21% (17 to 25) | 93% (89 to 97) | 0 (0 to 0) |
| T-05 (10) | Sharing only | equal, each round | 99% (97 to 100) | 99% (97 to 100) | 9% (7 to 10) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | equal, each round | 100% (99 to 100) | 100% (99 to 100) | 8% (6 to 10) | 70 (65 to 74) |

## Does money move to hub authors?

The hub author's share of the money released after the hub was published (a quarter is an equal split), and of all earnings. Only runs where the hub was published.

| Hub | Setup | Money share after it, f 0.5 | Earnings share, f 0.5 | Money share after it, f 0 in 4 epochs |
| --- | --- | --- | --- | --- |
| T-14 | Traditional | 62% (61 to 63) | 98% (97 to 99) | 25% |
| T-14 | Sharing only | 18% (14 to 22) | 12% (7 to 16) | 25% (25 to 25) |
| T-14 | OSO α 0.2 | 49% (47 to 50) | 76% (74 to 77) | 25% (25 to 25) |
| T-29 | Traditional | 63% | 100% (99 to 100) | – |
| T-29 | Sharing only | 18% (0 to 81) | 20% (8 to 32) | 25% |
| T-29 | OSO α 0.2 | 52% (50 to 53) | 78% (77 to 80) | 25% |
| T-24 | Traditional | 62% (62 to 63) | 99% (98 to 99) | 25% (25 to 25) |
| T-24 | Sharing only | 18% (16 to 20) | 11% (8 to 13) | 25% (25 to 25) |
| T-24 | OSO α 0.2 | 47% (46 to 48) | 76% (74 to 77) | 25% (25 to 25) |
| T-05 | Traditional | 62% (62 to 63) | 98% (98 to 99) | 25% (25 to 25) |
| T-05 | Sharing only | 18% (17 to 19) | 8% (6 to 10) | 25% (25 to 25) |
| T-05 | OSO α 0.2 | 44% (43 to 45) | 77% (76 to 78) | 25% (25 to 25) |

Richest lab's share of all money: Traditional 40% (40 to 41); Sharing only 37% (36 to 37); OSO α 0.2 40% (39 to 40) (f 0.5, 4 epochs).

Command: `node scripts/sim-nt3.ts --seeds 400 --eta 0.6 --x 10694 --labs 1s3w --gap 0.03`.

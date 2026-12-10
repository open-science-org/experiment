# The nt3 tree in the simulation (η 0.6)

142 results, 23 targets; 1 strong and 3 weak labs (a weak lab's chance on results that are not posted targets is × 0.1); 40 rounds; money 10694 (one pass: the expected attempts to prove each result once); success p = 0.5 · 0.6^(level − 1); no knowledge reward, m 0, bounty 4 · 2^(depth − 1). A lab spends at most 134 a round (twice the even rate), the rest carried over. Check: labs count their chance of being first by skill (race skill). 400 runs per row; ranges are 95% (Student t).

Money: **f 0.5, 4 epochs** follows earnings; **f 0, 4 epochs** is its clean control (the same 4 releases, split equally); **all at the start** is how the Lean fixed-budget runs work; **equal, each round** is kept for reference.

## Targets proved (of 23)

| Setup | f 0.5, 4 epochs | f 0, 4 epochs | all at the start | equal, each round |
| --- | --- | --- | --- | --- |
| Traditional | 6.1 (5.8 to 6.4) | 2.0 (1.9 to 2.2) | 2.0 (1.9 to 2.1) | 2.2 (2.1 to 2.3) |
| Sharing only | 9.8 (9.4 to 10.2) | 14.3 (13.9 to 14.7) | 14.3 (13.9 to 14.7) | 14.5 (14.1 to 14.9) |
| OSO α 0.2 | 16.5 (16.2 to 16.8) | 13.7 (13.3 to 14.1) | 13.6 (13.2 to 13.9) | 13.4 (13.0 to 13.8) |

## Gaps in targets proved

| Gap | f 0.5, 4 epochs | f 0, 4 epochs | all at the start | equal, each round |
| --- | --- | --- | --- | --- |
| Sharing − traditional | +3.7 (3.2 to 4.2) | +12.2 (11.8 to 12.6) | +12.3 (11.9 to 12.7) | +12.3 (11.8 to 12.7) |
| OSO − sharing | +6.7 (6.2 to 7.2) | -0.6 (-1.1 to -0.0) | -0.8 (-1.3 to -0.2) | -1.0 (-1.6 to -0.5) |
| OSO − traditional | +10.4 (10.0 to 10.8) | +11.7 (11.3 to 12.1) | +11.5 (11.1 to 11.9) | +11.2 (10.8 to 11.6) |

## Strong and weak labs

The strong labs' share (they are 1 of 4 labs: 25% if kind does not matter) of the money released in epochs 2 to 4, of all earnings, and of the targets first proved; and the share of runs where a strong lab was first to prove each hub. Where the tries went: the share of each kind's tries spent on hidden lemmas, and the targets left within reach (all they rest on proved) but unproved.

| Setup | Money | Later money to strong | Earnings to strong | Targets first proved by strong | Strong tries on lemmas | Weak tries on lemmas | Targets in reach, unproved | T-14 by strong | T-29 by strong | T-24 by strong | T-05 by strong |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Traditional | f 0.5, 4 epochs | 45% (44 to 45) | 98% (98 to 99) | 98% (97 to 98) | 81% (80 to 82) | 100% (100 to 100) | 9.9 (9.5 to 10.2) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) |
| Sharing only | f 0.5, 4 epochs | 16% (16 to 17) | 2% (2 to 3) | 2% (2 to 3) | 98% (98 to 98) | 86% (85 to 87) | 0.7 (0.5 to 0.8) | 60% (52 to 68) | 67% (35 to 98) | 70% (65 to 75) | 60% (56 to 65) |
| OSO α 0.2 | f 0.5, 4 epochs | 44% (44 to 45) | 72% (72 to 73) | 21% (20 to 22) | 77% (76 to 79) | 69% (68 to 70) | 5.2 (4.9 to 5.5) | 90% (87 to 93) | 94% (91 to 96) | 90% (87 to 93) | 85% (81 to 88) |
| Traditional | f 0, 4 epochs | 25% (25 to 25) | 99% (99 to 100) | 99% (99 to 100) | 93% (92 to 93) | 100% (100 to 100) | 5.7 (5.4 to 6.0) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) |
| Sharing only | f 0, 4 epochs | 25% (25 to 25) | 6% (5 to 7) | 6% (5 to 6) | 95% (94 to 95) | 77% (76 to 78) | 2.6 (2.4 to 2.9) | 79% (74 to 83) | 88% (81 to 95) | 79% (75 to 83) | 73% (68 to 77) |
| OSO α 0.2 | f 0, 4 epochs | 25% (25 to 25) | 65% (65 to 66) | 5% (5 to 6) | 95% (94 to 95) | 77% (76 to 78) | 3.0 (2.6 to 3.3) | 77% (72 to 82) | 79% (71 to 87) | 79% (75 to 83) | 72% (68 to 76) |
| Traditional | all at the start | 25% (25 to 25) | 99% (98 to 100) | 99% (98 to 100) | 93% (93 to 94) | 100% (100 to 100) | 5.3 (5.0 to 5.6) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) |
| Sharing only | all at the start | 25% (25 to 25) | 5% (4 to 6) | 5% (4 to 6) | 95% (95 to 95) | 77% (76 to 78) | 2.5 (2.3 to 2.8) | 73% (68 to 78) | 86% (79 to 94) | 78% (73 to 82) | 70% (66 to 75) |
| OSO α 0.2 | all at the start | 25% (25 to 25) | 66% (65 to 67) | 6% (5 to 7) | 95% (94 to 96) | 78% (77 to 79) | 2.7 (2.4 to 3.0) | 74% (69 to 79) | 92% (87 to 97) | 81% (77 to 85) | 72% (68 to 77) |
| Traditional | equal, each round | 25% (25 to 25) | 99% (99 to 100) | 99% (98 to 99) | 93% (92 to 93) | 100% (100 to 100) | 5.7 (5.4 to 6.0) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) |
| Sharing only | equal, each round | 25% (25 to 25) | 5% (4 to 6) | 5% (4 to 6) | 94% (94 to 95) | 76% (75 to 77) | 2.7 (2.4 to 3.0) | 80% (75 to 84) | 78% (69 to 86) | 79% (75 to 83) | 73% (68 to 77) |
| OSO α 0.2 | equal, each round | 25% (25 to 25) | 66% (65 to 66) | 5% (4 to 6) | 95% (95 to 96) | 78% (77 to 79) | 2.9 (2.6 to 3.2) | 79% (74 to 83) | 82% (74 to 90) | 80% (76 to 84) | 73% (68 to 77) |

## Hubs

Proved: share of runs where any lab proved it. Same lab: of the targets below it that were proved, the share proved first by the lab that proved the hub (a quarter if it does not matter). Flow-back: bounty money that reached the hub through targets above it, per run.

| Hub (targets below) | Setup | Money | Proved | Published | Same lab | Flow-back |
| --- | --- | --- | --- | --- | --- | --- |
| T-14 (6) | Traditional | f 0.5, 4 epochs | 78% (74 to 82) | 60% (55 to 65) | 98% (97 to 99) | 0 (0 to 0) |
| T-14 (6) | Sharing only | f 0.5, 4 epochs | 38% (33 to 43) | 38% (33 to 43) | 23% (18 to 29) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | f 0.5, 4 epochs | 99% (98 to 100) | 99% (98 to 100) | 28% (25 to 31) | 317 (304 to 330) |
| T-14 (6) | Traditional | f 0, 4 epochs | 23% (19 to 27) | 4% (2 to 6) | 89% (79 to 100) | 0 (0 to 0) |
| T-14 (6) | Sharing only | f 0, 4 epochs | 82% (78 to 85) | 82% (78 to 85) | 13% (10 to 15) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | f 0, 4 epochs | 79% (75 to 83) | 79% (75 to 83) | 15% (12 to 17) | 249 (232 to 266) |
| T-14 (6) | Traditional | all at the start | 20% (16 to 24) | 6% (4 to 9) | 93% (85 to 100) | 0 (0 to 0) |
| T-14 (6) | Sharing only | all at the start | 80% (76 to 83) | 80% (76 to 83) | 13% (11 to 15) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | all at the start | 74% (70 to 78) | 74% (70 to 78) | 14% (12 to 17) | 244 (226 to 262) |
| T-14 (6) | Traditional | equal, each round | 26% (22 to 31) | 8% (5 to 10) | 87% (79 to 96) | 0 (0 to 0) |
| T-14 (6) | Sharing only | equal, each round | 84% (80 to 87) | 84% (80 to 87) | 13% (11 to 15) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | equal, each round | 76% (72 to 80) | 76% (72 to 80) | 15% (13 to 18) | 233 (215 to 250) |
| T-29 (5) | Traditional | f 0.5, 4 epochs | 20% (16 to 23) | 5% (2 to 7) | 100% (100 to 100) | 0 (0 to 0) |
| T-29 (5) | Sharing only | f 0.5, 4 epochs | 3% (1 to 5) | 3% (1 to 5) | 6% (0 to 20) | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | f 0.5, 4 epochs | 78% (74 to 82) | 78% (74 to 82) | 60% (55 to 66) | 1654 (1432 to 1876) |
| T-29 (5) | Traditional | f 0, 4 epochs | 1% (0 to 1) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | Sharing only | f 0, 4 epochs | 23% (18 to 27) | 23% (18 to 27) | 27% (17 to 37) | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | f 0, 4 epochs | 26% (21 to 30) | 26% (21 to 30) | 19% (10 to 28) | 313 (206 to 420) |
| T-29 (5) | Traditional | all at the start | 1% (0 to 2) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | Sharing only | all at the start | 22% (18 to 26) | 22% (18 to 26) | 18% (7 to 30) | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | all at the start | 26% (21 to 30) | 26% (21 to 30) | 19% (10 to 28) | 422 (294 to 550) |
| T-29 (5) | Traditional | equal, each round | 1% (0 to 1) | 0% (0 to 1) | 100% | 0 (0 to 0) |
| T-29 (5) | Sharing only | equal, each round | 24% (20 to 28) | 24% (20 to 28) | 19% (10 to 28) | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | equal, each round | 25% (21 to 29) | 25% (21 to 29) | 22% (12 to 32) | 335 (233 to 437) |
| T-24 (7) | Traditional | f 0.5, 4 epochs | 99% (98 to 100) | 90% (87 to 93) | 100% (100 to 100) | 0 (0 to 0) |
| T-24 (7) | Sharing only | f 0.5, 4 epochs | 87% (83 to 90) | 87% (83 to 90) | 17% (14 to 20) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | f 0.5, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 25% (23 to 28) | 368 (352 to 383) |
| T-24 (7) | Traditional | f 0, 4 epochs | 84% (80 to 88) | 40% (35 to 45) | 100% (100 to 100) | 0 (0 to 0) |
| T-24 (7) | Sharing only | f 0, 4 epochs | 99% (97 to 100) | 99% (97 to 100) | 11% (9 to 14) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | f 0, 4 epochs | 98% (97 to 99) | 98% (97 to 99) | 10% (8 to 13) | 256 (246 to 267) |
| T-24 (7) | Traditional | all at the start | 79% (75 to 83) | 37% (32 to 42) | 100% (100 to 100) | 0 (0 to 0) |
| T-24 (7) | Sharing only | all at the start | 99% (98 to 100) | 99% (98 to 100) | 12% (10 to 14) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | all at the start | 97% (96 to 99) | 97% (96 to 99) | 13% (11 to 15) | 267 (256 to 278) |
| T-24 (7) | Traditional | equal, each round | 81% (77 to 85) | 40% (35 to 45) | 100% (100 to 100) | 0 (0 to 0) |
| T-24 (7) | Sharing only | equal, each round | 99% (98 to 100) | 99% (98 to 100) | 10% (8 to 12) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | equal, each round | 99% (97 to 100) | 99% (97 to 100) | 10% (7 to 12) | 262 (251 to 272) |
| T-05 (10) | Traditional | f 0.5, 4 epochs | 100% (100 to 100) | 83% (79 to 87) | 96% (95 to 97) | 0 (0 to 0) |
| T-05 (10) | Sharing only | f 0.5, 4 epochs | 99% (98 to 100) | 99% (98 to 100) | 14% (11 to 17) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | f 0.5, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 24% (22 to 25) | 140 (136 to 143) |
| T-05 (10) | Traditional | f 0, 4 epochs | 96% (94 to 98) | 17% (13 to 20) | 93% (89 to 97) | 0 (0 to 0) |
| T-05 (10) | Sharing only | f 0, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 13% (12 to 15) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | f 0, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 15% (13 to 17) | 117 (112 to 122) |
| T-05 (10) | Traditional | all at the start | 94% (92 to 97) | 19% (15 to 22) | 93% (89 to 97) | 0 (0 to 0) |
| T-05 (10) | Sharing only | all at the start | 100% (99 to 100) | 100% (99 to 100) | 12% (11 to 14) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | all at the start | 100% (100 to 100) | 100% (100 to 100) | 14% (12 to 16) | 114 (109 to 119) |
| T-05 (10) | Traditional | equal, each round | 98% (97 to 100) | 19% (15 to 23) | 91% (87 to 96) | 0 (0 to 0) |
| T-05 (10) | Sharing only | equal, each round | 100% (100 to 100) | 100% (100 to 100) | 14% (12 to 16) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | equal, each round | 100% (100 to 100) | 100% (100 to 100) | 13% (11 to 14) | 111 (106 to 116) |

## Does money move to hub authors?

The hub author's share of the money released after the hub was published (a quarter is an equal split), and of all earnings. Only runs where the hub was published.

| Hub | Setup | Money share after it, f 0.5 | Earnings share, f 0.5 | Money share after it, f 0 in 4 epochs |
| --- | --- | --- | --- | --- |
| T-14 | Traditional | 63% (63 to 63) | 98% (97 to 98) | 25% (25 to 25) |
| T-14 | Sharing only | 22% (18 to 27) | 22% (17 to 26) | 25% (25 to 25) |
| T-14 | OSO α 0.2 | 45% (44 to 46) | 66% (64 to 68) | 25% (25 to 25) |
| T-29 | Traditional | – | 98% (97 to 99) | – |
| T-29 | Sharing only | 29% | 21% (11 to 31) | 25% (25 to 25) |
| T-29 | OSO α 0.2 | 49% (48 to 50) | 70% (68 to 72) | 25% (25 to 25) |
| T-24 | Traditional | 62% (62 to 63) | 98% (98 to 99) | 25% (25 to 25) |
| T-24 | Sharing only | 22% (20 to 24) | 17% (14 to 19) | 25% (25 to 25) |
| T-24 | OSO α 0.2 | 44% (43 to 45) | 66% (64 to 68) | 25% (25 to 25) |
| T-05 | Traditional | 62% (62 to 63) | 98% (97 to 98) | 25% (25 to 25) |
| T-05 | Sharing only | 21% (19 to 22) | 15% (13 to 17) | 25% (25 to 25) |
| T-05 | OSO α 0.2 | 41% (39 to 42) | 63% (60 to 65) | 25% (25 to 25) |

Richest lab's share of all money: Traditional 40% (39 to 40); Sharing only 40% (39 to 41); OSO α 0.2 39% (39 to 40) (f 0.5, 4 epochs).

Command: `node scripts/sim-nt3.ts --seeds 400 --eta 0.6 --x 10694 --labs 1s3w --gap 0.1 --race skill`.

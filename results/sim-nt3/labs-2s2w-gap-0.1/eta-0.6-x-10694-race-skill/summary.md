# The nt3 tree in the simulation (η 0.6)

142 results, 23 targets; 2 strong and 2 weak labs (a weak lab's chance on results that are not posted targets is × 0.1); 40 rounds; money 10694 (one pass: the expected attempts to prove each result once); success p = 0.5 · 0.6^(level − 1); no knowledge reward, m 0, bounty 4 · 2^(depth − 1). A lab spends at most 134 a round (twice the even rate), the rest carried over. Check: labs count their chance of being first by skill (race skill). 400 runs per row; ranges are 95% (Student t).

Money: **f 0.5, 4 epochs** follows earnings; **f 0, 4 epochs** is its clean control (the same 4 releases, split equally); **all at the start** is how the Lean fixed-budget runs work; **equal, each round** is kept for reference.

## Targets proved (of 23)

| Setup | f 0.5, 4 epochs | f 0, 4 epochs | all at the start | equal, each round |
| --- | --- | --- | --- | --- |
| Traditional | 6.6 (6.4 to 6.9) | 3.2 (3.0 to 3.4) | 3.3 (3.1 to 3.4) | 3.4 (3.2 to 3.6) |
| Sharing only | 18.5 (18.3 to 18.8) | 20.0 (19.8 to 20.2) | 20.0 (19.8 to 20.2) | 20.2 (20.0 to 20.4) |
| OSO α 0.2 | 19.7 (19.4 to 19.9) | 19.6 (19.4 to 19.9) | 19.7 (19.5 to 19.9) | 19.7 (19.5 to 20.0) |

## Gaps in targets proved

| Gap | f 0.5, 4 epochs | f 0, 4 epochs | all at the start | equal, each round |
| --- | --- | --- | --- | --- |
| Sharing − traditional | +11.9 (11.5 to 12.3) | +16.8 (16.5 to 17.0) | +16.7 (16.5 to 17.0) | +16.8 (16.5 to 17.0) |
| OSO − sharing | +1.2 (0.8 to 1.5) | -0.4 (-0.7 to -0.0) | -0.3 (-0.6 to 0.0) | -0.5 (-0.8 to -0.2) |
| OSO − traditional | +13.1 (12.7 to 13.4) | +16.4 (16.1 to 16.7) | +16.5 (16.2 to 16.7) | +16.3 (16.0 to 16.6) |

## Strong and weak labs

The strong labs' share (they are 2 of 4 labs: 50% if kind does not matter) of the money released in epochs 2 to 4, of all earnings, and of the targets first proved; and the share of runs where a strong lab was first to prove each hub. Where the tries went: the share of each kind's tries spent on hidden lemmas, and the targets left within reach (all they rest on proved) but unproved.

| Setup | Money | Later money to strong | Earnings to strong | Targets first proved by strong | Strong tries on lemmas | Weak tries on lemmas | Targets in reach, unproved | T-14 by strong | T-29 by strong | T-24 by strong | T-05 by strong |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Traditional | f 0.5, 4 epochs | 65% (64 to 65) | 98% (98 to 99) | 98% (97 to 98) | 86% (85 to 87) | 100% (99 to 100) | 10.4 (10.1 to 10.7) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) |
| Sharing only | f 0.5, 4 epochs | 32% (30 to 33) | 18% (16 to 20) | 16% (15 to 18) | 84% (82 to 85) | 57% (56 to 59) | 2.2 (1.9 to 2.4) | 84% (80 to 87) | 86% (82 to 91) | 86% (82 to 89) | 83% (79 to 86) |
| OSO α 0.2 | f 0.5, 4 epochs | 65% (65 to 66) | 86% (85 to 86) | 45% (44 to 47) | 56% (55 to 57) | 49% (49 to 50) | 3.3 (3.0 to 3.5) | 96% (93 to 98) | 99% (99 to 100) | 95% (93 to 97) | 88% (85 to 91) |
| Traditional | f 0, 4 epochs | 50% (50 to 50) | 99% (98 to 99) | 98% (98 to 99) | 94% (93 to 94) | 100% (100 to 100) | 8.2 (7.9 to 8.5) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) |
| Sharing only | f 0, 4 epochs | 50% (50 to 50) | 37% (35 to 39) | 27% (26 to 28) | 67% (65 to 68) | 45% (44 to 46) | 2.8 (2.6 to 3.0) | 95% (93 to 97) | 97% (96 to 99) | 94% (91 to 96) | 86% (82 to 89) |
| OSO α 0.2 | f 0, 4 epochs | 50% (50 to 50) | 81% (80 to 81) | 28% (26 to 29) | 67% (65 to 68) | 46% (45 to 47) | 3.2 (3.0 to 3.5) | 94% (91 to 96) | 94% (91 to 96) | 93% (91 to 96) | 88% (84 to 91) |
| Traditional | all at the start | 50% (50 to 50) | 99% (98 to 99) | 98% (98 to 99) | 93% (93 to 94) | 100% (100 to 100) | 8.3 (8.0 to 8.6) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) |
| Sharing only | all at the start | 50% (50 to 50) | 38% (36 to 40) | 28% (27 to 29) | 67% (66 to 68) | 45% (44 to 46) | 2.8 (2.6 to 3.0) | 97% (95 to 98) | 96% (94 to 98) | 94% (91 to 96) | 89% (86 to 92) |
| OSO α 0.2 | all at the start | 50% (50 to 50) | 81% (80 to 81) | 28% (27 to 29) | 67% (66 to 68) | 46% (45 to 46) | 3.0 (2.8 to 3.3) | 93% (91 to 96) | 95% (93 to 97) | 94% (92 to 96) | 90% (86 to 93) |
| Traditional | equal, each round | 50% (50 to 50) | 98% (98 to 99) | 98% (98 to 99) | 94% (93 to 94) | 100% (100 to 100) | 7.9 (7.6 to 8.2) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) |
| Sharing only | equal, each round | 50% (50 to 50) | 39% (37 to 41) | 27% (26 to 28) | 66% (65 to 67) | 44% (43 to 45) | 2.6 (2.3 to 2.8) | 94% (92 to 96) | 95% (93 to 97) | 95% (93 to 97) | 87% (83 to 90) |
| OSO α 0.2 | equal, each round | 50% (50 to 50) | 80% (80 to 81) | 26% (24 to 27) | 67% (66 to 68) | 45% (44 to 45) | 3.0 (2.8 to 3.2) | 93% (90 to 96) | 97% (95 to 99) | 95% (93 to 97) | 87% (83 to 90) |

## Hubs

Proved: share of runs where any lab proved it. Same lab: of the targets below it that were proved, the share proved first by the lab that proved the hub (a quarter if it does not matter). Flow-back: bounty money that reached the hub through targets above it, per run.

| Hub (targets below) | Setup | Money | Proved | Published | Same lab | Flow-back |
| --- | --- | --- | --- | --- | --- | --- |
| T-14 (6) | Traditional | f 0.5, 4 epochs | 86% (82 to 89) | 67% (62 to 71) | 93% (90 to 95) | 0 (0 to 0) |
| T-14 (6) | Sharing only | f 0.5, 4 epochs | 97% (95 to 98) | 97% (95 to 98) | 18% (16 to 21) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | f 0.5, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 25% (23 to 26) | 378 (370 to 385) |
| T-14 (6) | Traditional | f 0, 4 epochs | 45% (40 to 49) | 16% (12 to 19) | 85% (78 to 91) | 0 (0 to 0) |
| T-14 (6) | Sharing only | f 0, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 17% (15 to 18) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | f 0, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 16% (15 to 18) | 386 (379 to 393) |
| T-14 (6) | Traditional | all at the start | 45% (40 to 50) | 16% (12 to 19) | 81% (73 to 89) | 0 (0 to 0) |
| T-14 (6) | Sharing only | all at the start | 100% (100 to 100) | 100% (100 to 100) | 16% (15 to 18) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | all at the start | 100% (100 to 100) | 100% (100 to 100) | 17% (15 to 19) | 392 (385 to 398) |
| T-14 (6) | Traditional | equal, each round | 47% (42 to 51) | 19% (15 to 22) | 75% (67 to 83) | 0 (0 to 0) |
| T-14 (6) | Sharing only | equal, each round | 100% (100 to 100) | 100% (100 to 100) | 16% (14 to 18) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | equal, each round | 100% (100 to 100) | 100% (100 to 100) | 16% (15 to 18) | 392 (386 to 399) |
| T-29 (5) | Traditional | f 0.5, 4 epochs | 24% (20 to 28) | 7% (4 to 9) | 100% (100 to 100) | 0 (0 to 0) |
| T-29 (5) | Sharing only | f 0.5, 4 epochs | 62% (57 to 67) | 62% (57 to 67) | 19% (15 to 23) | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | f 0.5, 4 epochs | 99% (98 to 100) | 99% (98 to 100) | 32% (29 to 35) | 4704 (4446 to 4962) |
| T-29 (5) | Traditional | f 0, 4 epochs | 2% (0 to 3) | 0% (0 to 1) | 100% | 0 (0 to 0) |
| T-29 (5) | Sharing only | f 0, 4 epochs | 96% (93 to 98) | 96% (93 to 98) | 21% (19 to 24) | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | f 0, 4 epochs | 97% (95 to 99) | 97% (95 to 99) | 22% (19 to 25) | 4224 (3950 to 4499) |
| T-29 (5) | Traditional | all at the start | 3% (1 to 4) | 1% (0 to 1) | 100% (100 to 100) | 0 (0 to 0) |
| T-29 (5) | Sharing only | all at the start | 95% (93 to 97) | 95% (93 to 97) | 23% (20 to 26) | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | all at the start | 95% (93 to 97) | 95% (93 to 97) | 25% (22 to 28) | 4201 (3932 to 4469) |
| T-29 (5) | Traditional | equal, each round | 2% (0 to 3) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | Sharing only | equal, each round | 95% (93 to 97) | 95% (93 to 97) | 26% (23 to 29) | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | equal, each round | 95% (92 to 97) | 95% (92 to 97) | 19% (16 to 22) | 4175 (3908 to 4441) |
| T-24 (7) | Traditional | f 0.5, 4 epochs | 100% (100 to 100) | 94% (92 to 96) | 88% (85 to 91) | 0 (0 to 0) |
| T-24 (7) | Sharing only | f 0.5, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 15% (12 to 17) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | f 0.5, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 25% (23 to 27) | 559 (540 to 577) |
| T-24 (7) | Traditional | f 0, 4 epochs | 98% (96 to 99) | 64% (60 to 69) | 73% (68 to 79) | 0 (0 to 0) |
| T-24 (7) | Sharing only | f 0, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 18% (16 to 20) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | f 0, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 17% (15 to 19) | 542 (523 to 561) |
| T-24 (7) | Traditional | all at the start | 98% (97 to 99) | 68% (64 to 73) | 70% (65 to 76) | 0 (0 to 0) |
| T-24 (7) | Sharing only | all at the start | 100% (100 to 100) | 100% (100 to 100) | 17% (16 to 19) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | all at the start | 100% (100 to 100) | 100% (100 to 100) | 17% (15 to 19) | 535 (517 to 554) |
| T-24 (7) | Traditional | equal, each round | 97% (95 to 99) | 70% (65 to 75) | 72% (67 to 77) | 0 (0 to 0) |
| T-24 (7) | Sharing only | equal, each round | 100% (100 to 100) | 100% (100 to 100) | 15% (13 to 17) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | equal, each round | 100% (100 to 100) | 100% (100 to 100) | 14% (13 to 16) | 539 (520 to 557) |
| T-05 (10) | Traditional | f 0.5, 4 epochs | 100% (100 to 100) | 87% (83 to 90) | 71% (66 to 75) | 0 (0 to 0) |
| T-05 (10) | Sharing only | f 0.5, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 15% (13 to 17) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | f 0.5, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 25% (23 to 26) | 157 (155 to 159) |
| T-05 (10) | Traditional | f 0, 4 epochs | 100% (100 to 100) | 39% (34 to 44) | 63% (56 to 69) | 0 (0 to 0) |
| T-05 (10) | Sharing only | f 0, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 17% (15 to 18) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | f 0, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 17% (15 to 18) | 160 (158 to 161) |
| T-05 (10) | Traditional | all at the start | 100% (100 to 100) | 40% (35 to 45) | 64% (58 to 70) | 0 (0 to 0) |
| T-05 (10) | Sharing only | all at the start | 100% (100 to 100) | 100% (100 to 100) | 18% (16 to 19) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | all at the start | 100% (100 to 100) | 100% (100 to 100) | 17% (16 to 18) | 161 (159 to 163) |
| T-05 (10) | Traditional | equal, each round | 100% (100 to 100) | 43% (38 to 48) | 61% (55 to 67) | 0 (0 to 0) |
| T-05 (10) | Sharing only | equal, each round | 100% (100 to 100) | 100% (100 to 100) | 17% (15 to 18) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | equal, each round | 100% (100 to 100) | 100% (100 to 100) | 18% (16 to 19) | 161 (159 to 162) |

## Does money move to hub authors?

The hub author's share of the money released after the hub was published (a quarter is an equal split), and of all earnings. Only runs where the hub was published.

| Hub | Setup | Money share after it, f 0.5 | Earnings share, f 0.5 | Money share after it, f 0 in 4 epochs |
| --- | --- | --- | --- | --- |
| T-14 | Traditional | 62% (61 to 63) | 93% (92 to 95) | 25% |
| T-14 | Sharing only | 23% (21 to 25) | 17% (15 to 20) | 25% (25 to 25) |
| T-14 | OSO α 0.2 | 33% (33 to 34) | 42% (41 to 43) | 25% (25 to 25) |
| T-29 | Traditional | 63% | 98% (97 to 99) | – |
| T-29 | Sharing only | 25% (21 to 28) | 19% (16 to 22) | 25% (25 to 25) |
| T-29 | OSO α 0.2 | 35% (34 to 35) | 46% (45 to 47) | 25% (25 to 25) |
| T-24 | Traditional | 62% (62 to 62) | 93% (92 to 94) | 25% (25 to 25) |
| T-24 | Sharing only | 20% (19 to 22) | 15% (13 to 17) | 25% (25 to 25) |
| T-24 | OSO α 0.2 | 33% (33 to 34) | 42% (41 to 43) | 25% (25 to 25) |
| T-05 | Traditional | 61% (60 to 62) | 91% (89 to 93) | 25% (25 to 25) |
| T-05 | Sharing only | 19% (18 to 20) | 15% (13 to 17) | 25% (25 to 25) |
| T-05 | OSO α 0.2 | 32% (31 to 32) | 39% (38 to 41) | 25% (25 to 25) |

Richest lab's share of all money: Traditional 41% (41 to 42); Sharing only 44% (44 to 45); OSO α 0.2 34% (33 to 34) (f 0.5, 4 epochs).

Command: `node scripts/sim-nt3.ts --seeds 400 --eta 0.6 --x 10694 --labs 2s2w --gap 0.1 --race skill`.

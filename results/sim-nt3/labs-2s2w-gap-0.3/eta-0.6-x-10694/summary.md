# The nt3 tree in the simulation (η 0.6)

142 results, 23 targets; 2 strong and 2 weak labs (a weak lab's chance on results that are not posted targets is × 0.3); 40 rounds; money 10694 (one pass: the expected attempts to prove each result once); success p = 0.5 · 0.6^(level − 1); no knowledge reward, m 0, bounty 4 · 2^(depth − 1). A lab spends at most 134 a round (twice the even rate), the rest carried over. 400 runs per row; ranges are 95% (Student t).

Money: **f 0.5, 4 epochs** follows earnings; **f 0, 4 epochs** is its clean control (the same 4 releases, split equally); **all at the start** is how the Lean fixed-budget runs work; **equal, each round** is kept for reference.

## Targets proved (of 23)

| Setup | f 0.5, 4 epochs | f 0, 4 epochs | all at the start | equal, each round |
| --- | --- | --- | --- | --- |
| Traditional | 6.7 (6.4 to 7.0) | 3.3 (3.1 to 3.5) | 3.3 (3.1 to 3.5) | 3.4 (3.2 to 3.6) |
| Sharing only | 19.7 (19.5 to 19.9) | 20.4 (20.2 to 20.6) | 20.3 (20.0 to 20.5) | 20.2 (20.0 to 20.4) |
| OSO α 0.2 | 19.4 (19.1 to 19.7) | 19.3 (19.0 to 19.6) | 19.3 (19.0 to 19.6) | 19.4 (19.1 to 19.7) |

## Gaps in targets proved

| Gap | f 0.5, 4 epochs | f 0, 4 epochs | all at the start | equal, each round |
| --- | --- | --- | --- | --- |
| Sharing − traditional | +12.9 (12.6 to 13.3) | +17.1 (16.8 to 17.4) | +17.0 (16.7 to 17.3) | +16.8 (16.5 to 17.1) |
| OSO − sharing | -0.2 (-0.6 to 0.1) | -1.1 (-1.4 to -0.7) | -1.0 (-1.3 to -0.6) | -0.8 (-1.2 to -0.4) |
| OSO − traditional | +12.7 (12.3 to 13.1) | +16.0 (15.7 to 16.4) | +16.0 (15.7 to 16.4) | +16.0 (15.7 to 16.4) |

## Strong and weak labs

The strong labs' share (they are 2 of 4 labs: 50% if kind does not matter) of the money released in epochs 2 to 4, of all earnings, and of the targets first proved; and the share of runs where a strong lab was first to prove each hub. Where the tries went: the share of each kind's tries spent on hidden lemmas, and the targets left within reach (all they rest on proved) but unproved.

| Setup | Money | Later money to strong | Earnings to strong | Targets first proved by strong | Strong tries on lemmas | Weak tries on lemmas | Targets in reach, unproved | T-14 by strong | T-29 by strong | T-24 by strong | T-05 by strong |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Traditional | f 0.5, 4 epochs | 64% (64 to 65) | 98% (97 to 99) | 98% (97 to 99) | 86% (85 to 86) | 100% (100 to 100) | 10.2 (9.9 to 10.6) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) | 100% (99 to 100) |
| Sharing only | f 0.5, 4 epochs | 38% (36 to 39) | 31% (29 to 34) | 29% (27 to 31) | 67% (66 to 68) | 51% (50 to 52) | 2.9 (2.6 to 3.1) | 72% (68 to 76) | 76% (72 to 81) | 69% (64 to 73) | 76% (71 to 80) |
| OSO α 0.2 | f 0.5, 4 epochs | 60% (60 to 61) | 75% (74 to 75) | 54% (53 to 56) | 51% (50 to 52) | 55% (54 to 56) | 3.5 (3.2 to 3.8) | 86% (82 to 89) | 86% (82 to 89) | 79% (75 to 83) | 76% (72 to 80) |
| Traditional | f 0, 4 epochs | 50% (50 to 50) | 99% (98 to 99) | 98% (98 to 99) | 94% (93 to 94) | 100% (100 to 100) | 8.2 (7.9 to 8.6) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) | 99% (98 to 100) |
| Sharing only | f 0, 4 epochs | 50% (50 to 50) | 47% (45 to 49) | 39% (38 to 40) | 58% (57 to 60) | 48% (47 to 49) | 2.5 (2.3 to 2.7) | 84% (80 to 87) | 86% (83 to 90) | 82% (78 to 85) | 77% (73 to 81) |
| OSO α 0.2 | f 0, 4 epochs | 50% (50 to 50) | 70% (70 to 71) | 44% (43 to 45) | 57% (56 to 58) | 52% (51 to 53) | 3.6 (3.3 to 3.9) | 81% (77 to 84) | 78% (74 to 83) | 80% (76 to 84) | 76% (72 to 80) |
| Traditional | all at the start | 50% (50 to 50) | 99% (99 to 99) | 99% (98 to 99) | 94% (93 to 94) | 100% (100 to 100) | 8.3 (7.9 to 8.6) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) | 99% (99 to 100) |
| Sharing only | all at the start | 50% (50 to 50) | 45% (43 to 46) | 39% (38 to 40) | 59% (58 to 60) | 48% (47 to 49) | 2.6 (2.4 to 2.8) | 80% (76 to 84) | 85% (81 to 88) | 81% (77 to 85) | 76% (72 to 80) |
| OSO α 0.2 | all at the start | 50% (50 to 50) | 70% (70 to 71) | 44% (42 to 45) | 57% (56 to 58) | 52% (51 to 53) | 3.6 (3.3 to 3.9) | 83% (79 to 86) | 80% (76 to 84) | 79% (75 to 83) | 76% (71 to 80) |
| Traditional | equal, each round | 50% (50 to 50) | 99% (98 to 99) | 99% (98 to 99) | 94% (93 to 94) | 100% (100 to 100) | 8.1 (7.8 to 8.4) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) | 99% (98 to 100) |
| Sharing only | equal, each round | 50% (50 to 50) | 44% (41 to 46) | 38% (37 to 39) | 58% (57 to 60) | 47% (46 to 48) | 2.6 (2.4 to 2.8) | 84% (81 to 88) | 87% (84 to 90) | 79% (75 to 83) | 78% (73 to 82) |
| OSO α 0.2 | equal, each round | 50% (50 to 50) | 69% (68 to 70) | 44% (43 to 45) | 56% (55 to 57) | 51% (50 to 52) | 3.6 (3.3 to 3.9) | 73% (69 to 78) | 82% (78 to 86) | 75% (71 to 79) | 81% (77 to 85) |

## Hubs

Proved: share of runs where any lab proved it. Same lab: of the targets below it that were proved, the share proved first by the lab that proved the hub (a quarter if it does not matter). Flow-back: bounty money that reached the hub through targets above it, per run.

| Hub (targets below) | Setup | Money | Proved | Published | Same lab | Flow-back |
| --- | --- | --- | --- | --- | --- | --- |
| T-14 (6) | Traditional | f 0.5, 4 epochs | 87% (84 to 91) | 67% (63 to 72) | 91% (88 to 94) | 0 (0 to 0) |
| T-14 (6) | Sharing only | f 0.5, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 28% (25 to 30) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | f 0.5, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 29% (27 to 31) | 375 (368 to 383) |
| T-14 (6) | Traditional | f 0, 4 epochs | 47% (42 to 52) | 17% (13 to 21) | 83% (76 to 90) | 0 (0 to 0) |
| T-14 (6) | Sharing only | f 0, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 21% (20 to 23) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | f 0, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 23% (21 to 25) | 373 (365 to 380) |
| T-14 (6) | Traditional | all at the start | 50% (45 to 55) | 18% (14 to 21) | 81% (73 to 89) | 0 (0 to 0) |
| T-14 (6) | Sharing only | all at the start | 100% (100 to 100) | 100% (100 to 100) | 22% (20 to 24) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | all at the start | 100% (100 to 100) | 100% (100 to 100) | 23% (21 to 25) | 372 (364 to 379) |
| T-14 (6) | Traditional | equal, each round | 47% (42 to 52) | 19% (15 to 23) | 86% (80 to 92) | 0 (0 to 0) |
| T-14 (6) | Sharing only | equal, each round | 100% (100 to 100) | 100% (100 to 100) | 20% (18 to 22) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | equal, each round | 100% (100 to 100) | 100% (100 to 100) | 24% (22 to 25) | 372 (364 to 380) |
| T-29 (5) | Traditional | f 0.5, 4 epochs | 24% (20 to 28) | 7% (4 to 9) | 98% (92 to 100) | 0 (0 to 0) |
| T-29 (5) | Sharing only | f 0.5, 4 epochs | 91% (88 to 93) | 91% (88 to 93) | 27% (24 to 31) | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | f 0.5, 4 epochs | 99% (98 to 100) | 99% (98 to 100) | 33% (30 to 36) | 4965 (4715 to 5214) |
| T-29 (5) | Traditional | f 0, 4 epochs | 2% (1 to 4) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | Sharing only | f 0, 4 epochs | 98% (96 to 99) | 98% (96 to 99) | 26% (23 to 29) | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | f 0, 4 epochs | 99% (98 to 100) | 99% (98 to 100) | 24% (22 to 27) | 4781 (4513 to 5049) |
| T-29 (5) | Traditional | all at the start | 2% (1 to 3) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | Sharing only | all at the start | 98% (96 to 99) | 98% (96 to 99) | 22% (19 to 25) | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | all at the start | 99% (98 to 100) | 99% (98 to 100) | 26% (23 to 28) | 4880 (4618 to 5143) |
| T-29 (5) | Traditional | equal, each round | 2% (1 to 3) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | Sharing only | equal, each round | 96% (94 to 98) | 96% (94 to 98) | 26% (23 to 29) | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | equal, each round | 99% (98 to 100) | 99% (98 to 100) | 26% (23 to 28) | 4943 (4683 to 5203) |
| T-24 (7) | Traditional | f 0.5, 4 epochs | 100% (99 to 100) | 93% (90 to 96) | 87% (84 to 90) | 0 (0 to 0) |
| T-24 (7) | Sharing only | f 0.5, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 26% (23 to 29) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | f 0.5, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 28% (26 to 30) | 570 (552 to 589) |
| T-24 (7) | Traditional | f 0, 4 epochs | 98% (97 to 100) | 63% (58 to 67) | 72% (67 to 77) | 0 (0 to 0) |
| T-24 (7) | Sharing only | f 0, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 23% (21 to 25) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | f 0, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 23% (21 to 25) | 561 (541 to 581) |
| T-24 (7) | Traditional | all at the start | 97% (95 to 98) | 65% (61 to 70) | 75% (70 to 80) | 0 (0 to 0) |
| T-24 (7) | Sharing only | all at the start | 100% (100 to 100) | 100% (100 to 100) | 21% (19 to 23) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | all at the start | 100% (100 to 100) | 100% (100 to 100) | 23% (21 to 25) | 561 (540 to 581) |
| T-24 (7) | Traditional | equal, each round | 99% (97 to 100) | 66% (61 to 71) | 71% (66 to 76) | 0 (0 to 0) |
| T-24 (7) | Sharing only | equal, each round | 100% (100 to 100) | 100% (100 to 100) | 23% (21 to 25) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | equal, each round | 100% (100 to 100) | 100% (100 to 100) | 22% (20 to 24) | 572 (552 to 592) |
| T-05 (10) | Traditional | f 0.5, 4 epochs | 100% (100 to 100) | 84% (80 to 87) | 71% (67 to 75) | 0 (0 to 0) |
| T-05 (10) | Sharing only | f 0.5, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 20% (18 to 22) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | f 0.5, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 28% (26 to 29) | 152 (150 to 155) |
| T-05 (10) | Traditional | f 0, 4 epochs | 100% (100 to 100) | 42% (37 to 47) | 60% (53 to 66) | 0 (0 to 0) |
| T-05 (10) | Sharing only | f 0, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 23% (22 to 25) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | f 0, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 25% (24 to 27) | 153 (151 to 155) |
| T-05 (10) | Traditional | all at the start | 100% (99 to 100) | 46% (41 to 51) | 73% (67 to 78) | 0 (0 to 0) |
| T-05 (10) | Sharing only | all at the start | 100% (100 to 100) | 100% (100 to 100) | 22% (21 to 24) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | all at the start | 100% (100 to 100) | 100% (100 to 100) | 24% (22 to 25) | 152 (150 to 155) |
| T-05 (10) | Traditional | equal, each round | 100% (100 to 100) | 43% (38 to 48) | 58% (51 to 64) | 0 (0 to 0) |
| T-05 (10) | Sharing only | equal, each round | 100% (100 to 100) | 100% (100 to 100) | 22% (20 to 23) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | equal, each round | 100% (100 to 100) | 100% (100 to 100) | 24% (23 to 26) | 152 (150 to 154) |

## Does money move to hub authors?

The hub author's share of the money released after the hub was published (a quarter is an equal split), and of all earnings. Only runs where the hub was published.

| Hub | Setup | Money share after it, f 0.5 | Earnings share, f 0.5 | Money share after it, f 0 in 4 epochs |
| --- | --- | --- | --- | --- |
| T-14 | Traditional | 61% (60 to 63) | 92% (89 to 94) | 25% (25 to 25) |
| T-14 | Sharing only | 27% (26 to 29) | 28% (25 to 31) | 25% (25 to 25) |
| T-14 | OSO α 0.2 | 30% (30 to 31) | 36% (34 to 37) | 25% (25 to 25) |
| T-29 | Traditional | 63% | 94% (90 to 99) | – |
| T-29 | Sharing only | 27% (25 to 29) | 27% (24 to 29) | 25% (25 to 25) |
| T-29 | OSO α 0.2 | 31% (30 to 32) | 39% (38 to 40) | 25% (25 to 25) |
| T-24 | Traditional | 62% (62 to 62) | 93% (91 to 94) | 25% (25 to 25) |
| T-24 | Sharing only | 26% (24 to 27) | 24% (22 to 27) | 25% (25 to 25) |
| T-24 | OSO α 0.2 | 29% (28 to 29) | 33% (32 to 35) | 25% (25 to 25) |
| T-05 | Traditional | 61% (60 to 62) | 92% (90 to 93) | 25% (25 to 25) |
| T-05 | Sharing only | 22% (21 to 24) | 20% (18 to 23) | 25% (25 to 25) |
| T-05 | OSO α 0.2 | 28% (27 to 28) | 31% (30 to 32) | 25% (25 to 25) |

Richest lab's share of all money: Traditional 41% (40 to 41); Sharing only 43% (43 to 44); OSO α 0.2 32% (31 to 32) (f 0.5, 4 epochs).

Command: `node scripts/sim-nt3.ts --seeds 400 --eta 0.6 --x 10694 --labs 2s2w --gap 0.3`.

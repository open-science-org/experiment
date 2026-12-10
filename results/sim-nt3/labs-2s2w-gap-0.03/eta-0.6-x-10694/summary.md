# The nt3 tree in the simulation (η 0.6)

142 results, 23 targets; 2 strong and 2 weak labs (a weak lab's chance on results that are not posted targets is × 0.03); 40 rounds; money 10694 (one pass: the expected attempts to prove each result once); success p = 0.5 · 0.6^(level − 1); no knowledge reward, m 0, bounty 4 · 2^(depth − 1). A lab spends at most 134 a round (twice the even rate), the rest carried over. 400 runs per row; ranges are 95% (Student t).

Money: **f 0.5, 4 epochs** follows earnings; **f 0, 4 epochs** is its clean control (the same 4 releases, split equally); **all at the start** is how the Lean fixed-budget runs work; **equal, each round** is kept for reference.

## Targets proved (of 23)

| Setup | f 0.5, 4 epochs | f 0, 4 epochs | all at the start | equal, each round |
| --- | --- | --- | --- | --- |
| Traditional | 6.7 (6.4 to 7.0) | 3.2 (3.0 to 3.4) | 3.1 (3.0 to 3.3) | 3.2 (3.1 to 3.4) |
| Sharing only | 17.3 (17.0 to 17.6) | 19.8 (19.5 to 20.0) | 19.8 (19.5 to 20.0) | 20.0 (19.8 to 20.2) |
| OSO α 0.2 | 19.1 (18.9 to 19.4) | 18.9 (18.7 to 19.2) | 19.1 (18.8 to 19.3) | 18.9 (18.6 to 19.2) |

## Gaps in targets proved

| Gap | f 0.5, 4 epochs | f 0, 4 epochs | all at the start | equal, each round |
| --- | --- | --- | --- | --- |
| Sharing − traditional | +10.6 (10.2 to 11.0) | +16.5 (16.3 to 16.8) | +16.6 (16.3 to 16.9) | +16.7 (16.5 to 17.0) |
| OSO − sharing | +1.8 (1.4 to 2.2) | -0.8 (-1.2 to -0.5) | -0.7 (-1.0 to -0.4) | -1.1 (-1.4 to -0.7) |
| OSO − traditional | +12.4 (12.0 to 12.8) | +15.7 (15.4 to 16.0) | +15.9 (15.6 to 16.2) | +15.7 (15.4 to 16.0) |

## Strong and weak labs

The strong labs' share (they are 2 of 4 labs: 50% if kind does not matter) of the money released in epochs 2 to 4, of all earnings, and of the targets first proved; and the share of runs where a strong lab was first to prove each hub. Where the tries went: the share of each kind's tries spent on hidden lemmas, and the targets left within reach (all they rest on proved) but unproved.

| Setup | Money | Later money to strong | Earnings to strong | Targets first proved by strong | Strong tries on lemmas | Weak tries on lemmas | Targets in reach, unproved | T-14 by strong | T-29 by strong | T-24 by strong | T-05 by strong |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Traditional | f 0.5, 4 epochs | 64% (64 to 65) | 99% (99 to 99) | 99% (98 to 99) | 86% (85 to 86) | 100% (100 to 100) | 10.6 (10.3 to 10.9) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) |
| Sharing only | f 0.5, 4 epochs | 33% (32 to 34) | 19% (17 to 21) | 18% (17 to 20) | 84% (83 to 85) | 64% (62 to 65) | 2.2 (1.9 to 2.4) | 95% (93 to 97) | 96% (93 to 99) | 94% (92 to 97) | 96% (93 to 98) |
| OSO α 0.2 | f 0.5, 4 epochs | 67% (67 to 67) | 89% (88 to 89) | 49% (48 to 50) | 57% (56 to 58) | 53% (53 to 54) | 3.8 (3.6 to 4.1) | 99% (98 to 100) | 99% (99 to 100) | 99% (98 to 100) | 99% (97 to 100) |
| Traditional | f 0, 4 epochs | 50% (50 to 50) | 99% (99 to 100) | 99% (99 to 100) | 93% (93 to 94) | 100% (100 to 100) | 8.1 (7.8 to 8.4) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) |
| Sharing only | f 0, 4 epochs | 50% (50 to 50) | 39% (37 to 41) | 29% (28 to 30) | 68% (67 to 70) | 48% (47 to 49) | 2.9 (2.7 to 3.1) | 98% (97 to 100) | 99% (99 to 100) | 97% (95 to 98) | 98% (97 to 100) |
| OSO α 0.2 | f 0, 4 epochs | 50% (50 to 50) | 83% (83 to 84) | 29% (27 to 30) | 69% (68 to 70) | 50% (49 to 51) | 3.8 (3.5 to 4.0) | 98% (97 to 100) | 98% (97 to 100) | 99% (97 to 100) | 99% (97 to 100) |
| Traditional | all at the start | 50% (50 to 50) | 99% (99 to 100) | 99% (99 to 100) | 94% (93 to 94) | 100% (100 to 100) | 7.9 (7.6 to 8.2) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) |
| Sharing only | all at the start | 50% (50 to 50) | 38% (36 to 40) | 28% (27 to 29) | 69% (68 to 70) | 48% (47 to 49) | 2.9 (2.6 to 3.1) | 99% (98 to 100) | 99% (98 to 100) | 97% (96 to 99) | 98% (97 to 99) |
| OSO α 0.2 | all at the start | 50% (50 to 50) | 84% (83 to 84) | 30% (29 to 31) | 69% (67 to 70) | 50% (49 to 50) | 3.5 (3.3 to 3.8) | 99% (98 to 100) | 99% (99 to 100) | 99% (98 to 100) | 99% (97 to 100) |
| Traditional | equal, each round | 50% (50 to 50) | 99% (99 to 100) | 99% (99 to 99) | 94% (93 to 94) | 100% (100 to 100) | 8.0 (7.7 to 8.4) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) |
| Sharing only | equal, each round | 50% (50 to 50) | 37% (35 to 39) | 27% (26 to 28) | 69% (68 to 70) | 47% (46 to 48) | 2.6 (2.4 to 2.8) | 99% (97 to 100) | 98% (97 to 100) | 99% (98 to 100) | 99% (97 to 100) |
| OSO α 0.2 | equal, each round | 50% (50 to 50) | 83% (82 to 83) | 28% (27 to 29) | 70% (68 to 71) | 50% (50 to 51) | 3.7 (3.5 to 4.0) | 98% (97 to 99) | 98% (97 to 100) | 98% (96 to 99) | 98% (96 to 99) |

## Hubs

Proved: share of runs where any lab proved it. Same lab: of the targets below it that were proved, the share proved first by the lab that proved the hub (a quarter if it does not matter). Flow-back: bounty money that reached the hub through targets above it, per run.

| Hub (targets below) | Setup | Money | Proved | Published | Same lab | Flow-back |
| --- | --- | --- | --- | --- | --- | --- |
| T-14 (6) | Traditional | f 0.5, 4 epochs | 89% (85 to 92) | 67% (63 to 72) | 92% (89 to 95) | 0 (0 to 0) |
| T-14 (6) | Sharing only | f 0.5, 4 epochs | 91% (88 to 94) | 91% (88 to 94) | 16% (13 to 18) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | f 0.5, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 29% (27 to 32) | 368 (361 to 376) |
| T-14 (6) | Traditional | f 0, 4 epochs | 48% (43 to 52) | 16% (12 to 19) | 84% (77 to 92) | 0 (0 to 0) |
| T-14 (6) | Sharing only | f 0, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 16% (14 to 17) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | f 0, 4 epochs | 100% (99 to 100) | 100% (99 to 100) | 15% (14 to 17) | 367 (358 to 376) |
| T-14 (6) | Traditional | all at the start | 39% (34 to 44) | 12% (9 to 15) | 83% (75 to 91) | 0 (0 to 0) |
| T-14 (6) | Sharing only | all at the start | 100% (100 to 100) | 100% (100 to 100) | 16% (14 to 17) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | all at the start | 100% (99 to 100) | 100% (99 to 100) | 16% (14 to 17) | 377 (369 to 385) |
| T-14 (6) | Traditional | equal, each round | 44% (39 to 49) | 14% (11 to 17) | 80% (71 to 88) | 0 (0 to 0) |
| T-14 (6) | Sharing only | equal, each round | 100% (100 to 100) | 100% (100 to 100) | 17% (15 to 18) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | equal, each round | 100% (99 to 100) | 100% (99 to 100) | 15% (13 to 17) | 375 (367 to 383) |
| T-29 (5) | Traditional | f 0.5, 4 epochs | 27% (23 to 31) | 6% (4 to 9) | 100% (100 to 100) | 0 (0 to 0) |
| T-29 (5) | Sharing only | f 0.5, 4 epochs | 48% (43 to 53) | 48% (43 to 53) | 23% (18 to 28) | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | f 0.5, 4 epochs | 99% (98 to 100) | 99% (98 to 100) | 39% (35 to 42) | 4361 (4111 to 4612) |
| T-29 (5) | Traditional | f 0, 4 epochs | 1% (0 to 2) | 0% (0 to 1) | 100% | 0 (0 to 0) |
| T-29 (5) | Sharing only | f 0, 4 epochs | 93% (91 to 96) | 93% (91 to 96) | 24% (21 to 27) | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | f 0, 4 epochs | 95% (92 to 97) | 95% (92 to 97) | 24% (21 to 27) | 3813 (3547 to 4079) |
| T-29 (5) | Traditional | all at the start | 1% (0 to 2) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | Sharing only | all at the start | 92% (90 to 95) | 92% (90 to 95) | 24% (21 to 27) | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | all at the start | 93% (90 to 95) | 93% (90 to 95) | 26% (22 to 29) | 3833 (3559 to 4106) |
| T-29 (5) | Traditional | equal, each round | 2% (0 to 3) | 0% (0 to 1) | 100% | 0 (0 to 0) |
| T-29 (5) | Sharing only | equal, each round | 92% (89 to 94) | 92% (89 to 94) | 24% (21 to 27) | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | equal, each round | 93% (90 to 96) | 93% (90 to 96) | 25% (22 to 29) | 3584 (3313 to 3855) |
| T-24 (7) | Traditional | f 0.5, 4 epochs | 100% (100 to 100) | 95% (93 to 97) | 92% (89 to 94) | 0 (0 to 0) |
| T-24 (7) | Sharing only | f 0.5, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 15% (12 to 17) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | f 0.5, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 29% (27 to 31) | 531 (513 to 549) |
| T-24 (7) | Traditional | f 0, 4 epochs | 97% (95 to 98) | 62% (57 to 67) | 75% (70 to 81) | 0 (0 to 0) |
| T-24 (7) | Sharing only | f 0, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 17% (16 to 19) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | f 0, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 17% (15 to 19) | 508 (489 to 527) |
| T-24 (7) | Traditional | all at the start | 97% (96 to 99) | 62% (57 to 67) | 73% (67 to 78) | 0 (0 to 0) |
| T-24 (7) | Sharing only | all at the start | 100% (100 to 100) | 100% (100 to 100) | 16% (15 to 18) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | all at the start | 100% (100 to 100) | 100% (100 to 100) | 19% (17 to 21) | 504 (484 to 523) |
| T-24 (7) | Traditional | equal, each round | 97% (96 to 99) | 67% (62 to 72) | 71% (65 to 76) | 0 (0 to 0) |
| T-24 (7) | Sharing only | equal, each round | 100% (100 to 100) | 100% (100 to 100) | 15% (13 to 17) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | equal, each round | 100% (100 to 100) | 100% (100 to 100) | 17% (15 to 19) | 491 (472 to 510) |
| T-05 (10) | Traditional | f 0.5, 4 epochs | 100% (100 to 100) | 85% (82 to 89) | 71% (67 to 75) | 0 (0 to 0) |
| T-05 (10) | Sharing only | f 0.5, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 12% (10 to 13) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | f 0.5, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 25% (23 to 26) | 154 (152 to 156) |
| T-05 (10) | Traditional | f 0, 4 epochs | 100% (99 to 100) | 40% (35 to 45) | 58% (52 to 65) | 0 (0 to 0) |
| T-05 (10) | Sharing only | f 0, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 14% (13 to 16) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | f 0, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 14% (13 to 15) | 154 (152 to 156) |
| T-05 (10) | Traditional | all at the start | 100% (100 to 100) | 39% (34 to 44) | 54% (47 to 62) | 0 (0 to 0) |
| T-05 (10) | Sharing only | all at the start | 100% (100 to 100) | 100% (100 to 100) | 15% (14 to 16) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | all at the start | 100% (100 to 100) | 100% (100 to 100) | 14% (13 to 16) | 156 (154 to 158) |
| T-05 (10) | Traditional | equal, each round | 100% (99 to 100) | 45% (40 to 50) | 62% (56 to 68) | 0 (0 to 0) |
| T-05 (10) | Sharing only | equal, each round | 100% (100 to 100) | 100% (100 to 100) | 13% (12 to 15) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | equal, each round | 100% (100 to 100) | 100% (100 to 100) | 15% (14 to 17) | 155 (153 to 158) |

## Does money move to hub authors?

The hub author's share of the money released after the hub was published (a quarter is an equal split), and of all earnings. Only runs where the hub was published.

| Hub | Setup | Money share after it, f 0.5 | Earnings share, f 0.5 | Money share after it, f 0 in 4 epochs |
| --- | --- | --- | --- | --- |
| T-14 | Traditional | 61% (60 to 62) | 94% (93 to 96) | 25% (25 to 25) |
| T-14 | Sharing only | 22% (20 to 24) | 15% (13 to 17) | 25% (25 to 25) |
| T-14 | OSO α 0.2 | 35% (34 to 36) | 46% (45 to 47) | 25% (25 to 25) |
| T-29 | Traditional | – | 97% (95 to 99) | – |
| T-29 | Sharing only | 30% (26 to 34) | 21% (17 to 24) | 25% (25 to 25) |
| T-29 | OSO α 0.2 | 36% (35 to 37) | 48% (47 to 49) | 25% (25 to 25) |
| T-24 | Traditional | 61% (61 to 62) | 93% (92 to 95) | 25% (25 to 25) |
| T-24 | Sharing only | 20% (19 to 21) | 14% (12 to 16) | 25% (25 to 25) |
| T-24 | OSO α 0.2 | 35% (34 to 35) | 45% (44 to 46) | 25% (25 to 25) |
| T-05 | Traditional | 61% (60 to 62) | 92% (91 to 94) | 25% (25 to 25) |
| T-05 | Sharing only | 18% (17 to 20) | 13% (11 to 15) | 25% (25 to 25) |
| T-05 | OSO α 0.2 | 34% (33 to 34) | 44% (43 to 45) | 25% (25 to 25) |

Richest lab's share of all money: Traditional 41% (40 to 41); Sharing only 43% (43 to 44); OSO α 0.2 34% (34 to 35) (f 0.5, 4 epochs).

Command: `node scripts/sim-nt3.ts --seeds 400 --eta 0.6 --x 10694 --labs 2s2w --gap 0.03`.

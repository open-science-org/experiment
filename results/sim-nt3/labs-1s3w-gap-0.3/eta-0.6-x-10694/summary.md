# The nt3 tree in the simulation (η 0.6)

142 results, 23 targets; 1 strong and 3 weak labs (a weak lab's chance on results that are not posted targets is × 0.3); 40 rounds; money 10694 (one pass: the expected attempts to prove each result once); success p = 0.5 · 0.6^(level − 1); no knowledge reward, m 0, bounty 4 · 2^(depth − 1). A lab spends at most 134 a round (twice the even rate), the rest carried over. 400 runs per row; ranges are 95% (Student t).

Money: **f 0.5, 4 epochs** follows earnings; **f 0, 4 epochs** is its clean control (the same 4 releases, split equally); **all at the start** is how the Lean fixed-budget runs work; **equal, each round** is kept for reference.

## Targets proved (of 23)

| Setup | f 0.5, 4 epochs | f 0, 4 epochs | all at the start | equal, each round |
| --- | --- | --- | --- | --- |
| Traditional | 6.2 (5.9 to 6.5) | 2.2 (2.1 to 2.4) | 2.1 (2.0 to 2.2) | 2.2 (2.1 to 2.3) |
| Sharing only | 17.0 (16.7 to 17.3) | 17.9 (17.7 to 18.2) | 18.1 (17.9 to 18.3) | 18.3 (18.1 to 18.5) |
| OSO α 0.2 | 16.2 (15.8 to 16.5) | 15.2 (14.8 to 15.5) | 15.3 (14.9 to 15.6) | 15.5 (15.2 to 15.9) |

## Gaps in targets proved

| Gap | f 0.5, 4 epochs | f 0, 4 epochs | all at the start | equal, each round |
| --- | --- | --- | --- | --- |
| Sharing − traditional | +10.8 (10.4 to 11.2) | +15.7 (15.5 to 16.0) | +16.0 (15.7 to 16.3) | +16.1 (15.8 to 16.3) |
| OSO − sharing | -0.8 (-1.3 to -0.4) | -2.8 (-3.2 to -2.4) | -2.8 (-3.3 to -2.4) | -2.8 (-3.2 to -2.4) |
| OSO − traditional | +10.0 (9.6 to 10.4) | +12.9 (12.6 to 13.3) | +13.2 (12.8 to 13.5) | +13.3 (12.9 to 13.7) |

## Strong and weak labs

The strong labs' share (they are 1 of 4 labs: 25% if kind does not matter) of the money released in epochs 2 to 4, of all earnings, and of the targets first proved; and the share of runs where a strong lab was first to prove each hub. Where the tries went: the share of each kind's tries spent on hidden lemmas, and the targets left within reach (all they rest on proved) but unproved.

| Setup | Money | Later money to strong | Earnings to strong | Targets first proved by strong | Strong tries on lemmas | Weak tries on lemmas | Targets in reach, unproved | T-14 by strong | T-29 by strong | T-24 by strong | T-05 by strong |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Traditional | f 0.5, 4 epochs | 45% (44 to 45) | 96% (94 to 97) | 95% (93 to 97) | 81% (80 to 82) | 100% (100 to 100) | 9.9 (9.5 to 10.2) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) | 99% (98 to 100) |
| Sharing only | f 0.5, 4 epochs | 19% (18 to 20) | 14% (13 to 16) | 14% (12 to 15) | 82% (81 to 84) | 71% (70 to 72) | 3.1 (2.8 to 3.4) | 46% (41 to 51) | 59% (53 to 66) | 45% (40 to 50) | 52% (47 to 56) |
| OSO α 0.2 | f 0.5, 4 epochs | 36% (35 to 36) | 51% (50 to 52) | 31% (30 to 32) | 65% (63 to 66) | 70% (69 to 71) | 6.2 (5.9 to 6.5) | 67% (62 to 71) | 71% (66 to 75) | 67% (62 to 72) | 58% (53 to 63) |
| Traditional | f 0, 4 epochs | 25% (25 to 25) | 96% (94 to 98) | 95% (94 to 97) | 93% (92 to 93) | 100% (100 to 100) | 5.7 (5.4 to 6.0) | 99% (97 to 100) | – | 100% (100 to 100) | 97% (96 to 99) |
| Sharing only | f 0, 4 epochs | 25% (25 to 25) | 17% (16 to 19) | 15% (15 to 16) | 78% (77 to 79) | 67% (66 to 68) | 3.4 (3.2 to 3.7) | 65% (60 to 69) | 59% (53 to 65) | 53% (48 to 58) | 59% (54 to 64) |
| OSO α 0.2 | f 0, 4 epochs | 25% (25 to 25) | 46% (45 to 47) | 20% (19 to 21) | 76% (75 to 77) | 72% (70 to 73) | 6.4 (6.1 to 6.8) | 60% (56 to 65) | 56% (51 to 62) | 55% (50 to 60) | 55% (50 to 60) |
| Traditional | all at the start | 25% (25 to 25) | 96% (94 to 98) | 95% (93 to 97) | 93% (93 to 93) | 100% (100 to 100) | 5.7 (5.4 to 6.0) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) | 97% (96 to 99) |
| Sharing only | all at the start | 25% (25 to 25) | 19% (17 to 20) | 16% (15 to 17) | 77% (76 to 78) | 67% (66 to 68) | 3.3 (3.0 to 3.5) | 55% (50 to 60) | 63% (58 to 69) | 54% (49 to 59) | 60% (55 to 65) |
| OSO α 0.2 | all at the start | 25% (25 to 25) | 46% (45 to 47) | 20% (19 to 21) | 76% (74 to 77) | 71% (70 to 72) | 6.4 (6.1 to 6.7) | 56% (52 to 61) | 52% (47 to 58) | 51% (46 to 56) | 56% (51 to 61) |
| Traditional | equal, each round | 25% (25 to 25) | 97% (96 to 98) | 96% (95 to 98) | 93% (92 to 93) | 100% (100 to 100) | 5.8 (5.5 to 6.2) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) | 98% (96 to 99) |
| Sharing only | equal, each round | 25% (25 to 25) | 17% (15 to 18) | 16% (15 to 16) | 77% (76 to 78) | 65% (64 to 66) | 3.3 (3.1 to 3.5) | 62% (58 to 67) | 66% (61 to 72) | 54% (49 to 59) | 55% (50 to 59) |
| OSO α 0.2 | equal, each round | 25% (25 to 25) | 46% (45 to 46) | 20% (19 to 21) | 74% (73 to 75) | 70% (69 to 71) | 6.4 (6.1 to 6.7) | 57% (52 to 62) | 55% (49 to 60) | 55% (50 to 59) | 52% (47 to 57) |

## Hubs

Proved: share of runs where any lab proved it. Same lab: of the targets below it that were proved, the share proved first by the lab that proved the hub (a quarter if it does not matter). Flow-back: bounty money that reached the hub through targets above it, per run.

| Hub (targets below) | Setup | Money | Proved | Published | Same lab | Flow-back |
| --- | --- | --- | --- | --- | --- | --- |
| T-14 (6) | Traditional | f 0.5, 4 epochs | 81% (77 to 84) | 65% (60 to 69) | 97% (95 to 98) | 0 (0 to 0) |
| T-14 (6) | Sharing only | f 0.5, 4 epochs | 96% (94 to 98) | 96% (94 to 98) | 29% (26 to 31) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | f 0.5, 4 epochs | 100% (99 to 100) | 100% (99 to 100) | 31% (28 to 34) | 311 (301 to 321) |
| T-14 (6) | Traditional | f 0, 4 epochs | 26% (22 to 30) | 9% (6 to 12) | 90% (82 to 97) | 0 (0 to 0) |
| T-14 (6) | Sharing only | f 0, 4 epochs | 100% (99 to 100) | 100% (99 to 100) | 20% (19 to 22) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | f 0, 4 epochs | 99% (98 to 100) | 99% (98 to 100) | 23% (21 to 26) | 293 (282 to 304) |
| T-14 (6) | Traditional | all at the start | 26% (22 to 30) | 6% (3 to 8) | 95% (89 to 100) | 0 (0 to 0) |
| T-14 (6) | Sharing only | all at the start | 99% (98 to 100) | 99% (98 to 100) | 22% (20 to 24) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | all at the start | 99% (98 to 100) | 99% (98 to 100) | 22% (20 to 24) | 296 (285 to 308) |
| T-14 (6) | Traditional | equal, each round | 27% (22 to 31) | 6% (3 to 8) | 94% (87 to 100) | 0 (0 to 0) |
| T-14 (6) | Sharing only | equal, each round | 100% (99 to 100) | 100% (99 to 100) | 21% (19 to 23) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | equal, each round | 99% (97 to 100) | 99% (97 to 100) | 23% (21 to 26) | 290 (279 to 302) |
| T-29 (5) | Traditional | f 0.5, 4 epochs | 24% (20 to 28) | 6% (4 to 8) | 98% (94 to 100) | 0 (0 to 0) |
| T-29 (5) | Sharing only | f 0.5, 4 epochs | 51% (46 to 55) | 51% (46 to 55) | 28% (21 to 34) | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | f 0.5, 4 epochs | 90% (87 to 93) | 90% (87 to 93) | 39% (35 to 44) | 2836 (2578 to 3095) |
| T-29 (5) | Traditional | f 0, 4 epochs | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | Sharing only | f 0, 4 epochs | 69% (65 to 74) | 69% (65 to 74) | 21% (17 to 26) | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | f 0, 4 epochs | 77% (73 to 81) | 77% (73 to 81) | 25% (20 to 29) | 2097 (1860 to 2333) |
| T-29 (5) | Traditional | all at the start | 1% (0 to 2) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | Sharing only | all at the start | 70% (65 to 74) | 70% (65 to 74) | 25% (21 to 29) | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | all at the start | 77% (72 to 81) | 77% (72 to 81) | 24% (20 to 28) | 2205 (1961 to 2448) |
| T-29 (5) | Traditional | equal, each round | 1% (0 to 1) | 0% (0 to 1) | 100% | 0 (0 to 0) |
| T-29 (5) | Sharing only | equal, each round | 74% (69 to 78) | 74% (69 to 78) | 23% (18 to 27) | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | equal, each round | 82% (78 to 86) | 82% (78 to 86) | 22% (18 to 26) | 2477 (2233 to 2721) |
| T-24 (7) | Traditional | f 0.5, 4 epochs | 98% (96 to 99) | 88% (84 to 91) | 100% (100 to 100) | 0 (0 to 0) |
| T-24 (7) | Sharing only | f 0.5, 4 epochs | 100% (99 to 100) | 100% (99 to 100) | 29% (26 to 32) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | f 0.5, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 31% (28 to 34) | 402 (382 to 422) |
| T-24 (7) | Traditional | f 0, 4 epochs | 84% (80 to 88) | 40% (35 to 45) | 100% (100 to 100) | 0 (0 to 0) |
| T-24 (7) | Sharing only | f 0, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 22% (20 to 24) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | f 0, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 23% (20 to 25) | 344 (326 to 362) |
| T-24 (7) | Traditional | all at the start | 81% (77 to 85) | 38% (33 to 43) | 100% (99 to 100) | 0 (0 to 0) |
| T-24 (7) | Sharing only | all at the start | 100% (100 to 100) | 100% (100 to 100) | 22% (20 to 24) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | all at the start | 100% (100 to 100) | 100% (100 to 100) | 22% (19 to 24) | 352 (332 to 371) |
| T-24 (7) | Traditional | equal, each round | 85% (82 to 89) | 43% (38 to 48) | 100% (100 to 100) | 0 (0 to 0) |
| T-24 (7) | Sharing only | equal, each round | 100% (100 to 100) | 100% (100 to 100) | 22% (20 to 24) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | equal, each round | 100% (100 to 100) | 100% (100 to 100) | 20% (17 to 22) | 376 (357 to 396) |
| T-05 (10) | Traditional | f 0.5, 4 epochs | 99% (98 to 100) | 81% (77 to 85) | 96% (94 to 97) | 0 (0 to 0) |
| T-05 (10) | Sharing only | f 0.5, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 23% (20 to 25) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | f 0.5, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 30% (28 to 31) | 132 (129 to 135) |
| T-05 (10) | Traditional | f 0, 4 epochs | 95% (93 to 97) | 24% (20 to 28) | 91% (87 to 94) | 0 (0 to 0) |
| T-05 (10) | Sharing only | f 0, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 20% (19 to 22) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | f 0, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 23% (21 to 25) | 125 (122 to 128) |
| T-05 (10) | Traditional | all at the start | 98% (96 to 99) | 21% (17 to 25) | 93% (90 to 97) | 0 (0 to 0) |
| T-05 (10) | Sharing only | all at the start | 100% (100 to 100) | 100% (100 to 100) | 20% (19 to 21) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | all at the start | 100% (100 to 100) | 100% (100 to 100) | 23% (22 to 25) | 126 (123 to 129) |
| T-05 (10) | Traditional | equal, each round | 97% (95 to 99) | 23% (18 to 27) | 94% (90 to 97) | 0 (0 to 0) |
| T-05 (10) | Sharing only | equal, each round | 100% (100 to 100) | 100% (100 to 100) | 21% (20 to 23) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | equal, each round | 100% (100 to 100) | 100% (100 to 100) | 25% (24 to 27) | 125 (122 to 129) |

## Does money move to hub authors?

The hub author's share of the money released after the hub was published (a quarter is an equal split), and of all earnings. Only runs where the hub was published.

| Hub | Setup | Money share after it, f 0.5 | Earnings share, f 0.5 | Money share after it, f 0 in 4 epochs |
| --- | --- | --- | --- | --- |
| T-14 | Traditional | 62% (62 to 63) | 98% (97 to 99) | 25% |
| T-14 | Sharing only | 29% (27 to 30) | 28% (26 to 30) | 25% (25 to 25) |
| T-14 | OSO α 0.2 | 33% (32 to 34) | 41% (39 to 43) | 25% (25 to 25) |
| T-29 | Traditional | – | 97% (94 to 100) | – |
| T-29 | Sharing only | 31% (26 to 36) | 30% (26 to 33) | 25% (25 to 25) |
| T-29 | OSO α 0.2 | 36% (34 to 37) | 45% (43 to 47) | 25% (25 to 25) |
| T-24 | Traditional | 62% (62 to 63) | 98% (98 to 99) | 25% (25 to 25) |
| T-24 | Sharing only | 29% (27 to 31) | 28% (25 to 30) | 25% (25 to 25) |
| T-24 | OSO α 0.2 | 32% (32 to 33) | 41% (40 to 43) | 25% (25 to 25) |
| T-05 | Traditional | 62% (62 to 63) | 98% (98 to 99) | 25% (25 to 25) |
| T-05 | Sharing only | 25% (24 to 26) | 23% (21 to 26) | 25% (25 to 25) |
| T-05 | OSO α 0.2 | 30% (30 to 31) | 37% (35 to 39) | 25% (25 to 25) |

Richest lab's share of all money: Traditional 40% (40 to 41); Sharing only 42% (41 to 42); OSO α 0.2 33% (33 to 34) (f 0.5, 4 epochs).

Command: `node scripts/sim-nt3.ts --seeds 400 --eta 0.6 --x 10694 --labs 1s3w --gap 0.3`.

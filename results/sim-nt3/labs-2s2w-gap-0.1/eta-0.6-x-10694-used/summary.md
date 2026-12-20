# The nt3 tree in the simulation (η 0.6)

142 results, 23 targets; 2 strong and 2 weak labs (a weak lab's chance on results that are not posted targets is × 0.1); 40 rounds; money 10694 (one pass: the expected attempts to prove each result once); success p = 0.5 · 0.6^(level − 1); no knowledge reward, m 0, bounty 4 · 2^(depth − 1). A lab spends at most 134 a round (twice the even rate), the rest carried over. 400 runs per row; ranges are 95% (Student t).

Money: **f 0.5, 4 epochs** follows earnings; **f 0, 4 epochs** is its clean control (the same 4 releases, split equally); **all at the start** is how the Lean fixed-budget runs work; **equal, each round** is kept for reference.

## Targets proved (of 23)

| Setup | f 0.5, 4 epochs | f 0, 4 epochs | all at the start | equal, each round |
| --- | --- | --- | --- | --- |
| Traditional | 6.8 (6.5 to 7.1) | 3.2 (3.1 to 3.4) | 3.2 (3.0 to 3.4) | 3.2 (3.0 to 3.3) |
| Sharing only | 18.5 (18.3 to 18.7) | 19.9 (19.7 to 20.1) | 19.8 (19.6 to 20.0) | 19.9 (19.7 to 20.1) |
| OSO α 0.2 | 18.9 (18.6 to 19.2) | 18.3 (18.0 to 18.6) | 18.2 (17.9 to 18.5) | 18.2 (17.9 to 18.5) |
| Public when used | 6.8 (6.5 to 7.1) | 3.2 (3.1 to 3.4) | 3.2 (3.0 to 3.4) | 3.2 (3.0 to 3.3) |
| OSO α 0.2, public when used | 6.1 (5.8 to 6.4) | 3.2 (3.0 to 3.3) | 3.1 (2.9 to 3.3) | 3.1 (3.0 to 3.3) |

## Gaps in targets proved

| Gap | f 0.5, 4 epochs | f 0, 4 epochs | all at the start | equal, each round |
| --- | --- | --- | --- | --- |
| Sharing − traditional | +11.7 (11.3 to 12.1) | +16.7 (16.4 to 17.0) | +16.6 (16.4 to 16.9) | +16.7 (16.5 to 17.0) |
| OSO − sharing | +0.4 (0.0 to 0.8) | -1.7 (-2.0 to -1.3) | -1.7 (-2.0 to -1.3) | -1.7 (-2.0 to -1.3) |
| OSO − traditional | +12.1 (11.7 to 12.5) | +15.0 (14.7 to 15.4) | +15.0 (14.6 to 15.3) | +15.1 (14.7 to 15.4) |

## Strong and weak labs

The strong labs' share (they are 2 of 4 labs: 50% if kind does not matter) of the money released in epochs 2 to 4, of all earnings, and of the targets first proved; and the share of runs where a strong lab was first to prove each hub. Where the tries went: the share of each kind's tries spent on hidden lemmas, and the targets left within reach (all they rest on proved) but unproved.

| Setup | Money | Later money to strong | Earnings to strong | Targets first proved by strong | Strong tries on lemmas | Weak tries on lemmas | Targets in reach, unproved | T-14 by strong | T-29 by strong | T-24 by strong | T-05 by strong |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Traditional | f 0.5, 4 epochs | 64% (64 to 65) | 99% (99 to 99) | 99% (98 to 99) | 86% (85 to 86) | 100% (100 to 100) | 10.1 (9.9 to 10.4) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) |
| Sharing only | f 0.5, 4 epochs | 34% (33 to 35) | 23% (21 to 25) | 22% (20 to 23) | 80% (79 to 81) | 58% (57 to 59) | 2.5 (2.3 to 2.8) | 89% (86 to 92) | 89% (85 to 93) | 86% (82 to 89) | 88% (84 to 91) |
| OSO α 0.2 | f 0.5, 4 epochs | 65% (65 to 65) | 85% (84 to 85) | 54% (53 to 55) | 54% (53 to 55) | 57% (57 to 58) | 4.0 (3.7 to 4.3) | 96% (94 to 98) | 97% (96 to 99) | 91% (88 to 94) | 91% (88 to 94) |
| Public when used | f 0.5, 4 epochs | 64% (64 to 65) | 99% (99 to 99) | 99% (98 to 99) | 86% (85 to 86) | 100% (100 to 100) | 10.1 (9.9 to 10.4) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) |
| OSO α 0.2, public when used | f 0.5, 4 epochs | 65% (64 to 65) | 100% (100 to 100) | 99% (98 to 99) | 87% (86 to 87) | 100% (100 to 100) | 11.0 (10.6 to 11.3) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) |
| Traditional | f 0, 4 epochs | 50% (50 to 50) | 99% (98 to 99) | 99% (98 to 99) | 94% (93 to 94) | 100% (100 to 100) | 8.0 (7.7 to 8.3) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) |
| Sharing only | f 0, 4 epochs | 50% (50 to 50) | 41% (39 to 43) | 33% (32 to 34) | 66% (65 to 67) | 49% (48 to 50) | 2.8 (2.6 to 3.0) | 95% (93 to 98) | 94% (92 to 97) | 93% (91 to 96) | 92% (89 to 95) |
| OSO α 0.2 | f 0, 4 epochs | 50% (50 to 50) | 80% (79 to 80) | 38% (37 to 39) | 66% (65 to 67) | 56% (54 to 57) | 4.4 (4.1 to 4.6) | 95% (93 to 97) | 93% (90 to 96) | 91% (88 to 94) | 90% (87 to 93) |
| Public when used | f 0, 4 epochs | 50% (50 to 50) | 99% (98 to 99) | 99% (98 to 99) | 94% (93 to 94) | 100% (100 to 100) | 8.0 (7.7 to 8.3) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) |
| OSO α 0.2, public when used | f 0, 4 epochs | 50% (50 to 50) | 100% (100 to 100) | 99% (98 to 99) | 94% (94 to 94) | 100% (100 to 100) | 8.3 (7.9 to 8.6) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) |
| Traditional | all at the start | 50% (50 to 50) | 99% (98 to 99) | 99% (98 to 99) | 93% (93 to 94) | 100% (100 to 100) | 8.1 (7.8 to 8.4) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) |
| Sharing only | all at the start | 50% (50 to 50) | 38% (37 to 40) | 32% (31 to 33) | 66% (65 to 68) | 49% (48 to 50) | 2.8 (2.6 to 3.1) | 94% (92 to 96) | 96% (94 to 98) | 93% (90 to 96) | 93% (91 to 96) |
| OSO α 0.2 | all at the start | 50% (50 to 50) | 80% (79 to 81) | 38% (37 to 40) | 65% (64 to 66) | 55% (54 to 56) | 4.5 (4.2 to 4.8) | 97% (96 to 99) | 93% (91 to 96) | 92% (89 to 94) | 90% (87 to 93) |
| Public when used | all at the start | 50% (50 to 50) | 99% (98 to 99) | 99% (98 to 99) | 93% (93 to 94) | 100% (100 to 100) | 8.1 (7.8 to 8.4) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) |
| OSO α 0.2, public when used | all at the start | 50% (50 to 50) | 100% (100 to 100) | 99% (98 to 99) | 94% (94 to 94) | 100% (100 to 100) | 8.2 (7.9 to 8.5) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) |
| Traditional | equal, each round | 50% (50 to 50) | 99% (99 to 100) | 99% (99 to 100) | 93% (93 to 94) | 100% (100 to 100) | 8.2 (7.9 to 8.6) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) |
| Sharing only | equal, each round | 50% (50 to 50) | 39% (37 to 41) | 30% (29 to 31) | 66% (65 to 67) | 48% (47 to 49) | 2.8 (2.6 to 3.0) | 96% (94 to 98) | 97% (96 to 99) | 94% (92 to 96) | 92% (89 to 94) |
| OSO α 0.2 | equal, each round | 50% (50 to 50) | 80% (79 to 80) | 38% (36 to 39) | 65% (64 to 66) | 55% (54 to 56) | 4.4 (4.1 to 4.7) | 93% (91 to 96) | 89% (86 to 92) | 92% (89 to 95) | 92% (90 to 95) |
| Public when used | equal, each round | 50% (50 to 50) | 99% (99 to 100) | 99% (99 to 100) | 93% (93 to 94) | 100% (100 to 100) | 8.2 (7.9 to 8.6) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) |
| OSO α 0.2, public when used | equal, each round | 50% (50 to 50) | 100% (100 to 100) | 99% (98 to 99) | 94% (94 to 94) | 100% (100 to 100) | 8.2 (7.9 to 8.5) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) |

## Hubs

Proved: share of runs where any lab proved it. Same lab: of the targets below it that were proved, the share proved first by the lab that proved the hub (a quarter if it does not matter). Flow-back: bounty money that reached the hub through targets above it, per run.

| Hub (targets below) | Setup | Money | Proved | Published | Same lab | Flow-back |
| --- | --- | --- | --- | --- | --- | --- |
| T-14 (6) | Traditional | f 0.5, 4 epochs | 86% (83 to 90) | 66% (61 to 70) | 92% (90 to 95) | 0 (0 to 0) |
| T-14 (6) | Sharing only | f 0.5, 4 epochs | 98% (96 to 99) | 98% (96 to 99) | 18% (15 to 20) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | f 0.5, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 29% (27 to 31) | 368 (360 to 375) |
| T-14 (6) | Public when used | f 0.5, 4 epochs | 86% (83 to 90) | 66% (61 to 70) | 92% (90 to 95) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2, public when used | f 0.5, 4 epochs | 84% (80 to 88) | 59% (54 to 64) | 90% (87 to 93) | 80 (70 to 89) |
| T-14 (6) | Traditional | f 0, 4 epochs | 45% (40 to 50) | 15% (11 to 19) | 79% (72 to 87) | 0 (0 to 0) |
| T-14 (6) | Sharing only | f 0, 4 epochs | 100% (99 to 100) | 100% (99 to 100) | 18% (17 to 20) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | f 0, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 19% (18 to 21) | 352 (343 to 361) |
| T-14 (6) | Public when used | f 0, 4 epochs | 45% (40 to 50) | 15% (11 to 19) | 79% (72 to 87) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2, public when used | f 0, 4 epochs | 48% (43 to 53) | 16% (12 to 19) | 87% (80 to 94) | 19 (14 to 24) |
| T-14 (6) | Traditional | all at the start | 43% (38 to 48) | 13% (9 to 16) | 81% (72 to 89) | 0 (0 to 0) |
| T-14 (6) | Sharing only | all at the start | 100% (100 to 100) | 100% (100 to 100) | 19% (17 to 20) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | all at the start | 100% (99 to 100) | 100% (99 to 100) | 20% (18 to 22) | 352 (343 to 361) |
| T-14 (6) | Public when used | all at the start | 43% (38 to 48) | 13% (9 to 16) | 81% (72 to 89) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2, public when used | all at the start | 47% (42 to 52) | 15% (11 to 18) | 83% (76 to 91) | 21 (15 to 27) |
| T-14 (6) | Traditional | equal, each round | 43% (38 to 48) | 11% (8 to 14) | 73% (63 to 84) | 0 (0 to 0) |
| T-14 (6) | Sharing only | equal, each round | 100% (100 to 100) | 100% (100 to 100) | 16% (14 to 17) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | equal, each round | 100% (100 to 100) | 100% (100 to 100) | 19% (18 to 21) | 354 (345 to 363) |
| T-14 (6) | Public when used | equal, each round | 43% (38 to 48) | 11% (8 to 14) | 73% (63 to 84) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2, public when used | equal, each round | 46% (41 to 51) | 18% (14 to 22) | 85% (78 to 91) | 25 (19 to 32) |
| T-29 (5) | Traditional | f 0.5, 4 epochs | 24% (19 to 28) | 9% (6 to 11) | 99% (96 to 100) | 0 (0 to 0) |
| T-29 (5) | Sharing only | f 0.5, 4 epochs | 66% (62 to 71) | 66% (62 to 71) | 27% (22 to 31) | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | f 0.5, 4 epochs | 98% (97 to 99) | 98% (97 to 99) | 35% (32 to 39) | 4462 (4208 to 4716) |
| T-29 (5) | Public when used | f 0.5, 4 epochs | 24% (19 to 28) | 9% (6 to 11) | 99% (96 to 100) | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2, public when used | f 0.5, 4 epochs | 35% (31 to 40) | 8% (6 to 11) | 98% (95 to 100) | 173 (108 to 237) |
| T-29 (5) | Traditional | f 0, 4 epochs | 1% (0 to 2) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | Sharing only | f 0, 4 epochs | 95% (92 to 97) | 95% (92 to 97) | 23% (20 to 26) | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | f 0, 4 epochs | 93% (90 to 95) | 93% (90 to 95) | 26% (23 to 30) | 3805 (3533 to 4078) |
| T-29 (5) | Public when used | f 0, 4 epochs | 1% (0 to 2) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2, public when used | f 0, 4 epochs | 4% (2 to 6) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | Traditional | all at the start | 2% (1 to 4) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | Sharing only | all at the start | 94% (91 to 96) | 94% (91 to 96) | 23% (19 to 26) | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | all at the start | 94% (91 to 96) | 94% (91 to 96) | 25% (22 to 28) | 3860 (3602 to 4119) |
| T-29 (5) | Public when used | all at the start | 2% (1 to 4) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2, public when used | all at the start | 4% (2 to 5) | 0% (0 to 1) | 100% | 5 (-5 to 14) |
| T-29 (5) | Traditional | equal, each round | 3% (1 to 4) | 0% (0 to 1) | 100% | 0 (0 to 0) |
| T-29 (5) | Sharing only | equal, each round | 94% (91 to 96) | 94% (91 to 96) | 26% (23 to 29) | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | equal, each round | 94% (92 to 96) | 94% (92 to 96) | 26% (23 to 29) | 3887 (3611 to 4162) |
| T-29 (5) | Public when used | equal, each round | 3% (1 to 4) | 0% (0 to 1) | 100% | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2, public when used | equal, each round | 3% (1 to 5) | 1% (0 to 1) | 100% (100 to 100) | 6 (-2 to 15) |
| T-24 (7) | Traditional | f 0.5, 4 epochs | 100% (99 to 100) | 93% (91 to 96) | 89% (85 to 92) | 0 (0 to 0) |
| T-24 (7) | Sharing only | f 0.5, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 20% (17 to 23) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | f 0.5, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 29% (27 to 32) | 532 (512 to 551) |
| T-24 (7) | Public when used | f 0.5, 4 epochs | 100% (99 to 100) | 93% (91 to 96) | 89% (85 to 92) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2, public when used | f 0.5, 4 epochs | 100% (99 to 100) | 92% (89 to 94) | 88% (85 to 92) | 136 (128 to 145) |
| T-24 (7) | Traditional | f 0, 4 epochs | 97% (95 to 98) | 67% (62 to 71) | 78% (73 to 83) | 0 (0 to 0) |
| T-24 (7) | Sharing only | f 0, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 19% (17 to 21) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | f 0, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 21% (19 to 23) | 490 (470 to 511) |
| T-24 (7) | Public when used | f 0, 4 epochs | 97% (95 to 98) | 67% (62 to 71) | 78% (73 to 83) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2, public when used | f 0, 4 epochs | 97% (96 to 99) | 64% (59 to 69) | 76% (71 to 82) | 71 (65 to 77) |
| T-24 (7) | Traditional | all at the start | 98% (96 to 99) | 63% (58 to 67) | 68% (62 to 73) | 0 (0 to 0) |
| T-24 (7) | Sharing only | all at the start | 100% (100 to 100) | 100% (100 to 100) | 18% (16 to 20) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | all at the start | 100% (100 to 100) | 100% (100 to 100) | 21% (19 to 23) | 493 (473 to 512) |
| T-24 (7) | Public when used | all at the start | 98% (96 to 99) | 63% (58 to 67) | 68% (62 to 73) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2, public when used | all at the start | 94% (92 to 97) | 62% (57 to 66) | 73% (68 to 79) | 73 (66 to 79) |
| T-24 (7) | Traditional | equal, each round | 97% (95 to 99) | 66% (61 to 70) | 70% (64 to 75) | 0 (0 to 0) |
| T-24 (7) | Sharing only | equal, each round | 100% (100 to 100) | 100% (100 to 100) | 16% (14 to 18) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | equal, each round | 100% (100 to 100) | 100% (100 to 100) | 21% (19 to 23) | 492 (471 to 512) |
| T-24 (7) | Public when used | equal, each round | 97% (95 to 99) | 66% (61 to 70) | 70% (64 to 75) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2, public when used | equal, each round | 96% (94 to 98) | 62% (57 to 67) | 73% (67 to 78) | 67 (62 to 73) |
| T-05 (10) | Traditional | f 0.5, 4 epochs | 100% (100 to 100) | 85% (81 to 89) | 67% (62 to 72) | 0 (0 to 0) |
| T-05 (10) | Sharing only | f 0.5, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 15% (13 to 17) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | f 0.5, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 28% (26 to 29) | 151 (149 to 153) |
| T-05 (10) | Public when used | f 0.5, 4 epochs | 100% (100 to 100) | 85% (81 to 89) | 67% (62 to 72) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2, public when used | f 0.5, 4 epochs | 100% (100 to 100) | 86% (82 to 89) | 71% (67 to 75) | 39 (37 to 42) |
| T-05 (10) | Traditional | f 0, 4 epochs | 100% (100 to 100) | 38% (33 to 43) | 62% (55 to 68) | 0 (0 to 0) |
| T-05 (10) | Sharing only | f 0, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 18% (16 to 19) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | f 0, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 21% (20 to 23) | 148 (145 to 150) |
| T-05 (10) | Public when used | f 0, 4 epochs | 100% (100 to 100) | 38% (33 to 43) | 62% (55 to 68) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2, public when used | f 0, 4 epochs | 100% (100 to 100) | 43% (38 to 48) | 59% (52 to 65) | 13 (11 to 14) |
| T-05 (10) | Traditional | all at the start | 100% (100 to 100) | 36% (31 to 40) | 60% (53 to 67) | 0 (0 to 0) |
| T-05 (10) | Sharing only | all at the start | 100% (100 to 100) | 100% (100 to 100) | 17% (16 to 19) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | all at the start | 100% (100 to 100) | 100% (100 to 100) | 20% (19 to 22) | 147 (145 to 150) |
| T-05 (10) | Public when used | all at the start | 100% (100 to 100) | 36% (31 to 40) | 60% (53 to 67) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2, public when used | all at the start | 100% (100 to 100) | 43% (38 to 48) | 55% (49 to 62) | 13 (11 to 15) |
| T-05 (10) | Traditional | equal, each round | 100% (100 to 100) | 36% (32 to 41) | 62% (55 to 69) | 0 (0 to 0) |
| T-05 (10) | Sharing only | equal, each round | 100% (100 to 100) | 100% (100 to 100) | 18% (17 to 19) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | equal, each round | 100% (100 to 100) | 100% (100 to 100) | 21% (19 to 22) | 146 (143 to 148) |
| T-05 (10) | Public when used | equal, each round | 100% (100 to 100) | 36% (32 to 41) | 62% (55 to 69) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2, public when used | equal, each round | 100% (99 to 100) | 44% (39 to 49) | 60% (54 to 66) | 13 (12 to 15) |

## Does money move to hub authors?

The hub author's share of the money released after the hub was published (a quarter is an equal split), and of all earnings. Only runs where the hub was published.

| Hub | Setup | Money share after it, f 0.5 | Earnings share, f 0.5 | Money share after it, f 0 in 4 epochs |
| --- | --- | --- | --- | --- |
| T-14 | Traditional | 63% (63 to 63) | 93% (91 to 95) | 25% (25 to 25) |
| T-14 | Sharing only | 23% (21 to 24) | 18% (16 to 21) | 25% (25 to 25) |
| T-14 | OSO α 0.2 | 34% (33 to 35) | 43% (42 to 44) | 25% (25 to 25) |
| T-14 | Public when used | 63% (63 to 63) | 93% (91 to 95) | 25% (25 to 25) |
| T-14 | OSO α 0.2, public when used | 60% (57 to 63) | 95% (93 to 97) | 25% (25 to 25) |
| T-29 | Traditional | – | 96% (94 to 99) | – |
| T-29 | Sharing only | 30% (26 to 33) | 24% (21 to 27) | 25% (25 to 25) |
| T-29 | OSO α 0.2 | 35% (34 to 36) | 46% (45 to 47) | 25% (25 to 25) |
| T-29 | Public when used | – | 96% (94 to 99) | – |
| T-29 | OSO α 0.2, public when used | 61% (38 to 84) | 99% (98 to 100) | – |
| T-24 | Traditional | 62% (61 to 62) | 93% (92 to 95) | 25% (25 to 25) |
| T-24 | Sharing only | 22% (21 to 24) | 20% (17 to 22) | 25% (25 to 25) |
| T-24 | OSO α 0.2 | 33% (32 to 33) | 41% (40 to 42) | 25% (25 to 25) |
| T-24 | Public when used | 62% (61 to 62) | 93% (92 to 95) | 25% (25 to 25) |
| T-24 | OSO α 0.2, public when used | 62% (61 to 62) | 95% (93 to 96) | 25% (25 to 25) |
| T-05 | Traditional | 61% (60 to 62) | 91% (89 to 93) | 25% (25 to 25) |
| T-05 | Sharing only | 20% (19 to 21) | 16% (14 to 19) | 25% (25 to 25) |
| T-05 | OSO α 0.2 | 32% (31 to 33) | 40% (39 to 41) | 25% (25 to 25) |
| T-05 | Public when used | 61% (60 to 62) | 91% (89 to 93) | 25% (25 to 25) |
| T-05 | OSO α 0.2, public when used | 61% (60 to 62) | 94% (92 to 96) | 25% (25 to 25) |

Richest lab's share of all money: Traditional 41% (40 to 41); Sharing only 44% (43 to 44); OSO α 0.2 33% (33 to 34); Public when used 41% (40 to 41); OSO α 0.2, public when used 41% (41 to 42) (f 0.5, 4 epochs).

Command: `node scripts/sim-nt3.ts --seeds 400 --eta 0.6 --labs 2s2w --gap 0.1 --used`.

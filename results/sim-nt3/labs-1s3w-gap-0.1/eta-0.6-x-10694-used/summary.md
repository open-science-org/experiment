# The nt3 tree in the simulation (η 0.6)

142 results, 23 targets; 1 strong and 3 weak labs (a weak lab's chance on results that are not posted targets is × 0.1); 40 rounds; money 10694 (one pass: the expected attempts to prove each result once); success p = 0.5 · 0.6^(level − 1); no knowledge reward, m 0, bounty 4 · 2^(depth − 1). A lab spends at most 134 a round (twice the even rate), the rest carried over. 400 runs per row; ranges are 95% (Student t).

Money: **f 0.5, 4 epochs** follows earnings; **f 0, 4 epochs** is its clean control (the same 4 releases, split equally); **all at the start** is how the Lean fixed-budget runs work; **equal, each round** is kept for reference.

## Targets proved (of 23)

| Setup | f 0.5, 4 epochs | f 0, 4 epochs | all at the start | equal, each round |
| --- | --- | --- | --- | --- |
| Traditional | 6.0 (5.7 to 6.2) | 2.0 (1.9 to 2.2) | 2.0 (1.9 to 2.1) | 2.2 (2.1 to 2.3) |
| Sharing only | 10.8 (10.4 to 11.3) | 13.9 (13.5 to 14.3) | 13.7 (13.3 to 14.1) | 14.2 (13.8 to 14.6) |
| OSO α 0.2 | 13.9 (13.5 to 14.2) | 10.8 (10.4 to 11.1) | 10.5 (10.2 to 10.9) | 10.4 (10.0 to 10.8) |
| Public when used | 6.0 (5.7 to 6.2) | 2.0 (1.9 to 2.2) | 2.0 (1.9 to 2.1) | 2.2 (2.1 to 2.3) |
| OSO α 0.2, public when used | 5.4 (5.2 to 5.7) | 2.0 (1.9 to 2.1) | 2.0 (1.9 to 2.1) | 2.1 (2.0 to 2.3) |

## Gaps in targets proved

| Gap | f 0.5, 4 epochs | f 0, 4 epochs | all at the start | equal, each round |
| --- | --- | --- | --- | --- |
| Sharing − traditional | +4.9 (4.3 to 5.4) | +11.8 (11.4 to 12.2) | +11.7 (11.3 to 12.1) | +12.0 (11.6 to 12.4) |
| OSO − sharing | +3.0 (2.5 to 3.6) | -3.1 (-3.6 to -2.6) | -3.2 (-3.7 to -2.7) | -3.8 (-4.4 to -3.3) |
| OSO − traditional | +7.9 (7.5 to 8.4) | +8.7 (8.4 to 9.1) | +8.5 (8.1 to 8.9) | +8.2 (7.8 to 8.6) |

## Strong and weak labs

The strong labs' share (they are 1 of 4 labs: 25% if kind does not matter) of the money released in epochs 2 to 4, of all earnings, and of the targets first proved; and the share of runs where a strong lab was first to prove each hub. Where the tries went: the share of each kind's tries spent on hidden lemmas, and the targets left within reach (all they rest on proved) but unproved.

| Setup | Money | Later money to strong | Earnings to strong | Targets first proved by strong | Strong tries on lemmas | Weak tries on lemmas | Targets in reach, unproved | T-14 by strong | T-29 by strong | T-24 by strong | T-05 by strong |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Traditional | f 0.5, 4 epochs | 45% (44 to 46) | 99% (98 to 99) | 98% (98 to 99) | 81% (80 to 82) | 100% (100 to 100) | 10.1 (9.8 to 10.4) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) |
| Sharing only | f 0.5, 4 epochs | 19% (19 to 20) | 8% (6 to 9) | 8% (7 to 9) | 94% (94 to 95) | 84% (84 to 85) | 1.6 (1.3 to 1.8) | 70% (64 to 76) | 90% (79 to 100) | 75% (70 to 80) | 75% (71 to 79) |
| OSO α 0.2 | f 0.5, 4 epochs | 42% (42 to 43) | 70% (69 to 70) | 30% (29 to 32) | 77% (76 to 78) | 78% (78 to 79) | 7.3 (7.0 to 7.6) | 88% (84 to 91) | 91% (88 to 94) | 90% (87 to 93) | 85% (82 to 89) |
| Public when used | f 0.5, 4 epochs | 45% (44 to 46) | 99% (98 to 99) | 98% (98 to 99) | 81% (80 to 82) | 100% (100 to 100) | 10.1 (9.8 to 10.4) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) |
| OSO α 0.2, public when used | f 0.5, 4 epochs | 45% (44 to 46) | 100% (100 to 100) | 98% (98 to 99) | 83% (82 to 83) | 100% (100 to 100) | 10.6 (10.2 to 11.0) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) |
| Traditional | f 0, 4 epochs | 25% (25 to 25) | 99% (99 to 100) | 99% (99 to 100) | 92% (92 to 93) | 100% (100 to 100) | 5.6 (5.3 to 5.9) | 100% (100 to 100) | 100% | 100% (100 to 100) | 100% (100 to 100) |
| Sharing only | f 0, 4 epochs | 25% (25 to 25) | 10% (9 to 11) | 10% (9 to 11) | 92% (92 to 93) | 79% (78 to 80) | 2.4 (2.2 to 2.7) | 77% (73 to 82) | 81% (72 to 91) | 80% (76 to 84) | 81% (77 to 85) |
| OSO α 0.2 | f 0, 4 epochs | 25% (25 to 25) | 63% (63 to 64) | 13% (12 to 14) | 92% (92 to 93) | 84% (83 to 85) | 4.9 (4.6 to 5.2) | 82% (77 to 86) | 85% (78 to 92) | 83% (79 to 87) | 79% (74 to 83) |
| Public when used | f 0, 4 epochs | 25% (25 to 25) | 99% (99 to 100) | 99% (99 to 100) | 92% (92 to 93) | 100% (100 to 100) | 5.6 (5.3 to 5.9) | 100% (100 to 100) | 100% | 100% (100 to 100) | 100% (100 to 100) |
| OSO α 0.2, public when used | f 0, 4 epochs | 25% (25 to 25) | 100% (100 to 100) | 99% (99 to 100) | 93% (92 to 93) | 100% (100 to 100) | 5.7 (5.4 to 6.0) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) |
| Traditional | all at the start | 25% (25 to 25) | 99% (99 to 100) | 99% (99 to 100) | 93% (93 to 94) | 100% (100 to 100) | 5.4 (5.1 to 5.7) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) |
| Sharing only | all at the start | 25% (25 to 25) | 10% (9 to 11) | 10% (9 to 11) | 92% (91 to 93) | 79% (78 to 80) | 2.6 (2.3 to 2.8) | 81% (77 to 85) | 86% (78 to 94) | 77% (73 to 82) | 78% (73 to 82) |
| OSO α 0.2 | all at the start | 25% (25 to 25) | 63% (62 to 64) | 12% (11 to 13) | 92% (92 to 93) | 85% (84 to 85) | 4.9 (4.6 to 5.3) | 83% (78 to 87) | 75% (66 to 84) | 79% (74 to 83) | 78% (73 to 82) |
| Public when used | all at the start | 25% (25 to 25) | 99% (99 to 100) | 99% (99 to 100) | 93% (93 to 94) | 100% (100 to 100) | 5.4 (5.1 to 5.7) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) |
| OSO α 0.2, public when used | all at the start | 25% (25 to 25) | 100% (100 to 100) | 99% (99 to 100) | 94% (93 to 94) | 100% (100 to 100) | 5.4 (5.1 to 5.7) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) |
| Traditional | equal, each round | 25% (25 to 25) | 99% (98 to 99) | 99% (98 to 99) | 92% (92 to 93) | 100% (100 to 100) | 5.8 (5.5 to 6.1) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) |
| Sharing only | equal, each round | 25% (25 to 25) | 10% (9 to 11) | 9% (9 to 10) | 92% (92 to 93) | 79% (78 to 79) | 2.7 (2.4 to 2.9) | 81% (77 to 85) | 93% (87 to 99) | 82% (78 to 86) | 77% (73 to 81) |
| OSO α 0.2 | equal, each round | 25% (25 to 25) | 63% (62 to 64) | 13% (12 to 14) | 92% (92 to 93) | 85% (84 to 85) | 5.1 (4.8 to 5.4) | 78% (74 to 83) | 77% (68 to 86) | 77% (73 to 82) | 80% (76 to 84) |
| Public when used | equal, each round | 25% (25 to 25) | 99% (98 to 99) | 99% (98 to 99) | 92% (92 to 93) | 100% (100 to 100) | 5.8 (5.5 to 6.1) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) |
| OSO α 0.2, public when used | equal, each round | 25% (25 to 25) | 100% (100 to 100) | 99% (99 to 100) | 93% (92 to 93) | 100% (100 to 100) | 5.8 (5.5 to 6.1) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) |

## Hubs

Proved: share of runs where any lab proved it. Same lab: of the targets below it that were proved, the share proved first by the lab that proved the hub (a quarter if it does not matter). Flow-back: bounty money that reached the hub through targets above it, per run.

| Hub (targets below) | Setup | Money | Proved | Published | Same lab | Flow-back |
| --- | --- | --- | --- | --- | --- | --- |
| T-14 (6) | Traditional | f 0.5, 4 epochs | 81% (77 to 84) | 55% (50 to 60) | 98% (96 to 99) | 0 (0 to 0) |
| T-14 (6) | Sharing only | f 0.5, 4 epochs | 51% (46 to 56) | 51% (46 to 56) | 23% (19 to 27) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | f 0.5, 4 epochs | 98% (96 to 99) | 98% (96 to 99) | 37% (34 to 40) | 258 (245 to 271) |
| T-14 (6) | Public when used | f 0.5, 4 epochs | 81% (77 to 84) | 55% (50 to 60) | 98% (96 to 99) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2, public when used | f 0.5, 4 epochs | 77% (73 to 81) | 53% (48 to 58) | 98% (96 to 99) | 66 (57 to 74) |
| T-14 (6) | Traditional | f 0, 4 epochs | 23% (18 to 27) | 5% (3 to 7) | 93% (85 to 100) | 0 (0 to 0) |
| T-14 (6) | Sharing only | f 0, 4 epochs | 79% (74 to 83) | 79% (74 to 83) | 18% (15 to 20) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | f 0, 4 epochs | 73% (68 to 77) | 73% (68 to 77) | 17% (14 to 20) | 177 (162 to 191) |
| T-14 (6) | Public when used | f 0, 4 epochs | 23% (18 to 27) | 5% (3 to 7) | 93% (85 to 100) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2, public when used | f 0, 4 epochs | 24% (20 to 28) | 5% (3 to 7) | 90% (80 to 100) | 6 (3 to 10) |
| T-14 (6) | Traditional | all at the start | 23% (19 to 27) | 4% (2 to 6) | 79% (64 to 94) | 0 (0 to 0) |
| T-14 (6) | Sharing only | all at the start | 76% (72 to 80) | 76% (72 to 80) | 17% (14 to 19) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | all at the start | 71% (66 to 75) | 71% (66 to 75) | 15% (13 to 18) | 164 (149 to 178) |
| T-14 (6) | Public when used | all at the start | 23% (19 to 27) | 4% (2 to 6) | 79% (64 to 94) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2, public when used | all at the start | 22% (18 to 26) | 5% (3 to 7) | 93% (84 to 100) | 5 (2 to 7) |
| T-14 (6) | Traditional | equal, each round | 26% (21 to 30) | 6% (4 to 9) | 93% (85 to 100) | 0 (0 to 0) |
| T-14 (6) | Sharing only | equal, each round | 84% (81 to 88) | 84% (81 to 88) | 14% (12 to 16) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | equal, each round | 72% (68 to 76) | 72% (68 to 76) | 16% (13 to 19) | 172 (157 to 187) |
| T-14 (6) | Public when used | equal, each round | 26% (21 to 30) | 6% (4 to 9) | 93% (85 to 100) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2, public when used | equal, each round | 24% (20 to 28) | 6% (4 to 9) | 92% (85 to 99) | 8 (4 to 12) |
| T-29 (5) | Traditional | f 0.5, 4 epochs | 20% (16 to 24) | 5% (3 to 7) | 98% (95 to 100) | 0 (0 to 0) |
| T-29 (5) | Sharing only | f 0.5, 4 epochs | 8% (5 to 10) | 8% (5 to 10) | 27% (11 to 42) | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | f 0.5, 4 epochs | 74% (69 to 78) | 74% (69 to 78) | 63% (57 to 69) | 1263 (1073 to 1453) |
| T-29 (5) | Public when used | f 0.5, 4 epochs | 20% (16 to 24) | 5% (3 to 7) | 98% (95 to 100) | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2, public when used | f 0.5, 4 epochs | 33% (28 to 37) | 8% (5 to 10) | 100% (100 to 100) | 147 (94 to 201) |
| T-29 (5) | Traditional | f 0, 4 epochs | 0% (0 to 1) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | Sharing only | f 0, 4 epochs | 18% (14 to 21) | 18% (14 to 21) | 12% (3 to 21) | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | f 0, 4 epochs | 25% (21 to 29) | 25% (21 to 29) | 18% (9 to 27) | 355 (242 to 468) |
| T-29 (5) | Public when used | f 0, 4 epochs | 0% (0 to 1) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2, public when used | f 0, 4 epochs | 1% (0 to 2) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | Traditional | all at the start | 1% (0 to 1) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | Sharing only | all at the start | 19% (15 to 23) | 19% (15 to 23) | 26% (14 to 38) | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | all at the start | 25% (21 to 29) | 25% (21 to 29) | 28% (18 to 39) | 357 (251 to 464) |
| T-29 (5) | Public when used | all at the start | 1% (0 to 1) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2, public when used | all at the start | 1% (0 to 2) | 0% (0 to 1) | 100% | 5 (-5 to 14) |
| T-29 (5) | Traditional | equal, each round | 1% (0 to 2) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | Sharing only | equal, each round | 19% (15 to 22) | 19% (15 to 22) | 20% (8 to 32) | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | equal, each round | 21% (17 to 24) | 21% (17 to 24) | 13% (5 to 22) | 294 (188 to 400) |
| T-29 (5) | Public when used | equal, each round | 1% (0 to 2) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2, public when used | equal, each round | 2% (1 to 3) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-24 (7) | Traditional | f 0.5, 4 epochs | 100% (99 to 100) | 92% (89 to 94) | 100% (100 to 100) | 0 (0 to 0) |
| T-24 (7) | Sharing only | f 0.5, 4 epochs | 88% (85 to 91) | 88% (85 to 91) | 17% (14 to 20) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | f 0.5, 4 epochs | 100% (99 to 100) | 100% (99 to 100) | 33% (30 to 37) | 290 (274 to 306) |
| T-24 (7) | Public when used | f 0.5, 4 epochs | 100% (99 to 100) | 92% (89 to 94) | 100% (100 to 100) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2, public when used | f 0.5, 4 epochs | 98% (97 to 100) | 88% (85 to 91) | 100% (100 to 100) | 124 (116 to 132) |
| T-24 (7) | Traditional | f 0, 4 epochs | 85% (81 to 89) | 37% (32 to 42) | 100% (100 to 100) | 0 (0 to 0) |
| T-24 (7) | Sharing only | f 0, 4 epochs | 98% (96 to 99) | 98% (96 to 99) | 14% (11 to 16) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | f 0, 4 epochs | 93% (91 to 96) | 93% (91 to 96) | 17% (14 to 20) | 199 (187 to 211) |
| T-24 (7) | Public when used | f 0, 4 epochs | 85% (81 to 89) | 37% (32 to 42) | 100% (100 to 100) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2, public when used | f 0, 4 epochs | 80% (76 to 84) | 34% (29 to 38) | 100% (100 to 100) | 36 (30 to 41) |
| T-24 (7) | Traditional | all at the start | 84% (80 to 88) | 33% (29 to 38) | 100% (100 to 100) | 0 (0 to 0) |
| T-24 (7) | Sharing only | all at the start | 98% (96 to 99) | 98% (96 to 99) | 15% (13 to 18) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | all at the start | 93% (91 to 96) | 93% (91 to 96) | 18% (15 to 21) | 200 (188 to 211) |
| T-24 (7) | Public when used | all at the start | 84% (80 to 88) | 33% (29 to 38) | 100% (100 to 100) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2, public when used | all at the start | 77% (72 to 81) | 37% (32 to 42) | 100% (100 to 100) | 40 (34 to 45) |
| T-24 (7) | Traditional | equal, each round | 83% (79 to 86) | 42% (37 to 46) | 100% (100 to 100) | 0 (0 to 0) |
| T-24 (7) | Sharing only | equal, each round | 98% (96 to 99) | 98% (96 to 99) | 14% (12 to 16) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | equal, each round | 95% (93 to 97) | 95% (93 to 97) | 20% (17 to 23) | 184 (173 to 195) |
| T-24 (7) | Public when used | equal, each round | 83% (79 to 86) | 42% (37 to 46) | 100% (100 to 100) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2, public when used | equal, each round | 84% (80 to 87) | 36% (32 to 41) | 100% (100 to 100) | 39 (34 to 45) |
| T-05 (10) | Traditional | f 0.5, 4 epochs | 100% (100 to 100) | 80% (76 to 84) | 96% (95 to 97) | 0 (0 to 0) |
| T-05 (10) | Sharing only | f 0.5, 4 epochs | 99% (97 to 100) | 99% (97 to 100) | 15% (12 to 17) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | f 0.5, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 31% (29 to 33) | 115 (112 to 119) |
| T-05 (10) | Public when used | f 0.5, 4 epochs | 100% (100 to 100) | 80% (76 to 84) | 96% (95 to 97) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2, public when used | f 0.5, 4 epochs | 100% (100 to 100) | 78% (74 to 82) | 96% (95 to 98) | 34 (31 to 36) |
| T-05 (10) | Traditional | f 0, 4 epochs | 98% (96 to 99) | 18% (14 to 22) | 98% (95 to 100) | 0 (0 to 0) |
| T-05 (10) | Sharing only | f 0, 4 epochs | 100% (99 to 100) | 100% (99 to 100) | 15% (14 to 17) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | f 0, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 16% (14 to 18) | 85 (81 to 90) |
| T-05 (10) | Public when used | f 0, 4 epochs | 98% (96 to 99) | 18% (14 to 22) | 98% (95 to 100) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2, public when used | f 0, 4 epochs | 98% (96 to 99) | 20% (16 to 24) | 94% (90 to 97) | 5 (4 to 6) |
| T-05 (10) | Traditional | all at the start | 94% (92 to 96) | 18% (14 to 21) | 93% (89 to 97) | 0 (0 to 0) |
| T-05 (10) | Sharing only | all at the start | 100% (100 to 100) | 100% (100 to 100) | 14% (12 to 16) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | all at the start | 100% (100 to 100) | 100% (100 to 100) | 18% (16 to 20) | 82 (78 to 86) |
| T-05 (10) | Public when used | all at the start | 94% (92 to 96) | 18% (14 to 21) | 93% (89 to 97) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2, public when used | all at the start | 97% (95 to 98) | 20% (16 to 24) | 96% (93 to 99) | 5 (4 to 6) |
| T-05 (10) | Traditional | equal, each round | 95% (93 to 97) | 23% (19 to 27) | 93% (89 to 97) | 0 (0 to 0) |
| T-05 (10) | Sharing only | equal, each round | 100% (100 to 100) | 100% (100 to 100) | 13% (11 to 14) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | equal, each round | 100% (99 to 100) | 100% (99 to 100) | 16% (14 to 18) | 81 (77 to 86) |
| T-05 (10) | Public when used | equal, each round | 95% (93 to 97) | 23% (19 to 27) | 93% (89 to 97) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2, public when used | equal, each round | 98% (96 to 99) | 23% (18 to 27) | 94% (91 to 97) | 6 (5 to 8) |

## Does money move to hub authors?

The hub author's share of the money released after the hub was published (a quarter is an equal split), and of all earnings. Only runs where the hub was published.

| Hub | Setup | Money share after it, f 0.5 | Earnings share, f 0.5 | Money share after it, f 0 in 4 epochs |
| --- | --- | --- | --- | --- |
| T-14 | Traditional | 62% (62 to 63) | 98% (97 to 98) | 25% |
| T-14 | Sharing only | 26% (23 to 29) | 21% (18 to 24) | 25% (25 to 25) |
| T-14 | OSO α 0.2 | 43% (41 to 44) | 63% (61 to 65) | 25% (25 to 25) |
| T-14 | Public when used | 62% (62 to 63) | 98% (97 to 98) | 25% |
| T-14 | OSO α 0.2, public when used | 62% (62 to 63) | 100% (100 to 100) | – |
| T-29 | Traditional | 63% (63 to 63) | 97% (94 to 100) | – |
| T-29 | Sharing only | 25% (0 to 54) | 26% (18 to 34) | 25% (25 to 25) |
| T-29 | OSO α 0.2 | 46% (43 to 48) | 66% (64 to 68) | 25% (25 to 25) |
| T-29 | Public when used | 63% (63 to 63) | 97% (94 to 100) | – |
| T-29 | OSO α 0.2, public when used | 63% | 100% (100 to 100) | – |
| T-24 | Traditional | 62% (62 to 63) | 98% (98 to 99) | 25% (25 to 25) |
| T-24 | Sharing only | 22% (20 to 24) | 17% (15 to 19) | 25% (25 to 25) |
| T-24 | OSO α 0.2 | 42% (41 to 43) | 64% (62 to 66) | 25% (25 to 25) |
| T-24 | Public when used | 62% (62 to 63) | 98% (98 to 99) | 25% (25 to 25) |
| T-24 | OSO α 0.2, public when used | 62% (62 to 63) | 100% (100 to 100) | 25% (25 to 25) |
| T-05 | Traditional | 62% (62 to 63) | 98% (98 to 99) | 25% (25 to 25) |
| T-05 | Sharing only | 22% (20 to 23) | 14% (12 to 16) | 25% (25 to 25) |
| T-05 | OSO α 0.2 | 39% (38 to 40) | 61% (59 to 64) | 25% (25 to 25) |
| T-05 | Public when used | 62% (62 to 63) | 98% (98 to 99) | 25% (25 to 25) |
| T-05 | OSO α 0.2, public when used | 62% (62 to 63) | 100% (100 to 100) | 25% (25 to 25) |

Richest lab's share of all money: Traditional 40% (40 to 41); Sharing only 38% (37 to 38); OSO α 0.2 38% (37 to 38); Public when used 40% (40 to 41); OSO α 0.2, public when used 40% (40 to 40) (f 0.5, 4 epochs).

Command: `node scripts/sim-nt3.ts --seeds 400 --eta 0.6 --labs 1s3w --gap 0.1 --used`.

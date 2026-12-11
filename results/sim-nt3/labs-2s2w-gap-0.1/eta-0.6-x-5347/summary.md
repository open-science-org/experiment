# The nt3 tree in the simulation (η 0.6)

142 results, 23 targets; 2 strong and 2 weak labs (a weak lab's chance on results that are not posted targets is × 0.1); 40 rounds; money 5347 (set by hand); success p = 0.5 · 0.6^(level − 1); no knowledge reward, m 0, bounty 4 · 2^(depth − 1). A lab spends at most 67 a round (twice the even rate), the rest carried over. 400 runs per row; ranges are 95% (Student t).

Money: **f 0.5, 4 epochs** follows earnings; **f 0, 4 epochs** is its clean control (the same 4 releases, split equally); **all at the start** is how the Lean fixed-budget runs work; **equal, each round** is kept for reference.

## Targets proved (of 23)

| Setup | f 0.5, 4 epochs | f 0, 4 epochs | all at the start | equal, each round |
| --- | --- | --- | --- | --- |
| Traditional | 1.1 (1.0 to 1.1) | 1.0 (1.0 to 1.0) | 1.0 (1.0 to 1.0) | 1.0 (1.0 to 1.0) |
| Sharing only | 4.9 (4.6 to 5.1) | 6.1 (5.8 to 6.4) | 6.1 (5.8 to 6.4) | 6.3 (6.0 to 6.6) |
| OSO α 0.2 | 5.7 (5.4 to 5.9) | 4.9 (4.7 to 5.1) | 5.0 (4.8 to 5.2) | 5.1 (4.9 to 5.4) |

## Gaps in targets proved

| Gap | f 0.5, 4 epochs | f 0, 4 epochs | all at the start | equal, each round |
| --- | --- | --- | --- | --- |
| Sharing − traditional | +3.8 (3.5 to 4.1) | +5.1 (4.8 to 5.4) | +5.1 (4.8 to 5.4) | +5.3 (5.0 to 5.6) |
| OSO − sharing | +0.8 (0.4 to 1.2) | -1.2 (-1.5 to -0.8) | -1.1 (-1.5 to -0.8) | -1.1 (-1.5 to -0.8) |
| OSO − traditional | +4.6 (4.4 to 4.8) | +3.9 (3.7 to 4.1) | +4.0 (3.8 to 4.2) | +4.1 (3.9 to 4.4) |

## Strong and weak labs

The strong labs' share (they are 2 of 4 labs: 50% if kind does not matter) of the money released in epochs 2 to 4, of all earnings, and of the targets first proved; and the share of runs where a strong lab was first to prove each hub. Where the tries went: the share of each kind's tries spent on hidden lemmas, and the targets left within reach (all they rest on proved) but unproved.

| Setup | Money | Later money to strong | Earnings to strong | Targets first proved by strong | Strong tries on lemmas | Weak tries on lemmas | Targets in reach, unproved | T-14 by strong | T-29 by strong | T-24 by strong | T-05 by strong |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Traditional | f 0.5, 4 epochs | 57% (57 to 57) | 100% (100 to 100) | 100% (100 to 100) | 98% (98 to 98) | 100% (100 to 100) | 1.8 (1.7 to 1.9) | 100% (100 to 100) | – | 100% (100 to 100) | 100% (100 to 100) |
| Sharing only | f 0.5, 4 epochs | 42% (41 to 43) | 19% (17 to 22) | 18% (16 to 20) | 95% (95 to 96) | 85% (84 to 86) | 3.5 (3.2 to 3.8) | 92% (86 to 97) | 100% (100 to 100) | 90% (86 to 93) | 90% (86 to 93) |
| OSO α 0.2 | f 0.5, 4 epochs | 58% (58 to 58) | 80% (79 to 81) | 33% (31 to 35) | 91% (91 to 92) | 82% (81 to 83) | 7.8 (7.4 to 8.1) | 94% (91 to 97) | 95% (90 to 100) | 94% (92 to 97) | 94% (91 to 96) |
| Traditional | f 0, 4 epochs | 50% (50 to 50) | 100% (100 to 100) | 100% (100 to 100) | 98% (98 to 98) | 100% (100 to 100) | 1.0 (0.9 to 1.1) | 100% (100 to 100) | – | 100% (100 to 100) | 100% (100 to 100) |
| Sharing only | f 0, 4 epochs | 50% (50 to 50) | 24% (22 to 26) | 24% (22 to 26) | 93% (93 to 93) | 79% (79 to 80) | 5.3 (5.0 to 5.6) | 95% (92 to 98) | 100% (100 to 100) | 94% (91 to 96) | 91% (88 to 94) |
| OSO α 0.2 | f 0, 4 epochs | 50% (50 to 50) | 78% (77 to 79) | 26% (23 to 28) | 94% (94 to 94) | 85% (84 to 85) | 5.9 (5.6 to 6.2) | 91% (87 to 95) | 93% (82 to 100) | 91% (88 to 94) | 91% (88 to 94) |
| Traditional | all at the start | 50% (50 to 50) | 100% (100 to 100) | 100% (100 to 100) | 98% (98 to 98) | 100% (100 to 100) | 1.0 (0.9 to 1.1) | – | – | 100% (100 to 100) | 100% (100 to 100) |
| Sharing only | all at the start | 50% (50 to 50) | 24% (22 to 27) | 24% (22 to 26) | 93% (93 to 94) | 80% (79 to 81) | 5.0 (4.7 to 5.3) | 97% (94 to 99) | 88% (58 to 100) | 91% (88 to 94) | 93% (91 to 96) |
| OSO α 0.2 | all at the start | 50% (50 to 50) | 78% (77 to 79) | 27% (25 to 29) | 94% (93 to 94) | 84% (84 to 85) | 6.3 (6.0 to 6.6) | 92% (88 to 96) | 97% (90 to 100) | 92% (89 to 95) | 89% (86 to 92) |
| Traditional | equal, each round | 50% (50 to 50) | 100% (100 to 100) | 100% (100 to 100) | 98% (98 to 98) | 100% (100 to 100) | 1.1 (1.0 to 1.2) | 100% (100 to 100) | – | 100% (100 to 100) | 100% (100 to 100) |
| Sharing only | equal, each round | 50% (50 to 50) | 25% (23 to 27) | 24% (22 to 26) | 93% (93 to 94) | 79% (78 to 80) | 5.2 (4.9 to 5.5) | 94% (90 to 97) | 100% (100 to 100) | 92% (89 to 95) | 89% (86 to 92) |
| OSO α 0.2 | equal, each round | 50% (50 to 50) | 78% (77 to 78) | 27% (25 to 29) | 94% (94 to 94) | 85% (84 to 85) | 6.2 (5.8 to 6.5) | 92% (88 to 96) | 92% (81 to 100) | 92% (89 to 95) | 91% (88 to 94) |

## Hubs

Proved: share of runs where any lab proved it. Same lab: of the targets below it that were proved, the share proved first by the lab that proved the hub (a quarter if it does not matter). Flow-back: bounty money that reached the hub through targets above it, per run.

| Hub (targets below) | Setup | Money | Proved | Published | Same lab | Flow-back |
| --- | --- | --- | --- | --- | --- | --- |
| T-14 (6) | Traditional | f 0.5, 4 epochs | 1% (0 to 2) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-14 (6) | Sharing only | f 0.5, 4 epochs | 25% (21 to 29) | 25% (21 to 29) | 20% (13 to 27) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | f 0.5, 4 epochs | 62% (57 to 67) | 62% (57 to 67) | 26% (21 to 31) | 61 (52 to 69) |
| T-14 (6) | Traditional | f 0, 4 epochs | 1% (0 to 1) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-14 (6) | Sharing only | f 0, 4 epochs | 52% (47 to 56) | 52% (47 to 56) | 15% (11 to 20) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | f 0, 4 epochs | 42% (37 to 47) | 42% (37 to 47) | 18% (12 to 24) | 47 (38 to 55) |
| T-14 (6) | Traditional | all at the start | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-14 (6) | Sharing only | all at the start | 43% (38 to 48) | 43% (38 to 48) | 22% (16 to 27) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | all at the start | 46% (41 to 51) | 46% (41 to 51) | 17% (12 to 22) | 49 (41 to 58) |
| T-14 (6) | Traditional | equal, each round | 1% (0 to 1) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-14 (6) | Sharing only | equal, each round | 47% (42 to 51) | 47% (42 to 51) | 13% (9 to 17) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | equal, each round | 46% (41 to 50) | 46% (41 to 50) | 15% (11 to 20) | 48 (40 to 56) |
| T-29 (5) | Traditional | f 0.5, 4 epochs | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | Sharing only | f 0.5, 4 epochs | 2% (0 to 3) | 2% (0 to 3) | 0% | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | f 0.5, 4 epochs | 16% (12 to 19) | 16% (12 to 19) | 35% (6 to 63) | 67 (25 to 109) |
| T-29 (5) | Traditional | f 0, 4 epochs | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | Sharing only | f 0, 4 epochs | 1% (0 to 2) | 1% (0 to 2) | 0% | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | f 0, 4 epochs | 7% (4 to 9) | 7% (4 to 9) | 40% (0 to 100) | 25 (2 to 47) |
| T-29 (5) | Traditional | all at the start | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | Sharing only | all at the start | 2% (1 to 3) | 2% (1 to 3) | – | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | all at the start | 8% (5 to 10) | 8% (5 to 10) | 40% (0 to 100) | 22 (2 to 42) |
| T-29 (5) | Traditional | equal, each round | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | Sharing only | equal, each round | 3% (1 to 4) | 3% (1 to 4) | 33% (0 to 100) | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | equal, each round | 7% (4 to 9) | 7% (4 to 9) | 29% (0 to 74) | 29 (7 to 51) |
| T-24 (7) | Traditional | f 0.5, 4 epochs | 22% (18 to 26) | 1% (0 to 2) | 100% (100 to 100) | 0 (0 to 0) |
| T-24 (7) | Sharing only | f 0.5, 4 epochs | 81% (77 to 84) | 81% (77 to 84) | 17% (13 to 21) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | f 0.5, 4 epochs | 91% (88 to 94) | 91% (88 to 94) | 18% (14 to 22) | 111 (104 to 119) |
| T-24 (7) | Traditional | f 0, 4 epochs | 4% (2 to 6) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-24 (7) | Sharing only | f 0, 4 epochs | 92% (90 to 95) | 92% (90 to 95) | 15% (12 to 19) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | f 0, 4 epochs | 86% (83 to 89) | 86% (83 to 89) | 17% (13 to 21) | 104 (97 to 110) |
| T-24 (7) | Traditional | all at the start | 5% (3 to 7) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-24 (7) | Sharing only | all at the start | 93% (90 to 95) | 93% (90 to 95) | 13% (9 to 16) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | all at the start | 88% (85 to 91) | 88% (85 to 91) | 19% (15 to 23) | 102 (95 to 109) |
| T-24 (7) | Traditional | equal, each round | 5% (3 to 7) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-24 (7) | Sharing only | equal, each round | 92% (89 to 94) | 92% (89 to 94) | 14% (11 to 17) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | equal, each round | 86% (82 to 89) | 86% (82 to 89) | 16% (12 to 19) | 105 (98 to 112) |
| T-05 (10) | Traditional | f 0.5, 4 epochs | 50% (45 to 55) | 0% (0 to 1) | 100% | 0 (0 to 0) |
| T-05 (10) | Sharing only | f 0.5, 4 epochs | 96% (94 to 98) | 96% (94 to 98) | 13% (9 to 17) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | f 0.5, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 22% (19 to 26) | 35 (32 to 38) |
| T-05 (10) | Traditional | f 0, 4 epochs | 32% (27 to 37) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-05 (10) | Sharing only | f 0, 4 epochs | 99% (98 to 100) | 99% (98 to 100) | 15% (12 to 18) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | f 0, 4 epochs | 100% (99 to 100) | 100% (99 to 100) | 19% (15 to 22) | 28 (25 to 30) |
| T-05 (10) | Traditional | all at the start | 36% (31 to 41) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-05 (10) | Sharing only | all at the start | 98% (97 to 99) | 98% (97 to 99) | 17% (14 to 20) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | all at the start | 99% (98 to 100) | 99% (98 to 100) | 19% (15 to 22) | 29 (26 to 32) |
| T-05 (10) | Traditional | equal, each round | 33% (29 to 38) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-05 (10) | Sharing only | equal, each round | 100% (99 to 100) | 100% (99 to 100) | 14% (11 to 16) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | equal, each round | 100% (99 to 100) | 100% (99 to 100) | 21% (17 to 24) | 31 (28 to 33) |

## Does money move to hub authors?

The hub author's share of the money released after the hub was published (a quarter is an equal split), and of all earnings. Only runs where the hub was published.

| Hub | Setup | Money share after it, f 0.5 | Earnings share, f 0.5 | Money share after it, f 0 in 4 epochs |
| --- | --- | --- | --- | --- |
| T-14 | Traditional | – | – | – |
| T-14 | Sharing only | 22% (17 to 27) | 20% (15 to 25) | 25% (25 to 25) |
| T-14 | OSO α 0.2 | 31% (30 to 33) | 41% (40 to 43) | 25% (25 to 25) |
| T-29 | Traditional | – | – | – |
| T-29 | Sharing only | – | 4% (0 to 9) | – |
| T-29 | OSO α 0.2 | 38% (0 to 100) | 42% (39 to 45) | 25% (25 to 25) |
| T-24 | Traditional | – | 100% (100 to 100) | – |
| T-24 | Sharing only | 23% (20 to 26) | 17% (14 to 20) | 25% (25 to 25) |
| T-24 | OSO α 0.2 | 31% (30 to 32) | 40% (39 to 42) | 25% (25 to 25) |
| T-05 | Traditional | – | 100% | – |
| T-05 | Sharing only | 22% (21 to 24) | 14% (11 to 16) | 25% (25 to 25) |
| T-05 | OSO α 0.2 | 29% (28 to 29) | 39% (38 to 41) | 25% (25 to 25) |

Richest lab's share of all money: Traditional 33% (33 to 33); Sharing only 36% (36 to 37); OSO α 0.2 30% (30 to 30) (f 0.5, 4 epochs).

Command: `node scripts/sim-nt3.ts --seeds 400 --eta 0.6 --x 5347 --labs 2s2w --gap 0.1`.

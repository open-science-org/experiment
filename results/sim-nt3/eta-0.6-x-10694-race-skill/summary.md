# The nt3 tree in the simulation (η 0.6)

142 results, 23 targets; 4 identical labs; 40 rounds; money 10694 (one pass: the expected attempts to prove each result once); success p = 0.5 · 0.6^(level − 1); no knowledge reward, m 0, bounty 4 · 2^(depth − 1). A lab spends at most 134 a round (twice the even rate), the rest carried over. Check: labs count their chance of being first by skill (race skill). 400 runs per row; ranges are 95% (Student t).

Money: **f 0.5, 4 epochs** follows earnings; **f 0, 4 epochs** is its clean control (the same 4 releases, split equally); **all at the start** is how the Lean fixed-budget runs work; **equal, each round** is kept for reference.

## Targets proved (of 23)

| Setup | f 0.5, 4 epochs | f 0, 4 epochs | all at the start | equal, each round |
| --- | --- | --- | --- | --- |
| Traditional | 7.8 (7.5 to 8.1) | 5.5 (5.2 to 5.7) | 5.3 (5.1 to 5.5) | 5.5 (5.2 to 5.7) |
| Sharing only | 21.5 (21.3 to 21.7) | 21.7 (21.5 to 21.9) | 21.6 (21.4 to 21.8) | 21.6 (21.5 to 21.8) |
| OSO α 0.2 | 21.6 (21.4 to 21.8) | 21.6 (21.4 to 21.8) | 21.6 (21.4 to 21.8) | 21.5 (21.3 to 21.7) |

## Gaps in targets proved

| Gap | f 0.5, 4 epochs | f 0, 4 epochs | all at the start | equal, each round |
| --- | --- | --- | --- | --- |
| Sharing − traditional | +13.8 (13.4 to 14.1) | +16.2 (15.9 to 16.5) | +16.3 (16.0 to 16.6) | +16.2 (15.9 to 16.5) |
| OSO − sharing | +0.1 (-0.2 to 0.3) | -0.1 (-0.4 to 0.2) | -0.1 (-0.3 to 0.2) | -0.1 (-0.4 to 0.1) |
| OSO − traditional | +13.8 (13.5 to 14.2) | +16.1 (15.8 to 16.4) | +16.3 (16.0 to 16.6) | +16.1 (15.7 to 16.4) |

## Hubs

Proved: share of runs where any lab proved it. Same lab: of the targets below it that were proved, the share proved first by the lab that proved the hub (a quarter if it does not matter). Flow-back: bounty money that reached the hub through targets above it, per run.

| Hub (targets below) | Setup | Money | Proved | Published | Same lab | Flow-back |
| --- | --- | --- | --- | --- | --- | --- |
| T-14 (6) | Traditional | f 0.5, 4 epochs | 94% (91 to 96) | 76% (71 to 80) | 84% (80 to 87) | 0 (0 to 0) |
| T-14 (6) | Sharing only | f 0.5, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 29% (27 to 31) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | f 0.5, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 24% (22 to 26) | 407 (402 to 411) |
| T-14 (6) | Traditional | f 0, 4 epochs | 76% (72 to 80) | 36% (31 to 40) | 60% (53 to 66) | 0 (0 to 0) |
| T-14 (6) | Sharing only | f 0, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 25% (23 to 26) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | f 0, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 26% (24 to 28) | 409 (405 to 414) |
| T-14 (6) | Traditional | all at the start | 75% (70 to 79) | 32% (27 to 37) | 60% (53 to 67) | 0 (0 to 0) |
| T-14 (6) | Sharing only | all at the start | 100% (100 to 100) | 100% (100 to 100) | 24% (22 to 25) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | all at the start | 100% (100 to 100) | 100% (100 to 100) | 24% (22 to 26) | 409 (405 to 413) |
| T-14 (6) | Traditional | equal, each round | 75% (71 to 79) | 36% (31 to 40) | 57% (50 to 63) | 0 (0 to 0) |
| T-14 (6) | Sharing only | equal, each round | 100% (100 to 100) | 100% (100 to 100) | 26% (24 to 28) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | equal, each round | 100% (100 to 100) | 100% (100 to 100) | 26% (25 to 28) | 410 (406 to 414) |
| T-29 (5) | Traditional | f 0.5, 4 epochs | 36% (32 to 41) | 12% (8 to 15) | 98% (93 to 100) | 0 (0 to 0) |
| T-29 (5) | Sharing only | f 0.5, 4 epochs | 100% (99 to 100) | 100% (99 to 100) | 31% (28 to 34) | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | f 0.5, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 25% (23 to 27) | 6720 (6527 to 6913) |
| T-29 (5) | Traditional | f 0, 4 epochs | 6% (4 to 8) | 1% (0 to 1) | 75% (0 to 100) | 0 (0 to 0) |
| T-29 (5) | Sharing only | f 0, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 24% (21 to 26) | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | f 0, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 23% (21 to 25) | 6609 (6406 to 6813) |
| T-29 (5) | Traditional | all at the start | 4% (2 to 6) | 0% (0 to 1) | 50% | 0 (0 to 0) |
| T-29 (5) | Sharing only | all at the start | 100% (100 to 100) | 100% (100 to 100) | 26% (24 to 28) | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | all at the start | 100% (100 to 100) | 100% (100 to 100) | 25% (23 to 28) | 6650 (6457 to 6843) |
| T-29 (5) | Traditional | equal, each round | 6% (3 to 8) | 1% (0 to 2) | 100% (100 to 100) | 0 (0 to 0) |
| T-29 (5) | Sharing only | equal, each round | 100% (99 to 100) | 100% (99 to 100) | 25% (22 to 27) | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | equal, each round | 100% (100 to 100) | 100% (100 to 100) | 25% (23 to 27) | 6552 (6351 to 6752) |
| T-24 (7) | Traditional | f 0.5, 4 epochs | 100% (100 to 100) | 97% (95 to 98) | 68% (64 to 72) | 0 (0 to 0) |
| T-24 (7) | Sharing only | f 0.5, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 24% (22 to 26) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | f 0.5, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 25% (23 to 27) | 706 (691 to 721) |
| T-24 (7) | Traditional | f 0, 4 epochs | 100% (100 to 100) | 89% (86 to 92) | 43% (39 to 48) | 0 (0 to 0) |
| T-24 (7) | Sharing only | f 0, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 25% (23 to 27) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | f 0, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 25% (23 to 27) | 695 (679 to 710) |
| T-24 (7) | Traditional | all at the start | 100% (100 to 100) | 90% (86 to 93) | 45% (40 to 50) | 0 (0 to 0) |
| T-24 (7) | Sharing only | all at the start | 100% (100 to 100) | 100% (100 to 100) | 25% (23 to 26) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | all at the start | 100% (100 to 100) | 100% (100 to 100) | 25% (23 to 27) | 695 (680 to 710) |
| T-24 (7) | Traditional | equal, each round | 100% (99 to 100) | 92% (89 to 94) | 39% (35 to 44) | 0 (0 to 0) |
| T-24 (7) | Sharing only | equal, each round | 100% (100 to 100) | 100% (100 to 100) | 25% (23 to 27) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | equal, each round | 100% (100 to 100) | 100% (100 to 100) | 26% (24 to 28) | 693 (679 to 708) |
| T-05 (10) | Traditional | f 0.5, 4 epochs | 100% (100 to 100) | 92% (90 to 95) | 48% (43 to 53) | 0 (0 to 0) |
| T-05 (10) | Sharing only | f 0.5, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 26% (24 to 27) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | f 0.5, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 25% (24 to 27) | 165 (164 to 166) |
| T-05 (10) | Traditional | f 0, 4 epochs | 100% (100 to 100) | 72% (67 to 76) | 34% (29 to 38) | 0 (0 to 0) |
| T-05 (10) | Sharing only | f 0, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 25% (24 to 26) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | f 0, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 24% (23 to 26) | 166 (164 to 167) |
| T-05 (10) | Traditional | all at the start | 100% (100 to 100) | 67% (62 to 71) | 37% (33 to 42) | 0 (0 to 0) |
| T-05 (10) | Sharing only | all at the start | 100% (100 to 100) | 100% (100 to 100) | 24% (23 to 26) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | all at the start | 100% (100 to 100) | 100% (100 to 100) | 25% (23 to 26) | 165 (164 to 167) |
| T-05 (10) | Traditional | equal, each round | 100% (100 to 100) | 70% (65 to 74) | 37% (32 to 41) | 0 (0 to 0) |
| T-05 (10) | Sharing only | equal, each round | 100% (100 to 100) | 100% (100 to 100) | 24% (22 to 25) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | equal, each round | 100% (100 to 100) | 100% (100 to 100) | 25% (24 to 26) | 166 (164 to 167) |

## Does money move to hub authors?

The hub author's share of the money released after the hub was published (a quarter is an equal split), and of all earnings. Only runs where the hub was published.

| Hub | Setup | Money share after it, f 0.5 | Earnings share, f 0.5 | Money share after it, f 0 in 4 epochs |
| --- | --- | --- | --- | --- |
| T-14 | Traditional | 59% (57 to 61) | 85% (82 to 87) | 25% (25 to 25) |
| T-14 | Sharing only | 27% (26 to 28) | 28% (26 to 30) | 25% (25 to 25) |
| T-14 | OSO α 0.2 | 25% (25 to 26) | 26% (25 to 26) | 25% (25 to 25) |
| T-29 | Traditional | – | 96% (95 to 97) | – |
| T-29 | Sharing only | 30% (29 to 31) | 32% (30 to 34) | 25% (25 to 25) |
| T-29 | OSO α 0.2 | 27% (27 to 28) | 31% (30 to 32) | 25% (25 to 25) |
| T-24 | Traditional | 60% (59 to 61) | 85% (83 to 87) | 25% (25 to 25) |
| T-24 | Sharing only | 25% (24 to 26) | 24% (22 to 26) | 25% (25 to 25) |
| T-24 | OSO α 0.2 | 25% (25 to 26) | 26% (25 to 26) | 25% (25 to 25) |
| T-05 | Traditional | 59% (58 to 61) | 80% (77 to 83) | 25% (25 to 25) |
| T-05 | Sharing only | 25% (24 to 26) | 24% (22 to 26) | 25% (25 to 25) |
| T-05 | OSO α 0.2 | 25% (25 to 26) | 25% (24 to 26) | 25% (25 to 25) |

Richest lab's share of all money: Traditional 41% (41 to 42); Sharing only 39% (38 to 39); OSO α 0.2 29% (29 to 29) (f 0.5, 4 epochs).

Command: `node scripts/sim-nt3.ts --seeds 400 --eta 0.6 --x 10694 --race skill`.

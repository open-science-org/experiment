# The nt3 tree in the simulation (η 0.6)

142 results, 23 targets; 4 identical labs; 40 rounds; money 10694 (one pass: the expected attempts to prove each result once); success p = 0.5 · 0.6^(level − 1); no knowledge reward, m 0, bounty 4 · 2^(depth − 1). A lab spends at most 134 a round (twice the even rate), the rest carried over. 400 runs per row; ranges are 95% (Student t).

Money: **f 0.5, 4 epochs** follows earnings; **f 0, 4 epochs** is its clean control (the same 4 releases, split equally); **all at the start** is how the Lean fixed-budget runs work; **equal, each round** is kept for reference.

## Targets proved (of 23)

| Setup | f 0.5, 4 epochs | f 0, 4 epochs | all at the start | equal, each round |
| --- | --- | --- | --- | --- |
| Traditional | 7.9 (7.6 to 8.2) | 5.4 (5.2 to 5.7) | 5.1 (4.9 to 5.4) | 5.3 (5.0 to 5.5) |
| Sharing only | 21.5 (21.3 to 21.7) | 21.7 (21.5 to 21.9) | 21.6 (21.4 to 21.8) | 21.6 (21.5 to 21.8) |
| OSO α 0.2 | 21.6 (21.4 to 21.8) | 21.6 (21.4 to 21.8) | 21.5 (21.3 to 21.7) | 21.6 (21.4 to 21.8) |

## Gaps in targets proved

| Gap | f 0.5, 4 epochs | f 0, 4 epochs | all at the start | equal, each round |
| --- | --- | --- | --- | --- |
| Sharing − traditional | +13.6 (13.2 to 13.9) | +16.3 (16.0 to 16.6) | +16.5 (16.2 to 16.8) | +16.4 (16.1 to 16.7) |
| OSO − sharing | +0.1 (-0.2 to 0.4) | -0.1 (-0.3 to 0.2) | -0.1 (-0.4 to 0.1) | -0.1 (-0.4 to 0.2) |
| OSO − traditional | +13.7 (13.3 to 14.0) | +16.2 (15.9 to 16.5) | +16.3 (16.0 to 16.6) | +16.3 (16.0 to 16.6) |

## Hubs

Proved: share of runs where any lab proved it. Same lab: of the targets below it that were proved, the share proved first by the lab that proved the hub (a quarter if it does not matter). Flow-back: bounty money that reached the hub through targets above it, per run.

| Hub (targets below) | Setup | Money | Proved | Published | Same lab | Flow-back |
| --- | --- | --- | --- | --- | --- | --- |
| T-14 (6) | Traditional | f 0.5, 4 epochs | 93% (90 to 96) | 74% (69 to 78) | 84% (81 to 88) | 0 (0 to 0) |
| T-14 (6) | Sharing only | f 0.5, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 29% (27 to 31) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | f 0.5, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 24% (22 to 26) | 407 (402 to 411) |
| T-14 (6) | Traditional | f 0, 4 epochs | 75% (71 to 79) | 34% (29 to 38) | 59% (52 to 65) | 0 (0 to 0) |
| T-14 (6) | Sharing only | f 0, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 25% (23 to 26) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | f 0, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 25% (23 to 27) | 407 (402 to 411) |
| T-14 (6) | Traditional | all at the start | 75% (70 to 79) | 34% (29 to 38) | 63% (57 to 70) | 0 (0 to 0) |
| T-14 (6) | Sharing only | all at the start | 100% (100 to 100) | 100% (100 to 100) | 24% (22 to 25) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | all at the start | 100% (100 to 100) | 100% (100 to 100) | 24% (22 to 25) | 407 (403 to 411) |
| T-14 (6) | Traditional | equal, each round | 73% (69 to 78) | 34% (29 to 38) | 62% (55 to 69) | 0 (0 to 0) |
| T-14 (6) | Sharing only | equal, each round | 100% (100 to 100) | 100% (100 to 100) | 26% (24 to 28) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | equal, each round | 100% (100 to 100) | 100% (100 to 100) | 24% (22 to 26) | 408 (404 to 412) |
| T-29 (5) | Traditional | f 0.5, 4 epochs | 37% (32 to 41) | 12% (9 to 15) | 98% (96 to 100) | 0 (0 to 0) |
| T-29 (5) | Sharing only | f 0.5, 4 epochs | 100% (99 to 100) | 100% (99 to 100) | 31% (28 to 34) | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | f 0.5, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 27% (25 to 29) | 6742 (6555 to 6929) |
| T-29 (5) | Traditional | f 0, 4 epochs | 6% (4 to 8) | 1% (0 to 2) | 100% (100 to 100) | 0 (0 to 0) |
| T-29 (5) | Sharing only | f 0, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 24% (21 to 26) | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | f 0, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 28% (25 to 30) | 6772 (6584 to 6960) |
| T-29 (5) | Traditional | all at the start | 4% (2 to 6) | 0% (0 to 1) | 100% | 0 (0 to 0) |
| T-29 (5) | Sharing only | all at the start | 100% (100 to 100) | 100% (100 to 100) | 26% (24 to 28) | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | all at the start | 100% (100 to 100) | 100% (100 to 100) | 26% (23 to 28) | 6560 (6359 to 6761) |
| T-29 (5) | Traditional | equal, each round | 5% (3 to 7) | 1% (0 to 2) | 100% (100 to 100) | 0 (0 to 0) |
| T-29 (5) | Sharing only | equal, each round | 100% (99 to 100) | 100% (99 to 100) | 25% (22 to 27) | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | equal, each round | 100% (100 to 100) | 100% (100 to 100) | 26% (24 to 29) | 6697 (6498 to 6896) |
| T-24 (7) | Traditional | f 0.5, 4 epochs | 100% (100 to 100) | 98% (97 to 99) | 75% (71 to 79) | 0 (0 to 0) |
| T-24 (7) | Sharing only | f 0.5, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 24% (22 to 26) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | f 0.5, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 25% (23 to 27) | 704 (690 to 718) |
| T-24 (7) | Traditional | f 0, 4 epochs | 100% (100 to 100) | 93% (90 to 95) | 45% (40 to 49) | 0 (0 to 0) |
| T-24 (7) | Sharing only | f 0, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 25% (23 to 27) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | f 0, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 25% (23 to 26) | 702 (687 to 717) |
| T-24 (7) | Traditional | all at the start | 100% (100 to 100) | 91% (88 to 93) | 44% (40 to 49) | 0 (0 to 0) |
| T-24 (7) | Sharing only | all at the start | 100% (100 to 100) | 100% (100 to 100) | 25% (23 to 26) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | all at the start | 100% (100 to 100) | 100% (100 to 100) | 25% (23 to 27) | 697 (681 to 712) |
| T-24 (7) | Traditional | equal, each round | 100% (99 to 100) | 90% (87 to 93) | 45% (40 to 49) | 0 (0 to 0) |
| T-24 (7) | Sharing only | equal, each round | 100% (100 to 100) | 100% (100 to 100) | 25% (23 to 27) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | equal, each round | 100% (100 to 100) | 100% (100 to 100) | 25% (23 to 27) | 702 (687 to 717) |
| T-05 (10) | Traditional | f 0.5, 4 epochs | 100% (100 to 100) | 93% (90 to 95) | 50% (45 to 54) | 0 (0 to 0) |
| T-05 (10) | Sharing only | f 0.5, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 26% (24 to 27) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | f 0.5, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 23% (22 to 25) | 165 (164 to 166) |
| T-05 (10) | Traditional | f 0, 4 epochs | 100% (100 to 100) | 70% (65 to 74) | 34% (30 to 39) | 0 (0 to 0) |
| T-05 (10) | Sharing only | f 0, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 25% (24 to 26) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | f 0, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 24% (22 to 25) | 165 (164 to 167) |
| T-05 (10) | Traditional | all at the start | 100% (100 to 100) | 66% (61 to 70) | 35% (31 to 40) | 0 (0 to 0) |
| T-05 (10) | Sharing only | all at the start | 100% (100 to 100) | 100% (100 to 100) | 24% (23 to 26) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | all at the start | 100% (100 to 100) | 100% (100 to 100) | 25% (24 to 27) | 165 (164 to 166) |
| T-05 (10) | Traditional | equal, each round | 100% (100 to 100) | 68% (64 to 73) | 33% (29 to 37) | 0 (0 to 0) |
| T-05 (10) | Sharing only | equal, each round | 100% (100 to 100) | 100% (100 to 100) | 24% (22 to 25) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | equal, each round | 100% (100 to 100) | 100% (100 to 100) | 24% (22 to 25) | 165 (164 to 167) |

## Does money move to hub authors?

The hub author's share of the money released after the hub was published (a quarter is an equal split), and of all earnings. Only runs where the hub was published.

| Hub | Setup | Money share after it, f 0.5 | Earnings share, f 0.5 | Money share after it, f 0 in 4 epochs |
| --- | --- | --- | --- | --- |
| T-14 | Traditional | 59% (56 to 61) | 85% (82 to 87) | 25% (25 to 25) |
| T-14 | Sharing only | 27% (26 to 28) | 28% (26 to 30) | 25% (25 to 25) |
| T-14 | OSO α 0.2 | 25% (25 to 26) | 25% (24 to 26) | 25% (25 to 25) |
| T-29 | Traditional | – | 95% (92 to 97) | – |
| T-29 | Sharing only | 30% (29 to 31) | 32% (30 to 34) | 25% (25 to 25) |
| T-29 | OSO α 0.2 | 28% (27 to 28) | 32% (31 to 32) | 25% (25 to 25) |
| T-24 | Traditional | 60% (59 to 61) | 85% (83 to 87) | 25% (25 to 25) |
| T-24 | Sharing only | 25% (24 to 26) | 24% (22 to 26) | 25% (25 to 25) |
| T-24 | OSO α 0.2 | 26% (25 to 26) | 26% (25 to 27) | 25% (25 to 25) |
| T-05 | Traditional | 60% (59 to 61) | 81% (79 to 84) | 25% (25 to 25) |
| T-05 | Sharing only | 25% (24 to 26) | 24% (22 to 26) | 25% (25 to 25) |
| T-05 | OSO α 0.2 | 25% (25 to 25) | 25% (24 to 26) | 25% (25 to 25) |

Richest lab's share of all money: Traditional 42% (41 to 42); Sharing only 39% (38 to 39); OSO α 0.2 29% (29 to 29) (f 0.5, 4 epochs).

Command: `node scripts/sim-nt3.ts --seeds 400 --eta 0.6 --x 10694`.

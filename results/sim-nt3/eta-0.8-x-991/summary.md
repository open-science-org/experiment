# The nt3 tree in the simulation (η 0.8)

142 results, 23 targets; 4 identical labs; 40 rounds; money 991 (one pass: the expected attempts to prove each result once); success p = 0.5 · 0.8^(level − 1); no knowledge reward, m 0, bounty 4 · 2^(depth − 1). A lab spends at most 12 a round (twice the even rate), the rest carried over. 400 runs per row; ranges are 95% (Student t).

Money: **f 0.5, 4 epochs** follows earnings; **f 0, 4 epochs** is its clean control (the same 4 releases, split equally); **all at the start** is how the Lean fixed-budget runs work; **equal, each round** is kept for reference.

## Targets proved (of 23)

| Setup | f 0.5, 4 epochs | f 0, 4 epochs | all at the start | equal, each round |
| --- | --- | --- | --- | --- |
| Traditional | 0.4 (0.4 to 0.5) | 0.4 (0.4 to 0.5) | 0.4 (0.3 to 0.4) | 0.4 (0.4 to 0.5) |
| Sharing only | 18.1 (17.6 to 18.6) | 19.9 (19.5 to 20.3) | 20.1 (19.7 to 20.5) | 19.7 (19.3 to 20.1) |
| OSO α 0.2 | 19.9 (19.5 to 20.3) | 20.0 (19.6 to 20.4) | 20.0 (19.6 to 20.4) | 19.7 (19.3 to 20.1) |

## Gaps in targets proved

| Gap | f 0.5, 4 epochs | f 0, 4 epochs | all at the start | equal, each round |
| --- | --- | --- | --- | --- |
| Sharing − traditional | +17.7 (17.2 to 18.2) | +19.5 (19.1 to 19.9) | +19.7 (19.3 to 20.1) | +19.3 (18.9 to 19.7) |
| OSO − sharing | +1.9 (1.2 to 2.5) | +0.1 (-0.5 to 0.7) | -0.1 (-0.7 to 0.4) | +0.0 (-0.6 to 0.6) |
| OSO − traditional | +19.5 (19.1 to 19.9) | +19.6 (19.2 to 20.0) | +19.6 (19.2 to 20.0) | +19.3 (18.9 to 19.7) |

## Hubs

Proved: share of runs where any lab proved it. Same lab: of the targets below it that were proved, the share proved first by the lab that proved the hub (a quarter if it does not matter). Flow-back: bounty money that reached the hub through targets above it, per run.

| Hub (targets below) | Setup | Money | Proved | Published | Same lab | Flow-back |
| --- | --- | --- | --- | --- | --- | --- |
| T-14 (6) | Traditional | f 0.5, 4 epochs | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-14 (6) | Sharing only | f 0.5, 4 epochs | 94% (92 to 96) | 94% (92 to 96) | 38% (34 to 41) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | f 0.5, 4 epochs | 100% (99 to 100) | 100% (99 to 100) | 26% (24 to 28) | 249 (240 to 258) |
| T-14 (6) | Traditional | f 0, 4 epochs | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-14 (6) | Sharing only | f 0, 4 epochs | 98% (96 to 99) | 98% (96 to 99) | 23% (21 to 25) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | f 0, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 23% (21 to 25) | 251 (242 to 261) |
| T-14 (6) | Traditional | all at the start | 0% (0 to 1) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-14 (6) | Sharing only | all at the start | 99% (98 to 100) | 99% (98 to 100) | 24% (22 to 26) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | all at the start | 100% (99 to 100) | 100% (99 to 100) | 24% (22 to 26) | 245 (235 to 254) |
| T-14 (6) | Traditional | equal, each round | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-14 (6) | Sharing only | equal, each round | 98% (96 to 99) | 98% (96 to 99) | 25% (22 to 27) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | equal, each round | 100% (99 to 100) | 100% (99 to 100) | 25% (23 to 28) | 247 (237 to 256) |
| T-29 (5) | Traditional | f 0.5, 4 epochs | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | Sharing only | f 0.5, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 34% (32 to 37) | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | f 0.5, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 27% (25 to 29) | 4967 (4881 to 5052) |
| T-29 (5) | Traditional | f 0, 4 epochs | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | Sharing only | f 0, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 24% (22 to 25) | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | f 0, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 25% (23 to 27) | 5017 (4944 to 5090) |
| T-29 (5) | Traditional | all at the start | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | Sharing only | all at the start | 100% (99 to 100) | 100% (99 to 100) | 26% (24 to 28) | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | all at the start | 100% (100 to 100) | 100% (100 to 100) | 26% (24 to 28) | 5001 (4916 to 5085) |
| T-29 (5) | Traditional | equal, each round | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | Sharing only | equal, each round | 100% (100 to 100) | 100% (100 to 100) | 23% (22 to 25) | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | equal, each round | 100% (100 to 100) | 100% (100 to 100) | 23% (21 to 25) | 5032 (4961 to 5103) |
| T-24 (7) | Traditional | f 0.5, 4 epochs | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-24 (7) | Sharing only | f 0.5, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 28% (26 to 31) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | f 0.5, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 26% (24 to 28) | 432 (425 to 439) |
| T-24 (7) | Traditional | f 0, 4 epochs | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-24 (7) | Sharing only | f 0, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 25% (24 to 27) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | f 0, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 27% (25 to 28) | 433 (426 to 440) |
| T-24 (7) | Traditional | all at the start | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-24 (7) | Sharing only | all at the start | 100% (100 to 100) | 100% (100 to 100) | 23% (21 to 24) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | all at the start | 100% (100 to 100) | 100% (100 to 100) | 25% (24 to 27) | 434 (427 to 441) |
| T-24 (7) | Traditional | equal, each round | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-24 (7) | Sharing only | equal, each round | 100% (100 to 100) | 100% (100 to 100) | 25% (23 to 27) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | equal, each round | 100% (100 to 100) | 100% (100 to 100) | 25% (24 to 27) | 434 (427 to 440) |
| T-05 (10) | Traditional | f 0.5, 4 epochs | 4% (2 to 6) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-05 (10) | Sharing only | f 0.5, 4 epochs | 100% (99 to 100) | 100% (99 to 100) | 30% (27 to 33) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | f 0.5, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 26% (24 to 28) | 82 (80 to 85) |
| T-05 (10) | Traditional | f 0, 4 epochs | 4% (2 to 6) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-05 (10) | Sharing only | f 0, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 25% (23 to 27) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | f 0, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 24% (22 to 25) | 83 (80 to 86) |
| T-05 (10) | Traditional | all at the start | 2% (1 to 3) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-05 (10) | Sharing only | all at the start | 100% (100 to 100) | 100% (100 to 100) | 26% (24 to 28) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | all at the start | 100% (100 to 100) | 100% (100 to 100) | 25% (23 to 27) | 82 (80 to 85) |
| T-05 (10) | Traditional | equal, each round | 2% (0 to 3) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-05 (10) | Sharing only | equal, each round | 100% (100 to 100) | 100% (100 to 100) | 24% (22 to 26) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | equal, each round | 100% (100 to 100) | 100% (100 to 100) | 25% (24 to 27) | 80 (78 to 83) |

## Does money move to hub authors?

The hub author's share of the money released after the hub was published (a quarter is an equal split), and of all earnings. Only runs where the hub was published.

| Hub | Setup | Money share after it, f 0.5 | Earnings share, f 0.5 | Money share after it, f 0 in 4 epochs |
| --- | --- | --- | --- | --- |
| T-14 | Traditional | – | – | – |
| T-14 | Sharing only | 32% (29 to 35) | 34% (31 to 36) | 25% (25 to 25) |
| T-14 | OSO α 0.2 | 26% (26 to 27) | 27% (26 to 28) | 25% (25 to 25) |
| T-29 | Traditional | – | – | – |
| T-29 | Sharing only | 35% (33 to 37) | 35% (32 to 38) | 25% (25 to 25) |
| T-29 | OSO α 0.2 | 27% (27 to 28) | 30% (29 to 31) | 25% (25 to 25) |
| T-24 | Traditional | – | – | – |
| T-24 | Sharing only | 28% (27 to 30) | 28% (26 to 31) | 25% (25 to 25) |
| T-24 | OSO α 0.2 | 26% (25 to 26) | 26% (25 to 27) | 25% (25 to 25) |
| T-05 | Traditional | – | – | – |
| T-05 | Sharing only | 29% (27 to 31) | 30% (27 to 33) | 25% (25 to 25) |
| T-05 | OSO α 0.2 | 26% (25 to 26) | 26% (26 to 27) | 25% (25 to 25) |

Richest lab's share of all money: Traditional 25% (25 to 26); Sharing only 39% (39 to 40); OSO α 0.2 29% (28 to 29) (f 0.5, 4 epochs).

Command: `node scripts/sim-nt3.ts --seeds 400 --eta 0.8 --x 991`.

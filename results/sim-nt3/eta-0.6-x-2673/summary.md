# The nt3 tree in the simulation (η 0.6)

142 results, 23 targets; 4 identical labs; 40 rounds; money 2673 (set by hand); success p = 0.5 · 0.6^(level − 1); no knowledge reward, m 0, bounty 4 · 2^(depth − 1). A lab spends at most 33 a round (twice the even rate), the rest carried over. 400 runs per row; ranges are 95% (Student t).

Money: **f 0.5, 4 epochs** follows earnings; **f 0, 4 epochs** is its clean control (the same 4 releases, split equally); **all at the start** is how the Lean fixed-budget runs work; **equal, each round** is kept for reference.

## Targets proved (of 23)

| Setup | f 0.5, 4 epochs | f 0, 4 epochs | all at the start | equal, each round |
| --- | --- | --- | --- | --- |
| Traditional | 0.4 (0.3 to 0.4) | 0.4 (0.3 to 0.4) | 0.4 (0.3 to 0.4) | 0.4 (0.3 to 0.4) |
| Sharing only | 2.0 (1.9 to 2.1) | 2.1 (2.0 to 2.2) | 2.1 (2.0 to 2.3) | 2.0 (1.9 to 2.1) |
| OSO α 0.2 | 2.1 (2.0 to 2.2) | 2.1 (2.0 to 2.2) | 2.1 (2.0 to 2.2) | 2.0 (1.9 to 2.1) |

## Gaps in targets proved

| Gap | f 0.5, 4 epochs | f 0, 4 epochs | all at the start | equal, each round |
| --- | --- | --- | --- | --- |
| Sharing − traditional | +1.6 (1.5 to 1.7) | +1.7 (1.6 to 1.9) | +1.8 (1.6 to 1.9) | +1.6 (1.5 to 1.8) |
| OSO − sharing | +0.2 (0.0 to 0.3) | -0.0 (-0.2 to 0.1) | -0.0 (-0.2 to 0.1) | -0.0 (-0.2 to 0.2) |
| OSO − traditional | +1.8 (1.6 to 1.9) | +1.7 (1.6 to 1.8) | +1.7 (1.6 to 1.8) | +1.6 (1.5 to 1.8) |

## Hubs

Proved: share of runs where any lab proved it. Same lab: of the targets below it that were proved, the share proved first by the lab that proved the hub (a quarter if it does not matter). Flow-back: bounty money that reached the hub through targets above it, per run.

| Hub (targets below) | Setup | Money | Proved | Published | Same lab | Flow-back |
| --- | --- | --- | --- | --- | --- | --- |
| T-14 (6) | Traditional | f 0.5, 4 epochs | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-14 (6) | Sharing only | f 0.5, 4 epochs | 22% (18 to 26) | 22% (18 to 26) | 24% (8 to 40) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | f 0.5, 4 epochs | 30% (25 to 34) | 30% (25 to 34) | 21% (5 to 36) | 6 (3 to 9) |
| T-14 (6) | Traditional | f 0, 4 epochs | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-14 (6) | Sharing only | f 0, 4 epochs | 25% (21 to 30) | 25% (21 to 30) | 29% (14 to 43) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | f 0, 4 epochs | 28% (23 to 32) | 28% (23 to 32) | 32% (17 to 48) | 8 (4 to 11) |
| T-14 (6) | Traditional | all at the start | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-14 (6) | Sharing only | all at the start | 22% (18 to 26) | 22% (18 to 26) | 18% (0 to 35) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | all at the start | 29% (25 to 34) | 29% (25 to 34) | 25% (9 to 41) | 9 (5 to 12) |
| T-14 (6) | Traditional | equal, each round | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-14 (6) | Sharing only | equal, each round | 21% (17 to 25) | 21% (17 to 25) | 38% (17 to 58) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | equal, each round | 28% (23 to 32) | 28% (23 to 32) | 12% (1 to 22) | 8 (5 to 12) |
| T-29 (5) | Traditional | f 0.5, 4 epochs | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | Sharing only | f 0.5, 4 epochs | 0% (0 to 1) | 0% (0 to 1) | – | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | f 0.5, 4 epochs | 2% (1 to 4) | 2% (1 to 4) | – | 0 (0 to 0) |
| T-29 (5) | Traditional | f 0, 4 epochs | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | Sharing only | f 0, 4 epochs | 1% (0 to 1) | 1% (0 to 1) | – | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | f 0, 4 epochs | 2% (1 to 4) | 2% (1 to 4) | – | 0 (0 to 0) |
| T-29 (5) | Traditional | all at the start | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | Sharing only | all at the start | 0% (0 to 1) | 0% (0 to 1) | – | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | all at the start | 2% (0 to 3) | 2% (0 to 3) | – | 0 (0 to 0) |
| T-29 (5) | Traditional | equal, each round | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | Sharing only | equal, each round | 0% (0 to 1) | 0% (0 to 1) | – | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | equal, each round | 1% (0 to 2) | 1% (0 to 2) | – | 0 (0 to 0) |
| T-24 (7) | Traditional | f 0.5, 4 epochs | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-24 (7) | Sharing only | f 0.5, 4 epochs | 80% (76 to 83) | 80% (76 to 83) | 33% (25 to 42) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | f 0.5, 4 epochs | 76% (72 to 80) | 76% (72 to 80) | 25% (19 to 32) | 45 (39 to 50) |
| T-24 (7) | Traditional | f 0, 4 epochs | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-24 (7) | Sharing only | f 0, 4 epochs | 79% (75 to 83) | 79% (75 to 83) | 22% (15 to 28) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | f 0, 4 epochs | 73% (69 to 78) | 73% (69 to 78) | 25% (18 to 31) | 43 (38 to 48) |
| T-24 (7) | Traditional | all at the start | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-24 (7) | Sharing only | all at the start | 78% (73 to 82) | 78% (73 to 82) | 27% (20 to 34) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | all at the start | 74% (70 to 78) | 74% (70 to 78) | 26% (19 to 33) | 43 (37 to 48) |
| T-24 (7) | Traditional | equal, each round | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-24 (7) | Sharing only | equal, each round | 78% (74 to 82) | 78% (74 to 82) | 23% (16 to 30) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | equal, each round | 76% (72 to 80) | 76% (72 to 80) | 31% (24 to 39) | 42 (37 to 47) |
| T-05 (10) | Traditional | f 0.5, 4 epochs | 6% (4 to 9) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-05 (10) | Sharing only | f 0.5, 4 epochs | 94% (91 to 96) | 94% (91 to 96) | 23% (15 to 32) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | f 0.5, 4 epochs | 98% (96 to 99) | 98% (96 to 99) | 26% (18 to 34) | 6 (5 to 7) |
| T-05 (10) | Traditional | f 0, 4 epochs | 6% (3 to 8) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-05 (10) | Sharing only | f 0, 4 epochs | 93% (91 to 96) | 93% (91 to 96) | 26% (18 to 35) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | f 0, 4 epochs | 98% (97 to 100) | 98% (97 to 100) | 20% (13 to 27) | 6 (5 to 7) |
| T-05 (10) | Traditional | all at the start | 7% (4 to 9) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-05 (10) | Sharing only | all at the start | 95% (93 to 97) | 95% (93 to 97) | 25% (18 to 33) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | all at the start | 97% (95 to 98) | 97% (95 to 98) | 20% (13 to 28) | 7 (6 to 8) |
| T-05 (10) | Traditional | equal, each round | 5% (3 to 7) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-05 (10) | Sharing only | equal, each round | 96% (94 to 98) | 96% (94 to 98) | 22% (14 to 31) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | equal, each round | 98% (96 to 99) | 98% (96 to 99) | 23% (15 to 31) | 6 (5 to 7) |

## Does money move to hub authors?

The hub author's share of the money released after the hub was published (a quarter is an equal split), and of all earnings. Only runs where the hub was published.

| Hub | Setup | Money share after it, f 0.5 | Earnings share, f 0.5 | Money share after it, f 0 in 4 epochs |
| --- | --- | --- | --- | --- |
| T-14 | Traditional | – | – | – |
| T-14 | Sharing only | 27% (21 to 34) | 43% (34 to 52) | 25% (25 to 25) |
| T-14 | OSO α 0.2 | 26% (24 to 29) | 27% (25 to 29) | 25% (25 to 25) |
| T-29 | Traditional | – | – | – |
| T-29 | Sharing only | – | 0% | – |
| T-29 | OSO α 0.2 | 30% | 24% (15 to 33) | 25% |
| T-24 | Traditional | – | – | – |
| T-24 | Sharing only | 26% (23 to 28) | 39% (34 to 44) | 25% (25 to 25) |
| T-24 | OSO α 0.2 | 26% (25 to 27) | 27% (26 to 29) | 25% (25 to 25) |
| T-05 | Traditional | – | – | – |
| T-05 | Sharing only | 26% (24 to 27) | 31% (27 to 35) | 25% (25 to 25) |
| T-05 | OSO α 0.2 | 25% (24 to 25) | 26% (25 to 27) | 25% (25 to 25) |

Richest lab's share of all money: Traditional 26% (25 to 26); Sharing only 35% (34 to 35); OSO α 0.2 27% (27 to 28) (f 0.5, 4 epochs).

Command: `node scripts/sim-nt3.ts --seeds 400 --eta 0.6 --x 2673`.

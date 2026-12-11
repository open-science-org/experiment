# The nt3 tree in the simulation (η 0.8)

142 results, 23 targets; 4 identical labs; 40 rounds; money 495 (set by hand); success p = 0.5 · 0.8^(level − 1); no knowledge reward, m 0, bounty 4 · 2^(depth − 1). A lab spends at most 6 a round (twice the even rate), the rest carried over. 400 runs per row; ranges are 95% (Student t).

Money: **f 0.5, 4 epochs** follows earnings; **f 0, 4 epochs** is its clean control (the same 4 releases, split equally); **all at the start** is how the Lean fixed-budget runs work; **equal, each round** is kept for reference.

## Targets proved (of 23)

| Setup | f 0.5, 4 epochs | f 0, 4 epochs | all at the start | equal, each round |
| --- | --- | --- | --- | --- |
| Traditional | 0.0 (0.0 to 0.0) | 0.0 (0.0 to 0.0) | 0.0 (0.0 to 0.0) | 0.0 (0.0 to 0.0) |
| Sharing only | 1.4 (1.4 to 1.5) | 1.5 (1.4 to 1.6) | 1.5 (1.4 to 1.5) | 1.6 (1.5 to 1.6) |
| OSO α 0.2 | 1.7 (1.6 to 1.8) | 1.6 (1.5 to 1.7) | 1.6 (1.5 to 1.7) | 1.7 (1.6 to 1.8) |

## Gaps in targets proved

| Gap | f 0.5, 4 epochs | f 0, 4 epochs | all at the start | equal, each round |
| --- | --- | --- | --- | --- |
| Sharing − traditional | +1.4 (1.4 to 1.5) | +1.5 (1.4 to 1.6) | +1.5 (1.4 to 1.5) | +1.6 (1.5 to 1.6) |
| OSO − sharing | +0.2 (0.1 to 0.4) | +0.1 (-0.0 to 0.2) | +0.1 (0.0 to 0.2) | +0.1 (0.0 to 0.3) |
| OSO − traditional | +1.7 (1.6 to 1.8) | +1.6 (1.5 to 1.7) | +1.6 (1.5 to 1.7) | +1.7 (1.6 to 1.8) |

## Hubs

Proved: share of runs where any lab proved it. Same lab: of the targets below it that were proved, the share proved first by the lab that proved the hub (a quarter if it does not matter). Flow-back: bounty money that reached the hub through targets above it, per run.

| Hub (targets below) | Setup | Money | Proved | Published | Same lab | Flow-back |
| --- | --- | --- | --- | --- | --- | --- |
| T-14 (6) | Traditional | f 0.5, 4 epochs | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-14 (6) | Sharing only | f 0.5, 4 epochs | 2% (1 to 3) | 2% (1 to 3) | 0% | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | f 0.5, 4 epochs | 3% (1 to 5) | 3% (1 to 5) | 33% (0 to 100) | 0 (-0 to 1) |
| T-14 (6) | Traditional | f 0, 4 epochs | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-14 (6) | Sharing only | f 0, 4 epochs | 4% (2 to 5) | 4% (2 to 5) | 0% | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | f 0, 4 epochs | 4% (2 to 6) | 4% (2 to 6) | 17% (0 to 44) | 2 (0 to 3) |
| T-14 (6) | Traditional | all at the start | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-14 (6) | Sharing only | all at the start | 2% (1 to 3) | 2% (1 to 3) | 0% | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | all at the start | 3% (1 to 5) | 3% (1 to 5) | 20% (0 to 76) | 1 (0 to 1) |
| T-14 (6) | Traditional | equal, each round | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-14 (6) | Sharing only | equal, each round | 2% (0 to 3) | 2% (0 to 3) | – | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | equal, each round | 2% (0 to 3) | 2% (0 to 3) | 0% | 0 (-0 to 0) |
| T-29 (5) | Traditional | f 0.5, 4 epochs | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | Sharing only | f 0.5, 4 epochs | 1% (0 to 2) | 1% (0 to 2) | 0% | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | f 0.5, 4 epochs | 1% (0 to 2) | 1% (0 to 2) | 100% | 4 (-4 to 12) |
| T-29 (5) | Traditional | f 0, 4 epochs | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | Sharing only | f 0, 4 epochs | 2% (1 to 4) | 2% (1 to 4) | 50% (0 to 100) | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | f 0, 4 epochs | 2% (1 to 3) | 2% (1 to 3) | 33% (0 to 100) | 9 (-2 to 21) |
| T-29 (5) | Traditional | all at the start | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | Sharing only | all at the start | 3% (1 to 4) | 3% (1 to 4) | 50% | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | all at the start | 2% (1 to 3) | 2% (1 to 3) | – | 0 (0 to 0) |
| T-29 (5) | Traditional | equal, each round | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | Sharing only | equal, each round | 3% (1 to 4) | 3% (1 to 4) | 0% (0 to 0) | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | equal, each round | 3% (1 to 4) | 3% (1 to 4) | 11% (0 to 59) | 15 (-6 to 35) |
| T-24 (7) | Traditional | f 0.5, 4 epochs | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-24 (7) | Sharing only | f 0.5, 4 epochs | 56% (51 to 61) | 56% (51 to 61) | 24% (15 to 33) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | f 0.5, 4 epochs | 60% (55 to 65) | 60% (55 to 65) | 21% (15 to 27) | 25 (22 to 27) |
| T-24 (7) | Traditional | f 0, 4 epochs | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-24 (7) | Sharing only | f 0, 4 epochs | 59% (54 to 64) | 59% (54 to 64) | 21% (13 to 28) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | f 0, 4 epochs | 61% (56 to 66) | 61% (56 to 66) | 21% (15 to 27) | 25 (22 to 28) |
| T-24 (7) | Traditional | all at the start | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-24 (7) | Sharing only | all at the start | 57% (53 to 62) | 57% (53 to 62) | 24% (15 to 33) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | all at the start | 61% (56 to 66) | 61% (56 to 66) | 22% (16 to 28) | 25 (22 to 28) |
| T-24 (7) | Traditional | equal, each round | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-24 (7) | Sharing only | equal, each round | 57% (52 to 62) | 57% (52 to 62) | 27% (18 to 35) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | equal, each round | 67% (62 to 71) | 67% (62 to 71) | 20% (14 to 25) | 28 (25 to 31) |
| T-05 (10) | Traditional | f 0.5, 4 epochs | 0% (0 to 1) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-05 (10) | Sharing only | f 0.5, 4 epochs | 23% (19 to 27) | 23% (19 to 27) | 20% (0 to 76) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | f 0.5, 4 epochs | 23% (19 to 27) | 23% (19 to 27) | 13% (0 to 42) | 0 (0 to 0) |
| T-05 (10) | Traditional | f 0, 4 epochs | 0% (0 to 1) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-05 (10) | Sharing only | f 0, 4 epochs | 28% (24 to 32) | 28% (24 to 32) | 6% (0 to 20) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | f 0, 4 epochs | 24% (20 to 28) | 24% (20 to 28) | 21% (0 to 46) | 0 (0 to 0) |
| T-05 (10) | Traditional | all at the start | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-05 (10) | Sharing only | all at the start | 25% (21 to 29) | 25% (21 to 29) | 0% (0 to 0) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | all at the start | 28% (24 to 33) | 28% (24 to 33) | 11% (0 to 37) | 0 (0 to 0) |
| T-05 (10) | Traditional | equal, each round | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-05 (10) | Sharing only | equal, each round | 22% (18 to 26) | 22% (18 to 26) | 0% (0 to 0) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | equal, each round | 27% (23 to 32) | 27% (23 to 32) | 75% (0 to 100) | 0 (-0 to 0) |

## Does money move to hub authors?

The hub author's share of the money released after the hub was published (a quarter is an equal split), and of all earnings. Only runs where the hub was published.

| Hub | Setup | Money share after it, f 0.5 | Earnings share, f 0.5 | Money share after it, f 0 in 4 epochs |
| --- | --- | --- | --- | --- |
| T-14 | Traditional | – | – | – |
| T-14 | Sharing only | 13% | 69% (38 to 100) | 25% |
| T-14 | OSO α 0.2 | 25% | 29% (20 to 38) | 25% |
| T-29 | Traditional | – | – | – |
| T-29 | Sharing only | – | 50% (0 to 100) | – |
| T-29 | OSO α 0.2 | – | 35% (16 to 53) | – |
| T-24 | Traditional | – | – | – |
| T-24 | Sharing only | 21% (16 to 25) | 36% (30 to 42) | 25% (25 to 25) |
| T-24 | OSO α 0.2 | 25% (23 to 27) | 26% (25 to 28) | 25% (25 to 25) |
| T-05 | Traditional | – | – | – |
| T-05 | Sharing only | 23% (18 to 29) | 47% (37 to 57) | 25% (25 to 25) |
| T-05 | OSO α 0.2 | 26% (25 to 28) | 23% (21 to 26) | 25% (25 to 25) |

Richest lab's share of all money: Traditional 25% (25 to 25); Sharing only 32% (31 to 32); OSO α 0.2 27% (26 to 27) (f 0.5, 4 epochs).

Command: `node scripts/sim-nt3.ts --seeds 400 --eta 0.8 --x 495`.

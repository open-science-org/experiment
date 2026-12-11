# The nt3 tree in the simulation (η 0.6)

142 results, 23 targets; 4 identical labs; 40 rounds; money 5347 (set by hand); success p = 0.5 · 0.6^(level − 1); no knowledge reward, m 0, bounty 4 · 2^(depth − 1). A lab spends at most 67 a round (twice the even rate), the rest carried over. 400 runs per row; ranges are 95% (Student t).

Money: **f 0.5, 4 epochs** follows earnings; **f 0, 4 epochs** is its clean control (the same 4 releases, split equally); **all at the start** is how the Lean fixed-budget runs work; **equal, each round** is kept for reference.

## Targets proved (of 23)

| Setup | f 0.5, 4 epochs | f 0, 4 epochs | all at the start | equal, each round |
| --- | --- | --- | --- | --- |
| Traditional | 1.1 (1.1 to 1.1) | 1.0 (1.0 to 1.1) | 1.1 (1.0 to 1.1) | 1.0 (1.0 to 1.1) |
| Sharing only | 11.1 (10.8 to 11.3) | 11.9 (11.6 to 12.1) | 11.5 (11.3 to 11.8) | 11.6 (11.4 to 11.9) |
| OSO α 0.2 | 10.3 (10.0 to 10.6) | 10.2 (9.9 to 10.5) | 10.3 (10.0 to 10.5) | 10.1 (9.8 to 10.4) |

## Gaps in targets proved

| Gap | f 0.5, 4 epochs | f 0, 4 epochs | all at the start | equal, each round |
| --- | --- | --- | --- | --- |
| Sharing − traditional | +10.0 (9.7 to 10.2) | +10.8 (10.6 to 11.1) | +10.5 (10.2 to 10.7) | +10.6 (10.3 to 10.9) |
| OSO − sharing | -0.8 (-1.2 to -0.4) | -1.7 (-2.1 to -1.3) | -1.3 (-1.6 to -0.9) | -1.6 (-1.9 to -1.2) |
| OSO − traditional | +9.2 (8.9 to 9.5) | +9.1 (8.9 to 9.4) | +9.2 (8.9 to 9.5) | +9.0 (8.8 to 9.3) |

## Hubs

Proved: share of runs where any lab proved it. Same lab: of the targets below it that were proved, the share proved first by the lab that proved the hub (a quarter if it does not matter). Flow-back: bounty money that reached the hub through targets above it, per run.

| Hub (targets below) | Setup | Money | Proved | Published | Same lab | Flow-back |
| --- | --- | --- | --- | --- | --- | --- |
| T-14 (6) | Traditional | f 0.5, 4 epochs | 2% (0 to 3) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-14 (6) | Sharing only | f 0.5, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 31% (28 to 34) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | f 0.5, 4 epochs | 99% (98 to 100) | 99% (98 to 100) | 27% (24 to 30) | 180 (169 to 191) |
| T-14 (6) | Traditional | f 0, 4 epochs | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-14 (6) | Sharing only | f 0, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 24% (22 to 27) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | f 0, 4 epochs | 99% (98 to 100) | 99% (98 to 100) | 25% (23 to 28) | 182 (171 to 192) |
| T-14 (6) | Traditional | all at the start | 1% (0 to 2) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-14 (6) | Sharing only | all at the start | 99% (97 to 100) | 99% (97 to 100) | 27% (24 to 29) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | all at the start | 99% (98 to 100) | 99% (98 to 100) | 25% (22 to 28) | 180 (169 to 190) |
| T-14 (6) | Traditional | equal, each round | 0% (0 to 1) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-14 (6) | Sharing only | equal, each round | 100% (100 to 100) | 100% (100 to 100) | 25% (23 to 28) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | equal, each round | 99% (97 to 100) | 99% (97 to 100) | 25% (22 to 28) | 174 (163 to 185) |
| T-29 (5) | Traditional | f 0.5, 4 epochs | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | Sharing only | f 0.5, 4 epochs | 63% (58 to 67) | 63% (58 to 67) | 38% (29 to 46) | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | f 0.5, 4 epochs | 81% (77 to 85) | 81% (77 to 85) | 30% (23 to 36) | 897 (754 to 1040) |
| T-29 (5) | Traditional | f 0, 4 epochs | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | Sharing only | f 0, 4 epochs | 64% (60 to 69) | 64% (60 to 69) | 22% (16 to 28) | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | f 0, 4 epochs | 81% (77 to 85) | 81% (77 to 85) | 32% (25 to 39) | 911 (773 to 1049) |
| T-29 (5) | Traditional | all at the start | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | Sharing only | all at the start | 62% (57 to 67) | 62% (57 to 67) | 19% (13 to 26) | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | all at the start | 82% (78 to 85) | 82% (78 to 85) | 28% (22 to 34) | 973 (831 to 1115) |
| T-29 (5) | Traditional | equal, each round | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | Sharing only | equal, each round | 68% (63 to 73) | 68% (63 to 73) | 17% (11 to 23) | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | equal, each round | 81% (77 to 85) | 81% (77 to 85) | 21% (15 to 27) | 930 (787 to 1074) |
| T-24 (7) | Traditional | f 0.5, 4 epochs | 25% (21 to 29) | 1% (0 to 2) | 100% (100 to 100) | 0 (0 to 0) |
| T-24 (7) | Sharing only | f 0.5, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 31% (28 to 35) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | f 0.5, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 27% (23 to 30) | 218 (205 to 230) |
| T-24 (7) | Traditional | f 0, 4 epochs | 14% (11 to 18) | 0% (0 to 1) | 100% | 0 (0 to 0) |
| T-24 (7) | Sharing only | f 0, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 21% (18 to 24) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | f 0, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 25% (22 to 28) | 220 (208 to 232) |
| T-24 (7) | Traditional | all at the start | 14% (11 to 17) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-24 (7) | Sharing only | all at the start | 100% (100 to 100) | 100% (100 to 100) | 23% (20 to 27) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | all at the start | 100% (100 to 100) | 100% (100 to 100) | 25% (21 to 28) | 219 (207 to 231) |
| T-24 (7) | Traditional | equal, each round | 14% (11 to 18) | 0% (0 to 1) | 100% | 0 (0 to 0) |
| T-24 (7) | Sharing only | equal, each round | 100% (100 to 100) | 100% (100 to 100) | 25% (22 to 28) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | equal, each round | 100% (100 to 100) | 100% (100 to 100) | 25% (22 to 29) | 215 (203 to 228) |
| T-05 (10) | Traditional | f 0.5, 4 epochs | 66% (61 to 70) | 1% (0 to 1) | 100% (100 to 100) | 0 (0 to 0) |
| T-05 (10) | Sharing only | f 0.5, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 28% (26 to 31) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | f 0.5, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 25% (23 to 28) | 80 (77 to 83) |
| T-05 (10) | Traditional | f 0, 4 epochs | 60% (55 to 65) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-05 (10) | Sharing only | f 0, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 24% (22 to 26) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | f 0, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 25% (23 to 27) | 79 (76 to 82) |
| T-05 (10) | Traditional | all at the start | 60% (55 to 65) | 1% (0 to 1) | 100% (100 to 100) | 0 (0 to 0) |
| T-05 (10) | Sharing only | all at the start | 100% (100 to 100) | 100% (100 to 100) | 24% (22 to 25) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | all at the start | 100% (100 to 100) | 100% (100 to 100) | 27% (25 to 29) | 78 (75 to 81) |
| T-05 (10) | Traditional | equal, each round | 60% (55 to 65) | 0% (0 to 1) | 100% | 0 (0 to 0) |
| T-05 (10) | Sharing only | equal, each round | 100% (100 to 100) | 100% (100 to 100) | 24% (22 to 26) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | equal, each round | 100% (100 to 100) | 100% (100 to 100) | 26% (23 to 28) | 76 (72 to 79) |

## Does money move to hub authors?

The hub author's share of the money released after the hub was published (a quarter is an equal split), and of all earnings. Only runs where the hub was published.

| Hub | Setup | Money share after it, f 0.5 | Earnings share, f 0.5 | Money share after it, f 0 in 4 epochs |
| --- | --- | --- | --- | --- |
| T-14 | Traditional | – | – | – |
| T-14 | Sharing only | 29% (28 to 31) | 32% (29 to 35) | 25% (25 to 25) |
| T-14 | OSO α 0.2 | 27% (26 to 27) | 28% (27 to 29) | 25% (25 to 25) |
| T-29 | Traditional | – | – | – |
| T-29 | Sharing only | 30% (27 to 34) | 38% (35 to 42) | 25% (25 to 25) |
| T-29 | OSO α 0.2 | 26% (25 to 27) | 29% (28 to 30) | 25% (25 to 25) |
| T-24 | Traditional | – | 100% (100 to 100) | – |
| T-24 | Sharing only | 29% (28 to 31) | 32% (29 to 34) | 25% (25 to 25) |
| T-24 | OSO α 0.2 | 26% (26 to 27) | 27% (27 to 28) | 25% (25 to 25) |
| T-05 | Traditional | – | 100% (100 to 100) | – |
| T-05 | Sharing only | 27% (25 to 28) | 27% (25 to 30) | 25% (25 to 25) |
| T-05 | OSO α 0.2 | 25% (25 to 26) | 26% (25 to 27) | 25% (25 to 25) |

Richest lab's share of all money: Traditional 34% (34 to 34); Sharing only 40% (39 to 40); OSO α 0.2 29% (29 to 29) (f 0.5, 4 epochs).

Command: `node scripts/sim-nt3.ts --seeds 400 --eta 0.6 --x 5347`.

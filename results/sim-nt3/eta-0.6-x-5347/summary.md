# The nt3 tree in the simulation (η 0.6)

142 results, 23 targets; 4 identical labs; 40 rounds; money 5347 (set by hand); success p = 0.5 · 0.6^(level − 1); no knowledge reward, m 0, bounty 4 · 2^(depth − 1). A lab spends at most 67 a round (twice the even rate), the rest carried over. 400 runs per row; ranges are 95%.

## Targets proved (of 23)

| Setup | f 0.5, 4 epochs | fixed money |
| --- | --- | --- |
| Traditional | 1.1 (1.1 to 1.1) | 1.0 (1.0 to 1.1) |
| Sharing only | 11.1 (10.8 to 11.3) | 11.6 (11.4 to 11.9) |
| OSO α 0.2 | 10.3 (10.0 to 10.6) | 10.1 (9.8 to 10.4) |

## Gaps in targets proved

| Gap | f 0.5, 4 epochs | fixed money |
| --- | --- | --- |
| Sharing − traditional | +10.0 (9.7 to 10.2) | +10.6 (10.3 to 10.9) |
| OSO − sharing | -0.8 (-1.2 to -0.4) | -1.6 (-1.9 to -1.2) |
| OSO − traditional | +9.2 (8.9 to 9.5) | +9.0 (8.8 to 9.3) |

## Hubs

Proved: share of runs where any lab proved it. Same lab: of the targets below it that were proved, the share proved first by the lab that proved the hub (a quarter if it does not matter). Flow-back: bounty money that reached the hub through targets above it, per run.

| Hub (targets below) | Setup | Money | Proved | Published | Same lab | Flow-back |
| --- | --- | --- | --- | --- | --- | --- |
| T-14 (6) | Traditional | f 0.5, 4 epochs | 2% (0 to 3) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-14 (6) | Sharing only | f 0.5, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 31% (28 to 34) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | f 0.5, 4 epochs | 99% (98 to 100) | 99% (98 to 100) | 27% (24 to 30) | 180 (169 to 191) |
| T-14 (6) | Traditional | fixed | 0% (0 to 1) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-14 (6) | Sharing only | fixed | 100% (100 to 100) | 100% (100 to 100) | 25% (23 to 28) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | fixed | 99% (97 to 100) | 99% (97 to 100) | 25% (22 to 28) | 174 (163 to 185) |
| T-29 (5) | Traditional | f 0.5, 4 epochs | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | Sharing only | f 0.5, 4 epochs | 63% (58 to 67) | 63% (58 to 67) | 38% (29 to 46) | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | f 0.5, 4 epochs | 81% (77 to 85) | 81% (77 to 85) | 30% (23 to 36) | 897 (754 to 1041) |
| T-29 (5) | Traditional | fixed | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | Sharing only | fixed | 68% (63 to 73) | 68% (63 to 73) | 17% (11 to 23) | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | fixed | 81% (77 to 85) | 81% (77 to 85) | 21% (16 to 27) | 930 (787 to 1074) |
| T-24 (7) | Traditional | f 0.5, 4 epochs | 25% (21 to 29) | 1% (0 to 2) | 100% (100 to 100) | 0 (0 to 0) |
| T-24 (7) | Sharing only | f 0.5, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 31% (28 to 35) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | f 0.5, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 27% (23 to 30) | 218 (205 to 230) |
| T-24 (7) | Traditional | fixed | 14% (11 to 18) | 0% (0 to 1) | 100% (100 to 100) | 0 (0 to 0) |
| T-24 (7) | Sharing only | fixed | 100% (100 to 100) | 100% (100 to 100) | 25% (22 to 28) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | fixed | 100% (100 to 100) | 100% (100 to 100) | 25% (22 to 29) | 215 (203 to 228) |
| T-05 (10) | Traditional | f 0.5, 4 epochs | 66% (61 to 70) | 1% (0 to 1) | 100% (100 to 100) | 0 (0 to 0) |
| T-05 (10) | Sharing only | f 0.5, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 28% (26 to 31) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | f 0.5, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 25% (23 to 28) | 80 (77 to 83) |
| T-05 (10) | Traditional | fixed | 60% (55 to 65) | 0% (0 to 1) | 100% (100 to 100) | 0 (0 to 0) |
| T-05 (10) | Sharing only | fixed | 100% (100 to 100) | 100% (100 to 100) | 24% (22 to 26) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | fixed | 100% (100 to 100) | 100% (100 to 100) | 26% (23 to 28) | 76 (72 to 79) |

## Does money move to hub authors?

The hub author's share of the money released after the hub was published (a quarter is an equal split), and of all earnings. Only runs where the hub was published.

| Hub | Setup | Money share after it, f 0.5 | Earnings share, f 0.5 | Money share after it, fixed |
| --- | --- | --- | --- | --- |
| T-14 | Traditional | – | – | – |
| T-14 | Sharing only | 29% (28 to 31) | 32% (29 to 35) | 25% (25 to 25) |
| T-14 | OSO α 0.2 | 27% (26 to 27) | 28% (27 to 29) | 25% (25 to 25) |
| T-29 | Traditional | – | – | – |
| T-29 | Sharing only | 30% (27 to 34) | 38% (35 to 42) | 25% (25 to 25) |
| T-29 | OSO α 0.2 | 26% (25 to 27) | 29% (28 to 30) | 25% (25 to 25) |
| T-24 | Traditional | – | 100% (100 to 100) | 25% (25 to 25) |
| T-24 | Sharing only | 29% (28 to 31) | 32% (29 to 34) | 25% (25 to 25) |
| T-24 | OSO α 0.2 | 26% (26 to 27) | 27% (27 to 28) | 25% (25 to 25) |
| T-05 | Traditional | – | 100% (100 to 100) | 25% (25 to 25) |
| T-05 | Sharing only | 27% (25 to 28) | 27% (25 to 30) | 25% (25 to 25) |
| T-05 | OSO α 0.2 | 25% (25 to 26) | 26% (25 to 27) | 25% (25 to 25) |

Richest lab's share of all money: Traditional 34% (34 to 34); Sharing only 40% (39 to 40); OSO α 0.2 29% (29 to 29) (f 0.5, 4 epochs).

Command: `node scripts/sim-nt3.ts --seeds 400 --eta 0.6 --x 5347`.

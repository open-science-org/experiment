# The nt3 tree in the simulation (η 0.6)

142 results, 23 targets; 4 identical labs; 40 rounds; money 2673 (set by hand); success p = 0.5 · 0.6^(level − 1); no knowledge reward, m 0, bounty 4 · 2^(depth − 1). A lab spends at most 33 a round (twice the even rate), the rest carried over. 400 runs per row; ranges are 95%.

## Targets proved (of 23)

| Setup | f 0.5, 4 epochs | fixed money |
| --- | --- | --- |
| Traditional | 0.4 (0.3 to 0.4) | 0.4 (0.3 to 0.4) |
| Sharing only | 2.0 (1.9 to 2.1) | 2.0 (1.9 to 2.1) |
| OSO α 0.2 | 2.1 (2.0 to 2.2) | 2.0 (1.9 to 2.1) |

## Gaps in targets proved

| Gap | f 0.5, 4 epochs | fixed money |
| --- | --- | --- |
| Sharing − traditional | +1.6 (1.5 to 1.7) | +1.6 (1.5 to 1.8) |
| OSO − sharing | +0.2 (0.0 to 0.3) | -0.0 (-0.2 to 0.2) |
| OSO − traditional | +1.8 (1.6 to 1.9) | +1.6 (1.5 to 1.8) |

## Hubs

Proved: share of runs where any lab proved it. Same lab: of the targets below it that were proved, the share proved first by the lab that proved the hub (a quarter if it does not matter). Flow-back: bounty money that reached the hub through targets above it, per run.

| Hub (targets below) | Setup | Money | Proved | Published | Same lab | Flow-back |
| --- | --- | --- | --- | --- | --- | --- |
| T-14 (6) | Traditional | f 0.5, 4 epochs | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-14 (6) | Sharing only | f 0.5, 4 epochs | 22% (18 to 26) | 22% (18 to 26) | 24% (8 to 40) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | f 0.5, 4 epochs | 30% (25 to 34) | 30% (25 to 34) | 21% (5 to 37) | 6 (3 to 9) |
| T-14 (6) | Traditional | fixed | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-14 (6) | Sharing only | fixed | 21% (17 to 25) | 21% (17 to 25) | 38% (17 to 58) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | fixed | 28% (23 to 32) | 28% (23 to 32) | 12% (1 to 22) | 8 (5 to 12) |
| T-29 (5) | Traditional | f 0.5, 4 epochs | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | Sharing only | f 0.5, 4 epochs | 0% (0 to 1) | 0% (0 to 1) | – | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | f 0.5, 4 epochs | 2% (1 to 4) | 2% (1 to 4) | – | 0 (0 to 0) |
| T-29 (5) | Traditional | fixed | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | Sharing only | fixed | 0% (0 to 1) | 0% (0 to 1) | – | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | fixed | 1% (0 to 2) | 1% (0 to 2) | – | 0 (0 to 0) |
| T-24 (7) | Traditional | f 0.5, 4 epochs | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-24 (7) | Sharing only | f 0.5, 4 epochs | 80% (76 to 83) | 80% (76 to 83) | 33% (25 to 42) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | f 0.5, 4 epochs | 76% (72 to 80) | 76% (72 to 80) | 25% (19 to 32) | 45 (39 to 50) |
| T-24 (7) | Traditional | fixed | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-24 (7) | Sharing only | fixed | 78% (74 to 82) | 78% (74 to 82) | 23% (16 to 30) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | fixed | 76% (72 to 80) | 76% (72 to 80) | 31% (24 to 39) | 42 (37 to 47) |
| T-05 (10) | Traditional | f 0.5, 4 epochs | 6% (4 to 9) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-05 (10) | Sharing only | f 0.5, 4 epochs | 94% (91 to 96) | 94% (91 to 96) | 23% (15 to 32) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | f 0.5, 4 epochs | 98% (96 to 99) | 98% (96 to 99) | 26% (18 to 34) | 6 (5 to 7) |
| T-05 (10) | Traditional | fixed | 5% (3 to 7) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-05 (10) | Sharing only | fixed | 96% (94 to 98) | 96% (94 to 98) | 22% (14 to 31) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | fixed | 98% (96 to 99) | 98% (96 to 99) | 23% (15 to 31) | 6 (5 to 7) |

## Does money move to hub authors?

The hub author's share of the money released after the hub was published (a quarter is an equal split), and of all earnings. Only runs where the hub was published.

| Hub | Setup | Money share after it, f 0.5 | Earnings share, f 0.5 | Money share after it, fixed |
| --- | --- | --- | --- | --- |
| T-14 | Traditional | – | – | – |
| T-14 | Sharing only | 27% (21 to 34) | 43% (34 to 52) | 25% (25 to 25) |
| T-14 | OSO α 0.2 | 26% (24 to 29) | 27% (25 to 29) | 25% (25 to 25) |
| T-29 | Traditional | – | – | – |
| T-29 | Sharing only | – | 0% (0 to 0) | 25% (25 to 25) |
| T-29 | OSO α 0.2 | 30% (30 to 30) | 24% (16 to 32) | 25% (25 to 25) |
| T-24 | Traditional | – | – | – |
| T-24 | Sharing only | 26% (23 to 28) | 39% (34 to 44) | 25% (25 to 25) |
| T-24 | OSO α 0.2 | 26% (25 to 27) | 27% (26 to 29) | 25% (25 to 25) |
| T-05 | Traditional | – | – | – |
| T-05 | Sharing only | 26% (24 to 27) | 31% (27 to 35) | 25% (25 to 25) |
| T-05 | OSO α 0.2 | 25% (24 to 25) | 26% (25 to 27) | 25% (25 to 25) |

Richest lab's share of all money: Traditional 26% (25 to 26); Sharing only 35% (34 to 35); OSO α 0.2 27% (27 to 28) (f 0.5, 4 epochs).

Command: `node scripts/sim-nt3.ts --seeds 400 --eta 0.6 --x 2673`.

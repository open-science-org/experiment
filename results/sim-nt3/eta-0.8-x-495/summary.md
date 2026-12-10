# The nt3 tree in the simulation (η 0.8)

142 results, 23 targets; 4 identical labs; 40 rounds; money 495 (set by hand); success p = 0.5 · 0.8^(level − 1); no knowledge reward, m 0, bounty 4 · 2^(depth − 1). A lab spends at most 6 a round (twice the even rate), the rest carried over. 400 runs per row; ranges are 95%.

## Targets proved (of 23)

| Setup | f 0.5, 4 epochs | fixed money |
| --- | --- | --- |
| Traditional | 0.0 (0.0 to 0.0) | 0.0 (0.0 to 0.0) |
| Sharing only | 1.4 (1.4 to 1.5) | 1.6 (1.5 to 1.6) |
| OSO α 0.2 | 1.7 (1.6 to 1.8) | 1.7 (1.6 to 1.8) |

## Gaps in targets proved

| Gap | f 0.5, 4 epochs | fixed money |
| --- | --- | --- |
| Sharing − traditional | +1.4 (1.4 to 1.5) | +1.6 (1.5 to 1.6) |
| OSO − sharing | +0.2 (0.1 to 0.4) | +0.1 (0.0 to 0.3) |
| OSO − traditional | +1.7 (1.6 to 1.8) | +1.7 (1.6 to 1.8) |

## Hubs

Proved: share of runs where any lab proved it. Same lab: of the targets below it that were proved, the share proved first by the lab that proved the hub (a quarter if it does not matter). Flow-back: bounty money that reached the hub through targets above it, per run.

| Hub (targets below) | Setup | Money | Proved | Published | Same lab | Flow-back |
| --- | --- | --- | --- | --- | --- | --- |
| T-14 (6) | Traditional | f 0.5, 4 epochs | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-14 (6) | Sharing only | f 0.5, 4 epochs | 2% (1 to 3) | 2% (1 to 3) | 0% (0 to 0) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | f 0.5, 4 epochs | 3% (1 to 5) | 3% (1 to 5) | 33% (0 to 100) | 0 (-0 to 1) |
| T-14 (6) | Traditional | fixed | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-14 (6) | Sharing only | fixed | 2% (0 to 3) | 2% (0 to 3) | – | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | fixed | 2% (0 to 3) | 2% (0 to 3) | 0% (0 to 0) | 0 (-0 to 0) |
| T-29 (5) | Traditional | f 0.5, 4 epochs | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | Sharing only | f 0.5, 4 epochs | 1% (0 to 2) | 1% (0 to 2) | 0% (0 to 0) | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | f 0.5, 4 epochs | 1% (0 to 2) | 1% (0 to 2) | 100% (100 to 100) | 4 (-4 to 12) |
| T-29 (5) | Traditional | fixed | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | Sharing only | fixed | 3% (1 to 4) | 3% (1 to 4) | 0% (0 to 0) | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | fixed | 3% (1 to 4) | 3% (1 to 4) | 11% (0 to 34) | 15 (-6 to 35) |
| T-24 (7) | Traditional | f 0.5, 4 epochs | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-24 (7) | Sharing only | f 0.5, 4 epochs | 56% (51 to 61) | 56% (51 to 61) | 24% (15 to 33) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | f 0.5, 4 epochs | 60% (55 to 65) | 60% (55 to 65) | 21% (15 to 27) | 25 (22 to 27) |
| T-24 (7) | Traditional | fixed | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-24 (7) | Sharing only | fixed | 57% (52 to 62) | 57% (52 to 62) | 27% (18 to 35) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | fixed | 67% (62 to 71) | 67% (62 to 71) | 20% (14 to 25) | 28 (25 to 31) |
| T-05 (10) | Traditional | f 0.5, 4 epochs | 0% (0 to 1) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-05 (10) | Sharing only | f 0.5, 4 epochs | 23% (19 to 27) | 23% (19 to 27) | 20% (0 to 62) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | f 0.5, 4 epochs | 23% (19 to 27) | 23% (19 to 27) | 13% (0 to 39) | 0 (0 to 0) |
| T-05 (10) | Traditional | fixed | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-05 (10) | Sharing only | fixed | 22% (18 to 26) | 22% (18 to 26) | 0% (0 to 0) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | fixed | 27% (23 to 32) | 27% (23 to 32) | 75% (22 to 100) | 0 (-0 to 0) |

## Does money move to hub authors?

The hub author's share of the money released after the hub was published (a quarter is an equal split), and of all earnings. Only runs where the hub was published.

| Hub | Setup | Money share after it, f 0.5 | Earnings share, f 0.5 | Money share after it, fixed |
| --- | --- | --- | --- | --- |
| T-14 | Traditional | – | – | – |
| T-14 | Sharing only | 13% (13 to 13) | 69% (42 to 97) | 25% (25 to 25) |
| T-14 | OSO α 0.2 | 25% (25 to 25) | 29% (20 to 38) | 25% (25 to 25) |
| T-29 | Traditional | – | – | – |
| T-29 | Sharing only | – | 50% (0 to 100) | 25% (25 to 25) |
| T-29 | OSO α 0.2 | – | 35% (21 to 48) | 25% (25 to 25) |
| T-24 | Traditional | – | – | – |
| T-24 | Sharing only | 21% (16 to 25) | 36% (30 to 42) | 25% (25 to 25) |
| T-24 | OSO α 0.2 | 25% (23 to 27) | 26% (25 to 28) | 25% (25 to 25) |
| T-05 | Traditional | – | – | – |
| T-05 | Sharing only | 23% (18 to 29) | 47% (37 to 57) | 25% (25 to 25) |
| T-05 | OSO α 0.2 | 26% (25 to 28) | 23% (21 to 26) | 25% (25 to 25) |

Richest lab's share of all money: Traditional 25% (25 to 25); Sharing only 32% (31 to 32); OSO α 0.2 27% (26 to 27) (f 0.5, 4 epochs).

Command: `node scripts/sim-nt3.ts --seeds 400 --eta 0.8 --x 495`.

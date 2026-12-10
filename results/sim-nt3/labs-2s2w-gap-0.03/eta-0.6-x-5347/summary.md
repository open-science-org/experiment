# The nt3 tree in the simulation (η 0.6)

142 results, 23 targets; 2 strong and 2 weak labs (a weak lab's chance on results that are not posted targets is × 0.03); 40 rounds; money 5347 (set by hand); success p = 0.5 · 0.6^(level − 1); no knowledge reward, m 0, bounty 4 · 2^(depth − 1). A lab spends at most 67 a round (twice the even rate), the rest carried over. 400 runs per row; ranges are 95%.

## Targets proved (of 23)

| Setup | f 0.5, 4 epochs | fixed money |
| --- | --- | --- |
| Traditional | 1.1 (1.0 to 1.1) | 1.0 (1.0 to 1.0) |
| Sharing only | 4.9 (4.6 to 5.2) | 6.3 (6.0 to 6.5) |
| OSO α 0.2 | 6.0 (5.8 to 6.3) | 5.5 (5.3 to 5.8) |

## Gaps in targets proved

| Gap | f 0.5, 4 epochs | fixed money |
| --- | --- | --- |
| Sharing − traditional | +3.9 (3.6 to 4.1) | +5.2 (5.0 to 5.5) |
| OSO − sharing | +1.1 (0.8 to 1.5) | -0.7 (-1.1 to -0.4) |
| OSO − traditional | +5.0 (4.7 to 5.2) | +4.5 (4.3 to 4.8) |

## Strong and weak labs

The strong labs' share (they are 2 of 4 labs: 50% if kind does not matter) of the money released in epochs 2 to 4, of all earnings, and of the targets first proved; and the share of runs where a strong lab was first to prove each hub.

| Setup | Money | Later money to strong | Earnings to strong | Targets first proved by strong | T-14 by strong | T-29 by strong | T-24 by strong | T-05 by strong |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Traditional | f 0.5, 4 epochs | 57% (57 to 57) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) | – | 100% (100 to 100) | 100% (100 to 100) |
| Sharing only | f 0.5, 4 epochs | 40% (39 to 40) | 10% (8 to 12) | 10% (8 to 12) | 95% (90 to 100) | 100% (100 to 100) | 95% (93 to 98) | 99% (97 to 100) |
| OSO α 0.2 | f 0.5, 4 epochs | 59% (59 to 60) | 83% (82 to 83) | 26% (24 to 28) | 98% (97 to 100) | 100% (100 to 100) | 99% (98 to 100) | 98% (97 to 100) |
| Traditional | fixed | 50% (50 to 50) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) | – | 100% (100 to 100) | 100% (100 to 100) |
| Sharing only | fixed | 50% (50 to 50) | 16% (14 to 18) | 15% (13 to 16) | 98% (96 to 100) | 100% (100 to 100) | 98% (97 to 100) | 98% (96 to 99) |
| OSO α 0.2 | fixed | 50% (50 to 50) | 80% (80 to 81) | 16% (14 to 17) | 97% (94 to 100) | 100% (100 to 100) | 98% (96 to 99) | 96% (95 to 98) |

## Hubs

Proved: share of runs where any lab proved it. Same lab: of the targets below it that were proved, the share proved first by the lab that proved the hub (a quarter if it does not matter). Flow-back: bounty money that reached the hub through targets above it, per run.

| Hub (targets below) | Setup | Money | Proved | Published | Same lab | Flow-back |
| --- | --- | --- | --- | --- | --- | --- |
| T-14 (6) | Traditional | f 0.5, 4 epochs | 2% (0 to 3) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-14 (6) | Sharing only | f 0.5, 4 epochs | 19% (15 to 23) | 19% (15 to 23) | 14% (7 to 20) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | f 0.5, 4 epochs | 58% (53 to 63) | 58% (53 to 63) | 25% (20 to 31) | 57 (48 to 66) |
| T-14 (6) | Traditional | fixed | 0% (0 to 1) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-14 (6) | Sharing only | fixed | 36% (31 to 40) | 36% (31 to 40) | 14% (9 to 20) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | fixed | 38% (33 to 43) | 38% (33 to 43) | 11% (7 to 14) | 50 (41 to 60) |
| T-29 (5) | Traditional | f 0.5, 4 epochs | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | Sharing only | f 0.5, 4 epochs | 0% (0 to 1) | 0% (0 to 1) | – | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | f 0.5, 4 epochs | 12% (8 to 15) | 12% (8 to 15) | 20% (0 to 62) | 20 (2 to 37) |
| T-29 (5) | Traditional | fixed | 0% (0 to 0) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | Sharing only | fixed | 1% (0 to 2) | 1% (0 to 2) | 50% (0 to 100) | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | fixed | 6% (4 to 9) | 6% (4 to 9) | 0% (0 to 0) | 13 (-2 to 28) |
| T-24 (7) | Traditional | f 0.5, 4 epochs | 20% (16 to 23) | 2% (0 to 3) | 100% (100 to 100) | 0 (0 to 0) |
| T-24 (7) | Sharing only | f 0.5, 4 epochs | 59% (54 to 64) | 59% (54 to 64) | 13% (9 to 17) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | f 0.5, 4 epochs | 89% (86 to 92) | 89% (86 to 92) | 17% (13 to 21) | 110 (102 to 119) |
| T-24 (7) | Traditional | fixed | 4% (2 to 6) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-24 (7) | Sharing only | fixed | 89% (86 to 92) | 89% (86 to 92) | 12% (9 to 15) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | fixed | 81% (77 to 85) | 81% (77 to 85) | 10% (7 to 13) | 103 (95 to 111) |
| T-05 (10) | Traditional | f 0.5, 4 epochs | 50% (45 to 55) | 0% (0 to 1) | 100% (100 to 100) | 0 (0 to 0) |
| T-05 (10) | Sharing only | f 0.5, 4 epochs | 86% (82 to 89) | 86% (82 to 89) | 9% (6 to 12) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | f 0.5, 4 epochs | 100% (99 to 100) | 100% (99 to 100) | 18% (15 to 21) | 37 (34 to 40) |
| T-05 (10) | Traditional | fixed | 39% (34 to 43) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-05 (10) | Sharing only | fixed | 98% (96 to 99) | 98% (96 to 99) | 10% (7 to 13) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | fixed | 100% (99 to 100) | 100% (99 to 100) | 15% (12 to 19) | 33 (30 to 36) |

## Does money move to hub authors?

The hub author's share of the money released after the hub was published (a quarter is an equal split), and of all earnings. Only runs where the hub was published.

| Hub | Setup | Money share after it, f 0.5 | Earnings share, f 0.5 | Money share after it, fixed |
| --- | --- | --- | --- | --- |
| T-14 | Traditional | – | – | – |
| T-14 | Sharing only | 20% (16 to 25) | 15% (10 to 19) | 25% (25 to 25) |
| T-14 | OSO α 0.2 | 34% (32 to 36) | 43% (42 to 45) | 25% (25 to 25) |
| T-29 | Traditional | – | – | – |
| T-29 | Sharing only | – | 47% (47 to 47) | 25% (25 to 25) |
| T-29 | OSO α 0.2 | – | 44% (41 to 47) | 25% (25 to 25) |
| T-24 | Traditional | – | 100% (100 to 100) | – |
| T-24 | Sharing only | 19% (17 to 22) | 12% (9 to 15) | 25% (25 to 25) |
| T-24 | OSO α 0.2 | 32% (31 to 33) | 43% (41 to 44) | 25% (25 to 25) |
| T-05 | Traditional | – | 100% (100 to 100) | – |
| T-05 | Sharing only | 19% (18 to 21) | 9% (7 to 11) | 25% (25 to 25) |
| T-05 | OSO α 0.2 | 30% (30 to 31) | 42% (41 to 43) | 25% (25 to 25) |

Richest lab's share of all money: Traditional 33% (32 to 33); Sharing only 37% (37 to 38); OSO α 0.2 30% (30 to 31) (f 0.5, 4 epochs).

Command: `node scripts/sim-nt3.ts --seeds 400 --eta 0.6 --x 5347 --labs 2s2w --gap 0.03`.

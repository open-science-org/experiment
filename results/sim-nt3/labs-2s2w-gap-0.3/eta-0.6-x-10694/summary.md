# The nt3 tree in the simulation (η 0.6)

142 results, 23 targets; 2 strong and 2 weak labs (a weak lab's chance on results that are not posted targets is × 0.3); 40 rounds; money 10694 (one pass: the expected attempts to prove each result once); success p = 0.5 · 0.6^(level − 1); no knowledge reward, m 0, bounty 4 · 2^(depth − 1). A lab spends at most 134 a round (twice the even rate), the rest carried over. 400 runs per row; ranges are 95%.

## Targets proved (of 23)

| Setup | f 0.5, 4 epochs | fixed money |
| --- | --- | --- |
| Traditional | 6.7 (6.4 to 7.0) | 3.4 (3.2 to 3.6) |
| Sharing only | 19.7 (19.5 to 19.9) | 20.2 (20.0 to 20.4) |
| OSO α 0.2 | 19.4 (19.1 to 19.7) | 19.4 (19.1 to 19.7) |

## Gaps in targets proved

| Gap | f 0.5, 4 epochs | fixed money |
| --- | --- | --- |
| Sharing − traditional | +12.9 (12.6 to 13.3) | +16.8 (16.5 to 17.1) |
| OSO − sharing | -0.2 (-0.6 to 0.1) | -0.8 (-1.2 to -0.4) |
| OSO − traditional | +12.7 (12.3 to 13.1) | +16.0 (15.7 to 16.4) |

## Strong and weak labs

The strong labs' share (they are 2 of 4 labs: 50% if kind does not matter) of the money released in epochs 2 to 4, of all earnings, and of the targets first proved; and the share of runs where a strong lab was first to prove each hub.

| Setup | Money | Later money to strong | Earnings to strong | Targets first proved by strong | T-14 by strong | T-29 by strong | T-24 by strong | T-05 by strong |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Traditional | f 0.5, 4 epochs | 64% (64 to 65) | 98% (97 to 99) | 98% (97 to 99) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) | 100% (99 to 100) |
| Sharing only | f 0.5, 4 epochs | 38% (36 to 39) | 31% (29 to 34) | 29% (27 to 31) | 72% (68 to 76) | 76% (72 to 81) | 69% (64 to 73) | 76% (71 to 80) |
| OSO α 0.2 | f 0.5, 4 epochs | 60% (60 to 61) | 75% (74 to 75) | 54% (53 to 56) | 86% (82 to 89) | 86% (82 to 89) | 79% (75 to 83) | 76% (72 to 80) |
| Traditional | fixed | 50% (50 to 50) | 99% (98 to 99) | 99% (98 to 99) | 100% (100 to 100) | 100% (100 to 100) | 100% (100 to 100) | 99% (98 to 100) |
| Sharing only | fixed | 50% (50 to 50) | 44% (41 to 46) | 38% (37 to 39) | 84% (81 to 88) | 87% (84 to 90) | 79% (75 to 83) | 78% (73 to 82) |
| OSO α 0.2 | fixed | 50% (50 to 50) | 69% (68 to 70) | 44% (43 to 45) | 73% (69 to 78) | 82% (78 to 86) | 75% (71 to 79) | 81% (77 to 85) |

## Hubs

Proved: share of runs where any lab proved it. Same lab: of the targets below it that were proved, the share proved first by the lab that proved the hub (a quarter if it does not matter). Flow-back: bounty money that reached the hub through targets above it, per run.

| Hub (targets below) | Setup | Money | Proved | Published | Same lab | Flow-back |
| --- | --- | --- | --- | --- | --- | --- |
| T-14 (6) | Traditional | f 0.5, 4 epochs | 87% (84 to 91) | 67% (63 to 72) | 91% (88 to 94) | 0 (0 to 0) |
| T-14 (6) | Sharing only | f 0.5, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 28% (25 to 30) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | f 0.5, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 29% (27 to 31) | 375 (368 to 383) |
| T-14 (6) | Traditional | fixed | 47% (42 to 52) | 19% (15 to 23) | 86% (80 to 92) | 0 (0 to 0) |
| T-14 (6) | Sharing only | fixed | 100% (100 to 100) | 100% (100 to 100) | 20% (18 to 22) | 0 (0 to 0) |
| T-14 (6) | OSO α 0.2 | fixed | 100% (100 to 100) | 100% (100 to 100) | 24% (22 to 25) | 372 (364 to 380) |
| T-29 (5) | Traditional | f 0.5, 4 epochs | 24% (20 to 28) | 7% (4 to 9) | 98% (92 to 100) | 0 (0 to 0) |
| T-29 (5) | Sharing only | f 0.5, 4 epochs | 91% (88 to 93) | 91% (88 to 93) | 27% (24 to 31) | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | f 0.5, 4 epochs | 99% (98 to 100) | 99% (98 to 100) | 33% (30 to 36) | 4965 (4714 to 5215) |
| T-29 (5) | Traditional | fixed | 2% (1 to 3) | 0% (0 to 0) | – | 0 (0 to 0) |
| T-29 (5) | Sharing only | fixed | 96% (94 to 98) | 96% (94 to 98) | 26% (23 to 29) | 0 (0 to 0) |
| T-29 (5) | OSO α 0.2 | fixed | 99% (98 to 100) | 99% (98 to 100) | 26% (23 to 29) | 4943 (4682 to 5203) |
| T-24 (7) | Traditional | f 0.5, 4 epochs | 100% (99 to 100) | 93% (90 to 96) | 87% (84 to 90) | 0 (0 to 0) |
| T-24 (7) | Sharing only | f 0.5, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 26% (23 to 29) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | f 0.5, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 28% (26 to 30) | 570 (552 to 589) |
| T-24 (7) | Traditional | fixed | 99% (97 to 100) | 66% (61 to 71) | 71% (66 to 76) | 0 (0 to 0) |
| T-24 (7) | Sharing only | fixed | 100% (100 to 100) | 100% (100 to 100) | 23% (21 to 25) | 0 (0 to 0) |
| T-24 (7) | OSO α 0.2 | fixed | 100% (100 to 100) | 100% (100 to 100) | 22% (20 to 24) | 572 (552 to 592) |
| T-05 (10) | Traditional | f 0.5, 4 epochs | 100% (100 to 100) | 84% (80 to 87) | 71% (67 to 75) | 0 (0 to 0) |
| T-05 (10) | Sharing only | f 0.5, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 20% (18 to 22) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | f 0.5, 4 epochs | 100% (100 to 100) | 100% (100 to 100) | 28% (26 to 29) | 152 (150 to 155) |
| T-05 (10) | Traditional | fixed | 100% (100 to 100) | 43% (38 to 48) | 58% (51 to 64) | 0 (0 to 0) |
| T-05 (10) | Sharing only | fixed | 100% (100 to 100) | 100% (100 to 100) | 22% (20 to 23) | 0 (0 to 0) |
| T-05 (10) | OSO α 0.2 | fixed | 100% (100 to 100) | 100% (100 to 100) | 24% (23 to 26) | 152 (150 to 154) |

## Does money move to hub authors?

The hub author's share of the money released after the hub was published (a quarter is an equal split), and of all earnings. Only runs where the hub was published.

| Hub | Setup | Money share after it, f 0.5 | Earnings share, f 0.5 | Money share after it, fixed |
| --- | --- | --- | --- | --- |
| T-14 | Traditional | 61% (60 to 63) | 92% (89 to 94) | 25% (25 to 25) |
| T-14 | Sharing only | 27% (26 to 29) | 28% (25 to 31) | 25% (25 to 25) |
| T-14 | OSO α 0.2 | 30% (30 to 31) | 36% (34 to 37) | 25% (25 to 25) |
| T-29 | Traditional | 63% (63 to 63) | 94% (90 to 99) | – |
| T-29 | Sharing only | 27% (25 to 29) | 27% (24 to 29) | 25% (25 to 25) |
| T-29 | OSO α 0.2 | 31% (30 to 32) | 39% (38 to 40) | 25% (25 to 25) |
| T-24 | Traditional | 62% (62 to 62) | 93% (91 to 94) | 25% (25 to 25) |
| T-24 | Sharing only | 26% (24 to 27) | 24% (22 to 27) | 25% (25 to 25) |
| T-24 | OSO α 0.2 | 29% (28 to 29) | 33% (32 to 35) | 25% (25 to 25) |
| T-05 | Traditional | 61% (60 to 62) | 92% (90 to 93) | 25% (25 to 25) |
| T-05 | Sharing only | 22% (21 to 24) | 20% (18 to 23) | 25% (25 to 25) |
| T-05 | OSO α 0.2 | 28% (27 to 28) | 31% (30 to 32) | 25% (25 to 25) |

Richest lab's share of all money: Traditional 41% (40 to 41); Sharing only 43% (43 to 44); OSO α 0.2 32% (31 to 32) (f 0.5, 4 epochs).

Command: `node scripts/sim-nt3.ts --seeds 400 --eta 0.6 --x 10694 --labs 2s2w --gap 0.3`.

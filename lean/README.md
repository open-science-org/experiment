# The Lean problem set

The problems for the AI-model tests (see [the Lean experiment design](../docs/lean-experiment.md)). Agents prove theorems in Lean 4.35.0, with Lean's core library and no Mathlib; Lean checks every proof, and a proof records exactly which earlier theorems it uses.

**Public here:** the definitions every agent sees ([Problems/Defs.lean](Problems/Defs.lean)) and the posted targets ([Problems/Targets.lean](Problems/Targets.lean)). Three areas: a number sequence (A), sorting (B) and 2 × 2 integer matrices (C), with targets that join areas.

**Also public:** the reference proofs ([Reference/](Reference/)) and the lemma tree they give ([reference-dag.md](reference-dag.md), [reference-dag-hard.md](reference-dag-hard.md)), since 2026-11-09. Agents in a run are not given them. A model trained after that date may have seen them, so keep that in mind when choosing a new model for these problems.

**Not in this repository:** agents' transcripts, which are large (`lean/runs/`).

| Target | Area | Statement | Bounty |
| --- | --- | --- | --- |
| C3 | C | det(xy) = det(x)·det(y) | 4 |
| A3 | A | u(m) divides u(m·k) | 8 |
| C4 | C | x^(m·n) = (x^m)^n | 16 |
| X1 | A + C | Cassini: u(n+1)² − u(n+2)·u(n) = (−3)^n | 16 |
| B3 | B | insertion sort returns a sorted list with the same counts | 32 |
| B5 | B | merge sort and insertion sort agree | 64 |
| X2 | A + B | sorting u(0), …, u(n−1) leaves them unchanged | 64 |
| A5 | A | strong divisibility: gcd(u(m), u(n)) = u(gcd(m, n)) | 256 |

**Rules for agents:** core lemmas and tactics may be cited freely (they play the role of existing literature). Not allowed: `grind` (it proves the polynomial identities by brute force and would flatten the tree), `sorry`, `native_decide`, search tactics, commands that run code, and new declarations.

**The pilot** (`npm run pilot`, in [src/lean/](../src/lean/)) measures how hard each theorem is for a real model:

```sh
npm run pilot -- selftest                       # every reference proof through the checker
npm run pilot -- calibrate --dry-run            # how many attempts and calls a run makes
npm run pilot -- calibrate                      # the real run; needs an API key in .env
```

- **An attempt** is a first proof plus up to three repairs, each sent back with Lean's errors. Each theorem is tried with its lemmas given as a library, and each target also alone, to test whether it really needs them.
- **The checker** ([src/lean/checker.ts](../src/lean/checker.ts)) imports only the public definitions and states the agent's library as axioms. `#print axioms` then lists exactly which library theorems a proof used: the soundness check and the attribution in one. A check takes about 0.3 seconds. All 42 reference proofs pass, using exactly the theorems the reference tree says.
- **Transcripts** are large, so they stay out of this repository (`lean/runs/`).

## The number theory set (`nt3`, 2026-12-06)

Elementary number theory from the same numbers as the deep and QR sets, chapter by chapter. `nt3` is chapters 1 to 3: arithmetic (order, division with remainder), the gcd (Euclid's algorithm, Bézout) and primes (Euclid's lemma, unique factorization, infinitely many primes). 23 targets, N1 to N23.

- **Public:** the gcd's definition ([Problems/NtDefs.lean](Problems/NtDefs.lean)) and the targets ([Problems/NtTargets.lean](Problems/NtTargets.lean)).
- **Private, like QR's:** the reference proofs (`Reference/NT.lean`, which reuse the deep and QR proofs) and the map (`reference-dag-nt3.md`).
- **Hubs:** two hidden lemmas that many targets rest on. Bézout feeds 6 targets, unique factorization 5.
- **In the simulation:** what the rules predict on this tree, before any paid run: [results, section 4ah](../docs/ai-agent-results.md#4ah-before-the-nt3-runs-what-the-simulation-predicts-no-model-runs-2026-12-10).
- **Later chapters** go below the first three, under the same names, so `nt5` and `nt8` will hold all of `nt3`.

```sh
lake build Reference.NTCheck                # Lean checks every reference proof and target
python3 levels.py nt3                       # writes reference-dag-nt3.md, with the hubs
npm run pilot -- selftest --problems nt3    # every reference proof through the harness's checker
```

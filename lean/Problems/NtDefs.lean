import Problems.QrDefs

/-!
# OSO number theory set ("nt"): definitions

Public to every agent in a run on a number theory set (`nt3`, and later `nt5`, `nt8`). The QR set's numbers and
everything defined there (addition, multiplication, powers, order, divisibility, primes, sums, binomial
coefficients, congruences, products over a range, remainders and quotients, counting), plus the greatest common
divisor, computed by Euclid's algorithm.

A factorization of `n` is written with what is already here: `k` numbers `f 0, …, f (k - 1)`, each prime, with
`prod f k = n`; how often a number `v` occurs in it is `count (fun i => decide (f i = v)) k`.
-/

namespace OSO
namespace N

/-- Euclid's algorithm with at most `k` steps: while `a ≠ 0`, replace `(a, b)` by `(b % a, a)`; then the answer is `b`. -/
def gcdAux : N → N → N → N
  | zero, _, b => b
  | succ k, a, b => if a = 0 then b else gcdAux k (mod b a) a

/-- The greatest common divisor of `a` and `b`, by Euclid's algorithm. `a + 1` steps are always enough, since
the first number goes down at every step. `gcd 0 b = b`. -/
def gcd (a b : N) : N := gcdAux (succ a) a b

end N
end OSO

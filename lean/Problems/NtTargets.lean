import Problems.NtDefs

/-!
# OSO number theory set ("nt"): the posted targets

Public to every agent in a run on a number theory set. Elementary number theory from the definitions, chapter by
chapter; the bounty of each target is 4 · 2^(depth − 1), its depth measured from the hidden reference proofs.
`nt3` posts chapters 1 to 3 (N1 to N23). Later chapters add targets after these, so ids never change.
-/

namespace OSO
open N

/-! ## Chapter 1. Arithmetic: order, cancelling, division with remainder -/

/-- **N1**: a nonzero factor cancels. -/
def target_N1 : Prop := ∀ a b c : N, 0 < c → c * a = c * b → a = b

/-- **N2**: powers of a number above 1 grow. -/
def target_N2 : Prop := ∀ a m n : N, 1 < a → m < n → a ^ m < a ^ n

/-- **N3**: division with remainder is unique. -/
def target_N3 : Prop := ∀ n q r : N, r < n → div (n * q + r) n = q ∧ mod (n * q + r) n = r

/-- **N4**: `n` divides `a` exactly when the remainder is 0. -/
def target_N4 : Prop := ∀ n a : N, 0 < n → (n ∣ a ↔ mod a n = 0)

/-- **N5**: the remainder mod `n`, then mod a divisor `m` of `n`, is the remainder mod `m`. -/
def target_N5 : Prop := ∀ m n a : N, 0 < m → m ∣ n → mod (mod a n) m = mod a m

/-! ## Chapter 2. Divisibility and the greatest common divisor -/

/-- **N6**: Euclid's algorithm gives the greatest common divisor. -/
def target_N6 : Prop := ∀ a b : N, gcd a b ∣ a ∧ gcd a b ∣ b ∧ ∀ d, d ∣ a → d ∣ b → d ∣ gcd a b

/-- **N7**: the gcd does not depend on the order. -/
def target_N7 : Prop := ∀ a b : N, gcd a b = gcd b a

/-- **N8**: Bézout for coprime numbers, without negative numbers. -/
def target_N8 : Prop := ∀ a b : N, 0 < a → gcd a b = 1 → ∃ x y, a * x = b * y + 1

/-- **N9**: Gauss's lemma. -/
def target_N9 : Prop := ∀ a b c : N, gcd a b = 1 → a ∣ b * c → a ∣ c

/-- **N10**: the gcd of multiples. -/
def target_N10 : Prop := ∀ c a b : N, gcd (c * a) (c * b) = c * gcd a b

/-- **N11**: a product of numbers coprime to `c` is coprime to `c`. -/
def target_N11 : Prop := ∀ a b c : N, gcd a c = 1 → gcd b c = 1 → gcd (a * b) c = 1

/-- **N12**: coprime divisors of `n` multiply to a divisor of `n`. -/
def target_N12 : Prop := ∀ a b n : N, gcd a b = 1 → a ∣ n → b ∣ n → a * b ∣ n

/-- **N13**: powers of a number coprime to `b` stay coprime to `b`. -/
def target_N13 : Prop := ∀ a b : N, gcd a b = 1 → ∀ k : N, gcd (a ^ k) b = 1

/-! ## Chapter 3. Primes -/

/-- **N14**: a prime that does not divide `a` is coprime to it. -/
def target_N14 : Prop := ∀ p a : N, Prime p → ¬ p ∣ a → gcd p a = 1

/-- **N15**: Euclid's lemma for a product of many factors. -/
def target_N15 : Prop := ∀ (p : N) (f : N → N) (n : N), Prime p → p ∣ prod f n → ∃ k, k < n ∧ p ∣ f k

/-- **N16**: coprime exactly when no prime divides both. -/
def target_N16 : Prop := ∀ a b : N, gcd a b = 1 ↔ ∀ p, Prime p → p ∣ a → ¬ p ∣ b

/-- **N17**: there are infinitely many primes. -/
def target_N17 : Prop := ∀ n : N, ∃ p, Prime p ∧ n < p

/-- **N18**: every number above 0 is a product of primes. -/
def target_N18 : Prop := ∀ n : N, 0 < n → ∃ k f, (∀ i, i < k → Prime (f i)) ∧ prod f k = n

/-- **N19**: unique factorization: a product of primes for `n` exists, and any two have every number equally often. -/
def target_N19 : Prop := ∀ n : N, 0 < n → ∃ k f, (∀ i, i < k → Prime (f i)) ∧ prod f k = n ∧
  ∀ l g, (∀ j, j < l → Prime (g j)) → prod g l = n →
    ∀ v, count (fun i => decide (f i = v)) k = count (fun j => decide (g j = v)) l

/-- **N20**: multiplicities add over a product. -/
def target_N20 : Prop := ∀ (f g h : N → N) (k l m : N), (∀ i, i < k → Prime (f i)) → (∀ j, j < l → Prime (g j)) →
  (∀ i, i < m → Prime (h i)) → prod h m = prod f k * prod g l →
    ∀ v, count (fun i => decide (h i = v)) m = count (fun i => decide (f i = v)) k + count (fun j => decide (g j = v)) l

/-- **N21**: in a factorization of a square, every number occurs an even number of times. -/
def target_N21 : Prop := ∀ (f : N → N) (k m : N), (∀ i, i < k → Prime (f i)) → prod f k = m * m →
  ∀ v, ∃ c, count (fun i => decide (f i = v)) k = c + c

/-- **N22**: the divisors of a prime power are the smaller powers. -/
def target_N22 : Prop := ∀ p d k : N, Prime p → d ∣ p ^ k → ∃ j, j ≤ k ∧ d = p ^ j

/-- **N23**: the square root of 2 is not a fraction. -/
def target_N23 : Prop := ∀ a b : N, 0 < b → a * a ≠ two * (b * b)

end OSO

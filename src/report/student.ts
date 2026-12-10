// Student's t, for 95% ranges of means over a few runs.

/** Student t: the 97.5% point for df degrees of freedom (a 95% range is ± this many standard errors). From the
 *  t distribution's CDF (regularized incomplete beta, by its continued fraction), solved by bisection. */
export function t975(df: number): number {
  if (!(df >= 1)) return NaN;
  const lgamma = (z: number) => { const g = [76.18009172947146, -86.50532032941677, 24.01409824083091, -1.231739572450155, 0.1208650973866179e-2, -0.5395239384953e-5]; let x = z, y = z, t = z + 5.5; t -= (x + 0.5) * Math.log(t); let s = 1.000000000190015; for (const c of g) s += c / ++y; return -t + Math.log(2.5066282746310005 * s / x); };
  const betacf = (a: number, b: number, x: number) => {
    let c = 1, d = 1 - (a + b) * x / (a + 1); d = Math.abs(d) < 1e-30 ? 1e-30 : d; d = 1 / d; let h = d;
    for (let m = 1; m < 300; m++) {
      let aa = m * (b - m) * x / ((a + 2 * m - 1) * (a + 2 * m));
      d = 1 + aa * d; d = Math.abs(d) < 1e-30 ? 1e-30 : d; c = 1 + aa / c; c = Math.abs(c) < 1e-30 ? 1e-30 : c; d = 1 / d; h *= d * c;
      aa = -(a + m) * (a + b + m) * x / ((a + 2 * m) * (a + 2 * m + 1));
      d = 1 + aa * d; d = Math.abs(d) < 1e-30 ? 1e-30 : d; c = 1 + aa / c; c = Math.abs(c) < 1e-30 ? 1e-30 : c; d = 1 / d; const del = d * c; h *= del;
      if (Math.abs(del - 1) < 1e-14) break;
    }
    return h;
  };
  const ibeta = (a: number, b: number, x: number) => { const bt = Math.exp(lgamma(a + b) - lgamma(a) - lgamma(b) + a * Math.log(x) + b * Math.log(1 - x)); return x < (a + 1) / (a + b + 2) ? bt * betacf(a, b, x) / a : 1 - bt * betacf(b, a, 1 - x) / b; };
  // P(|T| > t) = I_{df/(df+t²)}(df/2, 1/2); find t where it is 5%.
  const tail = (t: number) => ibeta(df / 2, 0.5, df / (df + t * t));
  let lo = 0, hi = 1000;
  for (let k = 0; k < 200; k++) { const mid = (lo + hi) / 2; if (tail(mid) > 0.05) lo = mid; else hi = mid; }
  return (lo + hi) / 2;
}

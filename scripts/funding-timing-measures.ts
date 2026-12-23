// Measures for scripts/funding-timing.ts, apart from the script so the tests can call them.

interface Turn { kind: string; ok: boolean; target?: string; cost?: number; coordCost?: number }
/** What a turn spent: its own cost and the library lookup the harness paid for it. */
const spentOn = (a: Turn) => (a.cost ?? 0) + (a.coordCost ?? 0);

/** What a run spent, from its actions.jsonl text. A line that does not parse (a last line half written when a run
 *  was killed) is skipped; the rest still count. */
export function costOfLines(text: string): number {
  let total = 0;
  for (const line of text.split('\n')) {
    if (!line.trim()) continue;
    try { total += spentOn(JSON.parse(line) as Turn); } catch { /* a partial line: skip it */ }
  }
  return total;
}

/** Money spent, in turn order, up to and including the turn that proved the k-th distinct target; null if the run
 *  never proved k. */
export function spentToTarget(actions: Turn[], k: number): number | null {
  const proved = new Set<string>();
  let spent = 0;
  for (const a of actions) {
    spent += spentOn(a);
    if (a.kind === 'target' && a.ok && a.target !== undefined) {
      proved.add(a.target);
      if (proved.size >= k) return spent;
    }
  }
  return null;
}

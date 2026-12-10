// A lab's own notebook (option `notebook`): a small text the lab writes in its normal reply and the harness gives
// back at the start of each of its turns. See docs/lab-notebook.md.
//
// A lab has no memory between turns. With `lookup` it sees every library result by name, yet it still proposes
// results that are there under another name (zero_lt_two when the library has two_pos), and nearly half of its
// duplicate proposals repeat its own earlier lemma. A list of names cannot fix that; the lab's own notes can.
//
// The block in a reply:
//
//   ACTION: lemma
//   ```lean
//   theorem …
//   ```
//   NOTES:
//   - two_pos : (0 : N) < two   (lab 3) is "zero_lt_two"
//   - plan: M5 needs dvd_add_right, then prime_dvd_of_lt
//
// A line that starts with NOTES: (outside a code block) starts it; it runs to the end of the reply. Notes may also
// begin on that line (`NOTES: plan: …`), which is how models often write them. It replaces the whole notebook. A reply without the block leaves the notebook as it is. Everything here is plain text work: it is
// the same for every domain (Lean, Python).
import { tokenEstimate } from './lookup.ts';

/** The most tokens a notebook may have, when the option does not say. */
export const NOTEBOOK_TOKENS = 600;

// The line that starts the block: NOTES: at the start of a line, in capitals; what follows on the line is the first
// of the notes (in a first replay every lab wrote "NOTES: <text>" on one line). A heading mark or bold around it is
// allowed (### NOTES:, **NOTES:**), since models add them; anything before it on the line is not ("My NOTES:",
// "-- NOTES:", "- NOTES:"), nor is lower case.
const MARK = /^\s{0,3}(?:#{1,6}\s*)?(?:\*\*|__)?NOTES:(?:\*\*|__)?(?:\s+(.*))?$/;
const ACTION = /^\s*ACTION:/i;
const fences = (line: string) => line.split('```').length - 1;

/**
 * A reply split into the part the harness reads as before (`body`: the ACTION line and the code) and the lab's
 * notes (`notes`; null when the reply has no NOTES block, or an empty one).
 *
 * - The block starts at the first line that starts with NOTES: and is outside a code block; the rest of that line
 *   is its first line. Inside a code block
 *   (also one the reply never closed) such a line is code, not notes.
 * - It runs to the end of the reply. Code blocks inside it are part of the notes, so they are never taken for the
 *   answer. One exception: when the reply has no ACTION line before the block, the block ends at the next ACTION
 *   line, so a lab that writes its notes first does not lose its answer.
 * - Notes wrapped in one code fence lose the fence.
 */
export function splitNotes(text: string): { body: string; notes: string | null } {
  const lines = text.split('\n');
  let open = false, start = -1, actionBefore = false;
  for (let k = 0; k < lines.length; k++) {
    const n = fences(lines[k]);
    if (!open && MARK.test(lines[k])) { start = k; break; }
    if (ACTION.test(lines[k])) actionBefore = true;
    if (n % 2) open = !open;
  }
  if (start < 0) return { body: text, notes: null };
  let end = lines.length;
  if (!actionBefore) { const next = lines.findIndex((l, k) => k > start && ACTION.test(l)); if (next >= 0) end = next; }
  const mine = [MARK.exec(lines[start])![1] ?? '', ...lines.slice(start + 1, end)].map((l) => l.trimEnd());
  const trim = () => { while (mine.length && !mine[0].trim()) mine.shift(); while (mine.length && !mine.at(-1)!.trim()) mine.pop(); };
  trim();
  if (mine.length >= 2 && /^\s*```\w*\s*$/.test(mine[0]) && /^\s*```\s*$/.test(mine.at(-1)!) && mine.slice(1, -1).every((l) => !fences(l))) { mine.shift(); mine.pop(); trim(); }
  const body = [...lines.slice(0, start), ...lines.slice(end)].join('\n').trimEnd();
  return { body, notes: mine.length ? mine.join('\n') : null };
}

/** Notes cut to the size limit: the first whole lines that fit (a first line that is too long by itself is cut).
 *  `dropped`: how many lines were left out or cut. */
export function fitNotes(notes: string, maxTokens = NOTEBOOK_TOKENS): { text: string; dropped: number } {
  if (tokenEstimate(notes) <= maxTokens) return { text: notes, dropped: 0 };
  const lines = notes.split('\n');
  let keep = 0;
  while (keep < lines.length && tokenEstimate(lines.slice(0, keep + 1).join('\n')) <= maxTokens) keep++;
  if (keep === 0) return { text: lines[0].slice(0, Math.floor(maxTokens * 3.2)), dropped: lines.length };
  return { text: lines.slice(0, keep).join('\n').trimEnd(), dropped: lines.length - keep };
}

/** Each lab's notebook as a run's turns left it: the last one a reply set (for a run whose result does not hold them). */
export function notebooksFrom(actions: { agent: number; transcript?: { notebook?: string; notebookCut?: number }[] }[], labs: number): { notebooks: string[]; cut: number[] } {
  const notebooks = Array.from({ length: labs }, () => ''), cut = Array.from({ length: labs }, () => 0);
  for (const a of actions) for (const t of a.transcript ?? []) if (t.notebook !== undefined && a.agent < labs) { notebooks[a.agent] = t.notebook; cut[a.agent] = t.notebookCut ?? 0; }
  return { notebooks, cut };
}

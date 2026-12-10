// Library lookup done by the harness, with no model call (option `lookup`).
//
// A lab knows what has been proved only from its prompt. Shown 60 results of a library of hundreds, labs kept
// proposing basics that were already there (a fifth to nearly half of all replies in the sharing setups of
// qrm3-fixed-1b and qrm3-follow-2: docs/ai-agent-results.md, section 5), and each such proposal cost a model call,
// then more calls as the harness asked for "something that is not there yet". With `lookup` the harness does the
// looking up itself:
//
//   1. every prompt carries an index of the whole library by name (the harness pays for its tokens);
//   2. a proposal that is already in the library is settled at once: no further model call in that turn, and the
//      lab is reminded of it at its next turn;
//   3. a proof that cites a result by another name for it (add_comm for add_comm_N) is matched to the library and
//      checked again, by the checker alone.
//
// Everything here is plain text work on names and statements: it works for any domain whose results have a name and
// a statement (Lean lemmas, Python functions). Whether a matched name is the right one is always the checker's call.
import { words } from './search.ts';

/** One result as the lookup sees it. */
export interface Known { name: string; statement: string; own?: boolean }

// What labs append to a name to make it new: the number type, their lab, the round, a counter.
const SUFFIX = /(?:_n\d*|_nat|_lab\d+|_l\d+|_r\d+|_v\d+|_\d+|_aux|_lemma|_lem|_oso|_new|_alt|_helper|_basic|_simple|_fresh|_own|_mine|')$/i;

/** A result's usual name: the name without namespace and without the endings labs add to make a name new
 *  (`OSO.add_comm_N`, `add_comm_lab2_r91`, `add_comm'` are all `add_comm`). Lower case; never empty. */
export function naturalName(name: string): string {
  let n = name.split('.').pop() ?? name;
  for (let k = 0; k < 6 && SUFFIX.test(n) && n.replace(SUFFIX, '').length > 0; k++) n = n.replace(SUFFIX, '');
  return n.toLowerCase();
}

/** A rough count of the tokens of a text (models differ; this errs a little high for names and symbols). */
export const tokenEstimate = (text: string) => Math.ceil(text.length / 3.2);

/**
 * The whole library as a list of names a lab can cite, grouped by the first word of the usual name so that related
 * results sit together (`add: add_comm_N, add_assoc_N*; mul: …`). A lab's own results are marked `*`. Within a
 * group the order is the library's (oldest first). If the list would pass `maxTokens`, the largest groups are cut
 * and say how many names are left out; the count of all results is always given.
 */
export function libraryIndex(entries: Known[], maxTokens = 4000): { text: string; names: number; shown: number } {
  if (!entries.length) return { text: '', names: 0, shown: 0 };
  const groups = new Map<string, Known[]>();
  for (const e of entries) {
    const key = words(naturalName(e.name))[0] ?? '-';
    groups.set(key, [...(groups.get(key) ?? []), e]);
  }
  const short = (e: Known) => `${e.name.split('.').pop()}${e.own ? '*' : ''}`;
  const keys = [...groups.keys()].sort((a, b) => groups.get(b)!.length - groups.get(a)!.length || a.localeCompare(b));
  const cut = new Map<string, number>();
  const render = () => keys.map((k) => {
    const all = groups.get(k)!, keep = cut.get(k) ?? all.length;
    // The newest stay: the oldest of a large group are the basics a lab is most likely to know by their usual names.
    return `${k}: ${all.slice(all.length - keep).map(short).join(', ')}${keep < all.length ? `, and ${all.length - keep} older` : ''}`;
  }).join('\n');
  let text = render();
  for (let guard = 0; tokenEstimate(text) > maxTokens && guard < 10_000; guard++) {
    const k = keys.reduce((best, x) => ((cut.get(x) ?? groups.get(x)!.length) > (cut.get(best) ?? groups.get(best)!.length) ? x : best), keys[0]);
    const now = cut.get(k) ?? groups.get(k)!.length;
    if (now <= 1) break;
    cut.set(k, Math.max(1, Math.floor(now * 0.8)));
    text = render();
  }
  const shown = keys.reduce((n, k) => n + (cut.get(k) ?? groups.get(k)!.length), 0);
  return { text, names: entries.length, shown };
}

/** The names the checker did not know, read from its errors (Lean: "Unknown identifier `x`", "Unknown constant `x`";
 *  Python: "name 'x' is not defined"). Each once, in order. */
export function unknownNames(errors: string[]): string[] {
  const out: string[] = [];
  for (const e of errors) {
    // A name may itself end in ' (zero_add'): only a quote that closes an opening ' is dropped.
    for (const m of e.matchAll(/[Uu]nknown (?:identifier|constant)\s+([`'‘"]?)([\p{L}_][\p{L}\p{N}_.'!?]*)/gu)) out.push(m[1] === "'" && m[2].endsWith("'") ? m[2].slice(0, -1) : m[2]);
    for (const m of e.matchAll(/name '([A-Za-z_][A-Za-z0-9_]*)' is not defined/g)) out.push(m[1]);
  }
  return [...new Set(out)];
}

/** Library results a lab may have meant by a name the checker did not know: those with the same usual name, the
 *  lab's own first, then the newest. At most `limit`. */
export function candidates(unknown: string, entries: Known[], limit = 3): Known[] {
  const want = naturalName(unknown);
  return entries
    .map((e, k) => ({ e, k }))
    .filter(({ e }) => naturalName(e.name) === want && e.name.split('.').pop() !== unknown.split('.').pop())
    .sort((a, b) => Number(!!b.e.own) - Number(!!a.e.own) || b.k - a.k)
    .slice(0, limit)
    .map(({ e }) => e);
}

/** A proof with every whole-word use of one name replaced by another (`OSO.add_comm` and `add_comm` both become
 *  `OSO.add_comm_N` when `to` carries the namespace; a longer name that contains `from` is left alone). */
export function substituteName(code: string, from: string, to: string): string {
  const bare = from.split('.').pop()!;
  const esc = bare.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  // Not part of a longer identifier on either side; an optional namespace before it goes with it.
  return code.replace(new RegExp(`(?<![\\p{L}\\p{N}_'])(?:[\\p{L}_][\\p{L}\\p{N}_]*\\.)*${esc}(?![\\p{L}\\p{N}_'.!?])`, 'gu'), to);
}

/**
 * A proof with the names its checker did not know replaced by library results of the same usual name, one choice
 * of replacement per try, best first. Empty when no unknown name has a candidate. The caller checks each try: the
 * first the checker accepts is what the lab meant.
 */
export function resolutions(code: string, errors: string[], entries: Known[], limit = 3, cite: (name: string) => string = (n) => n): { code: string; from: string; to: string }[] {
  const out: { code: string; from: string; to: string }[] = [];
  const unknown = unknownNames(errors).map((u) => ({ u, c: candidates(u, entries, limit) })).filter((x) => x.c.length);
  if (!unknown.length) return out;
  // Every unknown name with a candidate takes its best one; then, for the first unknown name only, its other candidates.
  const withBest = (pick: (u: string, c: Known[]) => Known) => unknown.reduce((acc, { u, c }) => substituteName(acc, u, cite(pick(u, c).name)), code);
  out.push({ code: withBest((_, c) => c[0]), from: unknown.map((x) => x.u).join(', '), to: unknown.map((x) => cite(x.c[0].name)).join(', ') });
  for (const alt of unknown[0].c.slice(1)) out.push({ code: withBest((u, c) => (u === unknown[0].u ? alt : c[0])), from: unknown[0].u, to: cite(alt.name) });
  return out.slice(0, limit).filter((x) => x.code !== code);
}

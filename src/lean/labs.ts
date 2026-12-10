// Labs of different strength in one run (`--labs strong,strong,weak,weak`), for Lean and code runs alike.
// A kind is a name for a model, a reasoning effort and a number of repairs; each lab is of one kind. The harness
// then runs each lab with its kind's settings (the same per-lab settings a designed race uses: agents, effortByLab,
// repairsByLab), saves each lab's kind with the run, and reports results per kind.
import type { CommunityOptions, CommunityResult } from './community.ts';

type Effort = 'low' | 'medium' | 'high';
/** A kind of lab. No model: the lab runs on its entry of --agents. */
export interface LabKind { model?: string; effort: Effort; repairs: number }

/** The built-in kinds: a strong lab thinks harder and may repair a failed proof twice; a weak one gets one try. */
export const LAB_KINDS: Record<string, LabKind> = {
  strong: { effort: 'high', repairs: 2 },
  weak: { effort: 'low', repairs: 0 },
};

/** A kind's settings from text such as `model=code:sonnet,effort=high,repairs=2` (any part may be left out). */
export function parseKind(text: string, base: LabKind): LabKind {
  const out: LabKind = { ...base };
  for (const part of text.split(',').map((x) => x.trim()).filter(Boolean)) {
    const eq = part.indexOf('=');
    const key = eq < 0 ? part : part.slice(0, eq), v = eq < 0 ? '' : part.slice(eq + 1);
    if (key === 'model' && v) out.model = v;
    else if (key === 'effort' && ['low', 'medium', 'high'].includes(v)) out.effort = v as Effort;
    else if (key === 'repairs' && /^\d+$/.test(v)) out.repairs = Number(v);
    else throw new Error(`lab kind: cannot read "${part}" (use model=NAME, effort=low|medium|high, repairs=N)`);
  }
  return out;
}

/**
 * The per-lab settings for a list of kinds. `agents` gives the models of labs whose kind names none: one model for
 * all labs, or one per lab. Returns what to merge into a run's options.
 */
export function labOptions(labs: string[], kinds: Record<string, LabKind>, agents: string[]): Pick<CommunityOptions, 'agents' | 'effortByLab' | 'repairsByLab' | 'labKinds' | 'kinds'> {
  const unknown = [...new Set(labs.filter((k) => !kinds[k]))];
  if (unknown.length) throw new Error(`labs: unknown kind ${unknown.join(', ')}; known: ${Object.keys(kinds).join(', ')}`);
  if (agents.length !== 1 && agents.length !== labs.length && labs.some((k) => !kinds[k].model)) throw new Error(`labs: --agents must name one model for all labs or one per lab (${labs.length}), not ${agents.length}`);
  const used = Object.fromEntries([...new Set(labs)].map((k) => [k, kinds[k]]));
  return {
    agents: labs.map((k, i) => kinds[k].model ?? agents[agents.length === 1 ? 0 : i]),
    effortByLab: labs.map((k) => kinds[k].effort),
    repairsByLab: labs.map((k) => kinds[k].repairs),
    labKinds: labs,
    kinds: used,
  };
}

/** Each lab's kind, or null for a run without kinds. */
export const kindsOf = (o: Pick<CommunityOptions, 'labKinds'>) => (o.labKinds?.length ? o.labKinds : null);

/** One line per kind for a summary: "strong (labs 1, 2): `model`, effort high, 2 repairs". */
export function kindLines(o: Pick<CommunityOptions, 'labKinds' | 'agents' | 'effortByLab' | 'repairsByLab' | 'effort' | 'repairs'>): string[] {
  const labs = kindsOf(o);
  if (!labs) return [];
  return [...new Set(labs)].map((k) => {
    const is = labs.map((x, i) => (x === k ? i : -1)).filter((i) => i >= 0);
    const models = [...new Set(is.map((i) => o.agents[i]))];
    const repairs = o.repairsByLab?.[is[0]] ?? o.repairs;
    return `${k} (lab${is.length > 1 ? 's' : ''} ${is.map((i) => i + 1).join(', ')}): ${models.map((m) => `\`${m}\``).join(', ')}, effort ${o.effortByLab?.[is[0]] ?? o.effort}, ${repairs} repair${repairs === 1 ? '' : 's'}`;
  });
}

export interface KindStats {
  kind: string; labs: number;
  /** Targets first proved by a lab of this kind, and new lemmas (helpers, in code runs) its labs had accepted. */
  targets: number; lemmas: number;
  earnings: number; spent: number;
  /** Money the funder released to the kind's labs (money follows earnings), or their fixed budgets. */
  money: number;
  /** With money in epochs or rounds: the kind's share of the money released in each epoch (each round without epochs). */
  moneyShare?: number[];
}

/** A run's results per kind of lab (empty for a run without kinds). */
export function statsByKind(r: CommunityResult, cost: (a: CommunityResult['actions'][number]) => number): KindStats[] {
  const labs = kindsOf(r.opts);
  if (!labs) return [];
  const first = new Map<string, number>();
  for (const a of [...r.actions].sort((x, y) => x.round - y.round || x.t - y.t)) if (a.kind === 'target' && a.ok && a.target && !first.has(a.target)) first.set(a.target, a.agent);
  return [...new Set(labs)].map((kind) => {
    const is = new Set(labs.map((x, i) => (x === kind ? i : -1)).filter((i) => i >= 0));
    const sum = (xs: number[] | undefined) => [...is].reduce((a, i) => a + (xs?.[i] ?? 0), 0);
    const share = r.releases?.map((e) => { const all = e.amounts.reduce((a, b) => a + b, 0); return all > 0 ? sum(e.amounts) / all : 0; });
    return {
      kind, labs: is.size,
      targets: [...first.values()].filter((i) => is.has(i)).length,
      lemmas: r.actions.filter((a) => is.has(a.agent) && a.kind === 'lemma' && a.ok && !/trivial|duplicate/.test(a.reason ?? '')).length,
      earnings: sum(r.earnings),
      spent: r.actions.filter((a) => is.has(a.agent)).reduce((a, x) => a + cost(x), 0),
      money: r.opts.follow === undefined ? r.opts.budget * is.size : sum(r.released),
      ...(share?.length ? { moneyShare: share } : {}),
    };
  });
}

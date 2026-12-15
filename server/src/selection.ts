// The readings chosen by fit (head's message 54; steps.json, K's rule_after): K ranks all twelve traditions
// by how much of its own question the night gives each (strong, some, little, none); the exact check keeps
// only what the dreamer's words support; the order is by degree with ties by the night's seed; and the walk
// down that order composes the first three and, speculatively, those after them, so that a tradition that
// declines or fails is replaced by the next one down. Which readings show is decided by the order alone,
// never by which came back first, which was longer or which was more striking (rule 10). Nothing is logged
// here, and no word of a night leaves it (R3).
import { isRecord, keysOf, occursIn, seeded } from './orchestrate.ts';

/** What a tradition's reading may need that the night did not hold, by kind (K's file; Lens Practice §3.1). */
export const NEEDS = ['station', 'history', 'asking_of_the_night', 'day_residue', 'tonight_stance', 'session_asking'] as const;
export type Need = (typeof NEEDS)[number];

/** The degrees of fit, best first. */
export const FITS = ['strong', 'some', 'little', 'none'] as const;
export type Fit = (typeof FITS)[number];

/** The readings every night offers, and the most it shows (K's rule_after (a): three, and three the cap). */
export const CAP = 3;

/**
 * The founder's rule (D195), behind a switch until Model Work's new N and N-check instructions arrive: the three
 * best fits of K's ranking only, a decline is a failed place and never shown, and a place lost (failing N-check
 * after its one recomposition) is replaced by the next of the ranking, one at a time, with no speculative waves.
 * Off, the readings are chosen as the fourth amendment built them (waves of six and three, a last-resort decline).
 */
export const THREE_ONLY = false;

/** One tradition as K judged it and the exact check left it. */
export interface Ranked {
  readonly label: string;
  readonly fit: Fit;
  /** The image the tradition stands in front of, one of the candidates; null for none. */
  readonly image: string | null;
  /** The dreamer's words quoted as showing it, each in the account or an answer; empty for none. */
  readonly evidence: readonly string[];
  /** What its reading may not assume (they never drop a tradition). */
  readonly needs: readonly Need[];
}

const isNeed = (x: unknown): x is Need => (NEEDS as readonly unknown[]).includes(x);
const isFit = (x: unknown): x is Fit => (FITS as readonly unknown[]).includes(x);

/**
 * K's answer, checked by the exact check (steps.json, K's exact_check): all of [labels] exactly once, each
 * entry whole, null where the answer is not that. An entry whose fit is above none but whose image is not one
 * of [candidates], whose evidence is empty or not verbatim in [sources], or whose needs are not among the six
 * kinds, is treated as none (rule 1); how many were, is counted. A none holds no image and no evidence.
 */
export function parseRanking(
  a: Record<string, unknown>,
  labels: readonly string[],
  candidates: readonly string[],
  sources: readonly string[],
): { entries: Ranked[]; demoted: number } | null {
  if (keysOf(a) !== 'ranking' || !Array.isArray(a['ranking']) || a['ranking'].length !== labels.length) return null;
  const entries: Ranked[] = [];
  let demoted = 0;
  for (const row of a['ranking'] as unknown[]) {
    if (!isRecord(row) || keysOf(row) !== 'evidence,fit,image,label,needs_not_told') return null;
    const { label, fit, image, evidence, needs_not_told: needs } = row;
    if (typeof label !== 'string' || !labels.includes(label) || entries.some((e) => e.label === label)) return null;
    if (!isFit(fit) || !(image === null || typeof image === 'string')) return null;
    if (!Array.isArray(evidence) || !evidence.every((e) => typeof e === 'string')) return null;
    if (!Array.isArray(needs)) return null;
    const kept = needs.filter(isNeed);
    const whole =
      image !== null &&
      candidates.includes(image) &&
      evidence.length > 0 &&
      evidence.every((e) => sources.some((s) => occursIn(e as string, s))) &&
      kept.length === needs.length;
    if (fit === 'none' || !whole) {
      if (fit !== 'none') demoted++;
      entries.push({ label, fit: 'none', image: null, evidence: [], needs: kept });
    } else {
      entries.push({ label, fit, image, evidence: evidence as string[], needs: kept });
    }
  }
  return { entries, demoted };
}

/**
 * The order (rule 2): by degree, ties within a degree by the night's seed, never by K's order and never by
 * which reading would be more striking. The seed orders each degree's labels from a fixed starting point
 * (their own sorted order), so that the order K listed them in changes nothing.
 */
export function orderByFit(entries: readonly Ranked[], seed: number): Ranked[] {
  return FITS.flatMap((fit) => {
    const group = entries.filter((e) => e.fit === fit).sort((x, y) => (x.label < y.label ? -1 : x.label > y.label ? 1 : 0));
    return seeded(group, seed);
  });
}

/** What composing one tradition came to: a reading, a decline that passed its check, or nothing that stands. */
export type Outcome<B> = { readonly kind: 'reading'; readonly block: B } | { readonly kind: 'decline'; readonly block: B } | { readonly kind: 'failed' };

/** What the walk found: the readings of the first [CAP] places that read, the declines that passed, and how many places were composed. */
export interface Walked<B> {
  readonly readings: { readonly index: number; readonly block: B }[];
  readonly declines: { readonly index: number; readonly block: B }[];
  readonly launched: number;
}

/**
 * Walks the order of [count] places (rule 5, rule 10). The first wave composes the places the night offers and
 * as many after them, speculatively, to shorten the wait; each wave after that, [more] at a time, while fewer
 * than [cap] places above have read. A place takes a reading only when every place above it has been composed
 * and has not read, so the readings shown are the first [cap] of the order that read, whichever came back
 * first; what was composed and is not needed is dropped, never kept or compared.
 */
export async function walk<B>(
  count: number,
  compose: (index: number) => Promise<Outcome<B>>,
  cap: number = CAP,
  first: number = 2 * CAP,
  more: number = CAP,
): Promise<Walked<B>> {
  const outcomes: Outcome<B>[] = [];
  let launched = 0;
  let wave = first;
  while (launched < count) {
    const from = launched;
    const to = Math.min(count, from + wave);
    launched = to;
    wave = more;
    const done = await Promise.all(Array.from({ length: to - from }, (_, i) => compose(from + i)));
    outcomes.push(...done);
    if (outcomes.filter((o) => o.kind === 'reading').length >= cap) break;
  }
  const readings: Walked<B>['readings'][number][] = [];
  const declines: Walked<B>['declines'][number][] = [];
  outcomes.forEach((o, index) => {
    if (o.kind === 'reading' && readings.length < cap) readings.push({ index, block: o.block });
    if (o.kind === 'decline') declines.push({ index, block: o.block });
  });
  return { readings, declines, launched };
}

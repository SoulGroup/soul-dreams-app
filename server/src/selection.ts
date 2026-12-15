// The readings chosen by fit (steps.json, K's rule_after; D195): K ranks all twelve traditions by how much of
// its own question the night gives each (strong, some, little, none); the exact check keeps only what the
// dreamer's words support; the order is by degree with ties by the night's seed; and the walk down that order
// composes the first three and nothing else, a place lost being replaced by the next one down, composed only
// then, up to a ceiling of six places. Which readings show is decided by the order alone, never by which came
// back first, which was longer or which was more striking. Nothing is logged here, and no word of a night
// leaves it (R3).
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
 * The most traditions composed in a night, each with its one recomposition (K's rule_after (5), D195): at most
 * twelve N calls. Three are composed at first, in parallel; a place lost is replaced by the next of the order,
 * composed only then.
 */
export const CEILING = 6;

/** One tradition as K judged it and the exact check left it. */
/** An image as K names it and as the chain holds it: the dreamer's word and the dream it is in. */
export interface ImageRef {
  readonly word: string;
  readonly dream: number;
}

export interface Ranked {
  readonly label: string;
  readonly fit: Fit;
  /** The image the tradition stands in front of, one of the candidates, by its word and its dream; null for none. */
  readonly image: ImageRef | null;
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
  candidates: readonly ImageRef[],
  sources: readonly string[],
): { entries: Ranked[]; demoted: number } | null {
  if (keysOf(a) !== 'ranking' || !Array.isArray(a['ranking']) || a['ranking'].length !== labels.length) return null;
  const entries: Ranked[] = [];
  let demoted = 0;
  for (const row of a['ranking'] as unknown[]) {
    if (!isRecord(row) || keysOf(row) !== 'evidence,fit,image,label,needs_not_told') return null;
    const { label, fit, image, evidence, needs_not_told: needs } = row;
    if (typeof label !== 'string' || !labels.includes(label) || entries.some((e) => e.label === label)) return null;
    if (!isFit(fit)) return null;
    // An image is its word and its dream together (K's schema); anything else is not the answer.
    let ref: ImageRef | null = null;
    if (image !== null) {
      if (!(isRecord(image) && keysOf(image) === 'dream,word' && typeof image['word'] === 'string' && Number.isInteger(image['dream']))) return null;
      ref = { word: image['word'], dream: image['dream'] as number };
    }
    if (!Array.isArray(evidence) || !evidence.every((e) => typeof e === 'string')) return null;
    if (!Array.isArray(needs)) return null;
    const kept = needs.filter(isNeed);
    const whole =
      ref !== null &&
      candidates.some((c) => c.word === ref.word && c.dream === ref.dream) &&
      evidence.length > 0 &&
      evidence.every((e) => sources.some((s) => occursIn(e as string, s))) &&
      kept.length === needs.length;
    if (fit === 'none' || !whole) {
      if (fit !== 'none') demoted++;
      entries.push({ label, fit: 'none', image: null, evidence: [], needs: kept });
    } else {
      entries.push({ label, fit, image: ref, evidence: evidence as string[], needs: kept });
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

/** What composing one tradition came to: a reading that passed its checks, or nothing that stands (D195: no declines). */
export type Outcome<B> = { readonly kind: 'reading'; readonly block: B } | { readonly kind: 'failed' };

/** What the walk found: the readings that passed, in the order, how many places were composed, and whether the ceiling was reached. */
export interface Walked<B> {
  readonly readings: { readonly index: number; readonly block: B }[];
  readonly launched: number;
  /** Fewer than [cap] places passed when the last the ceiling allows had failed ('ceiling reached'). */
  readonly ceiling: boolean;
}

/**
 * Walks the order of [count] places (K's rule_after (3) to (5), D195). The first [cap] are composed at once and
 * nothing else; whenever a place is lost (its one recomposition failed too) the next of the order is composed,
 * only then, while fewer than [cap] places have passed or are in the making; at most [ceiling] places in all.
 * What passed is shown, the first [cap] of the order that passed, whichever came back first.
 */
export async function walk<B>(
  count: number,
  compose: (index: number) => Promise<Outcome<B>>,
  cap: number = CAP,
  ceiling: number = CEILING,
): Promise<Walked<B>> {
  const limit = Math.min(count, ceiling);
  const outcomes = new Map<number, Outcome<B>>();
  let launched = 0;
  let passed = 0;
  let making = 0;
  let ended = false;
  await new Promise<void>((resolve, reject) => {
    const topUp = (): void => {
      // A walk that has failed composes nothing more: the night has ended (Opus review, D91).
      while (!ended && launched < limit && passed + making < cap) {
        const index = launched++;
        making++;
        compose(index).then((outcome) => {
          making--;
          outcomes.set(index, outcome);
          if (outcome.kind === 'reading') passed++;
          topUp();
        }, (error: unknown) => {
          ended = true;
          reject(error);
        });
      }
      if (making === 0) resolve();
    };
    topUp();
  });
  const readings = [...outcomes.entries()]
    .sort((x, y) => x[0] - y[0])
    .flatMap(([index, o]) => (o.kind === 'reading' ? [{ index, block: o.block }] : []))
    .slice(0, cap);
  return { readings, launched, ceiling: readings.length < cap && launched >= ceiling };
}

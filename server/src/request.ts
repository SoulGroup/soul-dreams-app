// What the night's routes share: a request is one JSON object of known keys
// holding the night's language and its dreams in the dreamer's words, never an
// id, a date of the night or anything of the phone (R4). Nothing here logs or
// keeps anything (R3).
import type { Call, Prompt, Step } from './models.ts';

/** A body longer than this is refused before it is read. */
export const BODY_LIMIT = 262144;

export type Lang = 'en' | 'sv';

export type Parsed<T> = { readonly request: T } | { readonly refused: 400 | 413 };

/** Asks a step's model once. */
export type Ask = (step: Step, prompt: Prompt) => Promise<{ text: string; call: Call }>;

export const isRecord = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null && !Array.isArray(x);
export const filled = (x: unknown): x is string => typeof x === 'string' && x.trim() !== '';
export const strings = (x: unknown): x is string[] => Array.isArray(x) && x.every((s) => typeof s === 'string');
export const texts = (x: unknown): x is string[] => strings(x) && x.every(filled);

/** The keys of [x], sorted and joined, to compare with an expected set. */
export const keysOf = (x: Record<string, unknown>): string => Object.keys(x).sort().join();

/** [text] as a JSON object, or null where it is not one. */
export function objectIn(text: string): Record<string, unknown> | null {
  try {
    const parsed: unknown = JSON.parse(text);
    return isRecord(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

/** The body as a JSON object of only [keys], with a language and dreams; or the status that refuses it. */
export function objectOf(body: string, keys: readonly string[], limit: number = BODY_LIMIT): Record<string, unknown> | 400 | 413 {
  if (body.length > limit) return 413;
  const json = objectIn(body);
  if (json === null || !Object.keys(json).every((k) => keys.includes(k))) return 400;
  const dreams = json['dreams'];
  if ((json['lang'] !== 'en' && json['lang'] !== 'sv') || !texts(dreams) || dreams.length === 0) return 400;
  return json;
}

// What returns from earlier nights (head's message 65 item 4, message 66; steps.json "payload_never"): the one thing of
// an earlier night that may cross the wire is the phone's own match for a returning element: the dreamer's word as it
// was spelled then, and the date or dates it stood on. Never the earlier night's account, answers, writes, readings,
// reflections or any line composed then, and nothing about recurrence is kept off the phone. The list is read
// strictly: each item's keys are exactly `word` and `dates`; at most ten items; each word one line of plain text;
// one to three dates, none twice, each as the phone wrote it for people to read ("3 December", "3 december"):
// letters, digits and spaces, at most forty characters, never an ISO date (head's message 72 item 5; the model is
// given the date exactly so and never in another form). Nothing here logs anything (R3).
import { filled, isRecord, keysOf } from './orchestrate.ts';

/** One match: the dreamer's word as spelled on the earlier night(s), and the date(s) as the phone wrote them for people. */
export interface Returning {
  readonly word: string;
  readonly dates: readonly string[];
}

/** The most items, the most dates for one, and the longest word (characters). */
export const RETURNING_ITEMS = 10;
export const RETURNING_DATES = 3;
export const RETURNING_WORD = 80;

/** The longest date as written (characters). */
export const RETURNING_DATE = 40;

/** An ISO date anywhere in a text: [spokenDate] refuses it, so the phone's dates never reach a model as one (the table retired the checks that failed an answer on it). */
export const ISO_DATE = /\d{4}-\d{2}-\d{2}/;

/** Whether [x] is a date as the phone writes it for people: letters, digits and spaces, and no ISO date. */
export function spokenDate(x: unknown): x is string {
  return typeof x === 'string' && x.length <= RETURNING_DATE && /^[\p{L}\p{N}][\p{L}\p{N} ]*$/u.test(x) && !ISO_DATE.test(x) && !/ $/.test(x);
}

/** [x] as the returning list, or null where it is not one (a refusal: 400). */
export function returningOf(x: unknown): Returning[] | null {
  if (!Array.isArray(x) || x.length > RETURNING_ITEMS) return null;
  const out: Returning[] = [];
  for (const item of x as unknown[]) {
    if (!isRecord(item) || keysOf(item) !== 'dates,word') return null;
    const { word, dates } = item;
    if (!filled(word) || word.length > RETURNING_WORD || /[\r\n]/.test(word)) return null;
    if (!Array.isArray(dates) || dates.length < 1 || dates.length > RETURNING_DATES) return null;
    if (!dates.every(spokenDate) || new Set(dates).size !== dates.length) return null;
    out.push({ word, dates: dates as string[] });
  }
  return out;
}

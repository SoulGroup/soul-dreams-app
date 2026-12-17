// What returns from earlier nights (head's message 65 item 4, message 66; steps.json "payload_never"): the one thing of
// an earlier night that may cross the wire is the phone's own match for a returning element: the dreamer's word as it
// was spelled then, and the date or dates it stood on. Never the earlier night's account, answers, writes, readings,
// reflections or any line composed then, and nothing about recurrence is kept off the phone. The list is read
// strictly: each item's keys are exactly `word` and `dates`; at most ten items; each word one line of plain text;
// one to three dates, each a real calendar date as `yyyy-mm-dd`, none twice. Nothing here logs anything (R3).
import { filled, isRecord, keysOf } from './orchestrate.ts';

/** One match: the dreamer's word as spelled on the earlier night(s), and the date(s) as `yyyy-mm-dd`. */
export interface Returning {
  readonly word: string;
  readonly dates: readonly string[];
}

/** The most items, the most dates for one, and the longest word (characters). */
export const RETURNING_ITEMS = 10;
export const RETURNING_DATES = 3;
export const RETURNING_WORD = 80;

const ISO = /^(\d{4})-(\d{2})-(\d{2})$/;

/** Whether [x] is a real calendar date in its ISO form. */
export function isoDate(x: unknown): x is string {
  if (typeof x !== 'string') return false;
  const m = ISO.exec(x);
  if (m === null) return false;
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const at = new Date(Date.UTC(y, mo - 1, d));
  return at.getUTCFullYear() === y && at.getUTCMonth() === mo - 1 && at.getUTCDate() === d;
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
    if (!dates.every(isoDate) || new Set(dates).size !== dates.length) return null;
    out.push({ word, dates: dates as string[] });
  }
  return out;
}

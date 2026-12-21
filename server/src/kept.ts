// What Life Context keeps, as the phone sends it to the three steps that may use it (head's messages 72 and 73;
// steps.json "payload_never"): the dreamer's own kept sentences, each with its date as the phone wrote it for people,
// only with Life Context on, never tonight's own night (the phone leaves that out), and only on `/reading` (N),
// `/reflection` (U-read on a read night) and `/questions` (V). Never to U-unread, K or any opening call: those routes
// refuse the key (400).
// Read strictly: each item's keys are exactly `text` and `date`; at most 200 items; a sentence one line of at most 600
// characters; a date as returning.ts reads one. Nothing here logs anything (R3).
import { filled, isRecord, keysOf } from './orchestrate.ts';
import { spokenDate } from './returning.ts';

/** One kept sentence and the date it stands on. */
export interface KeptSentence {
  readonly text: string;
  readonly date: string;
}

export const KEPT_ITEMS = 200;
export const KEPT_TEXT = 600;

/** [x] as the kept list, or null where it is not one (a refusal: 400). */
export function keptOf(x: unknown): KeptSentence[] | null {
  if (!Array.isArray(x) || x.length > KEPT_ITEMS) return null;
  const out: KeptSentence[] = [];
  for (const item of x as unknown[]) {
    if (!isRecord(item) || keysOf(item) !== 'date,text') return null;
    const { text, date } = item;
    if (!filled(text) || text.length > KEPT_TEXT || /[\r\n]/.test(text) || !spokenDate(date)) return null;
    out.push({ text, date });
  }
  return out;
}

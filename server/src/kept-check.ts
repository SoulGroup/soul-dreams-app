// The exact checks for kept words that N and U-read share (steps.json: N's exact_check_with_life_context, U-read's
// "WITH LIFE CONTEXT ON"): what the model lists in `kept_quotes` is one of the dreamer's kept sentences, word for word,
// set in quotation marks in the text; a kept sentence quoted is always listed; and nothing is spoken as if the app
// remembered. The date window and the words before a quotation retired (the table, message 36). The phrases come from
// the table, never from here (R1). Returns the first refusal's code, or null. Nothing here logs anything (R3).
import { quotedIn, speculationIn } from './exact.ts';
import type { KeptSentence } from './kept.ts';
import { isRecord, keysOf } from './orchestrate.ts';

/** Why kept words were refused, by code: what a second try is told. Append only. */
export const KEPT_FAILURES = [
  'kept_quotes_not_the_kept_sentences',
  'kept_quote_not_quoted',
  'kept_sentence_quoted_unlisted',
  'remembering_outside_a_quotation',
] as const;
export type KeptFailure = (typeof KEPT_FAILURES)[number];

/** The phrases the kept-words check holds: none outside a quotation. */
export interface KeptFloors {
  readonly never: readonly string[];
}

/**
 * The first way [quotes] (the model's `kept_quotes`) and [texts] (the paragraphs or the response) break the kept-words
 * rules, or null. [kept] is what the request carried: empty where Life Context was off, then nothing may be listed.
 */
export function keptFailure(texts: readonly string[], quotes: unknown, kept: readonly KeptSentence[], floors: KeptFloors): KeptFailure | null {
  if (!Array.isArray(quotes)) return 'kept_quotes_not_the_kept_sentences';
  const listed: { text: string; date: string }[] = [];
  for (const q of quotes as unknown[]) {
    if (!isRecord(q) || keysOf(q) !== 'date,text' || typeof q['text'] !== 'string' || typeof q['date'] !== 'string') return 'kept_quotes_not_the_kept_sentences';
    if (!kept.some((k) => k.text.includes(q['text'] as string) && (q['text'] as string).trim() !== '' && k.date === q['date'])) return 'kept_quotes_not_the_kept_sentences';
    listed.push({ text: q['text'], date: q['date'] });
  }
  const whole = texts.join('\n');
  // Each listed quote is set in quotation marks in the text.
  for (const q of listed) {
    if (!quotedIn(whole).some((s) => s === q.text)) return 'kept_quote_not_quoted';
  }
  // A kept sentence quoted is always listed.
  for (const s of quotedIn(whole)) {
    if (kept.some((k) => k.text === s) && !listed.some((q) => q.text === s)) return 'kept_sentence_quoted_unlisted';
  }
  if (kept.length === 0) return null;
  if (speculationIn(whole, floors.never)) return 'remembering_outside_a_quotation';
  return null;
}

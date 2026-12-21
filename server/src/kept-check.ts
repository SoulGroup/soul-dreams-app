// The exact checks for kept words that N and U-read share (steps.json: N's exact_check_with_life_context, U-read's
// "WITH LIFE CONTEXT ON"): what the model lists in `kept_quotes` is one of the dreamer's kept sentences, word for word,
// set in quotation marks in the text with its date within ten words of it; a kept sentence quoted is always listed; and
// nothing is spoken as if the app remembered. The phrases come from the table, never from here (R1). Returns the first
// refusal's code, or null. Nothing here logs anything (R3).
import { plainLine, quotedIn, speculationIn } from './exact.ts';
import type { KeptSentence } from './kept.ts';
import { isRecord, keysOf } from './orchestrate.ts';

/** Why kept words were refused, by code: what a second try is told. Append only. */
export const KEPT_FAILURES = [
  'kept_quotes_not_the_kept_sentences',
  'kept_quote_not_quoted_with_its_date',
  'kept_sentence_quoted_unlisted',
  'remembering_outside_a_quotation',
  'told_me_before_a_kept_quotation',
] as const;
export type KeptFailure = (typeof KEPT_FAILURES)[number];

/** The phrases the kept-words check holds: none outside a quotation; none within [WINDOW] words before a kept quotation. */
export interface KeptFloors {
  readonly never: readonly string[];
  readonly before: readonly string[];
}

/** The words a date may stand from its quotation, and the words before a quotation a "you wrote" may not stand in. */
export const WINDOW = 10;

const words = (text: string): string[] => text.split(/\s+/).filter((w) => w !== '');

/**
 * The [WINDOW] words before the first place [quote] stands in [text], and the words after it up to [WINDOW] where a
 * date of [span] words begins (so a date of two words may end one word later).
 */
function around(text: string, quote: string, span = 1): { before: string; after: string } | null {
  const at = text.indexOf(quote);
  if (at === -1) return null;
  return {
    before: words(text.slice(0, at).replace(/["'\u2018\u201c\u00ab\u2039(\[]+$/u, '')).slice(-WINDOW).join(' '),
    after: words(text.slice(at + quote.length).replace(/^["'\u2019\u201d\u00bb\u203a)\]]+/u, '')).slice(0, WINDOW + span - 1).join(' '),
  };
}

/** Whether [haystack] holds [phrase] as whole words, case and punctuation ignored. */
const holds = (haystack: string, phrase: string): boolean => ` ${plainLine(haystack)} `.includes(` ${plainLine(phrase)} `);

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
  // Each listed quote is set in quotation marks in the text, its date within ten words of it.
  for (const q of listed) {
    if (!quotedIn(whole).some((s) => s === q.text)) return 'kept_quote_not_quoted_with_its_date';
    const near = around(whole, q.text, words(q.date).length);
    if (near === null || !(holds(near.before, q.date) || holds(near.after, q.date))) return 'kept_quote_not_quoted_with_its_date';
  }
  // A kept sentence quoted is always listed.
  for (const s of quotedIn(whole)) {
    if (kept.some((k) => k.text === s) && !listed.some((q) => q.text === s)) return 'kept_sentence_quoted_unlisted';
  }
  if (kept.length === 0) return null;
  if (speculationIn(whole, floors.never)) return 'remembering_outside_a_quotation';
  for (const q of listed) {
    const near = around(whole, q.text);
    if (near !== null && floors.before.some((p) => holds(near.before, p))) return 'told_me_before_a_kept_quotation';
  }
  return null;
}

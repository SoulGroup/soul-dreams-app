// The exact checks' string rules, shared by the readings (N), the arc (P) and the close (U) (head's message 63): the
// words a text sets in quotation marks and the words it says in its own voice; the image named in its paragraph; the
// first-person floor and the phrase floor outside quotation marks; the quotations taken verbatim from the night. Pure
// functions of text; nothing is logged and no word of a night is kept (R3).
import { occursIn } from './orchestrate.ts';
import type { FirstPerson } from './steps-table.ts';

/**
 * A quotation in any of the double marks the two languages use: straight, English curly (“ ”), Swedish (” ”, » »)
 * and the guillemets (« », » «). A single mark is never one: it is an apostrophe as often.
 */
const QUOTATION = /"[^"]*"|“[^”]*”|”[^”]*”|«[^»]*»|»[^«»]*[«»]/g;

/** [text] with every quotation taken out: what it says in its own voice. Case as it stands. */
export const outside = (text: string): string => text.replace(QUOTATION, ' ');

/** The words set in quotation marks in [text], marks off; a blank pair holds none. */
export const quotedIn = (text: string): string[] =>
  [...text.matchAll(QUOTATION)].map((m) => m[0].slice(1, -1)).filter((q) => q.trim() !== '');

const squeeze = (s: string): string => s.replace(/\s+/g, ' ').trim();
const escaped = (s: string): string => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/**
 * Whether [text] names [word], the image's word as K gives it (the ruling of message 63, item 1): a whole word or a
 * whole phrase, any case, whitespace runs alike, inside or outside quotation marks. A possessive ("pear's") passes;
 * a plural or any other form does not.
 */
export function namesWord(text: string, word: string): boolean {
  const w = squeeze(word);
  if (w === '') return false;
  const edge = '[\\p{L}\\p{N}]';
  return new RegExp(`(?<!${edge})${escaped(w)}(?:['\\u2019]s)?(?!${edge})`, 'iu').test(squeeze(text));
}

const WORD = /[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*/gu;

/**
 * The first word of the first-person floor [text] says outside quotation marks, as written, or null: whole words
 * only; the floor's exact words as written, the others in any case. A floor word that is a word of one of tonight's
 * inventory words ([inventory], the dreamer's words for its images) is exempt: a dream with a "mine" in it.
 */
export function firstPersonIn(text: string, floor: FirstPerson, inventory: readonly string[]): string | null {
  const free = new Set(inventory.flatMap((i) => [...i.matchAll(WORD)].map((m) => m[0].replace(/’/g, "'").toLowerCase())));
  for (const m of outside(text).matchAll(WORD)) {
    const token = m[0].replace(/’/g, "'");
    if ((floor.exact.includes(token) || floor.anyCase.includes(token.toLowerCase())) && !free.has(token.toLowerCase())) return token;
  }
  return null;
}

/** Whether [text] holds one of [phrases] outside quotation marks: whole words, any case, whitespace runs alike. */
export const speculationIn = (text: string, phrases: readonly string[]): boolean => {
  const own = squeeze(outside(text));
  const edge = '[\\p{L}\\p{N}]';
  return phrases.some((p) => squeeze(p) !== '' && new RegExp(`(?<!${edge})${escaped(squeeze(p))}(?!${edge})`, 'iu').test(own));
};

/** Whether [text] sets in quotation marks words that [night] does not hold, letter for letter (whitespace runs alike). */
export const unfoundQuote = (text: string, night: readonly string[]): boolean =>
  quotedIn(text).some((q) => !night.some((t) => occursIn(q, t)));

/**
 * Whether [text] names two different dreams, each by one of its own inventory words (the arc's check): one word found
 * in both dreams counts for one of them only. [inventory] is each image's word with its dream.
 */
export function namedBy(text: string, inventory: readonly { readonly dream: number; readonly word: string }[]): boolean {
  const present = inventory.filter((i) => namesWord(text, i.word));
  const [x, y] = [(s: string) => squeeze(s).toLowerCase(), (a: string, b: string) => b.includes(a)];
  // A word that is part of another present word ("door" in "red door") is that phrase's, not a second image.
  return present.some((a) => present.some((b) => a.dream !== b.dream && !y(x(a.word), x(b.word)) && !y(x(b.word), x(a.word))));
}

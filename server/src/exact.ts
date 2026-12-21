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

/**
 * The first of [names] that stands directly after "your" outside quotation marks ("your shadow", "your golden
 * shadow"): whole words, any case, whitespace runs alike; or null.
 */
export function afterYour(text: string, names: readonly string[]): string | null {
  const unquoted = squeeze(outside(text));
  const edge = '[\\p{L}\\p{N}]';
  for (const name of names) {
    const n = squeeze(name);
    if (n !== '' && new RegExp(`(?<!${edge})your ${escaped(n)}(?!${edge})`, 'iu').test(unquoted)) return name;
  }
  return null;
}

/** Words whose full stop does not end a sentence (any case, the stop included): titles and the like, English and Swedish. */
const ABBREVIATIONS = /(?:^|[\s(])(?:mr|mrs|ms|dr|st|prof|sr|jr|vs|etc|ca|dvs|osv|t\.ex|bl\.a|e\.g|i\.e|[\p{L}])\.$/iu;

/**
 * The first sentence of [text]: up to the first full stop, question mark, exclamation mark or ellipsis (a closing mark
 * after it kept) that is followed by a space or the end, outside quotation marks and not the stop of an abbreviation
 * ("St.", "e.g.", "t.ex.", a single letter); the whole text where none.
 */
export function firstSentence(text: string): string {
  const whole = text.trim();
  // The same text with each quoted segment blanked, so a stop inside quotation marks is not seen; a stop that ends the
  // quoted words (just before the closing mark) is kept, as it ends the sentence.
  const masked = whole.replace(QUOTATION, (m) => {
    const inner = m.slice(1, -1);
    const last = /[.!?\u2026]$/u.test(inner) ? inner.slice(-1) : ' ';
    return `${m[0]}${' '.repeat(Math.max(inner.length - 1, 0))}${inner === '' ? '' : last}${m.slice(-1)}`;
  });
  const ends = /(?:[.!?]|\u2026)["'\u2019\u201d\u00ab\u00bb\u203a)\]}]*(?=\s|$)/gu;
  for (const m of masked.matchAll(ends)) {
    const stopped = masked.slice(0, m.index + 1);
    if (m[0][0] === '.' && ABBREVIATIONS.test(stopped)) continue;
    return whole.slice(0, m.index + m[0].length);
  }
  return whole;
}

/** [s] as a label is compared: composed, dashes and apostrophe-like marks alike, whitespace squeezed, any case. */
const labelKey = (s: string): string =>
  squeeze(s.normalize('NFC'))
    .replace(/[\u2010-\u2015\u2212]/gu, '-')
    .replace(/[\u02bb\u02bc\u02bf\u2018\u2019`]/gu, "'")
    .toLowerCase();

/** Whether [a] and [b] are the same tradition's label, as a model may spell it; two empty labels are not. */
export const sameLabel = (a: string, b: string): boolean => labelKey(a) !== '' && labelKey(a) === labelKey(b);

/**
 * The first of [phrases] that [text] says outside quotation marks (whole words or whole phrases, any case), or null.
 * A phrase that [account] (the dreamer's own words tonight) also names is exempt: a dream that speaks of a tradition.
 */
export function phraseOutside(text: string, phrases: readonly string[], account: readonly string[]): string | null {
  const free = outside(text);
  for (const p of phrases) {
    if (namesWord(free, p) && !account.some((a) => namesWord(a, p))) return p;
  }
  return null;
}

/**
 * How many sentences [text] holds (the rounds' and the reflective questions' "at most two sentences"): by
 * [firstSentence]'s own rule, a stop inside quotation marks or an abbreviation's not ending one; blank text holds none.
 */
export function sentenceCount(text: string): number {
  let rest = text.trim();
  let count = 0;
  while (rest !== '') {
    count++;
    rest = rest.slice(firstSentence(rest).length).trim();
  }
  return count;
}

/** [text] as one comparable line: lower case, every run of anything but letters and digits one space, trimmed. */
export const plainLine = (text: string): string => text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();

/** Whether [text] ends in a question mark, followed by nothing but closing quotation marks or brackets. */
export const endsOnQuestion = (text: string): boolean => /\?["'’”«»›)\]}]*$/u.test(text.trim());

/** Whether [text] holds an ISO date (`yyyy-mm-dd`) anywhere: it never reaches a dreamer, the phone writes dates for people. */
export const isoDateIn = (text: string): boolean => /\d{4}-\d{2}-\d{2}/.test(text);

/** Whether [text] shares a run of [n] or more consecutive words with any of [sources], case and punctuation ignored. */
export function sharesRun(text: string, sources: readonly string[], n: number): boolean {
  const words = plainLine(text).split(' ').filter((w) => w !== '');
  if (words.length < n) return false;
  const runs = new Set<string>();
  for (let i = 0; i + n <= words.length; i++) runs.add(words.slice(i, i + n).join(' '));
  for (const source of sources) {
    const theirs = plainLine(source).split(' ').filter((w) => w !== '');
    for (let i = 0; i + n <= theirs.length; i++) if (runs.has(theirs.slice(i, i + n).join(' '))) return true;
  }
  return false;
}

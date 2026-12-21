// The close's reflection (D171; the-close.md; main-path.md, The Readings &
// Close; Q1): one hand-over, one call to the reflection step (U-read or
// U-unread). The request is a whitelist, one per kind of night, every key
// required and no other allowed, so what H8 and H11 exclude (the opening's
// turns, the waking answer, the press, the words written before a read
// night, Life Context's kept words, a name, a date, an id) has no field to
// arrive by. A read night sends its readings (declines among them never
// reach the prompt), its marks (always none for now, Q10) and its series
// question; an unread night none of them. The readings are shuffled with a
// seed of each call's own before the prompt (H8: never the rendered order).
// Nothing here logs or keeps anything (R3).
import { randomInt } from 'node:crypto';
import type { Instruction } from './instructions.ts';
import type { Call, Caller, Prompt } from './models.ts';
import { type KeptSentence, keptOf } from './kept.ts';
import { type Ask, type Lang, READING_BODY_LIMIT } from './reading.ts';
import { type Returning, returningOf } from './returning.ts';

/** A reading as the night holds it: a reading or a decline (the arc retired with P, message 73). */
export const READING_KINDS = ['reading', 'decline'] as const;
export type ReadingKind = (typeof READING_KINDS)[number];

export interface SentReading {
  readonly lens: number;
  readonly text: string;
  readonly kind: ReadingKind;
  /** The names of the concepts the reading listed (hidden, never shown): V's YOUR_CONCEPT floor reads them; none where not sent. */
  readonly concepts?: readonly string[];
}

/** A marked span of a reading (never a decline): character offsets, end excluded. */
export interface Mark {
  readonly reading: number;
  readonly start: number;
  readonly end: number;
}

/** Where a quoted line comes from: a dream, a reading or a write, by its place in the request. */
export const SOURCE_LISTS = ['dreams', 'readings', 'writes'] as const;
export type SourceList = (typeof SOURCE_LISTS)[number];

export interface Source {
  readonly list: SourceList;
  readonly index: number;
}

/** A quoted site: its source and its span there, character offsets, end excluded. */
export interface Site {
  readonly source: Source;
  readonly start: number;
  readonly end: number;
}

interface Common {
  readonly lang: Lang;
  readonly dreams: readonly string[];
  /** The dreamer's response, in order: the invitations' answers, then the space's writes. */
  readonly writes: readonly string[];
  /** This hand-over's first write. */
  readonly from: number;
  /** The sites already quoted in this budget. */
  readonly quoted: readonly Site[];
  /** The night's inventory words (the images' words as the opening kept them), none where it kept none: a floor word among them is exempt (D201, question 31). */
  readonly inventory: readonly string[];
}

export interface ReadNightRequest extends Common {
  readonly read: true;
  /** The three reflective questions a write answers (message 66), where it follows them. */
  readonly questions?: readonly string[];
  readonly readings: readonly SentReading[];
  readonly marks: readonly Mark[];
  /**
   * The app's responses so far tonight, in order (head's message 72: every write is answered, no cap, no count): the
   * conversation U-read continues. Each answers an earlier write; the write to answer is `writes[from]`.
   */
  readonly responses: readonly string[];
  /** The phone's match for what returns from earlier nights, dates written as people say them; none where none. */
  readonly returning?: readonly Returning[];
  /** The kept sentences, with Life Context on only; tonight's night is not among them. */
  readonly kept?: readonly KeptSentence[];
  /** The program's rule (steps.json, grounding_program): once V has shown with no turn marked, the next response is told the plain possibility is due. */
  readonly groundingDue?: boolean;
}

export interface UnreadNightRequest extends Common {
  readonly read: false;
  /** The reflections already given in this budget (an unread night's hand-overs: up to three). */
  readonly given: 0 | 1 | 2;
}

export type ReflectionRequest = ReadNightRequest | UnreadNightRequest;

export type ParsedReflection = { readonly request: ReflectionRequest } | { readonly refused: 400 | 413 };

/** Each kind's whitelist: every key required, no other allowed. */
export const READ_KEYS = ['dreams', 'from', 'inventory', 'lang', 'marks', 'quoted', 'read', 'readings', 'responses', 'writes'] as const;
export const UNREAD_KEYS = ['dreams', 'from', 'given', 'inventory', 'lang', 'quoted', 'read', 'writes'] as const;

/** The optional keys of a read night: the reflective questions the write answers (head's message 66), what returns, the kept sentences (message 72), and whether the plain possibility is due (message 73). */
const QUESTIONS_KEY = 'questions';
const OPTIONAL_KEYS = [QUESTIONS_KEY, 'returning', 'kept', 'grounding_due'] as const;
const QUESTION_LIMIT = 400;
const RESPONSE_LIMIT = 4000;
const RESPONSES = 200;

const READING_KEYS = ['kind', 'lens', 'text'].join();
const WITH_CONCEPTS_KEYS = ['concepts', 'kind', 'lens', 'text'].join();
const SPAN_KEYS = ['end', 'reading', 'start'].join();
const SITE_KEYS = ['end', 'source', 'start'].join();
const SOURCE_KEYS = ['index', 'list'].join();

const record = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null && !Array.isArray(x);
const keysOf = (x: Record<string, unknown>): string => Object.keys(x).sort().join();
const filled = (x: unknown): x is string => typeof x === 'string' && x.trim() !== '';
const texts = (x: unknown): x is string[] => Array.isArray(x) && x.length > 0 && x.every(filled);
const place = (x: unknown, length: number): x is number => Number.isInteger(x) && (x as number) >= 0 && (x as number) < length;
const within = (start: unknown, end: unknown, text: string): boolean =>
  Number.isInteger(start) && Number.isInteger(end) && (start as number) >= 0 && (start as number) < (end as number) && (end as number) <= text.length;

/** [x] as none to three whole readings, each with its hidden concepts where the phone sent them; or null. */
export function readingsOf(x: unknown): SentReading[] | null {
  // A read night with no reading is a night (D194): none to three readings.
  if (!Array.isArray(x) || x.length > 3) return null;
  const readings: SentReading[] = [];
  for (const r of x as unknown[]) {
    if (!record(r) || (keysOf(r) !== READING_KEYS && keysOf(r) !== WITH_CONCEPTS_KEYS)) return null;
    const { lens, text, kind, concepts } = r;
    if (!Number.isInteger(lens) || (lens as number) < 0 || !filled(text)) return null;
    if (!(READING_KINDS as readonly unknown[]).includes(kind)) return null;
    if (concepts !== undefined && (!Array.isArray(concepts) || concepts.length > 40 || !concepts.every((c) => filled(c) && c.length <= 200))) return null;
    readings.push({ lens: lens as number, text, kind: kind as ReadingKind, ...(concepts === undefined ? {} : { concepts: concepts as string[] }) });
  }
  return readings;
}

/** [x] as marks, each inside its reading's text and never on a decline; or null. */
export function marksOf(x: unknown, readings: readonly SentReading[]): Mark[] | null {
  if (!Array.isArray(x)) return null;
  const marks: Mark[] = [];
  for (const m of x as unknown[]) {
    if (!record(m) || keysOf(m) !== SPAN_KEYS) return null;
    const { reading, start, end } = m;
    if (!place(reading, readings.length)) return null;
    const marked = readings[reading];
    if (marked === undefined || marked.kind === 'decline' || !within(start, end, marked.text)) return null;
    marks.push({ reading, start: start as number, end: end as number });
  }
  return marks;
}

/** What a site may quote: each list's texts, null where it may not (a decline). */
export type Quotable = Readonly<Partial<Record<SourceList, readonly (string | null)[]>>>;

/** [x] as sites, each inside a text of [quotable]; or null. */
export function sitesOf(x: unknown, quotable: Quotable): Site[] | null {
  if (!Array.isArray(x)) return null;
  const sites: Site[] = [];
  for (const q of x as unknown[]) {
    if (!record(q) || keysOf(q) !== SITE_KEYS) return null;
    const { source, start, end } = q;
    if (!record(source) || keysOf(source) !== SOURCE_KEYS) return null;
    const { list, index } = source;
    if (!(SOURCE_LISTS as readonly unknown[]).includes(list)) return null;
    const from = quotable[list as SourceList] ?? [];
    if (!place(index, from.length)) return null;
    const text = from[index];
    if (typeof text !== 'string' || !within(start, end, text)) return null;
    sites.push({ source: { list: list as SourceList, index }, start: start as number, end: end as number });
  }
  return sites;
}

/** What [request] lets a site quote: its dreams, its writes and, on a read night, its readings but the declines. */
export function quotableOf(request: ReflectionRequest): Quotable {
  const { dreams, writes } = request;
  if (!request.read) return { dreams, writes };
  return { dreams, writes, readings: request.readings.map((r) => (r.kind === 'decline' ? null : r.text)) };
}

/** One hand-over's request, as sent; or the status that refuses it. */
export function parseReflection(body: string): ParsedReflection {
  if (body.length > READING_BODY_LIMIT) return { refused: 413 };
  let json: unknown;
  try {
    json = JSON.parse(body);
  } catch {
    return { refused: 400 };
  }
  if (!record(json)) return { refused: 400 };
  const { read, lang, dreams, writes, from } = json;
  const keys = read === true ? READ_KEYS : read === false ? UNREAD_KEYS : null;
  // A read night may add the optional keys; no other night may.
  const added = read === true ? OPTIONAL_KEYS.filter((k) => k in json) : [];
  if (keys === null || keysOf(json) !== [...keys, ...added].sort().join()) return { refused: 400 };
  const asked = added.includes(QUESTIONS_KEY);
  const questions = asked ? json[QUESTIONS_KEY] : undefined;
  if (asked && (!Array.isArray(questions) || questions.length < 1 || questions.length > 3 || !questions.every((q) => filled(q) && q.length <= QUESTION_LIMIT))) return { refused: 400 };
  if (lang !== 'en' && lang !== 'sv') return { refused: 400 };
  if (!texts(dreams) || !texts(writes) || !place(from, writes.length)) return { refused: 400 };
  const inventory = json['inventory'];
  if (!Array.isArray(inventory) || inventory.length > 200 || !inventory.every((w) => filled(w) && w.length <= 200)) return { refused: 400 };
  const common = { lang, dreams, writes, from, inventory: inventory as string[] } as const;
  if (read === false) {
    const given = json['given'];
    if (given !== 0 && given !== 1 && given !== 2) return { refused: 400 };
    const quoted = sitesOf(json['quoted'], { dreams, writes });
    return quoted === null ? { refused: 400 } : { request: { ...common, read, quoted, given } };
  }
  const responses = json['responses'];
  if (!Array.isArray(responses) || responses.length > RESPONSES || responses.length > writes.length || !responses.every((r) => filled(r) && r.length <= RESPONSE_LIMIT)) return { refused: 400 };
  const returning = added.includes('returning') ? returningOf(json['returning']) : undefined;
  const kept = added.includes('kept') ? keptOf(json['kept']) : undefined;
  if (returning === null || kept === null) return { refused: 400 };
  const due = added.includes('grounding_due') ? json['grounding_due'] : undefined;
  if (due !== undefined && typeof due !== 'boolean') return { refused: 400 };
  const readings = readingsOf(json['readings']);
  if (readings === null) return { refused: 400 };
  const marks = marksOf(json['marks'], readings);
  // Marks are not built yet (Q10): the key is sent, always empty.
  if (marks === null || marks.length > 0) return { refused: 400 };
  const request = {
    ...common,
    read: true as const,
    readings,
    marks,
    responses: responses as string[],
    quoted: [],
    ...(asked ? { questions: questions as string[] } : {}),
    ...(returning === undefined ? {} : { returning }),
    ...(kept === undefined ? {} : { kept }),
    ...(due === undefined ? {} : { groundingDue: due }),
  };
  const quoted = sitesOf(json['quoted'], quotableOf(request));
  return quoted === null ? { refused: 400 } : { request: { ...request, quoted } };
}

/** [items] in the order a seeded shuffle gives (mulberry32, Fisher and Yates). */
export function shuffled<T>(items: readonly T[], seed: number): T[] {
  let state = seed >>> 0;
  const next = (): number => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1));
    [out[i], out[j]] = [out[j] as T, out[i] as T];
  }
  return out;
}

/** The prompt, and the readings' places in the request in the prompt's order. */
export interface ReflectionPrompt {
  readonly prompt: Prompt;
  readonly order: readonly number[];
}

/**
 * The prompt: the step's instructions first, in their order; the night
 * last, built key by key from the whitelist alone. On a read night the
 * readings but the declines, shuffled by [seed]; a mark or a quoted
 * reading points at its reading's place in the shuffled order.
 */
export function reflectionPrompt(instructions: readonly Instruction[], request: ReflectionRequest, seed: number): ReflectionPrompt {
  const fixed = instructions.map((i) => i.text);
  const { lang, dreams, writes, from } = request;
  if (!request.read) {
    const words = { lang, read: false, dreams, writes, from, quoted: request.quoted, given: request.given };
    return { prompt: { fixed, words: JSON.stringify(words) }, order: [] };
  }
  const kept = request.readings.flatMap((r, i) => (r.kind === 'decline' ? [] : [i]));
  const order = shuffled(kept, seed);
  const at = (i: number): number => order.indexOf(i);
  const words = {
    lang,
    read: true,
    dreams,
    readings: order.map((i) => {
      const { lens, text, kind } = request.readings[i] as SentReading;
      return { lens, text, kind };
    }),
    marks: request.marks.map((m) => ({ reading: at(m.reading), start: m.start, end: m.end })),
    writes,
    responses: request.responses,
    from,
    quoted: request.quoted.map((q) =>
      q.source.list === 'readings' ? { ...q, source: { list: q.source.list, index: at(q.source.index) } } : q,
    ),
  };
  return { prompt: { fixed, words: JSON.stringify(words) }, order };
}

/** A reflection: one paragraph and the sites it quotes. */
export interface Reflection {
  readonly text: string;
  readonly quotes: readonly Site[];
}

const REFLECTION_KEYS = ['quotes', 'text'].join();

/**
 * The model's text as a reflection, or as the empty case (null); undefined
 * when it is neither. A quoted reading is named by its place in [order],
 * the prompt's, and handed back by its place in the request.
 */
export function parseReflected(text: string, request: ReflectionRequest, order: readonly number[]): Reflection | null | undefined {
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    return undefined;
  }
  if (!record(parsed) || keysOf(parsed) !== 'reflection') return undefined;
  const reflection = parsed['reflection'];
  if (reflection === null) return null;
  if (!record(reflection) || keysOf(reflection) !== REFLECTION_KEYS || !filled(reflection['text'])) return undefined;
  const quotes = reflection['quotes'];
  if (!Array.isArray(quotes)) return undefined;
  const back = quotes.map((q: unknown) => {
    if (!record(q) || !record(q['source']) || q['source']['list'] !== 'readings') return q;
    const index = q['source']['index'];
    return { ...q, source: { ...q['source'], index: place(index, order.length) ? order[index] : -1 } };
  });
  const sites = sitesOf(back, quotableOf(request));
  return sites === null ? undefined : { text: reflection['text'], quotes: sites };
}

/** A hand-over's reflection or the empty case, and the call that made it. */
export interface Reflected {
  readonly reflection: Reflection | null;
  /** True where the reflection was composed and failed twice and is left out (D197): the phone shows nothing and counts none. */
  readonly leftOut?: boolean;
  /** Whether this response carries the plain possibility (U-read's `grounding`): the phone records the turn as marked (message 73). */
  readonly grounding?: boolean;
  readonly usage: readonly Call[];
}

/** Reflects one hand-over: the reflection step, through [ask], its readings shuffled by [seed]. */
export async function reflectNight(
  instructions: readonly Instruction[],
  request: ReflectionRequest,
  ask: Ask,
  seed: number = randomInt(2 ** 32),
): Promise<Reflected> {
  const { prompt, order } = reflectionPrompt(instructions, request, seed);
  const { text, call } = await ask('reflection', prompt);
  const reflection = parseReflected(text, request, order);
  if (reflection === undefined) throw new Error('reflection-unreadable');
  return { reflection, usage: [call] };
}

const ZERO = Object.freeze({ input: 0, output: 0, cacheRead: 0, cacheWrite: 0 });

/**
 * The reflection's stand-in (D171; the close, Q1): a fixed placeholder,
 * marked and numbered by the reflections already given; it reads nothing
 * else of the prompt, quotes nothing and counts no tokens.
 */
export const standInReflectionCaller: Caller = async (_choice, prompt) => {
  const json: unknown = JSON.parse(prompt.words);
  // An unread night counts the reflections given; a read night the responses (every write is answered, no cap).
  const given = record(json) ? (json['given'] ?? (Array.isArray(json['responses']) ? json['responses'].length : undefined)) : undefined;
  if (!Number.isInteger(given) || (given as number) < 0) throw new Error('stand-in-unreadable');
  return { text: JSON.stringify({ reflection: { text: `[STAND-IN · reflection ${(given as number) + 1}]`, quotes: [] } }), usage: ZERO };
};

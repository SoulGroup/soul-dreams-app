// The mirror and the opening (main-path.md, The Mirror and The Opening;
// D164): what a request may hold, the model behind each, and their
// stand-ins. The mirror reads the dreams back (the mirror step); the
// opening asks one turn at a time (the opening step), in the order its
// code keeps (turns.ts): the model chooses only what it is asked, and an
// answer out of order fails. A request holds the night's language, its
// dreams in the dreamer's words, the opening's turns and, only while Life
// Context is on, the sentences it keeps (D134): never an id, a date or
// anything of the phone (R4). Nothing here logs or keeps anything (R3).
import type { Instruction } from './instructions.ts';
import { type Call, type Caller, type Prompt, STEPS } from './models.ts';
import type { Lines, State } from './opening-live.ts';
import { isSeed, stateOf } from './opening-live.ts';
import { type Ask, type Lang, READING_BODY_LIMIT } from './reading.ts';
import { safeLog } from './safe-log.ts';
import { type Returning, returningOf } from './returning.ts';
import { askedOf, type Kind, type Next, NEXT_KINDS, type Turn, follows, shaped, turnsOf } from './turns.ts';

export { NEXT_KINDS, follows };

/** A body longer than this is refused before it is read: the readings' limit. */
export const MIRROR_LIMIT = READING_BODY_LIMIT;

export interface MirrorRequest {
  readonly lang: Lang;
  readonly dreams: readonly string[];
}

export interface OpeningRequest extends MirrorRequest {
  readonly turns: readonly Turn[];
  /** Empty while Life Context is off: nothing kept was sent. */
  readonly kept: readonly string[];
  /** The opening's state as the last answer gave it (opening-live.ts; the plan's question 11); none at the first call. */
  readonly state?: State;
  /** The night's seed, drawn once on the phone (head's message 50, item 5). */
  readonly seed?: number;
  /** The phone's own match for what returns from earlier nights (returning.ts): a word and its dates, nothing else of any earlier night. */
  readonly returning?: readonly Returning[];
}

type Parsed<T> = { readonly request: T } | { readonly refused: 400 | 413 };

const strings = (x: unknown): x is string[] => Array.isArray(x) && x.every((s) => typeof s === 'string');
const dreamsOf = (x: unknown): x is string[] => strings(x) && x.length > 0 && x.every((d) => d.trim() !== '');

// The body as a JSON object of only [keys] with a language and dreams; or the status.
export function objectOf(body: string, keys: readonly string[]): Record<string, unknown> | 400 | 413 {
  if (body.length > MIRROR_LIMIT) return 413;
  let parsed: unknown;
  try {
    parsed = JSON.parse(body);
  } catch {
    return 400;
  }
  if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) return 400;
  const json = parsed as Record<string, unknown>;
  if (!Object.keys(json).every((k) => keys.includes(k))) return 400;
  if ((json['lang'] !== 'en' && json['lang'] !== 'sv') || !dreamsOf(json['dreams'])) return 400;
  return json;
}

/** One night's mirror request, as sent; or the status that refuses it. */
export function parseMirror(body: string): Parsed<MirrorRequest> {
  const json = objectOf(body, ['lang', 'dreams']);
  if (typeof json === 'number') return { refused: json };
  return { request: { lang: json['lang'] as Lang, dreams: json['dreams'] as string[] } };
}

/** One night's opening request, as sent; or the status that refuses it. */
export function parseOpening(body: string): Parsed<OpeningRequest> {
  const json = objectOf(body, ['lang', 'dreams', 'turns', 'kept', 'state', 'seed', 'returning']);
  if (typeof json === 'number') return { refused: json };
  const turns = turnsOf(json['turns']);
  const { kept = [] } = json;
  if (turns === null || !strings(kept)) return { refused: 400 };
  if ('seed' in json && !isSeed(json['seed'])) return { refused: 400 };
  const returning = 'returning' in json ? returningOf(json['returning']) : undefined;
  if (returning === null) return { refused: 400 };
  const request = {
    lang: json['lang'] as Lang,
    dreams: json['dreams'] as string[],
    turns,
    kept,
    ...('seed' in json ? { seed: json['seed'] as number } : {}),
    ...(returning === undefined ? {} : { returning }),
  };
  if (!('state' in json)) return { request };
  const state = stateOf(json['state']);
  return state === undefined ? { refused: 400 } : { request: { ...request, state } };
}

/** The prompt: the step's instructions first, in their order; the night last. */
export function promptOf(instructions: readonly Instruction[], request: MirrorRequest): Prompt {
  return { fixed: instructions.map((i) => i.text), words: JSON.stringify(request) };
}

const answerOf = (text: string, key: string): unknown => {
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    return undefined;
  }
  if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) return undefined;
  const json = parsed as Record<string, unknown>;
  return Object.keys(json).join() === key ? json[key] : undefined;
};

// The mirror's answer: its dreams and, from step A, its splits (D174).
const mirroredOf = (text: string): Record<string, unknown> | undefined => {
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    return undefined;
  }
  if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) return undefined;
  const json = parsed as Record<string, unknown>;
  return Object.keys(json).every((k) => k === 'dreams' || k === 'splits') ? json : undefined;
};

/** The model's text as [count] dreams read back, none blank; or null. */
export function parseMirrored(text: string, count: number): string[] | null {
  const dreams = mirroredOf(text)?.['dreams'];
  return dreamsOf(dreams) && dreams.length === count ? dreams : null;
}

/**
 * Step A's split of one recording into its dreams (D174; head's message
 * 39): the first words of each dream after the first, verbatim. The phone
 * finds each phrase in the words it sent and cuts before it; the server
 * only checks the shape and passes them on. [recording] is the place in the
 * phone's list, from 0.
 */
export interface Split {
  readonly recording: number;
  readonly starts: readonly string[];
}

const SPLIT_KEYS = ['recording', 'starts'].join();

/**
 * A's split as the phone takes it, or null: A counts the night's recordings
 * from 1, in the order they are sent (head's message 47, as B's dream numbers
 * do), so its recording n is the phone's place n - 1.
 */
const splitOf = (x: unknown, count: number): Split | null => {
  if (typeof x !== 'object' || x === null || Object.keys(x).sort().join() !== SPLIT_KEYS) return null;
  const { recording, starts } = x as Record<string, unknown>;
  if (!Number.isInteger(recording) || (recording as number) < 1 || (recording as number) > count) return null;
  if (!Array.isArray(starts) || !starts.every((k) => typeof k === 'string')) return null;
  return { recording: (recording as number) - 1, starts: starts as string[] };
};

/**
 * The model's splits for [count] recordings, shape checked only (head's
 * message 41): a split of the wrong shape is dropped alone; a blank start or
 * an empty list is the phone's to ignore, so both are kept as given.
 */
export function splitsOf(text: string, count: number): Split[] {
  const splits = mirroredOf(text)?.['splits'];
  return Array.isArray(splits) ? splits.map((x) => splitOf(x, count)).filter((x): x is Split => x !== null) : [];
}

const NEXT_KEYS = ['image', 'kind', 'line'].join();
const ROUND_NEXT_KEYS = ['acknowledgement', 'image', 'kind', 'line', 'questions'].join();

/** The model's text as the next turn, whole; or null. */
export function parseNext(text: string): Next | null {
  const next = answerOf(text, 'next');
  if (typeof next !== 'object' || next === null) return null;
  const keys = Object.keys(next).sort().join();
  const { kind, line, image } = next as Record<string, unknown>;
  if (!(NEXT_KINDS as readonly unknown[]).includes(kind) || !shaped(kind as Kind, line, image)) return null;
  if (kind === 'round') {
    const { questions, acknowledgement } = next as Record<string, unknown>;
    const asked = askedOf(questions);
    if (keys !== ROUND_NEXT_KEYS || asked === null) return null;
    if (acknowledgement !== null && (typeof acknowledgement !== 'string' || acknowledgement.trim() === '')) return null;
    return { kind: 'round', line: null, image: null, questions: asked, acknowledgement: acknowledgement as string | null };
  }
  if (keys !== NEXT_KEYS) return null;
  return { kind: kind as Next['kind'], line: line as string | null, image: image as string | null };
}

/** A night's dreams read back, step A's splits, and the call that made them. */
export interface Mirrored {
  readonly dreams: readonly string[];
  readonly splits: readonly Split[];
  readonly usage: readonly Call[];
  /** D's six lines, each null where its stand-in shows; only where D runs (the Cohort 0 server, live). */
  readonly lines?: Lines;
}

/** Mirrors one night: the mirror step, through [ask]; an answer not of the night fails. */
export async function mirrorNight(instructions: readonly Instruction[], request: MirrorRequest, ask: Ask): Promise<Mirrored> {
  const { text, call } = await ask('mirror', promptOf(instructions, request));
  // Step A answers its splits alone (Draft 2's A.md OUTPUT; D179, the
  // plan's question 5): its read-back is the kept text as sent, which the
  // phone cuts. A stand-in that hands the dreams back is read as before.
  const answer = mirroredOf(text);
  const splitsAlone = answer !== undefined && !('dreams' in answer) && 'splits' in answer;
  const dreams = splitsAlone ? [...request.dreams] : parseMirrored(text, request.dreams.length);
  // The table's row for A: an answer not read gives no split and shows nothing
  // (steps.json, A's on_failure); the dreams are the phone's own. Logged as numbers (D191).
  if (dreams === null) {
    refused(text);
    return { dreams: [...request.dreams], splits: [], usage: [call] };
  }
  return { dreams, splits: splitsOf(text, request.dreams.length), usage: [call] };
}

// Why step A's answer was not read, as numbers only: 0 not an object (with its length and its
// first and last character's code), 1 keys other than dreams and splits (or neither), 2 dreams unreadable.
function refused(text: string): void {
  const place = STEPS.indexOf('mirror');
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    parsed = undefined;
  }
  if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
    safeLog('answerRefused', [place, 0, text.length, text.charCodeAt(0) || 0, text.charCodeAt(text.length - 1) || 0]);
  } else {
    safeLog('answerRefused', [place, 'dreams' in parsed && Object.keys(parsed).every((k) => k === 'dreams' || k === 'splits') ? 2 : 1]);
  }
}

/** The opening's next turn, and the call that chose it. */
export interface Opened {
  readonly next: Next;
  readonly usage: readonly Call[];
  /** What the next call needs, only where the opening is composed (opening-live.ts). */
  readonly state?: State;
}

/** Asks one night's next turn: the opening step, through [ask]; out of order or unreadable fails. */
export async function openNight(instructions: readonly Instruction[], request: OpeningRequest, ask: Ask): Promise<Opened> {
  const { text, call } = await ask('opening', promptOf(instructions, request));
  const next = parseNext(text);
  if (next === null || !follows(request.turns, next)) throw new Error('opening-unreadable');
  return { next, usage: [call] };
}

const ZERO = Object.freeze({ input: 0, output: 0, cacheRead: 0, cacheWrite: 0 });

/** The bridge's image while the stand-in asks: W5's slot, marked. */
export const STAND_IN_IMAGE = '[STAND-IN · image]';

/**
 * The opening's stand-in (head's message 33; message 66): from the turns' kinds alone, never a word, the next turn:
 * two rounds of three placeholder questions, marked, then the bridge with a placeholder image, then the readings.
 */
export function standInNext(kinds: readonly Kind[]): Next {
  const last = kinds.at(-1);
  const asked = kinds.filter((k) => k === 'round').length;
  if (last === undefined || (last === 'round' && asked < 2)) {
    const questions = [1, 2, 3].map((n) => ({ kind: 'detail' as const, question: `[STAND-IN · question ${n}]` }));
    return { kind: 'round', line: null, image: null, questions, acknowledgement: null };
  }
  if (last === 'round') return { kind: 'bridge', line: null, image: STAND_IN_IMAGE };
  return { kind: 'readings', line: null, image: null };
}

// The request in a prompt's words, as JSON; the stand-ins' only reading of it.
export function wordsOf(prompt: Prompt): Record<string, unknown> {
  const json: unknown = JSON.parse(prompt.words);
  if (typeof json !== 'object' || json === null) throw new Error('stand-in-unreadable');
  return json as Record<string, unknown>;
}

/**
 * The mirror's stand-in: each dream handed back word for word, nothing
 * added or removed, and no split by rule: it never imitates step A (D174).
 */
export const standInMirrorCaller: Caller = async (_choice, prompt) => {
  const dreams = wordsOf(prompt)['dreams'];
  if (!strings(dreams)) throw new Error('stand-in-unreadable');
  return { text: JSON.stringify({ dreams, splits: [] }), usage: ZERO };
};

/** The opening's stand-in: [standInNext] from the turns' kinds alone. */
export const standInOpeningCaller: Caller = async (_choice, prompt) => {
  const turns = wordsOf(prompt)['turns'];
  if (!Array.isArray(turns)) throw new Error('stand-in-unreadable');
  const kinds = turns.map((t: unknown) => (t as { kind: Kind }).kind);
  return { text: JSON.stringify({ next: standInNext(kinds) }), usage: ZERO };
};

// The readings (head's message 33; C3-T 2e): what a request may hold, and
// the model behind them; their answer carries the band, the press and the
// series question (D171; the close). A request holds the night's language, its dreams
// in the dreamer's words and, only while Life Context is on, the sentences
// it keeps with their dates as the phone writes them for people (D134; head's
// message 72), the phone's match for what returns, and the opening's turns
// when it ran (D164): never an id or anything else of the phone (R4).
// Nothing here logs or keeps anything (R3).
import type { Instruction } from './instructions.ts';
import {
  type Call,
  type Prompt,
  STAND_IN_BAND as MODEL_STAND_IN_BAND,
  STAND_IN_READINGS as MODEL_STAND_IN,
  type Step,
} from './models.ts';
import { type KeptSentence, keptOf } from './kept.ts';
import { isSeed, type State, stateOf } from './opening-live.ts';
import { type Returning, returningOf } from './returning.ts';
import { type Turn, turnsOf } from './turns.ts';

/** A body longer than this is refused before it is read. */
export const READING_BODY_LIMIT = 262144;

export type Lang = 'en' | 'sv';

export interface ReadingRequest {
  readonly lang: Lang;
  readonly dreams: readonly string[];
  /** Empty while Life Context is off: nothing kept was sent. Only N is given them (head's message 72). */
  readonly kept: readonly KeptSentence[];
  /** The phone's own match for what returns from earlier nights (returning.ts); N may name it. */
  readonly returning?: readonly Returning[];
  /** The opening's turns, answered and in order, when it ran. */
  readonly turns?: readonly Turn[];
  /** The opening's state as its last answer gave it (opening-live.ts), when the opening was composed. */
  readonly state?: State;
  /** The night's seed, drawn once on the phone (head's message 50, item 5). */
  readonly seed?: number;
}

/**
 * One reading: its tradition, as its place among the lens labels (W13), and
 * its words; where composed (reading-live.ts), its kind and its why-line too.
 */
export interface Reading {
  readonly lens: number;
  readonly text: string;
  readonly kind?: 'reading' | 'decline' | 'arc';
  readonly why?: string | null;
}

/** The series question, where it runs: its tradition (W13's place) and its words. */
export interface Series {
  readonly lens: number;
  readonly text: string;
}

/**
 * The band (D171; the close): the press as shown, or null where it does
 * not show; the series question, or null where none runs. Fixed with the
 * readings, in the same answer (H5).
 */
export interface Band {
  readonly press: string | null;
  readonly series: Series | null;
}

export type ParsedReading = { readonly request: ReadingRequest } | { readonly refused: 400 | 413 };

const KEYS = new Set(['lang', 'dreams', 'kept', 'turns', 'state', 'seed', 'returning']);

const strings = (x: unknown): x is string[] => Array.isArray(x) && x.every((s) => typeof s === 'string');

/** One night's request, as sent; or the status that refuses it. */
export function parseReading(body: string): ParsedReading {
  if (body.length > READING_BODY_LIMIT) return { refused: 413 };
  let parsed: unknown;
  try {
    parsed = JSON.parse(body);
  } catch {
    return { refused: 400 };
  }
  if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) return { refused: 400 };
  const json = parsed as Record<string, unknown>;
  if (!Object.keys(json).every((k) => KEYS.has(k))) return { refused: 400 };
  const { lang, dreams, kept = [] } = json;
  if (lang !== 'en' && lang !== 'sv') return { refused: 400 };
  if (!strings(dreams) || dreams.length === 0 || dreams.some((d) => d.trim() === '')) return { refused: 400 };
  const keptList = keptOf(kept);
  if (keptList === null) return { refused: 400 };
  let request: ReadingRequest = { lang, dreams, kept: keptList };
  if ('returning' in json) {
    const returning = returningOf(json['returning']);
    if (returning === null) return { refused: 400 };
    request = { ...request, returning };
  }
  if ('turns' in json) {
    const turns = turnsOf(json['turns']);
    if (turns === null) return { refused: 400 };
    request = { ...request, turns };
  }
  if ('state' in json) {
    const state = stateOf(json['state']);
    if (state === undefined) return { refused: 400 };
    request = { ...request, state };
  }
  if ('seed' in json) {
    if (!isSeed(json['seed'])) return { refused: 400 };
    request = { ...request, seed: json['seed'] as number };
  }
  return { request };
}

/** The readings' prompt: the instructions first, in their order; the night last. */
export function promptFor(instructions: readonly Instruction[], request: ReadingRequest): Prompt {
  return { fixed: instructions.map((i) => i.text), words: JSON.stringify(request) };
}

const READING_KEYS = ['lens', 'text'];
const ANSWER_KEYS = ['band', 'readings'].join();
const BAND_KEYS = ['press', 'series'].join();

const record = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null && !Array.isArray(x);

/** [x] as a series question whole, null for none, or undefined when misshapen. */
export function seriesOf(x: unknown): Series | null | undefined {
  if (x === null) return null;
  if (!record(x) || Object.keys(x).sort().join() !== READING_KEYS.join()) return undefined;
  const { lens, text } = x;
  if (!Number.isInteger(lens) || (lens as number) < 0 || typeof text !== 'string' || text.trim() === '') return undefined;
  return { lens: lens as number, text };
}

// [x] as a band whole, or null.
function bandOf(x: unknown): Band | null {
  if (!record(x) || Object.keys(x).sort().join() !== BAND_KEYS) return null;
  const { press } = x;
  const series = seriesOf(x['series']);
  if ((press !== null && typeof press !== 'string') || series === undefined) return null;
  return { press, series };
}

/** The model's text as one to three whole readings and the band, or null. */
export function parseReadings(text: string): { readings: Reading[]; band: Band } | null {
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    return null;
  }
  if (!record(parsed) || Object.keys(parsed).sort().join() !== ANSWER_KEYS) return null;
  const list = parsed['readings'];
  const band = bandOf(parsed['band']);
  if (band === null || !Array.isArray(list) || list.length === 0 || list.length > 3) return null;
  const readings: Reading[] = [];
  for (const r of list as unknown[]) {
    if (typeof r !== 'object' || r === null || Object.keys(r).sort().join() !== READING_KEYS.join()) return null;
    const { lens, text: words } = r as Record<string, unknown>;
    if (!Number.isInteger(lens) || (lens as number) < 0 || typeof words !== 'string' || words === '') return null;
    readings.push({ lens: lens as number, text: words });
  }
  return { readings, band };
}

/** A night's readings, and the calls that made them. */
export interface Read {
  readonly readings: readonly Reading[];
  readonly band: Band;
  readonly usage: readonly Call[];
  /** The lens place drawn for the night's second paragraph (C156-I ruling 7), or null; logged, never sent on. */
  readonly second?: number | null;
}

export type Ask = (step: Step, prompt: Prompt) => Promise<{ text: string; call: Call }>;

/** Reads one night: the readings step, through [ask]; an answer that is not readings and a band fails. */
export async function readNight(instructions: readonly Instruction[], request: ReadingRequest, ask: Ask): Promise<Read> {
  const { text, call } = await ask('readings', promptFor(instructions, request));
  const read = parseReadings(text);
  if (read === null) throw new Error('reading-unreadable');
  return { readings: read.readings, band: read.band, usage: [call] };
}

/** The stand-in's readings (models.ts), as a night's readings. */
export const STAND_IN_READINGS: readonly Reading[] = MODEL_STAND_IN;

/** The stand-in's band (models.ts): the press and the series question, marked. */
export const STAND_IN_BAND: Band = MODEL_STAND_IN_BAND;

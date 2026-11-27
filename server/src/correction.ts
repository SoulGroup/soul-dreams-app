// The correction (step B; main-path.md, The Mirror; head's message 42): the
// dreamer says or types something at the mirror, and the model turns it into
// operations on the account, never a sentence of its own. A request holds the
// night's language, the dreams as the mirror shows them and the utterance:
// never an id or anything of the phone (R4). This file checks the SHAPE of
// each operation and passes the operations on; the phone checks and applies
// each on its own (the exact check, steps.json B). An answer of any other
// shape fails whole: nothing is applied and the utterance shows unplaced.
// Nothing here logs or keeps anything (R3).
import type { Instruction } from './instructions.ts';
import type { Call, Caller } from './models.ts';
import { MIRROR_LIMIT, type MirrorRequest, promptOf, objectOf, wordsOf } from './opening.ts';
import type { Ask, Lang } from './reading.ts';

export { MIRROR_LIMIT };

export interface CorrectionRequest extends MirrorRequest {
  readonly utterance: string;
}

type Parsed<T> = { readonly request: T } | { readonly refused: 400 | 413 };

/** One correction request, as sent; or the status that refuses it. */
export function parseCorrection(body: string): Parsed<CorrectionRequest> {
  const json = objectOf(body, ['lang', 'dreams', 'utterance']);
  if (typeof json === 'number') return { refused: json };
  const { utterance } = json;
  if (typeof utterance !== 'string' || utterance.trim() === '') return { refused: 400 };
  return { request: { lang: json['lang'] as Lang, dreams: json['dreams'] as string[], utterance } };
}

/** The operations of B.md, each with exactly its keys. */
export type Op =
  | { readonly op: 'split'; readonly dream: number; readonly before: string }
  | { readonly op: 'merge'; readonly first: number; readonly second: number }
  | { readonly op: 'move'; readonly dream: number; readonly to: number }
  | { readonly op: 'replace'; readonly dream: number; readonly old: string; readonly new: string }
  | { readonly op: 'insert'; readonly dream: number; readonly after: string; readonly text: string }
  | { readonly op: 'add'; readonly dream: number | null; readonly text: string };

type Kind = 'integer' | 'string' | 'integer-or-null';

// Each operation's keys and what each holds.
const SHAPES: Readonly<Record<Op['op'], Readonly<Record<string, Kind>>>> = {
  split: { dream: 'integer', before: 'string' },
  merge: { first: 'integer', second: 'integer' },
  move: { dream: 'integer', to: 'integer' },
  replace: { dream: 'integer', old: 'string', new: 'string' },
  insert: { dream: 'integer', after: 'string', text: 'string' },
  add: { dream: 'integer-or-null', text: 'string' },
};

const holds = (kind: Kind, x: unknown): boolean =>
  kind === 'string' ? typeof x === 'string' : Number.isSafeInteger(x) || (kind === 'integer-or-null' && x === null);

const opOf = (x: unknown): x is Op => {
  if (typeof x !== 'object' || x === null || Array.isArray(x)) return false;
  const json = x as Record<string, unknown>;
  const name = json['op'];
  if (typeof name !== 'string' || !Object.hasOwn(SHAPES, name)) return false;
  const shape = SHAPES[name as Op['op']];
  return (
    Object.keys(json).sort().join() === ['op', ...Object.keys(shape)].sort().join() &&
    Object.entries(shape).every(([key, kind]) => holds(kind, json[key]))
  );
};

/** What the model answered: its operations and what it could not place. */
export interface Edits {
  readonly ops: readonly Op[];
  readonly unapplied: string;
  /** The answer failed whole (not of the shape): never sent, only counted. */
  readonly invalid: boolean;
}

/**
 * The model's text as its operations and its unapplied words, shape checked
 * only; an answer of any other shape is no operation and [utterance] whole
 * unapplied (steps.json B, on failure).
 */
export function parseCorrected(text: string, utterance: string): Edits {
  const invalid: Edits = { ops: [], unapplied: utterance, invalid: true };
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    return invalid;
  }
  if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) return invalid;
  const json = parsed as Record<string, unknown>;
  const { ops, unapplied } = json;
  if (Object.keys(json).sort().join() !== 'ops,unapplied' || typeof unapplied !== 'string') return invalid;
  return Array.isArray(ops) && ops.every(opOf) ? { ops, unapplied, invalid: false } : invalid;
}

/** A night's corrections: what the model answered, and the call that made it. */
export interface Corrected extends Edits {
  readonly usage: readonly Call[];
}

/**
 * Corrects one night: one call to the mirror step (B has no step of its
 * own), through [ask]; an answer not of the shape is given whole as unapplied.
 */
export async function correctNight(
  instructions: readonly Instruction[],
  request: CorrectionRequest,
  ask: Ask,
): Promise<Corrected> {
  const { text, call } = await ask('mirror', promptOf(instructions, request));
  return { ...parseCorrected(text, request.utterance), usage: [call] };
}

const ZERO = Object.freeze({ input: 0, output: 0, cacheRead: 0, cacheWrite: 0 });

/**
 * The correction's stand-in: no operation, and the utterance whole unplaced,
 * so nothing of the account changes; it never imitates the model.
 */
export const standInCorrectionCaller: Caller = async (_choice, prompt) => {
  const utterance = wordsOf(prompt)['utterance'];
  if (typeof utterance !== 'string') throw new Error('stand-in-unreadable');
  return { text: JSON.stringify({ ops: [], unapplied: utterance }), usage: ZERO };
};

// The correction (step B; main-path.md, The Mirror; head's message 42): the
// dreamer says or types something at the mirror, and the model turns it into
// operations on the account, never a sentence of its own. A request holds the
// night's language, the dreams as the mirror shows them and the utterance:
// never an id or anything of the phone (R4). This file checks the SHAPE of
// each operation and passes the operations on; the phone checks and applies
// each on its own (the exact check, steps.json B). An answer of any other
// shape fails whole: nothing is applied and the utterance shows unplaced.
// Nothing here logs or keeps anything (R3).
import type { Call } from './models.ts';
import { type Ask, type Lang, objectOf, type Parsed } from './request.ts';

export interface CorrectionRequest {
  readonly lang: Lang;
  readonly dreams: readonly string[];
  readonly utterance: string;
}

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

const INTEGER = { type: 'integer' } as const;
const STRING = { type: 'string' } as const;
const SCHEMA_OF: Readonly<Record<Kind, unknown>> = { integer: INTEGER, string: STRING, 'integer-or-null': { anyOf: [INTEGER, { type: 'null' }] } };

/** The answer's schema, from the same shapes the answer is checked by. */
export const CORRECTION_SCHEMA = Object.freeze({
  type: 'object',
  properties: {
    ops: {
      type: 'array',
      items: {
        anyOf: Object.entries(SHAPES).map(([op, shape]) => ({
          type: 'object',
          properties: { op: { type: 'string', enum: [op] }, ...Object.fromEntries(Object.entries(shape).map(([k, kind]) => [k, SCHEMA_OF[kind]])) },
          required: ['op', ...Object.keys(shape)],
          additionalProperties: false,
        })),
      },
    },
    unapplied: STRING,
  },
  required: ['ops', 'unapplied'],
  additionalProperties: false,
});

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
 * Corrects one night: one call to the correction step, through [ask]; an answer not of the shape is given whole as
 * unapplied.
 */
export async function correctNight(instruction: string, request: CorrectionRequest, ask: Ask): Promise<Corrected> {
  const { text, call } = await ask('correction', { fixed: [instruction], words: JSON.stringify(request), schema: CORRECTION_SCHEMA });
  return { ...parseCorrected(text, request.utterance), usage: [call] };
}

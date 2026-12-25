// The mirror (D213; docs/plans/one-conversation.md §3): the model gives each
// recording back as a clean telling, split into its dreams, by leaving words
// out only. The code checks it: every word left is the dreamer's, in order,
// ignoring punctuation and capitals. Where that fails, or more than 30 per
// cent of the words went, or the recording is missing from the answer, the
// recording is given back as spoken, as one dream. Nothing here logs or keeps
// anything (R3).
import type { Call } from './models.ts';
import { type Ask, filled, isRecord, type Lang, objectIn, objectOf, type Parsed } from './request.ts';

export interface MirrorRequest {
  readonly lang: Lang;
  /** The recordings as told, one to each. */
  readonly dreams: readonly string[];
}

/** One night's mirror request, as sent; or the status that refuses it. */
export function parseMirror(body: string): Parsed<MirrorRequest> {
  const json = objectOf(body, ['lang', 'dreams']);
  if (typeof json === 'number') return { refused: json };
  return { request: { lang: json['lang'] as Lang, dreams: json['dreams'] as string[] } };
}

export const MIRROR_SCHEMA = Object.freeze({
  type: 'object',
  properties: {
    dreams: {
      type: 'array',
      items: {
        type: 'object',
        properties: { recording: { type: 'integer' }, text: { type: 'string' } },
        required: ['recording', 'text'],
        additionalProperties: false,
      },
    },
  },
  required: ['dreams'],
  additionalProperties: false,
});

/** The most of a recording's words that may be left out: three in ten. */
export const DROPPED_LIMIT = 0.3;

/** A text's words as compared: no capitals, no punctuation. */
export function wordsIn(text: string): string[] {
  return text
    .normalize('NFC')
    .toLowerCase()
    .split(/[\s.,;:!?…—–()"“”«»]+/u)
    .map((w) => w.replace(/[^\p{L}\p{N}\p{M}]/gu, ''))
    .filter((w) => w !== '');
}

/** Whether every word of [kept] is in [told], in the same order, and not too many went. */
export function cleaned(told: string, kept: string): boolean {
  const from = wordsIn(told);
  const left = wordsIn(kept);
  let at = 0;
  for (const word of left) {
    while (at < from.length && from[at] !== word) at++;
    if (at === from.length) return false;
    at++;
  }
  return left.length > 0 && from.length - left.length <= DROPPED_LIMIT * from.length;
}

export interface Mirrored {
  readonly dreams: readonly string[];
  /** How many recordings are given back as spoken. */
  readonly spoken: number;
  /** How many words the cleaning left out. */
  readonly dropped: number;
  readonly usage: readonly Call[];
}

/** The model's text as each recording's dreams, or null where it is not the shape. */
export function parseMirrored(text: string, request: MirrorRequest): { dreams: string[]; spoken: number; dropped: number } | null {
  const answer = objectIn(text)?.['dreams'];
  if (!Array.isArray(answer) || !answer.every((d) => isRecord(d) && Number.isInteger(d['recording']) && filled(d['text']))) return null;
  const given = answer as { recording: number; text: string }[];
  const dreams: string[] = [];
  let spoken = 0;
  let dropped = 0;
  for (const [i, told] of request.dreams.entries()) {
    const own = given.filter((d) => d.recording === i + 1).map((d) => d.text.trim());
    if (own.length > 0 && cleaned(told, own.join(' '))) {
      dreams.push(...own);
      dropped += wordsIn(told).length - wordsIn(own.join(' ')).length;
    } else {
      dreams.push(told);
      spoken++;
    }
  }
  return { dreams, spoken, dropped };
}

/** Mirrors one night: one call; an answer not the shape fails. */
export async function mirrorNight(instruction: string, request: MirrorRequest, ask: Ask): Promise<Mirrored> {
  const recordings = request.dreams.map((text, i) => ({ recording: i + 1, text }));
  const { text, call } = await ask('mirror', { fixed: [instruction], words: JSON.stringify({ recordings }), schema: MIRROR_SCHEMA });
  const mirrored = parseMirrored(text, request);
  if (mirrored === null) throw new Error('mirror-unreadable');
  return { ...mirrored, usage: [call] };
}

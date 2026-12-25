// The night's conversation (D213; docs/plans/one-conversation.md §2): the phone
// sends the confirmed account, any word that returns from an earlier night with
// its dates, everything asked, answered, read and written so far, and what
// comes next. The model, under the practice and the frame, answers with
// questions, with readings or with a reply. Only the shape is checked: nothing
// refuses a reading or a reply for what it says. Nothing is kept here, and
// nothing of the night is logged (R3, R4).
import type { Call } from './models.ts';
import { type Ask, filled, isRecord, keysOf, type Lang, objectIn, objectOf, type Parsed, texts } from './request.ts';
import { LIST_NAMES, type Lists, type Texts, TRADITIONS } from './texts.ts';

/** The frame's own words for what comes next. */
export const WANTS = ['ask or read', 'read', 'reply'] as const;
export type Want = (typeof WANTS)[number];

/** A night's request may be this long: ten times the mirror's (the close has no cap). */
export const NIGHT_BODY_LIMIT = 2621440;

/** What returns from an earlier night: the dreamer's word as spelled then, and its dates as written for people. */
export interface Returning {
  readonly word: string;
  readonly dates: readonly string[];
}

export type Said =
  | { readonly questions: readonly string[]; readonly answer: string }
  | { readonly readings: readonly { readonly lens: number; readonly text: string }[]; readonly across: string; readonly back: readonly string[] }
  | { readonly write: string }
  | { readonly reply: string };

export interface NightRequest {
  readonly lang: Lang;
  readonly dreams: readonly string[];
  readonly returning: readonly Returning[];
  readonly said: readonly Said[];
  readonly want: Want;
}

const lens = (x: unknown): x is number => Number.isInteger(x) && (x as number) >= 0 && (x as number) < TRADITIONS.length;

// A date is as the phone writes it for people: never an ISO date.
const spoken = (x: unknown): x is string => filled(x) && x.length <= 40 && !/\d{4}-\d{2}-\d{2}/.test(x);

function returningOf(x: unknown): x is Returning[] {
  return (
    Array.isArray(x) &&
    x.length <= 10 &&
    x.every((r) => isRecord(r) && keysOf(r) === 'dates,word' && filled(r['word']) && r['word'].length <= 80 && Array.isArray(r['dates']) && r['dates'].length <= 3 && r['dates'].every(spoken))
  );
}

function saidOf(x: unknown): x is Said {
  if (!isRecord(x)) return false;
  switch (keysOf(x)) {
    case 'answer,questions':
      return typeof x['answer'] === 'string' && texts(x['questions']);
    case 'across,back,readings':
      return (
        typeof x['across'] === 'string' &&
        texts(x['back']) &&
        Array.isArray(x['readings']) &&
        x['readings'].every((r) => isRecord(r) && keysOf(r) === 'lens,text' && lens(r['lens']) && filled(r['text']))
      );
    case 'write':
      return filled(x['write']);
    case 'reply':
      return filled(x['reply']);
    default:
      return false;
  }
}

/** One night's request, as sent; or the status that refuses it. */
export function parseNight(body: string): Parsed<NightRequest> {
  const json = objectOf(body, ['lang', 'dreams', 'returning', 'said', 'want'], NIGHT_BODY_LIMIT);
  if (typeof json === 'number') return { refused: json };
  const { returning, said, want } = json;
  if (!returningOf(returning) || !Array.isArray(said) || !said.every(saidOf) || !(WANTS as readonly unknown[]).includes(want)) {
    return { refused: 400 };
  }
  return { request: { lang: json['lang'] as Lang, dreams: json['dreams'] as string[], returning, said, want: want as Want } };
}

/** The request's one message: the account with its dreams numbered, what returned, what was said, and last what comes next. */
export function messageOf(request: NightRequest): string {
  const account = request.dreams.map((text, i) => ({ dream: i + 1, text }));
  const said = request.said.map((s) =>
    'readings' in s ? { ...s, readings: s.readings.map((r) => ({ tradition: TRADITIONS[r.lens], text: r.text })) } : s,
  );
  return `${JSON.stringify({ account, returned: request.returning, said })}\n\n${request.want}`;
}

const STRING = { type: 'string' } as const;
const LINES = { type: 'array', items: STRING } as const;

const closed = (properties: Record<string, unknown>, required: readonly string[] = Object.keys(properties)): Record<string, unknown> => ({
  type: 'object',
  properties,
  required,
  additionalProperties: false,
});

/** The schema of the answer to [want]: the twelve traditions and the lists' own words, nothing else. */
export function schemaOf(want: Want, lists: Lists): Record<string, unknown> {
  const kind = (...of: string[]) => ({ type: 'string', enum: of });
  if (want === 'reply') return closed({ kind: kind('reply'), reply: STRING });
  const one = (name: (typeof LIST_NAMES)[number]) => kind(...lists[name]);
  const readings = {
    readings: { type: 'array', items: closed({ tradition: kind(...TRADITIONS), text: STRING, stands_on: LINES }) },
    across: STRING,
    back: LINES,
    images: LINES,
    scenery: closed({ landscape: one('landscape'), light: one('light'), weather: one('weather'), colour: { type: 'array', items: one('colour') }, mood: one('mood') }),
  };
  if (want === 'read') return closed({ kind: kind('readings'), ...readings });
  return closed({ kind: kind('questions', 'readings'), questions: LINES, ...readings }, ['kind']);
}

/** The painting's setting, as chosen. */
export interface Scenery {
  readonly landscape: string;
  readonly light: string;
  readonly weather: string;
  readonly colour: readonly string[];
  readonly mood: string;
}

/** [x] as a setting of the lists' words, or null. */
export function sceneryOf(x: unknown, lists: Lists): Scenery | null {
  if (!isRecord(x) || keysOf(x) !== 'colour,landscape,light,mood,weather') return null;
  const listed = (name: (typeof LIST_NAMES)[number], v: unknown): boolean => typeof v === 'string' && lists[name].includes(v);
  const { colour } = x;
  const whole =
    Array.isArray(colour) &&
    colour.length >= 1 &&
    colour.length <= 2 &&
    colour.every((c) => listed('colour', c)) &&
    (['landscape', 'light', 'weather', 'mood'] as const).every((name) => listed(name, x[name]));
  return whole ? (x as unknown as Scenery) : null;
}

export type NightAnswer =
  | { readonly kind: 'questions'; readonly questions: readonly string[] }
  | {
      readonly kind: 'readings';
      readonly readings: readonly { readonly lens: number; readonly text: string; readonly standsOn: readonly string[] }[];
      readonly across: string;
      readonly back: readonly string[];
      readonly images: readonly string[];
      readonly scenery: Scenery | null;
    }
  | { readonly kind: 'reply'; readonly reply: string };

/** The most readings a night holds. */
export const READINGS = 3;

const lines = (x: unknown): string[] => (Array.isArray(x) ? x.filter(filled) : []);

/**
 * The model's text as an answer to [want], or null where it is not the shape: no usable answer. What a reading carries
 * beside its text may be missing or odd: it is left out, never a reason to lose the reading.
 */
export function parseAnswer(text: string, want: Want, lists: Lists): NightAnswer | null {
  const json = objectIn(text);
  if (json === null) return null;
  if (want === 'reply') return json['kind'] === 'reply' && filled(json['reply']) ? { kind: 'reply', reply: json['reply'] } : null;
  if (want === 'ask or read' && json['kind'] === 'questions') {
    const questions = lines(json['questions']);
    return questions.length === 0 ? null : { kind: 'questions', questions };
  }
  if (json['kind'] !== 'readings' || !Array.isArray(json['readings'])) return null;
  const readings = json['readings']
    .filter(isRecord)
    .flatMap((r) => {
      const place = (TRADITIONS as readonly unknown[]).indexOf(r['tradition']);
      return place < 0 || !filled(r['text']) ? [] : [{ lens: place, text: r['text'], standsOn: lines(r['stands_on']) }];
    })
    .slice(0, READINGS);
  if (readings.length === 0) return null;
  return {
    kind: 'readings',
    readings,
    across: typeof json['across'] === 'string' ? json['across'].trim() : '',
    back: lines(json['back']),
    images: lines(json['images']),
    scenery: sceneryOf(json['scenery'], lists),
  };
}

export interface NightReply {
  readonly answer: NightAnswer;
  /** Which instruction answered; empty from a stand-in. */
  readonly instruction: string;
  readonly usage: readonly Call[];
}

/** One turn of a night: one call; an answer not the shape fails. */
export async function converse(instructions: Texts, request: NightRequest, ask: Ask): Promise<NightReply> {
  const prompt = { fixed: instructions.night, words: messageOf(request), schema: schemaOf(request.want, instructions.lists) };
  const { text, call } = await ask('night', prompt);
  const answer = parseAnswer(text, request.want, instructions.lists);
  if (answer === null) throw new Error('night-unreadable');
  return { answer, instruction: instructions.print, usage: [call] };
}

/**
 * The testers' server's conversation: marked placeholders, the same whatever is said, with no model call. Two rounds of
 * questions, then three readings; a reply to each thing written.
 */
export function standInNight(request: NightRequest): NightReply {
  const marked = (of: string): string[] => [1, 2, 3].map((n) => `[STAND-IN · ${of} ${n}]`);
  const rounds = request.said.filter((s) => 'questions' in s).length;
  const answer: NightAnswer =
    request.want === 'reply'
      ? { kind: 'reply', reply: '[STAND-IN · reply]' }
      : request.want === 'ask or read' && rounds < 2
        ? { kind: 'questions', questions: marked('question') }
        : {
            kind: 'readings',
            readings: marked('reading').map((text, i) => ({ lens: i, text, standsOn: [] })),
            across: '[STAND-IN · across]',
            back: marked('question back'),
            images: [],
            scenery: null,
          };
  return { answer, instruction: '', usage: [] };
}

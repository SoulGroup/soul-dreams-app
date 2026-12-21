// The opening composed at run time (head's message 48 item 4; the plan's Tasks 8 and 9; The Opening Draft 8; head's
// messages 65, 66 and 73): what Draft 2's entries A to E do for the mirror and the opening's turns, in the order the
// table's `runs` say, each with its check. The mirror's line (D, D-check: MP·21 only) comes with the mirror; a line
// that fails is null, and the phone shows its register stand-in. The opening's turns: the inventory (C, C-check) at
// the first call after Looks right; then up to three rounds of three questions (E, E-check: rounds-live.ts), whose
// replies E reads in the same call that composes the next round; then the readings. The markers (G), the chain and
// the bridge (I) retired at message 73: the bridge is a kind of question in a round. The server keeps nothing between
// calls: what the next call needs travels as the opening's `state`, which the phone keeps in the night and sends back
// (the plan's question 11), and which no later night reads. Every word a model composed reaches the phone only where
// it passed its check; nothing is logged but codes and numbers (R3).
import type { Call } from './models.ts';
import { type Asker, filled, holdsListWord, isRecord, keysOf, occursIn, once, passOf, run, seeded } from './orchestrate.ts';
import { firstPersonIn } from './exact.ts';
import type { Lang } from './reading.ts';
import type { Returning } from './returning.ts';
import { composeRound, type RoundsContext } from './rounds-live.ts';
import type { FirstPerson } from './steps-table.ts';
import { type Next, roundsOf, type Turn } from './turns.ts';

// ---------------------------------------------------------------- the lines

/** The list the opening's and the close's floors hold: TECH·3 English less its in-the-night time words (modelgen.py fills the mark; steps.json, floors, TECH3). */
export const LIST_MARK = 'TECH·3 English, less its in-the-night time words';

/** The one line D composes (its OUTPUT's key): MP·21, the close's invitation; W1, W3, W4, MP·22 and W17 retired (messages 70 to 73). */
export const LINE_KEYS = ['MP21'] as const;
export type LineKey = (typeof LINE_KEYS)[number];
export type Lines = Readonly<Record<LineKey, string | null>>;

/** No composed line: the place shows its register stand-in. */
export const NO_LINES: Lines = Object.freeze({ MP21: null });

/** The rules D-check is given for the line: the marks D's own file fills for it (steps.json, D-check's tail). */
export const LINE_RULES: Readonly<Record<LineKey, readonly string[]>> = Object.freeze({
  MP21: ['MP·21 Must', 'MP·21 Never', 'Close item 8 Must', 'Close item 8 Fails if'],
});

/** The line's job as D's own file states it: its TASK's words after the line's name, up to the first mark. */
export function jobOf(dFile: string, key: LineKey): string {
  const task = dFile.split('\n').find((l) => l.startsWith('TASK.'));
  const at = task?.indexOf(`${key}, `) ?? -1;
  const job = task === undefined || at === -1 ? undefined : task.slice(at + key.length + 2).split('\u27e8')[0]?.trim();
  if (job === undefined || job === '') throw new Error('no-job');
  return job;
}

/** What the line needs besides the asker: the marks' texts, D's own file, and the floors (steps.json: TECH3, FIRST_PERSON). */
export interface LinesContext {
  readonly marks: Readonly<Record<string, string>>;
  readonly dFile: string;
  /** The words TECH3 adds to the founder's list ('session', 'sessions'). */
  readonly listPlus?: readonly string[];
  readonly firstPerson?: FirstPerson;
}

/**
 * The line for a night in [lang] (D, beside A; D-check after it): the line as composed where it passed D-check and
 * holds no list word and no first person, else null (its register stand-in). The table's language is English: a
 * Swedish night gets no composed line (the plan's question 18).
 */
export async function composeLines(ask: Asker, lang: Lang, ctx: LinesContext): Promise<{ lines: Lines; usage: Call[] }> {
  if (lang !== 'en') return { lines: NO_LINES, usage: [] };
  const usage: Call[] = [];
  const d = await once(ask, 'D', JSON.stringify({ language: lang }));
  usage.push(...d.calls);
  const list = [ctx.marks[LIST_MARK] ?? '', ...(ctx.listPlus ?? [])].filter((w) => w !== '').join(', ');
  const made = d.answer;
  if (made === null || keysOf(made) !== LINE_KEYS.join()) return { lines: NO_LINES, usage };
  const line = made['MP21'];
  if (!filled(line) || holdsListWord(line, list) || (ctx.firstPerson !== undefined && firstPersonIn(line, ctx.firstPerson, []) !== null)) {
    return { lines: NO_LINES, usage };
  }
  const words = { MP21: { line, job: jobOf(ctx.dFile, 'MP21'), rules: LINE_RULES.MP21.map((m) => ctx.marks[m] ?? '') } };
  const check = await once(ask, 'D-check', JSON.stringify(words));
  usage.push(...check.calls);
  const v = check.answer?.['MP21'];
  return { lines: Object.freeze({ MP21: isRecord(v) && passOf(v) === true ? line : null }), usage };
}

// ---------------------------------------------------------------- the state

/** An image of the night: the dreamer's words for it and its dream, from 1. */
export interface Image {
  readonly word: string;
  readonly dream: number;
}

export const SHAPES = ['fragment', 'events_without_texture', 'already_interpreted', 'full'] as const;
export type Shape = (typeof SHAPES)[number];
export const STOPS = ['composition_failed'] as const;
export type Stop = (typeof STOPS)[number];

/** E's reading of the reply to one round (E's `previous`). */
export interface Judged {
  readonly newImages: readonly Image[];
  readonly association: boolean;
  readonly associationImage: string | null;
  readonly asked: string | null;
  readonly thanked: boolean;
  /** E says the reply brought something new: of the dream, or of what it is to the dreamer. */
  readonly brought: boolean;
  /** The image the dreamer said stood out, an inventory word in its dream; null where none (round one's question). */
  readonly standOut: Image | null;
}

/**
 * What the opening carries between calls (the plan's question 11): the inventory (null: "inventory unknown") and the
 * shape, E's judgement of each reply, why the rounds stopped, the image chosen (the one that stood out, else the
 * night's seed's pick among the inventory's).
 */
export interface State {
  readonly images: readonly Image[] | null;
  readonly shape: Shape | null;
  readonly judged: readonly Judged[];
  readonly stop: Stop | null;
  readonly chosen: Image | null;
}

/** The most the opening's state may hold, in characters of JSON: what the phone keeps and sends back (D186, question 9). */
export const STATE_LIMIT = 65536;

const STATE_KEYS = ['chosen', 'images', 'judged', 'shape', 'stop'].join();
const whole = (x: unknown, least: number): x is number => Number.isInteger(x) && (x as number) >= least;

const imageOf = (x: unknown): Image | null =>
  isRecord(x) && keysOf(x) === 'dream,word' && filled(x['word']) && whole(x['dream'], 1)
    ? { word: x['word'], dream: x['dream'] as number }
    : null;
const imagesOf = (x: unknown): Image[] | null => {
  if (!Array.isArray(x)) return null;
  const out = x.map(imageOf);
  return out.every((i) => i !== null) ? (out as Image[]) : null;
};
const judgedOf = (x: unknown): Judged | null => {
  if (!isRecord(x) || keysOf(x) !== 'asked,association,associationImage,brought,newImages,standOut,thanked') return null;
  const newImages = imagesOf(x['newImages']);
  const { association, associationImage, asked, brought, thanked } = x;
  if (newImages === null || typeof association !== 'boolean' || typeof thanked !== 'boolean' || typeof brought !== 'boolean') return null;
  if (associationImage !== null && !filled(associationImage)) return null;
  if (asked !== null && !filled(asked)) return null;
  const standOut = x['standOut'] === null ? null : imageOf(x['standOut']);
  if (x['standOut'] !== null && standOut === null) return null;
  return { newImages, association, associationImage, asked, thanked, brought, standOut };
};

/** [x] as the opening's state, checked whole, or undefined; the phone sends it back as it was given. */
export function stateOf(x: unknown): State | undefined {
  if (!isRecord(x) || keysOf(x) !== STATE_KEYS || JSON.stringify(x).length > STATE_LIMIT) return undefined;
  const { images, shape, judged, stop, chosen } = x;
  const imgs = images === null ? null : imagesOf(images);
  if (images !== null && imgs === null) return undefined;
  if (shape !== null && !(SHAPES as readonly unknown[]).includes(shape)) return undefined;
  if (stop !== null && !(STOPS as readonly unknown[]).includes(stop)) return undefined;
  if (!Array.isArray(judged)) return undefined;
  const js = judged.map(judgedOf);
  if (js.some((j) => j === null)) return undefined;
  const ch = chosen === null ? null : imageOf(chosen);
  if (chosen !== null && ch === null) return undefined;
  return { images: imgs, shape: shape as Shape | null, judged: js as Judged[], stop: stop as Stop | null, chosen: ch };
}

/** A night's first state. */
export const freshState = (): State => ({ images: null, shape: null, judged: [], stop: null, chosen: null });

// ---------------------------------------------------------------- the night

/**
 * What an opening call holds: the night, its answered turns, and its seed,
 * drawn once on the phone and kept in the night (head's message 50, item 5;
 * Lens Practice §3.3 step 3, §7.3): a bare number that identifies nothing.
 */
export interface Night {
  readonly lang: Lang;
  readonly dreams: readonly string[];
  readonly turns: readonly Turn[];
  readonly seed: number;
  /** The phone's own match for what returns from earlier nights (returning.ts): a word and its dates, nothing else of any earlier night. */
  readonly returning?: readonly Returning[];
}

/** Whether [x] is a night's seed: a whole number of 32 bits. */
export const isSeed = (x: unknown): x is number => Number.isInteger(x) && (x as number) >= 0 && (x as number) < 2 ** 32;

const numbered = (dreams: readonly string[]) => dreams.map((text, i) => ({ dream: i + 1, text }));
const inDream = (span: string, dreams: readonly string[], n: number): boolean => occursIn(span, dreams[n - 1] ?? '');
const lower = (s: string): string => s.toLowerCase();
const same = (a: Image, b: Image): boolean => a.dream === b.dream && lower(a.word) === lower(b.word);
const unique = (list: readonly Image[]): Image[] => list.filter((x, i) => list.findIndex((y) => same(x, y)) === i);

/**
 * The image a night's readings stand in front of by default (K's rule_after (7)): the one the dreamer said stood out,
 * where one was said and is in the inventory; else the night's seed picks among the inventory's images, never the
 * first by default (head's message 37 item 4). None where the inventory holds none.
 */
export function chosenImage(images: readonly Image[], judged: readonly Judged[], seed: number): Image | null {
  const stood = judged.map((j) => j.standOut).find((i): i is Image => i !== null && images.some((x) => same(x, i)));
  return stood ?? seeded(images, seed)[0] ?? null;
}

// ---------------------------------------------------------------- the steps

/** C, then C-check, which may only add images the account names word for word (the plan's question 17); twice failed: unknown. */
async function inventory(ask: Asker, night: Night, usage: Call[]): Promise<{ images: Image[]; shape: Shape } | null> {
  const ran = await run(ask, {
    id: 'C',
    words: JSON.stringify({ account: numbered(night.dreams) }),
    tries: 2,
    parse: (a) => {
      if (keysOf(a) !== 'images,shape' || !(SHAPES as readonly unknown[]).includes(a['shape'])) return null;
      const images = imagesOf(a['images']);
      if (images === null || !images.every((i) => inDream(i.word, night.dreams, i.dream))) return null;
      return { images: unique(images), shape: a['shape'] as Shape };
    },
  });
  usage.push(...ran.calls);
  if (ran.value === null) return null;
  const check = await once(ask, 'C-check', JSON.stringify({ account: numbered(night.dreams), list: ran.value.images }));
  usage.push(...check.calls);
  const missing = check.answer !== null && keysOf(check.answer) === 'missing' ? imagesOf(check.answer['missing']) : null;
  const added = (missing ?? []).filter((i) => inDream(i.word, night.dreams, i.dream));
  return { images: unique([...ran.value.images, ...added]), shape: ran.value.shape };
}

// ---------------------------------------------------------------- the turns

/** The next turn, the calls that chose it, the state to keep. */
export interface OpenedLive {
  readonly next: Next;
  readonly usage: readonly Call[];
  readonly state: State;
}

/** The rounds' context: the lists, the labels, the floors and the rules the rounds are composed and checked under. */
export type OpeningContext = {
  /** The marks' texts. */
  readonly marks: Readonly<Record<string, string>>;
  /** An entry's system prompt as built, for a check whose tail holds "rules". */
  readonly rulesOf: (id: string) => string;
} & Omit<RoundsContext, 'list' | 'rules'>;

/** The opening's next turn for [night], run as the table says, from [given] (the phone's state) or a fresh one. */
export async function openLive(ask: Asker, night: Night, given: State | undefined, ctx: OpeningContext): Promise<OpenedLive> {
  const usage: Call[] = [];
  let state = given ?? freshState();
  const last = night.turns.at(-1);
  const english = night.lang === 'en';
  const done = (next: Next): OpenedLive => ({ next, usage, state });

  // The first call, after Looks right: the inventory.
  if (last === undefined) {
    const inv = await inventory(ask, night, usage);
    state = { ...state, images: inv?.images ?? null, shape: inv?.shape ?? null };
  }

  // The rounds: E reads the last reply and composes the next round, under the program's rules (rounds-live.ts). A
  // Swedish night asks none (Q18: the table's language is English); E failing twice ends them (composition_failed).
  if (english && state.stop === null) {
    const list = [ctx.marks[LIST_MARK] ?? '', ...(ctx.listPlus ?? [])].filter((w) => w !== '').join(', ');
    const result = await composeRound(
      ask,
      { dreams: night.dreams, rounds: roundsOf(night.turns), images: state.images, returning: night.returning ?? [] },
      { ...ctx, list, rules: ctx.rulesOf('E') },
      usage,
    );
    if (result.judged !== null) {
      const images = state.images === null ? null : unique([...state.images, ...result.judged.newImages]);
      state = { ...state, judged: [...state.judged, result.judged], images };
    }
    if (result.failed) state = { ...state, stop: 'composition_failed' };
    if (result.round !== null) {
      return done({
        kind: 'round',
        questions: result.round.questions.map((q) => ({ kind: q.kind, question: q.question })),
        acknowledgement: result.round.acknowledgement,
      });
    }
  }

  // The rounds are over: the readings, standing in front of the image chosen (the painting's too).
  state = { ...state, chosen: chosenImage(state.images ?? [], state.judged, night.seed) };
  return done({ kind: 'readings' });
}

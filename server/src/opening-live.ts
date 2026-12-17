// The opening composed at run time (head's message 48 item 4; the plan's Tasks 8 and 9; The Opening Draft 8; head's
// messages 65 and 66): what Draft 2's entries A to I do for the mirror and the opening's turns, in the order the
// table's `runs` say, each with its check. The mirror's six composed lines (D, D-check) come with the mirror; a line
// that fails is null, and the phone shows its register stand-in. The opening's turns: the inventory (C, C-check) at
// the first call after Looks right; then up to three rounds of three questions (E, E-check: rounds-live.ts), whose
// replies E reads in the same call that composes the next round; then the markers (G, G-check), the chain's image
// (Lens Practice §3.3) and the bridge (I, I-check), which is never run where a round asked a question of the kind
// "bridge". The server keeps nothing between calls: what the next call needs travels as the opening's `state`, which
// the phone keeps in the night and sends back (the plan's question 11), and which no later night reads. Every word a
// model composed reaches the phone only where it passed its check; nothing is logged but codes and numbers (R3).
import type { Call } from './models.ts';
import {
  type Asker,
  filled,
  filledIn,
  holdsListWord,
  isRecord,
  keysOf,
  occursIn,
  once,
  passOf,
  run,
  seeded,
} from './orchestrate.ts';
import type { Lang } from './reading.ts';
import type { Returning } from './returning.ts';
import { composeRound, type RoundsContext } from './rounds-live.ts';
import { safeLog } from './safe-log.ts';
import { askedBridge, type Next, roundsOf, type Turn } from './turns.ts';

// ---------------------------------------------------------------- the lines

/** The six lines D composes (its OUTPUT's keys), in its order. */
export const LINE_KEYS = ['W1', 'W3', 'W4', 'MP21', 'MP22', 'W17'] as const;
export type LineKey = (typeof LINE_KEYS)[number];
export type Lines = Readonly<Record<LineKey, string | null>>;

/** No composed line: each place shows its register stand-in. */
export const NO_LINES: Lines = Object.freeze({ W1: null, W3: null, W4: null, MP21: null, MP22: null, W17: null });

/** The rules D-check is given for each line: the marks D's own file fills for it (steps.json, D-check's tail). */
export const LINE_RULES: Readonly<Record<LineKey, readonly string[]>> = Object.freeze({
  W1: ['W1 Must', 'W1 Never', 'D8 item 1 Must', 'D8 item 1 Fails if'],
  W3: ['W3 Must', 'W3 Never', 'D8 item 3 Must', 'D8 item 3 Fails if'],
  W4: ['W4 Must', 'W4 Never', 'D8 item 4 Must', 'D8 item 4 Fails if'],
  MP21: ['MP·21 Must', 'MP·21 Never', 'Close item 8 Must', 'Close item 8 Fails if'],
  MP22: ['MP·22 Must', 'MP·22 Never', 'Close item 9 Must', 'Close item 9 Fails if'],
  W17: ['W17 Must', 'W17 Never', 'Close item 7 Must', 'Close item 7 Fails if'],
});

/** A line's job as D's own file states it: its line's words after the dash, up to its first mark. */
export function jobOf(dFile: string, key: LineKey): string {
  const line = dFile.split('\n').find((l) => l.startsWith(` ${key} — `));
  const job = line?.slice(key.length + 4).split('⟨')[0]?.trim();
  if (job === undefined || job === '') throw new Error('no-job');
  return job;
}

/** What the lines need besides the asker: the marks' texts and D's own file. */
export interface LinesContext {
  readonly marks: Readonly<Record<string, string>>;
  readonly dFile: string;
}

/**
 * The six lines for a night in [lang] (D, beside A; D-check after it): each
 * line as composed where it passed D-check and holds no list word, else null
 * (its register stand-in). The table's language is English: a Swedish night
 * gets no composed line (the plan's question 18).
 */
export async function composeLines(ask: Asker, lang: Lang, ctx: LinesContext): Promise<{ lines: Lines; usage: Call[] }> {
  if (lang !== 'en') return { lines: NO_LINES, usage: [] };
  const usage: Call[] = [];
  const d = await once(ask, 'D', JSON.stringify({ language: lang }));
  usage.push(...d.calls);
  const list = ctx.marks['TECH·3 English'] ?? '';
  const made = d.answer;
  if (made === null || keysOf(made) !== [...LINE_KEYS].sort().join()) return { lines: NO_LINES, usage };
  const composed = Object.fromEntries(
    LINE_KEYS.map((k) => {
      const line = made[k];
      return [k, filled(line) && !holdsListWord(line, list) ? line : null];
    }),
  ) as Record<LineKey, string | null>;
  const shown = LINE_KEYS.filter((k) => composed[k] !== null);
  if (shown.length === 0) return { lines: NO_LINES, usage };
  const words = {
    ...Object.fromEntries(
      shown.map((k) => [k, { line: composed[k], job: jobOf(ctx.dFile, k), rules: LINE_RULES[k].map((m) => ctx.marks[m] ?? '') }]),
    ),
    W1_tonight: composed.W1,
  };
  const check = await once(ask, 'D-check', JSON.stringify(words));
  usage.push(...check.calls);
  const verdict = check.answer;
  const lines = Object.fromEntries(
    LINE_KEYS.map((k) => {
      const v = verdict?.[k];
      return [k, composed[k] !== null && isRecord(v) && passOf(v) === true ? composed[k] : null];
    }),
  ) as Record<LineKey, string | null>;
  return { lines: Object.freeze(lines), usage };
}

// ---------------------------------------------------------------- the state

/** An image of the night: the dreamer's words for it and its dream, from 1. */
export interface Image {
  readonly word: string;
  readonly dream: number;
}

export const SHAPES = ['fragment', 'events_without_texture', 'already_interpreted', 'full'] as const;
export type Shape = (typeof SHAPES)[number];
export const MARKERS = ['a', 'b', 'c1', 'c2', 'd'] as const;
export type MarkerKind = (typeof MARKERS)[number];
export const STOPS = ['composition_failed'] as const;
export type Stop = (typeof STOPS)[number];

/** A marker G placed and G-check left standing, with the dreamer's words that show it. */
export interface Marker {
  readonly dream: number;
  readonly word: string;
  readonly marker: MarkerKind;
  readonly evidence: string;
}

/** E's reading of the reply to one round (E's `previous`). */
export interface Judged {
  readonly newImages: readonly Image[];
  readonly association: boolean;
  readonly associationImage: string | null;
  readonly asked: string | null;
  readonly thanked: boolean;
  /** E says the reply brought something new: of the dream, or of what it is to the dreamer. */
  readonly brought: boolean;
  /** The span that answered a question of the kind "asking", where one was asked and answered. */
  readonly asking: string | null;
}

/**
 * What the opening carries between calls (the plan's question 11): the inventory (null: "inventory unknown") and the
 * shape, the anchor words of each round's questions, E's judgement of each reply, why the rounds stopped, the markers
 * (null: not yet; 'failed': G failed twice), the image chosen.
 */
export interface State {
  readonly images: readonly Image[] | null;
  readonly shape: Shape | null;
  /** For each round asked, the anchor words of its questions, in order. */
  readonly anchors: readonly (readonly string[])[];
  readonly judged: readonly Judged[];
  readonly stop: Stop | null;
  readonly markers: readonly Marker[] | 'failed' | null;
  readonly chosen: Image | null;
}

/** The most the opening's state may hold, in characters of JSON: what the phone keeps and sends back (D186, question 9). */
export const STATE_LIMIT = 65536;

/** [state] within its bound: past it the markers are dropped, and the reading places them again. */
const bounded = (state: State): State =>
  JSON.stringify(state).length <= STATE_LIMIT || !Array.isArray(state.markers) ? state : { ...state, markers: null };

const STATE_KEYS = ['anchors', 'chosen', 'images', 'judged', 'markers', 'shape', 'stop'].join();
const strings = (x: unknown): x is string[] => Array.isArray(x) && x.every((s) => typeof s === 'string');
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
const markerOf = (x: unknown): Marker | null =>
  isRecord(x) &&
  keysOf(x) === 'dream,evidence,marker,word' &&
  whole(x['dream'], 1) &&
  filled(x['word']) &&
  filled(x['evidence']) &&
  (MARKERS as readonly unknown[]).includes(x['marker'])
    ? { dream: x['dream'] as number, word: x['word'], marker: x['marker'] as MarkerKind, evidence: x['evidence'] }
    : null;
const judgedOf = (x: unknown): Judged | null => {
  if (!isRecord(x) || keysOf(x) !== 'asked,asking,association,associationImage,brought,newImages,thanked') return null;
  const newImages = imagesOf(x['newImages']);
  const { association, associationImage, asked, asking, brought, thanked } = x;
  if (newImages === null || typeof association !== 'boolean' || typeof thanked !== 'boolean' || typeof brought !== 'boolean') return null;
  if (associationImage !== null && !filled(associationImage)) return null;
  if (asked !== null && !filled(asked)) return null;
  if (asking !== null && !filled(asking)) return null;
  return { newImages, association, associationImage, asked, thanked, brought, asking };
};

/** [x] as the opening's state, checked whole, or undefined; the phone sends it back as it was given. */
export function stateOf(x: unknown): State | undefined {
  if (!isRecord(x) || keysOf(x) !== STATE_KEYS || JSON.stringify(x).length > STATE_LIMIT) return undefined;
  const { images, shape, anchors, judged, stop, markers, chosen } = x;
  if (!Array.isArray(anchors) || !anchors.every(strings)) return undefined;
  const imgs = images === null ? null : imagesOf(images);
  if (images !== null && imgs === null) return undefined;
  if (shape !== null && !(SHAPES as readonly unknown[]).includes(shape)) return undefined;
  if (stop !== null && !(STOPS as readonly unknown[]).includes(stop)) return undefined;
  if (!Array.isArray(judged)) return undefined;
  const js = judged.map(judgedOf);
  if (js.some((j) => j === null)) return undefined;
  let ms: Marker[] | 'failed' | null = null;
  if (markers === 'failed') ms = 'failed';
  else if (markers !== null) {
    if (!Array.isArray(markers)) return undefined;
    const list = markers.map(markerOf);
    if (list.some((m) => m === null)) return undefined;
    ms = list as Marker[];
  }
  const ch = chosen === null ? null : imageOf(chosen);
  if (chosen !== null && ch === null) return undefined;
  return {
    images: imgs,
    shape: shape as Shape | null,
    anchors: anchors as string[][],
    judged: js as Judged[],
    stop: stop as Stop | null,
    markers: ms,
    chosen: ch,
  };
}

/** A night's first state. */
export const freshState = (): State => ({
  images: null,
  shape: null,
  anchors: [],
  judged: [],
  stop: null,
  markers: null,
  chosen: null,
});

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
const mentions = (text: string, word: string): boolean =>
  ` ${lower(text).replace(/[^\p{L}\p{N}'’]+/gu, ' ')} `.includes(` ${lower(word).replace(/[^\p{L}\p{N}'’]+/gu, ' ')} `);

/** The questions of one answered round as the markers' and the bridge's tails give them, with the round's one answer. */
const answersOf = (turns: readonly Turn[], anchors: readonly (readonly string[])[]) =>
  roundsOf(turns).map((r, i) => ({
    questions: r.questions.map((q) => ({ n: q.n, kind: q.kind, question: q.question })),
    anchors: anchors[i] ?? [],
    answer: r.answer,
  }));

/**
 * Returns (The Opening, "Returns, for every image"; Lens Practice §1 item 9): an image the dreamer raised in a
 * round's reply that none of the round's questions asked about, named or anchored on. Presence only.
 */
export function returned(images: readonly Image[], turns: readonly Turn[], anchors: readonly (readonly string[])[]): Image[] {
  const rounds = roundsOf(turns);
  return images.filter((img) =>
    rounds.some(
      (r, i) =>
        mentions(r.answer, img.word) &&
        !r.questions.some((q) => mentions(q.question, img.word)) &&
        !(anchors[i] ?? []).some((a) => lower(a) === lower(img.word)),
    ),
  );
}

const same = (a: Image, b: Image): boolean => a.dream === b.dream && lower(a.word) === lower(b.word);
const unique = (list: readonly Image[]): Image[] => list.filter((x, i) => list.findIndex((y) => same(x, y)) === i);

/** The images left unresolved by the markers, one per image. */
export const unresolved = (markers: readonly Marker[]): Image[] => unique(markers.map((m) => ({ word: m.word, dream: m.dream })));

/**
 * The chain (Lens Practice §3.3), as an order: the candidates (every
 * unresolved image, every image in the stood-out set, every image with a
 * return), narrowed by pointed, then came back, then the night's seed; the
 * first is the image chosen, the rest follow in the order the chain gives
 * with each chosen one removed (the spill's order).
 */
export function chainOrder(
  markers: readonly Marker[],
  pointed: readonly Image[],
  back: readonly Image[],
  seed: number,
): Image[] {
  let left = unique([...unresolved(markers), ...pointed, ...back]);
  const out: Image[] = [];
  while (left.length > 0) {
    let set = left;
    const p = set.filter((c) => pointed.some((x) => same(c, x)));
    if (p.length > 0) set = p;
    const r = set.filter((c) => back.some((x) => same(c, x)));
    if (r.length > 0) set = r;
    const pick = set.length === 1 ? (set[0] as Image) : (seeded(set, seed + out.length)[0] as Image);
    out.push(pick);
    left = left.filter((c) => !same(c, pick));
  }
  return out;
}

/**
 * Whether the asking is present (The Opening, "The asking"): a reply span that answered a question of the kind
 * "asking", or a question the dreamer put about the dream. An answer the filed list of "none" words holds is no
 * asking (head's message 52, question 30); [nothing] is empty until that list is filed, and the depth score never
 * passes it.
 */
export function askingPresent(state: State, nothing: readonly string[] = []): boolean {
  if (state.judged.some((j) => j.asking !== null && !isNone(j.asking, nothing))) return true;
  return state.judged.some((j) => j.asked !== null);
}

/** Whether [answer] is one of the "none" words: the same words, case aside, bare of the marks around them. */
const isNone = (answer: string, nothing: readonly string[]): boolean => {
  const bare = (s: string): string => s.trim().replace(/^[\p{P}\s]+|[\p{P}\s]+$/gu, '').toLowerCase();
  return nothing.some((w) => bare(w) === bare(answer));
};

/** The depth score (The Opening, "The depth score"): min(5, 1 + unresolved images + asking). */
export function depthScore(state: State, nothing: readonly string[] = []): number {
  const images = state.markers === null || state.markers === 'failed' ? 0 : unresolved(state.markers).length;
  return Math.min(5, 1 + images + (askingPresent(state, nothing) ? 1 : 0));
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

/** G and G-check: the markers standing, composed again once where G or its check gives nothing readable; else 'failed'. */
export async function placeMarkers(ask: Asker, night: Night, state: State, usage: Call[]): Promise<Marker[] | 'failed'> {
  const sources = [...night.dreams, ...roundsOf(night.turns).map((r) => r.answer)];
  const words = JSON.stringify({
    account: numbered(night.dreams),
    inventory: state.images ?? [],
    answers: answersOf(night.turns, state.anchors),
    stood_out: null,
    associations: state.judged.filter((j) => j.association).map((j) => j.associationImage),
  });
  for (let attempt = 0; attempt < 2; attempt++) {
    const g = await once(ask, 'G', words);
    usage.push(...g.calls);
    const dreams = g.answer !== null && keysOf(g.answer) === 'dreams' ? g.answer['dreams'] : null;
    if (!Array.isArray(dreams)) continue;
    const placed: Marker[] = [];
    let shaped = true;
    // What G gave and what became of it, as numbers (R3): the images it named,
    // the markers on those in the inventory, and those dropped for the
    // inventory, the shape or the evidence.
    const seen = { images: 0, offered: 0, outOfInventory: 0, badMarker: 0, notTheirs: 0 };
    for (const d of dreams) {
      if (!isRecord(d) || keysOf(d) !== 'dream,images' || !whole(d['dream'], 1) || !Array.isArray(d['images'])) {
        shaped = false;
        break;
      }
      for (const img of d['images'] as unknown[]) {
        if (!isRecord(img) || keysOf(img) !== 'markers,word' || !filled(img['word']) || !Array.isArray(img['markers'])) {
          shaped = false;
          break;
        }
        seen.images++;
        // Where the inventory is known, a marker stands only on an image in it.
        const there = (i: Image): boolean => i.dream === d['dream'] && lower(i.word) === lower(img['word'] as string);
        if (state.images !== null && !state.images.some(there)) {
          seen.outOfInventory++;
          continue;
        }
        for (const m of img['markers'] as unknown[]) {
          seen.offered++;
          const marker = markerOf(isRecord(m) ? { ...m, dream: d['dream'], word: img['word'] } : null);
          // Closed: evidence that is not the dreamer's own words is not a marker.
          if (marker === null) seen.badMarker++;
          else if (!sources.some((s) => occursIn(marker.evidence, s))) seen.notTheirs++;
          else placed.push(marker);
        }
      }
    }
    safeLog('markersPlaced', [attempt, shaped ? 1 : 0, seen.images, seen.offered, placed.length, seen.outOfInventory, seen.badMarker, seen.notTheirs]);
    if (!shaped) continue;
    if (placed.length === 0) return [];
    const check = await once(ask, 'G-check', JSON.stringify({ markers: placed }));
    usage.push(...check.calls);
    const fails = check.answer !== null && keysOf(check.answer) === 'fail' && Array.isArray(check.answer['fail']) ? check.answer['fail'] : null;
    if (fails === null) continue;
    const failing = (m: Marker): boolean =>
      fails.some((f: unknown) => isRecord(f) && f['dream'] === m.dream && f['word'] === m.word && f['marker'] === m.marker);
    return placed.filter((m) => !failing(m));
  }
  return 'failed';
}

/** I and I-check for the chosen image: W5, held back, or the stand-in with the word (null). */
async function bridge(
  ask: Asker,
  night: Night,
  chosen: Image,
  state: State,
  ctx: OpeningContext,
  usage: Call[],
): Promise<{ held: true } | { line: string | null }> {
  // The dreamer's sentences about the image: the account's, and the reply to a round that anchored a question on it.
  const sentences = [
    ...night.dreams.flatMap((d) => d.split(/(?<=[.!?])\s+/)).filter((s) => mentions(s, chosen.word)),
    ...roundsOf(night.turns)
      .filter((_r, i) => (state.anchors[i] ?? []).some((a) => lower(a) === lower(chosen.word)))
      .map((r) => r.answer),
  ];
  const others = (state.images ?? []).filter((i) => !same(i, chosen)).map((i) => i.word);
  // An image whose words the chosen one holds (the same word in another dream, or a part of its phrase) is no echo of it.
  const echoes = others.filter((o) => !mentions(chosen.word, o));
  const list = ctx.marks['TECH·3 English'] ?? '';
  // I's file names the other images of the night: the inventory's, one to a line, as C gave them (D186).
  const fills = { other_images: others.join('\n') };
  const i = await once(ask, 'I', JSON.stringify({ image: chosen.word, sentences, other_images: others }), { fills });
  usage.push(...i.calls);
  const a = i.answer;
  if (a !== null && keysOf(a) === 'held_back' && a['held_back'] === true) return { held: true };
  const line = a !== null && keysOf(a) === 'W5' && filled(a['W5']) ? a['W5'] : null;
  const fits =
    line !== null &&
    line.includes(chosen.word) &&
    (line.match(/\?/g) ?? []).length === 1 &&
    !holdsListWord(line, list) &&
    !echoes.some((o) => mentions(line, o));
  if (line === null || !fits) return { line: null };
  const check = await once(ask, 'I-check', JSON.stringify({ line, image: chosen.word, sentences, rules: filledIn(ctx.rulesOf('I'), fills) }));
  usage.push(...check.calls);
  const v = check.answer;
  if (v !== null && v['should_hold'] === true) return { held: true };
  return { line: v !== null && passOf(v) === true ? line : null };
}

// ---------------------------------------------------------------- the turns

/** The next turn, the calls that chose it, the state to keep. */
export interface OpenedLive {
  readonly next: Next;
  readonly usage: readonly Call[];
  readonly state: State;
}

const turn = (kind: Next['kind'], line: string | null = null, image: string | null = null): Next => ({ kind, line, image });

/** The rounds' context: the lists, the labels, the floor and the rules the rounds are composed and checked under. */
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
  const done = (next: Next): OpenedLive => ({ next, usage, state: bounded(state) });

  // The bridge is answered: the readings.
  if (last?.kind === 'bridge') return done(turn('readings'));

  // The first call, after Looks right: the inventory.
  if (last === undefined) {
    const inv = await inventory(ask, night, usage);
    state = { ...state, images: inv?.images ?? null, shape: inv?.shape ?? null };
  }

  // The rounds: E reads the last reply and composes the next round, under the program's rules (rounds-live.ts). A
  // Swedish night asks none (Q18: the table's language is English); E failing twice ends them (composition_failed).
  if (english && state.stop === null) {
    const list = ctx.marks['TECH·3 English'] ?? '';
    const result = await composeRound(
      ask,
      { dreams: night.dreams, rounds: roundsOf(night.turns), images: state.images, shape: state.shape, returning: night.returning ?? [] },
      { ...ctx, list, rules: ctx.rulesOf('E') },
      usage,
    );
    if (result.judged !== null) {
      const images = state.images === null ? null : unique([...state.images, ...result.judged.newImages]);
      state = { ...state, judged: [...state.judged, result.judged], images };
    }
    if (result.failed) state = { ...state, stop: 'composition_failed' };
    if (result.round !== null) {
      state = { ...state, anchors: [...state.anchors, result.round.questions.map((q) => q.anchor.word)] };
      return done({
        kind: 'round',
        line: null,
        image: null,
        questions: result.round.questions.map((q) => ({ kind: q.kind, question: q.question })),
        acknowledgement: result.round.acknowledgement,
      });
    }
  }

  // The rounds are over: the markers, the chain's image, and the bridge (never where a round asked one).
  const markers = await placeMarkers(ask, night, state, usage);
  state = { ...state, markers };
  const order = chainOrder(markers === 'failed' ? [] : markers, [], returned(state.images ?? [], night.turns, state.anchors), night.seed);
  const chosen = order[0] ?? (state.images?.length === 1 ? (state.images[0] as Image) : null);
  state = { ...state, chosen };
  // No image: no bridge (The Opening, "The bridge").
  if (chosen === null || askedBridge(night.turns)) return done(turn('readings'));
  if (!english) return done(turn('bridge', null, chosen.word));
  const b = await bridge(ask, night, chosen, state, ctx, usage);
  if ('held' in b) return done(turn('readings'));
  return done(turn('bridge', b.line, chosen.word));
}

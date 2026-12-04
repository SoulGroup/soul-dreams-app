// The opening composed at run time (head's message 48 item 4; the plan's
// Tasks 8 and 9; The Opening Draft 8): what Draft 2's entries A to I do for
// the mirror and the opening's turns, in the order the table's `runs` say,
// each with its check. The mirror's six composed lines (D, D-check) come
// with the mirror; a line that fails is null, and the phone shows its
// register stand-in. The opening's turns: the inventory (C, C-check) at the
// first call after Looks right; what stood out; each question (E, E-check)
// under The Opening's two brakes; the stance; the asking; the answers'
// judgement (F); the markers (G, G-check), the chain's image (Lens Practice
// §3.3) and the bridge (I, I-check). The server keeps nothing between calls:
// what the next call needs travels as the opening's `state`, which the phone
// keeps in the night and sends back (the plan's question 11), and which no
// later night reads. Every word a model composed reaches the phone only
// where it passed its check; nothing is logged but codes and numbers (R3).
import type { Call } from './models.ts';
import {
  type Asker,
  type Check,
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
import { safeLog } from './safe-log.ts';
import type { Next, Turn } from './turns.ts';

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
export const STOPS = ['no_yield', 'composition_failed'] as const;
export type Stop = (typeof STOPS)[number];

/** A marker G placed and G-check left standing, with the dreamer's words that show it. */
export interface Marker {
  readonly dream: number;
  readonly word: string;
  readonly marker: MarkerKind;
  readonly evidence: string;
}

/** E's judgement of one answer to a question. */
export interface Judged {
  readonly newImages: readonly Image[];
  readonly association: boolean;
  readonly associationImage: string | null;
  readonly asked: string | null;
  readonly thanked: boolean;
}

/** F's judgement of the stood-out and stance answers, or 'unjudged' where it failed. */
export interface FJudged {
  readonly asked: readonly string[];
  readonly thanked: boolean;
}

/**
 * What the opening carries between calls (the plan's question 11): the
 * inventory (null: "inventory unknown") and the shape, whether the
 * night held one image at the mirror, each question's anchor, E's judgement
 * of each answer, why the questions stopped, F's judgement, the markers
 * (null: not yet; 'failed': G failed twice), the image chosen.
 */
export interface State {
  readonly images: readonly Image[] | null;
  readonly shape: Shape | null;
  readonly oneImage: boolean;
  readonly anchors: readonly string[];
  readonly judged: readonly Judged[];
  readonly stop: Stop | null;
  readonly f: FJudged | 'unjudged' | null;
  readonly markers: readonly Marker[] | 'failed' | null;
  readonly chosen: Image | null;
}

/** The most the opening's state may hold, in characters of JSON: what the phone keeps and sends back (D186, question 9). */
export const STATE_LIMIT = 65536;

/** [state] within its bound: past it the markers are dropped, and the reading places them again. */
const bounded = (state: State): State =>
  JSON.stringify(state).length <= STATE_LIMIT || !Array.isArray(state.markers) ? state : { ...state, markers: null };

const STATE_KEYS = ['anchors', 'chosen', 'f', 'images', 'judged', 'markers', 'oneImage', 'shape', 'stop'].join();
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
  if (!isRecord(x) || keysOf(x) !== 'asked,association,associationImage,newImages,thanked') return null;
  const newImages = imagesOf(x['newImages']);
  const { association, associationImage, asked, thanked } = x;
  if (newImages === null || typeof association !== 'boolean' || typeof thanked !== 'boolean') return null;
  if (associationImage !== null && !filled(associationImage)) return null;
  if (asked !== null && !filled(asked)) return null;
  return { newImages, association, associationImage, asked, thanked };
};

/** [x] as the opening's state, checked whole, or undefined; the phone sends it back as it was given. */
export function stateOf(x: unknown): State | undefined {
  if (!isRecord(x) || keysOf(x) !== STATE_KEYS || JSON.stringify(x).length > STATE_LIMIT) return undefined;
  const { images, shape, oneImage, anchors, judged, stop, f, markers, chosen } = x;
  if (typeof oneImage !== 'boolean' || !strings(anchors)) return undefined;
  const imgs = images === null ? null : imagesOf(images);
  if (images !== null && imgs === null) return undefined;
  if (shape !== null && !(SHAPES as readonly unknown[]).includes(shape)) return undefined;
  if (stop !== null && !(STOPS as readonly unknown[]).includes(stop)) return undefined;
  if (!Array.isArray(judged)) return undefined;
  const js = judged.map(judgedOf);
  if (js.some((j) => j === null)) return undefined;
  let fj: FJudged | 'unjudged' | null = null;
  if (f === 'unjudged') fj = 'unjudged';
  else if (f !== null) {
    if (!isRecord(f) || keysOf(f) !== 'asked,thanked' || !strings(f['asked']) || typeof f['thanked'] !== 'boolean') return undefined;
    fj = { asked: f['asked'], thanked: f['thanked'] };
  }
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
    oneImage,
    anchors,
    judged: js as Judged[],
    stop: stop as Stop | null,
    f: fj,
    markers: ms,
    chosen: ch,
  };
}

/** A night's first state. */
export const freshState = (): State => ({
  images: null,
  shape: null,
  oneImage: false,
  anchors: [],
  judged: [],
  stop: null,
  f: null,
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
}

/** Whether [x] is a night's seed: a whole number of 32 bits. */
export const isSeed = (x: unknown): x is number => Number.isInteger(x) && (x as number) >= 0 && (x as number) < 2 ** 32;

const numbered = (dreams: readonly string[]) => dreams.map((text, i) => ({ dream: i + 1, text }));
const inDreams = (span: string, dreams: readonly string[]): boolean => dreams.some((d) => occursIn(span, d));
const inDream = (span: string, dreams: readonly string[], n: number): boolean => occursIn(span, dreams[n - 1] ?? '');
const lower = (s: string): string => s.toLowerCase();
const mentions = (text: string, word: string): boolean =>
  ` ${lower(text).replace(/[^\p{L}\p{N}'’]+/gu, ' ')} `.includes(` ${lower(word).replace(/[^\p{L}\p{N}'’]+/gu, ' ')} `);

/** The question turns, each with its answer. */
const questions = (turns: readonly Turn[]): readonly Turn[] => turns.filter((t) => t.kind === 'question');
const answerOf = (turns: readonly Turn[], kind: Turn['kind']): string | null => turns.find((t) => t.kind === kind)?.answer ?? null;

/**
 * The stood-out set (Lens Practice §1 item 3): the images of the inventory
 * the stood-out answer names in their own words. Never a ranking.
 */
export function stoodOutSet(images: readonly Image[], turns: readonly Turn[]): Image[] {
  const answer = answerOf(turns, 'stoodOut');
  return answer === null ? [] : images.filter((i) => mentions(answer, i.word));
}

/**
 * Returns (The Opening, "Returns, for every image"; Lens Practice §1 item
 * 9): an image the dreamer raised in an answer to a question that neither
 * asked about it nor named it. Presence only.
 */
export function returned(images: readonly Image[], turns: readonly Turn[], anchors: readonly string[]): Image[] {
  const qs = questions(turns);
  return images.filter((img) =>
    qs.some((q, i) => mentions(q.answer, img.word) && !mentions(q.line ?? '', img.word) && lower(anchors[i] ?? '') !== lower(img.word)),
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
 * Whether the asking is present (The Opening, "The asking"): an asking
 * answer, or a question the dreamer put about the dream. An answer the
 * filed list of "none" words holds is no asking (head's message 52,
 * question 30); [nothing] is empty until that list is filed, and the depth
 * score never passes it.
 */
export function askingPresent(turns: readonly Turn[], state: State, nothing: readonly string[] = []): boolean {
  const said = answerOf(turns, 'asking');
  if (said !== null && !isNone(said, nothing)) return true;
  if (state.judged.some((j) => j.asked !== null)) return true;
  return state.f !== null && state.f !== 'unjudged' && state.f.asked.length > 0;
}

/** Whether [answer] is one of the "none" words: the same words, case aside, bare of the marks around them. */
const isNone = (answer: string, nothing: readonly string[]): boolean => {
  const bare = (s: string): string => s.trim().replace(/^[\p{P}\s]+|[\p{P}\s]+$/gu, '').toLowerCase();
  return nothing.some((w) => bare(w) === bare(answer));
};

/** The depth score (The Opening, "The depth score"): min(5, 1 + unresolved images + asking). */
export function depthScore(turns: readonly Turn[], state: State, nothing: readonly string[] = []): number {
  const images = state.markers === null || state.markers === 'failed' ? 0 : unresolved(state.markers).length;
  return Math.min(5, 1 + images + (askingPresent(turns, state, nothing) ? 1 : 0));
}

// ---------------------------------------------------------------- the steps

/** What the opening needs besides the asker: the marks' texts, the composing files (the checks' rules). */
export interface OpeningContext {
  readonly marks: Readonly<Record<string, string>>;
  /** An entry's system prompt as built, for a check whose tail holds "rules". */
  readonly rulesOf: (id: string) => string;
}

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

const KINDS = ['frame', 'seam', 'feeling_in_dream', 'association'] as const;

interface Composed {
  readonly judged: Judged | null;
  readonly kind: string;
  readonly anchor: string;
  readonly question: string;
}

/** Whether a judged answer brought nothing: no new image, no new association. */
const dry = (j: Judged): boolean => j.newImages.length === 0 && !j.association;

/** Where an anchor's words came from, for E-check: the account, or an answer and the question it answered. */
function sourceOf(anchor: string, night: Night): { from: string; question?: string } {
  if (inDreams(anchor, night.dreams)) return { from: 'account' };
  const q = questions(night.turns).find((t) => occursIn(anchor, t.answer));
  if (q !== undefined) return { from: 'answer', question: q.line ?? '' };
  return { from: 'stood_out' };
}

/**
 * E and E-check: the judgement of the last answer and the next question,
 * composed again once; null where it failed. Where the judgement ends the
 * questions (a second answer in a row that brought nothing), the question is
 * never asked, so it is not checked.
 */
async function question(ask: Asker, night: Night, state: State, ctx: OpeningContext, usage: Call[]): Promise<Composed | null> {
  const qs = questions(night.turns);
  const last = night.turns.at(-1)?.kind === 'question' ? (qs.at(-1) ?? null) : null;
  const stood = answerOf(night.turns, 'stoodOut');
  const list = ctx.marks['TECH·3 English'] ?? '';
  const words = {
    account: numbered(night.dreams),
    answers: qs.map((q, i) => ({ question: q.line, anchor: state.anchors[i] ?? null, answer: q.answer })),
    inventory: state.images ?? [],
    shape: state.shape,
    stood_out: { status: stood === null ? 'not asked' : 'answered', text: stood, images: stoodOutSet(state.images ?? [], night.turns) },
    earlier_turns: night.turns.map((t) => ({ kind: t.kind, line: t.line, answer: t.answer })),
    last_answer: last?.answer ?? null,
  };
  // Where the inventory is known, an anchor is one of its images or a new one
  // this answer brought (E's OUTPUT); where it is not, any words the dreamer said tonight.
  const known = (word: string, brought: readonly Image[]): boolean =>
    state.images === null
      ? inDreams(word, night.dreams) || qs.some((q) => occursIn(word, q.answer)) || (stood !== null && occursIn(word, stood))
      : [...state.images, ...brought].some((i) => lower(i.word) === lower(word));
  // E's judgement of the last answer: null where there was none to judge, undefined where it is not readable.
  const judgement = (a: Record<string, unknown>): Judged | null | undefined => {
    const p = a['previous'];
    if (last === null) return p === null ? null : undefined;
    if (!isRecord(p) || keysOf(p) !== 'asked_about_dream,asked_what_app_is,association_image,new_association,new_images,thanked') return undefined;
    const newImages = imagesOf(p['new_images']);
    const { new_association: association, association_image: image, asked_about_dream: asked, thanked } = p;
    if (newImages === null || !newImages.every((i) => occursIn(i.word, last.answer))) return undefined;
    if (typeof association !== 'boolean' || typeof thanked !== 'boolean' || typeof p['asked_what_app_is'] !== 'boolean') return undefined;
    if (image !== null && !filled(image)) return undefined;
    if (asked !== null && (!filled(asked) || !occursIn(asked, last.answer))) return undefined;
    return { newImages, association, associationImage: image, asked, thanked };
  };
  const parse = (a: Record<string, unknown>): Composed | null => {
      if (keysOf(a) !== 'next,previous') return null;
      const judged = judgement(a);
      if (judged === undefined) return null;
      const next = a['next'];
      if (!isRecord(next) || keysOf(next) !== 'anchor,kind,question') return null;
      const { kind, anchor, question: q } = next;
      if (!(KINDS as readonly unknown[]).includes(kind) || !filled(anchor) || !filled(q)) return null;
      if ((q.match(/\?/g) ?? []).length !== 1 || holdsListWord(q, list) || !known(anchor, judged?.newImages ?? [])) return null;
      if (qs.some((t) => (t.line ?? '').trim() === q.trim())) return null;
      return { judged, kind: kind as string, anchor, question: q };
    };
  const check: Check<Composed> = {
      id: 'E-check',
      words: (c: Composed) =>
        JSON.stringify({
          question: c.question,
          kind: c.kind,
          anchor: c.anchor,
          source: sourceOf(c.anchor, night),
          previous: last === null ? null : { question: last.line, answer: last.answer },
        }),
      passes: (a: Record<string, unknown>) => passOf(a),
    };
  for (let attempt = 0; attempt < 2; attempt++) {
    const e = await once(ask, 'E', JSON.stringify(words));
    usage.push(...e.calls);
    // A second dry answer in a row ends the questions, whatever E then asks: its next is never used.
    const heard = e.answer !== null && keysOf(e.answer) === 'next,previous' ? judgement(e.answer) : undefined;
    if (heard && dry(heard) && state.judged.length > 0 && dry(state.judged.at(-1) as Judged)) return { judged: heard, kind: '', anchor: '', question: '' };
    const composed = e.answer === null ? null : parse(e.answer);
    if (composed === null) continue;
    const verdict = await once(ask, check.id, check.words(composed));
    usage.push(...verdict.calls);
    if (verdict.answer !== null && check.passes(verdict.answer) === true) return composed;
  }
  return null;
}

/** F on the stood-out and stance answers; 'unjudged' where it failed. */
async function judgeAnswers(ask: Asker, turns: readonly Turn[], usage: Call[]): Promise<FJudged | 'unjudged'> {
  const stood = answerOf(turns, 'stoodOut');
  const stance = answerOf(turns, 'stance');
  const ran = await run(ask, {
    id: 'F',
    words: JSON.stringify({ stood_out: stood, stance }),
    tries: 1,
    parse: (a) => {
      const list = a['answers'];
      if (keysOf(a) !== 'answers' || !Array.isArray(list)) return null;
      const asked: string[] = [];
      let thanked = false;
      for (const x of list) {
        if (!isRecord(x) || keysOf(x) !== 'asked_about_dream,asked_what_app_is,kind,thanked') return null;
        const text = x['kind'] === 'stood_out' ? stood : x['kind'] === 'stance' ? stance : undefined;
        if (text === undefined || text === null) return null;
        const q = x['asked_about_dream'];
        if (q !== null && (!filled(q) || !occursIn(q, text))) return null;
        if (typeof x['thanked'] !== 'boolean' || typeof x['asked_what_app_is'] !== 'boolean') return null;
        if (q !== null) asked.push(q);
        thanked ||= x['thanked'];
      }
      return { asked, thanked };
    },
  });
  usage.push(...ran.calls);
  return ran.value ?? 'unjudged';
}

/** G and G-check: the markers standing, composed again once where G or its check gives nothing readable; else 'failed'. */
export async function placeMarkers(ask: Asker, night: Night, state: State, usage: Call[]): Promise<Marker[] | 'failed'> {
  const qs = questions(night.turns);
  const stood = answerOf(night.turns, 'stoodOut');
  const sources = [...night.dreams, ...qs.map((q) => q.answer)];
  const words = JSON.stringify({
    account: numbered(night.dreams),
    inventory: state.images ?? [],
    answers: qs.map((q, i) => ({ question: q.line, anchor: state.anchors[i] ?? null, answer: q.answer })),
    stood_out: stood,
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
          // Closed: evidence that is not the dreamer's own words is not a marker
          // (c1 alone may stand on the stood-out answer).
          const words = marker?.marker === 'c1' && stood !== null ? [...sources, stood] : sources;
          if (marker === null) seen.badMarker++;
          else if (!words.some((s) => occursIn(marker.evidence, s))) seen.notTheirs++;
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
  const qs = questions(night.turns);
  const sentences = [
    ...night.dreams.flatMap((d) => d.split(/(?<=[.!?])\s+/)).filter((s) => mentions(s, chosen.word)),
    ...qs.filter((_q, i) => lower(state.anchors[i] ?? '') === lower(chosen.word)).map((q) => q.answer),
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

/** After the questions: the late stood-out where the night grew past one image (The Opening, "What stood out"), else the stance. */
function afterQuestions(night: Night, state: State): Next {
  const asked = night.turns.some((t) => t.kind === 'stoodOut');
  if (!asked && state.oneImage && (state.images?.length ?? 0) > 1 && questions(night.turns).length > 0) return turn('stoodOut');
  return turn('stance');
}

/** The opening's next turn for [night], run as the table says, from [given] (the phone's state) or a fresh one. */
export async function openLive(ask: Asker, night: Night, given: State | undefined, ctx: OpeningContext): Promise<OpenedLive> {
  const usage: Call[] = [];
  let state = given ?? freshState();
  const last = night.turns.at(-1);
  const english = night.lang === 'en';
  const done = (next: Next): OpenedLive => ({ next, usage, state: bounded(state) });

  // The first call, after Looks right: the inventory, then what stood out
  // unless the night holds one image (The Opening, "Where the night holds
  // one image"; N17: an unknown inventory still asks it).
  if (last === undefined) {
    const inv = await inventory(ask, night, usage);
    const oneImage = inv !== null && (inv.shape === 'fragment' || inv.images.length <= 1);
    state = { ...state, images: inv?.images ?? null, shape: inv?.shape ?? null, oneImage };
    if (!oneImage) return done(turn('stoodOut'));
  }

  // The questions: E judges the last answer and composes the next; two
  // turns in a row without a new image or association end them, and so does
  // E failing twice (composition_failed). A Swedish night asks none (Q18).
  const questioning =
    last === undefined || last.kind === 'question' || (last.kind === 'stoodOut' && !night.turns.some((t) => t.kind === 'question'));
  if (questioning && state.stop === null) {
    if (!english) return done(afterQuestions(night, state));
    const composed = await question(ask, night, state, ctx, usage);
    if (composed === null) {
      state = { ...state, stop: 'composition_failed' };
      return done(afterQuestions(night, state));
    }
    if (composed.judged !== null) {
      const judged = [...state.judged, composed.judged];
      const images = state.images === null ? null : unique([...state.images, ...composed.judged.newImages]);
      state = { ...state, judged, images };
      if (judged.length >= 2 && judged.slice(-2).every(dry)) {
        state = { ...state, stop: 'no_yield' };
        return done(afterQuestions(night, state));
      }
    }
    state = { ...state, anchors: [...state.anchors, composed.anchor] };
    return done(turn('question', composed.question));
  }
  if (last === undefined || last.kind === 'question' || last.kind === 'stoodOut') return done(afterQuestions(night, state));
  if (last.kind === 'stance') {
    state = { ...state, f: await judgeAnswers(ask, night.turns, usage) };
    return done(turn('asking'));
  }
  if (last.kind === 'asking') {
    const markers = await placeMarkers(ask, night, state, usage);
    state = { ...state, markers };
    const order = chainOrder(markers === 'failed' ? [] : markers, stoodOutSet(state.images ?? [], night.turns), returned(state.images ?? [], night.turns, state.anchors), night.seed);
    const chosen = order[0] ?? (state.images?.length === 1 ? (state.images[0] as Image) : null);
    state = { ...state, chosen };
    // No image: no bridge (The Opening, "The bridge").
    if (chosen === null) return done(turn('readings'));
    if (!english) return done(turn('bridge', null, chosen.word));
    const b = await bridge(ask, night, chosen, state, ctx, usage);
    if ('held' in b) return done(turn('readings'));
    return done(turn('bridge', b.line, chosen.word));
  }
  return done(turn('readings'));
}

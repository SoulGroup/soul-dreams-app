// The practice test (founder ruling of 2026-12-22, D212): the same invented nights told two ways, to the same Opus
// model, for the owner to read side by side and not to be scored by any check. Invented nights only (R2); the owner
// runs it (R13); Claude Code never does. It reaches Anthropic through the build's own caller with the key the
// diagnosis reads (Parameter Store, the owner's profile), and nothing else.
//   X: .scratch/original-practice.txt is the one instruction; one continuing conversation: the dream, then what
//      the night's script says, in order, the app's side answered each time by the model.
//   Y: today's instructions, each step composed once and shown as it came: the mirror, the inventory, the rounds,
//      K's ranking, N for the top three, the close (U-read, V, U-read again). No model check is asked (every
//      `-check` step is left out), and the build's own refusals are not made: nothing is read for a rule, an answer
//      is only read for its fields. The one program rule kept is the one that decides whether a round is asked.
// The switch is this file: it imports the server's pieces and never changes them; src/ does not know it, the build
// (tsconfig.build.json) does not carry it, and a test holds both. The run stops when its total cost passes the cap.
// What is written is two files for the owner: compare.md (A and B per night, in a random order) and key.md.
import { randomInt } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { type AnthropicSend, anthropicCaller, anthropicPrices, GEO } from '../src/anthropic.ts';
import type { Effort } from '../src/effort.ts';
import { type Inserts, readInserts, readLens } from '../src/instructions.ts';
import { callModel, type Caller, ModelFailure, type ModelChoice, type ModelName, type Setup, STEPS, type Step } from '../src/models.ts';
import { chosenImage, type Image, type Judged } from '../src/opening-live.ts';
import { mirrorNight, type Split } from '../src/opening.ts';
import { type Asker, filled, filledIn, isRecord, objectIn, seeded } from '../src/orchestrate.ts';
import { ANTHROPIC_KEY_PARAMETER } from '../src/parameter-names.ts';
import type { Ask } from '../src/reading.ts';
import { sectionFive, sectionsThreeFour } from '../src/reading-live.ts';
import { shuffled } from '../src/reflection.ts';
import { isNothing } from '../src/rounds-live.ts';
import { CAP, FITS, type Fit, type ImageRef, NEEDS, type Need, orderByFit, type Ranked } from '../src/selection.ts';
import { safeLog } from '../src/safe-log.ts';
import { readSchemas, type Schemas } from '../src/schemas.ts';
import { liveEntry, readTable, setupsFrom, systemOf, takesInstructions, type TableStep } from '../src/steps-table.ts';
import { MAX_ROUNDS, type QuestionKind, type RoundTurn } from '../src/turns.ts';
import { retrying } from './diagnose.ts';
import { cut, type NightFixture, type Scripted, scriptedOf } from './night.ts';

const INSTRUCTIONS = new URL('../instructions/', import.meta.url);
const OPUS: ModelName = 'claude-opus-5-5';

/** The cost the whole run may not pass, in millionths of a dollar: the owner's three dollars. */
export const CAP_MICRODOLLARS = 3_000_000;
/** The nights the test tells, in this order. */
export const NIGHTS: readonly string[] = ['two-dreams-en', 'framed-opening-en', 'long-dream-en'];
/** X's effort and output room: the two settings its one instruction file does not give (the owner's to change). */
export const X_EFFORT: Effort = 'medium';
export const X_MAX_OUTPUT = 6000;
/** A request waits this long: longer than the server's fifty seconds, which a whole Opus answer may not fit in. */
export const PATIENT_MS = 240_000;

/** The run is stopped: its total cost has passed the cap. */
export class CapReached extends Error {
  constructor() {
    super('cap');
  }
}

/** One side of the talk: what the dreamer said, or what the app answered. */
export interface Turn {
  readonly who: 'dreamer' | 'app';
  readonly text: string;
}

/** What a version of a night cost, and how long it took. */
export interface Lap {
  calls: number;
  cost: number;
  ms: number;
}

/** The run's total, shared by every lap: the cap is checked before every call. */
export class Spend {
  total = 0;
  readonly cap: number;
  constructor(cap: number) {
    this.cap = cap;
  }

  /** A lap whose every call and cost add to this total. */
  lap(): Lap & { add(cost: number): void } {
    const spend = this;
    const lap = {
      calls: 0,
      cost: 0,
      ms: 0,
      add(cost: number): void {
        lap.calls++;
        lap.cost += cost;
        spend.total += cost;
      },
    };
    return lap;
  }

  /** Refuses another call once the total has passed the cap. */
  before(): void {
    if (this.total > this.cap) throw new CapReached();
  }
}
type Metered = ReturnType<Spend['lap']>;

/** Everything a night's two versions need, made once. */
export interface Context {
  readonly spend: Spend;
  readonly send: AnthropicSend;
  readonly key: () => Promise<string>;
  /** The owner's one instruction for X, word for word. */
  readonly xInstruction: string;
  /** The owner's own readiness words, sent after the dream where given (never mine). */
  readonly ready: string | null;
  readonly clock: () => number;
}

const numbered = (dreams: readonly string[]) => dreams.map((text, i) => ({ dream: i + 1, text }));
const isFit = (x: unknown): x is Fit => (FITS as readonly unknown[]).includes(x);
const isNeed = (x: unknown): x is Need => (NEEDS as readonly unknown[]).includes(x);
const imageOf = (x: unknown): ImageRef | null =>
  isRecord(x) && typeof x['word'] === 'string' && x['word'].trim() !== '' && Number.isInteger(x['dream']) ? { word: x['word'], dream: x['dream'] as number } : null;
const same = (a: Image, b: Image): boolean => a.dream === b.dream && a.word.toLowerCase() === b.word.toLowerCase();

// ------------------------------------------------------------------ X

/** The conversation X holds: each of the night's words in order, each answered by the model alone. */
export async function runX(night: NightFixture, script: Scripted, ctx: Context, lap: Metered): Promise<Turn[]> {
  const said = [
    ...night.dreams,
    ...(ctx.ready === null ? [] : [ctx.ready]),
    ...script.answers.rounds,
    ...script.writes,
    script.answers.reflective,
  ];
  const turns: Turn[] = [];
  const messages: { role: 'user' | 'assistant'; content: string }[] = [];
  // The one way X differs on the wire from the build's call: the whole conversation is the request's messages.
  const send: AnthropicSend = (url, init) => ctx.send(url, { ...init, body: JSON.stringify({ ...(JSON.parse(init.body) as object), messages }) });
  const caller: Caller = anthropicCaller(send, ctx.key, GEO);
  const choice: ModelChoice = { model: OPUS, effort: X_EFFORT, maxOutputTokens: X_MAX_OUTPUT };
  const setup = Object.fromEntries(STEPS.map((s) => [s, choice])) as unknown as Setup;
  for (const text of said) {
    turns.push({ who: 'dreamer', text });
    messages.push({ role: 'user', content: text });
    ctx.spend.before();
    try {
      const { text: reply, call } = await callModel('readings', { fixed: [ctx.xInstruction], words: text }, {
        setup,
        callers: { [OPUS]: caller },
        caching: false,
        live: true,
        prices: anthropicPrices(GEO),
        instructed: takesInstructions,
      });
      lap.add(call.cost);
      messages.push({ role: 'assistant', content: reply });
      turns.push({ who: 'app', text: reply });
    } catch (failure) {
      if (!(failure instanceof ModelFailure)) throw failure;
      lap.add(failure.call?.cost ?? 0);
      turns.push({ who: 'app', text: `[no answer: model failure ${failure.code}; this conversation stops here]` });
      return turns;
    }
  }
  return turns;
}

// ------------------------------------------------------------------ Y

/** What one step said: its text and its object where it was one, or the failure's code. */
interface Said {
  readonly text: string | null;
  readonly json: Record<string, unknown> | null;
  readonly failure: number | null;
}

/** The server's pieces as the deployed Cohort 0 server builds them, but every step on Opus and no check ever asked. */
export function pieces(ctx: Context, lap: Metered, inserts: Inserts, table: readonly TableStep[], schemas: Schemas) {
  const claude = anthropicCaller(ctx.send, ctx.key, GEO);
  const setup = setupsFrom(table).B;
  const file = (name: string): string => readFileSync(new URL(name, INSTRUCTIONS), 'utf8');
  const marks = inserts.marks;
  const system = (id: string): string => {
    const entry = table.find((e) => e.id === id && e.cohort0);
    if (entry === undefined) throw new Error('no-entry');
    return systemOf(entry, file, marks);
  };
  const asking: Ask = async (step, prompt) => {
    ctx.spend.before();
    const name = liveEntry(step, table)?.schema ?? null;
    const schema = name === null ? undefined : schemas[name];
    try {
      const done = await callModel(step, schema === undefined ? prompt : { ...prompt, schema }, {
        setup,
        callers: { [OPUS]: claude },
        caching: false,
        live: true,
        prices: anthropicPrices(GEO),
        instructed: takesInstructions,
      });
      lap.add(done.call.cost);
      return done;
    } catch (failure) {
      if (failure instanceof ModelFailure) lap.add(failure.call?.cost ?? 0);
      throw failure;
    }
  };
  const asker: Asker = (id, words, more = {}) => {
    const step = (id === 'A' ? 'mirror' : id === 'B' ? 'correction' : id) as Step;
    return asking(step, { fixed: [filledIn(system(id), more.fills ?? {}), ...(more.system ?? []), ...(more.blocks ?? [])], words });
  };
  /** One step asked once; its failure is a code, never an error of the run. */
  const say = async (id: string, words: string, more: Parameters<Asker>[2] = {}): Promise<Said> => {
    try {
      const { text } = await asker(id, words, more);
      return { text, json: objectIn(text), failure: null };
    } catch (failure) {
      if (failure instanceof ModelFailure) return { text: null, json: null, failure: failure.code };
      throw failure;
    }
  };
  const mirror = (lang: 'en' | 'sv', dreams: readonly string[]) => {
    const entry = table.find((e) => e.id === 'A' && e.cohort0);
    if (entry === undefined) throw new Error('no-entry');
    return mirrorNight([{ name: entry.system, text: system('A') }], { lang, dreams: [...dreams] }, asking);
  };
  return { say, mirror, file, system };
}

/** The table as setup A gives it for every step, which is Opus throughout; refused where one is not. */
export function opusTable(): readonly TableStep[] {
  const table = readTable(INSTRUCTIONS).map((e) => ({ ...e, setups: { A: e.setups.A, B: e.setups.A } }));
  for (const step of STEPS) {
    const entry = liveEntry(step, table);
    if (entry !== undefined && entry.setups.B.model !== OPUS) throw new Error('not-opus');
  }
  return table;
}

const failed = (id: string, said: Said): string => `[${id}: no answer, model failure ${said.failure ?? 0}]`;

/** The night as today's instructions run it: each step once, shown as it came. */
export async function runY(night: NightFixture, script: Scripted, seed: number, ctx: Context, lap: Metered): Promise<Turn[]> {
  const inserts = readInserts(INSTRUCTIONS);
  const { say, mirror } = pieces(ctx, lap, inserts, opusTable(), readSchemas(INSTRUCTIONS));
  const lensText = (f: string): string => readLens(INSTRUCTIONS, f);
  const { lenses } = inserts;
  const labels = lenses.map((l) => l.label);
  const turns: Turn[] = [];
  const app = (text: string): void => void turns.push({ who: 'app', text });
  const dreamer = (text: string): void => void turns.push({ who: 'dreamer', text });
  for (const d of night.dreams) dreamer(d);

  // The mirror (A), and the close's line (D) beside it where the night is English.
  let dreams: string[] = [...night.dreams];
  try {
    const mirrored = await mirror(night.lang, night.dreams);
    const splits: readonly Split[] = mirrored.splits;
    dreams = mirrored.dreams.flatMap((text, place) => cut(text, splits.flatMap((s) => (s.recording === place ? [...s.starts] : []))));
  } catch (failure) {
    if (!(failure instanceof ModelFailure)) throw failure;
    lap.add(failure.call?.cost ?? 0);
    app(`[mirror: no answer, model failure ${failure.code}]`);
  }
  app(dreams.map((d, i) => `${i + 1}. ${d}`).join('\n\n'));
  const line = night.lang === 'en' ? await say('D', JSON.stringify({ language: night.lang })) : null;

  // The inventory (C): the images, as the model gave them.
  const inv = await say('C', JSON.stringify({ account: numbered(dreams) }));
  let images: Image[] = [];
  for (const raw of Array.isArray(inv.json?.['images']) ? (inv.json?.['images'] as unknown[]) : []) {
    const i = imageOf(raw);
    if (i !== null && !images.some((x) => same(x, i))) images.push(i);
  }
  if (inv.json === null) app(failed('C', inv));

  // The rounds (E): the program decides whether one is asked, as it does today; the script answers each in order.
  const nothing = inserts.nothing;
  const rounds: RoundTurn[] = [];
  const judged: Judged[] = [];
  for (;;) {
    const last = rounds.at(-1) ?? null;
    if (last !== null && isNothing(last.answer, nothing)) break;
    const e = await say(
      'E',
      JSON.stringify({
        account: numbered(dreams),
        inventory: images,
        returning: [],
        earlier_rounds: rounds.map((r) => ({ questions: r.questions, acknowledgement: r.acknowledgement, answer: r.answer })),
        last_reply: last?.answer ?? null,
      }),
    );
    if (e.json === null) {
      app(failed('E', e));
      break;
    }
    const previous = isRecord(e.json['previous']) ? e.json['previous'] : null;
    let brought = false;
    let beyond = false;
    if (previous !== null) {
      brought = previous['brought_something_new'] === true;
      beyond = (Array.isArray(previous['answers']) ? (previous['answers'] as unknown[]) : []).some(
        (a) => isRecord(a) && typeof a['span'] === 'string' && a['span'].trim() !== '' && !isNothing(a['span'], nothing),
      );
      const added = (Array.isArray(previous['new_images']) ? (previous['new_images'] as unknown[]) : []).flatMap((x) => imageOf(x) ?? []);
      for (const i of added) if (!images.some((x) => same(x, i))) images = [...images, i];
      const stood = imageOf(previous['stood_out_image']);
      judged.push({ newImages: added, association: false, associationImage: null, asked: null, thanked: false, brought, standOut: stood === null ? null : (images.find((x) => same(x, stood)) ?? null) });
    }
    const round = isRecord(e.json['round']) && Array.isArray(e.json['round']['questions']) ? (e.json['round']['questions'] as unknown[]) : [];
    const wanted = rounds.length < MAX_ROUNDS && (last === null || (brought && beyond));
    const questions = round.flatMap((q, i) => (isRecord(q) && filled(q['question']) ? [{ n: i + 1, kind: String(q['kind']) as QuestionKind, question: q['question'] }] : []));
    if (!wanted || questions.length === 0) break;
    const acknowledgement = filled(e.json['acknowledgement']) ? e.json['acknowledgement'] : null;
    const answer = script.answers.rounds[Math.min(rounds.length, script.answers.rounds.length - 1)] as string;
    app([...(acknowledgement === null ? [] : [acknowledgement]), ...questions.map((q) => q.question)].join('\n\n'));
    dreamer(answer);
    rounds.push({ kind: 'round', questions, acknowledgement, answer });
  }

  // The readings: K ranks all twelve, the top three by the order are composed once each, as N gave them.
  const chosen = chosenImage(images, judged, seed);
  const answers = rounds.map((r) => r.answer);
  const shown: { label: string; text: string; concepts: string[] }[] = [];
  if (images.length > 0) {
    const k = await say(
      'K',
      JSON.stringify({
        inventory: numbered(dreams).map(({ dream }) => ({ dream, images: images.filter((i) => i.dream === dream).map((i) => i.word) })),
        account: numbered(dreams),
        answers,
      }),
      { blocks: [lenses.map((l) => `${l.label}\n\n${sectionFive(lensText(l.file))}`).join('\n\n')] },
    );
    if (k.json === null) app(failed('K', k));
    const entries: Ranked[] = labels.map((label) => ({ label, fit: 'none', image: null, evidence: [], needs: [] }));
    for (const row of Array.isArray(k.json?.['ranking']) ? (k.json?.['ranking'] as unknown[]) : []) {
      if (!isRecord(row) || typeof row['label'] !== 'string' || !isFit(row['fit'])) continue;
      const at = labels.indexOf(row['label']);
      if (at < 0) continue;
      const needs = Array.isArray(row['needs_not_told']) ? (row['needs_not_told'] as unknown[]).filter(isNeed) : [];
      const evidence = Array.isArray(row['evidence']) ? (row['evidence'] as unknown[]).filter((x): x is string => typeof x === 'string') : [];
      entries[at] = { label: row['label'], fit: row['fit'], image: imageOf(row['image']), evidence, needs };
    }
    const top = orderByFit(entries, seed).slice(0, CAP);
    const composed = await Promise.all(
      top.map(async (entry, index) => {
        const lens = lenses.find((l) => l.label === entry.label);
        if (lens === undefined || chosen === null) return null;
        const image = (entry.image === null ? null : images.find((c) => same(c, entry.image as ImageRef))) ?? chosen;
        const weak = index >= CAP || entry.fit === 'little' || entry.fit === 'none';
        const n = await say(
          'N',
          JSON.stringify({ weaker_fit: weak, needs_not_told: entry.needs, image: { word: image.word, dream: image.dream }, account: numbered(dreams), returning: [] }),
          { blocks: [`${lens.label}\n\n${lensText(lens.file)}`] },
        );
        const paragraphs = (Array.isArray(n.json?.['paragraphs']) ? (n.json?.['paragraphs'] as unknown[]) : []).flatMap((p) => (isRecord(p) && filled(p['text']) ? [p['text']] : []));
        const concepts = (Array.isArray(n.json?.['concepts']) ? (n.json?.['concepts'] as unknown[]) : []).flatMap((c) => (isRecord(c) && filled(c['name']) ? [c['name']] : []));
        return { label: entry.label, text: paragraphs.length > 0 ? paragraphs.join('\n\n') : (n.text ?? failed('N', n)), concepts };
      }),
    );
    // The order the dreamer sees, as the build shows it: by the night's seed from the labels, never by rank.
    const sorted = composed.flatMap((c) => c ?? []).sort((x, y) => (x.label < y.label ? -1 : 1));
    shown.push(...seeded(sorted, seed + 1));
    for (const r of shown) app(`${r.label}\n\n${r.text}`);
  }
  if (line?.json !== null && line !== null && filled(line.json?.['MP21'])) app(line.json['MP21'] as string);

  // The close: the first response (U-read, or U-unread where no reading was shown), the three questions (V), then the
  // response to the write that answers them.
  const account = numbered(dreams);
  const lensIndex = (label: string): number => labels.indexOf(label);
  const traditions = [...new Set(shown.map((r) => r.label))].sort((a, b) => lensIndex(a) - lensIndex(b)).map((label) => {
    const file = lenses.find((l) => l.label === label)?.file ?? '';
    return { label, sections: sectionsThreeFour(lensText(file)) };
  });
  const marked = (writes: readonly string[], from: number) => writes.map((text, i) => ({ text, start: i === from }));
  const readingsWords = shuffled(shown.map((r) => ({ label: r.label, text: r.text })), seed);
  for (const w of script.writes) dreamer(w);
  if (shown.length === 0) {
    const u = await say('U-unread', JSON.stringify({ account, writes: marked(script.writes, 0), quoted: [] }));
    app(filled(u.json?.['reflection']) ? (u.json?.['reflection'] as string) : failed('U-unread', u));
    return turns;
  }
  const first = await say(
    'U-read',
    JSON.stringify({ account, readings: readingsWords, traditions, marked: [], conversation: [], returning: [], grounding_due: false, writes: marked(script.writes, 0), quoted: [] }),
  );
  const firstText = filled(first.json?.['reflection']) ? (first.json?.['reflection'] as string) : null;
  app(firstText ?? failed('U-read', first));
  const offered = first.json?.['grounding'] === true;
  const v = await say(
    'V',
    JSON.stringify({
      account,
      readings: shown.map((r) => ({ label: r.label, text: r.text, concepts: r.concepts })),
      opening_answers: rounds.map((r) => ({ questions: r.questions, answer: r.answer })),
      said: script.writes,
      first_response: firstText,
      returning: [],
      plain_possibility_offered: offered,
    }),
  );
  const asked = (Array.isArray(v.json?.['questions']) ? (v.json?.['questions'] as unknown[]) : []).flatMap((q) => (isRecord(q) && filled(q['question']) ? [q] : []));
  app(asked.length > 0 ? asked.map((q) => q['question'] as string).join('\n\n') : failed('V', v));
  if (asked.length === 0) return turns;
  dreamer(script.answers.reflective);
  const writes = [...script.writes, script.answers.reflective];
  const second = await say(
    'U-read',
    JSON.stringify({
      account,
      readings: readingsWords,
      traditions,
      marked: [],
      conversation: firstText === null ? [] : [firstText],
      reflective_questions: asked.map((q) => q['question']),
      returning: [],
      grounding_due: !offered && asked.every((q) => q['grounding'] !== true),
      writes: marked(writes, script.writes.length),
      quoted: [],
    }),
  );
  app(filled(second.json?.['reflection']) ? (second.json?.['reflection'] as string) : failed('U-read', second));
  return turns;
}

// ------------------------------------------------------------------ the files

/** A conversation as the owner reads it. */
export function render(turns: readonly Turn[]): string {
  return turns.map((t) => `**${t.who === 'dreamer' ? 'Dreamer' : 'App'}**\n\n${t.text.trim()}\n`).join('\n');
}

/** One night's two tellings and what they cost; a version the cap cut off is told so at its end. */
export interface Told {
  readonly night: string;
  /** Which of the two is shown first (A): X where true. */
  readonly xFirst: boolean;
  readonly x: { turns: Turn[]; lap: Lap; cut: boolean };
  readonly y: { turns: Turn[]; lap: Lap; cut: boolean };
}

const dollars = (micro: number): string => `$${(micro / 1_000_000).toFixed(3)}`;
const seconds = (ms: number): string => (ms / 1000).toFixed(1);
const CUT = '[stopped: the cost cap was reached]';

/** compare.md: each night's two versions as A and B, nothing that says which is which. */
export function compareOf(told: readonly Told[]): string {
  const parts = ['# Practice test: compare\n', 'Each night is told twice, as A and B,', ' in a random order.\n', 'Read both; the key is in key.md.\n'];
  told.forEach((t, n) => {
    parts.push(`\n---\n\n## Night ${n + 1}: ${t.night}\n`);
    const pair = t.xFirst ? [t.x, t.y] : [t.y, t.x];
    ['A', 'B'].forEach((name, i) => {
      const v = pair[i] as Told['x'];
      parts.push(`\n### ${t.night} ${name}\n\n${render(v.turns)}${v.cut ? `\n${CUT}\n` : ''}`);
    });
  });
  return parts.join('\n');
}

/** key.md: which was which, and what each cost. */
export function keyOf(told: readonly Told[], spend: Spend, stopped: boolean): string {
  const rows = told.map((t) => {
    const a = t.xFirst ? 'X' : 'Y';
    const b = t.xFirst ? 'Y' : 'X';
    const f = (v: Told['x']): string => `${dollars(v.lap.cost)} | ${v.lap.calls} | ${seconds(v.lap.ms)}`;
    return `| ${t.night} | ${a} | ${b} | ${f(t.x)} | ${f(t.y)} |`;
  });
  return [
    '# Practice test: key\n',
    'Open this after reading compare.md.\n',
    '| night | A is | B is |' + ' X cost / calls / seconds |' + ' Y cost / calls / seconds |',
    '|---|---|---|---|---|',
    ...rows,
    `\nTotal cost: ${dollars(spend.total)}` + ` of the ${dollars(spend.cap)} cap` + `${stopped ? '. Stopped by the cap.' : '.'}\n`,
    `X: only the instruction file, one conversation, ${OPUS}, effort ${X_EFFORT}.`,
    `Y: today's instructions, each step once, every step on ${OPUS},` + " setup A's effort, no check asked, no refusal made.",
  ].join('\n');
}

export interface Deps {
  readonly nights: readonly NightFixture[];
  readonly scripted: Readonly<Record<string, Scripted>>;
  readonly only: readonly string[];
  readonly context: Context;
  /** A coin for which version is A: true where X is. */
  readonly coin: () => boolean;
  readonly write: (name: string, text: string) => void;
}

/** The nights, one after the other, each written as soon as it is done; whether every one finished. */
export async function practice(deps: Deps): Promise<boolean> {
  const told: Told[] = [];
  const { spend } = deps.context;
  let complete = true;
  for (const key of deps.only) {
    const index = deps.nights.findIndex((n) => n.key === key);
    const night = deps.nights[index];
    const script = deps.scripted[key];
    if (night === undefined || script === undefined) throw new Error('no-night');
    const x = { turns: [] as Turn[], lap: spend.lap(), cut: false };
    const y = { turns: [] as Turn[], lap: spend.lap(), cut: false };
    const entry: Told = { night: key, xFirst: deps.coin(), x, y };
    told.push(entry);
    for (const [side, run] of [
      [x, (lap: Metered) => runX(night, script, deps.context, lap)],
      [y, (lap: Metered) => runY(night, script, 1 + index, deps.context, lap)],
    ] as const) {
      const started = deps.context.clock();
      try {
        side.turns = await run(side.lap);
      } catch (failure) {
        if (!(failure instanceof CapReached)) throw failure;
        side.cut = true;
        complete = false;
      }
      side.lap.ms = deps.context.clock() - started;
    }
    deps.write('compare.md', compareOf(told));
    deps.write('key.md', keyOf(told, spend, !complete));
    if (!complete) break;
  }
  safeLog('scriptEnd', [told.length, complete ? 0 : 1]);
  return complete;
}

// ------------------------------------------------------------------ the command

function flag(argv: readonly string[], name: string): string | undefined {
  const i = argv.indexOf(name);
  return i < 0 ? undefined : argv[i + 1];
}

/** How the run reaches Anthropic and its key: the real ones, or a test's. */
export interface Reach {
  readonly anthropicSend: AnthropicSend;
  readonly readKey: (name: string) => Promise<string>;
}

/** The cap in millionths of a dollar: the owner's three dollars, or less where `--cap` says so; never more. */
export function capOf(asked: string | undefined): number {
  const cap = asked === undefined ? CAP_MICRODOLLARS : Math.min(CAP_MICRODOLLARS, Math.round(Number(asked) * 1_000_000));
  if (!Number.isFinite(cap) || cap < 0) throw new Error('no-cap');
  return cap;
}

/**
 * `node scripts/practice-test.ts --live [--out <folder>] [--nights k1,k2] [--ready <your words>] [--cap <dollars>]`
 * The key is read as the diagnosis reads it; the cap can be lowered, never raised.
 */
export async function main(argv: readonly string[], reach?: Reach, over: { xFile?: string; coin?: () => boolean } = {}): Promise<number> {
  if (!argv.includes('--live')) throw new Error('not-live');
  const r: Reach = reach ?? { anthropicSend: (await import('../src/anthropic.ts')).fetchSend, readKey: (await import('../src/parameters.ts')).readParameter };
  const out = flag(argv, '--out') ?? new URL('../../.scratch/practice-test/', import.meta.url).pathname;
  const xFile = over.xFile ?? flag(argv, '--x-file') ?? new URL('../../.scratch/original-practice.txt', import.meta.url).pathname;
  const cap = capOf(flag(argv, '--cap'));
  const raw = JSON.parse(readFileSync(new URL('../../fixtures/invented-nights.json', import.meta.url), 'utf8')) as { nights: NightFixture[]; scripted: unknown };
  const only = (flag(argv, '--nights') ?? NIGHTS.join(',')).split(',');
  const patient: AnthropicSend = (url, init) => retrying(r.anthropicSend)(url, { ...init, signal: AbortSignal.timeout(PATIENT_MS) });
  mkdirSync(out, { recursive: true });
  const complete = await practice({
    nights: raw.nights,
    scripted: scriptedOf(raw.scripted),
    only,
    context: {
      spend: new Spend(cap),
      send: patient,
      key: () => r.readKey(ANTHROPIC_KEY_PARAMETER),
      xInstruction: readFileSync(xFile, 'utf8'),
      ready: flag(argv, '--ready') ?? null,
      clock: Date.now,
    },
    coin: over.coin ?? (() => randomInt(2) === 0),
    write: (name, text) => {
      writeFileSync(join(out, name), text);
    },
  });
  return complete ? 0 : 1;
}

// Last in the file: the run starts while the file is still being read, so every constant above must already be set.
if (process.argv[1] === new URL(import.meta.url).pathname) {
  process.exitCode = await main(process.argv.slice(2));
}

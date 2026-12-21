// The server's one entry point, behind its function URL (head's message
// 14; D71; D152; head's messages 33 and 34; D162): the front door
// (door.ts), wired to Parameter Store, to Soniox, to the feedback bucket,
// to the models through their one interface (models.ts): each step's model
// from SETUP, its caller from [callers] (the stand-ins' until Claude's
// come; all switched off until the models are live), handed the
// instructions read once from the folder beside the code, each step only
// its own letter's (steps.ts; the mirror A, the correction B, each a step of its own), the
// status logged once;
// and to Black Forest Labs for the painting ([send], [clock]). The same
// code runs as two deployments (D180): the testers' server, which never
// reaches Anthropic, and the Cohort 0 server, named by its Lambda variable,
// which answers to its own beta key and, where the one setting
// COHORT0_MODELS turns Anthropic on, has each step that runs one entry of
// the table live (steps-table.ts liveEntry: today the mirror, A, and the
// correction, B) call its model in the setup in force through Anthropic's
// API, with its system prompt composed from the table, Anthropic's key and
// its prices; every other step keeps its stand-in. What it
// decides is in door.ts, feedback.ts, reading.ts, painting.ts, opening.ts,
// turns.ts, reflection.ts, correction.ts and models.ts.
import { correctNight, standInCorrectionCaller } from './correction.ts';
import { makeDoor } from './door.ts';
import { FEEDBACK_BUCKET_VARIABLE } from './feedback.ts';
import { makeFeedbackStore, putToS3, type Put } from './feedback-store.ts';
import {
  type Instruction,
  INSTRUCTIONS,
  INSTRUCTIONS_STATUSES,
  type InstructionsStatus,
  instructionsStatus,
  type Inserts,
  readInserts,
  readInstructions,
  readLens,
} from './instructions.ts';
import { readLive } from './reading-live.ts';
import { anthropicCaller, type AnthropicSend, anthropicPrices, fetchSend as anthropicFetch, GEO } from './anthropic.ts';
import { readParameter } from './parameters.ts';
import { ANTHROPIC_KEY_PARAMETER, BETA_KEY_OF, deploymentOf } from './parameter-names.ts';
import {
  ACTIVE,
  type Caller,
  CLAUDE_NAMES,
  callModel,
  type Cohort0Models,
  COHORT0_MODELS,
  type ModelName,
  MODELS_LIVE,
  PROMPT_CACHING,
  type Prompt,
  SETUP,
  type Step,
  standInCaller,
  standInSceneryCaller,
} from './models.ts';
import { type Mirrored, mirrorNight, type Opened, type OpeningRequest, openNight, standInMirrorCaller, standInOpeningCaller } from './opening.ts';
import { composeLines, LIST_MARK, openLive } from './opening-live.ts';
import { type Asker, filledIn } from './orchestrate.ts';
import { follows } from './turns.ts';
import { type BflSend, type Clock, fetchSend, paint, paintNight, realClock } from './painting.ts';
import { type Ask, type Read, type ReadingRequest, readNight } from './reading.ts';
import { reflectNight, type Reflected, type ReflectionRequest, standInReflectionCaller } from './reflection.ts';
import { reflectLive } from './reflection-live.ts';
import { type KeptLongerRequest, keptLonger } from './kept-longer.ts';
import { labelsOf, type Questioned, type QuestionsRequest, questionsLive } from './questions-live.ts';
import { randomInt } from 'node:crypto';
import { safeLog } from './safe-log.ts';
import { requestTemporaryKey } from './soniox.ts';
import { LETTERS, checkLetters, instructionsFor } from './steps.ts';
import { readRuleIds, type RuleIds } from './rule-ids.ts';
import { readSchemas, type Schemas } from './schemas.ts';
import { provisional } from './provisional.ts';
import { type Floors, liveEntry, readFloors, readTable, setupsFrom, systemOf, type TableStep, takesInstructions } from './steps-table.ts';

/** The stand-in's three questions: marked placeholders, as the reflection's stand-in is (message 66). */
export const STAND_IN_QUESTIONS = Object.freeze(['[STAND-IN · question 1]', '[STAND-IN · question 2]', '[STAND-IN · question 3]'] as const);

/** What the Cohort 0 server needs besides the rest (D179, D180): the one setting, Anthropic's way of sending, the table, the inserts (D182). */
export interface Cohort0Wiring {
  readonly models: Cohort0Models;
  readonly send: AnthropicSend;
  readonly table: () => readonly TableStep[];
  /** The floors of the table (steps.json, `floors`; head's message 73): read once, each as the table words it. */
  readonly floors: () => Floors;
  /** The entries of the table that take setup A's setting in setup B, provisionally (provisional.ts); those of PROVISIONAL where none. */
  readonly overrides?: readonly string[];
  readonly inserts: () => Inserts;
  /** The structured-output schemas by step (head's message 54); none where the wiring gives none. */
  readonly schemas?: () => Schemas;
  /** The ids and clauses of the checks (message 63), for a second try. */
  readonly ruleIds: () => RuleIds;
  /** A lens file's text, by its name in the lens folder. */
  readonly lens: (file: string) => string;
}

/** The door, wired: [env] names the feedback bucket, [put] sends to it. */
export function wire(
  env: Readonly<Record<string, string | undefined>>,
  put: Put,
  read: (name: string) => Promise<string>,
  callers: Readonly<Partial<Record<ModelName, Caller>>> = {
    'stand-in': standInCaller,
    'stand-in-scenery': standInSceneryCaller,
    'stand-in-mirror': standInMirrorCaller,
    'stand-in-correction': standInCorrectionCaller,
    'stand-in-opening': standInOpeningCaller,
    'stand-in-reflection': standInReflectionCaller,
  },
  instructions: () => readonly Instruction[] = () => readInstructions(INSTRUCTIONS),
  send: BflSend = fetchSend,
  clock: Clock = realClock,
  letters: Readonly<Partial<Record<string, Step>>> = LETTERS,
  status: () => InstructionsStatus = () => instructionsStatus(INSTRUCTIONS),
  cohort0: Cohort0Wiring = {
    models: COHORT0_MODELS,
    send: anthropicFetch,
    table: () => readTable(INSTRUCTIONS),
    floors: () => readFloors(INSTRUCTIONS),
    inserts: () => readInserts(INSTRUCTIONS),
    schemas: () => readSchemas(INSTRUCTIONS),
    ruleIds: () => readRuleIds(INSTRUCTIONS),
    lens: (file) => readLens(INSTRUCTIONS, file),
  },
) {
  checkLetters(letters);
  let held: readonly Instruction[] | undefined;
  const all = (): readonly Instruction[] => {
    if (held === undefined) {
      held = instructions();
      safeLog('instructionsStatus', [INSTRUCTIONS_STATUSES.indexOf(status())]);
    }
    return held;
  };
  const ask: Ask = (step, prompt) =>
    callModel(step, prompt, {
      setup: SETUP,
      callers,
      caching: PROMPT_CACHING,
      live: MODELS_LIVE,
      instructed: takesInstructions,
    });
  const lettered = (step: Step): readonly Instruction[] => instructionsFor(step, all(), letters);
  // Only the Cohort 0 server, with the setting on, ever builds Anthropic's
  // caller (D180); the testers' server never does, whatever the setting.
  const deployment = deploymentOf(env);
  const anthropic = deployment === 'cohort0' && cohort0.models === 'anthropic';
  let table: readonly TableStep[] | undefined;
  const tableOf = (): readonly TableStep[] => (table ??= provisional(cohort0.table(), cohort0.overrides));
  const live = (): {
    asking: Ask;
    of: (step: Step) => readonly Instruction[];
    mirror: (request: Parameters<typeof mirrorNight>[1]) => Promise<Mirrored>;
    open: (request: OpeningRequest) => Promise<Opened>;
    reflect: (request: ReflectionRequest) => Promise<Reflected>;
    questions: (request: QuestionsRequest) => Promise<Questioned>;
    read: (request: ReadingRequest) => Promise<Read>;
    kept: (request: KeptLongerRequest) => ReturnType<typeof keptLonger>;
  } => {
    const claude = anthropicCaller(cohort0.send, () => read(ANTHROPIC_KEY_PARAMETER), GEO);
    const liveCallers = { ...callers, ...Object.fromEntries(CLAUDE_NAMES.map((name) => [name, claude])) };
    const file = (name: string): string => {
      const found = all().find((i) => i.name === name);
      if (found === undefined) throw new Error('no-file');
      return found.text;
    };
    // The step's schema from schemas.json goes with every call its entry runs (head's message 54).
    let schemas: Schemas | undefined;
    const withSchema = (step: Step, prompt: Prompt): Prompt => {
      const name = liveEntry(step, tableOf())?.schema ?? null;
      const schema = name === null ? undefined : (schemas ??= cohort0.schemas?.() ?? {})[name];
      return schema === undefined ? prompt : { ...prompt, schema };
    };
    const asking: Ask = (step, prompt) =>
      callModel(step, withSchema(step, prompt), {
        setup: setupsFrom(tableOf())[ACTIVE],
        callers: liveCallers,
        caching: PROMPT_CACHING,
        live: liveEntry(step, tableOf()) !== undefined,
        prices: anthropicPrices(GEO),
        instructed: takesInstructions,
      });
    const marks = (): Readonly<Record<string, string>> => cohort0.inserts().marks;

    // Each entry of the table by its id (the orchestration, Task 7): its
    // system prompt from the copies, its run-time fills, a lens's sections
    // after it; A is the mirror's step and B the correction's.
    const system = (id: string): string => {
      const entry = tableOf().find((e) => e.id === id && e.cohort0);
      if (entry === undefined) throw new Error('no-entry');
      return systemOf(entry, file, marks());
    };
    // The table's floors, and what a second try is told: _recompose.md and the rules by id (message 63).
    const floors = (): Floors => cohort0.floors();
    // TECH·3 as the inserts carry it, with the words the table's TECH3 floor adds (steps.json, floors).
    const listOf = (): string => {
      const list = marks()[LIST_MARK];
      if (list === undefined) throw new Error('no-list');
      return [list, ...floors().tech3Plus].join(', ');
    };
    const recomposition = () => ({ file: file('_recompose.md'), rules: cohort0.ruleIds() });
    const asker: Asker = (id, words, more = {}) => {
      const step = (id === 'A' ? 'mirror' : id === 'B' ? 'correction' : id) as Step;
      return asking(step, { fixed: [filledIn(system(id), more.fills ?? {}), ...(more.system ?? []), ...(more.blocks ?? [])], words });
    };
    const of = (step: Step): readonly Instruction[] => {
      const entry = liveEntry(step, tableOf());
      return entry === undefined ? lettered(step) : [{ name: entry.system, text: systemOf(entry, file, marks()) }];
    };
    return {
      asking,
      of,
      // The mirror with D's six lines beside it (Task 8).
      mirror: async (request) => {
        const [mirrored, composed] = await Promise.all([
          mirrorNight(of('mirror'), request, asking),
          composeLines(asker, request.lang, { marks: marks(), dFile: file('D.md'), listPlus: floors().tech3Plus, firstPerson: floors().firstPerson }),
        ]);
        return { ...mirrored, usage: [...mirrored.usage, ...composed.usage], lines: composed.lines };
      },
      // The opening's turns, composed (Task 9).
      open: async (request) => {
        if (request.seed === undefined) throw new Error('no-seed');
        const night = { lang: request.lang, dreams: request.dreams, turns: request.turns, seed: request.seed, returning: request.returning ?? [] };
        const inserts = cohort0.inserts();
        const opened = await openLive(asker, night, request.state, {
          marks: marks(),
          rulesOf: system,
          // E's rules: the founder's "nothing" words, the traditions' labels, the floors (steps.json, floors).
          nothing: inserts.nothing,
          labels: inserts.lenses.map((l) => l.label),
          listPlus: floors().tech3Plus,
          banned: [...floors().beforeReadings, ...floors().pattern],
          firstPerson: floors().firstPerson,
          recompose: recomposition(),
        });
        if (!follows(request.turns, opened.next)) throw new Error('opening-unreadable');
        return opened;
      },
      // The kept-longer choice (head's message 72): Z, then Z-check.
      kept: (request) => keptLonger(asker, request),
      // The close's reflection, composed (Task 10); its readings in a fresh seeded order per call.
      reflect: (request) =>
        reflectLive(asker, request, { lenses: cohort0.inserts().lenses, lensText: cohort0.lens, rulesOf: system, list: listOf(), firstPerson: { read: floors().firstPerson, unread: floors().firstPerson }, kept: { instruction: file('U-kept-words.md'), floors: { never: floors().remembering } }, recompose: recomposition() }, randomInt(2 ** 32)),
      // The reflective questions, composed (message 66): V, then V-check, on a read night.
      questions: (request) => {
        const inserts = cohort0.inserts();
        const f = floors();
        return questionsLive(asker, request, {
          list: listOf(),
          labels: labelsOf(inserts.lenses),
          // RANKING (and 'best', 'right', 'fits') and PATTERN: V's floors (steps.json).
          banned: [...f.ranking, 'best', 'right', 'fits', ...f.pattern],
          firstPerson: f.firstPerson,
          rules: system('V'),
          remembering: f.remembering,
          kept: { instruction: file('U-kept-words.md'), floors: { never: f.remembering } },
          recompose: recomposition(),
        });
      },
      // The readings' chain, composed (Task 11).
      read: (request) =>
        readLive(asker, request, {
          inserts: cohort0.inserts(),
          lensText: cohort0.lens,
          rulesOf: system,
          // The floors are the table's own (steps.json, floors); the kept-words files go with a request only when it
          // carried kept words (reading-live.ts).
          floors: floors(),
          kept: { instruction: file('N-kept-words.md'), rules: '\n\n' + file('N-check-kept-words.md') },
          recompose: recomposition(),
        }),
    };
  };
  const standIns = {
    asking: ask,
    of: lettered,
    mirror: (request: Parameters<typeof mirrorNight>[1]) => mirrorNight(lettered('mirror'), request, ask),
    open: (request: OpeningRequest) => openNight(lettered('opening'), request, ask),
    reflect: (request: ReflectionRequest) => reflectNight(lettered('reflection'), request, ask),
    // The testers' server composes nothing: three marked placeholders, no call, no count (the reflection's way).
    questions: async (): Promise<Questioned> => ({ questions: STAND_IN_QUESTIONS, usage: [] }),
    read: (request: ReadingRequest) => readNight(lettered('readings'), request, ask),
    // The testers' server picks nothing (Life Context is the founder's build's first): no call, no id.
    kept: async (): ReturnType<typeof keptLonger> => ({ ids: [], usage: [] }),
  };
  const { asking, of, mirror, open, reflect, questions, read: readOne, kept } = anthropic ? live() : standIns;
  return makeDoor({
    readParameter: read,
    betaKeyParameter: BETA_KEY_OF[deployment],
    temporaryKey: (projectKey) => requestTemporaryKey(projectKey),
    keepFeedback: makeFeedbackStore(env[FEEDBACK_BUCKET_VARIABLE] ?? '', put),
    readNight: readOne,
    paintNight: (bflKey) => paintNight(asking, (scene) => paint(send, bflKey, clock, scene)),
    mirrorNight: mirror,
    openNight: open,
    reflectNight: reflect,
    questionNight: questions,
    keptNight: kept,
    correctNight: (request) => correctNight(of('correction'), request, asking),
    now: () => new Date(),
  });
}

export const handler = wire(process.env, putToS3, readParameter);

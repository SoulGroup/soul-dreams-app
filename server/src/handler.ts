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
} from './instructions.ts';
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
  SETUP,
  type Step,
  standInCaller,
  standInSceneryCaller,
} from './models.ts';
import { mirrorNight, openNight, standInMirrorCaller, standInOpeningCaller } from './opening.ts';
import { type BflSend, type Clock, fetchSend, paint, paintNight, realClock } from './painting.ts';
import { type Ask, readNight } from './reading.ts';
import { reflectNight, standInReflectionCaller } from './reflection.ts';
import { safeLog } from './safe-log.ts';
import { requestTemporaryKey } from './soniox.ts';
import { LETTERS, checkLetters, instructionsFor } from './steps.ts';
import { liveEntry, readTable, setupsFrom, systemOf, type TableStep, takesInstructions } from './steps-table.ts';

/** What the Cohort 0 server needs besides the rest (D179, D180): the one setting, Anthropic's way of sending, the table, the inserts (D182). */
export interface Cohort0Wiring {
  readonly models: Cohort0Models;
  readonly send: AnthropicSend;
  readonly table: () => readonly TableStep[];
  readonly inserts: () => Inserts;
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
    inserts: () => readInserts(INSTRUCTIONS),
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
  const tableOf = (): readonly TableStep[] => (table ??= cohort0.table());
  const live = (): { asking: Ask; of: (step: Step) => readonly Instruction[] } => {
    const claude = anthropicCaller(cohort0.send, () => read(ANTHROPIC_KEY_PARAMETER), GEO);
    const liveCallers = { ...callers, ...Object.fromEntries(CLAUDE_NAMES.map((name) => [name, claude])) };
    const file = (name: string): string => {
      const found = all().find((i) => i.name === name);
      if (found === undefined) throw new Error('no-file');
      return found.text;
    };
    return {
      asking: (step, prompt) =>
        callModel(step, prompt, {
          setup: setupsFrom(tableOf())[ACTIVE],
          callers: liveCallers,
          caching: PROMPT_CACHING,
          live: liveEntry(step, tableOf()) !== undefined,
          prices: anthropicPrices(GEO),
          instructed: takesInstructions,
        }),
      of: (step) => {
        const entry = liveEntry(step, tableOf());
        return entry === undefined ? lettered(step) : [{ name: entry.system, text: systemOf(entry, file, cohort0.inserts().marks) }];
      },
    };
  };
  const { asking, of } = anthropic ? live() : { asking: ask, of: lettered };
  return makeDoor({
    readParameter: read,
    betaKeyParameter: BETA_KEY_OF[deployment],
    temporaryKey: (projectKey) => requestTemporaryKey(projectKey),
    keepFeedback: makeFeedbackStore(env[FEEDBACK_BUCKET_VARIABLE] ?? '', put),
    readNight: (request) => readNight(of('readings'), request, asking),
    paintNight: (bflKey) => paintNight(asking, (scene) => paint(send, bflKey, clock, scene)),
    mirrorNight: (request) => mirrorNight(of('mirror'), request, asking),
    openNight: (request) => openNight(of('opening'), request, asking),
    reflectNight: (request) => reflectNight(of('reflection'), request, asking),
    correctNight: (request) => correctNight(of('correction'), request, asking),
    now: () => new Date(),
  });
}

export const handler = wire(process.env, putToS3, readParameter);

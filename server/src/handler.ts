// The server's one entry point, behind its function URL (head's message
// 14; D71; D152; head's messages 33 and 34; D162): the front door
// (door.ts), wired to Parameter Store, to Soniox, to the feedback bucket,
// to the models through their one interface (models.ts): each step's model
// from SETUP, its caller from [callers] (the stand-ins' until Claude's
// come; all switched off until the models are live), handed the
// instructions read once from the folder beside the code, each step only
// its own letter's (steps.ts; the correction, step B, B.md alone), the
// status logged once;
// and to Black Forest Labs for the painting ([send], [clock]). What it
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
  readInstructions,
} from './instructions.ts';
import { readParameter } from './parameters.ts';
import {
  type Caller,
  callModel,
  type ModelName,
  MODELS_LIVE,
  PROMPT_CACHING,
  SETUP,
  type Step,
  standInCaller,
  standInSceneryCaller,
} from './models.ts';
import { mirrorNight, openNight, standInMirrorCaller, standInOpeningCaller, wordsOf } from './opening.ts';
import { type BflSend, type Clock, fetchSend, paint, paintNight, realClock } from './painting.ts';
import { type Ask, readNight } from './reading.ts';
import { reflectNight, standInReflectionCaller } from './reflection.ts';
import { safeLog } from './safe-log.ts';
import { requestTemporaryKey } from './soniox.ts';
import { LETTERS, instructionOfLetter, instructionsFor } from './steps.ts';

/**
 * The mirror's stand-in model answers two steps' calls, A's mirror and B's
 * correction (B runs on the mirror's step): a request with an utterance is
 * the correction's, any other the mirror's.
 */
export const standInMirrorOrCorrectionCaller: Caller = (choice, prompt, cache) =>
  'utterance' in wordsOf(prompt)
    ? standInCorrectionCaller(choice, prompt, cache)
    : standInMirrorCaller(choice, prompt, cache);

/** The door, wired: [env] names the feedback bucket, [put] sends to it. */
export function wire(
  env: Readonly<Record<string, string | undefined>>,
  put: Put,
  read: (name: string) => Promise<string>,
  callers: Readonly<Partial<Record<ModelName, Caller>>> = {
    'stand-in': standInCaller,
    'stand-in-scenery': standInSceneryCaller,
    'stand-in-mirror': standInMirrorOrCorrectionCaller,
    'stand-in-opening': standInOpeningCaller,
    'stand-in-reflection': standInReflectionCaller,
  },
  instructions: () => readonly Instruction[] = () => readInstructions(INSTRUCTIONS),
  send: BflSend = fetchSend,
  clock: Clock = realClock,
  letters: Readonly<Partial<Record<string, Step>>> = LETTERS,
  status: () => InstructionsStatus = () => instructionsStatus(INSTRUCTIONS),
) {
  let held: readonly Instruction[] | undefined;
  const all = (): readonly Instruction[] => {
    if (held === undefined) {
      held = instructions();
      safeLog('instructionsStatus', [INSTRUCTIONS_STATUSES.indexOf(status())]);
    }
    return held;
  };
  const ask: Ask = (step, prompt) =>
    callModel(step, prompt, { setup: SETUP, callers, caching: PROMPT_CACHING, live: MODELS_LIVE });
  return makeDoor({
    readParameter: read,
    temporaryKey: (projectKey) => requestTemporaryKey(projectKey),
    keepFeedback: makeFeedbackStore(env[FEEDBACK_BUCKET_VARIABLE] ?? '', put),
    readNight: (request) => readNight(instructionsFor('readings', all(), letters), request, ask),
    paintNight: (bflKey) => paintNight(ask, (scene) => paint(send, bflKey, clock, scene)),
    mirrorNight: (request) => mirrorNight(instructionsFor('mirror', all(), letters), request, ask),
    openNight: (request) => openNight(instructionsFor('opening', all(), letters), request, ask),
    reflectNight: (request) => reflectNight(instructionsFor('reflection', all(), letters), request, ask),
    correctNight: (request) => correctNight(instructionOfLetter('B', all()), request, ask),
    now: () => new Date(),
  });
}

export const handler = wire(process.env, putToS3, readParameter);

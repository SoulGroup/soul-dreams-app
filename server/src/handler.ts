// The server's one entry point, behind its function URL (head's message 14;
// D71; D152; D162; D213): the front door (door.ts), wired to Parameter Store,
// to Soniox, to the feedback bucket, to Black Forest Labs for the painting
// ([send], [clock]) and to the model, handed its texts read once from the
// folder beside the code. The same code runs as two deployments (D180): the
// testers' server, which answers with marked stand-ins and never holds or
// reaches Anthropic's key, and the Cohort 0 server, named by its Lambda
// variable, which answers to its own beta key and, where the one setting
// COHORT0_MODELS says so, calls Claude through Anthropic's API.
import { anthropicCaller, type AnthropicSend, anthropicPrices, fetchSend as anthropicFetch, GEO } from './anthropic.ts';
import { correctNight } from './correction.ts';
import { makeDoor } from './door.ts';
import { FEEDBACK_BUCKET_VARIABLE } from './feedback.ts';
import { makeFeedbackStore, putToS3, type Put } from './feedback-store.ts';
import { mirrorNight } from './mirror.ts';
import { CHOICES, callModel, type Cohort0Models, COHORT0_MODELS } from './models.ts';
import { converse, standInNight } from './night.ts';
import { type BflSend, type Clock, fetchSend, paint, paintNight, realClock, sceneFor } from './painting.ts';
import { ANTHROPIC_KEY_PARAMETER, BETA_KEY_OF, deploymentOf } from './parameter-names.ts';
import { readParameter } from './parameters.ts';
import type { Ask } from './request.ts';
import { requestTemporaryKey } from './soniox.ts';
import { INSTRUCTIONS, readTexts, type Texts } from './texts.ts';

/** What the Cohort 0 server needs besides the rest (D179, D180): the one setting and Anthropic's way of sending. */
export interface Cohort0Wiring {
  readonly models: Cohort0Models;
  readonly send: AnthropicSend;
}

/** The door, wired: [env] names the feedback bucket, [put] sends to it. */
export function wire(
  env: Readonly<Record<string, string | undefined>>,
  put: Put,
  read: (name: string) => Promise<string>,
  send: BflSend = fetchSend,
  clock: Clock = realClock,
  cohort0: Cohort0Wiring = { models: COHORT0_MODELS, send: anthropicFetch },
  instructions: () => Texts = () => readTexts(INSTRUCTIONS),
) {
  let held: Texts | undefined;
  const all = (): Texts => (held ??= instructions());
  // Only the Cohort 0 server, with the setting on, ever builds Anthropic's
  // caller (D180); the testers' server never does, whatever the setting.
  const deployment = deploymentOf(env);
  const live = deployment === 'cohort0' && cohort0.models === 'anthropic';
  const ask: Ask = (step, prompt) => {
    const claude = anthropicCaller(cohort0.send, () => read(ANTHROPIC_KEY_PARAMETER), GEO);
    return callModel(step, prompt, claude, anthropicPrices(GEO)[CHOICES[step].model]);
  };
  return makeDoor({
    readParameter: read,
    betaKeyParameter: BETA_KEY_OF[deployment],
    temporaryKey: (projectKey) => requestTemporaryKey(projectKey),
    keepFeedback: makeFeedbackStore(env[FEEDBACK_BUCKET_VARIABLE] ?? '', put),
    paintNight: (bflKey, scenery) => paintNight(sceneFor(scenery, all().lists), (scene) => paint(send, bflKey, clock, scene)),
    // The stand-ins give the telling back as spoken and place nothing.
    mirrorNight: async (request) =>
      live ? mirrorNight(all().mirror, request, ask) : { dreams: request.dreams, spoken: request.dreams.length, dropped: 0, usage: [] },
    correctNight: async (request) =>
      live ? correctNight(all().correction, request, ask) : { ops: [], unapplied: request.utterance, invalid: false, usage: [] },
    converse: async (request) => (live ? converse(all(), request, ask) : standInNight(request)),
    now: () => new Date(),
  });
}

export const handler = wire(process.env, putToS3, readParameter);

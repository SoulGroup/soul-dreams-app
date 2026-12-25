// The front door (head's message 14; D71; D152; D213): a Lambda function URL
// with no authentication of its own, and the beta key checked here. POST /
// with the beta key as a bearer token gets a short-lived Soniox key; POST
// /feedback keeps one feedback (feedback.ts); POST /painting paints a night's
// picture from the setting's words (painting.ts); POST /mirror cleans a
// telling (mirror.ts); POST /correction turns what the dreamer said at the
// mirror into operations (correction.ts); POST /night takes one turn of the
// night's conversation (night.ts); anything else gets nothing. It reads the
// method, the path and one header, and the body only after the key: never the
// caller's network address or any other header. It logs codes and numbers only
// (R3, R4).
import { isBetaKeyShape, sameKey } from './beta-key.ts';
import { type Corrected, type CorrectionRequest, parseCorrection } from './correction.ts';
import { failureCode, failureStatus } from './failure-code.ts';
import { parseFeedback, utcDay } from './feedback.ts';
import { type Mirrored, type MirrorRequest, parseMirror } from './mirror.ts';
import { type NightReply, type NightRequest, parseNight, WANTS } from './night.ts';
import { PaintingFailure, parsePainting, type Painted } from './painting.ts';
import { BETA_KEY_PARAMETER, BFL_KEY_PARAMETER, SONIOX_KEY_PARAMETER } from './parameter-names.ts';
import { safeLog } from './safe-log.ts';
import { SonioxFailure, type TemporaryKey } from './soniox.ts';

export interface DoorEvent {
  readonly rawPath?: string;
  readonly headers?: Readonly<Record<string, string | undefined>>;
  readonly requestContext?: { readonly http?: { readonly method?: string } };
  readonly body?: string;
  readonly isBase64Encoded?: boolean;
}

export interface Reply {
  readonly statusCode: number;
  readonly headers?: Readonly<Record<string, string>>;
  readonly body?: string;
  /** The body is an image's bytes, as base64 (the painting). */
  readonly isBase64Encoded?: boolean;
}

export interface DoorDeps {
  /** A SecureString's value, decrypted. */
  readonly readParameter: (name: string) => Promise<string>;
  readonly temporaryKey: (projectKey: string) => Promise<TemporaryKey>;
  /** Keeps one feedback's text under its UTC day (D152). */
  readonly keepFeedback: (day: string, text: string) => Promise<void>;
  /** A night's painting of the setting sent, with BFL's key (D162). */
  readonly paintNight: (bflKey: string, scenery: unknown) => Promise<Painted>;
  /** A night's telling cleaned and split, and the call. */
  readonly mirrorNight: (request: MirrorRequest) => Promise<Mirrored>;
  /** What the dreamer said at the mirror as operations, and the call. */
  readonly correctNight: (request: CorrectionRequest) => Promise<Corrected>;
  /** One turn of the night's conversation, and the call. */
  readonly converse: (request: NightRequest) => Promise<NightReply>;
  readonly now: () => Date;
  /** The beta key's name in Parameter Store: this deployment's own (D180); the testers' server's when none. */
  readonly betaKeyParameter?: string;
}

const BEARER = 'Bearer ';
const PATHS = new Set(['/', '/feedback', '/painting', '/mirror', '/correction', '/night']);

export function makeDoor(deps: DoorDeps): (event: DoorEvent) => Promise<Reply> {
  return async (event) => {
    try {
      return await answer(event, deps);
    } catch {
      safeLog('handlerFailed');
      return { statusCode: 500 };
    }
  };
}

async function answer(event: DoorEvent, deps: DoorDeps): Promise<Reply> {
  const post = event.requestContext?.http?.method === 'POST';
  const path = event.rawPath;
  if (!post || path === undefined || !PATHS.has(path)) {
    safeLog('notFound');
    return { statusCode: 404 };
  }
  const refused = await checkBetaKey(event, deps);
  if (refused !== undefined) return refused;
  if (path === '/') return issueKey(deps);
  if (path === '/feedback') return takeFeedback(event, deps);
  if (path === '/mirror') return giveMirror(event, deps);
  if (path === '/correction') return giveCorrection(event, deps);
  return path === '/night' ? giveNight(event, deps) : givePainting(event, deps);
}

// The request's body, as text.
function bodyOf(event: DoorEvent): string {
  const raw = event.body ?? '';
  return event.isBase64Encoded === true ? Buffer.from(raw, 'base64').toString('utf8') : raw;
}

// The beta key, by its shape and then by the kept one; undefined when right.
async function checkBetaKey(event: DoorEvent, deps: DoorDeps): Promise<Reply | undefined> {
  const header = event.headers?.['authorization'];
  const given = header !== undefined && header.startsWith(BEARER) ? header.slice(BEARER.length) : '';
  if (!isBetaKeyShape(given)) {
    safeLog('keyRefused');
    return { statusCode: 401 };
  }
  let betaKey: string;
  try {
    betaKey = await deps.readParameter(deps.betaKeyParameter ?? BETA_KEY_PARAMETER);
  } catch {
    safeLog('parameterFailed');
    return { statusCode: 500 };
  }
  if (!sameKey(given, betaKey)) {
    safeLog('keyRefused');
    return { statusCode: 401 };
  }
  return undefined;
}

async function issueKey(deps: DoorDeps): Promise<Reply> {
  let projectKey: string;
  try {
    projectKey = await deps.readParameter(SONIOX_KEY_PARAMETER);
  } catch {
    safeLog('parameterFailed');
    return { statusCode: 500 };
  }
  let key: TemporaryKey;
  try {
    key = await deps.temporaryKey(projectKey);
  } catch (failure) {
    safeLog('sonioxKeyFailed', [failure instanceof SonioxFailure ? failure.status : 0]);
    return { statusCode: 502 };
  }
  safeLog('keyIssued');
  return {
    statusCode: 200,
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ key: key.key, expiresAt: key.expiresAt }),
  };
}

// One feedback (D152): its text alone, under the server's UTC day; 204 when
// kept, nothing in the reply.
async function takeFeedback(event: DoorEvent, deps: DoorDeps): Promise<Reply> {
  const parsed = parseFeedback(bodyOf(event));
  if ('refused' in parsed) {
    safeLog('feedbackRefused', [parsed.refused]);
    return { statusCode: parsed.refused };
  }
  try {
    await deps.keepFeedback(utcDay(deps.now()), parsed.text);
  } catch {
    safeLog('feedbackFailed');
    return { statusCode: 502 };
  }
  safeLog('feedbackKept');
  return { statusCode: 204 };
}

const json = (body: unknown): Reply => ({ statusCode: 200, headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });

// One night's painting (D162): the setting's words, BFL's key, the painting;
// 200 with the JPEG alone. Its cost alone is logged (R3).
async function givePainting(event: DoorEvent, deps: DoorDeps): Promise<Reply> {
  const parsed = parsePainting(bodyOf(event));
  if ('refused' in parsed) {
    safeLog('paintingRefused', [parsed.refused]);
    return { statusCode: parsed.refused };
  }
  let bflKey: string;
  try {
    bflKey = await deps.readParameter(BFL_KEY_PARAMETER);
  } catch {
    safeLog('parameterFailed');
    return { statusCode: 500 };
  }
  let painted: Painted;
  try {
    painted = await deps.paintNight(bflKey, parsed.scenery);
  } catch (failure) {
    safeLog('paintingFailed', [failure instanceof PaintingFailure ? failure.code : -7]);
    return { statusCode: 502 };
  }
  safeLog('paintingGiven', [painted.cost]);
  return {
    statusCode: 200,
    headers: { 'content-type': 'image/jpeg' },
    body: painted.jpeg.toString('base64'),
    isBase64Encoded: true,
  };
}

// A telling cleaned: 200 with the dreams and the call; counts alone logged.
async function giveMirror(event: DoorEvent, deps: DoorDeps): Promise<Reply> {
  const parsed = parseMirror(bodyOf(event));
  if ('refused' in parsed) {
    safeLog('mirrorRefused', [parsed.refused]);
    return { statusCode: parsed.refused };
  }
  let mirrored: Mirrored;
  try {
    mirrored = await deps.mirrorNight(parsed.request);
  } catch (failure) {
    safeLog('mirrorFailed', [failureCode(failure)]);
    return { statusCode: failureStatus(failure) };
  }
  safeLog('mirrorGiven', [mirrored.dreams.length, mirrored.spoken, mirrored.dropped]);
  return json({ dreams: mirrored.dreams, usage: mirrored.usage });
}

// What the dreamer said at the mirror: 200 with the operations, the words left
// unplaced and the call; the count of operations and whether the answer failed
// whole logged, never a word (R3).
async function giveCorrection(event: DoorEvent, deps: DoorDeps): Promise<Reply> {
  const parsed = parseCorrection(bodyOf(event));
  if ('refused' in parsed) {
    safeLog('correctionRefused', [parsed.refused]);
    return { statusCode: parsed.refused };
  }
  let corrected: Corrected;
  try {
    corrected = await deps.correctNight(parsed.request);
  } catch (failure) {
    safeLog('correctionFailed', [failureCode(failure)]);
    return { statusCode: failureStatus(failure) };
  }
  safeLog('correctionGiven', [corrected.ops.length, corrected.invalid ? 1 : 0]);
  return json({ ops: corrected.ops, unapplied: corrected.unapplied, usage: corrected.usage });
}

// One turn of the night: 200 with the answer, which instruction made it and
// the call; numbers alone logged, never a word (R3).
async function giveNight(event: DoorEvent, deps: DoorDeps): Promise<Reply> {
  const parsed = parseNight(bodyOf(event));
  if ('refused' in parsed) {
    safeLog('nightRefused', [parsed.refused]);
    return { statusCode: parsed.refused };
  }
  let given: NightReply;
  try {
    given = await deps.converse(parsed.request);
  } catch (failure) {
    safeLog('nightFailed', [failureCode(failure)]);
    return { statusCode: failureStatus(failure) };
  }
  const { answer } = given;
  safeLog('nightGiven', [
    WANTS.indexOf(parsed.request.want),
    ['questions', 'readings', 'reply'].indexOf(answer.kind),
    answer.kind === 'questions' ? answer.questions.length : answer.kind === 'readings' ? answer.readings.length : 1,
  ]);
  return json(given);
}

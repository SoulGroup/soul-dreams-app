// The front door (head's message 14; D71; D152; head's message 33): a
// Lambda function URL with no authentication of its own, and the beta key
// checked here. POST / with the beta key as a bearer token gets a
// short-lived Soniox key; POST /feedback with it keeps one feedback
// (feedback.ts); POST /reading with it reads one night (reading.ts); POST
// /painting with it paints one night's picture from nothing of the night
// (painting.ts, D162); POST /mirror reads a night's dreams back and POST
// /opening asks its next turn (opening.ts, D164); POST /reflection
// reflects one hand-over of the close (reflection.ts, D171); POST
// /correction turns what the dreamer said at the mirror into operations
// (correction.ts, step B); anything else
// gets nothing. It reads the method, the path and one header, and the body only
// for feedback, a reading, a painting, a mirror, an opening, a correction and a
// reflection, after the key: never the caller's network address or any other
// header. It logs codes and numbers only (R3, R4).
import { isBetaKeyShape, sameKey } from './beta-key.ts';
import { type Corrected, type CorrectionRequest, parseCorrection } from './correction.ts';
import { failureCode } from './failure-code.ts';
import { parseFeedback, utcDay } from './feedback.ts';
import { type Mirrored, type MirrorRequest, type Opened, type OpeningRequest, parseMirror, parseOpening } from './opening.ts';
import { PaintingFailure, paintingRefused, type Painted } from './painting.ts';
import { BETA_KEY_PARAMETER, BFL_KEY_PARAMETER, SONIOX_KEY_PARAMETER } from './parameter-names.ts';
import { parseReading, type Read, type ReadingRequest } from './reading.ts';
import type { Call } from './models.ts';
import { type KeptLongerRequest, parseKeptLonger } from './kept-longer.ts';
import { parseQuestions, type Questioned, type QuestionsRequest } from './questions-live.ts';
import { parseReflection, type Reflected, type ReflectionRequest } from './reflection.ts';
import { safeLog } from './safe-log.ts';
import { SonioxFailure, type TemporaryKey } from './soniox.ts';
import { NEXT_KINDS } from './turns.ts';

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
  /** One night's readings and the calls that made them (head's messages 33, 34). */
  readonly readNight: (request: ReadingRequest) => Promise<Read>;
  /** One night's painting, with BFL's key (D162). */
  readonly paintNight: (bflKey: string) => Promise<Painted>;
  /** One night's dreams read back, and the call (D164). */
  readonly mirrorNight: (request: MirrorRequest) => Promise<Mirrored>;
  /** One night's next turn in the opening, and the call (D164). */
  readonly openNight: (request: OpeningRequest) => Promise<Opened>;
  /** One hand-over's reflection or the empty case, and the call (D171). */
  readonly reflectNight: (request: ReflectionRequest) => Promise<Reflected>;
  /** One read night's three reflective questions, or none where they failed twice, and the calls (message 66). */
  readonly questionNight: (request: QuestionsRequest) => Promise<Questioned>;
  /** The ids of the sentences Z picks to keep longer, and the calls (head's message 72). */
  readonly keptNight: (request: KeptLongerRequest) => Promise<{ ids: string[]; usage: readonly Call[] }>;
  /** What the dreamer said at the mirror as operations, and the call (step B). */
  readonly correctNight: (request: CorrectionRequest) => Promise<Corrected>;
  readonly now: () => Date;
  /** The beta key's name in Parameter Store: this deployment's own (D180); the testers' server's when none. */
  readonly betaKeyParameter?: string;
}

const BEARER = 'Bearer ';
const PATHS = new Set(['/', '/feedback', '/reading', '/painting', '/mirror', '/opening', '/reflection', '/questions', '/kept', '/correction']);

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
  if (path === '/opening') return giveOpening(event, deps);
  if (path === '/reflection') return giveReflection(event, deps);
  if (path === '/questions') return giveQuestions(event, deps);
  if (path === '/kept') return giveKept(event, deps);
  if (path === '/correction') return giveCorrection(event, deps);
  return path === '/reading' ? giveReading(event, deps) : givePainting(event, deps);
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

// One night's readings (head's messages 33, 34): the night as sent, to the
// readings step; 200 with the readings, the band (D171) and each call's counts and cost,
// nothing else in the reply. Numbers alone are logged, never a word (R3).
async function giveReading(event: DoorEvent, deps: DoorDeps): Promise<Reply> {
  const parsed = parseReading(bodyOf(event));
  if ('refused' in parsed) {
    safeLog('readingRefused', [parsed.refused]);
    return { statusCode: parsed.refused };
  }
  let read: Read;
  try {
    read = await deps.readNight(parsed.request);
  } catch (failure) {
    safeLog('readingFailed', [failureCode(failure)]);
    return { statusCode: 502 };
  }
  safeLog('readingGiven', [read.readings.length]);
  return {
    statusCode: 200,
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ readings: read.readings, band: read.band, usage: read.usage }),
  };
}

// One night's painting (D162): a request holding nothing, BFL's key, the
// painting; 200 with the JPEG alone. Its cost alone is logged (R3).
async function givePainting(event: DoorEvent, deps: DoorDeps): Promise<Reply> {
  const refused = paintingRefused(bodyOf(event));
  if (refused !== null) {
    safeLog('paintingRefused', [refused]);
    return { statusCode: refused };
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
    painted = await deps.paintNight(bflKey);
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

// One night's dreams read back (D164): 200 with the dreams, step A's
// splits (D174) and the call; the count alone logged, never a word (R3).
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
    return { statusCode: 502 };
  }
  safeLog('mirrorGiven', [mirrored.dreams.length]);
  return {
    statusCode: 200,
    headers: { 'content-type': 'application/json' },
    // No splits, no key: a phone built before D174 takes only dreams and usage.
    body: JSON.stringify({
      dreams: mirrored.dreams,
      ...(mirrored.splits.length > 0 ? { splits: mirrored.splits } : {}),
      ...(mirrored.lines === undefined ? {} : { lines: mirrored.lines }),
      usage: mirrored.usage,
    }),
  };
}

// One night's next turn in the opening (D164): 200 with the turn and the
// call; two numbers logged, never a word (R3).
async function giveOpening(event: DoorEvent, deps: DoorDeps): Promise<Reply> {
  const parsed = parseOpening(bodyOf(event));
  if ('refused' in parsed) {
    safeLog('openingRefused', [parsed.refused]);
    return { statusCode: parsed.refused };
  }
  let opened: Opened;
  try {
    opened = await deps.openNight(parsed.request);
  } catch (failure) {
    safeLog('openingFailed', [failureCode(failure)]);
    return { statusCode: 502 };
  }
  safeLog('openingGiven', [parsed.request.turns.length, NEXT_KINDS.indexOf(opened.next.kind)]);
  return {
    statusCode: 200,
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ next: opened.next, usage: opened.usage, ...(opened.state === undefined ? {} : { state: opened.state }) }),
  };
}

// One hand-over's reflection (D171; Q1): the whitelisted request, to the
// reflection step; 200 with the reflection or null and the call; the count
// already given logged, never a word (R3).
async function giveReflection(event: DoorEvent, deps: DoorDeps): Promise<Reply> {
  const parsed = parseReflection(bodyOf(event));
  if ('refused' in parsed) {
    safeLog('reflectionRefused', [parsed.refused]);
    return { statusCode: parsed.refused };
  }
  let reflected: Reflected;
  try {
    reflected = await deps.reflectNight(parsed.request);
  } catch (failure) {
    safeLog('reflectionFailed', [failureCode(failure)]);
    return { statusCode: 502 };
  }
  safeLog('reflectionGiven', [parsed.request.read ? parsed.request.responses.length : parsed.request.given]);
  return {
    statusCode: 200,
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ reflection: reflected.reflection, left_out: reflected.leftOut === true, ...(reflected.grounding === undefined ? {} : { grounding: reflected.grounding }), usage: reflected.usage }),
  };
}

// One read night's reflective questions (message 66): the whitelisted request to V; 200 with the three questions or null
// where they failed twice (never an error for that) and the calls; whether three came logged, never a word (R3).
async function giveQuestions(event: DoorEvent, deps: DoorDeps): Promise<Reply> {
  const parsed = parseQuestions(bodyOf(event));
  if ('refused' in parsed) {
    safeLog('questionsRefused', [parsed.refused]);
    return { statusCode: parsed.refused };
  }
  let questioned: Questioned;
  try {
    questioned = await deps.questionNight(parsed.request);
  } catch (failure) {
    safeLog('questionsFailed', [failureCode(failure)]);
    return { statusCode: 502 };
  }
  safeLog('questionsGiven', [questioned.questions === null ? 0 : 1]);
  return {
    statusCode: 200,
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ questions: questioned.questions, ...(questioned.grounding === undefined ? {} : { grounding: questioned.grounding }), usage: questioned.usage }),
  };
}

// The sentences Z judges (head's message 72): the whitelisted request, to Z and Z-check; 200 with the ids to keep longer
// and the calls; how many came logged, never a word (R3).
async function giveKept(event: DoorEvent, deps: DoorDeps): Promise<Reply> {
  const parsed = parseKeptLonger(bodyOf(event));
  if ('refused' in parsed) {
    safeLog('keptRefused', [parsed.refused]);
    return { statusCode: parsed.refused };
  }
  let judged: { ids: string[]; usage: readonly Call[] };
  try {
    judged = await deps.keptNight(parsed.request);
  } catch (failure) {
    safeLog('keptFailed', [failureCode(failure)]);
    return { statusCode: 502 };
  }
  safeLog('keptGiven', [judged.ids.length]);
  return { statusCode: 200, headers: { 'content-type': 'application/json' }, body: JSON.stringify({ ids: judged.ids, usage: judged.usage }) };
}

// What the dreamer said at the mirror (step B): 200 with the operations,
// the words left unplaced and the call; the count of operations and whether
// the answer failed whole logged, never a word (R3).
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
    return { statusCode: 502 };
  }
  safeLog('correctionGiven', [corrected.ops.length, corrected.invalid ? 1 : 0]);
  return {
    statusCode: 200,
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ ops: corrected.ops, unapplied: corrected.unapplied, usage: corrected.usage }),
  };
}

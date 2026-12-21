// The whole-night script (D187): each invented night, through the DEPLOYED
// Cohort 0 server's own routes, as the phone sends them: the mirror, the
// opening's rounds (each answered from the night's script in
// fixtures/invented-nights.json), the readings, the close's reflection, the three
// reflective questions and the response to a write that answers them.
// What each route said, with its status, its time and the calls' counts and
// costs, goes into a folder to a night (never a log: the log gets numbers
// only, R3); the key is only a bearer, and nothing else identifies the caller
// (R4). The server runs one setup (models.ts ACTIVE): --setup names the one
// expected, and each call's model is checked against it. Run through run.ts
// with --live; the owner only (R13).
import { CLAUDE_NAMES, type ModelName, STEPS, type Step } from '../src/models.ts';
import { safeLog } from '../src/safe-log.ts';

// Append only: the routes' places are logged as numbers.
export const ROUTES = ['mirror', 'opening', 'reading', 'reflection', 'questions'] as const;
export type Route = (typeof ROUTES)[number];

/** More turns than the opening ever asks: a server that never ends it fails the night. */
const MAX_TURNS = 12;
/** A little over the function's own five minutes (D182). */
const WAIT_MS = 310_000;

export interface NightFixture {
  readonly key: string;
  readonly lang: 'en' | 'sv';
  readonly dreams: readonly string[];
}

/** What the dreamer says in a night: one answer to each round, the words written at the close (the bridge retired as a turn, message 73). */
export interface Scripted {
  readonly answers: {
    /** One answer to each round, in the order asked; the last again if more come. */
    readonly rounds: readonly string[];
    /** The one answer to the reflective questions (head's message 65: an answer field, open). */
    readonly reflective: string;
  };
  readonly writes: readonly string[];
}

export interface Reply {
  readonly status: number;
  /** The answer's JSON, or null where it was none. */
  readonly body: unknown;
  readonly ms: number;
  /** Where no answer came (status 0): the error's kind and code, never its message. */
  readonly error?: string;
}

export type Send = (route: Route, body: unknown) => Promise<Reply>;

export interface NightDeps {
  readonly send: Send;
  readonly nights: readonly NightFixture[];
  readonly scripted: Readonly<Record<string, Scripted>>;
  /** The setup the server is expected to run. */
  readonly setup: 'A' | 'B';
  /** The model that setup names for a step; undefined where it names none. */
  readonly expected: (step: Step) => ModelName | undefined;
  /** The first night's seed; each next night's is one more. */
  readonly seed: number;
  /** Where what the server said goes: a file, never the log. */
  readonly save: (night: string, name: string, value: unknown) => void;
  /** Only these nights, by key; all by default. */
  readonly only?: readonly string[];
}

export interface NightResult {
  readonly nights: number;
  readonly failed: number;
  /** Calls made by a model the setup does not name for their step. */
  readonly mismatched: number;
}

const record = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null && !Array.isArray(x);
const filled = (x: unknown): x is string => typeof x === 'string' && x.trim() !== '';
const texts = (x: unknown): x is string[] => Array.isArray(x) && x.length > 0 && x.every(filled);

/** The scripts in the fixtures' `scripted`, each whole; any blank or missing part refuses all (`no-script`). */
export function scriptedOf(x: unknown): Record<string, Scripted> {
  if (!record(x)) throw new Error('no-script');
  const all: Record<string, Scripted> = {};
  for (const [key, value] of Object.entries(x)) {
    if (!record(value) || !record(value['answers']) || !texts(value['writes'])) throw new Error('no-script');
    const a = value['answers'];
    if (!texts(a['rounds']) || !filled(a['reflective'])) throw new Error('no-script');
    all[key] = { answers: { rounds: a['rounds'], reflective: a['reflective'] }, writes: value['writes'] };
  }
  return all;
}

/** The beta key in a define file's JSON (`BETA_KEY`, as the app's builds read it); never named in an error. */
export function keyFrom(text: string): string {
  let json: unknown;
  try {
    json = JSON.parse(text);
  } catch {
    throw new Error('no-key');
  }
  const key = record(json) ? json['BETA_KEY'] : undefined;
  if (!filled(key)) throw new Error('no-key');
  return key;
}

/** A failed request's kind and code (its name, and its cause's code where it has one): never a message. */
export function errorKind(failure: unknown): string {
  if (!(failure instanceof Error)) return 'unknown';
  const cause = (failure as { cause?: unknown }).cause;
  const code = typeof cause === 'object' && cause !== null ? (cause as { code?: unknown }).code : undefined;
  return typeof code === 'string' ? `${failure.name} ${code}` : failure.name;
}

/** The kinds of failed request that are the connection's, never the server's answer or a wait running out. */
export const CONNECTION = /^TypeError (UND_ERR_CONNECT_TIMEOUT|UND_ERR_SOCKET|ECONNRESET|ECONNREFUSED|EPIPE|ENOTFOUND|EAI_AGAIN|ENETUNREACH|EHOSTUNREACH)$/;

/** How long a connection error waits before its one more try. */
export const RETRY_AFTER_MS = 5000;

export const sleep = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * The server's route as the phone calls it: a POST with the key as a bearer and nothing else of the caller. A
 * connection error (a connect timeout, a socket reset; never an answer, never a wait running out) is tried once more
 * after five seconds and logged, so a flaky network does not spoil a run (D199).
 */
export function makeSend(server: string, key: string, fetchFn: typeof fetch, pause: (ms: number) => Promise<void> = sleep): Send {
  return async (route, body) => {
    const started = Date.now();
    const once = async (): Promise<Reply> => {
      try {
        const response = await fetchFn(new URL(route, server).toString(), {
          method: 'POST',
          headers: { authorization: `Bearer ${key}`, 'content-type': 'application/json' },
          body: JSON.stringify(body),
          signal: AbortSignal.timeout(WAIT_MS),
        });
        let json: unknown = null;
        try {
          json = JSON.parse(await response.text());
        } catch {
          json = null;
        }
        return { status: response.status, body: json, ms: Date.now() - started };
      } catch (failure) {
        return { status: 0, body: null, ms: Date.now() - started, error: errorKind(failure) };
      }
    };
    const first = await once();
    if (first.status !== 0 || first.error === undefined || !CONNECTION.test(first.error)) return first;
    safeLog('connectionRetry', [ROUTES.indexOf(route)]);
    await pause(RETRY_AFTER_MS);
    return once();
  };
}

/** A recording cut before each start phrase found in it, in order, as the phone cuts at the mirror. */
export function cut(text: string, starts: readonly string[]): string[] {
  const at: number[] = [];
  let from = 0;
  for (const start of starts) {
    const i = filled(start) ? text.indexOf(start, from) : -1;
    if (i > 0) {
      at.push(i);
      from = i + 1;
    }
  }
  const edges = [0, ...at, text.length];
  return edges.slice(1).map((end, n) => text.slice(edges[n], end).trim()).filter((piece) => piece !== '');
}

interface Counted {
  readonly step: string;
  readonly model: string;
  readonly input: number;
  readonly output: number;
  readonly cacheRead: number;
  readonly cacheWrite: number;
  readonly cost: number;
}

const whole = (x: unknown): x is number => typeof x === 'number' && Number.isFinite(x);

function callsOf(body: unknown): Counted[] {
  const usage = record(body) ? body['usage'] : undefined;
  if (!Array.isArray(usage)) return [];
  return usage.filter(
    (c): c is Counted =>
      record(c) && typeof c['step'] === 'string' && typeof c['model'] === 'string' && whole(c['input']) && whole(c['output']) && whole(c['cacheRead']) && whole(c['cacheWrite']) && whole(c['cost']),
  );
}

/** Runs each night, one after the other: its files and its summary saved, its counts in the log as numbers. */
export async function runNights(deps: NightDeps): Promise<NightResult> {
  const chosen = (deps.only ?? deps.nights.map((n) => n.key)).map((key) => {
    const at = deps.nights.findIndex((n) => n.key === key);
    if (at < 0) throw new Error('no-night');
    return { night: deps.nights[at] as NightFixture, index: at };
  });
  if (chosen.some(({ night }) => deps.scripted[night.key] === undefined)) throw new Error('no-script');
  let failed = 0;
  let mismatched = 0;
  for (const { night, index } of chosen) {
    const script = deps.scripted[night.key] as Scripted;
    const seed = deps.seed + index;
    const steps: { route: Route; name: string; status: number; ms: number }[] = [];
    const wrong: { step: string; model: string; expected: string }[] = [];
    const total = { calls: 0, input: 0, output: 0, cacheRead: 0, cacheWrite: 0, cost: 0 };
    // One route: saved whole, its calls counted; its answer, or null when it failed.
    const hop = async (route: Route, body: Record<string, unknown>, name: string): Promise<Record<string, unknown> | null> => {
      const reply = await deps.send(route, body);
      steps.push({ route, name, status: reply.status, ms: reply.ms });
      for (const c of callsOf(reply.body)) {
        total.calls++;
        total.input += c.input;
        total.output += c.output;
        total.cacheRead += c.cacheRead;
        total.cacheWrite += c.cacheWrite;
        total.cost += c.cost;
        safeLog('scriptStep', [STEPS.indexOf(c.step as Step), CLAUDE_NAMES.indexOf(c.model as (typeof CLAUDE_NAMES)[number]), index, c.input, c.output, c.cost]);
        const expected = deps.expected(c.step as Step);
        if (expected !== undefined && expected !== c.model) wrong.push({ step: c.step, model: c.model, expected });
      }
      const whole = reply.status === 200 && record(reply.body);
      if (!whole) safeLog('routeFailed', [ROUTES.indexOf(route), index, reply.status]);
      // Saved after the route's own log lines, so a folder of lines holds the route that made them.
      deps.save(night.key, name, { status: reply.status, ms: reply.ms, body: reply.body, ...(reply.error === undefined ? {} : { error: reply.error }) });
      return whole ? (reply.body as Record<string, unknown>) : null;
    };
    const done = await oneNight(night, script, seed, hop);
    mismatched += wrong.length;
    if (!done) failed++;
    deps.save(night.key, 'summary', { night: night.key, setup: deps.setup, seed, done, steps, ...total, mismatched: wrong });
  }
  safeLog('scriptEnd', [chosen.length, failed]);
  return { nights: chosen.length, failed, mismatched };
}

type Hop = (route: Route, body: Record<string, unknown>, name: string) => Promise<Record<string, unknown> | null>;

/** One night's four routes; whether it went through whole. */
async function oneNight(night: NightFixture, script: Scripted, seed: number, hop: Hop): Promise<boolean> {
  const { lang } = night;
  const mirrored = await hop('mirror', { lang, dreams: night.dreams }, 'mirror');
  if (mirrored === null || !texts(mirrored['dreams'])) return false;
  const splits = Array.isArray(mirrored['splits']) ? mirrored['splits'] : [];
  const dreams = mirrored['dreams'].flatMap((text, place) => {
    const starts = splits.flatMap((s) => (record(s) && s['recording'] === place && Array.isArray(s['starts']) ? (s['starts'] as unknown[]).filter(filled) : []));
    return cut(text, starts);
  });
  // The answered turns as the phone sends them (message 66): a round carries its questions as shown and its one answer.
  const turns: Record<string, unknown>[] = [];
  let state: unknown;
  let rounds = 0;
  for (;;) {
    if (turns.length >= MAX_TURNS) return false;
    const body: Record<string, unknown> = { lang, dreams, turns, kept: [], seed, ...(state === undefined ? {} : { state }) };
    const opened = await hop('opening', body, `opening-${turns.length + 1}`);
    if (opened === null || !record(opened['next'])) return false;
    if ('state' in opened) state = opened['state'];
    const { kind } = opened['next'];
    if (kind === 'readings') break;
    if (kind === 'round') {
      const asked = opened['next']['questions'];
      if (!Array.isArray(asked) || asked.length === 0 || asked.length > 3 || !asked.every((q) => record(q) && filled(q['kind']) && filled(q['question']))) return false;
      const acknowledgement = opened['next']['acknowledgement'];
      const answer = script.answers.rounds[Math.min(rounds++, script.answers.rounds.length - 1)] as string;
      turns.push({
        kind,
        questions: asked.map((q, i) => ({ n: i + 1, kind: (q as Record<string, unknown>)['kind'], question: (q as Record<string, unknown>)['question'] })),
        acknowledgement: filled(acknowledgement) ? acknowledgement : null,
        answer,
      });
    } else return false;
  }
  const read = await hop('reading', { lang, dreams, kept: [], turns, seed, ...(state === undefined ? {} : { state }) }, 'reading');
  if (read === null || !Array.isArray(read['readings'])) return false;
  // Each reading as the phone sends it back, with the hidden concepts' names the readings carried (the floors need them).
  const readings = read['readings'].filter(record).map((r) => ({
    ...(Array.isArray(r['concepts']) ? { concepts: r['concepts'] } : {}),
    lens: r['lens'],
    text: r['text'],
    kind: typeof r['kind'] === 'string' ? r['kind'] : 'reading',
  }));
  // The night's inventory words, as the opening kept them (D201, question 31): the images' words, none where it kept none.
  const images = record(state) && Array.isArray(state['images']) ? state['images'].filter(record).map((i) => i['word']).filter(filled) : [];
  const first = await hop('reflection', { read: true, lang, dreams, writes: script.writes, from: 0, responses: [], inventory: images, readings, marks: [], quoted: [] }, 'reflection');
  if (first === null) return false;
  const shown = record(first['reflection']) && filled(first['reflection']['text']) ? first['reflection']['text'] : null;
  // The reflective questions are for a read night: one that shows no reading has none to ask (the phone does not ask).
  if (!readings.some((r) => r.kind !== 'decline')) return true;
  // Where none came, the night ends here (they are left out, never an error).
  const marked = first['grounding'] === true;
  const questioned = await hop('questions', { lang, dreams, readings, writes: script.writes, reflection: shown, inventory: images, grounding_offered: marked }, 'questions');
  if (questioned === null) return false;
  const questions = questioned['questions'];
  if (questions === null) return true;
  if (!Array.isArray(questions) || questions.length < 1 || questions.length > 3 || !questions.every(filled)) return false;
  // The write that answers them gets a response of its own: every write is answered, no count (message 72).
  const writes = [...script.writes, script.answers.reflective];
  const answered = await hop(
    'reflection',
    {
      read: true,
      lang,
      dreams,
      writes,
      from: script.writes.length,
      responses: shown === null ? [] : [shown],
      inventory: images,
      readings,
      marks: [],
      quoted: [],
      questions,
      // The plain possibility: due once V has shown and no turn marked grounding.
      grounding_due: !marked && questioned['grounding'] !== true,
    },
    'reflection-answer',
  );
  return answered !== null;
}

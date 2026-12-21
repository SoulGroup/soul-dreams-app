// The orchestration's engine (head's message 48 item 4; the plan's Task 7):
// one entry of the settings table run as the table says. Its answer is read
// strictly as the JSON its file's OUTPUT asks for; its check entry, where it
// has one, judges the answer; a failed answer or check is composed again
// once where the table says so, and otherwise falls to the entry's own
// fallback, which the caller chooses (a stand-in line, silence, "inventory
// unknown"): a fallback is never the route's failure. A model failure (an
// HTTP status, no answer in time, a refusal, a cut) is one failed try; any
// other error (no instructions, a mark left unfilled, a fill missing) is a
// fault of the build and fails the route. Every call is counted, a retry's
// and a check's included. Nothing here keeps a word; it logs numbers only,
// the step's place and why a try was refused (R3, D190).
import { type Call, ModelFailure, STEPS, type Step } from './models.ts';
import { safeLog } from './safe-log.ts';

/**
 * Asks one entry of the table: its system prompt built from the copies
 * (steps-table.ts systemOf), its run-time fills put in, any fixed user
 * blocks (a lens's sections) after it, and [words], the request's tail.
 */
export type Asker = (
  id: string,
  words: string,
  more?: { readonly fills?: Readonly<Record<string, string>>; readonly blocks?: readonly string[]; readonly system?: readonly string[] },
) => Promise<{ text: string; call: Call }>;

/** A run's value, or null where it fell to its fallback; and every call it made. */
export interface Ran<T> {
  readonly value: T | null;
  readonly calls: readonly Call[];
}

/** [text] as one JSON object, or null. */
export function objectIn(text: string): Record<string, unknown> | null {
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    return null;
  }
  return typeof parsed === 'object' && parsed !== null && !Array.isArray(parsed) ? (parsed as Record<string, unknown>) : null;
}

export const isRecord = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null && !Array.isArray(x);
export const keysOf = (x: Record<string, unknown>): string => Object.keys(x).sort().join();
export const filled = (x: unknown): x is string => typeof x === 'string' && x.trim() !== '';

/** A check entry's verdict on a value: its id, its tail, and whether its answer passes (null when unreadable). */
export interface Check<T> {
  readonly id: string;
  readonly words: (value: T) => string;
  /** The request's fixed user blocks, where it has any (a check given a tradition's account). */
  readonly more?: (value: T) => Parameters<Asker>[2];
  readonly passes: (answer: Record<string, unknown>) => boolean | null;
}

/** One entry as the orchestration runs it. */
export interface Rule<T> {
  readonly id: string;
  readonly words: string;
  readonly fills?: Readonly<Record<string, string>>;
  readonly blocks?: readonly string[];
  /** Its answer, read strictly as its OUTPUT; null when not of that shape or failing a mechanical check. */
  readonly parse: (answer: Record<string, unknown>) => T | null;
  readonly check?: Check<T>;
  /** 2 where the table says "composed again once", else 1. */
  readonly tries: 1 | 2;
}

/**
 * A broken rule as a check names it since message 63: its id and its reason; since message 66 the round's and the
 * reflective questions' checks add the number of the question it is about (0: the round as a whole).
 */
const brokenRule = (b: unknown): b is { id: string; reason: string } =>
  isRecord(b) &&
  (keysOf(b) === 'id,reason' || (keysOf(b) === 'id,question,reason' && Number.isInteger(b['question']) && (b['question'] as number) >= 0)) &&
  typeof b['id'] === 'string' &&
  typeof b['reason'] === 'string';

/**
 * The verdict `{"pass": true|false, "broken": [...]}`, read strictly: pass, fail, or null. A broken rule is a string
 * (the checks not yet changed) or an `{id, reason}` (the changed ones, message 63).
 */
export function passOf(answer: Record<string, unknown>): boolean | null {
  const { pass, broken } = answer;
  if (typeof pass !== 'boolean' || !Array.isArray(broken) || !broken.every((b) => typeof b === 'string' || brokenRule(b))) return null;
  if (Object.keys(answer).some((k) => k !== 'pass' && k !== 'broken' && k !== 'should_hold')) return null;
  if ('should_hold' in answer && typeof answer['should_hold'] !== 'boolean') return null;
  return pass && broken.length === 0;
}

/** The ids a verdict names (a string's own words where it names strings), in its order, once each. Never the reasons. */
export function brokenIds(answer: Record<string, unknown> | null): string[] {
  const broken = answer?.['broken'];
  if (!Array.isArray(broken)) return [];
  const ids = broken.flatMap((b: unknown): string[] => (typeof b === 'string' ? [b] : brokenRule(b) ? [b.id] : [])).filter((id) => id.trim() !== '');
  return [...new Set(ids)];
}

/**
 * [words], the request's tail, with the file of the rules a last try broke put last (head's message 63: the
 * recomposition's block, after the night's words, on the second try only): the file's mark filled with one line a rule.
 */
export function recomposed(words: string, file: string, lines: readonly string[]): string {
  if (!file.includes('{{broken_rules}}')) throw new Error('no-recompose');
  return `${words}\n\n${file.replace('{{broken_rules}}', () => lines.join('\n'))}`;
}

// A step's place in STEPS, or -1; the number a log may carry for it.
const placeOf = (id: string): number => STEPS.indexOf(id as Step);

/** A try refused, as numbers: the step's place, the kind (see safe-log.ts), and any more (D192). */
export function refusal(id: string, kind: number, ...more: number[]): void {
  safeLog('answerRefused', [placeOf(id), kind, ...more]);
}

// Whether a check's verdict passes; a verdict unreadable (2) or a no (3) is logged as a number (D190).
function verdictRead<T>(check: Check<T>, verdict: Record<string, unknown>): boolean {
  const passed = check.passes(verdict);
  if (passed !== true) safeLog('answerRefused', [placeOf(check.id), passed === null ? 2 : 3]);
  return passed === true;
}

// One call: its answer as an object, or null where the model failed (one
// failed try); any other error is the build's and goes on.
async function asked(ask: Asker, id: string, words: string, more: Parameters<Asker>[2], calls: Call[]): Promise<Record<string, unknown> | null> {
  try {
    const { text, call } = await ask(id, words, more);
    calls.push(call);
    const answer = objectIn(text);
    if (answer === null) safeLog('answerRefused', [placeOf(id), 0, text.length, text.charCodeAt(0) || 0, text.charCodeAt(text.length - 1) || 0]);
    return answer;
  } catch (failure) {
    if (failure instanceof ModelFailure) {
      if (failure.call !== undefined) calls.push(failure.call);
      return null;
    }
    throw failure;
  }
}

/** Runs [rule]: its entry, its check, again once where the table says so; its value or null, and every call. */
export async function run<T>(ask: Asker, rule: Rule<T>): Promise<Ran<T>> {
  const calls: Call[] = [];
  for (let attempt = 0; attempt < rule.tries; attempt++) {
    const answer = await asked(ask, rule.id, rule.words, { fills: rule.fills, blocks: rule.blocks }, calls);
    const value = answer === null ? null : rule.parse(answer);
    if (answer !== null && value === null) safeLog('answerRefused', [placeOf(rule.id), 1]);
    if (value === null) continue;
    if (rule.check === undefined) return { value, calls };
    const verdict = await asked(ask, rule.check.id, rule.check.words(value), {}, calls);
    if (verdict !== null && verdictRead(rule.check, verdict)) return { value, calls };
  }
  return { value: null, calls };
}

/** Runs a check alone on a value made elsewhere (N-check again after O): whether it passed, and its call. */
export async function checked<T>(ask: Asker, check: Check<T>, value: T): Promise<{ passed: boolean; calls: readonly Call[] }> {
  const calls: Call[] = [];
  const verdict = await asked(ask, check.id, check.words(value), check.more?.(value) ?? {}, calls);
  return { passed: verdict !== null && verdictRead(check, verdict), calls };
}

/** Asks one entry once and reads its answer (a check whose answer amends rather than passes); null where it failed. */
export async function once(
  ask: Asker,
  id: string,
  words: string,
  more: Parameters<Asker>[2] = {},
): Promise<{ answer: Record<string, unknown> | null; calls: readonly Call[] }> {
  const calls: Call[] = [];
  const answer = await asked(ask, id, words, more, calls);
  return { answer, calls };
}

// The night's text matched as the files say: code-point exact, any run of
// whitespace matching any run of whitespace (steps.json, A's exact_check).
const squeeze = (s: string): string => s.replace(/\s+/g, ' ').trim();

/** Whether [span] occurs in [text], whitespace runs matching any whitespace run; an empty span never does. */
export function occursIn(span: string, text: string): boolean {
  const s = squeeze(span);
  return s !== '' && squeeze(text).includes(s);
}

/** How many words [text] holds. */
export const wordCount = (text: string): number => (text.trim() === '' ? 0 : text.trim().split(/\s+/).length);

/**
 * Whether [line] holds a word or phrase of [list] (the founder's list,
 * TECH·3 as the inserts carry it: items joined by ", "), as a whole word,
 * ignoring case: the list words' check (R1), the only rule the build holds.
 */
export function holdsListWord(line: string, list: string): boolean {
  const lower = ` ${line.toLowerCase().replace(/[^\p{L}\p{N}'’]+/gu, ' ')} `;
  return list
    .split(', ')
    .map((w) => w.trim().toLowerCase())
    .filter((w) => w !== '')
    .some((w) => lower.includes(` ${w.replace(/[^\p{L}\p{N}'’]+/gu, ' ')} `));
}

/** A seeded order (mulberry32, Fisher and Yates), the same seed giving the same order. */
export function seeded<T>(items: readonly T[], seed: number): T[] {
  let state = seed >>> 0;
  const next = (): number => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1));
    [out[i], out[j]] = [out[j] as T, out[i] as T];
  }
  return out;
}

/** [system] with each run-time fill (`{{name}}`, steps' own) put in from [fills]; one left unfilled is refused. */
export function filledIn(system: string, fills: Readonly<Record<string, string>>): string {
  const text = system.replace(/\{\{([a-z_]+)\}\}/g, (mark, name: string) => fills[name] ?? mark);
  if (/\{\{[a-z_]+\}\}/.test(text)) throw new Error('fills');
  return text;
}

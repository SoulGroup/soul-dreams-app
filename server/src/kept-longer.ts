// Z, the kept-longer choice (head's messages 71 and 72): of the sentences a dreamer wrote that no judgement has yet
// kept or left, Z picks those that state a lasting fact of their life, in their own words; Z-check drops any that fail.
// It runs with the next read night, only with Life Context on, and is the one route that takes the dreamer's sentences
// outside N and U-read: only these, with an id the phone makes up for the call alone, a date as people say it and the
// words; no dream, no composed line (steps.json, Z's request layout). Failing twice, nothing is picked and the
// sentences are judged at the next reading. Nothing here logs a sentence (R3).
import type { Call } from './models.ts';
import { type Asker, filled, isRecord, keysOf, once } from './orchestrate.ts';
import { spokenDate } from './returning.ts';
import { READING_BODY_LIMIT } from './reading.ts';

export interface JudgeSentence {
  readonly id: string;
  readonly date: string;
  readonly text: string;
}

export interface KeptLongerRequest {
  readonly sentences: readonly JudgeSentence[];
}

export type ParsedKeptLonger = { readonly request: KeptLongerRequest } | { readonly refused: 400 | 413 };

export const JUDGE_ITEMS = 200;
export const JUDGE_TEXT = 600;
const ID = /^[A-Za-z0-9_-]{1,24}$/;

/** One call's request, as sent; or the status that refuses it. */
export function parseKeptLonger(body: string): ParsedKeptLonger {
  if (body.length > READING_BODY_LIMIT) return { refused: 413 };
  let json: unknown;
  try {
    json = JSON.parse(body);
  } catch {
    return { refused: 400 };
  }
  if (!isRecord(json) || keysOf(json) !== 'sentences') return { refused: 400 };
  const list = json['sentences'];
  if (!Array.isArray(list) || list.length > JUDGE_ITEMS) return { refused: 400 };
  const sentences: JudgeSentence[] = [];
  const seen = new Set<string>();
  for (const item of list as unknown[]) {
    if (!isRecord(item) || keysOf(item) !== 'date,id,text') return { refused: 400 };
    const { id, date, text } = item;
    if (typeof id !== 'string' || !ID.test(id) || seen.has(id)) return { refused: 400 };
    if (!spokenDate(date) || !filled(text) || text.length > JUDGE_TEXT || /[\r\n]/.test(text)) return { refused: 400 };
    seen.add(id);
    sentences.push({ id, date, text });
  }
  return { request: { sentences } };
}

/** Z's ids, or null where the answer is not exactly `ids`, each a given id, none twice. */
function idsOf(answer: Record<string, unknown>, given: ReadonlySet<string>): string[] | null {
  if (keysOf(answer) !== 'ids') return null;
  const ids = answer['ids'];
  if (!Array.isArray(ids) || !ids.every((i) => typeof i === 'string' && given.has(i)) || new Set(ids).size !== ids.length) return null;
  return ids as string[];
}

/** The ids Z-check fails, or null where its answer is not exactly `fail`, each an id it was given. */
function failedOf(answer: Record<string, unknown>, given: ReadonlySet<string>): string[] | null {
  if (keysOf(answer) !== 'fail') return null;
  const fail = answer['fail'];
  if (!Array.isArray(fail) || !fail.every((i) => typeof i === 'string' && given.has(i))) return null;
  return fail as string[];
}

/** The ids to keep longer, in the order the sentences came, and every call; none where any step failed twice. */
export async function keptLonger(ask: Asker, request: KeptLongerRequest): Promise<{ ids: string[]; usage: readonly Call[] }> {
  const usage: Call[] = [];
  const { sentences } = request;
  if (sentences.length === 0) return { ids: [], usage };
  const all = new Set(sentences.map((s) => s.id));
  let picked: string[] | null = null;
  for (let attempt = 0; attempt < 2 && picked === null; attempt++) {
    const z = await once(ask, 'Z', JSON.stringify({ sentences }));
    usage.push(...z.calls);
    picked = z.answer === null ? null : idsOf(z.answer, all);
  }
  if (picked === null || picked.length === 0) return { ids: [], usage };
  const chosen = sentences.filter((s) => (picked as string[]).includes(s.id));
  // Z-check is given the picked sentences with their ids; one that cannot be read leaves nothing picked.
  const given = new Set(chosen.map((s) => s.id));
  let failed: string[] | null = null;
  for (let attempt = 0; attempt < 2 && failed === null; attempt++) {
    const check = await once(ask, 'Z-check', JSON.stringify({ sentences: chosen }));
    usage.push(...check.calls);
    failed = check.answer === null ? null : failedOf(check.answer, given);
  }
  if (failed === null) return { ids: [], usage };
  const dropped = new Set(failed);
  return { ids: chosen.filter((s) => !dropped.has(s.id)).map((s) => s.id), usage };
}

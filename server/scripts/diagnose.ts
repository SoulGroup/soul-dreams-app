// The Dev diagnosis (head's message 58 item 3; message 63). Each invented night (R2) is run through the real server code in this
// process, against Anthropic, with the reading's rejections counted: which rule of N-check's list, by id, each rejected
// reading broke, and how many rejections the build's own check made against how many the model check made. With
// --checks A the check steps run setup A's models (Opus) on setup B's composers, to see whether Haiku's N-check
// refuses what Opus passes. Counts only in diagnosis.json and the log: a rule's words, a reading's words and a dream's
// words reach neither (R3); the N-check refusals' words go to refusals.json for the export, on invented nights. Run through run.ts with --live; the owner only (R13); never against a real night (R2).
import { createHash } from 'node:crypto';
import type { AnthropicSend } from '../src/anthropic.ts';
import type { Reply } from '../src/door.ts';
import type { ReadingEvent } from '../src/reading-live.ts';
import { provisional } from '../src/provisional.ts';
import { safeLog } from '../src/safe-log.ts';
import type { TableStep } from '../src/steps-table.ts';
import { CONNECTION, errorKind, RETRY_AFTER_MS, ROUTES, sleep } from './night.ts';

export interface Counts {
  /** Rejections of N by the build's own check, and by the code of the check it failed. */
  exact: number;
  exactBy: Record<string, number>;
  /** Rejections of N by the model check, and by the rule's id ('unnamed' where it named none). */
  nCheck: number;
  nCheckBy: Record<string, number>;
  /** The same for the arc (P): the build's own check by code, the model check by id. */
  pExact: number;
  pExactBy: Record<string, number>;
  pCheck: number;
  pCheckBy: Record<string, number>;
}

const emptyCounts = (): Counts => ({ exact: 0, exactBy: {}, nCheck: 0, nCheckBy: {}, pExact: 0, pExactBy: {}, pCheck: 0, pCheckBy: {} });
const bump = (by: Record<string, number>, key: string): void => {
  by[key] = (by[key] ?? 0) + 1;
};

/** An N-check refusal as the export keeps it (head's message 60 item 2; message 63): where, the K entry, the reading, the rules cited with their reasons and clauses. */
export interface Refusal {
  readonly index: number;
  readonly attempt: number;
  readonly entry: NonNullable<ReadingEvent['at']>['entry'];
  readonly reading: string;
  readonly cited: readonly { readonly id: string; readonly reason: string }[];
  /** Each rule named: its id and its clause in check-rule-ids.json; null where the id is not in the file. */
  readonly clauses: readonly { readonly id: string; readonly text: string | null }[];
}

/** What the reading steps' rejections add up to, between one flush and the next; and the N-check refusals kept whole. */
export class Tally {
  private counts: Counts = emptyCounts();
  private refused: Refusal[] = [];
  private readonly clauses: Readonly<Record<string, string>>;
  /** [clauses]: N-check's rules by id, the "N" group of check-rule-ids.json. */
  constructor(clauses: Readonly<Record<string, string>>) {
    this.clauses = clauses;
  }

  hear(event: ReadingEvent): void {
    const c = this.counts;
    switch (event.check) {
      case 'exact':
        c.exact++;
        for (const code of event.broken) bump(c.exactBy, code);
        return;
      case 'P-exact':
        c.pExact++;
        for (const code of event.broken) bump(c.pExactBy, code);
        return;
      case 'P-check':
        c.pCheck++;
        if (event.broken.length === 0) bump(c.pCheckBy, 'unnamed');
        for (const id of event.broken) bump(c.pCheckBy, id);
        return;
      case 'N-check':
        break;
    }
    c.nCheck++;
    if (event.broken.length === 0) bump(c.nCheckBy, 'unnamed');
    for (const id of event.broken) bump(c.nCheckBy, id);
    if (event.at === undefined) return;
    this.refused.push({
      index: event.at.index,
      attempt: event.at.attempt,
      entry: event.at.entry,
      reading: event.at.reading,
      cited: event.cited ?? [],
      clauses: event.broken.map((id) => ({ id, text: Object.hasOwn(this.clauses, id) ? (this.clauses[id] as string) : null })),
    });
  }

  /** What was heard since the last flush, and a fresh start. */
  flush(): Counts {
    const out = this.counts;
    this.counts = emptyCounts();
    return out;
  }

  /** The N-check refusals heard since the last flush, and a fresh start. */
  flushRefusals(): Refusal[] {
    const out = this.refused;
    this.refused = [];
    return out;
  }
}

/** The digest of a night's dreams: what ties a refusals file to its fixture night. */
export const dreamsDigest = (dreams: readonly string[]): string => createHash('sha256').update(JSON.stringify(dreams)).digest('hex');

/** A night's refusals file (beside diagnosis.json): invented nights only, the model that checked, the refusals. */
export function refusalsFile(parts: { night: string; dreams: readonly string[]; model: string; checks: 'A' | 'B'; refusals: readonly Refusal[] }) {
  return { night: parts.night, dreamsDigest: dreamsDigest(parts.dreams), model: parts.model, checks: parts.checks, refusals: parts.refusals };
}

type Door = (event: { rawPath: string; headers: Record<string, string>; body?: string; isBase64Encoded?: boolean; requestContext: { http: { method: string } } }) => Promise<Pick<Reply, 'statusCode'> & { body?: string }>;

/** A fetch that reaches a door in this process: the path, the bearer and the body as the phone sends them, nothing else. */
export function localFetch(door: Door): typeof fetch {
  return (async (input: string | URL | Request, init?: RequestInit) => {
    const headers = new Headers(init?.headers);
    const reply = await door({
      rawPath: new URL(String(input)).pathname,
      headers: { authorization: headers.get('authorization') ?? '' },
      ...(typeof init?.body === 'string' ? { body: init.body } : {}),
      isBase64Encoded: false,
      requestContext: { http: { method: init?.method ?? 'GET' } },
    });
    const body = reply.body ?? '';
    return { status: reply.statusCode, text: async () => body } as Response;
  }) as typeof fetch;
}

/**
 * The table as the deployed server holds it (the provisional overrides, D197), with the check steps' setup B put to
 * their setup A for [checks] A (the Opus checks on the composers' setup B); B alone otherwise.
 */
export function mixedTable(table: readonly TableStep[], checks: 'A' | 'B'): readonly TableStep[] {
  const deployed = provisional(table);
  if (checks === 'B') return deployed;
  return deployed.map((e) => (e.role === 'check' ? { ...e, setups: { A: e.setups.A, B: e.setups.A } } : e));
}

/**
 * The way to the model as the diagnosis sends it: a connection error (a connect timeout, a socket reset; never an
 * answer, never a wait running out) is tried once more after five seconds and logged (`connectionRetry 4`, the place
 * after the four routes), as the night script does for its routes; every error's kind is told to [seen], its name and
 * its cause's code only, never a message. A run once failed five nights at the mirror within a second, and nothing
 * said whether the model refused or the connection failed.
 */
export function retrying(send: AnthropicSend, pause: (ms: number) => Promise<void> = sleep, seen: (kind: string) => void = () => undefined): AnthropicSend {
  return async (url, init) => {
    try {
      return await send(url, init);
    } catch (failure) {
      const kind = errorKind(failure);
      seen(kind);
      if (!CONNECTION.test(kind)) throw failure;
      safeLog('connectionRetry', [ROUTES.length]);
      await pause(RETRY_AFTER_MS);
      try {
        return await send(url, init);
      } catch (again) {
        seen(errorKind(again));
        throw again;
      }
    }
  };
}

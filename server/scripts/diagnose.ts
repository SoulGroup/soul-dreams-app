// The Dev diagnosis (head's message 58 item 3). Each invented night (R2) is run through the real server code in this
// process, against Anthropic, with the reading's rejections counted: which clause of N-check's list each rejected
// reading broke, and how many rejections the build's own check made against how many the model check made. With
// --checks A the check steps run setup A's models (Opus) on setup B's composers, to see whether Haiku's N-check
// refuses what Opus passes. Counts only in diagnosis.json and the log: a rule's words, a reading's words and a dream's
// words reach neither (R3); the N-check refusals' words go to refusals.json for the export, on invented nights. Run through run.ts with --live; the owner only (R13); never against a real night (R2).
import { createHash } from 'node:crypto';
import type { Reply } from '../src/door.ts';
import type { ReadingEvent } from '../src/reading-live.ts';
import { provisional } from '../src/provisional.ts';
import type { TableStep } from '../src/steps-table.ts';

/** N-check's rules as its file lists them: the clauses after "whether it:", split where it says "It also fails if". */
export function clausesOf(file: string): string[] {
  const at = file.indexOf('whether it:');
  if (at < 0) return [];
  const body = file.slice(at + 'whether it:'.length).split(/\n\s*\n/)[0] ?? '';
  return body
    .split(/;\s+|\.\s+It also fails if (?:it )?|\.\s*$/)
    .map((c) => c.trim().replace(/\.$/, ''))
    .filter((c) => c !== '');
}

/** The place in [clauses] of the clause a named rule is, by its words; -1 where it is none of them. */
export function clauseOf(clauses: readonly string[], broken: string): number {
  const b = broken.trim().toLowerCase();
  if (b === '') return -1;
  const found = clauses.findIndex((c) => {
    const l = c.toLowerCase();
    return l.includes(b) || b.includes(l) || (b.length >= 16 && l.startsWith(b.slice(0, 16)));
  });
  return found;
}

export interface Counts {
  /** Rejections by the build's own check, and by the code of the check it failed. */
  exact: number;
  exactBy: Record<string, number>;
  /** Rejections by the model check, and by the clause's place in N-check's list ('none' where it named a rule not in it, 'unnamed' where it named none). */
  nCheck: number;
  nCheckBy: Record<string, number>;
}

/** An N-check refusal as the export keeps it (head's message 60 item 2): where, the K entry, the reading, what N-check cited. */
export interface Refusal {
  readonly index: number;
  readonly attempt: number;
  readonly entry: NonNullable<ReadingEvent['at']>['entry'];
  readonly reading: string;
  readonly cited: readonly string[];
  /** Each cited rule's place in N-check's list and its words there; null both where it is none of them. */
  readonly clauses: readonly { readonly place: number | null; readonly text: string | null }[];
}

/** What the reading steps' rejections add up to, between one flush and the next; and the N-check refusals kept whole. */
export class Tally {
  private counts: Counts = { exact: 0, exactBy: {}, nCheck: 0, nCheckBy: {} };
  private refused: Refusal[] = [];
  private readonly clauses: readonly string[];
  constructor(clauses: readonly string[]) {
    this.clauses = clauses;
  }

  hear(event: ReadingEvent): void {
    const c = this.counts;
    if (event.check === 'exact') {
      c.exact++;
      for (const code of event.broken) c.exactBy[code] = (c.exactBy[code] ?? 0) + 1;
      return;
    }
    c.nCheck++;
    if (event.broken.length === 0) c.nCheckBy['unnamed'] = (c.nCheckBy['unnamed'] ?? 0) + 1;
    for (const b of event.broken) {
      const at = clauseOf(this.clauses, b);
      const name = at < 0 ? 'none' : String(at);
      c.nCheckBy[name] = (c.nCheckBy[name] ?? 0) + 1;
    }
    if (event.at === undefined) return;
    this.refused.push({
      index: event.at.index,
      attempt: event.at.attempt,
      entry: event.at.entry,
      reading: event.at.reading,
      cited: event.broken,
      clauses: event.broken.map((b) => {
        const place = clauseOf(this.clauses, b);
        return { place: place < 0 ? null : place, text: place < 0 ? null : (this.clauses[place] ?? null) };
      }),
    });
  }

  /** What was heard since the last flush, and a fresh start. */
  flush(): Counts {
    const out = this.counts;
    this.counts = { exact: 0, exactBy: {}, nCheck: 0, nCheckBy: {} };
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

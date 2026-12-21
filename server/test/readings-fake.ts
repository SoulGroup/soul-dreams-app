// The fake the readings' tests share (placeholders only, R2): K's ranking, N's blocks tagged by tradition, and an
// asker that answers by tradition, so what is asked in parallel cannot change what a test sees.
import type { Inserts } from '../src/instructions.ts';
import type { Call } from '../src/models.ts';
import { freshState, type State } from '../src/opening-live.ts';
import type { Asker } from '../src/orchestrate.ts';
import { setSink } from '../src/safe-log.ts';
import type { Turn } from '../src/turns.ts';

export const labels = Array.from({ length: 12 }, (_, i) => `L${i}`);
export const num = (label: string): number => Number(label.slice(1));
export const inserts = (night: number[] = [], nothing: string[] = []): Inserts => ({
  marks: {},
  nothing,
  pending: {},
  lenses: labels.map((label, i) => ({ label, file: `l${i}.md`, night: night.includes(i), waking: null })),
  budget: Object.fromEntries([1, 2, 3, 4, 5].map((n) => [String(n), { lenses: Math.min(n, 3), length: `len ${n}` }])) as Inserts['budget'],
});
/** The second try's file and the ids and clauses of the checks, as the build reads them (message 63): placeholders. */
export const RECOMPOSE = 'AGAIN\n{{broken_rules}}';
export const RULES = {
  N: { N1: 'clause one', N2: 'clause two', N7: 'clause seven' },
  P: { P1: 'arc clause one', P7: 'arc clause seven' },
  U: { U2: 'u clause two', U9: 'u clause nine' },
  'U-unread': { U23: 'unread clause', U2: 'u clause two' },
};
export const ctx = (night: number[] = [], nothing: string[] = [], speculation: string[] = [], extras: Record<string, unknown> = {}) => ({
  inserts: inserts(night, nothing),
  lensText: (file: string) => ['## 3. A', `account ${file}`, '## 4. V', `words ${file}`, '## 5. Q', `question ${file}`, '## 6. T', 'x'].join('\n\n'),
  rulesOf: (id: string) => `[rules ${id}]`,
  speculation,
  ...extras,
  firstPerson: { reading: { exact: [] as string[], anyCase: [] as string[] }, arc: { exact: [] as string[], anyCase: [] as string[] } },
  recompose: { file: RECOMPOSE, rules: RULES },
});
/** The request's own tail: N's words as first asked, whatever a second try added after them. */
export const tailOf = (words: string): Record<string, unknown> => JSON.parse(words.split('\n\nAGAIN\n')[0] as string) as Record<string, unknown>;
/** What a second try was told, line by line, after the file's first line; none where it was not told. */
export const toldOf = (words: string): string[] | null => {
  const at = words.indexOf('\n\nAGAIN\n');
  return at === -1 ? null : words.slice(at + '\n\nAGAIN\n'.length).split('\n');
};
export const dreams = ['a door in the field', 'a boat on the sea'];
export const door = { word: 'a door', dream: 1 };
export const boat = { word: 'a boat', dream: 2 };
export const state = (over: Partial<State> = {}): State => ({
  ...freshState(),
  images: [door, boat],
  shape: 'full',
  markers: [
    { ...door, marker: 'a', evidence: 'a door in the field' },
    { ...boat, marker: 'b', evidence: 'a boat on the sea' },
  ],
  chosen: door,
  ...over,
});
/** [s] with an asking answered: the depth score's one for it (E's reading of a reply to a question of the kind asking). */
export const asking = (s: State = state()): State => ({
  ...s,
  judged: [{ newImages: [], association: false, associationImage: null, asked: null, thanked: false, brought: true, asking: 'the bell' }],
});
export const one = state({ markers: [{ ...door, marker: 'a', evidence: 'a door in the field' }] });
export const t = (kind: Turn['kind'], answer: string): Turn =>
  kind === 'round'
    ? { kind, questions: [{ n: 1, kind: 'detail', question: '[question]' }], acknowledgement: null, answer }
    : { kind, line: null, image: null, answer };
export const request = (turns: Turn[] = [], s: State = state(), seed = 3) => ({ lang: 'en' as const, dreams, kept: [], turns, state: s, seed });

export type Row = { label: string; fit: 'strong' | 'some' | 'little' | 'none'; image?: { word: string; dream: number }; evidence?: string[]; needs?: string[] };
/** K's answer: the rows given, every other tradition none. */
export const rank = (rows: Row[]): string =>
  JSON.stringify({
    ranking: labels.map((label) => {
      const r = rows.find((x) => x.label === label);
      return r === undefined || r.fit === 'none'
        ? { label, fit: 'none', image: null, evidence: [], needs_not_told: r?.needs ?? [] }
        : { label, fit: r.fit, image: r.image ?? { word: 'a door', dream: 1 }, evidence: r.evidence ?? ['a door in the field'], needs_not_told: r.needs ?? [] };
    }),
  });
export const tag = (label: string) => `[${label}]`;
export type Para = { dream: number; span: string; text: string };
/** A block whose words carry their tradition's tag, so a check can be answered by tradition. */
export const block = (label: string, paragraphs?: Para[], grounding: Record<string, unknown> = {}, concepts: { tradition: string; name: string }[] = [], extra: Record<string, unknown> = {}) =>
  JSON.stringify({
    grounding: { dream: 1, marker: 'a', span: 'a door', ...grounding },
    concepts,
    returning: [],
    kept_quotes: [],
    paragraphs: paragraphs ?? [{ dream: 1, span: 'a door', text: `reads "a door" ${tag(label)}.` }],
    ...extra,
  });
export const pass = JSON.stringify({ pass: true, broken: [] });
/** A check's refusal naming rules, as message 63 has them: an id and a reason each. */
export const noWith = (...ids: string[]) => JSON.stringify({ pass: false, broken: ids.map((id) => ({ id, reason: 'invented reason' })) });
export const no = noWith('N1');
export const diverges = '{"diverges":null}';

export interface Script {
  K?: (string | Error)[];
  'K-check'?: (string | Error)[];
  /** N's answers, by tradition, one for each try; the default is a reading. */
  N?: Record<string, (string | Error)[]>;
  /** N-check's answers, by tradition. */
  'N-check'?: Record<string, string[]>;
  O?: string[];
  P?: string[];
  'P-check'?: string[];
  G?: string[];
  'G-check'?: string[];
  /** How long each tradition's N takes, in milliseconds. */
  delay?: Record<string, number>;
}
export const call = (id: string): Call => ({ step: id as Call['step'], model: 'stand-in', input: 1, output: 1, cacheRead: 0, cacheWrite: 0, cost: 7 });
export interface Asked {
  id: string;
  words: string;
  more: Parameters<Asker>[2];
  label: string | null;
}
export function night(script: Script) {
  const asked: Asked[] = [];
  const queues = new Map<string, (string | Error)[]>();
  const take = (key: string, from: (string | Error)[] | undefined, dflt: string): string | Error => {
    if (!queues.has(key)) queues.set(key, [...(from ?? [])]);
    return queues.get(key)?.shift() ?? dflt;
  };
  const ask: Asker = async (id, words, more) => {
    const label = id === 'N' ? ((more?.blocks?.[0] ?? '').split('\n')[0] ?? null) : id === 'N-check' ? (/\[(L\d+)\]/.exec(words)?.[1] ?? null) : null;
    asked.push({ id, words, more, label });
    let next: string | Error;
    if (id === 'N' && label !== null) {
      next = take(`N:${label}`, script.N?.[label], block(label));
      const ms = script.delay?.[label] ?? 0;
      if (ms > 0) await new Promise((r) => setTimeout(r, ms));
    } else if (id === 'N-check' && label !== null) next = take(`N-check:${label}`, script['N-check']?.[label], pass);
    else if (id === 'O') {
      next = take('O', script.O, diverges);
      const ms = script.delay?.['O'] ?? 0;
      if (ms > 0) await new Promise((r) => setTimeout(r, ms));
    }
    else if (id === 'K-check') next = take('K-check', script['K-check'], '{"fail":[]}');
    else {
      const queue = (script as Record<string, (string | Error)[] | undefined>)[id];
      if (queue === undefined) throw new Error(`unscripted ${id}`);
      next = take(id, queue, '');
    }
    if (next instanceof Error) throw next;
    return { text: next, call: call(id) };
  };
  return { ask, asked, ns: () => asked.filter((a) => a.id === 'N'), labelsOf: (id: string) => asked.filter((a) => a.id === id).map((a) => a.label) };
}
export const logged = () => {
  const lines: string[] = [];
  const restore = setSink((l) => lines.push(l));
  return { lines, restore };
};


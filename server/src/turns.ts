// The opening's turns (main-path.md, The Opening; D164; head's messages 65 and 66): each one the app asked, in
// order, with the dreamer's answer. A turn is a round of up to three numbered questions, each with the kind E gave it
// (a round's one answer is the dreamer's own reply to all of them, never blank), or the bridge: the line the model
// composed (null where the founder's stand-in shows: W5), its image (W5's slot) and the answer. Up to three rounds,
// then at most one bridge, then the readings; the bridge is never asked where a round already asked a question of
// the kind "bridge". Nothing here logs or keeps anything (R3).

/** The kinds of turn, in the opening's order. */
export const KINDS = ['round', 'bridge'] as const;
export type Kind = (typeof KINDS)[number];

/** What may come next: a turn, or the readings. */
export const NEXT_KINDS = [...KINDS, 'readings'] as const;
export type NextKind = (typeof NEXT_KINDS)[number];

/** The kinds of question E gives (schemas.json, E): each answer is kept as what it is. */
export const QUESTION_KINDS = [
  'figure',
  'feeling',
  'detail',
  'image',
  'follow_up',
  'returning',
  'stance',
  'asking',
  'bridge',
  'danger_room',
] as const;
export type QuestionKind = (typeof QUESTION_KINDS)[number];

/** The most rounds the opening asks, and the most questions in one. */
export const MAX_ROUNDS = 3;
export const ROUND_QUESTIONS = 3;

/** A question asked, as the phone shows it: its kind and its words. */
export interface AskedQuestion {
  readonly kind: QuestionKind;
  readonly question: string;
}

/** A question of an answered round, numbered from 1. */
export interface TurnQuestion extends AskedQuestion {
  readonly n: number;
}

/** A turn to be asked: a round (its questions and any acknowledgement) or the bridge (its line or null, its image). */
export interface Next {
  readonly kind: NextKind;
  readonly line: string | null;
  readonly image: string | null;
  /** Only a round has them: one to three, as E gave them. */
  readonly questions?: readonly AskedQuestion[];
  /** Only a round has it: E's one plain sentence, or null. */
  readonly acknowledgement?: string | null;
}

/** An answered round: its questions numbered, any acknowledgement, the one answer. */
export interface RoundTurn {
  readonly kind: 'round';
  readonly questions: readonly TurnQuestion[];
  readonly acknowledgement: string | null;
  readonly answer: string;
}

/** The answered bridge. */
export interface BridgeTurn {
  readonly kind: 'bridge';
  readonly line: string | null;
  readonly image: string | null;
  readonly answer: string;
}

export type Turn = RoundTurn | BridgeTurn;

const filled = (x: unknown): x is string => typeof x === 'string' && x.trim() !== '';
const lineOrNull = (x: unknown): x is string | null => x === null || filled(x);
const isQuestionKind = (x: unknown): x is QuestionKind => (QUESTION_KINDS as readonly unknown[]).includes(x);

/** The rounds among [turns]. */
export const roundsOf = (turns: readonly Turn[]): readonly RoundTurn[] => turns.filter((t): t is RoundTurn => t.kind === 'round');

/** Whether a round of [turns] asked a question of the kind "bridge": the bridge (I) is then never run. */
export const askedBridge = (turns: readonly Turn[]): boolean => roundsOf(turns).some((r) => r.questions.some((q) => q.kind === 'bridge'));

/**
 * Whether [line] and [image] fit [kind]: a bridge has its line or, for W5's slot, its image; only a bridge has an
 * image; a round has neither (its questions are its words); the readings have neither.
 */
export function shaped(kind: NextKind, line: unknown, image: unknown): boolean {
  if (!lineOrNull(line) || !lineOrNull(image)) return false;
  if (image !== null && kind !== 'bridge') return false;
  if (kind === 'bridge') return line !== null || image !== null;
  return line === null;
}

/**
 * Whether [next] may follow [turns] (O12; message 65): up to three rounds, one at a time; then the bridge once, or
 * not at all (where a round asked one, or the night held no image); the readings after any of them. A question
 * asked of kind "bridge" takes the bridge's place.
 */
export function follows(turns: readonly Turn[], next: Next): boolean {
  const kinds = turns.map((t) => t.kind);
  const last = kinds.at(-1);
  switch (next.kind) {
    case 'round':
      return last !== 'bridge' && roundsOf(turns).length < MAX_ROUNDS;
    case 'bridge':
      return (last === undefined || last === 'round') && !askedBridge(turns);
    case 'readings':
      return true;
  }
}

const BRIDGE_KEYS = ['answer', 'image', 'kind', 'line'].join();
const ROUND_KEYS = ['acknowledgement', 'answer', 'kind', 'questions'].join();
const QUESTION_KEYS = ['kind', 'n', 'question'].join();

/** [x] as the questions of an answered round: one to three, numbered from 1 in order, each of a kind, none blank; or null. */
function turnQuestionsOf(x: unknown): TurnQuestion[] | null {
  if (!Array.isArray(x) || x.length < 1 || x.length > ROUND_QUESTIONS) return null;
  const out: TurnQuestion[] = [];
  for (const q of x as unknown[]) {
    if (typeof q !== 'object' || q === null || Array.isArray(q) || Object.keys(q).sort().join() !== QUESTION_KEYS) return null;
    const { n, kind, question } = q as Record<string, unknown>;
    if (n !== out.length + 1 || !isQuestionKind(kind) || !filled(question)) return null;
    out.push({ n, kind, question });
  }
  return out;
}

/** [x] as the questions of a round to be asked: one to three, each of a kind, none blank; or null. */
export function askedOf(x: unknown): AskedQuestion[] | null {
  if (!Array.isArray(x) || x.length < 1 || x.length > ROUND_QUESTIONS) return null;
  const out: AskedQuestion[] = [];
  for (const q of x as unknown[]) {
    if (typeof q !== 'object' || q === null || Array.isArray(q) || Object.keys(q).sort().join() !== 'kind,question') return null;
    const { kind, question } = q as Record<string, unknown>;
    if (!isQuestionKind(kind) || !filled(question)) return null;
    out.push({ kind, question });
  }
  return out;
}

/** [x] as whole answered turns in the opening's order, or null. */
export function turnsOf(x: unknown): Turn[] | null {
  if (!Array.isArray(x)) return null;
  const turns: Turn[] = [];
  for (const t of x as unknown[]) {
    if (typeof t !== 'object' || t === null || Array.isArray(t)) return null;
    const keys = Object.keys(t).sort().join();
    const json = t as Record<string, unknown>;
    if (!filled(json['answer'])) return null;
    let turn: Turn;
    if (json['kind'] === 'round' && keys === ROUND_KEYS) {
      const questions = turnQuestionsOf(json['questions']);
      if (questions === null || !lineOrNull(json['acknowledgement'])) return null;
      turn = { kind: 'round', questions, acknowledgement: json['acknowledgement'], answer: json['answer'] };
    } else if (json['kind'] === 'bridge' && keys === BRIDGE_KEYS) {
      const { line, image } = json;
      if (!shaped('bridge', line, image)) return null;
      turn = { kind: 'bridge', line: line as string | null, image: image as string | null, answer: json['answer'] };
    } else {
      return null;
    }
    if (!follows(turns, { kind: turn.kind, line: null, image: null })) return null;
    turns.push(turn);
  }
  return turns;
}

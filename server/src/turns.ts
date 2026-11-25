// The opening's turns (main-path.md, The Opening; D164): each one the app
// asked, in order, with the dreamer's answer. A turn is its kind, the line
// the model composed (null where the founder's stand-in shows: W1, W3, W4,
// W5), the bridge's image (W5's slot), and the answer, never blank. The
// order is the opening's (O12): what stood out, the questions, stance,
// asking, the bridge; then the readings. Nothing here logs or keeps
// anything (R3).

/** The kinds of turn, in the opening's order. */
export const KINDS = ['stoodOut', 'question', 'stance', 'asking', 'bridge'] as const;
export type Kind = (typeof KINDS)[number];

/** What may come next: a turn, or the readings. */
export const NEXT_KINDS = [...KINDS, 'readings'] as const;
export type NextKind = (typeof NEXT_KINDS)[number];

/** A turn to be asked: its kind, its composed line or null, the bridge's image. */
export interface Next {
  readonly kind: NextKind;
  readonly line: string | null;
  readonly image: string | null;
}

/** A turn asked and answered. */
export interface Turn extends Next {
  readonly kind: Kind;
  readonly answer: string;
}

const filled = (x: unknown): x is string => typeof x === 'string' && x.trim() !== '';
const lineOrNull = (x: unknown): x is string | null => x === null || filled(x);

/**
 * Whether [line] and [image] fit [kind]: a question always has its line;
 * a bridge has its line or, for W5's slot, its image; only a bridge has an
 * image; the readings have neither.
 */
export function shaped(kind: NextKind, line: unknown, image: unknown): boolean {
  if (!lineOrNull(line) || !lineOrNull(image)) return false;
  if (image !== null && kind !== 'bridge') return false;
  if (kind === 'question') return line !== null;
  if (kind === 'bridge') return line !== null || image !== null;
  if (kind === 'readings') return line === null;
  return true;
}

/**
 * Whether [next] may follow [turns] (O12; main-path.md, The Opening): what
 * stood out first, or once more as the questions end; the questions one by
 * one; stance; asking; the bridge, or straight to the readings.
 */
export function follows(turns: readonly Turn[], next: Next): boolean {
  const kinds = turns.map((t) => t.kind);
  const last = kinds.at(-1);
  const closed = kinds.lastIndexOf('stoodOut') > kinds.indexOf('question');
  switch (next.kind) {
    case 'stoodOut':
      return last === undefined || (last === 'question' && !closed);
    case 'question':
      return last === undefined || last === 'question' || (last === 'stoodOut' && !kinds.includes('question'));
    case 'stance':
      return last === undefined || last === 'stoodOut' || last === 'question';
    case 'asking':
      return last === 'stance';
    case 'bridge':
      return last === 'asking';
    case 'readings':
      return last === 'asking' || last === 'bridge';
  }
}

const TURN_KEYS = ['answer', 'image', 'kind', 'line'].join();

/** [x] as whole answered turns in the opening's order, or null. */
export function turnsOf(x: unknown): Turn[] | null {
  if (!Array.isArray(x)) return null;
  const turns: Turn[] = [];
  for (const t of x as unknown[]) {
    if (typeof t !== 'object' || t === null || Object.keys(t).sort().join() !== TURN_KEYS) return null;
    const { kind, line, image, answer } = t as Record<string, unknown>;
    if (!(KINDS as readonly unknown[]).includes(kind) || !filled(answer)) return null;
    if (!shaped(kind as Kind, line, image)) return null;
    const turn = { kind: kind as Kind, line: line as string | null, image: image as string | null, answer };
    if (!follows(turns, turn)) return null;
    turns.push(turn);
  }
  return turns;
}

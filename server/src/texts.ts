// The model's texts (D213; docs/plans/one-conversation.md §5): the night's
// instruction is the practice followed by the app frame, two files, so the
// practice can be swapped alone; the mirror has its own; the correction its
// two. The owner gives them (tool/import_text.sh); nothing here writes a word
// of them (R7). The frame's marks are filled from the scenery lists and the
// twelve traditions' labels.
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { filled, objectIn, texts } from './request.ts';

/** The folder beside the compiled code (dist/src/instructions). */
export const INSTRUCTIONS = new URL('instructions/', import.meta.url);

/**
 * The twelve traditions' labels (W13), in the order the app counts them: a
 * reading's tradition goes to the phone as its place here.
 */
export const TRADITIONS = Object.freeze([
  'Jungian',
  'Adlerian',
  'Existential',
  'Artemidorus',
  'Islamic taʿbīr',
  'Sufi – Ibn ʿArabī',
  'Talmudic',
  'Biblical',
  'Asclepian',
  'Tibetan Dream Yoga',
  'Advaita Vedanta',
  'Zhuangzi–Liezi',
] as const);

export const LIST_NAMES = ['landscape', 'light', 'weather', 'colour', 'mood'] as const;
export type Lists = Readonly<Record<(typeof LIST_NAMES)[number], readonly string[]>>;

export interface Texts {
  /** The night's system prompt: the practice, then the frame filled. */
  readonly night: readonly string[];
  /** The first eight characters of the night instruction's sha256: which text made an answer. */
  readonly print: string;
  readonly mirror: string;
  readonly correction: string;
  readonly lists: Lists;
}

const MARK = /⟨[^⟩]*⟩/;

/** The lists in [text]: each of the five, none empty. */
export function parseLists(text: string): Lists {
  const json = objectIn(text);
  const whole = json !== null && LIST_NAMES.every((name) => texts(json[name]) && (json[name] as string[]).length > 0);
  if (!whole) throw new Error('lists');
  return json as unknown as Lists;
}

/** [frame] with its marks filled; a mark left over is refused: never a model given half its instruction. */
export function fillFrame(frame: string, lists: Lists): string {
  let text = frame.replace('⟨TRADITIONS⟩', TRADITIONS.join(', '));
  for (const name of LIST_NAMES) text = text.replace(`⟨${name.toUpperCase()}⟩`, lists[name].join(', '));
  if (MARK.test(text)) throw new Error('marks');
  return text;
}

/** Every text the routes use, from [dir]. */
export function readTexts(dir: URL = INSTRUCTIONS): Texts {
  const read = (name: string): string => {
    const text = readFileSync(new URL(name, dir), 'utf8');
    if (!filled(text)) throw new Error('empty-text');
    return text;
  };
  const lists = parseLists(read('scenery-lists.json'));
  const night = [read('practice.md'), fillFrame(read('frame.md'), lists)];
  const preface = '_preface-data.md';
  const parts = read('B.md').split(`⟨${preface}⟩`);
  if (parts.length !== 2) throw new Error('marks');
  return {
    night,
    print: createHash('sha256').update(night.join('\n')).digest('hex').slice(0, 8),
    mirror: read('mirror.md'),
    correction: parts.join(read(preface)),
    lists,
  };
}

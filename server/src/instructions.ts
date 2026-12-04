// The model's instructions (R7; head's message 33). They are not written
// yet: they wait for Interpretation's redrafts, and reach the build as files
// the owner's import copies into server/instructions/, which the build
// copies into the Lambda's code folder beside the compiled code. Until then
// the folder holds only the placeholder, empty, which is not an instruction.
// The intake (tool/import_instructions.sh, head's message 35) writes the
// fingerprints beside them; its second line marks them a draft until the
// approved filing replaces it.
import { existsSync, readdirSync, readFileSync } from 'node:fs';

/** The empty file that keeps the folder until the instructions come. */
export const PLACEHOLDER = 'AWAITING-INSTRUCTIONS.md';

/** The folder beside the compiled code (dist/src/instructions). */
export const INSTRUCTIONS = new URL('instructions/', import.meta.url);

/** The intake's record of what it copied, never an instruction. */
export const FINGERPRINTS = 'FINGERPRINTS.txt';

/** Where the instructions stand: none yet, a draft, or the approved filing. */
export const INSTRUCTIONS_STATUSES = ['awaiting', 'draft', 'approved'] as const;
export type InstructionsStatus = (typeof INSTRUCTIONS_STATUSES)[number];

/** [dir]'s status: awaiting with no fingerprints; approved only when their second line says so. */
export function instructionsStatus(dir: URL): InstructionsStatus {
  const file = new URL(FINGERPRINTS, dir);
  if (!existsSync(file)) return 'awaiting';
  const second = readFileSync(file, 'utf8').split('\n')[1] ?? '';
  return second.startsWith('# APPROVED: ') ? 'approved' : 'draft';
}

export interface Instruction {
  readonly name: string;
  readonly text: string;
}

/** Every instruction file in [dir], word for word, in name order. */
export function readInstructions(dir: URL): Instruction[] {
  return readdirSync(dir, { withFileTypes: true })
    .filter((f) => f.isFile() && f.name.endsWith('.md') && f.name !== PLACEHOLDER)
    .map((f) => f.name)
    .sort()
    .map((name) => ({ name, text: readFileSync(new URL(name, dir), 'utf8') }));
}

/** What the build makes from the checked copies (D182; tool/checks/modelgen.py), beside the instructions. */
export const INSERTS = 'inserts/inserts.json';
export const LENS_FOLDER = 'lenses/';

/** The waking answer the Waking-Material Pass's table says may add a lens's purchase (head's message 50, item 1). */
export const WAKING = ['stance', 'asking', 'bridge'] as const;
export type Waking = (typeof WAKING)[number];

/**
 * One admitted lens, in W13's order: its label, its file (sections 3, 4, 5,
 * 6, 11), whether it has an account of a night, and the waking answer that
 * may add its purchase, or null.
 */
export interface Lens {
  readonly label: string;
  readonly file: string;
  readonly night: boolean;
  readonly waking: Waking | null;
}

/** What a depth score buys (Lens Practice §3.2): its lens count and its Length cell, word for word. */
export interface Budget {
  readonly lenses: number;
  readonly length: string;
}

/**
 * Each build-time mark's text, word for word from a checked copy; the twelve
 * lenses; the budget by score; and the words of the founder's list that mark
 * an answer to the asking as none (TECH·6, empty until it is filed: head's
 * message 52, question 30).
 */
export interface Inserts {
  readonly marks: Readonly<Record<string, string>>;
  readonly lenses: readonly Lens[];
  readonly budget: Readonly<Record<'1' | '2' | '3' | '4' | '5', Budget>>;
  readonly nothing: readonly string[];
  /**
   * The list words the owner filed in pending-lists.csv until Product files them (head's message 54, item 6;
   * D192), by list and group ("TECH·5", "TECH·6 nothing"), each in its two languages. They take effect only
   * under [PENDING_LISTS], through [withPending].
   */
  readonly pending: Readonly<Record<string, PendingWords>>;
}

/** One pending list's words, by language. */
export interface PendingWords {
  readonly en: readonly string[];
  readonly sv: readonly string[];
}

/**
 * The Cohort 0 flag for the pending list words (D192, the owner): on, on his word. Off, the filed words alone
 * stand and the pending ones are carried, unused.
 */
export const PENDING_LISTS = true;

const record = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null && !Array.isArray(x);

/** [text] as the inserts, checked whole; anything else is refused ('inserts-file'), never a word of it. */
export function parseInserts(text: string): Inserts {
  const bad = (): never => {
    throw new Error('inserts-file');
  };
  let json: unknown;
  try {
    json = JSON.parse(text);
  } catch {
    return bad();
  }
  if (!record(json) || Object.keys(json).sort().join() !== 'budget,lenses,marks,nothing,pending') return bad();
  const { marks, lenses, budget, nothing, pending } = json;
  const kept = pendingOf(pending);
  if (!Array.isArray(nothing) || !nothing.every((w) => typeof w === 'string' && w.trim() !== '')) return bad();
  if (!record(budget) || Object.keys(budget).sort().join() !== '1,2,3,4,5') return bad();
  for (const b of Object.values(budget)) {
    if (!record(b) || Object.keys(b).sort().join() !== 'length,lenses') return bad();
    if (!Number.isInteger(b['lenses']) || (b['lenses'] as number) < 1 || (b['lenses'] as number) > 3) return bad();
    if (typeof b['length'] !== 'string' || b['length'].trim() === '') return bad();
  }
  if (!record(marks) || !Object.values(marks).every((v) => typeof v === 'string' && v.trim() !== '')) return bad();
  if (!Array.isArray(lenses) || lenses.length !== 12) return bad();
  const list = lenses.map((l: unknown): Lens => {
    if (!record(l) || Object.keys(l).sort().join() !== 'file,label,night,waking') return bad();
    const { label, file, night, waking } = l;
    if (typeof label !== 'string' || label.trim() === '' || typeof night !== 'boolean') return bad();
    if (typeof file !== 'string' || !/^[a-z-]+\.md$/.test(file)) return bad();
    if (waking !== null && !(WAKING as readonly unknown[]).includes(waking)) return bad();
    return Object.freeze({ label, file, night, waking: waking as Waking | null });
  });
  return Object.freeze({
    marks: Object.freeze({ ...(marks as Record<string, string>) }),
    lenses: Object.freeze(list),
    budget: Object.freeze(budget as unknown as Inserts['budget']),
    nothing: Object.freeze([...(nothing as string[])]),
    pending: kept,
  });
}

const words = (x: unknown): x is string[] => Array.isArray(x) && x.every((w) => typeof w === 'string' && w.trim() !== '');

/** The pending words as the file gives them, each list holding exactly its two languages; else refused. */
function pendingOf(x: unknown): Inserts['pending'] {
  if (!record(x)) throw new Error('inserts-file');
  const out: Record<string, PendingWords> = {};
  for (const [list, value] of Object.entries(x)) {
    if (!record(value) || Object.keys(value).sort().join() !== 'en,sv' || !words(value['en']) || !words(value['sv'])) {
      throw new Error('inserts-file');
    }
    out[list] = Object.freeze({ en: Object.freeze([...value['en']]), sv: Object.freeze([...value['sv']]) });
  }
  return Object.freeze(out);
}

const TECH_MARK = /^(TECH·[1-5]) English$/;
const NOTHING_LIST = 'TECH·6 nothing';

/**
 * [inserts] with the pending list words in use when [on]: each filed list's English mark takes its pending
 * words after the filed ones (only a mark a step carries), and the words that mark an answer none take the
 * pending "nothing" words of both languages. Off, [inserts] as it is.
 */
export function withPending(inserts: Inserts, on: boolean): Inserts {
  if (!on) return inserts;
  const marks: Record<string, string> = { ...inserts.marks };
  for (const mark of Object.keys(marks)) {
    const m = TECH_MARK.exec(mark);
    const added = m === null ? undefined : inserts.pending[m[1] as string]?.en;
    if (added !== undefined && added.length > 0) marks[mark] = [marks[mark], ...added].join(', ');
  }
  const none = inserts.pending[NOTHING_LIST];
  const nothing = none === undefined ? inserts.nothing : [...inserts.nothing, ...none.en, ...none.sv];
  return Object.freeze({ ...inserts, marks: Object.freeze(marks), nothing: Object.freeze(nothing) });
}

/** The inserts in [dir], the pending list words in use when [pendingLists] (the Cohort 0 flag). */
export function readInserts(dir: URL, pendingLists: boolean = PENDING_LISTS): Inserts {
  return withPending(parseInserts(readFileSync(new URL(INSERTS, dir), 'utf8')), pendingLists);
}

/** One lens's file in [dir], word for word. */
export function readLens(dir: URL, file: string): string {
  return readFileSync(new URL(LENS_FOLDER + file, dir), 'utf8');
}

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

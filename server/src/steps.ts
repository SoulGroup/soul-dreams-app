// The steps by letter (head's message 35 b): Draft 2 names each instruction
// file by its step's letter (`A.md`), its check model's as the letter with
// "-check" (`A-check.md`). One table maps each letter to a step of the one
// interface (models.ts); it is empty until the intake (the plan's Task 12),
// so until then no step is given any instruction. A is the mirror's step and B
// the correction's (a step of its own), so neither call is given the other's file.
import type { Instruction } from './instructions.ts';
import type { Step } from './models.ts';

/** Each letter's step, filled at the intake from Draft 2's letters. */
export const LETTERS: Readonly<Partial<Record<string, Step>>> = Object.freeze({});

const NAME = /^([A-Z])(-check)?\.md$/;

/** [step]'s files (or its check model's), from [all], in name order. */
export function instructionsFor(
  step: Step,
  all: readonly Instruction[],
  letters: Readonly<Partial<Record<string, Step>>> = LETTERS,
  kind: 'step' | 'check' = 'step',
): Instruction[] {
  return all
    .filter((i) => {
      const m = NAME.exec(i.name);
      return m !== null && letters[m[1] ?? ''] === step && (m[2] !== undefined) === (kind === 'check');
    })
    .sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
}

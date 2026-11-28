// The steps by letter (head's message 35 b): Draft 2 names each instruction
// file by its step's letter (`A.md`), its check model's as the letter with
// "-check" (`A-check.md`). One table maps each letter to a step of the one
// interface (models.ts); it is empty until the intake (the plan's Task 12),
// so until then no step is given any instruction. A is the mirror's step and B
// the correction's (a step of its own), so neither call is given the other's file.
import type { Instruction } from './instructions.ts';
import type { Step } from './models.ts';

/** Each file stem's step, filled at the intake from Draft 2's letters. */
export const LETTERS: Readonly<Partial<Record<string, Step>>> = Object.freeze({});

const NAME = /^([A-Z](?:-[a-z]+)?)\.md$/;

/**
 * [step]'s files from [all], in name order: a file is named by its stem (`A`,
 * `A-check`, `U-read`), and [letters] maps each stem to the one step it
 * belongs to, so a check step and a letter step each get only their own file
 * (head's message 44, item 65; its review).
 */
export function instructionsFor(
  step: Step,
  all: readonly Instruction[],
  letters: Readonly<Partial<Record<string, Step>>> = LETTERS,
): Instruction[] {
  return all
    .filter((i) => {
      const m = NAME.exec(i.name);
      return m !== null && letters[m[1] ?? ''] === step;
    })
    .sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
}

/** Refuses a table that gives one step two letters: one step for each letter (head's message 44, item 65). */
export function checkLetters(letters: Readonly<Partial<Record<string, Step>>>): void {
  const steps = Object.values(letters);
  if (new Set(steps).size !== steps.length) throw new Error('letters');
}

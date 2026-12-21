// The build's overrides of Model Work's table (steps.json), provisional until its next table carries them (D197,
// owner): N-check runs on Opus in Cohort 0, because Haiku's N-check refused readings Opus passes (8 of 68 tries
// passing against 15 of 51 on the diagnosis runs; 69 of 90 Haiku refusals named no clause of N-check). An override
// gives the entry its setup A's model and effort in setup B, the one Cohort 0 runs. Each entry it changes is logged,
// as a number; a table that already says it is left as it is. Head's message 72: the zip carries Opus in B for every
// check but U-unread-check, which it puts on Haiku on purpose, so the build overrides nothing now: the list is empty
// and stays as the place for the next ruling that needs one.
import { STEPS, type Step } from './models.ts';
import { safeLog } from './safe-log.ts';
import type { TableStep } from './steps-table.ts';

/** The entries that take setup A's setting in setup B. */
export const PROVISIONAL: readonly string[] = Object.freeze([]);

/** [table] with each of [ids] set as above. */
export function provisional(table: readonly TableStep[], ids: readonly string[] = PROVISIONAL): readonly TableStep[] {
  return Object.freeze(
    table.map((e) => {
      if (!ids.includes(e.id) || JSON.stringify(e.setups.A) === JSON.stringify(e.setups.B)) return e;
      safeLog('tableOverride', [STEPS.indexOf(e.id as Step)]);
      return { ...e, setups: { A: e.setups.A, B: e.setups.A } };
    }),
  );
}

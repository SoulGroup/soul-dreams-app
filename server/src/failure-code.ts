// Why a route answered 502, as one number (D190): the log carried only that
// a route failed, so a mirror, an opening or a reading that failed on the
// build's side could not be told from one the model failed. A model's
// failure is its own code (models.ts ModelFailure); the build's are the
// fixed words it throws, by their place in a closed list. A message is never
// read, so nothing of a night can come through it (R3).
import { ModelFailure } from './models.ts';

/** The build's own failures a route can end in, each a fixed word thrown by the build; the code is 10000 and the place. */
export const BUILD_FAILURES = [
  'mirror-unreadable',
  'opening-unreadable',
  'reading-unreadable',
  'reflection-unreadable',
  'no-seed',
  'no-lens',
  'no-entry',
  'no-section',
  'fills',
  'no-caller',
  'no-price',
  // Added last, so no code moves (head's message 63).
  'rule-ids',
  'no-recompose',
] as const;

/** Any failure not on the list: its message is not read. */
export const UNLISTED_FAILURE = 9999;

/** [failure] as the one number the log may carry. */
export function failureCode(failure: unknown): number {
  if (failure instanceof ModelFailure) return failure.code;
  if (failure instanceof Error) {
    const place = (BUILD_FAILURES as readonly string[]).indexOf(failure.message);
    if (place !== -1) return 10000 + place;
  }
  return UNLISTED_FAILURE;
}

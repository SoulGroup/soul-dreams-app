// Why a route answered 502, as one number (D190): the log carried only that
// a route failed, so a mirror or a night's turn that failed on the
// build's side could not be told from one the model failed. A model's
// failure is its own code (models.ts ModelFailure); the build's are the
// fixed words it throws, by their place in a closed list. A message is never
// read, so nothing of a night can come through it (R3).
import { ModelFailure } from './models.ts';

/** The build's own failures a route can end in, each a fixed word thrown by the build; the code is 10000 and the place. */
export const BUILD_FAILURES = ['mirror-unreadable', 'night-unreadable', 'no-price'] as const;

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

/** A model's failures that trying again cannot change: a request too long, or refused for its key or its form. */
export const LASTING = Object.freeze([-7, 400, 401, 403, 404, 413]);

/** The status a failed route answers: 422 where trying again cannot help, else 502. */
export const failureStatus = (failure: unknown): 422 | 502 =>
  failure instanceof ModelFailure && LASTING.includes(failure.code) ? 422 : 502;

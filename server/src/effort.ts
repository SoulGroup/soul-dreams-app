// How a step's reasoning is asked for, on both adapters: as the effort level
// the settings table gives each step in each setup (Draft 2, revised; head's
// messages 48 and 49), never as a thinking budget. The table says the build
// sends no thinking-disable on any step, so each model thinks as it does by
// default at that effort; the request carries the effort alone
// [steps.json, "reasoning"].

/** The effort levels the table may name. */
export const EFFORTS = ['low', 'medium', 'high', 'xhigh', 'max'] as const;
export type Effort = (typeof EFFORTS)[number];

/**
 * Room for the model's thinking on top of the step's output cap, as the
 * thinking counts within max_tokens (D182, the plan's question 14): less at
 * low effort, so a call's worst case is smaller.
 */
export const THINKING_ROOM: Readonly<Record<Effort, number>> = Object.freeze({
  low: 2000,
  medium: 8000,
  high: 8000,
  xhigh: 8000,
  max: 8000,
});

/** The room for [effort]; a call with no effort is refused before any request. */
export function roomFor(effort: Effort | undefined): number {
  if (effort === undefined) throw new Error('no-effort');
  return THINKING_ROOM[effort];
}

// How a step's thinking is asked for, on both adapters (head's message 46,
// answer 50; D179): as an effort level, never as a thinking budget, which
// Claude Opus, Sonnet and Haiku 5.5 refuse [READ, platform.claude.com,
// Effort, 2026-11-28]. Draft 2's table still gives budgets (0, 1024, 2048);
// each is read here as an effort. PROVISIONAL: the plan's values, until the
// Model Work worker's restated per-step values arrive and replace them.
import type { ClaudeName } from './models.ts';

/**
 * Room for the model's thinking on top of the step's output cap: thinking
 * counts within max_tokens [READ, Effort], and Claude Opus 5.5 always thinks
 * (the plan's question 2; provisional).
 */
export const THINKING_ROOM = 8000;

export type Effort = 'low' | 'medium' | 'high';

/** How a step's thinking budget in the table is sent: budget_tokens is refused by these models [READ, Effort]. Provisional. */
export const EFFORTS: Readonly<Record<number, Effort>> = Object.freeze({ 0: 'low', 1024: 'medium', 2048: 'high' });

export interface Thinking {
  readonly effort: Effort;
  readonly thinking?: { readonly type: 'adaptive' | 'disabled' | 'between_tools' };
}

/**
 * The effort and thinking sent for [budget] on [model] (the plan's question
 * 2): no budget is the least thinking each model allows (Opus 5.5 cannot
 * stop thinking; Sonnet 5.5 stops with between_tools, Haiku 5.5 with
 * disabled, both at low effort [READ, Effort]); a budget is adaptive
 * thinking at its effort. A budget with no effort is refused.
 */
export function thinkingFor(model: ClaudeName, budget: number): Thinking {
  const effort = EFFORTS[budget];
  if (effort === undefined) throw new Error('no-effort');
  if (budget > 0) return { effort, thinking: { type: 'adaptive' } };
  if (model === 'claude-sonnet-5-5') return { effort, thinking: { type: 'between_tools' } };
  if (model === 'claude-haiku-5-5') return { effort, thinking: { type: 'disabled' } };
  return { effort };
}

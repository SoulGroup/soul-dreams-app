// The Bedrock adapter (D170 item 4; D164 item 3): Claude through the EU
// inference profiles in eu-north-1, one caller behind the one interface
// (models.ts). It is switched off: MODELS_LIVE is false, so no step calls
// it, and nothing here imports the AWS SDK. It asks an injected `converse`,
// shaped as Bedrock's Converse call, so it is tested against a fake and the
// real client is wired on the day AWS opens (a package question, Part 4).
// Fixed text goes first as the system and the dreamer's words last as the
// only user turn, never cached (D158: caching off until AWS's pages say it
// fits retention mode "none"). Thinking is asked for as an effort level,
// never a budget, as on the Anthropic adapter (head's message 46, answer 50;
// effort.ts, provisional); where Converse carries Anthropic's own fields
// (additionalModelRequestFields) is to be confirmed on AWS's page at
// activation. A model's profile id and price are read from
// AWS's own pages at activation, never assumed: both are unset here, and a
// call with either unset fails. Every error is a code, never a word (R3).
import { type Effort, THINKING_ROOM, type Thinking, thinkingFor } from './effort.ts';
import type { Answer, Caller, ClaudeName, ModelChoice, Prompt } from './models.ts';

/** The part of Bedrock's Converse request this adapter uses. */
export interface ConverseInput {
  readonly modelId: string;
  readonly system: readonly { readonly text: string }[];
  readonly messages: readonly {
    readonly role: 'user';
    readonly content: readonly { readonly text: string }[];
  }[];
  readonly inferenceConfig: { readonly maxTokens: number };
  readonly additionalModelRequestFields: {
    readonly output_config: { readonly effort: Effort };
    readonly thinking?: Thinking['thinking'];
  };
}

/** The part of Bedrock's Converse answer it reads. */
export interface ConverseOutput {
  readonly output?: { readonly message?: { readonly content?: readonly { readonly text?: string }[] } };
  readonly usage?: {
    readonly inputTokens?: number;
    readonly outputTokens?: number;
    readonly cacheReadInputTokens?: number;
    readonly cacheWriteInputTokens?: number;
  };
}

export type Converse = (input: ConverseInput) => Promise<ConverseOutput>;

/** Each Claude model's EU inference profile id: unset until AWS's page is read. */
export type ProfileIds = Readonly<Partial<Record<ClaudeName, string>>>;
export const PROFILE_IDS: ProfileIds = Object.freeze({});

/**
 * The output cap sent with a call: the step's own cap and the room for
 * thinking on top (effort.ts), as the thinking counts within the cap. To be
 * confirmed on AWS's page at activation (Part 4, question 33).
 */
export function tokensFor(choice: ModelChoice): number {
  if (choice.maxOutputTokens === undefined) throw new Error('no-max');
  return choice.maxOutputTokens + THINKING_ROOM;
}

function count(n: number | undefined, required: boolean): number {
  if (n === undefined) {
    if (required) throw new Error('no-usage');
    return 0;
  }
  if (!Number.isInteger(n) || n < 0) throw new Error('bad-usage');
  return n;
}

/** The one caller for every Claude model, given the client and the profiles. */
export function bedrockCaller(converse: Converse, profiles: ProfileIds = PROFILE_IDS): Caller {
  return async (choice: ModelChoice, prompt: Prompt, cache: boolean): Promise<Answer> => {
    if (cache) throw new Error('no-caching');
    const modelId = (profiles as Readonly<Record<string, string | undefined>>)[choice.model];
    if (modelId === undefined) throw new Error('no-profile');
    const maxTokens = tokensFor(choice);
    if (prompt.words === '') throw new Error('no-words');
    const { effort, thinking } = thinkingFor(choice.model as ClaudeName, choice.reasoningCap ?? 0);
    const reply = await converse({
      modelId,
      system: prompt.fixed.map((text) => ({ text })),
      messages: [{ role: 'user', content: [{ text: prompt.words }] }],
      inferenceConfig: { maxTokens },
      additionalModelRequestFields: { output_config: { effort }, ...(thinking === undefined ? {} : { thinking }) },
    });
    const text = (reply.output?.message?.content ?? []).map((part) => part.text ?? '').join('');
    if (text === '') throw new Error('no-text');
    const u = reply.usage;
    return {
      text,
      usage: {
        input: count(u?.inputTokens, true),
        output: count(u?.outputTokens, true),
        cacheRead: count(u?.cacheReadInputTokens, false),
        cacheWrite: count(u?.cacheWriteInputTokens, false),
      },
    };
  };
}

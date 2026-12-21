// The opening's rounds, composed at run time (head's messages 65 and 66; steps.json, E and E-check; E.md): one app
// turn is one round of up to three numbered questions, each with the kind E gave it, and the dreamer's one reply
// to all of them. E reads the last reply (`previous`) and composes the next round in one answer; the build's own
// exact checks read both, then E-check judges the round. A round that fails either is composed again once, told
// the code of the exact rule it broke or "<id>: <clause>" for each rule E-check named (never the check's reason, never
// a word of the night: R3); failing again, round one ends the questions, a later round ends the rounds.
//
// A program decides whether a round is asked, never E (E.md): round one always; round two and three only where the
// reply is not one of the "nothing" words, E says it brought something new, at least one of its spans answers
// beyond them, and E returned a round. After the last round's reply E is asked once more for `previous` alone.
// Interpret Now never comes here: it is the phone's, and ends the rounds. Nothing is logged but numbers (R3).
import type { Call } from './models.ts';
import { endsOnQuestion, firstPersonIn, firstSentence, isoDateIn, namesWord, outside, phraseOutside, plainLine, sentenceCount, sharesRun, speculationIn } from './exact.ts';
import type { Image, Judged } from './opening-live.ts';
import {
  type Asker,
  filled,
  holdsListWord,
  isRecord,
  keysOf,
  occursIn,
  once,
  passOf,
  brokenIds,
  recomposed,
  refusal,
  wordCount,
} from './orchestrate.ts';
import type { Returning } from './returning.ts';
import { type RuleIds, brokenLines } from './rule-ids.ts';
import type { FirstPerson } from './steps-table.ts';
import { MAX_ROUNDS, QUESTION_KINDS, type QuestionKind, ROUND_QUESTIONS, type RoundTurn } from './turns.ts';

/** Where an anchor's words may come from (schemas.json, E). */
export const ANCHOR_SOURCES = ['account', 'correction', 'addition', 'answer', 'returning'] as const;
export type AnchorSource = (typeof ANCHOR_SOURCES)[number];

/** A question as E gave it. */
export interface RoundQuestion {
  readonly n: number;
  readonly kind: QuestionKind;
  readonly anchor: { readonly word: string; readonly source: AnchorSource };
  readonly question: string;
}

/** A round composed and checked: its questions and any acknowledgement. */
export interface Round {
  readonly questions: readonly RoundQuestion[];
  readonly acknowledgement: string | null;
}

/** The longest a question is, in words (steps.json, E's exact check). */
export const QUESTION_WORDS = 30;
/** The run of words a question's first sentence may not share with the telling (E's ECHO rule). */
export const ECHO_RUN = 4;

/**
 * The words of the program's list for "I don't know" (steps.json, E's `runs`, as the table files them), compared
 * as the whole reply or a whole span, case and the marks around them aside. The founder's TECH·6 "nothing" list
 * (the build's own, [Inserts.nothing]) stands beside them. One list, one place.
 */
export const DONT_KNOW: readonly string[] = Object.freeze(["i don't know", "don't know", 'not sure', 'no', 'nothing', 'no idea']);

const bare = (s: string): string => s.trim().replace(/^[\p{P}\s]+|[\p{P}\s]+$/gu, '').toLowerCase().replace(/’/g, "'");

/** Whether [text] is no answer: one of the "nothing" words or of [DONT_KNOW], bare of the marks around it. */
export const isNothing = (text: string, nothing: readonly string[]): boolean => {
  const t = bare(text);
  return t !== '' && [...DONT_KNOW, ...nothing].some((w) => bare(w) === t);
};

/** The words a question and an acknowledgement never hold outside quotation marks (steps.json, E's exact check). */
export const ROUND_BANNED: readonly string[] = Object.freeze([
  'why',
  'symbol',
  'symbolise',
  'symbolize',
  'represents',
  'archetype',
  'concept',
  'series',
  'pattern',
  'predict',
  'predicted',
]);

/**
 * Why an answer of E's was refused, in the order of the rules: the word a second try is told (the code's own fixed
 * error text, steps.json "recomposition"), and its place, the number logged. Append only.
 */
export const E_FAILURES = [
  'not_the_output',
  'previous_not_whole',
  'span_not_in_the_reply',
  'new_image_not_in_the_reply',
  'round_missing_or_not_allowed',
  'not_three_numbered_questions',
  'question_kind_not_known',
  'question_too_long_or_not_one_question',
  'anchor_not_in_its_source',
  'question_does_not_name_its_anchor',
  'feeling_question_without_or_something_else',
  'returning_question_wrong',
  'more_than_one_danger_room',
  'question_asked_before',
  'word_outside_quotation_marks',
  'first_person_outside_quotation_marks',
  'acknowledgement_not_one_plain_sentence',
  // Head's message 72 item 5, appended so no logged place moves.
  'iso_date_in_text',
  'question_echoes_the_telling',
] as const;

/** What the rounds need besides the asker: the lists, the labels, the floor, the rules, the second try's file. */
export interface RoundsContext {
  /** TECH·3 English as the insert carries it. */
  readonly list: string;
  /** The traditions' labels, as the table files them. */
  readonly labels: readonly string[];
  /** The founder's "nothing" words (TECH·6), beside [DONT_KNOW]. */
  readonly nothing: readonly string[];
  /** N's first-person floor: E's check says "as N's" (steps.json). */
  readonly firstPerson: FirstPerson;
  /** E's built system prompt, the rules E-check is given. */
  readonly rules: string;
  readonly recompose: { readonly file: string; readonly rules: RuleIds };
}

/** What a round's composing is given of the night. */
export interface RoundInput {
  readonly dreams: readonly string[];
  /** The rounds asked and answered tonight, in order. */
  readonly rounds: readonly RoundTurn[];
  readonly images: readonly Image[] | null;
  readonly shape: string | null;
  readonly returning: readonly Returning[];
}

/** E's reading of the last reply, the round it composed, and whether it failed twice. */
export interface RoundResult {
  /** E's judgement of the last reply, null where there was none to read or E could not give one. */
  readonly judged: Judged | null;
  /** The round to ask, null where none is. */
  readonly round: Round | null;
  /** E, or its check, failed both tries: the stop reason 'composition_failed'. */
  readonly failed: boolean;
}

/** A judgement of a reply that brought nothing (the reply was one of the "nothing" words). */
export const NOTHING_JUDGED: Judged = Object.freeze({
  newImages: Object.freeze([]),
  association: false,
  associationImage: null,
  asked: null,
  thanked: false,
  brought: false,
  asking: null,
});

const numbered = (dreams: readonly string[]) => dreams.map((text, i) => ({ dream: i + 1, text }));
const hasDate = (text: string, dates: readonly string[]): boolean => dates.some((d) => text.includes(d));

/** E's answer read: the judgement, the spans that answered, the acknowledgement and the round; or why it was refused (a place in E_FAILURES). */
interface Read {
  readonly judged: Judged | null;
  readonly beyond: boolean;
  readonly acknowledgement: string | null;
  readonly questions: readonly RoundQuestion[] | null;
}

type Refusal = { readonly why: number };
const no = (code: (typeof E_FAILURES)[number]): Refusal => ({ why: E_FAILURES.indexOf(code) });

/** One try's answer, read by the exact rules; null where it is not the output (the round ends there). */
function read(a: Record<string, unknown>, input: RoundInput, ctx: RoundsContext, nextN: number | null): Read | Refusal {
  if (keysOf(a) !== 'acknowledgement,previous,round') return no('not_the_output');
  const last = input.rounds.at(-1) ?? null;
  const reply = last?.answer ?? null;
  const inventory = (input.images ?? []).map((i) => i.word);

  // E's reading of the last reply.
  let judged: Judged | null = null;
  let beyond = false;
  const p = a['previous'];
  if (reply === null || last === null) {
    if (p !== null) return no('previous_not_whole');
  } else {
    if (!isRecord(p) || keysOf(p) !== 'answers,asked_about_dream,asked_what_app_is,association_image,brought_something_new,new_association,new_images,thanked') {
      return no('previous_not_whole');
    }
    const answers = p['answers'];
    if (!Array.isArray(answers) || answers.length !== last.questions.length) return no('previous_not_whole');
    let asking: string | null = null;
    for (const [i, x] of answers.entries()) {
      if (!isRecord(x) || keysOf(x) !== 'n,span' || x['n'] !== i + 1) return no('previous_not_whole');
      const span = x['span'];
      if (span !== null && !filled(span)) return no('previous_not_whole');
      if (span !== null && !occursIn(span, reply)) return no('span_not_in_the_reply');
      if (span !== null && !isNothing(span, ctx.nothing)) {
        beyond = true;
        if (asking === null && last.questions[i]?.kind === 'asking') asking = span;
      }
    }
    const list = p['new_images'];
    if (!Array.isArray(list)) return no('previous_not_whole');
    const newImages: Image[] = [];
    for (const x of list) {
      if (!isRecord(x) || keysOf(x) !== 'dream,word' || !filled(x['word']) || !Number.isInteger(x['dream'])) return no('previous_not_whole');
      const dream = x['dream'] as number;
      if (dream < 1 || dream > input.dreams.length || !occursIn(x['word'], reply)) return no('new_image_not_in_the_reply');
      if (!newImages.some((i) => i.dream === dream && i.word.toLowerCase() === (x['word'] as string).toLowerCase())) newImages.push({ word: x['word'], dream });
    }
    const { new_association: association, association_image: image, asked_about_dream: asked, brought_something_new: brought, thanked } = p;
    if (typeof association !== 'boolean' || typeof brought !== 'boolean' || typeof thanked !== 'boolean' || typeof p['asked_what_app_is'] !== 'boolean') {
      return no('previous_not_whole');
    }
    if (image !== null && !filled(image)) return no('previous_not_whole');
    if (asked !== null && (!filled(asked) || !occursIn(asked, reply))) return no('previous_not_whole');
    judged = { newImages, association, associationImage: image, asked, thanked, brought, asking };
  }

  // Whether a round is to be asked after this reply: the program's rules (round one always; later ones where E says
  // the reply brought something new and a span answered beyond the "nothing" words), then E's own say. Where none is,
  // the round and the acknowledgement it would carry are not read.
  const wanted = nextN !== null && (last === null || (judged?.brought === true && beyond));
  if (!wanted) {
    if (last === null) return no('round_missing_or_not_allowed');
    return { judged, beyond, acknowledgement: null, questions: null };
  }

  // The acknowledgement: null, or one sentence with no question mark, under the questions' floors.
  const ack = a['acknowledgement'];
  const tonight = [...input.dreams, ...input.rounds.map((r) => r.answer)];
  const floors = (text: string, exempt: readonly string[]): 'word' | 'person' | null => {
    const own = outside(text);
    if (holdsListWord(own, ctx.list) || phraseOutside(text, ctx.labels, tonight) !== null || speculationIn(text, ROUND_BANNED)) return 'word';
    return firstPersonIn(text, ctx.firstPerson, exempt) === null ? null : 'person';
  };
  const brought = [...inventory, ...(judged?.newImages.map((i) => i.word) ?? [])];
  if (typeof ack === 'string' && isoDateIn(ack)) return no('iso_date_in_text');
  if (ack !== null) {
    if (!filled(ack) || sentenceCount(ack) !== 1 || ack.includes('?')) return no('acknowledgement_not_one_plain_sentence');
    const f = floors(ack, brought);
    if (f === 'word') return no('word_outside_quotation_marks');
    if (f === 'person') return no('first_person_outside_quotation_marks');
  }

  // The round: required for round one, null only after it; only where one is to be asked is it read whole.
  const round = a['round'];
  if (round === null) {
    if (last === null) return no('round_missing_or_not_allowed');
    return { judged, beyond, acknowledgement: null, questions: null };
  }
  if (!isRecord(round) || keysOf(round) !== 'questions' || !Array.isArray(round['questions'])) return no('not_three_numbered_questions');
  const list = round['questions'] as unknown[];
  if (list.length !== ROUND_QUESTIONS) return no('not_three_numbered_questions');
  const asked = input.rounds.flatMap((r) => r.questions.map((q) => plainLine(q.question)));
  const questions: RoundQuestion[] = [];
  for (const [i, x] of list.entries()) {
    if (!isRecord(x) || keysOf(x) !== 'anchor,kind,n,question' || x['n'] !== i + 1) return no('not_three_numbered_questions');
    const { kind, anchor, question } = x;
    if (!(QUESTION_KINDS as readonly unknown[]).includes(kind)) return no('question_kind_not_known');
    if (!filled(question) || !isRecord(anchor) || keysOf(anchor) !== 'source,word' || !filled(anchor['word'])) return no('not_three_numbered_questions');
    if (!(ANCHOR_SOURCES as readonly unknown[]).includes(anchor['source'])) return no('not_three_numbered_questions');
    const source = anchor['source'] as AnchorSource;
    const word = anchor['word'];
    if (sentenceCount(question) > 2 || !endsOnQuestion(question) || (question.match(/\?/g) ?? []).length !== 1 || wordCount(question) > QUESTION_WORDS) {
      return no('question_too_long_or_not_one_question');
    }
    // The anchor is the dreamer's own word, found letter for letter where it says it came from.
    const found =
      source === 'returning'
        ? input.returning.some((r) => r.word.toLowerCase() === word.toLowerCase())
        : source === 'answer'
          ? input.rounds.some((r) => occursIn(word, r.answer))
          : input.dreams.some((d) => occursIn(word, d));
    if (!found) return no('anchor_not_in_its_source');
    const k = kind as QuestionKind;
    if (['figure', 'detail', 'image', 'returning', 'bridge'].includes(k) && !namesWord(question, word)) return no('question_does_not_name_its_anchor');
    if (k === 'feeling' && !/or something else/i.test(question)) return no('feeling_question_without_or_something_else');
    if (k === 'returning') {
      const item = input.returning.find((r) => r.word.toLowerCase() === word.toLowerCase());
      if (source !== 'returning' || item === undefined || !namesWord(question, item.word) || !hasDate(question, item.dates)) return no('returning_question_wrong');
    } else if (source === 'returning') {
      return no('returning_question_wrong');
    }
    if (isoDateIn(question)) return no('iso_date_in_text');
    // Any question that carries a word the phone matched carries one of its dates exactly as given (E's exact check).
    if (input.returning.some((r) => namesWord(question, r.word) && !hasDate(question, r.dates))) return no('returning_question_wrong');
    // ECHO (message 33, proxy for E28): of two sentences, the first shares no run of four words with the telling.
    if (sentenceCount(question) === 2 && sharesRun(firstSentence(question), tonight, ECHO_RUN)) return no('question_echoes_the_telling');
    if (asked.includes(plainLine(question))) return no('question_asked_before');
    asked.push(plainLine(question));
    const f = floors(question, brought);
    if (f === 'word') return no('word_outside_quotation_marks');
    if (f === 'person') return no('first_person_outside_quotation_marks');
    questions.push({ n: i + 1, kind: k, anchor: { word, source }, question });
  }
  if (questions.filter((q) => q.kind === 'danger_room').length > 1) return no('more_than_one_danger_room');
  return { judged, beyond, acknowledgement: ack, questions };
}

const refused = (x: Read | Refusal): x is Refusal => 'why' in x;

/**
 * The next round, or the end of the rounds. [input.rounds] holds the rounds answered; where none, round one is
 * composed; where the last is answered, E reads its reply and composes round two or three if the program lets one be
 * asked. The calls it made are pushed on [usage].
 */
export async function composeRound(ask: Asker, input: RoundInput, ctx: RoundsContext, usage: Call[]): Promise<RoundResult> {
  const last = input.rounds.at(-1) ?? null;
  const answered = input.rounds.length;
  // The round to compose: the next, or none past the last (E is then asked for `previous` alone).
  const nextN = answered < MAX_ROUNDS ? answered + 1 : null;
  // A reply that is only one of the "nothing" words gives E nothing to read: no round, no call.
  if (last !== null && isNothing(last.answer, ctx.nothing)) return { judged: NOTHING_JUDGED, round: null, failed: false };

  const words = JSON.stringify({
    round_number: nextN,
    account: numbered(input.dreams),
    inventory: input.images ?? [],
    shape: input.shape,
    returning: input.returning,
    earlier_rounds: input.rounds.map((r) => ({ questions: r.questions, acknowledgement: r.acknowledgement, answer: r.answer })),
    last_reply: last?.answer ?? null,
  });
  let told: string[] = [];
  // The last reading of the reply that passed the exact rules, kept where the round it came with failed its check.
  let salvaged: Judged | null = null;
  for (let attempt = 0; attempt < 2; attempt++) {
    const e = await once(ask, 'E', told.length === 0 ? words : recomposed(words, ctx.recompose.file, told));
    usage.push(...e.calls);
    if (e.answer === null) {
      told = [];
      continue;
    }
    const got = read(e.answer, input, ctx, nextN);
    if (refused(got)) {
      refusal('E', 1, got.why);
      told = [E_FAILURES[got.why] as string];
      continue;
    }
    salvaged = got.judged ?? salvaged;
    // No round to ask (the program's rules, or E's own say): the rounds end here. Round one is never here: an answer
    // with no round for it was refused above.
    if (got.questions === null) return { judged: got.judged, round: null, failed: false };
    const round: Round = { questions: got.questions, acknowledgement: got.acknowledgement };
    const tail = {
      round: { questions: round.questions, acknowledgement: round.acknowledgement },
      returning: input.returning,
      account: numbered(input.dreams),
      earlier_rounds: input.rounds.map((r) => ({ questions: r.questions, acknowledgement: r.acknowledgement, answer: r.answer })),
      rules: ctx.rules,
    };
    const verdict = await once(ask, 'E-check', JSON.stringify(tail));
    usage.push(...verdict.calls);
    const passed = verdict.answer === null ? null : passOf(verdict.answer);
    if (verdict.answer !== null && passed !== true) refusal('E-check', passed === null ? 2 : 3);
    if (passed === true) return { judged: got.judged, round, failed: false };
    told = brokenLines(ctx.recompose.rules, 'E', brokenIds(verdict.answer));
  }
  return { judged: salvaged, round: null, failed: true };
}

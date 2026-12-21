// The three reflective questions (head's message 66; steps.json V and V-check; V.md): on a read night only, after the
// reflection first shown (or after the close's invitations where none shows: the phone's to place), V composes three
// numbered, short, open questions drawn from tonight's readings, the dream and what the dreamer said tonight, and the
// build's exact rules read them, then V-check judges them. A set that fails either is composed again once, told the
// code of the exact rule it broke or "<id>: <clause>" for each rule V-check named (never the check's reason, never a word
// of the night: R3); failing again, nothing shows, and that is never an error to the phone (D201's way for the close).
//
// The request is a whitelist: the night's account, its readings (with the arc), what the dreamer wrote after them, any
// reflection shown, the opening's answered rounds, the inventory words and the phone's own match for what returns from
// earlier nights (returning.ts), and nothing else: an earlier night's account, answers, writes, readings or reflections
// have no key to arrive by (steps.json "payload_never"). Nothing is logged but numbers (R3).
import { endsOnQuestion, firstPersonIn, isoDateIn, namesWord, outside, plainLine, sameLabel, sentenceCount, speculationIn } from './exact.ts';
import type { Lens } from './instructions.ts';
import type { Call } from './models.ts';
import { objectOf } from './opening.ts';
import {
  type Asker,
  brokenIds,
  filled,
  holdsListWord,
  isRecord,
  keysOf,
  once,
  passOf,
  recomposed,
  refusal,
  wordCount,
} from './orchestrate.ts';
import type { Lang, Series } from './reading.ts';
import { seriesOf } from './reading.ts';
import { type SentReading, readingsOf } from './reflection.ts';
import { type Returning, returningOf } from './returning.ts';
import { type RuleIds, brokenLines } from './rule-ids.ts';
import { safeLog } from './safe-log.ts';
import type { FirstPerson } from './steps-table.ts';
import { type Turn, roundsOf, turnsOf } from './turns.ts';

/** What a reflective question draws on (schemas.json, V). */
export const DRAWS_ON = ['dream', 'reading', 'said', 'waking_life', 'returning'] as const;

/** The words a reflective question never holds outside quotation marks (steps.json, V's exact check). */
export const V_BANNED: readonly string[] = Object.freeze(['best', 'right', 'fits', 'series', 'pattern', 'patterns', 'predict', 'predicted']);

/** The longest a question is, in words. */
export const QUESTION_WORDS = 30;

/** The tries the questions have: composed again once. */
const TRIES = 2;

/**
 * Why an answer of V's was refused, in the order of the rules: the word a second try is told (the code's own fixed
 * error text, steps.json "recomposition"), and its place, the number logged. Append only.
 */
export const V_FAILURES = [
  'not_the_output',
  'not_three_numbered_questions',
  'draws_on_missing_or_not_known',
  'question_too_long_or_not_one_question',
  'reading_not_shown_or_not_in_the_question',
  'returning_not_the_phones_or_not_in_the_question',
  'word_outside_quotation_marks',
  'first_person_outside_quotation_marks',
  // Head's message 72, appended so no logged place moves.
  'grounding_not_exactly_one',
  'iso_date_in_text',
] as const;

/** One night's request for the questions, as parsed. */
export interface QuestionsRequest {
  readonly lang: Lang;
  readonly dreams: readonly string[];
  readonly readings: readonly SentReading[];
  /** The series question, where one ran: its tradition counts as shown tonight. */
  readonly series: Series | null;
  /** What the dreamer wrote after the readings, in order. */
  readonly writes: readonly string[];
  /** The reflection shown, or null where none was. */
  readonly reflection: string | null;
  /** The opening's answered turns tonight (rounds and the bridge), as the opening sent them. */
  readonly turns: readonly Turn[];
  /** The night's inventory words (the images' words as the opening kept them): a floor word among them is exempt. */
  readonly inventory: readonly string[];
  /** The phone's own match for what returns from earlier nights: the only thing of an earlier night that may arrive. */
  readonly returning: readonly Returning[];
}

export type ParsedQuestions = { readonly request: QuestionsRequest } | { readonly refused: 400 | 413 };

/** The whitelist: the keys a request may hold; `series`, `turns`, `inventory` and `returning` may be left out, the rest always sent. */
export const QUESTIONS_KEYS = ['lang', 'dreams', 'readings', 'series', 'writes', 'reflection', 'turns', 'inventory', 'returning'] as const;

const texts = (x: unknown): x is string[] => Array.isArray(x) && x.length > 0 && x.every(filled);

/** One night's request, as sent; or the status that refuses it. */
export function parseQuestions(body: string): ParsedQuestions {
  const json = objectOf(body, QUESTIONS_KEYS);
  if (typeof json === 'number') return { refused: json };
  if (!('readings' in json) || !('writes' in json) || !('reflection' in json)) return { refused: 400 };
  const readings = readingsOf(json['readings']);
  // A read night shows at least one reading or the arc: a night of declines alone has nothing to draw on.
  if (readings === null || !readings.some((r) => r.kind !== 'decline')) return { refused: 400 };
  const series = 'series' in json ? seriesOf(json['series']) : null;
  if (series === undefined) return { refused: 400 };
  const { writes, reflection } = json;
  if (!texts(writes) || (reflection !== null && !filled(reflection))) return { refused: 400 };
  const turns = 'turns' in json ? turnsOf(json['turns']) : [];
  if (turns === null) return { refused: 400 };
  const inventory = 'inventory' in json ? json['inventory'] : [];
  if (!Array.isArray(inventory) || inventory.length > 200 || !inventory.every((w) => filled(w) && w.length <= 200)) return { refused: 400 };
  const returning = 'returning' in json ? returningOf(json['returning']) : [];
  if (returning === null) return { refused: 400 };
  return {
    request: {
      lang: json['lang'] as Lang,
      dreams: json['dreams'] as string[],
      readings,
      series,
      writes,
      reflection,
      turns,
      inventory: inventory as string[],
      returning,
    },
  };
}

/** What the questions need besides the asker: the lenses' labels, the lists, the floor, the rules, the second try's file. */
export interface QuestionsContext {
  /** TECH·3 English as the insert carries it. */
  readonly list: string;
  /** The traditions' labels in the lenses' order, as the table files them. */
  readonly labels: readonly string[];
  /** N's first-person floor: V's exact check says "as N's" (steps.json). */
  readonly firstPerson: FirstPerson;
  /** V's built system prompt, the rules V-check is given. */
  readonly rules: string;
  readonly recompose: { readonly file: string; readonly rules: RuleIds };
}

/** The lenses' labels from the inserts, in order. */
export const labelsOf = (lenses: readonly Lens[]): string[] => lenses.map((l) => l.label);

/** The three questions, or null where they failed twice; and every call. */
export interface Questioned {
  readonly questions: readonly [string, string, string] | null;
  readonly usage: readonly Call[];
}

interface Asked {
  readonly n: number;
  readonly question: string;
  readonly draws_on: readonly string[];
  readonly reading: string | null;
  readonly returning: { readonly word: string; readonly dates: readonly string[] } | null;
  readonly grounding: boolean;
}

type Refusal = { readonly why: number };
const no = (code: (typeof V_FAILURES)[number]): Refusal => ({ why: V_FAILURES.indexOf(code) });

/** One try's answer, read by the exact rules; or why it was refused (a place in V_FAILURES). */
function read(a: Record<string, unknown>, request: QuestionsRequest, ctx: QuestionsContext, shown: readonly string[]): Asked[] | Refusal {
  if (keysOf(a) !== 'questions') return no('not_the_output');
  const list = a['questions'];
  if (!Array.isArray(list) || list.length !== 3) return no('not_three_numbered_questions');
  // A word of tonight's inventory is exempt from the first-person floor and from the words a dream may hold ("a right hand").
  const free = new Set(request.inventory.flatMap((w) => plainLine(w).split(' ')));
  const banned = V_BANNED.filter((w) => !free.has(w));
  const out: Asked[] = [];
  let grounded = 0;
  for (const [i, x] of list.entries()) {
    if (!isRecord(x) || keysOf(x) !== 'draws_on,grounding,n,question,reading,returning' || typeof x['grounding'] !== 'boolean' || x['n'] !== i + 1 || !filled(x['question'])) return no('not_three_numbered_questions');
    const { question, draws_on: draws, reading, returning } = x;
    if (!Array.isArray(draws) || draws.length === 0 || !draws.every((d) => (DRAWS_ON as readonly unknown[]).includes(d))) return no('draws_on_missing_or_not_known');
    if (sentenceCount(question) > 2 || !endsOnQuestion(question) || (question.match(/\?/g) ?? []).length !== 1 || wordCount(question) > QUESTION_WORDS) {
      return no('question_too_long_or_not_one_question');
    }
    if (reading !== null && (!filled(reading) || !shown.some((l) => sameLabel(l, reading)) || !namesWord(question, reading))) {
      return no('reading_not_shown_or_not_in_the_question');
    }
    if (returning !== null) {
      const match = isRecord(returning) && keysOf(returning) === 'dates,word' ? request.returning.find((r) => r.word === returning['word']) : undefined;
      const dates = isRecord(returning) ? returning['dates'] : undefined;
      if (
        match === undefined ||
        !Array.isArray(dates) ||
        dates.length !== match.dates.length ||
        !dates.every((d, k) => d === match.dates[k]) ||
        !namesWord(question, match.word) ||
        !match.dates.some((d) => question.includes(d))
      ) {
        return no('returning_not_the_phones_or_not_in_the_question');
      }
    }
    if (isoDateIn(question)) return no('iso_date_in_text');
    // Outside quotation marks: no TECH·3 word, none of the floor's, the first-person floor; the inventory words exempt.
    if (holdsListWord(outside(question), ctx.list) || speculationIn(question, banned)) return no('word_outside_quotation_marks');
    if (firstPersonIn(question, ctx.firstPerson, request.inventory) !== null) return no('first_person_outside_quotation_marks');
    grounded += x['grounding'] === true ? 1 : 0;
    out.push({
      n: i + 1,
      question,
      draws_on: draws as string[],
      reading: reading as string | null,
      grounding: x['grounding'] === true,
      returning: returning === null ? null : { word: (returning as Record<string, unknown>)['word'] as string, dates: (returning as Record<string, unknown>)['dates'] as string[] },
    });
  }
  // THE GROUNDING QUESTION: exactly one of the three has grounding true.
  if (grounded !== 1) return no('grounding_not_exactly_one');
  return out;
}

const refused = (x: Asked[] | Refusal): x is Refusal => 'why' in x;

const numbered = (dreams: readonly string[]) => dreams.map((text, i) => ({ dream: i + 1, text }));

/** The three reflective questions for [request], composed and checked; null where they failed twice. */
export async function questionsLive(ask: Asker, request: QuestionsRequest, ctx: QuestionsContext): Promise<Questioned> {
  const label = (lens: number): string => ctx.labels[lens] ?? '';
  const named = (r: SentReading): { label: string; text: string } => ({ label: label(r.lens), text: r.text });
  const readings = request.readings.filter((r) => r.kind === 'reading' && label(r.lens) !== '').map(named);
  const arc = request.readings.filter((r) => r.kind === 'arc' && label(r.lens) !== '').map(named)[0] ?? null;
  // The traditions shown tonight: each reading's, the arc's and the series question's, never a decline's.
  const shown = [
    ...new Set([...request.readings.filter((r) => r.kind !== 'decline').map((r) => label(r.lens)), ...(request.series === null ? [] : [label(request.series.lens)])]),
  ].filter((l) => l !== '');
  const openingAnswers = roundsOf(request.turns).map((r) => ({ questions: r.questions, answer: r.answer }));
  const account = numbered(request.dreams);
  const words = JSON.stringify({
    account,
    readings,
    arc,
    opening_answers: openingAnswers,
    said: request.writes,
    reflection: request.reflection,
    returning: request.returning,
  });
  const usage: Call[] = [];
  let told: string[] = [];
  for (let attempt = 0; attempt < TRIES; attempt++) {
    const v = await once(ask, 'V', told.length === 0 ? words : recomposed(words, ctx.recompose.file, told));
    usage.push(...v.calls);
    if (v.answer === null) {
      told = [];
      continue;
    }
    const got = read(v.answer, request, ctx, shown);
    if (refused(got)) {
      refusal('V', 1, got.why);
      told = [V_FAILURES[got.why] as string];
      continue;
    }
    const tail = {
      questions: got.map((q) => ({ n: q.n, question: q.question, draws_on: q.draws_on, reading: q.reading, returning: q.returning, grounding: q.grounding })),
      account,
      readings,
      arc,
      opening_answers: openingAnswers,
      said: request.writes,
      reflection: request.reflection,
      returning: request.returning,
      rules: ctx.rules,
    };
    const verdict = await once(ask, 'V-check', JSON.stringify(tail));
    usage.push(...verdict.calls);
    const passed = verdict.answer === null ? null : passOf(verdict.answer);
    if (verdict.answer !== null && passed !== true) refusal('V-check', passed === null ? 2 : 3);
    if (passed === true) return { questions: [got[0]?.question as string, got[1]?.question as string, got[2]?.question as string], usage };
    told = brokenLines(ctx.recompose.rules, 'V', brokenIds(verdict.answer));
  }
  safeLog('questionsLeftOut', [TRIES]);
  return { questions: null, usage };
}

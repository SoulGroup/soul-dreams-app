// The reflective questions (head's messages 66, 72 and 73; steps.json V and V-check; V.md): on a read night only, after
// the first response (U-read), or straight after the readings where the dreamer wrote nothing, V composes up to three
// numbered, open questions drawn from tonight's readings, the dream and what the dreamer said tonight; the build's exact
// floors read them, then V-check judges them. A set that fails either is composed again once, told the code of the
// exact rule it broke or "<id>: <clause>" for each rule V-check named (never the check's reason, never a word of the
// night: R3); failing again, nothing shows, and that is never an error to the phone (D201's way for the close).
//
// The request is a whitelist: the night's account, its readings (each with its hidden concepts list), what the dreamer
// wrote after them, the first response shown, the opening's answered rounds, the inventory words, the phone's own match
// for what returns from earlier nights (returning.ts), whether the plain possibility has been offered tonight, and,
// only with Life Context on, the kept sentences; nothing else: an earlier night's account, answers, writes, readings
// or reflections have no key to arrive by (steps.json "payload_never"). Nothing is logged but numbers (R3).
import { afterYour, firstPersonIn, outside, plainLine, sameLabel, speculationIn } from './exact.ts';
import type { Lens } from './instructions.ts';
import { KEPT_FAILURES, type KeptFloors, keptFailure } from './kept-check.ts';
import { type KeptSentence, keptOf } from './kept.ts';
import type { Call } from './models.ts';
import { objectOf } from './opening.ts';
import { type Asker, brokenIds, filled, holdsListWord, isRecord, keysOf, once, passOf, recomposed, refusal } from './orchestrate.ts';
import type { Lang } from './reading.ts';
import { type SentReading, readingsOf } from './reflection.ts';
import { type Returning, returningOf } from './returning.ts';
import { type RuleIds, brokenLines } from './rule-ids.ts';
import { safeLog } from './safe-log.ts';
import type { FirstPerson } from './steps-table.ts';
import { type Turn, roundsOf, turnsOf } from './turns.ts';

/** What a reflective question draws on (schemas.json, V). */
export const DRAWS_ON = ['dream', 'reading', 'said', 'waking_life', 'returning'] as const;

/** The most questions a set holds (V.md: three; the exact check no longer requires it). */
export const MOST_QUESTIONS = 3;

/** The tries the questions have: composed again once. */
const TRIES = 2;

/**
 * Why an answer of V's was refused, in the order of the rules: the word a second try is told (the code's own fixed
 * error text, steps.json "recomposition"), and its place, the number logged. Append only (the retired rules of
 * message 73 left it once, with their code).
 */
export const V_FAILURES = [
  'not_the_output',
  'not_numbered_questions',
  'draws_on_not_known',
  'reading_not_shown',
  'returning_not_the_phones',
  'word_outside_quotation_marks',
  'first_person_outside_quotation_marks',
  'concept_after_your',
  ...KEPT_FAILURES,
] as const;

/** One night's request for the questions, as parsed. */
export interface QuestionsRequest {
  readonly lang: Lang;
  readonly dreams: readonly string[];
  readonly readings: readonly SentReading[];
  /** What the dreamer wrote after the readings, in order. */
  readonly writes: readonly string[];
  /** The first response shown, or null where none was. */
  readonly reflection: string | null;
  /** The opening's answered rounds tonight, as the opening sent them. */
  readonly turns: readonly Turn[];
  /** The night's inventory words (the images' words as the opening kept them): a floor word among them is exempt. */
  readonly inventory: readonly string[];
  /** The phone's own match for what returns from earlier nights: the only thing of an earlier night that may arrive. */
  readonly returning: readonly Returning[];
  /** Whether a turn tonight carried the plain possibility (U-read's `grounding` true): the program's record (steps.json, grounding_program). */
  readonly groundingOffered: boolean;
  /** The kept sentences, with Life Context on only; tonight's night is not among them. */
  readonly kept: readonly KeptSentence[];
}

export type ParsedQuestions = { readonly request: QuestionsRequest } | { readonly refused: 400 | 413 };

/** The whitelist: the keys a request may hold; every key but the first five may be left out. */
export const QUESTIONS_KEYS = ['lang', 'dreams', 'readings', 'writes', 'reflection', 'turns', 'inventory', 'returning', 'grounding_offered', 'kept'] as const;

/** One night's request, as sent; or the status that refuses it. */
export function parseQuestions(body: string): ParsedQuestions {
  const json = objectOf(body, QUESTIONS_KEYS);
  if (typeof json === 'number') return { refused: json };
  if (!('readings' in json) || !('writes' in json) || !('reflection' in json)) return { refused: 400 };
  const readings = readingsOf(json['readings']);
  // A read night shows at least one reading: a night of declines alone has nothing to draw on.
  if (readings === null || !readings.some((r) => r.kind !== 'decline')) return { refused: 400 };
  const { writes, reflection } = json;
  // The dreamer may write nothing: V then follows the readings straight (message 70).
  if (!Array.isArray(writes) || !writes.every(filled) || (reflection !== null && !filled(reflection))) return { refused: 400 };
  const turns = 'turns' in json ? turnsOf(json['turns']) : [];
  if (turns === null) return { refused: 400 };
  const inventory = 'inventory' in json ? json['inventory'] : [];
  if (!Array.isArray(inventory) || inventory.length > 200 || !inventory.every((w) => filled(w) && w.length <= 200)) return { refused: 400 };
  const returning = 'returning' in json ? returningOf(json['returning']) : [];
  if (returning === null) return { refused: 400 };
  const offered = 'grounding_offered' in json ? json['grounding_offered'] : false;
  if (typeof offered !== 'boolean') return { refused: 400 };
  const kept = 'kept' in json ? keptOf(json['kept']) : [];
  if (kept === null) return { refused: 400 };
  return {
    request: {
      lang: json['lang'] as Lang,
      dreams: json['dreams'] as string[],
      readings,
      writes,
      reflection,
      turns,
      inventory: inventory as string[],
      returning,
      groundingOffered: offered,
      kept,
    },
  };
}

/** What the questions need besides the asker: the lenses' labels, the lists, the floors, the rules, the second try's file. */
export interface QuestionsContext {
  /** TECH·3 English as the insert carries it, with the words TECH3 adds ('session', 'sessions'). */
  readonly list: string;
  /** The traditions' labels in the lenses' order, as the table files them. */
  readonly labels: readonly string[];
  /** The phrases V never holds outside a quotation: RANKING (and 'best', 'right', 'fits'), PATTERN, PICTURE (steps.json, floors). */
  readonly banned: readonly string[];
  /** FIRST_PERSON (steps.json, floors). */
  readonly firstPerson: FirstPerson;
  /** V's built system prompt, the rules V-check is given. */
  readonly rules: string;
  /** U-kept-words.md (appended after V.md) and REMEMBERING, given a request only where it carried kept sentences. */
  readonly kept?: { readonly instruction: string; readonly floors: KeptFloors };
  /** REMEMBERING applies to V's questions always (steps.json, V's floors). */
  readonly remembering: readonly string[];
  readonly recompose: { readonly file: string; readonly rules: RuleIds };
}

/** The lenses' labels from the inserts, in order. */
export const labelsOf = (lenses: readonly Lens[]): string[] => lenses.map((l) => l.label);

/** The questions, or null where they failed twice; whether one carried the plain possibility; and every call. */
export interface Questioned {
  readonly questions: readonly string[] | null;
  /** Whether a question of the set is marked as carrying the plain possibility (grounding_program). */
  readonly grounding?: boolean;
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
function read(a: Record<string, unknown>, request: QuestionsRequest, ctx: QuestionsContext, shown: readonly string[], concepts: readonly string[]): { asked: Asked[] } | Refusal {
  if (keysOf(a) !== 'kept_quotes,questions') return no('not_the_output');
  const list = a['questions'];
  if (!Array.isArray(list) || list.length < 1 || list.length > MOST_QUESTIONS) return no('not_numbered_questions');
  // A word of tonight's inventory is exempt from the first-person floor and from the words a dream may hold ("a right hand").
  const free = new Set(request.inventory.flatMap((w) => plainLine(w).split(' ')));
  const banned = ctx.banned.filter((w) => !free.has(w));
  const out: Asked[] = [];
  for (const [i, x] of list.entries()) {
    if (!isRecord(x) || keysOf(x) !== 'draws_on,grounding,n,question,reading,returning' || typeof x['grounding'] !== 'boolean' || x['n'] !== i + 1 || !filled(x['question'])) return no('not_numbered_questions');
    const { question, draws_on: draws, reading, returning } = x;
    if (!Array.isArray(draws) || !draws.every((d) => (DRAWS_ON as readonly unknown[]).includes(d))) return no('draws_on_not_known');
    if (reading !== null && (!filled(reading) || !shown.some((l) => sameLabel(l, reading)))) return no('reading_not_shown');
    if (returning !== null) {
      const match = isRecord(returning) && keysOf(returning) === 'dates,word' ? request.returning.find((r) => r.word === returning['word']) : undefined;
      const dates = isRecord(returning) ? returning['dates'] : undefined;
      if (match === undefined || !Array.isArray(dates) || dates.length !== match.dates.length || !dates.every((d, k) => d === match.dates[k])) {
        return no('returning_not_the_phones');
      }
    }
    // Outside quotation marks: no TECH·3 word, none of the floors' phrases, the first person; the inventory words exempt.
    if (holdsListWord(outside(question), ctx.list) || speculationIn(question, [...banned, ...ctx.remembering])) return no('word_outside_quotation_marks');
    if (firstPersonIn(question, ctx.firstPerson, request.inventory) !== null) return no('first_person_outside_quotation_marks');
    if (afterYour(question, concepts) !== null) return no('concept_after_your');
    out.push({
      n: i + 1,
      question,
      draws_on: draws as string[],
      reading: reading as string | null,
      grounding: x['grounding'] === true,
      returning: returning === null ? null : { word: (returning as Record<string, unknown>)['word'] as string, dates: (returning as Record<string, unknown>)['dates'] as string[] },
    });
  }
  // Kept words: only what the request carried, each verbatim from the kept sentences (empty with Life Context off).
  const keptBad = keptFailure(out.map((q) => q.question), a['kept_quotes'], ctx.kept === undefined ? [] : request.kept, ctx.kept?.floors ?? { never: [] });
  if (keptBad !== null) return { why: V_FAILURES.indexOf(keptBad) };
  return { asked: out };
}

const refused = (x: { asked: Asked[] } | Refusal): x is Refusal => 'why' in x;

const numbered = (dreams: readonly string[]) => dreams.map((text, i) => ({ dream: i + 1, text }));

/** The reflective questions for [request], composed and checked; null where they failed twice. */
export async function questionsLive(ask: Asker, request: QuestionsRequest, ctx: QuestionsContext): Promise<Questioned> {
  const label = (lens: number): string => ctx.labels[lens] ?? '';
  const readings = request.readings
    .filter((r) => r.kind === 'reading' && label(r.lens) !== '')
    .map((r) => ({ label: label(r.lens), text: r.text, concepts: r.concepts ?? [] }));
  // The traditions shown tonight: each reading's, never a decline's.
  const shown = [...new Set(request.readings.filter((r) => r.kind !== 'decline').map((r) => label(r.lens)))].filter((l) => l !== '');
  const concepts = readings.flatMap((r) => r.concepts);
  const openingAnswers = roundsOf(request.turns).map((r) => ({ questions: r.questions, answer: r.answer }));
  const account = numbered(request.dreams);
  const keptOn = request.kept.length > 0 && ctx.kept !== undefined;
  const words = JSON.stringify({
    account,
    readings,
    opening_answers: openingAnswers,
    said: request.writes,
    first_response: request.reflection,
    returning: request.returning,
    plain_possibility_offered: request.groundingOffered,
    // LAST: the kept sentences, tonight's night excluded by the phone (steps.json, V's request layout).
    ...(keptOn ? { kept: request.kept } : {}),
  });
  const more = keptOn ? { system: [ctx.kept?.instruction ?? ''] } : {};
  const usage: Call[] = [];
  let told: string[] = [];
  for (let attempt = 0; attempt < TRIES; attempt++) {
    const v = await once(ask, 'V', told.length === 0 ? words : recomposed(words, ctx.recompose.file, told), more);
    usage.push(...v.calls);
    if (v.answer === null) {
      told = [];
      continue;
    }
    const got = read(v.answer, request, ctx, shown, concepts);
    if (refused(got)) {
      refusal('V', 1, got.why);
      told = [V_FAILURES[got.why] as string];
      continue;
    }
    const tail = {
      questions: got.asked.map((q) => ({ n: q.n, question: q.question, draws_on: q.draws_on, reading: q.reading, returning: q.returning, grounding: q.grounding })),
      account,
      readings,
      said: request.writes,
      first_response: request.reflection,
      returning: request.returning,
      plain_possibility_offered: request.groundingOffered,
      rules: ctx.rules,
      ...(keptOn ? { kept: request.kept } : {}),
    };
    const verdict = await once(ask, 'V-check', JSON.stringify(tail));
    usage.push(...verdict.calls);
    const passed = verdict.answer === null ? null : passOf(verdict.answer);
    if (verdict.answer !== null && passed !== true) refusal('V-check', passed === null ? 2 : 3);
    if (passed === true) return { questions: got.asked.map((q) => q.question), grounding: got.asked.some((q) => q.grounding), usage };
    told = brokenLines(ctx.recompose.rules, 'V', brokenIds(verdict.answer));
  }
  safeLog('questionsLeftOut', [TRIES]);
  return { questions: null, usage };
}

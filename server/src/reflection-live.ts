// The close's reflection composed at run time (the plan's Task 10; The
// Close Draft 5, "The reflection"): U-read on a read night, U-unread on one
// not yet read, then U-check on the paragraph with each quotation and the
// source the server found for it. A quotation is the dreamer's or the
// night's words letter for letter: the server finds each in what the phone
// sent and hands the phone its site; a quotation it cannot find, a paragraph not ending on a full stop (closing marks
// after it allowed), or a first quotation that is not from what the dreamer wrote, is refused, and so is the
// paragraph (no ceiling of words or quotations: message 64). A paragraph that fails is composed again once (D196),
// and failing again is left out, the rest of the close standing, nothing shown in its place (D201, question 29).
// "Nothing connected" shows nothing too. A read night's paragraph lists its concepts in a hidden field, checked by
// rule and never shown; an unread night's names no tradition and no concept, which a floor outside quotation marks keeps.
// A paragraph's second try is told, last, the rules it broke (message 63): the code of the build's own rule it
// failed, or "<id>: <clause>" for each rule the check named; an unread night is checked by U-unread-check.
// Nothing is logged but codes and numbers (R3).
import { afterYour, firstPersonIn, firstSentence, namesWord, outside, phraseOutside, quotedIn, sameLabel } from './exact.ts';
import type { Lens } from './instructions.ts';
import type { Call } from './models.ts';
import { safeLog } from './safe-log.ts';
import { type Asker, brokenIds, filled, isRecord, keysOf, occursIn, once, passOf, recomposed, refusal, wordCount } from './orchestrate.ts';
import { conceptsOf, sectionsThreeFour } from './reading-live.ts';
import { isoDateIn } from './exact.ts';
import { KEPT_FAILURES, type KeptFloors, keptFailure } from './kept-check.ts';
import { type RuleIds, brokenLines } from './rule-ids.ts';
import type { FirstPerson } from './steps-table.ts';
import { type Reflected, type ReflectionRequest, type Site, type SourceList, shuffled } from './reflection.ts';

/** Where U says a quotation comes from, and the list of the request it is found in. */
const READ_FROM: Readonly<Record<string, SourceList>> = Object.freeze({
  response: 'writes',
  dream: 'dreams',
  late_telling: 'dreams',
  reading: 'readings',
  arc: 'readings',
});
const UNREAD_FROM: Readonly<Record<string, SourceList>> = Object.freeze({ written_before_read: 'writes', dream: 'dreams' });

/** The tries a reflection has: composed again once (D196). */
const TRIES = 2;

/** What the reflection needs besides the asker: the lenses' labels, U's built prompt (the check's rules), the first-person floors, a second try's file and rules. */
export interface ReflectionContext {
  readonly lenses: readonly Lens[];
  /** A lens file's text (the sections 3 and 4 the request and the check are given). */
  readonly lensText: (file: string) => string;
  readonly rulesOf: (id: string) => string;
  /** The table's first-person floor for U-read and for U-unread (message 63). */
  readonly firstPerson: { readonly read: FirstPerson; readonly unread: FirstPerson };
  /**
   * U-kept-words.md (appended after U-read.md) and the table's floors for kept words (head's message 72): given a
   * request only where it carried kept sentences, Life Context on. None where not given.
   */
  readonly kept?: { readonly instruction: string; readonly floors: KeptFloors };
  readonly recompose: { readonly file: string; readonly rules: RuleIds };
}

/** Why a parse refused, by the rule's place (the list above [parse]): the word a second try is told. */
export const U_FAILURES = [
  'not_the_output',
  'flags_not_given',
  'the_answer_not_whole',
  'paragraph_or_quotations_wrong',
  'more_than_120_words',
  'first_quotation_not_from_the_dreamer',
  'quotation_not_found_in_its_source',
  'quotation_not_in_the_paragraph',
  'two_quotations_on_the_same_words',
  'paragraph_not_ending_on_a_full_stop',
  'question_mark_in_the_paragraph',
  'first_person_outside_a_quotation',
  'quoted_words_not_listed',
  // Head's messages 63 and 64: the concepts of a read night (13 to 18), the floor of an unread night (19). Number 4,
  // the ceiling of 120 words, is retired and stays in its place: the list is append-only.
  'concept_name_not_in_the_text',
  'concept_after_your',
  'concept_tradition_not_shown',
  'concept_span_not_from_the_dreamer',
  'first_sentence_names_a_concept',
  'short_start_over_one_concept',
  'tradition_or_concept_word_outside_a_quotation',
  // Head's message 72: no ISO date, what returns is the phone's own and in the text, and the kept-words checks.
  'iso_date_in_text',
  'returning_not_the_phones_or_not_in_the_text',
  ...KEPT_FAILURES,
] as const;

/** Closing quotation marks and brackets that may follow a paragraph's last full stop (D197, owner). */
const CLOSING = /[\u0022\u0027\u2019\u201d\u00ab\u00bb\u203a)\]}]+$/u;

/** Whether [text] ends in a full stop, followed by nothing but closing quotation marks or brackets. */
export const endsOnFullStop = (text: string): boolean => text.trim().replace(CLOSING, '').endsWith('.');

const overlaps = (a: Site, b: Site): boolean =>
  a.source.list === b.source.list && a.source.index === b.source.index && a.start < b.end && b.start < a.end;

/** The reflection for one hand-over, or null (nothing connected, or left out after two tries). */
export async function reflectLive(
  ask: Asker,
  request: ReflectionRequest,
  ctx: ReflectionContext,
  seed: number,
): Promise<Reflected> {
  const label = (lens: number): string => ctx.lenses[lens]?.label ?? '';
  const id = request.read ? 'U-read' : 'U-unread';
  // An unread night is checked by U-unread-check, its rules and ids those of U-unread (message 63).
  const checkId = request.read ? 'U-check' : 'U-unread-check';
  const group = request.read ? 'U' : 'U-unread';
  const floor = request.read ? ctx.firstPerson.read : ctx.firstPerson.unread;
  const from = request.read ? READ_FROM : UNREAD_FROM;
  const texts: Readonly<Record<SourceList, readonly (string | null)[]>> = {
    dreams: request.dreams,
    writes: request.writes,
    readings: request.read ? request.readings.map((r) => (r.kind === 'decline' ? null : r.text)) : [],
  };
  const writes = request.writes.map((text, i) => ({ text, start: i === request.from }));
  const quoted = request.quoted;
  const account = request.dreams.map((text, i) => ({ dream: i + 1, text }));
  // The traditions shown tonight (a reading or the arc), in the lenses' order, each with its
  // file's sections 3 and 4 (message 63): what U is given and, for those it names, what U-check is.
  const shown = request.read
    ? [...new Set(request.readings.filter((r) => r.kind !== 'decline').map((r) => r.lens))]
        .sort((a, b) => a - b)
        .map((lens) => label(lens))
        // A lens index no label stands for names no tradition.
        .filter((name) => name !== '')
    : [];
  const sectionsOf = (name: string): string => {
    const file = ctx.lenses.find((l) => l.label === name)?.file;
    if (file === undefined) throw new Error('no-lens');
    return sectionsThreeFour(ctx.lensText(file));
  };
  const readings = request.read
    ? shuffled(
        request.readings.filter((r) => r.kind === 'reading').map((r) => ({ label: label(r.lens), text: r.text })),
        seed,
      )
    : [];
  const arcShown = request.read ? (request.readings.filter((r) => r.kind === 'arc').map((r) => ({ label: label(r.lens), text: r.text }))[0] ?? null) : null;
  // Head's message 72: what returns (the phone's match) and the kept sentences, the latter only on a read night with
  // Life Context on and only with the instruction file to go with them; always the last block of the words.
  const returning = request.read ? (request.returning ?? []) : [];
  const kept = request.read && ctx.kept !== undefined ? (request.kept ?? []) : [];
  const words = request.read
    ? {
        account,
        readings,
        traditions: shown.map((name) => ({ label: name, sections: sectionsOf(name) })),
        marked: [],
        arc: arcShown,
        // The conversation so far, then the write to answer marked (message 72: one continuing conversation).
        conversation: request.responses,
        // The write follows the reflective questions: they are given as what it answers (message 66).
        ...(request.questions === undefined ? {} : { reflective_questions: request.questions }),
        returning,
        writes,
        quoted,
        ...(kept.length === 0 ? {} : { kept }),
      }
    : { account, writes, quoted };
  const keptInstruction = kept.length === 0 || ctx.kept === undefined ? {} : { system: [ctx.kept.instruction] };
  // The writes are the dreamer's response, all of it after the readings: `from` only marks this hand-over's first.
  const startWords = wordCount(request.writes[request.from] ?? '');

  // A quotation's site: the first place its words stand, letter for letter,
  // in the list U names (a reading by its tradition's label), not quoted before.
  const siteOf = (q: Record<string, unknown>): Site | null => {
    const list = typeof q['from'] === 'string' ? from[q['from']] : undefined;
    const text = q['text'];
    if (list === undefined || !filled(text)) return null;
    const candidates = texts[list]
      .map((t, index) => ({ t, index }))
      .filter(({ t, index }) => {
        if (t === null) return false;
        if (list !== 'readings') return true;
        const r = request.read ? request.readings[index] : undefined;
        const kind = q['from'] === 'arc' ? 'arc' : 'reading';
        return r !== undefined && r.kind === kind && label(r.lens) === q['label'];
      });
    for (const { t, index } of candidates) {
      const start = (t as string).indexOf(text);
      if (start === -1) continue;
      const site = { source: { list, index }, start, end: start + text.length };
      if (!quoted.some((s) => overlaps(s, site))) return site;
    }
    return null;
  };

  type Concept = { tradition: string; name: string; span: string };
  type Made = { text: string; quotes: Site[]; quotations: { text: string; from: string }[]; concepts: { tradition: string; name: string; dreamer_span: string }[]; keptQuotes: unknown; said: { word: string; date: string }[] };
  // Why a parse refused, by the rule (D192): 1 the flags, 2 the shape, 3 the paragraph or the quotes' list, 4 retired
  // (the 120 words), 5 the first quotation's source, 6 a quotation not found where it should be, 7 a quotation not in
  // the paragraph, 8 two quotations on the same words, 9 the paragraph not ending on a full stop, 10 a question mark
  // outside quotation marks, 11 a first-person word outside them (an inventory word of the request exempt), 12 words
  // in quotation marks that are not a listed quote, 13 to 18 a concept's rules, 19 an unread night's tradition or
  // concept word. For 9 to 12 the words counted and the codes of the last two characters go with it: numbers only,
  // never a word (R3). A second try is told the rule's word, U_FAILURES at its number.
  let why: number[] = [0];
  const refuse = (reason: number, ...more: number[]): null => {
    why = [reason, ...more];
    return null;
  };
  const parse = (a: Record<string, unknown>): Made | null => {
    if (typeof a['thanked'] !== 'boolean' || typeof a['asked_what_app_is'] !== 'boolean') return refuse(1);
    // The schema makes every answer hold all its keys (schemas.json, U-read and U-unread): a read night's carry the
    // concepts (hidden, message 64), what returns and the kept quotes (message 72); an unread night's none of them.
    // Every write is answered (message 72): there is no "nothing connected" and the quotations may be none.
    const keys = request.read ? 'asked_what_app_is,concepts,kept_quotes,quotes,reflection,returning,thanked' : 'asked_what_app_is,quotes,reflection,thanked';
    if (keysOf(a) !== keys) return refuse(2);
    const text = a['reflection'];
    const list = a['quotes'];
    const concepts = request.read ? conceptsOf(a['concepts'], true) : [];
    if (concepts === null) return refuse(2);
    if (!filled(text) || !Array.isArray(list)) return refuse(3);
    const trimmed = text.trim();
    const counted = [wordCount(text), trimmed.charCodeAt(trimmed.length - 1), trimmed.charCodeAt(trimmed.length - 2) || 0];
    if (!endsOnFullStop(text)) return refuse(9, ...counted);
    // A question mark inside the dreamer's quoted words is theirs; the app's own voice asks nothing.
    if (outside(text).includes('?')) return refuse(10, ...counted);
    if (firstPersonIn(text, floor, request.inventory) !== null) return refuse(11, ...counted);
    // No tradition and no concept in an unread night's words, outside quotation marks; a word of tonight's account is exempt.
    if (!request.read && phraseOutside(text, ['concept', 'concepts', 'tradition', 'traditions', ...ctx.lenses.map((l) => l.label)], request.dreams) !== null) return refuse(19, ...counted);
    // A quotation holds its words and where they come from; a read night's also its tradition's label and sentence id.
    const quoteKeys = request.read ? 'from,label,sentence_id,text' : 'from,text';
    if (!list.every((q) => isRecord(q) && keysOf(q) === quoteKeys)) return refuse(3);
    // Number 5, the first quotation from the dreamer's response, is retired (message 72) and stays in its place.
    const sites: Site[] = [];
    for (const q of list) {
      const site = siteOf(q);
      if (site === null) return refuse(6);
      if (!text.includes(q['text'] as string)) return refuse(7);
      if (sites.some((s) => overlaps(s, site))) return refuse(8);
      sites.push(site);
    }
    // Every segment set in quotation marks is one of the listed quotes (U's rule): none passes unchecked, and a kept
    // sentence is checked as the kept quotes, not here. A mark of punctuation just inside the quotation mark
    // (a full stop, a comma) is not part of the words.
    const core = (x: string): string => x.trim().replace(/^[\s.,;:!?\u2026]+|[\s.,;:!?\u2026]+$/gu, '');
    const keptTexts = kept.map((k) => core(k.text));
    const listed = [...list.map((q) => core(q['text'] as string)), ...keptTexts];
    if (quotedIn(text).some((seg) => !listed.includes(core(seg)))) return refuse(12, ...counted);
    // The concepts (messages 63 and 64): each name in the text, none directly after "your" outside quotation marks,
    // each tradition one shown tonight, each span in what the dreamer wrote after the readings, none in the first
    // sentence, at most one where the start write holds fewer than forty words.
    const names = concepts.map((c) => c.name);
    if (names.some((n) => !namesWord(text, n))) return refuse(13);
    if (afterYour(text, names) !== null) return refuse(14);
    // A tradition as the model spells it is the label as the table files it (dash, apostrophe, case, composition).
    const labelOf = (name: string): string | undefined => shown.find((l) => sameLabel(l, name));
    if (concepts.some((c) => labelOf(c.tradition) === undefined)) return refuse(15);
    if (concepts.some((c) => !request.writes.some((w) => occursIn((c as Concept).span, w)))) return refuse(16);
    const first = firstSentence(text);
    if (names.some((n) => namesWord(first, n))) return refuse(17);
    if (startWords < 40 && concepts.length > 1) return refuse(18);
    // Message 72: no ISO date shows; what returns is the phone's own with its word and date in the text; kept words.
    if (isoDateIn(text)) return refuse(20);
    let said: { word: string; date: string }[] = [];
    if (request.read) {
      const r = a['returning'];
      if (!Array.isArray(r) || r.some((e) => !isRecord(e) || keysOf(e) !== 'date,word' || typeof e['word'] !== 'string' || typeof e['date'] !== 'string')) return refuse(2);
      said = r as { word: string; date: string }[];
      for (const e of said) {
        if (!returning.some((m) => m.word === e.word && m.dates.includes(e.date)) || !namesWord(text, e.word) || !text.includes(e.date)) return refuse(21);
      }
      const bad = keptFailure([text], a['kept_quotes'], kept, ctx.kept?.floors ?? { never: [], before: [] });
      if (bad !== null) return refuse(22 + KEPT_FAILURES.indexOf(bad));
    }
    return {
      keptQuotes: request.read ? a['kept_quotes'] : [],
      said,
      text,
      quotes: sites,
      quotations: list.map((q) => ({ text: q['text'] as string, from: q['from'] as string })),
      concepts: concepts.map((c) => ({ tradition: labelOf(c.tradition) as string, name: c.name, dreamer_span: (c as Concept).span })),
    };
  };
  const usage: Call[] = [];
  // D196 (owner): a paragraph that fails a rule, or its check, is composed again once, from the same words; failing
  // again, the reflection alone is left out and the rest of the close stands. The close never fails the night.
  let told: string[] = [];
  for (let attempt = 0; attempt < TRIES; attempt++) {
    why = [0];
    const base = JSON.stringify(words);
    const u = await once(ask, id, told.length === 0 ? base : recomposed(base, ctx.recompose.file, told), keptInstruction);
    usage.push(...u.calls);
    const made = u.answer === null ? null : parse(u.answer);
    if (made === null) {
      if (u.answer !== null) refusal(id, 1, ...why);
      told = u.answer === null ? [] : [U_FAILURES[why[0] as number] ?? U_FAILURES[0]];
      continue;
    }
    const quotations = made.quotations.map((q) => ({ text: q.text, source: q.from }));
    // U-check's request (message 63): the response, its quotations and their sources, the concepts with their spans,
    // what the dreamer wrote, the night; for the traditions the concepts name, their sections 3 and 4 as fixed blocks.
    const named = [...new Set(made.concepts.map((c) => c.tradition))];
    const night = { account, readings, arc: arcShown };
    const tail = request.read
      ? {
          response: made.text,
          quotations,
          concepts: made.concepts,
          // As the phone gave them, and the kept sentences with their dates (U-check's layout, message 72).
          returning,
          conversation: request.responses,
          written: writes,
          night,
          ...(kept.length === 0 ? {} : { kept }),
          rules: ctx.rulesOf(id),
        }
      : { response: made.text, quotations, written: writes, dream: account, rules: ctx.rulesOf(id) };
    const check = await once(ask, checkId, JSON.stringify(tail), named.length === 0 ? {} : { blocks: named.map((n) => `${n}\n\n${sectionsOf(n)}`) });
    usage.push(...check.calls);
    const verdict = check.answer === null ? null : passOf(check.answer);
    if (check.answer !== null && verdict !== true) refusal(checkId, verdict === null ? 2 : 3);
    if (verdict === true) return { reflection: { text: made.text, quotes: made.quotes }, leftOut: false, usage };
    told = brokenLines(ctx.recompose.rules, group, brokenIds(check.answer));
  }
  safeLog('reflectionLeftOut', [TRIES]);
  return { reflection: null, leftOut: true, usage };
}

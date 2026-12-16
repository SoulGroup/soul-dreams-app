// The close's reflection composed at run time (the plan's Task 10; The
// Close Draft 5, "The reflection"): U-read on a read night, U-unread on one
// not yet read, then U-check on the paragraph with each quotation and the
// source the server found for it. A quotation is the dreamer's or the
// night's words letter for letter: the server finds each in what the phone
// sent and hands the phone its site; a quotation it cannot find, a sixth
// quotation, more than 120 words, a paragraph not ending on a full stop (closing marks after it allowed), or
// a first quotation that is not from what the dreamer wrote, is refused, and
// so is the paragraph. "Nothing connected" is the empty case (W22). The
// table's own fallback, the closed-set stand-in, needs the register's
// phrases, which are not filed (the plan's question 20): until then a
// paragraph that fails is composed again once (D196), and failing again is
// left out, the rest of the close standing.
// A paragraph's second try is told, last, the rules it broke (message 63): the code of the build's own rule it
// failed, or "<id>: <clause>" for each rule the check named; an unread night is checked by U-unread-check.
// Nothing is logged but codes and numbers (R3).
import { firstPersonIn, outside, quotedIn } from './exact.ts';
import type { Lens } from './instructions.ts';
import type { Call } from './models.ts';
import { safeLog } from './safe-log.ts';
import { type Asker, brokenIds, filled, isRecord, keysOf, once, passOf, recomposed, refusal, wordCount } from './orchestrate.ts';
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
const FIRST = { read: 'response', unread: 'written_before_read' };

/** At most this many quotations and words in a reflection (U's file; The Close). */
export const MOST_QUOTES = 5;
export const MOST_WORDS = 120;
/** The tries a reflection has: composed again once (D196). */
const TRIES = 2;

/** What the reflection needs besides the asker: the lenses' labels, U's built prompt (the check's rules), the first-person floors, a second try's file and rules. */
export interface ReflectionContext {
  readonly lenses: readonly Lens[];
  readonly rulesOf: (id: string) => string;
  /** The table's first-person floor for U-read and for U-unread (message 63). */
  readonly firstPerson: { readonly read: FirstPerson; readonly unread: FirstPerson };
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
  const words = request.read
    ? {
        account: request.dreams.map((text, i) => ({ dream: i + 1, text })),
        readings: shuffled(
          request.readings.filter((r) => r.kind === 'reading').map((r) => ({ label: label(r.lens), text: r.text })),
          seed,
        ),
        marked: [],
        arc: request.readings.filter((r) => r.kind === 'arc').map((r) => ({ label: label(r.lens), text: r.text }))[0] ?? null,
        series_question: request.series === null ? null : { label: label(request.series.lens), text: request.series.text },
        writes,
        quoted,
      }
    : { account: request.dreams.map((text, i) => ({ dream: i + 1, text })), writes, quoted };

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

  type Made = { text: string; quotes: Site[]; quotations: { text: string; from: string }[] } | 'none';
  // Why a parse refused, by the rule (D192): 1 the flags, 2 the shape, 3 the paragraph or the count of quotes,
  // 4 more than 120 words, 5 the first quotation's source, 6 a quotation not found where it should be, 7 a
  // quotation not in the paragraph, 8 two quotations on the same words, 9 the paragraph not ending on a full stop,
  // 10 a question mark outside quotation marks, 11 a first-person word outside them (the request carries no inventory
  // words, so none is exempt), 12 words in quotation marks that are not a listed quote. For 4, 9, 10 and 11 the words counted and the codes of the last two characters go with it:
  // numbers only, never a word (R3). A second try is told the rule's word, U_FAILURES at its number.
  let why: number[] = [0];
  const refuse = (reason: number, ...more: number[]): null => {
    why = [reason, ...more];
    return null;
  };
  const parse = (a: Record<string, unknown>): Made | null => {
    if (typeof a['thanked'] !== 'boolean' || typeof a['asked_what_app_is'] !== 'boolean') return refuse(1);
    // The schema makes every answer hold all five keys (schemas.json, U-read and U-unread): nothing_connected is
    // always there, and with it true the reflection is null and the quotations empty, else it is not the answer.
    if (typeof a['nothing_connected'] !== 'boolean' || keysOf(a) !== 'asked_what_app_is,nothing_connected,quotes,reflection,thanked') return refuse(2);
    const text = a['reflection'];
    const list = a['quotes'];
    if (a['nothing_connected']) return text === null && Array.isArray(list) && list.length === 0 ? 'none' : refuse(2);
    if (!filled(text) || !Array.isArray(list) || list.length === 0 || list.length > MOST_QUOTES) return refuse(3);
    const kept = text.trim();
    const counted = [wordCount(text), kept.charCodeAt(kept.length - 1), kept.charCodeAt(kept.length - 2) || 0];
    if (counted[0]! > MOST_WORDS) return refuse(4, ...counted);
    if (!endsOnFullStop(text)) return refuse(9, ...counted);
    // A question mark inside the dreamer's quoted words is theirs; the app's own voice asks nothing.
    if (outside(text).includes('?')) return refuse(10, ...counted);
    if (firstPersonIn(text, floor, []) !== null) return refuse(11, ...counted);
    if (!list.every(isRecord)) return refuse(3);
    if (list[0]?.['from'] !== FIRST[request.read ? 'read' : 'unread']) return refuse(5);
    const sites: Site[] = [];
    for (const q of list) {
      const site = siteOf(q);
      if (site === null) return refuse(6);
      if (!text.includes(q['text'] as string)) return refuse(7);
      if (sites.some((s) => overlaps(s, site))) return refuse(8);
      sites.push(site);
    }
    // Every segment set in quotation marks is one of the listed quotes (U's rule): none passes unchecked.
    // A mark of punctuation just inside the quotation mark (a full stop, a comma) is not part of the words.
    const core = (x: string): string => x.trim().replace(/^[\s.,;:!?\u2026]+|[\s.,;:!?\u2026]+$/gu, '');
    const listed = list.map((q) => core(q['text'] as string));
    if (quotedIn(text).some((seg) => !listed.includes(core(seg)))) return refuse(12, ...counted);
    return { text, quotes: sites, quotations: list.map((q) => ({ text: q['text'] as string, from: q['from'] as string })) };
  };
  const usage: Call[] = [];
  // D196 (owner): a paragraph that fails a rule, or its check, is composed again once, from the same words; failing
  // again, the reflection alone is left out and the rest of the close stands. The close never fails the night.
  let told: string[] = [];
  for (let attempt = 0; attempt < TRIES; attempt++) {
    why = [0];
    const base = JSON.stringify(words);
    const u = await once(ask, id, told.length === 0 ? base : recomposed(base, ctx.recompose.file, told));
    usage.push(...u.calls);
    const made = u.answer === null ? null : parse(u.answer);
    if (made === null) {
      if (u.answer !== null) refusal(id, 1, ...why);
      told = u.answer === null ? [] : [U_FAILURES[why[0] as number] ?? U_FAILURES[0]];
      continue;
    }
    if (made === 'none') return { reflection: null, leftOut: false, usage };
    const quotations = made.quotations.map((q) => ({ text: q.text, source: q.from }));
    const check = await once(ask, checkId, JSON.stringify({ paragraph: made.text, quotations, rules: ctx.rulesOf(id) }));
    usage.push(...check.calls);
    const verdict = check.answer === null ? null : passOf(check.answer);
    if (check.answer !== null && verdict !== true) refusal(checkId, verdict === null ? 2 : 3);
    if (verdict === true) return { reflection: { text: made.text, quotes: made.quotes }, leftOut: false, usage };
    told = brokenLines(ctx.recompose.rules, group, brokenIds(check.answer));
  }
  safeLog('reflectionLeftOut', [TRIES]);
  return { reflection: null, leftOut: true, usage };
}

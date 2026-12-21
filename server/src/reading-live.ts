// The readings composed at run time (the plan's Task 11 and Part 9; Lens Practice
// Draft 11 §3, §4, §6, §7, §9; head's message 54): the markers and the chain where
// the opening did not reach them (Interpret Now); K's ranking of all twelve traditions
// by fit, checked by its exact check and by K-check; the order by degree with ties by
// the night's seed; three readings every night and three the cap, the depth score
// setting only length; one N for each of the first three and, speculatively, the next
// three, each with its span checked and N-check; a place a decline or a failed
// reading leaves goes to the next tradition down the order, decided by the order
// alone, never by which came back first; a decline shows only when the order is
// exhausted; O's divergence on a block that passed and N-check again; then the arc
// (P, P-check) by a shown tradition with an account of a night. N and P answer a hidden grounding, checked
// word for word against the night and never shown; the image's word stands in the paragraph of its dream, the
// first-person floor and the phrase floor hold outside quotation marks, and a second try is told the rules it broke
// by id and clause (message 63). The press (Q) waits
// for TECH·5's additions and the series question (X) for the recurrence, so the band
// carries neither. Nothing is logged but codes and numbers (R3).
// The readings composed at run time (the plan's Task 11 and Part 9; Lens Practice Draft 11 §3, §4, §6, §7;
// head's messages 54 and 73): K's ranking of all twelve traditions by fit over the inventory's images, checked by
// its exact check and by K-check; the order by degree with ties by the night's seed; the top three composed at once
// (one N each), and a place lost replaced by the next of the order, to a ceiling of six; each N's span and floors
// checked, then N-check, composed again once. The markers, the chain, the depth score, the seeded second paragraph,
// the divergence (O) and the arc (P) retired at message 73. N answers a hidden grounding, checked against the night
// and never shown; the image's word stands in the text, the floors hold outside quotation marks, and a second try
// is told the rules it broke by id and clause (message 63). Nothing is logged but codes and numbers (R3).
import { afterYour, firstPersonIn, namesWord, outside, sameLabel, speculationIn, unfoundQuote } from './exact.ts';
import { KEPT_FAILURES, type KeptFloors, keptFailure } from './kept-check.ts';
import type { Inserts } from './instructions.ts';
import type { Call } from './models.ts';
import { chosenImage, freshState, type Image, type State } from './opening-live.ts';
import { roundsOf } from './turns.ts';
import { CAP, FITS, type ImageRef, orderByFit, type Outcome, parseRanking, type Ranked, walk } from './selection.ts';
import {
  type Asker,
  brokenIds,
  filled,
  isRecord,
  keysOf,
  occursIn,
  once,
  passOf,
  recomposed,
  refusal,
  run,
  seeded,
} from './orchestrate.ts';
import type { Band, ReadingRequest } from './reading.ts';
import { type RuleIds, brokenLines } from './rule-ids.ts';
import { safeLog } from './safe-log.ts';
import type { Floors } from './steps-table.ts';

/**
 * Where the Dev diagnosis listens (head's message 58 item 3): each try that failed, by the check that refused it and
 * the rules N-check named. Never set by a deployed server; only the diagnosis script sets it, on invented nights (R2):
 * what it keeps is counts, and for an N-check refusal the words of the refusal, in a file for the export only (R3).
 * Nothing is recorded or logged from here.
 */
export interface ReadingEvent {
  /** The build's own check of N ('exact'), or the model check of N ('N-check'). */
  readonly check: 'exact' | 'N-check';
  /** The code of the build's own check that failed, or the rule ids the model check named. */
  readonly broken: readonly string[];
  /** The model check's reasons, with the ids they came with (Dev only, invented nights; message 63). */
  readonly cited?: readonly { readonly id: string; readonly reason: string }[];
  /** An N-check refusal only (head's message 60 item 2): where it was, its K entry and the reading refused. */
  readonly at?: {
    readonly index: number;
    readonly attempt: number;
    readonly entry: { readonly label: string; readonly fit: string; readonly image: unknown; readonly evidence: readonly string[]; readonly needs: readonly string[] };
    readonly reading: string;
  };
}
export const readingObserver: { current: ((event: ReadingEvent) => void) | null } = { current: null };

/** A reading as the phone keeps it: its tradition (W13's place), its words, its kind. The grounding is hidden and kept by no one: `why` is always null (message 63). */
export interface LiveReading {
  readonly lens: number;
  readonly text: string;
  readonly kind: 'reading';
  readonly why: null;
  /** The dream the reading is about, counted from 0 (its grounding's, which is its image's). */
  readonly dream?: number;
  /** The names of the concepts the reading listed: hidden, never shown; the phone keeps them for V's floor (message 73). */
  readonly concepts: readonly string[];
}

/** What the readings need besides the asker: the inserts, a lens file's text, an entry's built prompt (the checks' rules). */
export interface ReadingContext {
  readonly inserts: Inserts;
  readonly lensText: (file: string) => string;
  readonly rulesOf: (id: string) => string;
  /** The table's floors (steps.json, floors): N holds FIRST_PERSON, PICTURE, RANKING, QUESTION and, with kept words, REMEMBERING. */
  readonly floors: Pick<Floors, 'firstPerson' | 'picture' | 'ranking' | 'remembering' | 'rememberingN'>;
  /** What a second try is told (message 63): _recompose.md and the ids and clauses of the checks. */
  readonly recompose: { readonly file: string; readonly rules: RuleIds };
  /** The kept-words files (head's message 72): N-kept-words.md appended after N's system, N-check-kept-words.md after N-check's rules, both only where the request carried kept words. */
  readonly kept?: { readonly instruction: string; readonly rules: string };
}

/** A lens's sections 3 and 4, its account of a dream and its vocabulary (the checks' fixed block). */
export function sectionsThreeFour(text: string): string {
  const lines = text.split('\n');
  const start = lines.findIndex((l) => l.startsWith('## 3.'));
  if (start === -1) throw new Error('no-section');
  const end = lines.findIndex((l, i) => i > start && l.startsWith('## ') && !l.startsWith('## 4.'));
  return lines.slice(start, end === -1 ? undefined : end).join('\n').trim();
}

/**
 * [x] as the concepts a text lists (name and tradition, and with [spans] the dreamer's words each connects to), or null
 * when it is not that shape: a list of records with exactly those keys, each a filled string.
 */
export function conceptsOf(x: unknown, spans = false): (Concept & { readonly span?: string })[] | null {
  if (!Array.isArray(x)) return null;
  const out: (Concept & { readonly span?: string })[] = [];
  for (const c of x) {
    if (!isRecord(c) || keysOf(c) !== (spans ? 'dreamer_span,name,tradition' : 'name,tradition')) return null;
    if (!filled(c['name']) || !filled(c['tradition']) || (spans && !filled(c['dreamer_span']))) return null;
    out.push({ tradition: c['tradition'].trim(), name: c['name'].trim(), ...(spans ? { span: c['dreamer_span'] as string } : {}) });
  }
  return out;
}

/** A lens's section 5, its question and its condition (K's fixed block). */
export function sectionFive(text: string): string {
  const lines = text.split('\n');
  const start = lines.findIndex((l) => l.startsWith('## 5.'));
  if (start === -1) throw new Error('no-section');
  const end = lines.findIndex((l, i) => i > start && l.startsWith('## '));
  return lines.slice(start, end === -1 ? undefined : end).join('\n').trim();
}

/** The checks N's answer may fail, by code (head's message 50, item 16): what a second composition is told. */
export const N_FAILURES = [
  'not_the_output',
  'grounding_dream_not_the_images',
  'grounding_span_not_in_its_dream',
  'grounding_span_not_inside_the_image',
  'reading_without_a_paragraph',
  'sources_not_empty',
  'image_not_named_in_the_text',
  'quotation_not_in_the_account',
  'question_outside_a_quotation',
  'first_person_outside_a_quotation',
  'picture_outside_a_quotation',
  'ranking_outside_a_quotation',
  'concept_name_not_in_the_text',
  'concept_after_your',
  'concept_tradition_not_this_lens',
  'returning_not_the_phones',
  ...KEPT_FAILURES,
] as const;
export type NFailure = (typeof N_FAILURES)[number];

/** A concept a text lists: its tradition's label and its name (hidden: never shown). */
interface Concept {
  readonly tradition: string;
  readonly name: string;
}

interface Block {
  /** The tradition that spoke it. */
  readonly label: string;
  readonly concepts: readonly Concept[];
  readonly paragraphs: readonly { readonly text: string }[];
  /** The dream the reading's grounding stands in, from 1: the screen's label. */
  readonly dream: number;
  /** Whether it was composed as a weaker fit (N-check is told). */
  readonly weak: boolean;
}

const numbered = (dreams: readonly string[]) => dreams.map((text, i) => ({ dream: i + 1, text }));
const same = (a: Image, b: Image): boolean => a.dream === b.dream && a.word.toLowerCase() === b.word.toLowerCase();

/** A block's words as the phone shows them: its paragraphs, a blank line between. */
const textOf = (b: Block): string => b.paragraphs.map((p) => p.text).join('\n\n');

/** The rules a check's verdict named, each with its reason (the Dev diagnosis only; never logged). */
const citedOf = (verdict: Record<string, unknown> | null): { id: string; reason: string }[] => {
  const broken = verdict?.['broken'];
  return Array.isArray(broken) ? broken.filter((b): b is { id: string; reason: string } => isRecord(b) && typeof b['id'] === 'string' && typeof b['reason'] === 'string') : [];
};


/** The night's readings, its band and every call, run as the table says; a failed K is the failed reading ('reading-unreadable'). */
export async function readLive(
  ask: Asker,
  request: ReadingRequest & { readonly state?: State },
  ctx: ReadingContext,
): Promise<{ readings: LiveReading[]; band: Band; usage: Call[] }> {
  const started = Date.now();
  const usage: Call[] = [];
  const turns = request.turns ?? [];
  const dreams = request.dreams;
  // The night's seed, from the phone (head's message 50, item 5).
  const seed = request.seed;
  if (seed === undefined) throw new Error('no-seed');
  const state = request.state ?? freshState();
  const { lenses } = ctx.inserts;
  const labels = lenses.map((l) => l.label);
  const band: Band = { press: null, series: null };

  // The inventory is what K chooses from and what N names (steps.json, C). With no image at all K is not called and
  // there are no readings: the close comes as on a night with no image (K's rule_after (0)). Interpret Now came
  // before the opening ended: the readings stand on the inventory as it is.
  const images = state.images ?? [];
  // The image a tradition that fits nothing reads: the one that stood out, else the seed's pick (rule_after (7)).
  const chosen = state.chosen !== null && images.some((i) => same(i, state.chosen as Image)) ? state.chosen : chosenImage(images, state.judged, seed);
  const answers = roundsOf(turns).map((r) => r.answer);
  const sources = [...dreams, ...answers];

  // K: all twelve traditions ranked by fit (rule_after (1)): an entry failing the exact check, or K-check, is none.
  let entries: Ranked[] = labels.map((label) => ({ label, fit: 'none', image: null, evidence: [], needs: [] }));
  if (images.length > 0) {
    const ran = await run(ask, {
      id: 'K',
      words: JSON.stringify({
        inventory: numbered(dreams).map(({ dream }) => ({ dream, images: images.filter((i) => i.dream === dream).map((i) => i.word) })),
        account: numbered(dreams),
        answers,
      }),
      blocks: [lenses.map((l) => `${l.label}\n\n${sectionFive(ctx.lensText(l.file))}`).join('\n\n')],
      tries: 2,
      parse: (a) => parseRanking(a, labels, images.map((i): ImageRef => ({ word: i.word, dream: i.dream })), sources),
    });
    usage.push(...ran.calls);
    if (ran.value === null) throw new Error('reading-unreadable');
    entries = ran.value.entries;
    // K-check over every entry above none (rule_after; K-check's on_failure: none returned, no entry dropped).
    let droppedByCheck = 0;
    let checkRan = 0;
    const above = entries.filter((e) => e.fit !== 'none');
    if (above.length > 0) {
      const verdict = await once(
        ask,
        'K-check',
        JSON.stringify({
          account: numbered(dreams),
          answers,
          entries: above.map((e) => ({
            label: e.label,
            question: sectionFive(ctx.lensText(lenses.find((l) => l.label === e.label)?.file ?? '')),
            image: e.image,
            fit: e.fit,
            evidence: e.evidence,
          })),
        }),
      );
      usage.push(...verdict.calls);
      const fail = verdict.answer?.['fail'];
      const readable =
        verdict.answer !== null &&
        keysOf(verdict.answer) === 'fail' &&
        Array.isArray(fail) &&
        fail.every((f) => isRecord(f) && keysOf(f) === 'label,why' && typeof f['label'] === 'string' && above.some((e) => e.label === f['label']));
      if (verdict.answer !== null && !readable) refusal('K-check', 1);
      checkRan = readable ? 1 : 2;
      if (readable) {
        const failing = new Set((fail as { label: string }[]).map((f) => f.label));
        droppedByCheck = failing.size;
        entries = entries.map((e) => (failing.has(e.label) ? { ...e, fit: 'none', image: null, evidence: [] } : e));
      }
    }
    // What K gave, as numbers (D191, D194): the entries at each degree after both checks, those the exact check
    // and then K-check turned to none, and whether K-check was asked (0 no, 1 read, 2 unreadable).
    safeLog('rankingRead', [...fitCounts(entries), ran.value.demoted, droppedByCheck, checkRan]);
  }
  const ranked = orderByFit(entries, seed);
  // The night's record, as numbers (rule_after (13)): each tradition's place in the order, then its degree;
  // never shown, never counted across nights.
  safeLog('readingOrder', [...ranked.map((e) => labels.indexOf(e.label)), ...ranked.map((e) => FITS.indexOf(e.fit))]);

  // A weaker fit (rule_after (8)): little, none, and any replacement (a place beyond the three offered).
  const weaker = (index: number): boolean => index >= CAP || (ranked[index] as Ranked).fit === 'little' || (ranked[index] as Ranked).fit === 'none';
  safeLog('readingPlan', [images.length, ranked.slice(0, CAP).filter((_, i) => weaker(i)).length]);

  // N-check is given the reading's concepts and, as its fixed user block, the tradition's sections 3 and 4 (message 63).
  const accountOf = (label: string): string => {
    const file = lenses.find((l) => l.label === label)?.file;
    if (file === undefined) throw new Error('no-lens');
    return `${label}\n\n${sectionsThreeFour(ctx.lensText(file))}`;
  };
  // Kept words (message 72): only N and N-check (and U-read and V) are given them, only where the request carried
  // some and the files came.
  const kept = request.kept;
  const keptOn = kept.length > 0 && ctx.kept !== undefined;
  const returning = request.returning ?? [];
  const nCheck = (b: Block): string =>
    JSON.stringify({
      account: numbered(dreams),
      weaker_fit: b.weak,
      returning,
      concepts: b.concepts,
      block: { paragraphs: b.paragraphs.map((p) => p.text) },
      rules: keptOn ? ctx.rulesOf('N') + ctx.kept?.rules : ctx.rulesOf('N'),
      ...(keptOn ? { kept } : {}),
    });
  const inventory = images.map((i) => i.word);
  const keptFloors: KeptFloors = { never: [...ctx.floors.remembering, ...ctx.floors.rememberingN] };
  // N's answer checked as steps.json asks (its exact check, the pruned set): the hidden grounding (never shown, never
  // required in the text), the image's word in the text, the words in quotation marks the account's, the floors outside
  // quotation marks (QUESTION, RANKING, PICTURE, YOUR_CONCEPT, FIRST_PERSON, and REMEMBERING with kept words), the
  // concepts the reading lists, what returns the phone's own and the kept words. The block, or the code of the check
  // it failed, which is all a second composition is told (the rule broken, never the dreamer's words).
  const checkBlock = (a: Record<string, unknown>, label: string, weak: boolean, image: Image): Block | NFailure => {
    if (keysOf(a) !== 'concepts,grounding,kept_quotes,paragraphs,returning,sources') return 'not_the_output';
    const grounding = a['grounding'];
    if (!isRecord(grounding) || keysOf(grounding) !== 'dream,span') return 'not_the_output';
    const { dream, span } = grounding;
    if (dream !== image.dream) return 'grounding_dream_not_the_images';
    if (!filled(span)) return 'not_the_output';
    if (!occursIn(span, dreams[image.dream - 1] ?? '')) return 'grounding_span_not_in_its_dream';
    if (!occursIn(span, image.word)) return 'grounding_span_not_inside_the_image';
    const list = a['paragraphs'];
    if (!Array.isArray(list)) return 'not_the_output';
    const paragraphs: { text: string }[] = [];
    for (const p of list) {
      if (!isRecord(p) || keysOf(p) !== 'text' || !filled(p['text'])) return 'not_the_output';
      paragraphs.push({ text: p['text'] });
    }
    if (paragraphs.length === 0) return 'reading_without_a_paragraph';
    // No passage of a concept file is given in Cohort 0 (message 36): nothing may be quoted from one.
    if (!Array.isArray(a['sources'])) return 'not_the_output';
    if (a['sources'].length > 0) return 'sources_not_empty';
    const texts = paragraphs.map((p) => p.text);
    if (!texts.some((x) => namesWord(x, image.word))) return 'image_not_named_in_the_text';
    if (texts.some((x) => unfoundQuote(x, [...dreams, ...kept.map((k) => k.text)]))) return 'quotation_not_in_the_account';
    if (texts.some((x) => outside(x).includes('?'))) return 'question_outside_a_quotation';
    if (texts.some((x) => firstPersonIn(x, ctx.floors.firstPerson, inventory) !== null)) return 'first_person_outside_a_quotation';
    if (texts.some((x) => speculationIn(x, ctx.floors.picture))) return 'picture_outside_a_quotation';
    if (texts.some((x) => speculationIn(x, ctx.floors.ranking))) return 'ranking_outside_a_quotation';
    const concepts = conceptsOf(a['concepts']);
    if (concepts === null) return 'not_the_output';
    if (concepts.some((c) => !sameLabel(c.tradition, label))) return 'concept_tradition_not_this_lens';
    if (concepts.some((c) => !texts.some((x) => namesWord(x, c.name)))) return 'concept_name_not_in_the_text';
    if (texts.some((x) => afterYour(x, concepts.map((c) => c.name)) !== null)) return 'concept_after_your';
    // What returns is the phone's own, word and date as it gave them (the text need not carry it).
    const said = a['returning'];
    if (!Array.isArray(said) || said.some((r) => !isRecord(r) || keysOf(r) !== 'date,word' || typeof r['word'] !== 'string' || typeof r['date'] !== 'string')) return 'not_the_output';
    for (const r of said as { word: string; date: string }[]) {
      if (!returning.some((m) => m.word === r.word && m.dates.includes(r.date))) return 'returning_not_the_phones';
    }
    const keptBad = keptFailure(texts, a['kept_quotes'], ctx.kept === undefined ? [] : kept, keptFloors);
    if (keptBad !== null) return keptBad;
    return { label, concepts: concepts.map(({ name }) => ({ tradition: label, name })), paragraphs, dream: image.dream, weak };
  };
  // N for the tradition at [index] in the order (steps.json, N's on_failure; K's rule_after (4), D195): a reading
  // whose spans or check fail is composed again once, told the failed check (its code, or the broken rules
  // N-check names that stand word for word in N's own rules); failing again, the place is lost and the next
  // tradition down the order is composed in its place (the walk). N has no decline: there is nothing else to say.
  // The second try is told, last, after the night's words, the rules it broke: the code of the build's own check, or
  // "<id>: <clause>" for each rule N-check named (check-rule-ids.json, _recompose.md); never N-check's reason.
  const callsAt: Call[][] = [];
  const compose = async (index: number): Promise<Outcome<Block>> => {
    const entry = ranked[index] as Ranked;
    const lens = lenses.find((l) => l.label === entry.label);
    if (lens === undefined) throw new Error('no-lens');
    // Each stands on its named image, word and dream; a none reached stands on the chosen image (rule_after (7)).
    const image = (entry.image === null ? null : images.find((c) => same(c, entry.image as ImageRef))) ?? chosen;
    if (image === null) return { kind: 'failed' };
    const weak = weaker(index);
    const tail = {
      weaker_fit: weak,
      needs_not_told: entry.needs,
      image: { word: image.word, dream: image.dream },
      account: numbered(dreams),
      returning,
      // LAST: the kept sentences, tonight's night excluded by the phone (steps.json, N's request layout).
      ...(keptOn ? { kept } : {}),
    };
    const more = {
      ...(keptOn ? { system: [ctx.kept?.instruction ?? ''] } : {}),
      blocks: [`${lens.label}\n\n${ctx.lensText(lens.file)}`],
    };
    const calls: Call[] = (callsAt[index] = []);
    let told: string[] = [];
    for (let attempt = 0; attempt < 2; attempt++) {
      const base = JSON.stringify(tail);
      const words = told.length === 0 ? base : recomposed(base, ctx.recompose.file, told);
      const n = await once(ask, 'N', words, more);
      calls.push(...n.calls);
      const answer = n.answer;
      const made = answer === null ? 'not_the_output' : checkBlock(answer, entry.label, weak, image);
      // How each try ended, as numbers (D191; head's message 59 item 4): the tradition's place, the attempt, then 0
      // passed, 1 the build's own check refused it ('exact'), 2 N-check refused it ('N-check'), 3 an error that is
      // not the model's in a place beyond the three offered; and the tradition's place in the order. Never the rule.
      const tried = (outcome: number): void => safeLog('readingTried', [labels.indexOf(entry.label), attempt, outcome, index]);
      if (typeof made === 'string') {
        tried(1);
        readingObserver.current?.({ check: 'exact', broken: [made] });
        told = [made];
        continue;
      }
      const verdict = await once(ask, 'N-check', nCheck(made), { blocks: [accountOf(made.label)] });
      calls.push(...verdict.calls);
      const verdictPassed = verdict.answer === null ? null : passOf(verdict.answer);
      tried(verdictPassed === true ? 0 : 2);
      if (verdictPassed === true) return { kind: 'reading', block: made };
      const ids = brokenIds(verdict.answer);
      // Where the Dev diagnosis asks (never in a deployed server), the rules N-check named, counted by its caller.
      readingObserver.current?.({
        check: 'N-check',
        broken: ids,
        cited: citedOf(verdict.answer),
        at: { index, attempt, entry: { label: entry.label, fit: entry.fit, image: entry.image, evidence: entry.evidence, needs: entry.needs }, reading: textOf(made) },
      });
      told = brokenLines(ctx.recompose.rules, 'N', ids);
    }
    return { kind: 'failed' };
  };

  // The walk (K's rule_after (3) to (5)): the top three at once, nothing else; a place lost is replaced by the next
  // of the order, composed only then, to a ceiling of six places; the readings shown are the first three of the order
  // that passed (never chosen by which came back first). A night with no chosen image composes nothing.
  const walked = chosen === null ? { readings: [], launched: 0, ceiling: false } : await walk(ranked.length, async (index) => {
    // A place beyond the three offered is a replacement: an error that is not the model's (a key, a missing file) is
    // that place lost, never the night's (Opus review, D91); one of the three offered ends the night.
    const outcome = await compose(index).catch((error: unknown): Outcome<Block> => {
      if (index < CAP) throw error;
      safeLog('readingTried', [labels.indexOf((ranked[index] as Ranked).label), 0, 3, index]);
      return { kind: 'failed' };
    });
    usage.push(...(callsAt[index] ?? []));
    return outcome;
  });
  const beyond = Math.max(0, walked.launched - CAP);
  // The replacements tried (rule_after (13)): the places composed beyond the three offered, their cost in
  // millionths of a dollar, and how many of them show.
  safeLog('readingReplaced', [beyond, callsAt.slice(CAP).reduce((sum, calls) => sum + calls.reduce((s, c) => s + c.cost, 0), 0), walked.readings.filter((r) => r.index >= CAP).length]);
  // What passed is what shows (no decline exists, D195); the shown order is the night's seed, from the labels
  // alone, never the degree (rule_after (12)).
  const shown: { label: string; index: number; block: Block }[] = seeded(
    walked.readings.map((p) => ({ label: (ranked[p.index] as Ranked).label, index: p.index, block: p.block })).sort((x, y) => (x.label < y.label ? -1 : 1)),
    seed + 1,
  );
  // The night's record at the end (head's message 59 item 4), as numbers: readings shown, places composed, the
  // replacements among them, 1 where the ceiling was reached, and the N calls used (two a place at most).
  const nCalls = callsAt.reduce((sum, calls) => sum + calls.filter((c) => c.step === 'N').length, 0);
  safeLog('readingEnd', [shown.length, walked.launched, beyond, walked.ceiling ? 1 : 0, nCalls]);

  const readings: LiveReading[] = shown.map((s) => ({
    lens: labels.indexOf(s.label),
    text: textOf(s.block),
    kind: 'reading',
    why: null,
    dream: s.block.dream - 1,
    concepts: s.block.concepts.map((c) => c.name),
  }));
  // Rule_after (13): the time from the request to the readings ready to show, in milliseconds.
  safeLog('readingTimed', [Date.now() - started]);
  return { readings, band, usage };
}

/** How many entries stand at each degree, in the degrees' order. */
const fitCounts = (entries: readonly Ranked[]): number[] => FITS.map((f) => entries.filter((e) => e.fit === f).length);

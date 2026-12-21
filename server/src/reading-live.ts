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
import { afterYour, firstPersonIn, isoDateIn, namedBy, namesWord, sameLabel, speculationIn, unfoundQuote } from './exact.ts';
import { KEPT_FAILURES, type KeptFloors, keptFailure } from './kept-check.ts';
import type { Inserts } from './instructions.ts';
import type { Call } from './models.ts';
import {
  chainOrder,
  depthScore,
  freshState,
  type Image,
  type Marker,
  placeMarkers,
  returned,
  type State,
  unresolved,
} from './opening-live.ts';
import { roundsOf } from './turns.ts';
import { CAP, FITS, type ImageRef, orderByFit, type Outcome, parseRanking, type Ranked, walk } from './selection.ts';
import {
  type Asker,
  type Check,
  brokenIds,
  checked,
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
  wordCount,
} from './orchestrate.ts';
import type { Band, ReadingRequest } from './reading.ts';
import { type RuleIds, brokenLines } from './rule-ids.ts';
import { safeLog } from './safe-log.ts';
import type { FirstPerson } from './steps-table.ts';

/**
 * Where the Dev diagnosis listens (head's message 58 item 3): each try that failed, by the check that refused it and
 * the rules N-check named. Never set by a deployed server; only the diagnosis script sets it, on invented nights (R2):
 * what it keeps is counts, and for an N-check refusal the words of the refusal, in a file for the export only (R3).
 * Nothing is recorded or logged from here.
 */
export interface ReadingEvent {
  /** The build's own check of N ('exact') or of P ('P-exact'), or the model check of N ('N-check') or of P ('P-check'). */
  readonly check: 'exact' | 'N-check' | 'P-exact' | 'P-check';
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
  readonly kind: 'reading' | 'arc';
  readonly why: null;
  /** The dream the reading is about, counted from 0 (its first paragraph's); a reading only, never the arc (head's message 65). */
  readonly dream?: number;
}

/** What the readings need besides the asker: the inserts, a lens file's text, an entry's built prompt (the checks' rules). */
export interface ReadingContext {
  readonly inserts: Inserts;
  readonly lensText: (file: string) => string;
  readonly rulesOf: (id: string) => string;
  /** The phrases a reading may not hold outside a quotation (the sentence of N's file); none where not given. */
  readonly speculation?: readonly string[];
  /** The first-person floor of the table's N entry and of its P entry; none where not given. */
  readonly firstPerson: { readonly reading: FirstPerson; readonly arc: FirstPerson };
  /** What a second try is told (message 63): _recompose.md and the ids and clauses of the checks. */
  readonly recompose: { readonly file: string; readonly rules: RuleIds };
  /** The phrases N's exact check forbids as a closing disclaimer (read from the table); none where not given. */
  readonly disclaimer?: readonly string[];
  /**
   * The kept-words files and floors (head's message 72): N-kept-words.md appended after N's system, N-check-kept-words.md
   * appended to N-check's rules, both only where the request carried kept words; the table's phrases.
   */
  readonly kept?: { readonly instruction: string; readonly rules: string; readonly floors: KeptFloors };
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
  'grounding_dream_not_in_the_night',
  'grounding_span_over_ten_words',
  'grounding_span_not_in_its_dream',
  'paragraph_dream_not_in_the_night',
  'paragraph_span_not_in_its_dream',
  'paragraphs_over_the_budget',
  'reading_without_a_paragraph',
  // Head's message 54: a weaker fit holds one paragraph, in its image's dream; no phrase of the floor outside a quotation.
  'weaker_fit_not_one_paragraph',
  'speculation_outside_a_quotation',
  // Head's message 63: the image's word in its paragraph, the words in quotation marks the night's, the first-person floor.
  'image_not_named_in_its_paragraph',
  'quotation_not_in_the_account',
  'first_person_outside_a_quotation',
  // Head's messages 63 and 64: the concepts the reading lists.
  'concept_name_not_in_the_text',
  'concept_after_your',
  'concept_tradition_not_this_lens',
  'weaker_fit_over_one_concept',
  // Head's message 72: no closing disclaimer, no ISO date, a returning entry the phone's own, and the kept words' checks.
  'disclaimer_outside_a_quotation',
  'iso_date_in_text',
  'returning_not_the_phones_or_not_in_the_text',
  ...KEPT_FAILURES,
] as const;
export type NFailure = (typeof N_FAILURES)[number];

/** The checks P's answer may fail, by code, as N's (message 63): what a second composition is told. */
export const P_FAILURES = [
  'not_the_output',
  'grounding_span_not_in_its_dream',
  'grounding_in_one_dream',
  'images_not_named_from_two_dreams',
  'quotation_not_in_the_night',
  'first_person_outside_a_quotation',
  'speculation_outside_a_quotation',
  // Head's messages 63 and 64: the concepts the arc lists.
  'concept_name_not_in_the_text',
  'concept_after_your',
  'concept_tradition_not_this_lens',
] as const;
type PFailure = (typeof P_FAILURES)[number];

/** A concept a text lists: its tradition's label and its name (hidden: never shown). */
interface Concept {
  readonly tradition: string;
  readonly name: string;
}

interface Block {
  /** The tradition that spoke it. */
  readonly label: string;
  readonly concepts: readonly Concept[];
  readonly paragraphs: readonly { readonly dream: number; readonly text: string }[];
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
): Promise<{ readings: LiveReading[]; band: Band; usage: Call[]; second: number | null }> {
  const started = Date.now();
  const usage: Call[] = [];
  const turns = request.turns ?? [];
  const dreams = request.dreams;
  // The night's seed, from the phone (head's message 50, item 5).
  const seed = request.seed;
  if (seed === undefined) throw new Error('no-seed');
  const night = { lang: request.lang, dreams, turns, seed };
  let state = request.state ?? freshState();
  const { lenses, budget, nothing } = ctx.inserts;
  const labels = lenses.map((l) => l.label);
  const band: Band = { press: null, series: null };

  // Interpret Now came before the markers: they are read now, from what exists.
  if (state.markers === null) state = { ...state, markers: await placeMarkers(ask, night, state, usage) };
  const markers: readonly Marker[] = state.markers === 'failed' ? [] : (state.markers as readonly Marker[]);
  const images = state.images ?? [];
  // No question asks what stood out any longer (message 65): nothing is pointed at; the chain narrows by what returned.
  const order = chainOrder(markers, [], returned(images, turns, state.anchors), seed);
  // With no marker and no stood-out image the chain's seeded tie picks among the inventory's images, and that
  // is the chosen image (head's message 57); with no inventory there is none, and no tradition can stand on a
  // recorded image: the order exhausts into a night with no reading (C154-I item 3).
  const found = order.length > 0 ? order : chainOrder([], images, [], seed);
  const chosen = state.chosen !== null && found.some((i) => same(i, state.chosen as Image)) ? state.chosen : (found[0] ?? null);
  const chain = chosen === null ? found : [chosen, ...found.filter((i) => !same(i, chosen))];
  const score = depthScore(state, nothing);
  const spend = budget[String(score) as '1'];
  const evidenced = (m: Marker) => ({ marker: m.marker, evidence: dreams.some((d) => occursIn(m.evidence, d)) ? m.evidence : '' });
  const answers = roundsOf(turns).map((r) => r.answer);
  const sources = [...dreams, ...answers];

  // K: all twelve traditions ranked by fit (rule_after (1)): an entry failing the exact check, or K-check, is none.
  let entries: Ranked[] = labels.map((label) => ({ label, fit: 'none', image: null, evidence: [], needs: [] }));
  if (chain.length > 0) {
    const ran = await run(ask, {
      id: 'K',
      words: JSON.stringify({
        candidates: chain.map((i) => ({ word: i.word, dream: i.dream, markers: markers.filter((m) => same(m, i)).map(evidenced) })),
        stood_out: [],
        account: numbered(dreams),
        answers,
      }),
      blocks: [lenses.map((l) => `${l.label}\n\n${sectionFive(ctx.lensText(l.file))}`).join('\n\n')],
      tries: 2,
      parse: (a) => parseRanking(a, labels, chain.map((i): ImageRef => ({ word: i.word, dream: i.dream })), sources),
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
  // The night's record, as numbers (rule_after (11)): each tradition's place in the order, then its degree;
  // never shown, never counted across nights.
  safeLog('readingOrder', [...ranked.map((e) => labels.indexOf(e.label)), ...ranked.map((e) => FITS.indexOf(e.fit))]);

  // A weaker fit (rule_after (7)): little, none, and any replacement (a place beyond the three offered).
  const weaker = (index: number): boolean => index >= CAP || (ranked[index] as Ranked).fit === 'little' || (ranked[index] as Ranked).fit === 'none';
  // The second paragraph (score 4 and 5; rule_after (8)): the seeded draw among the three offered that are in the
  // full shape; none if none is. Recorded in the result where that tradition shows.
  const full = ranked.slice(0, CAP).filter((_, i) => !weaker(i)).map((e) => e.label).sort();
  const second = score >= 4 ? (seeded(full, seed + 4)[0] ?? null) : null;
  safeLog('readingPlan', [score, unresolved(markers).length, chain.length, second === null ? -1 : labels.indexOf(second), ranked.slice(0, CAP).filter((_, i) => weaker(i)).length]);

  // N, its span checked by the server, then N-check, composed again once.
  const unresolvedByDream = numbered(dreams).map(({ dream }) => ({
    dream,
    images: chain.filter((i) => i.dream === dream).map((i) => ({ word: i.word, markers: markers.filter((m) => same(m, i)).map(evidenced) })),
  }));
  // N-check is given the reading's concepts and, as its fixed user block, the tradition's sections 3 and 4 (message 63).
  const accountOf = (label: string): string => {
    const file = lenses.find((l) => l.label === label)?.file;
    if (file === undefined) throw new Error('no-lens');
    return `${label}\n\n${sectionsThreeFour(ctx.lensText(file))}`;
  };
  const nCheck: Check<Block> = {
    id: 'N-check',
    words: (b) =>
      JSON.stringify({
        account: numbered(dreams),
        weaker_fit: b.weak,
        concepts: b.concepts,
        block: { paragraphs: b.paragraphs.map((p) => p.text) },
        rules: keptOn ? ctx.rulesOf('N') + ctx.kept.rules : ctx.rulesOf('N'),
        ...(keptOn ? { kept } : {}),
      }),
    more: (b) => ({ blocks: [accountOf(b.label)] }),
    passes: passOf,
  };
  const floor = ctx.speculation ?? [];
  const inventory = images.map((i) => i.word);
  // Kept words (message 72): only N and N-check are given them, only where the request carried some and the files came.
  const kept = request.kept;
  const keptOn = kept.length > 0 && ctx.kept !== undefined;
  const returning = request.returning ?? [];
  // N's answer checked as Lens Practice §4.2 asks (the hidden grounding, at two levels) and as message 63 asks: the
  // block, or the code of the check it failed, which is all a second composition is told (the rule broken, never the
  // dreamer's words). The spans are never required in the text (D199); a weaker fit holds one paragraph in its image's
  // dream; the image's word stands in the paragraph of the grounding's dream; the words set in quotation marks are the
  // account's; no phrase of the floor and no first-person word stands outside a quotation, an inventory word excepted.
  const checkBlock = (a: Record<string, unknown>, label: string, may: boolean, weak: boolean, image: Image, carried: readonly Marker[]): Block | NFailure => {
    if (keysOf(a) !== 'concepts,grounding,kept_quotes,paragraphs,returning') return 'not_the_output';
    const grounding = a['grounding'];
    if (!isRecord(grounding) || keysOf(grounding) !== 'dream,marker,span') return 'not_the_output';
    const { dream, span, marker } = grounding;
    if (!Number.isInteger(dream) || (dream as number) < 1 || (dream as number) > dreams.length) return 'grounding_dream_not_in_the_night';
    if (!filled(span) || wordCount(span) > 10) return 'grounding_span_over_ten_words';
    if (!occursIn(span, dreams[(dream as number) - 1] ?? '')) return 'grounding_span_not_in_its_dream';
    // The marker is one the image carries, or null only where it carries none (steps.json, N's exact_check).
    const markerOk = marker === null ? carried.length === 0 : carried.some((m) => m.marker === marker);
    if (!markerOk) return 'not_the_output';
    const list = a['paragraphs'];
    if (!Array.isArray(list)) return 'not_the_output';
    const paragraphs: { dream: number; text: string }[] = [];
    for (const p of list) {
      if (!isRecord(p) || keysOf(p) !== 'dream,span,text' || !filled(p['span']) || !filled(p['text'])) return 'not_the_output';
      const d = p['dream'];
      if (!Number.isInteger(d) || (d as number) < 1 || (d as number) > dreams.length) return 'paragraph_dream_not_in_the_night';
      if (!occursIn(p['span'], dreams[(d as number) - 1] ?? '')) return 'paragraph_span_not_in_its_dream';
      const here = paragraphs.filter((x) => x.dream === d).length;
      if (here >= (may && d === image.dream ? 2 : 1)) return 'paragraphs_over_the_budget';
      paragraphs.push({ dream: d as number, text: p['text'] as string });
    }
    if (paragraphs.length === 0) return 'reading_without_a_paragraph';
    if (weak && (paragraphs.length !== 1 || paragraphs[0]?.dream !== image.dream || dream !== image.dream)) {
      return 'weaker_fit_not_one_paragraph';
    }
    const texts = paragraphs.map((p) => p.text);
    // The paragraph for the image's own dream names it (D201, question 30).
    if (!paragraphs.some((p) => p.dream === image.dream && namesWord(p.text, image.word))) return 'image_not_named_in_its_paragraph';
    if (texts.some((x) => unfoundQuote(x, [...dreams, ...kept.map((k) => k.text)]))) return 'quotation_not_in_the_account';
    if (texts.some((x) => firstPersonIn(x, ctx.firstPerson.reading, inventory) !== null)) return 'first_person_outside_a_quotation';
    if (texts.some((x) => speculationIn(x, floor))) return 'speculation_outside_a_quotation';
    const concepts = conceptsOf(a['concepts']);
    if (concepts === null) return 'not_the_output';
    if (concepts.some((c) => !sameLabel(c.tradition, label))) return 'concept_tradition_not_this_lens';
    if (concepts.some((c) => !texts.some((x) => namesWord(x, c.name)))) return 'concept_name_not_in_the_text';
    if (texts.some((x) => afterYour(x, concepts.map((c) => c.name)) !== null)) return 'concept_after_your';
    if (weak && concepts.length > 1) return 'weaker_fit_over_one_concept';
    // Head's message 72: the new floors. A reading ends on the tradition's view, never a disclaimer; no ISO date shows;
    // a returning entry is the phone's own, with its word and date in the text; kept words as the kept-words check holds.
    if (texts.some((x) => speculationIn(x, ctx.disclaimer ?? []))) return 'disclaimer_outside_a_quotation';
    if (texts.some(isoDateIn)) return 'iso_date_in_text';
    const said = a['returning'];
    if (!Array.isArray(said) || said.some((r) => !isRecord(r) || keysOf(r) !== 'date,word' || typeof r['word'] !== 'string' || typeof r['date'] !== 'string')) return 'not_the_output';
    for (const r of said as { word: string; date: string }[]) {
      const own = returning.some((m) => m.word === r.word && m.dates.includes(r.date));
      if (!own || !texts.some((x) => namesWord(x, r.word) && x.includes(r.date))) return 'returning_not_the_phones_or_not_in_the_text';
    }
    const keptBad = keptFailure(texts, a['kept_quotes'], kept, ctx.kept?.floors ?? { never: [], before: [] });
    if (keptBad !== null) return keptBad;
    paragraphs.sort((x, y) => x.dream - y.dream);
    return { label, concepts: concepts.map(({ name }) => ({ tradition: label, name })), paragraphs, weak };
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
    // Each stands on its named image, word and dream; a none reached stands on the chain's chosen image (rule_after (7)).
    const image = (entry.image === null ? null : chain.find((c) => same(c, entry.image as ImageRef))) ?? chosen;
    if (image === null) return { kind: 'failed' };
    const weak = weaker(index);
    const carried = markers.filter((m) => same(m, image));
    const marker = carried[0] ?? null;
    const tail = {
      weaker_fit: weak,
      needs_not_told: entry.needs,
      image: { ...image, marker: marker?.marker ?? null, evidence: marker === null ? null : evidenced(marker).evidence },
      unresolved: unresolvedByDream,
      account: numbered(dreams),
      returning,
      // LAST: the kept sentences, tonight's night excluded by the phone (steps.json, N's request layout).
      ...(keptOn ? { kept } : {}),
    };
    const more = {
      ...(keptOn ? { system: [ctx.kept.instruction] } : {}),
      fills: { paragraph_budget: entry.label === second ? spend.length : budget['1'].length, second_paragraph_dream: String(image.dream) },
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
      const made = answer === null ? 'not_the_output' : checkBlock(answer, entry.label, entry.label === second, weak, image, carried);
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
      const verdict = await once(ask, 'N-check', nCheck.words(made), nCheck.more?.(made));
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
  // The replacements tried (rule_after (11)): the places composed beyond the three offered, their cost in
  // millionths of a dollar, and how many of them show.
  safeLog('readingReplaced', [beyond, callsAt.slice(CAP).reduce((sum, calls) => sum + calls.reduce((s, c) => s + c.cost, 0), 0), walked.readings.filter((r) => r.index >= CAP).length]);
  // What passed is what shows (no decline exists, D195); the shown order is the night's seed, from the labels
  // alone, never the degree.
  const shown: { label: string; index: number; block: Block }[] = seeded(
    walked.readings.map((p) => ({ label: (ranked[p.index] as Ranked).label, index: p.index, block: p.block })).sort((x, y) => (x.label < y.label ? -1 : 1)),
    seed + 1,
  );
  // The night's record at the end (head's message 59 item 4), as numbers: readings shown, places composed, the
  // replacements among them, 1 where the ceiling was reached, and the N calls used (two a place at most).
  const nCalls = callsAt.reduce((sum, calls) => sum + calls.filter((c) => c.step === 'N').length, 0);
  safeLog('readingEnd', [shown.length, walked.launched, beyond, walked.ceiling ? 1 : 0, nCalls]);

  // O on each reading where another stands beside it: one sentence, N-check again, else the block stands without it.
  const readingsShown = shown;
  if (readingsShown.length >= 2 && chosen !== null) {
    await Promise.all(
      readingsShown.map(async (s) => {
        const others = readingsShown.filter((o) => o !== s).map((o) => ({ label: o.label, text: textOf(o.block) }));
        const o = await once(ask, 'O', JSON.stringify({ block: { paragraphs: s.block.paragraphs }, others, image: chosen.word }));
        usage.push(...o.calls);
        const d = o.answer?.['diverges'];
        if (o.answer === null || keysOf(o.answer) !== 'diverges' || !isRecord(d)) return;
        if (keysOf(d) !== 'after_paragraph,from,sentence,span' || !others.some((x) => x.label === d['from'])) return;
        if (!filled(d['span']) || !dreams.some((x) => occursIn(d['span'] as string, x)) || !filled(d['sentence'])) return;
        if (!(d['sentence'] as string).includes((d['span'] as string).trim())) return;
        const at = s.block.paragraphs.findIndex((p) => p.dream === d['after_paragraph']);
        if (at === -1) return;
        const amended: Block = {
          ...s.block,
          paragraphs: s.block.paragraphs.map((p, i) => (i === at ? { ...p, text: `${p.text} ${d['sentence'] as string}` } : p)),
        };
        const again = await checked(ask, nCheck, amended);
        usage.push(...again.calls);
        if (again.passed) (s as { block: Block }).block = amended;
      }),
    );
  }

  const readings: LiveReading[] = shown.map((s) => ({
    lens: labels.indexOf(s.label),
    text: textOf(s.block),
    kind: 'reading',
    why: null,
    dream: s.block.paragraphs[0]!.dream - 1,
  }));

  // The arc (Lens Practice §9): a night of several dreams with a reading shown; spoken by a shown tradition with
  // an account of a night, the one the order ranked first.
  if (dreams.length >= 2 && readingsShown.length > 0) {
    const capable = readingsShown.filter((s) => lenses.find((x) => x.label === s.label)?.night === true).sort((x, y) => x.index - y.index);
    const speaker = capable[0]?.label;
    if (speaker !== undefined) {
      const lens = lenses.find((l) => l.label === speaker) as (typeof lenses)[number];
      const arcWords = JSON.stringify({
        account: numbered(dreams),
        inventory: numbered(dreams).map(({ dream }) => ({ dream, words: images.filter((i) => i.dream === dream).map((i) => i.word) })),
        readings: shown.map((s) => ({ label: s.label, text: textOf(s.block) })),
      });
      const arcInventory = images.map((i) => ({ dream: i.dream, word: i.word }));
      // P's answer checked as message 63 asks: the hidden grounding, its spans verbatim in their dreams and from at
      // least two; an image named from each of two dreams; the words in quotation marks the night's; the phrase floor
      // and the first-person floor outside them. Or the code of the check it failed.
      const arcOf = (a: Record<string, unknown>): { text: string; concepts: Concept[] } | PFailure => {
        if (keysOf(a) !== 'concepts,grounding,text' || !filled(a['text'])) return 'not_the_output';
        const grounding = a['grounding'];
        if (!isRecord(grounding) || keysOf(grounding) !== 'spans' || !Array.isArray(grounding['spans']) || grounding['spans'].length === 0) return 'not_the_output';
        const at = new Set<number>();
        for (const x of grounding['spans']) {
          if (!isRecord(x) || keysOf(x) !== 'dream,span' || !filled(x['span']) || !Number.isInteger(x['dream'])) return 'not_the_output';
          const d = x['dream'] as number;
          if (d < 1 || d > dreams.length || !occursIn(x['span'], dreams[d - 1] ?? '')) return 'grounding_span_not_in_its_dream';
          at.add(d);
        }
        if (at.size < 2) return 'grounding_in_one_dream';
        const text = a['text'];
        if (!namedBy(text, arcInventory)) return 'images_not_named_from_two_dreams';
        if (unfoundQuote(text, sources)) return 'quotation_not_in_the_night';
        if (firstPersonIn(text, ctx.firstPerson.arc, inventory) !== null) return 'first_person_outside_a_quotation';
        if (speculationIn(text, floor)) return 'speculation_outside_a_quotation';
        const concepts = conceptsOf(a['concepts']);
        if (concepts === null) return 'not_the_output';
        if (concepts.some((c) => !sameLabel(c.tradition, speaker))) return 'concept_tradition_not_this_lens';
        if (concepts.some((c) => !namesWord(text, c.name))) return 'concept_name_not_in_the_text';
        if (afterYour(text, concepts.map((c) => c.name)) !== null) return 'concept_after_your';
        return { text, concepts: concepts.map(({ name }) => ({ tradition: speaker, name })) };
      };
      let told: string[] = [];
      for (let attempt = 0; attempt < 2; attempt++) {
        const p = await once(ask, 'P', told.length === 0 ? arcWords : recomposed(arcWords, ctx.recompose.file, told), { blocks: [`${lens.label}\n\n${ctx.lensText(lens.file)}`] });
        usage.push(...p.calls);
        const made: { text: string; concepts: Concept[] } | PFailure = p.answer === null ? 'not_the_output' : arcOf(p.answer);
        if (typeof made !== 'string') {
          // P-check is given the arc's concepts and, as its fixed user block, its tradition's sections 3 and 4 (message 63).
          const verdict = await once(
            ask,
            'P-check',
            JSON.stringify({ account: numbered(dreams), concepts: made.concepts, arc: made.text, rules: ctx.rulesOf('P') }),
            { blocks: [`${lens.label}\n\n${sectionsThreeFour(ctx.lensText(lens.file))}`] },
          );
          usage.push(...verdict.calls);
          const passed = verdict.answer === null ? null : passOf(verdict.answer);
          if (passed === true) {
            readings.push({ lens: labels.indexOf(speaker), text: made.text, kind: 'arc', why: null });
            break;
          }
          if (verdict.answer !== null) refusal('P-check', passed === null ? 2 : 3);
          const ids = brokenIds(verdict.answer);
          readingObserver.current?.({ check: 'P-check', broken: ids, cited: citedOf(verdict.answer) });
          told = brokenLines(ctx.recompose.rules, 'P', ids);
          continue;
        }
        if (p.answer !== null) refusal('P', 1);
        readingObserver.current?.({ check: 'P-exact', broken: [made] });
        told = [made];
      }
    }
  }
  const secondShown = second !== null && readingsShown.some((s) => s.label === second);
  // Rule_after (11): the time from the request to the readings ready to show, O and the arc inside it, in milliseconds.
  safeLog('readingTimed', [Date.now() - started]);
  return { readings, band, usage, second: secondShown ? labels.indexOf(second) : null };
}

/** How many entries stand at each degree, in the degrees' order. */
const fitCounts = (entries: readonly Ranked[]): number[] => FITS.map((f) => entries.filter((e) => e.fit === f).length);

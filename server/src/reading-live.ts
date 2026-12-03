// The readings composed at run time (the plan's Task 11; Lens Practice
// Draft 11 §3, §4, §6, §7, §9): the markers and the chain where the opening
// did not reach them (Interpret Now), the budget from the depth score, K's
// purchase on dream material, the traditions chosen (anchor before spill,
// a seeded order inside each group; never one whose reading needs what was
// not told; then those whose purchase exists only because of waking
// material, as the Waking-Material Pass's table allows), one N for each in parallel with its span checked and N-check,
// a decline at most once a night, O's divergence on a block that passed and
// N-check again, then the arc (P, P-check) by the lens with a night account
// and purchase in the most dreams. A reading whose span fails, twice, is not
// offered; a decline that fails, or a second decline, gives its slot to the
// next tradition with purchase, else the slot stays empty; no reading
// passing, while one failed or nothing is shown, is the failed reading
// (C4-P·6; a night of passing declines alone is shown, C156-I ruling 8). The press (Q) waits for
// TECH·5's additions and the series question (X) for the recurrence, so the
// band carries neither (the plan's questions 3 and 7). Nothing is logged but
// codes and numbers (R3).
import type { Inserts, Waking } from './instructions.ts';
import type { Call } from './models.ts';
import {
  askingPresent,
  chainOrder,
  depthScore,
  freshState,
  type Image,
  type Marker,
  MARKERS,
  placeMarkers,
  returned,
  type State,
  stoodOutSet,
  unresolved,
} from './opening-live.ts';
import {
  type Asker,
  type Check,
  checked,
  filled,
  isRecord,
  keysOf,
  occursIn,
  once,
  passOf,
  run,
  seeded,
  wordCount,
} from './orchestrate.ts';
import type { Band, ReadingRequest } from './reading.ts';
import { safeLog } from './safe-log.ts';
import type { Turn } from './turns.ts';

/** What a tradition's reading may need, by kind (K's file; Lens Practice §3.1). */
export const NEEDS = ['station', 'history', 'asking_of_the_night', 'day_residue', 'tonight_stance', 'session_asking'] as const;
export type Need = (typeof NEEDS)[number];

/** A reading as the phone keeps it: its tradition (W13's place), its words, its kind, its why-line (W12 heads it). */
export interface LiveReading {
  readonly lens: number;
  readonly text: string;
  readonly kind: 'reading' | 'decline' | 'arc';
  readonly why: string | null;
}

/** What the readings need besides the asker: the inserts, a lens file's text, an entry's built prompt (the checks' rules). */
export interface ReadingContext {
  readonly inserts: Inserts;
  readonly lensText: (file: string) => string;
  readonly rulesOf: (id: string) => string;
}

/** A lens's section 5, its question and its condition (K's fixed block). */
export function sectionFive(text: string): string {
  const lines = text.split('\n');
  const start = lines.findIndex((l) => l.startsWith('## 5.'));
  if (start === -1) throw new Error('no-section');
  const end = lines.findIndex((l, i) => i > start && l.startsWith('## '));
  return lines.slice(start, end === -1 ? undefined : end).join('\n').trim();
}

interface Purchase {
  readonly label: string;
  readonly word: string;
  readonly purchase: boolean;
  readonly needs: readonly Need[];
}

/** The checks N's answer may fail, by code (head's message 50, item 16): what a second composition is told. */
export const N_FAILURES = [
  'not_the_output',
  'why_dream_not_in_the_night',
  'why_span_over_ten_words',
  'why_span_not_in_its_dream',
  'why_line_without_its_span',
  'paragraph_dream_not_in_the_night',
  'paragraph_span_not_in_its_dream',
  'paragraph_without_its_span',
  'paragraphs_over_the_budget',
  'reading_without_a_paragraph',
] as const;
export type NFailure = (typeof N_FAILURES)[number];

interface Block {
  readonly kind: 'reading' | 'decline';
  readonly whyText: string;
  readonly paragraphs: readonly { readonly dream: number; readonly text: string }[];
}

const numbered = (dreams: readonly string[]) => dreams.map((text, i) => ({ dream: i + 1, text }));
const same = (a: Image, b: Image): boolean => a.dream === b.dream && a.word.toLowerCase() === b.word.toLowerCase();
const answered = (turns: readonly Turn[], kind: Turn['kind']): boolean => turns.some((t) => t.kind === kind);

/** A block's words as the phone shows them: its paragraphs, a blank line between. */
const textOf = (b: Block): string => b.paragraphs.map((p) => p.text).join('\n\n');

/** The night's readings, its band and every call, run as the table says; a failed reading throws ('reading-unreadable'). */
export async function readLive(
  ask: Asker,
  request: ReadingRequest & { readonly state?: State },
  ctx: ReadingContext,
): Promise<{ readings: LiveReading[]; band: Band; usage: Call[]; second: number | null }> {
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
  const order = chainOrder(markers, stoodOutSet(images, turns), returned(images, turns, state.anchors), seed);
  const chosen = state.chosen !== null && order.some((i) => same(i, state.chosen as Image)) ? state.chosen : (order[0] ?? null);
  const chain = chosen === null ? order : [chosen, ...order.filter((i) => !same(i, chosen))];
  const score = depthScore(turns, state);
  const spend = budget[String(score) as '1'];
  // Waking material, for purchase only (Lens Practice §3.1, §3.3): each
  // answer supplies only what its question draws, and only to a tradition
  // the Waking-Material Pass's table names for it (head's message 50, item
  // 1); the bridge, only on the image it was asked of. Nothing else is told.
  const draws: Readonly<Record<Waking, Need>> = { stance: 'tonight_stance', asking: 'session_asking', bridge: 'day_residue' };
  const given: Readonly<Record<Waking, boolean>> = {
    stance: answered(turns, 'stance'),
    asking: askingPresent(turns, state, nothing),
    bridge: answered(turns, 'bridge'),
  };
  const wakingOf = (label: string): Waking | null => lenses.find((l) => l.label === label)?.waking ?? null;
  const supplies = (label: string, need: Need, img: Image): boolean => {
    const w = wakingOf(label);
    return w !== null && given[w] && draws[w] === need && (w !== 'bridge' || (chosen !== null && same(img, chosen)));
  };
  const evidenced = (m: Marker) => ({ marker: m.marker, evidence: dreams.some((d) => occursIn(m.evidence, d)) ? m.evidence : '' });

  // K: purchase on dream material, for every lens and candidate (Lens Practice §3.1).
  let purchases: Purchase[] = [];
  if (chain.length > 0) {
    const ran = await run<Purchase[]>(ask, {
      id: 'K',
      words: JSON.stringify({
        candidates: chain.map((i) => ({ word: i.word, dream: i.dream, markers: markers.filter((m) => same(m, i)).map(evidenced) })),
        account: numbered(dreams),
      }),
      blocks: [lenses.map((l) => `${l.label}\n\n${sectionFive(ctx.lensText(l.file))}`).join('\n\n')],
      tries: 2,
      parse: (a) => {
        if (keysOf(a) !== 'lenses' || !Array.isArray(a['lenses'])) return null;
        const out: Purchase[] = [];
        let claimed = 0;
        for (const l of a['lenses'] as unknown[]) {
          if (!isRecord(l) || keysOf(l) !== 'images,label' || !labels.includes(l['label'] as string) || !Array.isArray(l['images'])) return null;
          for (const i of l['images'] as unknown[]) {
            if (!isRecord(i) || keysOf(i) !== 'evidence,needs_not_told,purchase,word') return null;
            const { word, purchase, evidence, needs_not_told: needs } = i;
            if (typeof word !== 'string' || typeof purchase !== 'boolean' || typeof evidence !== 'string' || !Array.isArray(needs)) return null;
            if (!needs.every((n) => (NEEDS as readonly unknown[]).includes(n))) return null;
            if (!chain.some((c) => c.word === word)) return null;
            // Purchase stands only on the account's own words.
            if (purchase) claimed++;
            out.push({ label: l['label'] as string, word, purchase: purchase && occursIn(evidence, dreams.join('\n')), needs: needs as Need[] });
          }
        }
        // What K gave, as numbers (D191): its lenses, entries, the purchases it claimed, those that stand
        // on the account's own words, and those standing with a need.
        safeLog('purchaseRead', [(a['lenses'] as unknown[]).length, out.length, claimed, out.filter((p) => p.purchase).length, out.filter((p) => p.purchase && p.needs.length > 0).length]);
        return out;
      },
    });
    usage.push(...ran.calls);
    if (ran.value === null) throw new Error('reading-unreadable');
    purchases = ran.value;
  }

  // The traditions: those with purchase on the chosen image's dream material
  // first, then the spill's, then those whose purchase exists only because
  // of waking material (grounded on the chosen image, never with anchor:
  // Lens Practice §3.3), each group in the night's seeded order; never one
  // needing what was not told. The asking alone meets Biblical's clause 3,
  // with no dream clause beside it (the pass's table; WM-4). None with
  // purchase anywhere: drawn by the seed, each to read or decline (C156-I
  // ruling 8).
  const grounded = (img: Image): string[] =>
    labels.filter((label) => purchases.some((p) => p.label === label && p.word === img.word && p.purchase && p.needs.length === 0));
  const anchor = chosen === null ? [] : seeded(grounded(chosen), seed);
  // The spill goes to the next image in the chain's order (Lens Practice
  // §3.3); the seed orders only the traditions within one image.
  const spill: string[] = [];
  chain.slice(1).forEach((img, at) => {
    const fresh = grounded(img).filter((l) => !anchor.includes(l) && !spill.includes(l));
    spill.push(...seeded(fresh, seed + 1 + at));
  });
  const byWaking = (label: string): boolean => {
    const w = wakingOf(label);
    if (w === null || !given[w]) return false;
    if (w === 'asking') return true;
    return chain.some((img) =>
      purchases.some((p) => p.label === label && p.word === img.word && p.purchase && p.needs.length > 0 && p.needs.every((n) => supplies(label, n, img))),
    );
  };
  const waking = seeded(
    labels.filter((l) => !anchor.includes(l) && !spill.includes(l) && byWaking(l)),
    seed + 3,
  );
  const ranked = anchor.length + spill.length + waking.length > 0 ? [...anchor, ...spill, ...waking] : seeded(labels, seed);
  const queue = [...ranked];
  // The plan as numbers (R3): the depth score, the images unresolved, the chain, the
  // purchases standing, the traditions in each group and the places to fill.
  safeLog('readingPlan', [score, unresolved(markers).length, chain.length, purchases.filter((p) => p.purchase).length, anchor.length, spill.length, waking.length, spend.lenses]);

  // N, its span checked by the server, then N-check, composed again once.
  const unresolvedByDream = numbered(dreams).map(({ dream }) => ({
    dream,
    images: chain.filter((i) => i.dream === dream).map((i) => ({ word: i.word, markers: markers.filter((m) => same(m, i)).map(evidenced) })),
  }));
  const chosenMarker = chosen === null ? null : (markers.find((m) => same(m, chosen)) ?? null);
  // The second paragraph (Lens Practice §3.2; C156-I ruling 7): one block of
  // the anchor group, drawn by the seed whatever the display order, recorded in
  // the result. Every anchor block holds a paragraph in the chosen image's dream.
  const second = score >= 4 && chosen !== null && anchor.length > 0 ? (seeded(anchor, seed + 4)[0] ?? null) : null;
  const nCheck: Check<Block> = {
    id: 'N-check',
    words: (b) => JSON.stringify({ block: { kind: b.kind, why: b.whyText, paragraphs: b.paragraphs.map((p) => p.text) }, rules: ctx.rulesOf('N') }),
    passes: passOf,
  };
  // N's answer checked as Lens Practice §4.2 asks (the spans, at two
  // levels): the block, or the code of the check it failed, which is all a
  // second composition is told (head's message 50, item 16: the rule broken,
  // never the dreamer's words).
  const checkBlock = (a: Record<string, unknown>, may: boolean): Block | NFailure => {
    if (keysOf(a) !== 'kind,paragraphs,why' || (a['kind'] !== 'reading' && a['kind'] !== 'decline')) return 'not_the_output';
    const why = a['why'];
    if (!isRecord(why) || keysOf(why) !== 'dream,marker,span,term,text') return 'not_the_output';
    const { dream, span, marker, term, text } = why;
    if (!Number.isInteger(dream) || (dream as number) < 1 || (dream as number) > dreams.length) return 'why_dream_not_in_the_night';
    if (!filled(span) || wordCount(span) > 10) return 'why_span_over_ten_words';
    if (!occursIn(span, dreams[(dream as number) - 1] ?? '')) return 'why_span_not_in_its_dream';
    if (!(MARKERS as readonly unknown[]).includes(marker) || !filled(term) || !filled(text)) return 'not_the_output';
    if (!text.includes(span.trim())) return 'why_line_without_its_span';
    const list = a['paragraphs'];
    if (!Array.isArray(list)) return 'not_the_output';
    const paragraphs: { dream: number; text: string }[] = [];
    for (const p of list) {
      if (!isRecord(p) || keysOf(p) !== 'dream,span,text' || !filled(p['span']) || !filled(p['text'])) return 'not_the_output';
      const d = p['dream'];
      if (!Number.isInteger(d) || (d as number) < 1 || (d as number) > dreams.length) return 'paragraph_dream_not_in_the_night';
      if (!occursIn(p['span'], dreams[(d as number) - 1] ?? '')) return 'paragraph_span_not_in_its_dream';
      if (!(p['text'] as string).includes((p['span'] as string).trim())) return 'paragraph_without_its_span';
      const here = paragraphs.filter((x) => x.dream === d).length;
      if (here >= (may && chosen !== null && d === chosen.dream ? 2 : 1)) return 'paragraphs_over_the_budget';
      paragraphs.push({ dream: d as number, text: p['text'] as string });
    }
    if (a['kind'] === 'reading' && paragraphs.length === 0) return 'reading_without_a_paragraph';
    paragraphs.sort((x, y) => x.dream - y.dream);
    return { kind: a['kind'], whyText: text, paragraphs };
  };
  const rules = ctx.rulesOf('N');
  // N for one tradition (steps.json, N's on_failure; Lens Practice §4.2;
  // head's message 51 on 29): a READING whose spans or check fail is
  // composed again once, told the failed check (its code, or the broken
  // rules N-check names that stand word for word in N's own rules), then not
  // offered and not replaced; a DECLINE that fails its spans or its check is
  // replaced by the next tradition with purchase (the caller), never retried.
  const compose = async (label: string): Promise<{ label: string; block: Block | null; declineFailed: boolean }> => {
    const lens = lenses.find((l) => l.label === label);
    if (lens === undefined) throw new Error('no-lens');
    const tail = {
      chosen: chosen === null ? null : { ...chosen, marker: chosenMarker?.marker ?? null, evidence: chosenMarker === null ? null : evidenced(chosenMarker).evidence },
      unresolved: unresolvedByDream,
      account: numbered(dreams),
    };
    const more = {
      fills: { paragraph_budget: label === second ? spend.length : budget['1'].length, second_paragraph_dream: String(chosen?.dream ?? 1) },
      blocks: [`${lens.label}\n\n${ctx.lensText(lens.file)}`],
    };
    let failedCheck: { code: NFailure } | { broken: string[] } | null = null;
    for (let attempt = 0; attempt < 2; attempt++) {
      const words = JSON.stringify(failedCheck === null ? tail : { ...tail, failed_check: failedCheck });
      const n = await once(ask, 'N', words, more);
      usage.push(...n.calls);
      const answer = n.answer;
      const declining = answer?.['kind'] === 'decline';
      const made = answer === null ? 'not_the_output' : checkBlock(answer, label === second);
      // How each try ended, as numbers (D191): the tradition's place, the attempt, then 0 passed,
      // 1 and up the check the build refused it by, 20 N-check said no, 21 its verdict unreadable, 22 no answer.
      const tried = (outcome: number): void => safeLog('readingTried', [labels.indexOf(label), attempt, outcome]);
      const logBroken = (at: number, kind: number, named: readonly unknown[]): void =>
        safeLog('readingBroken', [labels.indexOf(label), at, kind, named.length, ...named.slice(0, 10).map((b) => (typeof b === 'string' ? rules.indexOf(b) : -1))]);
      if (typeof made === 'string') {
        tried(answer === null ? 22 : N_FAILURES.indexOf(made) + 1);
        if (declining) return { label, block: null, declineFailed: true };
        failedCheck = { code: made };
        continue;
      }
      const verdict = await once(ask, 'N-check', nCheck.words(made));
      usage.push(...verdict.calls);
      const verdictPassed = verdict.answer === null ? null : passOf(verdict.answer);
      tried(verdictPassed === true ? 0 : verdictPassed === null ? 21 : 20);
      if (verdict.answer !== null && passOf(verdict.answer) === true) return { label, block: made, declineFailed: false };
      if (made.kind === 'decline') {
        logBroken(attempt, 1, Array.isArray(verdict.answer?.['broken']) ? (verdict.answer?.['broken'] as unknown[]) : []);
        return { label, block: null, declineFailed: true };
      }
      const broken = Array.isArray(verdict.answer?.['broken']) ? (verdict.answer?.['broken'] as unknown[]) : [];
      // Which rules N-check named, as numbers (D192): the attempt, 0 a reading or 1 a decline, how many, and
      // where each stands in N's rules (-1 where it does not); never a word.
      logBroken(attempt, 0, broken);
      failedCheck = { broken: broken.filter((b): b is string => typeof b === 'string' && b.trim() !== '' && rules.includes(b)) };
    }
    return { label, block: null, declineFailed: false };
  };
  const shown: { label: string; block: Block }[] = [];
  let failed = 0;
  let declines = 0;
  let unfilled = 0;
  let batch = queue.splice(0, spend.lenses);
  while (batch.length > 0) {
    const done = await Promise.all(batch.map(compose));
    let open = 0;
    for (const { label, block, declineFailed } of done) {
      if (declineFailed) {
        open++;
        continue;
      }
      if (block === null) {
        failed++;
        continue;
      }
      if (block.kind === 'decline' && declines >= 1) {
        open++;
        continue;
      }
      if (block.kind === 'decline') declines++;
      shown.push({ label, block });
    }
    // A reading that failed is not offered and not replaced; a decline that
    // failed, or a second decline, gives its slot to the next tradition with
    // purchase, else the slot stays empty (head's message 51 on 29).
    unfilled = open;
    batch = queue.splice(0, open);
  }
  // The places at the end, as numbers: readings shown, declines shown, readings failed, places a decline left open.
  safeLog('readingEnd', [shown.filter((x) => x.block.kind === 'reading').length, shown.filter((x) => x.block.kind === 'decline').length, failed, unfilled]);
  if (!shown.some((s) => s.block.kind === 'reading') && (failed > 0 || shown.length === 0)) throw new Error('reading-unreadable');
  // What is shown goes in its groups' order, each group's own in a seeded order
  // that means nothing (Lens Practice §7): the choice followed the chain, the
  // display does not.
  const group = (l: string): number => (anchor.includes(l) ? 0 : spill.includes(l) ? 1 : waking.includes(l) ? 2 : 3);
  const display = [0, 1, 2, 3].flatMap((g) => {
    const inGroup = shown.filter((x) => group(x.label) === g);
    return g === 1 ? seeded(inGroup, seed + 1) : g === 2 ? seeded(inGroup, seed + 3) : inGroup;
  });
  shown.splice(0, shown.length, ...display);

  // O on each reading where another stands beside it: one sentence, N-check again, else the block stands without it.
  const readingsShown = shown.filter((s) => s.block.kind === 'reading');
  if (readingsShown.length >= 2 && chosen !== null) {
    await Promise.all(
      readingsShown.map(async (s) => {
        const others = readingsShown.filter((o) => o !== s).map((o) => ({ label: o.label, text: textOf(o.block) }));
        const o = await once(ask, 'O', JSON.stringify({ block: { why: s.block.whyText, paragraphs: s.block.paragraphs }, others, image: chosen.word }));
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
    text: s.block.paragraphs.length > 0 ? textOf(s.block) : s.block.whyText,
    kind: s.block.kind,
    why: s.block.paragraphs.length > 0 ? s.block.whyText : null,
  }));

  // The arc (Lens Practice §9): a night of several dreams, never all declines;
  // spoken by a shown tradition with an account of a night, the one with
  // purchase in the most dreams, ties by the seed; none such: no arc.
  if (dreams.length >= 2 && readingsShown.length > 0) {
    const dreamsOf = (label: string): number =>
      new Set(purchases.filter((p) => p.label === label && p.purchase).flatMap((p) => chain.filter((c) => c.word === p.word).map((c) => c.dream))).size;
    const capable = seeded(
      readingsShown.map((s) => s.label).filter((l) => lenses.find((x) => x.label === l)?.night === true),
      seed + 2,
    );
    const most = Math.max(-1, ...capable.map(dreamsOf));
    const speaker = capable.find((l) => dreamsOf(l) === most);
    if (speaker !== undefined) {
      const lens = lenses.find((l) => l.label === speaker) as (typeof lenses)[number];
      const ran = await run<{ why: string; text: string }>(ask, {
        id: 'P',
        words: JSON.stringify({ account: numbered(dreams), readings: shown.filter((s) => s.block.kind === 'reading').map((s) => ({ label: s.label, text: textOf(s.block) })) }),
        blocks: [`${lens.label}\n\n${ctx.lensText(lens.file)}`],
        tries: 2,
        parse: (a) => {
          const why = a['why'];
          if (keysOf(a) !== 'text,why' || !filled(a['text']) || !isRecord(why) || keysOf(why) !== 'spans,text' || !filled(why['text'])) return null;
          const spans = why['spans'];
          if (!Array.isArray(spans)) return null;
          const at = new Set<number>();
          for (const s of spans) {
            if (!isRecord(s) || keysOf(s) !== 'dream,span' || !Number.isInteger(s['dream']) || !filled(s['span'])) return null;
            if (!occursIn(s['span'], dreams[(s['dream'] as number) - 1] ?? '') || !(why['text'] as string).includes((s['span'] as string).trim())) return null;
            at.add(s['dream'] as number);
          }
          return at.size >= 2 ? { why: why['text'] as string, text: a['text'] as string } : null;
        },
        check: { id: 'P-check', words: (v) => JSON.stringify({ arc: v, rules: ctx.rulesOf('P') }), passes: passOf },
      });
      usage.push(...ran.calls);
      if (ran.value !== null) readings.push({ lens: labels.indexOf(speaker), text: ran.value.text, kind: 'arc', why: ran.value.why });
    }
  }
  return { readings, band, usage, second: second === null ? null : labels.indexOf(second) };
}

# Build spec: part two, the close, at the stand-in level

Branch `interpretation-flow`, read 2026-11-26. Sources: The Close Draft 5 (`docs/source/the-close.md`), main-path
("The Readings & Close", "The Journal"), How the AI Appears §3, §5, §6, the requirements list §3 (B1 to C12), the
change record (C129-I, C131-I, C137-I, C138-I, C141-I, C148-I, C159-I), the register (`places-register.csv`,
`lines.g.dart`, `pending.g.dart`), the code named in each section, `server/instructions/steps.json` (the table only).
Where The Close and main-path differ, this builds to main-path (owner's ruling) and lists the difference in §6.
No line is quoted here; every line is named by its handle (R1).

---

## 1. The sequence

The readings end on the interpretation page, which today pops back to the night's page (`interpretation_page.dart`,
`_changed`). **Lean: the close lives on the night's page**, below the readings: main-path's "one continuous page", and
a read night "opens at the bottom, at the space, with the night above". The interpretation page stays the mirror, the
opening and the wait for the readings.

### (a) A full night (main-path, "The order"; The Close, "What a dreamer meets on a full night")

| # | What shows | Look | Control | Handle (status) |
|---|---|---|---|---|
| 1 | Line before the readings, "The Readings" label, the readings (built) | app line; green pill; white bubbles | mark a sentence (later, task 8) | MP·20, MP·36, W13, MP·71 (written); MP·24 marking line (written, not yet shown) |
| 2 | The arc, last reading, "The Arc · {tradition}" label | reading bubble | mark | MP·52 (written). Stand-in never sends one |
| 3 | The press, where it shows | app look, plain, centred, unlabelled, unmarkable | none | W16 (composed, no stand-in: no line). Stand-in text from the server, marked |
| 4 | The series question, where it runs: section label, then the question in the tradition's look | green pill; reading look with tradition label | none (Next passes it as any invitation: it is followed directly by item 5) | AI·11 (written, `{tradition}` slot); W18 (composed, no stand-in: no line). Silence: P2, no line |
| 5 | Invitation 1: the dreamer's response (what stood out) | app look, word by word | field, send; **Next** | line composed or stand-in MP·21 (stand-in written); Next MP·23 (written); field placeholder MP·19 part 1 (written) |
| 6 | Invitation 2: what they make of the night | app look | field, send; Next | MP·22 (stand-in written) |
| 7 | Heading, then the waking-life invitation | heading in its own shape; app look | field, send; Next; **Add to Journal** appears here and stays | MP·53 (written); W17 (stand-in written); W24 (written) |
| 8 | The first reflection, if the dreamer gave any response (5, 6); none and no line if not (H6) | one paragraph, app look | none | AI·5 while composing (written); W22 empty case (written) |
| 9 | The space: field, the respond-state line above it, the promise while writing | button style above field | field, send = hand-over; Add to Journal | MP·19 part 2; W21 part 1 (will respond); W20 (written) |
| 10 | Reflections 2 and 3, one per hand-over | as 8 | | AI·5; W22 |
| 11 | After the third: the third reflection's line; W21 says the app's part is done | app look | Add to Journal while open | W23 part 1; W21 part 2 |
| 12 | Add to Journal tapped: the session ends, the dreamer stays on the night | nothing animates | field stays | W21 part 3 |

Rules carried: one send per invitation is its answer and moves on, as in the opening; Next moves on with no answer;
nothing shows progress or a count; no control passes over item 7 (Next at 7 means met, and moves into the space);
nothing fires on a pause; AI·4 has nothing to wait for at the stand-in level (§6 Q8). Back mid-close: the night stays
open and resumes where it stood. The app's part also ends 24 hours after the dreamer's last action in the session,
silently (not the night's 21:00 `closes`, which is the recording window). On an entered or lapsed night a write is kept
and nothing engages with it.

### (b) The thin night
Exactly as (a). The cap note (W7, written) sits after the readings and in the look back; it needs the depth
judgement, which is banked (plan Q14), so it is not built now; version 5 stores whether it showed.

### (c) The capture-only night (unread)
No look back, no invitation, no promise (lean, Q12), no Next, no Add to Journal. The space below the dreams:
field (MP·19 part 2), each send is a write and a hand-over; up to three reflections (AI·8 while composing, W22, which
is the normal case here); after the third, W23 part 2 and W21 part 4. Writing never closes Start Interpretation. When
the night is later read, its writes and reflections stay in time order, and the close gets its own three.

---

## 2. What is stored: night file version 5

Everything in version 4 stays as it is: `version, id, firstRecorded, date, closes, lang, name, dreams, readings,
usage, opening` (Opening, Turn and their invariants unchanged). Versions 1 to 4 still read; a v4 file reads with the
new keys null; every night is written as v5 when next saved. Storage change: workflow (c), shipped alone (§5).

| Key | Type | Null when | Invariants |
|---|---|---|---|
| `readings[].kind` | `reading` / `arc` / `decline` | never (v1 to v4 read as `reading`) | at most one `arc`, and it is last; a night of only declines is allowed |
| `band` | object | unread; a v4 read night | set once with the readings, never changed (H5, H14) |
| `band.press` | string | the press did not show | stored as shown |
| `band.pressFailed` | bool | | true only when `press` is null and it failed (B14); the stand-in never fails |
| `band.series` | `{lens:int, text:string}` | no question (B5: never its cause) | `lens` ≥ 0; text non-blank |
| `band.cap` | bool | | the cap note showed (W7); false until built |
| `close` | object | unread; read before v5 (Q4) | only beside `readings` |
| `close.asked` | list of `{kind, line, answer}` | | kinds in order `response`, `night`, `waking`, each once; only the last may wait; `line` null = the founder's stand-in shows (MP·21, MP·22, W17); `answer` null = Next, or waiting if last and `met` false. Never named `stoodOut` (C132-I item 4: two answers, two names) |
| `close.met` | bool | | true once the dreamer has passed `waking`; requires all three asked |
| `close.writes` | list of `{text, at}` | | only when `met`; text non-blank; `at` UTC, non-decreasing; kept after the session ends too (the space is the only writable thing) |
| `close.reflections` | list of `{text, quotes, at, closedSet}` | | at most 3; `text` null = the empty case (W22); none unless a response exists (an answer to `response`/`night` or a write); `quotes` = `[{source, start, end}]` spans within `text` |
| `close.marks` | list of `{reading, start, end}` | | `reading` indexes `readings`, never a decline; span inside its text; never on press, series or invitations |
| `close.added` | UTC | not added | only when `waking` is asked (offered from W17 on); once |
| `close.last` | UTC | | the dreamer's last action in the session; the app's part ends at `last + 24h`, at `added`, or at the third reflection (B10 is derived from these three, never shown, H16) |
| `before` | `{writes, reflections}` | nothing written before reading | same shapes; at most 3 reflections; kept unchanged when the night is read (C127-I I3) |

The waking answer (B4) is `asked[2].answer`; the dreamer's response (B7) is the answers to `response` and `night` plus
`writes`, in order. Never stored: a count, a presence figure, a status shown (B11 stays implicit), anything about
distress (R9).

---

## 3. The stand-in server side

### Routes

1. **`POST /reading`'s answer gains `band`**: `{readings, band: {press, series}, usage}`. Q (the press) runs after P
   inside the readings' stretch and X after the press (steps.json `runs`), and the band is fixed at the same moment as
   the readings (H5), so one answer and one keep. Stand-in: `press: "[STAND-IN · press]"`, `series: {lens: 0, text:
   "[STAND-IN · series question]"}` (Q2). The request is unchanged.
2. **`POST /reflection`** (new; U-read or U-unread, then U-check). One hand-over, one call. The request is a
   whitelist, so H8's exclusions have no field to arrive by:
   - read night: `{lang, read: true, dreams, readings: [{lens, text, kind}] (declines left out), marks, series,
     writes, from, quoted, given}`;
   - unread night: `{lang, read: false, dreams, writes, from, quoted, given}`.
   `writes` is the response in order (invitation answers then space writes; for unread, the space writes), `from` the
   index of this hand-over's first write, `quoted` the sites already quoted in this budget (source and span only),
   `given` the reflections already given in this budget.
   Never sent: the opening's turns (stood-out, questions, stance, asking, bridge), the waking answer, the press, the
   `before` writes on a read night, Life Context's `kept`, the name, the date, any id (H8, H11, R4).
   Answer: `{reflection: {text, quotes} | null, usage}`; null is the empty case. Stand-in:
   `{text: "[STAND-IN · reflection n]", quotes: []}` with n = `given + 1`; it reads nothing else of the prompt.
3. **The close's invitations need no route now.** D composes them at Start Interpretation, beside A (steps.json);
   while models are off its lines are null and the register's stand-ins show. When D is built they come with
   `/mirror`'s answer (Q7).

### Order and refusals, in server code (as `turns.ts`)

`server/src/reflection.ts`: `parseReflection(body)` refuses (400) any key outside its kind's whitelist; `given` not 0,
1 or 2; `writes` empty or a blank write; `from` outside `writes`; read without 1 to 3 readings, or with an `arc` not
last; unread carrying `readings`, `marks` or `series`; a mark outside its reading's text; a `quoted` site outside what
was sent. 413 over `READING_BODY_LIMIT`. The server shuffles the readings seeded per call before the prompt (H8:
never the rendered order; U-read's tail). An answer not of the shape fails (`reflection-unreadable`, 502 as the
others). Logs codes and numbers only.

### Steps and models

`STEP_RUNS` puts U-read and U-unread under `readings`, whose stand-in is `stand-in` (the readings' fixed text), so a
reflection cannot reach its own stand-in without a change. **Lean (Q1): a step `reflection` running `['U-read',
'U-unread']`, stand-in model `stand-in-reflection` (price zero), U-check staying under `checks`.** The band's
stand-in is the readings stand-in's text gaining `press` and `series`. Both stand-ins count no tokens.

---

## 4. Life Context (C159-I item 1)

Given to Life Context through the existing `capture(night, text)` (which keeps nothing while Off, D134), each when it
is kept in the night: the answers to `response` and `night`, the waking answer (C159-I names Waking Life), every
space write on a read night (open, lapsed or entered), and every `before` write on an unread night. Captured on keep,
not at session end: a read night has no failure that drops the close.

Never given: the dreams; the readings, arc, press, series question; the invitations' lines; the app's reflection
paragraph (the app's words, not the dreamer's; and no line composed on an earlier night reaches a model, C156-I as
C159-I item 3 reads it); marks; any time, count or presence.

What still holds alongside: nothing is computed from the response or the waking answer (H13); neither goes to
`/reflection` on a later night, nor to any route as anything but Life Context's `kept` (which no reading uses yet:
N's kept words are "not in Draft 2"); the waking answer never to `/reflection` at all (H8). Where this crosses H12 and
the promise, see Q5.

---

## 5. Build now, in order (test first, each its own commit, D91 review)

| # | Task | Files | The test proves |
|---|---|---|---|
| 1 | App: night file v5 (storage change; ships alone, then the owner's rehearsal) | `app/lib/journal/night.dart`, `journal.dart`, tests with invented nights from `fixtures/invented-nights.json` | v1 to v4 read whole, counted before and after; each invariant of §2 refuses a damaged file; round trip |
| 2 | Server: `/reading`'s band | `reading.ts`, `models.ts`, `door.ts`, tests | the answer's shape; both stand-ins marked; nothing of the night read |
| 3 | Server: `POST /reflection` | new `reflection.ts`, `door.ts` (PATHS), `handler.ts`, `models.ts`, `steps-table.ts` (after Q1), tests | every refusal of §3; a forbidden field (turns, a waking key, press, kept) is 400; `given` 3 is 400; stand-in n; no word logged |
| 4 | App: the band read and kept with the readings | `readings.dart`, `opening.dart` (`_read`), `journal.dart` (`keepReadings`) | a band of the wrong shape fails the reading (night unread); kept once |
| 5 | App: the close in plain Dart | new `app/lib/readings/close.dart` | the order; Next; never past `waking`; Add to Journal only from `waking`; first reflection only with a response; three; 24h from `last` (injected clock); entered/lapsed: write kept, no call; the request's exact keys; capture called for exactly §4's items |
| 6 | App: the close on the night's page | `night_page.dart`, `parts.dart` | each row of §1(a) by handle; press unlabelled; AI·11 above the series; W21's part per state; W20 while writing; no Add dreams on a read night; the Reflection jump |
| 7 | App: failures | `close.dart`, `night_page.dart` | a failed save leaves the words in the field; a failed reflection shows nothing, spends nothing, keeps the write (Q9) |
| 8 | App: marks (after Q10) | `night_page.dart`, `close.dart` | a mark stays visible, is kept, is sent only to `/reflection`; press, series, invitations not markable |
| 9 | App: the unread night's space | `night_page.dart`, `close.dart` | §1(c); `before` kept and still there once read; the close's own three |
| 10 | Docs: Status.md, the plan's Part 7; then the owner's deploy and by-eye check | `docs/Status.md`, `docs/plans/interpretation-flow.md` | guards pass |

**Not built:** the heard read-back; the shimmer (labels stay still, as now); the late telling (MP·51, AI·18); counts
across dreamers (B13, B16, presence of a response or waking answer, space used); anything needing the model: D's
composed lines, the press (Q), the series question and recurrence (W, X), the reflection (U) and its check, the
closed-set form (AI·12 to AI·16, AI·18), the arc (P), the cap note's judgement, the image line (W8, W9), AI·9 and
AI·10 in the close; the holding register (dormant); anything about distress or Help (R9); EM·10 (paused).

---

## 6. Conflicts, gaps and questions (for the head)

**Differences between the documents** (built to main-path)

1. **Steps.** U-read and U-unread sit under `readings` in `STEP_RUNS` (D170 item 4), which leaves a reflection no
   stand-in of its own. Lean: a `reflection` step (§3). Amends the owner's mapping.
2. **The stand-in band.** The press and series question have no stand-in in the practice (W16, W18, C141-I item 6);
   a server placeholder is not a stand-in line, only a marked slot. Lean: both shown, marked, so the by-eye check sees
   each slot (as the opening's Q4); the series question is silent on most real nights, never by the stand-in.
3. **Requirements list is Draft 4's close.** B2 puts the waking-life invitation before the series question; C3 keeps
   the permission line (W19, retired in the register, C133-I); C5 one pairing of two spans; C6 three per session; C7
   the control "from the moment the readings end". Lean: main-path and The Close (C129-I items 2 and 4; C131-I item 4;
   the A10 ruling): built as §1.
4. **The look back.** The Close shows the opening's answers without its questions and the close's answers without the
   invitations (B15; the A8 ruling); main-path shows "the night's own flow at rest", and the built page and MP·77's
   "Questions" jump show the questions. Lean: main-path: invitations and answers as they flowed. A v4 read night
   (no `close`): lean, its close starts at invitation 1 with no band shown.
5. **Life Context against H12 and the promise.** C159-I item 1 keeps the close's words and the waking answer for later
   readings; The Close (H12; "Retained, and never read across nights") and W20 as filed say they never shape a later
   night. C159-I is later and says it holds. Lean: capture (§4); no reading reads kept words yet, so W20 is true today,
   and must be rewritten by the founder before N's kept words are built. Also: "the reflection" in C159-I's list read
   as the dreamer's writes, never the app's paragraph.
6. **Off.** C159-I: Off deletes what is kept; D134 built Off as a pause. Lean: as built (capture keeps nothing while
   Off).

**Register gaps**

7. **The composed invitations and D.** D composes MP·21, MP·22, W17 at Start Interpretation with only the language;
   their lines must be kept verbatim with the answer (B15). Lean: later they arrive with `/mirror`'s answer and wait
   in the opening; now `line` is null.
8. **AI·4** ("before the close's first invitation") has nothing to wait for while the band comes with the readings and
   the invitations are stand-ins. Lean: not shown; AI·3 covers the wait.
9. **A failed reflection** (network or server) has no place: W22 never means no network (How the AI Appears §6). Lean:
   nothing shows, the budget is not spent, the write is kept, the next hand-over carries it. **Nothing saved** is a
   state by design with no sentence: Product to draw it; lean, the words stay in the field.
10. **Marks.** Sentence boundaries in a reading are Lens Practice's (span-addressable readings, C61-I), not here. Lean:
    the dreamer marks a span by selection, stored as character offsets; task 8 waits for the answer.
11. **MP·21's place.** The register calls it "the dreamer's response"; The Close's copy place 8 is "what stood out".
    Lean: MP·21 = place 8, MP·22 = place 9, W17 = place 7 (its filed stand-in was written before Draft 5: whether it
    meets place 7's Must is the founder's to say).
12. **W20 in the unread space.** Its flag says the register does not say. Lean: the read night's space only.
13. **One write per invitation.** Lean: an invitation takes one send; more is written in the space after W17.
14. **No "Add dreams" on a read night** (main-path) though the built page shows it. Lean: removed in task 6.
15. **The series question's tradition label** inside the section (AI·11 names it; main-path also gives the question
    "its tradition's label"). Lean: AI·11 above, W13's label on the bubble.

**Already settled, not reopened**: O11 against main-path on Interpret Now is the opening's (plan Q2, main-path).

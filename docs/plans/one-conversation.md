# Plan: one conversation (branch `one-conversation`, from `main` at `28b460e`)

Written by Claude Code on 2026-12-25 for the founder ruling of that day (D213): a night is one conversation with one
Opus model, run from one instruction. It replaces the separate opening, ranking, reading and close steps, and every
model check on them. The founder answered questions 129 to 145 the same day; this is the plan with those answers, and it
is being built.

## 1 · Summary

- **One route, `/night`.** The phone sends the confirmed account, the conversation so far and any returning word with its
  date. The server puts the night's instruction in front, asks Opus 5.5 once and returns the answer. It keeps nothing.
- **The instruction is two files:** the practice (`practice-draft-3.md`), then the app frame (`app-frame-1.md`). The
  practice can be swapped alone.
- **The answer is one of three kinds,** in the frame's own shape: questions, readings or a reply.
- **The mirror is `mirror-1.md`.** It replaces the split step and cleans the telling. The correction step stays.
- **Nothing refuses a reading or a reply.** Only "no usable answer came back" is a failure.
- **Storage becomes version 7:** one new field. Nothing old is converted, moved or dropped.

## 2 · The night, call by call

| Step | Who starts it | Call | What comes back |
|---|---|---|---|
| Mirror | Start Interpretation | `/mirror` | Each dream's cleaned text |
| Correction | The dreamer says something at the mirror | `/correction`, as today | Operations on the text |
| Questions | "Looks right", then each answer | `/night`, `ask or read` | Questions, or the readings when the model has enough |
| Readings | After round three, or Interpret Now | `/night`, `read` | Readings |
| Close | Each thing the dreamer writes | `/night`, `reply` | A reply |

The last line of the request is the frame's own word for what comes next. `ask or read` is sent only while fewer than
three rounds have been asked and Interpret Now has not been chosen.

### The request (phone to server)
```
{ lang, dreams: [..], returning: [{word, date}], said: [..], want: "ask or read" | "read" | "reply" }
```
`said` is everything asked, answered, read and written so far, in order. No id, night's date or Life Context (R4, D205).
The model gets it as one message: the account with its dreams numbered, the returned words, what was said, and the last
line. The answers carry only what the dreamer typed or said; an empty answer is sent empty.

### The answer (the frame's shape; the API's schema holds it)
```
questions:  { kind, questions: [1 to 3] }
readings:   { kind, readings: [{tradition, text, stands_on: [..]}], across, back: [..], images: [..],
              scenery: {landscape, light, weather, colour: [..], mood} }
reply:      { kind, reply }
```
- `tradition` is one of the twelve labels already in the repository, **enforced by the schema** (Q131). They fill
  ⟨TRADITIONS⟩; the five lists of `scenery-lists.json` fill the other five marks and are enforced the same way (Q130).
- `stands_on`, `images` and `scenery` are never shown.
- Counts the schema cannot hold (three readings, three traditions, three questions) are shown as they came.

### Words across nights: matched the other way round
The phone keeps each night's `images` and looks for **earlier nights'** words in tonight's account before it asks.
Nights read before this version take part through the word list they already hold. Only the word and its date go out.
Nothing about recurrence is stored, so a deleted night stops returning (R11).

### Time and failure
- Our own limit on one request to Anthropic goes from 50 to 240 seconds. The server tries once; **the phone makes two
  further tries**.
- A technical failure is: no connection, a timeout, an error status, an answer cut at its length limit, a refusal by the
  model's own safety filter, an answer that is not the shape, or a readings answer with no reading in it. An error a
  retry cannot change (a wrong key, a request too large) is not retried.
- After three tries the app says so: C4-P·6 for questions and readings, and the new line for a reply (Q136). What was
  said is kept, and the night goes on from the call that failed.
- **The request limit is raised tenfold**, on the way to Anthropic and at the server's door.
- **No prompt caching** (Q142). The script measures what each night costs.

## 3 · The mirror (Q132, Q133)

Opus, with `mirror-1.md`, which returns `{"dreams":[{"recording": n, "text": ".."}]}`. Code checks each recording: every
word left is the dreamer's, in order, ignoring punctuation and capitals. If that fails, or more than 30 per cent of the
words went, or the recording is missing from the answer, **the recording is shown as spoken**, as one dream. The dropped
words are logged as a count. Confirming replaces the told text, as today.

## 4 · Storage: version 7 (`docs/workflow.md` (c))

Version 7 is version 6 plus one field, `talk`, null until a conversation begins. The three readings go in today's
`readings` field (tradition as its index, the text), so the night's page, the painting and the export work as they do.
`talk` holds the rest:
```
talk: { rounds: [{questions, answer}], now, read: {across, back, standsOn, images, scenery} or null,
        after: [{write, at} | {reply, at}], instruction }
```
`instruction` is the first 8 characters of the night instruction's sha256, so a night shows which text made it.

- **Versions 1 to 6 still read** as now. A file is rewritten as version 7 only when its night next changes.
- **A night with no readings** (an empty list, or only declines) counts as not read. What it holds stays stored and
  shown; the new conversation is kept beside it.
- **A night stopped halfway in the old opening** starts again at its mirror. Its old answers stay stored.
- **A night already read** shows as it does now. Writing in it gets a reply, from a conversation built out of what the
  night holds (Q138).
- **An older build cannot read a version 7 file.** Never install an older build over this one.

**The proof, written before any storage code:** today's encoder writes one file for each state a version 6 night can be
in (unread, at the mirror, mid-opening, read, read with a close, read with an empty list, read with only declines, a
waiting recording, something written before reading), all from the invented nights. The files are frozen as test data.
The tests open each, count every night, dream, answer, reading and write, save it as version 7 and count again, also with
all of them in one journal, as the owner's phone has them.

**It ships with the flow** (Q140: allowed once), after the Dev rehearsal and the owner's export.

## 5 · The texts and how they are swapped

`server/instructions/` holds `practice.md`, `frame.md`, `mirror.md`, `scenery-lists.json`, and the correction step's two
files as they are. The first four are copied unchanged from `.scratch/practice/`, their hashes checked.
`tool/import_text.sh <practice|frame|mirror|scenery> <file> <sha256>`, run by the owner, checks the hash, copies the file
unchanged, writes its fingerprint, runs the guards and commits. Then the redeploy. G2 refuses a file that differs from
its fingerprint. A swap needs no app build unless the answer's fields change.

CLAUDE.md's R7 still says the model's instructions are not written. A new wording is proposed to the owner at the stop.

## 6 · Screens

| Place | Change |
|---|---|
| Mirror, rounds, Interpret Now, waiting labels | None |
| Rounds | One field per round (Q137) |
| Readings | MP·20 and the bubbles as today; the label is the tradition's name |
| The passage across | New, after the third reading, under the heading "Side by side" (MP·112, pending) |
| Three questions back | Numbered, with the readings |
| Close | The field and Add to Journal. MP·21 and Next leave (Q135) |
| A failed reply | "That didn't go through. Your words are saved. Try again." (MP·113, pending) |
| The field on an unread night | Removed; what was written there stays shown (Q139) |

The two new lines reach `app/lib/words/` only when the owner runs the words script; until then their handles show.

## 7 · What gets deleted

- **Server:** the opening, rounds, ranking, readings, close questions, reflections and kept-longer steps, their exact
  checks and model checks, the steps table, the routes `/opening`, `/reading`, `/reflection`, `/questions` and `/kept`,
  and the Bedrock connection (Q144).
- **Instructions:** every file but the correction's two: the split step, C to Z, the checks, the inserts, the lens files,
  the table and the schemas.
- **Scripts:** the six-night script, the diagnosis, the known-bad tables, the three-model test and the practice test.
- **App:** the old opening, reading and close code, and Life Context's request code. Its page and storage stay.
- **Tests, mutation rows and guards** that only prove those (G10, `modelgen.py`).
- **Kept:** the code that reads and shows old nights.

The testers' server answers `/night` with a stand-in and never holds or reaches the Anthropic key. Bedrock in the EU is
still the plan for testers, to be built on this route (Q144).

## 8 · Tasks, in order (one commit or more each)

1. Freeze the version 6 files, with the tests that open them.
2. Storage version 7, with the migration proof.
3. The texts, their import script and G2.
4. Server: `/night`, the mirror, the scenery on `/painting`, the testers' stand-in. Then delete the old steps.
5. Phone: the conversation, its retries, the screens. Then delete the old code.
6. The rehearsal script: invented nights through the new night, each written to a file that reads like a conversation,
   with its calls, seconds and cost.
7. The words script.
8. Mutation rows, once; the storage rows before any build reaches the owner's phone. `tool/check_all.sh`. An Opus review.
9. **Stop, before any deploy.** Then the owner, in this order: the words script, the deploy, the live run of two invented
   nights, the Dev rehearsal over a journal of version 6 nights, then the export of every night and
   `tool/install_founder.sh`.

The new server drops the routes the installed app uses, so the founder app cannot interpret between the deploy and its
own update. Its nights are untouched meanwhile.

No test judges the model's writing.

## 9 · What the frame does not carry

- **Which dream a reading is about.** Today a night of several dreams shows "Dream n" under each tradition (MP·110). The
  frame has no such field, so new readings show no dream label; old ones keep theirs.

Nothing else the screens or the storage need is missing from the frame.

## 10 · After this branch, and before testers

- Restore from export (D211) is the next branch, built on version 7 (Q145).
- The consent text (MP·111) is corrected before any tester (Q143).
- The founder takes the difference from the filed design documents upward (Q141).
- The export holds dreams only: readings and closes cannot be restored from it.

*No matter where you are on your journey, the steps you take are equally important.*

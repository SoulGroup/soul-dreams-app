# Plan: one conversation (branch `one-conversation`, from `main` at `28b460e`)

A plan only: **nothing here is built.** Written by Claude Code on 2026-12-25 for the founder ruling of that day (D213): a
night is one conversation with one Opus model, run from one instruction text. It replaces the separate opening, ranking,
reading and close steps, and every model check on them. Questions are numbered from 129. **Q129, Q130 and Q131 block
the build**; the rest have a lean I would build on.

## 1 · Summary

- **One route, `/night`.** The phone sends the confirmed account, the conversation so far, and any returning word with
  its date. The server puts the one instruction in front, asks Opus 5.5 once, and returns the answer. It keeps nothing.
- **The model's answer is one of three shapes:** up to three questions; the readings (three readings with their
  traditions, the passage across them, three questions back, the hidden fields); or a reply to what the dreamer wrote.
- **The mirror and its correction stay as two small steps of their own.** The mirror gives back cleaned text; code checks
  that every word in it is the dreamer's, in the dreamer's order.
- **Nothing refuses a reading or a reply.** Code counts what is odd and logs a code. Only "no usable answer came back" is
  a failure. The phone tries it twice more, then says so. The conversation is kept, so the night goes on from there.
- **Storage becomes version 7:** one new field beside today's fields. Nothing old is converted, moved or dropped.
- **Calls and cost:** about 6 calls and $0.33 for a typical night, against about 35 calls and $0.87 in the last
  six-night run's log (`live12`, seven nights logged, $6.08).

## 2 · The night, call by call

| Step | Who starts it | Call | What comes back |
|---|---|---|---|
| Mirror | Start Interpretation | `/mirror` | Each dream's cleaned text |
| Correction | The dreamer says something at the mirror | `/correction`, as today | Operations on the text |
| Questions | "Looks right", then each answer | `/night` | Up to three questions, **or the readings when the model has enough** |
| Readings | After round three, or Interpret Now | `/night`, readings asked for | The readings answer |
| Close | Each thing the dreamer writes | `/night`, a reply asked for | One reply |

When the model has enough, the same answer brings the readings. That saves a call and a wait. The server allows the
questions shape only while fewer than three rounds have been asked and Interpret Now has not been chosen, so the round
limit is set by what is asked for, never by refusing an answer.

### The request (phone to server)
```
{ lang, dreams: [..], returning: [{word, dates}], turns: [..], want: "next" | "readings" | "reply" }
```
`turns` are the earlier answers and what the dreamer wrote, in order. No id, name, date of the night, or Life Context
(R4; items 7 and D205). The server rebuilds the same messages each time: the instruction as `system`, then the account,
then the turns in alternation. Thinking blocks are not kept or sent back.

### The answer's fields (names are code, not words for the dreamer)
```
questions:  { questions: [1 to 3] }
readings:   { readings: [{tradition, text, stands_on: [..]}], across, questions_back: [..],
              scenery: {calm, landscape, light, weather, colour, mood}, words: [..] }
reply:      { reply }
```
The shape is enforced by the API's JSON schema output. Counts the schema cannot hold (three readings, three questions) are
counted by code and shown as they came. `scenery`, `words` and `stands_on` are never shown.

### Words across nights: matched the other way round
Today the phone looks for **tonight's** words in earlier nights. Tonight's hidden words would arrive only with the
readings, too late for the questions or the readings to use. So the phone does the reverse: it looks for **earlier
nights'** hidden words in tonight's account. The match is then ready for the first question. Nights read before this
version still take part through the word list they already hold. Only the word and its date go out. Nothing about
recurrence is stored, so a deleted night stops returning (R11).

### Time (item 8)
- The 50 seconds is our own limit on each request to Anthropic (`REQUEST_MS`), not the server's. The Cohort 0 function
  already has 300 seconds, and the phone waits 290.
- `REQUEST_MS` becomes 240 seconds. The server tries once per request; **the phone makes the two further tries**. Three
  tries inside one 300-second request would leave each under 100 seconds, and a server retry cannot help when it is the
  phone's connection that dropped.
- How long the readings answer takes is **not measured**. The rehearsal records it.
- Worst case, all three tries time out: about 12 minutes of waiting. Most failures come back within seconds. After the
  first timeout the wait label stays; Back keeps everything (as today).

### Failure (items 5 and 6)
A technical failure is: no connection, a timeout, an error status, an answer cut at its length limit, a refusal by the
model's own safety filter, an answer that is not the shape, or a readings answer with no reading in it. An error that
cannot change on a retry (a wrong key, a request too large) is not retried. After three tries the app shows C4-P·6
("This reading didn't go through...") and Start Interpretation resumes at the call that failed, with every answer kept.
Today a failure throws the answers away (C127-I I4).

## 3 · The mirror's cleaning (item 1)

The mirror returns the cleaned text itself, dream by dream. Code compares it with what was told, word by word, ignoring
capitals and punctuation: every word must be the dreamer's, in the same order, with words only left out. That proves
nothing was added, changed or moved. If it does not hold for a recording, that recording is shown as told, in one box.

Code cannot prove that everything that happened was kept. It logs how many words were dropped, and the dreamer's
confirmation is the real check. As today, confirming replaces the told text: **the dropped words are then gone for good**.

## 4 · Storage: version 7 (items 6 and 7; `docs/workflow.md` (c))

Version 7 is version 6 plus one field, `talk`, null until a conversation begins:
```
talk: { turns: [ {questions, answer} | {readings answer, whole} | {write, at} | {reply, at} ], instruction, now }
```
`instruction` is the first 8 characters of the instruction's sha256, so a night shows which version of the text made it.

- **Versions 1 to 6 still read** exactly as now. A file is rewritten as version 7 only when its night next changes.
- **A night with no readings** (an empty list, or only declines) counts as not read. Start Interpretation shows again. What
  it holds already (its answers, anything written in its close) stays in the file and on the page, and the new
  conversation is kept beside it.
- **A night stopped halfway in the old opening** starts again at its mirror. Its old answers stay stored and shown, and are
  not sent.
- **A night already read** shows as it does now. If the dreamer writes in it, its readings and what was written become the
  start of the conversation, so it gets a reply (Q138).
- **An older build cannot read a version 7 file.** It skips the night and leaves the file alone. Never install an older
  build over this one.

**The proof, written before any storage code:** today's encoder writes one file for each state a version 6 night can be in
(unread, at the mirror, mid-opening, read, read with a close, read with an empty list, read with only declines, a waiting
recording, something written before reading), all from the invented nights. Those files are frozen as test data. The
tests open each one, count every night, dream, answer, reading and write, save it as version 7, and count again. One
journal holds all of them together, as the owner's phone does, and the empty night is interpreted again in it.

## 5 · Swapping the instruction

`tool/import_practice.sh <file> <sha256>`, run by the owner: checks the hash, copies the file unchanged to
`server/instructions/practice.md`, writes its fingerprint, runs the guards and commits. Then the redeploy. G2 refuses the
file if it ever differs from its fingerprint. A swap needs no app build unless the answer's fields change.

## 6 · Screens (item 10)

| Place | Uses today's | Change |
|---|---|---|
| Mirror, rounds, Interpret Now, waiting labels | All as is | None |
| Readings | MP·20, "The Readings", the reading bubbles | The label is the tradition the model names (Q131) |
| The passage across | The app's voice | New place, after the third reading (Q134) |
| Three questions back | The numbered questions | Come with the readings, not after a first write |
| Close | The field, Add to Journal, AI·5 | The invitation (MP·21) and Next leave (Q135) |
| A failed reply | Nothing shows today | Needs a line (Q136) |

## 7 · What gets deleted (item 9)

- **Server, about 3,500 lines of source:** the opening, rounds, ranking, readings, close questions, reflections and
  kept-longer steps, their exact checks and model checks, the steps table, and the routes `/opening`, `/reading`,
  `/reflection`, `/questions` and `/kept`. Small shared types move first.
- **Instructions:** every file but A and B with their preface: C to Z, all checks, the inserts, the twelve lens files, the
  steps table and schemas.
- **Scripts, about 1,900 lines:** the six-night script, the diagnosis, the known-bad tables, the three-model test and the
  practice test. One short rehearsal script replaces them.
- **App:** `questions.dart`, most of `close.dart`, `opening.dart` and `readings.dart`, and Life Context's request code.
  Life Context's own page and storage stay.
- **Tests and mutation rows** of all of these, and the guards' parts that only prove those files (G10, `modelgen.py`).
- **Kept on purpose:** the code that *reads and shows* old nights. It is not an old path; it is how they survive.

## 8 · Calls and cost per night

| Night | Calls | Cost |
|---|---|---|
| Short: Interpret Now at the first round, nothing written | 3 | about $0.19 |
| **Typical: two rounds, two writes** | **6** | **about $0.33** |
| Long: three rounds, five writes | 10 | about $0.53 |

A readings call is about $0.12; each reply about $0.05. The painting is separate and unchanged. A retry costs its call again
if the model had already answered.

These are **estimates, not measurements**: Opus 5.5 at $4 and $20 per million tokens, times 1.1 for US-only, medium effort,
no caching. Assumed tokens: 3,500 for the instruction and shape (**I have not seen the instruction's length**), 4,700
written for the readings, thinking included. Doubling the thinking on the readings adds about $0.06 a night. Caching
could save about $0.05 on a typical night, and only when the calls come within five minutes of each other.

## 9 · Tasks, in order

1. **Freeze the version 6 files**, with the tests that open them. Before anything else changes.
2. **Storage version 7**, with the migration proof (section 4).
3. **The instruction's import**, G2's part, and the changes to CLAUDE.md (R7, the guards' list) for the owner to approve.
4. **Server:** `/night`, the mirror's cleaning, the scenery choice on `/painting`, one stand-in conversation for the testers'
   server. Then delete the old steps.
5. **Phone:** the conversation, its retries, the screens. Then delete the old code.
6. **Mutation rows**, once, for the routes, the flow and the storage. Then `tool/check_all.sh`.
7. **Owner:** redeploy the Cohort 0 server; run the rehearsal script on the invented nights (time and cost measured);
   rehearse in SoulDreams Dev over a journal of version 6 nights; export every night from the founder app; then
   `tool/install_founder.sh`.

**The order in step 7 matters.** The new server drops the routes the installed app uses, so the founder app cannot
interpret between the redeploy and its own update. Its nights are untouched meanwhile.

Tests (item 11): the routes, the phone's flow and the storage. No test judges the model's writing.

## 10 · Questions, with my lean

**Blocking**

129. **The instruction's text, and the three answer shapes.** I cannot read `~/Downloads`, so I have not seen draft 3.
     Does it tell the model about the fields in section 2: when to ask, when it has enough, and the hidden ones? The
     earlier practice text had none of this. I may not write prompt text (R7). *Lean: you import it, I compare it with
     section 2 and list what is missing, and you add those lines.*
130. **The scenery lists are not in the repository.** Only one word of TECH·9 is filed (the mood "hopeful"). Without the
     lists the painting stays on its one fixed scene. *Lean: you file them; if they are late, build the rest and leave the
     painting as it is.*
131. **Tradition names.** The twelve approved names (W13) are a fixed list, but the earlier practice text also names
     others, Freudian and Gestalt among them. *Lean: show the name the model gives. A fixed list would mislabel or hide
     a reading.*

**The night**

132. **Who writes the mirror's new cleaning rule?** `A.md` today only splits, and must change to return cleaned text.
     *Lean: you or Model Work write it; the check in section 3 is mine.*
133. **Does the mirror also run on Opus?** *Lean: yes, mirror and correction both. One model, one setting, about two
     cents a night.*
134. **The passage across the readings: any heading?** *Lean: none. It follows the third reading in the app's voice.*
135. **The close's invitation (MP·21, "Does anything stand out to you? Or press Next.") and Next.** *Lean: both go. The three
     questions back now do that work, and the field is simply there.*
136. **A reply that failed.** C4-P·6 says "this reading", which is wrong for a reply. *Lean: you give one new line; until
     then its handle shows. The words are kept, and the reply is asked for again when the night is next opened or
     written in.*
137. **"Leave any question empty": one field or three?** Today a round has one field for all its questions. *Lean: keep
     one. The dreamer answers what they like, and Interpret Now covers answering none.*
138. **Writing in a night read before this version.** *Lean: it gets a reply, from a conversation built out of what the night
     holds. Otherwise its field must go.*
139. **The space on an unread night**, where the app reflects on what is written before any reading. It uses a deleted
     step. *Lean: remove the field there; what was already written stays shown.*

**Rules and release**

140. **"A storage change ships alone"** (workflow (c) item 3). This branch breaks that. *Lean: allow it this once, because
     the new storage has no use without the new flow. The frozen files, the Dev rehearsal and the export come first.*
141. **The filed design documents still describe the old night**, and one conflicts directly: only filler sounds and plain
     stutters may leave the mirror (C128-I item 5), while item 1 also drops "oh yeah", repeats and false starts. *Lean: D213
     governs this build, and you take the documents upward.*
142. **Prompt caching.** Off by an earlier ruling about data retention. *Lean: leave it off. The saving is about five
     cents a night at best.*
143. **The consent text (MP·111) says Amazon's servers in the EU, and Life Context's words.** Cohort 0 uses Anthropic's
     own service in the US, and Life Context is now out. *Lean: harmless while you are the only dreamer; must be
     corrected before any tester.*
144. **The unused Bedrock connection**, meant for the testers' server later. *Lean: delete it; git keeps it.*
145. **Restore from export (D211) was to be the next branch**, and its plan writes version 6 nights. *Lean: build it right
     after this one, on version 7, before the move to the paid team.*

## 11 · What I believe is wrong in the message

1. **`flutter run` does not uninstall first.** `flutter install` does: I read it in the pinned Flutter's source. `flutter run`
   does so only with `--uninstall-first`. The rule bans both, which is right, and gives the true reason.
2. **"The server's 50 seconds"** is our own limit on one request (section 2).
3. **"The words the phone matches"** cannot arrive with the readings and still help that night. Section 2 turns the match
   round.
4. **"Nothing hides a reading" cannot be absolute.** The model can refuse, or be cut off, and then there is nothing to show.
   The plan counts that as a technical failure and says so.
5. **"No cap" on the close has a practical end.** The whole conversation goes with each call. Today's request limit would
   stop it at about 40 exchanges. I would raise it about tenfold; past that, the failed-reply line shows.
6. **Importing the file is yours to do, not mine** (section 5). My settings refuse `~/Downloads`.
7. **"Mutation rows once, before the merge"** is fine for the routes and the flow. For the storage I would run them before
   the build goes near your phone, because the install comes before any merge would protect it.
8. **Your export holds dreams only.** If the update went wrong, readings and closes could not be restored from it.

*No matter where you are on your journey, the steps you take are equally important.*

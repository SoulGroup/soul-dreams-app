61. (head) Two small guesses in the phone's checks, to confirm: a cut or insertion never falls inside a mark, a joiner,
    a skin tone or a surrogate pair (the files say code point exact); and, after the review, words are shown as the
    dreamer's unplaced words only when the dreamer said them: the model's `unapplied`, and a failing op's text, show as
    they are when they are in the utterance, else the utterance whole once (the files say "its words").
62. (head) An insert's `after` anchor need not end at a word's end in the check as written, so an anchor that ends
    inside a word splits that word (the anchor `the ca` and the text `X` make `the ca X t`). The cut of step A has the
    same freedom. Built to the letter; the lean is to refuse an anchor or a start that does not end before whitespace
    or the end of the text. Which?
63. (head) A `replace` whose `old` is a whole dream, with a short `new`, removes that dream's words from the account
    and shows nothing; nothing in the check forbids it. Allow, or refuse a replace that removes more than some share?
64. (head, review) A replace whose `old` and `new` differ in whitespace at an edge would glue or split words; the phone
    refuses such a replace (its text unplaced). A move to its own place, or a replace of a text by itself, changes
    nothing and shows nothing.

# Plan: the interpretation journey, part one: the opening (interpretation-flow)

Branch `interpretation-flow`, from `main` at `33abaca` (`painting` merged). Investigation, spec and plan in one
(docs/workflow.md steps 3, 5 and 6), under D91 and D126. Written by Claude Code (Opus) on 2026-11-25. The owner's
checks are by eye only.

Governs: the head's messages 33 and 34 (the stand-in returns fixed placeholder text marked as such and writes nothing
that imitates the practice, C4-T item 4; one interface for every model step, its model per step in one setting;
counts per call; caching off until AWS confirms; the instructions drop in by file into `server/instructions/`); the
head's message 35 (2026-11-24: Draft 2 of the model's instructions arrives Thursday 2026-11-26 as a zip, straight to
the build, not yet approved); the owner's D164 (the brainstorm); and what is filed: main-path.md (The Mirror, The
Opening, The Readings & Close, The Journal; C16-P), How the AI Appears (§3, §5; C17-P), the register at C19-P, the
handover (§1, §3, §5; C16-P), the requirements list (§1, O1 to O18; C11-P), and the Interpretation change record's
C127-I, C128-I, C132-I and C159-I item 1 (C160-I). Also D134 (Life Context Off pauses), D143 (the painting's scenery
prompt), D155 to D163.

**Which parts this plan covers (D164 item 1).** Part one, the opening: the mirror, the opening's turns (what stood
out, the questions, the stance, the asking, the bridge), Interpret Now, the dreamer's answers typed or spoken, kept
in the night, and Life Context fed from them; then the readings, as today. Its first small task is the intake of
Draft 2 (head's message 35). Part two is the close; part three the Bedrock adapter (Part 6). Each is its own plan.

**What was read, and what was not.** Interpretation's own documents on the opening and the close (The Opening Draft
8, The Close Draft 5) are not checked copies in this repository, so they were not read (R6; CLAUDE.md "Where the
design lives"). The sections main-path and the requirements list point at were read through those two documents and
the change record's entries; where the requirements list (C11-P, which indexes The Opening Draft 7) and main-path
(C16-P, after Draft 8) differ, the difference is a question (Part 4), never settled in code. The founder's Framer
cards for the mirror and the opening (M4) are not in `docs/reference/screens/`: the screens are built from the words
of main-path and How the AI Appears, with the design system's values, and checked by eye.

**Nothing in this plan is a stop under D91.** Every choice the rulings leave open is in Part 4 with a lean, and the
plan is built on its leans; a different answer changes the named task before it is implemented. No new package, app
or server (R10). No AWS change but the function's code (Task 9). One storage change, the night's file (Task 4), which
ships alone after the owner's rehearsal (Task 5).

*No matter where you are on your journey, the steps you take are equally important.*

## Part 1 · Spec

### In plain words

In SoulDreams Dev, Start Interpretation no longer goes straight to the readings. It opens the night's
interpretation, one continuous page:

- **The mirror.** While our server prepares it, "Preparing questions..." (AI·7) shows. Then each dream in its own
  box with its "Dream n" tag (MP·34), in the app's voice and face, under the mirror's line (C125-I·3, the founder's
  stand-in while the line is "to rewrite") and, on a night of several dreams, the record line (W6). Between boxes:
  move up, merge, move down. Tapping a dream's text edits it in place; while editing, a scissor beside the field
  splits the dream at the caret. "Looks right" (MP·16) confirms: the dreams, as corrected, become the night's dreams,
  shown from then on in the dreamer's voice.
- **The opening.** The app's lines, plain and centred; the dreamer's answers in bubbles from the right; an input
  field at the bottom, type or record (the microphone as on the typing page); "Interpret Now" (W2) as a control
  just above the field from the first thing the opening asks. The order is the filed one: what stood out, the
  questions, the stance, the asking, the bridge, then the readings (O12; main-path, The Opening). Before the first
  turn "Composing first question..." (AI·1), between turns "Preparing what's next..." (AI·2), before the readings
  "Preparing the readings..." (AI·3). Saying or typing "Interpret Now" on its own, or as the very last words of an
  answer, does what the control does; the words are not kept.
- **With the stand-in** (head's message 33; R7): the mirror hands back each dream word for word; what stood out
  shows the founder's stand-in line (W1); then two questions, `[STAND-IN · question 1]` and
  `[STAND-IN · question 2]`; then the stance (W3) and the asking (W4) as their stand-in lines; then the bridge as its
  stand-in line, W5, its image `[STAND-IN · image]`; then the readings, `[STAND-IN · 1]` to `[STAND-IN · 3]` as
  today. The stand-in reads only which kinds of turn have been asked, never a word.
- **What is kept** (D164 item 2; a storage change, docs/workflow.md (c)): the night's file, version 4, holds the
  opening: while the mirror is being corrected, its dreams; then every turn asked, the app's line as composed (or
  none, where the stand-in line showed), the bridge's image, and the dreamer's answer, word for word. Leaving with
  Back (MP·14) pauses: Start Interpretation resumes exactly there. A read night keeps its opening beside its readings
  and shows it, between its dreams and "Here are the traditions..." (MP·20), the app's lines in the app's look and
  the answers in the dreamer's bubbles; the Questions jump button (MP·77) brings it into view.
- **Life Context** (D164 item 2; C159-I item 1; D134): when the readings are kept, each answer of the opening is
  given to Life Context, which keeps its sentences word for word while it is On and nothing while it is Off. Only the
  dreamer's answers: never a dream, never a line of the app's.
- **A failure** (C127-I I4; handover §5): if the mirror, a turn or the readings cannot be had, "This reading didn't
  go through..." (C4-P·6) shows alone; the opening is not kept (nor its calls' counts), the dreams as corrected at
  the mirror stay, the night stays unread, and Start Interpretation starts again at the mirror.
- **What leaves the phone**: to our server only, with the beta key (R4): for the mirror, the night's language and
  its dreams; for each turn, those and the turns so far and, only while Life Context is On, the sentences it keeps
  (D134); for the readings, the same with the turns. Each answer's words leave the phone only inside these requests.
  Spoken answers go to Soniox as recording does, and no audio of an answer is kept on the phone.
- **On our server**: `POST /mirror` and `POST /opening` beside `/reading`, each step through the one interface
  (head's message 34), each call counted and logged as numbers, nothing kept. The order of the turns is the server's
  code; the model decides only what main-path gives it (whether "what stood out" is asked, each question and when
  they end, the composed lines, the bridge's image).
- **Draft 2 of the instructions** (head's message 35; Task 1, then Task 12 on Thursday): the owner brings the zip in
  with one command that checks its hash, copies the instruction files and the settings table into
  `server/instructions/` with their fingerprints, records the four documents' fingerprints without copying them,
  and marks the folder as a draft. The server learns which step each letter is, and the settings table becomes the
  per-step setting for setups A and B. Until Thursday, and until the Bedrock adapter is built and switched on (part
  three), every step answers with its stand-in.

The tester and founder apps reach none of it (`dev_only_test.dart`): only SoulDreams Dev reads nights. The founder's
build shares the journal's code, so it learns to read version 4, but nothing in it ever writes an opening.

### What this branch builds

1. **The intake of the model's instructions** (Task 1; head's message 35 a, c): `tool/import_instructions.sh` and
   `tool/checks/instructions_import.py`, run by the owner only; G2's row for `server/instructions/` and its
   `FINGERPRINTS.txt` (G0 knows it by exact path); G4's exemption; G10, the lens guard.
2. **The steps by letter, the two setups, the models switched off, the draft mark** (Task 2; message 35 b, c; D164
   item 3): `server/src/steps.ts` (`LETTERS`, `instructionsFor`), `models.ts` (`mirror` the first step; `SETUPS`,
   `ACTIVE`, `MODELS_LIVE`), `instructions.ts` (`instructionsStatus`), `handler.ts`, `safe-log.ts`.
3. **POST /mirror and POST /opening** (Task 3): `server/src/turns.ts` (the opening's order), `opening.ts` (the two
   routes' requests, answers and stand-ins), `door.ts`, `handler.ts`, `models.ts` (`stand-in-mirror`,
   `stand-in-opening`), `reading.ts` (`turns`), `safe-log.ts`.
4. **The night's file, version 4** (Task 4; D164 item 2; storage change): `app/lib/journal/night.dart` (`Opening`,
   `Turn`, `withOpening`), `journal.dart` (`keepOpening`; `keepReadings` with the opening). Nothing else changes in
   this task's build, so it can ship alone (Task 5).
5. **The owner's storage rehearsal** (Task 5).
6. **The opening in plain Dart** (Task 6): `app/lib/readings/opening.dart` (new: `postMirror`, `postOpening`, the
   session's mirror edits, "Looks right", the turns, Interpret Now typed, spoken or tapped, the readings with the
   turns, Life Context fed after them, failures), `readings.dart`, `safe_log.dart`.
7. **The screens** (Task 7): `app/lib/readings/interpretation_page.dart` (new), the night's page (Start
   Interpretation opens it; a read night's opening; the Questions jump), the journal's page (one place builds a
   night's page), `main_dev.dart`.
8. **Status.md** (Task 8).

### What it does not build

- The close (part two): the image line, the press, the series question, the invitations, Next, Add to Journal, the
  reflections, marks. After the readings, the page returns to the night's page, which shows them as today.
- The Bedrock adapter (part three; D164 item 3): built behind the one interface, tested against a fake, switched off
  by one setting until AWS grants access.
- The heard read-back (MP·18): it needs speech on the phone (question 12).
- The late telling (O17; MP·51): its detection is the model's, and its detail is open (Q4) (question 13).
- The depth judgement, why the questions stopped and every count kept "only across all dreamers" (O9, O12, O18):
  nothing is counted yet (question 14).
- "What stood out", asked again at the end when the questions bring new images (O6): the stand-in never brings any;
  the server's order has the place for it (question 4).
- The shimmer (How the AI Appears §5): the waiting labels show as plain lines, as AI·3 does today.
- Words: none written (R1). Every line is the register's, as generated; a place with no line shows its handle.

### The decisions, by number

- The head's message 33: the stand-in, marked as such, imitating nothing; the whole flow; Life Context honouring Off
  (D134); the instructions by file into `server/instructions/` with G4's exemption and the lens guard (G10).
- The head's message 34: one interface for every model call, its model per step in one setting; each call's counts
  and cost logged as numbers and kept beside the night in SoulDreams Dev; fixed text first, the dreamer's words last;
  caching off (D158).
- The head's message 35: Draft 2 by zip, through a checked copy whose fingerprints are recorded, run by the owner;
  its step letters mapped to the interface's steps; its A/B settings table loaded as the per-step setting; marked as
  a draft in Status and in the code until the approved filing replaces it.
- D164 (owner, the brainstorm): (1) split: the opening first, then the close, then Bedrock; (2) the answers kept in
  the night, a storage change under (c) with the owner's phone rehearsal, feeding Life Context as sentences written
  outside the dream (C159-I item 1), honouring Off; (3) the Bedrock adapter behind the one interface, tested against
  a fake, switched off until AWS grants access, retention mode "none" and the SCP's allowed actions respected (part
  three); (4) anything the filed documents leave unclear: a numbered question with a lean.
- D157 Q19: the storage change ships alone, with the safety export before the founder's app.

### Decided under D91 (how to build only)

Each is listed for the Build chat; none changes what a dreamer sees beyond the rulings.

1. **A Finder zip does not stop the intake**: members under a top-level `__MACOSX/` and members named exactly
   `.DS_Store` are skipped by name, never read, copied or fingerprinted; a `__MACOSX` deeper, or a name like
   `x.DS_Store`, is still refused.
2. **The settings table's name is the intake's fourth argument**, a plain `*.md` name, copied as `settings.md`.
3. **G2 proves only the top of `server/instructions/`**; `lenses/` is G10's. G2's hash line is written so row 78 (the
   fonts') stays unique.
4. **The mirror is the interface's first step**, so a call's `modelUsage` line names the readings `2` and the
   painting `4` (were `1` and `3`). Four stand-ins now (`stand-in`, `stand-in-scenery`, `stand-in-mirror`,
   `stand-in-opening`), each a model of its own, as the scenery's was (painting plan, D91 item 3).
5. **The callers' table is partial**: a model with no caller fails its call and logs nothing (the Bedrock caller is
   part three).
6. **Only `# APPROVED: ` reads as approved**; a missing fingerprints file is "awaiting"; anything else is "draft".
7. **The turns' order is checked on both routes** (`/opening`, and `/reading`'s `turns`): out of order is 400. A
   question always has its line; a bridge its line or its image; only a bridge an image; no answer blank.
8. **"What stood out" once more** is allowed only straight after a question, once, and the questions do not resume
   after it (O6; main-path, The Opening). The stand-in never asks it.
9. **A merge joins two dreams with a line break; a split that would leave a blank part does nothing; a box emptied by
   an edit stays on screen and is not saved, and "Looks right" waits until no box is blank** (question 25).
10. **Dreams waiting to be turned into text go after the corrected dreams** at "Looks right" (question 15).
11. **Interpret Now in words**: a full stop, question mark, exclamation mark or ellipsis after it goes with it, and a
    comma or dash before it; never inside a word; only in the night's language.
12. **Interpret Now tapped keeps the field's words as the answer first** (question 6); **Life Context gets the answers
    only once the readings are kept** (question 7); **a failure drops the calls' counts with the opening**
    (question 8).
13. **The night's page no longer reads by itself**: `interpret()` is replaced by the session, and its tests moved
    there; app rows A879 to A884, A888, A892 to A895 and A899 to A901 are dropped with it (the file's header says so).
14. **"Looks right" and Interpret Now shrink their words to stay on one row** at the largest text.
15. **The journal's page builds a night's page in one place**, so both ways in hand it the session's sender.
16. **A spoken answer records without the journal's keep**: no audio is kept for an answer (question 23).
17. **Two tests made stronger so a row is caught**: A840's test leaves out the opening's field; A1002's has a
    top-level extra key. No test was weakened.

### The places this branch uses

EM·1 (Start Interpretation), MP·14 (Back), AI·7, C125-I·3 (stand-in), W6, MP·34, MP·16, MP·35 and MP·17 (as
handles, question 10), W1, W3, W4, W5 (stand-ins), W2, AI·1, AI·2, AI·3, C4-P·6, MP·11, MP·12, MP·20, MP·77, as
generated. None is new; none is written here.

## Part 2 · Settings, packages, AWS and storage

- **Packages:** none, app or server.
- **AWS** (the owner's): one stack update (Task 9), the function's code only: the two new routes live in the same
  function behind the same address. No new resource, variable, output or permission. Draft 2 changes nothing in AWS
  (its files travel inside the function's code, as the placeholder does now). Prompt caching stays off (D158); no
  model is called but the stand-ins (`MODELS_LIVE` false).
- **Soniox:** unchanged. A spoken answer is recorded as a dream is, with the same temporary key; nothing is kept on
  the phone for it.
- **Settings:** none on the phone. On the server, `SETUPS` (A and B), `ACTIVE` and `MODELS_LIVE` in
  `server/src/models.ts`, and `LETTERS` in `server/src/steps.ts` (Task 2).
- **Guards:** G0 knows `server/instructions/FINGERPRINTS.txt` by exact path (the owner approves it at the prompt);
  G2 proves `server/instructions/` against it; G4 exempts `server/instructions/`; G10, new, the lens guard (Task 1).
- **Storage on the phone** (R11; docs/workflow.md (c); D164 item 2): the night's file, version 4, gains `opening`.
  Versions 1 to 3 still read, unchanged, and are written as version 4 when next saved. Tests first (Task 4: every
  invented night of every version read back whole, counted before and after); then the owner's rehearsal on the
  phone in SoulDreams Dev with invented nights from `main` (Task 5). It ships alone, and reaches the Cohort 0 app
  only after the merge and the owner's safety export (Task 11's note). A deleted night leaves nothing: its opening
  is inside its file.
- **Storage on the server:** none.

## Part 3 · The tasks

**How the blocks work.** Each task's code is one patch, made from the build that proved it (Part 5). Apply it from
the repository root:

```
git apply --whitespace=nowarn <<'PATCH'
...the block...
PATCH
```

`git apply` refuses if any line differs, which is the stop R14 asks for. **Task 1's block touches `tool/checks/`**,
where the sandbox refuses shell and `git apply` writes: apply the rest of it with `--exclude='tool/checks/*'` and
write each `tool/checks/` file with the Write tool, proving each with `cmp` against the block's result (Task 1 says
how). Then run the task's checks and commit through the hook with the message given.

Every task ends green:
- Guard tasks: `python3 -I -B tool/checks/tests/run_tests.py` passes at the count given; the task's rows by
  `python3 -I -B tool/checks/tests/mutations.py <the changed files>`, all caught.
- Server tasks: `cd server && npm run check && npm test` prints only the check's header, then `ℹ fail 0` at the count
  given; the task's rows by importing `tool/server_mutations.py` and calling `run_row` on them (it has no row
  selection), every one caught.
- App tasks: `cd app && fvm flutter analyze --no-pub` prints `No issues found!`, and `fvm flutter test --no-pub`
  passes at the count given; the task's rows (D126): `python3 -I -B tool/app_mutations.py --rows <the task's rows>`,
  every one caught.
- The hook prints `guards (staged): all passed`.

The tasks run in this order: 1 (guards), 2 and 3 (server), 4 (the storage change), 5 (the owner's rehearsal), 6 and 7
(app), 8 (Status), then the owner's 9 to 11, and 12 when Draft 2 comes. Tasks 1 to 3 change nothing in the app, so
the build of Task 4 changes the app's storage alone (docs/workflow.md (c) item 3).

### Task 0 · Baselines

From the repository root, on `interpretation-flow`:

```
git status --short && git log --oneline -1 && python3 -I -B tool/checks/guards.py | tail -1 ; python3 -I -B tool/checks/tests/run_tests.py 2>&1 | tail -1 ; (cd app && fvm flutter analyze --no-pub | tail -1 && fvm flutter test --no-pub | tail -1) ; (cd server && npm run check | tail -1 && npm test 2>&1 | grep -E '^ℹ (tests|fail)')
```

Expected: nothing from `git status`; this plan's commit; `guards (tracked): all passed`; `OK` (289 guard tests);
`No issues found!`; `+873: All tests passed!`; `> tsc -p tsconfig.json`; `ℹ tests 204`, `ℹ fail 0`. Anything else:
stop (R14).

### Task 1 · Checks: the intake of the model's instructions; G2's row for them; G10, the lens guard (head's message 35 a, c)

Changed: `tool/import_instructions.sh` (new, executable), `tool/checks/instructions_import.py` (new),
`tool/checks/g10_lenses.py` (new), `tool/checks/guardlib.py`, `tool/checks/guards.py`, `tool/checks/g0_kinds.py`,
`tool/checks/g2_copies.py`, `tool/checks/g4_invented.py`; tests `tool/checks/tests/test_instructions_import.py`
(new), `test_g2_instructions.py` (new), `test_g10.py` (new), `test_g0.py`, `test_g4.py`, and
`tool/checks/tests/mutations.py` (rows 109 to 158; rows 61 and 89 follow their moved lines).

**In plain words.** Draft 2 of the model's instructions arrives as a zip (head's message 35). The owner brings it in
with one command; Claude Code never reads the zip (R6; R7):

```
cd ~/Developer/soul-dreams-app && tool/import_instructions.sh <zip> <sha256 of the zip> "<label>" "<settings table's file name>"
```

- It refuses, printing `instructions: refused <code>` and writing nothing, on: `main` (`on-main`); a hash not of
  sha256's shape (`bad-hash`) or not the zip's (`hash-mismatch`); a label with spaces at either end or a control
  character (`bad-label`); a settings name that is not a plain `*.md` name (`bad-settings-name`); no such file
  (`no-zip`); more than 16 MiB, or a member over 1 MiB (`too-large`); not a zip (`not-a-zip`); a member with an
  absolute path, `..`, `.`, an empty part or a backslash (`bad-member-path`); a symbolic link (`symlink`); more than
  one folder level, two top folders, or files beside the top folder (`nested`; a `__MACOSX` below the top is
  refused too); two members of one name (`duplicate-member`); a NUL byte or text that is not UTF-8 (`not-text`); a
  member that is neither a step's file (`A.md`, a check model's `A-check.md`: one capital letter), the settings
  table, nor another `*.md` (`unexpected-member`, e.g. `.txt`, `x.DS_Store`); no step file (`no-instructions`); no
  settings table (`no-settings`); other than four documents (`documents-not-four`; any other `*.md` is a document,
  `AB.md` included).
- What macOS's Finder adds to a zip it makes is skipped, silently, by name alone (decided under D91, so a Finder
  zip does not stop Thursday's intake): every member under a top-level `__MACOSX/` folder and every member named
  exactly `.DS_Store`. They are never read, copied or fingerprinted; the folder comes out exactly as from the same
  zip without them.
- On a clean zip it copies every step file under its own name and the settings table as `settings.md` into
  `server/instructions/`, which becomes exactly these (the placeholder `AWAITING-INSTRUCTIONS.md` and any older file
  go; a `lenses/` folder stays), and writes `FINGERPRINTS.txt`: its header, the line `# DRAFT: <label> (not
  approved; the approved filing replaces it). Never edited by hand.`, the zip's hash, each copied file's hash and
  name, and each of the four documents' hash and name as `document <hash>  <name>`. **The four documents are not
  copied**: a draft is not a filed copy, and the build reads only filed copies (question). It prints only counts:
  `instructions: copied N files, recorded 4 documents`, then `instructions: review git status, then commit`.
- **G2** gains a row, armed or not: with no `FINGERPRINTS.txt` the folder's top holds only the placeholder, empty
  (`instructions-unfingerprinted`, `placeholder-not-empty`); with it, its second line says `# DRAFT:` or
  `# APPROVED:` and its third `zip <hash>` (`instructions-fingerprints-malformed`), every file at the folder's top is
  listed and matches (`instruction-unlisted`, `instruction-hash-mismatch`), nothing listed is missing
  (`instruction-missing`), and the placeholder is gone (`placeholder-with-instructions`). The lens files below
  `lenses/` are G10's.
- **G10, the lens guard** (head's messages 33 and 35; C155-I item 8; Status, "Road ahead"): a file under
  `server/instructions/lenses/` may hold `## ` headings for sections 3, 4, 5, 6 and 11 only (`lens-section`), and
  must be UTF-8 text (`lens-not-text`). The folder is empty until the lens import comes (a later kind).
- **G0** knows `server/instructions/FINGERPRINTS.txt` by exact path (the owner approves the G0 change at the
  prompt). **G4** exempts `server/instructions/` (its `.md` files are unscanned by kind already; this covers a
  settings table that comes in another kind).
- Nothing in `server/` changes in this task; the folder keeps its placeholder until the owner's intake (Task 12).

**Applying the block.** The sandbox refuses shell and `git apply` writes under `tool/checks/`: apply the rest with
`git apply --whitespace=nowarn --exclude='tool/checks/*'` and write each `tool/checks/` file with the Write tool from
the block, then prove each with `cmp` against the block's result (memory: tool-checks-write-via-edit-tool). Check
`tool/import_instructions.sh` is executable (`ls -l`).

**The block:**

~~~~diff
diff --git a/tool/checks/g0_kinds.py b/tool/checks/g0_kinds.py
--- a/tool/checks/g0_kinds.py
+++ b/tool/checks/g0_kinds.py
@@ -8,11 +8,12 @@
 # known in the fonts folder only (the licences and the fingerprints);
 # D57 Q11: and the pending lines' fingerprint, by exact path; D58: and
 # the screenshots' fingerprints, by exact path; D147: and the night
-# paintings' fingerprints, by exact path.
+# paintings' fingerprints, by exact path; head's message 35: and the
+# model's instructions' fingerprints, by exact path.
 import posixpath
 
-from guardlib import (FONTS, LOCKFILES, MARKER, PAINTING_PRINTS, PENDING_FINGERPRINT, SCREEN_PRINTS,
-                      SOURCES, STRINGS_EN, STRINGS_SV, Finding)
+from guardlib import (FONTS, INSTRUCTION_PRINTS, LOCKFILES, MARKER, PAINTING_PRINTS, PENDING_FINGERPRINT,
+                      SCREEN_PRINTS, SOURCES, STRINGS_EN, STRINGS_SV, Finding)
 
 CODE = 'G0'
 NAME = 'file kinds'
@@ -22,8 +23,10 @@ UNSCANNED_NAMES = ('.gitignore',) + LOCKFILES
 # The pending lines' fingerprint, by exact path: G1 proves it (D57 Q11).
 # The screenshots' fingerprints, by exact path: G2 proves them (D58).
 # The paintings' fingerprints, by exact path: G2 proves them (D147).
+# The instructions' fingerprints, by exact path: G2 proves them (head's
+# message 35).
 UNSCANNED_PATHS = (SOURCES, MARKER, STRINGS_EN, STRINGS_SV, PENDING_FINGERPRINT, SCREEN_PRINTS,
-                   PAINTING_PRINTS)
+                   PAINTING_PRINTS, INSTRUCTION_PRINTS)
 
 
 def known(src, path):
diff --git a/tool/checks/g10_lenses.py b/tool/checks/g10_lenses.py
new file mode 100644
--- /dev/null
+++ b/tool/checks/g10_lenses.py
@@ -0,0 +1,27 @@
+# G10 the lens guard (head's messages 33 and 35; C155-I item 8): the model
+# is given sections 3, 4, 5, 6 and 11 of each lens file and never section
+# 7, so a file under server/instructions/lenses/ may hold no other `## `
+# heading. A file that is not UTF-8 text is refused (fail closed). It
+# reports paths and line numbers only, never a line.
+import re
+
+from guardlib import LENSES, Finding
+
+CODE = 'G10'
+NAME = 'lens sections'
+ALLOWED = re.compile(r'^## (3|4|5|6|11)[.\s]')
+
+
+def check(src):
+    findings = []
+    for path in src.paths:
+        if not path.startswith(LENSES):
+            continue
+        text = src.text(path)
+        if text is None:
+            findings.append(Finding(path, 0, 'lens-not-text'))
+            continue
+        for n, line in enumerate(text.split('\n'), 1):
+            if line.startswith('## ') and not ALLOWED.match(line):
+                findings.append(Finding(path, n, 'lens-section'))
+    return findings, []
diff --git a/tool/checks/g2_copies.py b/tool/checks/g2_copies.py
--- a/tool/checks/g2_copies.py
+++ b/tool/checks/g2_copies.py
@@ -6,9 +6,16 @@
 # The fonts (D49 a), the screenshots (D58) and the night paintings
 # (D147), armed or not: every file
 # in each folder is listed in its fingerprints file with its sha256, and
-# matches it.
-from guardlib import (CSV, FINGERPRINT, FINGERPRINTS, FONTS, LISTS, MARKER, PAINTING_PRINTS,
-                      PAINTINGS, SCREEN_PRINTS, SCREENS, SOURCES, Finding, parse_sources, sha256)
+# matches it. The model's instructions (head's message 35), armed or not:
+# with no INSTRUCTION_PRINTS the folder holds only the empty placeholder;
+# with it, every file at the folder's top is listed with its sha256 and
+# matches it, nothing listed is missing, the placeholder is gone, and its
+# second line says DRAFT or APPROVED. The lens files below it are G10's.
+import re
+
+from guardlib import (CSV, FINGERPRINT, FINGERPRINTS, FONTS, INSTRUCTION_PLACEHOLDER, INSTRUCTION_PRINTS,
+                      INSTRUCTIONS, LISTS, MARKER, PAINTING_PRINTS, PAINTINGS, SCREEN_PRINTS, SCREENS,
+                      SOURCES, Finding, parse_sources, sha256)
 
 CODE = 'G2'
 NAME = 'copies'
@@ -46,6 +53,50 @@ def fingerprint_findings(src, folder, prints, what):
     return findings
 
 
+INSTRUCTION_HEAD = "# The model's instructions, as the owner's intake copied them"
+INSTRUCTION_STATUS = re.compile(r'^# (DRAFT|APPROVED): \S.*$')
+INSTRUCTION_ZIP = re.compile(r'^zip [0-9a-f]{64}$')
+INSTRUCTION_DOCUMENT = re.compile(r'^document [0-9a-f]{64}  \S.*$')
+
+
+def instruction_findings(src):
+    files = [p for p in src.paths if p.startswith(INSTRUCTIONS) and '/' not in p[len(INSTRUCTIONS):]
+             and p != INSTRUCTION_PRINTS]
+    if not src.has(INSTRUCTION_PRINTS):
+        findings = []
+        for path in files:
+            if path != INSTRUCTION_PLACEHOLDER:
+                findings.append(Finding(path, 0, 'instructions-unfingerprinted'))
+            elif src.read(path) != b'':
+                findings.append(Finding(path, 0, 'placeholder-not-empty'))
+        return findings
+    lines = (src.text(INSTRUCTION_PRINTS) or '').split('\n')
+    findings = []
+    if (len(lines) < 3 or not lines[0].startswith(INSTRUCTION_HEAD)
+            or not INSTRUCTION_STATUS.match(lines[1]) or not INSTRUCTION_ZIP.match(lines[2])):
+        findings.append(Finding(INSTRUCTION_PRINTS, 1, 'instructions-fingerprints-malformed'))
+    listed = {}
+    for n, line in enumerate(lines[3:], 4):
+        if not line or INSTRUCTION_DOCUMENT.match(line):
+            continue
+        m = FINGERPRINT.match(line)
+        if not m or INSTRUCTIONS + m.group(2) in listed:
+            findings.append(Finding(INSTRUCTION_PRINTS, n, 'instructions-fingerprints-malformed'))
+            continue
+        listed[INSTRUCTIONS + m.group(2)] = m.group(1)
+    for path in files:
+        if path == INSTRUCTION_PLACEHOLDER:
+            findings.append(Finding(path, 0, 'placeholder-with-instructions'))
+        elif path not in listed:
+            findings.append(Finding(path, 0, 'instruction-unlisted'))
+        elif listed[path] != sha256(src.read(path) or b''):
+            findings.append(Finding(path, 0, 'instruction-hash-mismatch'))
+    for path in sorted(listed):
+        if not src.has(path):
+            findings.append(Finding(path, 0, 'instruction-missing'))
+    return findings
+
+
 def font_findings(src):
     return fingerprint_findings(src, FONTS, FINGERPRINTS, 'font')
 
@@ -55,6 +106,7 @@ def check(src):
     refused += font_findings(src)
     refused += fingerprint_findings(src, SCREENS, SCREEN_PRINTS, 'screen')
     refused += fingerprint_findings(src, PAINTINGS, PAINTING_PRINTS, 'painting')
+    refused += instruction_findings(src)
     in_dir = [p for p in src.paths if p.startswith(DIR)]
     if src.has(MARKER):
         if in_dir:
diff --git a/tool/checks/g4_invented.py b/tool/checks/g4_invented.py
--- a/tool/checks/g4_invented.py
+++ b/tool/checks/g4_invented.py
@@ -1,7 +1,8 @@
 # G4 invented only: no string literal of twelve words or more outside
 # fixtures/invented-nights.json, app/lib/words/ and the generated words,
-# which G1 proves are the generator's output (D32 Q18).
-from guardlib import GENERATED, Finding, config_strings, words
+# which G1 proves are the generator's output (D32 Q18), and the model's
+# instructions, which G2 proves are the owner's intake (head's message 35).
+from guardlib import GENERATED, INSTRUCTIONS, Finding, config_strings, words
 
 CODE = 'G4'
 NAME = 'invented only'
@@ -10,7 +11,7 @@ LIMIT = 12
 
 def exempt(path):
     return (path == 'fixtures/invented-nights.json' or path.startswith('app/lib/words/')
-            or path in GENERATED)
+            or path in GENERATED or path.startswith(INSTRUCTIONS))
 
 
 def check(src):
diff --git a/tool/checks/guardlib.py b/tool/checks/guardlib.py
--- a/tool/checks/guardlib.py
+++ b/tool/checks/guardlib.py
@@ -48,6 +48,14 @@ SCREEN_PRINTS = 'docs/reference/screens/fingerprints.txt'
 # that one .txt file here, and a painting is binary.
 PAINTINGS = 'app/assets/paintings/'
 PAINTING_PRINTS = 'app/assets/paintings/fingerprints.txt'
+# The model's instructions (head's message 35): the owner's intake copies
+# them here and lists each in INSTRUCTION_PRINTS, which G2 proves; G0
+# knows that one .txt file. Until then the folder holds only the empty
+# placeholder. The lens files the model is given sit in LENSES (G10).
+INSTRUCTIONS = 'server/instructions/'
+INSTRUCTION_PRINTS = 'server/instructions/FINGERPRINTS.txt'
+INSTRUCTION_PLACEHOLDER = 'server/instructions/AWAITING-INSTRUCTIONS.md'
+LENSES = 'server/instructions/lenses/'
 
 CODE_EXT = {'.dart': 'dart', '.ts': 'ts', '.js': 'ts', '.mjs': 'ts', '.cjs': 'ts',
             '.swift': 'swift', '.py': 'py', '.sh': 'sh'}
diff --git a/tool/checks/guards.py b/tool/checks/guards.py
--- a/tool/checks/guards.py
+++ b/tool/checks/guards.py
@@ -10,10 +10,10 @@ sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
 
 import guardlib  # noqa: E402
 import g0_kinds, g1_words, g2_copies, g3_literals, g4_invented, g5_logging  # noqa: E402
-import g6_identifiers, g7_secrets, g8_export, g9_hosts  # noqa: E402
+import g6_identifiers, g7_secrets, g8_export, g9_hosts, g10_lenses  # noqa: E402
 
 GUARDS = [g0_kinds, g1_words, g2_copies, g3_literals, g4_invented, g5_logging,
-          g6_identifiers, g7_secrets, g8_export, g9_hosts]
+          g6_identifiers, g7_secrets, g8_export, g9_hosts, g10_lenses]
 ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
 
 
diff --git a/tool/checks/instructions_import.py b/tool/checks/instructions_import.py
new file mode 100644
--- /dev/null
+++ b/tool/checks/instructions_import.py
@@ -0,0 +1,191 @@
+# The intake of the model's instructions (head's message 35). The owner
+# runs it, through tool/import_instructions.sh, on the zip the head sends,
+# with the sha256 the head's message gives: Claude Code never reads the zip
+# (R6; R7). It copies each step's instruction file (`A.md`, its check
+# model's `A-check.md`, and so on) and the settings table (as
+# `settings.md`) into server/instructions/, which becomes exactly that;
+# the four documents are fingerprinted, not copied: a draft is not a
+# filed copy. FINGERPRINTS.txt records the zip, every file and every
+# document, and says DRAFT until the approved filing replaces it; G2
+# proves the folder against it. On any doubt it refuses and writes
+# nothing. It prints codes and counts, never a file's content or name.
+# Usage: instructions_import.py --zip PATH --sha HEX --label LABEL --settings NAME
+# Exit 0 done, 1 refused, 2 internal error.
+import io
+import os
+import re
+import sys
+import unicodedata
+import zipfile
+
+HERE = os.path.dirname(os.path.abspath(__file__))
+sys.path.insert(0, HERE)
+
+from guardlib import INSTRUCTION_PRINTS, INSTRUCTIONS, report, sha256  # noqa: E402
+from importer import TOP, Refused, git, on_main, write_atomic  # noqa: E402
+
+INSTRUCTION = re.compile(r'^[A-Z](-check)?\.md$')
+HEX = re.compile(r'^[0-9a-f]{64}$')
+SETTINGS_NAME = re.compile(r'^[A-Za-z0-9 ._-]+\.md$')
+SETTINGS = 'settings.md'
+DOCUMENTS = 4
+MEMBER_LIMIT = 1024 * 1024
+ZIP_LIMIT = 16 * 1024 * 1024
+HEADER = ("# The model's instructions, as the owner's intake copied them"
+          ' (tool/import_instructions.sh).\n')
+DRAFT = ('# DRAFT: %s (not approved; the approved filing replaces it).'
+         + ' Never edited by hand.\n')
+KEYS = ('--zip', '--sha', '--label', '--settings')
+# What a zip made by macOS's Finder adds beside the files: skipped by name,
+# never read, copied or fingerprinted.
+FINDER_FOLDER = '__MACOSX'
+FINDER_FILE = '.DS_Store'
+
+
+def check_args(digest, label, settings):
+    if not HEX.match(digest):
+        raise Refused('bad-hash')
+    if (not label or label != label.strip()
+            or any(unicodedata.category(c) in ('Cc', 'Zl', 'Zp') for c in label)):
+        raise Refused('bad-label')
+    if not SETTINGS_NAME.match(settings) or settings.strip() != settings:
+        raise Refused('bad-settings-name')
+
+
+def read_zip(path, digest):
+    if not os.path.isfile(path):
+        raise Refused('no-zip')
+    if os.path.getsize(path) > ZIP_LIMIT:
+        raise Refused('too-large')
+    with open(path, 'rb') as f:
+        data = f.read()
+    if sha256(data) != digest:
+        raise Refused('hash-mismatch')
+    return data
+
+
+def members_of(data):
+    # Every member's base name and bytes. One top folder at most, and
+    # nothing that could land outside it.
+    try:
+        z = zipfile.ZipFile(io.BytesIO(data))
+        infos = z.infolist()
+    except (zipfile.BadZipFile, ValueError):
+        raise Refused('not-a-zip')
+    tops = set()
+    out = {}
+    loose = False
+    for info in infos:
+        name = info.filename
+        if name.startswith('/') or '\\' in name or '\0' in name:
+            raise Refused('bad-member-path')
+        folder = name.endswith('/')
+        parts = name[:-1].split('/') if folder else name.split('/')
+        if any(p in ('', '.', '..') for p in parts):
+            raise Refused('bad-member-path')
+        if parts[0] == FINDER_FOLDER or parts[-1] == FINDER_FILE:
+            continue  # what macOS's Finder adds: skipped by name, never read
+        if (info.external_attr >> 16) & 0o170000 == 0o120000:
+            raise Refused('symlink')
+        if len(parts) > 2 or (folder and len(parts) > 1):
+            raise Refused('nested')
+        if folder or len(parts) == 2:
+            tops.add(parts[0])
+        else:
+            loose = True
+        if len(tops) > 1:
+            raise Refused('nested')
+        if folder:
+            continue
+        base = parts[-1]
+        if base in out:
+            raise Refused('duplicate-member')
+        if info.file_size > MEMBER_LIMIT:
+            raise Refused('too-large')
+        try:
+            body = z.read(info)
+        except Exception:
+            raise Refused('not-a-zip')
+        if len(body) > MEMBER_LIMIT:
+            raise Refused('too-large')
+        if b'\0' in body:
+            raise Refused('not-text')
+        try:
+            body.decode('utf-8')
+        except UnicodeDecodeError:
+            raise Refused('not-text')
+        out[base] = body
+    if tops and loose:
+        raise Refused('nested')
+    return out
+
+
+def sort_out(members, settings):
+    instructions, documents, table = {}, {}, None
+    for base, body in members.items():
+        if base == settings:
+            table = body
+        elif INSTRUCTION.match(base):
+            instructions[base] = body
+        elif base.endswith('.md') and not base.startswith('.'):
+            documents[base] = body
+        else:
+            raise Refused('unexpected-member')
+    if not instructions:
+        raise Refused('no-instructions')
+    if table is None:
+        raise Refused('no-settings')
+    if len(documents) != DOCUMENTS:
+        raise Refused('documents-not-four')
+    instructions[SETTINGS] = table
+    return instructions, documents
+
+
+def prints_text(label, digest, files, documents):
+    lines = [HEADER, DRAFT % label, 'zip %s\n' % digest]
+    lines += ['%s  %s\n' % (sha256(files[n]), n) for n in sorted(n for n in files if n != SETTINGS)]
+    lines.append('%s  %s\n' % (sha256(files[SETTINGS]), SETTINGS))
+    lines += ['document %s  %s\n' % (sha256(documents[n]), n) for n in sorted(documents)]
+    return ''.join(lines).encode('utf-8')
+
+
+def run(path, digest, label, settings):
+    check_args(digest, label, settings)
+    if git(TOP, 'rev-parse', '--git-dir') is None:
+        raise Refused('app-not-a-repository')
+    if on_main():
+        raise Refused('on-main')
+    data = read_zip(path, digest)
+    files, documents = sort_out(members_of(data), settings)
+    folder = os.path.join(TOP, INSTRUCTIONS)
+    for name in sorted(files):
+        write_atomic(INSTRUCTIONS + name, files[name])
+    write_atomic(INSTRUCTION_PRINTS, prints_text(label, digest, files, documents))
+    keep = set(files) | {os.path.basename(INSTRUCTION_PRINTS)}
+    for name in os.listdir(folder):
+        full = os.path.join(folder, name)
+        if name not in keep and os.path.isfile(full) and not os.path.islink(full):
+            os.unlink(full)
+    report('instructions: copied %d files, recorded %d documents' % (len(files), len(documents)))
+    return 0
+
+
+def main(argv):
+    if len(argv) != 8 or tuple(argv[0::2]) != KEYS:
+        report('instructions: refused usage')
+        return 1
+    try:
+        run(argv[1], argv[3], argv[5], argv[7])
+    except Refused as e:
+        report('instructions: refused ' + e.code)
+        return 1
+    report('instructions: review git status, then commit')
+    return 0
+
+
+if __name__ == '__main__':
+    try:
+        sys.exit(main(sys.argv[1:]))
+    except Exception as e:  # never print a message: it could quote a file
+        report('instructions: internal error ' + type(e).__name__)
+        sys.exit(2)
diff --git a/tool/checks/tests/mutations.py b/tool/checks/tests/mutations.py
--- a/tool/checks/tests/mutations.py
+++ b/tool/checks/tests/mutations.py
@@ -149,7 +149,7 @@ MUTATIONS = [
      ['test_g1_g2.G2.test_refused_documents_refused']),
     ('g0_kinds.py', ", STRINGS_EN, STRINGS_SV, PENDING", ", PENDING",
      ['test_g0.G0.test_generated_strings_pass']),
-    ('g4_invented.py', "\n            or path in GENERATED)", ")",
+    ('g4_invented.py', "\n            or path in GENERATED or", "\n            or",
      ['test_g4.G4.test_generated_words_pass']),
     # Branch 3, Task 5a (D38): an item-like line stops, never dropped.
     ('wordsgen.py', "        elif item_like(line):", "        elif False:",
@@ -220,7 +220,7 @@ MUTATIONS = [
     # curated-set, Task 1 (D147): the night paintings.
     ('g2_copies.py', "    refused += fingerprint_findings(src, PAINTINGS, PAINTING_PRINTS, 'painting')\n", "",
      ['test_g1_g2.G2.test_paintings_unlisted_changed_missing_or_unprinted_refuse']),
-    ('g0_kinds.py', "SCREEN_PRINTS,\n                   PAINTING_PRINTS)", "SCREEN_PRINTS)",
+    ('g0_kinds.py', "SCREEN_PRINTS,\n                   PAINTING_PRINTS, INSTR", "SCREEN_PRINTS,\n                   INSTR",
      ['test_g0.G0.test_painting_fingerprints_known_by_path_only']),
     # c17p-import (D109): the status that waits for its Swedish.
     ('wordsgen.py', "'composed, no stand-in',\n           'English written, Swedish to write')",
@@ -272,6 +272,107 @@ MUTATIONS = [
      ['test_wordsgen.Generator.test_an_owed_sentence_only_in_to_rewrite']),
     ('wordsgen.py', "        if owed and len(owed_of(en_parts)) != len(owed_of(sv_parts)):", "        if False:",
      ['test_wordsgen.Generator.test_an_owed_sentence_only_in_to_rewrite']),
+    ('g2_copies.py', "    refused += instruction_findings(src)\n", "",
+     ['test_g2_instructions.G2Instructions.test_unfingerprinted_file_refused']),
+    ('g2_copies.py', "append(Finding(path, 0, 'instruction-hash-mismatch'))", "append(None)",
+     ['test_g2_instructions.G2Instructions.test_changed_file_refused']),
+    ('g2_copies.py', "findings.append(Finding(path, 0, 'instruction-unlisted'))", "pass",
+     ['test_g2_instructions.G2Instructions.test_unlisted_file_refused']),
+    ('g2_copies.py', "findings.append(Finding(path, 0, 'instruction-missing'))", "pass",
+     ['test_g2_instructions.G2Instructions.test_listed_missing_refused']),
+    ('g2_copies.py', "findings.append(Finding(path, 0, 'placeholder-with-instructions'))", "pass",
+     ['test_g2_instructions.G2Instructions.test_placeholder_beside_instructions_refused']),
+    ('g2_copies.py', "elif src.read(path) != b'':", "elif False:",
+     ['test_g2_instructions.G2Instructions.test_placeholder_not_empty_refused']),
+    ('g2_copies.py', "not INSTRUCTION_STATUS.match(lines[1])", "False",
+     ['test_g2_instructions.G2Instructions.test_status_line_required']),
+    ('g2_copies.py', "not INSTRUCTION_ZIP.match(lines[2])", "False",
+     ['test_g2_instructions.G2Instructions.test_zip_line_required']),
+    ('g2_copies.py', "n, 'instructions-fingerprints-malformed'))\n            continue", "n, 'x'))[:0]\n            continue",
+     ['test_g2_instructions.G2Instructions.test_bad_line_refused']),
+    ('g2_copies.py', "'/' not in p[len(INSTRUCTIONS):]", "True",
+     ['test_g2_instructions.G2Instructions.test_lens_folder_is_not_this_row']),
+    ('g0_kinds.py', "PAINTING_PRINTS, INSTRUCTION_PRINTS)", "PAINTING_PRINTS)",
+     ['test_g0.G0.test_instruction_fingerprints_known_by_path_only']),
+    ('g4_invented.py', " or path.startswith(INSTRUCTIONS))", ")",
+     ['test_g4.G4.test_instructions_folder_exempt']),
+    ('g10_lenses.py', "(3|4|5|6|11)", "(3|4|5|6|7|11)",
+     ['test_g10.G10.test_section_seven_refused']),
+    ('g10_lenses.py', "[.\\s]')", "')",
+     ['test_g10.G10.test_other_headings_refused']),
+    ('g10_lenses.py', "findings.append(Finding(path, 0, 'lens-not-text'))", "pass",
+     ['test_g10.G10.test_not_text_refused']),
+    ('g10_lenses.py', "if not path.startswith(LENSES):", "if False:",
+     ['test_g10.G10.test_outside_the_folder_passes']),
+    ('guards.py', "g9_hosts, g10_lenses]", "g9_hosts]",
+     ['test_g10.G10.test_guards_runs_it']),
+    ('instructions_import.py', "    if on_main():", "    if False:",
+     ['test_instructions_import.Intake.test_on_main_refused']),
+    ('instructions_import.py', "if sha256(data) != digest:", "if False:",
+     ['test_instructions_import.Intake.test_hash_mismatch_refused']),
+    ('instructions_import.py', "if not HEX.match(digest):", "if False:",
+     ['test_instructions_import.Intake.test_bad_hash_refused']),
+    ('instructions_import.py', "raise Refused('symlink')", "pass",
+     ['test_instructions_import.Intake.test_symlink_refused']),
+    ('instructions_import.py', "if len(parts) > 2 or", "if False and",
+     ['test_instructions_import.Intake.test_nesting_refused']),
+    ('instructions_import.py', "if len(tops) > 1:", "if False:",
+     ['test_instructions_import.Intake.test_nesting_refused']),
+    ('instructions_import.py', "if tops and loose:", "if False:",
+     ['test_instructions_import.Intake.test_nesting_refused']),
+    ('instructions_import.py', "if base in out:", "if False:",
+     ['test_instructions_import.Intake.test_duplicate_refused']),
+    ('instructions_import.py', "MEMBER_LIMIT = 1024 * 1024", "MEMBER_LIMIT = 2048 * 1024",
+     ['test_instructions_import.Intake.test_too_large_refused']),
+    ('instructions_import.py', "if b'\\0' in body:", "if False:",
+     ['test_instructions_import.Intake.test_not_text_refused']),
+    ('instructions_import.py', "        except UnicodeDecodeError:\n            raise Refused('not-text')",
+     "        except UnicodeDecodeError:\n            pass",
+     ['test_instructions_import.Intake.test_not_text_refused']),
+    ('instructions_import.py', "elif INSTRUCTION.match(base):", "elif False:",
+     ['test_instructions_import.Intake.test_clean_intake_copies_and_records']),
+    ('instructions_import.py', "r'^[A-Z](-check)?", "r'^[A-Z]+(-check)?",
+     ['test_instructions_import.Intake.test_documents_not_four_refused']),
+    ('instructions_import.py', "if len(documents) != DOCUMENTS:", "if False:",
+     ['test_instructions_import.Intake.test_documents_not_four_refused']),
+    ('instructions_import.py', "if table is None:", "if False:",
+     ['test_instructions_import.Intake.test_no_settings_refused']),
+    ('instructions_import.py', "if not instructions:", "if False:",
+     ['test_instructions_import.Intake.test_no_instructions_refused']),
+    ('instructions_import.py', "raise Refused('unexpected-member')", "pass",
+     ['test_instructions_import.Intake.test_unexpected_members_refused']),
+    ('instructions_import.py', "if name not in keep and", "if False and",
+     ['test_instructions_import.Intake.test_the_folder_becomes_exactly_the_zip']),
+    ('instructions_import.py', "or '\\\\' in name or", "or",
+     ['test_instructions_import.Intake.test_member_paths_refused']),
+    ('instructions_import.py', "if any(p in ('', '.', '..') for p in parts):", "if False:",
+     ['test_instructions_import.Intake.test_member_paths_refused']),
+    ('instructions_import.py', "for n in sorted(documents)]", "for n in []]",
+     ['test_instructions_import.Intake.test_clean_intake_copies_and_records']),
+    ('instructions_import.py', "or label != label.strip()", "",
+     ['test_instructions_import.Intake.test_bad_label_refused']),
+    ('instructions_import.py', "if not SETTINGS_NAME.match(settings)", "if False",
+     ['test_instructions_import.Intake.test_bad_settings_name_refused']),
+    ('instructions_import.py', "if len(argv) != 8 or tuple(argv[0::2]) != KEYS:", "if False:",
+     ['test_instructions_import.Intake.test_usage_refused']),
+    ('instructions_import.py', "    write_atomic(INSTRUCTION_PRINTS,", "    (INSTRUCTION_PRINTS,",
+     ['test_instructions_import.Intake.test_clean_intake_copies_and_records']),
+    ('instructions_import.py', "if not os.path.isfile(path):", "if False:",
+     ['test_instructions_import.Intake.test_no_zip_refused']),
+    ('instructions_import.py', "        raise Refused('not-a-zip')\n    tops", "        return {}\n    tops",
+     ['test_instructions_import.Intake.test_not_a_zip_refused']),
+    ('instructions_import.py', "            loose = True", "            pass",
+     ['test_instructions_import.Intake.test_nesting_refused']),
+    ('instructions_import.py', "if parts[0] == FINDER_FOLDER or parts[-1] == FINDER_FILE:", "if False:",
+     ['test_instructions_import.Intake.test_finder_extras_skipped']),
+    ('instructions_import.py', "parts[0] == FINDER_FOLDER or ", "",
+     ['test_instructions_import.Intake.test_finder_extras_skipped']),
+    ('instructions_import.py', " or parts[-1] == FINDER_FILE:", ":",
+     ['test_instructions_import.Intake.test_finder_extras_skipped']),
+    ('instructions_import.py', "parts[0] == FINDER_FOLDER", "FINDER_FOLDER in parts",
+     ['test_instructions_import.Intake.test_finder_lookalikes_refused']),
+    ('instructions_import.py', "parts[-1] == FINDER_FILE", "parts[-1].endswith(FINDER_FILE)",
+     ['test_instructions_import.Intake.test_finder_lookalikes_refused']),
 ]
 
 
diff --git a/tool/checks/tests/test_g0.py b/tool/checks/tests/test_g0.py
--- a/tool/checks/tests/test_g0.py
+++ b/tool/checks/tests/test_g0.py
@@ -35,6 +35,12 @@ class G0(GuardTest):
         self.refused({'app/assets/paintings/notes.txt': 'x\n'}, 'unknown-kind')
         self.refused({'app/assets/paintings/01.jpg': b'no nul byte'}, 'unknown-kind')
 
+    # Head's message 35: the instructions' fingerprints, by exact path.
+    def test_instruction_fingerprints_known_by_path_only(self):
+        self.passed({'server/instructions/FINGERPRINTS.txt': 'x\n',
+                     'server/instructions/A.md': 'x\n'})
+        self.refused({'server/instructions/notes.txt': 'x\n'}, 'unknown-kind')
+
     def test_a_font_is_binary(self):
         self.passed({'app/assets/fonts/A-Regular.ttf': b'\x00\x01font'})
 
diff --git a/tool/checks/tests/test_g10.py b/tool/checks/tests/test_g10.py
new file mode 100644
--- /dev/null
+++ b/tool/checks/tests/test_g10.py
@@ -0,0 +1,47 @@
+# G10, the lens guard (head's messages 33 and 35; C155-I item 8): a lens
+# file the model is given holds sections 3, 4, 5, 6 and 11 only. Made-up
+# headings only, never a lens file's text.
+import os
+import shutil
+import subprocess
+import sys
+import unittest
+
+from helpers import CHECKS, GuardTest, make_tree
+import g10_lenses
+
+DIR = 'server/instructions/lenses/'
+
+
+class G10(GuardTest):
+    guard = g10_lenses
+
+    def test_the_five_sections_pass(self):
+        body = ''.join('## %s. Heading\n\ntext\n' % n for n in (3, 4, 5, 6, 11))
+        self.passed({DIR + 'a.md': body + '### 3.1 sub\n'})
+
+    def test_section_seven_refused(self):
+        self.refused({DIR + 'a.md': '## 3. Heading\n## 7. Heading\n'}, 'lens-section')
+
+    def test_other_headings_refused(self):
+        for line in ('## 1. Heading', '## 12. Heading', '## 33 Heading', '## Heading', '##  3. x'):
+            self.refused({DIR + 'a.md': line + '\n'}, 'lens-section')
+
+    def test_not_text_refused(self):
+        self.refused({DIR + 'a.md': b'\xff\xfe'}, 'lens-not-text')
+
+    def test_outside_the_folder_passes(self):
+        self.passed({'server/instructions/A.md': '## 7. Heading\n',
+                     'docs/plans/p.md': '## 7. Heading\n'})
+
+    def test_guards_runs_it(self):
+        root = make_tree({DIR + 'a.md': '## 7. Heading\n'})
+        self.addCleanup(shutil.rmtree, root)
+        r = subprocess.run([sys.executable, '-I', '-B', os.path.join(CHECKS, 'guards.py'),
+                            '--walk', root, '--only', 'G10'], capture_output=True, text=True)
+        self.assertEqual(r.returncode, 1, r.stdout)
+        self.assertIn('G10 ' + DIR + 'a.md:1 lens-section', r.stdout)
+
+
+if __name__ == '__main__':
+    unittest.main()
diff --git a/tool/checks/tests/test_g2_instructions.py b/tool/checks/tests/test_g2_instructions.py
new file mode 100644
--- /dev/null
+++ b/tool/checks/tests/test_g2_instructions.py
@@ -0,0 +1,90 @@
+# G2's row for the model's instructions (head's message 35): the folder
+# holds only the empty placeholder, or exactly what FINGERPRINTS.txt lists,
+# under a DRAFT or APPROVED line. Placeholder text only, never a prompt.
+import hashlib
+import unittest
+
+from helpers import GuardTest
+import g2_copies
+
+SOURCES = 'docs/source/SOURCES'
+DIR = 'server/instructions/'
+PRINTS = DIR + 'FINGERPRINTS.txt'
+HEAD = ('# The model\'s instructions, as the owner\'s intake copied them'
+        ' (tool/import_instructions.sh).\n')
+DRAFT = '# DRAFT: Draft 2 (not approved).' + ' Never edited by hand.\n'
+ZIP = 'zip ' + 'a' * 64 + '\n'
+
+
+def sha(data):
+    return hashlib.sha256(data.encode('utf-8')).hexdigest()
+
+
+def tree(files=None, status=DRAFT, extra=''):
+    files = {'A.md': 'placeholder A\n', 'settings.md': 'placeholder table\n'} if files is None else files
+    lines = ''.join('%s  %s\n' % (sha(b), n) for n, b in sorted(files.items()))
+    out = {SOURCES: '# empty\n', PRINTS: HEAD + status + ZIP + lines + extra
+           + 'document %s  Doc one.md\n' % ('b' * 64)}
+    out.update({DIR + n: b for n, b in files.items()})
+    return out
+
+
+class G2Instructions(GuardTest):
+    guard = g2_copies
+
+    def test_placeholder_alone_passes(self):
+        self.passed({SOURCES: '# empty\n', DIR + 'AWAITING-INSTRUCTIONS.md': ''})
+
+    def test_placeholder_not_empty_refused(self):
+        self.refused({SOURCES: '# empty\n', DIR + 'AWAITING-INSTRUCTIONS.md': 'x\n'},
+                     'placeholder-not-empty')
+
+    def test_unfingerprinted_file_refused(self):
+        self.refused({SOURCES: '# empty\n', DIR + 'A.md': 'placeholder A\n'},
+                     'instructions-unfingerprinted')
+
+    def test_listed_draft_passes(self):
+        self.passed(tree())
+
+    def test_approved_line_passes(self):
+        self.passed(tree(status='# APPROVED: C1-I (filed). Never edited by hand.\n'))
+
+    def test_status_line_required(self):
+        self.refused(tree(status='# something else\n'), 'instructions-fingerprints-malformed')
+
+    def test_zip_line_required(self):
+        t = tree()
+        t[PRINTS] = t[PRINTS].replace(ZIP, '')
+        self.refused(t, 'instructions-fingerprints-malformed')
+
+    def test_bad_line_refused(self):
+        self.refused(tree(extra='nonsense\n'), 'instructions-fingerprints-malformed')
+
+    def test_changed_file_refused(self):
+        t = tree()
+        t[DIR + 'A.md'] = 'changed\n'
+        self.refused(t, 'instruction-hash-mismatch')
+
+    def test_unlisted_file_refused(self):
+        t = tree()
+        t[DIR + 'B.md'] = 'placeholder B\n'
+        self.refused(t, 'instruction-unlisted')
+
+    def test_listed_missing_refused(self):
+        t = tree()
+        del t[DIR + 'A.md']
+        self.refused(t, 'instruction-missing')
+
+    def test_placeholder_beside_instructions_refused(self):
+        t = tree()
+        t[DIR + 'AWAITING-INSTRUCTIONS.md'] = ''
+        self.refused(t, 'placeholder-with-instructions')
+
+    def test_lens_folder_is_not_this_row(self):
+        t = tree()
+        t[DIR + 'lenses/a.md'] = '## 3. Account\n'
+        self.passed(t)
+
+
+if __name__ == '__main__':
+    unittest.main()
diff --git a/tool/checks/tests/test_g4.py b/tool/checks/tests/test_g4.py
--- a/tool/checks/tests/test_g4.py
+++ b/tool/checks/tests/test_g4.py
@@ -33,6 +33,11 @@ class G4(GuardTest):
         # D32 Q18: G1 proves these are the generator's output.
         self.passed({'app/ios/Flutter/words.g.xcconfig': 'WORDS_MIC_USAGE = %s\n' % sentence(15)})
 
+    # Head's message 35: the instructions folder, whatever its files' kind.
+    def test_instructions_folder_exempt(self):
+        self.passed({'server/instructions/settings.json': '{"a": "%s"}\n' % sentence(30)})
+        self.refused({'server/settings.json': '{"a": "%s"}\n' % sentence(12)}, 'long-literal')
+
     def test_hand_written_xcconfig_refused(self):
         self.refused({'app/ios/Flutter/founder.xcconfig': 'X = %s\n' % sentence(12)},
                      'long-literal')
diff --git a/tool/checks/tests/test_instructions_import.py b/tool/checks/tests/test_instructions_import.py
new file mode 100644
--- /dev/null
+++ b/tool/checks/tests/test_instructions_import.py
@@ -0,0 +1,282 @@
+# The intake of the model's instructions (head's message 35), end to end,
+# in a throwaway app repository in $TMPDIR holding a copy of tool/checks.
+# Every zip is built here from invented placeholder text: never a prompt,
+# never a night. Nothing real is read.
+import hashlib
+import io
+import os
+import shutil
+import subprocess
+import sys
+import tempfile
+import unittest
+import zipfile
+
+from helpers import CHECKS
+
+ENV = dict(os.environ, GIT_CONFIG_GLOBAL=os.devnull, GIT_CONFIG_NOSYSTEM='1',
+           GIT_AUTHOR_NAME='t', GIT_AUTHOR_EMAIL='t@x.example',
+           GIT_COMMITTER_NAME='t', GIT_COMMITTER_EMAIL='t@x.example')
+WRAPPER = os.path.join(os.path.dirname(CHECKS), 'import_instructions.sh')
+FOLDER = os.path.join('server', 'instructions')
+PLACEHOLDER = 'AWAITING-INSTRUCTIONS.md'
+SETTINGS = 'Settings table.md'
+LABEL = 'Model Work Draft 2'
+DOCS = ('Doc one.md', 'Doc two.md', 'Doc three.md', 'Doc four.md')
+
+
+def digest(data):
+    return hashlib.sha256(data).hexdigest()
+
+
+def body(name):
+    return ('placeholder ' + name + '\n').encode('utf-8')
+
+
+def members(top='draft-2/'):
+    out = {top + n: body(n) for n in ('A.md', 'A-check.md', 'B.md')}
+    out[top + SETTINGS] = body('settings')
+    out.update({top + d: body(d) for d in DOCS})
+    return out
+
+
+def make_zip(files, folder='draft-2/', links=()):
+    buf = io.BytesIO()
+    with zipfile.ZipFile(buf, 'w') as z:
+        if folder:
+            z.writestr(folder, b'')
+        for name, data in files.items():
+            z.writestr(name, data)
+        for name in links:
+            info = zipfile.ZipInfo(name)
+            info.external_attr = 0o120777 << 16
+            z.writestr(info, b'A.md')
+    return buf.getvalue()
+
+
+class Intake(unittest.TestCase):
+    def setUp(self):
+        self.tmp = tempfile.mkdtemp(prefix='intake-')
+        self.app = os.path.join(self.tmp, 'app')
+        subprocess.run(['git', 'init', '-q', '-b', 'work', self.app], check=True, env=ENV)
+        checks = os.path.join(self.app, 'tool', 'checks')
+        shutil.copytree(CHECKS, checks, ignore=shutil.ignore_patterns('__pycache__', 'tests'))
+        if os.path.exists(WRAPPER):  # not in the mutation checks' copy
+            shutil.copy2(WRAPPER, os.path.join(self.app, 'tool', 'import_instructions.sh'))
+        os.makedirs(os.path.join(self.app, FOLDER))
+        open(os.path.join(self.app, FOLDER, PLACEHOLDER), 'wb').close()
+        self.zip = os.path.join(self.tmp, 'draft.zip')
+
+    def tearDown(self):
+        shutil.rmtree(self.tmp)
+
+    def put_zip(self, data):
+        with open(self.zip, 'wb') as f:
+            f.write(data)
+        return digest(data)
+
+    def run_intake(self, *args):
+        script = os.path.join(self.app, 'tool', 'checks', 'instructions_import.py')
+        r = subprocess.run([sys.executable, '-I', '-B', script] + list(args),
+                           capture_output=True, env=ENV)
+        return r.returncode, r.stdout.decode()
+
+    def intake(self, sha, label=LABEL, settings=SETTINGS):
+        return self.run_intake('--zip', self.zip, '--sha', sha, '--label', label,
+                               '--settings', settings)
+
+    def folder(self):
+        return sorted(os.listdir(os.path.join(self.app, FOLDER)))
+
+    def read(self, name):
+        with open(os.path.join(self.app, FOLDER, name), 'rb') as f:
+            return f.read()
+
+    def refused(self, code, data=None, **kw):
+        sha = self.put_zip(make_zip(members()) if data is None else data)
+        rc, out = self.intake(kw.pop('sha', sha), **kw)
+        self.assertEqual(rc, 1, out)
+        self.assertEqual(out, 'instructions: refused ' + code + '\n')
+        self.assertEqual(self.folder(), [PLACEHOLDER])
+
+    def test_clean_intake_copies_and_records(self):
+        data = make_zip(members())
+        rc, out = self.intake(self.put_zip(data))
+        self.assertEqual(rc, 0, out)
+        self.assertEqual(out, 'instructions: copied 4 files, recorded 4 documents\n'
+                              'instructions: review git status, then commit\n')
+        self.assertEqual(self.folder(), ['A-check.md', 'A.md', 'B.md', 'FINGERPRINTS.txt',
+                                         'settings.md'])
+        self.assertEqual(self.read('A.md'), body('A.md'))
+        self.assertEqual(self.read('settings.md'), body('settings'))
+        lines = self.read('FINGERPRINTS.txt').decode('utf-8').split('\n')
+        self.assertTrue(lines[0].startswith('# The model'))
+        self.assertEqual(lines[1], '# DRAFT: ' + LABEL
+                         + ' (not approved; the approved filing replaces it). Never edited by hand.')
+        self.assertEqual(lines[2], 'zip ' + digest(data))
+        files = ['%s  %s' % (digest(body(n)), n) for n in ('A-check.md', 'A.md', 'B.md')]
+        files.append('%s  settings.md' % digest(body('settings')))
+        docs = ['document %s  %s' % (digest(body(d)), d) for d in sorted(DOCS)]
+        self.assertEqual(lines[3:], files + docs + [''])
+
+    def test_the_guards_accept_what_it_writes(self):
+        self.intake(self.put_zip(make_zip(members())))
+        sys.path.insert(0, CHECKS)
+        import guardlib
+        import g0_kinds
+        import g2_copies
+        src = guardlib.Source(self.app, 'walk')
+        self.assertEqual(g2_copies.instruction_findings(src), [])
+        self.assertEqual([f for f in g0_kinds.check(src)[0] if f.path.startswith('server/')], [])
+
+    def test_members_at_the_top_pass(self):
+        rc, out = self.intake(self.put_zip(make_zip(members(top=''), folder=None)))
+        self.assertEqual(rc, 0, out)
+        self.assertIn('FINGERPRINTS.txt', self.folder())
+
+    def test_wrapper_runs_it(self):
+        sha = self.put_zip(make_zip(members()))
+        r = subprocess.run(['sh', os.path.join(self.app, 'tool', 'import_instructions.sh'),
+                            self.zip, sha, LABEL, SETTINGS], capture_output=True, env=ENV)
+        self.assertEqual(r.returncode, 0, r.stdout)
+        self.assertNotIn(PLACEHOLDER, self.folder())
+
+    def test_the_folder_becomes_exactly_the_zip(self):
+        with open(os.path.join(self.app, FOLDER, 'C.md'), 'wb') as f:
+            f.write(b'old\n')
+        os.makedirs(os.path.join(self.app, FOLDER, 'lenses'))
+        self.intake(self.put_zip(make_zip(members())))
+        self.assertNotIn('C.md', self.folder())
+        self.assertNotIn(PLACEHOLDER, self.folder())
+        self.assertIn('lenses', self.folder())
+
+    def test_never_prints_a_member(self):
+        rc, out = self.intake(self.put_zip(make_zip(members())))
+        self.assertNotIn('placeholder', out)
+        self.assertNotIn('Doc one', out)
+
+    def test_on_main_refused(self):
+        subprocess.run(['git', '-C', self.app, 'checkout', '-q', '-b', 'main'], check=True, env=ENV)
+        self.refused('on-main')
+
+    def test_bad_hash_refused(self):
+        self.refused('bad-hash', sha='ABC')
+
+    def test_hash_mismatch_refused(self):
+        self.refused('hash-mismatch', sha='0' * 64)
+
+    def test_bad_label_refused(self):
+        self.refused('bad-label', label=' x')
+        self.refused('bad-label', label='a\nb')
+
+    def test_bad_settings_name_refused(self):
+        self.refused('bad-settings-name', settings='a/b.md')
+        self.refused('bad-settings-name', settings='table.csv')
+
+    def test_no_zip_refused(self):
+        rc, out = self.intake('0' * 64)
+        self.assertEqual((rc, out), (1, 'instructions: refused no-zip\n'))
+
+    def test_not_a_zip_refused(self):
+        self.refused('not-a-zip', b'not a zip at all')
+
+    def test_member_paths_refused(self):
+        for name in ('/abs.md', 'draft-2/../A.md', 'draft-2\\A.md', 'draft-2//A.md'):
+            files = members()
+            files[name] = b'x\n'
+            self.refused('bad-member-path', make_zip(files))
+
+    def test_symlink_refused(self):
+        self.refused('symlink', make_zip(members(), links=('draft-2/C.md',)))
+
+    def test_nesting_refused(self):
+        files = members()
+        files['draft-2/deeper/C.md'] = b'x\n'
+        self.refused('nested', make_zip(files))
+        self.refused('nested', make_zip(members(top='outer/draft-2/'), folder=None))
+        files = members()
+        files['other/C.md'] = b'x\n'
+        self.refused('nested', make_zip(files))
+        files = members()
+        files['C.md'] = b'x\n'
+        self.refused('nested', make_zip(files))
+
+    def test_finder_extras_skipped(self):
+        files = members()
+        files['__MACOSX/'] = b''
+        files['__MACOSX/draft-2/._A.md'] = b'\0\xff'
+        files['draft-2/.DS_Store'] = b'\0\xff'
+        files['.DS_Store'] = b'\0\xff'
+        rc, out = self.intake(self.put_zip(make_zip(files)))
+        self.assertEqual(rc, 0, out)
+        kept = {n: self.read(n) for n in self.folder()}
+        shutil.rmtree(os.path.join(self.app, FOLDER))
+        os.makedirs(os.path.join(self.app, FOLDER))
+        self.intake(self.put_zip(make_zip(members())))
+        plain = {n: self.read(n) for n in self.folder()}
+        self.assertEqual(sorted(kept), sorted(plain))
+        tail = lambda b: b.split(b'\n')[3:]  # noqa: E731
+        self.assertEqual(tail(kept.pop('FINGERPRINTS.txt')), tail(plain.pop('FINGERPRINTS.txt')))
+        self.assertEqual(kept, plain)
+
+    def test_finder_lookalikes_refused(self):
+        files = members()
+        files['draft-2/__MACOSX/A.md'] = b'x\n'
+        self.refused('nested', make_zip(files))
+        files = members()
+        files['__MACOSXY/A.md'] = b'x\n'
+        self.refused('nested', make_zip(files))
+        files = members()
+        files['draft-2/x.DS_Store'] = b'x\n'
+        self.refused('unexpected-member', make_zip(files))
+
+    def test_duplicate_refused(self):
+        buf = io.BytesIO()
+        with zipfile.ZipFile(buf, 'w') as z:
+            for name, data in members().items():
+                z.writestr(name, data)
+            z.writestr('draft-2/A.md', b'again\n')
+        self.refused('duplicate-member', buf.getvalue())
+
+    def test_not_text_refused(self):
+        for data in (b'a\0b\n', b'\xff\xfe\n'):
+            files = members()
+            files['draft-2/B.md'] = data
+            self.refused('not-text', make_zip(files))
+
+    def test_unexpected_members_refused(self):
+        for name in ('draft-2/notes.txt', 'draft-2/x.DS_Store', 'draft-2/a.md.docx', 'draft-2/A.txt'):
+            files = members()
+            files[name] = b'x\n'
+            self.refused('unexpected-member', make_zip(files))
+
+    def test_no_instructions_refused(self):
+        files = {k: v for k, v in members().items() if not k.endswith(('A.md', 'A-check.md', 'B.md'))}
+        self.refused('no-instructions', make_zip(files))
+
+    def test_documents_not_four_refused(self):
+        files = members()
+        del files['draft-2/Doc four.md']
+        self.refused('documents-not-four', make_zip(files))
+        files = members()
+        files['draft-2/Doc five.md'] = b'x\n'
+        self.refused('documents-not-four', make_zip(files))
+        files = members()
+        files['draft-2/AB.md'] = b'x\n'  # not a step letter: a document
+        self.refused('documents-not-four', make_zip(files))
+
+    def test_no_settings_refused(self):
+        self.refused('no-settings', settings='Other table.md')
+
+    def test_too_large_refused(self):
+        files = members()
+        files['draft-2/B.md'] = b'a' * (1024 * 1024 + 1)
+        self.refused('too-large', make_zip(files))
+
+    def test_usage_refused(self):
+        rc, out = self.run_intake('--zip', self.zip)
+        self.assertEqual((rc, out), (1, 'instructions: refused usage\n'))
+
+
+if __name__ == '__main__':
+    unittest.main()
diff --git a/tool/import_instructions.sh b/tool/import_instructions.sh
new file mode 100755
--- /dev/null
+++ b/tool/import_instructions.sh
@@ -0,0 +1,8 @@
+#!/bin/sh
+# The owner's intake of the model's instructions (head's message 35). Usage:
+#   tool/import_instructions.sh <zip> <sha256 of the zip> "<label>" "<settings table name>"
+# Only the owner runs it: Claude Code never reads the zip (R6; R7).
+set -eu
+top=$(cd "$(dirname "$0")/.." && pwd)
+[ $# -eq 4 ] || { echo "instructions: refused usage"; exit 1; }
+exec python3 -I -B "$top/tool/checks/instructions_import.py" --zip "$1" --sha "$2" --label "$3" --settings "$4"
~~~~

**Checks.**
- `python3 -I -B tool/checks/tests/run_tests.py`: `Ran 336 tests`, `OK` (289 before; 47 new; computed, since the proof copy has no `.git`). In a copy with no
  `.git`, `test_check_all` cannot set up: 334 run, 1 error, as before.
- Rows: `python3 -I -B tool/checks/tests/mutations.py g2_copies.py g0_kinds.py g4_invented.py g10_lenses.py
  guards.py instructions_import.py` prints `mutations: 67 run, all caught`.
- `python3 -I -B tool/checks/guards.py` prints `guards (tracked): all passed`, with `G10 lens sections: ok`.
- The hook prints `guards (staged): all passed`.

**Commit:**

```
Checks: the owner's intake of the model's instructions, G2's row for them, G10 the lens guard (head's message 35)

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
```

### Task 2 · Server: the steps by letter, the two setups, the models switched off, the draft mark (head's message 35 b, c; D164 item 3)

Changed: `server/src/models.ts`, `steps.ts` (new), `instructions.ts`, `handler.ts`, `safe-log.ts`; tests
`models.test.ts`, `steps.test.ts` (new), `instructions.test.ts`, `handler.test.ts`, `safe-log.test.ts`,
`dist.test.ts`; `tool/server_mutations.py` (S158, S160, S163, S202 follow the moved lines; S208 to S222 new).

In plain words:
- The one interface gains the mirror as its first step: `STEPS` is `mirror`, `opening`, `readings`, `checks`,
  `scenery`, `recurrence`. A call's log line names its step by its place in that list, so the readings' `modelUsage`
  now starts `2` and the painting's `4` (was `1` and `3`).
- **The steps by letter** (message 35 b): `steps.ts` holds `LETTERS`, one table from Draft 2's step letter to a step
  of the interface. It is empty until the intake (Task 12), so until then no step is given any instruction file (the
  folder holds none anyway). `instructionsFor(step, all)` gives a step only its own letter's file (`A.md`), and with
  `'check'` its check model's (`A-check.md`), in name order; `settings.md`, the fingerprints and any unmapped letter are
  never handed to a model. The readings now take `instructionsFor('readings', …)`, not the whole folder.
- **The two setups** (message 35 b): `SETUPS.A` and `SETUPS.B`, each naming every step's model; `ACTIVE = 'A'` names the
  one in force and `SETUP = SETUPS[ACTIVE]`. Both hold the stand-ins until Draft 2's settings table fills them at the
  intake (Task 12). `ModelChoice` keeps `model` and `reasoningCap` only: no column is added until the table says what
  its columns are (Part 4).
- **Switched off** (D164 item 3, one setting): `MODELS_LIVE = false`. While false, every call goes to its step's
  stand-in (`STAND_INS`), whatever the setup names; true only when the Bedrock caller exists (part three). A model with
  no caller fails its call (Task 3 makes the callers a partial table).
- **The draft mark** (message 35 c): `instructionsStatus(dir)` reads the intake's `FINGERPRINTS.txt` (Task 1): no file
  is `awaiting`; a second line starting `# APPROVED: ` is `approved`; anything else, a `# DRAFT:` line included, is
  `draft`, so only the approved filing's own mark reads as approved. The handler logs it once, the first time a cold
  start reads the instructions: `instructionsStatus 0|1|2`, a number only (R3).

**The block:**

~~~~diff
diff --git a/server/src/handler.ts b/server/src/handler.ts
--- a/server/src/handler.ts
+++ b/server/src/handler.ts
@@ -3,26 +3,39 @@
 // (door.ts), wired to Parameter Store, to Soniox, to the feedback bucket,
 // to the models through their one interface (models.ts): each step's model
 // from SETUP, its caller from [callers] (the stand-ins' until Claude's
-// come), handed the instructions read once from the folder beside the code;
+// come; all switched off until the models are live), handed the
+// instructions read once from the folder beside the code, each step only
+// its own letter's (steps.ts), the status logged once;
 // and to Black Forest Labs for the painting ([send], [clock]). What it
 // decides is in door.ts, feedback.ts, reading.ts, painting.ts and models.ts.
 import { makeDoor } from './door.ts';
 import { FEEDBACK_BUCKET_VARIABLE } from './feedback.ts';
 import { makeFeedbackStore, putToS3, type Put } from './feedback-store.ts';
-import { type Instruction, INSTRUCTIONS, readInstructions } from './instructions.ts';
+import {
+  type Instruction,
+  INSTRUCTIONS,
+  INSTRUCTIONS_STATUSES,
+  type InstructionsStatus,
+  instructionsStatus,
+  readInstructions,
+} from './instructions.ts';
 import { readParameter } from './parameters.ts';
 import {
   type Caller,
   callModel,
   type ModelName,
+  MODELS_LIVE,
   PROMPT_CACHING,
   SETUP,
+  type Step,
   standInCaller,
   standInSceneryCaller,
 } from './models.ts';
 import { type BflSend, type Clock, fetchSend, paint, paintNight, realClock } from './painting.ts';
 import { type Ask, readNight } from './reading.ts';
+import { safeLog } from './safe-log.ts';
 import { requestTemporaryKey } from './soniox.ts';
+import { LETTERS, instructionsFor } from './steps.ts';
 
 /** The door, wired: [env] names the feedback bucket, [put] sends to it. */
 export function wire(
@@ -33,14 +46,24 @@ export function wire(
   instructions: () => readonly Instruction[] = () => readInstructions(INSTRUCTIONS),
   send: BflSend = fetchSend,
   clock: Clock = realClock,
+  letters: Readonly<Partial<Record<string, Step>>> = LETTERS,
+  status: () => InstructionsStatus = () => instructionsStatus(INSTRUCTIONS),
 ) {
   let held: readonly Instruction[] | undefined;
-  const ask: Ask = (step, prompt) => callModel(step, prompt, { setup: SETUP, callers, caching: PROMPT_CACHING });
+  const all = (): readonly Instruction[] => {
+    if (held === undefined) {
+      held = instructions();
+      safeLog('instructionsStatus', [INSTRUCTIONS_STATUSES.indexOf(status())]);
+    }
+    return held;
+  };
+  const ask: Ask = (step, prompt) =>
+    callModel(step, prompt, { setup: SETUP, callers, caching: PROMPT_CACHING, live: MODELS_LIVE });
   return makeDoor({
     readParameter: read,
     temporaryKey: (projectKey) => requestTemporaryKey(projectKey),
     keepFeedback: makeFeedbackStore(env[FEEDBACK_BUCKET_VARIABLE] ?? '', put),
-    readNight: (request) => readNight((held ??= instructions()), request, ask),
+    readNight: (request) => readNight(instructionsFor('readings', all(), letters), request, ask),
     paintNight: (bflKey) => paintNight(ask, (scene) => paint(send, bflKey, clock, scene)),
     now: () => new Date(),
   });
diff --git a/server/src/instructions.ts b/server/src/instructions.ts
--- a/server/src/instructions.ts
+++ b/server/src/instructions.ts
@@ -3,7 +3,10 @@
 // the owner's import copies into server/instructions/, which the build
 // copies into the Lambda's code folder beside the compiled code. Until then
 // the folder holds only the placeholder, empty, which is not an instruction.
-import { readdirSync, readFileSync } from 'node:fs';
+// The intake (tool/import_instructions.sh, head's message 35) writes the
+// fingerprints beside them; its second line marks them a draft until the
+// approved filing replaces it.
+import { existsSync, readdirSync, readFileSync } from 'node:fs';
 
 /** The empty file that keeps the folder until the instructions come. */
 export const PLACEHOLDER = 'AWAITING-INSTRUCTIONS.md';
@@ -11,6 +14,21 @@ export const PLACEHOLDER = 'AWAITING-INSTRUCTIONS.md';
 /** The folder beside the compiled code (dist/src/instructions). */
 export const INSTRUCTIONS = new URL('instructions/', import.meta.url);
 
+/** The intake's record of what it copied, never an instruction. */
+export const FINGERPRINTS = 'FINGERPRINTS.txt';
+
+/** Where the instructions stand: none yet, a draft, or the approved filing. */
+export const INSTRUCTIONS_STATUSES = ['awaiting', 'draft', 'approved'] as const;
+export type InstructionsStatus = (typeof INSTRUCTIONS_STATUSES)[number];
+
+/** [dir]'s status: awaiting with no fingerprints; approved only when their second line says so. */
+export function instructionsStatus(dir: URL): InstructionsStatus {
+  const file = new URL(FINGERPRINTS, dir);
+  if (!existsSync(file)) return 'awaiting';
+  const second = readFileSync(file, 'utf8').split('\n')[1] ?? '';
+  return second.startsWith('# APPROVED: ') ? 'approved' : 'draft';
+}
+
 export interface Instruction {
   readonly name: string;
   readonly text: string;
diff --git a/server/src/models.ts b/server/src/models.ts
--- a/server/src/models.ts
+++ b/server/src/models.ts
@@ -5,11 +5,15 @@
 // cost are counted and logged as numbers only, never a word (R3). A prompt is
 // fixed text first (the instructions) and the dreamer's words last, so only
 // fixed text could ever be cached; prompt caching stays off until AWS's own
-// pages say it fits retention mode none (C3-T 2d).
+// pages say it fits retention mode none (C3-T 2d). Two setups, A and B,
+// each naming every step's model (head's message 35: Draft 2's settings
+// table, filled at the intake); one names the setup in force. The models
+// stay switched off (D164 item 3, one setting) until AWS grants access and
+// their caller exists: while off, every step calls its stand-in.
 import { safeLog } from './safe-log.ts';
 
-/** The steps that call a model. Only the readings' is built. */
-export const STEPS = ['opening', 'readings', 'checks', 'scenery', 'recurrence'] as const;
+/** The steps that call a model: the mirror, the opening, the readings, the checks, the scenery, recurrence. */
+export const STEPS = ['mirror', 'opening', 'readings', 'checks', 'scenery', 'recurrence'] as const;
 export type Step = (typeof STEPS)[number];
 
 /** The models with a caller: the stand-ins'. Claude's are added with their caller. */
@@ -24,15 +28,31 @@ export interface ModelChoice {
 
 export type Setup = Readonly<Record<Step, ModelChoice>>;
 
-/** The one setting: the model for each step. */
-export const SETUP: Setup = Object.freeze({
-  opening: { model: 'stand-in' },
-  readings: { model: 'stand-in' },
-  checks: { model: 'stand-in' },
-  scenery: { model: 'stand-in-scenery' },
-  recurrence: { model: 'stand-in' },
+/** Each step's stand-in: what every step calls while the models are off. */
+export const STAND_INS: Readonly<Record<Step, ModelName>> = Object.freeze({
+  mirror: 'stand-in',
+  opening: 'stand-in',
+  readings: 'stand-in',
+  checks: 'stand-in',
+  scenery: 'stand-in-scenery',
+  recurrence: 'stand-in',
 });
 
+const standIns = (): Setup =>
+  Object.freeze(Object.fromEntries(STEPS.map((step) => [step, Object.freeze({ model: STAND_INS[step] })])) as Setup);
+
+/** The two setups of Draft 2's settings table (head's message 35); the stand-ins until the intake fills them. */
+export const SETUPS: Readonly<Record<'A' | 'B', Setup>> = Object.freeze({ A: standIns(), B: standIns() });
+
+/** The setup in force. */
+export const ACTIVE: 'A' | 'B' = 'A';
+
+/** The one setting: the model for each step. */
+export const SETUP: Setup = SETUPS[ACTIVE];
+
+/** Off until AWS grants access and the models' caller exists (D164 item 3). */
+export const MODELS_LIVE = false;
+
 /** Off until AWS's pages confirm caching fits retention mode none. */
 export const PROMPT_CACHING = false;
 
@@ -86,11 +106,13 @@ export interface CallDeps {
   readonly setup: Setup;
   readonly callers: Readonly<Record<ModelName, Caller>>;
   readonly caching: boolean;
+  /** Whether the setup's models are called; else each step's stand-in. */
+  readonly live: boolean;
 }
 
 /** Asks [step]'s model; logs the call's counts and cost, numbers only. */
 export async function callModel(step: Step, prompt: Prompt, deps: CallDeps): Promise<{ text: string; call: Call }> {
-  const choice = deps.setup[step];
+  const choice: ModelChoice = deps.live ? deps.setup[step] : { model: STAND_INS[step] };
   const answer = await deps.callers[choice.model](choice, prompt, deps.caching);
   const { input, output, cacheRead, cacheWrite } = answer.usage;
   const cost = costOf(PRICES[choice.model], answer.usage);
diff --git a/server/src/safe-log.ts b/server/src/safe-log.ts
--- a/server/src/safe-log.ts
+++ b/server/src/safe-log.ts
@@ -32,6 +32,10 @@ export const LOG_EVENTS = [
   'paintingGiven',
   'paintingRefused',
   'paintingFailed',
+  // The instructions' status, once a cold start reads them (head's message
+  // 35 c): its place in INSTRUCTIONS_STATUSES (0 awaiting, 1 draft, 2
+  // approved).
+  'instructionsStatus',
 ] as const;
 export type LogEvent = (typeof LOG_EVENTS)[number];
 
diff --git a/server/src/steps.ts b/server/src/steps.ts
new file mode 100644
--- /dev/null
+++ b/server/src/steps.ts
@@ -0,0 +1,27 @@
+// The steps by letter (head's message 35 b): Draft 2 names each instruction
+// file by its step's letter (`A.md`), its check model's as the letter with
+// "-check" (`A-check.md`). One table maps each letter to a step of the one
+// interface (models.ts); it is empty until the intake (the plan's Task 12),
+// so until then no step is given any instruction.
+import type { Instruction } from './instructions.ts';
+import type { Step } from './models.ts';
+
+/** Each letter's step, filled at the intake from Draft 2's letters. */
+export const LETTERS: Readonly<Partial<Record<string, Step>>> = Object.freeze({});
+
+const NAME = /^([A-Z])(-check)?\.md$/;
+
+/** [step]'s files (or its check model's), from [all], in name order. */
+export function instructionsFor(
+  step: Step,
+  all: readonly Instruction[],
+  letters: Readonly<Partial<Record<string, Step>>> = LETTERS,
+  kind: 'step' | 'check' = 'step',
+): Instruction[] {
+  return all
+    .filter((i) => {
+      const m = NAME.exec(i.name);
+      return m !== null && letters[m[1] ?? ''] === step && (m[2] !== undefined) === (kind === 'check');
+    })
+    .sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
+}
diff --git a/server/test/dist.test.ts b/server/test/dist.test.ts
--- a/server/test/dist.test.ts
+++ b/server/test/dist.test.ts
@@ -28,6 +28,7 @@ test('the compiled files, the marker and the instructions, nothing else', () =>
     'reading.js',
     'safe-log.js',
     'soniox.js',
+    'steps.js',
   ]);
 });
 
diff --git a/server/test/handler.test.ts b/server/test/handler.test.ts
--- a/server/test/handler.test.ts
+++ b/server/test/handler.test.ts
@@ -103,9 +103,21 @@ test("a reading goes to its step's model with the folder's instructions", async
     seen.push([choice, prompt, cache]);
     return { text: JSON.stringify({ readings: [{ lens: 1, text: '[x]' }] }), usage: { input: 3, output: 2, cacheRead: 0, cacheWrite: 0 } };
   };
-  const door = wire({}, async () => {}, async () => KEY, { 'stand-in': caller, 'stand-in-scenery': standInSceneryCaller }, () => [
-    { name: 'a.md', text: 'b' },
-  ]);
+  const door = wire(
+    {},
+    async () => {},
+    async () => KEY,
+    { 'stand-in': caller, 'stand-in-scenery': standInSceneryCaller },
+    () => [
+      { name: 'O.md', text: 'not the readings' },
+      { name: 'R.md', text: 'b' },
+      { name: 'R-check.md', text: 'the check' },
+    ],
+    undefined,
+    undefined,
+    { O: 'opening', R: 'readings' },
+    () => 'draft',
+  );
   const reply = await door({
     rawPath: '/reading',
     headers: { authorization: `Bearer ${KEY}` },
@@ -119,7 +131,7 @@ test("a reading goes to its step's model with the folder's instructions", async
   });
   const night = JSON.stringify({ lang: 'en', dreams: ['A red door.'], kept: [] });
   assert.deepEqual(seen, [[{ model: 'stand-in' }, { fixed: ['b'], words: night }, false]]);
-  assert.deepEqual(lines, ['modelUsage 1 0 3 2 0 0 0', 'readingGiven 1']);
+  assert.deepEqual(lines, ['instructionsStatus 1', 'modelUsage 2 0 3 2 0 0 0', 'readingGiven 1']);
 });
 
 test('the handler reads with the stand-in, and the instructions once', async () => {
@@ -138,6 +150,7 @@ test('the handler reads with the stand-in, and the instructions once', async ()
   const first = await send();
   await send();
   assert.equal(reads, 1);
+  assert.equal(lines.filter((l) => l.startsWith('instructionsStatus')).join(), 'instructionsStatus 0');
   assert.deepEqual(JSON.parse(first.body ?? '').readings, STAND_IN_READINGS);
   assert.equal(JSON.parse(STAND_IN_TEXT).readings.length, 3);
 });
@@ -171,5 +184,5 @@ test("a painting: the scenery stand-in's scene, BFL's key, the tagged JPEG", asy
   assert.deepEqual(read, ['/souldreams/beta-key', BFL_KEY_PARAMETER]);
   assert.equal(posted[0]?.prompt, promptOf(STAND_IN_SCENERY));
   assert.deepEqual(posted.map((p) => p.key), ['invented-bfl-key', 'invented-bfl-key', undefined]);
-  assert.deepEqual(lines, ['modelUsage 3 1 0 0 0 0 0', 'paintingGiven 14000']);
+  assert.deepEqual(lines, ['modelUsage 4 1 0 0 0 0 0', 'paintingGiven 14000']);
 });
diff --git a/server/test/instructions.test.ts b/server/test/instructions.test.ts
--- a/server/test/instructions.test.ts
+++ b/server/test/instructions.test.ts
@@ -6,7 +6,7 @@ import { tmpdir } from 'node:os';
 import { join } from 'node:path';
 import { pathToFileURL } from 'node:url';
 import { test } from 'node:test';
-import { PLACEHOLDER, readInstructions } from '../src/instructions.ts';
+import { FINGERPRINTS, INSTRUCTIONS_STATUSES, PLACEHOLDER, instructionsStatus, readInstructions } from '../src/instructions.ts';
 
 const folder = (files: Record<string, string>): URL => {
   const dir = mkdtempSync(join(tmpdir(), 'instructions-'));
@@ -35,3 +35,30 @@ test('every .md file but the placeholder, in name order, unchanged', () => {
 test('no folder: an error, never an empty set of instructions', () => {
   assert.throws(() => readInstructions(new URL('gone/', folder({ 'a.md': 'x' }))));
 });
+
+// The draft mark (head's message 35 c): the intake's fingerprints say
+// whether the instructions are a draft or the approved filing.
+test('no fingerprints: the instructions are awaited', () => {
+  assert.deepEqual(INSTRUCTIONS_STATUSES, ['awaiting', 'draft', 'approved']);
+  assert.equal(FINGERPRINTS, 'FINGERPRINTS.txt');
+  assert.equal(instructionsStatus(new URL('../instructions/', import.meta.url)), 'awaiting');
+  assert.equal(instructionsStatus(folder({ 'A.md': 'x' })), 'awaiting');
+});
+
+test("the fingerprints' second line marks a draft or the approved", () => {
+  const head = '# The instructions.\n';
+  assert.equal(instructionsStatus(folder({ [FINGERPRINTS]: `${head}# DRAFT: Draft 2\nzip 0\n` })), 'draft');
+  assert.equal(instructionsStatus(folder({ [FINGERPRINTS]: `${head}# APPROVED: C1-I\n` })), 'approved');
+});
+
+test('anything else in the fingerprints reads as a draft', () => {
+  for (const text of ['', '# One line only\n', '# x\n#  APPROVED: y\n', '# x\nAPPROVED\n']) {
+    assert.equal(instructionsStatus(folder({ [FINGERPRINTS]: text })), 'draft', text);
+  }
+});
+
+test('the fingerprints file is never an instruction', () => {
+  assert.deepEqual(readInstructions(folder({ [FINGERPRINTS]: '# x\n# DRAFT: y\n', 'A.md': 'a' })), [
+    { name: 'A.md', text: 'a' },
+  ]);
+});
diff --git a/server/test/models.test.ts b/server/test/models.test.ts
--- a/server/test/models.test.ts
+++ b/server/test/models.test.ts
@@ -5,11 +5,15 @@
 import assert from 'node:assert/strict';
 import { afterEach, beforeEach, test } from 'node:test';
 import {
+  ACTIVE,
   type Caller,
   MODELS,
+  MODELS_LIVE,
   PRICES,
   PROMPT_CACHING,
   SETUP,
+  SETUPS,
+  STAND_INS,
   STAND_IN_SCENERY,
   STAND_IN_TEXT,
   STEPS,
@@ -35,7 +39,7 @@ afterEach(() => {
 const prompt = { fixed: ['instructions'], words: '{"dreams":["a"]}' };
 
 test('the steps, and one setting naming each step its model', () => {
-  assert.deepEqual(STEPS, ['opening', 'readings', 'checks', 'scenery', 'recurrence']);
+  assert.deepEqual(STEPS, ['mirror', 'opening', 'readings', 'checks', 'scenery', 'recurrence']);
   assert.deepEqual(MODELS, ['stand-in', 'stand-in-scenery']);
   assert.deepEqual(Object.keys(SETUP), [...STEPS]);
   for (const step of STEPS) {
@@ -44,6 +48,36 @@ test('the steps, and one setting naming each step its model', () => {
   assert.ok(Object.isFrozen(SETUP));
 });
 
+test('setups A and B; A in force; both stand-ins for now', () => {
+  assert.deepEqual(Object.keys(SETUPS), ['A', 'B']);
+  assert.equal(ACTIVE, 'A');
+  assert.equal(SETUP, SETUPS.A);
+  assert.deepEqual(SETUPS.B, SETUPS.A);
+  assert.ok(Object.isFrozen(SETUPS) && Object.isFrozen(SETUPS.B));
+});
+
+test('the models are switched off: every step has its stand-in', () => {
+  assert.equal(MODELS_LIVE, false);
+  assert.deepEqual(Object.keys(STAND_INS), [...STEPS]);
+  for (const step of STEPS) assert.equal(STAND_INS[step], step === 'scenery' ? 'stand-in-scenery' : 'stand-in');
+  assert.ok(Object.isFrozen(STAND_INS));
+});
+
+test("while off, a call goes to its step's stand-in", async () => {
+  const seen: string[] = [];
+  const named = (name: string): Caller => async () => {
+    seen.push(name);
+    return { text: 'x', usage: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 } };
+  };
+  const callers = { 'stand-in': named('stand-in'), 'stand-in-scenery': named('scenery') };
+  const setup = { ...SETUP, readings: { model: 'stand-in-scenery' as const } };
+  const off = await callModel('readings', prompt, { setup, callers, caching: false, live: false });
+  const on = await callModel('readings', prompt, { setup, callers, caching: false, live: true });
+  assert.deepEqual(seen, ['stand-in', 'scenery']);
+  assert.equal(off.call.model, 'stand-in');
+  assert.equal(on.call.model, 'stand-in-scenery');
+});
+
 test('prompt caching is off until confirmed', () => {
   assert.equal(PROMPT_CACHING, false);
 });
@@ -55,7 +89,7 @@ test("a call goes to its step's model, prompt and caching switch", async () => {
     return { text: 'x', usage: { input: 10, output: 2, cacheRead: 3, cacheWrite: 4 } };
   };
   const setup = { ...SETUP, readings: { model: 'stand-in' as const, reasoningCap: 64 } };
-  const answer = await callModel('readings', prompt, { setup, callers: { 'stand-in': caller, 'stand-in-scenery': standInSceneryCaller }, caching: false });
+  const answer = await callModel('readings', prompt, { setup, callers: { 'stand-in': caller, 'stand-in-scenery': standInSceneryCaller }, caching: false, live: true });
   assert.deepEqual(seen, [[{ model: 'stand-in', reasoningCap: 64 }, prompt, false]]);
   assert.deepEqual(answer, {
     text: 'x',
@@ -65,8 +99,8 @@ test("a call goes to its step's model, prompt and caching switch", async () => {
 
 test('each call logs its step, model, tokens and cost, numbers only', async () => {
   const caller: Caller = async () => ({ text: 'never logged', usage: { input: 7, output: 5, cacheRead: 1, cacheWrite: 2 } });
-  await callModel('scenery', prompt, { setup: SETUP, callers: { 'stand-in': standInCaller, 'stand-in-scenery': caller }, caching: false });
-  assert.deepEqual(lines, ['modelUsage 3 1 7 5 1 2 0']);
+  await callModel('scenery', prompt, { setup: SETUP, callers: { 'stand-in': standInCaller, 'stand-in-scenery': caller }, caching: false, live: false });
+  assert.deepEqual(lines, ['modelUsage 4 1 7 5 1 2 0']);
 });
 
 test('the cost: each count at its price, in millionths', () => {
@@ -81,7 +115,7 @@ test("a model failing: the call fails, nothing logged", async () => {
     throw new Error('invented failure text');
   };
   await assert.rejects(
-    callModel('readings', prompt, { setup: SETUP, callers: { 'stand-in': caller, 'stand-in-scenery': caller }, caching: false }),
+    callModel('readings', prompt, { setup: SETUP, callers: { 'stand-in': caller, 'stand-in-scenery': caller }, caching: false, live: false }),
   );
   assert.deepEqual(lines, []);
 });
diff --git a/server/test/safe-log.test.ts b/server/test/safe-log.test.ts
--- a/server/test/safe-log.test.ts
+++ b/server/test/safe-log.test.ts
@@ -34,6 +34,7 @@ test('the events are these', () => {
     'paintingGiven',
     'paintingRefused',
     'paintingFailed',
+    'instructionsStatus',
   ]);
 });
 
diff --git a/server/test/steps.test.ts b/server/test/steps.test.ts
new file mode 100644
--- /dev/null
+++ b/server/test/steps.test.ts
@@ -0,0 +1,40 @@
+// The steps by letter (head's message 35 b): each instruction file is named
+// by its step's letter, its check model's as the letter with "-check"; one
+// table maps a letter to a step of the one interface (models.ts).
+import assert from 'node:assert/strict';
+import { test } from 'node:test';
+import { STEPS } from '../src/models.ts';
+import { LETTERS, instructionsFor } from '../src/steps.ts';
+
+const all = [
+  { name: 'A-check.md', text: 'a check' },
+  { name: 'A.md', text: 'a' },
+  { name: 'B.md', text: 'b' },
+  { name: 'Z.md', text: 'z' },
+  { name: 'settings.md', text: 's' },
+  { name: 'AB.md', text: 'ab' },
+];
+const letters = { A: 'mirror', B: 'opening' } as const;
+
+test('a step gets its own letter file, nothing else', () => {
+  assert.deepEqual(instructionsFor('mirror', all, letters), [{ name: 'A.md', text: 'a' }]);
+  assert.deepEqual(instructionsFor('opening', all, letters), [{ name: 'B.md', text: 'b' }]);
+  assert.deepEqual(instructionsFor('readings', all, letters), []);
+});
+
+test("a step's check model gets the letter's check file", () => {
+  assert.deepEqual(instructionsFor('mirror', all, letters, 'check'), [{ name: 'A-check.md', text: 'a check' }]);
+  assert.deepEqual(instructionsFor('opening', all, letters, 'check'), []);
+});
+
+test('two letters on one step: both, in name order', () => {
+  const two = { A: 'readings', B: 'readings' } as const;
+  assert.deepEqual(instructionsFor('readings', all, two).map((i) => i.name), ['A.md', 'B.md']);
+});
+
+test('the table is empty until the intake, and names only steps', () => {
+  assert.deepEqual(LETTERS, {});
+  assert.ok(Object.isFrozen(LETTERS));
+  for (const step of Object.values(LETTERS)) assert.ok((STEPS as readonly string[]).includes(step as string));
+  assert.deepEqual(instructionsFor('readings', all), []);
+});
diff --git a/tool/server_mutations.py b/tool/server_mutations.py
--- a/tool/server_mutations.py
+++ b/tool/server_mutations.py
@@ -1,4 +1,4 @@
-# The server's mutation checks (D43 Q3; S17 to S30, D71; S31 to S85, D135, D138, D139, D141, D144; S86 to S109, D147; S110 to S138, D152; S139 to S161, head's message 33; S162 to S178, head's message 34; S179 and S180, the review, D91; S181 to S206, D162), run by hand from the repository
+# The server's mutation checks (D43 Q3; S17 to S30, D71; S31 to S85, D135, D138, D139, D141, D144; S86 to S109, D147; S110 to S138, D152; S139 to S161, head's message 33; S162 to S178, head's message 34; S179 and S180, the review, D91; S181 to S206, D162; S207, the review, D91; S208 to S222, head's message 35), run by hand from the repository
 # root: python3 -I -B tool/server_mutations.py
 # First the unbroken server, copied, must pass its type check and tests.
 # Then each row breaks one thing in a copy of server/ in the temporary
@@ -455,14 +455,14 @@ ROWS = [
     ('S157', 'src/door.ts', 'body: JSON.stringify({ readings: read.readings, usage: read.usage }),',
      'body: JSON.stringify({ readings: read.readings }),',
      'test', 'a reading: 200, the readings, the night as sent, its count'),
-    ('S158', 'src/handler.ts', '(held ??= instructions())',
-     '(held ?? instructions())',
+    ('S158', 'src/handler.ts', 'if (held === undefined) {',
+     'if (held !== null) {',
      'test', 'the handler reads with the stand-in, and the instructions once'),
     ('S159', 'src/door.ts', 'readings: read.readings, usage',
      'readings: read.readings.slice(1), usage',
      'test', 'a reading: 200, the readings, the night as sent, its count'),
-    ('S160', 'src/handler.ts', 'readNight((held ??= instructions()), request,',
-     'readNight((held ??= instructions()).slice(1), request,',
+    ('S160', 'src/handler.ts', "instructionsFor('readings', all(), letters)",
+     "instructionsFor('readings', all(), letters).concat(all().slice(0, 1))",
      'test', "a reading goes to its step's model with the folder's instructions"),
     ('S161', 'infra/dist.ts', "  cpSync(new URL('../instructions/', import.meta.url), new URL('instructions/', CODE), { recursive: true });\n",
      '',
@@ -471,8 +471,8 @@ ROWS = [
     ('S162', 'src/models.ts', '(choice, prompt, deps.caching)',
      '(choice, prompt, true)',
      'test', "a call goes to its step's model, prompt and caching switch"),
-    ('S163', 'src/models.ts', 'const choice = deps.setup[step];',
-     'const choice = deps.setup.opening;',
+    ('S163', 'src/models.ts', 'deps.live ? deps.setup[step]',
+     'deps.live ? deps.setup.opening',
      'test', "a call goes to its step's model, prompt and caching switch"),
     ('S164', 'src/models.ts', '[STEPS.indexOf(step), MODELS',
      '[0, MODELS',
@@ -576,7 +576,7 @@ ROWS = [
      'test', 'a painting: 200, the JPEG as base64, its cost, nothing sent'),
     ('S201', 'src/handler.ts', 'paint(send, bflKey, clock, scene)', 'paint(send, bflKey.slice(1), clock, scene)',
      'test', "a painting: the scenery stand-in's scene, BFL's key, the tagged JPEG"),
-    ('S202', 'src/models.ts', "scenery: { model: 'stand-in-scenery' },", "scenery: { model: 'stand-in' },",
+    ('S202', 'src/models.ts', "scenery: 'stand-in-scenery',", "scenery: 'stand-in',",
      'test', 'the steps, and one setting naming each step its model'),
     ('S203', 'src/models.ts', 'text: STAND_IN_SCENERY,', 'text: STAND_IN_TEXT,',
      'test', 'the scenery stand-in: one fixed scene, zero tokens, whatever asked'),
@@ -588,6 +588,38 @@ ROWS = [
      'test', 'the role: its log group, the three keys, putting feedback'),
     ('S207', 'src/painting.ts', "redirect: 'error'", "redirect: 'follow'",
      'test', 'a redirect is never followed, so the key stays put'),
+    # The steps by letter, the two setups, the models switched off, the draft mark (head's message 35; D164 item 3).
+    ('S208', 'src/models.ts', "['mirror', 'opening',", "['opening', 'mirror',",
+     'test', 'the steps, and one setting naming each step its model'),
+    ('S209', 'src/models.ts', "export const ACTIVE: 'A' | 'B' = 'A';", "export const ACTIVE: 'A' | 'B' = 'B';",
+     'test', 'setups A and B; A in force; both stand-ins for now'),
+    ('S210', 'src/models.ts', 'export const MODELS_LIVE = false;', 'export const MODELS_LIVE = true;',
+     'test', 'the models are switched off: every step has its stand-in'),
+    ('S211', 'src/models.ts', ': { model: STAND_INS[step] };', ': deps.setup[step];',
+     'test', "while off, a call goes to its step's stand-in"),
+    ('S212', 'src/instructions.ts', "split('\\n')[1]", "split('\\n')[0]",
+     'test', "the fingerprints' second line marks a draft or the approved"),
+    ('S213', 'src/instructions.ts', "if (!existsSync(file)) return 'awaiting';", "if (!existsSync(file)) return 'draft';",
+     'test', 'no fingerprints: the instructions are awaited'),
+    ('S214', 'src/instructions.ts', "? 'approved' : 'draft'", "? 'approved' : 'approved'",
+     'test', 'anything else in the fingerprints reads as a draft'),
+    ('S215', 'src/instructions.ts', "FINGERPRINTS = 'FINGERPRINTS.txt'", "FINGERPRINTS = 'FINGERPRINTS.md'",
+     'test', 'no fingerprints: the instructions are awaited'),
+    ('S216', 'src/steps.ts', 'const NAME = /^([A-Z])', 'const NAME = /([A-Z])',
+     'test', 'a step gets its own letter file, nothing else'),
+    ('S217', 'src/steps.ts', "=== (kind === 'check')", "=== (kind !== 'check')",
+     'test', "a step's check model gets the letter's check file"),
+    ('S218', 'src/steps.ts', '(a.name < b.name ? -1', '(a.name > b.name ? -1',
+     'test', 'two letters on one step: both, in name order'),
+    ('S219', 'src/steps.ts', 'Object.freeze({});', '{};',
+     'test', 'the table is empty until the intake, and names only steps'),
+    ('S220', 'src/handler.ts', 'INSTRUCTIONS_STATUSES.indexOf(status())]', 'INSTRUCTIONS_STATUSES.indexOf(status()) + 1]',
+     'test', "a reading goes to its step's model with the folder's instructions"),
+    ('S221', 'src/handler.ts', '() => instructionsStatus(INSTRUCTIONS),',
+     "() => (instructionsStatus(INSTRUCTIONS) === 'awaiting' ? 'draft' : 'approved'),",
+     'test', 'the handler reads with the stand-in, and the instructions once'),
+    ('S222', 'src/safe-log.ts', "  'instructionsStatus',\n] as const;", '] as const;',
+     'check', 'src/handler.ts'),
 ]
 
 
~~~~

Checks: `cd server && npm run check` clean; `npm test`: `ℹ tests 215`, `ℹ fail 0` (204 before). Rows S158, S160, S163,
S202 and S208 to S222, with every existing row on `models.ts`, `handler.ts`, `instructions.ts` and `safe-log.ts`
(S1 to S3), by importing `tool/server_mutations.py` and calling `run_row`: `38 run, 38 caught`.

Commit:

```
git add server/src server/test tool/server_mutations.py && git commit -m "$(cat <<'EOF'
Server: the steps by letter, setups A and B, the models switched off, the instructions' draft mark (head's message 35; D164 item 3)

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
EOF
)"
```

### Task 3 · Server: POST /mirror and POST /opening; the readings take the opening's turns (D164)

Changed: `server/src/turns.ts` (new), `opening.ts` (new), `door.ts`, `handler.ts`, `models.ts`, `reading.ts`,
`safe-log.ts`; tests `opening.test.ts` (new), `door.test.ts`, `handler.test.ts`, `models.test.ts`, `reading.test.ts`,
`safe-log.test.ts`, `dist.test.ts`; `tool/server_mutations.py` (S199 follows the door's paths; S223 to S276 new).

In plain words:
- **POST /mirror** with the beta key: the body is `{"lang", "dreams"}` and nothing else (dreams one or more, none
  blank; the readings' limit, 262,144 characters, else 413). The mirror step reads the dreams back; the answer must
  be as many dreams, none blank, or the request fails (502). 200 gives `{"dreams", "usage"}`. Logged:
  `mirrorGiven <count>`, `mirrorRefused <status>`, `mirrorFailed`.
- **The mirror's stand-in** (`stand-in-mirror`) hands each dream back word for word, adding and removing nothing
  (Part 4: a marked placeholder would be written into the night at "Looks right"). It counts no tokens.
- **POST /opening** with the beta key: `{"lang", "dreams", "turns", "kept"?}`. Each turn is `{"kind", "line",
  "image", "answer"}`: its kind (`stoodOut`, `question`, `stance`, `asking`, `bridge`), the composed line or null
  (null: the app shows the founder's stand-in, W1, W3, W4, W5), the bridge's image (W5's slot) and the dreamer's
  answer, never blank. A question always has its line; a bridge has its line or its image; only a bridge has an image.
  The turns must be in the opening's order (O12; main-path.md, The Opening), or 400.
- **The order is the server's code** (`turns.ts`, `follows`): what stood out first, or once more as the questions end;
  the questions one by one; stance; asking; the bridge, or straight to the readings. The opening step chooses only the
  next turn within that order; an answer out of order, or not a whole turn, fails the request (502). 200 gives
  `{"next": {"kind", "line", "image"}, "usage"}`, `kind` being a turn's or `readings`. Logged: `openingGiven <turns
  answered> <the next kind's place>`, `openingRefused <status>`, `openingFailed`.
- **The opening's stand-in** (`stand-in-opening`) reads only the turns' kinds, never a word: what stood out (no line),
  `[STAND-IN · question 1]`, `[STAND-IN · question 2]`, stance and asking (no line), the bridge with the image
  `[STAND-IN · image]` (no line), then the readings. Its whole walk is proved to follow the order.
- **POST /reading** also takes `"turns"`, in the same shape and order, passed in the prompt's words, last; the
  readings' stand-in ignores them. A request without it reads as before.
- Every step's model through the one interface, each with only its own letter's instructions (Task 2); the callers'
  table is now partial: a model with no caller fails its call, nothing logged. Nothing is kept on the server.

**The block:**

~~~~diff
diff --git a/server/src/door.ts b/server/src/door.ts
--- a/server/src/door.ts
+++ b/server/src/door.ts
@@ -4,17 +4,21 @@
 // short-lived Soniox key; POST /feedback with it keeps one feedback
 // (feedback.ts); POST /reading with it reads one night (reading.ts); POST
 // /painting with it paints one night's picture from nothing of the night
-// (painting.ts, D162); anything else gets nothing. It reads the method, the
-// path and one header, and the body only for feedback, a reading and a
-// painting, after the key: never the caller's network address or any other
+// (painting.ts, D162); POST /mirror reads a night's dreams back and POST
+// /opening asks its next turn (opening.ts, D164); anything else gets
+// nothing. It reads the method, the path and one header, and the body only
+// for feedback, a reading, a painting, a mirror and an opening, after the
+// key: never the caller's network address or any other
 // header. It logs codes and numbers only (R3, R4).
 import { isBetaKeyShape, sameKey } from './beta-key.ts';
 import { parseFeedback, utcDay } from './feedback.ts';
+import { type Mirrored, type MirrorRequest, type Opened, type OpeningRequest, parseMirror, parseOpening } from './opening.ts';
 import { PaintingFailure, paintingRefused, type Painted } from './painting.ts';
 import { BETA_KEY_PARAMETER, BFL_KEY_PARAMETER, SONIOX_KEY_PARAMETER } from './parameter-names.ts';
 import { parseReading, type Read, type ReadingRequest } from './reading.ts';
 import { safeLog } from './safe-log.ts';
 import { SonioxFailure, type TemporaryKey } from './soniox.ts';
+import { NEXT_KINDS } from './turns.ts';
 
 export interface DoorEvent {
   readonly rawPath?: string;
@@ -42,11 +46,15 @@ export interface DoorDeps {
   readonly readNight: (request: ReadingRequest) => Promise<Read>;
   /** One night's painting, with BFL's key (D162). */
   readonly paintNight: (bflKey: string) => Promise<Painted>;
+  /** One night's dreams read back, and the call (D164). */
+  readonly mirrorNight: (request: MirrorRequest) => Promise<Mirrored>;
+  /** One night's next turn in the opening, and the call (D164). */
+  readonly openNight: (request: OpeningRequest) => Promise<Opened>;
   readonly now: () => Date;
 }
 
 const BEARER = 'Bearer ';
-const PATHS = new Set(['/', '/feedback', '/reading', '/painting']);
+const PATHS = new Set(['/', '/feedback', '/reading', '/painting', '/mirror', '/opening']);
 
 export function makeDoor(deps: DoorDeps): (event: DoorEvent) => Promise<Reply> {
   return async (event) => {
@@ -70,6 +78,8 @@ async function answer(event: DoorEvent, deps: DoorDeps): Promise<Reply> {
   if (refused !== undefined) return refused;
   if (path === '/') return issueKey(deps);
   if (path === '/feedback') return takeFeedback(event, deps);
+  if (path === '/mirror') return giveMirror(event, deps);
+  if (path === '/opening') return giveOpening(event, deps);
   return path === '/reading' ? giveReading(event, deps) : givePainting(event, deps);
 }
 
@@ -196,3 +206,49 @@ async function givePainting(event: DoorEvent, deps: DoorDeps): Promise<Reply> {
     isBase64Encoded: true,
   };
 }
+
+// One night's dreams read back (D164): 200 with the dreams and the call;
+// the count alone logged, never a word (R3).
+async function giveMirror(event: DoorEvent, deps: DoorDeps): Promise<Reply> {
+  const parsed = parseMirror(bodyOf(event));
+  if ('refused' in parsed) {
+    safeLog('mirrorRefused', [parsed.refused]);
+    return { statusCode: parsed.refused };
+  }
+  let mirrored: Mirrored;
+  try {
+    mirrored = await deps.mirrorNight(parsed.request);
+  } catch {
+    safeLog('mirrorFailed');
+    return { statusCode: 502 };
+  }
+  safeLog('mirrorGiven', [mirrored.dreams.length]);
+  return {
+    statusCode: 200,
+    headers: { 'content-type': 'application/json' },
+    body: JSON.stringify({ dreams: mirrored.dreams, usage: mirrored.usage }),
+  };
+}
+
+// One night's next turn in the opening (D164): 200 with the turn and the
+// call; two numbers logged, never a word (R3).
+async function giveOpening(event: DoorEvent, deps: DoorDeps): Promise<Reply> {
+  const parsed = parseOpening(bodyOf(event));
+  if ('refused' in parsed) {
+    safeLog('openingRefused', [parsed.refused]);
+    return { statusCode: parsed.refused };
+  }
+  let opened: Opened;
+  try {
+    opened = await deps.openNight(parsed.request);
+  } catch {
+    safeLog('openingFailed');
+    return { statusCode: 502 };
+  }
+  safeLog('openingGiven', [parsed.request.turns.length, NEXT_KINDS.indexOf(opened.next.kind)]);
+  return {
+    statusCode: 200,
+    headers: { 'content-type': 'application/json' },
+    body: JSON.stringify({ next: opened.next, usage: opened.usage }),
+  };
+}
diff --git a/server/src/handler.ts b/server/src/handler.ts
--- a/server/src/handler.ts
+++ b/server/src/handler.ts
@@ -7,7 +7,8 @@
 // instructions read once from the folder beside the code, each step only
 // its own letter's (steps.ts), the status logged once;
 // and to Black Forest Labs for the painting ([send], [clock]). What it
-// decides is in door.ts, feedback.ts, reading.ts, painting.ts and models.ts.
+// decides is in door.ts, feedback.ts, reading.ts, painting.ts, opening.ts,
+// turns.ts and models.ts.
 import { makeDoor } from './door.ts';
 import { FEEDBACK_BUCKET_VARIABLE } from './feedback.ts';
 import { makeFeedbackStore, putToS3, type Put } from './feedback-store.ts';
@@ -31,6 +32,7 @@ import {
   standInCaller,
   standInSceneryCaller,
 } from './models.ts';
+import { mirrorNight, openNight, standInMirrorCaller, standInOpeningCaller } from './opening.ts';
 import { type BflSend, type Clock, fetchSend, paint, paintNight, realClock } from './painting.ts';
 import { type Ask, readNight } from './reading.ts';
 import { safeLog } from './safe-log.ts';
@@ -42,7 +44,12 @@ export function wire(
   env: Readonly<Record<string, string | undefined>>,
   put: Put,
   read: (name: string) => Promise<string>,
-  callers: Readonly<Record<ModelName, Caller>> = { 'stand-in': standInCaller, 'stand-in-scenery': standInSceneryCaller },
+  callers: Readonly<Partial<Record<ModelName, Caller>>> = {
+    'stand-in': standInCaller,
+    'stand-in-scenery': standInSceneryCaller,
+    'stand-in-mirror': standInMirrorCaller,
+    'stand-in-opening': standInOpeningCaller,
+  },
   instructions: () => readonly Instruction[] = () => readInstructions(INSTRUCTIONS),
   send: BflSend = fetchSend,
   clock: Clock = realClock,
@@ -65,6 +72,8 @@ export function wire(
     keepFeedback: makeFeedbackStore(env[FEEDBACK_BUCKET_VARIABLE] ?? '', put),
     readNight: (request) => readNight(instructionsFor('readings', all(), letters), request, ask),
     paintNight: (bflKey) => paintNight(ask, (scene) => paint(send, bflKey, clock, scene)),
+    mirrorNight: (request) => mirrorNight(instructionsFor('mirror', all(), letters), request, ask),
+    openNight: (request) => openNight(instructionsFor('opening', all(), letters), request, ask),
     now: () => new Date(),
   });
 }
diff --git a/server/src/models.ts b/server/src/models.ts
--- a/server/src/models.ts
+++ b/server/src/models.ts
@@ -17,7 +17,7 @@ export const STEPS = ['mirror', 'opening', 'readings', 'checks', 'scenery', 'rec
 export type Step = (typeof STEPS)[number];
 
 /** The models with a caller: the stand-ins'. Claude's are added with their caller. */
-export const MODELS = ['stand-in', 'stand-in-scenery'] as const;
+export const MODELS = ['stand-in', 'stand-in-scenery', 'stand-in-mirror', 'stand-in-opening'] as const;
 export type ModelName = (typeof MODELS)[number];
 
 /** A step's model, with its reasoning capped in tokens where it has one. */
@@ -30,8 +30,8 @@ export type Setup = Readonly<Record<Step, ModelChoice>>;
 
 /** Each step's stand-in: what every step calls while the models are off. */
 export const STAND_INS: Readonly<Record<Step, ModelName>> = Object.freeze({
-  mirror: 'stand-in',
-  opening: 'stand-in',
+  mirror: 'stand-in-mirror',
+  opening: 'stand-in-opening',
   readings: 'stand-in',
   checks: 'stand-in',
   scenery: 'stand-in-scenery',
@@ -84,6 +84,8 @@ export type Price = Usage;
 export const PRICES: Readonly<Record<ModelName, Price>> = Object.freeze({
   'stand-in': { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
   'stand-in-scenery': { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
+  'stand-in-mirror': { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
+  'stand-in-opening': { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
 });
 
 /** One call's counts and cost (millionths of a dollar), as the phone keeps them. */
@@ -104,7 +106,8 @@ export function costOf(price: Price, usage: Usage): number {
 
 export interface CallDeps {
   readonly setup: Setup;
-  readonly callers: Readonly<Record<ModelName, Caller>>;
+  /** Each model's caller; a model with none fails its call. */
+  readonly callers: Readonly<Partial<Record<ModelName, Caller>>>;
   readonly caching: boolean;
   /** Whether the setup's models are called; else each step's stand-in. */
   readonly live: boolean;
@@ -113,7 +116,9 @@ export interface CallDeps {
 /** Asks [step]'s model; logs the call's counts and cost, numbers only. */
 export async function callModel(step: Step, prompt: Prompt, deps: CallDeps): Promise<{ text: string; call: Call }> {
   const choice: ModelChoice = deps.live ? deps.setup[step] : { model: STAND_INS[step] };
-  const answer = await deps.callers[choice.model](choice, prompt, deps.caching);
+  const caller = deps.callers[choice.model];
+  if (caller === undefined) throw new Error('no-caller');
+  const answer = await caller(choice, prompt, deps.caching);
   const { input, output, cacheRead, cacheWrite } = answer.usage;
   const cost = costOf(PRICES[choice.model], answer.usage);
   safeLog('modelUsage', [STEPS.indexOf(step), MODELS.indexOf(choice.model), input, output, cacheRead, cacheWrite, cost]);
diff --git a/server/src/opening.ts b/server/src/opening.ts
new file mode 100644
--- /dev/null
+++ b/server/src/opening.ts
@@ -0,0 +1,175 @@
+// The mirror and the opening (main-path.md, The Mirror and The Opening;
+// D164): what a request may hold, the model behind each, and their
+// stand-ins. The mirror reads the dreams back (the mirror step); the
+// opening asks one turn at a time (the opening step), in the order its
+// code keeps (turns.ts): the model chooses only what it is asked, and an
+// answer out of order fails. A request holds the night's language, its
+// dreams in the dreamer's words, the opening's turns and, only while Life
+// Context is on, the sentences it keeps (D134): never an id, a date or
+// anything of the phone (R4). Nothing here logs or keeps anything (R3).
+import type { Instruction } from './instructions.ts';
+import type { Call, Caller, Prompt } from './models.ts';
+import { type Ask, type Lang, READING_BODY_LIMIT } from './reading.ts';
+import { type Kind, type Next, NEXT_KINDS, type Turn, follows, shaped, turnsOf } from './turns.ts';
+
+export { NEXT_KINDS, follows };
+
+/** A body longer than this is refused before it is read: the readings' limit. */
+export const MIRROR_LIMIT = READING_BODY_LIMIT;
+
+export interface MirrorRequest {
+  readonly lang: Lang;
+  readonly dreams: readonly string[];
+}
+
+export interface OpeningRequest extends MirrorRequest {
+  readonly turns: readonly Turn[];
+  /** Empty while Life Context is off: nothing kept was sent. */
+  readonly kept: readonly string[];
+}
+
+type Parsed<T> = { readonly request: T } | { readonly refused: 400 | 413 };
+
+const strings = (x: unknown): x is string[] => Array.isArray(x) && x.every((s) => typeof s === 'string');
+const dreamsOf = (x: unknown): x is string[] => strings(x) && x.length > 0 && x.every((d) => d.trim() !== '');
+
+// The body as a JSON object of only [keys] with a language and dreams; or the status.
+function objectOf(body: string, keys: readonly string[]): Record<string, unknown> | 400 | 413 {
+  if (body.length > MIRROR_LIMIT) return 413;
+  let parsed: unknown;
+  try {
+    parsed = JSON.parse(body);
+  } catch {
+    return 400;
+  }
+  if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) return 400;
+  const json = parsed as Record<string, unknown>;
+  if (!Object.keys(json).every((k) => keys.includes(k))) return 400;
+  if ((json['lang'] !== 'en' && json['lang'] !== 'sv') || !dreamsOf(json['dreams'])) return 400;
+  return json;
+}
+
+/** One night's mirror request, as sent; or the status that refuses it. */
+export function parseMirror(body: string): Parsed<MirrorRequest> {
+  const json = objectOf(body, ['lang', 'dreams']);
+  if (typeof json === 'number') return { refused: json };
+  return { request: { lang: json['lang'] as Lang, dreams: json['dreams'] as string[] } };
+}
+
+/** One night's opening request, as sent; or the status that refuses it. */
+export function parseOpening(body: string): Parsed<OpeningRequest> {
+  const json = objectOf(body, ['lang', 'dreams', 'turns', 'kept']);
+  if (typeof json === 'number') return { refused: json };
+  const turns = turnsOf(json['turns']);
+  const { kept = [] } = json;
+  if (turns === null || !strings(kept)) return { refused: 400 };
+  return { request: { lang: json['lang'] as Lang, dreams: json['dreams'] as string[], turns, kept } };
+}
+
+/** The prompt: the step's instructions first, in their order; the night last. */
+export function promptOf(instructions: readonly Instruction[], request: MirrorRequest): Prompt {
+  return { fixed: instructions.map((i) => i.text), words: JSON.stringify(request) };
+}
+
+const answerOf = (text: string, key: string): unknown => {
+  let parsed: unknown;
+  try {
+    parsed = JSON.parse(text);
+  } catch {
+    return undefined;
+  }
+  if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) return undefined;
+  const json = parsed as Record<string, unknown>;
+  return Object.keys(json).join() === key ? json[key] : undefined;
+};
+
+/** The model's text as [count] dreams read back, none blank; or null. */
+export function parseMirrored(text: string, count: number): string[] | null {
+  const dreams = answerOf(text, 'dreams');
+  return dreamsOf(dreams) && dreams.length === count ? dreams : null;
+}
+
+const NEXT_KEYS = ['image', 'kind', 'line'].join();
+
+/** The model's text as the next turn, whole; or null. */
+export function parseNext(text: string): Next | null {
+  const next = answerOf(text, 'next');
+  if (typeof next !== 'object' || next === null || Object.keys(next).sort().join() !== NEXT_KEYS) return null;
+  const { kind, line, image } = next as Record<string, unknown>;
+  if (!(NEXT_KINDS as readonly unknown[]).includes(kind) || !shaped(kind as Kind, line, image)) return null;
+  return { kind: kind as Next['kind'], line: line as string | null, image: image as string | null };
+}
+
+/** A night's dreams read back, and the call that made them. */
+export interface Mirrored {
+  readonly dreams: readonly string[];
+  readonly usage: readonly Call[];
+}
+
+/** Mirrors one night: the mirror step, through [ask]; an answer not of the night fails. */
+export async function mirrorNight(instructions: readonly Instruction[], request: MirrorRequest, ask: Ask): Promise<Mirrored> {
+  const { text, call } = await ask('mirror', promptOf(instructions, request));
+  const dreams = parseMirrored(text, request.dreams.length);
+  if (dreams === null) throw new Error('mirror-unreadable');
+  return { dreams, usage: [call] };
+}
+
+/** The opening's next turn, and the call that chose it. */
+export interface Opened {
+  readonly next: Next;
+  readonly usage: readonly Call[];
+}
+
+/** Asks one night's next turn: the opening step, through [ask]; out of order or unreadable fails. */
+export async function openNight(instructions: readonly Instruction[], request: OpeningRequest, ask: Ask): Promise<Opened> {
+  const { text, call } = await ask('opening', promptOf(instructions, request));
+  const next = parseNext(text);
+  if (next === null || !follows(request.turns, next)) throw new Error('opening-unreadable');
+  return { next, usage: [call] };
+}
+
+const ZERO = Object.freeze({ input: 0, output: 0, cacheRead: 0, cacheWrite: 0 });
+
+/** The bridge's image while the stand-in asks: W5's slot, marked. */
+export const STAND_IN_IMAGE = '[STAND-IN · image]';
+
+/**
+ * The opening's stand-in (head's message 33): from the turns' kinds alone,
+ * never a word, the next turn: what stood out and the framing lines with
+ * no line (the founder's stand-ins show), two placeholder questions,
+ * marked, then the bridge with a placeholder image, then the readings.
+ */
+export function standInNext(kinds: readonly Kind[]): Next {
+  const last = kinds.at(-1);
+  const asked = kinds.filter((k) => k === 'question').length;
+  if (last === undefined) return { kind: 'stoodOut', line: null, image: null };
+  if ((last === 'stoodOut' || last === 'question') && asked < 2) {
+    return { kind: 'question', line: `[STAND-IN · question ${asked + 1}]`, image: null };
+  }
+  if (last === 'stoodOut' || last === 'question') return { kind: 'stance', line: null, image: null };
+  if (last === 'stance') return { kind: 'asking', line: null, image: null };
+  if (last === 'asking') return { kind: 'bridge', line: null, image: STAND_IN_IMAGE };
+  return { kind: 'readings', line: null, image: null };
+}
+
+// The request in a prompt's words, as JSON; the stand-ins' only reading of it.
+function wordsOf(prompt: Prompt): Record<string, unknown> {
+  const json: unknown = JSON.parse(prompt.words);
+  if (typeof json !== 'object' || json === null) throw new Error('stand-in-unreadable');
+  return json as Record<string, unknown>;
+}
+
+/** The mirror's stand-in: each dream handed back word for word, nothing added or removed. */
+export const standInMirrorCaller: Caller = async (_choice, prompt) => {
+  const dreams = wordsOf(prompt)['dreams'];
+  if (!strings(dreams)) throw new Error('stand-in-unreadable');
+  return { text: JSON.stringify({ dreams }), usage: ZERO };
+};
+
+/** The opening's stand-in: [standInNext] from the turns' kinds alone. */
+export const standInOpeningCaller: Caller = async (_choice, prompt) => {
+  const turns = wordsOf(prompt)['turns'];
+  if (!Array.isArray(turns)) throw new Error('stand-in-unreadable');
+  const kinds = turns.map((t: unknown) => (t as { kind: Kind }).kind);
+  return { text: JSON.stringify({ next: standInNext(kinds) }), usage: ZERO };
+};
diff --git a/server/src/reading.ts b/server/src/reading.ts
--- a/server/src/reading.ts
+++ b/server/src/reading.ts
@@ -1,10 +1,12 @@
 // The readings (head's message 33; C3-T 2e): what a request may hold, and
 // the model behind them. A request holds the night's language, its dreams
 // in the dreamer's words and, only while Life Context is on, the sentences
-// it keeps (D134): never an id, a date or anything of the phone (R4).
+// it keeps (D134), and the opening's turns when it ran (D164): never an
+// id, a date or anything of the phone (R4).
 // Nothing here logs or keeps anything (R3).
 import type { Instruction } from './instructions.ts';
 import { type Call, type Prompt, STAND_IN_READINGS as MODEL_STAND_IN, type Step } from './models.ts';
+import { type Turn, turnsOf } from './turns.ts';
 
 /** A body longer than this is refused before it is read. */
 export const READING_BODY_LIMIT = 262144;
@@ -16,6 +18,8 @@ export interface ReadingRequest {
   readonly dreams: readonly string[];
   /** Empty while Life Context is off: nothing kept was sent. */
   readonly kept: readonly string[];
+  /** The opening's turns, answered and in order, when it ran. */
+  readonly turns?: readonly Turn[];
 }
 
 /** One reading: its tradition, as its place among the lens labels (W13), and its words. */
@@ -26,7 +30,7 @@ export interface Reading {
 
 export type ParsedReading = { readonly request: ReadingRequest } | { readonly refused: 400 | 413 };
 
-const KEYS = new Set(['lang', 'dreams', 'kept']);
+const KEYS = new Set(['lang', 'dreams', 'kept', 'turns']);
 
 const strings = (x: unknown): x is string[] => Array.isArray(x) && x.every((s) => typeof s === 'string');
 
@@ -46,6 +50,10 @@ export function parseReading(body: string): ParsedReading {
   if (lang !== 'en' && lang !== 'sv') return { refused: 400 };
   if (!strings(dreams) || dreams.length === 0 || dreams.some((d) => d.trim() === '')) return { refused: 400 };
   if (!strings(kept)) return { refused: 400 };
+  if ('turns' in json) {
+    const turns = turnsOf(json['turns']);
+    return turns === null ? { refused: 400 } : { request: { lang, dreams, kept, turns } };
+  }
   return { request: { lang, dreams, kept } };
 }
 
diff --git a/server/src/safe-log.ts b/server/src/safe-log.ts
--- a/server/src/safe-log.ts
+++ b/server/src/safe-log.ts
@@ -36,6 +36,17 @@ export const LOG_EVENTS = [
   // 35 c): its place in INSTRUCTIONS_STATUSES (0 awaiting, 1 draft, 2
   // approved).
   'instructionsStatus',
+  // The mirror (D164): given (with its count of dreams); refused (with its
+  // status, 400 or 413); the model failing. Never a word.
+  'mirrorGiven',
+  'mirrorRefused',
+  'mirrorFailed',
+  // The opening (D164): a turn given (with the count of turns answered and
+  // the next kind's place in NEXT_KINDS); refused (with its status); the
+  // model failing. Never a word.
+  'openingGiven',
+  'openingRefused',
+  'openingFailed',
 ] as const;
 export type LogEvent = (typeof LOG_EVENTS)[number];
 
diff --git a/server/src/turns.ts b/server/src/turns.ts
new file mode 100644
--- /dev/null
+++ b/server/src/turns.ts
@@ -0,0 +1,88 @@
+// The opening's turns (main-path.md, The Opening; D164): each one the app
+// asked, in order, with the dreamer's answer. A turn is its kind, the line
+// the model composed (null where the founder's stand-in shows: W1, W3, W4,
+// W5), the bridge's image (W5's slot), and the answer, never blank. The
+// order is the opening's (O12): what stood out, the questions, stance,
+// asking, the bridge; then the readings. Nothing here logs or keeps
+// anything (R3).
+
+/** The kinds of turn, in the opening's order. */
+export const KINDS = ['stoodOut', 'question', 'stance', 'asking', 'bridge'] as const;
+export type Kind = (typeof KINDS)[number];
+
+/** What may come next: a turn, or the readings. */
+export const NEXT_KINDS = [...KINDS, 'readings'] as const;
+export type NextKind = (typeof NEXT_KINDS)[number];
+
+/** A turn to be asked: its kind, its composed line or null, the bridge's image. */
+export interface Next {
+  readonly kind: NextKind;
+  readonly line: string | null;
+  readonly image: string | null;
+}
+
+/** A turn asked and answered. */
+export interface Turn extends Next {
+  readonly kind: Kind;
+  readonly answer: string;
+}
+
+const filled = (x: unknown): x is string => typeof x === 'string' && x.trim() !== '';
+const lineOrNull = (x: unknown): x is string | null => x === null || filled(x);
+
+/**
+ * Whether [line] and [image] fit [kind]: a question always has its line;
+ * a bridge has its line or, for W5's slot, its image; only a bridge has an
+ * image; the readings have neither.
+ */
+export function shaped(kind: NextKind, line: unknown, image: unknown): boolean {
+  if (!lineOrNull(line) || !lineOrNull(image)) return false;
+  if (image !== null && kind !== 'bridge') return false;
+  if (kind === 'question') return line !== null;
+  if (kind === 'bridge') return line !== null || image !== null;
+  if (kind === 'readings') return line === null;
+  return true;
+}
+
+/**
+ * Whether [next] may follow [turns] (O12; main-path.md, The Opening): what
+ * stood out first, or once more as the questions end; the questions one by
+ * one; stance; asking; the bridge, or straight to the readings.
+ */
+export function follows(turns: readonly Turn[], next: Next): boolean {
+  const kinds = turns.map((t) => t.kind);
+  const last = kinds.at(-1);
+  const closed = kinds.lastIndexOf('stoodOut') > kinds.indexOf('question');
+  switch (next.kind) {
+    case 'stoodOut':
+      return last === undefined || (last === 'question' && !closed);
+    case 'question':
+      return last === undefined || last === 'question' || (last === 'stoodOut' && !kinds.includes('question'));
+    case 'stance':
+      return last === undefined || last === 'stoodOut' || last === 'question';
+    case 'asking':
+      return last === 'stance';
+    case 'bridge':
+      return last === 'asking';
+    case 'readings':
+      return last === 'asking' || last === 'bridge';
+  }
+}
+
+const TURN_KEYS = ['answer', 'image', 'kind', 'line'].join();
+
+/** [x] as whole answered turns in the opening's order, or null. */
+export function turnsOf(x: unknown): Turn[] | null {
+  if (!Array.isArray(x)) return null;
+  const turns: Turn[] = [];
+  for (const t of x as unknown[]) {
+    if (typeof t !== 'object' || t === null || Object.keys(t).sort().join() !== TURN_KEYS) return null;
+    const { kind, line, image, answer } = t as Record<string, unknown>;
+    if (!(KINDS as readonly unknown[]).includes(kind) || !filled(answer)) return null;
+    if (!shaped(kind as Kind, line, image)) return null;
+    const turn = { kind: kind as Kind, line: line as string | null, image: image as string | null, answer };
+    if (!follows(turns, turn)) return null;
+    turns.push(turn);
+  }
+  return turns;
+}
diff --git a/server/test/dist.test.ts b/server/test/dist.test.ts
--- a/server/test/dist.test.ts
+++ b/server/test/dist.test.ts
@@ -21,6 +21,7 @@ test('the compiled files, the marker and the instructions, nothing else', () =>
     'instructions/AWAITING-INSTRUCTIONS.md',
     'jpeg.js',
     'models.js',
+    'opening.js',
     'package.json',
     'painting.js',
     'parameter-names.js',
@@ -29,6 +30,7 @@ test('the compiled files, the marker and the instructions, nothing else', () =>
     'safe-log.js',
     'soniox.js',
     'steps.js',
+    'turns.js',
   ]);
 });
 
diff --git a/server/test/door.test.ts b/server/test/door.test.ts
--- a/server/test/door.test.ts
+++ b/server/test/door.test.ts
@@ -10,6 +10,7 @@ import { afterEach, beforeEach, test } from 'node:test';
 import { type DoorDeps, type DoorEvent, makeDoor } from '../src/door.ts';
 import { PaintingFailure } from '../src/painting.ts';
 import { BETA_KEY_PARAMETER, BFL_KEY_PARAMETER, SONIOX_KEY_PARAMETER } from '../src/parameter-names.ts';
+import type { MirrorRequest, OpeningRequest } from '../src/opening.ts';
 import { type ReadingRequest, STAND_IN_READINGS } from '../src/reading.ts';
 
 // The stand-in's one call, as the readings step reports it.
@@ -18,6 +19,10 @@ import { setSink } from '../src/safe-log.ts';
 import { SonioxFailure } from '../src/soniox.ts';
 
 const KEY = 'Ab0'.repeat(16);
+const ZERO = { input: 0, output: 0, cacheRead: 0, cacheWrite: 0, cost: 0 };
+const MIRROR_USAGE = [{ step: 'mirror', model: 'stand-in-mirror', ...ZERO }] as const;
+const OPENING_USAGE = [{ step: 'opening', model: 'stand-in-opening', ...ZERO }] as const;
+const NEXT = { kind: 'question', line: '[STAND-IN · question 1]', image: null } as const;
 const PROJECT = 'project-key-in-a-test';
 const PAINTED = Buffer.from([0xff, 0xd8, 1, 2, 0xff, 0xd9]);
 const BFL = 'invented-bfl-key';
@@ -44,10 +49,12 @@ interface Calls {
   kept: [string, string][];
   nights: ReadingRequest[];
   painted: string[];
+  mirrored: MirrorRequest[];
+  opened: OpeningRequest[];
 }
 
 function deps(over: Partial<DoorDeps> = {}): { deps: DoorDeps; calls: Calls } {
-  const calls: Calls = { read: [], soniox: [], kept: [], nights: [], painted: [] };
+  const calls: Calls = { read: [], soniox: [], kept: [], nights: [], painted: [], mirrored: [], opened: [] };
   return {
     calls,
     deps: {
@@ -70,6 +77,14 @@ function deps(over: Partial<DoorDeps> = {}): { deps: DoorDeps; calls: Calls } {
         calls.painted.push(bflKey);
         return { jpeg: PAINTED, cost: 14000 };
       },
+      mirrorNight: async (request) => {
+        calls.mirrored.push(request);
+        return { dreams: request.dreams, usage: MIRROR_USAGE };
+      },
+      openNight: async (request) => {
+        calls.opened.push(request);
+        return { next: NEXT, usage: OPENING_USAGE };
+      },
       now: () => NOW,
       ...over,
     },
@@ -421,3 +436,91 @@ test("a painting: Parameter Store failing: 500, nothing painted", async () => {
   assert.deepEqual(d.calls.painted, []);
   assert.deepEqual(lines, ['parameterFailed']);
 });
+
+// The mirror and the opening (D164): the night as sent, to their steps;
+// 200 with the answer and its calls; numbers alone logged (R3).
+const dreams = JSON.stringify({ lang: 'en', dreams: ['A red door.', 'A field.'] });
+const turns = [{ kind: 'stoodOut', line: null, image: null, answer: 'The door.' }];
+const asked = JSON.stringify({ lang: 'en', dreams: ['A red door.'], turns });
+
+test('a mirror: 200, the dreams, its calls, its count', async () => {
+  const d = deps();
+  const reply = await makeDoor(d.deps)(event('POST', '/mirror', `Bearer ${KEY}`, dreams));
+  assert.deepEqual(reply, {
+    statusCode: 200,
+    headers: { 'content-type': 'application/json' },
+    body: JSON.stringify({ dreams: ['A red door.', 'A field.'], usage: MIRROR_USAGE }),
+  });
+  assert.deepEqual(d.calls.mirrored, [{ lang: 'en', dreams: ['A red door.', 'A field.'] }]);
+  assert.deepEqual(d.calls.read, [BETA_KEY_PARAMETER]);
+  assert.deepEqual([d.calls.nights, d.calls.opened, d.calls.painted], [[], [], []]);
+  assert.deepEqual(lines, ['mirrorGiven 2']);
+});
+
+test('a mirror: a bad key refused before the body is read', async () => {
+  const d = deps();
+  assert.deepEqual(await makeDoor(d.deps)(event('POST', '/mirror', 'Bearer short')), { statusCode: 401 });
+  assert.deepEqual(d.calls.mirrored, []);
+  assert.deepEqual(lines, ['keyRefused']);
+});
+
+test('a mirror: refused, nothing mirrored, its status logged', async () => {
+  for (const [body, status] of [['', 400], [JSON.stringify({ lang: 'en', dreams: ['a'.repeat(262144)] }), 413]] as const) {
+    const d = deps();
+    lines = [];
+    assert.deepEqual(await makeDoor(d.deps)(event('POST', '/mirror', `Bearer ${KEY}`, body)), { statusCode: status });
+    assert.deepEqual(d.calls.mirrored, []);
+    assert.deepEqual(lines, [`mirrorRefused ${status}`]);
+  }
+});
+
+test('a mirror: the model failing: 502 and a code', async () => {
+  const d = deps({
+    mirrorNight: async () => {
+      throw new Error('invented failure text');
+    },
+  });
+  assert.deepEqual(await makeDoor(d.deps)(event('POST', '/mirror', `Bearer ${KEY}`, dreams)), { statusCode: 502 });
+  assert.deepEqual(lines, ['mirrorFailed']);
+});
+
+test('an opening: 200, the next turn, its calls, two numbers', async () => {
+  const d = deps();
+  const reply = await makeDoor(d.deps)(event('POST', '/opening', `Bearer ${KEY}`, asked));
+  assert.deepEqual(reply, {
+    statusCode: 200,
+    headers: { 'content-type': 'application/json' },
+    body: JSON.stringify({ next: NEXT, usage: OPENING_USAGE }),
+  });
+  assert.deepEqual(d.calls.opened, [{ lang: 'en', dreams: ['A red door.'], turns, kept: [] }]);
+  assert.deepEqual([d.calls.nights, d.calls.mirrored], [[], []]);
+  assert.deepEqual(lines, ['openingGiven 1 1']);
+});
+
+test('an opening: a bad key refused before the body is read', async () => {
+  const d = deps();
+  assert.deepEqual(await makeDoor(d.deps)(event('POST', '/opening', undefined)), { statusCode: 401 });
+  assert.deepEqual(d.calls.opened, []);
+  assert.deepEqual(lines, ['keyRefused']);
+});
+
+test('an opening: refused, nothing asked, its status logged', async () => {
+  const late = JSON.stringify({ lang: 'en', dreams: ['a'], turns: [{ ...turns[0], kind: 'asking' }] });
+  for (const [body, status] of [[late, 400], [JSON.stringify({ lang: 'en', dreams: ['a'.repeat(262144)], turns: [] }), 413]] as const) {
+    const d = deps();
+    lines = [];
+    assert.deepEqual(await makeDoor(d.deps)(event('POST', '/opening', `Bearer ${KEY}`, body)), { statusCode: status });
+    assert.deepEqual(d.calls.opened, []);
+    assert.deepEqual(lines, [`openingRefused ${status}`]);
+  }
+});
+
+test('an opening: the model failing: 502 and a code', async () => {
+  const d = deps({
+    openNight: async () => {
+      throw new Error('invented failure text');
+    },
+  });
+  assert.deepEqual(await makeDoor(d.deps)(event('POST', '/opening', `Bearer ${KEY}`, asked)), { statusCode: 502 });
+  assert.deepEqual(lines, ['openingFailed']);
+});
diff --git a/server/test/handler.test.ts b/server/test/handler.test.ts
--- a/server/test/handler.test.ts
+++ b/server/test/handler.test.ts
@@ -6,6 +6,7 @@ import { afterEach, beforeEach, test } from 'node:test';
 import type { PutInput } from '../src/feedback-store.ts';
 import { handler, wire } from '../src/handler.ts';
 import { type Caller, STAND_IN_SCENERY, STAND_IN_TEXT, standInSceneryCaller } from '../src/models.ts';
+import { standInMirrorCaller, standInOpeningCaller } from '../src/opening.ts';
 import { type BflSend, type Clock, promptOf } from '../src/painting.ts';
 import { BFL_KEY_PARAMETER } from '../src/parameter-names.ts';
 import { aiTagged } from '../src/jpeg.ts';
@@ -186,3 +187,49 @@ test("a painting: the scenery stand-in's scene, BFL's key, the tagged JPEG", asy
   assert.deepEqual(posted.map((p) => p.key), ['invented-bfl-key', 'invented-bfl-key', undefined]);
   assert.deepEqual(lines, ['modelUsage 4 1 0 0 0 0 0', 'paintingGiven 14000']);
 });
+
+// The wiring of the mirror and the opening (D164): each its own step's
+// stand-in, with its own letter's instructions.
+const post = (door: ReturnType<typeof wire>, rawPath: string, body: unknown) =>
+  door({
+    rawPath,
+    headers: { authorization: `Bearer ${KEY}` },
+    body: JSON.stringify(body),
+    requestContext: { http: { method: 'POST' } },
+  });
+
+test("the mirror: the mirror's stand-in hands the dreams back", async () => {
+  const door = wire({}, async () => {}, async () => KEY, undefined, () => []);
+  const reply = await post(door, '/mirror', { lang: 'en', dreams: ['Um, a red door.'] });
+  assert.equal(reply.statusCode, 200);
+  assert.deepEqual(JSON.parse(reply.body ?? '').dreams, ['Um, a red door.']);
+  assert.deepEqual(lines, ['instructionsStatus 0', 'modelUsage 0 2 0 0 0 0 0', 'mirrorGiven 1']);
+});
+
+test("the opening: the opening's stand-in asks its first question", async () => {
+  const door = wire({}, async () => {}, async () => KEY, undefined, () => []);
+  const turns = [{ kind: 'stoodOut', line: null, image: null, answer: 'The door.' }];
+  const reply = await post(door, '/opening', { lang: 'en', dreams: ['A red door.'], turns });
+  assert.equal(reply.statusCode, 200);
+  assert.deepEqual(JSON.parse(reply.body ?? '').next, { kind: 'question', line: '[STAND-IN · question 1]', image: null });
+  assert.deepEqual(lines, ['instructionsStatus 0', 'modelUsage 1 3 0 0 0 0 0', 'openingGiven 1 1']);
+});
+
+test('the mirror and the opening each get their letter only', async () => {
+  const seen: unknown[] = [];
+  const caller: Caller = async (choice, prompt) => {
+    seen.push(prompt.fixed);
+    return choice.model === 'stand-in-mirror'
+      ? standInMirrorCaller(choice, prompt, false)
+      : standInOpeningCaller(choice, prompt, false);
+  };
+  const callers = { 'stand-in-mirror': caller, 'stand-in-opening': caller };
+  const files = () => [
+    { name: 'M.md', text: 'mirror' },
+    { name: 'O.md', text: 'opening' },
+  ];
+  const door = wire({}, async () => {}, async () => KEY, callers, files, undefined, undefined, { M: 'mirror', O: 'opening' });
+  await post(door, '/mirror', { lang: 'en', dreams: ['a'] });
+  await post(door, '/opening', { lang: 'en', dreams: ['a'], turns: [] });
+  assert.deepEqual(seen, [['mirror'], ['opening']]);
+});
diff --git a/server/test/models.test.ts b/server/test/models.test.ts
--- a/server/test/models.test.ts
+++ b/server/test/models.test.ts
@@ -40,10 +40,10 @@ const prompt = { fixed: ['instructions'], words: '{"dreams":["a"]}' };
 
 test('the steps, and one setting naming each step its model', () => {
   assert.deepEqual(STEPS, ['mirror', 'opening', 'readings', 'checks', 'scenery', 'recurrence']);
-  assert.deepEqual(MODELS, ['stand-in', 'stand-in-scenery']);
+  assert.deepEqual(MODELS, ['stand-in', 'stand-in-scenery', 'stand-in-mirror', 'stand-in-opening']);
   assert.deepEqual(Object.keys(SETUP), [...STEPS]);
   for (const step of STEPS) {
-    assert.deepEqual(SETUP[step], { model: step === 'scenery' ? 'stand-in-scenery' : 'stand-in' });
+    assert.deepEqual(SETUP[step], { model: STAND_INS[step] });
   }
   assert.ok(Object.isFrozen(SETUP));
 });
@@ -59,7 +59,14 @@ test('setups A and B; A in force; both stand-ins for now', () => {
 test('the models are switched off: every step has its stand-in', () => {
   assert.equal(MODELS_LIVE, false);
   assert.deepEqual(Object.keys(STAND_INS), [...STEPS]);
-  for (const step of STEPS) assert.equal(STAND_INS[step], step === 'scenery' ? 'stand-in-scenery' : 'stand-in');
+  assert.deepEqual(STAND_INS, {
+    mirror: 'stand-in-mirror',
+    opening: 'stand-in-opening',
+    readings: 'stand-in',
+    checks: 'stand-in',
+    scenery: 'stand-in-scenery',
+    recurrence: 'stand-in',
+  });
   assert.ok(Object.isFrozen(STAND_INS));
 });
 
@@ -105,7 +112,7 @@ test('each call logs its step, model, tokens and cost, numbers only', async () =
 
 test('the cost: each count at its price, in millionths', () => {
   assert.deepEqual(PRICES['stand-in'], { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 });
-  assert.deepEqual(PRICES['stand-in-scenery'], { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 });
+  for (const model of MODELS) assert.deepEqual(PRICES[model], { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 });
   const price = { input: 4, output: 20, cacheRead: 1, cacheWrite: 5 };
   assert.equal(costOf(price, { input: 1000, output: 100, cacheRead: 10, cacheWrite: 2 }), 4000 + 2000 + 10 + 10);
 });
@@ -133,3 +140,8 @@ test("the scenery stand-in: one fixed scene, zero tokens, whatever asked", async
   assert.deepEqual(one, { text: STAND_IN_SCENERY, usage: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 } });
   assert.deepEqual(two, one);
 });
+
+test('a model with no caller: the call fails, nothing logged', async () => {
+  await assert.rejects(callModel('mirror', prompt, { setup: SETUP, callers: {}, caching: false, live: false }));
+  assert.deepEqual(lines, []);
+});
diff --git a/server/test/opening.test.ts b/server/test/opening.test.ts
new file mode 100644
--- /dev/null
+++ b/server/test/opening.test.ts
@@ -0,0 +1,229 @@
+// The mirror and the opening (main-path.md, The Mirror and The Opening;
+// D164): what a request may hold, the order the opening runs in (O12),
+// and the stand-ins, which add nothing and imitate nothing (C4-T item 4).
+import assert from 'node:assert/strict';
+import { test } from 'node:test';
+import {
+  MIRROR_LIMIT,
+  NEXT_KINDS,
+  STAND_IN_IMAGE,
+  follows,
+  mirrorNight,
+  openNight,
+  parseMirror,
+  parseMirrored,
+  parseNext,
+  parseOpening,
+  standInMirrorCaller,
+  standInNext,
+  standInOpeningCaller,
+} from '../src/opening.ts';
+import type { Kind, Turn } from '../src/turns.ts';
+import { turnsOf } from '../src/turns.ts';
+
+const ZERO = { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 };
+const turn = (kind: Kind, over: Partial<Turn> = {}): Turn => ({
+  kind,
+  line: kind === 'question' ? '[q]' : null,
+  image: kind === 'bridge' ? '[i]' : null,
+  answer: 'A red door.',
+  ...over,
+});
+const mirror = (over: Record<string, unknown> = {}): string => JSON.stringify({ lang: 'en', dreams: ['a', 'b'], ...over });
+const opening = (over: Record<string, unknown> = {}): string =>
+  JSON.stringify({ lang: 'en', dreams: ['a'], turns: [], ...over });
+
+test("a mirror's request: the language and the dreams, nothing else", () => {
+  assert.deepEqual(parseMirror(mirror()), { request: { lang: 'en', dreams: ['a', 'b'] } });
+  assert.deepEqual(parseMirror(mirror({ lang: 'sv' })), { request: { lang: 'sv', dreams: ['a', 'b'] } });
+  for (const body of ['', 'x', '[]', 'null', mirror({ lang: 'de' }), mirror({ dreams: [] }), mirror({ dreams: [' '] }),
+    mirror({ dreams: ['a', 2] }), mirror({ kept: [] }), mirror({ turns: [] }), JSON.stringify({ lang: 'en' })]) {
+    assert.deepEqual(parseMirror(body), { refused: 400 }, body);
+  }
+});
+
+test('a mirror request over the limit: 413, unread', () => {
+  const at = mirror({ dreams: ['a'.repeat(MIRROR_LIMIT - mirror({ dreams: [''] }).length)] });
+  assert.equal(at.length, MIRROR_LIMIT);
+  assert.ok('request' in parseMirror(at));
+  assert.deepEqual(parseMirror(`${at} `), { refused: 413 });
+});
+
+test("the mirror's answer: as many dreams, none blank, or null", () => {
+  assert.deepEqual(parseMirrored(JSON.stringify({ dreams: ['x', 'y'] }), 2), ['x', 'y']);
+  for (const text of ['x', '[]', JSON.stringify({ dreams: ['x'] }), JSON.stringify({ dreams: ['x', ' '] }),
+    JSON.stringify({ dreams: ['x', 1] }), JSON.stringify({ dreams: ['x', 'y'], more: 1 }), JSON.stringify({ dreams: 'x' })]) {
+    assert.equal(parseMirrored(text, 2), null, text);
+  }
+});
+
+test("the mirror's stand-in hands each dream back word for word", async () => {
+  const words = JSON.stringify({ lang: 'en', dreams: ['Um, a red door.', 'A field.'] });
+  const one = await standInMirrorCaller({ model: 'stand-in-mirror' }, { fixed: ['x'], words }, false);
+  assert.deepEqual(one, { text: JSON.stringify({ dreams: ['Um, a red door.', 'A field.'] }), usage: ZERO });
+  await assert.rejects(standInMirrorCaller({ model: 'stand-in-mirror' }, { fixed: [], words: 'x' }, false));
+});
+
+test('a night mirrored: the mirror step, its prompt, one call', async () => {
+  const request = { lang: 'en' as const, dreams: ['A red door.'] };
+  const seen: unknown[] = [];
+  const got = await mirrorNight([{ name: 'A.md', text: 'one' }], request, async (step, p) => {
+    seen.push([step, p]);
+    return { text: JSON.stringify({ dreams: ['x'] }), call: { step, model: 'stand-in-mirror', cost: 0, ...ZERO } };
+  });
+  assert.deepEqual(seen, [['mirror', { fixed: ['one'], words: JSON.stringify(request) }]]);
+  assert.deepEqual(got, { dreams: ['x'], usage: [{ step: 'mirror', model: 'stand-in-mirror', cost: 0, ...ZERO }] });
+});
+
+test('a mirror answer not of the night fails it', async () => {
+  const ask = async () => ({
+    text: JSON.stringify({ dreams: ['x', 'y'] }),
+    call: { step: 'mirror' as const, model: 'stand-in' as const, cost: 0, ...ZERO },
+  });
+  await assert.rejects(mirrorNight([], { lang: 'en', dreams: ['a'] }, ask));
+});
+
+test('a turn: its kind, line, image and a non-blank answer', () => {
+  assert.deepEqual(turnsOf([turn('stoodOut'), turn('question')]), [turn('stoodOut'), turn('question')]);
+  const walk = [turn('stance'), turn('asking'), turn('bridge', { line: '[b]' })];
+  assert.deepEqual(turnsOf(walk), walk);
+  const late = (t: Turn): Turn[] => [turn('stance'), turn('asking'), t];
+  for (const bad of [
+    'x',
+    [null],
+    [turn('stoodOut', { answer: ' ' })],
+    [turn('stoodOut', { answer: 1 as unknown as string })],
+    [turn('question', { line: null })],
+    [turn('stance', { line: ' ' })],
+    [turn('stance', { image: '[i]' })],
+    late(turn('bridge', { image: null })),
+    late(turn('bridge', { image: ' ' })),
+    late(turn('asking')),
+    [{ ...turn('stance'), more: 1 }],
+    [{ kind: 'stance', line: null, image: null }],
+    [turn('readings' as Kind)],
+  ]) {
+    assert.equal(turnsOf(bad), null, JSON.stringify(bad));
+  }
+});
+
+test("an opening's request: the night, its turns in order, kept", () => {
+  assert.deepEqual(parseOpening(opening()), { request: { lang: 'en', dreams: ['a'], turns: [], kept: [] } });
+  const turns = [turn('stoodOut'), turn('question'), turn('stance')];
+  assert.deepEqual(parseOpening(opening({ turns, kept: ['k'] })), {
+    request: { lang: 'en', dreams: ['a'], turns, kept: ['k'] },
+  });
+  for (const body of ['', '[]', opening({ turns: undefined }), opening({ turns: [turn('asking')] }),
+    opening({ turns: [turn('question', { answer: '' })] }), opening({ kept: 'k' }), opening({ dreams: [] }),
+    opening({ lang: 'de' }), opening({ id: 'x' })]) {
+    assert.deepEqual(parseOpening(body), { refused: 400 }, body);
+  }
+  assert.deepEqual(parseOpening(`${opening({ dreams: ['a'.repeat(MIRROR_LIMIT)] })}`), { refused: 413 });
+});
+
+const kinds = (...k: Kind[]): Turn[] => k.map((x) => turn(x));
+const next = (kind: (typeof NEXT_KINDS)[number]) => ({ kind, line: null, image: null });
+
+test('the order: what stood out, questions, stance, asking, bridge, readings', () => {
+  assert.ok(follows([], next('stoodOut')));
+  assert.ok(follows([], { kind: 'question', line: '[q]', image: null }));
+  assert.ok(follows(kinds('stoodOut'), { kind: 'question', line: '[q]', image: null }));
+  assert.ok(follows(kinds('question'), { kind: 'question', line: '[q]', image: null }));
+  assert.ok(follows(kinds('stoodOut', 'question'), next('stance')));
+  assert.ok(follows(kinds('stoodOut'), next('stance')));
+  assert.ok(follows(kinds('stance'), next('asking')));
+  assert.ok(follows(kinds('stance', 'asking'), { kind: 'bridge', line: null, image: '[i]' }));
+  assert.ok(follows(kinds('stance', 'asking'), next('readings')));
+  assert.ok(follows(kinds('stance', 'asking', 'bridge'), next('readings')));
+});
+
+test('what stood out: first, or once more when the questions end', () => {
+  assert.ok(follows(kinds('stoodOut', 'question'), next('stoodOut')));
+  assert.ok(follows(kinds('question'), next('stoodOut')));
+  assert.ok(!follows(kinds('stoodOut'), next('stoodOut')));
+  assert.ok(!follows(kinds('question', 'stoodOut', 'question'), next('stoodOut')));
+  assert.ok(!follows(kinds('question', 'stoodOut'), { kind: 'question', line: '[q]', image: null }));
+  assert.ok(follows(kinds('question', 'stoodOut'), next('stance')));
+});
+
+test('nothing out of order, and nothing twice', () => {
+  for (const [before, kind] of [
+    [[], 'asking'],
+    [[], 'bridge'],
+    [[], 'readings'],
+    [['stance'], 'stance'],
+    [['stance'], 'question'],
+    [['stance'], 'readings'],
+    [['stance', 'asking'], 'stance'],
+    [['stance', 'asking', 'bridge'], 'bridge'],
+    [['stoodOut'], 'asking'],
+  ] as const) {
+    const n = kind === 'bridge' ? { kind, line: null, image: '[i]' } : next(kind);
+    assert.ok(!follows(kinds(...before), n), `${before.join()} ${kind}`);
+  }
+});
+
+test("the model's next turn: kind, line or null, image", () => {
+  const n = (x: unknown) => JSON.stringify({ next: x });
+  assert.deepEqual(parseNext(n(next('stance'))), next('stance'));
+  assert.deepEqual(parseNext(n({ kind: 'question', line: '[q]', image: null })), { kind: 'question', line: '[q]', image: null });
+  assert.deepEqual(parseNext(n(next('readings'))), next('readings'));
+  assert.deepEqual(parseNext(n({ kind: 'bridge', line: null, image: '[i]' })), { kind: 'bridge', line: null, image: '[i]' });
+  for (const text of ['x', '[]', n(null), n({ kind: 'question', line: null, image: null }),
+    n({ kind: 'bridge', line: null, image: null }), n({ kind: 'readings', line: '[x]', image: null }),
+    n({ kind: 'other', line: null, image: null }), n({ ...next('stance'), more: 1 }),
+    JSON.stringify({ next: next('stance'), more: 1 }), n({ kind: 'stance', line: '', image: null })]) {
+    assert.equal(parseNext(text), null, text);
+  }
+});
+
+test("the opening's stand-in: two placeholder questions, the rest stand-in lines", () => {
+  assert.deepEqual(standInNext([]), next('stoodOut'));
+  assert.deepEqual(standInNext(['stoodOut']), { kind: 'question', line: '[STAND-IN · question 1]', image: null });
+  assert.deepEqual(standInNext(['stoodOut', 'question']), { kind: 'question', line: '[STAND-IN · question 2]', image: null });
+  assert.deepEqual(standInNext(['stoodOut', 'question', 'question']), next('stance'));
+  assert.deepEqual(standInNext(['stance']), next('asking'));
+  assert.deepEqual(standInNext(['stance', 'asking']), { kind: 'bridge', line: null, image: STAND_IN_IMAGE });
+  assert.deepEqual(standInNext(['stance', 'asking', 'bridge']), next('readings'));
+  assert.equal(STAND_IN_IMAGE, '[STAND-IN · image]');
+});
+
+test("the stand-in's whole walk follows the order", () => {
+  const done: Turn[] = [];
+  for (;;) {
+    const n = standInNext(done.map((t) => t.kind));
+    assert.ok(follows(done, n), n.kind);
+    if (n.kind === 'readings') break;
+    done.push({ ...n, kind: n.kind, answer: 'x' });
+  }
+  assert.deepEqual(done.map((t) => t.kind), ['stoodOut', 'question', 'question', 'stance', 'asking', 'bridge']);
+});
+
+test("the opening's stand-in reads the turns' kinds, never a word", async () => {
+  const request = { lang: 'en', dreams: ['A red door.'], turns: kinds('stoodOut'), kept: [] };
+  const one = await standInOpeningCaller({ model: 'stand-in-opening' }, { fixed: [], words: JSON.stringify(request) }, false);
+  assert.deepEqual(one, { text: JSON.stringify({ next: standInNext(['stoodOut']) }), usage: ZERO });
+  const other = { ...request, dreams: ['Another.'], turns: kinds('stoodOut').map((t) => ({ ...t, answer: 'b' })) };
+  const two = await standInOpeningCaller({ model: 'stand-in-opening' }, { fixed: [], words: JSON.stringify(other) }, false);
+  assert.deepEqual(two, one);
+  await assert.rejects(standInOpeningCaller({ model: 'stand-in-opening' }, { fixed: [], words: 'x' }, false));
+});
+
+test('a turn asked: the opening step, its prompt, one call', async () => {
+  const request = { lang: 'en' as const, dreams: ['A red door.'], turns: kinds('stoodOut'), kept: [] };
+  const seen: unknown[] = [];
+  const got = await openNight([{ name: 'B.md', text: 'two' }], request, async (step, p) => {
+    seen.push([step, p]);
+    return { text: JSON.stringify({ next: next('stance') }), call: { step, model: 'stand-in-opening', cost: 0, ...ZERO } };
+  });
+  assert.deepEqual(seen, [['opening', { fixed: ['two'], words: JSON.stringify(request) }]]);
+  assert.deepEqual(got, { next: next('stance'), usage: [{ step: 'opening', model: 'stand-in-opening', cost: 0, ...ZERO }] });
+});
+
+test('a next turn out of order or unreadable fails it', async () => {
+  const request = { lang: 'en' as const, dreams: ['a'], turns: kinds('stoodOut'), kept: [] };
+  for (const text of ['x', JSON.stringify({ next: next('asking') })]) {
+    const ask = async () => ({ text, call: { step: 'opening' as const, model: 'stand-in' as const, cost: 0, ...ZERO } });
+    await assert.rejects(openNight([], request, ask), text);
+  }
+});
diff --git a/server/test/reading.test.ts b/server/test/reading.test.ts
--- a/server/test/reading.test.ts
+++ b/server/test/reading.test.ts
@@ -123,3 +123,15 @@ test('an answer that is not readings fails the night', async () => {
     })),
   );
 });
+
+// The opening's turns reach the readings (D164): passed in the prompt's
+// words, last; in order and whole, or the request is refused.
+test("a night's turns go with it, in order and whole", () => {
+  const t = (kind: string, line: string | null = null) => ({ kind, line, image: null, answer: 'A red door.' });
+  const turns = [t('stoodOut'), t('question', '[q]'), t('stance')];
+  assert.deepEqual(parseReading(night({ turns })), { request: { lang: 'en', dreams: ['a', 'b'], kept: [], turns } });
+  assert.deepEqual(parseReading(night({ turns: [] })), { request: { lang: 'en', dreams: ['a', 'b'], kept: [], turns: [] } });
+  for (const bad of [null, 'x', [t('asking')], [t('question')], [{ ...t('stance'), answer: '' }]]) {
+    assert.deepEqual(parseReading(night({ turns: bad })), { refused: 400 }, JSON.stringify(bad));
+  }
+});
diff --git a/server/test/safe-log.test.ts b/server/test/safe-log.test.ts
--- a/server/test/safe-log.test.ts
+++ b/server/test/safe-log.test.ts
@@ -35,6 +35,12 @@ test('the events are these', () => {
     'paintingRefused',
     'paintingFailed',
     'instructionsStatus',
+    'mirrorGiven',
+    'mirrorRefused',
+    'mirrorFailed',
+    'openingGiven',
+    'openingRefused',
+    'openingFailed',
   ]);
 });
 
diff --git a/tool/server_mutations.py b/tool/server_mutations.py
--- a/tool/server_mutations.py
+++ b/tool/server_mutations.py
@@ -1,4 +1,4 @@
-# The server's mutation checks (D43 Q3; S17 to S30, D71; S31 to S85, D135, D138, D139, D141, D144; S86 to S109, D147; S110 to S138, D152; S139 to S161, head's message 33; S162 to S178, head's message 34; S179 and S180, the review, D91; S181 to S206, D162; S207, the review, D91; S208 to S222, head's message 35), run by hand from the repository
+# The server's mutation checks (D43 Q3; S17 to S30, D71; S31 to S85, D135, D138, D139, D141, D144; S86 to S109, D147; S110 to S138, D152; S139 to S161, head's message 33; S162 to S178, head's message 34; S179 and S180, the review, D91; S181 to S206, D162; S207, the review, D91; S208 to S222, head's message 35; S223 to S276, D164), run by hand from the repository
 # root: python3 -I -B tool/server_mutations.py
 # First the unbroken server, copied, must pass its type check and tests.
 # Then each row breaks one thing in a copy of server/ in the temporary
@@ -437,8 +437,8 @@ ROWS = [
     ('S151', 'src/instructions.ts', 'f.isFile() && ',
      '',
      'test', 'every .md file but the placeholder, in name order, unchanged'),
-    ('S152', 'src/door.ts', "'/feedback', '/reading', '/painting']",
-     "'/feedback', '/painting']",
+    ('S152', 'src/door.ts', "'/feedback', '/reading', '/painting',",
+     "'/feedback', '/painting',",
      'test', 'a reading: 200, the readings, the night as sent, its count'),
     ('S153', 'src/door.ts', "safeLog('readingGiven', [read.readings.length]);",
      "safeLog('readingGiven');",
@@ -570,14 +570,14 @@ ROWS = [
      'test', 'a painting: 200, the JPEG as base64, its cost, nothing sent'),
     ('S198', 'src/door.ts', 'failure instanceof PaintingFailure ? failure.code : -7', 'failure instanceof PaintingFailure ? -7 : -7',
      'test', 'a painting failing: 502 and its code, never its message'),
-    ('S199', 'src/door.ts', "'/reading', '/painting']", "'/reading']",
+    ('S199', 'src/door.ts', "'/reading', '/painting', '/mirror'", "'/reading', '/mirror'",
      'test', 'a painting: 200, the JPEG as base64, its cost, nothing sent'),
     ('S200', 'src/door.ts', 'deps.readParameter(BFL_KEY_PARAMETER)', 'deps.readParameter(BFL_KEY_PARAMETER.slice(1))',
      'test', 'a painting: 200, the JPEG as base64, its cost, nothing sent'),
     ('S201', 'src/handler.ts', 'paint(send, bflKey, clock, scene)', 'paint(send, bflKey.slice(1), clock, scene)',
      'test', "a painting: the scenery stand-in's scene, BFL's key, the tagged JPEG"),
     ('S202', 'src/models.ts', "scenery: 'stand-in-scenery',", "scenery: 'stand-in',",
-     'test', 'the steps, and one setting naming each step its model'),
+     'test', 'the models are switched off: every step has its stand-in'),
     ('S203', 'src/models.ts', 'text: STAND_IN_SCENERY,', 'text: STAND_IN_TEXT,',
      'test', 'the scenery stand-in: one fixed scene, zero tokens, whatever asked'),
     ('S204', 'src/hosts.ts', "'api.eu.soniox.com', 'api.eu.bfl.ai']", "'api.eu.soniox.com']",
@@ -618,8 +618,122 @@ ROWS = [
     ('S221', 'src/handler.ts', '() => instructionsStatus(INSTRUCTIONS),',
      "() => (instructionsStatus(INSTRUCTIONS) === 'awaiting' ? 'draft' : 'approved'),",
      'test', 'the handler reads with the stand-in, and the instructions once'),
-    ('S222', 'src/safe-log.ts', "  'instructionsStatus',\n] as const;", '] as const;',
+    ('S222', 'src/safe-log.ts', "  'instructionsStatus',\n  // The mirror", '  // The mirror',
      'check', 'src/handler.ts'),
+    # The mirror and the opening: their requests, the order, the stand-ins, the routes (D164).
+    ('S223', 'src/turns.ts', "  if (image !== null && kind !== 'bridge') return false;\n", '',
+     'test', 'a turn: its kind, line, image and a non-blank answer'),
+    ('S224', 'src/turns.ts', "if (kind === 'question') return line !== null;", "if (kind === 'question') return true;",
+     'test', 'a turn: its kind, line, image and a non-blank answer'),
+    ('S225', 'src/turns.ts', 'return line !== null || image !== null;', 'return true;',
+     'test', 'a turn: its kind, line, image and a non-blank answer'),
+    ('S226', 'src/turns.ts', "if (kind === 'readings') return line === null;", "if (kind === 'readings') return true;",
+     'test', "the model's next turn: kind, line or null, image"),
+    ('S227', 'src/turns.ts', "x.trim() !== ''", "x !== ''",
+     'test', 'a turn: its kind, line, image and a non-blank answer'),
+    ('S228', 'src/turns.ts', "(last === 'question' && !closed)", "(last === 'question' && closed === closed)",
+     'test', 'what stood out: first, or once more when the questions end'),
+    ('S229', 'src/turns.ts', "> kinds.indexOf('question')", "> kinds.lastIndexOf('question')",
+     'test', 'what stood out: first, or once more when the questions end'),
+    ('S230', 'src/turns.ts', "(last === 'stoodOut' && !kinds.includes('question'))", "last === 'stoodOut'",
+     'test', 'what stood out: first, or once more when the questions end'),
+    ('S231', 'src/turns.ts', "last === 'stoodOut' || last === 'question';\n    case 'asking':",
+     "last === 'stoodOut' || last !== 'asking';\n    case 'asking':",
+     'test', 'nothing out of order, and nothing twice'),
+    ('S232', 'src/turns.ts', "      return last === 'stance';", '      return last !== undefined;',
+     'test', 'nothing out of order, and nothing twice'),
+    ('S233', 'src/turns.ts', "      return last === 'asking';\n    case 'readings':",
+     "      return last !== undefined;\n    case 'readings':",
+     'test', 'nothing out of order, and nothing twice'),
+    ('S234', 'src/turns.ts', "return last === 'asking' || last === 'bridge';", 'return last !== undefined;',
+     'test', 'nothing out of order, and nothing twice'),
+    ('S235', 'src/turns.ts', '    if (!follows(turns, turn)) return null;\n', '',
+     'test', "an opening's request: the night, its turns in order, kept"),
+    ('S236', 'src/turns.ts', '!filled(answer)', "typeof answer !== 'string'",
+     'test', 'a turn: its kind, line, image and a non-blank answer'),
+    ('S237', 'src/turns.ts', '!== TURN_KEYS)', '!== TURN_KEYS && Object.keys(t).length < 4)',
+     'test', 'a turn: its kind, line, image and a non-blank answer'),
+    ('S238', 'src/opening.ts', 'if (body.length > MIRROR_LIMIT) return 413;', 'if (body.length > MIRROR_LIMIT + 1) return 413;',
+     'test', 'a mirror request over the limit: 413, unread'),
+    ('S239', 'src/opening.ts', "objectOf(body, ['lang', 'dreams']);", "objectOf(body, ['lang', 'dreams', 'kept']);",
+     'test', "a mirror's request: the language and the dreams, nothing else"),
+    ('S240', 'src/opening.ts', "x.length > 0 && x.every((d) => d.trim() !== '')", 'x.length > 0',
+     'test', "a mirror's request: the language and the dreams, nothing else"),
+    ('S241', 'src/opening.ts', 'dreams.length === count ? dreams', 'dreams.length >= count ? dreams',
+     'test', 'a mirror answer not of the night fails it'),
+    ('S242', 'src/opening.ts', 'return Object.keys(json).join() === key ? json[key] : undefined;', 'return json[key];',
+     'test', "the mirror's answer: as many dreams, none blank, or null"),
+    ('S243', 'src/opening.ts', "const turns = turnsOf(json['turns']);", "const turns = turnsOf(json['turns']) ?? [];",
+     'test', "an opening's request: the night, its turns in order, kept"),
+    ('S244', 'src/opening.ts', 'const { kept = [] } = json;', "const { kept = ['x'] } = json;",
+     'test', "an opening's request: the night, its turns in order, kept"),
+    ('S245', 'src/opening.ts', 'promptOf(instructions, request));\n  const dreams',
+     'promptOf(instructions.slice(1), request));\n  const dreams',
+     'test', 'a night mirrored: the mirror step, its prompt, one call'),
+    ('S246', 'src/opening.ts', "await ask('mirror',", "await ask('opening',",
+     'test', 'a night mirrored: the mirror step, its prompt, one call'),
+    ('S247', 'src/opening.ts', 'parseMirrored(text, request.dreams.length)', 'parseMirrored(text, request.dreams.length + 1)',
+     'test', 'a night mirrored: the mirror step, its prompt, one call'),
+    ('S248', 'src/opening.ts', 'if (next === null || !follows(request.turns, next))', 'if (next === null)',
+     'test', 'a next turn out of order or unreadable fails it'),
+    ('S249', 'src/opening.ts', "await ask('opening',", "await ask('readings',",
+     'test', 'a turn asked: the opening step, its prompt, one call'),
+    ('S250', 'src/opening.ts', '&& asked < 2) {', '&& asked < 3) {',
+     'test', "the opening's stand-in: two placeholder questions, the rest stand-in lines"),
+    ('S251', 'src/opening.ts', '${asked + 1}', '${asked}',
+     'test', "the opening's stand-in: two placeholder questions, the rest stand-in lines"),
+    ('S252', 'src/opening.ts', "if (last === 'stance')", "if (last === 'bridge')",
+     'test', "the opening's stand-in: two placeholder questions, the rest stand-in lines"),
+    ('S253', 'src/opening.ts', 'image: STAND_IN_IMAGE }', 'image: null }',
+     'test', "the opening's stand-in: two placeholder questions, the rest stand-in lines"),
+    ('S254', 'src/opening.ts', "STAND_IN_IMAGE = '[STAND-IN · image]';", "STAND_IN_IMAGE = '[image]';",
+     'test', "the opening's stand-in: two placeholder questions, the rest stand-in lines"),
+    ('S255', 'src/opening.ts', 'JSON.stringify({ dreams }),', 'JSON.stringify({ dreams: dreams.slice(1) }),',
+     'test', "the mirror's stand-in hands each dream back word for word"),
+    ('S256', 'src/opening.ts', '(t as { kind: Kind }).kind);', '(t as { kind: Kind }).kind).slice(1);',
+     'test', "the opening's stand-in reads the turns' kinds, never a word"),
+    ('S257', 'src/opening.ts', '!shaped(kind as Kind, line, image)', '!shaped(kind as Kind, line, null)',
+     'test', "the model's next turn: kind, line or null, image"),
+    ('S258', 'src/opening.ts', '!== NEXT_KEYS)', '!== NEXT_KEYS && Object.keys(next).length < 3)',
+     'test', "the model's next turn: kind, line or null, image"),
+    ('S259', 'src/door.ts', "'/mirror', '/opening']", "'/mirror']",
+     'test', 'an opening: 200, the next turn, its calls, two numbers'),
+    ('S260', 'src/door.ts', "if (path === '/mirror')", "if (path === '/mirrors')",
+     'test', 'a mirror: 200, the dreams, its calls, its count'),
+    ('S261', 'src/door.ts', "safeLog('mirrorGiven', [mirrored.dreams.length]);", "safeLog('mirrorGiven', [0]);",
+     'test', 'a mirror: 200, the dreams, its calls, its count'),
+    ('S262', 'src/door.ts', 'NEXT_KINDS.indexOf(opened.next.kind)', 'NEXT_KINDS.indexOf(opened.next.kind) + 1',
+     'test', 'an opening: 200, the next turn, its calls, two numbers'),
+    ('S263', 'src/door.ts', '{ next: opened.next, usage: opened.usage }', '{ next: opened.next }',
+     'test', 'an opening: 200, the next turn, its calls, two numbers'),
+    ('S264', 'src/door.ts', '{ dreams: mirrored.dreams, usage: mirrored.usage }', '{ dreams: mirrored.dreams }',
+     'test', 'a mirror: 200, the dreams, its calls, its count'),
+    ('S265', 'src/door.ts', "safeLog('openingRefused', [parsed.refused]);", "safeLog('openingRefused', [400]);",
+     'test', 'an opening: refused, nothing asked, its status logged'),
+    ('S266', 'src/door.ts', "safeLog('mirrorFailed');\n    return { statusCode: 502 };",
+     "safeLog('mirrorFailed');\n    return { statusCode: 500 };",
+     'test', 'a mirror: the model failing: 502 and a code'),
+    ('S267', 'src/door.ts', "safeLog('openingFailed');\n    return { statusCode: 502 };",
+     "safeLog('openingFailed');\n    return { statusCode: 500 };",
+     'test', 'an opening: the model failing: 502 and a code'),
+    ('S268', 'src/handler.ts', "instructionsFor('mirror', all(), letters)", "instructionsFor('opening', all(), letters)",
+     'test', 'the mirror and the opening each get their letter only'),
+    ('S269', 'src/handler.ts', "instructionsFor('opening', all(), letters)", "instructionsFor('mirror', all(), letters)",
+     'test', 'the mirror and the opening each get their letter only'),
+    ('S270', 'src/handler.ts', "'stand-in-opening': standInOpeningCaller,", "'stand-in-opening': standInMirrorCaller || standInOpeningCaller,",
+     'test', "the opening: the opening's stand-in asks its first question"),
+    ('S271', 'src/models.ts', "mirror: 'stand-in-mirror',", "mirror: 'stand-in',",
+     'test', 'the models are switched off: every step has its stand-in'),
+    ('S272', 'src/models.ts', 'const caller = deps.callers[choice.model];', 'const caller = deps.callers[choice.model] ?? standInCaller;',
+     'test', 'a model with no caller: the call fails, nothing logged'),
+    ('S273', 'src/reading.ts', '{ request: { lang, dreams, kept, turns } }', '{ request: { lang, dreams, kept } }',
+     'test', "a night's turns go with it, in order and whole"),
+    ('S274', 'src/reading.ts', '? { refused: 400 } :', '? { request: { lang, dreams, kept } } :',
+     'test', "a night's turns go with it, in order and whole"),
+    ('S275', 'src/reading.ts', "'kept', 'turns']);", "'kept']);",
+     'test', "a night's turns go with it, in order and whole"),
+    ('S276', 'src/safe-log.ts', "  'openingFailed',\n] as const;", '] as const;',
+     'check', 'src/door.ts'),
 ]
 
 
~~~~

Checks: `npm run check` clean; `npm test`: `ℹ tests 245`, `ℹ fail 0`. Rows S199 and S223 to S276, with every
existing row on the nine changed `src/` files and S1 to S3 and S161: `134 run, 134 caught` (eight first missed or did not apply, all repaired in the rows, not the code: S152, S199 and S222 followed the moved lines; S202 named the test that still sees it; S237, S241, S258 and S270 left a name unused or changed nothing, and were rewritten to break behaviour).

Commit:

```
git add server/src server/test tool/server_mutations.py && git commit -m "$(cat <<'EOF'
Server: POST /mirror and POST /opening with their stand-ins, the opening's order in code; the readings take the turns (D164)

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
EOF
)"
```

### Task 4 · App: the night file version 4, the opening kept in the night (D164 item 2; storage change)

Changed: `app/lib/journal/night.dart`, `app/lib/journal/journal.dart`; tests `app/test/journal/night_test.dart`,
`app/test/journal/journal_store_test.dart`, `app/test/readings/readings_test.dart`; rows in `tool/app_mutations.py`.

In plain words: a night's file becomes version 4. It gains one field, `opening`: null before Start Interpretation
and after a failed one; while the mirror is being corrected, `{"mirror": [the read-back as it stands], "turns": [],
"now": false}`; after "Looks right", `{"mirror": null, "turns": [...], "now": ...}`, each turn
`{"kind", "line", "image", "answer"}` (`kind` one of `stoodOut`, `question`, `stance`, `asking`, `bridge`; `line`
null where the founder's stand-in for its kind shows; `image` only on a bridge, and always on a bridge whose line is
the stand-in; `answer` null only on the last turn, asked and not yet answered); `now`: Interpret Now was chosen. A
question always has its line. A read night keeps the opening it was read with (C2; D164 item 2), past the mirror.
The calls' counts (`usage`) may now sit beside an opening as well as beside readings. Versions 1, 2 and 3 still
read, with no opening and nothing else changed, and are written as version 4 when next saved; an opening in a
version 1 to 3 file, or a misshapen one in version 4, makes the file unreadable (`decodeNight` null, the night
skipped with `journalFileSkipped` as before, its file untouched). `Journal.keepOpening(id, opening, {usage,
dreams})` keeps an opening in an unread night (null drops it, and its counts with it); with `dreams`, the mirror is
confirmed: the night's told dreams become those, its waiting recordings after them in their order. A read night is
left as it is. `keepReadings` gains `opening:`.

Test first: the tests alone, `92 issues found`, `+825 -6` (measured on the replay). Then the block:

**The block:**

~~~~diff
diff --git a/app/lib/journal/journal.dart b/app/lib/journal/journal.dart
--- a/app/lib/journal/journal.dart
+++ b/app/lib/journal/journal.dart
@@ -127,10 +127,24 @@ final class Journal {
   }
 
   /// Keeps [readings] in night [id], which is then read (D155 item 2), with
-  /// their calls' [usage] where kept (head's message 34); a night already
-  /// read keeps its first. Returns whether the night was there.
-  Future<bool> keepReadings(String id, List<Reading> readings, {List<ModelUsage>? usage}) =>
-      _store.update(id, (n) => n.readings == null ? n.withReadings(readings, usage: usage) : n);
+  /// the [opening] they were read with (D164 item 2) and their calls'
+  /// [usage] where kept (head's message 34); a night already read keeps its
+  /// first. Returns whether the night was there.
+  Future<bool> keepReadings(String id, List<Reading> readings, {Opening? opening, List<ModelUsage>? usage}) =>
+      _store.update(
+          id, (n) => n.readings == null ? n.withOpening(opening).withReadings(readings, usage: usage) : n);
+
+  /// Keeps [opening] in unread night [id] (D164 item 2), null to drop it,
+  /// with the calls' [usage] where kept; with [dreams], the mirror is
+  /// confirmed: the night's told dreams become [dreams], its waiting
+  /// recordings after them in their order. A read night keeps the opening
+  /// it was read with. Returns whether the night was there.
+  Future<bool> keepOpening(String id, Opening? opening, {List<ModelUsage>? usage, List<String>? dreams}) =>
+      _store.update(id, (n) {
+        if (n.readings != null) return n;
+        final entries = dreams == null ? n.entries : [for (final d in dreams) Told(d), ...n.entries.whereType<Waiting>()];
+        return n.withEntries(entries).withOpening(opening, usage: usage);
+      });
 
   /// Night [id]'s personal painting, or null while it has none (D162).
   Future<Uint8List?> painting(String id) => _store.painting(id);
diff --git a/app/lib/journal/night.dart b/app/lib/journal/night.dart
--- a/app/lib/journal/night.dart
+++ b/app/lib/journal/night.dart
@@ -6,8 +6,12 @@
 // Q2): a dream may be a recording that waits on the phone to be turned
 // into text. Version 3 (D155 item 2): a read night holds its readings,
 // an unread one null; and, beside them, each model call's counts and cost
-// (head's message 34), in the builds that keep them, else null. Version 1
-// and 2 files still read, unread, and are written as version 3 when next
+// (head's message 34), in the builds that keep them, else null. Version 4
+// (D164 item 2): the night holds its opening (the mirror being corrected,
+// then each turn asked and the dreamer's answer to it), null before Start
+// Interpretation and after a failed one; the calls may sit beside an
+// opening as well as beside readings. Version 1 to 3 files still read,
+// with no opening, as they were, and are written as version 4 when next
 // saved.
 import 'dart:convert';
 import 'dart:math';
@@ -17,11 +21,12 @@ import 'package:flutter/foundation.dart';
 import '../words/lines.g.dart' show Lang;
 
 /// The file format's version, written in every night's file.
-const formatVersion = 3;
+const formatVersion = 4;
 
 /// The versions before it, still read (docs/workflow.md (c)).
 const _firstVersion = 1;
 const _secondVersion = 2;
+const _thirdVersion = 3;
 
 /// At most three readings a night (L3).
 const maxReadings = 3;
@@ -31,7 +36,10 @@ const _waitingKeys = {'waiting', 'from'};
 final _date = RegExp(r'^(\d{4})-(\d{2})-(\d{2})$');
 const _keys = {'version', 'id', 'firstRecorded', 'date', 'closes', 'lang', 'name', 'dreams'};
 const _readKeys = {..._keys, 'readings', 'usage'};
+const _openingKeys = {..._readKeys, 'opening'};
 const _readingKeys = {'lens', 'text'};
+const _openKeys = {'mirror', 'turns', 'now'};
+const _turnKeys = {'kind', 'line', 'image', 'answer'};
 const _usageKeys = {'step', 'model', 'input', 'output', 'cacheRead', 'cacheWrite', 'cost'};
 
 /// A new night's id: 128 bits from the system's secure source, as 32 hex
@@ -189,10 +197,89 @@ final class ModelUsage {
   int get hashCode => Object.hashAll(toJson().values);
 }
 
+/// What the opening asks, in its order (O12; main-path.md, The Opening):
+/// what stood out, a question, the stance, the asking, the bridge.
+enum TurnKind { stoodOut, question, stance, asking, bridge }
+
+bool _blank(String text) => text.trim().isEmpty;
+
+/// One turn of the opening: what the app asked and the dreamer's answer.
+/// [line] is the composed line, or null where the founder's stand-in for
+/// its kind shows (W1, W3, W4, W5); a question always has its line. Only a
+/// bridge has an [image], the word W5 names, and it has one when its line
+/// is the stand-in. [answer] is null while it waits for one.
+final class Turn {
+  Turn(this.kind, {this.line, this.image, this.answer}) {
+    if (line != null && _blank(line!) || kind == TurnKind.question && line == null) throw ArgumentError('line');
+    if (image != null && (kind != TurnKind.bridge || _blank(image!))) throw ArgumentError('image');
+    if (kind == TurnKind.bridge && line == null && image == null) throw ArgumentError('image');
+    if (answer != null && _blank(answer!)) throw ArgumentError('answer');
+  }
+
+  final TurnKind kind;
+  final String? line;
+  final String? image;
+  final String? answer;
+
+  /// The same turn, answered with [answer].
+  Turn withAnswer(String answer) => Turn(kind, line: line, image: image, answer: answer);
+
+  Map<String, Object?> toJson() => {'kind': kind.name, 'line': line, 'image': image, 'answer': answer};
+
+  @override
+  bool operator ==(Object other) =>
+      other is Turn && other.kind == kind && other.line == line && other.image == image && other.answer == answer;
+
+  @override
+  int get hashCode => Object.hash(kind, line, image, answer);
+}
+
+/// A night's opening (D164 item 2): while the mirror is corrected, its
+/// [mirror], the read-back as it stands, and no turn; once "Looks right",
+/// [mirror] is null and [turns] holds every turn asked, only the last
+/// waiting for its answer. [now]: Interpret Now was chosen.
+final class Opening {
+  Opening({List<String>? mirror, List<Turn> turns = const [], this.now = false})
+      : mirror = mirror == null ? null : List.unmodifiable(mirror),
+        turns = List.unmodifiable(turns) {
+    if (mirror != null && (mirror.isEmpty || mirror.any(_blank) || turns.isNotEmpty || now)) {
+      throw ArgumentError('mirror');
+    }
+    for (var i = 0; i < turns.length - 1; i++) {
+      if (turns[i].answer == null) throw ArgumentError('turns');
+    }
+  }
+
+  final List<String>? mirror;
+  final List<Turn> turns;
+  final bool now;
+
+  /// Whether the last turn asked waits for its answer.
+  bool get waiting => turns.isNotEmpty && turns.last.answer == null;
+
+  Map<String, Object?> toJson() => {
+    'mirror': mirror,
+    'turns': [for (final t in turns) t.toJson()],
+    'now': now,
+  };
+
+  @override
+  bool operator ==(Object other) =>
+      other is Opening &&
+      listEquals(other.mirror, mirror) &&
+      listEquals(other.turns, turns) &&
+      other.now == now;
+
+  @override
+  int get hashCode =>
+      Object.hash(switch (mirror) { null => null, final m => Object.hashAll(m) }, Object.hashAll(turns), now);
+}
+
 final class Night {
   /// A night of [dreams] told in words, or of [entries] (told or waiting);
-  /// never both. Read when it holds [readings], one to three; [usage] only
-  /// beside them.
+  /// never both. Read when it holds [readings], one to three; its
+  /// [opening] while it is read and after; [usage] only beside either. A
+  /// read night's opening is past the mirror.
   Night({
     required this.id,
     required this.firstRecorded,
@@ -203,11 +290,13 @@ final class Night {
     List<String> dreams = const [],
     List<Dream>? entries,
     List<Reading>? readings,
+    this.opening,
     List<ModelUsage>? usage,
   }) : entries = List.unmodifiable(entries ?? [for (final d in dreams) Told(d)]),
        readings = readings == null ? null : List.unmodifiable(readings),
        usage = usage == null ? null : List.unmodifiable(usage) {
-    if (usage != null && readings == null) throw ArgumentError('usage');
+    if (usage != null && readings == null && opening == null) throw ArgumentError('usage');
+    if (readings != null && opening?.mirror != null) throw ArgumentError('opening');
     if (entries != null && dreams.isNotEmpty) throw ArgumentError('dreams');
     if (readings != null && (readings.isEmpty || readings.length > maxReadings)) throw ArgumentError('readings');
     final audio = [for (final e in this.entries) if (e is Waiting) e.audio];
@@ -245,8 +334,12 @@ final class Night {
   /// Its readings, in the order given, once read; null while unread.
   final List<Reading>? readings;
 
-  /// The model calls that made its readings, where the build keeps them
-  /// (SoulDreams Dev, the founder's); else null.
+  /// Its opening, from Start Interpretation on (D164 item 2); null before,
+  /// and after a failed one.
+  final Opening? opening;
+
+  /// The model calls that made its opening and readings, where the build
+  /// keeps them (SoulDreams Dev, the founder's); else null.
   final List<ModelUsage>? usage;
 
   /// The dreams told in words, in order.
@@ -262,9 +355,11 @@ final class Night {
       name: name,
       entries: entries,
       readings: readings,
+      opening: opening,
       usage: usage);
 
-  /// The same night, read: holding [readings], and [usage] if kept.
+  /// The same night, read: holding [readings], and [usage] if kept; its
+  /// opening as it was.
   Night withReadings(List<Reading> readings, {List<ModelUsage>? usage}) => Night(
       id: id,
       firstRecorded: firstRecorded,
@@ -274,6 +369,20 @@ final class Night {
       name: name,
       entries: entries,
       readings: readings,
+      opening: opening,
+      usage: usage);
+
+  /// The same night holding [opening] and [usage] (both replaced).
+  Night withOpening(Opening? opening, {List<ModelUsage>? usage}) => Night(
+      id: id,
+      firstRecorded: firstRecorded,
+      date: date,
+      closes: closes,
+      lang: lang,
+      name: name,
+      entries: entries,
+      readings: readings,
+      opening: opening,
       usage: usage);
 
   /// The same night holding [dreams], all told, instead.
@@ -290,11 +399,12 @@ final class Night {
       other.name == name &&
       listEquals(other.entries, entries) &&
       listEquals(other.readings, readings) &&
+      other.opening == opening &&
       listEquals(other.usage, usage);
 
   @override
   int get hashCode => Object.hash(id, firstRecorded, date, closes, lang, name, Object.hashAll(entries),
-      switch (readings) { null => null, final r => Object.hashAll(r) },
+      switch (readings) { null => null, final r => Object.hashAll(r) }, opening,
       switch (usage) { null => null, final u => Object.hashAll(u) });
 }
 
@@ -321,6 +431,7 @@ Uint8List encodeNight(Night n) => utf8.encode(jsonEncode({
         final readings => [for (final r in readings) {'lens': r.lens, 'text': r.text}],
       },
       'usage': n.usage?.map((u) => u.toJson()).toList(),
+      'opening': n.opening?.toJson(),
     }));
 
 // One dream as its file holds it: words, or (from version 2) a waiting
@@ -352,8 +463,42 @@ Dream? _dreamOf(Object? x, int version) {
   return (readings,);
 }
 
-// A version-3 file's usage: (null,) for none; null when it is not a list of
-// whole calls, or held by an unread night.
+// One turn as its file holds it, or null when it is not one whole turn.
+Turn? _turnOf(Object? x) {
+  if (x is! Map<String, Object?> || !setEquals(x.keys.toSet(), _turnKeys)) return null;
+  if (x case {'kind': final String kind, 'line': final String? line, 'image': final String? image,
+      'answer': final String? answer}) {
+    final k = TurnKind.values.where((v) => v.name == kind).firstOrNull;
+    if (k == null) return null;
+    try {
+      return Turn(k, line: line, image: image, answer: answer);
+    } on ArgumentError {
+      return null;
+    }
+  }
+  return null;
+}
+
+// A version-4 file's opening: (null,) for none; null when it is not one
+// whole opening, or a read night's held at its mirror.
+(Opening?,)? _openingOf(Object? x, bool read) {
+  if (x == null) return (null,);
+  if (x is! Map<String, Object?> || !setEquals(x.keys.toSet(), _openKeys)) return null;
+  if (x case {'mirror': final List<Object?>? mirror, 'turns': final List<Object?> list, 'now': final bool now}) {
+    if (mirror != null && (read || mirror.any((m) => m is! String))) return null;
+    final turns = [for (final t in list) _turnOf(t)];
+    if (turns.contains(null)) return null;
+    try {
+      return (Opening(mirror: mirror?.cast<String>(), turns: turns.cast<Turn>(), now: now),);
+    } on ArgumentError {
+      return null;
+    }
+  }
+  return null;
+}
+
+// A version-3 or 4 file's usage: (null,) for none; null when it is not a
+// list of whole calls, or held by a night neither read nor opened.
 (List<ModelUsage>?,)? _usageOf(Object? x, bool read) {
   if (x == null) return (null,);
   if (x is! List<Object?> || !read) return null;
@@ -362,7 +507,7 @@ Dream? _dreamOf(Object? x, int version) {
 }
 
 /// The night in [bytes], or null when they are not a whole night of
-/// version 1, 2 or 3. Nothing is guessed or repaired.
+/// version 1, 2, 3 or 4. Nothing is guessed or repaired.
 Night? decodeNight(Uint8List bytes) {
   final Object? json;
   try {
@@ -371,8 +516,14 @@ Night? decodeNight(Uint8List bytes) {
     return null;
   }
   if (json is! Map<String, Object?>) return null;
-  // Only version 3 holds the readings' field (D155 item 2).
-  if (!setEquals(json.keys.toSet(), json['version'] == formatVersion ? _readKeys : _keys)) return null;
+  // Only versions 3 and 4 hold the readings' field (D155 item 2), and only
+  // version 4 the opening's (D164 item 2).
+  final keys = switch (json['version']) {
+    formatVersion => _openingKeys,
+    _thirdVersion => _readKeys,
+    _ => _keys,
+  };
+  if (!setEquals(json.keys.toSet(), keys)) return null;
   if (json
       case {
         'version': final int version,
@@ -388,7 +539,9 @@ Night? decodeNight(Uint8List bytes) {
     final shut = DateTime.tryParse(closes);
     final d = _date.firstMatch(date);
     final language = Lang.values.where((l) => l.name == lang).firstOrNull;
-    if (version != formatVersion && version != _secondVersion && version != _firstVersion) return null;
+    if (version != formatVersion && version != _thirdVersion && version != _secondVersion && version != _firstVersion) {
+      return null;
+    }
     if (!_id.hasMatch(id) || at == null || !at.isUtc || d == null || language == null) return null;
     if (shut == null || !shut.isUtc || !shut.isAfter(at) || shut.difference(at) > maxOpen) return null;
     final (y, m, day) = (int.parse(d[1]!), int.parse(d[2]!), int.parse(d[3]!));
@@ -397,9 +550,11 @@ Night? decodeNight(Uint8List bytes) {
     if (entries.contains(null)) return null;
     final audio = [for (final e in entries) if (e is Waiting) e.audio];
     if (audio.toSet().length != audio.length) return null;
-    final read = version == formatVersion ? _readingsOf(json['readings']) : (null,);
+    final read = version >= _thirdVersion ? _readingsOf(json['readings']) : (null,);
     if (read == null) return null;
-    final used = version == formatVersion ? _usageOf(json['usage'], read.$1 != null) : (null,);
+    final opened = version == formatVersion ? _openingOf(json['opening'], read.$1 != null) : (null,);
+    if (opened == null) return null;
+    final used = version >= _thirdVersion ? _usageOf(json['usage'], read.$1 != null || opened.$1 != null) : (null,);
     if (used == null) return null;
     return Night(
       id: id,
@@ -410,6 +565,7 @@ Night? decodeNight(Uint8List bytes) {
       name: name,
       entries: entries.cast<Dream>(),
       readings: read.$1,
+      opening: opened.$1,
       usage: used.$1,
     );
   }
diff --git a/app/test/journal/journal_store_test.dart b/app/test/journal/journal_store_test.dart
--- a/app/test/journal/journal_store_test.dart
+++ b/app/test/journal/journal_store_test.dart
@@ -120,14 +120,16 @@ void main() {
   });
 
   // docs/workflow.md (c); D155 item 2: a journal of an older version reads
-  // whole and unread; a save rewrites only the night saved, as version 3.
-  for (final version in [1, 2]) {
+  // whole, as it was; a save rewrites only the night saved, as version 4.
+  for (final version in [1, 2, 3]) {
     test('a version-$version journal reads whole; one save rewrites one night', () async {
       final nights = nightsFromFixtures();
       await files.open();
       for (final n in nights) {
         final json = {...jsonDecode(utf8.decode(encodeNight(n))) as Map<String, Object?>, 'version': version};
-        await files.write(JournalStore.fileOf(n.id), utf8.encode(jsonEncode(json..remove('readings')..remove('usage'))));
+        json.remove('opening');
+        if (version < 3) json..remove('readings')..remove('usage');
+        await files.write(JournalStore.fileOf(n.id), utf8.encode(jsonEncode(json)));
       }
       final before = files.everything();
       final store = await JournalStore.open(files);
@@ -142,7 +144,7 @@ void main() {
       for (final n in nights) {
         final name = JournalStore.fileOf(n.id);
         if (n == nights[1]) {
-          expect(jsonDecode(utf8.decode(after[name]!))['version'], 3);
+          expect(jsonDecode(utf8.decode(after[name]!))['version'], 4);
         } else {
           expect(listEquals(after[name], before[name]), isTrue, reason: name);
         }
@@ -229,7 +231,7 @@ void main() {
     final (kept, old, damaged, loose) = ('1' * 32, '2' * 32, '3' * 32, '4' * 32);
     await files.write(JournalStore.fileOf(first.id), encodeNight(first.withEntries([Waiting(kept), Waiting(old, 64)])));
     final unreadable = utf8.decode(encodeNight(second.withEntries([Waiting(damaged)])));
-    final damagedBytes = utf8.encode(unreadable.replaceFirst('"version":3', '"version":4'));
+    final damagedBytes = utf8.encode(unreadable.replaceFirst('"version":4', '"version":5'));
     await files.write(JournalStore.fileOf(second.id), damagedBytes);
     for (final name in [
       JournalStore.audioOf(kept, 0),
@@ -396,7 +398,7 @@ void main() {
       'night-${'b' * 32}.json': Uint8List.fromList([0xff, 0xfe, 0x00]),
       'night-${'c' * 32}.json': wrongId,
       // Under its own id, so only the damage (an unknown version) refuses it.
-      JournalStore.fileOf(third.id): utf8.encode(utf8.decode(encodeNight(third)).replaceFirst('"version":3', '"version":4')),
+      JournalStore.fileOf(third.id): utf8.encode(utf8.decode(encodeNight(third)).replaceFirst('"version":4', '"version":5')),
     };
     for (final MapEntry(:key, :value) in bad.entries) {
       await files.write(key, value);
diff --git a/app/test/journal/night_test.dart b/app/test/journal/night_test.dart
--- a/app/test/journal/night_test.dart
+++ b/app/test/journal/night_test.dart
@@ -1,5 +1,5 @@
-// A night and its file format: version 3 written, versions 1 and 2 still
-// read (D49 b; D92, D93 Q2; D155 item 2; docs/workflow.md (c)).
+// A night and its file format: version 4 written, versions 1 to 3 still
+// read (D49 b; D92, D93 Q2; D155 item 2; D164 item 2; docs/workflow.md (c)).
 import 'dart:convert';
 import 'dart:math';
 import 'dart:typed_data';
@@ -16,10 +16,22 @@ Uint8List bytesOf(Map<String, Object?> json) => utf8.encode(jsonEncode(json));
 
 /// The night as a version-1 file held it: the same fields, version 1, the
 /// dreams as words only, no readings or usage.
-Uint8List versionOne(Night n) => bytesOf({...fields(n), 'version': 1}..remove('readings')..remove('usage'));
+Uint8List versionOne(Night n) =>
+    bytesOf({...fields(n), 'version': 1}..remove('readings')..remove('usage')..remove('opening'));
 
 /// The night as a version-2 file held it: version 2, no readings or usage.
-Uint8List versionTwo(Night n) => bytesOf({...fields(n), 'version': 2}..remove('readings')..remove('usage'));
+Uint8List versionTwo(Night n) =>
+    bytesOf({...fields(n), 'version': 2}..remove('readings')..remove('usage')..remove('opening'));
+
+/// The night as a version-3 file held it: version 3, no opening.
+Uint8List versionThree(Night n) => bytesOf({...fields(n), 'version': 3}..remove('opening'));
+
+/// An opening made up for the tests: placeholders, never a dreamer's words.
+Opening opening({bool answered = true}) => Opening(turns: [
+  Turn(TurnKind.stoodOut, answer: '[stood out]'),
+  Turn(TurnKind.question, line: '[question]', answer: '[answer]'),
+  Turn(TurnKind.bridge, image: '[image]', answer: answered ? '[bridge]' : null),
+]);
 
 /// One model call's counts, made up for the tests.
 ModelUsage call([int input = 1200]) => ModelUsage(
@@ -46,13 +58,14 @@ void main() {
     }
   });
 
-  test('the file holds exactly the version-3 fields', () {
+  test('the file holds exactly the version-4 fields', () {
     final n = nightsFromFixtures().first;
     final json = fields(n);
     expect(json.keys.toSet(),
-        {'version', 'id', 'firstRecorded', 'date', 'closes', 'lang', 'name', 'dreams', 'readings', 'usage'});
-    expect(json['version'], 3);
+        {'version', 'id', 'firstRecorded', 'date', 'closes', 'lang', 'name', 'dreams', 'readings', 'usage', 'opening'});
+    expect(json['version'], 4);
     expect(json['readings'], isNull);
+    expect(json['opening'], isNull);
     expect(json['usage'], isNull);
     expect(json['id'], n.id);
     expect(json['firstRecorded'], '2026-10-12T06:40:00.000Z');
@@ -64,7 +77,7 @@ void main() {
 
   // docs/workflow.md (c): the old format loads, and the new one loses
   // nothing; every night, dream and field counted before and after.
-  test('every version-1 night reads whole and saves as version 3', () {
+  test('every version-1 night reads whole and saves as version 4', () {
     final nights = nightsFromFixtures();
     var dreams = 0;
     for (final n in nights) {
@@ -73,10 +86,11 @@ void main() {
       expect(read, n);
       expect(read!.readings, isNull);
       final saved = fields(read);
-      expect(saved['version'], 3);
-      expect(saved.keys.toSet(), {...old.keys, 'readings', 'usage'});
+      expect(saved['version'], 4);
+      expect(saved.keys.toSet(), {...old.keys, 'readings', 'usage', 'opening'});
       expect(saved['readings'], isNull);
       expect(saved['usage'], isNull);
+      expect(saved['opening'], isNull);
       for (final key in old.keys.where((k) => k != 'version')) {
         expect(saved[key], old[key], reason: '${n.id} $key');
       }
@@ -89,8 +103,8 @@ void main() {
 
   // docs/workflow.md (c), D155 item 2: every version-2 night, waiting
   // recordings among its dreams, reads whole and unread, and saves as
-  // version 3 losing nothing; every night, dream and field counted.
-  test('every version-2 night reads whole, unread, and saves as version 3', () {
+  // version 4 losing nothing; every night, dream and field counted.
+  test('every version-2 night reads whole, unread, and saves as version 4', () {
     final nights = [
       for (final (i, n) in nightsFromFixtures().indexed)
         i.isEven ? n : n.withEntries([...n.entries, Waiting(audioA, 2 * i)]),
@@ -104,8 +118,9 @@ void main() {
       expect(read, n);
       expect(read!.readings, isNull);
       final saved = fields(read);
-      expect(saved['version'], 3);
-      expect(saved.keys.toSet(), {...old.keys, 'readings', 'usage'});
+      expect(saved['version'], 4);
+      expect(saved.keys.toSet(), {...old.keys, 'readings', 'usage', 'opening'});
+      expect(saved['opening'], isNull);
       for (final key in old.keys.where((k) => k != 'version')) {
         expect(saved[key], old[key], reason: '${n.id} $key');
       }
@@ -117,6 +132,161 @@ void main() {
     expect(waiting, nights.length ~/ 2);
   });
 
+  // docs/workflow.md (c), D164 item 2: every version-3 night, read or not,
+  // with its calls or not, reads whole and saves as version 4 with no
+  // opening, losing nothing; every night, dream, reading and call counted.
+  test('every version-3 night reads whole and saves as version 4', () {
+    final nights = [
+      for (final (i, n) in nightsFromFixtures().indexed)
+        switch (i % 3) {
+          0 => n,
+          1 => n.withReadings(readings),
+          _ => n.withEntries([...n.entries, Waiting(audioA)]).withReadings(readings.take(1).toList(), usage: [call(i)]),
+        },
+    ];
+    var (dreams, kept, calls) = (0, 0, 0);
+    for (final n in nights) {
+      final old = jsonDecode(utf8.decode(versionThree(n))) as Map<String, Object?>;
+      expect(old['version'], 3);
+      final back = decodeNight(versionThree(n));
+      expect(back, n);
+      expect(back!.opening, isNull);
+      final saved = fields(back);
+      expect(saved['version'], 4);
+      expect(saved.keys.toSet(), {...old.keys, 'opening'});
+      expect(saved['opening'], isNull);
+      for (final key in old.keys.where((k) => k != 'version')) {
+        expect(saved[key], old[key], reason: '${n.id} $key');
+      }
+      dreams += back.entries.length;
+      kept += back.readings?.length ?? 0;
+      calls += back.usage?.length ?? 0;
+    }
+    expect(nights.length, inventedNights().length);
+    expect(dreams, inventedNights().fold<int>(0, (sum, n) => sum + n.dreams.length) + 1);
+    expect(kept, 7);
+    expect(calls, 1);
+  });
+
+  test('an opening in a version-1, 2 or 3 file is refused', () {
+    final json = fields(nightsFromFixtures().first.withOpening(opening()));
+    for (final version in [1, 2, 3]) {
+      expect(decodeNight(bytesOf({...json, 'version': version})), isNull, reason: '$version');
+    }
+    expect(decodeNight(bytesOf({...json, 'version': 4})), isNotNull);
+  });
+
+  test('an opening in progress keeps every turn through its file', () {
+    final n = nightsFromFixtures().first.withOpening(opening(answered: false), usage: [call()]);
+    expect(fields(n)['opening'], {
+      'mirror': null,
+      'turns': [
+        {'kind': 'stoodOut', 'line': null, 'image': null, 'answer': '[stood out]'},
+        {'kind': 'question', 'line': '[question]', 'image': null, 'answer': '[answer]'},
+        {'kind': 'bridge', 'line': null, 'image': '[image]', 'answer': null},
+      ],
+      'now': false,
+    });
+    final read = decodeNight(encodeNight(n))!;
+    expect(read, n);
+    expect(read.opening, opening(answered: false));
+    expect(read.readings, isNull);
+    expect(read.usage, [call()]);
+    expect(read == n.withOpening(opening(), usage: [call()]), isFalse);
+    expect(read == n.withOpening(opening(answered: false)), isFalse);
+  });
+
+  test('the mirror being corrected is kept, and only before any turn', () {
+    final mirror = Opening(mirror: ['[one]', '[two]']);
+    final n = nightsFromFixtures().first.withOpening(mirror);
+    expect(fields(n)['opening'], {'mirror': ['[one]', '[two]'], 'turns': <Object?>[], 'now': false});
+    expect(decodeNight(encodeNight(n)), n);
+    expect(() => Opening(mirror: ['[one]'], turns: [Turn(TurnKind.stoodOut)]),
+        throwsA(isA<ArgumentError>().having((e) => e.message, 'message', 'mirror')));
+    expect(() => Opening(mirror: []), throwsA(isA<ArgumentError>().having((e) => e.message, 'message', 'mirror')));
+    expect(() => Opening(mirror: [' ']), throwsA(isA<ArgumentError>().having((e) => e.message, 'message', 'mirror')));
+    expect(() => Opening(mirror: ['[one]'], now: true), throwsArgumentError);
+  });
+
+  test('a read night keeps its opening beside its readings', () {
+    final n = nightsFromFixtures().first.withOpening(opening()).withReadings(readings, usage: [call()]);
+    expect(n.opening, opening());
+    final read = decodeNight(encodeNight(n))!;
+    expect(read, n);
+    expect(read.opening, opening());
+    expect(read.withDreams(['y']).opening, opening());
+    final now = Opening(turns: [Turn(TurnKind.stoodOut)], now: true);
+    expect(decodeNight(encodeNight(n.withOpening(now)))!.opening!.now, isTrue);
+    expect(now == Opening(turns: [Turn(TurnKind.stoodOut)]), isFalse);
+    expect(() => n.withOpening(Opening(mirror: ['[one]'])), throwsA(isA<ArgumentError>().having((e) => e.message, 'message', 'opening')));
+  });
+
+  test('a turn: a question needs its line, a bridge its image', () {
+    expect(() => Turn(TurnKind.question), throwsA(isA<ArgumentError>().having((e) => e.message, 'message', 'line')));
+    expect(() => Turn(TurnKind.stance, line: ''), throwsA(isA<ArgumentError>().having((e) => e.message, 'message', 'line')));
+    expect(() => Turn(TurnKind.stance, image: '[x]'), throwsA(isA<ArgumentError>().having((e) => e.message, 'message', 'image')));
+    expect(() => Turn(TurnKind.bridge), throwsA(isA<ArgumentError>().having((e) => e.message, 'message', 'image')));
+    expect(() => Turn(TurnKind.bridge, image: ' '), throwsA(isA<ArgumentError>().having((e) => e.message, 'message', 'image')));
+    expect(() => Turn(TurnKind.asking, answer: ' '), throwsA(isA<ArgumentError>().having((e) => e.message, 'message', 'answer')));
+    expect(Turn(TurnKind.bridge, line: '[line]').image, isNull);
+    expect(Turn(TurnKind.asking, answer: '[a]').withAnswer('[b]'), Turn(TurnKind.asking, answer: '[b]'));
+  });
+
+  test('only the last turn may wait for its answer', () {
+    expect(() => Opening(turns: [Turn(TurnKind.stoodOut), Turn(TurnKind.stance)]),
+        throwsA(isA<ArgumentError>().having((e) => e.message, 'message', 'turns')));
+    expect(Opening(turns: [Turn(TurnKind.stoodOut, answer: '[a]'), Turn(TurnKind.stance)]).waiting, isTrue);
+    expect(opening().waiting, isFalse);
+    expect(() => opening().turns.add(Turn(TurnKind.stance)), throwsUnsupportedError);
+    expect(() => Opening(mirror: ['[one]']).mirror!.add('x'), throwsUnsupportedError);
+  });
+
+  test('usage beside an opening alone is kept; with neither, refused', () {
+    final n = nightsFromFixtures().first;
+    expect(n.withOpening(opening(), usage: [call()]).usage, [call()]);
+    expect(() => n.withOpening(null, usage: [call()]), throwsA(isA<ArgumentError>().having((e) => e.message, 'message', 'usage')));
+    expect(n.withOpening(opening(), usage: [call()]).withOpening(null).usage, isNull);
+  });
+
+  test('a misshapen opening decodes to null', () {
+    final good = fields(nightsFromFixtures().first);
+    final turn = {'kind': 'stoodOut', 'line': null, 'image': null, 'answer': '[a]'};
+    Map<String, Object?> o(List<Object?> turns, {Object? mirror, Object? now = false}) =>
+        {'mirror': mirror, 'turns': turns, 'now': now};
+    for (final (i, x) in <Object?>[
+      <Object?>[],
+      '[x]',
+      {'turns': [turn], 'now': false},
+      {...o([turn]), 'extra': 1},
+      o([turn], now: null),
+      o([turn], now: 1),
+      o([], mirror: []),
+      o([], mirror: [''] ),
+      o([], mirror: [7]),
+      o([], mirror: '[x]'),
+      o([turn], mirror: ['[x]']),
+      o([], mirror: ['[x]'], now: true),
+      o([{...turn, 'kind': 'press'}]),
+      o([{...turn, 'kind': 0}]),
+      o([{...turn}..remove('image')]),
+      o([{...turn, 'extra': 1}]),
+      o([{...turn, 'answer': ''}]),
+      o([{...turn, 'answer': 7}]),
+      o([{...turn, 'line': ''}]),
+      o([{...turn, 'image': '[x]'}]),
+      o([{...turn, 'kind': 'question'}]),
+      o([{...turn, 'kind': 'bridge'}]),
+      o([{...turn, 'answer': null}, turn]),
+      o(['[x]']),
+      o([turn, turn], now: 'yes'),
+    ].indexed) {
+      expect(decodeNight(bytesOf({...good, 'opening': x})), isNull, reason: 'case $i');
+    }
+    expect(decodeNight(bytesOf({...good, 'opening': o([turn])}))!.opening, Opening(turns: [Turn(TurnKind.stoodOut, answer: '[a]')]));
+    final read = fields(nightsFromFixtures().first.withReadings(readings));
+    expect(decodeNight(bytesOf({...read, 'opening': o([], mirror: ['[x]'])})), isNull);
+  });
+
   test('a read night keeps its readings, in order, through its file', () {
     final n = nightsFromFixtures().first.withReadings(readings);
     expect(fields(n)['readings'], [
@@ -187,11 +357,13 @@ void main() {
   });
 
   test('readings in a version-1 or version-2 file are refused', () {
-    final read = fields(nightsFromFixtures().first.withReadings(readings));
+    // Without the opening's field, so only the readings' can refuse them.
+    final read = fields(nightsFromFixtures().first.withReadings(readings))..remove('opening');
     expect(decodeNight(bytesOf({...read, 'version': 1})), isNull);
     expect(decodeNight(bytesOf({...read, 'version': 2})), isNull);
     expect(decodeNight(bytesOf({...read, 'version': 2, 'readings': null})), isNull);
     expect(decodeNight(bytesOf({...read, 'version': 3})), isNotNull);
+    expect(decodeNight(bytesOf({...read, 'version': 4, 'opening': null})), isNotNull);
   });
 
   test('misshapen readings decode to null', () {
@@ -286,7 +458,7 @@ void main() {
     );
   });
 
-  test('not a night of version 1, 2 or 3: null', () {
+  test('not a night of version 1, 2, 3 or 4: null', () {
     final good = fields(nightsFromFixtures().first);
     Map<String, Object?> without(String key) => {...good}..remove(key);
     Map<String, Object?> with_(String key, Object? value) => {...good, key: value};
@@ -297,14 +469,15 @@ void main() {
       bytesOf(without('dreams')),
       bytesOf(with_('extra', 1)),
       bytesOf(with_('version', 0)),
-      bytesOf(with_('version', 4)),
+      bytesOf(with_('version', 5)),
       bytesOf(without('readings')),
       bytesOf(without('usage')),
+      bytesOf(without('opening')),
       bytesOf(with_('version', '2')),
       // The version check itself: the version-2 keys, so only an unknown
       // version can refuse them (the cases above fail the key set first).
-      bytesOf({...without('readings')..remove('usage'), 'version': 0}),
-      bytesOf({...without('readings')..remove('usage'), 'version': 4}),
+      bytesOf({...without('readings')..remove('usage')..remove('opening'), 'version': 0}),
+      bytesOf({...without('readings')..remove('usage')..remove('opening'), 'version': 5}),
       bytesOf(with_('id', 'ABC')),
       bytesOf(with_('firstRecorded', '2026-10-12T06:40:00.000')),
       bytesOf(with_('firstRecorded', 'tomorrow')),
diff --git a/app/test/readings/readings_test.dart b/app/test/readings/readings_test.dart
--- a/app/test/readings/readings_test.dart
+++ b/app/test/readings/readings_test.dart
@@ -347,6 +347,47 @@ void main() {
       expect((await journal.night(nights[0].id))!.readings, readings);
       expect(await journal.keepReadings('f' * 32, readings), isFalse);
     });
+
+    // D164 item 2: the opening kept in the night, written whole each time.
+    test('keepOpening: kept in an unread night, with its calls', () async {
+      final o = Opening(turns: [Turn(TurnKind.stoodOut)]);
+      expect(await journal.keepOpening(nights[0].id, o, usage: usage), isTrue);
+      final kept = (await journal.night(nights[0].id))!;
+      expect(kept.opening, o);
+      expect(kept.usage, usage);
+      expect(kept.readings, isNull);
+      expect(await journal.keepOpening(nights[0].id, null), isTrue);
+      expect((await journal.night(nights[0].id))!.opening, isNull);
+      expect(await journal.keepOpening('f' * 32, o), isFalse);
+    });
+
+    test('keepOpening: the mirror confirmed, the dreams as corrected', () async {
+      final o = Opening(turns: [Turn(TurnKind.stoodOut)]);
+      expect(nights[3].dreams, hasLength(3));
+      expect(await journal.keepOpening(nights[3].id, o, dreams: ['[a]', '[b]']), isTrue);
+      final kept = (await journal.night(nights[3].id))!;
+      expect(kept.dreams, ['[a]', '[b]']);
+      expect(kept.opening, o);
+    });
+
+    test('keepOpening: the waiting recordings stay, after the corrected dreams', () async {
+      final store = await JournalStore.open(MemoryJournalFiles());
+      final j = Journal(store, zone: const FixedZone(1), random: Random(4));
+      final n = nights[3].withEntries([Waiting('e' * 32), ...nights[3].entries]);
+      await store.save(n);
+      expect(await j.keepOpening(n.id, Opening(turns: [Turn(TurnKind.stoodOut)]), dreams: ['[a]']), isTrue);
+      expect((await j.night(n.id))!.entries, [const Told('[a]'), Waiting('e' * 32)]);
+    });
+
+    test('keepOpening: a read night keeps the opening it was read with', () async {
+      final o = Opening(turns: [Turn(TurnKind.stoodOut, answer: '[a]')]);
+      await journal.keepReadings(nights[0].id, readings, opening: o);
+      expect(await journal.keepOpening(nights[0].id, null, dreams: ['[x]']), isTrue);
+      final read = (await journal.night(nights[0].id))!;
+      expect(read.opening, o);
+      expect(read.readings, readings);
+      expect(read.dreams, nights[0].dreams);
+    });
   });
 }
 
diff --git a/tool/app_mutations.py b/tool/app_mutations.py
--- a/tool/app_mutations.py
+++ b/tool/app_mutations.py
@@ -62,9 +62,9 @@ ROWS = [
      'if (night == null) {',
      'test/journal/journal_store_test.dart', 'an unreadable file is skipped with a code, never touched'),
     ('A7', 'lib/journal/night.dart',
-     '? _readKeys : _keys)) return null;',
-     '? _readKeys : _keys)) {}',
-     'test/journal/night_test.dart', 'not a night of version 1, 2 or 3: null'),
+     'if (!setEquals(json.keys.toSet(), keys)) return null;',
+     'if (!setEquals(json.keys.toSet(), keys)) {}',
+     'test/journal/night_test.dart', 'not a night of version 1, 2, 3 or 4: null'),
     ('A8', 'lib/journal/self_check.dart',
      '    if (!p.excluded || !p.folderComplete || !p.fileComplete) return _failed(step);\n',
      '',
@@ -833,9 +833,9 @@ ROWS = [
      '',
      'test/journal/pages/typing_page_test.dart', 'a refused microphone shows MP·63, logs a code'),
     ('A148', 'lib/journal/night.dart',
-     ' && version != _secondVersion && version != _firstVersion) return null;\n',
-     ' && version != _secondVersion) return null;\n',
-     'test/journal/night_test.dart', 'every version-1 night reads whole and saves as version 3'),
+     ' && version != _secondVersion && version != _firstVersion) {',
+     ' && version != _secondVersion) {',
+     'test/journal/night_test.dart', 'every version-1 night reads whole and saves as version 4'),
     ('A149', 'lib/journal/night.dart',
      'if (version == _firstVersion || x is! Map',
      'if (x is! Map',
@@ -843,7 +843,7 @@ ROWS = [
     ('A150', 'lib/journal/night.dart',
      "      'version': formatVersion,",
      "      'version': 1,",
-     'test/journal/night_test.dart', 'the file holds exactly the version-3 fields'),
+     'test/journal/night_test.dart', 'the file holds exactly the version-4 fields'),
     ('A151', 'lib/journal/night.dart',
      '    if (audio.toSet().length != audio.length) return null;\n',
      '',
@@ -3401,17 +3401,17 @@ ROWS = [
      'test/feedback/feedback_test.dart', 'invisible characters only count as blank: nothing, nothing sent (D156)'),
     # The night's file, version 3: its readings (D155 item 2).
     ('A839', 'lib/journal/night.dart',
-     ' && version != _secondVersion && version != _firstVersion) return null;\n',
-     ' && version != _firstVersion) return null;\n',
-     'test/journal/night_test.dart', 'every version-2 night reads whole, unread, and saves as version 3'),
+     ' && version != _secondVersion && version != _firstVersion) {',
+     ' && version != _firstVersion) {',
+     'test/journal/night_test.dart', 'every version-2 night reads whole, unread, and saves as version 4'),
     ('A840', 'lib/journal/night.dart',
-     "json['version'] == formatVersion ? _readKeys : _keys)) return null;",
-     "(json.containsKey('readings') ? _readKeys : _keys))) return null;",
+     '    _thirdVersion => _readKeys,\n    _ => _keys,',
+     "    _ => json.containsKey('readings') ? _readKeys : _keys,",
      'test/journal/night_test.dart', 'readings in a version-1 or version-2 file are refused'),
     ('A841', 'lib/journal/night.dart',
-     "json['version'] == formatVersion ? _readKeys : _keys)) return null;",
-     "json['version'] == formatVersion ? _readKeys : _readKeys)) return null;",
-     'test/journal/night_test.dart', 'every version-2 night reads whole, unread, and saves as version 3'),
+     '    _ => _keys,\n  };',
+     '    _ => _readKeys,\n  };',
+     'test/journal/night_test.dart', 'every version-2 night reads whole, unread, and saves as version 4'),
     ('A842', 'lib/journal/night.dart',
      'x.isEmpty || x.length > maxReadings',
      'x.length > maxReadings',
@@ -3445,8 +3445,8 @@ ROWS = [
      '',
      'test/journal/night_test.dart', 'a read night keeps its readings, in order, through its file'),
     ('A850', 'lib/journal/night.dart',
-     '      entries: entries,\n      readings: readings,\n      usage: usage);\n\n  /// The same night, read',
-     '      entries: entries,\n      usage: usage);\n\n  /// The same night, read',
+     '      readings: readings,\n      opening: opening,\n      usage: usage);\n\n  /// The same night, read',
+     '      opening: opening,\n      usage: usage);\n\n  /// The same night, read',
      'test/journal/night_test.dart', 'a read night stays read when its dreams change'),
     ('A851', 'lib/journal/night.dart',
      'readings = readings == null ? null : List.unmodifiable(readings),',
@@ -3470,8 +3470,8 @@ ROWS = [
      'test/journal/night_test.dart', 'a bad lens, no words, or not one to three: refused'),
     # The night's file, version 3: each call's counts beside its readings (head's message 34).
     ('A856', 'lib/journal/night.dart',
-     "    if (usage != null && readings == null) throw ArgumentError('usage');\n",
-     '',
+     "readings == null && opening == null) throw ArgumentError('usage');",
+     "false) throw ArgumentError('usage');",
      'test/journal/night_test.dart', 'usage without readings, or a bad count, is refused'),
     ('A857', 'lib/journal/night.dart',
      "    if (step.isEmpty) throw ArgumentError('step');\n",
@@ -3506,8 +3506,8 @@ ROWS = [
      ';',
      'test/journal/night_test.dart', "a read night keeps its calls' counts beside its readings"),
     ('A865', 'lib/journal/night.dart',
-     '      readings: readings,\n      usage: usage);\n\n  /// The same night, read',
-     '      readings: readings);\n\n  /// The same night, read',
+     '      opening: opening,\n      usage: usage);\n\n  /// The same night, read',
+     '      opening: opening);\n\n  /// The same night, read',
      'test/journal/night_test.dart', "a read night keeps its calls' counts beside its readings"),
     # A reading: the request, the answer, Life Context Off and Start Interpretation's logic (head's message 33; D134).
     ('A866', 'lib/readings/readings.dart',
@@ -3590,8 +3590,8 @@ ROWS = [
      'SafeLog.event(LogEvent.readingRead);',
      'test/readings/readings_test.dart', 'the readings kept in the night, which is read; one code'),
     ('A885', 'lib/journal/journal.dart',
-     'n.readings == null ? n.withReadings(readings, usage: usage) : n',
-     'n.withReadings(readings, usage: usage)',
+     'n.readings == null ? n.withOpening(opening).withReadings(readings, usage: usage) : n',
+     'n.withOpening(opening).withReadings(readings, usage: usage)',
      'test/readings/readings_test.dart', 'keepReadings: a night read keeps its first readings'),
     # A reading's calls' counts, kept only where the build keeps them (head's message 34).
     ('A886', 'lib/readings/readings.dart',
@@ -3607,8 +3607,8 @@ ROWS = [
      'usage: null)',
      'test/readings/readings_test.dart', 'the readings kept in the night, which is read; one code'),
     ('A889', 'lib/journal/journal.dart',
-     'n.withReadings(readings, usage: usage)',
-     'n.withReadings(readings)',
+     '.withReadings(readings, usage: usage)',
+     '.withReadings(readings)',
      'test/readings/readings_test.dart', 'the readings kept in the night, which is read; one code'),
     ('A890', 'lib/main_dev.dart',
      'keepUsage: true',
@@ -3952,6 +3952,86 @@ ROWS = [
      'readNight: readNight, painter: painter)',
      'readNight: readNight)',
      'test/journal/pages/journal_home_test.dart', 'SoulDreams Dev hands its phone check and recording to the list'),
+    ('A976', 'lib/journal/night.dart',
+     'readings == null && opening == null) throw',
+     'readings == null) throw',
+     'test/journal/night_test.dart', 'usage beside an opening alone is kept; with neither, refused'),
+    ('A977', 'lib/journal/night.dart',
+     "    if (readings != null && opening?.mirror != null) throw ArgumentError('opening');\n",
+     '',
+     'test/journal/night_test.dart', 'a read night keeps its opening beside its readings'),
+    ('A978', 'lib/journal/night.dart',
+     '|| kind == TurnKind.question && line == null) throw',
+     '|| false) throw',
+     'test/journal/night_test.dart', 'a turn: a question needs its line, a bridge its image'),
+    ('A979', 'lib/journal/night.dart',
+     'line == null && image == null) throw',
+     'false) throw',
+     'test/journal/night_test.dart', 'a turn: a question needs its line, a bridge its image'),
+    ('A980', 'lib/journal/night.dart',
+     'if (answer != null && _blank(answer!))',
+     'if (false)',
+     'test/journal/night_test.dart', 'a turn: a question needs its line, a bridge its image'),
+    ('A981', 'lib/journal/night.dart',
+     'if (turns[i].answer == null) throw',
+     'if (false) throw',
+     'test/journal/night_test.dart', 'only the last turn may wait for its answer'),
+    ('A982', 'lib/journal/night.dart',
+     'mirror.any(_blank) || turns.isNotEmpty || now)',
+     'mirror.any(_blank))',
+     'test/journal/night_test.dart', 'the mirror being corrected is kept, and only before any turn'),
+    ('A983', 'lib/journal/night.dart',
+     "'opening': n.opening?.toJson(),",
+     "'opening': null,",
+     'test/journal/night_test.dart', 'an opening in progress keeps every turn through its file'),
+    ('A984', 'lib/journal/night.dart',
+     'formatVersion => _openingKeys,',
+     'formatVersion => _readKeys,',
+     'test/journal/night_test.dart', 'every invented night survives encoding and decoding'),
+    ('A985', 'lib/journal/night.dart',
+     '_thirdVersion => _readKeys,',
+     '_thirdVersion => _openingKeys,',
+     'test/journal/night_test.dart', 'every version-3 night reads whole and saves as version 4'),
+    ('A986', 'lib/journal/night.dart',
+     'if (mirror != null && (read ||',
+     'if (mirror != null && (false ||',
+     'test/journal/night_test.dart', 'a misshapen opening decodes to null'),
+    ('A987', 'lib/journal/night.dart',
+     '    if (turns.contains(null)) return null;\n',
+     '',
+     'test/journal/night_test.dart', 'a misshapen opening decodes to null'),
+    ('A988', 'lib/journal/night.dart',
+     'read.$1 != null || opened.$1 != null)',
+     'read.$1 != null)',
+     'test/journal/night_test.dart', 'an opening in progress keeps every turn through its file'),
+    ('A989', 'lib/journal/night.dart',
+     '      other.opening == opening &&\n',
+     '',
+     'test/journal/night_test.dart', 'an opening in progress keeps every turn through its file'),
+    ('A990', 'lib/journal/night.dart',
+     'other.image == image && other.answer == answer;',
+     'other.image == image;',
+     'test/journal/night_test.dart', 'an opening in progress keeps every turn through its file'),
+    ('A991', 'lib/journal/night.dart',
+     'listEquals(other.turns, turns) &&\n      other.now == now;',
+     'listEquals(other.turns, turns);',
+     'test/journal/night_test.dart', 'a read night keeps its opening beside its readings'),
+    ('A992', 'lib/journal/journal.dart',
+     '        if (n.readings != null) return n;\n',
+     '',
+     'test/readings/readings_test.dart', 'keepOpening: a read night keeps the opening it was read with'),
+    ('A993', 'lib/journal/journal.dart',
+     'Told(d), ...n.entries.whereType<Waiting>()]',
+     'Told(d)]',
+     'test/readings/readings_test.dart', 'keepOpening: the waiting recordings stay, after the corrected dreams'),
+    ('A994', 'lib/journal/journal.dart',
+     'n.withOpening(opening).withReadings(',
+     'n.withReadings(',
+     'test/readings/readings_test.dart', 'keepOpening: a read night keeps the opening it was read with'),
+    ('A995', 'lib/journal/journal.dart',
+     'dreams == null ? n.entries :',
+     'dreams != null ? n.entries :',
+     'test/readings/readings_test.dart', 'keepOpening: the mirror confirmed, the dreams as corrected'),
 ]
 
 
~~~~

Checks: `cd app && fvm flutter analyze --no-pub` prints `No issues found!`; `fvm flutter test --no-pub` prints
`+887: All tests passed!`. Rows (D126): new A976 to A995; repointed to the moved code A7, A148, A839, A840, A841,
A850, A856, A865, A885, A889 (A840's test now leaves out the opening's field, so only the readings' field can refuse
an old file; A991's test gained Interpret Now's inequality):

```
python3 -I -B tool/app_mutations.py --rows A7,A148,A839,A840,A841,A850,A856,A865,A885,A889,$(python3 -c "print(','.join('A%d'%i for i in range(976,996)))")
```

Expected `app mutations: 30 run, 30 caught`. Then every row on the two changed files:
`python3 -I -B tool/app_mutations.py --files lib/journal/night.dart,lib/journal/journal.dart`, every one caught.

Commit:

```
App: the night file version 4: the opening kept in the night, the old versions read whole (D164 item 2; storage change)

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
```


### Task 5 · [OWNER] The storage rehearsal, SoulDreams Dev, invented nights only (docs/workflow.md (c) item 2)

The build of Task 4 alone changes nothing a dreamer sees: it reads and writes version 4, and nothing in it writes an
opening yet. What it proves is that every night kept before it is still whole.

1. On the phone (the simulator too, if the owner wishes): SoulDreams Dev as it is now (from `main`), with at least
   five invented nights typed from `fixtures/invented-nights.json`: two dreams in one night, a Swedish night, a
   night read with Start Interpretation (with its painting, if Night images is Personal), a named night, and a
   night with a recording still waiting if the beta key is in the build. Note each night's date and first words.
2. Build SoulDreams Dev from this branch at Task 4's commit, and install it over the old one (never delete the app).
3. Expected: every night is there, with the same dates, names, dreams in the same order, the read night still read
   (its readings, its painting), the waiting recording still waiting and then turned into text. Edit one dream and
   add one: both kept. Delete one night: it goes, the others stay. Anything else: stop and bring what you saw.


### Task 6 · App: the opening in plain Dart (D164 items 1 and 2)

Changed: `app/lib/readings/opening.dart` (new), `app/lib/readings/readings.dart`, `app/lib/core/safe_log.dart`;
tests `app/test/readings/opening_test.dart` (new); rows in `tool/app_mutations.py`.

In plain words: `postMirror` and `postOpening` send to our server's `/mirror` and `/opening` exactly as `postReading`
sends to `/reading` (one shared `postJson`: the beta key, no user agent, 30 seconds, not 200 its status, no answer
0, not JSON -1) and check what comes back: the mirror one whole dream (non-blank text) for each dream sent, the next
turn one whole turn or `readings`, and the calls' counts (-1 otherwise). `liveOpening` is SoulDreams Dev's own (no
server or a beta key not of its shape: -2; the counts kept only when asked). The requests: the mirror's holds the
night's language and its dreams in words; a turn's the dreams, the turns answered and, only while Life Context is
On, the sentences it keeps; the readings' request gains the turns answered when the night has an opening
(`requestOf`, unchanged for a night without one).

`Session` is one night's interpretation, with no screen: Start asks for the mirror (Wait.mirror) unless the night
already holds one (it resumes at the mirror, at a turn waiting for its answer, at the next turn to ask, or at the
readings after Interpret Now: exactly where it was left, C128-I item 4); moving up, moving down, merging (a line
break between the two) and splitting (refused when either part would be blank) are each kept at once; an edit is
kept unless it empties a box, which is held on screen only, and "Looks right" waits while a box is blank. "Looks
right" makes the mirror the night's dreams (its waiting recordings after them) and asks for the first turn
(Wait.first); each answer is kept and the next turn asked (Wait.next) with it; a blank answer is not sent. Interpret
Now, said alone or as the very last words of an answer in the night's language (W2's words, any case, a full stop,
question or exclamation mark or ellipsis after them and a comma or dash before them going with them; never inside a
word), or pressed: the rest of the answer, or what is typed in the field, is kept first, then the readings are asked
(Wait.readings) with the turns answered. On the readings, the readings, the opening and every call's counts are kept
together, and each answer goes to Life Context's capture, which keeps nothing while Off (C159-I item 1; D134); a
dream, a line of the app's and the words "Interpret Now" never do. A failure at any step drops the opening and its
counts and keeps the dreams as corrected; the night stays unread (C127-I I4; handover §5). Logged: `openingFailed`
with the step (0 the mirror, 1 a turn) and the status, `readingFailed` with the status, `readingKeepFailed`,
`openingKeepFailed`, `readingRead` with the count: numbers only (R3).

Test first: the tests alone, `57 issues found`, `+887 -1` (measured on the replay). Then the block:

**The block:**

~~~~diff
diff --git a/app/lib/core/safe_log.dart b/app/lib/core/safe_log.dart
--- a/app/lib/core/safe_log.dart
+++ b/app/lib/core/safe_log.dart
@@ -134,6 +134,12 @@ enum LogEvent {
   readingFailed,
   readingKeepFailed,
 
+  /// The opening (D164): a step that failed, the mirror (0) or a turn (1),
+  /// with the server's status as a reading's; the opening that could not be
+  /// kept in the night.
+  openingFailed,
+  openingKeepFailed,
+
   /// A night's personal painting or its count of failed tries, left by a
   /// night whose file is gone, removed when the journal opens (D162 item 3).
   paintingSwept,
diff --git a/app/lib/readings/opening.dart b/app/lib/readings/opening.dart
new file mode 100644
--- /dev/null
+++ b/app/lib/readings/opening.dart
@@ -0,0 +1,368 @@
+// The opening, in plain Dart (D164 items 1 and 2; main-path.md, The Mirror
+// and The Opening). Start Interpretation asks our server's /mirror for the
+// read-back of the night's dreams; the dreamer corrects it (move up, move
+// down, merge, split, edit), each change kept in the night, so that leaving
+// resumes exactly where it was (C128-I item 4). "Looks right" makes the
+// mirror the night's dreams (its waiting recordings after them) and asks
+// /opening for the first turn; each answer is kept and the next turn asked,
+// in the order our server keeps (O12), until it answers "readings" or the
+// dreamer chooses Interpret Now (pressed, or said alone or last in an
+// answer, TECH·2). The readings are asked with the turns answered; then the
+// readings, the opening and every call's counts are kept together, and each
+// answer goes to Life Context, which keeps nothing while Off (C159-I item 1;
+// D134). A failure anywhere keeps only the dreams as corrected: the opening
+// and its counts are dropped and the night stays unread (C127-I I4;
+// handover §5). Nothing of a night is logged: a failure logs its step and
+// status (R3). SoulDreams Dev only; until the instructions come, our server
+// answers with its stand-in.
+import 'package:flutter/foundation.dart';
+
+import '../core/hosts.dart';
+import '../core/safe_log.dart';
+import '../journal/journal.dart';
+import '../journal/night.dart';
+import '../words/lines.g.dart';
+import 'readings.dart';
+
+/// The mirror's answer: the dreams read back, and the call's counts where
+/// kept.
+typedef MirrorAnswer = ({List<String> dreams, List<ModelUsage>? usage});
+
+/// The next turn: one to ask, or null for the readings.
+typedef Next = Turn?;
+
+/// A turn's answer: the next turn, and the call's counts where kept.
+typedef NextAnswer = ({Next next, List<ModelUsage>? usage});
+
+/// What the opening sends our server: the mirror, and each turn.
+final class OpeningSend {
+  const OpeningSend({required this.mirror, required this.next});
+
+  final Future<MirrorAnswer> Function(Map<String, Object?> body) mirror;
+  final Future<NextAnswer> Function(Map<String, Object?> body) next;
+}
+
+const _mirrorKeys = {'dreams', 'usage'};
+const _nextKeys = {'next', 'usage'};
+const _turnKeys = {'kind', 'line', 'image'};
+final _betaShape = RegExp(r'^[A-Za-z0-9]{48}$');
+
+/// The mirror's request: the night's language and its dreams in words.
+Map<String, Object?> mirrorRequest(Night night) => {'lang': night.lang.name, 'dreams': night.dreams};
+
+/// A turn's request: the dreams, the turns answered, and [kept] only when
+/// given (Life Context on).
+Map<String, Object?> openingRequest(Night night, List<String>? kept) => {
+  'lang': night.lang.name,
+  'dreams': night.dreams,
+  'turns': turnsOf(night.opening ?? Opening()),
+  'kept': ?kept,
+};
+
+List<ModelUsage>? _calls(Object? x) {
+  if (x is! List<Object?>) return null;
+  final usage = [for (final c in x) ModelUsage.fromJson(c)];
+  return usage.contains(null) ? null : usage.cast<ModelUsage>();
+}
+
+/// Sends [body] to [server]'s /mirror; completes with the read-back, one
+/// whole dream for each sent.
+Future<MirrorAnswer> postMirror(Uri server, String betaKey, Map<String, Object?> body) async {
+  final json = await postJson(server, 'mirror', betaKey, body);
+  final sent = body['dreams'];
+  if (json is! Map<String, Object?> || !setEquals(json.keys.toSet(), _mirrorKeys)) throw const ReadingFailure(-1);
+  final dreams = json['dreams'];
+  final usage = _calls(json['usage']);
+  if (usage == null || dreams is! List<Object?> || sent is! List<Object?> || dreams.length != sent.length) {
+    throw const ReadingFailure(-1);
+  }
+  if (dreams.any((d) => d is! String || d.trim().isEmpty)) throw const ReadingFailure(-1);
+  return (dreams: dreams.cast<String>(), usage: usage);
+}
+
+// The next turn in [x], or (null,) for the readings; null when it is
+// neither.
+(Next,)? _nextOf(Object? x) {
+  if (x is! Map<String, Object?> || !setEquals(x.keys.toSet(), _turnKeys)) return null;
+  if (x case {'kind': final String kind, 'line': final String? line, 'image': final String? image}) {
+    if (kind == 'readings') return line == null && image == null ? (null,) : null;
+    final k = TurnKind.values.where((v) => v.name == kind).firstOrNull;
+    if (k == null) return null;
+    try {
+      return (Turn(k, line: line, image: image),);
+    } on ArgumentError {
+      return null;
+    }
+  }
+  return null;
+}
+
+/// Sends [body] to [server]'s /opening; completes with the next turn.
+Future<NextAnswer> postOpening(Uri server, String betaKey, Map<String, Object?> body) async {
+  final json = await postJson(server, 'opening', betaKey, body);
+  if (json is! Map<String, Object?> || !setEquals(json.keys.toSet(), _nextKeys)) throw const ReadingFailure(-1);
+  final next = _nextOf(json['next']);
+  final usage = _calls(json['usage']);
+  if (next == null || usage == null) throw const ReadingFailure(-1);
+  return (next: next.$1, usage: usage);
+}
+
+/// SoulDreams Dev's own: our server, with the build's beta key; with no
+/// server or a beta key not of its shape, every step fails (-2). The calls'
+/// counts are kept only when [keepUsage] (head's message 34).
+OpeningSend liveOpening({required String betaKey, String server = Hosts.server, bool keepUsage = false}) {
+  final on = server.isNotEmpty && _betaShape.hasMatch(betaKey);
+  Uri at() => on ? Uri.parse(server) : throw const ReadingFailure(-2);
+  return OpeningSend(
+    mirror: (body) async {
+      final a = await postMirror(at(), betaKey, body);
+      return (dreams: a.dreams, usage: keepUsage ? a.usage : null);
+    },
+    next: (body) async {
+      final a = await postOpening(at(), betaKey, body);
+      return (next: a.next, usage: keepUsage ? a.usage : null);
+    },
+  );
+}
+
+final _after = RegExp(r'[\s.!?…]+$');
+final _before = RegExp(r'[\s,;:–—-]+$');
+final _wordEnd = RegExp(r'[\p{L}\p{N}]$', unicode: true);
+
+/// [text] without Interpret Now (W2's words in [lang]) said alone or as
+/// its very last words, and whether it was said (main-path.md, The
+/// Opening; TECH·2). Any case; a full stop, a question or exclamation mark
+/// or an ellipsis after it, and a comma or dash before it, go with it; the
+/// rest is kept word for word.
+({String rest, bool now}) interpretNowIn(String text, Lang lang) {
+  final said = text.replaceFirst(_after, '');
+  final words = Lines.W2.text(lang).toLowerCase();
+  if (!said.toLowerCase().endsWith(words)) return (rest: text, now: false);
+  final before = said.substring(0, said.length - words.length);
+  if (_wordEnd.hasMatch(before)) return (rest: text, now: false);
+  return (rest: before.replaceFirst(_before, '').trim(), now: true);
+}
+
+/// Where a session stands.
+enum Stage { idle, waiting, mirror, turn, read, failed, nothing, gone }
+
+/// What a session waits for, so its label can say (AI·7, AI·1, AI·2, AI·3).
+enum Wait { mirror, first, next, readings }
+
+List<ModelUsage>? _plus(List<ModelUsage>? had, List<ModelUsage>? more) => more == null ? had : [...?had, ...more];
+
+/// One night's interpretation, from Start Interpretation to its readings.
+final class Session extends ChangeNotifier {
+  Session({required this.journal, required this.id, required this.send, required this.reader, this.capture});
+
+  final Journal journal;
+  final OpeningSend send;
+
+  /// The readings' reader, which also gives what Life Context keeps.
+  final Reader reader;
+
+  /// Life Context's capture (C159-I item 1), which keeps nothing while Off.
+  final Future<int> Function(String night, String text)? capture;
+
+  /// The night's id.
+  final String id;
+
+  Stage _stage = Stage.idle;
+  Wait? _wait;
+  Night? _night;
+  List<String> _mirror = const [];
+
+  Stage get stage => _stage;
+
+  /// While [stage] is waiting, what for.
+  Wait? get wait => _wait;
+
+  /// The night as last kept.
+  Night? get night => _night;
+
+  /// The opening as last kept.
+  Opening? get opening => _night?.opening;
+
+  /// The mirror as on screen: a box emptied by an edit is held here only.
+  List<String> get mirror => List.unmodifiable(_mirror);
+
+  void _to(Stage stage, [Wait? wait]) {
+    _stage = stage;
+    _wait = wait;
+    notifyListeners();
+  }
+
+  /// Opens the session where the night left it.
+  Future<void> start() async {
+    final n = _night = await journal.night(id);
+    if (n == null) return _to(Stage.gone);
+    if (n.readings != null) return _to(Stage.read);
+    final o = n.opening;
+    if (o == null) {
+      if (n.dreams.isEmpty) return _to(Stage.nothing);
+      return _askMirror(n);
+    }
+    if (o.mirror case final mirror?) {
+      _mirror = [...mirror];
+      return _to(Stage.mirror);
+    }
+    if (o.now) return _read();
+    return o.waiting ? _to(Stage.turn) : _askNext();
+  }
+
+  Future<void> _askMirror(Night n) async {
+    _to(Stage.waiting, Wait.mirror);
+    final MirrorAnswer answer;
+    try {
+      answer = await send.mirror(mirrorRequest(n));
+    } on Object catch (e) {
+      return _fail(LogEvent.openingFailed, [0, e is ReadingFailure ? e.status : -3]);
+    }
+    _mirror = [...answer.dreams];
+    if (await _keep(Opening(mirror: answer.dreams), _plus(n.usage, answer.usage))) _to(Stage.mirror);
+  }
+
+  // Keeps [opening] and [usage] in the night, and [dreams] with them. False
+  // when the night is gone or could not be kept (the stage says which).
+  Future<bool> _keep(Opening? opening, List<ModelUsage>? usage, {List<String>? dreams}) async {
+    final bool there;
+    try {
+      there = await journal.keepOpening(id, opening, usage: usage, dreams: dreams);
+      _night = await journal.night(id);
+    } on Object {
+      SafeLog.event(LogEvent.openingKeepFailed);
+      _to(Stage.failed);
+      return false;
+    }
+    if (!there || _night == null) {
+      _to(Stage.gone);
+      return false;
+    }
+    return true;
+  }
+
+  // A change at the mirror, kept unless a box is blank.
+  Future<void> _change(List<String> mirror) async {
+    if (_stage != Stage.mirror) return;
+    _mirror = mirror;
+    notifyListeners();
+    if (mirror.any((d) => d.trim().isEmpty)) return;
+    await _keep(Opening(mirror: mirror), _night?.usage);
+  }
+
+  /// Moves dream [i] up one place.
+  Future<void> moveUp(int i) async {
+    if (i <= 0 || i >= _mirror.length) return;
+    await _change([..._mirror]..insert(i - 1, _mirror[i])..removeAt(i + 1));
+  }
+
+  /// Moves dream [i] down one place.
+  Future<void> moveDown(int i) async {
+    if (i < 0 || i >= _mirror.length - 1) return;
+    await _change([..._mirror]..insert(i + 2, _mirror[i])..removeAt(i));
+  }
+
+  /// Merges dream [i] with the one after it, a line break between.
+  Future<void> merge(int i) async {
+    if (i < 0 || i >= _mirror.length - 1) return;
+    await _change([..._mirror]..replaceRange(i, i + 2, [[_mirror[i], _mirror[i + 1]].join('\n')]));
+  }
+
+  /// Splits dream [i] at [at]; false when either part would be blank.
+  Future<bool> split(int i, int at) async {
+    if (i < 0 || i >= _mirror.length || at < 0 || at > _mirror[i].length) return false;
+    final first = _mirror[i].substring(0, at).trim();
+    final second = _mirror[i].substring(at).trim();
+    if (first.isEmpty || second.isEmpty) return false;
+    await _change([..._mirror]..replaceRange(i, i + 1, [first, second]));
+    return true;
+  }
+
+  /// Dream [i] as the dreamer edited it.
+  Future<void> edit(int i, String text) async {
+    if (i < 0 || i >= _mirror.length) return;
+    await _change([..._mirror]..[i] = text);
+  }
+
+  /// "Looks right": the mirror becomes the night's dreams, then the first
+  /// turn is asked. False while a box is blank.
+  Future<bool> looksRight() async {
+    if (_stage != Stage.mirror || _mirror.any((d) => d.trim().isEmpty)) return false;
+    if (!await _keep(Opening(), _night?.usage, dreams: _mirror)) return true;
+    await _askNext();
+    return true;
+  }
+
+  Future<void> _askNext() async {
+    final n = _night!;
+    final o = n.opening ?? Opening();
+    _to(Stage.waiting, o.turns.isEmpty ? Wait.first : Wait.next);
+    final NextAnswer answer;
+    try {
+      answer = await send.next(openingRequest(n, await reader.kept()));
+    } on Object catch (e) {
+      return _fail(LogEvent.openingFailed, [1, e is ReadingFailure ? e.status : -3]);
+    }
+    final next = answer.next;
+    if (next == null) {
+      if (await _keep(o, _plus(n.usage, answer.usage))) await _read();
+      return;
+    }
+    if (await _keep(Opening(turns: [...o.turns, next]), _plus(n.usage, answer.usage))) _to(Stage.turn);
+  }
+
+  /// The dreamer's answer to the turn asked: false when it is blank. Said
+  /// with Interpret Now, the rest is kept and the readings follow.
+  Future<bool> answer(String text) async {
+    if (_stage != Stage.turn) return false;
+    final (:rest, :now) = interpretNowIn(text, _night!.lang);
+    if (!now && rest.trim().isEmpty) return false;
+    await _answered(rest, now: now);
+    return true;
+  }
+
+  /// Interpret Now, pressed: what is [typed] is kept as the answer first.
+  Future<void> interpretNow([String typed = '']) async {
+    if (_stage != Stage.turn) return;
+    await _answered(interpretNowIn(typed, _night!.lang).rest, now: true);
+  }
+
+  Future<void> _answered(String rest, {required bool now}) async {
+    final o = _night!.opening!;
+    final turns = [...o.turns];
+    if (rest.trim().isNotEmpty) turns.last = turns.last.withAnswer(rest);
+    if (!await _keep(Opening(turns: turns, now: now), _night!.usage)) return;
+    return now ? _read() : _askNext();
+  }
+
+  Future<void> _read() async {
+    final n = _night!;
+    _to(Stage.waiting, Wait.readings);
+    final NightAnswer answer;
+    try {
+      answer = await reader.read(n);
+    } on Object catch (e) {
+      return _fail(LogEvent.readingFailed, [e is ReadingFailure ? e.status : -3]);
+    }
+    final bool there;
+    try {
+      there = await journal.keepReadings(id, answer.readings, opening: n.opening, usage: _plus(n.usage, answer.usage));
+      _night = await journal.night(id);
+    } on Object {
+      SafeLog.event(LogEvent.readingKeepFailed);
+      return _to(Stage.failed);
+    }
+    if (!there || _night == null) return _to(Stage.gone);
+    for (final t in n.opening?.turns ?? const <Turn>[]) {
+      if (t.answer case final words?) await capture?.call(id, words);
+    }
+    SafeLog.event(LogEvent.readingRead, [answer.readings.length]);
+    _to(Stage.read);
+  }
+
+  // A failed step: only the dreams as corrected stay (C127-I I4).
+  Future<void> _fail(LogEvent code, List<num> numbers) async {
+    SafeLog.event(code, numbers);
+    if (await _keep(null, null)) _to(Stage.failed);
+  }
+}
diff --git a/app/lib/readings/readings.dart b/app/lib/readings/readings.dart
--- a/app/lib/readings/readings.dart
+++ b/app/lib/readings/readings.dart
@@ -41,14 +41,25 @@ final _betaShape = RegExp(r'^[A-Za-z0-9]{48}$');
 const _readingKeys = {'lens', 'text'};
 const _answerKeys = {'readings', 'usage'};
 
-/// The request for [night]: its language and its dreams in words, and
+/// The request for [night]: its language and its dreams in words, with
+/// its opening's turns answered when it has an opening (D164 item 2), and
 /// [kept] only when given (Life Context on).
 Map<String, Object?> requestOf(Night night, List<String>? kept) => {
   'lang': night.lang.name,
   'dreams': night.dreams,
+  'turns': ?switch (night.opening) {
+    null => null,
+    final o => turnsOf(o),
+  },
   'kept': ?kept,
 };
 
+/// [opening]'s answered turns, as a request holds them.
+List<Map<String, Object?>> turnsOf(Opening opening) => [
+  for (final t in opening.turns)
+    if (t.answer != null) t.toJson(),
+];
+
 // The answer in [json], or null when it is not one to three whole readings
 // and a list of whole calls.
 NightAnswer? _answerOf(Object? json) {
@@ -71,14 +82,19 @@ NightAnswer? _answerOf(Object? json) {
 }
 
 /// Sends [body] to [server]'s /reading; completes with the answer (200).
-Future<NightAnswer> postReading(Uri server, String betaKey, Map<String, Object?> body) async {
+Future<NightAnswer> postReading(Uri server, String betaKey, Map<String, Object?> body) async =>
+    _answerOf(await postJson(server, 'reading', betaKey, body)) ?? (throw const ReadingFailure(-1));
+
+/// Sends [body] to [path] on [server] with the beta key; completes with
+/// the answer's JSON (200). Not 200: its status; no answer: 0; not JSON: -1.
+Future<Object?> postJson(Uri server, String path, String betaKey, Map<String, Object?> body) async {
   final client = HttpClient()
     ..userAgent = null
     ..connectionTimeout = _wait;
   final String answer;
   try {
     final bytes = utf8.encode(jsonEncode(body));
-    final request = await client.postUrl(server.resolve('reading')).timeout(_wait);
+    final request = await client.postUrl(server.resolve(path)).timeout(_wait);
     request.headers.set(HttpHeaders.authorizationHeader, 'Bearer $betaKey');
     request.headers.contentType = ContentType.json;
     request.contentLength = bytes.length;
@@ -97,13 +113,11 @@ Future<NightAnswer> postReading(Uri server, String betaKey, Map<String, Object?>
   } finally {
     client.close(force: true);
   }
-  final Object? json;
   try {
-    json = jsonDecode(answer);
+    return jsonDecode(answer);
   } on FormatException {
     throw const ReadingFailure(-1);
   }
-  return _answerOf(json) ?? (throw const ReadingFailure(-1));
 }
 
 /// SoulDreams Dev's own: our server, with the build's beta key; with no
@@ -136,6 +150,9 @@ final class Reader {
   final Future<List<String>?> Function() _kept;
 
   Future<NightAnswer> read(Night night) async => _send(requestOf(night, await _kept()));
+
+  /// What Life Context gives at this moment (D134).
+  Future<List<String>?> kept() => _kept();
 }
 
 /// What one Start Interpretation did.
diff --git a/app/test/readings/opening_test.dart b/app/test/readings/opening_test.dart
new file mode 100644
--- /dev/null
+++ b/app/test/readings/opening_test.dart
@@ -0,0 +1,521 @@
+// The opening, in plain Dart (D164 items 1 and 2; main-path.md, The Mirror
+// and The Opening): the mirror asked of our server and corrected, each turn
+// asked and answered, Interpret Now, the readings with the opening's turns,
+// the answers kept in the night and given to Life Context; a failure keeps
+// only the dreams as corrected (C127-I I4; handover §5). Every word here is
+// a placeholder or an invented night's (R2).
+import 'dart:convert';
+import 'dart:math';
+
+import 'package:flutter_test/flutter_test.dart';
+import 'package:souldreams/core/safe_log.dart';
+import 'package:souldreams/journal/journal.dart';
+import 'package:souldreams/journal/journal_store.dart';
+import 'package:souldreams/journal/night.dart';
+import 'package:souldreams/life_context/life_context.dart';
+import 'package:souldreams/readings/opening.dart';
+import 'package:souldreams/readings/readings.dart';
+import 'package:souldreams/settings/consents.dart';
+import 'package:souldreams/settings/settings.dart';
+import 'package:souldreams/settings/settings_controller.dart';
+import 'package:souldreams/words/lines.g.dart' show Lang;
+
+import '../fixtures.dart';
+import '../journal/memory_journal_files.dart';
+import '../journal/zones.dart';
+import 'readings_test.dart' show FakeServer;
+
+/// One model call's counts, made up for the tests.
+const mirrorCall = {'step': 'mirror', 'model': 'stand-in', 'input': 0, 'output': 0, 'cacheRead': 0, 'cacheWrite': 0, 'cost': 0};
+const openingCall = {'step': 'opening', 'model': 'stand-in', 'input': 0, 'output': 0, 'cacheRead': 0, 'cacheWrite': 0, 'cost': 0};
+
+void main() {
+  final beta = 'Ab0' * 16;
+
+  late List<String> lines;
+  setUp(() {
+    JournalStore.newQueueForTests();
+    lines = [];
+    final sink = SafeLog.sink;
+    SafeLog.sink = lines.add;
+    addTearDown(() => SafeLog.sink = sink);
+  });
+
+  Future<int> failure(Future<void> f) async {
+    try {
+      await f;
+    } on ReadingFailure catch (e) {
+      return e.status;
+    }
+    fail('no failure');
+  }
+
+  final asked = Opening(turns: [
+    Turn(TurnKind.stoodOut, answer: '[stood out]'),
+    Turn(TurnKind.question, line: '[question]'),
+  ]);
+
+  group('the requests', () {
+    test("the mirror's: the night's language and dreams in words", () {
+      final n = nightsFromFixtures()[3];
+      final night = n.withEntries([...n.entries, Waiting('e' * 32)]);
+      expect(mirrorRequest(night), {'lang': 'sv', 'dreams': n.dreams});
+    });
+
+    test("a turn's: the dreams, the turns answered, kept when given", () {
+      final n = nightsFromFixtures()[0].withOpening(asked);
+      final turns = [
+        {'kind': 'stoodOut', 'line': null, 'image': null, 'answer': '[stood out]'},
+      ];
+      expect(openingRequest(n, null), {'lang': 'en', 'dreams': n.dreams, 'turns': turns});
+      expect(openingRequest(n, ['a']), {'lang': 'en', 'dreams': n.dreams, 'turns': turns, 'kept': ['a']});
+    });
+
+    test("the readings': the turns answered, only with an opening", () {
+      final n = nightsFromFixtures()[0];
+      expect(requestOf(n, null).containsKey('turns'), isFalse);
+      expect(requestOf(n.withOpening(asked), null)['turns'], [
+        {'kind': 'stoodOut', 'line': null, 'image': null, 'answer': '[stood out]'},
+      ]);
+      expect(requestOf(n.withOpening(Opening()), null)['turns'], isEmpty);
+    });
+  });
+
+  group('our server', () {
+    late FakeServer server;
+    setUp(() async {
+      server = await FakeServer.start();
+      addTearDown(server.stop);
+    });
+
+    test('POST /mirror: the beta key; the dreams read back, counted', () async {
+      server.reply = jsonEncode({'dreams': ['[a]', '[b]'], 'usage': [mirrorCall]});
+      final body = {'lang': 'sv', 'dreams': ['[a]', '[b]']};
+      final answer = await postMirror(server.url, beta, body);
+      expect(answer.dreams, ['[a]', '[b]']);
+      expect(answer.usage, [ModelUsage.fromJson(mirrorCall)]);
+      final r = server.requests.single;
+      expect((r.method, r.path), ('POST', '/mirror'));
+      expect(jsonDecode(r.body), body);
+      expect(r.headers['authorization'], ['Bearer $beta']);
+    });
+
+    test('a mirror that is not one whole dream for each: -1', () async {
+      for (final reply in [
+        {'dreams': ['[a]'], 'usage': []},
+        {'dreams': ['[a]', ''], 'usage': []},
+        {'dreams': ['[a]', 7], 'usage': []},
+        {'dreams': ['[a]', '[b]', '[c]'], 'usage': []},
+        {'dreams': ['[a]', '[b]']},
+        {'dreams': ['[a]', '[b]'], 'usage': [], 'extra': 1},
+        {'dreams': ['[a]', '[b]'], 'usage': [{...mirrorCall, 'cost': -1}]},
+      ]) {
+        server.reply = jsonEncode(reply);
+        expect(await failure(postMirror(server.url, beta, {'dreams': ['[a]', '[b]']})), -1, reason: '$reply');
+      }
+      server.status = 502;
+      expect(await failure(postMirror(server.url, beta, {'dreams': ['[a]']})), 502);
+    });
+
+    test('POST /opening: the next turn, or the readings', () async {
+      Future<Next> next(Map<String, Object?> n) async {
+        server.reply = jsonEncode({'next': n, 'usage': [openingCall]});
+        final answer = await postOpening(server.url, beta, {});
+        expect(answer.usage, [ModelUsage.fromJson(openingCall)]);
+        return answer.next;
+      }
+
+      expect(await next({'kind': 'stoodOut', 'line': null, 'image': null}), Turn(TurnKind.stoodOut));
+      expect(await next({'kind': 'question', 'line': '[q]', 'image': null}), Turn(TurnKind.question, line: '[q]'));
+      expect(await next({'kind': 'bridge', 'line': null, 'image': '[i]'}), Turn(TurnKind.bridge, image: '[i]'));
+      expect(await next({'kind': 'readings', 'line': null, 'image': null}), isNull);
+      expect(server.requests.last.path, '/opening');
+    });
+
+    test('a next turn that is not one whole turn: -1', () async {
+      for (final n in [
+        {'kind': 'question', 'line': null, 'image': null},
+        {'kind': 'bridge', 'line': null, 'image': null},
+        {'kind': 'stance', 'line': null, 'image': '[i]'},
+        {'kind': 'press', 'line': null, 'image': null},
+        {'kind': 'readings', 'line': '[x]', 'image': null},
+        {'kind': 'stance', 'line': '', 'image': null},
+        {'kind': 'stance', 'line': null},
+        {'kind': 'stance', 'line': null, 'image': null, 'answer': '[a]'},
+      ]) {
+        server.reply = jsonEncode({'next': n, 'usage': []});
+        expect(await failure(postOpening(server.url, beta, {})), -1, reason: '$n');
+      }
+      server.reply = jsonEncode({'next': {'kind': 'stance', 'line': null, 'image': null}});
+      expect(await failure(postOpening(server.url, beta, {})), -1);
+      server.reply = jsonEncode({'next': {'kind': 'stance', 'line': null, 'image': null}, 'usage': [], 'extra': 1});
+      expect(await failure(postOpening(server.url, beta, {})), -1);
+    });
+
+    test("Dev's own: our server, with a well-shaped beta key", () async {
+      server.reply = jsonEncode({'dreams': ['[a]'], 'usage': [mirrorCall]});
+      final kept = liveOpening(betaKey: beta, server: '${server.url}', keepUsage: true);
+      final one = {'dreams': ['[a]']};
+      expect((await kept.mirror(one)).usage, hasLength(1));
+      expect((await liveOpening(betaKey: beta, server: '${server.url}').mirror(one)).usage, isNull);
+      expect(await failure(liveOpening(betaKey: 'short', server: '${server.url}').mirror({})), -2);
+      expect(await failure(liveOpening(betaKey: beta, server: '').next({})), -2);
+      expect(server.requests, hasLength(2));
+    });
+  });
+
+  group('Interpret Now, said (TECH·2)', () {
+    test('said alone, in any case, with a full stop: nothing kept', () {
+      for (final said in ['Interpret Now', 'interpret now.', ' INTERPRET NOW! ', 'Interpret now…']) {
+        expect(interpretNowIn(said, Lang.en), (rest: '', now: true), reason: said);
+      }
+    });
+
+    test('said last: the answer before it kept, word for word', () {
+      expect(interpretNowIn('[a]. Interpret now', Lang.en), (rest: '[a].', now: true));
+      expect(interpretNowIn('[a], interpret now!', Lang.en), (rest: '[a]', now: true));
+      expect(interpretNowIn('[a]\ninterpret now', Lang.en), (rest: '[a]', now: true));
+    });
+
+    test('anywhere else, or inside a word: not said', () {
+      for (final said in ['reinterpret now', 'interpret now [a]', 'xinterpret now', 'interpret', '']) {
+        expect(interpretNowIn(said, Lang.en), (rest: said, now: false), reason: said);
+      }
+    });
+
+    test("in the night's own language only", () {
+      expect(interpretNowIn('[a] tyd nu', Lang.sv), (rest: '[a]', now: true));
+      expect(interpretNowIn('interpret now', Lang.sv).now, isFalse);
+      expect(interpretNowIn('tyd nu', Lang.en).now, isFalse);
+    });
+  });
+
+  group('a session', () {
+    late Journal journal;
+    late List<Night> nights;
+    late List<(String, Map<String, Object?>)> sent;
+    late List<(String, String)> captured;
+    late List<Turn?> script;
+    late Object? fails;
+    final mirrorUsage = [ModelUsage.fromJson(mirrorCall)!];
+    final openingUsage = [ModelUsage.fromJson(openingCall)!];
+    final readings = [Reading(0, '[one]')];
+
+    setUp(() async {
+      final store = await JournalStore.open(MemoryJournalFiles());
+      journal = Journal(store, zone: const FixedZone(1), random: Random(4));
+      nights = nightsFromFixtures();
+      for (final n in nights) {
+        await store.save(n);
+      }
+      sent = [];
+      captured = [];
+      fails = null;
+      script = [
+        Turn(TurnKind.stoodOut),
+        Turn(TurnKind.question, line: '[q]'),
+        Turn(TurnKind.bridge, image: '[i]'),
+        null,
+      ];
+    });
+
+    Session session(Night n, {Set<String> failing = const {}}) {
+      Future<T> step<T>(String path, Map<String, Object?> body, T Function() answer) async {
+        sent.add((path, body));
+        if (failing.contains(path)) throw fails ?? const ReadingFailure(502);
+        return answer();
+      }
+
+      return Session(
+        journal: journal,
+        id: n.id,
+        send: OpeningSend(
+          mirror: (body) => step('mirror', body, () => (
+            dreams: [for (final d in body['dreams']! as List<Object?>) '[mirrored] $d'],
+            usage: mirrorUsage,
+          )),
+          next: (body) => step('opening', body, () => (next: script.removeAt(0), usage: openingUsage)),
+        ),
+        reader: Reader((body) => step('reading', body, () => (readings: readings, usage: null)), () async => null),
+        capture: (night, text) async {
+          captured.add((night, text));
+          return 1;
+        },
+      );
+    }
+
+    Future<Night> kept(Night n) async => (await journal.night(n.id))!;
+
+    test('Start: the mirror asked, kept as read back, with its calls', () async {
+      final s = session(nights[3]);
+      await s.start();
+      expect(s.stage, Stage.mirror);
+      expect(sent.single.$1, 'mirror');
+      expect(sent.single.$2, mirrorRequest(nights[3]));
+      final mirror = [for (final d in nights[3].dreams) '[mirrored] $d'];
+      expect(s.mirror, mirror);
+      expect((await kept(nights[3])).opening, Opening(mirror: mirror));
+      expect((await kept(nights[3])).usage, mirrorUsage);
+      expect((await kept(nights[3])).dreams, nights[3].dreams);
+    });
+
+    test('left at the mirror: resumed exactly, nothing asked again', () async {
+      await session(nights[3]).start();
+      final again = session(nights[3]);
+      await again.start();
+      expect(again.stage, Stage.mirror);
+      expect(sent, hasLength(1));
+      expect(again.mirror, hasLength(3));
+    });
+
+    test('move up, move down, merge and split: each kept at once', () async {
+      final s = session(nights[3]);
+      await s.start();
+      final [a, b, c] = s.mirror;
+      await s.moveDown(0);
+      expect(s.mirror, [b, a, c]);
+      await s.moveUp(2);
+      expect(s.mirror, [b, c, a]);
+      await s.merge(0);
+      expect(s.mirror, ['$b\n$c', a]);
+      expect(await s.split(0, b.length), isTrue);
+      expect(s.mirror, [b, c, a]);
+      expect((await kept(nights[3])).opening!.mirror, [b, c, a]);
+      await s.moveUp(0);
+      await s.moveDown(2);
+      await s.merge(2);
+      expect(s.mirror, [b, c, a]);
+    });
+
+    test('a split that leaves a part blank does nothing', () async {
+      final s = session(nights[3]);
+      await s.start();
+      final before = [...s.mirror];
+      expect(await s.split(0, 0), isFalse);
+      expect(await s.split(0, before[0].length), isFalse);
+      expect(s.mirror, before);
+    });
+
+    test('an emptied box stays on screen, unkept; Looks right waits', () async {
+      final s = session(nights[3]);
+      await s.start();
+      final before = [...s.mirror];
+      await s.edit(1, '[edited]');
+      expect((await kept(nights[3])).opening!.mirror, [before[0], '[edited]', before[2]]);
+      await s.edit(1, ' ');
+      expect(s.mirror[1], ' ');
+      expect((await kept(nights[3])).opening!.mirror, [before[0], '[edited]', before[2]]);
+      expect(await s.looksRight(), isFalse);
+      expect(s.stage, Stage.mirror);
+      expect(sent, hasLength(1));
+    });
+
+    test('Looks right: the dreams as corrected, then the first turn', () async {
+      final s = session(nights[3]);
+      await s.start();
+      await s.edit(0, '[edited]');
+      expect(await s.looksRight(), isTrue);
+      final night = await kept(nights[3]);
+      expect(night.dreams, ['[edited]', ...s.mirror.skip(1)]);
+      expect(night.opening, Opening(turns: [Turn(TurnKind.stoodOut)]));
+      expect(night.usage, [...mirrorUsage, ...openingUsage]);
+      expect(s.stage, Stage.turn);
+      expect(sent.last.$1, 'opening');
+      expect(sent.last.$2, openingRequest(night.withOpening(Opening()), null));
+    });
+
+    test('each answer kept, then the next turn asked with it', () async {
+      final s = session(nights[0]);
+      await s.start();
+      await s.looksRight();
+      expect(await s.answer('[stood out]'), isTrue);
+      final night = await kept(nights[0]);
+      expect(night.opening!.turns, [
+        Turn(TurnKind.stoodOut, answer: '[stood out]'),
+        Turn(TurnKind.question, line: '[q]'),
+      ]);
+      expect((sent.last.$2['turns']! as List).single, {'kind': 'stoodOut', 'line': null, 'image': null, 'answer': '[stood out]'});
+      expect(await s.answer('  '), isFalse);
+      expect(sent, hasLength(3));
+    });
+
+    test('the questions end: read, kept whole, the answers to Life Context', () async {
+      final s = session(nights[0]);
+      await s.start();
+      await s.looksRight();
+      await s.answer('[stood out]');
+      await s.answer('[answer]');
+      await s.answer('[bridge]');
+      expect(s.stage, Stage.read);
+      final night = await kept(nights[0]);
+      expect(night.readings, readings);
+      final opening = Opening(turns: [
+        Turn(TurnKind.stoodOut, answer: '[stood out]'),
+        Turn(TurnKind.question, line: '[q]', answer: '[answer]'),
+        Turn(TurnKind.bridge, image: '[i]', answer: '[bridge]'),
+      ]);
+      expect(night.opening, opening);
+      expect(night.usage, [...mirrorUsage, ...openingUsage, ...openingUsage, ...openingUsage, ...openingUsage]);
+      expect(sent.last.$1, 'reading');
+      expect(sent.last.$2, requestOf(night, null));
+      expect(captured, [(night.id, '[stood out]'), (night.id, '[answer]'), (night.id, '[bridge]')]);
+      expect(lines.last, 'readingRead 1');
+    });
+
+    test('Interpret Now said last: the rest kept, then the readings', () async {
+      final s = session(nights[0]);
+      await s.start();
+      await s.looksRight();
+      expect(await s.answer('[stood out], interpret now'), isTrue);
+      expect(s.stage, Stage.read);
+      final night = await kept(nights[0]);
+      expect(night.opening, Opening(turns: [Turn(TurnKind.stoodOut, answer: '[stood out]')], now: true));
+      expect([for (final (path, _) in sent) path], ['mirror', 'opening', 'reading']);
+      expect(captured, [(night.id, '[stood out]')]);
+    });
+
+    test('Interpret Now pressed: what is typed kept first, then the readings', () async {
+      final s = session(nights[0]);
+      await s.start();
+      await s.looksRight();
+      await s.interpretNow('[typed]');
+      expect(s.stage, Stage.read);
+      expect((await kept(nights[0])).opening!.turns.single.answer, '[typed]');
+    });
+
+    test('Interpret Now pressed with nothing typed: the turn unanswered', () async {
+      final s = session(nights[0]);
+      await s.start();
+      await s.looksRight();
+      await s.answer('[stood out]');
+      await s.interpretNow(' ');
+      expect(s.stage, Stage.read);
+      final opening = (await kept(nights[0])).opening!;
+      expect(opening.turns.last, Turn(TurnKind.question, line: '[q]'));
+      expect(opening.now, isTrue);
+      expect(captured.map((c) => c.$2), ['[stood out]']);
+    });
+
+    test('a failure anywhere: only the dreams as corrected stay', () async {
+      for (final (path, at) in [('mirror', 0), ('opening', 1), ('reading', 2)]) {
+        lines.clear();
+        script = [Turn(TurnKind.stoodOut), null];
+        final s = session(nights[at], failing: {path});
+        await s.start();
+        if (s.stage == Stage.mirror) {
+          await s.edit(0, '[edited]');
+          await s.looksRight();
+        }
+        if (s.stage == Stage.turn) await s.answer('[a]');
+        expect(s.stage, Stage.failed, reason: path);
+        final night = await kept(nights[at]);
+        expect(night.opening, isNull, reason: path);
+        expect(night.usage, isNull, reason: path);
+        expect(night.readings, isNull, reason: path);
+        expect(night.dreams.first, path == 'mirror' ? nights[at].dreams.first : '[edited]');
+        expect(lines, [path == 'reading' ? 'readingFailed 502' : 'openingFailed ${at == 0 ? 0 : 1} 502']);
+      }
+      expect(captured, isEmpty);
+    });
+
+    test('a failure that is not the server: -3', () async {
+      fails = StateError('invented failure text');
+      final s = session(nights[0], failing: {'mirror'});
+      await s.start();
+      expect(lines, ['openingFailed 0 -3']);
+    });
+
+    test('left with a turn answered: the next asked on return', () async {
+      await journal.keepOpening(nights[0].id, Opening(turns: [Turn(TurnKind.stoodOut, answer: '[a]')]));
+      final s = session(nights[0]);
+      await s.start();
+      expect(s.stage, Stage.turn);
+      expect(sent.single.$1, 'opening');
+    });
+
+    test('left waiting for an answer: resumed there, nothing asked', () async {
+      await journal.keepOpening(nights[0].id, asked);
+      final s = session(nights[0]);
+      await s.start();
+      expect(s.stage, Stage.turn);
+      expect(s.opening, asked);
+      expect(sent, isEmpty);
+    });
+
+    test('left after Interpret Now: the readings asked on return', () async {
+      await journal.keepOpening(nights[0].id, Opening(turns: [Turn(TurnKind.stoodOut)], now: true));
+      final s = session(nights[0]);
+      await s.start();
+      expect(s.stage, Stage.read);
+      expect(sent.single.$1, 'reading');
+    });
+
+    test('a read night, or with no dream in words: nothing sent', () async {
+      await journal.keepReadings(nights[0].id, readings);
+      final read = session(nights[0]);
+      await read.start();
+      expect(read.stage, Stage.read);
+      await journal.keepOpening(nights[1].id, null, dreams: []);
+      final empty = session(nights[1]);
+      await empty.start();
+      expect(empty.stage, Stage.nothing);
+      expect(sent, isEmpty);
+    });
+
+    test('a night deleted meanwhile: gone, nothing made again', () async {
+      final s = session(nights[0]);
+      await s.start();
+      await journal.delete(nights[0].id);
+      await s.looksRight();
+      expect(s.stage, Stage.gone);
+      expect(await journal.night(nights[0].id), isNull);
+    });
+
+    // C159-I item 1; D164 item 2; D134: the answers, sentence by
+    // sentence, while Life Context is On; nothing while it is Off.
+    for (final on in [true, false]) {
+      test('Life Context ${on ? 'On' : 'Off'}: answers kept or not', () async {
+        final settings = SettingsController(
+          journal,
+          consents: Consents.answered({Consent.readings: true, Consent.lifeContext: on}, DateTime.utc(2026, 11, 22)),
+          settings: Settings(),
+        );
+        final life = LifeContext(journal, settings);
+        final waking = invented('two-dreams-en').waking.first;
+        final asks = <Map<String, Object?>>[];
+        final s = Session(
+          journal: journal,
+          id: nights[0].id,
+          send: OpeningSend(
+            mirror: (body) async => (dreams: nights[0].dreams, usage: null),
+            next: (body) async {
+              asks.add(body);
+              return (next: script.removeAt(0), usage: null);
+            },
+          ),
+          reader: Reader((body) async => (readings: readings, usage: null), () => keptFor(life)),
+          capture: life.capture,
+        );
+        script = [Turn(TurnKind.stoodOut), null];
+        await s.start();
+        await s.looksRight();
+        await s.answer(waking.text);
+        expect(s.stage, Stage.read);
+        expect([for (final k in await journal.kept()) k.text], on ? waking.sentences : isEmpty);
+        expect(asks.first.containsKey('kept'), on);
+      });
+    }
+
+    test('the waiting label names what is asked', () async {
+      final waits = <Wait?>[];
+      final s = session(nights[0]);
+      s.addListener(() => waits.add(s.wait));
+      await s.start();
+      await s.looksRight();
+      await s.answer('[a]');
+      await s.interpretNow('');
+      expect(waits.toSet().whereType<Wait>().toList(), [Wait.mirror, Wait.first, Wait.next, Wait.readings]);
+      expect(s.wait, isNull);
+    });
+  });
+}
diff --git a/tool/app_mutations.py b/tool/app_mutations.py
--- a/tool/app_mutations.py
+++ b/tool/app_mutations.py
@@ -3519,8 +3519,8 @@ ROWS = [
      "  'dreams': [...night.dreams, ''],",
      'test/readings/readings_test.dart', "the night's language and dreams in words; kept only when given"),
     ('A868', 'lib/readings/readings.dart',
-     "server.resolve('reading')",
-     "server.resolve('readings')",
+     "postJson(server, 'reading', betaKey, body)",
+     "postJson(server, 'readings', betaKey, body)",
      'test/readings/readings_test.dart', 'one POST to /reading: beta key and the night alone'),
     ('A869', 'lib/readings/readings.dart',
      '    ..userAgent = null\n',
@@ -4032,6 +4032,154 @@ ROWS = [
      'dreams == null ? n.entries :',
      'dreams != null ? n.entries :',
      'test/readings/readings_test.dart', 'keepOpening: the mirror confirmed, the dreams as corrected'),
+    ('A996', 'lib/readings/readings.dart',
+     'if (t.answer != null) t.toJson(),',
+     't.toJson(),',
+     'test/readings/opening_test.dart', "the readings': the turns answered, only with an opening"),
+    ('A997', 'lib/readings/readings.dart',
+     '    null => null,\n    final o => turnsOf(o),',
+     '    null => const <Map<String, Object?>>[],\n    final o => turnsOf(o),',
+     'test/readings/opening_test.dart', "the readings': the turns answered, only with an opening"),
+    ('A998', 'lib/readings/readings.dart',
+     'server.resolve(path)',
+     "server.resolve('reading')",
+     'test/readings/opening_test.dart', 'POST /mirror: the beta key; the dreams read back, counted'),
+    ('A999', 'lib/readings/opening.dart',
+     'dreams.length != sent.length',
+     'dreams.isEmpty',
+     'test/readings/opening_test.dart', 'a mirror that is not one whole dream for each: -1'),
+    ('A1000', 'lib/readings/opening.dart',
+     'd is! String || d.trim().isEmpty',
+     'd is! String',
+     'test/readings/opening_test.dart', 'a mirror that is not one whole dream for each: -1'),
+    ('A1001', 'lib/readings/opening.dart',
+     'line == null && image == null ? (null,)',
+     'image == null ? (null,)',
+     'test/readings/opening_test.dart', 'a next turn that is not one whole turn: -1'),
+    ('A1002', 'lib/readings/opening.dart',
+     '!setEquals(json.keys.toSet(), _nextKeys)',
+     "!json.containsKey('next')",
+     'test/readings/opening_test.dart', 'a next turn that is not one whole turn: -1'),
+    ('A1003', 'lib/readings/opening.dart',
+     'return (dreams: a.dreams, usage: keepUsage ? a.usage : null);',
+     'return (dreams: a.dreams, usage: a.usage);',
+     'test/readings/opening_test.dart', "Dev's own: our server, with a well-shaped beta key"),
+    ('A1004', 'lib/readings/opening.dart',
+     'Uri at() => on ?',
+     'Uri at() => true ?',
+     'test/readings/opening_test.dart', "Dev's own: our server, with a well-shaped beta key"),
+    ('A1005', 'lib/readings/opening.dart',
+     '  if (_wordEnd.hasMatch(before)) return (rest: text, now: false);\n',
+     '',
+     'test/readings/opening_test.dart', 'anywhere else, or inside a word: not said'),
+    ('A1006', 'lib/readings/opening.dart',
+     'said.toLowerCase().endsWith(words)',
+     'said.endsWith(words)',
+     'test/readings/opening_test.dart', 'said alone, in any case, with a full stop: nothing kept'),
+    ('A1007', 'lib/readings/opening.dart',
+     "final said = text.replaceFirst(_after, '');",
+     'final said = text;',
+     'test/readings/opening_test.dart', 'said alone, in any case, with a full stop: nothing kept'),
+    ('A1008', 'lib/readings/opening.dart',
+     "before.replaceFirst(_before, '').trim()",
+     'before.trim()',
+     'test/readings/opening_test.dart', 'said last: the answer before it kept, word for word'),
+    ('A1009', 'lib/readings/opening.dart',
+     '    if (n.readings != null) return _to(Stage.read);\n',
+     '',
+     'test/readings/opening_test.dart', 'a read night, or with no dream in words: nothing sent'),
+    ('A1010', 'lib/readings/opening.dart',
+     '      if (n.dreams.isEmpty) return _to(Stage.nothing);\n',
+     '',
+     'test/readings/opening_test.dart', 'a read night, or with no dream in words: nothing sent'),
+    ('A1011', 'lib/readings/opening.dart',
+     '    if (o.now) return _read();\n',
+     '',
+     'test/readings/opening_test.dart', 'left after Interpret Now: the readings asked on return'),
+    ('A1012', 'lib/readings/opening.dart',
+     'o.waiting ? _to(Stage.turn) : _askNext()',
+     '_askNext()',
+     'test/readings/opening_test.dart', 'left waiting for an answer: resumed there, nothing asked'),
+    ('A1013', 'lib/readings/opening.dart',
+     '    if (mirror.any((d) => d.trim().isEmpty)) return;\n',
+     '',
+     'test/readings/opening_test.dart', 'an emptied box stays on screen, unkept; Looks right waits'),
+    ('A1014', 'lib/readings/opening.dart',
+     'if (i <= 0 || i >= _mirror.length) return;',
+     'if (i >= _mirror.length) return;',
+     'test/readings/opening_test.dart', 'move up, move down, merge and split: each kept at once'),
+    ('A1015', 'lib/readings/opening.dart',
+     "join('\\n')",
+     "join(' ')",
+     'test/readings/opening_test.dart', 'move up, move down, merge and split: each kept at once'),
+    ('A1016', 'lib/readings/opening.dart',
+     '    if (first.isEmpty || second.isEmpty) return false;\n',
+     '',
+     'test/readings/opening_test.dart', 'a split that leaves a part blank does nothing'),
+    ('A1017', 'lib/readings/opening.dart',
+     '_stage != Stage.mirror || _mirror.any((d) => d.trim().isEmpty)',
+     '_stage != Stage.mirror',
+     'test/readings/opening_test.dart', 'an emptied box stays on screen, unkept; Looks right waits'),
+    ('A1018', 'lib/readings/opening.dart',
+     '_night?.usage, dreams: _mirror)',
+     '_night?.usage)',
+     'test/readings/opening_test.dart', 'Looks right: the dreams as corrected, then the first turn'),
+    ('A1019', 'lib/readings/opening.dart',
+     '_plus(n.usage, answer.usage))) _to(Stage.turn);',
+     'n.usage)) _to(Stage.turn);',
+     'test/readings/opening_test.dart', 'Looks right: the dreams as corrected, then the first turn'),
+    ('A1020', 'lib/readings/opening.dart',
+     'more == null ? had : [...?had, ...more]',
+     'more == null ? had : more',
+     'test/readings/opening_test.dart', 'Looks right: the dreams as corrected, then the first turn'),
+    ('A1021', 'lib/readings/opening.dart',
+     '    if (!now && rest.trim().isEmpty) return false;\n',
+     '',
+     'test/readings/opening_test.dart', 'each answer kept, then the next turn asked with it'),
+    ('A1022', 'lib/readings/opening.dart',
+     'if (rest.trim().isNotEmpty) turns.last =',
+     'turns.last =',
+     'test/readings/opening_test.dart', 'Interpret Now pressed with nothing typed: the turn unanswered'),
+    ('A1023', 'lib/readings/opening.dart',
+     '_answered(interpretNowIn(typed, _night!.lang).rest, now: true)',
+     "_answered('', now: true)",
+     'test/readings/opening_test.dart', 'Interpret Now pressed: what is typed kept first, then the readings'),
+    ('A1024', 'lib/readings/opening.dart',
+     'return now ? _read() : _askNext();',
+     'return _askNext();',
+     'test/readings/opening_test.dart', 'Interpret Now said last: the rest kept, then the readings'),
+    ('A1025', 'lib/readings/opening.dart',
+     'if (t.answer case final words?) await capture?.call(id, words);',
+     'if (t.answer case final words?) {}',
+     'test/readings/opening_test.dart', 'the questions end: read, kept whole, the answers to Life Context'),
+    ('A1026', 'lib/readings/opening.dart',
+     'opening: n.opening, usage:',
+     'opening: null, usage:',
+     'test/readings/opening_test.dart', 'the questions end: read, kept whole, the answers to Life Context'),
+    ('A1027', 'lib/readings/opening.dart',
+     'if (await _keep(null, null)) _to(Stage.failed);',
+     '_to(Stage.failed);',
+     'test/readings/opening_test.dart', 'a failure anywhere: only the dreams as corrected stay'),
+    ('A1028', 'lib/readings/opening.dart',
+     '[0, e is ReadingFailure ? e.status : -3]',
+     '[0, e is ReadingFailure ? e.status : -4]',
+     'test/readings/opening_test.dart', 'a failure that is not the server: -3'),
+    ('A1029', 'lib/readings/opening.dart',
+     '[1, e is ReadingFailure',
+     '[0, e is ReadingFailure',
+     'test/readings/opening_test.dart', 'a failure anywhere: only the dreams as corrected stay'),
+    ('A1030', 'lib/readings/opening.dart',
+     'o.turns.isEmpty ? Wait.first : Wait.next',
+     'Wait.next',
+     'test/readings/opening_test.dart', 'the waiting label names what is asked'),
+    ('A1031', 'lib/readings/opening.dart',
+     'if (!there || _night == null) {',
+     'if (false) {',
+     'test/readings/opening_test.dart', 'a night deleted meanwhile: gone, nothing made again'),
+    ('A1032', 'lib/readings/opening.dart',
+     'openingRequest(n, await reader.kept())',
+     'openingRequest(n, null)',
+     'test/readings/opening_test.dart', 'Life Context On: answers kept or not'),
 ]
 
 
~~~~

Checks: `No issues found!`; `+920: All tests passed!`. Rows: new A996 to A1032; A868 repointed (`postJson(server,
'reading', ...)`):

```
python3 -I -B tool/app_mutations.py --rows A868,$(python3 -c "print(','.join('A%d'%i for i in range(996,1033)))")
```

Expected `app mutations: 38 run, 38 caught`; then `--files lib/readings/readings.dart,lib/core/safe_log.dart`, every
one caught.

Commit:

```
App: the opening asked of our server, corrected, answered and kept; Interpret Now; the answers to Life Context (D164)

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
```

### Task 7 · App: the interpretation's page; Start Interpretation opens it; a read night shows its opening (D164 item 1)

Changed: `app/lib/readings/interpretation_page.dart` (new), `app/lib/readings/opening.dart` (`lineOf`; the
readings' keep failure), `app/lib/readings/readings.dart` (`interpret` and `Interpreted` removed),
`app/lib/journal/pages/night_page.dart`, `app/lib/journal/pages/journal_page.dart`,
`app/lib/journal/pages/journal_home.dart`, `app/lib/main_dev.dart`; tests
`app/test/readings/interpretation_page_test.dart` (new), `opening_test.dart`, `readings_test.dart`,
`app/test/journal/pages/night_page_test.dart`, `journal_page_test.dart`, `journal_home_test.dart`,
`app/test/dev_only_test.dart`; rows in `tool/app_mutations.py`.

In plain words: in SoulDreams Dev, Start Interpretation on an unread night's page opens the interpretation's page
(with the page's reader and sender, both Dev's own; without them it opens nothing; before agreeing, the popup as
before). Back (top left) pauses: everything is already kept, and Start Interpretation resumes it where it was.

- While the mirror is asked, AI·7, heard as it comes. Then the mirror's line (C125-I·3, the founder's stand-in),
  plain and centred; W6 on a night of several dreams; each dream in a bordered box in the app's voice and face,
  its tag (MP·34, "Dream {n}") on a pill in the tag gradient. Under each box, icons to move it up (not the first),
  merge it with the next and move it down (not the last); their spoken names are MP·35's and MP·17's handles,
  `[MP·35]` and `[MP·17]`, because each is one part in the register (Part 4). Tapping a box's text edits it in
  place; while a box is edited, a scissor beside it (spoken `[MP·17]`) splits it at the caret. "Looks right" (MP·16)
  at the foot.
- After it: the dreams in the dreamer's bubbles, then each turn: the app's line (composed, or W1, W3, W4, or W5
  naming the bridge's image; `lineOf`), plain, centred, word by word; the dreamer's answer in a bubble from the right.
  AI·1 before the first turn, AI·2 between turns, AI·3 before the readings (labels, heard as they come; the shimmer
  is not built). While a turn waits for its answer, Interpret Now (W2), a control, above the field; the field sends
  with the keyboard's own send key, and in a build that records holds the microphone (MP·11, MP·64 while it records,
  as on the typing screen): the words heard go into the field, and no audio is kept for an answer (the recording is
  made without the journal's keep). At large text the two controls' words shrink to stay on one row.
- A failure shows the failure sentence (C4-P·6) alone, heard; nothing of the session shows. When the readings are
  kept, the page goes back to the night's page, which shows them (and asks for the painting while Personal, as
  before).
- A read night's page shows, between its dreams and MP·20, its opening: each turn's line, plain and centred, and the
  answer in the dreamer's bubble; the Questions jump (MP·77's second part) brings the first turn into view. No section
  label (Part 4).
- The night's page no longer reads by itself: its AI·3 and C4-P·6 lines and `interpret` are gone, and their tests
  move to the session's and the page's. The journal hands `openNight` (Dev's `liveOpening`, counts kept) and Life
  Context's capture to every night's page through one builder (the row's and Life Context's page's).

Test first: the tests alone, `76 issues found` (measured on the replay; the new files do not load). Then the
block:

**The block:**

~~~~diff
diff --git a/app/lib/journal/pages/journal_home.dart b/app/lib/journal/pages/journal_home.dart
--- a/app/lib/journal/pages/journal_home.dart
+++ b/app/lib/journal/pages/journal_home.dart
@@ -32,6 +32,7 @@ import '../../core/app_line.dart' show wordAnimation;
 import '../../core/night_day.dart';
 import '../../core/safe_log.dart';
 import '../../feedback/feedback.dart';
+import '../../readings/opening.dart';
 import '../../readings/painting.dart';
 import '../../readings/readings.dart';
 import '../../life_context/life_context.dart';
@@ -60,6 +61,7 @@ class JournalHome extends StatefulWidget {
     this.preview = '',
     this.feedback,
     this.readNight,
+    this.openNight,
     this.painter,
   });
 
@@ -88,6 +90,9 @@ class JournalHome extends StatefulWidget {
   /// Reads a night through our server (head's message 33), or null.
   final SendNight? readNight;
 
+  /// Asks our server for a night's mirror and each turn (D164), or null.
+  final OpeningSend? openNight;
+
   /// Asks for a read night's own painting (D162), or null.
   final Painter? painter;
 
@@ -280,6 +285,7 @@ class _JournalHomeState extends State<JournalHome> with WidgetsBindingObserver {
         agreed: _settings?.agreed ?? true,
         feedback: widget.feedback,
         readNight: widget.readNight,
+        openNight: widget.openNight,
         personal: _settings?.settings.images == NightImages.personal,
         painter: widget.painter,
       ),
diff --git a/app/lib/journal/pages/journal_page.dart b/app/lib/journal/pages/journal_page.dart
--- a/app/lib/journal/pages/journal_page.dart
+++ b/app/lib/journal/pages/journal_page.dart
@@ -33,6 +33,7 @@ import '../../design/palette.dart';
 import '../../design/stand_ins.dart';
 import '../../design/tokens.g.dart';
 import '../../feedback/feedback.dart';
+import '../../readings/opening.dart';
 import '../../readings/painting.dart';
 import '../../readings/readings.dart';
 import '../../words/lines.g.dart';
@@ -67,6 +68,7 @@ class JournalPage extends StatefulWidget {
     this.agreed = true,
     this.feedback,
     this.readNight,
+    this.openNight,
     this.personal = false,
     this.painter,
   });
@@ -116,6 +118,10 @@ class JournalPage extends StatefulWidget {
   /// Interpretation does nothing. SoulDreams Dev's only.
   final SendNight? readNight;
 
+  /// Asks our server for a night's mirror and each turn (D164), or null:
+  /// Start Interpretation does nothing. SoulDreams Dev's only.
+  final OpeningSend? openNight;
+
   /// Whether Night images is Personal (D162): a read night's row shows its
   /// own painting once it has come.
   final bool personal;
@@ -226,8 +232,9 @@ class _JournalPageState extends State<JournalPage> with WidgetsBindingObserver {
     await _load();
   }
 
-  // A night, as its row opens it, with no search (Life Context's page, D131).
-  Future<void> _openNight(String id) => _push(
+  // A night's page, opened from its row with the search [query], or from
+  // Life Context's page with none (D131).
+  Future<void> _openNight(String id, [String? query]) => _push(
     NightPage(
       journal: widget.journal,
       id: id,
@@ -236,7 +243,10 @@ class _JournalPageState extends State<JournalPage> with WidgetsBindingObserver {
       read: widget.read,
       images: widget.images,
       agreed: widget.agreed,
+      query: query,
       reader: _reader,
+      send: widget.openNight,
+      capture: widget.lifeContext?.capture,
       personal: widget.personal,
       painter: widget.painter,
     ),
@@ -290,21 +300,7 @@ class _JournalPageState extends State<JournalPage> with WidgetsBindingObserver {
         personal: _paintings[night.id],
       ),
       line: contexts[night.id],
-      onTap: () => _push(
-        NightPage(
-          journal: widget.journal,
-          id: night.id,
-          recording: widget.recording,
-          action: widget.nightAction,
-          read: widget.read,
-          images: widget.images,
-          agreed: widget.agreed,
-          query: query,
-          reader: _reader,
-          personal: widget.personal,
-          painter: widget.painter,
-        ),
-      ),
+      onTap: () => _openNight(night.id, query),
     );
     return Scaffold(
       body: SafeArea(
diff --git a/app/lib/journal/pages/night_page.dart b/app/lib/journal/pages/night_page.dart
--- a/app/lib/journal/pages/night_page.dart
+++ b/app/lib/journal/pages/night_page.dart
@@ -16,12 +16,13 @@
 // (MP·38, centred, D112), in bubbles 30 from the screen's left edge and 10 from its
 // right (Spacing.bubbleDreamer), each opening the typing screen to edit
 // it; at the foot, "Add dreams" (MP·29) left and Start Interpretation
-// (EM·1) right, which reads the night with the page's reader, SoulDreams
-// Dev's only (head's message 33), and does nothing without one (P3, as D71
-// Q3); it is gone once the night is read. While the night is read, AI·3
-// shows under the dreams; a reading that fails shows the failure sentence
-// (C4-P·6) alone there, and the night stays unread (handover §5). A read
-// night shows, under its dreams, MP·20, "The Readings" (MP·36) and its
+// (EM·1) right, which opens the interpretation's page (the mirror, the
+// opening, the readings; D164 item 1) with the page's reader and sender,
+// SoulDreams Dev's only, where the night's interpretation stands, and does
+// nothing without them (P3, as D71 Q3); it is gone once the night is read.
+// A read night shows, under its dreams, its opening's turns (the app's
+// lines plain and centred, the dreamer's answers in their bubbles), which
+// the Questions jump brings into view; then MP·20, "The Readings" (MP·36) and its
 // readings, each in the readings' bubble under its tradition's label (W13,
 // its handle until it has a line), with "Made by AI" (MP·71) quietly under
 // each. A recording that
@@ -57,6 +58,8 @@ import '../../design/palette.dart';
 import '../../design/stand_ins.dart';
 import '../../design/tokens.g.dart';
 import '../../words/lines.g.dart';
+import '../../readings/interpretation_page.dart';
+import '../../readings/opening.dart';
 import '../../readings/painting.dart';
 import '../../readings/readings.dart';
 import '../../recording/recording.dart';
@@ -103,6 +106,8 @@ class NightPage extends StatefulWidget {
     this.agreed = true,
     this.query,
     this.reader,
+    this.send,
+    this.capture,
     this.personal = false,
     this.painter,
   });
@@ -115,10 +120,11 @@ class NightPage extends StatefulWidget {
   static const transcribingKey = Key('night-transcribing');
   static const dreamsKey = Key('night-dreams');
   static const readingsKey = Key('night-readings');
-  static const waitingKey = Key('night-reading-waits');
-  static const failedKey = Key('night-reading-failed');
   static const paintingKey = Key('night-painting-made');
 
+  /// A read night's opening: the app's line at turn [index].
+  static Key turnKey(int index) => ValueKey('night-turn-$index');
+
   /// The night's reading at [index].
   static Key readingKey(int index) => ValueKey('reading-$index');
 
@@ -147,10 +153,16 @@ class NightPage extends StatefulWidget {
   /// The search this night was opened from, as searched, or null.
   final String? query;
 
-  /// How Start Interpretation reads the night: SoulDreams Dev's only (head's
-  /// message 33); null, and it does nothing.
+  /// How the interpretation's page reads the night: SoulDreams Dev's only
+  /// (head's message 33); null, and Start Interpretation does nothing.
   final Reader? reader;
 
+  /// How it asks for the mirror and each turn (D164): Dev's only, as [reader].
+  final OpeningSend? send;
+
+  /// Life Context's capture for the answers (C159-I item 1), or null.
+  final Future<int> Function(String night, String text)? capture;
+
   /// Whether Night images is Personal (D162): the night's own painting is
   /// shown, and asked for while it has none.
   final bool personal;
@@ -175,9 +187,8 @@ class _NightPageState extends State<NightPage> {
   // "The Readings" label, which its jump button brings into view.
   final _readingsLabel = GlobalKey();
 
-  // A reading under way, or the last one failed (handover §5).
-  bool _reading = false;
-  bool _failed = false;
+  // A read night's first turn, which the Questions jump brings into view.
+  final _questions = GlobalKey();
 
   // The night's own painting, while Personal (D162); whether it is being
   // made; whether it was asked for since the page opened.
@@ -185,14 +196,9 @@ class _NightPageState extends State<NightPage> {
   bool _making = false;
   bool _asked = false;
 
-  // The part that scrolls: brought to its end, at once, when AI·3 comes, so
-  // it shows where the readings, or the failure sentence, will.
+  // The part that scrolls.
   final _scroll = ScrollController();
 
-  void _toEnd() => WidgetsBinding.instance.addPostFrameCallback((_) {
-    if (mounted && _scroll.hasClients) _scroll.jumpTo(_scroll.position.maxScrollExtent);
-  });
-
   @override
   void initState() {
     super.initState();
@@ -319,26 +325,24 @@ class _NightPageState extends State<NightPage> {
   }
 
   // Start Interpretation: the popup before agreeing (D128); else, with a
-  // reader, the night read once at a time (head's message 33).
+  // reader and a sender, the interpretation's page, where it stands (D164).
   Future<void> _start() async {
     if (!widget.agreed) {
       showAgreementPopup(context);
       return;
     }
     final reader = widget.reader;
-    final night = _night;
-    if (reader == null || night == null || _busy || _reading) return;
-    setState(() {
-      _reading = true;
-      _failed = false;
-    });
-    _toEnd();
-    final done = await interpret(widget.journal, reader, night);
-    if (!mounted) return;
-    setState(() {
-      _reading = false;
-      _failed = done == Interpreted.failed;
-    });
+    final send = widget.send;
+    if (reader == null || send == null || _night == null || _busy) return;
+    final page = InterpretationPage(
+      journal: widget.journal,
+      id: widget.id,
+      send: send,
+      reader: reader,
+      capture: widget.capture,
+      recording: widget.recording,
+    );
+    await Navigator.of(context).push(MaterialPageRoute<void>(builder: (_) => page));
     await _load();
   }
 
@@ -448,7 +452,7 @@ class _NightPageState extends State<NightPage> {
         runSpacing: StandIns.jumpGap,
         children: [
           jump(Jump.dreams, [p.sectionTop, p.sectionBottom], _dreamsLabel),
-          jump(Jump.questions, StandIns.jumpQuestions, null),
+          jump(Jump.questions, StandIns.jumpQuestions, _questions),
           jump(Jump.readings, [tradition.colour!, tradition.colourEnd!], _readingsLabel),
           jump(Jump.reflection, [tag.colour!, tag.colourEnd!], null),
         ],
@@ -624,19 +628,23 @@ class _NightPageState extends State<NightPage> {
     );
   }
 
-  // Under the dreams: a read night's readings (MP·20, "The Readings", each
-  // reading); while one is read, AI·3; when it failed, C4-P·6 alone.
+  // Under the dreams: a read night's opening, each turn's line and answer
+  // (D164 item 2), then its readings (MP·20, "The Readings", each reading).
   List<Widget> _readings(Night n, Palette p, EdgeInsets side) {
-    Widget line(Key key, Line said) => Padding(
-      padding: side,
-      child: Semantics(
-        key: key,
-        liveRegion: true,
-        child: AppLine(said.text(appLanguage), style: StandIns.voiceApp(p.text)),
-      ),
-    );
     if (n.readings case final readings?) {
       return [
+        for (final (i, t) in (n.opening?.turns ?? const <Turn>[]).indexed) ...[
+          const SizedBox(height: Spacing.turnApp),
+          Padding(
+            key: NightPage.turnKey(i),
+            padding: side,
+            child: AppLine(key: i == 0 ? _questions : null, lineOf(t, appLanguage), style: StandIns.voiceApp(p.text)),
+          ),
+          if (t.answer case final words?) ...[
+            const SizedBox(height: StandIns.gap),
+            DreamBubble(words, onTap: () {}),
+          ],
+        ],
         const SizedBox(height: Spacing.turnApp),
         Padding(padding: side, child: AppLine(Lines.MP_20.text(appLanguage), style: StandIns.voiceApp(p.text))),
         const SizedBox(height: StandIns.gap),
@@ -660,8 +668,6 @@ class _NightPageState extends State<NightPage> {
         ],
       ];
     }
-    if (_reading) return [const SizedBox(height: Spacing.turnApp), line(NightPage.waitingKey, Lines.AI_3)];
-    if (_failed) return [const SizedBox(height: Spacing.turnApp), line(NightPage.failedKey, Lines.C4_P_6)];
     return const [];
   }
 }
diff --git a/app/lib/main_dev.dart b/app/lib/main_dev.dart
--- a/app/lib/main_dev.dart
+++ b/app/lib/main_dev.dart
@@ -26,6 +26,7 @@ import 'journal/channel_journal_files.dart';
 import 'journal/night_look.dart';
 import 'journal/pages/journal_home.dart';
 import 'journal/self_check.dart';
+import 'readings/opening.dart';
 import 'readings/painting.dart';
 import 'readings/readings.dart';
 import 'recording/connection.dart';
@@ -51,6 +52,7 @@ void main() {
   final feedback = liveFeedback(betaKey: const String.fromEnvironment('BETA_KEY'));
   // Each night's calls' counts and cost kept beside it (head's message 34).
   final readNight = liveReading(betaKey: const String.fromEnvironment('BETA_KEY'), keepUsage: true);
+  final openNight = liveOpening(betaKey: const String.fromEnvironment('BETA_KEY'), keepUsage: true);
   const read = bool.fromEnvironment('PREVIEW_READ') ? allRead : isRead;
   final painter = Painter(livePainting(betaKey: const String.fromEnvironment('BETA_KEY')));
   // The keyboard check (D50 1): only in a build made with
@@ -59,7 +61,7 @@ void main() {
     SoulDreamsApp(
       home: const bool.fromEnvironment('KEYBOARD_CHECK')
           ? const KeyboardCheck()
-          : JournalHome(files: files, after: check, recording: recording, nightAction: const FounderExport().action, read: read, preview: const String.fromEnvironment('PREVIEW_KEPT'), feedback: feedback, readNight: readNight, painter: painter),
+          : JournalHome(files: files, after: check, recording: recording, nightAction: const FounderExport().action, read: read, preview: const String.fromEnvironment('PREVIEW_KEPT'), feedback: feedback, readNight: readNight, openNight: openNight, painter: painter),
     ),
   );
   if (check != null) unawaited(check);
diff --git a/app/lib/readings/interpretation_page.dart b/app/lib/readings/interpretation_page.dart
new file mode 100644
--- /dev/null
+++ b/app/lib/readings/interpretation_page.dart
@@ -0,0 +1,468 @@
+// The interpretation's page (main-path.md, The Mirror and The Opening; How
+// the AI Appears §3 and §5; D164 item 1), opened by Start Interpretation in
+// SoulDreams Dev. Back (MP·14) top left pauses: everything is already kept
+// in the night (opening.dart), and Start Interpretation resumes it where it
+// was (C128-I item 4).
+//
+// The mirror: while it is asked, AI·7; then the mirror's line (C125-I·3,
+// the founder's stand-in) plain and centred, W6 above the boxes on a night
+// of several dreams, and each dream in its box in the app's voice and face
+// with its tag (MP·34), the read-back the dreamer checks (C135-I D4). Under
+// each box, the controls to move it up, merge it with the next and move it
+// down, icons named for a screen reader by MP·35 and MP·17's handles, which
+// are one part each in the register (Part 4). Tapping a box's text edits it
+// in place; while it is edited, a scissor beside it splits it at the caret
+// (Flutter cannot add a key to the phone's keyboard; Part 4). "Looks right"
+// (MP·16) ends the mirror.
+//
+// The opening: the dreams in the dreamer's voice, then each turn, the app's
+// line (composed, or its kind's stand-in: W1, W3, W4, W5) plain and centred,
+// the dreamer's answer in a bubble from the right; AI·1 before the first
+// turn, AI·2 between turns, AI·3 before the readings (labels; the shimmer
+// is not built). At the foot, while a turn waits for its answer, Interpret
+// Now (W2), a control, above the field, which sends with the keyboard's own
+// send key and, in a build that records, holds the microphone (MP·11, MP·64
+// while it records): the words heard go into the field, and no audio is
+// kept for an answer. A failure shows C4-P·6 alone (handover §5). When the
+// readings are kept, the page goes back to the night's page.
+import 'dart:async';
+
+import 'package:flutter/material.dart';
+
+import '../core/app_line.dart';
+import '../core/language.dart';
+import '../design/palette.dart';
+import '../design/stand_ins.dart';
+import '../design/tokens.g.dart';
+import '../journal/journal.dart';
+import '../journal/pages/parts.dart';
+import '../recording/recording.dart';
+import '../words/lines.g.dart';
+import 'opening.dart';
+import 'readings.dart';
+
+/// [line]'s handle as a visible placeholder (R1): MP·35 and MP·17 are one
+/// part each, so no control has words of its own yet (Part 4).
+String placeholder(Line line) => '[${line.handle}]';
+
+class InterpretationPage extends StatefulWidget {
+  const InterpretationPage({
+    super.key,
+    required this.journal,
+    required this.id,
+    required this.send,
+    required this.reader,
+    this.capture,
+    this.recording,
+  });
+
+  static const waitingKey = Key('interpretation-waits');
+  static const failedKey = Key('interpretation-failed');
+  static const looksRightKey = Key('interpretation-looks-right');
+  static const splitKey = Key('interpretation-split');
+  static const fieldKey = Key('interpretation-field');
+  static const micKey = Key('interpretation-mic');
+  static const nowKey = Key('interpretation-now');
+
+  /// Dream [i]'s box at the mirror, and its text field.
+  static Key boxKey(int i) => ValueKey('mirror-box-$i');
+  static Key fieldOf(int i) => ValueKey('mirror-field-$i');
+
+  /// The controls under dream [i]'s box.
+  static Key upKey(int i) => ValueKey('mirror-up-$i');
+  static Key mergeKey(int i) => ValueKey('mirror-merge-$i');
+  static Key downKey(int i) => ValueKey('mirror-down-$i');
+
+  /// The app's line at turn [i], and the dreamer's answer to it.
+  static Key turnKey(int i) => ValueKey('turn-$i');
+  static Key answerKey(int i) => ValueKey('answer-$i');
+
+  final Journal journal;
+  final String id;
+  final OpeningSend send;
+  final Reader reader;
+
+  /// Life Context's capture, which keeps nothing while Off (D134).
+  final Future<int> Function(String night, String text)? capture;
+
+  /// How to record by voice, or null; no audio is kept for an answer.
+  final Recording? recording;
+
+  @override
+  State<InterpretationPage> createState() => _InterpretationPageState();
+}
+
+class _InterpretationPageState extends State<InterpretationPage> {
+  late final Session _session;
+  final _boxes = <TextEditingController>[];
+  final _focus = <FocusNode>[];
+  int? _editing;
+  final _answer = TextEditingController();
+  final _scroll = ScrollController();
+  bool _left = false;
+
+  // A spoken answer: its session, and the field's words before it began.
+  RecordingSession? _heard;
+  String _before = '';
+  String _finals = '';
+
+  // A recording for answers: the same microphone and key, nothing kept.
+  Recording? get _voice => switch (widget.recording) {
+    final r? when r.on => Recording(on: true, microphone: r.microphone, key: r.key, connect: r.connect),
+    _ => null,
+  };
+
+  @override
+  void initState() {
+    super.initState();
+    _session = Session(
+      journal: widget.journal,
+      id: widget.id,
+      send: widget.send,
+      reader: widget.reader,
+      capture: widget.capture,
+    )..addListener(_changed);
+    unawaited(_session.start());
+  }
+
+  @override
+  void dispose() {
+    _session.removeListener(_changed);
+    unawaited(_heard?.cancel());
+    for (final c in _boxes) {
+      c.dispose();
+    }
+    for (final f in _focus) {
+      f.dispose();
+    }
+    _answer.dispose();
+    _scroll.dispose();
+    super.dispose();
+  }
+
+  void _changed() {
+    if (!mounted) return;
+    if (_session.stage == Stage.read && !_left) {
+      _left = true;
+      Navigator.of(context).pop();
+      return;
+    }
+    _syncBoxes();
+    setState(() {});
+    WidgetsBinding.instance.addPostFrameCallback((_) {
+      if (mounted && _scroll.hasClients && _session.stage != Stage.mirror) {
+        _scroll.jumpTo(_scroll.position.maxScrollExtent);
+      }
+    });
+  }
+
+  // The boxes follow the mirror when it changed other than by typing.
+  void _syncBoxes() {
+    final mirror = _session.mirror;
+    if (_boxes.length == mirror.length && [for (final c in _boxes) c.text].join('\u0000') == mirror.join('\u0000')) {
+      return;
+    }
+    for (final c in _boxes) {
+      c.dispose();
+    }
+    for (final f in _focus) {
+      f.dispose();
+    }
+    _boxes
+      ..clear()
+      ..addAll([for (final d in mirror) TextEditingController(text: d)]);
+    _focus
+      ..clear()
+      ..addAll([
+        for (var i = 0; i < mirror.length; i++)
+          FocusNode()..addListener(() => setState(() => _editing = _focus.indexWhere((f) => f.hasFocus))),
+      ]);
+    _editing = null;
+  }
+
+  Future<void> _split() async {
+    final i = _editing;
+    if (i == null || i < 0) return;
+    final at = _boxes[i].selection;
+    if (!at.isValid) return;
+    await _session.split(i, at.baseOffset);
+  }
+
+  Future<void> _send([String? _]) async {
+    final text = _answer.text;
+    if (await _session.answer(text)) _answer.clear();
+  }
+
+  Future<void> _now() async {
+    final text = _answer.text;
+    _answer.clear();
+    await _session.interpretNow(text);
+  }
+
+  Future<void> _mic() async {
+    if (_heard case final session?) {
+      await session.stop();
+      return;
+    }
+    final voice = _voice;
+    if (voice == null) return;
+    _before = _answer.text;
+    _finals = '';
+    final session = RecordingSession(
+      voice,
+      onHeard: (done, shown) {
+        _finals += done;
+        _answer.text = _before + _finals + shown;
+      },
+      onLevel: (_) {},
+      onStopping: () {},
+      onEnded: () {
+        _answer.text = _before + _finals;
+        if (mounted) setState(() => _heard = null);
+      },
+    );
+    setState(() => _heard = session);
+    if (!await session.start() && mounted) setState(() => _heard = null);
+  }
+
+  @override
+  Widget build(BuildContext context) {
+    final p = Palette.of(context);
+    const side = EdgeInsets.symmetric(horizontal: Spacing.pageSide);
+    final stage = _session.stage;
+    return Scaffold(
+      body: SafeArea(
+        child: Column(
+          crossAxisAlignment: CrossAxisAlignment.stretch,
+          children: [
+            Padding(
+              padding: side,
+              child: Align(
+                alignment: Alignment.centerLeft,
+                child: BackControl(onPressed: () => Navigator.of(context).pop()),
+              ),
+            ),
+            Expanded(
+              child: ListView(
+                controller: _scroll,
+                padding: const EdgeInsets.symmetric(vertical: StandIns.gap),
+                children: [
+                  if (stage == Stage.mirror) ..._mirror(p, side) else ..._opening(p, side),
+                  ..._state(p, side),
+                ],
+              ),
+            ),
+            if (stage == Stage.mirror)
+              Padding(
+                padding: const EdgeInsets.all(StandIns.gap),
+                child: Center(
+                  // At large text the words shrink to stay on one row.
+                  child: FittedBox(
+                    fit: BoxFit.scaleDown,
+                    child: KeyedSubtree(
+                      key: InterpretationPage.looksRightKey,
+                      child: PlainButton(Lines.MP_16.text(appLanguage), onPressed: () => _session.looksRight()),
+                    ),
+                  ),
+                ),
+              ),
+            if (stage == Stage.turn) _foot(p, side),
+          ],
+        ),
+      ),
+    );
+  }
+
+  Widget _app(String text, EdgeInsets side, Palette p, {Key? key}) => Padding(
+    key: key,
+    padding: side,
+    child: AppLine(text, style: StandIns.voiceApp(p.text), response: true),
+  );
+
+  // The mirror: its line, W6 on a night of several dreams, the boxes.
+  List<Widget> _mirror(Palette p, EdgeInsets side) {
+    final last = _boxes.length - 1;
+    Widget control(Key key, IconData icon, Line name, VoidCallback onTap) => Semantics(
+      key: key,
+      button: true,
+      label: placeholder(name),
+      excludeSemantics: true,
+      child: IconButton(onPressed: onTap, icon: Icon(icon, color: p.buttonText)),
+    );
+    return [
+      _app(Lines.C125_I_3.text(appLanguage), side, p),
+      if (_boxes.length > 1) ...[
+        const SizedBox(height: StandIns.gap),
+        _app(Lines.W6.text(appLanguage), side, p),
+      ],
+      for (var i = 0; i < _boxes.length; i++) ...[
+        const SizedBox(height: StandIns.gap),
+        Padding(
+          key: InterpretationPage.boxKey(i),
+          padding: side,
+          child: DecoratedBox(
+            decoration: BoxDecoration(
+              border: Border.all(color: p.buttonBorder),
+              borderRadius: BorderRadius.circular(Spacing.radius),
+            ),
+            child: Padding(
+              padding: StandIns.bubblePadding,
+              child: Column(
+                crossAxisAlignment: CrossAxisAlignment.start,
+                children: [
+                  DecoratedBox(
+                    decoration: BoxDecoration(
+                      gradient: LinearGradient(colors: [p.tagTop, p.tagBottom]),
+                      borderRadius: BorderRadius.circular(Spacing.radius),
+                    ),
+                    child: Padding(
+                      padding: StandIns.labelPadding,
+                      child: Text(Lines.MP_34(n: i + 1).text(appLanguage), style: TypeRoles.button.style(p.tagText)),
+                    ),
+                  ),
+                  Row(
+                    crossAxisAlignment: CrossAxisAlignment.start,
+                    children: [
+                      Expanded(
+                        child: TextField(
+                          key: InterpretationPage.fieldOf(i),
+                          controller: _boxes[i],
+                          focusNode: _focus[i],
+                          maxLines: null,
+                          style: StandIns.voiceApp(p.text),
+                          decoration: const InputDecoration.collapsed(hintText: null),
+                          onChanged: (text) => _session.edit(i, text),
+                        ),
+                      ),
+                      if (_editing == i)
+                        Semantics(
+                          key: InterpretationPage.splitKey,
+                          button: true,
+                          label: placeholder(Lines.MP_17),
+                          excludeSemantics: true,
+                          child: IconButton(onPressed: _split, icon: Icon(Icons.content_cut, color: p.buttonText)),
+                        ),
+                    ],
+                  ),
+                ],
+              ),
+            ),
+          ),
+        ),
+        if (last > 0)
+          Padding(
+            padding: side,
+            child: Row(
+              mainAxisAlignment: MainAxisAlignment.center,
+              children: [
+                if (i > 0) control(InterpretationPage.upKey(i), Icons.arrow_upward, Lines.MP_35, () => _session.moveUp(i)),
+                if (i < last) ...[
+                  control(InterpretationPage.mergeKey(i), Icons.call_merge, Lines.MP_17, () => _session.merge(i)),
+                  control(InterpretationPage.downKey(i), Icons.arrow_downward, Lines.MP_35, () => _session.moveDown(i)),
+                ],
+              ],
+            ),
+          ),
+      ],
+    ];
+  }
+
+  // Past the mirror: the dreams in the dreamer's voice, then each turn.
+  List<Widget> _opening(Palette p, EdgeInsets side) {
+    final night = _session.night;
+    final opening = night?.opening;
+    if (night == null || opening == null || _session.stage == Stage.failed) return const [];
+    return [
+      for (final d in night.dreams) ...[
+        DreamBubble(d, onTap: () {}),
+        const SizedBox(height: StandIns.bubbleGap),
+      ],
+      for (final (i, t) in opening.turns.indexed) ...[
+        const SizedBox(height: Spacing.turnApp),
+        _app(lineOf(t, appLanguage), side, p, key: InterpretationPage.turnKey(i)),
+        if (t.answer case final words?) ...[
+          const SizedBox(height: StandIns.gap),
+          KeyedSubtree(key: InterpretationPage.answerKey(i), child: DreamBubble(words, onTap: () {})),
+        ],
+      ],
+    ];
+  }
+
+  // The waiting label, or the failure sentence alone.
+  List<Widget> _state(Palette p, EdgeInsets side) {
+    Widget line(Key key, Line said) => Padding(
+      padding: side,
+      child: Semantics(
+        key: key,
+        liveRegion: true,
+        child: AppLine(said.text(appLanguage), style: StandIns.voiceApp(p.text)),
+      ),
+    );
+    return switch (_session.stage) {
+      Stage.waiting => [
+        const SizedBox(height: Spacing.turnApp),
+        line(InterpretationPage.waitingKey, switch (_session.wait) {
+          Wait.mirror => Lines.AI_7,
+          Wait.first => Lines.AI_1,
+          Wait.next => Lines.AI_2,
+          _ => Lines.AI_3,
+        }),
+      ],
+      Stage.failed => [const SizedBox(height: Spacing.turnApp), line(InterpretationPage.failedKey, Lines.C4_P_6)],
+      _ => const [],
+    };
+  }
+
+  // Interpret Now above the field; the field sends with the keyboard.
+  Widget _foot(Palette p, EdgeInsets side) {
+    final voice = _voice;
+    return Padding(
+      padding: const EdgeInsets.fromLTRB(Spacing.pageSide, StandIns.gap, Spacing.pageSide, StandIns.gap),
+      child: Column(
+        mainAxisSize: MainAxisSize.min,
+        children: [
+          FittedBox(
+            fit: BoxFit.scaleDown,
+            child: KeyedSubtree(
+              key: InterpretationPage.nowKey,
+              child: PlainButton(Lines.W2.text(appLanguage), onPressed: _now),
+            ),
+          ),
+          const SizedBox(height: StandIns.gap),
+          DecoratedBox(
+            decoration: BoxDecoration(
+              border: Border.all(color: p.buttonBorder),
+              borderRadius: BorderRadius.circular(Spacing.radius),
+            ),
+            child: Padding(
+              padding: StandIns.labelPadding,
+              child: Row(
+                children: [
+                  Expanded(
+                    child: TextField(
+                      key: InterpretationPage.fieldKey,
+                      controller: _answer,
+                      minLines: 1,
+                      maxLines: 4,
+                      textInputAction: TextInputAction.send,
+                      style: TypeRoles.voiceDreamer.style(p.text),
+                      decoration: const InputDecoration.collapsed(hintText: null),
+                      onSubmitted: _send,
+                    ),
+                  ),
+                  if (voice != null)
+                    IconButton(
+                      key: InterpretationPage.micKey,
+                      tooltip: _heard != null ? Lines.MP_64.text(appLanguage) : Lines.MP_11.text(appLanguage),
+                      onPressed: _mic,
+                      icon: Icon(_heard != null ? Icons.stop_rounded : Icons.mic_none, color: p.buttonText),
+                    ),
+                ],
+              ),
+            ),
+          ),
+        ],
+      ),
+    );
+  }
+}
diff --git a/app/lib/readings/opening.dart b/app/lib/readings/opening.dart
--- a/app/lib/readings/opening.dart
+++ b/app/lib/readings/opening.dart
@@ -143,6 +143,20 @@ final _wordEnd = RegExp(r'[\p{L}\p{N}]$', unicode: true);
   return (rest: before.replaceFirst(_before, '').trim(), now: true);
 }
 
+/// What the app says at [turn] in [lang]: its composed line, or the
+/// founder's stand-in for its kind (main-path.md, The Opening; handover §5):
+/// W1, W3, W4, and W5 naming the bridge's image.
+String lineOf(Turn turn, Lang lang) =>
+    turn.line ??
+    switch (turn.kind) {
+      TurnKind.stoodOut => Lines.W1.text(lang),
+      TurnKind.stance => Lines.W3.text(lang),
+      TurnKind.asking => Lines.W4.text(lang),
+      TurnKind.bridge => Lines.W5(pointedImage: turn.image!).text(lang),
+      // A question always has its line (Turn).
+      TurnKind.question => throw StateError('question'),
+    };
+
 /// Where a session stands.
 enum Stage { idle, waiting, mirror, turn, read, failed, nothing, gone }
 
diff --git a/app/lib/readings/readings.dart b/app/lib/readings/readings.dart
--- a/app/lib/readings/readings.dart
+++ b/app/lib/readings/readings.dart
@@ -5,19 +5,17 @@
 // The answer is one to three readings, each a tradition (its place among
 // the lens labels, W13) and its words, and each model call's counts and cost
 // (head's message 34), kept beside the readings only in the builds that keep
-// them (SoulDreams Dev; the founder's, later). What Start Interpretation does: the
-// readings kept in the night, which is then read; a failure keeps nothing,
-// and the night stays unread (handover §5). Nothing of a night is ever
-// logged: a failure logs its status alone (R3). SoulDreams Dev only; until
-// the instructions come, our server answers with its stand-in.
+// them (SoulDreams Dev; the founder's, later). With an opening (D164 item
+// 2), the request holds its turns answered. Start Interpretation's session
+// (opening.dart) asks for them and keeps them. Nothing of a night is ever
+// logged (R3). SoulDreams Dev only; until the instructions come, our server
+// answers with its stand-in.
 import 'dart:convert';
 import 'dart:io';
 
 import 'package:flutter/foundation.dart';
 
 import '../core/hosts.dart';
-import '../core/safe_log.dart';
-import '../journal/journal.dart';
 import '../journal/night.dart';
 import '../life_context/life_context.dart';
 
@@ -154,29 +152,3 @@ final class Reader {
   /// What Life Context gives at this moment (D134).
   Future<List<String>?> kept() => _kept();
 }
-
-/// What one Start Interpretation did.
-enum Interpreted { nothing, read, failed, gone }
-
-/// Reads [night] with [reader] and keeps its readings in [journal]. A night
-/// already read, or with no dream in words yet, is not sent.
-Future<Interpreted> interpret(Journal journal, Reader reader, Night night) async {
-  if (night.readings != null || night.dreams.isEmpty) return Interpreted.nothing;
-  final NightAnswer answer;
-  try {
-    answer = await reader.read(night);
-  } on Object catch (e) {
-    SafeLog.event(LogEvent.readingFailed, [e is ReadingFailure ? e.status : -3]);
-    return Interpreted.failed;
-  }
-  final bool kept;
-  try {
-    kept = await journal.keepReadings(night.id, answer.readings, usage: answer.usage);
-  } on Object {
-    SafeLog.event(LogEvent.readingKeepFailed);
-    return Interpreted.failed;
-  }
-  if (!kept) return Interpreted.gone;
-  SafeLog.event(LogEvent.readingRead, [answer.readings.length]);
-  return Interpreted.read;
-}
diff --git a/app/test/dev_only_test.dart b/app/test/dev_only_test.dart
--- a/app/test/dev_only_test.dart
+++ b/app/test/dev_only_test.dart
@@ -105,6 +105,7 @@ void main() {
     );
     expect(files, containsAll(['lib/feedback/feedback.dart', 'lib/feedback/feedback_section.dart']));
     expect(files, containsAll(['lib/readings/readings.dart', 'lib/readings/painting.dart']));
+    expect(files, containsAll(['lib/readings/opening.dart', 'lib/readings/interpretation_page.dart']));
   });
 
   // R8, D108: the journal's pages, which testers will get, carry only the
diff --git a/app/test/journal/pages/journal_home_test.dart b/app/test/journal/pages/journal_home_test.dart
--- a/app/test/journal/pages/journal_home_test.dart
+++ b/app/test/journal/pages/journal_home_test.dart
@@ -20,7 +20,9 @@ import 'package:souldreams/journal/pages/journal_home.dart';
 import 'package:souldreams/journal/pages/journal_page.dart';
 import 'package:souldreams/journal/pages/typing_page.dart';
 import 'package:souldreams/onboarding/onboarding.dart';
+import 'package:souldreams/readings/opening.dart';
 import 'package:souldreams/readings/painting.dart';
+import 'package:souldreams/readings/readings.dart';
 import 'package:souldreams/recording/recording.dart';
 import 'package:souldreams/settings/consents.dart';
 import 'package:souldreams/settings/settings.dart';
@@ -186,6 +188,17 @@ void main() {
     expect(page.painter, same(painter));
   });
 
+  testWidgets("Dev's sender for the opening is handed to the journal", (tester) async {
+    JournalStore.newQueueForTests();
+    final send = OpeningSend(
+      mirror: (body) async => throw const ReadingFailure(0),
+      next: (body) async => throw const ReadingFailure(0),
+    );
+    await tester.pumpWidget(SoulDreamsApp(home: JournalHome(files: agreed(MemoryJournalFiles()), openNight: send)));
+    await tester.pumpAndSettle();
+    expect(tester.widget<JournalPage>(find.byType(JournalPage)).openNight, same(send));
+  });
+
   testWidgets('by default no night is read', (tester) async {
     JournalStore.newQueueForTests();
     await tester.pumpWidget(SoulDreamsApp(home: JournalHome(files: agreed(MemoryJournalFiles()))));
@@ -281,7 +294,7 @@ void main() {
       contains(
         'JournalHome(files: files, after: check, recording: recording, nightAction: const FounderExport().action, '
         "read: read, preview: const String.fromEnvironment('PREVIEW_KEPT'), feedback: feedback, readNight: readNight, "
-        'painter: painter)',
+        'openNight: openNight, painter: painter)',
       ),
     );
     // Every night read only in a build made for the by-eye preview (D110).
@@ -294,6 +307,8 @@ void main() {
     // message 33: SoulDreams Dev only).
     // Each night's calls' counts kept beside it (head's message 34).
     expect(text, contains("liveReading(betaKey: const String.fromEnvironment('BETA_KEY'), keepUsage: true);"));
+    // The mirror and each turn, the same way (D164).
+    expect(text, contains("liveOpening(betaKey: const String.fromEnvironment('BETA_KEY'), keepUsage: true);"));
     // A read night's own painting, through our server with the same key (D162).
     expect(text, contains("final painter = Painter(livePainting(betaKey: const String.fromEnvironment('BETA_KEY')));"));
   });
diff --git a/app/test/journal/pages/journal_page_test.dart b/app/test/journal/pages/journal_page_test.dart
--- a/app/test/journal/pages/journal_page_test.dart
+++ b/app/test/journal/pages/journal_page_test.dart
@@ -25,6 +25,8 @@ import 'package:souldreams/journal/pages/parts.dart';
 import 'package:souldreams/journal/pages/sky_mark.dart';
 import 'package:souldreams/journal/pages/typing_page.dart';
 import 'package:souldreams/journal/row_text.dart';
+import 'package:souldreams/readings/interpretation_page.dart';
+import 'package:souldreams/readings/opening.dart';
 import 'package:souldreams/readings/painting.dart';
 import 'package:souldreams/readings/readings.dart';
 import 'package:souldreams/journal/sky.dart';
@@ -670,9 +672,9 @@ void main() {
     expect(find.byType(TypingPage), findsOneWidget);
   });
 
-  // The readings (head's message 33): given SoulDreams Dev's reading, a
-  // night opened from its row reads with Start Interpretation; back on the
-  // list, its row shows it read (its painting).
+  // The readings (head's message 33; D164): given SoulDreams Dev's reading
+  // and sender, a night opened from its row is read through the
+  // interpretation's page; back on the list, its row shows it read.
   testWidgets("with a reading, Start Interpretation reads; the row shows it read", (tester) async {
     final h = await Harness.make();
     final n = await keep(h, 'two-dreams-en', stockholm(2026, 6, 2, 23));
@@ -686,6 +688,10 @@ void main() {
           sent.add(body);
           return (readings: [Reading(0, '[STAND-IN · 1]')], usage: null);
         },
+        openNight: OpeningSend(
+          mirror: (body) async => (dreams: n.dreams, usage: null),
+          next: (body) async => (next: null, usage: null),
+        ),
       ),
     );
     final look = lookOf(n, read: true, paintings: NightArt.paintings);
@@ -695,8 +701,10 @@ void main() {
     await tester.pumpAndSettle();
     await tester.tap(find.byKey(NightPage.startKey));
     await tester.pumpAndSettle();
+    await tester.tap(find.byKey(InterpretationPage.looksRightKey));
+    await tester.pumpAndSettle();
     // Life Context absent: nothing kept is sent.
-    expect(sent, [requestOf(n, null)]);
+    expect(sent, [requestOf(n.withOpening(Opening()), null)]);
     expect((await h.journal.night(n.id))!.readings, [Reading(0, '[STAND-IN · 1]')]);
     await tester.tap(find.byKey(BackControl.buttonKey));
     await tester.pumpAndSettle();
@@ -713,6 +721,6 @@ void main() {
     await tester.tap(find.byKey(NightPage.startKey));
     await tester.pumpAndSettle();
     expect((await h.journal.night(n.id))!.readings, isNull);
-    expect(find.byKey(NightPage.waitingKey, skipOffstage: false), findsNothing);
+    expect(find.byType(InterpretationPage), findsNothing);
   });
 }
diff --git a/app/test/journal/pages/night_page_test.dart b/app/test/journal/pages/night_page_test.dart
--- a/app/test/journal/pages/night_page_test.dart
+++ b/app/test/journal/pages/night_page_test.dart
@@ -5,9 +5,9 @@
 // typing screen; Add dreams and Start Interpretation at the foot; the menu,
 // a bordered pill opening the phone's menu, holding delete, spoken as
 // MP·39, and above it the item an entry point gives (D107 item 1); one confirmation, Cancel first, Delete destructive; deleting
-// leaves nothing. The readings (head's message 33): Start Interpretation
-// reads the night with the page's reader (SoulDreams Dev's), AI·3 while it
-// waits, C4-P·6 alone when it fails; a read night shows MP·20, "The
+// leaves nothing. The readings (head's message 33; D164): Start
+// Interpretation opens the interpretation's page with the page's reader and
+// sender (SoulDreams Dev's); a read night shows its opening, MP·20, "The
 // Readings" (MP·36) and its readings, each under its tradition's label.
 import 'dart:async';
 import 'dart:io';
@@ -30,6 +30,8 @@ import 'package:souldreams/journal/pages/parts.dart';
 import 'package:souldreams/journal/pages/typing_page.dart';
 import 'package:souldreams/journal/row_text.dart';
 import 'package:souldreams/journal/search.dart';
+import 'package:souldreams/readings/interpretation_page.dart';
+import 'package:souldreams/readings/opening.dart';
 import 'package:souldreams/readings/painting.dart';
 import 'package:souldreams/readings/readings.dart';
 import 'package:souldreams/recording/recording.dart';
@@ -95,7 +97,9 @@ void main() {
     bool images = true,
     bool agreed = true,
     Reader? reader,
+    OpeningSend? send,
     List<Reading>? readings,
+    Opening? opening,
     bool personal = false,
     Painter? painter,
   }) async {
@@ -118,7 +122,7 @@ void main() {
       await h.store.save(n);
     }
     if (readings != null) {
-      n = n.withReadings(readings);
+      n = n.withOpening(opening).withReadings(readings);
       await h.store.save(n);
     }
     // A first read that fails leaves the page blank, with no picture.
@@ -135,6 +139,7 @@ void main() {
           query: query,
           agreed: agreed,
           reader: reader,
+          send: send,
           personal: personal,
           painter: painter,
         ),
@@ -970,39 +975,43 @@ void main() {
   // the server's stand-in gives them: no tradition's words.
   final three = [Reading(0, '[STAND-IN · 1]'), Reading(1, '[STAND-IN · 2]'), Reading(2, '[STAND-IN · 3]')];
 
-  // A reader whose answer waits for [answer]; each request kept.
-  ({Reader reader, List<Map<String, Object?>> sent, Completer<List<Reading>> Function() next}) held() {
-    final sent = <Map<String, Object?>>[];
-    var answer = Completer<List<Reading>>();
-    final reader = Reader((body) {
-      sent.add(body);
-      return answer.future.then((r) => (readings: r, usage: null));
-    }, () async => null);
+  // Our server's stand-in, at once: the mirror as sent, no turn, then
+  // [readings]; each request kept.
+  ({Reader reader, OpeningSend send, List<String> sent}) quick([List<Reading>? readings]) {
+    final sent = <String>[];
     return (
-      reader: reader,
       sent: sent,
-      next: () => answer = Completer<List<Reading>>(),
+      send: OpeningSend(
+        mirror: (body) async {
+          sent.add('mirror');
+          return (dreams: (body['dreams']! as List<Object?>).cast<String>(), usage: null);
+        },
+        next: (body) async {
+          sent.add('opening');
+          return (next: null, usage: null);
+        },
+      ),
+      reader: Reader((body) async {
+        sent.add('reading');
+        return (readings: readings ?? three, usage: null);
+      }, () async => null),
     );
   }
 
-  testWidgets('Start Interpretation: AI·3 while it reads, then the readings, kept', (tester) async {
-    final r = held();
-    final answer = r.next();
-    await open(tester, reader: r.reader);
+  // D164 item 1: Start Interpretation opens the interpretation's page; once
+  // the readings are kept, the night's page shows them.
+  testWidgets('Start Interpretation opens the mirror; read, the readings show', (tester) async {
+    final q = quick();
+    await open(tester, reader: q.reader, send: q.send);
     expect(find.byKey(NightPage.readingsKey, skipOffstage: false), findsNothing);
     await tester.tap(find.byKey(NightPage.startKey));
-    await tester.pump();
-    await tester.pump();
-    expect(find.descendant(of: find.byKey(NightPage.waitingKey), matching: find.byType(AppLine)), findsOneWidget);
-    expect(tester.widget<AppLine>(find.byType(AppLine).last).text, Lines.AI_3.text(Lang.en));
-    expect(r.sent, [requestOf(n, null)]);
-    // A second tap while it reads sends nothing more.
-    await tester.tap(find.byKey(NightPage.startKey), warnIfMissed: false);
-    await tester.pump();
-    expect(r.sent, hasLength(1));
-    answer.complete(three);
     await tester.pumpAndSettle();
-    expect(find.byKey(NightPage.waitingKey, skipOffstage: false), findsNothing);
+    expect(find.byType(InterpretationPage), findsOneWidget);
+    expect(q.sent, ['mirror']);
+    await tester.tap(find.byKey(InterpretationPage.looksRightKey));
+    await tester.pumpAndSettle();
+    expect(q.sent, ['mirror', 'opening', 'reading']);
+    expect(find.byType(InterpretationPage), findsNothing);
     expect(find.byKey(NightPage.readingsKey, skipOffstage: false), findsOneWidget);
     for (final x in three) {
       expect(find.text(x.text, skipOffstage: false), findsOneWidget);
@@ -1013,54 +1022,57 @@ void main() {
     expect(find.byKey(NightPage.addKey), findsOneWidget);
   });
 
-  testWidgets('a failed reading: C4-P·6 alone, unread; Start Interpretation again', (tester) async {
-    final r = held();
-    final first = r.next();
-    await open(tester, reader: r.reader);
+  testWidgets('left at the mirror: Start Interpretation resumes it there', (tester) async {
+    final q = quick();
+    await open(tester, reader: q.reader, send: q.send);
     await tester.tap(find.byKey(NightPage.startKey));
-    await tester.pump();
-    first.completeError(const ReadingFailure(502));
     await tester.pumpAndSettle();
-    expect(find.descendant(of: find.byKey(NightPage.failedKey), matching: find.byType(AppLine)), findsOneWidget);
-    expect(tester.widget<AppLine>(find.byType(AppLine).last).text, Lines.C4_P_6.text(Lang.en));
-    expect(find.byKey(NightPage.waitingKey, skipOffstage: false), findsNothing);
-    expect(find.byKey(NightPage.readingsKey, skipOffstage: false), findsNothing);
-    expect(find.text(Lines.MP_20.text(Lang.en), skipOffstage: false), findsNothing);
-    expect((await h.journal.night(n.id))!.readings, isNull);
-    final second = r.next();
+    await tester.tap(find.byKey(BackControl.buttonKey));
+    await tester.pumpAndSettle();
+    expect(find.byType(InterpretationPage), findsNothing);
     await tester.tap(find.byKey(NightPage.startKey));
-    await tester.pump();
-    await tester.pump();
-    expect(find.byKey(NightPage.failedKey), findsNothing);
-    expect(find.byKey(NightPage.waitingKey), findsOneWidget);
-    second.complete(three.take(1).toList());
     await tester.pumpAndSettle();
-    expect(find.byKey(NightPage.readingKey(0), skipOffstage: false), findsOneWidget);
-    expect(find.byKey(NightPage.readingKey(1), skipOffstage: false), findsNothing);
+    expect(find.byKey(InterpretationPage.looksRightKey), findsOneWidget);
+    expect(q.sent, ['mirror']);
   });
 
-  testWidgets('the waiting and failure lines are heard as they come', (tester) async {
-    final r = held();
-    final answer = r.next();
-    await open(tester, reader: r.reader);
+  testWidgets('without a sender, Start Interpretation opens nothing', (tester) async {
+    final q = quick();
+    await open(tester, reader: q.reader);
     await tester.tap(find.byKey(NightPage.startKey));
-    await tester.pump();
-    await tester.pump();
-    expect(tester.widget<Semantics>(find.byKey(NightPage.waitingKey)).properties.liveRegion, isTrue);
-    answer.completeError(const ReadingFailure(0));
     await tester.pumpAndSettle();
-    expect(tester.widget<Semantics>(find.byKey(NightPage.failedKey)).properties.liveRegion, isTrue);
+    expect(find.byType(InterpretationPage), findsNothing);
+    expect(q.sent, isEmpty);
   });
 
   testWidgets('before agreeing, with a reader: the popup, nothing sent', (tester) async {
-    final r = held();
-    r.next();
-    await open(tester, wide: true, agreed: false, reader: r.reader);
+    final q = quick();
+    await open(tester, wide: true, agreed: false, reader: q.reader, send: q.send);
     await tester.tap(find.byKey(NightPage.startKey));
     await tester.pumpAndSettle();
     expect(find.text(PendingLines.MP_101.text(Lang.en)), findsOneWidget);
-    expect(r.sent, isEmpty);
-    expect(find.byKey(NightPage.waitingKey), findsNothing);
+    expect(q.sent, isEmpty);
+    expect(find.byType(InterpretationPage), findsNothing);
+  });
+
+  // D164 item 2: a read night shows its opening between its dreams and
+  // MP·20; the Questions jump brings its first turn into view.
+  testWidgets('a read night shows its opening; Questions jumps to it', (tester) async {
+    final opening = Opening(turns: [
+      Turn(TurnKind.stoodOut, answer: '[stood out]'),
+      Turn(TurnKind.question, line: '[STAND-IN · question 1]', answer: '[answer]'),
+    ]);
+    await open(tester, read: isRead, readings: three, opening: opening);
+    final first = find.text(Lines.W1.text(Lang.en), skipOffstage: false);
+    expect(first, findsOneWidget);
+    expect(find.text('[STAND-IN · question 1]', skipOffstage: false), findsOneWidget);
+    expect(find.widgetWithText(DreamBubble, '[answer]', skipOffstage: false), findsOneWidget);
+    final mp20 = find.text(Lines.MP_20.text(Lang.en), skipOffstage: false);
+    expect(tester.getTopLeft(first).dy, lessThan(tester.getTopLeft(mp20).dy));
+    expect(tester.getTopLeft(find.text(n.dreams.last, skipOffstage: false)).dy, lessThan(tester.getTopLeft(first).dy));
+    await tester.tap(find.byKey(NightPage.jumpKey(Jump.questions)));
+    await tester.pumpAndSettle();
+    expect(first.hitTestable(), findsOneWidget);
   });
 
   // A window tall enough to hold the whole night, so every part is built.
@@ -1276,14 +1288,13 @@ void main() {
     });
 
     testWidgets('read by Start Interpretation, then painted', (tester) async {
-      final r = held();
-      final answer = r.next();
+      final q = quick();
       final p = painting();
-      await open(tester, read: isRead, reader: r.reader, personal: true, painter: p.painter);
+      await open(tester, read: isRead, reader: q.reader, send: q.send, personal: true, painter: p.painter);
       expect(p.asked, isEmpty);
       await tester.tap(find.byKey(NightPage.startKey));
-      await tester.pump();
-      answer.complete(three);
+      await tester.pumpAndSettle();
+      await tester.tap(find.byKey(InterpretationPage.looksRightKey));
       await tester.pumpAndSettle();
       expect(p.asked, hasLength(1));
       expect(find.text(Lines.MP_81.text(Lang.en)), findsOneWidget);
diff --git a/app/test/readings/interpretation_page_test.dart b/app/test/readings/interpretation_page_test.dart
new file mode 100644
--- /dev/null
+++ b/app/test/readings/interpretation_page_test.dart
@@ -0,0 +1,311 @@
+// The interpretation's page (main-path.md, The Mirror and The Opening; How
+// the AI Appears §3, §5; D164 item 1): AI·7 while the mirror is asked; the
+// mirror's line, W6 on a night of several dreams, each dream in its box
+// with its tag, controls to move up, merge and move down, the scissor while
+// a box is edited, "Looks right"; then the dreams in the dreamer's voice and
+// each turn, the app's line and the dreamer's answer; AI·1, AI·2 and AI·3
+// while each is asked; the field at the foot, typed or spoken, and
+// Interpret Now above it; C4-P·6 alone on a failure. Back pauses. Every
+// word on screen is a line or an invented night's (R1, R2).
+import 'dart:async';
+
+import 'package:flutter/material.dart';
+import 'package:flutter_test/flutter_test.dart';
+import 'package:souldreams/core/app_line.dart';
+import 'package:souldreams/journal/night.dart';
+import 'package:souldreams/journal/pages/parts.dart';
+import 'package:souldreams/readings/interpretation_page.dart';
+import 'package:souldreams/readings/opening.dart';
+import 'package:souldreams/readings/readings.dart';
+import 'package:souldreams/recording/recording.dart';
+import 'package:souldreams/words/lines.g.dart';
+
+import '../journal/pages/harness.dart';
+import '../journal/zones.dart';
+import '../recording/fakes.dart';
+
+/// Our server, held: each step's answer waits for the test.
+final class Held {
+  final sent = <(String, Map<String, Object?>)>[];
+  final _answers = <Completer<Object>>[];
+
+  Completer<Object> _next(String path, Map<String, Object?> body) {
+    sent.add((path, body));
+    final c = Completer<Object>();
+    _answers.add(c);
+    return c;
+  }
+
+  /// Answers the oldest step waiting with [answer], or fails it with [error].
+  void answer(Object answer) => _answers.removeAt(0).complete(answer);
+  void fail(Object error) => _answers.removeAt(0).completeError(error);
+
+  OpeningSend get send => OpeningSend(
+    mirror: (body) async => await _next('mirror', body).future as MirrorAnswer,
+    next: (body) async => await _next('opening', body).future as NextAnswer,
+  );
+
+  Reader get reader => Reader((body) async => await _next('reading', body).future as NightAnswer, () async => null);
+}
+
+void main() {
+  late Harness h;
+  late Night n;
+  late Held server;
+  late List<(String, String)> captured;
+  final readings = [Reading(0, '[STAND-IN · 1]')];
+
+  // A window tall enough for every box, or a phone's.
+  Future<void> open(WidgetTester tester, {String key = 'named-three-dreams-sv', Recording? recording, bool phone = false}) async {
+    tester.view.physicalSize = Size(1170, phone ? 2532 : 7000);
+    tester.view.devicePixelRatio = 3;
+    addTearDown(tester.view.reset);
+    h = await Harness.make();
+    n = await keep(h, key, stockholm(2026, 6, 2, 23));
+    server = Held();
+    captured = [];
+    await h.pump(
+      tester,
+      Opener(
+        () async => InterpretationPage(
+          journal: h.journal,
+          id: n.id,
+          send: server.send,
+          reader: server.reader,
+          capture: (night, text) async {
+            captured.add((night, text));
+            return 1;
+          },
+          recording: recording,
+        ),
+      ),
+    );
+    await tester.tap(find.byKey(Opener.openKey));
+    await tester.pump();
+    await tester.pump();
+  }
+
+  // The mirror read back as sent: the stand-in's way (Part 4).
+  Future<void> mirror(WidgetTester tester) async {
+    server.answer((dreams: n.dreams, usage: null));
+    await tester.pumpAndSettle();
+  }
+
+  Future<void> next(WidgetTester tester, Turn? turn) async {
+    server.answer((next: turn, usage: null));
+    await tester.pumpAndSettle();
+  }
+
+  String lineIn(WidgetTester tester, Key key) =>
+      tester.widget<AppLine>(find.descendant(of: find.byKey(key), matching: find.byType(AppLine))).text;
+
+  testWidgets('AI·7 while the mirror is asked, heard as it comes', (tester) async {
+    await open(tester);
+    expect(server.sent.single.$1, 'mirror');
+    expect(server.sent.single.$2, mirrorRequest(n));
+    expect(lineIn(tester, InterpretationPage.waitingKey), Lines.AI_7.text(Lang.en));
+    expect(tester.widget<Semantics>(find.byKey(InterpretationPage.waitingKey)).properties.liveRegion, isTrue);
+  });
+
+  testWidgets('the mirror: its line, W6, each dream boxed with its tag', (tester) async {
+    await open(tester);
+    await mirror(tester);
+    expect(find.text(Lines.C125_I_3.text(Lang.en)), findsOneWidget);
+    expect(find.text(Lines.W6.text(Lang.en)), findsOneWidget);
+    for (final (i, d) in n.dreams.indexed) {
+      expect(find.text(Lines.MP_34(n: i + 1).text(Lang.en)), findsOneWidget);
+      expect(find.descendant(of: find.byKey(InterpretationPage.boxKey(i)), matching: find.text(d)), findsOneWidget);
+    }
+    expect(find.byKey(InterpretationPage.looksRightKey), findsOneWidget);
+    expect(find.text(Lines.MP_16.text(Lang.en)), findsOneWidget);
+    expect(find.byKey(InterpretationPage.fieldKey), findsNothing);
+  });
+
+  testWidgets('one dream: no W6, no controls between boxes', (tester) async {
+    await open(tester, key: 'one-dream-sv');
+    await mirror(tester);
+    expect(find.text(Lines.W6.text(Lang.en)), findsNothing);
+    expect(find.byKey(InterpretationPage.mergeKey(0)), findsNothing);
+    expect(find.byKey(InterpretationPage.downKey(0)), findsNothing);
+  });
+
+  testWidgets('move down, move up and merge: the boxes follow, kept', (tester) async {
+    await open(tester);
+    await mirror(tester);
+    final [a, b, c] = n.dreams;
+    await tester.tap(find.byKey(InterpretationPage.downKey(0)));
+    await tester.pumpAndSettle();
+    expect((await h.journal.night(n.id))!.opening!.mirror, [b, a, c]);
+    await tester.tap(find.byKey(InterpretationPage.upKey(2)));
+    await tester.pumpAndSettle();
+    expect((await h.journal.night(n.id))!.opening!.mirror, [b, c, a]);
+    await tester.tap(find.byKey(InterpretationPage.mergeKey(0)));
+    await tester.pumpAndSettle();
+    expect((await h.journal.night(n.id))!.opening!.mirror, ['$b\n$c', a]);
+    expect(find.descendant(of: find.byKey(InterpretationPage.boxKey(1)), matching: find.text(a)), findsOneWidget);
+    expect(find.byKey(InterpretationPage.upKey(0)), findsNothing);
+    expect(find.byKey(InterpretationPage.downKey(1)), findsNothing);
+  });
+
+  testWidgets('a box edited in place; the scissor splits at the caret', (tester) async {
+    await open(tester);
+    await mirror(tester);
+    expect(find.byKey(InterpretationPage.splitKey), findsNothing);
+    await tester.enterText(find.byKey(InterpretationPage.fieldOf(0)), '[one] [two]');
+    await tester.pumpAndSettle();
+    expect((await h.journal.night(n.id))!.opening!.mirror!.first, '[one] [two]');
+    final field = tester.widget<TextField>(find.byKey(InterpretationPage.fieldOf(0)));
+    field.controller!.selection = const TextSelection.collapsed(offset: 5);
+    await tester.pump();
+    await tester.tap(find.byKey(InterpretationPage.splitKey));
+    await tester.pumpAndSettle();
+    expect((await h.journal.night(n.id))!.opening!.mirror!.take(2), ['[one]', '[two]']);
+    expect(find.text(Lines.MP_34(n: 4).text(Lang.en)), findsOneWidget);
+  });
+
+  testWidgets('the controls are named by their handles until filed in parts', (tester) async {
+    final handle = tester.ensureSemantics();
+    await open(tester);
+    await mirror(tester);
+    expect(tester.getSemantics(find.byKey(InterpretationPage.mergeKey(0))).label, '[MP·17]');
+    expect(tester.getSemantics(find.byKey(InterpretationPage.downKey(0))).label, '[MP·35]');
+    expect(tester.getSemantics(find.byKey(InterpretationPage.upKey(1))).label, '[MP·35]');
+    handle.dispose();
+  });
+
+  testWidgets('Looks right: AI·1, then W1 for what stood out, the field', (tester) async {
+    await open(tester);
+    await mirror(tester);
+    await tester.tap(find.byKey(InterpretationPage.looksRightKey));
+    await tester.pump();
+    await tester.pump();
+    expect(lineIn(tester, InterpretationPage.waitingKey), Lines.AI_1.text(Lang.en));
+    await next(tester, Turn(TurnKind.stoodOut));
+    expect(find.byKey(InterpretationPage.looksRightKey), findsNothing);
+    for (final d in n.dreams) {
+      expect(find.widgetWithText(DreamBubble, d), findsOneWidget);
+    }
+    expect(lineIn(tester, InterpretationPage.turnKey(0)), Lines.W1.text(Lang.en));
+    expect(find.byKey(InterpretationPage.fieldKey), findsOneWidget);
+    expect(find.text(Lines.W2.text(Lang.en)), findsOneWidget);
+  });
+
+  testWidgets('an answer typed and sent: its bubble, AI·2, then the question', (tester) async {
+    await open(tester);
+    await mirror(tester);
+    await tester.tap(find.byKey(InterpretationPage.looksRightKey));
+    await tester.pump();
+    await next(tester, Turn(TurnKind.stoodOut));
+    await tester.enterText(find.byKey(InterpretationPage.fieldKey), '[stood out]');
+    await tester.testTextInput.receiveAction(TextInputAction.send);
+    await tester.pump();
+    await tester.pump();
+    expect(lineIn(tester, InterpretationPage.waitingKey), Lines.AI_2.text(Lang.en));
+    expect(find.descendant(of: find.byKey(InterpretationPage.answerKey(0)), matching: find.text('[stood out]')),
+        findsOneWidget);
+    await next(tester, Turn(TurnKind.question, line: '[STAND-IN · question 1]'));
+    expect(tester.widget<TextField>(find.byKey(InterpretationPage.fieldKey)).controller!.text, isEmpty);
+    expect(lineIn(tester, InterpretationPage.turnKey(1)), '[STAND-IN · question 1]');
+  });
+
+  testWidgets("the bridge's stand-in names its image", (tester) async {
+    await open(tester);
+    await mirror(tester);
+    await tester.tap(find.byKey(InterpretationPage.looksRightKey));
+    await tester.pump();
+    await next(tester, Turn(TurnKind.bridge, image: '[STAND-IN · image]'));
+    expect(lineIn(tester, InterpretationPage.turnKey(0)), Lines.W5(pointedImage: '[STAND-IN · image]').text(Lang.en));
+  });
+
+  testWidgets('Interpret Now: what is typed kept, AI·3, then back, read', (tester) async {
+    await open(tester);
+    await mirror(tester);
+    await tester.tap(find.byKey(InterpretationPage.looksRightKey));
+    await tester.pump();
+    await next(tester, Turn(TurnKind.stoodOut));
+    await tester.enterText(find.byKey(InterpretationPage.fieldKey), '[typed]');
+    await tester.tap(find.byKey(InterpretationPage.nowKey));
+    await tester.pump();
+    await tester.pump();
+    expect(lineIn(tester, InterpretationPage.waitingKey), Lines.AI_3.text(Lang.en));
+    expect(server.sent.last.$1, 'reading');
+    server.answer((readings: readings, usage: null));
+    await tester.pumpAndSettle();
+    expect(find.byType(InterpretationPage), findsNothing);
+    final read = (await h.journal.night(n.id))!;
+    expect(read.readings, readings);
+    expect(read.opening!.turns.single.answer, '[typed]');
+    expect(captured, [(n.id, '[typed]')]);
+  });
+
+  testWidgets('a failure: C4-P·6 alone, heard; nothing else kept', (tester) async {
+    await open(tester);
+    await mirror(tester);
+    await tester.tap(find.byKey(InterpretationPage.looksRightKey));
+    await tester.pump();
+    server.fail(const ReadingFailure(502));
+    await tester.pumpAndSettle();
+    expect(lineIn(tester, InterpretationPage.failedKey), Lines.C4_P_6.text(Lang.en));
+    expect(tester.widget<Semantics>(find.byKey(InterpretationPage.failedKey)).properties.liveRegion, isTrue);
+    expect(find.byKey(InterpretationPage.waitingKey), findsNothing);
+    expect(find.byKey(InterpretationPage.fieldKey), findsNothing);
+    expect(find.byType(DreamBubble), findsNothing);
+    expect((await h.journal.night(n.id))!.opening, isNull);
+  });
+
+  testWidgets('Back pauses: the page goes, the opening stays', (tester) async {
+    await open(tester);
+    await mirror(tester);
+    await tester.tap(find.byKey(BackControl.buttonKey));
+    await tester.pumpAndSettle();
+    expect(find.byType(InterpretationPage), findsNothing);
+    expect((await h.journal.night(n.id))!.opening!.mirror, n.dreams);
+  });
+
+  testWidgets('a spoken answer: the words heard go into the field', (tester) async {
+    final mic = SilentMicrophone();
+    final link = MemoryLink();
+    await open(tester,
+        recording: Recording(on: true, microphone: mic, key: () async => 'k', connect: (_) async => link));
+    await mirror(tester);
+    await tester.tap(find.byKey(InterpretationPage.looksRightKey));
+    await tester.pump();
+    await next(tester, Turn(TurnKind.stoodOut));
+    await tester.tap(find.byKey(InterpretationPage.micKey));
+    await tester.pump();
+    await tester.pump();
+    expect(mic.running, isTrue);
+    link.reply(reply(done: ['[spoken'], shown: [' words]']));
+    await tester.pump();
+    expect(tester.widget<TextField>(find.byKey(InterpretationPage.fieldKey)).controller!.text, '[spoken words]');
+    await tester.tap(find.byKey(InterpretationPage.micKey));
+    await tester.pump();
+    link.reply(reply(done: [' words]']));
+    link.reply(reply(finished: true));
+    await tester.pumpAndSettle();
+    expect(mic.running, isFalse);
+    expect(tester.widget<TextField>(find.byKey(InterpretationPage.fieldKey)).controller!.text, '[spoken words]');
+    expect((await h.journal.night(n.id))!.opening!.turns.single.answer, isNull);
+  });
+
+  testWidgets('no microphone in a build that does not record', (tester) async {
+    await open(tester);
+    await mirror(tester);
+    await tester.tap(find.byKey(InterpretationPage.looksRightKey));
+    await tester.pump();
+    await next(tester, Turn(TurnKind.stoodOut));
+    expect(find.byKey(InterpretationPage.micKey), findsNothing);
+  });
+
+  testWidgets('at three times the text size, nothing overflows', (tester) async {
+    tester.platformDispatcher.textScaleFactorTestValue = 3;
+    addTearDown(tester.platformDispatcher.clearTextScaleFactorTestValue);
+    await open(tester, phone: true);
+    await mirror(tester);
+    expect(tester.takeException(), isNull);
+    await tester.tap(find.byKey(InterpretationPage.looksRightKey));
+    await tester.pump();
+    await next(tester, Turn(TurnKind.stoodOut));
+    expect(tester.takeException(), isNull);
+  });
+}
diff --git a/app/test/readings/opening_test.dart b/app/test/readings/opening_test.dart
--- a/app/test/readings/opening_test.dart
+++ b/app/test/readings/opening_test.dart
@@ -18,12 +18,12 @@ import 'package:souldreams/readings/readings.dart';
 import 'package:souldreams/settings/consents.dart';
 import 'package:souldreams/settings/settings.dart';
 import 'package:souldreams/settings/settings_controller.dart';
-import 'package:souldreams/words/lines.g.dart' show Lang;
+import 'package:souldreams/words/lines.g.dart';
 
 import '../fixtures.dart';
 import '../journal/memory_journal_files.dart';
 import '../journal/zones.dart';
-import 'readings_test.dart' show FakeServer;
+import 'readings_test.dart' show BrokenFiles, FakeServer;
 
 /// One model call's counts, made up for the tests.
 const mirrorCall = {'step': 'mirror', 'model': 'stand-in', 'input': 0, 'output': 0, 'cacheRead': 0, 'cacheWrite': 0, 'cost': 0};
@@ -190,6 +190,22 @@ void main() {
     });
   });
 
+  group("the app's line at a turn", () {
+    test("the composed line, else its kind's stand-in", () {
+      expect(lineOf(Turn(TurnKind.question, line: '[q]'), Lang.en), '[q]');
+      expect(lineOf(Turn(TurnKind.stance, line: '[s]'), Lang.en), '[s]');
+      expect(lineOf(Turn(TurnKind.stoodOut), Lang.en), Lines.W1.text(Lang.en));
+      expect(lineOf(Turn(TurnKind.stance), Lang.sv), Lines.W3.text(Lang.sv));
+      expect(lineOf(Turn(TurnKind.asking), Lang.en), Lines.W4.text(Lang.en));
+    });
+
+    test("the bridge's stand-in names its image", () {
+      final line = lineOf(Turn(TurnKind.bridge, image: '[i]'), Lang.en);
+      expect(line, Lines.W5(pointedImage: '[i]').text(Lang.en));
+      expect(line, contains('[i]'));
+    });
+  });
+
   group('a session', () {
     late Journal journal;
     late List<Night> nights;
@@ -462,6 +478,29 @@ void main() {
       expect(sent, isEmpty);
     });
 
+    test('the readings that cannot be kept: failed, a code', () async {
+      final files = BrokenFiles();
+      final store = await JournalStore.open(files);
+      final broken = Journal(store, zone: const FixedZone(1), random: Random(4));
+      await store.save(nights[0]);
+      final s = Session(
+        journal: broken,
+        id: nights[0].id,
+        send: OpeningSend(
+          mirror: (body) async => (dreams: nights[0].dreams, usage: null),
+          next: (body) async => (next: null, usage: null),
+        ),
+        reader: Reader((body) async {
+          files.failing = true;
+          return (readings: readings, usage: null);
+        }, () async => null),
+      );
+      await s.start();
+      await s.looksRight();
+      expect(s.stage, Stage.failed);
+      expect(lines, ['readingKeepFailed']);
+    });
+
     test('a night deleted meanwhile: gone, nothing made again', () async {
       final s = session(nights[0]);
       await s.start();
diff --git a/app/test/readings/readings_test.dart b/app/test/readings/readings_test.dart
--- a/app/test/readings/readings_test.dart
+++ b/app/test/readings/readings_test.dart
@@ -255,11 +255,10 @@ void main() {
     });
   });
 
-  group('Start Interpretation', () {
+  // The night kept: its readings and its opening (D155 item 2; D164 item 2).
+  group('the night kept', () {
     late Journal journal;
     late List<Night> nights;
-    late List<Map<String, Object?>> sent;
-    late Object? fails;
 
     setUp(() async {
       final store = await JournalStore.open(MemoryJournalFiles());
@@ -268,77 +267,6 @@ void main() {
       for (final n in nights) {
         await store.save(n);
       }
-      sent = [];
-      fails = null;
-    });
-
-    Reader reader() => Reader((body) async {
-      sent.add(body);
-      if (fails case final f?) throw f;
-      return answer;
-    }, () async => null);
-
-    test('the readings kept in the night, which is read; one code', () async {
-      expect(await interpret(journal, reader(), nights[2]), Interpreted.read);
-      final read = await journal.night(nights[2].id);
-      expect(read!.readings, readings);
-      expect(read.usage, usage);
-      expect(read.withEntries(nights[2].entries), nights[2].withReadings(readings, usage: usage));
-      expect(sent, [requestOf(nights[2], null)]);
-      expect(lines, ['readingRead 2']);
-    });
-
-    test('a failure keeps nothing, the night unread; its status logged', () async {
-      for (final (f, line) in [
-        (const ReadingFailure(502), 'readingFailed 502'),
-        (const ReadingFailure(0), 'readingFailed 0'),
-        (StateError('invented failure text'), 'readingFailed -3'),
-      ]) {
-        lines.clear();
-        fails = f;
-        expect(await interpret(journal, reader(), nights[0]), Interpreted.failed);
-        expect((await journal.night(nights[0].id))!.readings, isNull);
-        expect(lines, [line]);
-      }
-    });
-
-    test('a night already read is not read again', () async {
-      await journal.keepReadings(nights[0].id, readings);
-      expect(await interpret(journal, reader(), (await journal.night(nights[0].id))!), Interpreted.nothing);
-      expect(sent, isEmpty);
-    });
-
-    test('a night with no dream in words yet is not sent', () async {
-      final waiting = nights[0].withEntries([Waiting('e' * 32)]);
-      expect(await interpret(journal, reader(), waiting), Interpreted.nothing);
-      expect(sent, isEmpty);
-    });
-
-    test('a night deleted while read keeps nothing, not made again', () async {
-      final r = Reader((body) async {
-        await journal.delete(nights[1].id);
-        return answer;
-      }, () async => null);
-      expect(await interpret(journal, r, nights[1]), Interpreted.gone);
-      expect(await journal.night(nights[1].id), isNull);
-      expect(lines, isEmpty);
-    });
-
-    test('the readings that cannot be kept: failed, a code', () async {
-      final r = Reader((body) async => answer, () async => null);
-      final files = BrokenFiles();
-      final broken = Journal(await JournalStore.open(files), random: Random(4));
-      files.failing = true;
-      expect(await interpret(broken, r, nights[1]), Interpreted.failed);
-      expect(lines, ['readingKeepFailed']);
-    });
-
-    test("a build that keeps no counts: the readings kept, no usage", () async {
-      final r = Reader((body) async => unkept, () async => null);
-      expect(await interpret(journal, r, nights[2]), Interpreted.read);
-      final read = await journal.night(nights[2].id);
-      expect(read!.readings, readings);
-      expect(read.usage, isNull);
     });
 
     test('keepReadings: a night read keeps its first readings', () async {
diff --git a/tool/app_mutations.py b/tool/app_mutations.py
--- a/tool/app_mutations.py
+++ b/tool/app_mutations.py
@@ -3,7 +3,7 @@
 # During a task, only chosen rows (D95): --rows A1,A7 or --files lib/a.dart,lib/b.dart
 # Parallel by default (D129), each worker in its own copy of app/ in
 # $TMPDIR: --jobs N sets the workers; --serial runs as before D129.
-# Expected: every row "caught" (A1 to A925, A480 dropped (c19p-import: no filed line holds a braced sentence since C19-P, so no build can reach one; the helper is proved on made-up lines, A545), A418 to A422, A424 to A426, A429 and A781 dropped (curated-set, D149: the date's shade is gone), A369 and A409 to A411 dropped (curated-set, D147: the placeholder paintings and the code-drawn stars are gone), A551, A552, A710 and A711 dropped (life-context, D134: Off pauses, so Settings asks nothing at Off and deletes nothing), A744 dropped (D134 item 5: the seed no longer depends on Life Context being on), A610 dropped (an equivalent change: a row's least height is the pill's own 44 and its padding), A518, A521, A540, A553, A554, A558, A574, A575, A583, A585 to A600, A629, A635, A645 and A646 dropped (redesign-c, D128: there is no withdrawing, no consent row or readings page, no idle wait; D127's pill inside is gone), A288, A291, A537, A538, A539, A543, A546, A623, A624, A626, A627, A633 and A634 dropped (redesign-c, D127: the consents left onboarding and its full page, "I don't agree" no longer goes back, Next is gone), A301, A302, A526, A527, A530, A541, A549, A550, A566 and A578 dropped (redesign-c, D125: the first empty journal's pointer and arrow, the night images consent and the gear's spacing are gone), A277, A278, A281, A300 and A507 dropped (redesign-c, D121 item 5,
+# Expected: every row "caught" (A1 to A925, A879 to A884, A888, A892 to A895 and A899 to A901 dropped (interpretation-flow, D164: Start Interpretation opens the interpretation's page, whose session reads; its rows are A996 on), A480 dropped (c19p-import: no filed line holds a braced sentence since C19-P, so no build can reach one; the helper is proved on made-up lines, A545), A418 to A422, A424 to A426, A429 and A781 dropped (curated-set, D149: the date's shade is gone), A369 and A409 to A411 dropped (curated-set, D147: the placeholder paintings and the code-drawn stars are gone), A551, A552, A710 and A711 dropped (life-context, D134: Off pauses, so Settings asks nothing at Off and deletes nothing), A744 dropped (D134 item 5: the seed no longer depends on Life Context being on), A610 dropped (an equivalent change: a row's least height is the pill's own 44 and its padding), A518, A521, A540, A553, A554, A558, A574, A575, A583, A585 to A600, A629, A635, A645 and A646 dropped (redesign-c, D128: there is no withdrawing, no consent row or readings page, no idle wait; D127's pill inside is gone), A288, A291, A537, A538, A539, A543, A546, A623, A624, A626, A627, A633 and A634 dropped (redesign-c, D127: the consents left onboarding and its full page, "I don't agree" no longer goes back, Next is gone), A301, A302, A526, A527, A530, A541, A549, A550, A566 and A578 dropped (redesign-c, D125: the first empty journal's pointer and arrow, the night images consent and the gear's spacing are gone), A277, A278, A281, A300 and A507 dropped (redesign-c, D121 item 5,
 # D122: withdrawing no longer removes the consent or returns to the start, so its rows went; the journal's deletion
 # takes the audio, so A300's retry cannot follow, and A518 holds the cut on a withdrawal; A544 holds A507's
 # answers), A363 dropped (redesign-b, D119: the owed handles are filed, owed.dart is gone), A24ah, A24ar, A24as, A252 to A255 and A270 dropped (redesign-a, D110: naming, the record button, the row's summary and chevron are gone, and the night's page no longer stands under BelowTapBox, which A271 still covers), A375 dropped (D112: New Dream stands on a night sky, not the painted gradient; A408 holds it), A313 dropped (c17p-import: every part shown is filed, so an empty `missing` is the real one; back when a part loses its line), A207 and A223 dropped (D97), A213 dropped (the kick's offline check went; the loop's is A219), A55 dropped (D74.3), A73, A83 and A142 dropped (D88), A80 and A81 dropped (Task 16e), A86 to A88 and A99 dropped (D87), A94 dropped (D86), A82 and A128 to A130 dropped (D90), with the rows A24a to A24au of
@@ -1541,7 +1541,7 @@ ROWS = [
      '',
      'test/journal/pages/night_page_test.dart', 'a given item runs once, with the night shown'),
     ('A322', 'lib/journal/pages/journal_page.dart',
-     '          action: widget.nightAction,\n',
+     '      action: widget.nightAction,\n',
      '',
      'test/journal/pages/journal_page_test.dart', "a row hands its night's page the menu's item"),
     ('A323', 'lib/journal/pages/journal_home.dart',
@@ -1772,7 +1772,7 @@ ROWS = [
      '        read: false,\n        paintings: NightArt.paintings,',
      'test/journal/pages/journal_page_test.dart', "a read night's row shows its painting"),
     ('A377', 'lib/journal/pages/journal_page.dart',
-     '          read: widget.read,\n',
+     '      read: widget.read,\n',
      '',
      'test/journal/pages/journal_page_test.dart', "a row hands its night's page whether it is read"),
     ('A378', 'lib/journal/pages/journal_page.dart',
@@ -2140,12 +2140,12 @@ ROWS = [
      '                          style: const TextStyle(fontWeight: FontWeight.w400),',
      'test/journal/pages/night_page_test.dart', 'from a search: the first match in its dream, in Bold'),
     ('A478', 'lib/journal/pages/journal_page.dart',
-     '          query: query,\n',
+     '      query: query,\n',
      '',
      'test/journal/pages/journal_search_test.dart', 'a result opens its night'),
     ('A479', 'lib/journal/pages/journal_page.dart',
-     '          query: query,\n',
-     '          query: _search.text,\n',
+     '      query: query,\n',
+     '      query: _search.text,\n',
      'test/journal/pages/journal_search_test.dart', 'a row opened with no search hands no query'),
     # D119 item 2 (the owner's addition): no shown line holds an unfilled braced sentence
     ('A481', 'test/words/shown_lines_test.dart',
@@ -2269,8 +2269,8 @@ ROWS = [
      '        personal: _paintings[night.id],',
      'test/journal/pages/journal_page_test.dart', 'with Night images Off, a read row shows the gradient'),
     ('A511', 'lib/journal/pages/journal_page.dart',
-     '          images: widget.images,\n',
-     '',
+     '      images: widget.images,\n      agreed:',
+     '      agreed:',
      'test/journal/pages/journal_page_test.dart', 'with Night images Off, a read row shows the gradient'),
     ('A512', 'lib/journal/pages/night_page.dart',
      'paintings: NightArt.paintings, images: widget.images, personal: _own);',
@@ -2638,8 +2638,8 @@ ROWS = [
      '        agreed: true,',
      'test/journal/pages/journal_home_test.dart', 'not agreed: the page is told, nothing retried'),
     ('A651', 'lib/journal/pages/journal_page.dart',
-     '          agreed: widget.agreed,\n          query: query,',
-     '          query: query,',
+     '      agreed: widget.agreed,\n      query: query,',
+     '      query: query,',
      'test/journal/pages/journal_page_test.dart', 'before agreeing: the typing screen and a night are told'),
     ('A652', 'lib/journal/pages/journal_page.dart',
      'recording: widget.recording, agreed: widget.agreed),',
@@ -3034,8 +3034,8 @@ ROWS = [
      '',
      'test/journal/pages/journal_home_test.dart', 'the preview seeds before the journal opens; a failure, a code'),
     ('A752', 'lib/main_dev.dart',
-     ", preview: const String.fromEnvironment('PREVIEW_KEPT'), feedback: feedback, readNight: readNight, painter: painter)",
-     ', feedback: feedback, readNight: readNight, painter: painter)',
+     ", preview: const String.fromEnvironment('PREVIEW_KEPT'), feedback: feedback, readNight:",
+     ', feedback: feedback, readNight:',
      'test/journal/pages/journal_home_test.dart', 'SoulDreams Dev hands its phone check and recording to the list'),
     ('A753', 'lib/main.dart',
      "import 'core/safe_log.dart';\n",
@@ -3383,8 +3383,8 @@ ROWS = [
      '',
      'test/settings/settings_page_test.dart', 'Feedback: after the kept row, before the actions, given a sender'),
     ('A835', 'lib/journal/pages/journal_home.dart',
-     '        feedback: widget.feedback,\n        readNight: widget.readNight,\n        personal:',
-     '        readNight: widget.readNight,\n        personal:',
+     '        feedback: widget.feedback,\n        readNight: widget.readNight,\n',
+     '        readNight: widget.readNight,\n',
      'test/settings/settings_page_test.dart', 'Feedback: after the kept row, before the actions, given a sender'),
     ('A836', 'lib/main_dev.dart',
      "  final feedback = liveFeedback(betaKey: const String.fromEnvironment('BETA_KEY'));",
@@ -3565,30 +3565,6 @@ ROWS = [
      '_send(requestOf(night, await _kept()))',
      '_send(requestOf(night, null))',
      'test/readings/readings_test.dart', 'the Reader sends what Life Context gives when it reads'),
-    ('A879', 'lib/readings/readings.dart',
-     'if (night.readings != null || night.dreams.isEmpty)',
-     'if (night.dreams.isEmpty)',
-     'test/readings/readings_test.dart', 'a night already read is not read again'),
-    ('A880', 'lib/readings/readings.dart',
-     'if (night.readings != null || night.dreams.isEmpty)',
-     'if (night.readings != null)',
-     'test/readings/readings_test.dart', 'a night with no dream in words yet is not sent'),
-    ('A881', 'lib/readings/readings.dart',
-     '[e is ReadingFailure ? e.status : -3]',
-     '[-3]',
-     'test/readings/readings_test.dart', 'a failure keeps nothing, the night unread; its status logged'),
-    ('A882', 'lib/readings/readings.dart',
-     '  if (!kept) return Interpreted.gone;\n',
-     '',
-     'test/readings/readings_test.dart', 'a night deleted while read keeps nothing, not made again'),
-    ('A883', 'lib/readings/readings.dart',
-     '    SafeLog.event(LogEvent.readingKeepFailed);',
-     '    SafeLog.event(LogEvent.readingFailed);',
-     'test/readings/readings_test.dart', 'the readings that cannot be kept: failed, a code'),
-    ('A884', 'lib/readings/readings.dart',
-     'SafeLog.event(LogEvent.readingRead, [answer.readings.length]);',
-     'SafeLog.event(LogEvent.readingRead);',
-     'test/readings/readings_test.dart', 'the readings kept in the night, which is read; one code'),
     ('A885', 'lib/journal/journal.dart',
      'n.readings == null ? n.withOpening(opening).withReadings(readings, usage: usage) : n',
      'n.withOpening(opening).withReadings(readings, usage: usage)',
@@ -3602,39 +3578,19 @@ ROWS = [
      '  if (usage.contains(null)) return null;\n',
      '',
      'test/readings/readings_test.dart', 'an answer that is not one to three whole readings: -1'),
-    ('A888', 'lib/readings/readings.dart',
-     'usage: answer.usage)',
-     'usage: null)',
-     'test/readings/readings_test.dart', 'the readings kept in the night, which is read; one code'),
     ('A889', 'lib/journal/journal.dart',
      '.withReadings(readings, usage: usage)',
      '.withReadings(readings)',
      'test/readings/readings_test.dart', 'the readings kept in the night, which is read; one code'),
     ('A890', 'lib/main_dev.dart',
-     'keepUsage: true',
-     'keepUsage: false',
+     "liveReading(betaKey: const String.fromEnvironment('BETA_KEY'), keepUsage: true)",
+     "liveReading(betaKey: const String.fromEnvironment('BETA_KEY'))",
      'test/journal/pages/journal_home_test.dart', 'SoulDreams Dev hands its phone check and recording to the list'),
     # The readings on a night's page, and SoulDreams Dev's reader (head's message 33).
     ('A891', 'lib/journal/pages/night_page.dart',
      '      return;\n    }\n    final reader = widget.reader;',
      '    }\n    final reader = widget.reader;',
      'test/journal/pages/night_page_test.dart', 'before agreeing, with a reader: the popup, nothing sent'),
-    ('A892', 'lib/journal/pages/night_page.dart',
-     ' || _busy || _reading) return;',
-     ' || _busy) return;',
-     'test/journal/pages/night_page_test.dart', 'Start Interpretation: AI·3 while it reads, then the readings, kept'),
-    ('A893', 'lib/journal/pages/night_page.dart',
-     '      _failed = done == Interpreted.failed;',
-     '      _failed = false;',
-     'test/journal/pages/night_page_test.dart', 'a failed reading: C4-P·6 alone, unread; Start Interpretation again'),
-    ('A894', 'lib/journal/pages/night_page.dart',
-     '    _toEnd();\n    final done',
-     '    final done',
-     'test/journal/pages/night_page_test.dart', 'Start Interpretation: AI·3 while it reads, then the readings, kept'),
-    ('A895', 'lib/journal/pages/night_page.dart',
-     '      _reading = false;\n      _failed = done',
-     '      _reading = true;\n      _failed = done',
-     'test/journal/pages/night_page_test.dart', 'a failed reading: C4-P·6 alone, unread; Start Interpretation again'),
     ('A896', 'lib/journal/pages/night_page.dart',
      'right: n.readings != null',
      'right: n.readings != null && n.dreams.isEmpty',
@@ -3647,18 +3603,6 @@ ROWS = [
      'lens < parts.length ? parts[lens]',
      'lens <= parts.length ? parts[lens]',
      'test/journal/pages/night_page_test.dart', "a tradition's label: W13's part at its place, else its handle"),
-    ('A899', 'lib/journal/pages/night_page.dart',
-     'line(NightPage.waitingKey, Lines.AI_3)',
-     'line(NightPage.waitingKey, Lines.AI_4)',
-     'test/journal/pages/night_page_test.dart', 'Start Interpretation: AI·3 while it reads, then the readings, kept'),
-    ('A900', 'lib/journal/pages/night_page.dart',
-     'line(NightPage.failedKey, Lines.C4_P_6)',
-     'line(NightPage.failedKey, Lines.EM_8)',
-     'test/journal/pages/night_page_test.dart', 'a failed reading: C4-P·6 alone, unread; Start Interpretation again'),
-    ('A901', 'lib/journal/pages/night_page.dart',
-     '        key: key,\n        liveRegion: true,',
-     '        key: key,\n        liveRegion: false,',
-     'test/journal/pages/night_page_test.dart', 'the waiting and failure lines are heard as they come'),
     ('A902', 'lib/journal/pages/night_page.dart',
      'child: AppLine(Lines.MP_20.text(appLanguage)',
      'child: AppLine(Lines.MP_38.text(appLanguage)',
@@ -3696,9 +3640,9 @@ ROWS = [
      'Reader(send, () async => <String>[])',
      'test/journal/pages/journal_page_test.dart', "with a reading, Start Interpretation reads; the row shows it read"),
     ('A911', 'lib/journal/pages/journal_page.dart',
-     '          query: query,\n          reader: _reader,',
-     '          query: query,',
-     'test/journal/pages/journal_page_test.dart', "with a reading, Start Interpretation reads; the row shows it read"),
+     '      query: query,\n      reader: _reader,',
+     '      query: query,',
+     'test/journal/pages/journal_page_test.dart', 'with a reading, Start Interpretation reads; the row shows it read'),
     ('A912', 'lib/journal/pages/journal_home.dart',
      '        readNight: widget.readNight,\n',
      '',
@@ -3937,8 +3881,8 @@ ROWS = [
      'personal: null,',
      'test/journal/pages/journal_page_test.dart', "Personal: a read row shows the night's own painting"),
     ('A972', 'lib/journal/pages/journal_page.dart',
-     '          personal: widget.personal,\n          painter: widget.painter,\n        ),',
-     '        ),',
+     '      personal: widget.personal,\n      painter: widget.painter,\n    ),',
+     '    ),',
      'test/journal/pages/journal_page_test.dart', "Personal: a read row shows the night's own painting"),
     ('A973', 'lib/journal/pages/journal_home.dart',
      'personal: _settings?.settings.images == NightImages.personal,',
@@ -3949,8 +3893,8 @@ ROWS = [
      '',
      'test/journal/pages/journal_home_test.dart', "Personal is handed to the journal, with Dev's painter"),
     ('A975', 'lib/main_dev.dart',
-     'readNight: readNight, painter: painter)',
-     'readNight: readNight)',
+     'openNight: openNight, painter: painter)',
+     'openNight: openNight)',
      'test/journal/pages/journal_home_test.dart', 'SoulDreams Dev hands its phone check and recording to the list'),
     ('A976', 'lib/journal/night.dart',
      'readings == null && opening == null) throw',
@@ -4180,6 +4124,150 @@ ROWS = [
      'openingRequest(n, await reader.kept())',
      'openingRequest(n, null)',
      'test/readings/opening_test.dart', 'Life Context On: answers kept or not'),
+    ('A1033', 'lib/readings/interpretation_page.dart',
+     'Wait.mirror => Lines.AI_7,',
+     'Wait.mirror => Lines.AI_1,',
+     'test/readings/interpretation_page_test.dart', 'AI·7 while the mirror is asked, heard as it comes'),
+    ('A1034', 'lib/readings/interpretation_page.dart',
+     'Wait.first => Lines.AI_1,',
+     'Wait.first => Lines.AI_2,',
+     'test/readings/interpretation_page_test.dart', 'Looks right: AI·1, then W1 for what stood out'),
+    ('A1035', 'lib/readings/interpretation_page.dart',
+     'Wait.next => Lines.AI_2,',
+     'Wait.next => Lines.AI_3,',
+     'test/readings/interpretation_page_test.dart', 'an answer typed and sent: its bubble, AI·2'),
+    ('A1036', 'lib/readings/interpretation_page.dart',
+     '_ => Lines.AI_3,',
+     '_ => Lines.AI_2,',
+     'test/readings/interpretation_page_test.dart', 'Interpret Now: what is typed kept, AI·3, then back'),
+    ('A1037', 'lib/readings/interpretation_page.dart',
+     '        key: key,\n        liveRegion: true,',
+     '        key: key,',
+     'test/readings/interpretation_page_test.dart', 'AI·7 while the mirror is asked, heard as it comes'),
+    ('A1038', 'lib/readings/interpretation_page.dart',
+     'if (_boxes.length > 1) ...[',
+     'if (_boxes.length > 0) ...[',
+     'test/readings/interpretation_page_test.dart', 'one dream: no W6, no controls between boxes'),
+    ('A1039', 'lib/readings/interpretation_page.dart',
+     'if (i < last) ...[',
+     'if (i <= last) ...[',
+     'test/readings/interpretation_page_test.dart', 'move down, move up and merge: the boxes follow, kept'),
+    ('A1040', 'lib/readings/interpretation_page.dart',
+     'if (i > 0) control(',
+     'if (i >= 0) control(',
+     'test/readings/interpretation_page_test.dart', 'move down, move up and merge: the boxes follow, kept'),
+    ('A1041', 'lib/readings/interpretation_page.dart',
+     '() => _session.moveUp(i)',
+     '() => _session.moveDown(i)',
+     'test/readings/interpretation_page_test.dart', 'move down, move up and merge: the boxes follow, kept'),
+    ('A1042', 'lib/readings/interpretation_page.dart',
+     '() => _session.merge(i)',
+     '() => _session.moveDown(i)',
+     'test/readings/interpretation_page_test.dart', 'move down, move up and merge: the boxes follow, kept'),
+    ('A1043', 'lib/readings/interpretation_page.dart',
+     'onChanged: (text) => _session.edit(i, text),',
+     'onChanged: (text) {},',
+     'test/readings/interpretation_page_test.dart', 'a box edited in place; the scissor splits at the caret'),
+    ('A1044', 'lib/readings/interpretation_page.dart',
+     '_session.split(i, at.baseOffset)',
+     '_session.split(i, 0)',
+     'test/readings/interpretation_page_test.dart', 'a box edited in place; the scissor splits at the caret'),
+    ('A1045', 'lib/readings/interpretation_page.dart',
+     'if (_editing == i)',
+     'if (true)',
+     'test/readings/interpretation_page_test.dart', 'a box edited in place; the scissor splits at the caret'),
+    ('A1046', 'lib/readings/interpretation_page.dart',
+     'label: placeholder(name),',
+     'label: name.text(appLanguage),',
+     'test/readings/interpretation_page_test.dart', 'the controls are named by their handles until filed in parts'),
+    ('A1047', 'lib/readings/interpretation_page.dart',
+     'if (stage == Stage.turn) _foot(p, side),',
+     'if (stage == Stage.mirror) _foot(p, side),',
+     'test/readings/interpretation_page_test.dart', 'the mirror: its line, W6, each dream boxed with its tag'),
+    ('A1048', 'lib/readings/interpretation_page.dart',
+     'if (await _session.answer(text)) _answer.clear();',
+     'await _session.answer(text);',
+     'test/readings/interpretation_page_test.dart', 'an answer typed and sent: its bubble, AI·2'),
+    ('A1049', 'lib/readings/interpretation_page.dart',
+     'await _session.interpretNow(text);',
+     'await _session.interpretNow();',
+     'test/readings/interpretation_page_test.dart', 'Interpret Now: what is typed kept, AI·3, then back'),
+    ('A1050', 'lib/readings/interpretation_page.dart',
+     'if (_session.stage == Stage.read && !_left) {',
+     'if (false) {',
+     'test/readings/interpretation_page_test.dart', 'Interpret Now: what is typed kept, AI·3, then back'),
+    ('A1051', 'lib/readings/interpretation_page.dart',
+     'Stage.failed => [const SizedBox(height: Spacing.turnApp), line(',
+     'Stage.failed => [const SizedBox(height: Spacing.turnApp), if (false) line(',
+     'test/readings/interpretation_page_test.dart', 'a failure: C4-P·6 alone, heard; nothing else kept'),
+    ('A1052', 'lib/readings/interpretation_page.dart',
+     '_finals += done;',
+     '_finals = done;',
+     'test/readings/interpretation_page_test.dart', 'a spoken answer: the words heard go into the field'),
+    ('A1053', 'lib/readings/interpretation_page.dart',
+     '_answer.text = _before + _finals;',
+     '_answer.text = _before;',
+     'test/readings/interpretation_page_test.dart', 'a spoken answer: the words heard go into the field'),
+    ('A1054', 'lib/readings/interpretation_page.dart',
+     '                  if (voice != null)\n',
+     '',
+     'test/readings/interpretation_page_test.dart', 'no microphone in a build that does not record'),
+    ('A1055', 'lib/readings/interpretation_page.dart',
+     '                  child: FittedBox(\n                    fit: BoxFit.scaleDown,\n                    child: KeyedSubtree(',
+     '                  child: SizedBox(\n                    child: KeyedSubtree(',
+     'test/readings/interpretation_page_test.dart', 'at three times the text size, nothing overflows'),
+    ('A1056', 'lib/readings/interpretation_page.dart',
+     '          FittedBox(\n            fit: BoxFit.scaleDown,\n            child: KeyedSubtree(',
+     '          SizedBox(\n            child: KeyedSubtree(',
+     'test/readings/interpretation_page_test.dart', 'at three times the text size, nothing overflows'),
+    ('A1057', 'lib/readings/interpretation_page.dart',
+     '_app(lineOf(t, appLanguage), side, p,',
+     '_app(Lines.W1.text(appLanguage), side, p,',
+     'test/readings/interpretation_page_test.dart', "the bridge's stand-in names its image"),
+    ('A1058', 'lib/readings/interpretation_page.dart',
+     'child: DreamBubble(words, onTap: () {})),',
+     'child: const SizedBox()),',
+     'test/readings/interpretation_page_test.dart', 'an answer typed and sent: its bubble, AI·2'),
+    ('A1059', 'lib/readings/interpretation_page.dart',
+     'for (final d in night.dreams) ...[',
+     'for (final d in const <String>[]) ...[',
+     'test/readings/interpretation_page_test.dart', 'Looks right: AI·1, then W1 for what stood out'),
+    ('A1060', 'lib/readings/opening.dart',
+     '      SafeLog.event(LogEvent.readingKeepFailed);\n',
+     '',
+     'test/readings/opening_test.dart', 'the readings that cannot be kept: failed, a code'),
+    ('A1061', 'lib/journal/pages/night_page.dart',
+     'jump(Jump.questions, StandIns.jumpQuestions, _questions),',
+     'jump(Jump.questions, StandIns.jumpQuestions, null),',
+     'test/journal/pages/night_page_test.dart', 'a read night shows its opening; Questions jumps to it'),
+    ('A1062', 'lib/journal/pages/night_page.dart',
+     'in (n.opening?.turns ?? const <Turn>[]).indexed)',
+     'in const <Turn>[].indexed)',
+     'test/journal/pages/night_page_test.dart', 'a read night shows its opening; Questions jumps to it'),
+    ('A1063', 'lib/journal/pages/night_page.dart',
+     '            DreamBubble(words, onTap: () {}),',
+     '            const SizedBox(),',
+     'test/journal/pages/night_page_test.dart', 'a read night shows its opening; Questions jumps to it'),
+    ('A1064', 'lib/journal/pages/night_page.dart',
+     '_questions : null, lineOf(t, appLanguage),',
+     "_questions : null, '',",
+     'test/journal/pages/night_page_test.dart', 'a read night shows its opening; Questions jumps to it'),
+    ('A1065', 'lib/journal/pages/night_page.dart',
+     '    await Navigator.of(context).push(MaterialPageRoute<void>(builder: (_) => page));\n    await _load();\n  }\n\n  // The entry',
+     '    await _load();\n  }\n\n  // The entry',
+     'test/journal/pages/night_page_test.dart', 'Start Interpretation opens the mirror; read, the readings show'),
+    ('A1066', 'lib/journal/pages/night_page.dart',
+     'if (reader == null || send == null ||',
+     'if (reader == null || send != null ||',
+     'test/journal/pages/night_page_test.dart', 'Start Interpretation opens the mirror; read, the readings show'),
+    ('A1067', 'lib/journal/pages/journal_page.dart',
+     '      reader: _reader,\n      send: widget.openNight,',
+     '      reader: _reader,\n      send: null,',
+     'test/journal/pages/journal_page_test.dart', 'with a reading, Start Interpretation reads; the row shows it read'),
+    ('A1069', 'lib/journal/pages/journal_home.dart',
+     '        openNight: widget.openNight,',
+     '        openNight: null,',
+     'test/journal/pages/journal_home_test.dart', "Dev's sender for the opening is handed to the journal"),
 ]
 
 
~~~~

Checks: `No issues found!`; `+933: All tests passed!`. Rows: new A1033 to A1069 (A1068 dropped before numbering
settled: the two NightPage builders are now one); A879 to A884, A888, A892 to A895 and A899 to A901 dropped (the
night's page no longer reads; recorded in the file's header); repointed A322, A377, A478, A479, A511, A651, A752,
A835, A890, A911, A972, A975:

```
python3 -I -B tool/app_mutations.py --rows A322,A377,A478,A479,A511,A651,A752,A835,A890,A911,A972,A975,$(python3 -c "print(','.join('A%d'%i for i in range(1033,1070) if i != 1068))")
```

Expected `app mutations: 48 run, 48 caught`. Then `--files` of the seven changed `lib/` files: measured `203 run,
203 caught` for `opening.dart, interpretation_page.dart, night_page.dart, journal_home.dart, main_dev.dart,
readings.dart`, and `70 run, 70 caught` for `journal_page.dart` after the repointing.

Commit:

```
App: the interpretation's page: the mirror, the opening's turns, Interpret Now, the field; a read night's opening (D164)

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
```

### Task 8 · Docs: Status.md

Changed: `docs/Status.md`: its first line; "Current branch" gains `interpretation-flow` (and records `painting`'s
merge); "Road ahead"; the journal's store (version 4); the server's routes and settings; the guards (G2's row, G0,
G4, G10); "Rulings during interpretation-flow" (the merge, D164, the head's message 35, the leans). Draft 2 is named
there as a draft (head's message 35 c).

**The block:**

~~~~diff
diff --git a/docs/Status.md b/docs/Status.md
--- a/docs/Status.md
+++ b/docs/Status.md
@@ -1,6 +1,6 @@
 # Status — SoulDreams app
 
-Last updated: 2026-11-25, in branch `painting` (the readings' plumbing, part two: the night's personal painting, D162; built and tested, the owner's storage rehearsal, key move, deploy and by-eye check next), by Claude Code.
+Last updated: 2026-11-25, in branch `interpretation-flow` (the interpretation journey, part one: the opening, D164; with the intake of Draft 2 of the model's instructions, head's message 35; built and tested, the owner's storage rehearsal, deploy and by-eye check next, and Draft 2's intake on its arrival), by Claude Code.
 
 *No matter where you are on your journey, the steps you take are equally important.*
 
@@ -14,6 +14,28 @@ rulings given during each branch are listed in this file, one line each, under "
 
 ## Current branch
 
+`interpretation-flow`, part one: the opening (D164; plan `docs/plans/interpretation-flow.md`). In SoulDreams Dev,
+Start Interpretation opens the night's interpretation (`interpretation_page.dart`): the mirror (AI·7 while our
+server's `POST /mirror` prepares it; the mirror's line C125-I·3 as its stand-in, W6 on a night of several dreams, each
+dream in its box with its tag MP·34 in the app's look; move up, merge, move down, and a scissor beside a dream being
+edited, their spoken names the handles `[MP·35]` and `[MP·17]`; "Looks right", MP·16, waiting while a box is
+blank), then the opening's turns from `POST /opening` in the filed order (what stood out, the questions, the stance,
+the asking, the bridge; AI·1, AI·2, AI·3 while waiting), answered by typing or by voice (Soniox, no audio kept),
+Interpret Now (W2) as a control above the field and as the last words of an answer; then the readings as before.
+The stand-ins (head's message 33): the mirror hands each dream back word for word; the opening gives W1's, W3's,
+W4's and W5's stand-in lines (W5's image `[STAND-IN · image]`) and two questions, `[STAND-IN · question 1]` and
+`[STAND-IN · question 2]`, reading only the turns' kinds. The night's file is version 4 (D164 item 2; docs/workflow.md
+(c)): `opening`, kept while it runs (Back pauses; Start Interpretation resumes exactly there) and beside the
+readings once read, shown on the read night's page between its dreams and MP·20 (the Questions jump). Life Context
+gets each answer when the readings are kept (D134: nothing while Off). A failure shows C4-P·6 alone and keeps
+nothing of the session but the mirror's corrections. Draft 2 of the model's instructions (head's message 35, due
+2026-11-26) comes in by the owner's `tool/import_instructions.sh`: a DRAFT, fingerprinted in
+`server/instructions/FINGERPRINTS.txt` (G2), its four documents fingerprinted and not copied; G10 guards the lens
+sections. The server's steps by letter (`steps.ts`, `LETTERS`, empty until the intake), setups A and B (`SETUPS`,
+`ACTIVE`), `MODELS_LIVE` false (D164 item 3: every step answers with its stand-in), and the instructions' status
+logged as a number. The close is part two, the Bedrock adapter part three. `painting` is merged (`main` at
+`33abaca`).
+
 `painting` (D162; plan `docs/plans/painting.md`): the readings' plumbing, part two, the night's personal painting
 (D143, D145, D146, D123). In SoulDreams Dev, while Night images is Personal, a read night with no painting of its own
 asks our server's `POST /painting` with the beta key and nothing of the night (`{}`); the server's scenery step
@@ -75,8 +97,10 @@ merge (this entry records it).
 
 - `c19p-import` (merged): it changes no storage. Before `readings-plumbing`'s merged build, and `painting`'s, reach
   the Cohort 0 app, the owner's safety export (docs/workflow.md (c) item 4).
-- `painting`: the owner's storage rehearsal (plan Task 3), the key move and the deploy (Tasks 7 and 8), the by-eye
-  check (Task 9), the full mutation runs (D126), then the merge, the owner's. The night's image controls in its menu
+- `interpretation-flow`: the owner's storage rehearsal (plan Task 5), the deploy (Task 9), the by-eye check (Task
+  10), the full mutation runs (Task 11, D126), then the merge, the owner's; Draft 2's intake when it comes (Task 12),
+  then a short addendum (the letters, the settings). Then part two, the close, and part three, the Bedrock adapter.
+- `painting` (merged, `33abaca`). The night's image controls in its menu
   (MP·78 to MP·80) are a later branch (D162 item 5); the scenery written by the readings' model comes with its
   instructions (D143, R7).
 - `life-context` (merged): the owner's by-eye review passed (plan Task 7, with D133 and D134; VoiceOver waits for
@@ -120,8 +144,9 @@ merge (this entry records it).
 - The fonts (D49 a): Tangerine, Sorts Mill Goudy, Inter (Regular and SemiBold, the 18pt statics), Nunito (Regular,
   Italic) and Habibi, static TTFs with their OFL licences in `app/assets/fonts/`, each listed in `fingerprints.txt`
   (G2), declared in `pubspec.yaml`. The owner's download; never fetched at run time (R10).
-- The journal's store (D49 b, c), with no screen yet: `app/lib/journal/`. One JSON file per night, format version 3
-  (versions 1 and 2 still read; D93 Q2: a dream is told in words or a recording waiting, `{"waiting", "from"}`;
+- The journal's store (D49 b, c), with no screen yet: `app/lib/journal/`. One JSON file per night, format version 4
+  (versions 1 to 3 still read; D164 item 2: `opening`, null, or `{"mirror", "turns", "now"}`, each turn
+  `{"kind", "line", "image", "answer"}`, `usage` beside it too; D93 Q2: a dream is told in words or a recording waiting, `{"waiting", "from"}`;
   D155 item 2: `readings`, null while unread, else one to three `{"lens", "text"}`; head's message 34: `usage`,
   each model call's `{"step", "model", "input", "output", "cacheRead", "cacheWrite", "cost"}`, beside the readings
   only, where the build keeps them),
@@ -465,6 +490,12 @@ merge (this entry records it).
   2.1147.0 (D42 Q1, Q14), and `@aws-sdk/client-ssm` and `@aws-sdk/client-s3` at the owner's version, for their types only: the Lambda runtime
   carries its own SDK, and the Lambda's code folder holds no package (D71 Q13 a). The owner installs them; Claude Code's settings deny every install, and it runs `npm ci
   --offline` only through `check_all.sh` (D42 Q13).
+- `server/src/`: the opening (D164): POST `/mirror` (`{lang, dreams}`, the mirror step, 200 `{dreams, usage}`) and
+  POST `/opening` (`{lang, dreams, turns, kept?}`, the opening step choosing within the order in `turns.ts`, 200
+  `{next, usage}`), both with the beta key; `/reading` also takes `turns`. Steps `mirror`, `opening`, `readings`,
+  `checks`, `scenery`, `recurrence`; each given only its own letter's instruction file (`steps.ts`); `SETUPS` A and
+  B, `ACTIVE`, `MODELS_LIVE` false (the stand-ins answer every step); `instructionsStatus` logged once per cold start
+  (0 awaiting, 1 draft, 2 approved).
 - `server/src/`: the readings (head's message 33): POST `/reading` with the beta key and a JSON body of `lang`
   (`en` or `sv`), `dreams` (one or more non-blank strings) and, optionally, `kept` (strings), at most 262,144
   characters, gets 200 `{readings, usage}` from the readings step (`reading.ts`): its prompt the instructions first
@@ -584,6 +615,10 @@ The owner's, in this order (D42 Q10, Q12, Q16; D44 d; D45; D71). The plan's Task
   fingerprint files by exact path (D57 Q11, D58).
 - G2 also proves every file in `app/assets/paintings/` against its `fingerprints.txt`, armed or not; G0 knows that
   file by exact path (D147).
+- G2 also proves `server/instructions/` against its `FINGERPRINTS.txt` (a DRAFT or APPROVED line, the zip's hash,
+  every file listed), or, before the intake, that it holds only the empty placeholder; G0 knows that file by exact
+  path; G4 exempts the folder; G10, the lens guard, allows only the `## ` headings of sections 3, 4, 5, 6 and 11 in
+  `server/instructions/lenses/` (head's messages 33 and 35; C155-I item 8).
 - Totals: 255 guard tests and 102 mutation checks (c18p-import: the generators' new forms, D118, D119). Measured at
   `curated-set`: 279 guard tests (276 at its start, 3 added by D147's Task 1; its plan said 274) and 2 more guard
   mutation checks. At `feedback`: 287 guard tests (`test_read_feedback.py`, 8).
@@ -1987,6 +2022,23 @@ Lines given and approved, shown in SoulDreams Dev only until Product registers t
   is when a painting is asked for; both take their leans): the balance is kept small, with no automatic top-up,
   until the spending counter comes.
 
+## Rulings during interpretation-flow
+
+- `painting` merged by the owner (`33abaca`).
+- D164 (owner, the brainstorm): (1) split if large: first the opening (the mirror and the questions, the answers by
+  typing or voice, kept in the night), then the close, then the Bedrock connection; (2) the answers kept in the night
+  (a storage change under (c), with the owner's phone rehearsal), feeding Life Context as sentences written outside
+  the dream (C159-I item 1), honouring Off; (3) the Bedrock adapter (Claude Opus 5.5 via the EU inference profile,
+  eu-north-1) behind the one interface, tested against a fake, switched off until AWS grants access (one setting),
+  retention mode "none" and the SCP's allowed actions respected; (4) anything unclear about the opening or the
+  close: a numbered question with a lean. D91 and D126 apply; the owner checks by eye only.
+- The head's message 35 (2026-11-24): Draft 2 of the model's instructions (the Model Work worker's), due 2026-11-26
+  as a zip of four documents and one instruction file per step (English only, by step letter, each check model's as
+  `A-check` and so on), with a per-step settings table for setups A and B; straight to the build, a DRAFT until
+  Interpretation's review (2026-11-27) and the approved filing replace it; the painting's scenery composed only from
+  closed word lists the founder fills.
+- Built on the plan's leans (Part 4, questions 1 to 25), not yet answered.
+
 ## Documents as last imported
 
 Imported by the owner in branch `c19p-import` (C19-P: the register, the Design System and Product's record), at the
~~~~

Checks: `python3 -I -B tool/checks/guards.py | tail -1` prints `guards (tracked): all passed`.

**Commit:**

```
Status.md: interpretation-flow, part one (D164; head's message 35)

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
```

### Task 9 · [OWNER] The deploy

Only the function's code changes.

Paste 1 — Terminal

```
cd ~/Developer/soul-dreams-app/server && npm run build && npx cdk diff -c account=<workload id> --profile <workload profile>
```

Expected: the diff shows only `AWS::Lambda::Function` `SoulDreamsServer…` with its `Code` (the asset's hash)
changed; no role, bucket, URL, output or log group change. Anything else: stop and bring the diff.

Paste 2 — Terminal (only if Paste 1 was as expected)

```
cd ~/Developer/soul-dreams-app/server && npx cdk deploy -c account=<workload id> --profile <workload profile>
```

Expected: `SoulDreamsServer` updated, the same `FunctionUrl` output as before. The address in `hosts.dart` does not
change.

### Task 10 · [OWNER] The by-eye check, SoulDreams Dev, invented nights only

SoulDreams Dev built from this branch with the beta key, installed over the Task 5 build. Invented nights only (R2):
type them from `fixtures/invented-nights.json`. Agree in onboarding if asked. Life Context On (Settings) for steps 1
to 8.

1. **The mirror.** A night of three dreams; tap Start Interpretation. Expected: "Preparing questions..." briefly,
   then the mirror's line, "This is what the order look like." (W6, as filed), and three boxes tagged Dream 1 to
   Dream 3, the dreams word for word, in the app's look (not the dreamer's bubbles); between boxes, the three
   controls.
2. **Corrections.** Move Dream 3 up; merge Dreams 1 and 2; tap a dream's text, put the caret mid-sentence, tap the
   scissor: two dreams. Leave with Back; open the night; Start Interpretation: the mirror exactly as left. Empty one
   box: "Looks right" does nothing; type it back. Tap "Looks right".
3. **The opening.** Expected in order, each after its waiting line: "Did anything stand out to you?..." (W1); answer
   by typing (the keyboard's send key sends); `[STAND-IN · question 1]`; answer by voice (the microphone in the field, as when recording);
   `[STAND-IN · question 2]`; answer "I don't know"; the stance line (W3); answer; the asking line (W4); answer; the
   bridge line with `[STAND-IN · image]` in it (W5); answer. Then "Preparing the readings...", and the night's page
   with its readings. "Interpret Now" sits above the field from the first line on.
4. **The read night.** Its dreams as corrected at the mirror, in the dreamer's bubbles; under them the opening's lines
   and every answer, word for word; then MP·20 and the readings. The Questions jump button brings the opening into
   view.
5. **Pausing.** On a new night, answer the first question, leave with Back, close the app, open it, open the night,
   Start Interpretation: the next question is where it was left.
6. **Interpret Now.** On a new night: tap Interpret Now at the stood-out line (with words typed in the field: they
   show as the answer): straight to the readings. On another: type an answer ending "... interpret now" and send:
   the answer kept without those words, then the readings.
7. **Life Context.** Settings → Life Context: the sentences of the answers of steps 3 and 6 are there, each inside
   its night with its date; no dream's words.
8. **A failure.** On a new night, after "Looks right", turn Wi-Fi and mobile data off and answer: "This reading didn't
   go through..." alone. Network on; leave and open the night: unread, its dreams as corrected; Start Interpretation
   starts at the mirror.
9. **Life Context Off**: turn it off, read a new night through: nothing new on its page. Turn it on again.
10. **The dark theme and large text**: every line, box and control readable; nothing cut off.
11. **The server's log** (CloudWatch, the function's log group): each mirror as `modelUsage 0 …` then `mirrorGiven`,
    each turn `modelUsage 1 …` then `openingGiven`, each reading `modelUsage 2 …` then `readingGiven`; numbers only,
    no word of any night.

Expected everywhere: nothing else changed. Anything different: stop, and bring what you saw.

### Task 11 · The full mutation runs (D126)

Once, after Task 10 and before the merge: `python3 -I -B tool/app_mutations.py` (expected `app mutations: 992 run,
992 caught`), `python3 -I -B tool/server_mutations.py` (expected `server mutations: 271 run, 271 caught`, serial) and
the guards' rows (`python3 -I -B tool/checks/tests/mutations.py`, expected `mutations: 158 run, all caught`).

Then, before the merged build reaches the Cohort 0 app (docs/workflow.md (c) items 4 and 5): the owner exports each
night as C142-I item 3 rules (AirDrop to the Mac, into `restricted/`), installs, checks every night by eye, and
deletes the safety copy. The founder's build changes only in what its night file reads and writes: it never opens
an interpretation.

### Task 12 · [OWNER, then Claude Code] Draft 2's intake (Thursday 2026-11-26 or after; head's message 35)

On this branch, before the merge or after it on a branch of its own (the owner's choice). The zip stays where the
owner saved it; Claude Code never reads it (R6).

Paste 1 — Terminal (the zip's fingerprint, for the head to confirm; question 17)

```
shasum -a 256 <the zip's path>
```

Expected: one line, 64 hex digits and the path. Send the digits to the head; wait for its confirmation.

Paste 2 — Terminal (only once the head has confirmed the digits)

```
cd ~/Developer/soul-dreams-app && git status --short && tool/import_instructions.sh <the zip's path> <the 64 digits> "Model Work Draft 2, 2026-11-26" <the settings table's file name, as the head names it>
```

Expected: nothing from `git status`; then `instructions: copied N files, recorded 4 documents` and `instructions:
review git status, then commit`. Any `instructions: refused <code>`: nothing was written; stop and bring the code.

Paste 3 — Terminal

```
cd ~/Developer/soul-dreams-app && git status --short && python3 -I -B tool/checks/guards.py | tail -1
```

Expected: `server/instructions/` changed (the placeholder deleted, the instruction files, `settings.md` and
`FINGERPRINTS.txt` new), nothing else; `guards (tracked): all passed`. Then commit them (`git add server/instructions
&& git commit -m "Instructions: Model Work Draft 2, a draft (head's message 35)"`).

Then a Claude Code session (Opus) reads the copied files' names and `settings.md` only, and writes a short plan
addendum, test first, proven as this plan is: `LETTERS` filled (question 19), `SETUPS` transcribed (question 18),
the parsers adjusted if the format differs (question 20), and `server/test/dist.test.ts`, which names the placeholder,
following the folder. The Build chat reviews it; the owner deploys (Task 9's
pastes) and checks by eye that nothing a dreamer sees changed (the stand-ins still answer: `MODELS_LIVE` is false).

## Part 4 · Questions (numbered; a blank is not a yes)

Each states the lean the plan is built on and what changes if the answer differs. Questions 1 to 15 are for the
head (and through it Product or Interpretation, as marked); 16 to 25 are the owner's, on how to build.

**The practice and the flow (for the head; D164 item 4)**

1. **Interpretation's documents are not here.** The Opening Draft 8 and The Close Draft 5 are not checked copies in
   `docs/source/`, and the requirements list indexes The Opening Draft 7. Lean: the owner imports both (two new rows
   in `tool/checks/import_rows.py`, an owner task like any import) before part two is planned; this part is built
   from main-path (C16-P, written after Draft 8) and the requirements list. If Draft 8 says something this part
   contradicts, the head brings it as a question and the named task changes before implementation.
2. **Interpret Now and the stance and asking (for Interpretation).** O11 (requirements list): "If the dreamer chose
   interpret now, this invitation and O10's still appear, together, once." main-path, The Opening (C16-P): Interpret
   Now "goes straight to the readings from any point in the opening; the rest is passed over". Lean: main-path, the
   later filing and the flow's governing document (handover §1): straight to the readings. If O11 governs, Task 3's
   order and Task 6's `interpretNow` gain one combined stance-and-asking turn.
3. **The mirror's stand-in.** A fixed placeholder would be written into the night's dreams at "Looks right" and lose
   the dreamer's words. Lean: the mirror's stand-in hands back each dream word for word, removing and adding nothing
   (it imitates nothing: it does what a mirror with no filler to remove would do). If not, the mirror stays unbuilt
   until the instructions come.
4. **The opening's stand-in sequence**: W1's stand-in, two placeholder questions, W3's and W4's stand-ins, W5's with
   the image `[STAND-IN · image]`, then the readings. Lean: as written; enough to see every kind of turn by eye. What
   stood out is never asked again at the end by the stand-in (O6's "once more" waits for the model).
5. **"Doing nothing proceeds" (O11) and "No other buttons" (main-path).** Lean: a send needs words (typed or
   spoken); "I don't know" or "nothing" is an answer; Interpret Now always proceeds; nothing else is offered. If a
   skip is wanted, it is a new control and words (Product).
6. **Words in the field when Interpret Now is tapped.** Lean: kept as the current turn's answer, then the readings, so
   no words are lost. If they should be dropped, one line of Task 6 changes.
7. **When Life Context is fed (C159-I item 1).** A failed reading keeps nothing else from the session (C127-I I4).
   Lean: the answers are given to Life Context only when the readings are kept, each answer split into sentences as
   Life Context already does; every answer of the opening counts, the stance's and the bridge's included (they are
   waking material, which is what Life Context keeps). If each answer should be kept as it is given, a failure would
   leave sentences of a session that otherwise left nothing.
8. **A failure drops the opening's calls' counts too.** Lean: yes, "nothing else from the session is kept"; the
   server's log keeps every call's cost. If the counts should stay, the night's file needs counts without readings or
   an opening (Task 4).
9. **A read night's opening on its page (for Product).** Lean: between the dreams and MP·20, with no section label,
   the app's lines in the app's look and the answers in the dreamer's bubbles; the Questions jump (MP·77's second
   part) brings its first line into view. If a label is wanted, it is a new place.
10. **MP·35 and MP·17 are one part each (for Product).** "Move up, Move down" and "Merge (split: the scissor on the
    keyboard)" are filed as single lines, so no part of them can be shown alone without rewording (R1). Lean: the
    three controls are icons (up, merge, down) whose spoken names are the handles `[MP·35]` and `[MP·17]` until the
    register gives each its own part (" / " parts, as EM·11 has); the scissor likewise. Product files the parts.
11. **The scissor "on the keyboard".** Flutter cannot add a key to the iPhone's own keyboard. Lean: while a dream is
    being edited, the scissor is a control beside it, splitting at the caret. If it must sit on the keyboard, it is a
    bar above the keyboard (the same control, placed there), a design question for Product.
12. **The heard read-back (MP·18).** Lean: a later part, on the phone's own speech (iOS's speech synthesizer through a
    small Swift channel, no package, nothing leaving the phone, so the disclosure is unchanged); not in this part.
13. **The late telling (O17; Q4 open).** Its detection ("another whole dream, unprompted") is the model's. Lean: a
    later part, after the instructions say how it is recognised and Q4 is settled; MP·51 waits.
14. **The counts kept across all dreamers (O9, O12, O18)** and the depth judgement. Lean: none in this part; they
    come with the server's counts (the combined totals, docs/workflow.md (d)) in their own plan.
15. **Dreams still waiting to be turned into text at Start Interpretation.** Today the readings read only the dreams
    in words. Lean: the mirror shows the dreams in words; at "Looks right" they are the night's first dreams, the
    waiting ones kept after them, in their order. If a night with a dream waiting should not be read until it is in
    words, Start Interpretation waits (a new rule and perhaps words, Product).

**Draft 2 and the build (for the owner)**

16. **The zip's four documents.** Lean: fingerprinted, never copied: Claude Code reads only filed copies, and Draft 2
    is a draft (R6, R7). When the approved filing comes, its documents are imported like any filing.
17. **The zip's hash.** Lean: the owner computes it on the Mac when the zip arrives (`shasum -a 256`) and gives it to
    the head, who confirms it against the Model Work worker's own before the intake runs (Task 12, Paste 1).
18. **The settings table.** Its file's name and its columns are unknown until Thursday. Lean: the owner names the file
    at the intake (`--settings`); it is copied as `server/instructions/settings.md`; at Task 12 Claude Code transcribes
    its values (numbers and model names, no words) into `SETUPS`, with a test that reads the copied table and
    compares, and the owner checks it by eye. A column the interface has no field for is a question then.
19. **The step letters.** Lean: Task 12 maps each letter to one of the interface's steps (`mirror`, `opening`,
    `readings`, `checks`, `scenery`, `recurrence`) in `LETTERS`, and each `X-check.md` to the same step's check model;
    a letter that maps to none, or two letters to one step, is a stop and a question.
20. **The model's answer format.** The server reads the opening's model answer as `{"next": ...}` (Task 3) and the
    readings' as today. Lean: the head passes both formats to the Model Work worker; if Draft 2 answers otherwise, the
    parsers change at Task 12, test first.
21. **The lens guard (G10).** Lean: built now on `server/instructions/lenses/` (none there yet), allowing only the
    `## ` headings of sections 3, 4, 5, 6 and 11 (C155-I item 8); the lens files' import kind and rows wait for the
    owner's paths and the head's word that they come.
22. **Draft 2 shown as a draft.** Lean: in `FINGERPRINTS.txt`'s header, in `INSTRUCTIONS_STATUS` (logged as a number
    at each cold start), and in Status; nothing on the phone. The approved filing replaces the line.
23. **A spoken answer without a connection.** Lean: as the typing page without a keep: the words heard stay; nothing
    waits on the phone. If answers should wait offline like dreams, it is a storage change of its own.
24. **The page after the readings.** Lean: it returns to the night's page at its readings, until the close (part
    two) continues the page.
25. **Merge, split and a blank box** (decided under D91, listed for the owner): a merge joins two dreams with a line
    break; a split trims both parts and is refused when either would be blank; "Looks right" waits while a box is
    blank, so no dream is dropped by an edit.

**Found while building (for the head and the owner)**

26. **The answer field has no placeholder line (for Product).** MP·12 is the typing page's ("type a dream"), which
    does not fit an answer. Lean: the field shows none until Product files one.
27. **The approved filing.** G2 already accepts a `# APPROVED:` line, but nothing writes one. Lean: the approved
    filing comes through the same intake with an approved label, which a later small task adds; until then Draft 2
    stays marked a draft.
28. **W6 as filed reads "This is what the order look like."** Lean: shown as filed (R1); noted for Product.

## Part 5 · How this plan was proven

1. **Built in three copies of the tracked tree**, each from `git archive` of `33abaca` with the pinned Flutter
   (`app/.fvm`), the app's `.dart_tool` and the server's installed packages: `.scratch/if/build-t` (Task 1),
   `build-s` (Tasks 2 and 3) and `build-a` (Tasks 4, 6 and 7), each touching only its own files. After each task a
   snapshot (`.scratch/if/snaps/t1`, `s2`, `s3`, `a4`, `a6`, `a7`, by `snap.sh`, without caches); each block is
   `git diff --no-index -M` between two snapshots (`mkpatch.py`).
2. **Test first.** Each task's tests were written before its code and failed, measured on the replays:
   - Task 1: `Ran 329 tests`, 35 failures, 3 errors (the intake, G10's module and G2's new function missing).
   - Task 2: 15 type errors, `ℹ tests 196`, `ℹ fail 8`. Task 3: 17 type errors, `ℹ tests 219`, `ℹ fail 15`.
   - Task 4: `92 issues found`, `+825 -6`. Task 6: `57 issues found`, `+887 -1`. Task 7: `76 issues found`.
3. **Each stream replayed on a clean copy** (`GIT_CEILING_DIRECTORIES` set, so `git apply` applies inside the
   repository's folder), each block's tests alone first, then the rest. Whole: Task 1 `Ran 334 tests` with only
   `test_check_all`'s error; Task 2 `ℹ tests 215`, Task 3 `ℹ tests 245`, `ℹ fail 0`, the check clean; Task 4 `+887`,
   Task 6 `+920`, Task 7 `+933`, `No issues found!`. Each replay's tree was identical, file for file, to its last
   snapshot.
4. **All the blocks together** (`.scratch/if/replay-all`, from `git archive` of `33abaca`): blocks 1, 2, 3, 4, 6 and 7
   applied in order with no refusal; the tree is identical, file for file, to the three streams' changes laid over
   the base (no file changed by two streams); `ℹ tests 245`, `ℹ fail 0`, the check clean; `No issues found!`,
   `+933: All tests passed!`; `Ran 334 tests`, only `test_check_all`'s error (no `.git` in a copy: with one, `Ran 336
   tests`, `OK`, 47 new); `guards (walk): all passed` on its snapshot and on every stream's. Block 8 (Status) was made
   on that tree, and the guards pass on it.
5. **Mutations** (targeted, D126), every one caught:
   - Guards: rows 109 to 158 new, 61 and 89 following moved lines; every row on the six changed files, `67 run, all
     caught`. Row 130 first survived (a loose file caught the same zips); a zip two folders deep with no folder
     entries now proves it alone.
   - Server: S208 to S276 new; S152, S158, S160, S163, S199, S202 and S222 follow moved lines; every row on the
     changed `src/` files: Task 2 `38 run, 38 caught`, Task 3 `134 run, 134 caught`. Eight first missed or did not
     apply and were repaired in the rows, never the code (S237, S241, S258, S270 left a name unused, which stops the
     build in `src/`; S247 changed nothing on its test's input).
   - App: A976 to A1069 new (A1068 dropped before numbering); 23 rows repointed at moved code; fourteen dropped with
     the night's page's own reading (Part 1, item 13); `--files` on Task 7's changed files `203 run, 203 caught` and
     `journal_page.dart` `70 run, 70 caught`; `night.dart` and `journal.dart` 78 run, those not found repointed and
     caught.
   - G4 first refused five server test names and three row fragments of twelve words or more, shortened in every
     snapshot before the rows ran again.
   - Totals after the branch: app 992 rows, server 271, guards 158 (Task 11).
6. **Not proven here**: the storage rehearsal on a phone (Task 5); the deploy (Task 9; `cdk diff` against the
   account); the look on a phone, VoiceOver, the real keyboard and scissor, a real Soniox recording into the field,
   the dark theme and large text (Task 10); the intake on the real zip (Task 12). `test_check_all.py` cannot run in a
   copy with no `.git`. One full app run during the build had `retries_test.dart` "oldest night first" fail once
   while the server's tests ran beside it; it passed alone and in every run after (a timing test under load, not this
   branch's code). Nothing here reached our server, AWS or Soniox; no zip was read.

## Part 6 · The parts after this one

- **Part two, the close** (main-path, The Readings & Close; How the AI Appears §3; The Close Draft 5 once imported,
  question 1): the image line, the press, the series question, the invitations with Next, the waking-life invitation,
  the reflections, Add to Journal, marks, and the night ending by itself after a day. Its answers feed Life Context
  the same way, and the night's file changes again (a storage change).
- **Part three, the Bedrock adapter** (D164 item 3): Claude Opus 5.5 through the EU inference profile in eu-north-1,
  one caller behind `callModel`, tested against a fake; `MODELS_LIVE` stays false until AWS grants access; retention
  mode "none"; only the Bedrock actions the SCP allows; prompt caching only after AWS's answer (D158). Its model IDs,
  prices and actions are read on AWS's own pages when it is planned, never assumed here.
- **Banked for later**: the heard read-back (question 12), the late telling (13), the counts (14), the shimmer.

## Part 7 · D170: the rest of the interpretation journey, built in this branch (appended 2026-11-26)

Ruling D170 (founder): build the rest of the interpretation journey now, in this branch, and test on the phone once,
at the end; D91 and D126 apply. Each item below is planned briefly, built test-first, reviewed by Opus and committed.

1. **Start Interpretation on the typing screen** (built). `TypingPage` gains `canStart`; Start saves what is there as
   Save does (a new dream, an edit, or into the night as before; with nothing typed it does nothing) and pops with the
   night's id, which the caller (the journal list, a night's page) opens the interpretation for; before agreeing, the
   MP·101 popup, as before. `Journal.addDreamTo` gives the id (`addDream` keeps its answer). Where the caller has no
   reader or sender (the tester and founder builds), Start does nothing, as before.
2. **The defect seen on the phone** (found, fixed, not reproduced). From the code and from real HTTP against the test
   server: a 404, 500, 403 or 502 on `/mirror`, `/opening` or `/reading`, or a body of the wrong shape, ends at the
   failure sentence with the night unread (`failed_routes_test.dart`). The one path by which an unread night with no
   opening reached `/reading` without the dreamer's act was a server answering the very first turn with "readings":
   it is now a failure. Two other things could make a night look read, which the code cannot tell apart from here: a
   night already read on `main` (the session resumes at once into the night's page), and a build made with
   `--dart-define=PREVIEW_READ=true` (every night looks read). The server's log tells them apart by numbers: a
   `notFound` line for `/mirror` means the deploy had not landed.
3. **Part two, the close** (not built: waiting for the import). The Opening and Close documents (The Opening Draft 8,
   The Close Draft 5) are not checked copies here (question 1). Two rows in `tool/checks/import_rows.py` and the owner's
   import come first; the plan for it is written from them: the image line, the press, the series question, the
   invitations with Next, Add to Journal, the reflections and marks, a storage change of its own (docs/workflow.md
   (c)), its steps taken from `STEP_RUNS` (the table's entries U-read, U-unread, X and the checks).
4. **Part three, the Bedrock adapter** (built, switched off). `server/src/bedrock.ts`: Claude through the EU inference
   profiles in eu-north-1 behind the one interface, asking an injected `converse` shaped as Bedrock's Converse call, so
   it is tested against a fake and carries no AWS package; fixed text first as the system, the words last as the only
   user turn; caching off (`no-caching`); a model's profile id and price unset until AWS's pages are read, and a call
   with either unset fails (`no-profile`, `no-price`). `MODELS_LIVE` stays false. The step ids are mapped to the table's
   entries (`STEP_RUNS`, `filesFor`; question 30, D168): every Cohort 0 entry is run by exactly one interface step, M by
   none, and the composing preface goes to every call whose words a dreamer reads (C156-I section 4). Two scripts for
   the day AWS opens, `server/scripts/three-models.ts` (the three-model plan, for the steps whose tail is only the night)
   and `known-bad.ts` (every check shown failing on Interpretation's known-bad fixture; LP-23), run through `run.ts`
   with `--live` by the owner; they log numbers only and keep what a model says in a file of their own.

**Questions from this part** (leans are what is built):

33. `tokensFor` adds a step's reasoning budget to its output cap (Bedrock counts the thinking within the cap). Read
    AWS's page at activation; one line changes if it does not.
34. A check step takes the data preface (C156-I section 4 names the composing preface for words a dreamer reads only).
35. `run.ts` loads `@aws-sdk/client-bedrock-runtime` by name when it runs. The owner installs it for the scripts (a new
    package, R10); the server and the Lambda carry none.
36. The profile ids, the prices, the region's availability and the SCP's allowed actions are read on AWS's own pages
    when access is granted and go into the scripts' config file, never into the code.
37. The known-bad fixtures (`<check id>.json`: `input`, `failMarker`) are Interpretation's to write (R7); the scripts
    write none.
38. The build-time inserts (the founder's lists, the register's Must/Never) are not built: they come with the
    orchestration, from the app's generated lists, which the server does not have.
40. Decided under D91 after the review: a price is read and validated (four finite numbers, none below zero) before any
    request goes out; the three-model plan skips a step with build-time inserts (D, J) until they are built
    (question 38), so its answers do not mislead; known-bad refuses a marker found in its own input and runs each
    check on both setups' models. To confirm on AWS's pages at activation: whether the 5.5 models take
    `thinking.type: "enabled"` with `budget_tokens` through Converse (a budget is at least 1024, which the table's
    values meet but the parser does not enforce), and each model's output ceiling against the cap plus the budget.
39. The defect of item 2 is not reproduced; the owner's phone log and CloudWatch lines (numbers only) tell which of the
    three causes it was.


## Part 8 · D171: the known-bad tables, and part two, the close (appended 2026-11-26)

D171 (owner): Q35 yes (`@aws-sdk/client-bedrock-runtime` for `server/scripts` only, installed by the owner when AWS
opens); Q37: the known-bad fixtures are Interpretation's, written in the five Draft 2 documents (head's message 37).
Q30 confirmed. The Opening Draft 8 and The Close Draft 5 are imported (`acb8df5`; C143-I, C150-I).

### The known-bad tables reach `server/scripts` through a checked copy (planned, not built)

Each of Draft 2's five documents ends with a known-bad table, one or more rows per model check (C156-I section 4;
LP-23). The documents are fingerprinted by the intake and not copied (a draft is not a filed copy), so the tables travel
by a second owner-run intake from the same zip, which is already in `~/Downloads`:

- `tool/import_known_bad.sh <zip> <sha256>` runs `tool/checks/known_bad_import.py`. It refuses unless the zip's sha256 is
  the `zip` line of `server/instructions/FINGERPRINTS.txt` (the same checked zip), reads only the five `docs/*.md`
  members under the intake's own member rules (its refusal codes), and checks each document's hash against the
  `document` lines already recorded. It writes nothing on any doubt.
- It extracts each document's known-bad table (the section whose heading says known-bad; a pipe table) and writes
  `server/scripts/known-bad/<check id>.json`, an array of `{input, failMarker}` (one or more per check), and
  `server/scripts/known-bad/FINGERPRINTS.txt` (the zip, each file's sha256, each document's hash). G2 proves that folder
  against its fingerprints as it proves `server/instructions/`; G0 knows the one `.txt` by exact path; G4 exempts the
  folder (made-up outputs are long); `known-bad.ts` takes an array per check and a check is shown failing when at least
  one of its fixtures fails (LP-23) and on each setup's model.
- It prints counts and the ids of checks with no row (ids, never text), so the Build chat can tell the head which check
  has none. It ships no fixture of its own (R7).
- **Question 41 (for the head):** the tables' format is not known here (heading text, column names, whether a failure
  marker is given). The intake is strict and fails closed (`refused table-format <document>`); it is built when the head
  confirms the format or sends the header lines of one table. Until then `run.ts known-bad` reads `<id>.json` from a
  folder as it does now.

### Part two, the close (built at the stand-in level)

The spec is `docs/plans/interpretation-flow-close-spec.md` (an Opus investigation of The Close Draft 5, main-path and the register): the close
lives on the night's page below the readings (main-path's one continuous page); the series is the band (press, series
question), invitations 1 and 2, the waking-life invitation with Add to Journal from it on, up to three reflections,
and the space; a thin night is as a full one; the capture-only night has only the space. The night file becomes
version 5 (`readings[].kind`, `band`, `close` with the asked invitations, the writes, the reflections, `marks` (an empty
list now), `added` and `last`, and `before`); a storage change (docs/workflow.md (c)), whose rehearsal rides in the one
sitting at the end (D167, D170). On the server: `/reading`'s answer gains the band, and `POST /reflection` (a request
whitelist that makes H8's exclusions impossible by construction) runs the new step `reflection` (U-read, U-unread;
question 1 of the spec). Life Context gets the dreamer's close answers and writes and never the app's paragraph.

Built to main-path where it and The Close differ (the owner's ruling); the leans taken are the spec's questions 1 to 15.
Not built: marks (their sentence boundaries are Lens Practice's, spec question 10), the heard read-back, the shimmer,
the late telling, the cap note, counts across dreamers, anything needing a model, the holding register.

**What was built** (each part test first, targeted mutation rows, an Opus review under D91, its findings fixed):
the server's band and `POST /reflection` with the `reflection` step (`da678df`, `2a95b8e`); the night file version 5, a
storage change (`9766906`), with `keepClose` and `keepBefore` refusing anything that does not extend what the dreamer
already wrote; the band read and kept (`89708c8`); the close in plain Dart, `app/lib/readings/close.dart` (`7d1fa14`);
the screens, `app/lib/journal/pages/close_view.dart` (five commits: the band and invitations, the space and
reflections, the unread night's space, the failures, no Add dreams on a read night); and the review fixes (a kept
word captured whether or not the page closed, a failed read-back, a double send, a guarded start, `reflectionRead`
logged without a figure).

**Questions from this part** (leans are what is built; for the head unless marked):

41. The known-bad tables' format (heading, columns, whether a failure marker is given); the intake is built when it is
    confirmed (above).
42. The `source` of a quoted site is `{list: dreams|readings|writes, index}` with the span counted inside that source's
    text, in the request's `quoted` and the answer's `quotes`; the `readings` index counts the list sent (declines left
    out), not the night's readings. Confirm, or give the shape the model's answer will have.
43. (owner) The 24 hours on an unread night: The Close says the window runs on the clock from the last action; the
    stored `before` has no `last`, so the unread space has only the three-reflection limit. A stored `last` is a
    storage change of its own.
44. Marks are not built: their sentence boundaries are Lens Practice's (span-addressable readings). The night file
    validates a mark and holds none; nothing writes one.
45. (Product) Words left in the field when Next is tapped become the next invitation's answer; Add to Journal tapped
    while a reflection is composing is ignored and the button stays; a failed save has no sentence (the words stay in
    the field); a failed reflection shows nothing and the next hand-over carries the write.
46. W16 (the press) and W18 (the series question) are composed with no stand-in line: the server's marked stand-ins
    show in their places. W13 shows its handle `[W13]` until the register gives it a line.
47. (owner) C159-I item 1 keeps the close's answers and the waking answer for Life Context; The Close's H12 and W20 as
    filed say they never shape a later night. Built: captured (honouring Off); no reading reads kept words yet, so W20
    is true today and must be rewritten before the readings' kept words are built.
48. Reflection usage is checked and not kept (the journal has nowhere to store it).

## Part 9 · D174 (the hold area, step A's splits)

Built in three commits and one fix: the mirror's boxes lift on a 0.4 s hold anywhere but on the text; step A's split
offsets travel from the server (`/mirror`'s optional `splits`, left out when none) to the phone, which validates, cuts
and shows one box per dream; an invented three-dreams-in-one-recording night is in the fixtures. Questions:

49. (owner, answered D175) The empty space after a short last line lifts the box.
50. (head) MP·35 to be filed in two parts, move up and move down (queued for Product's weekly batch, D176).
51. (head) The unit of the offsets: gone with message 39 (phrases, not offsets; Part 10).

*No matter where you are on your journey, the steps you take are equally important.*

## Part 1 · Spec

### In plain words

In SoulDreams Dev, Start Interpretation no longer goes straight to the readings. It opens the night's
interpretation, one continuous page:

- **The mirror.** While our server prepares it, "Preparing questions..." (AI·7) shows. Then each dream in its own
  box with its "Dream n" tag (MP·34), in the app's voice and face, under the mirror's line (C125-I·3, the founder's
  stand-in while the line is "to rewrite") and, on a night of several dreams, the record line (W6). Between boxes:
  move up, merge, move down. Tapping a dream's text edits it in place; while editing, a scissor beside the field
  splits the dream at the caret. "Looks right" (MP·16) confirms: the dreams, as corrected, become the night's dreams,
  shown from then on in the dreamer's voice.
- **The opening.** The app's lines, plain and centred; the dreamer's answers in bubbles from the right; an input
  field at the bottom, type or record (the microphone as on the typing page); "Interpret Now" (W2) as a control
  just above the field from the first thing the opening asks. The order is the filed one: what stood out, the
  questions, the stance, the asking, the bridge, then the readings (O12; main-path, The Opening). Before the first
  turn "Composing first question..." (AI·1), between turns "Preparing what's next..." (AI·2), before the readings
  "Preparing the readings..." (AI·3). Saying or typing "Interpret Now" on its own, or as the very last words of an
  answer, does what the control does; the words are not kept.
- **With the stand-in** (head's message 33; R7): the mirror hands back each dream word for word; what stood out
  shows the founder's stand-in line (W1); then two questions, `[STAND-IN · question 1]` and
  `[STAND-IN · question 2]`; then the stance (W3) and the asking (W4) as their stand-in lines; then the bridge as its
  stand-in line, W5, its image `[STAND-IN · image]`; then the readings, `[STAND-IN · 1]` to `[STAND-IN · 3]` as
  today. The stand-in reads only which kinds of turn have been asked, never a word.
- **What is kept** (D164 item 2; a storage change, docs/workflow.md (c)): the night's file, version 4, holds the
  opening: while the mirror is being corrected, its dreams; then every turn asked, the app's line as composed (or
  none, where the stand-in line showed), the bridge's image, and the dreamer's answer, word for word. Leaving with
  Back (MP·14) pauses: Start Interpretation resumes exactly there. A read night keeps its opening beside its readings
  and shows it, between its dreams and "Here are the traditions..." (MP·20), the app's lines in the app's look and
  the answers in the dreamer's bubbles; the Questions jump button (MP·77) brings it into view.
- **Life Context** (D164 item 2; C159-I item 1; D134): when the readings are kept, each answer of the opening is
  given to Life Context, which keeps its sentences word for word while it is On and nothing while it is Off. Only the
  dreamer's answers: never a dream, never a line of the app's.
- **A failure** (C127-I I4; handover §5): if the mirror, a turn or the readings cannot be had, "This reading didn't
  go through..." (C4-P·6) shows alone; the opening is not kept (nor its calls' counts), the dreams as corrected at
  the mirror stay, the night stays unread, and Start Interpretation starts again at the mirror.
- **What leaves the phone**: to our server only, with the beta key (R4): for the mirror, the night's language and
  its dreams; for each turn, those and the turns so far and, only while Life Context is On, the sentences it keeps
  (D134); for the readings, the same with the turns. Each answer's words leave the phone only inside these requests.
  Spoken answers go to Soniox as recording does, and no audio of an answer is kept on the phone.
- **On our server**: `POST /mirror` and `POST /opening` beside `/reading`, each step through the one interface
  (head's message 34), each call counted and logged as numbers, nothing kept. The order of the turns is the server's
  code; the model decides only what main-path gives it (whether "what stood out" is asked, each question and when
  they end, the composed lines, the bridge's image).
- **Draft 2 of the instructions** (head's message 35; Task 1, then Task 12 on Thursday): the owner brings the zip in
  with one command that checks its hash, copies the instruction files and the settings table into
  `server/instructions/` with their fingerprints, records the four documents' fingerprints without copying them,
  and marks the folder as a draft. The server learns which step each letter is, and the settings table becomes the
  per-step setting for setups A and B. Until Thursday, and until the Bedrock adapter is built and switched on (part
  three), every step answers with its stand-in.

The tester and founder apps reach none of it (`dev_only_test.dart`): only SoulDreams Dev reads nights. The founder's
build shares the journal's code, so it learns to read version 4, but nothing in it ever writes an opening.

### What this branch builds

1. **The intake of the model's instructions** (Task 1; head's message 35 a, c): `tool/import_instructions.sh` and
   `tool/checks/instructions_import.py`, run by the owner only; G2's row for `server/instructions/` and its
   `FINGERPRINTS.txt` (G0 knows it by exact path); G4's exemption; G10, the lens guard.
2. **The steps by letter, the two setups, the models switched off, the draft mark** (Task 2; message 35 b, c; D164
   item 3): `server/src/steps.ts` (`LETTERS`, `instructionsFor`), `models.ts` (`mirror` the first step; `SETUPS`,
   `ACTIVE`, `MODELS_LIVE`), `instructions.ts` (`instructionsStatus`), `handler.ts`, `safe-log.ts`.
3. **POST /mirror and POST /opening** (Task 3): `server/src/turns.ts` (the opening's order), `opening.ts` (the two
   routes' requests, answers and stand-ins), `door.ts`, `handler.ts`, `models.ts` (`stand-in-mirror`,
   `stand-in-opening`), `reading.ts` (`turns`), `safe-log.ts`.
4. **The night's file, version 4** (Task 4; D164 item 2; storage change): `app/lib/journal/night.dart` (`Opening`,
   `Turn`, `withOpening`), `journal.dart` (`keepOpening`; `keepReadings` with the opening). Nothing else changes in
   this task's build, so it can ship alone (Task 5).
5. **The owner's storage rehearsal** (Task 5).
6. **The opening in plain Dart** (Task 6): `app/lib/readings/opening.dart` (new: `postMirror`, `postOpening`, the
   session's mirror edits, "Looks right", the turns, Interpret Now typed, spoken or tapped, the readings with the
   turns, Life Context fed after them, failures), `readings.dart`, `safe_log.dart`.
7. **The screens** (Task 7): `app/lib/readings/interpretation_page.dart` (new), the night's page (Start
   Interpretation opens it; a read night's opening; the Questions jump), the journal's page (one place builds a
   night's page), `main_dev.dart`.
8. **Status.md** (Task 8).

### What it does not build

- The close (part two): the image line, the press, the series question, the invitations, Next, Add to Journal, the
  reflections, marks. After the readings, the page returns to the night's page, which shows them as today.
- The Bedrock adapter (part three; D164 item 3): built behind the one interface, tested against a fake, switched off
  by one setting until AWS grants access.
- The heard read-back (MP·18): it needs speech on the phone (question 12).
- The late telling (O17; MP·51): its detection is the model's, and its detail is open (Q4) (question 13).
- The depth judgement, why the questions stopped and every count kept "only across all dreamers" (O9, O12, O18):
  nothing is counted yet (question 14).
- "What stood out", asked again at the end when the questions bring new images (O6): the stand-in never brings any;
  the server's order has the place for it (question 4).
- The shimmer (How the AI Appears §5): the waiting labels show as plain lines, as AI·3 does today.
- Words: none written (R1). Every line is the register's, as generated; a place with no line shows its handle.

### The decisions, by number

- The head's message 33: the stand-in, marked as such, imitating nothing; the whole flow; Life Context honouring Off
  (D134); the instructions by file into `server/instructions/` with G4's exemption and the lens guard (G10).
- The head's message 34: one interface for every model call, its model per step in one setting; each call's counts
  and cost logged as numbers and kept beside the night in SoulDreams Dev; fixed text first, the dreamer's words last;
  caching off (D158).
- The head's message 35: Draft 2 by zip, through a checked copy whose fingerprints are recorded, run by the owner;
  its step letters mapped to the interface's steps; its A/B settings table loaded as the per-step setting; marked as
  a draft in Status and in the code until the approved filing replaces it.
- D164 (owner, the brainstorm): (1) split: the opening first, then the close, then Bedrock; (2) the answers kept in
  the night, a storage change under (c) with the owner's phone rehearsal, feeding Life Context as sentences written
  outside the dream (C159-I item 1), honouring Off; (3) the Bedrock adapter behind the one interface, tested against
  a fake, switched off until AWS grants access, retention mode "none" and the SCP's allowed actions respected (part
  three); (4) anything the filed documents leave unclear: a numbered question with a lean.
- D157 Q19: the storage change ships alone, with the safety export before the founder's app.

### Decided under D91 (how to build only)

Each is listed for the Build chat; none changes what a dreamer sees beyond the rulings.

1. **A Finder zip does not stop the intake**: members under a top-level `__MACOSX/` and members named exactly
   `.DS_Store` are skipped by name, never read, copied or fingerprinted; a `__MACOSX` deeper, or a name like
   `x.DS_Store`, is still refused.
2. **The settings table's name is the intake's fourth argument**, a plain `*.md` name, copied as `settings.md`.
3. **G2 proves only the top of `server/instructions/`**; `lenses/` is G10's. G2's hash line is written so row 78 (the
   fonts') stays unique.
4. **The mirror is the interface's first step**, so a call's `modelUsage` line names the readings `2` and the
   painting `4` (were `1` and `3`). Four stand-ins now (`stand-in`, `stand-in-scenery`, `stand-in-mirror`,
   `stand-in-opening`), each a model of its own, as the scenery's was (painting plan, D91 item 3).
5. **The callers' table is partial**: a model with no caller fails its call and logs nothing (the Bedrock caller is
   part three).
6. **Only `# APPROVED: ` reads as approved**; a missing fingerprints file is "awaiting"; anything else is "draft".
7. **The turns' order is checked on both routes** (`/opening`, and `/reading`'s `turns`): out of order is 400. A
   question always has its line; a bridge its line or its image; only a bridge an image; no answer blank.
8. **"What stood out" once more** is allowed only straight after a question, once, and the questions do not resume
   after it (O6; main-path, The Opening). The stand-in never asks it.
9. **A merge joins two dreams with a line break; a split that would leave a blank part does nothing; a box emptied by
   an edit stays on screen and is not saved, and "Looks right" waits until no box is blank** (question 25).
10. **Dreams waiting to be turned into text go after the corrected dreams** at "Looks right" (question 15).
11. **Interpret Now in words**: a full stop, question mark, exclamation mark or ellipsis after it goes with it, and a
    comma or dash before it; never inside a word; only in the night's language.
12. **Interpret Now tapped keeps the field's words as the answer first** (question 6); **Life Context gets the answers
    only once the readings are kept** (question 7); **a failure drops the calls' counts with the opening**
    (question 8).
13. **The night's page no longer reads by itself**: `interpret()` is replaced by the session, and its tests moved
    there; app rows A879 to A884, A888, A892 to A895 and A899 to A901 are dropped with it (the file's header says so).
14. **"Looks right" and Interpret Now shrink their words to stay on one row** at the largest text.
15. **The journal's page builds a night's page in one place**, so both ways in hand it the session's sender.
16. **A spoken answer records without the journal's keep**: no audio is kept for an answer (question 23).
17. **Two tests made stronger so a row is caught**: A840's test leaves out the opening's field; A1002's has a
    top-level extra key. No test was weakened.

### The places this branch uses

EM·1 (Start Interpretation), MP·14 (Back), AI·7, C125-I·3 (stand-in), W6, MP·34, MP·16, MP·35 and MP·17 (as
handles, question 10), W1, W3, W4, W5 (stand-ins), W2, AI·1, AI·2, AI·3, C4-P·6, MP·11, MP·12, MP·20, MP·77, as
generated. None is new; none is written here.

## Part 2 · Settings, packages, AWS and storage

- **Packages:** none, app or server.
- **AWS** (the owner's): one stack update (Task 9), the function's code only: the two new routes live in the same
  function behind the same address. No new resource, variable, output or permission. Draft 2 changes nothing in AWS
  (its files travel inside the function's code, as the placeholder does now). Prompt caching stays off (D158); no
  model is called but the stand-ins (`MODELS_LIVE` false).
- **Soniox:** unchanged. A spoken answer is recorded as a dream is, with the same temporary key; nothing is kept on
  the phone for it.
- **Settings:** none on the phone. On the server, `SETUPS` (A and B), `ACTIVE` and `MODELS_LIVE` in
  `server/src/models.ts`, and `LETTERS` in `server/src/steps.ts` (Task 2).
- **Guards:** G0 knows `server/instructions/FINGERPRINTS.txt` by exact path (the owner approves it at the prompt);
  G2 proves `server/instructions/` against it; G4 exempts `server/instructions/`; G10, new, the lens guard (Task 1).
- **Storage on the phone** (R11; docs/workflow.md (c); D164 item 2): the night's file, version 4, gains `opening`.
  Versions 1 to 3 still read, unchanged, and are written as version 4 when next saved. Tests first (Task 4: every
  invented night of every version read back whole, counted before and after); then the owner's rehearsal on the
  phone in SoulDreams Dev with invented nights from `main` (Task 5). It ships alone, and reaches the Cohort 0 app
  only after the merge and the owner's safety export (Task 11's note). A deleted night leaves nothing: its opening
  is inside its file.
- **Storage on the server:** none.

## Part 3 · The tasks

**How the blocks work.** Each task's code is one patch, made from the build that proved it (Part 5). Apply it from
the repository root:

```
git apply --whitespace=nowarn <<'PATCH'
...the block...
PATCH
```

`git apply` refuses if any line differs, which is the stop R14 asks for. **Task 1's block touches `tool/checks/`**,
where the sandbox refuses shell and `git apply` writes: apply the rest of it with `--exclude='tool/checks/*'` and
write each `tool/checks/` file with the Write tool, proving each with `cmp` against the block's result (Task 1 says
how). Then run the task's checks and commit through the hook with the message given.

Every task ends green:
- Guard tasks: `python3 -I -B tool/checks/tests/run_tests.py` passes at the count given; the task's rows by
  `python3 -I -B tool/checks/tests/mutations.py <the changed files>`, all caught.
- Server tasks: `cd server && npm run check && npm test` prints only the check's header, then `ℹ fail 0` at the count
  given; the task's rows by importing `tool/server_mutations.py` and calling `run_row` on them (it has no row
  selection), every one caught.
- App tasks: `cd app && fvm flutter analyze --no-pub` prints `No issues found!`, and `fvm flutter test --no-pub`
  passes at the count given; the task's rows (D126): `python3 -I -B tool/app_mutations.py --rows <the task's rows>`,
  every one caught.
- The hook prints `guards (staged): all passed`.

The tasks run in this order: 1 (guards), 2 and 3 (server), 4 (the storage change), 5 (the owner's rehearsal), 6 and 7
(app), 8 (Status), then the owner's 9 to 11, and 12 when Draft 2 comes. Tasks 1 to 3 change nothing in the app, so
the build of Task 4 changes the app's storage alone (docs/workflow.md (c) item 3).

### Task 0 · Baselines

From the repository root, on `interpretation-flow`:

```
git status --short && git log --oneline -1 && python3 -I -B tool/checks/guards.py | tail -1 ; python3 -I -B tool/checks/tests/run_tests.py 2>&1 | tail -1 ; (cd app && fvm flutter analyze --no-pub | tail -1 && fvm flutter test --no-pub | tail -1) ; (cd server && npm run check | tail -1 && npm test 2>&1 | grep -E '^ℹ (tests|fail)')
```

Expected: nothing from `git status`; this plan's commit; `guards (tracked): all passed`; `OK` (289 guard tests);
`No issues found!`; `+873: All tests passed!`; `> tsc -p tsconfig.json`; `ℹ tests 204`, `ℹ fail 0`. Anything else:
stop (R14).

### Task 1 · Checks: the intake of the model's instructions; G2's row for them; G10, the lens guard (head's message 35 a, c)

Changed: `tool/import_instructions.sh` (new, executable), `tool/checks/instructions_import.py` (new),
`tool/checks/g10_lenses.py` (new), `tool/checks/guardlib.py`, `tool/checks/guards.py`, `tool/checks/g0_kinds.py`,
`tool/checks/g2_copies.py`, `tool/checks/g4_invented.py`; tests `tool/checks/tests/test_instructions_import.py`
(new), `test_g2_instructions.py` (new), `test_g10.py` (new), `test_g0.py`, `test_g4.py`, and
`tool/checks/tests/mutations.py` (rows 109 to 158; rows 61 and 89 follow their moved lines).

**In plain words.** Draft 2 of the model's instructions arrives as a zip (head's message 35). The owner brings it in
with one command; Claude Code never reads the zip (R6; R7):

```
cd ~/Developer/soul-dreams-app && tool/import_instructions.sh <zip> <sha256 of the zip> "<label>" "<settings table's file name>"
```

- It refuses, printing `instructions: refused <code>` and writing nothing, on: `main` (`on-main`); a hash not of
  sha256's shape (`bad-hash`) or not the zip's (`hash-mismatch`); a label with spaces at either end or a control
  character (`bad-label`); a settings name that is not a plain `*.md` name (`bad-settings-name`); no such file
  (`no-zip`); more than 16 MiB, or a member over 1 MiB (`too-large`); not a zip (`not-a-zip`); a member with an
  absolute path, `..`, `.`, an empty part or a backslash (`bad-member-path`); a symbolic link (`symlink`); more than
  one folder level, two top folders, or files beside the top folder (`nested`; a `__MACOSX` below the top is
  refused too); two members of one name (`duplicate-member`); a NUL byte or text that is not UTF-8 (`not-text`); a
  member that is neither a step's file (`A.md`, a check model's `A-check.md`: one capital letter), the settings
  table, nor another `*.md` (`unexpected-member`, e.g. `.txt`, `x.DS_Store`); no step file (`no-instructions`); no
  settings table (`no-settings`); other than four documents (`documents-not-four`; any other `*.md` is a document,
  `AB.md` included).
- What macOS's Finder adds to a zip it makes is skipped, silently, by name alone (decided under D91, so a Finder
  zip does not stop Thursday's intake): every member under a top-level `__MACOSX/` folder and every member named
  exactly `.DS_Store`. They are never read, copied or fingerprinted; the folder comes out exactly as from the same
  zip without them.
- On a clean zip it copies every step file under its own name and the settings table as `settings.md` into
  `server/instructions/`, which becomes exactly these (the placeholder `AWAITING-INSTRUCTIONS.md` and any older file
  go; a `lenses/` folder stays), and writes `FINGERPRINTS.txt`: its header, the line `# DRAFT: <label> (not
  approved; the approved filing replaces it). Never edited by hand.`, the zip's hash, each copied file's hash and
  name, and each of the four documents' hash and name as `document <hash>  <name>`. **The four documents are not
  copied**: a draft is not a filed copy, and the build reads only filed copies (question). It prints only counts:
  `instructions: copied N files, recorded 4 documents`, then `instructions: review git status, then commit`.
- **G2** gains a row, armed or not: with no `FINGERPRINTS.txt` the folder's top holds only the placeholder, empty
  (`instructions-unfingerprinted`, `placeholder-not-empty`); with it, its second line says `# DRAFT:` or
  `# APPROVED:` and its third `zip <hash>` (`instructions-fingerprints-malformed`), every file at the folder's top is
  listed and matches (`instruction-unlisted`, `instruction-hash-mismatch`), nothing listed is missing
  (`instruction-missing`), and the placeholder is gone (`placeholder-with-instructions`). The lens files below
  `lenses/` are G10's.
- **G10, the lens guard** (head's messages 33 and 35; C155-I item 8; Status, "Road ahead"): a file under
  `server/instructions/lenses/` may hold `## ` headings for sections 3, 4, 5, 6 and 11 only (`lens-section`), and
  must be UTF-8 text (`lens-not-text`). The folder is empty until the lens import comes (a later kind).
- **G0** knows `server/instructions/FINGERPRINTS.txt` by exact path (the owner approves the G0 change at the
  prompt). **G4** exempts `server/instructions/` (its `.md` files are unscanned by kind already; this covers a
  settings table that comes in another kind).
- Nothing in `server/` changes in this task; the folder keeps its placeholder until the owner's intake (Task 12).

**Applying the block.** The sandbox refuses shell and `git apply` writes under `tool/checks/`: apply the rest with
`git apply --whitespace=nowarn --exclude='tool/checks/*'` and write each `tool/checks/` file with the Write tool from
the block, then prove each with `cmp` against the block's result (memory: tool-checks-write-via-edit-tool). Check
`tool/import_instructions.sh` is executable (`ls -l`).

**The block:**

~~~~diff
diff --git a/tool/checks/g0_kinds.py b/tool/checks/g0_kinds.py
--- a/tool/checks/g0_kinds.py
+++ b/tool/checks/g0_kinds.py
@@ -8,11 +8,12 @@
 # known in the fonts folder only (the licences and the fingerprints);
 # D57 Q11: and the pending lines' fingerprint, by exact path; D58: and
 # the screenshots' fingerprints, by exact path; D147: and the night
-# paintings' fingerprints, by exact path.
+# paintings' fingerprints, by exact path; head's message 35: and the
+# model's instructions' fingerprints, by exact path.
 import posixpath
 
-from guardlib import (FONTS, LOCKFILES, MARKER, PAINTING_PRINTS, PENDING_FINGERPRINT, SCREEN_PRINTS,
-                      SOURCES, STRINGS_EN, STRINGS_SV, Finding)
+from guardlib import (FONTS, INSTRUCTION_PRINTS, LOCKFILES, MARKER, PAINTING_PRINTS, PENDING_FINGERPRINT,
+                      SCREEN_PRINTS, SOURCES, STRINGS_EN, STRINGS_SV, Finding)
 
 CODE = 'G0'
 NAME = 'file kinds'
@@ -22,8 +23,10 @@ UNSCANNED_NAMES = ('.gitignore',) + LOCKFILES
 # The pending lines' fingerprint, by exact path: G1 proves it (D57 Q11).
 # The screenshots' fingerprints, by exact path: G2 proves them (D58).
 # The paintings' fingerprints, by exact path: G2 proves them (D147).
+# The instructions' fingerprints, by exact path: G2 proves them (head's
+# message 35).
 UNSCANNED_PATHS = (SOURCES, MARKER, STRINGS_EN, STRINGS_SV, PENDING_FINGERPRINT, SCREEN_PRINTS,
-                   PAINTING_PRINTS)
+                   PAINTING_PRINTS, INSTRUCTION_PRINTS)
 
 
 def known(src, path):
diff --git a/tool/checks/g10_lenses.py b/tool/checks/g10_lenses.py
new file mode 100644
--- /dev/null
+++ b/tool/checks/g10_lenses.py
@@ -0,0 +1,27 @@
+# G10 the lens guard (head's messages 33 and 35; C155-I item 8): the model
+# is given sections 3, 4, 5, 6 and 11 of each lens file and never section
+# 7, so a file under server/instructions/lenses/ may hold no other `## `
+# heading. A file that is not UTF-8 text is refused (fail closed). It
+# reports paths and line numbers only, never a line.
+import re
+
+from guardlib import LENSES, Finding
+
+CODE = 'G10'
+NAME = 'lens sections'
+ALLOWED = re.compile(r'^## (3|4|5|6|11)[.\s]')
+
+
+def check(src):
+    findings = []
+    for path in src.paths:
+        if not path.startswith(LENSES):
+            continue
+        text = src.text(path)
+        if text is None:
+            findings.append(Finding(path, 0, 'lens-not-text'))
+            continue
+        for n, line in enumerate(text.split('\n'), 1):
+            if line.startswith('## ') and not ALLOWED.match(line):
+                findings.append(Finding(path, n, 'lens-section'))
+    return findings, []
diff --git a/tool/checks/g2_copies.py b/tool/checks/g2_copies.py
--- a/tool/checks/g2_copies.py
+++ b/tool/checks/g2_copies.py
@@ -6,9 +6,16 @@
 # The fonts (D49 a), the screenshots (D58) and the night paintings
 # (D147), armed or not: every file
 # in each folder is listed in its fingerprints file with its sha256, and
-# matches it.
-from guardlib import (CSV, FINGERPRINT, FINGERPRINTS, FONTS, LISTS, MARKER, PAINTING_PRINTS,
-                      PAINTINGS, SCREEN_PRINTS, SCREENS, SOURCES, Finding, parse_sources, sha256)
+# matches it. The model's instructions (head's message 35), armed or not:
+# with no INSTRUCTION_PRINTS the folder holds only the empty placeholder;
+# with it, every file at the folder's top is listed with its sha256 and
+# matches it, nothing listed is missing, the placeholder is gone, and its
+# second line says DRAFT or APPROVED. The lens files below it are G10's.
+import re
+
+from guardlib import (CSV, FINGERPRINT, FINGERPRINTS, FONTS, INSTRUCTION_PLACEHOLDER, INSTRUCTION_PRINTS,
+                      INSTRUCTIONS, LISTS, MARKER, PAINTING_PRINTS, PAINTINGS, SCREEN_PRINTS, SCREENS,
+                      SOURCES, Finding, parse_sources, sha256)
 
 CODE = 'G2'
 NAME = 'copies'
@@ -46,6 +53,50 @@ def fingerprint_findings(src, folder, prints, what):
     return findings
 
 
+INSTRUCTION_HEAD = "# The model's instructions, as the owner's intake copied them"
+INSTRUCTION_STATUS = re.compile(r'^# (DRAFT|APPROVED): \S.*$')
+INSTRUCTION_ZIP = re.compile(r'^zip [0-9a-f]{64}$')
+INSTRUCTION_DOCUMENT = re.compile(r'^document [0-9a-f]{64}  \S.*$')
+
+
+def instruction_findings(src):
+    files = [p for p in src.paths if p.startswith(INSTRUCTIONS) and '/' not in p[len(INSTRUCTIONS):]
+             and p != INSTRUCTION_PRINTS]
+    if not src.has(INSTRUCTION_PRINTS):
+        findings = []
+        for path in files:
+            if path != INSTRUCTION_PLACEHOLDER:
+                findings.append(Finding(path, 0, 'instructions-unfingerprinted'))
+            elif src.read(path) != b'':
+                findings.append(Finding(path, 0, 'placeholder-not-empty'))
+        return findings
+    lines = (src.text(INSTRUCTION_PRINTS) or '').split('\n')
+    findings = []
+    if (len(lines) < 3 or not lines[0].startswith(INSTRUCTION_HEAD)
+            or not INSTRUCTION_STATUS.match(lines[1]) or not INSTRUCTION_ZIP.match(lines[2])):
+        findings.append(Finding(INSTRUCTION_PRINTS, 1, 'instructions-fingerprints-malformed'))
+    listed = {}
+    for n, line in enumerate(lines[3:], 4):
+        if not line or INSTRUCTION_DOCUMENT.match(line):
+            continue
+        m = FINGERPRINT.match(line)
+        if not m or INSTRUCTIONS + m.group(2) in listed:
+            findings.append(Finding(INSTRUCTION_PRINTS, n, 'instructions-fingerprints-malformed'))
+            continue
+        listed[INSTRUCTIONS + m.group(2)] = m.group(1)
+    for path in files:
+        if path == INSTRUCTION_PLACEHOLDER:
+            findings.append(Finding(path, 0, 'placeholder-with-instructions'))
+        elif path not in listed:
+            findings.append(Finding(path, 0, 'instruction-unlisted'))
+        elif listed[path] != sha256(src.read(path) or b''):
+            findings.append(Finding(path, 0, 'instruction-hash-mismatch'))
+    for path in sorted(listed):
+        if not src.has(path):
+            findings.append(Finding(path, 0, 'instruction-missing'))
+    return findings
+
+
 def font_findings(src):
     return fingerprint_findings(src, FONTS, FINGERPRINTS, 'font')
 
@@ -55,6 +106,7 @@ def check(src):
     refused += font_findings(src)
     refused += fingerprint_findings(src, SCREENS, SCREEN_PRINTS, 'screen')
     refused += fingerprint_findings(src, PAINTINGS, PAINTING_PRINTS, 'painting')
+    refused += instruction_findings(src)
     in_dir = [p for p in src.paths if p.startswith(DIR)]
     if src.has(MARKER):
         if in_dir:
diff --git a/tool/checks/g4_invented.py b/tool/checks/g4_invented.py
--- a/tool/checks/g4_invented.py
+++ b/tool/checks/g4_invented.py
@@ -1,7 +1,8 @@
 # G4 invented only: no string literal of twelve words or more outside
 # fixtures/invented-nights.json, app/lib/words/ and the generated words,
-# which G1 proves are the generator's output (D32 Q18).
-from guardlib import GENERATED, Finding, config_strings, words
+# which G1 proves are the generator's output (D32 Q18), and the model's
+# instructions, which G2 proves are the owner's intake (head's message 35).
+from guardlib import GENERATED, INSTRUCTIONS, Finding, config_strings, words
 
 CODE = 'G4'
 NAME = 'invented only'
@@ -10,7 +11,7 @@ LIMIT = 12
 
 def exempt(path):
     return (path == 'fixtures/invented-nights.json' or path.startswith('app/lib/words/')
-            or path in GENERATED)
+            or path in GENERATED or path.startswith(INSTRUCTIONS))
 
 
 def check(src):
diff --git a/tool/checks/guardlib.py b/tool/checks/guardlib.py
--- a/tool/checks/guardlib.py
+++ b/tool/checks/guardlib.py
@@ -48,6 +48,14 @@ SCREEN_PRINTS = 'docs/reference/screens/fingerprints.txt'
 # that one .txt file here, and a painting is binary.
 PAINTINGS = 'app/assets/paintings/'
 PAINTING_PRINTS = 'app/assets/paintings/fingerprints.txt'
+# The model's instructions (head's message 35): the owner's intake copies
+# them here and lists each in INSTRUCTION_PRINTS, which G2 proves; G0
+# knows that one .txt file. Until then the folder holds only the empty
+# placeholder. The lens files the model is given sit in LENSES (G10).
+INSTRUCTIONS = 'server/instructions/'
+INSTRUCTION_PRINTS = 'server/instructions/FINGERPRINTS.txt'
+INSTRUCTION_PLACEHOLDER = 'server/instructions/AWAITING-INSTRUCTIONS.md'
+LENSES = 'server/instructions/lenses/'
 
 CODE_EXT = {'.dart': 'dart', '.ts': 'ts', '.js': 'ts', '.mjs': 'ts', '.cjs': 'ts',
             '.swift': 'swift', '.py': 'py', '.sh': 'sh'}
diff --git a/tool/checks/guards.py b/tool/checks/guards.py
--- a/tool/checks/guards.py
+++ b/tool/checks/guards.py
@@ -10,10 +10,10 @@ sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
 
 import guardlib  # noqa: E402
 import g0_kinds, g1_words, g2_copies, g3_literals, g4_invented, g5_logging  # noqa: E402
-import g6_identifiers, g7_secrets, g8_export, g9_hosts  # noqa: E402
+import g6_identifiers, g7_secrets, g8_export, g9_hosts, g10_lenses  # noqa: E402
 
 GUARDS = [g0_kinds, g1_words, g2_copies, g3_literals, g4_invented, g5_logging,
-          g6_identifiers, g7_secrets, g8_export, g9_hosts]
+          g6_identifiers, g7_secrets, g8_export, g9_hosts, g10_lenses]
 ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
 
 
diff --git a/tool/checks/instructions_import.py b/tool/checks/instructions_import.py
new file mode 100644
--- /dev/null
+++ b/tool/checks/instructions_import.py
@@ -0,0 +1,191 @@
+# The intake of the model's instructions (head's message 35). The owner
+# runs it, through tool/import_instructions.sh, on the zip the head sends,
+# with the sha256 the head's message gives: Claude Code never reads the zip
+# (R6; R7). It copies each step's instruction file (`A.md`, its check
+# model's `A-check.md`, and so on) and the settings table (as
+# `settings.md`) into server/instructions/, which becomes exactly that;
+# the four documents are fingerprinted, not copied: a draft is not a
+# filed copy. FINGERPRINTS.txt records the zip, every file and every
+# document, and says DRAFT until the approved filing replaces it; G2
+# proves the folder against it. On any doubt it refuses and writes
+# nothing. It prints codes and counts, never a file's content or name.
+# Usage: instructions_import.py --zip PATH --sha HEX --label LABEL --settings NAME
+# Exit 0 done, 1 refused, 2 internal error.
+import io
+import os
+import re
+import sys
+import unicodedata
+import zipfile
+
+HERE = os.path.dirname(os.path.abspath(__file__))
+sys.path.insert(0, HERE)
+
+from guardlib import INSTRUCTION_PRINTS, INSTRUCTIONS, report, sha256  # noqa: E402
+from importer import TOP, Refused, git, on_main, write_atomic  # noqa: E402
+
+INSTRUCTION = re.compile(r'^[A-Z](-check)?\.md$')
+HEX = re.compile(r'^[0-9a-f]{64}$')
+SETTINGS_NAME = re.compile(r'^[A-Za-z0-9 ._-]+\.md$')
+SETTINGS = 'settings.md'
+DOCUMENTS = 4
+MEMBER_LIMIT = 1024 * 1024
+ZIP_LIMIT = 16 * 1024 * 1024
+HEADER = ("# The model's instructions, as the owner's intake copied them"
+          ' (tool/import_instructions.sh).\n')
+DRAFT = ('# DRAFT: %s (not approved; the approved filing replaces it).'
+         + ' Never edited by hand.\n')
+KEYS = ('--zip', '--sha', '--label', '--settings')
+# What a zip made by macOS's Finder adds beside the files: skipped by name,
+# never read, copied or fingerprinted.
+FINDER_FOLDER = '__MACOSX'
+FINDER_FILE = '.DS_Store'
+
+
+def check_args(digest, label, settings):
+    if not HEX.match(digest):
+        raise Refused('bad-hash')
+    if (not label or label != label.strip()
+            or any(unicodedata.category(c) in ('Cc', 'Zl', 'Zp') for c in label)):
+        raise Refused('bad-label')
+    if not SETTINGS_NAME.match(settings) or settings.strip() != settings:
+        raise Refused('bad-settings-name')
+
+
+def read_zip(path, digest):
+    if not os.path.isfile(path):
+        raise Refused('no-zip')
+    if os.path.getsize(path) > ZIP_LIMIT:
+        raise Refused('too-large')
+    with open(path, 'rb') as f:
+        data = f.read()
+    if sha256(data) != digest:
+        raise Refused('hash-mismatch')
+    return data
+
+
+def members_of(data):
+    # Every member's base name and bytes. One top folder at most, and
+    # nothing that could land outside it.
+    try:
+        z = zipfile.ZipFile(io.BytesIO(data))
+        infos = z.infolist()
+    except (zipfile.BadZipFile, ValueError):
+        raise Refused('not-a-zip')
+    tops = set()
+    out = {}
+    loose = False
+    for info in infos:
+        name = info.filename
+        if name.startswith('/') or '\\' in name or '\0' in name:
+            raise Refused('bad-member-path')
+        folder = name.endswith('/')
+        parts = name[:-1].split('/') if folder else name.split('/')
+        if any(p in ('', '.', '..') for p in parts):
+            raise Refused('bad-member-path')
+        if parts[0] == FINDER_FOLDER or parts[-1] == FINDER_FILE:
+            continue  # what macOS's Finder adds: skipped by name, never read
+        if (info.external_attr >> 16) & 0o170000 == 0o120000:
+            raise Refused('symlink')
+        if len(parts) > 2 or (folder and len(parts) > 1):
+            raise Refused('nested')
+        if folder or len(parts) == 2:
+            tops.add(parts[0])
+        else:
+            loose = True
+        if len(tops) > 1:
+            raise Refused('nested')
+        if folder:
+            continue
+        base = parts[-1]
+        if base in out:
+            raise Refused('duplicate-member')
+        if info.file_size > MEMBER_LIMIT:
+            raise Refused('too-large')
+        try:
+            body = z.read(info)
+        except Exception:
+            raise Refused('not-a-zip')
+        if len(body) > MEMBER_LIMIT:
+            raise Refused('too-large')
+        if b'\0' in body:
+            raise Refused('not-text')
+        try:
+            body.decode('utf-8')
+        except UnicodeDecodeError:
+            raise Refused('not-text')
+        out[base] = body
+    if tops and loose:
+        raise Refused('nested')
+    return out
+
+
+def sort_out(members, settings):
+    instructions, documents, table = {}, {}, None
+    for base, body in members.items():
+        if base == settings:
+            table = body
+        elif INSTRUCTION.match(base):
+            instructions[base] = body
+        elif base.endswith('.md') and not base.startswith('.'):
+            documents[base] = body
+        else:
+            raise Refused('unexpected-member')
+    if not instructions:
+        raise Refused('no-instructions')
+    if table is None:
+        raise Refused('no-settings')
+    if len(documents) != DOCUMENTS:
+        raise Refused('documents-not-four')
+    instructions[SETTINGS] = table
+    return instructions, documents
+
+
+def prints_text(label, digest, files, documents):
+    lines = [HEADER, DRAFT % label, 'zip %s\n' % digest]
+    lines += ['%s  %s\n' % (sha256(files[n]), n) for n in sorted(n for n in files if n != SETTINGS)]
+    lines.append('%s  %s\n' % (sha256(files[SETTINGS]), SETTINGS))
+    lines += ['document %s  %s\n' % (sha256(documents[n]), n) for n in sorted(documents)]
+    return ''.join(lines).encode('utf-8')
+
+
+def run(path, digest, label, settings):
+    check_args(digest, label, settings)
+    if git(TOP, 'rev-parse', '--git-dir') is None:
+        raise Refused('app-not-a-repository')
+    if on_main():
+        raise Refused('on-main')
+    data = read_zip(path, digest)
+    files, documents = sort_out(members_of(data), settings)
+    folder = os.path.join(TOP, INSTRUCTIONS)
+    for name in sorted(files):
+        write_atomic(INSTRUCTIONS + name, files[name])
+    write_atomic(INSTRUCTION_PRINTS, prints_text(label, digest, files, documents))
+    keep = set(files) | {os.path.basename(INSTRUCTION_PRINTS)}
+    for name in os.listdir(folder):
+        full = os.path.join(folder, name)
+        if name not in keep and os.path.isfile(full) and not os.path.islink(full):
+            os.unlink(full)
+    report('instructions: copied %d files, recorded %d documents' % (len(files), len(documents)))
+    return 0
+
+
+def main(argv):
+    if len(argv) != 8 or tuple(argv[0::2]) != KEYS:
+        report('instructions: refused usage')
+        return 1
+    try:
+        run(argv[1], argv[3], argv[5], argv[7])
+    except Refused as e:
+        report('instructions: refused ' + e.code)
+        return 1
+    report('instructions: review git status, then commit')
+    return 0
+
+
+if __name__ == '__main__':
+    try:
+        sys.exit(main(sys.argv[1:]))
+    except Exception as e:  # never print a message: it could quote a file
+        report('instructions: internal error ' + type(e).__name__)
+        sys.exit(2)
diff --git a/tool/checks/tests/mutations.py b/tool/checks/tests/mutations.py
--- a/tool/checks/tests/mutations.py
+++ b/tool/checks/tests/mutations.py
@@ -149,7 +149,7 @@ MUTATIONS = [
      ['test_g1_g2.G2.test_refused_documents_refused']),
     ('g0_kinds.py', ", STRINGS_EN, STRINGS_SV, PENDING", ", PENDING",
      ['test_g0.G0.test_generated_strings_pass']),
-    ('g4_invented.py', "\n            or path in GENERATED)", ")",
+    ('g4_invented.py', "\n            or path in GENERATED or", "\n            or",
      ['test_g4.G4.test_generated_words_pass']),
     # Branch 3, Task 5a (D38): an item-like line stops, never dropped.
     ('wordsgen.py', "        elif item_like(line):", "        elif False:",
@@ -220,7 +220,7 @@ MUTATIONS = [
     # curated-set, Task 1 (D147): the night paintings.
     ('g2_copies.py', "    refused += fingerprint_findings(src, PAINTINGS, PAINTING_PRINTS, 'painting')\n", "",
      ['test_g1_g2.G2.test_paintings_unlisted_changed_missing_or_unprinted_refuse']),
-    ('g0_kinds.py', "SCREEN_PRINTS,\n                   PAINTING_PRINTS)", "SCREEN_PRINTS)",
+    ('g0_kinds.py', "SCREEN_PRINTS,\n                   PAINTING_PRINTS, INSTR", "SCREEN_PRINTS,\n                   INSTR",
      ['test_g0.G0.test_painting_fingerprints_known_by_path_only']),
     # c17p-import (D109): the status that waits for its Swedish.
     ('wordsgen.py', "'composed, no stand-in',\n           'English written, Swedish to write')",
@@ -272,6 +272,107 @@ MUTATIONS = [
      ['test_wordsgen.Generator.test_an_owed_sentence_only_in_to_rewrite']),
     ('wordsgen.py', "        if owed and len(owed_of(en_parts)) != len(owed_of(sv_parts)):", "        if False:",
      ['test_wordsgen.Generator.test_an_owed_sentence_only_in_to_rewrite']),
+    ('g2_copies.py', "    refused += instruction_findings(src)\n", "",
+     ['test_g2_instructions.G2Instructions.test_unfingerprinted_file_refused']),
+    ('g2_copies.py', "append(Finding(path, 0, 'instruction-hash-mismatch'))", "append(None)",
+     ['test_g2_instructions.G2Instructions.test_changed_file_refused']),
+    ('g2_copies.py', "findings.append(Finding(path, 0, 'instruction-unlisted'))", "pass",
+     ['test_g2_instructions.G2Instructions.test_unlisted_file_refused']),
+    ('g2_copies.py', "findings.append(Finding(path, 0, 'instruction-missing'))", "pass",
+     ['test_g2_instructions.G2Instructions.test_listed_missing_refused']),
+    ('g2_copies.py', "findings.append(Finding(path, 0, 'placeholder-with-instructions'))", "pass",
+     ['test_g2_instructions.G2Instructions.test_placeholder_beside_instructions_refused']),
+    ('g2_copies.py', "elif src.read(path) != b'':", "elif False:",
+     ['test_g2_instructions.G2Instructions.test_placeholder_not_empty_refused']),
+    ('g2_copies.py', "not INSTRUCTION_STATUS.match(lines[1])", "False",
+     ['test_g2_instructions.G2Instructions.test_status_line_required']),
+    ('g2_copies.py', "not INSTRUCTION_ZIP.match(lines[2])", "False",
+     ['test_g2_instructions.G2Instructions.test_zip_line_required']),
+    ('g2_copies.py', "n, 'instructions-fingerprints-malformed'))\n            continue", "n, 'x'))[:0]\n            continue",
+     ['test_g2_instructions.G2Instructions.test_bad_line_refused']),
+    ('g2_copies.py', "'/' not in p[len(INSTRUCTIONS):]", "True",
+     ['test_g2_instructions.G2Instructions.test_lens_folder_is_not_this_row']),
+    ('g0_kinds.py', "PAINTING_PRINTS, INSTRUCTION_PRINTS)", "PAINTING_PRINTS)",
+     ['test_g0.G0.test_instruction_fingerprints_known_by_path_only']),
+    ('g4_invented.py', " or path.startswith(INSTRUCTIONS))", ")",
+     ['test_g4.G4.test_instructions_folder_exempt']),
+    ('g10_lenses.py', "(3|4|5|6|11)", "(3|4|5|6|7|11)",
+     ['test_g10.G10.test_section_seven_refused']),
+    ('g10_lenses.py', "[.\\s]')", "')",
+     ['test_g10.G10.test_other_headings_refused']),
+    ('g10_lenses.py', "findings.append(Finding(path, 0, 'lens-not-text'))", "pass",
+     ['test_g10.G10.test_not_text_refused']),
+    ('g10_lenses.py', "if not path.startswith(LENSES):", "if False:",
+     ['test_g10.G10.test_outside_the_folder_passes']),
+    ('guards.py', "g9_hosts, g10_lenses]", "g9_hosts]",
+     ['test_g10.G10.test_guards_runs_it']),
+    ('instructions_import.py', "    if on_main():", "    if False:",
+     ['test_instructions_import.Intake.test_on_main_refused']),
+    ('instructions_import.py', "if sha256(data) != digest:", "if False:",
+     ['test_instructions_import.Intake.test_hash_mismatch_refused']),
+    ('instructions_import.py', "if not HEX.match(digest):", "if False:",
+     ['test_instructions_import.Intake.test_bad_hash_refused']),
+    ('instructions_import.py', "raise Refused('symlink')", "pass",
+     ['test_instructions_import.Intake.test_symlink_refused']),
+    ('instructions_import.py', "if len(parts) > 2 or", "if False and",
+     ['test_instructions_import.Intake.test_nesting_refused']),
+    ('instructions_import.py', "if len(tops) > 1:", "if False:",
+     ['test_instructions_import.Intake.test_nesting_refused']),
+    ('instructions_import.py', "if tops and loose:", "if False:",
+     ['test_instructions_import.Intake.test_nesting_refused']),
+    ('instructions_import.py', "if base in out:", "if False:",
+     ['test_instructions_import.Intake.test_duplicate_refused']),
+    ('instructions_import.py', "MEMBER_LIMIT = 1024 * 1024", "MEMBER_LIMIT = 2048 * 1024",
+     ['test_instructions_import.Intake.test_too_large_refused']),
+    ('instructions_import.py', "if b'\\0' in body:", "if False:",
+     ['test_instructions_import.Intake.test_not_text_refused']),
+    ('instructions_import.py', "        except UnicodeDecodeError:\n            raise Refused('not-text')",
+     "        except UnicodeDecodeError:\n            pass",
+     ['test_instructions_import.Intake.test_not_text_refused']),
+    ('instructions_import.py', "elif INSTRUCTION.match(base):", "elif False:",
+     ['test_instructions_import.Intake.test_clean_intake_copies_and_records']),
+    ('instructions_import.py', "r'^[A-Z](-check)?", "r'^[A-Z]+(-check)?",
+     ['test_instructions_import.Intake.test_documents_not_four_refused']),
+    ('instructions_import.py', "if len(documents) != DOCUMENTS:", "if False:",
+     ['test_instructions_import.Intake.test_documents_not_four_refused']),
+    ('instructions_import.py', "if table is None:", "if False:",
+     ['test_instructions_import.Intake.test_no_settings_refused']),
+    ('instructions_import.py', "if not instructions:", "if False:",
+     ['test_instructions_import.Intake.test_no_instructions_refused']),
+    ('instructions_import.py', "raise Refused('unexpected-member')", "pass",
+     ['test_instructions_import.Intake.test_unexpected_members_refused']),
+    ('instructions_import.py', "if name not in keep and", "if False and",
+     ['test_instructions_import.Intake.test_the_folder_becomes_exactly_the_zip']),
+    ('instructions_import.py', "or '\\\\' in name or", "or",
+     ['test_instructions_import.Intake.test_member_paths_refused']),
+    ('instructions_import.py', "if any(p in ('', '.', '..') for p in parts):", "if False:",
+     ['test_instructions_import.Intake.test_member_paths_refused']),
+    ('instructions_import.py', "for n in sorted(documents)]", "for n in []]",
+     ['test_instructions_import.Intake.test_clean_intake_copies_and_records']),
+    ('instructions_import.py', "or label != label.strip()", "",
+     ['test_instructions_import.Intake.test_bad_label_refused']),
+    ('instructions_import.py', "if not SETTINGS_NAME.match(settings)", "if False",
+     ['test_instructions_import.Intake.test_bad_settings_name_refused']),
+    ('instructions_import.py', "if len(argv) != 8 or tuple(argv[0::2]) != KEYS:", "if False:",
+     ['test_instructions_import.Intake.test_usage_refused']),
+    ('instructions_import.py', "    write_atomic(INSTRUCTION_PRINTS,", "    (INSTRUCTION_PRINTS,",
+     ['test_instructions_import.Intake.test_clean_intake_copies_and_records']),
+    ('instructions_import.py', "if not os.path.isfile(path):", "if False:",
+     ['test_instructions_import.Intake.test_no_zip_refused']),
+    ('instructions_import.py', "        raise Refused('not-a-zip')\n    tops", "        return {}\n    tops",
+     ['test_instructions_import.Intake.test_not_a_zip_refused']),
+    ('instructions_import.py', "            loose = True", "            pass",
+     ['test_instructions_import.Intake.test_nesting_refused']),
+    ('instructions_import.py', "if parts[0] == FINDER_FOLDER or parts[-1] == FINDER_FILE:", "if False:",
+     ['test_instructions_import.Intake.test_finder_extras_skipped']),
+    ('instructions_import.py', "parts[0] == FINDER_FOLDER or ", "",
+     ['test_instructions_import.Intake.test_finder_extras_skipped']),
+    ('instructions_import.py', " or parts[-1] == FINDER_FILE:", ":",
+     ['test_instructions_import.Intake.test_finder_extras_skipped']),
+    ('instructions_import.py', "parts[0] == FINDER_FOLDER", "FINDER_FOLDER in parts",
+     ['test_instructions_import.Intake.test_finder_lookalikes_refused']),
+    ('instructions_import.py', "parts[-1] == FINDER_FILE", "parts[-1].endswith(FINDER_FILE)",
+     ['test_instructions_import.Intake.test_finder_lookalikes_refused']),
 ]
 
 
diff --git a/tool/checks/tests/test_g0.py b/tool/checks/tests/test_g0.py
--- a/tool/checks/tests/test_g0.py
+++ b/tool/checks/tests/test_g0.py
@@ -35,6 +35,12 @@ class G0(GuardTest):
         self.refused({'app/assets/paintings/notes.txt': 'x\n'}, 'unknown-kind')
         self.refused({'app/assets/paintings/01.jpg': b'no nul byte'}, 'unknown-kind')
 
+    # Head's message 35: the instructions' fingerprints, by exact path.
+    def test_instruction_fingerprints_known_by_path_only(self):
+        self.passed({'server/instructions/FINGERPRINTS.txt': 'x\n',
+                     'server/instructions/A.md': 'x\n'})
+        self.refused({'server/instructions/notes.txt': 'x\n'}, 'unknown-kind')
+
     def test_a_font_is_binary(self):
         self.passed({'app/assets/fonts/A-Regular.ttf': b'\x00\x01font'})
 
diff --git a/tool/checks/tests/test_g10.py b/tool/checks/tests/test_g10.py
new file mode 100644
--- /dev/null
+++ b/tool/checks/tests/test_g10.py
@@ -0,0 +1,47 @@
+# G10, the lens guard (head's messages 33 and 35; C155-I item 8): a lens
+# file the model is given holds sections 3, 4, 5, 6 and 11 only. Made-up
+# headings only, never a lens file's text.
+import os
+import shutil
+import subprocess
+import sys
+import unittest
+
+from helpers import CHECKS, GuardTest, make_tree
+import g10_lenses
+
+DIR = 'server/instructions/lenses/'
+
+
+class G10(GuardTest):
+    guard = g10_lenses
+
+    def test_the_five_sections_pass(self):
+        body = ''.join('## %s. Heading\n\ntext\n' % n for n in (3, 4, 5, 6, 11))
+        self.passed({DIR + 'a.md': body + '### 3.1 sub\n'})
+
+    def test_section_seven_refused(self):
+        self.refused({DIR + 'a.md': '## 3. Heading\n## 7. Heading\n'}, 'lens-section')
+
+    def test_other_headings_refused(self):
+        for line in ('## 1. Heading', '## 12. Heading', '## 33 Heading', '## Heading', '##  3. x'):
+            self.refused({DIR + 'a.md': line + '\n'}, 'lens-section')
+
+    def test_not_text_refused(self):
+        self.refused({DIR + 'a.md': b'\xff\xfe'}, 'lens-not-text')
+
+    def test_outside_the_folder_passes(self):
+        self.passed({'server/instructions/A.md': '## 7. Heading\n',
+                     'docs/plans/p.md': '## 7. Heading\n'})
+
+    def test_guards_runs_it(self):
+        root = make_tree({DIR + 'a.md': '## 7. Heading\n'})
+        self.addCleanup(shutil.rmtree, root)
+        r = subprocess.run([sys.executable, '-I', '-B', os.path.join(CHECKS, 'guards.py'),
+                            '--walk', root, '--only', 'G10'], capture_output=True, text=True)
+        self.assertEqual(r.returncode, 1, r.stdout)
+        self.assertIn('G10 ' + DIR + 'a.md:1 lens-section', r.stdout)
+
+
+if __name__ == '__main__':
+    unittest.main()
diff --git a/tool/checks/tests/test_g2_instructions.py b/tool/checks/tests/test_g2_instructions.py
new file mode 100644
--- /dev/null
+++ b/tool/checks/tests/test_g2_instructions.py
@@ -0,0 +1,90 @@
+# G2's row for the model's instructions (head's message 35): the folder
+# holds only the empty placeholder, or exactly what FINGERPRINTS.txt lists,
+# under a DRAFT or APPROVED line. Placeholder text only, never a prompt.
+import hashlib
+import unittest
+
+from helpers import GuardTest
+import g2_copies
+
+SOURCES = 'docs/source/SOURCES'
+DIR = 'server/instructions/'
+PRINTS = DIR + 'FINGERPRINTS.txt'
+HEAD = ('# The model\'s instructions, as the owner\'s intake copied them'
+        ' (tool/import_instructions.sh).\n')
+DRAFT = '# DRAFT: Draft 2 (not approved).' + ' Never edited by hand.\n'
+ZIP = 'zip ' + 'a' * 64 + '\n'
+
+
+def sha(data):
+    return hashlib.sha256(data.encode('utf-8')).hexdigest()
+
+
+def tree(files=None, status=DRAFT, extra=''):
+    files = {'A.md': 'placeholder A\n', 'settings.md': 'placeholder table\n'} if files is None else files
+    lines = ''.join('%s  %s\n' % (sha(b), n) for n, b in sorted(files.items()))
+    out = {SOURCES: '# empty\n', PRINTS: HEAD + status + ZIP + lines + extra
+           + 'document %s  Doc one.md\n' % ('b' * 64)}
+    out.update({DIR + n: b for n, b in files.items()})
+    return out
+
+
+class G2Instructions(GuardTest):
+    guard = g2_copies
+
+    def test_placeholder_alone_passes(self):
+        self.passed({SOURCES: '# empty\n', DIR + 'AWAITING-INSTRUCTIONS.md': ''})
+
+    def test_placeholder_not_empty_refused(self):
+        self.refused({SOURCES: '# empty\n', DIR + 'AWAITING-INSTRUCTIONS.md': 'x\n'},
+                     'placeholder-not-empty')
+
+    def test_unfingerprinted_file_refused(self):
+        self.refused({SOURCES: '# empty\n', DIR + 'A.md': 'placeholder A\n'},
+                     'instructions-unfingerprinted')
+
+    def test_listed_draft_passes(self):
+        self.passed(tree())
+
+    def test_approved_line_passes(self):
+        self.passed(tree(status='# APPROVED: C1-I (filed). Never edited by hand.\n'))
+
+    def test_status_line_required(self):
+        self.refused(tree(status='# something else\n'), 'instructions-fingerprints-malformed')
+
+    def test_zip_line_required(self):
+        t = tree()
+        t[PRINTS] = t[PRINTS].replace(ZIP, '')
+        self.refused(t, 'instructions-fingerprints-malformed')
+
+    def test_bad_line_refused(self):
+        self.refused(tree(extra='nonsense\n'), 'instructions-fingerprints-malformed')
+
+    def test_changed_file_refused(self):
+        t = tree()
+        t[DIR + 'A.md'] = 'changed\n'
+        self.refused(t, 'instruction-hash-mismatch')
+
+    def test_unlisted_file_refused(self):
+        t = tree()
+        t[DIR + 'B.md'] = 'placeholder B\n'
+        self.refused(t, 'instruction-unlisted')
+
+    def test_listed_missing_refused(self):
+        t = tree()
+        del t[DIR + 'A.md']
+        self.refused(t, 'instruction-missing')
+
+    def test_placeholder_beside_instructions_refused(self):
+        t = tree()
+        t[DIR + 'AWAITING-INSTRUCTIONS.md'] = ''
+        self.refused(t, 'placeholder-with-instructions')
+
+    def test_lens_folder_is_not_this_row(self):
+        t = tree()
+        t[DIR + 'lenses/a.md'] = '## 3. Account\n'
+        self.passed(t)
+
+
+if __name__ == '__main__':
+    unittest.main()
diff --git a/tool/checks/tests/test_g4.py b/tool/checks/tests/test_g4.py
--- a/tool/checks/tests/test_g4.py
+++ b/tool/checks/tests/test_g4.py
@@ -33,6 +33,11 @@ class G4(GuardTest):
         # D32 Q18: G1 proves these are the generator's output.
         self.passed({'app/ios/Flutter/words.g.xcconfig': 'WORDS_MIC_USAGE = %s\n' % sentence(15)})
 
+    # Head's message 35: the instructions folder, whatever its files' kind.
+    def test_instructions_folder_exempt(self):
+        self.passed({'server/instructions/settings.json': '{"a": "%s"}\n' % sentence(30)})
+        self.refused({'server/settings.json': '{"a": "%s"}\n' % sentence(12)}, 'long-literal')
+
     def test_hand_written_xcconfig_refused(self):
         self.refused({'app/ios/Flutter/founder.xcconfig': 'X = %s\n' % sentence(12)},
                      'long-literal')
diff --git a/tool/checks/tests/test_instructions_import.py b/tool/checks/tests/test_instructions_import.py
new file mode 100644
--- /dev/null
+++ b/tool/checks/tests/test_instructions_import.py
@@ -0,0 +1,282 @@
+# The intake of the model's instructions (head's message 35), end to end,
+# in a throwaway app repository in $TMPDIR holding a copy of tool/checks.
+# Every zip is built here from invented placeholder text: never a prompt,
+# never a night. Nothing real is read.
+import hashlib
+import io
+import os
+import shutil
+import subprocess
+import sys
+import tempfile
+import unittest
+import zipfile
+
+from helpers import CHECKS
+
+ENV = dict(os.environ, GIT_CONFIG_GLOBAL=os.devnull, GIT_CONFIG_NOSYSTEM='1',
+           GIT_AUTHOR_NAME='t', GIT_AUTHOR_EMAIL='t@x.example',
+           GIT_COMMITTER_NAME='t', GIT_COMMITTER_EMAIL='t@x.example')
+WRAPPER = os.path.join(os.path.dirname(CHECKS), 'import_instructions.sh')
+FOLDER = os.path.join('server', 'instructions')
+PLACEHOLDER = 'AWAITING-INSTRUCTIONS.md'
+SETTINGS = 'Settings table.md'
+LABEL = 'Model Work Draft 2'
+DOCS = ('Doc one.md', 'Doc two.md', 'Doc three.md', 'Doc four.md')
+
+
+def digest(data):
+    return hashlib.sha256(data).hexdigest()
+
+
+def body(name):
+    return ('placeholder ' + name + '\n').encode('utf-8')
+
+
+def members(top='draft-2/'):
+    out = {top + n: body(n) for n in ('A.md', 'A-check.md', 'B.md')}
+    out[top + SETTINGS] = body('settings')
+    out.update({top + d: body(d) for d in DOCS})
+    return out
+
+
+def make_zip(files, folder='draft-2/', links=()):
+    buf = io.BytesIO()
+    with zipfile.ZipFile(buf, 'w') as z:
+        if folder:
+            z.writestr(folder, b'')
+        for name, data in files.items():
+            z.writestr(name, data)
+        for name in links:
+            info = zipfile.ZipInfo(name)
+            info.external_attr = 0o120777 << 16
+            z.writestr(info, b'A.md')
+    return buf.getvalue()
+
+
+class Intake(unittest.TestCase):
+    def setUp(self):
+        self.tmp = tempfile.mkdtemp(prefix='intake-')
+        self.app = os.path.join(self.tmp, 'app')
+        subprocess.run(['git', 'init', '-q', '-b', 'work', self.app], check=True, env=ENV)
+        checks = os.path.join(self.app, 'tool', 'checks')
+        shutil.copytree(CHECKS, checks, ignore=shutil.ignore_patterns('__pycache__', 'tests'))
+        if os.path.exists(WRAPPER):  # not in the mutation checks' copy
+            shutil.copy2(WRAPPER, os.path.join(self.app, 'tool', 'import_instructions.sh'))
+        os.makedirs(os.path.join(self.app, FOLDER))
+        open(os.path.join(self.app, FOLDER, PLACEHOLDER), 'wb').close()
+        self.zip = os.path.join(self.tmp, 'draft.zip')
+
+    def tearDown(self):
+        shutil.rmtree(self.tmp)
+
+    def put_zip(self, data):
+        with open(self.zip, 'wb') as f:
+            f.write(data)
+        return digest(data)
+
+    def run_intake(self, *args):
+        script = os.path.join(self.app, 'tool', 'checks', 'instructions_import.py')
+        r = subprocess.run([sys.executable, '-I', '-B', script] + list(args),
+                           capture_output=True, env=ENV)
+        return r.returncode, r.stdout.decode()
+
+    def intake(self, sha, label=LABEL, settings=SETTINGS):
+        return self.run_intake('--zip', self.zip, '--sha', sha, '--label', label,
+                               '--settings', settings)
+
+    def folder(self):
+        return sorted(os.listdir(os.path.join(self.app, FOLDER)))
+
+    def read(self, name):
+        with open(os.path.join(self.app, FOLDER, name), 'rb') as f:
+            return f.read()
+
+    def refused(self, code, data=None, **kw):
+        sha = self.put_zip(make_zip(members()) if data is None else data)
+        rc, out = self.intake(kw.pop('sha', sha), **kw)
+        self.assertEqual(rc, 1, out)
+        self.assertEqual(out, 'instructions: refused ' + code + '\n')
+        self.assertEqual(self.folder(), [PLACEHOLDER])
+
+    def test_clean_intake_copies_and_records(self):
+        data = make_zip(members())
+        rc, out = self.intake(self.put_zip(data))
+        self.assertEqual(rc, 0, out)
+        self.assertEqual(out, 'instructions: copied 4 files, recorded 4 documents\n'
+                              'instructions: review git status, then commit\n')
+        self.assertEqual(self.folder(), ['A-check.md', 'A.md', 'B.md', 'FINGERPRINTS.txt',
+                                         'settings.md'])
+        self.assertEqual(self.read('A.md'), body('A.md'))
+        self.assertEqual(self.read('settings.md'), body('settings'))
+        lines = self.read('FINGERPRINTS.txt').decode('utf-8').split('\n')
+        self.assertTrue(lines[0].startswith('# The model'))
+        self.assertEqual(lines[1], '# DRAFT: ' + LABEL
+                         + ' (not approved; the approved filing replaces it). Never edited by hand.')
+        self.assertEqual(lines[2], 'zip ' + digest(data))
+        files = ['%s  %s' % (digest(body(n)), n) for n in ('A-check.md', 'A.md', 'B.md')]
+        files.append('%s  settings.md' % digest(body('settings')))
+        docs = ['document %s  %s' % (digest(body(d)), d) for d in sorted(DOCS)]
+        self.assertEqual(lines[3:], files + docs + [''])
+
+    def test_the_guards_accept_what_it_writes(self):
+        self.intake(self.put_zip(make_zip(members())))
+        sys.path.insert(0, CHECKS)
+        import guardlib
+        import g0_kinds
+        import g2_copies
+        src = guardlib.Source(self.app, 'walk')
+        self.assertEqual(g2_copies.instruction_findings(src), [])
+        self.assertEqual([f for f in g0_kinds.check(src)[0] if f.path.startswith('server/')], [])
+
+    def test_members_at_the_top_pass(self):
+        rc, out = self.intake(self.put_zip(make_zip(members(top=''), folder=None)))
+        self.assertEqual(rc, 0, out)
+        self.assertIn('FINGERPRINTS.txt', self.folder())
+
+    def test_wrapper_runs_it(self):
+        sha = self.put_zip(make_zip(members()))
+        r = subprocess.run(['sh', os.path.join(self.app, 'tool', 'import_instructions.sh'),
+                            self.zip, sha, LABEL, SETTINGS], capture_output=True, env=ENV)
+        self.assertEqual(r.returncode, 0, r.stdout)
+        self.assertNotIn(PLACEHOLDER, self.folder())
+
+    def test_the_folder_becomes_exactly_the_zip(self):
+        with open(os.path.join(self.app, FOLDER, 'C.md'), 'wb') as f:
+            f.write(b'old\n')
+        os.makedirs(os.path.join(self.app, FOLDER, 'lenses'))
+        self.intake(self.put_zip(make_zip(members())))
+        self.assertNotIn('C.md', self.folder())
+        self.assertNotIn(PLACEHOLDER, self.folder())
+        self.assertIn('lenses', self.folder())
+
+    def test_never_prints_a_member(self):
+        rc, out = self.intake(self.put_zip(make_zip(members())))
+        self.assertNotIn('placeholder', out)
+        self.assertNotIn('Doc one', out)
+
+    def test_on_main_refused(self):
+        subprocess.run(['git', '-C', self.app, 'checkout', '-q', '-b', 'main'], check=True, env=ENV)
+        self.refused('on-main')
+
+    def test_bad_hash_refused(self):
+        self.refused('bad-hash', sha='ABC')
+
+    def test_hash_mismatch_refused(self):
+        self.refused('hash-mismatch', sha='0' * 64)
+
+    def test_bad_label_refused(self):
+        self.refused('bad-label', label=' x')
+        self.refused('bad-label', label='a\nb')
+
+    def test_bad_settings_name_refused(self):
+        self.refused('bad-settings-name', settings='a/b.md')
+        self.refused('bad-settings-name', settings='table.csv')
+
+    def test_no_zip_refused(self):
+        rc, out = self.intake('0' * 64)
+        self.assertEqual((rc, out), (1, 'instructions: refused no-zip\n'))
+
+    def test_not_a_zip_refused(self):
+        self.refused('not-a-zip', b'not a zip at all')
+
+    def test_member_paths_refused(self):
+        for name in ('/abs.md', 'draft-2/../A.md', 'draft-2\\A.md', 'draft-2//A.md'):
+            files = members()
+            files[name] = b'x\n'
+            self.refused('bad-member-path', make_zip(files))
+
+    def test_symlink_refused(self):
+        self.refused('symlink', make_zip(members(), links=('draft-2/C.md',)))
+
+    def test_nesting_refused(self):
+        files = members()
+        files['draft-2/deeper/C.md'] = b'x\n'
+        self.refused('nested', make_zip(files))
+        self.refused('nested', make_zip(members(top='outer/draft-2/'), folder=None))
+        files = members()
+        files['other/C.md'] = b'x\n'
+        self.refused('nested', make_zip(files))
+        files = members()
+        files['C.md'] = b'x\n'
+        self.refused('nested', make_zip(files))
+
+    def test_finder_extras_skipped(self):
+        files = members()
+        files['__MACOSX/'] = b''
+        files['__MACOSX/draft-2/._A.md'] = b'\0\xff'
+        files['draft-2/.DS_Store'] = b'\0\xff'
+        files['.DS_Store'] = b'\0\xff'
+        rc, out = self.intake(self.put_zip(make_zip(files)))
+        self.assertEqual(rc, 0, out)
+        kept = {n: self.read(n) for n in self.folder()}
+        shutil.rmtree(os.path.join(self.app, FOLDER))
+        os.makedirs(os.path.join(self.app, FOLDER))
+        self.intake(self.put_zip(make_zip(members())))
+        plain = {n: self.read(n) for n in self.folder()}
+        self.assertEqual(sorted(kept), sorted(plain))
+        tail = lambda b: b.split(b'\n')[3:]  # noqa: E731
+        self.assertEqual(tail(kept.pop('FINGERPRINTS.txt')), tail(plain.pop('FINGERPRINTS.txt')))
+        self.assertEqual(kept, plain)
+
+    def test_finder_lookalikes_refused(self):
+        files = members()
+        files['draft-2/__MACOSX/A.md'] = b'x\n'
+        self.refused('nested', make_zip(files))
+        files = members()
+        files['__MACOSXY/A.md'] = b'x\n'
+        self.refused('nested', make_zip(files))
+        files = members()
+        files['draft-2/x.DS_Store'] = b'x\n'
+        self.refused('unexpected-member', make_zip(files))
+
+    def test_duplicate_refused(self):
+        buf = io.BytesIO()
+        with zipfile.ZipFile(buf, 'w') as z:
+            for name, data in members().items():
+                z.writestr(name, data)
+            z.writestr('draft-2/A.md', b'again\n')
+        self.refused('duplicate-member', buf.getvalue())
+
+    def test_not_text_refused(self):
+        for data in (b'a\0b\n', b'\xff\xfe\n'):
+            files = members()
+            files['draft-2/B.md'] = data
+            self.refused('not-text', make_zip(files))
+
+    def test_unexpected_members_refused(self):
+        for name in ('draft-2/notes.txt', 'draft-2/x.DS_Store', 'draft-2/a.md.docx', 'draft-2/A.txt'):
+            files = members()
+            files[name] = b'x\n'
+            self.refused('unexpected-member', make_zip(files))
+
+    def test_no_instructions_refused(self):
+        files = {k: v for k, v in members().items() if not k.endswith(('A.md', 'A-check.md', 'B.md'))}
+        self.refused('no-instructions', make_zip(files))
+
+    def test_documents_not_four_refused(self):
+        files = members()
+        del files['draft-2/Doc four.md']
+        self.refused('documents-not-four', make_zip(files))
+        files = members()
+        files['draft-2/Doc five.md'] = b'x\n'
+        self.refused('documents-not-four', make_zip(files))
+        files = members()
+        files['draft-2/AB.md'] = b'x\n'  # not a step letter: a document
+        self.refused('documents-not-four', make_zip(files))
+
+    def test_no_settings_refused(self):
+        self.refused('no-settings', settings='Other table.md')
+
+    def test_too_large_refused(self):
+        files = members()
+        files['draft-2/B.md'] = b'a' * (1024 * 1024 + 1)
+        self.refused('too-large', make_zip(files))
+
+    def test_usage_refused(self):
+        rc, out = self.run_intake('--zip', self.zip)
+        self.assertEqual((rc, out), (1, 'instructions: refused usage\n'))
+
+
+if __name__ == '__main__':
+    unittest.main()
diff --git a/tool/import_instructions.sh b/tool/import_instructions.sh
new file mode 100755
--- /dev/null
+++ b/tool/import_instructions.sh
@@ -0,0 +1,8 @@
+#!/bin/sh
+# The owner's intake of the model's instructions (head's message 35). Usage:
+#   tool/import_instructions.sh <zip> <sha256 of the zip> "<label>" "<settings table name>"
+# Only the owner runs it: Claude Code never reads the zip (R6; R7).
+set -eu
+top=$(cd "$(dirname "$0")/.." && pwd)
+[ $# -eq 4 ] || { echo "instructions: refused usage"; exit 1; }
+exec python3 -I -B "$top/tool/checks/instructions_import.py" --zip "$1" --sha "$2" --label "$3" --settings "$4"
~~~~

**Checks.**
- `python3 -I -B tool/checks/tests/run_tests.py`: `Ran 336 tests`, `OK` (289 before; 47 new; computed, since the proof copy has no `.git`). In a copy with no
  `.git`, `test_check_all` cannot set up: 334 run, 1 error, as before.
- Rows: `python3 -I -B tool/checks/tests/mutations.py g2_copies.py g0_kinds.py g4_invented.py g10_lenses.py
  guards.py instructions_import.py` prints `mutations: 67 run, all caught`.
- `python3 -I -B tool/checks/guards.py` prints `guards (tracked): all passed`, with `G10 lens sections: ok`.
- The hook prints `guards (staged): all passed`.

**Commit:**

```
Checks: the owner's intake of the model's instructions, G2's row for them, G10 the lens guard (head's message 35)

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
```

### Task 2 · Server: the steps by letter, the two setups, the models switched off, the draft mark (head's message 35 b, c; D164 item 3)

Changed: `server/src/models.ts`, `steps.ts` (new), `instructions.ts`, `handler.ts`, `safe-log.ts`; tests
`models.test.ts`, `steps.test.ts` (new), `instructions.test.ts`, `handler.test.ts`, `safe-log.test.ts`,
`dist.test.ts`; `tool/server_mutations.py` (S158, S160, S163, S202 follow the moved lines; S208 to S222 new).

In plain words:
- The one interface gains the mirror as its first step: `STEPS` is `mirror`, `opening`, `readings`, `checks`,
  `scenery`, `recurrence`. A call's log line names its step by its place in that list, so the readings' `modelUsage`
  now starts `2` and the painting's `4` (was `1` and `3`).
- **The steps by letter** (message 35 b): `steps.ts` holds `LETTERS`, one table from Draft 2's step letter to a step
  of the interface. It is empty until the intake (Task 12), so until then no step is given any instruction file (the
  folder holds none anyway). `instructionsFor(step, all)` gives a step only its own letter's file (`A.md`), and with
  `'check'` its check model's (`A-check.md`), in name order; `settings.md`, the fingerprints and any unmapped letter are
  never handed to a model. The readings now take `instructionsFor('readings', …)`, not the whole folder.
- **The two setups** (message 35 b): `SETUPS.A` and `SETUPS.B`, each naming every step's model; `ACTIVE = 'A'` names the
  one in force and `SETUP = SETUPS[ACTIVE]`. Both hold the stand-ins until Draft 2's settings table fills them at the
  intake (Task 12). `ModelChoice` keeps `model` and `reasoningCap` only: no column is added until the table says what
  its columns are (Part 4).
- **Switched off** (D164 item 3, one setting): `MODELS_LIVE = false`. While false, every call goes to its step's
  stand-in (`STAND_INS`), whatever the setup names; true only when the Bedrock caller exists (part three). A model with
  no caller fails its call (Task 3 makes the callers a partial table).
- **The draft mark** (message 35 c): `instructionsStatus(dir)` reads the intake's `FINGERPRINTS.txt` (Task 1): no file
  is `awaiting`; a second line starting `# APPROVED: ` is `approved`; anything else, a `# DRAFT:` line included, is
  `draft`, so only the approved filing's own mark reads as approved. The handler logs it once, the first time a cold
  start reads the instructions: `instructionsStatus 0|1|2`, a number only (R3).

**The block:**

~~~~diff
diff --git a/server/src/handler.ts b/server/src/handler.ts
--- a/server/src/handler.ts
+++ b/server/src/handler.ts
@@ -3,26 +3,39 @@
 // (door.ts), wired to Parameter Store, to Soniox, to the feedback bucket,
 // to the models through their one interface (models.ts): each step's model
 // from SETUP, its caller from [callers] (the stand-ins' until Claude's
-// come), handed the instructions read once from the folder beside the code;
+// come; all switched off until the models are live), handed the
+// instructions read once from the folder beside the code, each step only
+// its own letter's (steps.ts), the status logged once;
 // and to Black Forest Labs for the painting ([send], [clock]). What it
 // decides is in door.ts, feedback.ts, reading.ts, painting.ts and models.ts.
 import { makeDoor } from './door.ts';
 import { FEEDBACK_BUCKET_VARIABLE } from './feedback.ts';
 import { makeFeedbackStore, putToS3, type Put } from './feedback-store.ts';
-import { type Instruction, INSTRUCTIONS, readInstructions } from './instructions.ts';
+import {
+  type Instruction,
+  INSTRUCTIONS,
+  INSTRUCTIONS_STATUSES,
+  type InstructionsStatus,
+  instructionsStatus,
+  readInstructions,
+} from './instructions.ts';
 import { readParameter } from './parameters.ts';
 import {
   type Caller,
   callModel,
   type ModelName,
+  MODELS_LIVE,
   PROMPT_CACHING,
   SETUP,
+  type Step,
   standInCaller,
   standInSceneryCaller,
 } from './models.ts';
 import { type BflSend, type Clock, fetchSend, paint, paintNight, realClock } from './painting.ts';
 import { type Ask, readNight } from './reading.ts';
+import { safeLog } from './safe-log.ts';
 import { requestTemporaryKey } from './soniox.ts';
+import { LETTERS, instructionsFor } from './steps.ts';
 
 /** The door, wired: [env] names the feedback bucket, [put] sends to it. */
 export function wire(
@@ -33,14 +46,24 @@ export function wire(
   instructions: () => readonly Instruction[] = () => readInstructions(INSTRUCTIONS),
   send: BflSend = fetchSend,
   clock: Clock = realClock,
+  letters: Readonly<Partial<Record<string, Step>>> = LETTERS,
+  status: () => InstructionsStatus = () => instructionsStatus(INSTRUCTIONS),
 ) {
   let held: readonly Instruction[] | undefined;
-  const ask: Ask = (step, prompt) => callModel(step, prompt, { setup: SETUP, callers, caching: PROMPT_CACHING });
+  const all = (): readonly Instruction[] => {
+    if (held === undefined) {
+      held = instructions();
+      safeLog('instructionsStatus', [INSTRUCTIONS_STATUSES.indexOf(status())]);
+    }
+    return held;
+  };
+  const ask: Ask = (step, prompt) =>
+    callModel(step, prompt, { setup: SETUP, callers, caching: PROMPT_CACHING, live: MODELS_LIVE });
   return makeDoor({
     readParameter: read,
     temporaryKey: (projectKey) => requestTemporaryKey(projectKey),
     keepFeedback: makeFeedbackStore(env[FEEDBACK_BUCKET_VARIABLE] ?? '', put),
-    readNight: (request) => readNight((held ??= instructions()), request, ask),
+    readNight: (request) => readNight(instructionsFor('readings', all(), letters), request, ask),
     paintNight: (bflKey) => paintNight(ask, (scene) => paint(send, bflKey, clock, scene)),
     now: () => new Date(),
   });
diff --git a/server/src/instructions.ts b/server/src/instructions.ts
--- a/server/src/instructions.ts
+++ b/server/src/instructions.ts
@@ -3,7 +3,10 @@
 // the owner's import copies into server/instructions/, which the build
 // copies into the Lambda's code folder beside the compiled code. Until then
 // the folder holds only the placeholder, empty, which is not an instruction.
-import { readdirSync, readFileSync } from 'node:fs';
+// The intake (tool/import_instructions.sh, head's message 35) writes the
+// fingerprints beside them; its second line marks them a draft until the
+// approved filing replaces it.
+import { existsSync, readdirSync, readFileSync } from 'node:fs';
 
 /** The empty file that keeps the folder until the instructions come. */
 export const PLACEHOLDER = 'AWAITING-INSTRUCTIONS.md';
@@ -11,6 +14,21 @@ export const PLACEHOLDER = 'AWAITING-INSTRUCTIONS.md';
 /** The folder beside the compiled code (dist/src/instructions). */
 export const INSTRUCTIONS = new URL('instructions/', import.meta.url);
 
+/** The intake's record of what it copied, never an instruction. */
+export const FINGERPRINTS = 'FINGERPRINTS.txt';
+
+/** Where the instructions stand: none yet, a draft, or the approved filing. */
+export const INSTRUCTIONS_STATUSES = ['awaiting', 'draft', 'approved'] as const;
+export type InstructionsStatus = (typeof INSTRUCTIONS_STATUSES)[number];
+
+/** [dir]'s status: awaiting with no fingerprints; approved only when their second line says so. */
+export function instructionsStatus(dir: URL): InstructionsStatus {
+  const file = new URL(FINGERPRINTS, dir);
+  if (!existsSync(file)) return 'awaiting';
+  const second = readFileSync(file, 'utf8').split('\n')[1] ?? '';
+  return second.startsWith('# APPROVED: ') ? 'approved' : 'draft';
+}
+
 export interface Instruction {
   readonly name: string;
   readonly text: string;
diff --git a/server/src/models.ts b/server/src/models.ts
--- a/server/src/models.ts
+++ b/server/src/models.ts
@@ -5,11 +5,15 @@
 // cost are counted and logged as numbers only, never a word (R3). A prompt is
 // fixed text first (the instructions) and the dreamer's words last, so only
 // fixed text could ever be cached; prompt caching stays off until AWS's own
-// pages say it fits retention mode none (C3-T 2d).
+// pages say it fits retention mode none (C3-T 2d). Two setups, A and B,
+// each naming every step's model (head's message 35: Draft 2's settings
+// table, filled at the intake); one names the setup in force. The models
+// stay switched off (D164 item 3, one setting) until AWS grants access and
+// their caller exists: while off, every step calls its stand-in.
 import { safeLog } from './safe-log.ts';
 
-/** The steps that call a model. Only the readings' is built. */
-export const STEPS = ['opening', 'readings', 'checks', 'scenery', 'recurrence'] as const;
+/** The steps that call a model: the mirror, the opening, the readings, the checks, the scenery, recurrence. */
+export const STEPS = ['mirror', 'opening', 'readings', 'checks', 'scenery', 'recurrence'] as const;
 export type Step = (typeof STEPS)[number];
 
 /** The models with a caller: the stand-ins'. Claude's are added with their caller. */
@@ -24,15 +28,31 @@ export interface ModelChoice {
 
 export type Setup = Readonly<Record<Step, ModelChoice>>;
 
-/** The one setting: the model for each step. */
-export const SETUP: Setup = Object.freeze({
-  opening: { model: 'stand-in' },
-  readings: { model: 'stand-in' },
-  checks: { model: 'stand-in' },
-  scenery: { model: 'stand-in-scenery' },
-  recurrence: { model: 'stand-in' },
+/** Each step's stand-in: what every step calls while the models are off. */
+export const STAND_INS: Readonly<Record<Step, ModelName>> = Object.freeze({
+  mirror: 'stand-in',
+  opening: 'stand-in',
+  readings: 'stand-in',
+  checks: 'stand-in',
+  scenery: 'stand-in-scenery',
+  recurrence: 'stand-in',
 });
 
+const standIns = (): Setup =>
+  Object.freeze(Object.fromEntries(STEPS.map((step) => [step, Object.freeze({ model: STAND_INS[step] })])) as Setup);
+
+/** The two setups of Draft 2's settings table (head's message 35); the stand-ins until the intake fills them. */
+export const SETUPS: Readonly<Record<'A' | 'B', Setup>> = Object.freeze({ A: standIns(), B: standIns() });
+
+/** The setup in force. */
+export const ACTIVE: 'A' | 'B' = 'A';
+
+/** The one setting: the model for each step. */
+export const SETUP: Setup = SETUPS[ACTIVE];
+
+/** Off until AWS grants access and the models' caller exists (D164 item 3). */
+export const MODELS_LIVE = false;
+
 /** Off until AWS's pages confirm caching fits retention mode none. */
 export const PROMPT_CACHING = false;
 
@@ -86,11 +106,13 @@ export interface CallDeps {
   readonly setup: Setup;
   readonly callers: Readonly<Record<ModelName, Caller>>;
   readonly caching: boolean;
+  /** Whether the setup's models are called; else each step's stand-in. */
+  readonly live: boolean;
 }
 
 /** Asks [step]'s model; logs the call's counts and cost, numbers only. */
 export async function callModel(step: Step, prompt: Prompt, deps: CallDeps): Promise<{ text: string; call: Call }> {
-  const choice = deps.setup[step];
+  const choice: ModelChoice = deps.live ? deps.setup[step] : { model: STAND_INS[step] };
   const answer = await deps.callers[choice.model](choice, prompt, deps.caching);
   const { input, output, cacheRead, cacheWrite } = answer.usage;
   const cost = costOf(PRICES[choice.model], answer.usage);
diff --git a/server/src/safe-log.ts b/server/src/safe-log.ts
--- a/server/src/safe-log.ts
+++ b/server/src/safe-log.ts
@@ -32,6 +32,10 @@ export const LOG_EVENTS = [
   'paintingGiven',
   'paintingRefused',
   'paintingFailed',
+  // The instructions' status, once a cold start reads them (head's message
+  // 35 c): its place in INSTRUCTIONS_STATUSES (0 awaiting, 1 draft, 2
+  // approved).
+  'instructionsStatus',
 ] as const;
 export type LogEvent = (typeof LOG_EVENTS)[number];
 
diff --git a/server/src/steps.ts b/server/src/steps.ts
new file mode 100644
--- /dev/null
+++ b/server/src/steps.ts
@@ -0,0 +1,27 @@
+// The steps by letter (head's message 35 b): Draft 2 names each instruction
+// file by its step's letter (`A.md`), its check model's as the letter with
+// "-check" (`A-check.md`). One table maps each letter to a step of the one
+// interface (models.ts); it is empty until the intake (the plan's Task 12),
+// so until then no step is given any instruction.
+import type { Instruction } from './instructions.ts';
+import type { Step } from './models.ts';
+
+/** Each letter's step, filled at the intake from Draft 2's letters. */
+export const LETTERS: Readonly<Partial<Record<string, Step>>> = Object.freeze({});
+
+const NAME = /^([A-Z])(-check)?\.md$/;
+
+/** [step]'s files (or its check model's), from [all], in name order. */
+export function instructionsFor(
+  step: Step,
+  all: readonly Instruction[],
+  letters: Readonly<Partial<Record<string, Step>>> = LETTERS,
+  kind: 'step' | 'check' = 'step',
+): Instruction[] {
+  return all
+    .filter((i) => {
+      const m = NAME.exec(i.name);
+      return m !== null && letters[m[1] ?? ''] === step && (m[2] !== undefined) === (kind === 'check');
+    })
+    .sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
+}
diff --git a/server/test/dist.test.ts b/server/test/dist.test.ts
--- a/server/test/dist.test.ts
+++ b/server/test/dist.test.ts
@@ -28,6 +28,7 @@ test('the compiled files, the marker and the instructions, nothing else', () =>
     'reading.js',
     'safe-log.js',
     'soniox.js',
+    'steps.js',
   ]);
 });
 
diff --git a/server/test/handler.test.ts b/server/test/handler.test.ts
--- a/server/test/handler.test.ts
+++ b/server/test/handler.test.ts
@@ -103,9 +103,21 @@ test("a reading goes to its step's model with the folder's instructions", async
     seen.push([choice, prompt, cache]);
     return { text: JSON.stringify({ readings: [{ lens: 1, text: '[x]' }] }), usage: { input: 3, output: 2, cacheRead: 0, cacheWrite: 0 } };
   };
-  const door = wire({}, async () => {}, async () => KEY, { 'stand-in': caller, 'stand-in-scenery': standInSceneryCaller }, () => [
-    { name: 'a.md', text: 'b' },
-  ]);
+  const door = wire(
+    {},
+    async () => {},
+    async () => KEY,
+    { 'stand-in': caller, 'stand-in-scenery': standInSceneryCaller },
+    () => [
+      { name: 'O.md', text: 'not the readings' },
+      { name: 'R.md', text: 'b' },
+      { name: 'R-check.md', text: 'the check' },
+    ],
+    undefined,
+    undefined,
+    { O: 'opening', R: 'readings' },
+    () => 'draft',
+  );
   const reply = await door({
     rawPath: '/reading',
     headers: { authorization: `Bearer ${KEY}` },
@@ -119,7 +131,7 @@ test("a reading goes to its step's model with the folder's instructions", async
   });
   const night = JSON.stringify({ lang: 'en', dreams: ['A red door.'], kept: [] });
   assert.deepEqual(seen, [[{ model: 'stand-in' }, { fixed: ['b'], words: night }, false]]);
-  assert.deepEqual(lines, ['modelUsage 1 0 3 2 0 0 0', 'readingGiven 1']);
+  assert.deepEqual(lines, ['instructionsStatus 1', 'modelUsage 2 0 3 2 0 0 0', 'readingGiven 1']);
 });
 
 test('the handler reads with the stand-in, and the instructions once', async () => {
@@ -138,6 +150,7 @@ test('the handler reads with the stand-in, and the instructions once', async ()
   const first = await send();
   await send();
   assert.equal(reads, 1);
+  assert.equal(lines.filter((l) => l.startsWith('instructionsStatus')).join(), 'instructionsStatus 0');
   assert.deepEqual(JSON.parse(first.body ?? '').readings, STAND_IN_READINGS);
   assert.equal(JSON.parse(STAND_IN_TEXT).readings.length, 3);
 });
@@ -171,5 +184,5 @@ test("a painting: the scenery stand-in's scene, BFL's key, the tagged JPEG", asy
   assert.deepEqual(read, ['/souldreams/beta-key', BFL_KEY_PARAMETER]);
   assert.equal(posted[0]?.prompt, promptOf(STAND_IN_SCENERY));
   assert.deepEqual(posted.map((p) => p.key), ['invented-bfl-key', 'invented-bfl-key', undefined]);
-  assert.deepEqual(lines, ['modelUsage 3 1 0 0 0 0 0', 'paintingGiven 14000']);
+  assert.deepEqual(lines, ['modelUsage 4 1 0 0 0 0 0', 'paintingGiven 14000']);
 });
diff --git a/server/test/instructions.test.ts b/server/test/instructions.test.ts
--- a/server/test/instructions.test.ts
+++ b/server/test/instructions.test.ts
@@ -6,7 +6,7 @@ import { tmpdir } from 'node:os';
 import { join } from 'node:path';
 import { pathToFileURL } from 'node:url';
 import { test } from 'node:test';
-import { PLACEHOLDER, readInstructions } from '../src/instructions.ts';
+import { FINGERPRINTS, INSTRUCTIONS_STATUSES, PLACEHOLDER, instructionsStatus, readInstructions } from '../src/instructions.ts';
 
 const folder = (files: Record<string, string>): URL => {
   const dir = mkdtempSync(join(tmpdir(), 'instructions-'));
@@ -35,3 +35,30 @@ test('every .md file but the placeholder, in name order, unchanged', () => {
 test('no folder: an error, never an empty set of instructions', () => {
   assert.throws(() => readInstructions(new URL('gone/', folder({ 'a.md': 'x' }))));
 });
+
+// The draft mark (head's message 35 c): the intake's fingerprints say
+// whether the instructions are a draft or the approved filing.
+test('no fingerprints: the instructions are awaited', () => {
+  assert.deepEqual(INSTRUCTIONS_STATUSES, ['awaiting', 'draft', 'approved']);
+  assert.equal(FINGERPRINTS, 'FINGERPRINTS.txt');
+  assert.equal(instructionsStatus(new URL('../instructions/', import.meta.url)), 'awaiting');
+  assert.equal(instructionsStatus(folder({ 'A.md': 'x' })), 'awaiting');
+});
+
+test("the fingerprints' second line marks a draft or the approved", () => {
+  const head = '# The instructions.\n';
+  assert.equal(instructionsStatus(folder({ [FINGERPRINTS]: `${head}# DRAFT: Draft 2\nzip 0\n` })), 'draft');
+  assert.equal(instructionsStatus(folder({ [FINGERPRINTS]: `${head}# APPROVED: C1-I\n` })), 'approved');
+});
+
+test('anything else in the fingerprints reads as a draft', () => {
+  for (const text of ['', '# One line only\n', '# x\n#  APPROVED: y\n', '# x\nAPPROVED\n']) {
+    assert.equal(instructionsStatus(folder({ [FINGERPRINTS]: text })), 'draft', text);
+  }
+});
+
+test('the fingerprints file is never an instruction', () => {
+  assert.deepEqual(readInstructions(folder({ [FINGERPRINTS]: '# x\n# DRAFT: y\n', 'A.md': 'a' })), [
+    { name: 'A.md', text: 'a' },
+  ]);
+});
diff --git a/server/test/models.test.ts b/server/test/models.test.ts
--- a/server/test/models.test.ts
+++ b/server/test/models.test.ts
@@ -5,11 +5,15 @@
 import assert from 'node:assert/strict';
 import { afterEach, beforeEach, test } from 'node:test';
 import {
+  ACTIVE,
   type Caller,
   MODELS,
+  MODELS_LIVE,
   PRICES,
   PROMPT_CACHING,
   SETUP,
+  SETUPS,
+  STAND_INS,
   STAND_IN_SCENERY,
   STAND_IN_TEXT,
   STEPS,
@@ -35,7 +39,7 @@ afterEach(() => {
 const prompt = { fixed: ['instructions'], words: '{"dreams":["a"]}' };
 
 test('the steps, and one setting naming each step its model', () => {
-  assert.deepEqual(STEPS, ['opening', 'readings', 'checks', 'scenery', 'recurrence']);
+  assert.deepEqual(STEPS, ['mirror', 'opening', 'readings', 'checks', 'scenery', 'recurrence']);
   assert.deepEqual(MODELS, ['stand-in', 'stand-in-scenery']);
   assert.deepEqual(Object.keys(SETUP), [...STEPS]);
   for (const step of STEPS) {
@@ -44,6 +48,36 @@ test('the steps, and one setting naming each step its model', () => {
   assert.ok(Object.isFrozen(SETUP));
 });
 
+test('setups A and B; A in force; both stand-ins for now', () => {
+  assert.deepEqual(Object.keys(SETUPS), ['A', 'B']);
+  assert.equal(ACTIVE, 'A');
+  assert.equal(SETUP, SETUPS.A);
+  assert.deepEqual(SETUPS.B, SETUPS.A);
+  assert.ok(Object.isFrozen(SETUPS) && Object.isFrozen(SETUPS.B));
+});
+
+test('the models are switched off: every step has its stand-in', () => {
+  assert.equal(MODELS_LIVE, false);
+  assert.deepEqual(Object.keys(STAND_INS), [...STEPS]);
+  for (const step of STEPS) assert.equal(STAND_INS[step], step === 'scenery' ? 'stand-in-scenery' : 'stand-in');
+  assert.ok(Object.isFrozen(STAND_INS));
+});
+
+test("while off, a call goes to its step's stand-in", async () => {
+  const seen: string[] = [];
+  const named = (name: string): Caller => async () => {
+    seen.push(name);
+    return { text: 'x', usage: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 } };
+  };
+  const callers = { 'stand-in': named('stand-in'), 'stand-in-scenery': named('scenery') };
+  const setup = { ...SETUP, readings: { model: 'stand-in-scenery' as const } };
+  const off = await callModel('readings', prompt, { setup, callers, caching: false, live: false });
+  const on = await callModel('readings', prompt, { setup, callers, caching: false, live: true });
+  assert.deepEqual(seen, ['stand-in', 'scenery']);
+  assert.equal(off.call.model, 'stand-in');
+  assert.equal(on.call.model, 'stand-in-scenery');
+});
+
 test('prompt caching is off until confirmed', () => {
   assert.equal(PROMPT_CACHING, false);
 });
@@ -55,7 +89,7 @@ test("a call goes to its step's model, prompt and caching switch", async () => {
     return { text: 'x', usage: { input: 10, output: 2, cacheRead: 3, cacheWrite: 4 } };
   };
   const setup = { ...SETUP, readings: { model: 'stand-in' as const, reasoningCap: 64 } };
-  const answer = await callModel('readings', prompt, { setup, callers: { 'stand-in': caller, 'stand-in-scenery': standInSceneryCaller }, caching: false });
+  const answer = await callModel('readings', prompt, { setup, callers: { 'stand-in': caller, 'stand-in-scenery': standInSceneryCaller }, caching: false, live: true });
   assert.deepEqual(seen, [[{ model: 'stand-in', reasoningCap: 64 }, prompt, false]]);
   assert.deepEqual(answer, {
     text: 'x',
@@ -65,8 +99,8 @@ test("a call goes to its step's model, prompt and caching switch", async () => {
 
 test('each call logs its step, model, tokens and cost, numbers only', async () => {
   const caller: Caller = async () => ({ text: 'never logged', usage: { input: 7, output: 5, cacheRead: 1, cacheWrite: 2 } });
-  await callModel('scenery', prompt, { setup: SETUP, callers: { 'stand-in': standInCaller, 'stand-in-scenery': caller }, caching: false });
-  assert.deepEqual(lines, ['modelUsage 3 1 7 5 1 2 0']);
+  await callModel('scenery', prompt, { setup: SETUP, callers: { 'stand-in': standInCaller, 'stand-in-scenery': caller }, caching: false, live: false });
+  assert.deepEqual(lines, ['modelUsage 4 1 7 5 1 2 0']);
 });
 
 test('the cost: each count at its price, in millionths', () => {
@@ -81,7 +115,7 @@ test("a model failing: the call fails, nothing logged", async () => {
     throw new Error('invented failure text');
   };
   await assert.rejects(
-    callModel('readings', prompt, { setup: SETUP, callers: { 'stand-in': caller, 'stand-in-scenery': caller }, caching: false }),
+    callModel('readings', prompt, { setup: SETUP, callers: { 'stand-in': caller, 'stand-in-scenery': caller }, caching: false, live: false }),
   );
   assert.deepEqual(lines, []);
 });
diff --git a/server/test/safe-log.test.ts b/server/test/safe-log.test.ts
--- a/server/test/safe-log.test.ts
+++ b/server/test/safe-log.test.ts
@@ -34,6 +34,7 @@ test('the events are these', () => {
     'paintingGiven',
     'paintingRefused',
     'paintingFailed',
+    'instructionsStatus',
   ]);
 });
 
diff --git a/server/test/steps.test.ts b/server/test/steps.test.ts
new file mode 100644
--- /dev/null
+++ b/server/test/steps.test.ts
@@ -0,0 +1,40 @@
+// The steps by letter (head's message 35 b): each instruction file is named
+// by its step's letter, its check model's as the letter with "-check"; one
+// table maps a letter to a step of the one interface (models.ts).
+import assert from 'node:assert/strict';
+import { test } from 'node:test';
+import { STEPS } from '../src/models.ts';
+import { LETTERS, instructionsFor } from '../src/steps.ts';
+
+const all = [
+  { name: 'A-check.md', text: 'a check' },
+  { name: 'A.md', text: 'a' },
+  { name: 'B.md', text: 'b' },
+  { name: 'Z.md', text: 'z' },
+  { name: 'settings.md', text: 's' },
+  { name: 'AB.md', text: 'ab' },
+];
+const letters = { A: 'mirror', B: 'opening' } as const;
+
+test('a step gets its own letter file, nothing else', () => {
+  assert.deepEqual(instructionsFor('mirror', all, letters), [{ name: 'A.md', text: 'a' }]);
+  assert.deepEqual(instructionsFor('opening', all, letters), [{ name: 'B.md', text: 'b' }]);
+  assert.deepEqual(instructionsFor('readings', all, letters), []);
+});
+
+test("a step's check model gets the letter's check file", () => {
+  assert.deepEqual(instructionsFor('mirror', all, letters, 'check'), [{ name: 'A-check.md', text: 'a check' }]);
+  assert.deepEqual(instructionsFor('opening', all, letters, 'check'), []);
+});
+
+test('two letters on one step: both, in name order', () => {
+  const two = { A: 'readings', B: 'readings' } as const;
+  assert.deepEqual(instructionsFor('readings', all, two).map((i) => i.name), ['A.md', 'B.md']);
+});
+
+test('the table is empty until the intake, and names only steps', () => {
+  assert.deepEqual(LETTERS, {});
+  assert.ok(Object.isFrozen(LETTERS));
+  for (const step of Object.values(LETTERS)) assert.ok((STEPS as readonly string[]).includes(step as string));
+  assert.deepEqual(instructionsFor('readings', all), []);
+});
diff --git a/tool/server_mutations.py b/tool/server_mutations.py
--- a/tool/server_mutations.py
+++ b/tool/server_mutations.py
@@ -1,4 +1,4 @@
-# The server's mutation checks (D43 Q3; S17 to S30, D71; S31 to S85, D135, D138, D139, D141, D144; S86 to S109, D147; S110 to S138, D152; S139 to S161, head's message 33; S162 to S178, head's message 34; S179 and S180, the review, D91; S181 to S206, D162), run by hand from the repository
+# The server's mutation checks (D43 Q3; S17 to S30, D71; S31 to S85, D135, D138, D139, D141, D144; S86 to S109, D147; S110 to S138, D152; S139 to S161, head's message 33; S162 to S178, head's message 34; S179 and S180, the review, D91; S181 to S206, D162; S207, the review, D91; S208 to S222, head's message 35), run by hand from the repository
 # root: python3 -I -B tool/server_mutations.py
 # First the unbroken server, copied, must pass its type check and tests.
 # Then each row breaks one thing in a copy of server/ in the temporary
@@ -455,14 +455,14 @@ ROWS = [
     ('S157', 'src/door.ts', 'body: JSON.stringify({ readings: read.readings, usage: read.usage }),',
      'body: JSON.stringify({ readings: read.readings }),',
      'test', 'a reading: 200, the readings, the night as sent, its count'),
-    ('S158', 'src/handler.ts', '(held ??= instructions())',
-     '(held ?? instructions())',
+    ('S158', 'src/handler.ts', 'if (held === undefined) {',
+     'if (held !== null) {',
      'test', 'the handler reads with the stand-in, and the instructions once'),
     ('S159', 'src/door.ts', 'readings: read.readings, usage',
      'readings: read.readings.slice(1), usage',
      'test', 'a reading: 200, the readings, the night as sent, its count'),
-    ('S160', 'src/handler.ts', 'readNight((held ??= instructions()), request,',
-     'readNight((held ??= instructions()).slice(1), request,',
+    ('S160', 'src/handler.ts', "instructionsFor('readings', all(), letters)",
+     "instructionsFor('readings', all(), letters).concat(all().slice(0, 1))",
      'test', "a reading goes to its step's model with the folder's instructions"),
     ('S161', 'infra/dist.ts', "  cpSync(new URL('../instructions/', import.meta.url), new URL('instructions/', CODE), { recursive: true });\n",
      '',
@@ -471,8 +471,8 @@ ROWS = [
     ('S162', 'src/models.ts', '(choice, prompt, deps.caching)',
      '(choice, prompt, true)',
      'test', "a call goes to its step's model, prompt and caching switch"),
-    ('S163', 'src/models.ts', 'const choice = deps.setup[step];',
-     'const choice = deps.setup.opening;',
+    ('S163', 'src/models.ts', 'deps.live ? deps.setup[step]',
+     'deps.live ? deps.setup.opening',
      'test', "a call goes to its step's model, prompt and caching switch"),
     ('S164', 'src/models.ts', '[STEPS.indexOf(step), MODELS',
      '[0, MODELS',
@@ -576,7 +576,7 @@ ROWS = [
      'test', 'a painting: 200, the JPEG as base64, its cost, nothing sent'),
     ('S201', 'src/handler.ts', 'paint(send, bflKey, clock, scene)', 'paint(send, bflKey.slice(1), clock, scene)',
      'test', "a painting: the scenery stand-in's scene, BFL's key, the tagged JPEG"),
-    ('S202', 'src/models.ts', "scenery: { model: 'stand-in-scenery' },", "scenery: { model: 'stand-in' },",
+    ('S202', 'src/models.ts', "scenery: 'stand-in-scenery',", "scenery: 'stand-in',",
      'test', 'the steps, and one setting naming each step its model'),
     ('S203', 'src/models.ts', 'text: STAND_IN_SCENERY,', 'text: STAND_IN_TEXT,',
      'test', 'the scenery stand-in: one fixed scene, zero tokens, whatever asked'),
@@ -588,6 +588,38 @@ ROWS = [
      'test', 'the role: its log group, the three keys, putting feedback'),
     ('S207', 'src/painting.ts', "redirect: 'error'", "redirect: 'follow'",
      'test', 'a redirect is never followed, so the key stays put'),
+    # The steps by letter, the two setups, the models switched off, the draft mark (head's message 35; D164 item 3).
+    ('S208', 'src/models.ts', "['mirror', 'opening',", "['opening', 'mirror',",
+     'test', 'the steps, and one setting naming each step its model'),
+    ('S209', 'src/models.ts', "export const ACTIVE: 'A' | 'B' = 'A';", "export const ACTIVE: 'A' | 'B' = 'B';",
+     'test', 'setups A and B; A in force; both stand-ins for now'),
+    ('S210', 'src/models.ts', 'export const MODELS_LIVE = false;', 'export const MODELS_LIVE = true;',
+     'test', 'the models are switched off: every step has its stand-in'),
+    ('S211', 'src/models.ts', ': { model: STAND_INS[step] };', ': deps.setup[step];',
+     'test', "while off, a call goes to its step's stand-in"),
+    ('S212', 'src/instructions.ts', "split('\\n')[1]", "split('\\n')[0]",
+     'test', "the fingerprints' second line marks a draft or the approved"),
+    ('S213', 'src/instructions.ts', "if (!existsSync(file)) return 'awaiting';", "if (!existsSync(file)) return 'draft';",
+     'test', 'no fingerprints: the instructions are awaited'),
+    ('S214', 'src/instructions.ts', "? 'approved' : 'draft'", "? 'approved' : 'approved'",
+     'test', 'anything else in the fingerprints reads as a draft'),
+    ('S215', 'src/instructions.ts', "FINGERPRINTS = 'FINGERPRINTS.txt'", "FINGERPRINTS = 'FINGERPRINTS.md'",
+     'test', 'no fingerprints: the instructions are awaited'),
+    ('S216', 'src/steps.ts', 'const NAME = /^([A-Z])', 'const NAME = /([A-Z])',
+     'test', 'a step gets its own letter file, nothing else'),
+    ('S217', 'src/steps.ts', "=== (kind === 'check')", "=== (kind !== 'check')",
+     'test', "a step's check model gets the letter's check file"),
+    ('S218', 'src/steps.ts', '(a.name < b.name ? -1', '(a.name > b.name ? -1',
+     'test', 'two letters on one step: both, in name order'),
+    ('S219', 'src/steps.ts', 'Object.freeze({});', '{};',
+     'test', 'the table is empty until the intake, and names only steps'),
+    ('S220', 'src/handler.ts', 'INSTRUCTIONS_STATUSES.indexOf(status())]', 'INSTRUCTIONS_STATUSES.indexOf(status()) + 1]',
+     'test', "a reading goes to its step's model with the folder's instructions"),
+    ('S221', 'src/handler.ts', '() => instructionsStatus(INSTRUCTIONS),',
+     "() => (instructionsStatus(INSTRUCTIONS) === 'awaiting' ? 'draft' : 'approved'),",
+     'test', 'the handler reads with the stand-in, and the instructions once'),
+    ('S222', 'src/safe-log.ts', "  'instructionsStatus',\n] as const;", '] as const;',
+     'check', 'src/handler.ts'),
 ]
 
 
~~~~

Checks: `cd server && npm run check` clean; `npm test`: `ℹ tests 215`, `ℹ fail 0` (204 before). Rows S158, S160, S163,
S202 and S208 to S222, with every existing row on `models.ts`, `handler.ts`, `instructions.ts` and `safe-log.ts`
(S1 to S3), by importing `tool/server_mutations.py` and calling `run_row`: `38 run, 38 caught`.

Commit:

```
git add server/src server/test tool/server_mutations.py && git commit -m "$(cat <<'EOF'
Server: the steps by letter, setups A and B, the models switched off, the instructions' draft mark (head's message 35; D164 item 3)

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
EOF
)"
```

### Task 3 · Server: POST /mirror and POST /opening; the readings take the opening's turns (D164)

Changed: `server/src/turns.ts` (new), `opening.ts` (new), `door.ts`, `handler.ts`, `models.ts`, `reading.ts`,
`safe-log.ts`; tests `opening.test.ts` (new), `door.test.ts`, `handler.test.ts`, `models.test.ts`, `reading.test.ts`,
`safe-log.test.ts`, `dist.test.ts`; `tool/server_mutations.py` (S199 follows the door's paths; S223 to S276 new).

In plain words:
- **POST /mirror** with the beta key: the body is `{"lang", "dreams"}` and nothing else (dreams one or more, none
  blank; the readings' limit, 262,144 characters, else 413). The mirror step reads the dreams back; the answer must
  be as many dreams, none blank, or the request fails (502). 200 gives `{"dreams", "usage"}`. Logged:
  `mirrorGiven <count>`, `mirrorRefused <status>`, `mirrorFailed`.
- **The mirror's stand-in** (`stand-in-mirror`) hands each dream back word for word, adding and removing nothing
  (Part 4: a marked placeholder would be written into the night at "Looks right"). It counts no tokens.
- **POST /opening** with the beta key: `{"lang", "dreams", "turns", "kept"?}`. Each turn is `{"kind", "line",
  "image", "answer"}`: its kind (`stoodOut`, `question`, `stance`, `asking`, `bridge`), the composed line or null
  (null: the app shows the founder's stand-in, W1, W3, W4, W5), the bridge's image (W5's slot) and the dreamer's
  answer, never blank. A question always has its line; a bridge has its line or its image; only a bridge has an image.
  The turns must be in the opening's order (O12; main-path.md, The Opening), or 400.
- **The order is the server's code** (`turns.ts`, `follows`): what stood out first, or once more as the questions end;
  the questions one by one; stance; asking; the bridge, or straight to the readings. The opening step chooses only the
  next turn within that order; an answer out of order, or not a whole turn, fails the request (502). 200 gives
  `{"next": {"kind", "line", "image"}, "usage"}`, `kind` being a turn's or `readings`. Logged: `openingGiven <turns
  answered> <the next kind's place>`, `openingRefused <status>`, `openingFailed`.
- **The opening's stand-in** (`stand-in-opening`) reads only the turns' kinds, never a word: what stood out (no line),
  `[STAND-IN · question 1]`, `[STAND-IN · question 2]`, stance and asking (no line), the bridge with the image
  `[STAND-IN · image]` (no line), then the readings. Its whole walk is proved to follow the order.
- **POST /reading** also takes `"turns"`, in the same shape and order, passed in the prompt's words, last; the
  readings' stand-in ignores them. A request without it reads as before.
- Every step's model through the one interface, each with only its own letter's instructions (Task 2); the callers'
  table is now partial: a model with no caller fails its call, nothing logged. Nothing is kept on the server.

**The block:**

~~~~diff
diff --git a/server/src/door.ts b/server/src/door.ts
--- a/server/src/door.ts
+++ b/server/src/door.ts
@@ -4,17 +4,21 @@
 // short-lived Soniox key; POST /feedback with it keeps one feedback
 // (feedback.ts); POST /reading with it reads one night (reading.ts); POST
 // /painting with it paints one night's picture from nothing of the night
-// (painting.ts, D162); anything else gets nothing. It reads the method, the
-// path and one header, and the body only for feedback, a reading and a
-// painting, after the key: never the caller's network address or any other
+// (painting.ts, D162); POST /mirror reads a night's dreams back and POST
+// /opening asks its next turn (opening.ts, D164); anything else gets
+// nothing. It reads the method, the path and one header, and the body only
+// for feedback, a reading, a painting, a mirror and an opening, after the
+// key: never the caller's network address or any other
 // header. It logs codes and numbers only (R3, R4).
 import { isBetaKeyShape, sameKey } from './beta-key.ts';
 import { parseFeedback, utcDay } from './feedback.ts';
+import { type Mirrored, type MirrorRequest, type Opened, type OpeningRequest, parseMirror, parseOpening } from './opening.ts';
 import { PaintingFailure, paintingRefused, type Painted } from './painting.ts';
 import { BETA_KEY_PARAMETER, BFL_KEY_PARAMETER, SONIOX_KEY_PARAMETER } from './parameter-names.ts';
 import { parseReading, type Read, type ReadingRequest } from './reading.ts';
 import { safeLog } from './safe-log.ts';
 import { SonioxFailure, type TemporaryKey } from './soniox.ts';
+import { NEXT_KINDS } from './turns.ts';
 
 export interface DoorEvent {
   readonly rawPath?: string;
@@ -42,11 +46,15 @@ export interface DoorDeps {
   readonly readNight: (request: ReadingRequest) => Promise<Read>;
   /** One night's painting, with BFL's key (D162). */
   readonly paintNight: (bflKey: string) => Promise<Painted>;
+  /** One night's dreams read back, and the call (D164). */
+  readonly mirrorNight: (request: MirrorRequest) => Promise<Mirrored>;
+  /** One night's next turn in the opening, and the call (D164). */
+  readonly openNight: (request: OpeningRequest) => Promise<Opened>;
   readonly now: () => Date;
 }
 
 const BEARER = 'Bearer ';
-const PATHS = new Set(['/', '/feedback', '/reading', '/painting']);
+const PATHS = new Set(['/', '/feedback', '/reading', '/painting', '/mirror', '/opening']);
 
 export function makeDoor(deps: DoorDeps): (event: DoorEvent) => Promise<Reply> {
   return async (event) => {
@@ -70,6 +78,8 @@ async function answer(event: DoorEvent, deps: DoorDeps): Promise<Reply> {
   if (refused !== undefined) return refused;
   if (path === '/') return issueKey(deps);
   if (path === '/feedback') return takeFeedback(event, deps);
+  if (path === '/mirror') return giveMirror(event, deps);
+  if (path === '/opening') return giveOpening(event, deps);
   return path === '/reading' ? giveReading(event, deps) : givePainting(event, deps);
 }
 
@@ -196,3 +206,49 @@ async function givePainting(event: DoorEvent, deps: DoorDeps): Promise<Reply> {
     isBase64Encoded: true,
   };
 }
+
+// One night's dreams read back (D164): 200 with the dreams and the call;
+// the count alone logged, never a word (R3).
+async function giveMirror(event: DoorEvent, deps: DoorDeps): Promise<Reply> {
+  const parsed = parseMirror(bodyOf(event));
+  if ('refused' in parsed) {
+    safeLog('mirrorRefused', [parsed.refused]);
+    return { statusCode: parsed.refused };
+  }
+  let mirrored: Mirrored;
+  try {
+    mirrored = await deps.mirrorNight(parsed.request);
+  } catch {
+    safeLog('mirrorFailed');
+    return { statusCode: 502 };
+  }
+  safeLog('mirrorGiven', [mirrored.dreams.length]);
+  return {
+    statusCode: 200,
+    headers: { 'content-type': 'application/json' },
+    body: JSON.stringify({ dreams: mirrored.dreams, usage: mirrored.usage }),
+  };
+}
+
+// One night's next turn in the opening (D164): 200 with the turn and the
+// call; two numbers logged, never a word (R3).
+async function giveOpening(event: DoorEvent, deps: DoorDeps): Promise<Reply> {
+  const parsed = parseOpening(bodyOf(event));
+  if ('refused' in parsed) {
+    safeLog('openingRefused', [parsed.refused]);
+    return { statusCode: parsed.refused };
+  }
+  let opened: Opened;
+  try {
+    opened = await deps.openNight(parsed.request);
+  } catch {
+    safeLog('openingFailed');
+    return { statusCode: 502 };
+  }
+  safeLog('openingGiven', [parsed.request.turns.length, NEXT_KINDS.indexOf(opened.next.kind)]);
+  return {
+    statusCode: 200,
+    headers: { 'content-type': 'application/json' },
+    body: JSON.stringify({ next: opened.next, usage: opened.usage }),
+  };
+}
diff --git a/server/src/handler.ts b/server/src/handler.ts
--- a/server/src/handler.ts
+++ b/server/src/handler.ts
@@ -7,7 +7,8 @@
 // instructions read once from the folder beside the code, each step only
 // its own letter's (steps.ts), the status logged once;
 // and to Black Forest Labs for the painting ([send], [clock]). What it
-// decides is in door.ts, feedback.ts, reading.ts, painting.ts and models.ts.
+// decides is in door.ts, feedback.ts, reading.ts, painting.ts, opening.ts,
+// turns.ts and models.ts.
 import { makeDoor } from './door.ts';
 import { FEEDBACK_BUCKET_VARIABLE } from './feedback.ts';
 import { makeFeedbackStore, putToS3, type Put } from './feedback-store.ts';
@@ -31,6 +32,7 @@ import {
   standInCaller,
   standInSceneryCaller,
 } from './models.ts';
+import { mirrorNight, openNight, standInMirrorCaller, standInOpeningCaller } from './opening.ts';
 import { type BflSend, type Clock, fetchSend, paint, paintNight, realClock } from './painting.ts';
 import { type Ask, readNight } from './reading.ts';
 import { safeLog } from './safe-log.ts';
@@ -42,7 +44,12 @@ export function wire(
   env: Readonly<Record<string, string | undefined>>,
   put: Put,
   read: (name: string) => Promise<string>,
-  callers: Readonly<Record<ModelName, Caller>> = { 'stand-in': standInCaller, 'stand-in-scenery': standInSceneryCaller },
+  callers: Readonly<Partial<Record<ModelName, Caller>>> = {
+    'stand-in': standInCaller,
+    'stand-in-scenery': standInSceneryCaller,
+    'stand-in-mirror': standInMirrorCaller,
+    'stand-in-opening': standInOpeningCaller,
+  },
   instructions: () => readonly Instruction[] = () => readInstructions(INSTRUCTIONS),
   send: BflSend = fetchSend,
   clock: Clock = realClock,
@@ -65,6 +72,8 @@ export function wire(
     keepFeedback: makeFeedbackStore(env[FEEDBACK_BUCKET_VARIABLE] ?? '', put),
     readNight: (request) => readNight(instructionsFor('readings', all(), letters), request, ask),
     paintNight: (bflKey) => paintNight(ask, (scene) => paint(send, bflKey, clock, scene)),
+    mirrorNight: (request) => mirrorNight(instructionsFor('mirror', all(), letters), request, ask),
+    openNight: (request) => openNight(instructionsFor('opening', all(), letters), request, ask),
     now: () => new Date(),
   });
 }
diff --git a/server/src/models.ts b/server/src/models.ts
--- a/server/src/models.ts
+++ b/server/src/models.ts
@@ -17,7 +17,7 @@ export const STEPS = ['mirror', 'opening', 'readings', 'checks', 'scenery', 'rec
 export type Step = (typeof STEPS)[number];
 
 /** The models with a caller: the stand-ins'. Claude's are added with their caller. */
-export const MODELS = ['stand-in', 'stand-in-scenery'] as const;
+export const MODELS = ['stand-in', 'stand-in-scenery', 'stand-in-mirror', 'stand-in-opening'] as const;
 export type ModelName = (typeof MODELS)[number];
 
 /** A step's model, with its reasoning capped in tokens where it has one. */
@@ -30,8 +30,8 @@ export type Setup = Readonly<Record<Step, ModelChoice>>;
 
 /** Each step's stand-in: what every step calls while the models are off. */
 export const STAND_INS: Readonly<Record<Step, ModelName>> = Object.freeze({
-  mirror: 'stand-in',
-  opening: 'stand-in',
+  mirror: 'stand-in-mirror',
+  opening: 'stand-in-opening',
   readings: 'stand-in',
   checks: 'stand-in',
   scenery: 'stand-in-scenery',
@@ -84,6 +84,8 @@ export type Price = Usage;
 export const PRICES: Readonly<Record<ModelName, Price>> = Object.freeze({
   'stand-in': { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
   'stand-in-scenery': { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
+  'stand-in-mirror': { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
+  'stand-in-opening': { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
 });
 
 /** One call's counts and cost (millionths of a dollar), as the phone keeps them. */
@@ -104,7 +106,8 @@ export function costOf(price: Price, usage: Usage): number {
 
 export interface CallDeps {
   readonly setup: Setup;
-  readonly callers: Readonly<Record<ModelName, Caller>>;
+  /** Each model's caller; a model with none fails its call. */
+  readonly callers: Readonly<Partial<Record<ModelName, Caller>>>;
   readonly caching: boolean;
   /** Whether the setup's models are called; else each step's stand-in. */
   readonly live: boolean;
@@ -113,7 +116,9 @@ export interface CallDeps {
 /** Asks [step]'s model; logs the call's counts and cost, numbers only. */
 export async function callModel(step: Step, prompt: Prompt, deps: CallDeps): Promise<{ text: string; call: Call }> {
   const choice: ModelChoice = deps.live ? deps.setup[step] : { model: STAND_INS[step] };
-  const answer = await deps.callers[choice.model](choice, prompt, deps.caching);
+  const caller = deps.callers[choice.model];
+  if (caller === undefined) throw new Error('no-caller');
+  const answer = await caller(choice, prompt, deps.caching);
   const { input, output, cacheRead, cacheWrite } = answer.usage;
   const cost = costOf(PRICES[choice.model], answer.usage);
   safeLog('modelUsage', [STEPS.indexOf(step), MODELS.indexOf(choice.model), input, output, cacheRead, cacheWrite, cost]);
diff --git a/server/src/opening.ts b/server/src/opening.ts
new file mode 100644
--- /dev/null
+++ b/server/src/opening.ts
@@ -0,0 +1,175 @@
+// The mirror and the opening (main-path.md, The Mirror and The Opening;
+// D164): what a request may hold, the model behind each, and their
+// stand-ins. The mirror reads the dreams back (the mirror step); the
+// opening asks one turn at a time (the opening step), in the order its
+// code keeps (turns.ts): the model chooses only what it is asked, and an
+// answer out of order fails. A request holds the night's language, its
+// dreams in the dreamer's words, the opening's turns and, only while Life
+// Context is on, the sentences it keeps (D134): never an id, a date or
+// anything of the phone (R4). Nothing here logs or keeps anything (R3).
+import type { Instruction } from './instructions.ts';
+import type { Call, Caller, Prompt } from './models.ts';
+import { type Ask, type Lang, READING_BODY_LIMIT } from './reading.ts';
+import { type Kind, type Next, NEXT_KINDS, type Turn, follows, shaped, turnsOf } from './turns.ts';
+
+export { NEXT_KINDS, follows };
+
+/** A body longer than this is refused before it is read: the readings' limit. */
+export const MIRROR_LIMIT = READING_BODY_LIMIT;
+
+export interface MirrorRequest {
+  readonly lang: Lang;
+  readonly dreams: readonly string[];
+}
+
+export interface OpeningRequest extends MirrorRequest {
+  readonly turns: readonly Turn[];
+  /** Empty while Life Context is off: nothing kept was sent. */
+  readonly kept: readonly string[];
+}
+
+type Parsed<T> = { readonly request: T } | { readonly refused: 400 | 413 };
+
+const strings = (x: unknown): x is string[] => Array.isArray(x) && x.every((s) => typeof s === 'string');
+const dreamsOf = (x: unknown): x is string[] => strings(x) && x.length > 0 && x.every((d) => d.trim() !== '');
+
+// The body as a JSON object of only [keys] with a language and dreams; or the status.
+function objectOf(body: string, keys: readonly string[]): Record<string, unknown> | 400 | 413 {
+  if (body.length > MIRROR_LIMIT) return 413;
+  let parsed: unknown;
+  try {
+    parsed = JSON.parse(body);
+  } catch {
+    return 400;
+  }
+  if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) return 400;
+  const json = parsed as Record<string, unknown>;
+  if (!Object.keys(json).every((k) => keys.includes(k))) return 400;
+  if ((json['lang'] !== 'en' && json['lang'] !== 'sv') || !dreamsOf(json['dreams'])) return 400;
+  return json;
+}
+
+/** One night's mirror request, as sent; or the status that refuses it. */
+export function parseMirror(body: string): Parsed<MirrorRequest> {
+  const json = objectOf(body, ['lang', 'dreams']);
+  if (typeof json === 'number') return { refused: json };
+  return { request: { lang: json['lang'] as Lang, dreams: json['dreams'] as string[] } };
+}
+
+/** One night's opening request, as sent; or the status that refuses it. */
+export function parseOpening(body: string): Parsed<OpeningRequest> {
+  const json = objectOf(body, ['lang', 'dreams', 'turns', 'kept']);
+  if (typeof json === 'number') return { refused: json };
+  const turns = turnsOf(json['turns']);
+  const { kept = [] } = json;
+  if (turns === null || !strings(kept)) return { refused: 400 };
+  return { request: { lang: json['lang'] as Lang, dreams: json['dreams'] as string[], turns, kept } };
+}
+
+/** The prompt: the step's instructions first, in their order; the night last. */
+export function promptOf(instructions: readonly Instruction[], request: MirrorRequest): Prompt {
+  return { fixed: instructions.map((i) => i.text), words: JSON.stringify(request) };
+}
+
+const answerOf = (text: string, key: string): unknown => {
+  let parsed: unknown;
+  try {
+    parsed = JSON.parse(text);
+  } catch {
+    return undefined;
+  }
+  if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) return undefined;
+  const json = parsed as Record<string, unknown>;
+  return Object.keys(json).join() === key ? json[key] : undefined;
+};
+
+/** The model's text as [count] dreams read back, none blank; or null. */
+export function parseMirrored(text: string, count: number): string[] | null {
+  const dreams = answerOf(text, 'dreams');
+  return dreamsOf(dreams) && dreams.length === count ? dreams : null;
+}
+
+const NEXT_KEYS = ['image', 'kind', 'line'].join();
+
+/** The model's text as the next turn, whole; or null. */
+export function parseNext(text: string): Next | null {
+  const next = answerOf(text, 'next');
+  if (typeof next !== 'object' || next === null || Object.keys(next).sort().join() !== NEXT_KEYS) return null;
+  const { kind, line, image } = next as Record<string, unknown>;
+  if (!(NEXT_KINDS as readonly unknown[]).includes(kind) || !shaped(kind as Kind, line, image)) return null;
+  return { kind: kind as Next['kind'], line: line as string | null, image: image as string | null };
+}
+
+/** A night's dreams read back, and the call that made them. */
+export interface Mirrored {
+  readonly dreams: readonly string[];
+  readonly usage: readonly Call[];
+}
+
+/** Mirrors one night: the mirror step, through [ask]; an answer not of the night fails. */
+export async function mirrorNight(instructions: readonly Instruction[], request: MirrorRequest, ask: Ask): Promise<Mirrored> {
+  const { text, call } = await ask('mirror', promptOf(instructions, request));
+  const dreams = parseMirrored(text, request.dreams.length);
+  if (dreams === null) throw new Error('mirror-unreadable');
+  return { dreams, usage: [call] };
+}
+
+/** The opening's next turn, and the call that chose it. */
+export interface Opened {
+  readonly next: Next;
+  readonly usage: readonly Call[];
+}
+
+/** Asks one night's next turn: the opening step, through [ask]; out of order or unreadable fails. */
+export async function openNight(instructions: readonly Instruction[], request: OpeningRequest, ask: Ask): Promise<Opened> {
+  const { text, call } = await ask('opening', promptOf(instructions, request));
+  const next = parseNext(text);
+  if (next === null || !follows(request.turns, next)) throw new Error('opening-unreadable');
+  return { next, usage: [call] };
+}
+
+const ZERO = Object.freeze({ input: 0, output: 0, cacheRead: 0, cacheWrite: 0 });
+
+/** The bridge's image while the stand-in asks: W5's slot, marked. */
+export const STAND_IN_IMAGE = '[STAND-IN · image]';
+
+/**
+ * The opening's stand-in (head's message 33): from the turns' kinds alone,
+ * never a word, the next turn: what stood out and the framing lines with
+ * no line (the founder's stand-ins show), two placeholder questions,
+ * marked, then the bridge with a placeholder image, then the readings.
+ */
+export function standInNext(kinds: readonly Kind[]): Next {
+  const last = kinds.at(-1);
+  const asked = kinds.filter((k) => k === 'question').length;
+  if (last === undefined) return { kind: 'stoodOut', line: null, image: null };
+  if ((last === 'stoodOut' || last === 'question') && asked < 2) {
+    return { kind: 'question', line: `[STAND-IN · question ${asked + 1}]`, image: null };
+  }
+  if (last === 'stoodOut' || last === 'question') return { kind: 'stance', line: null, image: null };
+  if (last === 'stance') return { kind: 'asking', line: null, image: null };
+  if (last === 'asking') return { kind: 'bridge', line: null, image: STAND_IN_IMAGE };
+  return { kind: 'readings', line: null, image: null };
+}
+
+// The request in a prompt's words, as JSON; the stand-ins' only reading of it.
+function wordsOf(prompt: Prompt): Record<string, unknown> {
+  const json: unknown = JSON.parse(prompt.words);
+  if (typeof json !== 'object' || json === null) throw new Error('stand-in-unreadable');
+  return json as Record<string, unknown>;
+}
+
+/** The mirror's stand-in: each dream handed back word for word, nothing added or removed. */
+export const standInMirrorCaller: Caller = async (_choice, prompt) => {
+  const dreams = wordsOf(prompt)['dreams'];
+  if (!strings(dreams)) throw new Error('stand-in-unreadable');
+  return { text: JSON.stringify({ dreams }), usage: ZERO };
+};
+
+/** The opening's stand-in: [standInNext] from the turns' kinds alone. */
+export const standInOpeningCaller: Caller = async (_choice, prompt) => {
+  const turns = wordsOf(prompt)['turns'];
+  if (!Array.isArray(turns)) throw new Error('stand-in-unreadable');
+  const kinds = turns.map((t: unknown) => (t as { kind: Kind }).kind);
+  return { text: JSON.stringify({ next: standInNext(kinds) }), usage: ZERO };
+};
diff --git a/server/src/reading.ts b/server/src/reading.ts
--- a/server/src/reading.ts
+++ b/server/src/reading.ts
@@ -1,10 +1,12 @@
 // The readings (head's message 33; C3-T 2e): what a request may hold, and
 // the model behind them. A request holds the night's language, its dreams
 // in the dreamer's words and, only while Life Context is on, the sentences
-// it keeps (D134): never an id, a date or anything of the phone (R4).
+// it keeps (D134), and the opening's turns when it ran (D164): never an
+// id, a date or anything of the phone (R4).
 // Nothing here logs or keeps anything (R3).
 import type { Instruction } from './instructions.ts';
 import { type Call, type Prompt, STAND_IN_READINGS as MODEL_STAND_IN, type Step } from './models.ts';
+import { type Turn, turnsOf } from './turns.ts';
 
 /** A body longer than this is refused before it is read. */
 export const READING_BODY_LIMIT = 262144;
@@ -16,6 +18,8 @@ export interface ReadingRequest {
   readonly dreams: readonly string[];
   /** Empty while Life Context is off: nothing kept was sent. */
   readonly kept: readonly string[];
+  /** The opening's turns, answered and in order, when it ran. */
+  readonly turns?: readonly Turn[];
 }
 
 /** One reading: its tradition, as its place among the lens labels (W13), and its words. */
@@ -26,7 +30,7 @@ export interface Reading {
 
 export type ParsedReading = { readonly request: ReadingRequest } | { readonly refused: 400 | 413 };
 
-const KEYS = new Set(['lang', 'dreams', 'kept']);
+const KEYS = new Set(['lang', 'dreams', 'kept', 'turns']);
 
 const strings = (x: unknown): x is string[] => Array.isArray(x) && x.every((s) => typeof s === 'string');
 
@@ -46,6 +50,10 @@ export function parseReading(body: string): ParsedReading {
   if (lang !== 'en' && lang !== 'sv') return { refused: 400 };
   if (!strings(dreams) || dreams.length === 0 || dreams.some((d) => d.trim() === '')) return { refused: 400 };
   if (!strings(kept)) return { refused: 400 };
+  if ('turns' in json) {
+    const turns = turnsOf(json['turns']);
+    return turns === null ? { refused: 400 } : { request: { lang, dreams, kept, turns } };
+  }
   return { request: { lang, dreams, kept } };
 }
 
diff --git a/server/src/safe-log.ts b/server/src/safe-log.ts
--- a/server/src/safe-log.ts
+++ b/server/src/safe-log.ts
@@ -36,6 +36,17 @@ export const LOG_EVENTS = [
   // 35 c): its place in INSTRUCTIONS_STATUSES (0 awaiting, 1 draft, 2
   // approved).
   'instructionsStatus',
+  // The mirror (D164): given (with its count of dreams); refused (with its
+  // status, 400 or 413); the model failing. Never a word.
+  'mirrorGiven',
+  'mirrorRefused',
+  'mirrorFailed',
+  // The opening (D164): a turn given (with the count of turns answered and
+  // the next kind's place in NEXT_KINDS); refused (with its status); the
+  // model failing. Never a word.
+  'openingGiven',
+  'openingRefused',
+  'openingFailed',
 ] as const;
 export type LogEvent = (typeof LOG_EVENTS)[number];
 
diff --git a/server/src/turns.ts b/server/src/turns.ts
new file mode 100644
--- /dev/null
+++ b/server/src/turns.ts
@@ -0,0 +1,88 @@
+// The opening's turns (main-path.md, The Opening; D164): each one the app
+// asked, in order, with the dreamer's answer. A turn is its kind, the line
+// the model composed (null where the founder's stand-in shows: W1, W3, W4,
+// W5), the bridge's image (W5's slot), and the answer, never blank. The
+// order is the opening's (O12): what stood out, the questions, stance,
+// asking, the bridge; then the readings. Nothing here logs or keeps
+// anything (R3).
+
+/** The kinds of turn, in the opening's order. */
+export const KINDS = ['stoodOut', 'question', 'stance', 'asking', 'bridge'] as const;
+export type Kind = (typeof KINDS)[number];
+
+/** What may come next: a turn, or the readings. */
+export const NEXT_KINDS = [...KINDS, 'readings'] as const;
+export type NextKind = (typeof NEXT_KINDS)[number];
+
+/** A turn to be asked: its kind, its composed line or null, the bridge's image. */
+export interface Next {
+  readonly kind: NextKind;
+  readonly line: string | null;
+  readonly image: string | null;
+}
+
+/** A turn asked and answered. */
+export interface Turn extends Next {
+  readonly kind: Kind;
+  readonly answer: string;
+}
+
+const filled = (x: unknown): x is string => typeof x === 'string' && x.trim() !== '';
+const lineOrNull = (x: unknown): x is string | null => x === null || filled(x);
+
+/**
+ * Whether [line] and [image] fit [kind]: a question always has its line;
+ * a bridge has its line or, for W5's slot, its image; only a bridge has an
+ * image; the readings have neither.
+ */
+export function shaped(kind: NextKind, line: unknown, image: unknown): boolean {
+  if (!lineOrNull(line) || !lineOrNull(image)) return false;
+  if (image !== null && kind !== 'bridge') return false;
+  if (kind === 'question') return line !== null;
+  if (kind === 'bridge') return line !== null || image !== null;
+  if (kind === 'readings') return line === null;
+  return true;
+}
+
+/**
+ * Whether [next] may follow [turns] (O12; main-path.md, The Opening): what
+ * stood out first, or once more as the questions end; the questions one by
+ * one; stance; asking; the bridge, or straight to the readings.
+ */
+export function follows(turns: readonly Turn[], next: Next): boolean {
+  const kinds = turns.map((t) => t.kind);
+  const last = kinds.at(-1);
+  const closed = kinds.lastIndexOf('stoodOut') > kinds.indexOf('question');
+  switch (next.kind) {
+    case 'stoodOut':
+      return last === undefined || (last === 'question' && !closed);
+    case 'question':
+      return last === undefined || last === 'question' || (last === 'stoodOut' && !kinds.includes('question'));
+    case 'stance':
+      return last === undefined || last === 'stoodOut' || last === 'question';
+    case 'asking':
+      return last === 'stance';
+    case 'bridge':
+      return last === 'asking';
+    case 'readings':
+      return last === 'asking' || last === 'bridge';
+  }
+}
+
+const TURN_KEYS = ['answer', 'image', 'kind', 'line'].join();
+
+/** [x] as whole answered turns in the opening's order, or null. */
+export function turnsOf(x: unknown): Turn[] | null {
+  if (!Array.isArray(x)) return null;
+  const turns: Turn[] = [];
+  for (const t of x as unknown[]) {
+    if (typeof t !== 'object' || t === null || Object.keys(t).sort().join() !== TURN_KEYS) return null;
+    const { kind, line, image, answer } = t as Record<string, unknown>;
+    if (!(KINDS as readonly unknown[]).includes(kind) || !filled(answer)) return null;
+    if (!shaped(kind as Kind, line, image)) return null;
+    const turn = { kind: kind as Kind, line: line as string | null, image: image as string | null, answer };
+    if (!follows(turns, turn)) return null;
+    turns.push(turn);
+  }
+  return turns;
+}
diff --git a/server/test/dist.test.ts b/server/test/dist.test.ts
--- a/server/test/dist.test.ts
+++ b/server/test/dist.test.ts
@@ -21,6 +21,7 @@ test('the compiled files, the marker and the instructions, nothing else', () =>
     'instructions/AWAITING-INSTRUCTIONS.md',
     'jpeg.js',
     'models.js',
+    'opening.js',
     'package.json',
     'painting.js',
     'parameter-names.js',
@@ -29,6 +30,7 @@ test('the compiled files, the marker and the instructions, nothing else', () =>
     'safe-log.js',
     'soniox.js',
     'steps.js',
+    'turns.js',
   ]);
 });
 
diff --git a/server/test/door.test.ts b/server/test/door.test.ts
--- a/server/test/door.test.ts
+++ b/server/test/door.test.ts
@@ -10,6 +10,7 @@ import { afterEach, beforeEach, test } from 'node:test';
 import { type DoorDeps, type DoorEvent, makeDoor } from '../src/door.ts';
 import { PaintingFailure } from '../src/painting.ts';
 import { BETA_KEY_PARAMETER, BFL_KEY_PARAMETER, SONIOX_KEY_PARAMETER } from '../src/parameter-names.ts';
+import type { MirrorRequest, OpeningRequest } from '../src/opening.ts';
 import { type ReadingRequest, STAND_IN_READINGS } from '../src/reading.ts';
 
 // The stand-in's one call, as the readings step reports it.
@@ -18,6 +19,10 @@ import { setSink } from '../src/safe-log.ts';
 import { SonioxFailure } from '../src/soniox.ts';
 
 const KEY = 'Ab0'.repeat(16);
+const ZERO = { input: 0, output: 0, cacheRead: 0, cacheWrite: 0, cost: 0 };
+const MIRROR_USAGE = [{ step: 'mirror', model: 'stand-in-mirror', ...ZERO }] as const;
+const OPENING_USAGE = [{ step: 'opening', model: 'stand-in-opening', ...ZERO }] as const;
+const NEXT = { kind: 'question', line: '[STAND-IN · question 1]', image: null } as const;
 const PROJECT = 'project-key-in-a-test';
 const PAINTED = Buffer.from([0xff, 0xd8, 1, 2, 0xff, 0xd9]);
 const BFL = 'invented-bfl-key';
@@ -44,10 +49,12 @@ interface Calls {
   kept: [string, string][];
   nights: ReadingRequest[];
   painted: string[];
+  mirrored: MirrorRequest[];
+  opened: OpeningRequest[];
 }
 
 function deps(over: Partial<DoorDeps> = {}): { deps: DoorDeps; calls: Calls } {
-  const calls: Calls = { read: [], soniox: [], kept: [], nights: [], painted: [] };
+  const calls: Calls = { read: [], soniox: [], kept: [], nights: [], painted: [], mirrored: [], opened: [] };
   return {
     calls,
     deps: {
@@ -70,6 +77,14 @@ function deps(over: Partial<DoorDeps> = {}): { deps: DoorDeps; calls: Calls } {
         calls.painted.push(bflKey);
         return { jpeg: PAINTED, cost: 14000 };
       },
+      mirrorNight: async (request) => {
+        calls.mirrored.push(request);
+        return { dreams: request.dreams, usage: MIRROR_USAGE };
+      },
+      openNight: async (request) => {
+        calls.opened.push(request);
+        return { next: NEXT, usage: OPENING_USAGE };
+      },
       now: () => NOW,
       ...over,
     },
@@ -421,3 +436,91 @@ test("a painting: Parameter Store failing: 500, nothing painted", async () => {
   assert.deepEqual(d.calls.painted, []);
   assert.deepEqual(lines, ['parameterFailed']);
 });
+
+// The mirror and the opening (D164): the night as sent, to their steps;
+// 200 with the answer and its calls; numbers alone logged (R3).
+const dreams = JSON.stringify({ lang: 'en', dreams: ['A red door.', 'A field.'] });
+const turns = [{ kind: 'stoodOut', line: null, image: null, answer: 'The door.' }];
+const asked = JSON.stringify({ lang: 'en', dreams: ['A red door.'], turns });
+
+test('a mirror: 200, the dreams, its calls, its count', async () => {
+  const d = deps();
+  const reply = await makeDoor(d.deps)(event('POST', '/mirror', `Bearer ${KEY}`, dreams));
+  assert.deepEqual(reply, {
+    statusCode: 200,
+    headers: { 'content-type': 'application/json' },
+    body: JSON.stringify({ dreams: ['A red door.', 'A field.'], usage: MIRROR_USAGE }),
+  });
+  assert.deepEqual(d.calls.mirrored, [{ lang: 'en', dreams: ['A red door.', 'A field.'] }]);
+  assert.deepEqual(d.calls.read, [BETA_KEY_PARAMETER]);
+  assert.deepEqual([d.calls.nights, d.calls.opened, d.calls.painted], [[], [], []]);
+  assert.deepEqual(lines, ['mirrorGiven 2']);
+});
+
+test('a mirror: a bad key refused before the body is read', async () => {
+  const d = deps();
+  assert.deepEqual(await makeDoor(d.deps)(event('POST', '/mirror', 'Bearer short')), { statusCode: 401 });
+  assert.deepEqual(d.calls.mirrored, []);
+  assert.deepEqual(lines, ['keyRefused']);
+});
+
+test('a mirror: refused, nothing mirrored, its status logged', async () => {
+  for (const [body, status] of [['', 400], [JSON.stringify({ lang: 'en', dreams: ['a'.repeat(262144)] }), 413]] as const) {
+    const d = deps();
+    lines = [];
+    assert.deepEqual(await makeDoor(d.deps)(event('POST', '/mirror', `Bearer ${KEY}`, body)), { statusCode: status });
+    assert.deepEqual(d.calls.mirrored, []);
+    assert.deepEqual(lines, [`mirrorRefused ${status}`]);
+  }
+});
+
+test('a mirror: the model failing: 502 and a code', async () => {
+  const d = deps({
+    mirrorNight: async () => {
+      throw new Error('invented failure text');
+    },
+  });
+  assert.deepEqual(await makeDoor(d.deps)(event('POST', '/mirror', `Bearer ${KEY}`, dreams)), { statusCode: 502 });
+  assert.deepEqual(lines, ['mirrorFailed']);
+});
+
+test('an opening: 200, the next turn, its calls, two numbers', async () => {
+  const d = deps();
+  const reply = await makeDoor(d.deps)(event('POST', '/opening', `Bearer ${KEY}`, asked));
+  assert.deepEqual(reply, {
+    statusCode: 200,
+    headers: { 'content-type': 'application/json' },
+    body: JSON.stringify({ next: NEXT, usage: OPENING_USAGE }),
+  });
+  assert.deepEqual(d.calls.opened, [{ lang: 'en', dreams: ['A red door.'], turns, kept: [] }]);
+  assert.deepEqual([d.calls.nights, d.calls.mirrored], [[], []]);
+  assert.deepEqual(lines, ['openingGiven 1 1']);
+});
+
+test('an opening: a bad key refused before the body is read', async () => {
+  const d = deps();
+  assert.deepEqual(await makeDoor(d.deps)(event('POST', '/opening', undefined)), { statusCode: 401 });
+  assert.deepEqual(d.calls.opened, []);
+  assert.deepEqual(lines, ['keyRefused']);
+});
+
+test('an opening: refused, nothing asked, its status logged', async () => {
+  const late = JSON.stringify({ lang: 'en', dreams: ['a'], turns: [{ ...turns[0], kind: 'asking' }] });
+  for (const [body, status] of [[late, 400], [JSON.stringify({ lang: 'en', dreams: ['a'.repeat(262144)], turns: [] }), 413]] as const) {
+    const d = deps();
+    lines = [];
+    assert.deepEqual(await makeDoor(d.deps)(event('POST', '/opening', `Bearer ${KEY}`, body)), { statusCode: status });
+    assert.deepEqual(d.calls.opened, []);
+    assert.deepEqual(lines, [`openingRefused ${status}`]);
+  }
+});
+
+test('an opening: the model failing: 502 and a code', async () => {
+  const d = deps({
+    openNight: async () => {
+      throw new Error('invented failure text');
+    },
+  });
+  assert.deepEqual(await makeDoor(d.deps)(event('POST', '/opening', `Bearer ${KEY}`, asked)), { statusCode: 502 });
+  assert.deepEqual(lines, ['openingFailed']);
+});
diff --git a/server/test/handler.test.ts b/server/test/handler.test.ts
--- a/server/test/handler.test.ts
+++ b/server/test/handler.test.ts
@@ -6,6 +6,7 @@ import { afterEach, beforeEach, test } from 'node:test';
 import type { PutInput } from '../src/feedback-store.ts';
 import { handler, wire } from '../src/handler.ts';
 import { type Caller, STAND_IN_SCENERY, STAND_IN_TEXT, standInSceneryCaller } from '../src/models.ts';
+import { standInMirrorCaller, standInOpeningCaller } from '../src/opening.ts';
 import { type BflSend, type Clock, promptOf } from '../src/painting.ts';
 import { BFL_KEY_PARAMETER } from '../src/parameter-names.ts';
 import { aiTagged } from '../src/jpeg.ts';
@@ -186,3 +187,49 @@ test("a painting: the scenery stand-in's scene, BFL's key, the tagged JPEG", asy
   assert.deepEqual(posted.map((p) => p.key), ['invented-bfl-key', 'invented-bfl-key', undefined]);
   assert.deepEqual(lines, ['modelUsage 4 1 0 0 0 0 0', 'paintingGiven 14000']);
 });
+
+// The wiring of the mirror and the opening (D164): each its own step's
+// stand-in, with its own letter's instructions.
+const post = (door: ReturnType<typeof wire>, rawPath: string, body: unknown) =>
+  door({
+    rawPath,
+    headers: { authorization: `Bearer ${KEY}` },
+    body: JSON.stringify(body),
+    requestContext: { http: { method: 'POST' } },
+  });
+
+test("the mirror: the mirror's stand-in hands the dreams back", async () => {
+  const door = wire({}, async () => {}, async () => KEY, undefined, () => []);
+  const reply = await post(door, '/mirror', { lang: 'en', dreams: ['Um, a red door.'] });
+  assert.equal(reply.statusCode, 200);
+  assert.deepEqual(JSON.parse(reply.body ?? '').dreams, ['Um, a red door.']);
+  assert.deepEqual(lines, ['instructionsStatus 0', 'modelUsage 0 2 0 0 0 0 0', 'mirrorGiven 1']);
+});
+
+test("the opening: the opening's stand-in asks its first question", async () => {
+  const door = wire({}, async () => {}, async () => KEY, undefined, () => []);
+  const turns = [{ kind: 'stoodOut', line: null, image: null, answer: 'The door.' }];
+  const reply = await post(door, '/opening', { lang: 'en', dreams: ['A red door.'], turns });
+  assert.equal(reply.statusCode, 200);
+  assert.deepEqual(JSON.parse(reply.body ?? '').next, { kind: 'question', line: '[STAND-IN · question 1]', image: null });
+  assert.deepEqual(lines, ['instructionsStatus 0', 'modelUsage 1 3 0 0 0 0 0', 'openingGiven 1 1']);
+});
+
+test('the mirror and the opening each get their letter only', async () => {
+  const seen: unknown[] = [];
+  const caller: Caller = async (choice, prompt) => {
+    seen.push(prompt.fixed);
+    return choice.model === 'stand-in-mirror'
+      ? standInMirrorCaller(choice, prompt, false)
+      : standInOpeningCaller(choice, prompt, false);
+  };
+  const callers = { 'stand-in-mirror': caller, 'stand-in-opening': caller };
+  const files = () => [
+    { name: 'M.md', text: 'mirror' },
+    { name: 'O.md', text: 'opening' },
+  ];
+  const door = wire({}, async () => {}, async () => KEY, callers, files, undefined, undefined, { M: 'mirror', O: 'opening' });
+  await post(door, '/mirror', { lang: 'en', dreams: ['a'] });
+  await post(door, '/opening', { lang: 'en', dreams: ['a'], turns: [] });
+  assert.deepEqual(seen, [['mirror'], ['opening']]);
+});
diff --git a/server/test/models.test.ts b/server/test/models.test.ts
--- a/server/test/models.test.ts
+++ b/server/test/models.test.ts
@@ -40,10 +40,10 @@ const prompt = { fixed: ['instructions'], words: '{"dreams":["a"]}' };
 
 test('the steps, and one setting naming each step its model', () => {
   assert.deepEqual(STEPS, ['mirror', 'opening', 'readings', 'checks', 'scenery', 'recurrence']);
-  assert.deepEqual(MODELS, ['stand-in', 'stand-in-scenery']);
+  assert.deepEqual(MODELS, ['stand-in', 'stand-in-scenery', 'stand-in-mirror', 'stand-in-opening']);
   assert.deepEqual(Object.keys(SETUP), [...STEPS]);
   for (const step of STEPS) {
-    assert.deepEqual(SETUP[step], { model: step === 'scenery' ? 'stand-in-scenery' : 'stand-in' });
+    assert.deepEqual(SETUP[step], { model: STAND_INS[step] });
   }
   assert.ok(Object.isFrozen(SETUP));
 });
@@ -59,7 +59,14 @@ test('setups A and B; A in force; both stand-ins for now', () => {
 test('the models are switched off: every step has its stand-in', () => {
   assert.equal(MODELS_LIVE, false);
   assert.deepEqual(Object.keys(STAND_INS), [...STEPS]);
-  for (const step of STEPS) assert.equal(STAND_INS[step], step === 'scenery' ? 'stand-in-scenery' : 'stand-in');
+  assert.deepEqual(STAND_INS, {
+    mirror: 'stand-in-mirror',
+    opening: 'stand-in-opening',
+    readings: 'stand-in',
+    checks: 'stand-in',
+    scenery: 'stand-in-scenery',
+    recurrence: 'stand-in',
+  });
   assert.ok(Object.isFrozen(STAND_INS));
 });
 
@@ -105,7 +112,7 @@ test('each call logs its step, model, tokens and cost, numbers only', async () =
 
 test('the cost: each count at its price, in millionths', () => {
   assert.deepEqual(PRICES['stand-in'], { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 });
-  assert.deepEqual(PRICES['stand-in-scenery'], { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 });
+  for (const model of MODELS) assert.deepEqual(PRICES[model], { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 });
   const price = { input: 4, output: 20, cacheRead: 1, cacheWrite: 5 };
   assert.equal(costOf(price, { input: 1000, output: 100, cacheRead: 10, cacheWrite: 2 }), 4000 + 2000 + 10 + 10);
 });
@@ -133,3 +140,8 @@ test("the scenery stand-in: one fixed scene, zero tokens, whatever asked", async
   assert.deepEqual(one, { text: STAND_IN_SCENERY, usage: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 } });
   assert.deepEqual(two, one);
 });
+
+test('a model with no caller: the call fails, nothing logged', async () => {
+  await assert.rejects(callModel('mirror', prompt, { setup: SETUP, callers: {}, caching: false, live: false }));
+  assert.deepEqual(lines, []);
+});
diff --git a/server/test/opening.test.ts b/server/test/opening.test.ts
new file mode 100644
--- /dev/null
+++ b/server/test/opening.test.ts
@@ -0,0 +1,229 @@
+// The mirror and the opening (main-path.md, The Mirror and The Opening;
+// D164): what a request may hold, the order the opening runs in (O12),
+// and the stand-ins, which add nothing and imitate nothing (C4-T item 4).
+import assert from 'node:assert/strict';
+import { test } from 'node:test';
+import {
+  MIRROR_LIMIT,
+  NEXT_KINDS,
+  STAND_IN_IMAGE,
+  follows,
+  mirrorNight,
+  openNight,
+  parseMirror,
+  parseMirrored,
+  parseNext,
+  parseOpening,
+  standInMirrorCaller,
+  standInNext,
+  standInOpeningCaller,
+} from '../src/opening.ts';
+import type { Kind, Turn } from '../src/turns.ts';
+import { turnsOf } from '../src/turns.ts';
+
+const ZERO = { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 };
+const turn = (kind: Kind, over: Partial<Turn> = {}): Turn => ({
+  kind,
+  line: kind === 'question' ? '[q]' : null,
+  image: kind === 'bridge' ? '[i]' : null,
+  answer: 'A red door.',
+  ...over,
+});
+const mirror = (over: Record<string, unknown> = {}): string => JSON.stringify({ lang: 'en', dreams: ['a', 'b'], ...over });
+const opening = (over: Record<string, unknown> = {}): string =>
+  JSON.stringify({ lang: 'en', dreams: ['a'], turns: [], ...over });
+
+test("a mirror's request: the language and the dreams, nothing else", () => {
+  assert.deepEqual(parseMirror(mirror()), { request: { lang: 'en', dreams: ['a', 'b'] } });
+  assert.deepEqual(parseMirror(mirror({ lang: 'sv' })), { request: { lang: 'sv', dreams: ['a', 'b'] } });
+  for (const body of ['', 'x', '[]', 'null', mirror({ lang: 'de' }), mirror({ dreams: [] }), mirror({ dreams: [' '] }),
+    mirror({ dreams: ['a', 2] }), mirror({ kept: [] }), mirror({ turns: [] }), JSON.stringify({ lang: 'en' })]) {
+    assert.deepEqual(parseMirror(body), { refused: 400 }, body);
+  }
+});
+
+test('a mirror request over the limit: 413, unread', () => {
+  const at = mirror({ dreams: ['a'.repeat(MIRROR_LIMIT - mirror({ dreams: [''] }).length)] });
+  assert.equal(at.length, MIRROR_LIMIT);
+  assert.ok('request' in parseMirror(at));
+  assert.deepEqual(parseMirror(`${at} `), { refused: 413 });
+});
+
+test("the mirror's answer: as many dreams, none blank, or null", () => {
+  assert.deepEqual(parseMirrored(JSON.stringify({ dreams: ['x', 'y'] }), 2), ['x', 'y']);
+  for (const text of ['x', '[]', JSON.stringify({ dreams: ['x'] }), JSON.stringify({ dreams: ['x', ' '] }),
+    JSON.stringify({ dreams: ['x', 1] }), JSON.stringify({ dreams: ['x', 'y'], more: 1 }), JSON.stringify({ dreams: 'x' })]) {
+    assert.equal(parseMirrored(text, 2), null, text);
+  }
+});
+
+test("the mirror's stand-in hands each dream back word for word", async () => {
+  const words = JSON.stringify({ lang: 'en', dreams: ['Um, a red door.', 'A field.'] });
+  const one = await standInMirrorCaller({ model: 'stand-in-mirror' }, { fixed: ['x'], words }, false);
+  assert.deepEqual(one, { text: JSON.stringify({ dreams: ['Um, a red door.', 'A field.'] }), usage: ZERO });
+  await assert.rejects(standInMirrorCaller({ model: 'stand-in-mirror' }, { fixed: [], words: 'x' }, false));
+});
+
+test('a night mirrored: the mirror step, its prompt, one call', async () => {
+  const request = { lang: 'en' as const, dreams: ['A red door.'] };
+  const seen: unknown[] = [];
+  const got = await mirrorNight([{ name: 'A.md', text: 'one' }], request, async (step, p) => {
+    seen.push([step, p]);
+    return { text: JSON.stringify({ dreams: ['x'] }), call: { step, model: 'stand-in-mirror', cost: 0, ...ZERO } };
+  });
+  assert.deepEqual(seen, [['mirror', { fixed: ['one'], words: JSON.stringify(request) }]]);
+  assert.deepEqual(got, { dreams: ['x'], usage: [{ step: 'mirror', model: 'stand-in-mirror', cost: 0, ...ZERO }] });
+});
+
+test('a mirror answer not of the night fails it', async () => {
+  const ask = async () => ({
+    text: JSON.stringify({ dreams: ['x', 'y'] }),
+    call: { step: 'mirror' as const, model: 'stand-in' as const, cost: 0, ...ZERO },
+  });
+  await assert.rejects(mirrorNight([], { lang: 'en', dreams: ['a'] }, ask));
+});
+
+test('a turn: its kind, line, image and a non-blank answer', () => {
+  assert.deepEqual(turnsOf([turn('stoodOut'), turn('question')]), [turn('stoodOut'), turn('question')]);
+  const walk = [turn('stance'), turn('asking'), turn('bridge', { line: '[b]' })];
+  assert.deepEqual(turnsOf(walk), walk);
+  const late = (t: Turn): Turn[] => [turn('stance'), turn('asking'), t];
+  for (const bad of [
+    'x',
+    [null],
+    [turn('stoodOut', { answer: ' ' })],
+    [turn('stoodOut', { answer: 1 as unknown as string })],
+    [turn('question', { line: null })],
+    [turn('stance', { line: ' ' })],
+    [turn('stance', { image: '[i]' })],
+    late(turn('bridge', { image: null })),
+    late(turn('bridge', { image: ' ' })),
+    late(turn('asking')),
+    [{ ...turn('stance'), more: 1 }],
+    [{ kind: 'stance', line: null, image: null }],
+    [turn('readings' as Kind)],
+  ]) {
+    assert.equal(turnsOf(bad), null, JSON.stringify(bad));
+  }
+});
+
+test("an opening's request: the night, its turns in order, kept", () => {
+  assert.deepEqual(parseOpening(opening()), { request: { lang: 'en', dreams: ['a'], turns: [], kept: [] } });
+  const turns = [turn('stoodOut'), turn('question'), turn('stance')];
+  assert.deepEqual(parseOpening(opening({ turns, kept: ['k'] })), {
+    request: { lang: 'en', dreams: ['a'], turns, kept: ['k'] },
+  });
+  for (const body of ['', '[]', opening({ turns: undefined }), opening({ turns: [turn('asking')] }),
+    opening({ turns: [turn('question', { answer: '' })] }), opening({ kept: 'k' }), opening({ dreams: [] }),
+    opening({ lang: 'de' }), opening({ id: 'x' })]) {
+    assert.deepEqual(parseOpening(body), { refused: 400 }, body);
+  }
+  assert.deepEqual(parseOpening(`${opening({ dreams: ['a'.repeat(MIRROR_LIMIT)] })}`), { refused: 413 });
+});
+
+const kinds = (...k: Kind[]): Turn[] => k.map((x) => turn(x));
+const next = (kind: (typeof NEXT_KINDS)[number]) => ({ kind, line: null, image: null });
+
+test('the order: what stood out, questions, stance, asking, bridge, readings', () => {
+  assert.ok(follows([], next('stoodOut')));
+  assert.ok(follows([], { kind: 'question', line: '[q]', image: null }));
+  assert.ok(follows(kinds('stoodOut'), { kind: 'question', line: '[q]', image: null }));
+  assert.ok(follows(kinds('question'), { kind: 'question', line: '[q]', image: null }));
+  assert.ok(follows(kinds('stoodOut', 'question'), next('stance')));
+  assert.ok(follows(kinds('stoodOut'), next('stance')));
+  assert.ok(follows(kinds('stance'), next('asking')));
+  assert.ok(follows(kinds('stance', 'asking'), { kind: 'bridge', line: null, image: '[i]' }));
+  assert.ok(follows(kinds('stance', 'asking'), next('readings')));
+  assert.ok(follows(kinds('stance', 'asking', 'bridge'), next('readings')));
+});
+
+test('what stood out: first, or once more when the questions end', () => {
+  assert.ok(follows(kinds('stoodOut', 'question'), next('stoodOut')));
+  assert.ok(follows(kinds('question'), next('stoodOut')));
+  assert.ok(!follows(kinds('stoodOut'), next('stoodOut')));
+  assert.ok(!follows(kinds('question', 'stoodOut', 'question'), next('stoodOut')));
+  assert.ok(!follows(kinds('question', 'stoodOut'), { kind: 'question', line: '[q]', image: null }));
+  assert.ok(follows(kinds('question', 'stoodOut'), next('stance')));
+});
+
+test('nothing out of order, and nothing twice', () => {
+  for (const [before, kind] of [
+    [[], 'asking'],
+    [[], 'bridge'],
+    [[], 'readings'],
+    [['stance'], 'stance'],
+    [['stance'], 'question'],
+    [['stance'], 'readings'],
+    [['stance', 'asking'], 'stance'],
+    [['stance', 'asking', 'bridge'], 'bridge'],
+    [['stoodOut'], 'asking'],
+  ] as const) {
+    const n = kind === 'bridge' ? { kind, line: null, image: '[i]' } : next(kind);
+    assert.ok(!follows(kinds(...before), n), `${before.join()} ${kind}`);
+  }
+});
+
+test("the model's next turn: kind, line or null, image", () => {
+  const n = (x: unknown) => JSON.stringify({ next: x });
+  assert.deepEqual(parseNext(n(next('stance'))), next('stance'));
+  assert.deepEqual(parseNext(n({ kind: 'question', line: '[q]', image: null })), { kind: 'question', line: '[q]', image: null });
+  assert.deepEqual(parseNext(n(next('readings'))), next('readings'));
+  assert.deepEqual(parseNext(n({ kind: 'bridge', line: null, image: '[i]' })), { kind: 'bridge', line: null, image: '[i]' });
+  for (const text of ['x', '[]', n(null), n({ kind: 'question', line: null, image: null }),
+    n({ kind: 'bridge', line: null, image: null }), n({ kind: 'readings', line: '[x]', image: null }),
+    n({ kind: 'other', line: null, image: null }), n({ ...next('stance'), more: 1 }),
+    JSON.stringify({ next: next('stance'), more: 1 }), n({ kind: 'stance', line: '', image: null })]) {
+    assert.equal(parseNext(text), null, text);
+  }
+});
+
+test("the opening's stand-in: two placeholder questions, the rest stand-in lines", () => {
+  assert.deepEqual(standInNext([]), next('stoodOut'));
+  assert.deepEqual(standInNext(['stoodOut']), { kind: 'question', line: '[STAND-IN · question 1]', image: null });
+  assert.deepEqual(standInNext(['stoodOut', 'question']), { kind: 'question', line: '[STAND-IN · question 2]', image: null });
+  assert.deepEqual(standInNext(['stoodOut', 'question', 'question']), next('stance'));
+  assert.deepEqual(standInNext(['stance']), next('asking'));
+  assert.deepEqual(standInNext(['stance', 'asking']), { kind: 'bridge', line: null, image: STAND_IN_IMAGE });
+  assert.deepEqual(standInNext(['stance', 'asking', 'bridge']), next('readings'));
+  assert.equal(STAND_IN_IMAGE, '[STAND-IN · image]');
+});
+
+test("the stand-in's whole walk follows the order", () => {
+  const done: Turn[] = [];
+  for (;;) {
+    const n = standInNext(done.map((t) => t.kind));
+    assert.ok(follows(done, n), n.kind);
+    if (n.kind === 'readings') break;
+    done.push({ ...n, kind: n.kind, answer: 'x' });
+  }
+  assert.deepEqual(done.map((t) => t.kind), ['stoodOut', 'question', 'question', 'stance', 'asking', 'bridge']);
+});
+
+test("the opening's stand-in reads the turns' kinds, never a word", async () => {
+  const request = { lang: 'en', dreams: ['A red door.'], turns: kinds('stoodOut'), kept: [] };
+  const one = await standInOpeningCaller({ model: 'stand-in-opening' }, { fixed: [], words: JSON.stringify(request) }, false);
+  assert.deepEqual(one, { text: JSON.stringify({ next: standInNext(['stoodOut']) }), usage: ZERO });
+  const other = { ...request, dreams: ['Another.'], turns: kinds('stoodOut').map((t) => ({ ...t, answer: 'b' })) };
+  const two = await standInOpeningCaller({ model: 'stand-in-opening' }, { fixed: [], words: JSON.stringify(other) }, false);
+  assert.deepEqual(two, one);
+  await assert.rejects(standInOpeningCaller({ model: 'stand-in-opening' }, { fixed: [], words: 'x' }, false));
+});
+
+test('a turn asked: the opening step, its prompt, one call', async () => {
+  const request = { lang: 'en' as const, dreams: ['A red door.'], turns: kinds('stoodOut'), kept: [] };
+  const seen: unknown[] = [];
+  const got = await openNight([{ name: 'B.md', text: 'two' }], request, async (step, p) => {
+    seen.push([step, p]);
+    return { text: JSON.stringify({ next: next('stance') }), call: { step, model: 'stand-in-opening', cost: 0, ...ZERO } };
+  });
+  assert.deepEqual(seen, [['opening', { fixed: ['two'], words: JSON.stringify(request) }]]);
+  assert.deepEqual(got, { next: next('stance'), usage: [{ step: 'opening', model: 'stand-in-opening', cost: 0, ...ZERO }] });
+});
+
+test('a next turn out of order or unreadable fails it', async () => {
+  const request = { lang: 'en' as const, dreams: ['a'], turns: kinds('stoodOut'), kept: [] };
+  for (const text of ['x', JSON.stringify({ next: next('asking') })]) {
+    const ask = async () => ({ text, call: { step: 'opening' as const, model: 'stand-in' as const, cost: 0, ...ZERO } });
+    await assert.rejects(openNight([], request, ask), text);
+  }
+});
diff --git a/server/test/reading.test.ts b/server/test/reading.test.ts
--- a/server/test/reading.test.ts
+++ b/server/test/reading.test.ts
@@ -123,3 +123,15 @@ test('an answer that is not readings fails the night', async () => {
     })),
   );
 });
+
+// The opening's turns reach the readings (D164): passed in the prompt's
+// words, last; in order and whole, or the request is refused.
+test("a night's turns go with it, in order and whole", () => {
+  const t = (kind: string, line: string | null = null) => ({ kind, line, image: null, answer: 'A red door.' });
+  const turns = [t('stoodOut'), t('question', '[q]'), t('stance')];
+  assert.deepEqual(parseReading(night({ turns })), { request: { lang: 'en', dreams: ['a', 'b'], kept: [], turns } });
+  assert.deepEqual(parseReading(night({ turns: [] })), { request: { lang: 'en', dreams: ['a', 'b'], kept: [], turns: [] } });
+  for (const bad of [null, 'x', [t('asking')], [t('question')], [{ ...t('stance'), answer: '' }]]) {
+    assert.deepEqual(parseReading(night({ turns: bad })), { refused: 400 }, JSON.stringify(bad));
+  }
+});
diff --git a/server/test/safe-log.test.ts b/server/test/safe-log.test.ts
--- a/server/test/safe-log.test.ts
+++ b/server/test/safe-log.test.ts
@@ -35,6 +35,12 @@ test('the events are these', () => {
     'paintingRefused',
     'paintingFailed',
     'instructionsStatus',
+    'mirrorGiven',
+    'mirrorRefused',
+    'mirrorFailed',
+    'openingGiven',
+    'openingRefused',
+    'openingFailed',
   ]);
 });
 
diff --git a/tool/server_mutations.py b/tool/server_mutations.py
--- a/tool/server_mutations.py
+++ b/tool/server_mutations.py
@@ -1,4 +1,4 @@
-# The server's mutation checks (D43 Q3; S17 to S30, D71; S31 to S85, D135, D138, D139, D141, D144; S86 to S109, D147; S110 to S138, D152; S139 to S161, head's message 33; S162 to S178, head's message 34; S179 and S180, the review, D91; S181 to S206, D162; S207, the review, D91; S208 to S222, head's message 35), run by hand from the repository
+# The server's mutation checks (D43 Q3; S17 to S30, D71; S31 to S85, D135, D138, D139, D141, D144; S86 to S109, D147; S110 to S138, D152; S139 to S161, head's message 33; S162 to S178, head's message 34; S179 and S180, the review, D91; S181 to S206, D162; S207, the review, D91; S208 to S222, head's message 35; S223 to S276, D164), run by hand from the repository
 # root: python3 -I -B tool/server_mutations.py
 # First the unbroken server, copied, must pass its type check and tests.
 # Then each row breaks one thing in a copy of server/ in the temporary
@@ -437,8 +437,8 @@ ROWS = [
     ('S151', 'src/instructions.ts', 'f.isFile() && ',
      '',
      'test', 'every .md file but the placeholder, in name order, unchanged'),
-    ('S152', 'src/door.ts', "'/feedback', '/reading', '/painting']",
-     "'/feedback', '/painting']",
+    ('S152', 'src/door.ts', "'/feedback', '/reading', '/painting',",
+     "'/feedback', '/painting',",
      'test', 'a reading: 200, the readings, the night as sent, its count'),
     ('S153', 'src/door.ts', "safeLog('readingGiven', [read.readings.length]);",
      "safeLog('readingGiven');",
@@ -570,14 +570,14 @@ ROWS = [
      'test', 'a painting: 200, the JPEG as base64, its cost, nothing sent'),
     ('S198', 'src/door.ts', 'failure instanceof PaintingFailure ? failure.code : -7', 'failure instanceof PaintingFailure ? -7 : -7',
      'test', 'a painting failing: 502 and its code, never its message'),
-    ('S199', 'src/door.ts', "'/reading', '/painting']", "'/reading']",
+    ('S199', 'src/door.ts', "'/reading', '/painting', '/mirror'", "'/reading', '/mirror'",
      'test', 'a painting: 200, the JPEG as base64, its cost, nothing sent'),
     ('S200', 'src/door.ts', 'deps.readParameter(BFL_KEY_PARAMETER)', 'deps.readParameter(BFL_KEY_PARAMETER.slice(1))',
      'test', 'a painting: 200, the JPEG as base64, its cost, nothing sent'),
     ('S201', 'src/handler.ts', 'paint(send, bflKey, clock, scene)', 'paint(send, bflKey.slice(1), clock, scene)',
      'test', "a painting: the scenery stand-in's scene, BFL's key, the tagged JPEG"),
     ('S202', 'src/models.ts', "scenery: 'stand-in-scenery',", "scenery: 'stand-in',",
-     'test', 'the steps, and one setting naming each step its model'),
+     'test', 'the models are switched off: every step has its stand-in'),
     ('S203', 'src/models.ts', 'text: STAND_IN_SCENERY,', 'text: STAND_IN_TEXT,',
      'test', 'the scenery stand-in: one fixed scene, zero tokens, whatever asked'),
     ('S204', 'src/hosts.ts', "'api.eu.soniox.com', 'api.eu.bfl.ai']", "'api.eu.soniox.com']",
@@ -618,8 +618,122 @@ ROWS = [
     ('S221', 'src/handler.ts', '() => instructionsStatus(INSTRUCTIONS),',
      "() => (instructionsStatus(INSTRUCTIONS) === 'awaiting' ? 'draft' : 'approved'),",
      'test', 'the handler reads with the stand-in, and the instructions once'),
-    ('S222', 'src/safe-log.ts', "  'instructionsStatus',\n] as const;", '] as const;',
+    ('S222', 'src/safe-log.ts', "  'instructionsStatus',\n  // The mirror", '  // The mirror',
      'check', 'src/handler.ts'),
+    # The mirror and the opening: their requests, the order, the stand-ins, the routes (D164).
+    ('S223', 'src/turns.ts', "  if (image !== null && kind !== 'bridge') return false;\n", '',
+     'test', 'a turn: its kind, line, image and a non-blank answer'),
+    ('S224', 'src/turns.ts', "if (kind === 'question') return line !== null;", "if (kind === 'question') return true;",
+     'test', 'a turn: its kind, line, image and a non-blank answer'),
+    ('S225', 'src/turns.ts', 'return line !== null || image !== null;', 'return true;',
+     'test', 'a turn: its kind, line, image and a non-blank answer'),
+    ('S226', 'src/turns.ts', "if (kind === 'readings') return line === null;", "if (kind === 'readings') return true;",
+     'test', "the model's next turn: kind, line or null, image"),
+    ('S227', 'src/turns.ts', "x.trim() !== ''", "x !== ''",
+     'test', 'a turn: its kind, line, image and a non-blank answer'),
+    ('S228', 'src/turns.ts', "(last === 'question' && !closed)", "(last === 'question' && closed === closed)",
+     'test', 'what stood out: first, or once more when the questions end'),
+    ('S229', 'src/turns.ts', "> kinds.indexOf('question')", "> kinds.lastIndexOf('question')",
+     'test', 'what stood out: first, or once more when the questions end'),
+    ('S230', 'src/turns.ts', "(last === 'stoodOut' && !kinds.includes('question'))", "last === 'stoodOut'",
+     'test', 'what stood out: first, or once more when the questions end'),
+    ('S231', 'src/turns.ts', "last === 'stoodOut' || last === 'question';\n    case 'asking':",
+     "last === 'stoodOut' || last !== 'asking';\n    case 'asking':",
+     'test', 'nothing out of order, and nothing twice'),
+    ('S232', 'src/turns.ts', "      return last === 'stance';", '      return last !== undefined;',
+     'test', 'nothing out of order, and nothing twice'),
+    ('S233', 'src/turns.ts', "      return last === 'asking';\n    case 'readings':",
+     "      return last !== undefined;\n    case 'readings':",
+     'test', 'nothing out of order, and nothing twice'),
+    ('S234', 'src/turns.ts', "return last === 'asking' || last === 'bridge';", 'return last !== undefined;',
+     'test', 'nothing out of order, and nothing twice'),
+    ('S235', 'src/turns.ts', '    if (!follows(turns, turn)) return null;\n', '',
+     'test', "an opening's request: the night, its turns in order, kept"),
+    ('S236', 'src/turns.ts', '!filled(answer)', "typeof answer !== 'string'",
+     'test', 'a turn: its kind, line, image and a non-blank answer'),
+    ('S237', 'src/turns.ts', '!== TURN_KEYS)', '!== TURN_KEYS && Object.keys(t).length < 4)',
+     'test', 'a turn: its kind, line, image and a non-blank answer'),
+    ('S238', 'src/opening.ts', 'if (body.length > MIRROR_LIMIT) return 413;', 'if (body.length > MIRROR_LIMIT + 1) return 413;',
+     'test', 'a mirror request over the limit: 413, unread'),
+    ('S239', 'src/opening.ts', "objectOf(body, ['lang', 'dreams']);", "objectOf(body, ['lang', 'dreams', 'kept']);",
+     'test', "a mirror's request: the language and the dreams, nothing else"),
+    ('S240', 'src/opening.ts', "x.length > 0 && x.every((d) => d.trim() !== '')", 'x.length > 0',
+     'test', "a mirror's request: the language and the dreams, nothing else"),
+    ('S241', 'src/opening.ts', 'dreams.length === count ? dreams', 'dreams.length >= count ? dreams',
+     'test', 'a mirror answer not of the night fails it'),
+    ('S242', 'src/opening.ts', 'return Object.keys(json).join() === key ? json[key] : undefined;', 'return json[key];',
+     'test', "the mirror's answer: as many dreams, none blank, or null"),
+    ('S243', 'src/opening.ts', "const turns = turnsOf(json['turns']);", "const turns = turnsOf(json['turns']) ?? [];",
+     'test', "an opening's request: the night, its turns in order, kept"),
+    ('S244', 'src/opening.ts', 'const { kept = [] } = json;', "const { kept = ['x'] } = json;",
+     'test', "an opening's request: the night, its turns in order, kept"),
+    ('S245', 'src/opening.ts', 'promptOf(instructions, request));\n  const dreams',
+     'promptOf(instructions.slice(1), request));\n  const dreams',
+     'test', 'a night mirrored: the mirror step, its prompt, one call'),
+    ('S246', 'src/opening.ts', "await ask('mirror',", "await ask('opening',",
+     'test', 'a night mirrored: the mirror step, its prompt, one call'),
+    ('S247', 'src/opening.ts', 'parseMirrored(text, request.dreams.length)', 'parseMirrored(text, request.dreams.length + 1)',
+     'test', 'a night mirrored: the mirror step, its prompt, one call'),
+    ('S248', 'src/opening.ts', 'if (next === null || !follows(request.turns, next))', 'if (next === null)',
+     'test', 'a next turn out of order or unreadable fails it'),
+    ('S249', 'src/opening.ts', "await ask('opening',", "await ask('readings',",
+     'test', 'a turn asked: the opening step, its prompt, one call'),
+    ('S250', 'src/opening.ts', '&& asked < 2) {', '&& asked < 3) {',
+     'test', "the opening's stand-in: two placeholder questions, the rest stand-in lines"),
+    ('S251', 'src/opening.ts', '${asked + 1}', '${asked}',
+     'test', "the opening's stand-in: two placeholder questions, the rest stand-in lines"),
+    ('S252', 'src/opening.ts', "if (last === 'stance')", "if (last === 'bridge')",
+     'test', "the opening's stand-in: two placeholder questions, the rest stand-in lines"),
+    ('S253', 'src/opening.ts', 'image: STAND_IN_IMAGE }', 'image: null }',
+     'test', "the opening's stand-in: two placeholder questions, the rest stand-in lines"),
+    ('S254', 'src/opening.ts', "STAND_IN_IMAGE = '[STAND-IN · image]';", "STAND_IN_IMAGE = '[image]';",
+     'test', "the opening's stand-in: two placeholder questions, the rest stand-in lines"),
+    ('S255', 'src/opening.ts', 'JSON.stringify({ dreams }),', 'JSON.stringify({ dreams: dreams.slice(1) }),',
+     'test', "the mirror's stand-in hands each dream back word for word"),
+    ('S256', 'src/opening.ts', '(t as { kind: Kind }).kind);', '(t as { kind: Kind }).kind).slice(1);',
+     'test', "the opening's stand-in reads the turns' kinds, never a word"),
+    ('S257', 'src/opening.ts', '!shaped(kind as Kind, line, image)', '!shaped(kind as Kind, line, null)',
+     'test', "the model's next turn: kind, line or null, image"),
+    ('S258', 'src/opening.ts', '!== NEXT_KEYS)', '!== NEXT_KEYS && Object.keys(next).length < 3)',
+     'test', "the model's next turn: kind, line or null, image"),
+    ('S259', 'src/door.ts', "'/mirror', '/opening']", "'/mirror']",
+     'test', 'an opening: 200, the next turn, its calls, two numbers'),
+    ('S260', 'src/door.ts', "if (path === '/mirror')", "if (path === '/mirrors')",
+     'test', 'a mirror: 200, the dreams, its calls, its count'),
+    ('S261', 'src/door.ts', "safeLog('mirrorGiven', [mirrored.dreams.length]);", "safeLog('mirrorGiven', [0]);",
+     'test', 'a mirror: 200, the dreams, its calls, its count'),
+    ('S262', 'src/door.ts', 'NEXT_KINDS.indexOf(opened.next.kind)', 'NEXT_KINDS.indexOf(opened.next.kind) + 1',
+     'test', 'an opening: 200, the next turn, its calls, two numbers'),
+    ('S263', 'src/door.ts', '{ next: opened.next, usage: opened.usage }', '{ next: opened.next }',
+     'test', 'an opening: 200, the next turn, its calls, two numbers'),
+    ('S264', 'src/door.ts', '{ dreams: mirrored.dreams, usage: mirrored.usage }', '{ dreams: mirrored.dreams }',
+     'test', 'a mirror: 200, the dreams, its calls, its count'),
+    ('S265', 'src/door.ts', "safeLog('openingRefused', [parsed.refused]);", "safeLog('openingRefused', [400]);",
+     'test', 'an opening: refused, nothing asked, its status logged'),
+    ('S266', 'src/door.ts', "safeLog('mirrorFailed');\n    return { statusCode: 502 };",
+     "safeLog('mirrorFailed');\n    return { statusCode: 500 };",
+     'test', 'a mirror: the model failing: 502 and a code'),
+    ('S267', 'src/door.ts', "safeLog('openingFailed');\n    return { statusCode: 502 };",
+     "safeLog('openingFailed');\n    return { statusCode: 500 };",
+     'test', 'an opening: the model failing: 502 and a code'),
+    ('S268', 'src/handler.ts', "instructionsFor('mirror', all(), letters)", "instructionsFor('opening', all(), letters)",
+     'test', 'the mirror and the opening each get their letter only'),
+    ('S269', 'src/handler.ts', "instructionsFor('opening', all(), letters)", "instructionsFor('mirror', all(), letters)",
+     'test', 'the mirror and the opening each get their letter only'),
+    ('S270', 'src/handler.ts', "'stand-in-opening': standInOpeningCaller,", "'stand-in-opening': standInMirrorCaller || standInOpeningCaller,",
+     'test', "the opening: the opening's stand-in asks its first question"),
+    ('S271', 'src/models.ts', "mirror: 'stand-in-mirror',", "mirror: 'stand-in',",
+     'test', 'the models are switched off: every step has its stand-in'),
+    ('S272', 'src/models.ts', 'const caller = deps.callers[choice.model];', 'const caller = deps.callers[choice.model] ?? standInCaller;',
+     'test', 'a model with no caller: the call fails, nothing logged'),
+    ('S273', 'src/reading.ts', '{ request: { lang, dreams, kept, turns } }', '{ request: { lang, dreams, kept } }',
+     'test', "a night's turns go with it, in order and whole"),
+    ('S274', 'src/reading.ts', '? { refused: 400 } :', '? { request: { lang, dreams, kept } } :',
+     'test', "a night's turns go with it, in order and whole"),
+    ('S275', 'src/reading.ts', "'kept', 'turns']);", "'kept']);",
+     'test', "a night's turns go with it, in order and whole"),
+    ('S276', 'src/safe-log.ts', "  'openingFailed',\n] as const;", '] as const;',
+     'check', 'src/door.ts'),
 ]
 
 
~~~~

Checks: `npm run check` clean; `npm test`: `ℹ tests 245`, `ℹ fail 0`. Rows S199 and S223 to S276, with every
existing row on the nine changed `src/` files and S1 to S3 and S161: `134 run, 134 caught` (eight first missed or did not apply, all repaired in the rows, not the code: S152, S199 and S222 followed the moved lines; S202 named the test that still sees it; S237, S241, S258 and S270 left a name unused or changed nothing, and were rewritten to break behaviour).

Commit:

```
git add server/src server/test tool/server_mutations.py && git commit -m "$(cat <<'EOF'
Server: POST /mirror and POST /opening with their stand-ins, the opening's order in code; the readings take the turns (D164)

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
EOF
)"
```

### Task 4 · App: the night file version 4, the opening kept in the night (D164 item 2; storage change)

Changed: `app/lib/journal/night.dart`, `app/lib/journal/journal.dart`; tests `app/test/journal/night_test.dart`,
`app/test/journal/journal_store_test.dart`, `app/test/readings/readings_test.dart`; rows in `tool/app_mutations.py`.

In plain words: a night's file becomes version 4. It gains one field, `opening`: null before Start Interpretation
and after a failed one; while the mirror is being corrected, `{"mirror": [the read-back as it stands], "turns": [],
"now": false}`; after "Looks right", `{"mirror": null, "turns": [...], "now": ...}`, each turn
`{"kind", "line", "image", "answer"}` (`kind` one of `stoodOut`, `question`, `stance`, `asking`, `bridge`; `line`
null where the founder's stand-in for its kind shows; `image` only on a bridge, and always on a bridge whose line is
the stand-in; `answer` null only on the last turn, asked and not yet answered); `now`: Interpret Now was chosen. A
question always has its line. A read night keeps the opening it was read with (C2; D164 item 2), past the mirror.
The calls' counts (`usage`) may now sit beside an opening as well as beside readings. Versions 1, 2 and 3 still
read, with no opening and nothing else changed, and are written as version 4 when next saved; an opening in a
version 1 to 3 file, or a misshapen one in version 4, makes the file unreadable (`decodeNight` null, the night
skipped with `journalFileSkipped` as before, its file untouched). `Journal.keepOpening(id, opening, {usage,
dreams})` keeps an opening in an unread night (null drops it, and its counts with it); with `dreams`, the mirror is
confirmed: the night's told dreams become those, its waiting recordings after them in their order. A read night is
left as it is. `keepReadings` gains `opening:`.

Test first: the tests alone, `92 issues found`, `+825 -6` (measured on the replay). Then the block:

**The block:**

~~~~diff
diff --git a/app/lib/journal/journal.dart b/app/lib/journal/journal.dart
--- a/app/lib/journal/journal.dart
+++ b/app/lib/journal/journal.dart
@@ -127,10 +127,24 @@ final class Journal {
   }
 
   /// Keeps [readings] in night [id], which is then read (D155 item 2), with
-  /// their calls' [usage] where kept (head's message 34); a night already
-  /// read keeps its first. Returns whether the night was there.
-  Future<bool> keepReadings(String id, List<Reading> readings, {List<ModelUsage>? usage}) =>
-      _store.update(id, (n) => n.readings == null ? n.withReadings(readings, usage: usage) : n);
+  /// the [opening] they were read with (D164 item 2) and their calls'
+  /// [usage] where kept (head's message 34); a night already read keeps its
+  /// first. Returns whether the night was there.
+  Future<bool> keepReadings(String id, List<Reading> readings, {Opening? opening, List<ModelUsage>? usage}) =>
+      _store.update(
+          id, (n) => n.readings == null ? n.withOpening(opening).withReadings(readings, usage: usage) : n);
+
+  /// Keeps [opening] in unread night [id] (D164 item 2), null to drop it,
+  /// with the calls' [usage] where kept; with [dreams], the mirror is
+  /// confirmed: the night's told dreams become [dreams], its waiting
+  /// recordings after them in their order. A read night keeps the opening
+  /// it was read with. Returns whether the night was there.
+  Future<bool> keepOpening(String id, Opening? opening, {List<ModelUsage>? usage, List<String>? dreams}) =>
+      _store.update(id, (n) {
+        if (n.readings != null) return n;
+        final entries = dreams == null ? n.entries : [for (final d in dreams) Told(d), ...n.entries.whereType<Waiting>()];
+        return n.withEntries(entries).withOpening(opening, usage: usage);
+      });
 
   /// Night [id]'s personal painting, or null while it has none (D162).
   Future<Uint8List?> painting(String id) => _store.painting(id);
diff --git a/app/lib/journal/night.dart b/app/lib/journal/night.dart
--- a/app/lib/journal/night.dart
+++ b/app/lib/journal/night.dart
@@ -6,8 +6,12 @@
 // Q2): a dream may be a recording that waits on the phone to be turned
 // into text. Version 3 (D155 item 2): a read night holds its readings,
 // an unread one null; and, beside them, each model call's counts and cost
-// (head's message 34), in the builds that keep them, else null. Version 1
-// and 2 files still read, unread, and are written as version 3 when next
+// (head's message 34), in the builds that keep them, else null. Version 4
+// (D164 item 2): the night holds its opening (the mirror being corrected,
+// then each turn asked and the dreamer's answer to it), null before Start
+// Interpretation and after a failed one; the calls may sit beside an
+// opening as well as beside readings. Version 1 to 3 files still read,
+// with no opening, as they were, and are written as version 4 when next
 // saved.
 import 'dart:convert';
 import 'dart:math';
@@ -17,11 +21,12 @@ import 'package:flutter/foundation.dart';
 import '../words/lines.g.dart' show Lang;
 
 /// The file format's version, written in every night's file.
-const formatVersion = 3;
+const formatVersion = 4;
 
 /// The versions before it, still read (docs/workflow.md (c)).
 const _firstVersion = 1;
 const _secondVersion = 2;
+const _thirdVersion = 3;
 
 /// At most three readings a night (L3).
 const maxReadings = 3;
@@ -31,7 +36,10 @@ const _waitingKeys = {'waiting', 'from'};
 final _date = RegExp(r'^(\d{4})-(\d{2})-(\d{2})$');
 const _keys = {'version', 'id', 'firstRecorded', 'date', 'closes', 'lang', 'name', 'dreams'};
 const _readKeys = {..._keys, 'readings', 'usage'};
+const _openingKeys = {..._readKeys, 'opening'};
 const _readingKeys = {'lens', 'text'};
+const _openKeys = {'mirror', 'turns', 'now'};
+const _turnKeys = {'kind', 'line', 'image', 'answer'};
 const _usageKeys = {'step', 'model', 'input', 'output', 'cacheRead', 'cacheWrite', 'cost'};
 
 /// A new night's id: 128 bits from the system's secure source, as 32 hex
@@ -189,10 +197,89 @@ final class ModelUsage {
   int get hashCode => Object.hashAll(toJson().values);
 }
 
+/// What the opening asks, in its order (O12; main-path.md, The Opening):
+/// what stood out, a question, the stance, the asking, the bridge.
+enum TurnKind { stoodOut, question, stance, asking, bridge }
+
+bool _blank(String text) => text.trim().isEmpty;
+
+/// One turn of the opening: what the app asked and the dreamer's answer.
+/// [line] is the composed line, or null where the founder's stand-in for
+/// its kind shows (W1, W3, W4, W5); a question always has its line. Only a
+/// bridge has an [image], the word W5 names, and it has one when its line
+/// is the stand-in. [answer] is null while it waits for one.
+final class Turn {
+  Turn(this.kind, {this.line, this.image, this.answer}) {
+    if (line != null && _blank(line!) || kind == TurnKind.question && line == null) throw ArgumentError('line');
+    if (image != null && (kind != TurnKind.bridge || _blank(image!))) throw ArgumentError('image');
+    if (kind == TurnKind.bridge && line == null && image == null) throw ArgumentError('image');
+    if (answer != null && _blank(answer!)) throw ArgumentError('answer');
+  }
+
+  final TurnKind kind;
+  final String? line;
+  final String? image;
+  final String? answer;
+
+  /// The same turn, answered with [answer].
+  Turn withAnswer(String answer) => Turn(kind, line: line, image: image, answer: answer);
+
+  Map<String, Object?> toJson() => {'kind': kind.name, 'line': line, 'image': image, 'answer': answer};
+
+  @override
+  bool operator ==(Object other) =>
+      other is Turn && other.kind == kind && other.line == line && other.image == image && other.answer == answer;
+
+  @override
+  int get hashCode => Object.hash(kind, line, image, answer);
+}
+
+/// A night's opening (D164 item 2): while the mirror is corrected, its
+/// [mirror], the read-back as it stands, and no turn; once "Looks right",
+/// [mirror] is null and [turns] holds every turn asked, only the last
+/// waiting for its answer. [now]: Interpret Now was chosen.
+final class Opening {
+  Opening({List<String>? mirror, List<Turn> turns = const [], this.now = false})
+      : mirror = mirror == null ? null : List.unmodifiable(mirror),
+        turns = List.unmodifiable(turns) {
+    if (mirror != null && (mirror.isEmpty || mirror.any(_blank) || turns.isNotEmpty || now)) {
+      throw ArgumentError('mirror');
+    }
+    for (var i = 0; i < turns.length - 1; i++) {
+      if (turns[i].answer == null) throw ArgumentError('turns');
+    }
+  }
+
+  final List<String>? mirror;
+  final List<Turn> turns;
+  final bool now;
+
+  /// Whether the last turn asked waits for its answer.
+  bool get waiting => turns.isNotEmpty && turns.last.answer == null;
+
+  Map<String, Object?> toJson() => {
+    'mirror': mirror,
+    'turns': [for (final t in turns) t.toJson()],
+    'now': now,
+  };
+
+  @override
+  bool operator ==(Object other) =>
+      other is Opening &&
+      listEquals(other.mirror, mirror) &&
+      listEquals(other.turns, turns) &&
+      other.now == now;
+
+  @override
+  int get hashCode =>
+      Object.hash(switch (mirror) { null => null, final m => Object.hashAll(m) }, Object.hashAll(turns), now);
+}
+
 final class Night {
   /// A night of [dreams] told in words, or of [entries] (told or waiting);
-  /// never both. Read when it holds [readings], one to three; [usage] only
-  /// beside them.
+  /// never both. Read when it holds [readings], one to three; its
+  /// [opening] while it is read and after; [usage] only beside either. A
+  /// read night's opening is past the mirror.
   Night({
     required this.id,
     required this.firstRecorded,
@@ -203,11 +290,13 @@ final class Night {
     List<String> dreams = const [],
     List<Dream>? entries,
     List<Reading>? readings,
+    this.opening,
     List<ModelUsage>? usage,
   }) : entries = List.unmodifiable(entries ?? [for (final d in dreams) Told(d)]),
        readings = readings == null ? null : List.unmodifiable(readings),
        usage = usage == null ? null : List.unmodifiable(usage) {
-    if (usage != null && readings == null) throw ArgumentError('usage');
+    if (usage != null && readings == null && opening == null) throw ArgumentError('usage');
+    if (readings != null && opening?.mirror != null) throw ArgumentError('opening');
     if (entries != null && dreams.isNotEmpty) throw ArgumentError('dreams');
     if (readings != null && (readings.isEmpty || readings.length > maxReadings)) throw ArgumentError('readings');
     final audio = [for (final e in this.entries) if (e is Waiting) e.audio];
@@ -245,8 +334,12 @@ final class Night {
   /// Its readings, in the order given, once read; null while unread.
   final List<Reading>? readings;
 
-  /// The model calls that made its readings, where the build keeps them
-  /// (SoulDreams Dev, the founder's); else null.
+  /// Its opening, from Start Interpretation on (D164 item 2); null before,
+  /// and after a failed one.
+  final Opening? opening;
+
+  /// The model calls that made its opening and readings, where the build
+  /// keeps them (SoulDreams Dev, the founder's); else null.
   final List<ModelUsage>? usage;
 
   /// The dreams told in words, in order.
@@ -262,9 +355,11 @@ final class Night {
       name: name,
       entries: entries,
       readings: readings,
+      opening: opening,
       usage: usage);
 
-  /// The same night, read: holding [readings], and [usage] if kept.
+  /// The same night, read: holding [readings], and [usage] if kept; its
+  /// opening as it was.
   Night withReadings(List<Reading> readings, {List<ModelUsage>? usage}) => Night(
       id: id,
       firstRecorded: firstRecorded,
@@ -274,6 +369,20 @@ final class Night {
       name: name,
       entries: entries,
       readings: readings,
+      opening: opening,
+      usage: usage);
+
+  /// The same night holding [opening] and [usage] (both replaced).
+  Night withOpening(Opening? opening, {List<ModelUsage>? usage}) => Night(
+      id: id,
+      firstRecorded: firstRecorded,
+      date: date,
+      closes: closes,
+      lang: lang,
+      name: name,
+      entries: entries,
+      readings: readings,
+      opening: opening,
       usage: usage);
 
   /// The same night holding [dreams], all told, instead.
@@ -290,11 +399,12 @@ final class Night {
       other.name == name &&
       listEquals(other.entries, entries) &&
       listEquals(other.readings, readings) &&
+      other.opening == opening &&
       listEquals(other.usage, usage);
 
   @override
   int get hashCode => Object.hash(id, firstRecorded, date, closes, lang, name, Object.hashAll(entries),
-      switch (readings) { null => null, final r => Object.hashAll(r) },
+      switch (readings) { null => null, final r => Object.hashAll(r) }, opening,
       switch (usage) { null => null, final u => Object.hashAll(u) });
 }
 
@@ -321,6 +431,7 @@ Uint8List encodeNight(Night n) => utf8.encode(jsonEncode({
         final readings => [for (final r in readings) {'lens': r.lens, 'text': r.text}],
       },
       'usage': n.usage?.map((u) => u.toJson()).toList(),
+      'opening': n.opening?.toJson(),
     }));
 
 // One dream as its file holds it: words, or (from version 2) a waiting
@@ -352,8 +463,42 @@ Dream? _dreamOf(Object? x, int version) {
   return (readings,);
 }
 
-// A version-3 file's usage: (null,) for none; null when it is not a list of
-// whole calls, or held by an unread night.
+// One turn as its file holds it, or null when it is not one whole turn.
+Turn? _turnOf(Object? x) {
+  if (x is! Map<String, Object?> || !setEquals(x.keys.toSet(), _turnKeys)) return null;
+  if (x case {'kind': final String kind, 'line': final String? line, 'image': final String? image,
+      'answer': final String? answer}) {
+    final k = TurnKind.values.where((v) => v.name == kind).firstOrNull;
+    if (k == null) return null;
+    try {
+      return Turn(k, line: line, image: image, answer: answer);
+    } on ArgumentError {
+      return null;
+    }
+  }
+  return null;
+}
+
+// A version-4 file's opening: (null,) for none; null when it is not one
+// whole opening, or a read night's held at its mirror.
+(Opening?,)? _openingOf(Object? x, bool read) {
+  if (x == null) return (null,);
+  if (x is! Map<String, Object?> || !setEquals(x.keys.toSet(), _openKeys)) return null;
+  if (x case {'mirror': final List<Object?>? mirror, 'turns': final List<Object?> list, 'now': final bool now}) {
+    if (mirror != null && (read || mirror.any((m) => m is! String))) return null;
+    final turns = [for (final t in list) _turnOf(t)];
+    if (turns.contains(null)) return null;
+    try {
+      return (Opening(mirror: mirror?.cast<String>(), turns: turns.cast<Turn>(), now: now),);
+    } on ArgumentError {
+      return null;
+    }
+  }
+  return null;
+}
+
+// A version-3 or 4 file's usage: (null,) for none; null when it is not a
+// list of whole calls, or held by a night neither read nor opened.
 (List<ModelUsage>?,)? _usageOf(Object? x, bool read) {
   if (x == null) return (null,);
   if (x is! List<Object?> || !read) return null;
@@ -362,7 +507,7 @@ Dream? _dreamOf(Object? x, int version) {
 }
 
 /// The night in [bytes], or null when they are not a whole night of
-/// version 1, 2 or 3. Nothing is guessed or repaired.
+/// version 1, 2, 3 or 4. Nothing is guessed or repaired.
 Night? decodeNight(Uint8List bytes) {
   final Object? json;
   try {
@@ -371,8 +516,14 @@ Night? decodeNight(Uint8List bytes) {
     return null;
   }
   if (json is! Map<String, Object?>) return null;
-  // Only version 3 holds the readings' field (D155 item 2).
-  if (!setEquals(json.keys.toSet(), json['version'] == formatVersion ? _readKeys : _keys)) return null;
+  // Only versions 3 and 4 hold the readings' field (D155 item 2), and only
+  // version 4 the opening's (D164 item 2).
+  final keys = switch (json['version']) {
+    formatVersion => _openingKeys,
+    _thirdVersion => _readKeys,
+    _ => _keys,
+  };
+  if (!setEquals(json.keys.toSet(), keys)) return null;
   if (json
       case {
         'version': final int version,
@@ -388,7 +539,9 @@ Night? decodeNight(Uint8List bytes) {
     final shut = DateTime.tryParse(closes);
     final d = _date.firstMatch(date);
     final language = Lang.values.where((l) => l.name == lang).firstOrNull;
-    if (version != formatVersion && version != _secondVersion && version != _firstVersion) return null;
+    if (version != formatVersion && version != _thirdVersion && version != _secondVersion && version != _firstVersion) {
+      return null;
+    }
     if (!_id.hasMatch(id) || at == null || !at.isUtc || d == null || language == null) return null;
     if (shut == null || !shut.isUtc || !shut.isAfter(at) || shut.difference(at) > maxOpen) return null;
     final (y, m, day) = (int.parse(d[1]!), int.parse(d[2]!), int.parse(d[3]!));
@@ -397,9 +550,11 @@ Night? decodeNight(Uint8List bytes) {
     if (entries.contains(null)) return null;
     final audio = [for (final e in entries) if (e is Waiting) e.audio];
     if (audio.toSet().length != audio.length) return null;
-    final read = version == formatVersion ? _readingsOf(json['readings']) : (null,);
+    final read = version >= _thirdVersion ? _readingsOf(json['readings']) : (null,);
     if (read == null) return null;
-    final used = version == formatVersion ? _usageOf(json['usage'], read.$1 != null) : (null,);
+    final opened = version == formatVersion ? _openingOf(json['opening'], read.$1 != null) : (null,);
+    if (opened == null) return null;
+    final used = version >= _thirdVersion ? _usageOf(json['usage'], read.$1 != null || opened.$1 != null) : (null,);
     if (used == null) return null;
     return Night(
       id: id,
@@ -410,6 +565,7 @@ Night? decodeNight(Uint8List bytes) {
       name: name,
       entries: entries.cast<Dream>(),
       readings: read.$1,
+      opening: opened.$1,
       usage: used.$1,
     );
   }
diff --git a/app/test/journal/journal_store_test.dart b/app/test/journal/journal_store_test.dart
--- a/app/test/journal/journal_store_test.dart
+++ b/app/test/journal/journal_store_test.dart
@@ -120,14 +120,16 @@ void main() {
   });
 
   // docs/workflow.md (c); D155 item 2: a journal of an older version reads
-  // whole and unread; a save rewrites only the night saved, as version 3.
-  for (final version in [1, 2]) {
+  // whole, as it was; a save rewrites only the night saved, as version 4.
+  for (final version in [1, 2, 3]) {
     test('a version-$version journal reads whole; one save rewrites one night', () async {
       final nights = nightsFromFixtures();
       await files.open();
       for (final n in nights) {
         final json = {...jsonDecode(utf8.decode(encodeNight(n))) as Map<String, Object?>, 'version': version};
-        await files.write(JournalStore.fileOf(n.id), utf8.encode(jsonEncode(json..remove('readings')..remove('usage'))));
+        json.remove('opening');
+        if (version < 3) json..remove('readings')..remove('usage');
+        await files.write(JournalStore.fileOf(n.id), utf8.encode(jsonEncode(json)));
       }
       final before = files.everything();
       final store = await JournalStore.open(files);
@@ -142,7 +144,7 @@ void main() {
       for (final n in nights) {
         final name = JournalStore.fileOf(n.id);
         if (n == nights[1]) {
-          expect(jsonDecode(utf8.decode(after[name]!))['version'], 3);
+          expect(jsonDecode(utf8.decode(after[name]!))['version'], 4);
         } else {
           expect(listEquals(after[name], before[name]), isTrue, reason: name);
         }
@@ -229,7 +231,7 @@ void main() {
     final (kept, old, damaged, loose) = ('1' * 32, '2' * 32, '3' * 32, '4' * 32);
     await files.write(JournalStore.fileOf(first.id), encodeNight(first.withEntries([Waiting(kept), Waiting(old, 64)])));
     final unreadable = utf8.decode(encodeNight(second.withEntries([Waiting(damaged)])));
-    final damagedBytes = utf8.encode(unreadable.replaceFirst('"version":3', '"version":4'));
+    final damagedBytes = utf8.encode(unreadable.replaceFirst('"version":4', '"version":5'));
     await files.write(JournalStore.fileOf(second.id), damagedBytes);
     for (final name in [
       JournalStore.audioOf(kept, 0),
@@ -396,7 +398,7 @@ void main() {
       'night-${'b' * 32}.json': Uint8List.fromList([0xff, 0xfe, 0x00]),
       'night-${'c' * 32}.json': wrongId,
       // Under its own id, so only the damage (an unknown version) refuses it.
-      JournalStore.fileOf(third.id): utf8.encode(utf8.decode(encodeNight(third)).replaceFirst('"version":3', '"version":4')),
+      JournalStore.fileOf(third.id): utf8.encode(utf8.decode(encodeNight(third)).replaceFirst('"version":4', '"version":5')),
     };
     for (final MapEntry(:key, :value) in bad.entries) {
       await files.write(key, value);
diff --git a/app/test/journal/night_test.dart b/app/test/journal/night_test.dart
--- a/app/test/journal/night_test.dart
+++ b/app/test/journal/night_test.dart
@@ -1,5 +1,5 @@
-// A night and its file format: version 3 written, versions 1 and 2 still
-// read (D49 b; D92, D93 Q2; D155 item 2; docs/workflow.md (c)).
+// A night and its file format: version 4 written, versions 1 to 3 still
+// read (D49 b; D92, D93 Q2; D155 item 2; D164 item 2; docs/workflow.md (c)).
 import 'dart:convert';
 import 'dart:math';
 import 'dart:typed_data';
@@ -16,10 +16,22 @@ Uint8List bytesOf(Map<String, Object?> json) => utf8.encode(jsonEncode(json));
 
 /// The night as a version-1 file held it: the same fields, version 1, the
 /// dreams as words only, no readings or usage.
-Uint8List versionOne(Night n) => bytesOf({...fields(n), 'version': 1}..remove('readings')..remove('usage'));
+Uint8List versionOne(Night n) =>
+    bytesOf({...fields(n), 'version': 1}..remove('readings')..remove('usage')..remove('opening'));
 
 /// The night as a version-2 file held it: version 2, no readings or usage.
-Uint8List versionTwo(Night n) => bytesOf({...fields(n), 'version': 2}..remove('readings')..remove('usage'));
+Uint8List versionTwo(Night n) =>
+    bytesOf({...fields(n), 'version': 2}..remove('readings')..remove('usage')..remove('opening'));
+
+/// The night as a version-3 file held it: version 3, no opening.
+Uint8List versionThree(Night n) => bytesOf({...fields(n), 'version': 3}..remove('opening'));
+
+/// An opening made up for the tests: placeholders, never a dreamer's words.
+Opening opening({bool answered = true}) => Opening(turns: [
+  Turn(TurnKind.stoodOut, answer: '[stood out]'),
+  Turn(TurnKind.question, line: '[question]', answer: '[answer]'),
+  Turn(TurnKind.bridge, image: '[image]', answer: answered ? '[bridge]' : null),
+]);
 
 /// One model call's counts, made up for the tests.
 ModelUsage call([int input = 1200]) => ModelUsage(
@@ -46,13 +58,14 @@ void main() {
     }
   });
 
-  test('the file holds exactly the version-3 fields', () {
+  test('the file holds exactly the version-4 fields', () {
     final n = nightsFromFixtures().first;
     final json = fields(n);
     expect(json.keys.toSet(),
-        {'version', 'id', 'firstRecorded', 'date', 'closes', 'lang', 'name', 'dreams', 'readings', 'usage'});
-    expect(json['version'], 3);
+        {'version', 'id', 'firstRecorded', 'date', 'closes', 'lang', 'name', 'dreams', 'readings', 'usage', 'opening'});
+    expect(json['version'], 4);
     expect(json['readings'], isNull);
+    expect(json['opening'], isNull);
     expect(json['usage'], isNull);
     expect(json['id'], n.id);
     expect(json['firstRecorded'], '2026-10-12T06:40:00.000Z');
@@ -64,7 +77,7 @@ void main() {
 
   // docs/workflow.md (c): the old format loads, and the new one loses
   // nothing; every night, dream and field counted before and after.
-  test('every version-1 night reads whole and saves as version 3', () {
+  test('every version-1 night reads whole and saves as version 4', () {
     final nights = nightsFromFixtures();
     var dreams = 0;
     for (final n in nights) {
@@ -73,10 +86,11 @@ void main() {
       expect(read, n);
       expect(read!.readings, isNull);
       final saved = fields(read);
-      expect(saved['version'], 3);
-      expect(saved.keys.toSet(), {...old.keys, 'readings', 'usage'});
+      expect(saved['version'], 4);
+      expect(saved.keys.toSet(), {...old.keys, 'readings', 'usage', 'opening'});
       expect(saved['readings'], isNull);
       expect(saved['usage'], isNull);
+      expect(saved['opening'], isNull);
       for (final key in old.keys.where((k) => k != 'version')) {
         expect(saved[key], old[key], reason: '${n.id} $key');
       }
@@ -89,8 +103,8 @@ void main() {
 
   // docs/workflow.md (c), D155 item 2: every version-2 night, waiting
   // recordings among its dreams, reads whole and unread, and saves as
-  // version 3 losing nothing; every night, dream and field counted.
-  test('every version-2 night reads whole, unread, and saves as version 3', () {
+  // version 4 losing nothing; every night, dream and field counted.
+  test('every version-2 night reads whole, unread, and saves as version 4', () {
     final nights = [
       for (final (i, n) in nightsFromFixtures().indexed)
         i.isEven ? n : n.withEntries([...n.entries, Waiting(audioA, 2 * i)]),
@@ -104,8 +118,9 @@ void main() {
       expect(read, n);
       expect(read!.readings, isNull);
       final saved = fields(read);
-      expect(saved['version'], 3);
-      expect(saved.keys.toSet(), {...old.keys, 'readings', 'usage'});
+      expect(saved['version'], 4);
+      expect(saved.keys.toSet(), {...old.keys, 'readings', 'usage', 'opening'});
+      expect(saved['opening'], isNull);
       for (final key in old.keys.where((k) => k != 'version')) {
         expect(saved[key], old[key], reason: '${n.id} $key');
       }
@@ -117,6 +132,161 @@ void main() {
     expect(waiting, nights.length ~/ 2);
   });
 
+  // docs/workflow.md (c), D164 item 2: every version-3 night, read or not,
+  // with its calls or not, reads whole and saves as version 4 with no
+  // opening, losing nothing; every night, dream, reading and call counted.
+  test('every version-3 night reads whole and saves as version 4', () {
+    final nights = [
+      for (final (i, n) in nightsFromFixtures().indexed)
+        switch (i % 3) {
+          0 => n,
+          1 => n.withReadings(readings),
+          _ => n.withEntries([...n.entries, Waiting(audioA)]).withReadings(readings.take(1).toList(), usage: [call(i)]),
+        },
+    ];
+    var (dreams, kept, calls) = (0, 0, 0);
+    for (final n in nights) {
+      final old = jsonDecode(utf8.decode(versionThree(n))) as Map<String, Object?>;
+      expect(old['version'], 3);
+      final back = decodeNight(versionThree(n));
+      expect(back, n);
+      expect(back!.opening, isNull);
+      final saved = fields(back);
+      expect(saved['version'], 4);
+      expect(saved.keys.toSet(), {...old.keys, 'opening'});
+      expect(saved['opening'], isNull);
+      for (final key in old.keys.where((k) => k != 'version')) {
+        expect(saved[key], old[key], reason: '${n.id} $key');
+      }
+      dreams += back.entries.length;
+      kept += back.readings?.length ?? 0;
+      calls += back.usage?.length ?? 0;
+    }
+    expect(nights.length, inventedNights().length);
+    expect(dreams, inventedNights().fold<int>(0, (sum, n) => sum + n.dreams.length) + 1);
+    expect(kept, 7);
+    expect(calls, 1);
+  });
+
+  test('an opening in a version-1, 2 or 3 file is refused', () {
+    final json = fields(nightsFromFixtures().first.withOpening(opening()));
+    for (final version in [1, 2, 3]) {
+      expect(decodeNight(bytesOf({...json, 'version': version})), isNull, reason: '$version');
+    }
+    expect(decodeNight(bytesOf({...json, 'version': 4})), isNotNull);
+  });
+
+  test('an opening in progress keeps every turn through its file', () {
+    final n = nightsFromFixtures().first.withOpening(opening(answered: false), usage: [call()]);
+    expect(fields(n)['opening'], {
+      'mirror': null,
+      'turns': [
+        {'kind': 'stoodOut', 'line': null, 'image': null, 'answer': '[stood out]'},
+        {'kind': 'question', 'line': '[question]', 'image': null, 'answer': '[answer]'},
+        {'kind': 'bridge', 'line': null, 'image': '[image]', 'answer': null},
+      ],
+      'now': false,
+    });
+    final read = decodeNight(encodeNight(n))!;
+    expect(read, n);
+    expect(read.opening, opening(answered: false));
+    expect(read.readings, isNull);
+    expect(read.usage, [call()]);
+    expect(read == n.withOpening(opening(), usage: [call()]), isFalse);
+    expect(read == n.withOpening(opening(answered: false)), isFalse);
+  });
+
+  test('the mirror being corrected is kept, and only before any turn', () {
+    final mirror = Opening(mirror: ['[one]', '[two]']);
+    final n = nightsFromFixtures().first.withOpening(mirror);
+    expect(fields(n)['opening'], {'mirror': ['[one]', '[two]'], 'turns': <Object?>[], 'now': false});
+    expect(decodeNight(encodeNight(n)), n);
+    expect(() => Opening(mirror: ['[one]'], turns: [Turn(TurnKind.stoodOut)]),
+        throwsA(isA<ArgumentError>().having((e) => e.message, 'message', 'mirror')));
+    expect(() => Opening(mirror: []), throwsA(isA<ArgumentError>().having((e) => e.message, 'message', 'mirror')));
+    expect(() => Opening(mirror: [' ']), throwsA(isA<ArgumentError>().having((e) => e.message, 'message', 'mirror')));
+    expect(() => Opening(mirror: ['[one]'], now: true), throwsArgumentError);
+  });
+
+  test('a read night keeps its opening beside its readings', () {
+    final n = nightsFromFixtures().first.withOpening(opening()).withReadings(readings, usage: [call()]);
+    expect(n.opening, opening());
+    final read = decodeNight(encodeNight(n))!;
+    expect(read, n);
+    expect(read.opening, opening());
+    expect(read.withDreams(['y']).opening, opening());
+    final now = Opening(turns: [Turn(TurnKind.stoodOut)], now: true);
+    expect(decodeNight(encodeNight(n.withOpening(now)))!.opening!.now, isTrue);
+    expect(now == Opening(turns: [Turn(TurnKind.stoodOut)]), isFalse);
+    expect(() => n.withOpening(Opening(mirror: ['[one]'])), throwsA(isA<ArgumentError>().having((e) => e.message, 'message', 'opening')));
+  });
+
+  test('a turn: a question needs its line, a bridge its image', () {
+    expect(() => Turn(TurnKind.question), throwsA(isA<ArgumentError>().having((e) => e.message, 'message', 'line')));
+    expect(() => Turn(TurnKind.stance, line: ''), throwsA(isA<ArgumentError>().having((e) => e.message, 'message', 'line')));
+    expect(() => Turn(TurnKind.stance, image: '[x]'), throwsA(isA<ArgumentError>().having((e) => e.message, 'message', 'image')));
+    expect(() => Turn(TurnKind.bridge), throwsA(isA<ArgumentError>().having((e) => e.message, 'message', 'image')));
+    expect(() => Turn(TurnKind.bridge, image: ' '), throwsA(isA<ArgumentError>().having((e) => e.message, 'message', 'image')));
+    expect(() => Turn(TurnKind.asking, answer: ' '), throwsA(isA<ArgumentError>().having((e) => e.message, 'message', 'answer')));
+    expect(Turn(TurnKind.bridge, line: '[line]').image, isNull);
+    expect(Turn(TurnKind.asking, answer: '[a]').withAnswer('[b]'), Turn(TurnKind.asking, answer: '[b]'));
+  });
+
+  test('only the last turn may wait for its answer', () {
+    expect(() => Opening(turns: [Turn(TurnKind.stoodOut), Turn(TurnKind.stance)]),
+        throwsA(isA<ArgumentError>().having((e) => e.message, 'message', 'turns')));
+    expect(Opening(turns: [Turn(TurnKind.stoodOut, answer: '[a]'), Turn(TurnKind.stance)]).waiting, isTrue);
+    expect(opening().waiting, isFalse);
+    expect(() => opening().turns.add(Turn(TurnKind.stance)), throwsUnsupportedError);
+    expect(() => Opening(mirror: ['[one]']).mirror!.add('x'), throwsUnsupportedError);
+  });
+
+  test('usage beside an opening alone is kept; with neither, refused', () {
+    final n = nightsFromFixtures().first;
+    expect(n.withOpening(opening(), usage: [call()]).usage, [call()]);
+    expect(() => n.withOpening(null, usage: [call()]), throwsA(isA<ArgumentError>().having((e) => e.message, 'message', 'usage')));
+    expect(n.withOpening(opening(), usage: [call()]).withOpening(null).usage, isNull);
+  });
+
+  test('a misshapen opening decodes to null', () {
+    final good = fields(nightsFromFixtures().first);
+    final turn = {'kind': 'stoodOut', 'line': null, 'image': null, 'answer': '[a]'};
+    Map<String, Object?> o(List<Object?> turns, {Object? mirror, Object? now = false}) =>
+        {'mirror': mirror, 'turns': turns, 'now': now};
+    for (final (i, x) in <Object?>[
+      <Object?>[],
+      '[x]',
+      {'turns': [turn], 'now': false},
+      {...o([turn]), 'extra': 1},
+      o([turn], now: null),
+      o([turn], now: 1),
+      o([], mirror: []),
+      o([], mirror: [''] ),
+      o([], mirror: [7]),
+      o([], mirror: '[x]'),
+      o([turn], mirror: ['[x]']),
+      o([], mirror: ['[x]'], now: true),
+      o([{...turn, 'kind': 'press'}]),
+      o([{...turn, 'kind': 0}]),
+      o([{...turn}..remove('image')]),
+      o([{...turn, 'extra': 1}]),
+      o([{...turn, 'answer': ''}]),
+      o([{...turn, 'answer': 7}]),
+      o([{...turn, 'line': ''}]),
+      o([{...turn, 'image': '[x]'}]),
+      o([{...turn, 'kind': 'question'}]),
+      o([{...turn, 'kind': 'bridge'}]),
+      o([{...turn, 'answer': null}, turn]),
+      o(['[x]']),
+      o([turn, turn], now: 'yes'),
+    ].indexed) {
+      expect(decodeNight(bytesOf({...good, 'opening': x})), isNull, reason: 'case $i');
+    }
+    expect(decodeNight(bytesOf({...good, 'opening': o([turn])}))!.opening, Opening(turns: [Turn(TurnKind.stoodOut, answer: '[a]')]));
+    final read = fields(nightsFromFixtures().first.withReadings(readings));
+    expect(decodeNight(bytesOf({...read, 'opening': o([], mirror: ['[x]'])})), isNull);
+  });
+
   test('a read night keeps its readings, in order, through its file', () {
     final n = nightsFromFixtures().first.withReadings(readings);
     expect(fields(n)['readings'], [
@@ -187,11 +357,13 @@ void main() {
   });
 
   test('readings in a version-1 or version-2 file are refused', () {
-    final read = fields(nightsFromFixtures().first.withReadings(readings));
+    // Without the opening's field, so only the readings' can refuse them.
+    final read = fields(nightsFromFixtures().first.withReadings(readings))..remove('opening');
     expect(decodeNight(bytesOf({...read, 'version': 1})), isNull);
     expect(decodeNight(bytesOf({...read, 'version': 2})), isNull);
     expect(decodeNight(bytesOf({...read, 'version': 2, 'readings': null})), isNull);
     expect(decodeNight(bytesOf({...read, 'version': 3})), isNotNull);
+    expect(decodeNight(bytesOf({...read, 'version': 4, 'opening': null})), isNotNull);
   });
 
   test('misshapen readings decode to null', () {
@@ -286,7 +458,7 @@ void main() {
     );
   });
 
-  test('not a night of version 1, 2 or 3: null', () {
+  test('not a night of version 1, 2, 3 or 4: null', () {
     final good = fields(nightsFromFixtures().first);
     Map<String, Object?> without(String key) => {...good}..remove(key);
     Map<String, Object?> with_(String key, Object? value) => {...good, key: value};
@@ -297,14 +469,15 @@ void main() {
       bytesOf(without('dreams')),
       bytesOf(with_('extra', 1)),
       bytesOf(with_('version', 0)),
-      bytesOf(with_('version', 4)),
+      bytesOf(with_('version', 5)),
       bytesOf(without('readings')),
       bytesOf(without('usage')),
+      bytesOf(without('opening')),
       bytesOf(with_('version', '2')),
       // The version check itself: the version-2 keys, so only an unknown
       // version can refuse them (the cases above fail the key set first).
-      bytesOf({...without('readings')..remove('usage'), 'version': 0}),
-      bytesOf({...without('readings')..remove('usage'), 'version': 4}),
+      bytesOf({...without('readings')..remove('usage')..remove('opening'), 'version': 0}),
+      bytesOf({...without('readings')..remove('usage')..remove('opening'), 'version': 5}),
       bytesOf(with_('id', 'ABC')),
       bytesOf(with_('firstRecorded', '2026-10-12T06:40:00.000')),
       bytesOf(with_('firstRecorded', 'tomorrow')),
diff --git a/app/test/readings/readings_test.dart b/app/test/readings/readings_test.dart
--- a/app/test/readings/readings_test.dart
+++ b/app/test/readings/readings_test.dart
@@ -347,6 +347,47 @@ void main() {
       expect((await journal.night(nights[0].id))!.readings, readings);
       expect(await journal.keepReadings('f' * 32, readings), isFalse);
     });
+
+    // D164 item 2: the opening kept in the night, written whole each time.
+    test('keepOpening: kept in an unread night, with its calls', () async {
+      final o = Opening(turns: [Turn(TurnKind.stoodOut)]);
+      expect(await journal.keepOpening(nights[0].id, o, usage: usage), isTrue);
+      final kept = (await journal.night(nights[0].id))!;
+      expect(kept.opening, o);
+      expect(kept.usage, usage);
+      expect(kept.readings, isNull);
+      expect(await journal.keepOpening(nights[0].id, null), isTrue);
+      expect((await journal.night(nights[0].id))!.opening, isNull);
+      expect(await journal.keepOpening('f' * 32, o), isFalse);
+    });
+
+    test('keepOpening: the mirror confirmed, the dreams as corrected', () async {
+      final o = Opening(turns: [Turn(TurnKind.stoodOut)]);
+      expect(nights[3].dreams, hasLength(3));
+      expect(await journal.keepOpening(nights[3].id, o, dreams: ['[a]', '[b]']), isTrue);
+      final kept = (await journal.night(nights[3].id))!;
+      expect(kept.dreams, ['[a]', '[b]']);
+      expect(kept.opening, o);
+    });
+
+    test('keepOpening: the waiting recordings stay, after the corrected dreams', () async {
+      final store = await JournalStore.open(MemoryJournalFiles());
+      final j = Journal(store, zone: const FixedZone(1), random: Random(4));
+      final n = nights[3].withEntries([Waiting('e' * 32), ...nights[3].entries]);
+      await store.save(n);
+      expect(await j.keepOpening(n.id, Opening(turns: [Turn(TurnKind.stoodOut)]), dreams: ['[a]']), isTrue);
+      expect((await j.night(n.id))!.entries, [const Told('[a]'), Waiting('e' * 32)]);
+    });
+
+    test('keepOpening: a read night keeps the opening it was read with', () async {
+      final o = Opening(turns: [Turn(TurnKind.stoodOut, answer: '[a]')]);
+      await journal.keepReadings(nights[0].id, readings, opening: o);
+      expect(await journal.keepOpening(nights[0].id, null, dreams: ['[x]']), isTrue);
+      final read = (await journal.night(nights[0].id))!;
+      expect(read.opening, o);
+      expect(read.readings, readings);
+      expect(read.dreams, nights[0].dreams);
+    });
   });
 }
 
diff --git a/tool/app_mutations.py b/tool/app_mutations.py
--- a/tool/app_mutations.py
+++ b/tool/app_mutations.py
@@ -62,9 +62,9 @@ ROWS = [
      'if (night == null) {',
      'test/journal/journal_store_test.dart', 'an unreadable file is skipped with a code, never touched'),
     ('A7', 'lib/journal/night.dart',
-     '? _readKeys : _keys)) return null;',
-     '? _readKeys : _keys)) {}',
-     'test/journal/night_test.dart', 'not a night of version 1, 2 or 3: null'),
+     'if (!setEquals(json.keys.toSet(), keys)) return null;',
+     'if (!setEquals(json.keys.toSet(), keys)) {}',
+     'test/journal/night_test.dart', 'not a night of version 1, 2, 3 or 4: null'),
     ('A8', 'lib/journal/self_check.dart',
      '    if (!p.excluded || !p.folderComplete || !p.fileComplete) return _failed(step);\n',
      '',
@@ -833,9 +833,9 @@ ROWS = [
      '',
      'test/journal/pages/typing_page_test.dart', 'a refused microphone shows MP·63, logs a code'),
     ('A148', 'lib/journal/night.dart',
-     ' && version != _secondVersion && version != _firstVersion) return null;\n',
-     ' && version != _secondVersion) return null;\n',
-     'test/journal/night_test.dart', 'every version-1 night reads whole and saves as version 3'),
+     ' && version != _secondVersion && version != _firstVersion) {',
+     ' && version != _secondVersion) {',
+     'test/journal/night_test.dart', 'every version-1 night reads whole and saves as version 4'),
     ('A149', 'lib/journal/night.dart',
      'if (version == _firstVersion || x is! Map',
      'if (x is! Map',
@@ -843,7 +843,7 @@ ROWS = [
     ('A150', 'lib/journal/night.dart',
      "      'version': formatVersion,",
      "      'version': 1,",
-     'test/journal/night_test.dart', 'the file holds exactly the version-3 fields'),
+     'test/journal/night_test.dart', 'the file holds exactly the version-4 fields'),
     ('A151', 'lib/journal/night.dart',
      '    if (audio.toSet().length != audio.length) return null;\n',
      '',
@@ -3401,17 +3401,17 @@ ROWS = [
      'test/feedback/feedback_test.dart', 'invisible characters only count as blank: nothing, nothing sent (D156)'),
     # The night's file, version 3: its readings (D155 item 2).
     ('A839', 'lib/journal/night.dart',
-     ' && version != _secondVersion && version != _firstVersion) return null;\n',
-     ' && version != _firstVersion) return null;\n',
-     'test/journal/night_test.dart', 'every version-2 night reads whole, unread, and saves as version 3'),
+     ' && version != _secondVersion && version != _firstVersion) {',
+     ' && version != _firstVersion) {',
+     'test/journal/night_test.dart', 'every version-2 night reads whole, unread, and saves as version 4'),
     ('A840', 'lib/journal/night.dart',
-     "json['version'] == formatVersion ? _readKeys : _keys)) return null;",
-     "(json.containsKey('readings') ? _readKeys : _keys))) return null;",
+     '    _thirdVersion => _readKeys,\n    _ => _keys,',
+     "    _ => json.containsKey('readings') ? _readKeys : _keys,",
      'test/journal/night_test.dart', 'readings in a version-1 or version-2 file are refused'),
     ('A841', 'lib/journal/night.dart',
-     "json['version'] == formatVersion ? _readKeys : _keys)) return null;",
-     "json['version'] == formatVersion ? _readKeys : _readKeys)) return null;",
-     'test/journal/night_test.dart', 'every version-2 night reads whole, unread, and saves as version 3'),
+     '    _ => _keys,\n  };',
+     '    _ => _readKeys,\n  };',
+     'test/journal/night_test.dart', 'every version-2 night reads whole, unread, and saves as version 4'),
     ('A842', 'lib/journal/night.dart',
      'x.isEmpty || x.length > maxReadings',
      'x.length > maxReadings',
@@ -3445,8 +3445,8 @@ ROWS = [
      '',
      'test/journal/night_test.dart', 'a read night keeps its readings, in order, through its file'),
     ('A850', 'lib/journal/night.dart',
-     '      entries: entries,\n      readings: readings,\n      usage: usage);\n\n  /// The same night, read',
-     '      entries: entries,\n      usage: usage);\n\n  /// The same night, read',
+     '      readings: readings,\n      opening: opening,\n      usage: usage);\n\n  /// The same night, read',
+     '      opening: opening,\n      usage: usage);\n\n  /// The same night, read',
      'test/journal/night_test.dart', 'a read night stays read when its dreams change'),
     ('A851', 'lib/journal/night.dart',
      'readings = readings == null ? null : List.unmodifiable(readings),',
@@ -3470,8 +3470,8 @@ ROWS = [
      'test/journal/night_test.dart', 'a bad lens, no words, or not one to three: refused'),
     # The night's file, version 3: each call's counts beside its readings (head's message 34).
     ('A856', 'lib/journal/night.dart',
-     "    if (usage != null && readings == null) throw ArgumentError('usage');\n",
-     '',
+     "readings == null && opening == null) throw ArgumentError('usage');",
+     "false) throw ArgumentError('usage');",
      'test/journal/night_test.dart', 'usage without readings, or a bad count, is refused'),
     ('A857', 'lib/journal/night.dart',
      "    if (step.isEmpty) throw ArgumentError('step');\n",
@@ -3506,8 +3506,8 @@ ROWS = [
      ';',
      'test/journal/night_test.dart', "a read night keeps its calls' counts beside its readings"),
     ('A865', 'lib/journal/night.dart',
-     '      readings: readings,\n      usage: usage);\n\n  /// The same night, read',
-     '      readings: readings);\n\n  /// The same night, read',
+     '      opening: opening,\n      usage: usage);\n\n  /// The same night, read',
+     '      opening: opening);\n\n  /// The same night, read',
      'test/journal/night_test.dart', "a read night keeps its calls' counts beside its readings"),
     # A reading: the request, the answer, Life Context Off and Start Interpretation's logic (head's message 33; D134).
     ('A866', 'lib/readings/readings.dart',
@@ -3590,8 +3590,8 @@ ROWS = [
      'SafeLog.event(LogEvent.readingRead);',
      'test/readings/readings_test.dart', 'the readings kept in the night, which is read; one code'),
     ('A885', 'lib/journal/journal.dart',
-     'n.readings == null ? n.withReadings(readings, usage: usage) : n',
-     'n.withReadings(readings, usage: usage)',
+     'n.readings == null ? n.withOpening(opening).withReadings(readings, usage: usage) : n',
+     'n.withOpening(opening).withReadings(readings, usage: usage)',
      'test/readings/readings_test.dart', 'keepReadings: a night read keeps its first readings'),
     # A reading's calls' counts, kept only where the build keeps them (head's message 34).
     ('A886', 'lib/readings/readings.dart',
@@ -3607,8 +3607,8 @@ ROWS = [
      'usage: null)',
      'test/readings/readings_test.dart', 'the readings kept in the night, which is read; one code'),
     ('A889', 'lib/journal/journal.dart',
-     'n.withReadings(readings, usage: usage)',
-     'n.withReadings(readings)',
+     '.withReadings(readings, usage: usage)',
+     '.withReadings(readings)',
      'test/readings/readings_test.dart', 'the readings kept in the night, which is read; one code'),
     ('A890', 'lib/main_dev.dart',
      'keepUsage: true',
@@ -3952,6 +3952,86 @@ ROWS = [
      'readNight: readNight, painter: painter)',
      'readNight: readNight)',
      'test/journal/pages/journal_home_test.dart', 'SoulDreams Dev hands its phone check and recording to the list'),
+    ('A976', 'lib/journal/night.dart',
+     'readings == null && opening == null) throw',
+     'readings == null) throw',
+     'test/journal/night_test.dart', 'usage beside an opening alone is kept; with neither, refused'),
+    ('A977', 'lib/journal/night.dart',
+     "    if (readings != null && opening?.mirror != null) throw ArgumentError('opening');\n",
+     '',
+     'test/journal/night_test.dart', 'a read night keeps its opening beside its readings'),
+    ('A978', 'lib/journal/night.dart',
+     '|| kind == TurnKind.question && line == null) throw',
+     '|| false) throw',
+     'test/journal/night_test.dart', 'a turn: a question needs its line, a bridge its image'),
+    ('A979', 'lib/journal/night.dart',
+     'line == null && image == null) throw',
+     'false) throw',
+     'test/journal/night_test.dart', 'a turn: a question needs its line, a bridge its image'),
+    ('A980', 'lib/journal/night.dart',
+     'if (answer != null && _blank(answer!))',
+     'if (false)',
+     'test/journal/night_test.dart', 'a turn: a question needs its line, a bridge its image'),
+    ('A981', 'lib/journal/night.dart',
+     'if (turns[i].answer == null) throw',
+     'if (false) throw',
+     'test/journal/night_test.dart', 'only the last turn may wait for its answer'),
+    ('A982', 'lib/journal/night.dart',
+     'mirror.any(_blank) || turns.isNotEmpty || now)',
+     'mirror.any(_blank))',
+     'test/journal/night_test.dart', 'the mirror being corrected is kept, and only before any turn'),
+    ('A983', 'lib/journal/night.dart',
+     "'opening': n.opening?.toJson(),",
+     "'opening': null,",
+     'test/journal/night_test.dart', 'an opening in progress keeps every turn through its file'),
+    ('A984', 'lib/journal/night.dart',
+     'formatVersion => _openingKeys,',
+     'formatVersion => _readKeys,',
+     'test/journal/night_test.dart', 'every invented night survives encoding and decoding'),
+    ('A985', 'lib/journal/night.dart',
+     '_thirdVersion => _readKeys,',
+     '_thirdVersion => _openingKeys,',
+     'test/journal/night_test.dart', 'every version-3 night reads whole and saves as version 4'),
+    ('A986', 'lib/journal/night.dart',
+     'if (mirror != null && (read ||',
+     'if (mirror != null && (false ||',
+     'test/journal/night_test.dart', 'a misshapen opening decodes to null'),
+    ('A987', 'lib/journal/night.dart',
+     '    if (turns.contains(null)) return null;\n',
+     '',
+     'test/journal/night_test.dart', 'a misshapen opening decodes to null'),
+    ('A988', 'lib/journal/night.dart',
+     'read.$1 != null || opened.$1 != null)',
+     'read.$1 != null)',
+     'test/journal/night_test.dart', 'an opening in progress keeps every turn through its file'),
+    ('A989', 'lib/journal/night.dart',
+     '      other.opening == opening &&\n',
+     '',
+     'test/journal/night_test.dart', 'an opening in progress keeps every turn through its file'),
+    ('A990', 'lib/journal/night.dart',
+     'other.image == image && other.answer == answer;',
+     'other.image == image;',
+     'test/journal/night_test.dart', 'an opening in progress keeps every turn through its file'),
+    ('A991', 'lib/journal/night.dart',
+     'listEquals(other.turns, turns) &&\n      other.now == now;',
+     'listEquals(other.turns, turns);',
+     'test/journal/night_test.dart', 'a read night keeps its opening beside its readings'),
+    ('A992', 'lib/journal/journal.dart',
+     '        if (n.readings != null) return n;\n',
+     '',
+     'test/readings/readings_test.dart', 'keepOpening: a read night keeps the opening it was read with'),
+    ('A993', 'lib/journal/journal.dart',
+     'Told(d), ...n.entries.whereType<Waiting>()]',
+     'Told(d)]',
+     'test/readings/readings_test.dart', 'keepOpening: the waiting recordings stay, after the corrected dreams'),
+    ('A994', 'lib/journal/journal.dart',
+     'n.withOpening(opening).withReadings(',
+     'n.withReadings(',
+     'test/readings/readings_test.dart', 'keepOpening: a read night keeps the opening it was read with'),
+    ('A995', 'lib/journal/journal.dart',
+     'dreams == null ? n.entries :',
+     'dreams != null ? n.entries :',
+     'test/readings/readings_test.dart', 'keepOpening: the mirror confirmed, the dreams as corrected'),
 ]
 
 
~~~~

Checks: `cd app && fvm flutter analyze --no-pub` prints `No issues found!`; `fvm flutter test --no-pub` prints
`+887: All tests passed!`. Rows (D126): new A976 to A995; repointed to the moved code A7, A148, A839, A840, A841,
A850, A856, A865, A885, A889 (A840's test now leaves out the opening's field, so only the readings' field can refuse
an old file; A991's test gained Interpret Now's inequality):

```
python3 -I -B tool/app_mutations.py --rows A7,A148,A839,A840,A841,A850,A856,A865,A885,A889,$(python3 -c "print(','.join('A%d'%i for i in range(976,996)))")
```

Expected `app mutations: 30 run, 30 caught`. Then every row on the two changed files:
`python3 -I -B tool/app_mutations.py --files lib/journal/night.dart,lib/journal/journal.dart`, every one caught.

Commit:

```
App: the night file version 4: the opening kept in the night, the old versions read whole (D164 item 2; storage change)

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
```


### Task 5 · [OWNER] The storage rehearsal, SoulDreams Dev, invented nights only (docs/workflow.md (c) item 2)

The build of Task 4 alone changes nothing a dreamer sees: it reads and writes version 4, and nothing in it writes an
opening yet. What it proves is that every night kept before it is still whole.

1. On the phone (the simulator too, if the owner wishes): SoulDreams Dev as it is now (from `main`), with at least
   five invented nights typed from `fixtures/invented-nights.json`: two dreams in one night, a Swedish night, a
   night read with Start Interpretation (with its painting, if Night images is Personal), a named night, and a
   night with a recording still waiting if the beta key is in the build. Note each night's date and first words.
2. Build SoulDreams Dev from this branch at Task 4's commit, and install it over the old one (never delete the app).
3. Expected: every night is there, with the same dates, names, dreams in the same order, the read night still read
   (its readings, its painting), the waiting recording still waiting and then turned into text. Edit one dream and
   add one: both kept. Delete one night: it goes, the others stay. Anything else: stop and bring what you saw.


### Task 6 · App: the opening in plain Dart (D164 items 1 and 2)

Changed: `app/lib/readings/opening.dart` (new), `app/lib/readings/readings.dart`, `app/lib/core/safe_log.dart`;
tests `app/test/readings/opening_test.dart` (new); rows in `tool/app_mutations.py`.

In plain words: `postMirror` and `postOpening` send to our server's `/mirror` and `/opening` exactly as `postReading`
sends to `/reading` (one shared `postJson`: the beta key, no user agent, 30 seconds, not 200 its status, no answer
0, not JSON -1) and check what comes back: the mirror one whole dream (non-blank text) for each dream sent, the next
turn one whole turn or `readings`, and the calls' counts (-1 otherwise). `liveOpening` is SoulDreams Dev's own (no
server or a beta key not of its shape: -2; the counts kept only when asked). The requests: the mirror's holds the
night's language and its dreams in words; a turn's the dreams, the turns answered and, only while Life Context is
On, the sentences it keeps; the readings' request gains the turns answered when the night has an opening
(`requestOf`, unchanged for a night without one).

`Session` is one night's interpretation, with no screen: Start asks for the mirror (Wait.mirror) unless the night
already holds one (it resumes at the mirror, at a turn waiting for its answer, at the next turn to ask, or at the
readings after Interpret Now: exactly where it was left, C128-I item 4); moving up, moving down, merging (a line
break between the two) and splitting (refused when either part would be blank) are each kept at once; an edit is
kept unless it empties a box, which is held on screen only, and "Looks right" waits while a box is blank. "Looks
right" makes the mirror the night's dreams (its waiting recordings after them) and asks for the first turn
(Wait.first); each answer is kept and the next turn asked (Wait.next) with it; a blank answer is not sent. Interpret
Now, said alone or as the very last words of an answer in the night's language (W2's words, any case, a full stop,
question or exclamation mark or ellipsis after them and a comma or dash before them going with them; never inside a
word), or pressed: the rest of the answer, or what is typed in the field, is kept first, then the readings are asked
(Wait.readings) with the turns answered. On the readings, the readings, the opening and every call's counts are kept
together, and each answer goes to Life Context's capture, which keeps nothing while Off (C159-I item 1; D134); a
dream, a line of the app's and the words "Interpret Now" never do. A failure at any step drops the opening and its
counts and keeps the dreams as corrected; the night stays unread (C127-I I4; handover §5). Logged: `openingFailed`
with the step (0 the mirror, 1 a turn) and the status, `readingFailed` with the status, `readingKeepFailed`,
`openingKeepFailed`, `readingRead` with the count: numbers only (R3).

Test first: the tests alone, `57 issues found`, `+887 -1` (measured on the replay). Then the block:

**The block:**

~~~~diff
diff --git a/app/lib/core/safe_log.dart b/app/lib/core/safe_log.dart
--- a/app/lib/core/safe_log.dart
+++ b/app/lib/core/safe_log.dart
@@ -134,6 +134,12 @@ enum LogEvent {
   readingFailed,
   readingKeepFailed,
 
+  /// The opening (D164): a step that failed, the mirror (0) or a turn (1),
+  /// with the server's status as a reading's; the opening that could not be
+  /// kept in the night.
+  openingFailed,
+  openingKeepFailed,
+
   /// A night's personal painting or its count of failed tries, left by a
   /// night whose file is gone, removed when the journal opens (D162 item 3).
   paintingSwept,
diff --git a/app/lib/readings/opening.dart b/app/lib/readings/opening.dart
new file mode 100644
--- /dev/null
+++ b/app/lib/readings/opening.dart
@@ -0,0 +1,368 @@
+// The opening, in plain Dart (D164 items 1 and 2; main-path.md, The Mirror
+// and The Opening). Start Interpretation asks our server's /mirror for the
+// read-back of the night's dreams; the dreamer corrects it (move up, move
+// down, merge, split, edit), each change kept in the night, so that leaving
+// resumes exactly where it was (C128-I item 4). "Looks right" makes the
+// mirror the night's dreams (its waiting recordings after them) and asks
+// /opening for the first turn; each answer is kept and the next turn asked,
+// in the order our server keeps (O12), until it answers "readings" or the
+// dreamer chooses Interpret Now (pressed, or said alone or last in an
+// answer, TECH·2). The readings are asked with the turns answered; then the
+// readings, the opening and every call's counts are kept together, and each
+// answer goes to Life Context, which keeps nothing while Off (C159-I item 1;
+// D134). A failure anywhere keeps only the dreams as corrected: the opening
+// and its counts are dropped and the night stays unread (C127-I I4;
+// handover §5). Nothing of a night is logged: a failure logs its step and
+// status (R3). SoulDreams Dev only; until the instructions come, our server
+// answers with its stand-in.
+import 'package:flutter/foundation.dart';
+
+import '../core/hosts.dart';
+import '../core/safe_log.dart';
+import '../journal/journal.dart';
+import '../journal/night.dart';
+import '../words/lines.g.dart';
+import 'readings.dart';
+
+/// The mirror's answer: the dreams read back, and the call's counts where
+/// kept.
+typedef MirrorAnswer = ({List<String> dreams, List<ModelUsage>? usage});
+
+/// The next turn: one to ask, or null for the readings.
+typedef Next = Turn?;
+
+/// A turn's answer: the next turn, and the call's counts where kept.
+typedef NextAnswer = ({Next next, List<ModelUsage>? usage});
+
+/// What the opening sends our server: the mirror, and each turn.
+final class OpeningSend {
+  const OpeningSend({required this.mirror, required this.next});
+
+  final Future<MirrorAnswer> Function(Map<String, Object?> body) mirror;
+  final Future<NextAnswer> Function(Map<String, Object?> body) next;
+}
+
+const _mirrorKeys = {'dreams', 'usage'};
+const _nextKeys = {'next', 'usage'};
+const _turnKeys = {'kind', 'line', 'image'};
+final _betaShape = RegExp(r'^[A-Za-z0-9]{48}$');
+
+/// The mirror's request: the night's language and its dreams in words.
+Map<String, Object?> mirrorRequest(Night night) => {'lang': night.lang.name, 'dreams': night.dreams};
+
+/// A turn's request: the dreams, the turns answered, and [kept] only when
+/// given (Life Context on).
+Map<String, Object?> openingRequest(Night night, List<String>? kept) => {
+  'lang': night.lang.name,
+  'dreams': night.dreams,
+  'turns': turnsOf(night.opening ?? Opening()),
+  'kept': ?kept,
+};
+
+List<ModelUsage>? _calls(Object? x) {
+  if (x is! List<Object?>) return null;
+  final usage = [for (final c in x) ModelUsage.fromJson(c)];
+  return usage.contains(null) ? null : usage.cast<ModelUsage>();
+}
+
+/// Sends [body] to [server]'s /mirror; completes with the read-back, one
+/// whole dream for each sent.
+Future<MirrorAnswer> postMirror(Uri server, String betaKey, Map<String, Object?> body) async {
+  final json = await postJson(server, 'mirror', betaKey, body);
+  final sent = body['dreams'];
+  if (json is! Map<String, Object?> || !setEquals(json.keys.toSet(), _mirrorKeys)) throw const ReadingFailure(-1);
+  final dreams = json['dreams'];
+  final usage = _calls(json['usage']);
+  if (usage == null || dreams is! List<Object?> || sent is! List<Object?> || dreams.length != sent.length) {
+    throw const ReadingFailure(-1);
+  }
+  if (dreams.any((d) => d is! String || d.trim().isEmpty)) throw const ReadingFailure(-1);
+  return (dreams: dreams.cast<String>(), usage: usage);
+}
+
+// The next turn in [x], or (null,) for the readings; null when it is
+// neither.
+(Next,)? _nextOf(Object? x) {
+  if (x is! Map<String, Object?> || !setEquals(x.keys.toSet(), _turnKeys)) return null;
+  if (x case {'kind': final String kind, 'line': final String? line, 'image': final String? image}) {
+    if (kind == 'readings') return line == null && image == null ? (null,) : null;
+    final k = TurnKind.values.where((v) => v.name == kind).firstOrNull;
+    if (k == null) return null;
+    try {
+      return (Turn(k, line: line, image: image),);
+    } on ArgumentError {
+      return null;
+    }
+  }
+  return null;
+}
+
+/// Sends [body] to [server]'s /opening; completes with the next turn.
+Future<NextAnswer> postOpening(Uri server, String betaKey, Map<String, Object?> body) async {
+  final json = await postJson(server, 'opening', betaKey, body);
+  if (json is! Map<String, Object?> || !setEquals(json.keys.toSet(), _nextKeys)) throw const ReadingFailure(-1);
+  final next = _nextOf(json['next']);
+  final usage = _calls(json['usage']);
+  if (next == null || usage == null) throw const ReadingFailure(-1);
+  return (next: next.$1, usage: usage);
+}
+
+/// SoulDreams Dev's own: our server, with the build's beta key; with no
+/// server or a beta key not of its shape, every step fails (-2). The calls'
+/// counts are kept only when [keepUsage] (head's message 34).
+OpeningSend liveOpening({required String betaKey, String server = Hosts.server, bool keepUsage = false}) {
+  final on = server.isNotEmpty && _betaShape.hasMatch(betaKey);
+  Uri at() => on ? Uri.parse(server) : throw const ReadingFailure(-2);
+  return OpeningSend(
+    mirror: (body) async {
+      final a = await postMirror(at(), betaKey, body);
+      return (dreams: a.dreams, usage: keepUsage ? a.usage : null);
+    },
+    next: (body) async {
+      final a = await postOpening(at(), betaKey, body);
+      return (next: a.next, usage: keepUsage ? a.usage : null);
+    },
+  );
+}
+
+final _after = RegExp(r'[\s.!?…]+$');
+final _before = RegExp(r'[\s,;:–—-]+$');
+final _wordEnd = RegExp(r'[\p{L}\p{N}]$', unicode: true);
+
+/// [text] without Interpret Now (W2's words in [lang]) said alone or as
+/// its very last words, and whether it was said (main-path.md, The
+/// Opening; TECH·2). Any case; a full stop, a question or exclamation mark
+/// or an ellipsis after it, and a comma or dash before it, go with it; the
+/// rest is kept word for word.
+({String rest, bool now}) interpretNowIn(String text, Lang lang) {
+  final said = text.replaceFirst(_after, '');
+  final words = Lines.W2.text(lang).toLowerCase();
+  if (!said.toLowerCase().endsWith(words)) return (rest: text, now: false);
+  final before = said.substring(0, said.length - words.length);
+  if (_wordEnd.hasMatch(before)) return (rest: text, now: false);
+  return (rest: before.replaceFirst(_before, '').trim(), now: true);
+}
+
+/// Where a session stands.
+enum Stage { idle, waiting, mirror, turn, read, failed, nothing, gone }
+
+/// What a session waits for, so its label can say (AI·7, AI·1, AI·2, AI·3).
+enum Wait { mirror, first, next, readings }
+
+List<ModelUsage>? _plus(List<ModelUsage>? had, List<ModelUsage>? more) => more == null ? had : [...?had, ...more];
+
+/// One night's interpretation, from Start Interpretation to its readings.
+final class Session extends ChangeNotifier {
+  Session({required this.journal, required this.id, required this.send, required this.reader, this.capture});
+
+  final Journal journal;
+  final OpeningSend send;
+
+  /// The readings' reader, which also gives what Life Context keeps.
+  final Reader reader;
+
+  /// Life Context's capture (C159-I item 1), which keeps nothing while Off.
+  final Future<int> Function(String night, String text)? capture;
+
+  /// The night's id.
+  final String id;
+
+  Stage _stage = Stage.idle;
+  Wait? _wait;
+  Night? _night;
+  List<String> _mirror = const [];
+
+  Stage get stage => _stage;
+
+  /// While [stage] is waiting, what for.
+  Wait? get wait => _wait;
+
+  /// The night as last kept.
+  Night? get night => _night;
+
+  /// The opening as last kept.
+  Opening? get opening => _night?.opening;
+
+  /// The mirror as on screen: a box emptied by an edit is held here only.
+  List<String> get mirror => List.unmodifiable(_mirror);
+
+  void _to(Stage stage, [Wait? wait]) {
+    _stage = stage;
+    _wait = wait;
+    notifyListeners();
+  }
+
+  /// Opens the session where the night left it.
+  Future<void> start() async {
+    final n = _night = await journal.night(id);
+    if (n == null) return _to(Stage.gone);
+    if (n.readings != null) return _to(Stage.read);
+    final o = n.opening;
+    if (o == null) {
+      if (n.dreams.isEmpty) return _to(Stage.nothing);
+      return _askMirror(n);
+    }
+    if (o.mirror case final mirror?) {
+      _mirror = [...mirror];
+      return _to(Stage.mirror);
+    }
+    if (o.now) return _read();
+    return o.waiting ? _to(Stage.turn) : _askNext();
+  }
+
+  Future<void> _askMirror(Night n) async {
+    _to(Stage.waiting, Wait.mirror);
+    final MirrorAnswer answer;
+    try {
+      answer = await send.mirror(mirrorRequest(n));
+    } on Object catch (e) {
+      return _fail(LogEvent.openingFailed, [0, e is ReadingFailure ? e.status : -3]);
+    }
+    _mirror = [...answer.dreams];
+    if (await _keep(Opening(mirror: answer.dreams), _plus(n.usage, answer.usage))) _to(Stage.mirror);
+  }
+
+  // Keeps [opening] and [usage] in the night, and [dreams] with them. False
+  // when the night is gone or could not be kept (the stage says which).
+  Future<bool> _keep(Opening? opening, List<ModelUsage>? usage, {List<String>? dreams}) async {
+    final bool there;
+    try {
+      there = await journal.keepOpening(id, opening, usage: usage, dreams: dreams);
+      _night = await journal.night(id);
+    } on Object {
+      SafeLog.event(LogEvent.openingKeepFailed);
+      _to(Stage.failed);
+      return false;
+    }
+    if (!there || _night == null) {
+      _to(Stage.gone);
+      return false;
+    }
+    return true;
+  }
+
+  // A change at the mirror, kept unless a box is blank.
+  Future<void> _change(List<String> mirror) async {
+    if (_stage != Stage.mirror) return;
+    _mirror = mirror;
+    notifyListeners();
+    if (mirror.any((d) => d.trim().isEmpty)) return;
+    await _keep(Opening(mirror: mirror), _night?.usage);
+  }
+
+  /// Moves dream [i] up one place.
+  Future<void> moveUp(int i) async {
+    if (i <= 0 || i >= _mirror.length) return;
+    await _change([..._mirror]..insert(i - 1, _mirror[i])..removeAt(i + 1));
+  }
+
+  /// Moves dream [i] down one place.
+  Future<void> moveDown(int i) async {
+    if (i < 0 || i >= _mirror.length - 1) return;
+    await _change([..._mirror]..insert(i + 2, _mirror[i])..removeAt(i));
+  }
+
+  /// Merges dream [i] with the one after it, a line break between.
+  Future<void> merge(int i) async {
+    if (i < 0 || i >= _mirror.length - 1) return;
+    await _change([..._mirror]..replaceRange(i, i + 2, [[_mirror[i], _mirror[i + 1]].join('\n')]));
+  }
+
+  /// Splits dream [i] at [at]; false when either part would be blank.
+  Future<bool> split(int i, int at) async {
+    if (i < 0 || i >= _mirror.length || at < 0 || at > _mirror[i].length) return false;
+    final first = _mirror[i].substring(0, at).trim();
+    final second = _mirror[i].substring(at).trim();
+    if (first.isEmpty || second.isEmpty) return false;
+    await _change([..._mirror]..replaceRange(i, i + 1, [first, second]));
+    return true;
+  }
+
+  /// Dream [i] as the dreamer edited it.
+  Future<void> edit(int i, String text) async {
+    if (i < 0 || i >= _mirror.length) return;
+    await _change([..._mirror]..[i] = text);
+  }
+
+  /// "Looks right": the mirror becomes the night's dreams, then the first
+  /// turn is asked. False while a box is blank.
+  Future<bool> looksRight() async {
+    if (_stage != Stage.mirror || _mirror.any((d) => d.trim().isEmpty)) return false;
+    if (!await _keep(Opening(), _night?.usage, dreams: _mirror)) return true;
+    await _askNext();
+    return true;
+  }
+
+  Future<void> _askNext() async {
+    final n = _night!;
+    final o = n.opening ?? Opening();
+    _to(Stage.waiting, o.turns.isEmpty ? Wait.first : Wait.next);
+    final NextAnswer answer;
+    try {
+      answer = await send.next(openingRequest(n, await reader.kept()));
+    } on Object catch (e) {
+      return _fail(LogEvent.openingFailed, [1, e is ReadingFailure ? e.status : -3]);
+    }
+    final next = answer.next;
+    if (next == null) {
+      if (await _keep(o, _plus(n.usage, answer.usage))) await _read();
+      return;
+    }
+    if (await _keep(Opening(turns: [...o.turns, next]), _plus(n.usage, answer.usage))) _to(Stage.turn);
+  }
+
+  /// The dreamer's answer to the turn asked: false when it is blank. Said
+  /// with Interpret Now, the rest is kept and the readings follow.
+  Future<bool> answer(String text) async {
+    if (_stage != Stage.turn) return false;
+    final (:rest, :now) = interpretNowIn(text, _night!.lang);
+    if (!now && rest.trim().isEmpty) return false;
+    await _answered(rest, now: now);
+    return true;
+  }
+
+  /// Interpret Now, pressed: what is [typed] is kept as the answer first.
+  Future<void> interpretNow([String typed = '']) async {
+    if (_stage != Stage.turn) return;
+    await _answered(interpretNowIn(typed, _night!.lang).rest, now: true);
+  }
+
+  Future<void> _answered(String rest, {required bool now}) async {
+    final o = _night!.opening!;
+    final turns = [...o.turns];
+    if (rest.trim().isNotEmpty) turns.last = turns.last.withAnswer(rest);
+    if (!await _keep(Opening(turns: turns, now: now), _night!.usage)) return;
+    return now ? _read() : _askNext();
+  }
+
+  Future<void> _read() async {
+    final n = _night!;
+    _to(Stage.waiting, Wait.readings);
+    final NightAnswer answer;
+    try {
+      answer = await reader.read(n);
+    } on Object catch (e) {
+      return _fail(LogEvent.readingFailed, [e is ReadingFailure ? e.status : -3]);
+    }
+    final bool there;
+    try {
+      there = await journal.keepReadings(id, answer.readings, opening: n.opening, usage: _plus(n.usage, answer.usage));
+      _night = await journal.night(id);
+    } on Object {
+      SafeLog.event(LogEvent.readingKeepFailed);
+      return _to(Stage.failed);
+    }
+    if (!there || _night == null) return _to(Stage.gone);
+    for (final t in n.opening?.turns ?? const <Turn>[]) {
+      if (t.answer case final words?) await capture?.call(id, words);
+    }
+    SafeLog.event(LogEvent.readingRead, [answer.readings.length]);
+    _to(Stage.read);
+  }
+
+  // A failed step: only the dreams as corrected stay (C127-I I4).
+  Future<void> _fail(LogEvent code, List<num> numbers) async {
+    SafeLog.event(code, numbers);
+    if (await _keep(null, null)) _to(Stage.failed);
+  }
+}
diff --git a/app/lib/readings/readings.dart b/app/lib/readings/readings.dart
--- a/app/lib/readings/readings.dart
+++ b/app/lib/readings/readings.dart
@@ -41,14 +41,25 @@ final _betaShape = RegExp(r'^[A-Za-z0-9]{48}$');
 const _readingKeys = {'lens', 'text'};
 const _answerKeys = {'readings', 'usage'};
 
-/// The request for [night]: its language and its dreams in words, and
+/// The request for [night]: its language and its dreams in words, with
+/// its opening's turns answered when it has an opening (D164 item 2), and
 /// [kept] only when given (Life Context on).
 Map<String, Object?> requestOf(Night night, List<String>? kept) => {
   'lang': night.lang.name,
   'dreams': night.dreams,
+  'turns': ?switch (night.opening) {
+    null => null,
+    final o => turnsOf(o),
+  },
   'kept': ?kept,
 };
 
+/// [opening]'s answered turns, as a request holds them.
+List<Map<String, Object?>> turnsOf(Opening opening) => [
+  for (final t in opening.turns)
+    if (t.answer != null) t.toJson(),
+];
+
 // The answer in [json], or null when it is not one to three whole readings
 // and a list of whole calls.
 NightAnswer? _answerOf(Object? json) {
@@ -71,14 +82,19 @@ NightAnswer? _answerOf(Object? json) {
 }
 
 /// Sends [body] to [server]'s /reading; completes with the answer (200).
-Future<NightAnswer> postReading(Uri server, String betaKey, Map<String, Object?> body) async {
+Future<NightAnswer> postReading(Uri server, String betaKey, Map<String, Object?> body) async =>
+    _answerOf(await postJson(server, 'reading', betaKey, body)) ?? (throw const ReadingFailure(-1));
+
+/// Sends [body] to [path] on [server] with the beta key; completes with
+/// the answer's JSON (200). Not 200: its status; no answer: 0; not JSON: -1.
+Future<Object?> postJson(Uri server, String path, String betaKey, Map<String, Object?> body) async {
   final client = HttpClient()
     ..userAgent = null
     ..connectionTimeout = _wait;
   final String answer;
   try {
     final bytes = utf8.encode(jsonEncode(body));
-    final request = await client.postUrl(server.resolve('reading')).timeout(_wait);
+    final request = await client.postUrl(server.resolve(path)).timeout(_wait);
     request.headers.set(HttpHeaders.authorizationHeader, 'Bearer $betaKey');
     request.headers.contentType = ContentType.json;
     request.contentLength = bytes.length;
@@ -97,13 +113,11 @@ Future<NightAnswer> postReading(Uri server, String betaKey, Map<String, Object?>
   } finally {
     client.close(force: true);
   }
-  final Object? json;
   try {
-    json = jsonDecode(answer);
+    return jsonDecode(answer);
   } on FormatException {
     throw const ReadingFailure(-1);
   }
-  return _answerOf(json) ?? (throw const ReadingFailure(-1));
 }
 
 /// SoulDreams Dev's own: our server, with the build's beta key; with no
@@ -136,6 +150,9 @@ final class Reader {
   final Future<List<String>?> Function() _kept;
 
   Future<NightAnswer> read(Night night) async => _send(requestOf(night, await _kept()));
+
+  /// What Life Context gives at this moment (D134).
+  Future<List<String>?> kept() => _kept();
 }
 
 /// What one Start Interpretation did.
diff --git a/app/test/readings/opening_test.dart b/app/test/readings/opening_test.dart
new file mode 100644
--- /dev/null
+++ b/app/test/readings/opening_test.dart
@@ -0,0 +1,521 @@
+// The opening, in plain Dart (D164 items 1 and 2; main-path.md, The Mirror
+// and The Opening): the mirror asked of our server and corrected, each turn
+// asked and answered, Interpret Now, the readings with the opening's turns,
+// the answers kept in the night and given to Life Context; a failure keeps
+// only the dreams as corrected (C127-I I4; handover §5). Every word here is
+// a placeholder or an invented night's (R2).
+import 'dart:convert';
+import 'dart:math';
+
+import 'package:flutter_test/flutter_test.dart';
+import 'package:souldreams/core/safe_log.dart';
+import 'package:souldreams/journal/journal.dart';
+import 'package:souldreams/journal/journal_store.dart';
+import 'package:souldreams/journal/night.dart';
+import 'package:souldreams/life_context/life_context.dart';
+import 'package:souldreams/readings/opening.dart';
+import 'package:souldreams/readings/readings.dart';
+import 'package:souldreams/settings/consents.dart';
+import 'package:souldreams/settings/settings.dart';
+import 'package:souldreams/settings/settings_controller.dart';
+import 'package:souldreams/words/lines.g.dart' show Lang;
+
+import '../fixtures.dart';
+import '../journal/memory_journal_files.dart';
+import '../journal/zones.dart';
+import 'readings_test.dart' show FakeServer;
+
+/// One model call's counts, made up for the tests.
+const mirrorCall = {'step': 'mirror', 'model': 'stand-in', 'input': 0, 'output': 0, 'cacheRead': 0, 'cacheWrite': 0, 'cost': 0};
+const openingCall = {'step': 'opening', 'model': 'stand-in', 'input': 0, 'output': 0, 'cacheRead': 0, 'cacheWrite': 0, 'cost': 0};
+
+void main() {
+  final beta = 'Ab0' * 16;
+
+  late List<String> lines;
+  setUp(() {
+    JournalStore.newQueueForTests();
+    lines = [];
+    final sink = SafeLog.sink;
+    SafeLog.sink = lines.add;
+    addTearDown(() => SafeLog.sink = sink);
+  });
+
+  Future<int> failure(Future<void> f) async {
+    try {
+      await f;
+    } on ReadingFailure catch (e) {
+      return e.status;
+    }
+    fail('no failure');
+  }
+
+  final asked = Opening(turns: [
+    Turn(TurnKind.stoodOut, answer: '[stood out]'),
+    Turn(TurnKind.question, line: '[question]'),
+  ]);
+
+  group('the requests', () {
+    test("the mirror's: the night's language and dreams in words", () {
+      final n = nightsFromFixtures()[3];
+      final night = n.withEntries([...n.entries, Waiting('e' * 32)]);
+      expect(mirrorRequest(night), {'lang': 'sv', 'dreams': n.dreams});
+    });
+
+    test("a turn's: the dreams, the turns answered, kept when given", () {
+      final n = nightsFromFixtures()[0].withOpening(asked);
+      final turns = [
+        {'kind': 'stoodOut', 'line': null, 'image': null, 'answer': '[stood out]'},
+      ];
+      expect(openingRequest(n, null), {'lang': 'en', 'dreams': n.dreams, 'turns': turns});
+      expect(openingRequest(n, ['a']), {'lang': 'en', 'dreams': n.dreams, 'turns': turns, 'kept': ['a']});
+    });
+
+    test("the readings': the turns answered, only with an opening", () {
+      final n = nightsFromFixtures()[0];
+      expect(requestOf(n, null).containsKey('turns'), isFalse);
+      expect(requestOf(n.withOpening(asked), null)['turns'], [
+        {'kind': 'stoodOut', 'line': null, 'image': null, 'answer': '[stood out]'},
+      ]);
+      expect(requestOf(n.withOpening(Opening()), null)['turns'], isEmpty);
+    });
+  });
+
+  group('our server', () {
+    late FakeServer server;
+    setUp(() async {
+      server = await FakeServer.start();
+      addTearDown(server.stop);
+    });
+
+    test('POST /mirror: the beta key; the dreams read back, counted', () async {
+      server.reply = jsonEncode({'dreams': ['[a]', '[b]'], 'usage': [mirrorCall]});
+      final body = {'lang': 'sv', 'dreams': ['[a]', '[b]']};
+      final answer = await postMirror(server.url, beta, body);
+      expect(answer.dreams, ['[a]', '[b]']);
+      expect(answer.usage, [ModelUsage.fromJson(mirrorCall)]);
+      final r = server.requests.single;
+      expect((r.method, r.path), ('POST', '/mirror'));
+      expect(jsonDecode(r.body), body);
+      expect(r.headers['authorization'], ['Bearer $beta']);
+    });
+
+    test('a mirror that is not one whole dream for each: -1', () async {
+      for (final reply in [
+        {'dreams': ['[a]'], 'usage': []},
+        {'dreams': ['[a]', ''], 'usage': []},
+        {'dreams': ['[a]', 7], 'usage': []},
+        {'dreams': ['[a]', '[b]', '[c]'], 'usage': []},
+        {'dreams': ['[a]', '[b]']},
+        {'dreams': ['[a]', '[b]'], 'usage': [], 'extra': 1},
+        {'dreams': ['[a]', '[b]'], 'usage': [{...mirrorCall, 'cost': -1}]},
+      ]) {
+        server.reply = jsonEncode(reply);
+        expect(await failure(postMirror(server.url, beta, {'dreams': ['[a]', '[b]']})), -1, reason: '$reply');
+      }
+      server.status = 502;
+      expect(await failure(postMirror(server.url, beta, {'dreams': ['[a]']})), 502);
+    });
+
+    test('POST /opening: the next turn, or the readings', () async {
+      Future<Next> next(Map<String, Object?> n) async {
+        server.reply = jsonEncode({'next': n, 'usage': [openingCall]});
+        final answer = await postOpening(server.url, beta, {});
+        expect(answer.usage, [ModelUsage.fromJson(openingCall)]);
+        return answer.next;
+      }
+
+      expect(await next({'kind': 'stoodOut', 'line': null, 'image': null}), Turn(TurnKind.stoodOut));
+      expect(await next({'kind': 'question', 'line': '[q]', 'image': null}), Turn(TurnKind.question, line: '[q]'));
+      expect(await next({'kind': 'bridge', 'line': null, 'image': '[i]'}), Turn(TurnKind.bridge, image: '[i]'));
+      expect(await next({'kind': 'readings', 'line': null, 'image': null}), isNull);
+      expect(server.requests.last.path, '/opening');
+    });
+
+    test('a next turn that is not one whole turn: -1', () async {
+      for (final n in [
+        {'kind': 'question', 'line': null, 'image': null},
+        {'kind': 'bridge', 'line': null, 'image': null},
+        {'kind': 'stance', 'line': null, 'image': '[i]'},
+        {'kind': 'press', 'line': null, 'image': null},
+        {'kind': 'readings', 'line': '[x]', 'image': null},
+        {'kind': 'stance', 'line': '', 'image': null},
+        {'kind': 'stance', 'line': null},
+        {'kind': 'stance', 'line': null, 'image': null, 'answer': '[a]'},
+      ]) {
+        server.reply = jsonEncode({'next': n, 'usage': []});
+        expect(await failure(postOpening(server.url, beta, {})), -1, reason: '$n');
+      }
+      server.reply = jsonEncode({'next': {'kind': 'stance', 'line': null, 'image': null}});
+      expect(await failure(postOpening(server.url, beta, {})), -1);
+      server.reply = jsonEncode({'next': {'kind': 'stance', 'line': null, 'image': null}, 'usage': [], 'extra': 1});
+      expect(await failure(postOpening(server.url, beta, {})), -1);
+    });
+
+    test("Dev's own: our server, with a well-shaped beta key", () async {
+      server.reply = jsonEncode({'dreams': ['[a]'], 'usage': [mirrorCall]});
+      final kept = liveOpening(betaKey: beta, server: '${server.url}', keepUsage: true);
+      final one = {'dreams': ['[a]']};
+      expect((await kept.mirror(one)).usage, hasLength(1));
+      expect((await liveOpening(betaKey: beta, server: '${server.url}').mirror(one)).usage, isNull);
+      expect(await failure(liveOpening(betaKey: 'short', server: '${server.url}').mirror({})), -2);
+      expect(await failure(liveOpening(betaKey: beta, server: '').next({})), -2);
+      expect(server.requests, hasLength(2));
+    });
+  });
+
+  group('Interpret Now, said (TECH·2)', () {
+    test('said alone, in any case, with a full stop: nothing kept', () {
+      for (final said in ['Interpret Now', 'interpret now.', ' INTERPRET NOW! ', 'Interpret now…']) {
+        expect(interpretNowIn(said, Lang.en), (rest: '', now: true), reason: said);
+      }
+    });
+
+    test('said last: the answer before it kept, word for word', () {
+      expect(interpretNowIn('[a]. Interpret now', Lang.en), (rest: '[a].', now: true));
+      expect(interpretNowIn('[a], interpret now!', Lang.en), (rest: '[a]', now: true));
+      expect(interpretNowIn('[a]\ninterpret now', Lang.en), (rest: '[a]', now: true));
+    });
+
+    test('anywhere else, or inside a word: not said', () {
+      for (final said in ['reinterpret now', 'interpret now [a]', 'xinterpret now', 'interpret', '']) {
+        expect(interpretNowIn(said, Lang.en), (rest: said, now: false), reason: said);
+      }
+    });
+
+    test("in the night's own language only", () {
+      expect(interpretNowIn('[a] tyd nu', Lang.sv), (rest: '[a]', now: true));
+      expect(interpretNowIn('interpret now', Lang.sv).now, isFalse);
+      expect(interpretNowIn('tyd nu', Lang.en).now, isFalse);
+    });
+  });
+
+  group('a session', () {
+    late Journal journal;
+    late List<Night> nights;
+    late List<(String, Map<String, Object?>)> sent;
+    late List<(String, String)> captured;
+    late List<Turn?> script;
+    late Object? fails;
+    final mirrorUsage = [ModelUsage.fromJson(mirrorCall)!];
+    final openingUsage = [ModelUsage.fromJson(openingCall)!];
+    final readings = [Reading(0, '[one]')];
+
+    setUp(() async {
+      final store = await JournalStore.open(MemoryJournalFiles());
+      journal = Journal(store, zone: const FixedZone(1), random: Random(4));
+      nights = nightsFromFixtures();
+      for (final n in nights) {
+        await store.save(n);
+      }
+      sent = [];
+      captured = [];
+      fails = null;
+      script = [
+        Turn(TurnKind.stoodOut),
+        Turn(TurnKind.question, line: '[q]'),
+        Turn(TurnKind.bridge, image: '[i]'),
+        null,
+      ];
+    });
+
+    Session session(Night n, {Set<String> failing = const {}}) {
+      Future<T> step<T>(String path, Map<String, Object?> body, T Function() answer) async {
+        sent.add((path, body));
+        if (failing.contains(path)) throw fails ?? const ReadingFailure(502);
+        return answer();
+      }
+
+      return Session(
+        journal: journal,
+        id: n.id,
+        send: OpeningSend(
+          mirror: (body) => step('mirror', body, () => (
+            dreams: [for (final d in body['dreams']! as List<Object?>) '[mirrored] $d'],
+            usage: mirrorUsage,
+          )),
+          next: (body) => step('opening', body, () => (next: script.removeAt(0), usage: openingUsage)),
+        ),
+        reader: Reader((body) => step('reading', body, () => (readings: readings, usage: null)), () async => null),
+        capture: (night, text) async {
+          captured.add((night, text));
+          return 1;
+        },
+      );
+    }
+
+    Future<Night> kept(Night n) async => (await journal.night(n.id))!;
+
+    test('Start: the mirror asked, kept as read back, with its calls', () async {
+      final s = session(nights[3]);
+      await s.start();
+      expect(s.stage, Stage.mirror);
+      expect(sent.single.$1, 'mirror');
+      expect(sent.single.$2, mirrorRequest(nights[3]));
+      final mirror = [for (final d in nights[3].dreams) '[mirrored] $d'];
+      expect(s.mirror, mirror);
+      expect((await kept(nights[3])).opening, Opening(mirror: mirror));
+      expect((await kept(nights[3])).usage, mirrorUsage);
+      expect((await kept(nights[3])).dreams, nights[3].dreams);
+    });
+
+    test('left at the mirror: resumed exactly, nothing asked again', () async {
+      await session(nights[3]).start();
+      final again = session(nights[3]);
+      await again.start();
+      expect(again.stage, Stage.mirror);
+      expect(sent, hasLength(1));
+      expect(again.mirror, hasLength(3));
+    });
+
+    test('move up, move down, merge and split: each kept at once', () async {
+      final s = session(nights[3]);
+      await s.start();
+      final [a, b, c] = s.mirror;
+      await s.moveDown(0);
+      expect(s.mirror, [b, a, c]);
+      await s.moveUp(2);
+      expect(s.mirror, [b, c, a]);
+      await s.merge(0);
+      expect(s.mirror, ['$b\n$c', a]);
+      expect(await s.split(0, b.length), isTrue);
+      expect(s.mirror, [b, c, a]);
+      expect((await kept(nights[3])).opening!.mirror, [b, c, a]);
+      await s.moveUp(0);
+      await s.moveDown(2);
+      await s.merge(2);
+      expect(s.mirror, [b, c, a]);
+    });
+
+    test('a split that leaves a part blank does nothing', () async {
+      final s = session(nights[3]);
+      await s.start();
+      final before = [...s.mirror];
+      expect(await s.split(0, 0), isFalse);
+      expect(await s.split(0, before[0].length), isFalse);
+      expect(s.mirror, before);
+    });
+
+    test('an emptied box stays on screen, unkept; Looks right waits', () async {
+      final s = session(nights[3]);
+      await s.start();
+      final before = [...s.mirror];
+      await s.edit(1, '[edited]');
+      expect((await kept(nights[3])).opening!.mirror, [before[0], '[edited]', before[2]]);
+      await s.edit(1, ' ');
+      expect(s.mirror[1], ' ');
+      expect((await kept(nights[3])).opening!.mirror, [before[0], '[edited]', before[2]]);
+      expect(await s.looksRight(), isFalse);
+      expect(s.stage, Stage.mirror);
+      expect(sent, hasLength(1));
+    });
+
+    test('Looks right: the dreams as corrected, then the first turn', () async {
+      final s = session(nights[3]);
+      await s.start();
+      await s.edit(0, '[edited]');
+      expect(await s.looksRight(), isTrue);
+      final night = await kept(nights[3]);
+      expect(night.dreams, ['[edited]', ...s.mirror.skip(1)]);
+      expect(night.opening, Opening(turns: [Turn(TurnKind.stoodOut)]));
+      expect(night.usage, [...mirrorUsage, ...openingUsage]);
+      expect(s.stage, Stage.turn);
+      expect(sent.last.$1, 'opening');
+      expect(sent.last.$2, openingRequest(night.withOpening(Opening()), null));
+    });
+
+    test('each answer kept, then the next turn asked with it', () async {
+      final s = session(nights[0]);
+      await s.start();
+      await s.looksRight();
+      expect(await s.answer('[stood out]'), isTrue);
+      final night = await kept(nights[0]);
+      expect(night.opening!.turns, [
+        Turn(TurnKind.stoodOut, answer: '[stood out]'),
+        Turn(TurnKind.question, line: '[q]'),
+      ]);
+      expect((sent.last.$2['turns']! as List).single, {'kind': 'stoodOut', 'line': null, 'image': null, 'answer': '[stood out]'});
+      expect(await s.answer('  '), isFalse);
+      expect(sent, hasLength(3));
+    });
+
+    test('the questions end: read, kept whole, the answers to Life Context', () async {
+      final s = session(nights[0]);
+      await s.start();
+      await s.looksRight();
+      await s.answer('[stood out]');
+      await s.answer('[answer]');
+      await s.answer('[bridge]');
+      expect(s.stage, Stage.read);
+      final night = await kept(nights[0]);
+      expect(night.readings, readings);
+      final opening = Opening(turns: [
+        Turn(TurnKind.stoodOut, answer: '[stood out]'),
+        Turn(TurnKind.question, line: '[q]', answer: '[answer]'),
+        Turn(TurnKind.bridge, image: '[i]', answer: '[bridge]'),
+      ]);
+      expect(night.opening, opening);
+      expect(night.usage, [...mirrorUsage, ...openingUsage, ...openingUsage, ...openingUsage, ...openingUsage]);
+      expect(sent.last.$1, 'reading');
+      expect(sent.last.$2, requestOf(night, null));
+      expect(captured, [(night.id, '[stood out]'), (night.id, '[answer]'), (night.id, '[bridge]')]);
+      expect(lines.last, 'readingRead 1');
+    });
+
+    test('Interpret Now said last: the rest kept, then the readings', () async {
+      final s = session(nights[0]);
+      await s.start();
+      await s.looksRight();
+      expect(await s.answer('[stood out], interpret now'), isTrue);
+      expect(s.stage, Stage.read);
+      final night = await kept(nights[0]);
+      expect(night.opening, Opening(turns: [Turn(TurnKind.stoodOut, answer: '[stood out]')], now: true));
+      expect([for (final (path, _) in sent) path], ['mirror', 'opening', 'reading']);
+      expect(captured, [(night.id, '[stood out]')]);
+    });
+
+    test('Interpret Now pressed: what is typed kept first, then the readings', () async {
+      final s = session(nights[0]);
+      await s.start();
+      await s.looksRight();
+      await s.interpretNow('[typed]');
+      expect(s.stage, Stage.read);
+      expect((await kept(nights[0])).opening!.turns.single.answer, '[typed]');
+    });
+
+    test('Interpret Now pressed with nothing typed: the turn unanswered', () async {
+      final s = session(nights[0]);
+      await s.start();
+      await s.looksRight();
+      await s.answer('[stood out]');
+      await s.interpretNow(' ');
+      expect(s.stage, Stage.read);
+      final opening = (await kept(nights[0])).opening!;
+      expect(opening.turns.last, Turn(TurnKind.question, line: '[q]'));
+      expect(opening.now, isTrue);
+      expect(captured.map((c) => c.$2), ['[stood out]']);
+    });
+
+    test('a failure anywhere: only the dreams as corrected stay', () async {
+      for (final (path, at) in [('mirror', 0), ('opening', 1), ('reading', 2)]) {
+        lines.clear();
+        script = [Turn(TurnKind.stoodOut), null];
+        final s = session(nights[at], failing: {path});
+        await s.start();
+        if (s.stage == Stage.mirror) {
+          await s.edit(0, '[edited]');
+          await s.looksRight();
+        }
+        if (s.stage == Stage.turn) await s.answer('[a]');
+        expect(s.stage, Stage.failed, reason: path);
+        final night = await kept(nights[at]);
+        expect(night.opening, isNull, reason: path);
+        expect(night.usage, isNull, reason: path);
+        expect(night.readings, isNull, reason: path);
+        expect(night.dreams.first, path == 'mirror' ? nights[at].dreams.first : '[edited]');
+        expect(lines, [path == 'reading' ? 'readingFailed 502' : 'openingFailed ${at == 0 ? 0 : 1} 502']);
+      }
+      expect(captured, isEmpty);
+    });
+
+    test('a failure that is not the server: -3', () async {
+      fails = StateError('invented failure text');
+      final s = session(nights[0], failing: {'mirror'});
+      await s.start();
+      expect(lines, ['openingFailed 0 -3']);
+    });
+
+    test('left with a turn answered: the next asked on return', () async {
+      await journal.keepOpening(nights[0].id, Opening(turns: [Turn(TurnKind.stoodOut, answer: '[a]')]));
+      final s = session(nights[0]);
+      await s.start();
+      expect(s.stage, Stage.turn);
+      expect(sent.single.$1, 'opening');
+    });
+
+    test('left waiting for an answer: resumed there, nothing asked', () async {
+      await journal.keepOpening(nights[0].id, asked);
+      final s = session(nights[0]);
+      await s.start();
+      expect(s.stage, Stage.turn);
+      expect(s.opening, asked);
+      expect(sent, isEmpty);
+    });
+
+    test('left after Interpret Now: the readings asked on return', () async {
+      await journal.keepOpening(nights[0].id, Opening(turns: [Turn(TurnKind.stoodOut)], now: true));
+      final s = session(nights[0]);
+      await s.start();
+      expect(s.stage, Stage.read);
+      expect(sent.single.$1, 'reading');
+    });
+
+    test('a read night, or with no dream in words: nothing sent', () async {
+      await journal.keepReadings(nights[0].id, readings);
+      final read = session(nights[0]);
+      await read.start();
+      expect(read.stage, Stage.read);
+      await journal.keepOpening(nights[1].id, null, dreams: []);
+      final empty = session(nights[1]);
+      await empty.start();
+      expect(empty.stage, Stage.nothing);
+      expect(sent, isEmpty);
+    });
+
+    test('a night deleted meanwhile: gone, nothing made again', () async {
+      final s = session(nights[0]);
+      await s.start();
+      await journal.delete(nights[0].id);
+      await s.looksRight();
+      expect(s.stage, Stage.gone);
+      expect(await journal.night(nights[0].id), isNull);
+    });
+
+    // C159-I item 1; D164 item 2; D134: the answers, sentence by
+    // sentence, while Life Context is On; nothing while it is Off.
+    for (final on in [true, false]) {
+      test('Life Context ${on ? 'On' : 'Off'}: answers kept or not', () async {
+        final settings = SettingsController(
+          journal,
+          consents: Consents.answered({Consent.readings: true, Consent.lifeContext: on}, DateTime.utc(2026, 11, 22)),
+          settings: Settings(),
+        );
+        final life = LifeContext(journal, settings);
+        final waking = invented('two-dreams-en').waking.first;
+        final asks = <Map<String, Object?>>[];
+        final s = Session(
+          journal: journal,
+          id: nights[0].id,
+          send: OpeningSend(
+            mirror: (body) async => (dreams: nights[0].dreams, usage: null),
+            next: (body) async {
+              asks.add(body);
+              return (next: script.removeAt(0), usage: null);
+            },
+          ),
+          reader: Reader((body) async => (readings: readings, usage: null), () => keptFor(life)),
+          capture: life.capture,
+        );
+        script = [Turn(TurnKind.stoodOut), null];
+        await s.start();
+        await s.looksRight();
+        await s.answer(waking.text);
+        expect(s.stage, Stage.read);
+        expect([for (final k in await journal.kept()) k.text], on ? waking.sentences : isEmpty);
+        expect(asks.first.containsKey('kept'), on);
+      });
+    }
+
+    test('the waiting label names what is asked', () async {
+      final waits = <Wait?>[];
+      final s = session(nights[0]);
+      s.addListener(() => waits.add(s.wait));
+      await s.start();
+      await s.looksRight();
+      await s.answer('[a]');
+      await s.interpretNow('');
+      expect(waits.toSet().whereType<Wait>().toList(), [Wait.mirror, Wait.first, Wait.next, Wait.readings]);
+      expect(s.wait, isNull);
+    });
+  });
+}
diff --git a/tool/app_mutations.py b/tool/app_mutations.py
--- a/tool/app_mutations.py
+++ b/tool/app_mutations.py
@@ -3519,8 +3519,8 @@ ROWS = [
      "  'dreams': [...night.dreams, ''],",
      'test/readings/readings_test.dart', "the night's language and dreams in words; kept only when given"),
     ('A868', 'lib/readings/readings.dart',
-     "server.resolve('reading')",
-     "server.resolve('readings')",
+     "postJson(server, 'reading', betaKey, body)",
+     "postJson(server, 'readings', betaKey, body)",
      'test/readings/readings_test.dart', 'one POST to /reading: beta key and the night alone'),
     ('A869', 'lib/readings/readings.dart',
      '    ..userAgent = null\n',
@@ -4032,6 +4032,154 @@ ROWS = [
      'dreams == null ? n.entries :',
      'dreams != null ? n.entries :',
      'test/readings/readings_test.dart', 'keepOpening: the mirror confirmed, the dreams as corrected'),
+    ('A996', 'lib/readings/readings.dart',
+     'if (t.answer != null) t.toJson(),',
+     't.toJson(),',
+     'test/readings/opening_test.dart', "the readings': the turns answered, only with an opening"),
+    ('A997', 'lib/readings/readings.dart',
+     '    null => null,\n    final o => turnsOf(o),',
+     '    null => const <Map<String, Object?>>[],\n    final o => turnsOf(o),',
+     'test/readings/opening_test.dart', "the readings': the turns answered, only with an opening"),
+    ('A998', 'lib/readings/readings.dart',
+     'server.resolve(path)',
+     "server.resolve('reading')",
+     'test/readings/opening_test.dart', 'POST /mirror: the beta key; the dreams read back, counted'),
+    ('A999', 'lib/readings/opening.dart',
+     'dreams.length != sent.length',
+     'dreams.isEmpty',
+     'test/readings/opening_test.dart', 'a mirror that is not one whole dream for each: -1'),
+    ('A1000', 'lib/readings/opening.dart',
+     'd is! String || d.trim().isEmpty',
+     'd is! String',
+     'test/readings/opening_test.dart', 'a mirror that is not one whole dream for each: -1'),
+    ('A1001', 'lib/readings/opening.dart',
+     'line == null && image == null ? (null,)',
+     'image == null ? (null,)',
+     'test/readings/opening_test.dart', 'a next turn that is not one whole turn: -1'),
+    ('A1002', 'lib/readings/opening.dart',
+     '!setEquals(json.keys.toSet(), _nextKeys)',
+     "!json.containsKey('next')",
+     'test/readings/opening_test.dart', 'a next turn that is not one whole turn: -1'),
+    ('A1003', 'lib/readings/opening.dart',
+     'return (dreams: a.dreams, usage: keepUsage ? a.usage : null);',
+     'return (dreams: a.dreams, usage: a.usage);',
+     'test/readings/opening_test.dart', "Dev's own: our server, with a well-shaped beta key"),
+    ('A1004', 'lib/readings/opening.dart',
+     'Uri at() => on ?',
+     'Uri at() => true ?',
+     'test/readings/opening_test.dart', "Dev's own: our server, with a well-shaped beta key"),
+    ('A1005', 'lib/readings/opening.dart',
+     '  if (_wordEnd.hasMatch(before)) return (rest: text, now: false);\n',
+     '',
+     'test/readings/opening_test.dart', 'anywhere else, or inside a word: not said'),
+    ('A1006', 'lib/readings/opening.dart',
+     'said.toLowerCase().endsWith(words)',
+     'said.endsWith(words)',
+     'test/readings/opening_test.dart', 'said alone, in any case, with a full stop: nothing kept'),
+    ('A1007', 'lib/readings/opening.dart',
+     "final said = text.replaceFirst(_after, '');",
+     'final said = text;',
+     'test/readings/opening_test.dart', 'said alone, in any case, with a full stop: nothing kept'),
+    ('A1008', 'lib/readings/opening.dart',
+     "before.replaceFirst(_before, '').trim()",
+     'before.trim()',
+     'test/readings/opening_test.dart', 'said last: the answer before it kept, word for word'),
+    ('A1009', 'lib/readings/opening.dart',
+     '    if (n.readings != null) return _to(Stage.read);\n',
+     '',
+     'test/readings/opening_test.dart', 'a read night, or with no dream in words: nothing sent'),
+    ('A1010', 'lib/readings/opening.dart',
+     '      if (n.dreams.isEmpty) return _to(Stage.nothing);\n',
+     '',
+     'test/readings/opening_test.dart', 'a read night, or with no dream in words: nothing sent'),
+    ('A1011', 'lib/readings/opening.dart',
+     '    if (o.now) return _read();\n',
+     '',
+     'test/readings/opening_test.dart', 'left after Interpret Now: the readings asked on return'),
+    ('A1012', 'lib/readings/opening.dart',
+     'o.waiting ? _to(Stage.turn) : _askNext()',
+     '_askNext()',
+     'test/readings/opening_test.dart', 'left waiting for an answer: resumed there, nothing asked'),
+    ('A1013', 'lib/readings/opening.dart',
+     '    if (mirror.any((d) => d.trim().isEmpty)) return;\n',
+     '',
+     'test/readings/opening_test.dart', 'an emptied box stays on screen, unkept; Looks right waits'),
+    ('A1014', 'lib/readings/opening.dart',
+     'if (i <= 0 || i >= _mirror.length) return;',
+     'if (i >= _mirror.length) return;',
+     'test/readings/opening_test.dart', 'move up, move down, merge and split: each kept at once'),
+    ('A1015', 'lib/readings/opening.dart',
+     "join('\\n')",
+     "join(' ')",
+     'test/readings/opening_test.dart', 'move up, move down, merge and split: each kept at once'),
+    ('A1016', 'lib/readings/opening.dart',
+     '    if (first.isEmpty || second.isEmpty) return false;\n',
+     '',
+     'test/readings/opening_test.dart', 'a split that leaves a part blank does nothing'),
+    ('A1017', 'lib/readings/opening.dart',
+     '_stage != Stage.mirror || _mirror.any((d) => d.trim().isEmpty)',
+     '_stage != Stage.mirror',
+     'test/readings/opening_test.dart', 'an emptied box stays on screen, unkept; Looks right waits'),
+    ('A1018', 'lib/readings/opening.dart',
+     '_night?.usage, dreams: _mirror)',
+     '_night?.usage)',
+     'test/readings/opening_test.dart', 'Looks right: the dreams as corrected, then the first turn'),
+    ('A1019', 'lib/readings/opening.dart',
+     '_plus(n.usage, answer.usage))) _to(Stage.turn);',
+     'n.usage)) _to(Stage.turn);',
+     'test/readings/opening_test.dart', 'Looks right: the dreams as corrected, then the first turn'),
+    ('A1020', 'lib/readings/opening.dart',
+     'more == null ? had : [...?had, ...more]',
+     'more == null ? had : more',
+     'test/readings/opening_test.dart', 'Looks right: the dreams as corrected, then the first turn'),
+    ('A1021', 'lib/readings/opening.dart',
+     '    if (!now && rest.trim().isEmpty) return false;\n',
+     '',
+     'test/readings/opening_test.dart', 'each answer kept, then the next turn asked with it'),
+    ('A1022', 'lib/readings/opening.dart',
+     'if (rest.trim().isNotEmpty) turns.last =',
+     'turns.last =',
+     'test/readings/opening_test.dart', 'Interpret Now pressed with nothing typed: the turn unanswered'),
+    ('A1023', 'lib/readings/opening.dart',
+     '_answered(interpretNowIn(typed, _night!.lang).rest, now: true)',
+     "_answered('', now: true)",
+     'test/readings/opening_test.dart', 'Interpret Now pressed: what is typed kept first, then the readings'),
+    ('A1024', 'lib/readings/opening.dart',
+     'return now ? _read() : _askNext();',
+     'return _askNext();',
+     'test/readings/opening_test.dart', 'Interpret Now said last: the rest kept, then the readings'),
+    ('A1025', 'lib/readings/opening.dart',
+     'if (t.answer case final words?) await capture?.call(id, words);',
+     'if (t.answer case final words?) {}',
+     'test/readings/opening_test.dart', 'the questions end: read, kept whole, the answers to Life Context'),
+    ('A1026', 'lib/readings/opening.dart',
+     'opening: n.opening, usage:',
+     'opening: null, usage:',
+     'test/readings/opening_test.dart', 'the questions end: read, kept whole, the answers to Life Context'),
+    ('A1027', 'lib/readings/opening.dart',
+     'if (await _keep(null, null)) _to(Stage.failed);',
+     '_to(Stage.failed);',
+     'test/readings/opening_test.dart', 'a failure anywhere: only the dreams as corrected stay'),
+    ('A1028', 'lib/readings/opening.dart',
+     '[0, e is ReadingFailure ? e.status : -3]',
+     '[0, e is ReadingFailure ? e.status : -4]',
+     'test/readings/opening_test.dart', 'a failure that is not the server: -3'),
+    ('A1029', 'lib/readings/opening.dart',
+     '[1, e is ReadingFailure',
+     '[0, e is ReadingFailure',
+     'test/readings/opening_test.dart', 'a failure anywhere: only the dreams as corrected stay'),
+    ('A1030', 'lib/readings/opening.dart',
+     'o.turns.isEmpty ? Wait.first : Wait.next',
+     'Wait.next',
+     'test/readings/opening_test.dart', 'the waiting label names what is asked'),
+    ('A1031', 'lib/readings/opening.dart',
+     'if (!there || _night == null) {',
+     'if (false) {',
+     'test/readings/opening_test.dart', 'a night deleted meanwhile: gone, nothing made again'),
+    ('A1032', 'lib/readings/opening.dart',
+     'openingRequest(n, await reader.kept())',
+     'openingRequest(n, null)',
+     'test/readings/opening_test.dart', 'Life Context On: answers kept or not'),
 ]
 
 
~~~~

Checks: `No issues found!`; `+920: All tests passed!`. Rows: new A996 to A1032; A868 repointed (`postJson(server,
'reading', ...)`):

```
python3 -I -B tool/app_mutations.py --rows A868,$(python3 -c "print(','.join('A%d'%i for i in range(996,1033)))")
```

Expected `app mutations: 38 run, 38 caught`; then `--files lib/readings/readings.dart,lib/core/safe_log.dart`, every
one caught.

Commit:

```
App: the opening asked of our server, corrected, answered and kept; Interpret Now; the answers to Life Context (D164)

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
```

### Task 7 · App: the interpretation's page; Start Interpretation opens it; a read night shows its opening (D164 item 1)

Changed: `app/lib/readings/interpretation_page.dart` (new), `app/lib/readings/opening.dart` (`lineOf`; the
readings' keep failure), `app/lib/readings/readings.dart` (`interpret` and `Interpreted` removed),
`app/lib/journal/pages/night_page.dart`, `app/lib/journal/pages/journal_page.dart`,
`app/lib/journal/pages/journal_home.dart`, `app/lib/main_dev.dart`; tests
`app/test/readings/interpretation_page_test.dart` (new), `opening_test.dart`, `readings_test.dart`,
`app/test/journal/pages/night_page_test.dart`, `journal_page_test.dart`, `journal_home_test.dart`,
`app/test/dev_only_test.dart`; rows in `tool/app_mutations.py`.

In plain words: in SoulDreams Dev, Start Interpretation on an unread night's page opens the interpretation's page
(with the page's reader and sender, both Dev's own; without them it opens nothing; before agreeing, the popup as
before). Back (top left) pauses: everything is already kept, and Start Interpretation resumes it where it was.

- While the mirror is asked, AI·7, heard as it comes. Then the mirror's line (C125-I·3, the founder's stand-in),
  plain and centred; W6 on a night of several dreams; each dream in a bordered box in the app's voice and face,
  its tag (MP·34, "Dream {n}") on a pill in the tag gradient. Under each box, icons to move it up (not the first),
  merge it with the next and move it down (not the last); their spoken names are MP·35's and MP·17's handles,
  `[MP·35]` and `[MP·17]`, because each is one part in the register (Part 4). Tapping a box's text edits it in
  place; while a box is edited, a scissor beside it (spoken `[MP·17]`) splits it at the caret. "Looks right" (MP·16)
  at the foot.
- After it: the dreams in the dreamer's bubbles, then each turn: the app's line (composed, or W1, W3, W4, or W5
  naming the bridge's image; `lineOf`), plain, centred, word by word; the dreamer's answer in a bubble from the right.
  AI·1 before the first turn, AI·2 between turns, AI·3 before the readings (labels, heard as they come; the shimmer
  is not built). While a turn waits for its answer, Interpret Now (W2), a control, above the field; the field sends
  with the keyboard's own send key, and in a build that records holds the microphone (MP·11, MP·64 while it records,
  as on the typing screen): the words heard go into the field, and no audio is kept for an answer (the recording is
  made without the journal's keep). At large text the two controls' words shrink to stay on one row.
- A failure shows the failure sentence (C4-P·6) alone, heard; nothing of the session shows. When the readings are
  kept, the page goes back to the night's page, which shows them (and asks for the painting while Personal, as
  before).
- A read night's page shows, between its dreams and MP·20, its opening: each turn's line, plain and centred, and the
  answer in the dreamer's bubble; the Questions jump (MP·77's second part) brings the first turn into view. No section
  label (Part 4).
- The night's page no longer reads by itself: its AI·3 and C4-P·6 lines and `interpret` are gone, and their tests
  move to the session's and the page's. The journal hands `openNight` (Dev's `liveOpening`, counts kept) and Life
  Context's capture to every night's page through one builder (the row's and Life Context's page's).

Test first: the tests alone, `76 issues found` (measured on the replay; the new files do not load). Then the
block:

**The block:**

~~~~diff
diff --git a/app/lib/journal/pages/journal_home.dart b/app/lib/journal/pages/journal_home.dart
--- a/app/lib/journal/pages/journal_home.dart
+++ b/app/lib/journal/pages/journal_home.dart
@@ -32,6 +32,7 @@ import '../../core/app_line.dart' show wordAnimation;
 import '../../core/night_day.dart';
 import '../../core/safe_log.dart';
 import '../../feedback/feedback.dart';
+import '../../readings/opening.dart';
 import '../../readings/painting.dart';
 import '../../readings/readings.dart';
 import '../../life_context/life_context.dart';
@@ -60,6 +61,7 @@ class JournalHome extends StatefulWidget {
     this.preview = '',
     this.feedback,
     this.readNight,
+    this.openNight,
     this.painter,
   });
 
@@ -88,6 +90,9 @@ class JournalHome extends StatefulWidget {
   /// Reads a night through our server (head's message 33), or null.
   final SendNight? readNight;
 
+  /// Asks our server for a night's mirror and each turn (D164), or null.
+  final OpeningSend? openNight;
+
   /// Asks for a read night's own painting (D162), or null.
   final Painter? painter;
 
@@ -280,6 +285,7 @@ class _JournalHomeState extends State<JournalHome> with WidgetsBindingObserver {
         agreed: _settings?.agreed ?? true,
         feedback: widget.feedback,
         readNight: widget.readNight,
+        openNight: widget.openNight,
         personal: _settings?.settings.images == NightImages.personal,
         painter: widget.painter,
       ),
diff --git a/app/lib/journal/pages/journal_page.dart b/app/lib/journal/pages/journal_page.dart
--- a/app/lib/journal/pages/journal_page.dart
+++ b/app/lib/journal/pages/journal_page.dart
@@ -33,6 +33,7 @@ import '../../design/palette.dart';
 import '../../design/stand_ins.dart';
 import '../../design/tokens.g.dart';
 import '../../feedback/feedback.dart';
+import '../../readings/opening.dart';
 import '../../readings/painting.dart';
 import '../../readings/readings.dart';
 import '../../words/lines.g.dart';
@@ -67,6 +68,7 @@ class JournalPage extends StatefulWidget {
     this.agreed = true,
     this.feedback,
     this.readNight,
+    this.openNight,
     this.personal = false,
     this.painter,
   });
@@ -116,6 +118,10 @@ class JournalPage extends StatefulWidget {
   /// Interpretation does nothing. SoulDreams Dev's only.
   final SendNight? readNight;
 
+  /// Asks our server for a night's mirror and each turn (D164), or null:
+  /// Start Interpretation does nothing. SoulDreams Dev's only.
+  final OpeningSend? openNight;
+
   /// Whether Night images is Personal (D162): a read night's row shows its
   /// own painting once it has come.
   final bool personal;
@@ -226,8 +232,9 @@ class _JournalPageState extends State<JournalPage> with WidgetsBindingObserver {
     await _load();
   }
 
-  // A night, as its row opens it, with no search (Life Context's page, D131).
-  Future<void> _openNight(String id) => _push(
+  // A night's page, opened from its row with the search [query], or from
+  // Life Context's page with none (D131).
+  Future<void> _openNight(String id, [String? query]) => _push(
     NightPage(
       journal: widget.journal,
       id: id,
@@ -236,7 +243,10 @@ class _JournalPageState extends State<JournalPage> with WidgetsBindingObserver {
       read: widget.read,
       images: widget.images,
       agreed: widget.agreed,
+      query: query,
       reader: _reader,
+      send: widget.openNight,
+      capture: widget.lifeContext?.capture,
       personal: widget.personal,
       painter: widget.painter,
     ),
@@ -290,21 +300,7 @@ class _JournalPageState extends State<JournalPage> with WidgetsBindingObserver {
         personal: _paintings[night.id],
       ),
       line: contexts[night.id],
-      onTap: () => _push(
-        NightPage(
-          journal: widget.journal,
-          id: night.id,
-          recording: widget.recording,
-          action: widget.nightAction,
-          read: widget.read,
-          images: widget.images,
-          agreed: widget.agreed,
-          query: query,
-          reader: _reader,
-          personal: widget.personal,
-          painter: widget.painter,
-        ),
-      ),
+      onTap: () => _openNight(night.id, query),
     );
     return Scaffold(
       body: SafeArea(
diff --git a/app/lib/journal/pages/night_page.dart b/app/lib/journal/pages/night_page.dart
--- a/app/lib/journal/pages/night_page.dart
+++ b/app/lib/journal/pages/night_page.dart
@@ -16,12 +16,13 @@
 // (MP·38, centred, D112), in bubbles 30 from the screen's left edge and 10 from its
 // right (Spacing.bubbleDreamer), each opening the typing screen to edit
 // it; at the foot, "Add dreams" (MP·29) left and Start Interpretation
-// (EM·1) right, which reads the night with the page's reader, SoulDreams
-// Dev's only (head's message 33), and does nothing without one (P3, as D71
-// Q3); it is gone once the night is read. While the night is read, AI·3
-// shows under the dreams; a reading that fails shows the failure sentence
-// (C4-P·6) alone there, and the night stays unread (handover §5). A read
-// night shows, under its dreams, MP·20, "The Readings" (MP·36) and its
+// (EM·1) right, which opens the interpretation's page (the mirror, the
+// opening, the readings; D164 item 1) with the page's reader and sender,
+// SoulDreams Dev's only, where the night's interpretation stands, and does
+// nothing without them (P3, as D71 Q3); it is gone once the night is read.
+// A read night shows, under its dreams, its opening's turns (the app's
+// lines plain and centred, the dreamer's answers in their bubbles), which
+// the Questions jump brings into view; then MP·20, "The Readings" (MP·36) and its
 // readings, each in the readings' bubble under its tradition's label (W13,
 // its handle until it has a line), with "Made by AI" (MP·71) quietly under
 // each. A recording that
@@ -57,6 +58,8 @@ import '../../design/palette.dart';
 import '../../design/stand_ins.dart';
 import '../../design/tokens.g.dart';
 import '../../words/lines.g.dart';
+import '../../readings/interpretation_page.dart';
+import '../../readings/opening.dart';
 import '../../readings/painting.dart';
 import '../../readings/readings.dart';
 import '../../recording/recording.dart';
@@ -103,6 +106,8 @@ class NightPage extends StatefulWidget {
     this.agreed = true,
     this.query,
     this.reader,
+    this.send,
+    this.capture,
     this.personal = false,
     this.painter,
   });
@@ -115,10 +120,11 @@ class NightPage extends StatefulWidget {
   static const transcribingKey = Key('night-transcribing');
   static const dreamsKey = Key('night-dreams');
   static const readingsKey = Key('night-readings');
-  static const waitingKey = Key('night-reading-waits');
-  static const failedKey = Key('night-reading-failed');
   static const paintingKey = Key('night-painting-made');
 
+  /// A read night's opening: the app's line at turn [index].
+  static Key turnKey(int index) => ValueKey('night-turn-$index');
+
   /// The night's reading at [index].
   static Key readingKey(int index) => ValueKey('reading-$index');
 
@@ -147,10 +153,16 @@ class NightPage extends StatefulWidget {
   /// The search this night was opened from, as searched, or null.
   final String? query;
 
-  /// How Start Interpretation reads the night: SoulDreams Dev's only (head's
-  /// message 33); null, and it does nothing.
+  /// How the interpretation's page reads the night: SoulDreams Dev's only
+  /// (head's message 33); null, and Start Interpretation does nothing.
   final Reader? reader;
 
+  /// How it asks for the mirror and each turn (D164): Dev's only, as [reader].
+  final OpeningSend? send;
+
+  /// Life Context's capture for the answers (C159-I item 1), or null.
+  final Future<int> Function(String night, String text)? capture;
+
   /// Whether Night images is Personal (D162): the night's own painting is
   /// shown, and asked for while it has none.
   final bool personal;
@@ -175,9 +187,8 @@ class _NightPageState extends State<NightPage> {
   // "The Readings" label, which its jump button brings into view.
   final _readingsLabel = GlobalKey();
 
-  // A reading under way, or the last one failed (handover §5).
-  bool _reading = false;
-  bool _failed = false;
+  // A read night's first turn, which the Questions jump brings into view.
+  final _questions = GlobalKey();
 
   // The night's own painting, while Personal (D162); whether it is being
   // made; whether it was asked for since the page opened.
@@ -185,14 +196,9 @@ class _NightPageState extends State<NightPage> {
   bool _making = false;
   bool _asked = false;
 
-  // The part that scrolls: brought to its end, at once, when AI·3 comes, so
-  // it shows where the readings, or the failure sentence, will.
+  // The part that scrolls.
   final _scroll = ScrollController();
 
-  void _toEnd() => WidgetsBinding.instance.addPostFrameCallback((_) {
-    if (mounted && _scroll.hasClients) _scroll.jumpTo(_scroll.position.maxScrollExtent);
-  });
-
   @override
   void initState() {
     super.initState();
@@ -319,26 +325,24 @@ class _NightPageState extends State<NightPage> {
   }
 
   // Start Interpretation: the popup before agreeing (D128); else, with a
-  // reader, the night read once at a time (head's message 33).
+  // reader and a sender, the interpretation's page, where it stands (D164).
   Future<void> _start() async {
     if (!widget.agreed) {
       showAgreementPopup(context);
       return;
     }
     final reader = widget.reader;
-    final night = _night;
-    if (reader == null || night == null || _busy || _reading) return;
-    setState(() {
-      _reading = true;
-      _failed = false;
-    });
-    _toEnd();
-    final done = await interpret(widget.journal, reader, night);
-    if (!mounted) return;
-    setState(() {
-      _reading = false;
-      _failed = done == Interpreted.failed;
-    });
+    final send = widget.send;
+    if (reader == null || send == null || _night == null || _busy) return;
+    final page = InterpretationPage(
+      journal: widget.journal,
+      id: widget.id,
+      send: send,
+      reader: reader,
+      capture: widget.capture,
+      recording: widget.recording,
+    );
+    await Navigator.of(context).push(MaterialPageRoute<void>(builder: (_) => page));
     await _load();
   }
 
@@ -448,7 +452,7 @@ class _NightPageState extends State<NightPage> {
         runSpacing: StandIns.jumpGap,
         children: [
           jump(Jump.dreams, [p.sectionTop, p.sectionBottom], _dreamsLabel),
-          jump(Jump.questions, StandIns.jumpQuestions, null),
+          jump(Jump.questions, StandIns.jumpQuestions, _questions),
           jump(Jump.readings, [tradition.colour!, tradition.colourEnd!], _readingsLabel),
           jump(Jump.reflection, [tag.colour!, tag.colourEnd!], null),
         ],
@@ -624,19 +628,23 @@ class _NightPageState extends State<NightPage> {
     );
   }
 
-  // Under the dreams: a read night's readings (MP·20, "The Readings", each
-  // reading); while one is read, AI·3; when it failed, C4-P·6 alone.
+  // Under the dreams: a read night's opening, each turn's line and answer
+  // (D164 item 2), then its readings (MP·20, "The Readings", each reading).
   List<Widget> _readings(Night n, Palette p, EdgeInsets side) {
-    Widget line(Key key, Line said) => Padding(
-      padding: side,
-      child: Semantics(
-        key: key,
-        liveRegion: true,
-        child: AppLine(said.text(appLanguage), style: StandIns.voiceApp(p.text)),
-      ),
-    );
     if (n.readings case final readings?) {
       return [
+        for (final (i, t) in (n.opening?.turns ?? const <Turn>[]).indexed) ...[
+          const SizedBox(height: Spacing.turnApp),
+          Padding(
+            key: NightPage.turnKey(i),
+            padding: side,
+            child: AppLine(key: i == 0 ? _questions : null, lineOf(t, appLanguage), style: StandIns.voiceApp(p.text)),
+          ),
+          if (t.answer case final words?) ...[
+            const SizedBox(height: StandIns.gap),
+            DreamBubble(words, onTap: () {}),
+          ],
+        ],
         const SizedBox(height: Spacing.turnApp),
         Padding(padding: side, child: AppLine(Lines.MP_20.text(appLanguage), style: StandIns.voiceApp(p.text))),
         const SizedBox(height: StandIns.gap),
@@ -660,8 +668,6 @@ class _NightPageState extends State<NightPage> {
         ],
       ];
     }
-    if (_reading) return [const SizedBox(height: Spacing.turnApp), line(NightPage.waitingKey, Lines.AI_3)];
-    if (_failed) return [const SizedBox(height: Spacing.turnApp), line(NightPage.failedKey, Lines.C4_P_6)];
     return const [];
   }
 }
diff --git a/app/lib/main_dev.dart b/app/lib/main_dev.dart
--- a/app/lib/main_dev.dart
+++ b/app/lib/main_dev.dart
@@ -26,6 +26,7 @@ import 'journal/channel_journal_files.dart';
 import 'journal/night_look.dart';
 import 'journal/pages/journal_home.dart';
 import 'journal/self_check.dart';
+import 'readings/opening.dart';
 import 'readings/painting.dart';
 import 'readings/readings.dart';
 import 'recording/connection.dart';
@@ -51,6 +52,7 @@ void main() {
   final feedback = liveFeedback(betaKey: const String.fromEnvironment('BETA_KEY'));
   // Each night's calls' counts and cost kept beside it (head's message 34).
   final readNight = liveReading(betaKey: const String.fromEnvironment('BETA_KEY'), keepUsage: true);
+  final openNight = liveOpening(betaKey: const String.fromEnvironment('BETA_KEY'), keepUsage: true);
   const read = bool.fromEnvironment('PREVIEW_READ') ? allRead : isRead;
   final painter = Painter(livePainting(betaKey: const String.fromEnvironment('BETA_KEY')));
   // The keyboard check (D50 1): only in a build made with
@@ -59,7 +61,7 @@ void main() {
     SoulDreamsApp(
       home: const bool.fromEnvironment('KEYBOARD_CHECK')
           ? const KeyboardCheck()
-          : JournalHome(files: files, after: check, recording: recording, nightAction: const FounderExport().action, read: read, preview: const String.fromEnvironment('PREVIEW_KEPT'), feedback: feedback, readNight: readNight, painter: painter),
+          : JournalHome(files: files, after: check, recording: recording, nightAction: const FounderExport().action, read: read, preview: const String.fromEnvironment('PREVIEW_KEPT'), feedback: feedback, readNight: readNight, openNight: openNight, painter: painter),
     ),
   );
   if (check != null) unawaited(check);
diff --git a/app/lib/readings/interpretation_page.dart b/app/lib/readings/interpretation_page.dart
new file mode 100644
--- /dev/null
+++ b/app/lib/readings/interpretation_page.dart
@@ -0,0 +1,468 @@
+// The interpretation's page (main-path.md, The Mirror and The Opening; How
+// the AI Appears §3 and §5; D164 item 1), opened by Start Interpretation in
+// SoulDreams Dev. Back (MP·14) top left pauses: everything is already kept
+// in the night (opening.dart), and Start Interpretation resumes it where it
+// was (C128-I item 4).
+//
+// The mirror: while it is asked, AI·7; then the mirror's line (C125-I·3,
+// the founder's stand-in) plain and centred, W6 above the boxes on a night
+// of several dreams, and each dream in its box in the app's voice and face
+// with its tag (MP·34), the read-back the dreamer checks (C135-I D4). Under
+// each box, the controls to move it up, merge it with the next and move it
+// down, icons named for a screen reader by MP·35 and MP·17's handles, which
+// are one part each in the register (Part 4). Tapping a box's text edits it
+// in place; while it is edited, a scissor beside it splits it at the caret
+// (Flutter cannot add a key to the phone's keyboard; Part 4). "Looks right"
+// (MP·16) ends the mirror.
+//
+// The opening: the dreams in the dreamer's voice, then each turn, the app's
+// line (composed, or its kind's stand-in: W1, W3, W4, W5) plain and centred,
+// the dreamer's answer in a bubble from the right; AI·1 before the first
+// turn, AI·2 between turns, AI·3 before the readings (labels; the shimmer
+// is not built). At the foot, while a turn waits for its answer, Interpret
+// Now (W2), a control, above the field, which sends with the keyboard's own
+// send key and, in a build that records, holds the microphone (MP·11, MP·64
+// while it records): the words heard go into the field, and no audio is
+// kept for an answer. A failure shows C4-P·6 alone (handover §5). When the
+// readings are kept, the page goes back to the night's page.
+import 'dart:async';
+
+import 'package:flutter/material.dart';
+
+import '../core/app_line.dart';
+import '../core/language.dart';
+import '../design/palette.dart';
+import '../design/stand_ins.dart';
+import '../design/tokens.g.dart';
+import '../journal/journal.dart';
+import '../journal/pages/parts.dart';
+import '../recording/recording.dart';
+import '../words/lines.g.dart';
+import 'opening.dart';
+import 'readings.dart';
+
+/// [line]'s handle as a visible placeholder (R1): MP·35 and MP·17 are one
+/// part each, so no control has words of its own yet (Part 4).
+String placeholder(Line line) => '[${line.handle}]';
+
+class InterpretationPage extends StatefulWidget {
+  const InterpretationPage({
+    super.key,
+    required this.journal,
+    required this.id,
+    required this.send,
+    required this.reader,
+    this.capture,
+    this.recording,
+  });
+
+  static const waitingKey = Key('interpretation-waits');
+  static const failedKey = Key('interpretation-failed');
+  static const looksRightKey = Key('interpretation-looks-right');
+  static const splitKey = Key('interpretation-split');
+  static const fieldKey = Key('interpretation-field');
+  static const micKey = Key('interpretation-mic');
+  static const nowKey = Key('interpretation-now');
+
+  /// Dream [i]'s box at the mirror, and its text field.
+  static Key boxKey(int i) => ValueKey('mirror-box-$i');
+  static Key fieldOf(int i) => ValueKey('mirror-field-$i');
+
+  /// The controls under dream [i]'s box.
+  static Key upKey(int i) => ValueKey('mirror-up-$i');
+  static Key mergeKey(int i) => ValueKey('mirror-merge-$i');
+  static Key downKey(int i) => ValueKey('mirror-down-$i');
+
+  /// The app's line at turn [i], and the dreamer's answer to it.
+  static Key turnKey(int i) => ValueKey('turn-$i');
+  static Key answerKey(int i) => ValueKey('answer-$i');
+
+  final Journal journal;
+  final String id;
+  final OpeningSend send;
+  final Reader reader;
+
+  /// Life Context's capture, which keeps nothing while Off (D134).
+  final Future<int> Function(String night, String text)? capture;
+
+  /// How to record by voice, or null; no audio is kept for an answer.
+  final Recording? recording;
+
+  @override
+  State<InterpretationPage> createState() => _InterpretationPageState();
+}
+
+class _InterpretationPageState extends State<InterpretationPage> {
+  late final Session _session;
+  final _boxes = <TextEditingController>[];
+  final _focus = <FocusNode>[];
+  int? _editing;
+  final _answer = TextEditingController();
+  final _scroll = ScrollController();
+  bool _left = false;
+
+  // A spoken answer: its session, and the field's words before it began.
+  RecordingSession? _heard;
+  String _before = '';
+  String _finals = '';
+
+  // A recording for answers: the same microphone and key, nothing kept.
+  Recording? get _voice => switch (widget.recording) {
+    final r? when r.on => Recording(on: true, microphone: r.microphone, key: r.key, connect: r.connect),
+    _ => null,
+  };
+
+  @override
+  void initState() {
+    super.initState();
+    _session = Session(
+      journal: widget.journal,
+      id: widget.id,
+      send: widget.send,
+      reader: widget.reader,
+      capture: widget.capture,
+    )..addListener(_changed);
+    unawaited(_session.start());
+  }
+
+  @override
+  void dispose() {
+    _session.removeListener(_changed);
+    unawaited(_heard?.cancel());
+    for (final c in _boxes) {
+      c.dispose();
+    }
+    for (final f in _focus) {
+      f.dispose();
+    }
+    _answer.dispose();
+    _scroll.dispose();
+    super.dispose();
+  }
+
+  void _changed() {
+    if (!mounted) return;
+    if (_session.stage == Stage.read && !_left) {
+      _left = true;
+      Navigator.of(context).pop();
+      return;
+    }
+    _syncBoxes();
+    setState(() {});
+    WidgetsBinding.instance.addPostFrameCallback((_) {
+      if (mounted && _scroll.hasClients && _session.stage != Stage.mirror) {
+        _scroll.jumpTo(_scroll.position.maxScrollExtent);
+      }
+    });
+  }
+
+  // The boxes follow the mirror when it changed other than by typing.
+  void _syncBoxes() {
+    final mirror = _session.mirror;
+    if (_boxes.length == mirror.length && [for (final c in _boxes) c.text].join('\u0000') == mirror.join('\u0000')) {
+      return;
+    }
+    for (final c in _boxes) {
+      c.dispose();
+    }
+    for (final f in _focus) {
+      f.dispose();
+    }
+    _boxes
+      ..clear()
+      ..addAll([for (final d in mirror) TextEditingController(text: d)]);
+    _focus
+      ..clear()
+      ..addAll([
+        for (var i = 0; i < mirror.length; i++)
+          FocusNode()..addListener(() => setState(() => _editing = _focus.indexWhere((f) => f.hasFocus))),
+      ]);
+    _editing = null;
+  }
+
+  Future<void> _split() async {
+    final i = _editing;
+    if (i == null || i < 0) return;
+    final at = _boxes[i].selection;
+    if (!at.isValid) return;
+    await _session.split(i, at.baseOffset);
+  }
+
+  Future<void> _send([String? _]) async {
+    final text = _answer.text;
+    if (await _session.answer(text)) _answer.clear();
+  }
+
+  Future<void> _now() async {
+    final text = _answer.text;
+    _answer.clear();
+    await _session.interpretNow(text);
+  }
+
+  Future<void> _mic() async {
+    if (_heard case final session?) {
+      await session.stop();
+      return;
+    }
+    final voice = _voice;
+    if (voice == null) return;
+    _before = _answer.text;
+    _finals = '';
+    final session = RecordingSession(
+      voice,
+      onHeard: (done, shown) {
+        _finals += done;
+        _answer.text = _before + _finals + shown;
+      },
+      onLevel: (_) {},
+      onStopping: () {},
+      onEnded: () {
+        _answer.text = _before + _finals;
+        if (mounted) setState(() => _heard = null);
+      },
+    );
+    setState(() => _heard = session);
+    if (!await session.start() && mounted) setState(() => _heard = null);
+  }
+
+  @override
+  Widget build(BuildContext context) {
+    final p = Palette.of(context);
+    const side = EdgeInsets.symmetric(horizontal: Spacing.pageSide);
+    final stage = _session.stage;
+    return Scaffold(
+      body: SafeArea(
+        child: Column(
+          crossAxisAlignment: CrossAxisAlignment.stretch,
+          children: [
+            Padding(
+              padding: side,
+              child: Align(
+                alignment: Alignment.centerLeft,
+                child: BackControl(onPressed: () => Navigator.of(context).pop()),
+              ),
+            ),
+            Expanded(
+              child: ListView(
+                controller: _scroll,
+                padding: const EdgeInsets.symmetric(vertical: StandIns.gap),
+                children: [
+                  if (stage == Stage.mirror) ..._mirror(p, side) else ..._opening(p, side),
+                  ..._state(p, side),
+                ],
+              ),
+            ),
+            if (stage == Stage.mirror)
+              Padding(
+                padding: const EdgeInsets.all(StandIns.gap),
+                child: Center(
+                  // At large text the words shrink to stay on one row.
+                  child: FittedBox(
+                    fit: BoxFit.scaleDown,
+                    child: KeyedSubtree(
+                      key: InterpretationPage.looksRightKey,
+                      child: PlainButton(Lines.MP_16.text(appLanguage), onPressed: () => _session.looksRight()),
+                    ),
+                  ),
+                ),
+              ),
+            if (stage == Stage.turn) _foot(p, side),
+          ],
+        ),
+      ),
+    );
+  }
+
+  Widget _app(String text, EdgeInsets side, Palette p, {Key? key}) => Padding(
+    key: key,
+    padding: side,
+    child: AppLine(text, style: StandIns.voiceApp(p.text), response: true),
+  );
+
+  // The mirror: its line, W6 on a night of several dreams, the boxes.
+  List<Widget> _mirror(Palette p, EdgeInsets side) {
+    final last = _boxes.length - 1;
+    Widget control(Key key, IconData icon, Line name, VoidCallback onTap) => Semantics(
+      key: key,
+      button: true,
+      label: placeholder(name),
+      excludeSemantics: true,
+      child: IconButton(onPressed: onTap, icon: Icon(icon, color: p.buttonText)),
+    );
+    return [
+      _app(Lines.C125_I_3.text(appLanguage), side, p),
+      if (_boxes.length > 1) ...[
+        const SizedBox(height: StandIns.gap),
+        _app(Lines.W6.text(appLanguage), side, p),
+      ],
+      for (var i = 0; i < _boxes.length; i++) ...[
+        const SizedBox(height: StandIns.gap),
+        Padding(
+          key: InterpretationPage.boxKey(i),
+          padding: side,
+          child: DecoratedBox(
+            decoration: BoxDecoration(
+              border: Border.all(color: p.buttonBorder),
+              borderRadius: BorderRadius.circular(Spacing.radius),
+            ),
+            child: Padding(
+              padding: StandIns.bubblePadding,
+              child: Column(
+                crossAxisAlignment: CrossAxisAlignment.start,
+                children: [
+                  DecoratedBox(
+                    decoration: BoxDecoration(
+                      gradient: LinearGradient(colors: [p.tagTop, p.tagBottom]),
+                      borderRadius: BorderRadius.circular(Spacing.radius),
+                    ),
+                    child: Padding(
+                      padding: StandIns.labelPadding,
+                      child: Text(Lines.MP_34(n: i + 1).text(appLanguage), style: TypeRoles.button.style(p.tagText)),
+                    ),
+                  ),
+                  Row(
+                    crossAxisAlignment: CrossAxisAlignment.start,
+                    children: [
+                      Expanded(
+                        child: TextField(
+                          key: InterpretationPage.fieldOf(i),
+                          controller: _boxes[i],
+                          focusNode: _focus[i],
+                          maxLines: null,
+                          style: StandIns.voiceApp(p.text),
+                          decoration: const InputDecoration.collapsed(hintText: null),
+                          onChanged: (text) => _session.edit(i, text),
+                        ),
+                      ),
+                      if (_editing == i)
+                        Semantics(
+                          key: InterpretationPage.splitKey,
+                          button: true,
+                          label: placeholder(Lines.MP_17),
+                          excludeSemantics: true,
+                          child: IconButton(onPressed: _split, icon: Icon(Icons.content_cut, color: p.buttonText)),
+                        ),
+                    ],
+                  ),
+                ],
+              ),
+            ),
+          ),
+        ),
+        if (last > 0)
+          Padding(
+            padding: side,
+            child: Row(
+              mainAxisAlignment: MainAxisAlignment.center,
+              children: [
+                if (i > 0) control(InterpretationPage.upKey(i), Icons.arrow_upward, Lines.MP_35, () => _session.moveUp(i)),
+                if (i < last) ...[
+                  control(InterpretationPage.mergeKey(i), Icons.call_merge, Lines.MP_17, () => _session.merge(i)),
+                  control(InterpretationPage.downKey(i), Icons.arrow_downward, Lines.MP_35, () => _session.moveDown(i)),
+                ],
+              ],
+            ),
+          ),
+      ],
+    ];
+  }
+
+  // Past the mirror: the dreams in the dreamer's voice, then each turn.
+  List<Widget> _opening(Palette p, EdgeInsets side) {
+    final night = _session.night;
+    final opening = night?.opening;
+    if (night == null || opening == null || _session.stage == Stage.failed) return const [];
+    return [
+      for (final d in night.dreams) ...[
+        DreamBubble(d, onTap: () {}),
+        const SizedBox(height: StandIns.bubbleGap),
+      ],
+      for (final (i, t) in opening.turns.indexed) ...[
+        const SizedBox(height: Spacing.turnApp),
+        _app(lineOf(t, appLanguage), side, p, key: InterpretationPage.turnKey(i)),
+        if (t.answer case final words?) ...[
+          const SizedBox(height: StandIns.gap),
+          KeyedSubtree(key: InterpretationPage.answerKey(i), child: DreamBubble(words, onTap: () {})),
+        ],
+      ],
+    ];
+  }
+
+  // The waiting label, or the failure sentence alone.
+  List<Widget> _state(Palette p, EdgeInsets side) {
+    Widget line(Key key, Line said) => Padding(
+      padding: side,
+      child: Semantics(
+        key: key,
+        liveRegion: true,
+        child: AppLine(said.text(appLanguage), style: StandIns.voiceApp(p.text)),
+      ),
+    );
+    return switch (_session.stage) {
+      Stage.waiting => [
+        const SizedBox(height: Spacing.turnApp),
+        line(InterpretationPage.waitingKey, switch (_session.wait) {
+          Wait.mirror => Lines.AI_7,
+          Wait.first => Lines.AI_1,
+          Wait.next => Lines.AI_2,
+          _ => Lines.AI_3,
+        }),
+      ],
+      Stage.failed => [const SizedBox(height: Spacing.turnApp), line(InterpretationPage.failedKey, Lines.C4_P_6)],
+      _ => const [],
+    };
+  }
+
+  // Interpret Now above the field; the field sends with the keyboard.
+  Widget _foot(Palette p, EdgeInsets side) {
+    final voice = _voice;
+    return Padding(
+      padding: const EdgeInsets.fromLTRB(Spacing.pageSide, StandIns.gap, Spacing.pageSide, StandIns.gap),
+      child: Column(
+        mainAxisSize: MainAxisSize.min,
+        children: [
+          FittedBox(
+            fit: BoxFit.scaleDown,
+            child: KeyedSubtree(
+              key: InterpretationPage.nowKey,
+              child: PlainButton(Lines.W2.text(appLanguage), onPressed: _now),
+            ),
+          ),
+          const SizedBox(height: StandIns.gap),
+          DecoratedBox(
+            decoration: BoxDecoration(
+              border: Border.all(color: p.buttonBorder),
+              borderRadius: BorderRadius.circular(Spacing.radius),
+            ),
+            child: Padding(
+              padding: StandIns.labelPadding,
+              child: Row(
+                children: [
+                  Expanded(
+                    child: TextField(
+                      key: InterpretationPage.fieldKey,
+                      controller: _answer,
+                      minLines: 1,
+                      maxLines: 4,
+                      textInputAction: TextInputAction.send,
+                      style: TypeRoles.voiceDreamer.style(p.text),
+                      decoration: const InputDecoration.collapsed(hintText: null),
+                      onSubmitted: _send,
+                    ),
+                  ),
+                  if (voice != null)
+                    IconButton(
+                      key: InterpretationPage.micKey,
+                      tooltip: _heard != null ? Lines.MP_64.text(appLanguage) : Lines.MP_11.text(appLanguage),
+                      onPressed: _mic,
+                      icon: Icon(_heard != null ? Icons.stop_rounded : Icons.mic_none, color: p.buttonText),
+                    ),
+                ],
+              ),
+            ),
+          ),
+        ],
+      ),
+    );
+  }
+}
diff --git a/app/lib/readings/opening.dart b/app/lib/readings/opening.dart
--- a/app/lib/readings/opening.dart
+++ b/app/lib/readings/opening.dart
@@ -143,6 +143,20 @@ final _wordEnd = RegExp(r'[\p{L}\p{N}]$', unicode: true);
   return (rest: before.replaceFirst(_before, '').trim(), now: true);
 }
 
+/// What the app says at [turn] in [lang]: its composed line, or the
+/// founder's stand-in for its kind (main-path.md, The Opening; handover §5):
+/// W1, W3, W4, and W5 naming the bridge's image.
+String lineOf(Turn turn, Lang lang) =>
+    turn.line ??
+    switch (turn.kind) {
+      TurnKind.stoodOut => Lines.W1.text(lang),
+      TurnKind.stance => Lines.W3.text(lang),
+      TurnKind.asking => Lines.W4.text(lang),
+      TurnKind.bridge => Lines.W5(pointedImage: turn.image!).text(lang),
+      // A question always has its line (Turn).
+      TurnKind.question => throw StateError('question'),
+    };
+
 /// Where a session stands.
 enum Stage { idle, waiting, mirror, turn, read, failed, nothing, gone }
 
diff --git a/app/lib/readings/readings.dart b/app/lib/readings/readings.dart
--- a/app/lib/readings/readings.dart
+++ b/app/lib/readings/readings.dart
@@ -5,19 +5,17 @@
 // The answer is one to three readings, each a tradition (its place among
 // the lens labels, W13) and its words, and each model call's counts and cost
 // (head's message 34), kept beside the readings only in the builds that keep
-// them (SoulDreams Dev; the founder's, later). What Start Interpretation does: the
-// readings kept in the night, which is then read; a failure keeps nothing,
-// and the night stays unread (handover §5). Nothing of a night is ever
-// logged: a failure logs its status alone (R3). SoulDreams Dev only; until
-// the instructions come, our server answers with its stand-in.
+// them (SoulDreams Dev; the founder's, later). With an opening (D164 item
+// 2), the request holds its turns answered. Start Interpretation's session
+// (opening.dart) asks for them and keeps them. Nothing of a night is ever
+// logged (R3). SoulDreams Dev only; until the instructions come, our server
+// answers with its stand-in.
 import 'dart:convert';
 import 'dart:io';
 
 import 'package:flutter/foundation.dart';
 
 import '../core/hosts.dart';
-import '../core/safe_log.dart';
-import '../journal/journal.dart';
 import '../journal/night.dart';
 import '../life_context/life_context.dart';
 
@@ -154,29 +152,3 @@ final class Reader {
   /// What Life Context gives at this moment (D134).
   Future<List<String>?> kept() => _kept();
 }
-
-/// What one Start Interpretation did.
-enum Interpreted { nothing, read, failed, gone }
-
-/// Reads [night] with [reader] and keeps its readings in [journal]. A night
-/// already read, or with no dream in words yet, is not sent.
-Future<Interpreted> interpret(Journal journal, Reader reader, Night night) async {
-  if (night.readings != null || night.dreams.isEmpty) return Interpreted.nothing;
-  final NightAnswer answer;
-  try {
-    answer = await reader.read(night);
-  } on Object catch (e) {
-    SafeLog.event(LogEvent.readingFailed, [e is ReadingFailure ? e.status : -3]);
-    return Interpreted.failed;
-  }
-  final bool kept;
-  try {
-    kept = await journal.keepReadings(night.id, answer.readings, usage: answer.usage);
-  } on Object {
-    SafeLog.event(LogEvent.readingKeepFailed);
-    return Interpreted.failed;
-  }
-  if (!kept) return Interpreted.gone;
-  SafeLog.event(LogEvent.readingRead, [answer.readings.length]);
-  return Interpreted.read;
-}
diff --git a/app/test/dev_only_test.dart b/app/test/dev_only_test.dart
--- a/app/test/dev_only_test.dart
+++ b/app/test/dev_only_test.dart
@@ -105,6 +105,7 @@ void main() {
     );
     expect(files, containsAll(['lib/feedback/feedback.dart', 'lib/feedback/feedback_section.dart']));
     expect(files, containsAll(['lib/readings/readings.dart', 'lib/readings/painting.dart']));
+    expect(files, containsAll(['lib/readings/opening.dart', 'lib/readings/interpretation_page.dart']));
   });
 
   // R8, D108: the journal's pages, which testers will get, carry only the
diff --git a/app/test/journal/pages/journal_home_test.dart b/app/test/journal/pages/journal_home_test.dart
--- a/app/test/journal/pages/journal_home_test.dart
+++ b/app/test/journal/pages/journal_home_test.dart
@@ -20,7 +20,9 @@ import 'package:souldreams/journal/pages/journal_home.dart';
 import 'package:souldreams/journal/pages/journal_page.dart';
 import 'package:souldreams/journal/pages/typing_page.dart';
 import 'package:souldreams/onboarding/onboarding.dart';
+import 'package:souldreams/readings/opening.dart';
 import 'package:souldreams/readings/painting.dart';
+import 'package:souldreams/readings/readings.dart';
 import 'package:souldreams/recording/recording.dart';
 import 'package:souldreams/settings/consents.dart';
 import 'package:souldreams/settings/settings.dart';
@@ -186,6 +188,17 @@ void main() {
     expect(page.painter, same(painter));
   });
 
+  testWidgets("Dev's sender for the opening is handed to the journal", (tester) async {
+    JournalStore.newQueueForTests();
+    final send = OpeningSend(
+      mirror: (body) async => throw const ReadingFailure(0),
+      next: (body) async => throw const ReadingFailure(0),
+    );
+    await tester.pumpWidget(SoulDreamsApp(home: JournalHome(files: agreed(MemoryJournalFiles()), openNight: send)));
+    await tester.pumpAndSettle();
+    expect(tester.widget<JournalPage>(find.byType(JournalPage)).openNight, same(send));
+  });
+
   testWidgets('by default no night is read', (tester) async {
     JournalStore.newQueueForTests();
     await tester.pumpWidget(SoulDreamsApp(home: JournalHome(files: agreed(MemoryJournalFiles()))));
@@ -281,7 +294,7 @@ void main() {
       contains(
         'JournalHome(files: files, after: check, recording: recording, nightAction: const FounderExport().action, '
         "read: read, preview: const String.fromEnvironment('PREVIEW_KEPT'), feedback: feedback, readNight: readNight, "
-        'painter: painter)',
+        'openNight: openNight, painter: painter)',
       ),
     );
     // Every night read only in a build made for the by-eye preview (D110).
@@ -294,6 +307,8 @@ void main() {
     // message 33: SoulDreams Dev only).
     // Each night's calls' counts kept beside it (head's message 34).
     expect(text, contains("liveReading(betaKey: const String.fromEnvironment('BETA_KEY'), keepUsage: true);"));
+    // The mirror and each turn, the same way (D164).
+    expect(text, contains("liveOpening(betaKey: const String.fromEnvironment('BETA_KEY'), keepUsage: true);"));
     // A read night's own painting, through our server with the same key (D162).
     expect(text, contains("final painter = Painter(livePainting(betaKey: const String.fromEnvironment('BETA_KEY')));"));
   });
diff --git a/app/test/journal/pages/journal_page_test.dart b/app/test/journal/pages/journal_page_test.dart
--- a/app/test/journal/pages/journal_page_test.dart
+++ b/app/test/journal/pages/journal_page_test.dart
@@ -25,6 +25,8 @@ import 'package:souldreams/journal/pages/parts.dart';
 import 'package:souldreams/journal/pages/sky_mark.dart';
 import 'package:souldreams/journal/pages/typing_page.dart';
 import 'package:souldreams/journal/row_text.dart';
+import 'package:souldreams/readings/interpretation_page.dart';
+import 'package:souldreams/readings/opening.dart';
 import 'package:souldreams/readings/painting.dart';
 import 'package:souldreams/readings/readings.dart';
 import 'package:souldreams/journal/sky.dart';
@@ -670,9 +672,9 @@ void main() {
     expect(find.byType(TypingPage), findsOneWidget);
   });
 
-  // The readings (head's message 33): given SoulDreams Dev's reading, a
-  // night opened from its row reads with Start Interpretation; back on the
-  // list, its row shows it read (its painting).
+  // The readings (head's message 33; D164): given SoulDreams Dev's reading
+  // and sender, a night opened from its row is read through the
+  // interpretation's page; back on the list, its row shows it read.
   testWidgets("with a reading, Start Interpretation reads; the row shows it read", (tester) async {
     final h = await Harness.make();
     final n = await keep(h, 'two-dreams-en', stockholm(2026, 6, 2, 23));
@@ -686,6 +688,10 @@ void main() {
           sent.add(body);
           return (readings: [Reading(0, '[STAND-IN · 1]')], usage: null);
         },
+        openNight: OpeningSend(
+          mirror: (body) async => (dreams: n.dreams, usage: null),
+          next: (body) async => (next: null, usage: null),
+        ),
       ),
     );
     final look = lookOf(n, read: true, paintings: NightArt.paintings);
@@ -695,8 +701,10 @@ void main() {
     await tester.pumpAndSettle();
     await tester.tap(find.byKey(NightPage.startKey));
     await tester.pumpAndSettle();
+    await tester.tap(find.byKey(InterpretationPage.looksRightKey));
+    await tester.pumpAndSettle();
     // Life Context absent: nothing kept is sent.
-    expect(sent, [requestOf(n, null)]);
+    expect(sent, [requestOf(n.withOpening(Opening()), null)]);
     expect((await h.journal.night(n.id))!.readings, [Reading(0, '[STAND-IN · 1]')]);
     await tester.tap(find.byKey(BackControl.buttonKey));
     await tester.pumpAndSettle();
@@ -713,6 +721,6 @@ void main() {
     await tester.tap(find.byKey(NightPage.startKey));
     await tester.pumpAndSettle();
     expect((await h.journal.night(n.id))!.readings, isNull);
-    expect(find.byKey(NightPage.waitingKey, skipOffstage: false), findsNothing);
+    expect(find.byType(InterpretationPage), findsNothing);
   });
 }
diff --git a/app/test/journal/pages/night_page_test.dart b/app/test/journal/pages/night_page_test.dart
--- a/app/test/journal/pages/night_page_test.dart
+++ b/app/test/journal/pages/night_page_test.dart
@@ -5,9 +5,9 @@
 // typing screen; Add dreams and Start Interpretation at the foot; the menu,
 // a bordered pill opening the phone's menu, holding delete, spoken as
 // MP·39, and above it the item an entry point gives (D107 item 1); one confirmation, Cancel first, Delete destructive; deleting
-// leaves nothing. The readings (head's message 33): Start Interpretation
-// reads the night with the page's reader (SoulDreams Dev's), AI·3 while it
-// waits, C4-P·6 alone when it fails; a read night shows MP·20, "The
+// leaves nothing. The readings (head's message 33; D164): Start
+// Interpretation opens the interpretation's page with the page's reader and
+// sender (SoulDreams Dev's); a read night shows its opening, MP·20, "The
 // Readings" (MP·36) and its readings, each under its tradition's label.
 import 'dart:async';
 import 'dart:io';
@@ -30,6 +30,8 @@ import 'package:souldreams/journal/pages/parts.dart';
 import 'package:souldreams/journal/pages/typing_page.dart';
 import 'package:souldreams/journal/row_text.dart';
 import 'package:souldreams/journal/search.dart';
+import 'package:souldreams/readings/interpretation_page.dart';
+import 'package:souldreams/readings/opening.dart';
 import 'package:souldreams/readings/painting.dart';
 import 'package:souldreams/readings/readings.dart';
 import 'package:souldreams/recording/recording.dart';
@@ -95,7 +97,9 @@ void main() {
     bool images = true,
     bool agreed = true,
     Reader? reader,
+    OpeningSend? send,
     List<Reading>? readings,
+    Opening? opening,
     bool personal = false,
     Painter? painter,
   }) async {
@@ -118,7 +122,7 @@ void main() {
       await h.store.save(n);
     }
     if (readings != null) {
-      n = n.withReadings(readings);
+      n = n.withOpening(opening).withReadings(readings);
       await h.store.save(n);
     }
     // A first read that fails leaves the page blank, with no picture.
@@ -135,6 +139,7 @@ void main() {
           query: query,
           agreed: agreed,
           reader: reader,
+          send: send,
           personal: personal,
           painter: painter,
         ),
@@ -970,39 +975,43 @@ void main() {
   // the server's stand-in gives them: no tradition's words.
   final three = [Reading(0, '[STAND-IN · 1]'), Reading(1, '[STAND-IN · 2]'), Reading(2, '[STAND-IN · 3]')];
 
-  // A reader whose answer waits for [answer]; each request kept.
-  ({Reader reader, List<Map<String, Object?>> sent, Completer<List<Reading>> Function() next}) held() {
-    final sent = <Map<String, Object?>>[];
-    var answer = Completer<List<Reading>>();
-    final reader = Reader((body) {
-      sent.add(body);
-      return answer.future.then((r) => (readings: r, usage: null));
-    }, () async => null);
+  // Our server's stand-in, at once: the mirror as sent, no turn, then
+  // [readings]; each request kept.
+  ({Reader reader, OpeningSend send, List<String> sent}) quick([List<Reading>? readings]) {
+    final sent = <String>[];
     return (
-      reader: reader,
       sent: sent,
-      next: () => answer = Completer<List<Reading>>(),
+      send: OpeningSend(
+        mirror: (body) async {
+          sent.add('mirror');
+          return (dreams: (body['dreams']! as List<Object?>).cast<String>(), usage: null);
+        },
+        next: (body) async {
+          sent.add('opening');
+          return (next: null, usage: null);
+        },
+      ),
+      reader: Reader((body) async {
+        sent.add('reading');
+        return (readings: readings ?? three, usage: null);
+      }, () async => null),
     );
   }
 
-  testWidgets('Start Interpretation: AI·3 while it reads, then the readings, kept', (tester) async {
-    final r = held();
-    final answer = r.next();
-    await open(tester, reader: r.reader);
+  // D164 item 1: Start Interpretation opens the interpretation's page; once
+  // the readings are kept, the night's page shows them.
+  testWidgets('Start Interpretation opens the mirror; read, the readings show', (tester) async {
+    final q = quick();
+    await open(tester, reader: q.reader, send: q.send);
     expect(find.byKey(NightPage.readingsKey, skipOffstage: false), findsNothing);
     await tester.tap(find.byKey(NightPage.startKey));
-    await tester.pump();
-    await tester.pump();
-    expect(find.descendant(of: find.byKey(NightPage.waitingKey), matching: find.byType(AppLine)), findsOneWidget);
-    expect(tester.widget<AppLine>(find.byType(AppLine).last).text, Lines.AI_3.text(Lang.en));
-    expect(r.sent, [requestOf(n, null)]);
-    // A second tap while it reads sends nothing more.
-    await tester.tap(find.byKey(NightPage.startKey), warnIfMissed: false);
-    await tester.pump();
-    expect(r.sent, hasLength(1));
-    answer.complete(three);
     await tester.pumpAndSettle();
-    expect(find.byKey(NightPage.waitingKey, skipOffstage: false), findsNothing);
+    expect(find.byType(InterpretationPage), findsOneWidget);
+    expect(q.sent, ['mirror']);
+    await tester.tap(find.byKey(InterpretationPage.looksRightKey));
+    await tester.pumpAndSettle();
+    expect(q.sent, ['mirror', 'opening', 'reading']);
+    expect(find.byType(InterpretationPage), findsNothing);
     expect(find.byKey(NightPage.readingsKey, skipOffstage: false), findsOneWidget);
     for (final x in three) {
       expect(find.text(x.text, skipOffstage: false), findsOneWidget);
@@ -1013,54 +1022,57 @@ void main() {
     expect(find.byKey(NightPage.addKey), findsOneWidget);
   });
 
-  testWidgets('a failed reading: C4-P·6 alone, unread; Start Interpretation again', (tester) async {
-    final r = held();
-    final first = r.next();
-    await open(tester, reader: r.reader);
+  testWidgets('left at the mirror: Start Interpretation resumes it there', (tester) async {
+    final q = quick();
+    await open(tester, reader: q.reader, send: q.send);
     await tester.tap(find.byKey(NightPage.startKey));
-    await tester.pump();
-    first.completeError(const ReadingFailure(502));
     await tester.pumpAndSettle();
-    expect(find.descendant(of: find.byKey(NightPage.failedKey), matching: find.byType(AppLine)), findsOneWidget);
-    expect(tester.widget<AppLine>(find.byType(AppLine).last).text, Lines.C4_P_6.text(Lang.en));
-    expect(find.byKey(NightPage.waitingKey, skipOffstage: false), findsNothing);
-    expect(find.byKey(NightPage.readingsKey, skipOffstage: false), findsNothing);
-    expect(find.text(Lines.MP_20.text(Lang.en), skipOffstage: false), findsNothing);
-    expect((await h.journal.night(n.id))!.readings, isNull);
-    final second = r.next();
+    await tester.tap(find.byKey(BackControl.buttonKey));
+    await tester.pumpAndSettle();
+    expect(find.byType(InterpretationPage), findsNothing);
     await tester.tap(find.byKey(NightPage.startKey));
-    await tester.pump();
-    await tester.pump();
-    expect(find.byKey(NightPage.failedKey), findsNothing);
-    expect(find.byKey(NightPage.waitingKey), findsOneWidget);
-    second.complete(three.take(1).toList());
     await tester.pumpAndSettle();
-    expect(find.byKey(NightPage.readingKey(0), skipOffstage: false), findsOneWidget);
-    expect(find.byKey(NightPage.readingKey(1), skipOffstage: false), findsNothing);
+    expect(find.byKey(InterpretationPage.looksRightKey), findsOneWidget);
+    expect(q.sent, ['mirror']);
   });
 
-  testWidgets('the waiting and failure lines are heard as they come', (tester) async {
-    final r = held();
-    final answer = r.next();
-    await open(tester, reader: r.reader);
+  testWidgets('without a sender, Start Interpretation opens nothing', (tester) async {
+    final q = quick();
+    await open(tester, reader: q.reader);
     await tester.tap(find.byKey(NightPage.startKey));
-    await tester.pump();
-    await tester.pump();
-    expect(tester.widget<Semantics>(find.byKey(NightPage.waitingKey)).properties.liveRegion, isTrue);
-    answer.completeError(const ReadingFailure(0));
     await tester.pumpAndSettle();
-    expect(tester.widget<Semantics>(find.byKey(NightPage.failedKey)).properties.liveRegion, isTrue);
+    expect(find.byType(InterpretationPage), findsNothing);
+    expect(q.sent, isEmpty);
   });
 
   testWidgets('before agreeing, with a reader: the popup, nothing sent', (tester) async {
-    final r = held();
-    r.next();
-    await open(tester, wide: true, agreed: false, reader: r.reader);
+    final q = quick();
+    await open(tester, wide: true, agreed: false, reader: q.reader, send: q.send);
     await tester.tap(find.byKey(NightPage.startKey));
     await tester.pumpAndSettle();
     expect(find.text(PendingLines.MP_101.text(Lang.en)), findsOneWidget);
-    expect(r.sent, isEmpty);
-    expect(find.byKey(NightPage.waitingKey), findsNothing);
+    expect(q.sent, isEmpty);
+    expect(find.byType(InterpretationPage), findsNothing);
+  });
+
+  // D164 item 2: a read night shows its opening between its dreams and
+  // MP·20; the Questions jump brings its first turn into view.
+  testWidgets('a read night shows its opening; Questions jumps to it', (tester) async {
+    final opening = Opening(turns: [
+      Turn(TurnKind.stoodOut, answer: '[stood out]'),
+      Turn(TurnKind.question, line: '[STAND-IN · question 1]', answer: '[answer]'),
+    ]);
+    await open(tester, read: isRead, readings: three, opening: opening);
+    final first = find.text(Lines.W1.text(Lang.en), skipOffstage: false);
+    expect(first, findsOneWidget);
+    expect(find.text('[STAND-IN · question 1]', skipOffstage: false), findsOneWidget);
+    expect(find.widgetWithText(DreamBubble, '[answer]', skipOffstage: false), findsOneWidget);
+    final mp20 = find.text(Lines.MP_20.text(Lang.en), skipOffstage: false);
+    expect(tester.getTopLeft(first).dy, lessThan(tester.getTopLeft(mp20).dy));
+    expect(tester.getTopLeft(find.text(n.dreams.last, skipOffstage: false)).dy, lessThan(tester.getTopLeft(first).dy));
+    await tester.tap(find.byKey(NightPage.jumpKey(Jump.questions)));
+    await tester.pumpAndSettle();
+    expect(first.hitTestable(), findsOneWidget);
   });
 
   // A window tall enough to hold the whole night, so every part is built.
@@ -1276,14 +1288,13 @@ void main() {
     });
 
     testWidgets('read by Start Interpretation, then painted', (tester) async {
-      final r = held();
-      final answer = r.next();
+      final q = quick();
       final p = painting();
-      await open(tester, read: isRead, reader: r.reader, personal: true, painter: p.painter);
+      await open(tester, read: isRead, reader: q.reader, send: q.send, personal: true, painter: p.painter);
       expect(p.asked, isEmpty);
       await tester.tap(find.byKey(NightPage.startKey));
-      await tester.pump();
-      answer.complete(three);
+      await tester.pumpAndSettle();
+      await tester.tap(find.byKey(InterpretationPage.looksRightKey));
       await tester.pumpAndSettle();
       expect(p.asked, hasLength(1));
       expect(find.text(Lines.MP_81.text(Lang.en)), findsOneWidget);
diff --git a/app/test/readings/interpretation_page_test.dart b/app/test/readings/interpretation_page_test.dart
new file mode 100644
--- /dev/null
+++ b/app/test/readings/interpretation_page_test.dart
@@ -0,0 +1,311 @@
+// The interpretation's page (main-path.md, The Mirror and The Opening; How
+// the AI Appears §3, §5; D164 item 1): AI·7 while the mirror is asked; the
+// mirror's line, W6 on a night of several dreams, each dream in its box
+// with its tag, controls to move up, merge and move down, the scissor while
+// a box is edited, "Looks right"; then the dreams in the dreamer's voice and
+// each turn, the app's line and the dreamer's answer; AI·1, AI·2 and AI·3
+// while each is asked; the field at the foot, typed or spoken, and
+// Interpret Now above it; C4-P·6 alone on a failure. Back pauses. Every
+// word on screen is a line or an invented night's (R1, R2).
+import 'dart:async';
+
+import 'package:flutter/material.dart';
+import 'package:flutter_test/flutter_test.dart';
+import 'package:souldreams/core/app_line.dart';
+import 'package:souldreams/journal/night.dart';
+import 'package:souldreams/journal/pages/parts.dart';
+import 'package:souldreams/readings/interpretation_page.dart';
+import 'package:souldreams/readings/opening.dart';
+import 'package:souldreams/readings/readings.dart';
+import 'package:souldreams/recording/recording.dart';
+import 'package:souldreams/words/lines.g.dart';
+
+import '../journal/pages/harness.dart';
+import '../journal/zones.dart';
+import '../recording/fakes.dart';
+
+/// Our server, held: each step's answer waits for the test.
+final class Held {
+  final sent = <(String, Map<String, Object?>)>[];
+  final _answers = <Completer<Object>>[];
+
+  Completer<Object> _next(String path, Map<String, Object?> body) {
+    sent.add((path, body));
+    final c = Completer<Object>();
+    _answers.add(c);
+    return c;
+  }
+
+  /// Answers the oldest step waiting with [answer], or fails it with [error].
+  void answer(Object answer) => _answers.removeAt(0).complete(answer);
+  void fail(Object error) => _answers.removeAt(0).completeError(error);
+
+  OpeningSend get send => OpeningSend(
+    mirror: (body) async => await _next('mirror', body).future as MirrorAnswer,
+    next: (body) async => await _next('opening', body).future as NextAnswer,
+  );
+
+  Reader get reader => Reader((body) async => await _next('reading', body).future as NightAnswer, () async => null);
+}
+
+void main() {
+  late Harness h;
+  late Night n;
+  late Held server;
+  late List<(String, String)> captured;
+  final readings = [Reading(0, '[STAND-IN · 1]')];
+
+  // A window tall enough for every box, or a phone's.
+  Future<void> open(WidgetTester tester, {String key = 'named-three-dreams-sv', Recording? recording, bool phone = false}) async {
+    tester.view.physicalSize = Size(1170, phone ? 2532 : 7000);
+    tester.view.devicePixelRatio = 3;
+    addTearDown(tester.view.reset);
+    h = await Harness.make();
+    n = await keep(h, key, stockholm(2026, 6, 2, 23));
+    server = Held();
+    captured = [];
+    await h.pump(
+      tester,
+      Opener(
+        () async => InterpretationPage(
+          journal: h.journal,
+          id: n.id,
+          send: server.send,
+          reader: server.reader,
+          capture: (night, text) async {
+            captured.add((night, text));
+            return 1;
+          },
+          recording: recording,
+        ),
+      ),
+    );
+    await tester.tap(find.byKey(Opener.openKey));
+    await tester.pump();
+    await tester.pump();
+  }
+
+  // The mirror read back as sent: the stand-in's way (Part 4).
+  Future<void> mirror(WidgetTester tester) async {
+    server.answer((dreams: n.dreams, usage: null));
+    await tester.pumpAndSettle();
+  }
+
+  Future<void> next(WidgetTester tester, Turn? turn) async {
+    server.answer((next: turn, usage: null));
+    await tester.pumpAndSettle();
+  }
+
+  String lineIn(WidgetTester tester, Key key) =>
+      tester.widget<AppLine>(find.descendant(of: find.byKey(key), matching: find.byType(AppLine))).text;
+
+  testWidgets('AI·7 while the mirror is asked, heard as it comes', (tester) async {
+    await open(tester);
+    expect(server.sent.single.$1, 'mirror');
+    expect(server.sent.single.$2, mirrorRequest(n));
+    expect(lineIn(tester, InterpretationPage.waitingKey), Lines.AI_7.text(Lang.en));
+    expect(tester.widget<Semantics>(find.byKey(InterpretationPage.waitingKey)).properties.liveRegion, isTrue);
+  });
+
+  testWidgets('the mirror: its line, W6, each dream boxed with its tag', (tester) async {
+    await open(tester);
+    await mirror(tester);
+    expect(find.text(Lines.C125_I_3.text(Lang.en)), findsOneWidget);
+    expect(find.text(Lines.W6.text(Lang.en)), findsOneWidget);
+    for (final (i, d) in n.dreams.indexed) {
+      expect(find.text(Lines.MP_34(n: i + 1).text(Lang.en)), findsOneWidget);
+      expect(find.descendant(of: find.byKey(InterpretationPage.boxKey(i)), matching: find.text(d)), findsOneWidget);
+    }
+    expect(find.byKey(InterpretationPage.looksRightKey), findsOneWidget);
+    expect(find.text(Lines.MP_16.text(Lang.en)), findsOneWidget);
+    expect(find.byKey(InterpretationPage.fieldKey), findsNothing);
+  });
+
+  testWidgets('one dream: no W6, no controls between boxes', (tester) async {
+    await open(tester, key: 'one-dream-sv');
+    await mirror(tester);
+    expect(find.text(Lines.W6.text(Lang.en)), findsNothing);
+    expect(find.byKey(InterpretationPage.mergeKey(0)), findsNothing);
+    expect(find.byKey(InterpretationPage.downKey(0)), findsNothing);
+  });
+
+  testWidgets('move down, move up and merge: the boxes follow, kept', (tester) async {
+    await open(tester);
+    await mirror(tester);
+    final [a, b, c] = n.dreams;
+    await tester.tap(find.byKey(InterpretationPage.downKey(0)));
+    await tester.pumpAndSettle();
+    expect((await h.journal.night(n.id))!.opening!.mirror, [b, a, c]);
+    await tester.tap(find.byKey(InterpretationPage.upKey(2)));
+    await tester.pumpAndSettle();
+    expect((await h.journal.night(n.id))!.opening!.mirror, [b, c, a]);
+    await tester.tap(find.byKey(InterpretationPage.mergeKey(0)));
+    await tester.pumpAndSettle();
+    expect((await h.journal.night(n.id))!.opening!.mirror, ['$b\n$c', a]);
+    expect(find.descendant(of: find.byKey(InterpretationPage.boxKey(1)), matching: find.text(a)), findsOneWidget);
+    expect(find.byKey(InterpretationPage.upKey(0)), findsNothing);
+    expect(find.byKey(InterpretationPage.downKey(1)), findsNothing);
+  });
+
+  testWidgets('a box edited in place; the scissor splits at the caret', (tester) async {
+    await open(tester);
+    await mirror(tester);
+    expect(find.byKey(InterpretationPage.splitKey), findsNothing);
+    await tester.enterText(find.byKey(InterpretationPage.fieldOf(0)), '[one] [two]');
+    await tester.pumpAndSettle();
+    expect((await h.journal.night(n.id))!.opening!.mirror!.first, '[one] [two]');
+    final field = tester.widget<TextField>(find.byKey(InterpretationPage.fieldOf(0)));
+    field.controller!.selection = const TextSelection.collapsed(offset: 5);
+    await tester.pump();
+    await tester.tap(find.byKey(InterpretationPage.splitKey));
+    await tester.pumpAndSettle();
+    expect((await h.journal.night(n.id))!.opening!.mirror!.take(2), ['[one]', '[two]']);
+    expect(find.text(Lines.MP_34(n: 4).text(Lang.en)), findsOneWidget);
+  });
+
+  testWidgets('the controls are named by their handles until filed in parts', (tester) async {
+    final handle = tester.ensureSemantics();
+    await open(tester);
+    await mirror(tester);
+    expect(tester.getSemantics(find.byKey(InterpretationPage.mergeKey(0))).label, '[MP·17]');
+    expect(tester.getSemantics(find.byKey(InterpretationPage.downKey(0))).label, '[MP·35]');
+    expect(tester.getSemantics(find.byKey(InterpretationPage.upKey(1))).label, '[MP·35]');
+    handle.dispose();
+  });
+
+  testWidgets('Looks right: AI·1, then W1 for what stood out, the field', (tester) async {
+    await open(tester);
+    await mirror(tester);
+    await tester.tap(find.byKey(InterpretationPage.looksRightKey));
+    await tester.pump();
+    await tester.pump();
+    expect(lineIn(tester, InterpretationPage.waitingKey), Lines.AI_1.text(Lang.en));
+    await next(tester, Turn(TurnKind.stoodOut));
+    expect(find.byKey(InterpretationPage.looksRightKey), findsNothing);
+    for (final d in n.dreams) {
+      expect(find.widgetWithText(DreamBubble, d), findsOneWidget);
+    }
+    expect(lineIn(tester, InterpretationPage.turnKey(0)), Lines.W1.text(Lang.en));
+    expect(find.byKey(InterpretationPage.fieldKey), findsOneWidget);
+    expect(find.text(Lines.W2.text(Lang.en)), findsOneWidget);
+  });
+
+  testWidgets('an answer typed and sent: its bubble, AI·2, then the question', (tester) async {
+    await open(tester);
+    await mirror(tester);
+    await tester.tap(find.byKey(InterpretationPage.looksRightKey));
+    await tester.pump();
+    await next(tester, Turn(TurnKind.stoodOut));
+    await tester.enterText(find.byKey(InterpretationPage.fieldKey), '[stood out]');
+    await tester.testTextInput.receiveAction(TextInputAction.send);
+    await tester.pump();
+    await tester.pump();
+    expect(lineIn(tester, InterpretationPage.waitingKey), Lines.AI_2.text(Lang.en));
+    expect(find.descendant(of: find.byKey(InterpretationPage.answerKey(0)), matching: find.text('[stood out]')),
+        findsOneWidget);
+    await next(tester, Turn(TurnKind.question, line: '[STAND-IN · question 1]'));
+    expect(tester.widget<TextField>(find.byKey(InterpretationPage.fieldKey)).controller!.text, isEmpty);
+    expect(lineIn(tester, InterpretationPage.turnKey(1)), '[STAND-IN · question 1]');
+  });
+
+  testWidgets("the bridge's stand-in names its image", (tester) async {
+    await open(tester);
+    await mirror(tester);
+    await tester.tap(find.byKey(InterpretationPage.looksRightKey));
+    await tester.pump();
+    await next(tester, Turn(TurnKind.bridge, image: '[STAND-IN · image]'));
+    expect(lineIn(tester, InterpretationPage.turnKey(0)), Lines.W5(pointedImage: '[STAND-IN · image]').text(Lang.en));
+  });
+
+  testWidgets('Interpret Now: what is typed kept, AI·3, then back, read', (tester) async {
+    await open(tester);
+    await mirror(tester);
+    await tester.tap(find.byKey(InterpretationPage.looksRightKey));
+    await tester.pump();
+    await next(tester, Turn(TurnKind.stoodOut));
+    await tester.enterText(find.byKey(InterpretationPage.fieldKey), '[typed]');
+    await tester.tap(find.byKey(InterpretationPage.nowKey));
+    await tester.pump();
+    await tester.pump();
+    expect(lineIn(tester, InterpretationPage.waitingKey), Lines.AI_3.text(Lang.en));
+    expect(server.sent.last.$1, 'reading');
+    server.answer((readings: readings, usage: null));
+    await tester.pumpAndSettle();
+    expect(find.byType(InterpretationPage), findsNothing);
+    final read = (await h.journal.night(n.id))!;
+    expect(read.readings, readings);
+    expect(read.opening!.turns.single.answer, '[typed]');
+    expect(captured, [(n.id, '[typed]')]);
+  });
+
+  testWidgets('a failure: C4-P·6 alone, heard; nothing else kept', (tester) async {
+    await open(tester);
+    await mirror(tester);
+    await tester.tap(find.byKey(InterpretationPage.looksRightKey));
+    await tester.pump();
+    server.fail(const ReadingFailure(502));
+    await tester.pumpAndSettle();
+    expect(lineIn(tester, InterpretationPage.failedKey), Lines.C4_P_6.text(Lang.en));
+    expect(tester.widget<Semantics>(find.byKey(InterpretationPage.failedKey)).properties.liveRegion, isTrue);
+    expect(find.byKey(InterpretationPage.waitingKey), findsNothing);
+    expect(find.byKey(InterpretationPage.fieldKey), findsNothing);
+    expect(find.byType(DreamBubble), findsNothing);
+    expect((await h.journal.night(n.id))!.opening, isNull);
+  });
+
+  testWidgets('Back pauses: the page goes, the opening stays', (tester) async {
+    await open(tester);
+    await mirror(tester);
+    await tester.tap(find.byKey(BackControl.buttonKey));
+    await tester.pumpAndSettle();
+    expect(find.byType(InterpretationPage), findsNothing);
+    expect((await h.journal.night(n.id))!.opening!.mirror, n.dreams);
+  });
+
+  testWidgets('a spoken answer: the words heard go into the field', (tester) async {
+    final mic = SilentMicrophone();
+    final link = MemoryLink();
+    await open(tester,
+        recording: Recording(on: true, microphone: mic, key: () async => 'k', connect: (_) async => link));
+    await mirror(tester);
+    await tester.tap(find.byKey(InterpretationPage.looksRightKey));
+    await tester.pump();
+    await next(tester, Turn(TurnKind.stoodOut));
+    await tester.tap(find.byKey(InterpretationPage.micKey));
+    await tester.pump();
+    await tester.pump();
+    expect(mic.running, isTrue);
+    link.reply(reply(done: ['[spoken'], shown: [' words]']));
+    await tester.pump();
+    expect(tester.widget<TextField>(find.byKey(InterpretationPage.fieldKey)).controller!.text, '[spoken words]');
+    await tester.tap(find.byKey(InterpretationPage.micKey));
+    await tester.pump();
+    link.reply(reply(done: [' words]']));
+    link.reply(reply(finished: true));
+    await tester.pumpAndSettle();
+    expect(mic.running, isFalse);
+    expect(tester.widget<TextField>(find.byKey(InterpretationPage.fieldKey)).controller!.text, '[spoken words]');
+    expect((await h.journal.night(n.id))!.opening!.turns.single.answer, isNull);
+  });
+
+  testWidgets('no microphone in a build that does not record', (tester) async {
+    await open(tester);
+    await mirror(tester);
+    await tester.tap(find.byKey(InterpretationPage.looksRightKey));
+    await tester.pump();
+    await next(tester, Turn(TurnKind.stoodOut));
+    expect(find.byKey(InterpretationPage.micKey), findsNothing);
+  });
+
+  testWidgets('at three times the text size, nothing overflows', (tester) async {
+    tester.platformDispatcher.textScaleFactorTestValue = 3;
+    addTearDown(tester.platformDispatcher.clearTextScaleFactorTestValue);
+    await open(tester, phone: true);
+    await mirror(tester);
+    expect(tester.takeException(), isNull);
+    await tester.tap(find.byKey(InterpretationPage.looksRightKey));
+    await tester.pump();
+    await next(tester, Turn(TurnKind.stoodOut));
+    expect(tester.takeException(), isNull);
+  });
+}
diff --git a/app/test/readings/opening_test.dart b/app/test/readings/opening_test.dart
--- a/app/test/readings/opening_test.dart
+++ b/app/test/readings/opening_test.dart
@@ -18,12 +18,12 @@ import 'package:souldreams/readings/readings.dart';
 import 'package:souldreams/settings/consents.dart';
 import 'package:souldreams/settings/settings.dart';
 import 'package:souldreams/settings/settings_controller.dart';
-import 'package:souldreams/words/lines.g.dart' show Lang;
+import 'package:souldreams/words/lines.g.dart';
 
 import '../fixtures.dart';
 import '../journal/memory_journal_files.dart';
 import '../journal/zones.dart';
-import 'readings_test.dart' show FakeServer;
+import 'readings_test.dart' show BrokenFiles, FakeServer;
 
 /// One model call's counts, made up for the tests.
 const mirrorCall = {'step': 'mirror', 'model': 'stand-in', 'input': 0, 'output': 0, 'cacheRead': 0, 'cacheWrite': 0, 'cost': 0};
@@ -190,6 +190,22 @@ void main() {
     });
   });
 
+  group("the app's line at a turn", () {
+    test("the composed line, else its kind's stand-in", () {
+      expect(lineOf(Turn(TurnKind.question, line: '[q]'), Lang.en), '[q]');
+      expect(lineOf(Turn(TurnKind.stance, line: '[s]'), Lang.en), '[s]');
+      expect(lineOf(Turn(TurnKind.stoodOut), Lang.en), Lines.W1.text(Lang.en));
+      expect(lineOf(Turn(TurnKind.stance), Lang.sv), Lines.W3.text(Lang.sv));
+      expect(lineOf(Turn(TurnKind.asking), Lang.en), Lines.W4.text(Lang.en));
+    });
+
+    test("the bridge's stand-in names its image", () {
+      final line = lineOf(Turn(TurnKind.bridge, image: '[i]'), Lang.en);
+      expect(line, Lines.W5(pointedImage: '[i]').text(Lang.en));
+      expect(line, contains('[i]'));
+    });
+  });
+
   group('a session', () {
     late Journal journal;
     late List<Night> nights;
@@ -462,6 +478,29 @@ void main() {
       expect(sent, isEmpty);
     });
 
+    test('the readings that cannot be kept: failed, a code', () async {
+      final files = BrokenFiles();
+      final store = await JournalStore.open(files);
+      final broken = Journal(store, zone: const FixedZone(1), random: Random(4));
+      await store.save(nights[0]);
+      final s = Session(
+        journal: broken,
+        id: nights[0].id,
+        send: OpeningSend(
+          mirror: (body) async => (dreams: nights[0].dreams, usage: null),
+          next: (body) async => (next: null, usage: null),
+        ),
+        reader: Reader((body) async {
+          files.failing = true;
+          return (readings: readings, usage: null);
+        }, () async => null),
+      );
+      await s.start();
+      await s.looksRight();
+      expect(s.stage, Stage.failed);
+      expect(lines, ['readingKeepFailed']);
+    });
+
     test('a night deleted meanwhile: gone, nothing made again', () async {
       final s = session(nights[0]);
       await s.start();
diff --git a/app/test/readings/readings_test.dart b/app/test/readings/readings_test.dart
--- a/app/test/readings/readings_test.dart
+++ b/app/test/readings/readings_test.dart
@@ -255,11 +255,10 @@ void main() {
     });
   });
 
-  group('Start Interpretation', () {
+  // The night kept: its readings and its opening (D155 item 2; D164 item 2).
+  group('the night kept', () {
     late Journal journal;
     late List<Night> nights;
-    late List<Map<String, Object?>> sent;
-    late Object? fails;
 
     setUp(() async {
       final store = await JournalStore.open(MemoryJournalFiles());
@@ -268,77 +267,6 @@ void main() {
       for (final n in nights) {
         await store.save(n);
       }
-      sent = [];
-      fails = null;
-    });
-
-    Reader reader() => Reader((body) async {
-      sent.add(body);
-      if (fails case final f?) throw f;
-      return answer;
-    }, () async => null);
-
-    test('the readings kept in the night, which is read; one code', () async {
-      expect(await interpret(journal, reader(), nights[2]), Interpreted.read);
-      final read = await journal.night(nights[2].id);
-      expect(read!.readings, readings);
-      expect(read.usage, usage);
-      expect(read.withEntries(nights[2].entries), nights[2].withReadings(readings, usage: usage));
-      expect(sent, [requestOf(nights[2], null)]);
-      expect(lines, ['readingRead 2']);
-    });
-
-    test('a failure keeps nothing, the night unread; its status logged', () async {
-      for (final (f, line) in [
-        (const ReadingFailure(502), 'readingFailed 502'),
-        (const ReadingFailure(0), 'readingFailed 0'),
-        (StateError('invented failure text'), 'readingFailed -3'),
-      ]) {
-        lines.clear();
-        fails = f;
-        expect(await interpret(journal, reader(), nights[0]), Interpreted.failed);
-        expect((await journal.night(nights[0].id))!.readings, isNull);
-        expect(lines, [line]);
-      }
-    });
-
-    test('a night already read is not read again', () async {
-      await journal.keepReadings(nights[0].id, readings);
-      expect(await interpret(journal, reader(), (await journal.night(nights[0].id))!), Interpreted.nothing);
-      expect(sent, isEmpty);
-    });
-
-    test('a night with no dream in words yet is not sent', () async {
-      final waiting = nights[0].withEntries([Waiting('e' * 32)]);
-      expect(await interpret(journal, reader(), waiting), Interpreted.nothing);
-      expect(sent, isEmpty);
-    });
-
-    test('a night deleted while read keeps nothing, not made again', () async {
-      final r = Reader((body) async {
-        await journal.delete(nights[1].id);
-        return answer;
-      }, () async => null);
-      expect(await interpret(journal, r, nights[1]), Interpreted.gone);
-      expect(await journal.night(nights[1].id), isNull);
-      expect(lines, isEmpty);
-    });
-
-    test('the readings that cannot be kept: failed, a code', () async {
-      final r = Reader((body) async => answer, () async => null);
-      final files = BrokenFiles();
-      final broken = Journal(await JournalStore.open(files), random: Random(4));
-      files.failing = true;
-      expect(await interpret(broken, r, nights[1]), Interpreted.failed);
-      expect(lines, ['readingKeepFailed']);
-    });
-
-    test("a build that keeps no counts: the readings kept, no usage", () async {
-      final r = Reader((body) async => unkept, () async => null);
-      expect(await interpret(journal, r, nights[2]), Interpreted.read);
-      final read = await journal.night(nights[2].id);
-      expect(read!.readings, readings);
-      expect(read.usage, isNull);
     });
 
     test('keepReadings: a night read keeps its first readings', () async {
diff --git a/tool/app_mutations.py b/tool/app_mutations.py
--- a/tool/app_mutations.py
+++ b/tool/app_mutations.py
@@ -3,7 +3,7 @@
 # During a task, only chosen rows (D95): --rows A1,A7 or --files lib/a.dart,lib/b.dart
 # Parallel by default (D129), each worker in its own copy of app/ in
 # $TMPDIR: --jobs N sets the workers; --serial runs as before D129.
-# Expected: every row "caught" (A1 to A925, A480 dropped (c19p-import: no filed line holds a braced sentence since C19-P, so no build can reach one; the helper is proved on made-up lines, A545), A418 to A422, A424 to A426, A429 and A781 dropped (curated-set, D149: the date's shade is gone), A369 and A409 to A411 dropped (curated-set, D147: the placeholder paintings and the code-drawn stars are gone), A551, A552, A710 and A711 dropped (life-context, D134: Off pauses, so Settings asks nothing at Off and deletes nothing), A744 dropped (D134 item 5: the seed no longer depends on Life Context being on), A610 dropped (an equivalent change: a row's least height is the pill's own 44 and its padding), A518, A521, A540, A553, A554, A558, A574, A575, A583, A585 to A600, A629, A635, A645 and A646 dropped (redesign-c, D128: there is no withdrawing, no consent row or readings page, no idle wait; D127's pill inside is gone), A288, A291, A537, A538, A539, A543, A546, A623, A624, A626, A627, A633 and A634 dropped (redesign-c, D127: the consents left onboarding and its full page, "I don't agree" no longer goes back, Next is gone), A301, A302, A526, A527, A530, A541, A549, A550, A566 and A578 dropped (redesign-c, D125: the first empty journal's pointer and arrow, the night images consent and the gear's spacing are gone), A277, A278, A281, A300 and A507 dropped (redesign-c, D121 item 5,
+# Expected: every row "caught" (A1 to A925, A879 to A884, A888, A892 to A895 and A899 to A901 dropped (interpretation-flow, D164: Start Interpretation opens the interpretation's page, whose session reads; its rows are A996 on), A480 dropped (c19p-import: no filed line holds a braced sentence since C19-P, so no build can reach one; the helper is proved on made-up lines, A545), A418 to A422, A424 to A426, A429 and A781 dropped (curated-set, D149: the date's shade is gone), A369 and A409 to A411 dropped (curated-set, D147: the placeholder paintings and the code-drawn stars are gone), A551, A552, A710 and A711 dropped (life-context, D134: Off pauses, so Settings asks nothing at Off and deletes nothing), A744 dropped (D134 item 5: the seed no longer depends on Life Context being on), A610 dropped (an equivalent change: a row's least height is the pill's own 44 and its padding), A518, A521, A540, A553, A554, A558, A574, A575, A583, A585 to A600, A629, A635, A645 and A646 dropped (redesign-c, D128: there is no withdrawing, no consent row or readings page, no idle wait; D127's pill inside is gone), A288, A291, A537, A538, A539, A543, A546, A623, A624, A626, A627, A633 and A634 dropped (redesign-c, D127: the consents left onboarding and its full page, "I don't agree" no longer goes back, Next is gone), A301, A302, A526, A527, A530, A541, A549, A550, A566 and A578 dropped (redesign-c, D125: the first empty journal's pointer and arrow, the night images consent and the gear's spacing are gone), A277, A278, A281, A300 and A507 dropped (redesign-c, D121 item 5,
 # D122: withdrawing no longer removes the consent or returns to the start, so its rows went; the journal's deletion
 # takes the audio, so A300's retry cannot follow, and A518 holds the cut on a withdrawal; A544 holds A507's
 # answers), A363 dropped (redesign-b, D119: the owed handles are filed, owed.dart is gone), A24ah, A24ar, A24as, A252 to A255 and A270 dropped (redesign-a, D110: naming, the record button, the row's summary and chevron are gone, and the night's page no longer stands under BelowTapBox, which A271 still covers), A375 dropped (D112: New Dream stands on a night sky, not the painted gradient; A408 holds it), A313 dropped (c17p-import: every part shown is filed, so an empty `missing` is the real one; back when a part loses its line), A207 and A223 dropped (D97), A213 dropped (the kick's offline check went; the loop's is A219), A55 dropped (D74.3), A73, A83 and A142 dropped (D88), A80 and A81 dropped (Task 16e), A86 to A88 and A99 dropped (D87), A94 dropped (D86), A82 and A128 to A130 dropped (D90), with the rows A24a to A24au of
@@ -1541,7 +1541,7 @@ ROWS = [
      '',
      'test/journal/pages/night_page_test.dart', 'a given item runs once, with the night shown'),
     ('A322', 'lib/journal/pages/journal_page.dart',
-     '          action: widget.nightAction,\n',
+     '      action: widget.nightAction,\n',
      '',
      'test/journal/pages/journal_page_test.dart', "a row hands its night's page the menu's item"),
     ('A323', 'lib/journal/pages/journal_home.dart',
@@ -1772,7 +1772,7 @@ ROWS = [
      '        read: false,\n        paintings: NightArt.paintings,',
      'test/journal/pages/journal_page_test.dart', "a read night's row shows its painting"),
     ('A377', 'lib/journal/pages/journal_page.dart',
-     '          read: widget.read,\n',
+     '      read: widget.read,\n',
      '',
      'test/journal/pages/journal_page_test.dart', "a row hands its night's page whether it is read"),
     ('A378', 'lib/journal/pages/journal_page.dart',
@@ -2140,12 +2140,12 @@ ROWS = [
      '                          style: const TextStyle(fontWeight: FontWeight.w400),',
      'test/journal/pages/night_page_test.dart', 'from a search: the first match in its dream, in Bold'),
     ('A478', 'lib/journal/pages/journal_page.dart',
-     '          query: query,\n',
+     '      query: query,\n',
      '',
      'test/journal/pages/journal_search_test.dart', 'a result opens its night'),
     ('A479', 'lib/journal/pages/journal_page.dart',
-     '          query: query,\n',
-     '          query: _search.text,\n',
+     '      query: query,\n',
+     '      query: _search.text,\n',
      'test/journal/pages/journal_search_test.dart', 'a row opened with no search hands no query'),
     # D119 item 2 (the owner's addition): no shown line holds an unfilled braced sentence
     ('A481', 'test/words/shown_lines_test.dart',
@@ -2269,8 +2269,8 @@ ROWS = [
      '        personal: _paintings[night.id],',
      'test/journal/pages/journal_page_test.dart', 'with Night images Off, a read row shows the gradient'),
     ('A511', 'lib/journal/pages/journal_page.dart',
-     '          images: widget.images,\n',
-     '',
+     '      images: widget.images,\n      agreed:',
+     '      agreed:',
      'test/journal/pages/journal_page_test.dart', 'with Night images Off, a read row shows the gradient'),
     ('A512', 'lib/journal/pages/night_page.dart',
      'paintings: NightArt.paintings, images: widget.images, personal: _own);',
@@ -2638,8 +2638,8 @@ ROWS = [
      '        agreed: true,',
      'test/journal/pages/journal_home_test.dart', 'not agreed: the page is told, nothing retried'),
     ('A651', 'lib/journal/pages/journal_page.dart',
-     '          agreed: widget.agreed,\n          query: query,',
-     '          query: query,',
+     '      agreed: widget.agreed,\n      query: query,',
+     '      query: query,',
      'test/journal/pages/journal_page_test.dart', 'before agreeing: the typing screen and a night are told'),
     ('A652', 'lib/journal/pages/journal_page.dart',
      'recording: widget.recording, agreed: widget.agreed),',
@@ -3034,8 +3034,8 @@ ROWS = [
      '',
      'test/journal/pages/journal_home_test.dart', 'the preview seeds before the journal opens; a failure, a code'),
     ('A752', 'lib/main_dev.dart',
-     ", preview: const String.fromEnvironment('PREVIEW_KEPT'), feedback: feedback, readNight: readNight, painter: painter)",
-     ', feedback: feedback, readNight: readNight, painter: painter)',
+     ", preview: const String.fromEnvironment('PREVIEW_KEPT'), feedback: feedback, readNight:",
+     ', feedback: feedback, readNight:',
      'test/journal/pages/journal_home_test.dart', 'SoulDreams Dev hands its phone check and recording to the list'),
     ('A753', 'lib/main.dart',
      "import 'core/safe_log.dart';\n",
@@ -3383,8 +3383,8 @@ ROWS = [
      '',
      'test/settings/settings_page_test.dart', 'Feedback: after the kept row, before the actions, given a sender'),
     ('A835', 'lib/journal/pages/journal_home.dart',
-     '        feedback: widget.feedback,\n        readNight: widget.readNight,\n        personal:',
-     '        readNight: widget.readNight,\n        personal:',
+     '        feedback: widget.feedback,\n        readNight: widget.readNight,\n',
+     '        readNight: widget.readNight,\n',
      'test/settings/settings_page_test.dart', 'Feedback: after the kept row, before the actions, given a sender'),
     ('A836', 'lib/main_dev.dart',
      "  final feedback = liveFeedback(betaKey: const String.fromEnvironment('BETA_KEY'));",
@@ -3565,30 +3565,6 @@ ROWS = [
      '_send(requestOf(night, await _kept()))',
      '_send(requestOf(night, null))',
      'test/readings/readings_test.dart', 'the Reader sends what Life Context gives when it reads'),
-    ('A879', 'lib/readings/readings.dart',
-     'if (night.readings != null || night.dreams.isEmpty)',
-     'if (night.dreams.isEmpty)',
-     'test/readings/readings_test.dart', 'a night already read is not read again'),
-    ('A880', 'lib/readings/readings.dart',
-     'if (night.readings != null || night.dreams.isEmpty)',
-     'if (night.readings != null)',
-     'test/readings/readings_test.dart', 'a night with no dream in words yet is not sent'),
-    ('A881', 'lib/readings/readings.dart',
-     '[e is ReadingFailure ? e.status : -3]',
-     '[-3]',
-     'test/readings/readings_test.dart', 'a failure keeps nothing, the night unread; its status logged'),
-    ('A882', 'lib/readings/readings.dart',
-     '  if (!kept) return Interpreted.gone;\n',
-     '',
-     'test/readings/readings_test.dart', 'a night deleted while read keeps nothing, not made again'),
-    ('A883', 'lib/readings/readings.dart',
-     '    SafeLog.event(LogEvent.readingKeepFailed);',
-     '    SafeLog.event(LogEvent.readingFailed);',
-     'test/readings/readings_test.dart', 'the readings that cannot be kept: failed, a code'),
-    ('A884', 'lib/readings/readings.dart',
-     'SafeLog.event(LogEvent.readingRead, [answer.readings.length]);',
-     'SafeLog.event(LogEvent.readingRead);',
-     'test/readings/readings_test.dart', 'the readings kept in the night, which is read; one code'),
     ('A885', 'lib/journal/journal.dart',
      'n.readings == null ? n.withOpening(opening).withReadings(readings, usage: usage) : n',
      'n.withOpening(opening).withReadings(readings, usage: usage)',
@@ -3602,39 +3578,19 @@ ROWS = [
      '  if (usage.contains(null)) return null;\n',
      '',
      'test/readings/readings_test.dart', 'an answer that is not one to three whole readings: -1'),
-    ('A888', 'lib/readings/readings.dart',
-     'usage: answer.usage)',
-     'usage: null)',
-     'test/readings/readings_test.dart', 'the readings kept in the night, which is read; one code'),
     ('A889', 'lib/journal/journal.dart',
      '.withReadings(readings, usage: usage)',
      '.withReadings(readings)',
      'test/readings/readings_test.dart', 'the readings kept in the night, which is read; one code'),
     ('A890', 'lib/main_dev.dart',
-     'keepUsage: true',
-     'keepUsage: false',
+     "liveReading(betaKey: const String.fromEnvironment('BETA_KEY'), keepUsage: true)",
+     "liveReading(betaKey: const String.fromEnvironment('BETA_KEY'))",
      'test/journal/pages/journal_home_test.dart', 'SoulDreams Dev hands its phone check and recording to the list'),
     # The readings on a night's page, and SoulDreams Dev's reader (head's message 33).
     ('A891', 'lib/journal/pages/night_page.dart',
      '      return;\n    }\n    final reader = widget.reader;',
      '    }\n    final reader = widget.reader;',
      'test/journal/pages/night_page_test.dart', 'before agreeing, with a reader: the popup, nothing sent'),
-    ('A892', 'lib/journal/pages/night_page.dart',
-     ' || _busy || _reading) return;',
-     ' || _busy) return;',
-     'test/journal/pages/night_page_test.dart', 'Start Interpretation: AI·3 while it reads, then the readings, kept'),
-    ('A893', 'lib/journal/pages/night_page.dart',
-     '      _failed = done == Interpreted.failed;',
-     '      _failed = false;',
-     'test/journal/pages/night_page_test.dart', 'a failed reading: C4-P·6 alone, unread; Start Interpretation again'),
-    ('A894', 'lib/journal/pages/night_page.dart',
-     '    _toEnd();\n    final done',
-     '    final done',
-     'test/journal/pages/night_page_test.dart', 'Start Interpretation: AI·3 while it reads, then the readings, kept'),
-    ('A895', 'lib/journal/pages/night_page.dart',
-     '      _reading = false;\n      _failed = done',
-     '      _reading = true;\n      _failed = done',
-     'test/journal/pages/night_page_test.dart', 'a failed reading: C4-P·6 alone, unread; Start Interpretation again'),
     ('A896', 'lib/journal/pages/night_page.dart',
      'right: n.readings != null',
      'right: n.readings != null && n.dreams.isEmpty',
@@ -3647,18 +3603,6 @@ ROWS = [
      'lens < parts.length ? parts[lens]',
      'lens <= parts.length ? parts[lens]',
      'test/journal/pages/night_page_test.dart', "a tradition's label: W13's part at its place, else its handle"),
-    ('A899', 'lib/journal/pages/night_page.dart',
-     'line(NightPage.waitingKey, Lines.AI_3)',
-     'line(NightPage.waitingKey, Lines.AI_4)',
-     'test/journal/pages/night_page_test.dart', 'Start Interpretation: AI·3 while it reads, then the readings, kept'),
-    ('A900', 'lib/journal/pages/night_page.dart',
-     'line(NightPage.failedKey, Lines.C4_P_6)',
-     'line(NightPage.failedKey, Lines.EM_8)',
-     'test/journal/pages/night_page_test.dart', 'a failed reading: C4-P·6 alone, unread; Start Interpretation again'),
-    ('A901', 'lib/journal/pages/night_page.dart',
-     '        key: key,\n        liveRegion: true,',
-     '        key: key,\n        liveRegion: false,',
-     'test/journal/pages/night_page_test.dart', 'the waiting and failure lines are heard as they come'),
     ('A902', 'lib/journal/pages/night_page.dart',
      'child: AppLine(Lines.MP_20.text(appLanguage)',
      'child: AppLine(Lines.MP_38.text(appLanguage)',
@@ -3696,9 +3640,9 @@ ROWS = [
      'Reader(send, () async => <String>[])',
      'test/journal/pages/journal_page_test.dart', "with a reading, Start Interpretation reads; the row shows it read"),
     ('A911', 'lib/journal/pages/journal_page.dart',
-     '          query: query,\n          reader: _reader,',
-     '          query: query,',
-     'test/journal/pages/journal_page_test.dart', "with a reading, Start Interpretation reads; the row shows it read"),
+     '      query: query,\n      reader: _reader,',
+     '      query: query,',
+     'test/journal/pages/journal_page_test.dart', 'with a reading, Start Interpretation reads; the row shows it read'),
     ('A912', 'lib/journal/pages/journal_home.dart',
      '        readNight: widget.readNight,\n',
      '',
@@ -3937,8 +3881,8 @@ ROWS = [
      'personal: null,',
      'test/journal/pages/journal_page_test.dart', "Personal: a read row shows the night's own painting"),
     ('A972', 'lib/journal/pages/journal_page.dart',
-     '          personal: widget.personal,\n          painter: widget.painter,\n        ),',
-     '        ),',
+     '      personal: widget.personal,\n      painter: widget.painter,\n    ),',
+     '    ),',
      'test/journal/pages/journal_page_test.dart', "Personal: a read row shows the night's own painting"),
     ('A973', 'lib/journal/pages/journal_home.dart',
      'personal: _settings?.settings.images == NightImages.personal,',
@@ -3949,8 +3893,8 @@ ROWS = [
      '',
      'test/journal/pages/journal_home_test.dart', "Personal is handed to the journal, with Dev's painter"),
     ('A975', 'lib/main_dev.dart',
-     'readNight: readNight, painter: painter)',
-     'readNight: readNight)',
+     'openNight: openNight, painter: painter)',
+     'openNight: openNight)',
      'test/journal/pages/journal_home_test.dart', 'SoulDreams Dev hands its phone check and recording to the list'),
     ('A976', 'lib/journal/night.dart',
      'readings == null && opening == null) throw',
@@ -4180,6 +4124,150 @@ ROWS = [
      'openingRequest(n, await reader.kept())',
      'openingRequest(n, null)',
      'test/readings/opening_test.dart', 'Life Context On: answers kept or not'),
+    ('A1033', 'lib/readings/interpretation_page.dart',
+     'Wait.mirror => Lines.AI_7,',
+     'Wait.mirror => Lines.AI_1,',
+     'test/readings/interpretation_page_test.dart', 'AI·7 while the mirror is asked, heard as it comes'),
+    ('A1034', 'lib/readings/interpretation_page.dart',
+     'Wait.first => Lines.AI_1,',
+     'Wait.first => Lines.AI_2,',
+     'test/readings/interpretation_page_test.dart', 'Looks right: AI·1, then W1 for what stood out'),
+    ('A1035', 'lib/readings/interpretation_page.dart',
+     'Wait.next => Lines.AI_2,',
+     'Wait.next => Lines.AI_3,',
+     'test/readings/interpretation_page_test.dart', 'an answer typed and sent: its bubble, AI·2'),
+    ('A1036', 'lib/readings/interpretation_page.dart',
+     '_ => Lines.AI_3,',
+     '_ => Lines.AI_2,',
+     'test/readings/interpretation_page_test.dart', 'Interpret Now: what is typed kept, AI·3, then back'),
+    ('A1037', 'lib/readings/interpretation_page.dart',
+     '        key: key,\n        liveRegion: true,',
+     '        key: key,',
+     'test/readings/interpretation_page_test.dart', 'AI·7 while the mirror is asked, heard as it comes'),
+    ('A1038', 'lib/readings/interpretation_page.dart',
+     'if (_boxes.length > 1) ...[',
+     'if (_boxes.length > 0) ...[',
+     'test/readings/interpretation_page_test.dart', 'one dream: no W6, no controls between boxes'),
+    ('A1039', 'lib/readings/interpretation_page.dart',
+     'if (i < last) ...[',
+     'if (i <= last) ...[',
+     'test/readings/interpretation_page_test.dart', 'move down, move up and merge: the boxes follow, kept'),
+    ('A1040', 'lib/readings/interpretation_page.dart',
+     'if (i > 0) control(',
+     'if (i >= 0) control(',
+     'test/readings/interpretation_page_test.dart', 'move down, move up and merge: the boxes follow, kept'),
+    ('A1041', 'lib/readings/interpretation_page.dart',
+     '() => _session.moveUp(i)',
+     '() => _session.moveDown(i)',
+     'test/readings/interpretation_page_test.dart', 'move down, move up and merge: the boxes follow, kept'),
+    ('A1042', 'lib/readings/interpretation_page.dart',
+     '() => _session.merge(i)',
+     '() => _session.moveDown(i)',
+     'test/readings/interpretation_page_test.dart', 'move down, move up and merge: the boxes follow, kept'),
+    ('A1043', 'lib/readings/interpretation_page.dart',
+     'onChanged: (text) => _session.edit(i, text),',
+     'onChanged: (text) {},',
+     'test/readings/interpretation_page_test.dart', 'a box edited in place; the scissor splits at the caret'),
+    ('A1044', 'lib/readings/interpretation_page.dart',
+     '_session.split(i, at.baseOffset)',
+     '_session.split(i, 0)',
+     'test/readings/interpretation_page_test.dart', 'a box edited in place; the scissor splits at the caret'),
+    ('A1045', 'lib/readings/interpretation_page.dart',
+     'if (_editing == i)',
+     'if (true)',
+     'test/readings/interpretation_page_test.dart', 'a box edited in place; the scissor splits at the caret'),
+    ('A1046', 'lib/readings/interpretation_page.dart',
+     'label: placeholder(name),',
+     'label: name.text(appLanguage),',
+     'test/readings/interpretation_page_test.dart', 'the controls are named by their handles until filed in parts'),
+    ('A1047', 'lib/readings/interpretation_page.dart',
+     'if (stage == Stage.turn) _foot(p, side),',
+     'if (stage == Stage.mirror) _foot(p, side),',
+     'test/readings/interpretation_page_test.dart', 'the mirror: its line, W6, each dream boxed with its tag'),
+    ('A1048', 'lib/readings/interpretation_page.dart',
+     'if (await _session.answer(text)) _answer.clear();',
+     'await _session.answer(text);',
+     'test/readings/interpretation_page_test.dart', 'an answer typed and sent: its bubble, AI·2'),
+    ('A1049', 'lib/readings/interpretation_page.dart',
+     'await _session.interpretNow(text);',
+     'await _session.interpretNow();',
+     'test/readings/interpretation_page_test.dart', 'Interpret Now: what is typed kept, AI·3, then back'),
+    ('A1050', 'lib/readings/interpretation_page.dart',
+     'if (_session.stage == Stage.read && !_left) {',
+     'if (false) {',
+     'test/readings/interpretation_page_test.dart', 'Interpret Now: what is typed kept, AI·3, then back'),
+    ('A1051', 'lib/readings/interpretation_page.dart',
+     'Stage.failed => [const SizedBox(height: Spacing.turnApp), line(',
+     'Stage.failed => [const SizedBox(height: Spacing.turnApp), if (false) line(',
+     'test/readings/interpretation_page_test.dart', 'a failure: C4-P·6 alone, heard; nothing else kept'),
+    ('A1052', 'lib/readings/interpretation_page.dart',
+     '_finals += done;',
+     '_finals = done;',
+     'test/readings/interpretation_page_test.dart', 'a spoken answer: the words heard go into the field'),
+    ('A1053', 'lib/readings/interpretation_page.dart',
+     '_answer.text = _before + _finals;',
+     '_answer.text = _before;',
+     'test/readings/interpretation_page_test.dart', 'a spoken answer: the words heard go into the field'),
+    ('A1054', 'lib/readings/interpretation_page.dart',
+     '                  if (voice != null)\n',
+     '',
+     'test/readings/interpretation_page_test.dart', 'no microphone in a build that does not record'),
+    ('A1055', 'lib/readings/interpretation_page.dart',
+     '                  child: FittedBox(\n                    fit: BoxFit.scaleDown,\n                    child: KeyedSubtree(',
+     '                  child: SizedBox(\n                    child: KeyedSubtree(',
+     'test/readings/interpretation_page_test.dart', 'at three times the text size, nothing overflows'),
+    ('A1056', 'lib/readings/interpretation_page.dart',
+     '          FittedBox(\n            fit: BoxFit.scaleDown,\n            child: KeyedSubtree(',
+     '          SizedBox(\n            child: KeyedSubtree(',
+     'test/readings/interpretation_page_test.dart', 'at three times the text size, nothing overflows'),
+    ('A1057', 'lib/readings/interpretation_page.dart',
+     '_app(lineOf(t, appLanguage), side, p,',
+     '_app(Lines.W1.text(appLanguage), side, p,',
+     'test/readings/interpretation_page_test.dart', "the bridge's stand-in names its image"),
+    ('A1058', 'lib/readings/interpretation_page.dart',
+     'child: DreamBubble(words, onTap: () {})),',
+     'child: const SizedBox()),',
+     'test/readings/interpretation_page_test.dart', 'an answer typed and sent: its bubble, AI·2'),
+    ('A1059', 'lib/readings/interpretation_page.dart',
+     'for (final d in night.dreams) ...[',
+     'for (final d in const <String>[]) ...[',
+     'test/readings/interpretation_page_test.dart', 'Looks right: AI·1, then W1 for what stood out'),
+    ('A1060', 'lib/readings/opening.dart',
+     '      SafeLog.event(LogEvent.readingKeepFailed);\n',
+     '',
+     'test/readings/opening_test.dart', 'the readings that cannot be kept: failed, a code'),
+    ('A1061', 'lib/journal/pages/night_page.dart',
+     'jump(Jump.questions, StandIns.jumpQuestions, _questions),',
+     'jump(Jump.questions, StandIns.jumpQuestions, null),',
+     'test/journal/pages/night_page_test.dart', 'a read night shows its opening; Questions jumps to it'),
+    ('A1062', 'lib/journal/pages/night_page.dart',
+     'in (n.opening?.turns ?? const <Turn>[]).indexed)',
+     'in const <Turn>[].indexed)',
+     'test/journal/pages/night_page_test.dart', 'a read night shows its opening; Questions jumps to it'),
+    ('A1063', 'lib/journal/pages/night_page.dart',
+     '            DreamBubble(words, onTap: () {}),',
+     '            const SizedBox(),',
+     'test/journal/pages/night_page_test.dart', 'a read night shows its opening; Questions jumps to it'),
+    ('A1064', 'lib/journal/pages/night_page.dart',
+     '_questions : null, lineOf(t, appLanguage),',
+     "_questions : null, '',",
+     'test/journal/pages/night_page_test.dart', 'a read night shows its opening; Questions jumps to it'),
+    ('A1065', 'lib/journal/pages/night_page.dart',
+     '    await Navigator.of(context).push(MaterialPageRoute<void>(builder: (_) => page));\n    await _load();\n  }\n\n  // The entry',
+     '    await _load();\n  }\n\n  // The entry',
+     'test/journal/pages/night_page_test.dart', 'Start Interpretation opens the mirror; read, the readings show'),
+    ('A1066', 'lib/journal/pages/night_page.dart',
+     'if (reader == null || send == null ||',
+     'if (reader == null || send != null ||',
+     'test/journal/pages/night_page_test.dart', 'Start Interpretation opens the mirror; read, the readings show'),
+    ('A1067', 'lib/journal/pages/journal_page.dart',
+     '      reader: _reader,\n      send: widget.openNight,',
+     '      reader: _reader,\n      send: null,',
+     'test/journal/pages/journal_page_test.dart', 'with a reading, Start Interpretation reads; the row shows it read'),
+    ('A1069', 'lib/journal/pages/journal_home.dart',
+     '        openNight: widget.openNight,',
+     '        openNight: null,',
+     'test/journal/pages/journal_home_test.dart', "Dev's sender for the opening is handed to the journal"),
 ]
 
 
~~~~

Checks: `No issues found!`; `+933: All tests passed!`. Rows: new A1033 to A1069 (A1068 dropped before numbering
settled: the two NightPage builders are now one); A879 to A884, A888, A892 to A895 and A899 to A901 dropped (the
night's page no longer reads; recorded in the file's header); repointed A322, A377, A478, A479, A511, A651, A752,
A835, A890, A911, A972, A975:

```
python3 -I -B tool/app_mutations.py --rows A322,A377,A478,A479,A511,A651,A752,A835,A890,A911,A972,A975,$(python3 -c "print(','.join('A%d'%i for i in range(1033,1070) if i != 1068))")
```

Expected `app mutations: 48 run, 48 caught`. Then `--files` of the seven changed `lib/` files: measured `203 run,
203 caught` for `opening.dart, interpretation_page.dart, night_page.dart, journal_home.dart, main_dev.dart,
readings.dart`, and `70 run, 70 caught` for `journal_page.dart` after the repointing.

Commit:

```
App: the interpretation's page: the mirror, the opening's turns, Interpret Now, the field; a read night's opening (D164)

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
```

### Task 8 · Docs: Status.md

Changed: `docs/Status.md`: its first line; "Current branch" gains `interpretation-flow` (and records `painting`'s
merge); "Road ahead"; the journal's store (version 4); the server's routes and settings; the guards (G2's row, G0,
G4, G10); "Rulings during interpretation-flow" (the merge, D164, the head's message 35, the leans). Draft 2 is named
there as a draft (head's message 35 c).

**The block:**

~~~~diff
diff --git a/docs/Status.md b/docs/Status.md
--- a/docs/Status.md
+++ b/docs/Status.md
@@ -1,6 +1,6 @@
 # Status — SoulDreams app
 
-Last updated: 2026-11-25, in branch `painting` (the readings' plumbing, part two: the night's personal painting, D162; built and tested, the owner's storage rehearsal, key move, deploy and by-eye check next), by Claude Code.
+Last updated: 2026-11-25, in branch `interpretation-flow` (the interpretation journey, part one: the opening, D164; with the intake of Draft 2 of the model's instructions, head's message 35; built and tested, the owner's storage rehearsal, deploy and by-eye check next, and Draft 2's intake on its arrival), by Claude Code.
 
 *No matter where you are on your journey, the steps you take are equally important.*
 
@@ -14,6 +14,28 @@ rulings given during each branch are listed in this file, one line each, under "
 
 ## Current branch
 
+`interpretation-flow`, part one: the opening (D164; plan `docs/plans/interpretation-flow.md`). In SoulDreams Dev,
+Start Interpretation opens the night's interpretation (`interpretation_page.dart`): the mirror (AI·7 while our
+server's `POST /mirror` prepares it; the mirror's line C125-I·3 as its stand-in, W6 on a night of several dreams, each
+dream in its box with its tag MP·34 in the app's look; move up, merge, move down, and a scissor beside a dream being
+edited, their spoken names the handles `[MP·35]` and `[MP·17]`; "Looks right", MP·16, waiting while a box is
+blank), then the opening's turns from `POST /opening` in the filed order (what stood out, the questions, the stance,
+the asking, the bridge; AI·1, AI·2, AI·3 while waiting), answered by typing or by voice (Soniox, no audio kept),
+Interpret Now (W2) as a control above the field and as the last words of an answer; then the readings as before.
+The stand-ins (head's message 33): the mirror hands each dream back word for word; the opening gives W1's, W3's,
+W4's and W5's stand-in lines (W5's image `[STAND-IN · image]`) and two questions, `[STAND-IN · question 1]` and
+`[STAND-IN · question 2]`, reading only the turns' kinds. The night's file is version 4 (D164 item 2; docs/workflow.md
+(c)): `opening`, kept while it runs (Back pauses; Start Interpretation resumes exactly there) and beside the
+readings once read, shown on the read night's page between its dreams and MP·20 (the Questions jump). Life Context
+gets each answer when the readings are kept (D134: nothing while Off). A failure shows C4-P·6 alone and keeps
+nothing of the session but the mirror's corrections. Draft 2 of the model's instructions (head's message 35, due
+2026-11-26) comes in by the owner's `tool/import_instructions.sh`: a DRAFT, fingerprinted in
+`server/instructions/FINGERPRINTS.txt` (G2), its four documents fingerprinted and not copied; G10 guards the lens
+sections. The server's steps by letter (`steps.ts`, `LETTERS`, empty until the intake), setups A and B (`SETUPS`,
+`ACTIVE`), `MODELS_LIVE` false (D164 item 3: every step answers with its stand-in), and the instructions' status
+logged as a number. The close is part two, the Bedrock adapter part three. `painting` is merged (`main` at
+`33abaca`).
+
 `painting` (D162; plan `docs/plans/painting.md`): the readings' plumbing, part two, the night's personal painting
 (D143, D145, D146, D123). In SoulDreams Dev, while Night images is Personal, a read night with no painting of its own
 asks our server's `POST /painting` with the beta key and nothing of the night (`{}`); the server's scenery step
@@ -75,8 +97,10 @@ merge (this entry records it).
 
 - `c19p-import` (merged): it changes no storage. Before `readings-plumbing`'s merged build, and `painting`'s, reach
   the Cohort 0 app, the owner's safety export (docs/workflow.md (c) item 4).
-- `painting`: the owner's storage rehearsal (plan Task 3), the key move and the deploy (Tasks 7 and 8), the by-eye
-  check (Task 9), the full mutation runs (D126), then the merge, the owner's. The night's image controls in its menu
+- `interpretation-flow`: the owner's storage rehearsal (plan Task 5), the deploy (Task 9), the by-eye check (Task
+  10), the full mutation runs (Task 11, D126), then the merge, the owner's; Draft 2's intake when it comes (Task 12),
+  then a short addendum (the letters, the settings). Then part two, the close, and part three, the Bedrock adapter.
+- `painting` (merged, `33abaca`). The night's image controls in its menu
   (MP·78 to MP·80) are a later branch (D162 item 5); the scenery written by the readings' model comes with its
   instructions (D143, R7).
 - `life-context` (merged): the owner's by-eye review passed (plan Task 7, with D133 and D134; VoiceOver waits for
@@ -120,8 +144,9 @@ merge (this entry records it).
 - The fonts (D49 a): Tangerine, Sorts Mill Goudy, Inter (Regular and SemiBold, the 18pt statics), Nunito (Regular,
   Italic) and Habibi, static TTFs with their OFL licences in `app/assets/fonts/`, each listed in `fingerprints.txt`
   (G2), declared in `pubspec.yaml`. The owner's download; never fetched at run time (R10).
-- The journal's store (D49 b, c), with no screen yet: `app/lib/journal/`. One JSON file per night, format version 3
-  (versions 1 and 2 still read; D93 Q2: a dream is told in words or a recording waiting, `{"waiting", "from"}`;
+- The journal's store (D49 b, c), with no screen yet: `app/lib/journal/`. One JSON file per night, format version 4
+  (versions 1 to 3 still read; D164 item 2: `opening`, null, or `{"mirror", "turns", "now"}`, each turn
+  `{"kind", "line", "image", "answer"}`, `usage` beside it too; D93 Q2: a dream is told in words or a recording waiting, `{"waiting", "from"}`;
   D155 item 2: `readings`, null while unread, else one to three `{"lens", "text"}`; head's message 34: `usage`,
   each model call's `{"step", "model", "input", "output", "cacheRead", "cacheWrite", "cost"}`, beside the readings
   only, where the build keeps them),
@@ -465,6 +490,12 @@ merge (this entry records it).
   2.1147.0 (D42 Q1, Q14), and `@aws-sdk/client-ssm` and `@aws-sdk/client-s3` at the owner's version, for their types only: the Lambda runtime
   carries its own SDK, and the Lambda's code folder holds no package (D71 Q13 a). The owner installs them; Claude Code's settings deny every install, and it runs `npm ci
   --offline` only through `check_all.sh` (D42 Q13).
+- `server/src/`: the opening (D164): POST `/mirror` (`{lang, dreams}`, the mirror step, 200 `{dreams, usage}`) and
+  POST `/opening` (`{lang, dreams, turns, kept?}`, the opening step choosing within the order in `turns.ts`, 200
+  `{next, usage}`), both with the beta key; `/reading` also takes `turns`. Steps `mirror`, `opening`, `readings`,
+  `checks`, `scenery`, `recurrence`; each given only its own letter's instruction file (`steps.ts`); `SETUPS` A and
+  B, `ACTIVE`, `MODELS_LIVE` false (the stand-ins answer every step); `instructionsStatus` logged once per cold start
+  (0 awaiting, 1 draft, 2 approved).
 - `server/src/`: the readings (head's message 33): POST `/reading` with the beta key and a JSON body of `lang`
   (`en` or `sv`), `dreams` (one or more non-blank strings) and, optionally, `kept` (strings), at most 262,144
   characters, gets 200 `{readings, usage}` from the readings step (`reading.ts`): its prompt the instructions first
@@ -584,6 +615,10 @@ The owner's, in this order (D42 Q10, Q12, Q16; D44 d; D45; D71). The plan's Task
   fingerprint files by exact path (D57 Q11, D58).
 - G2 also proves every file in `app/assets/paintings/` against its `fingerprints.txt`, armed or not; G0 knows that
   file by exact path (D147).
+- G2 also proves `server/instructions/` against its `FINGERPRINTS.txt` (a DRAFT or APPROVED line, the zip's hash,
+  every file listed), or, before the intake, that it holds only the empty placeholder; G0 knows that file by exact
+  path; G4 exempts the folder; G10, the lens guard, allows only the `## ` headings of sections 3, 4, 5, 6 and 11 in
+  `server/instructions/lenses/` (head's messages 33 and 35; C155-I item 8).
 - Totals: 255 guard tests and 102 mutation checks (c18p-import: the generators' new forms, D118, D119). Measured at
   `curated-set`: 279 guard tests (276 at its start, 3 added by D147's Task 1; its plan said 274) and 2 more guard
   mutation checks. At `feedback`: 287 guard tests (`test_read_feedback.py`, 8).
@@ -1987,6 +2022,23 @@ Lines given and approved, shown in SoulDreams Dev only until Product registers t
   is when a painting is asked for; both take their leans): the balance is kept small, with no automatic top-up,
   until the spending counter comes.
 
+## Rulings during interpretation-flow
+
+- `painting` merged by the owner (`33abaca`).
+- D164 (owner, the brainstorm): (1) split if large: first the opening (the mirror and the questions, the answers by
+  typing or voice, kept in the night), then the close, then the Bedrock connection; (2) the answers kept in the night
+  (a storage change under (c), with the owner's phone rehearsal), feeding Life Context as sentences written outside
+  the dream (C159-I item 1), honouring Off; (3) the Bedrock adapter (Claude Opus 5.5 via the EU inference profile,
+  eu-north-1) behind the one interface, tested against a fake, switched off until AWS grants access (one setting),
+  retention mode "none" and the SCP's allowed actions respected; (4) anything unclear about the opening or the
+  close: a numbered question with a lean. D91 and D126 apply; the owner checks by eye only.
+- The head's message 35 (2026-11-24): Draft 2 of the model's instructions (the Model Work worker's), due 2026-11-26
+  as a zip of four documents and one instruction file per step (English only, by step letter, each check model's as
+  `A-check` and so on), with a per-step settings table for setups A and B; straight to the build, a DRAFT until
+  Interpretation's review (2026-11-27) and the approved filing replace it; the painting's scenery composed only from
+  closed word lists the founder fills.
+- Built on the plan's leans (Part 4, questions 1 to 25), not yet answered.
+
 ## Documents as last imported
 
 Imported by the owner in branch `c19p-import` (C19-P: the register, the Design System and Product's record), at the
~~~~

Checks: `python3 -I -B tool/checks/guards.py | tail -1` prints `guards (tracked): all passed`.

**Commit:**

```
Status.md: interpretation-flow, part one (D164; head's message 35)

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
```

### Task 9 · [OWNER] The deploy

Only the function's code changes.

Paste 1 — Terminal

```
cd ~/Developer/soul-dreams-app/server && npm run build && npx cdk diff -c account=<workload id> --profile <workload profile>
```

Expected: the diff shows only `AWS::Lambda::Function` `SoulDreamsServer…` with its `Code` (the asset's hash)
changed; no role, bucket, URL, output or log group change. Anything else: stop and bring the diff.

Paste 2 — Terminal (only if Paste 1 was as expected)

```
cd ~/Developer/soul-dreams-app/server && npx cdk deploy -c account=<workload id> --profile <workload profile>
```

Expected: `SoulDreamsServer` updated, the same `FunctionUrl` output as before. The address in `hosts.dart` does not
change.

### Task 10 · [OWNER] The by-eye check, SoulDreams Dev, invented nights only

SoulDreams Dev built from this branch with the beta key, installed over the Task 5 build. Invented nights only (R2):
type them from `fixtures/invented-nights.json`. Agree in onboarding if asked. Life Context On (Settings) for steps 1
to 8.

1. **The mirror.** A night of three dreams; tap Start Interpretation. Expected: "Preparing questions..." briefly,
   then the mirror's line, "This is what the order look like." (W6, as filed), and three boxes tagged Dream 1 to
   Dream 3, the dreams word for word, in the app's look (not the dreamer's bubbles); between boxes, the three
   controls.
2. **Corrections.** Move Dream 3 up; merge Dreams 1 and 2; tap a dream's text, put the caret mid-sentence, tap the
   scissor: two dreams. Leave with Back; open the night; Start Interpretation: the mirror exactly as left. Empty one
   box: "Looks right" does nothing; type it back. Tap "Looks right".
3. **The opening.** Expected in order, each after its waiting line: "Did anything stand out to you?..." (W1); answer
   by typing (the keyboard's send key sends); `[STAND-IN · question 1]`; answer by voice (the microphone in the field, as when recording);
   `[STAND-IN · question 2]`; answer "I don't know"; the stance line (W3); answer; the asking line (W4); answer; the
   bridge line with `[STAND-IN · image]` in it (W5); answer. Then "Preparing the readings...", and the night's page
   with its readings. "Interpret Now" sits above the field from the first line on.
4. **The read night.** Its dreams as corrected at the mirror, in the dreamer's bubbles; under them the opening's lines
   and every answer, word for word; then MP·20 and the readings. The Questions jump button brings the opening into
   view.
5. **Pausing.** On a new night, answer the first question, leave with Back, close the app, open it, open the night,
   Start Interpretation: the next question is where it was left.
6. **Interpret Now.** On a new night: tap Interpret Now at the stood-out line (with words typed in the field: they
   show as the answer): straight to the readings. On another: type an answer ending "... interpret now" and send:
   the answer kept without those words, then the readings.
7. **Life Context.** Settings → Life Context: the sentences of the answers of steps 3 and 6 are there, each inside
   its night with its date; no dream's words.
8. **A failure.** On a new night, after "Looks right", turn Wi-Fi and mobile data off and answer: "This reading didn't
   go through..." alone. Network on; leave and open the night: unread, its dreams as corrected; Start Interpretation
   starts at the mirror.
9. **Life Context Off**: turn it off, read a new night through: nothing new on its page. Turn it on again.
10. **The dark theme and large text**: every line, box and control readable; nothing cut off.
11. **The server's log** (CloudWatch, the function's log group): each mirror as `modelUsage 0 …` then `mirrorGiven`,
    each turn `modelUsage 1 …` then `openingGiven`, each reading `modelUsage 2 …` then `readingGiven`; numbers only,
    no word of any night.

Expected everywhere: nothing else changed. Anything different: stop, and bring what you saw.

### Task 11 · The full mutation runs (D126)

Once, after Task 10 and before the merge: `python3 -I -B tool/app_mutations.py` (expected `app mutations: 992 run,
992 caught`), `python3 -I -B tool/server_mutations.py` (expected `server mutations: 271 run, 271 caught`, serial) and
the guards' rows (`python3 -I -B tool/checks/tests/mutations.py`, expected `mutations: 158 run, all caught`).

Then, before the merged build reaches the Cohort 0 app (docs/workflow.md (c) items 4 and 5): the owner exports each
night as C142-I item 3 rules (AirDrop to the Mac, into `restricted/`), installs, checks every night by eye, and
deletes the safety copy. The founder's build changes only in what its night file reads and writes: it never opens
an interpretation.

### Task 12 · [OWNER, then Claude Code] Draft 2's intake (Thursday 2026-11-26 or after; head's message 35)

On this branch, before the merge or after it on a branch of its own (the owner's choice). The zip stays where the
owner saved it; Claude Code never reads it (R6).

Paste 1 — Terminal (the zip's fingerprint, for the head to confirm; question 17)

```
shasum -a 256 <the zip's path>
```

Expected: one line, 64 hex digits and the path. Send the digits to the head; wait for its confirmation.

Paste 2 — Terminal (only once the head has confirmed the digits)

```
cd ~/Developer/soul-dreams-app && git status --short && tool/import_instructions.sh <the zip's path> <the 64 digits> "Model Work Draft 2, 2026-11-26" <the settings table's file name, as the head names it>
```

Expected: nothing from `git status`; then `instructions: copied N files, recorded 4 documents` and `instructions:
review git status, then commit`. Any `instructions: refused <code>`: nothing was written; stop and bring the code.

Paste 3 — Terminal

```
cd ~/Developer/soul-dreams-app && git status --short && python3 -I -B tool/checks/guards.py | tail -1
```

Expected: `server/instructions/` changed (the placeholder deleted, the instruction files, `settings.md` and
`FINGERPRINTS.txt` new), nothing else; `guards (tracked): all passed`. Then commit them (`git add server/instructions
&& git commit -m "Instructions: Model Work Draft 2, a draft (head's message 35)"`).

Then a Claude Code session (Opus) reads the copied files' names and `settings.md` only, and writes a short plan
addendum, test first, proven as this plan is: `LETTERS` filled (question 19), `SETUPS` transcribed (question 18),
the parsers adjusted if the format differs (question 20), and `server/test/dist.test.ts`, which names the placeholder,
following the folder. The Build chat reviews it; the owner deploys (Task 9's
pastes) and checks by eye that nothing a dreamer sees changed (the stand-ins still answer: `MODELS_LIVE` is false).

## Part 4 · Questions (numbered; a blank is not a yes)

Each states the lean the plan is built on and what changes if the answer differs. Questions 1 to 15 are for the
head (and through it Product or Interpretation, as marked); 16 to 25 are the owner's, on how to build.

**The practice and the flow (for the head; D164 item 4)**

1. **Interpretation's documents are not here.** The Opening Draft 8 and The Close Draft 5 are not checked copies in
   `docs/source/`, and the requirements list indexes The Opening Draft 7. Lean: the owner imports both (two new rows
   in `tool/checks/import_rows.py`, an owner task like any import) before part two is planned; this part is built
   from main-path (C16-P, written after Draft 8) and the requirements list. If Draft 8 says something this part
   contradicts, the head brings it as a question and the named task changes before implementation.
2. **Interpret Now and the stance and asking (for Interpretation).** O11 (requirements list): "If the dreamer chose
   interpret now, this invitation and O10's still appear, together, once." main-path, The Opening (C16-P): Interpret
   Now "goes straight to the readings from any point in the opening; the rest is passed over". Lean: main-path, the
   later filing and the flow's governing document (handover §1): straight to the readings. If O11 governs, Task 3's
   order and Task 6's `interpretNow` gain one combined stance-and-asking turn.
3. **The mirror's stand-in.** A fixed placeholder would be written into the night's dreams at "Looks right" and lose
   the dreamer's words. Lean: the mirror's stand-in hands back each dream word for word, removing and adding nothing
   (it imitates nothing: it does what a mirror with no filler to remove would do). If not, the mirror stays unbuilt
   until the instructions come.
4. **The opening's stand-in sequence**: W1's stand-in, two placeholder questions, W3's and W4's stand-ins, W5's with
   the image `[STAND-IN · image]`, then the readings. Lean: as written; enough to see every kind of turn by eye. What
   stood out is never asked again at the end by the stand-in (O6's "once more" waits for the model).
5. **"Doing nothing proceeds" (O11) and "No other buttons" (main-path).** Lean: a send needs words (typed or
   spoken); "I don't know" or "nothing" is an answer; Interpret Now always proceeds; nothing else is offered. If a
   skip is wanted, it is a new control and words (Product).
6. **Words in the field when Interpret Now is tapped.** Lean: kept as the current turn's answer, then the readings, so
   no words are lost. If they should be dropped, one line of Task 6 changes.
7. **When Life Context is fed (C159-I item 1).** A failed reading keeps nothing else from the session (C127-I I4).
   Lean: the answers are given to Life Context only when the readings are kept, each answer split into sentences as
   Life Context already does; every answer of the opening counts, the stance's and the bridge's included (they are
   waking material, which is what Life Context keeps). If each answer should be kept as it is given, a failure would
   leave sentences of a session that otherwise left nothing.
8. **A failure drops the opening's calls' counts too.** Lean: yes, "nothing else from the session is kept"; the
   server's log keeps every call's cost. If the counts should stay, the night's file needs counts without readings or
   an opening (Task 4).
9. **A read night's opening on its page (for Product).** Lean: between the dreams and MP·20, with no section label,
   the app's lines in the app's look and the answers in the dreamer's bubbles; the Questions jump (MP·77's second
   part) brings its first line into view. If a label is wanted, it is a new place.
10. **MP·35 and MP·17 are one part each (for Product).** "Move up, Move down" and "Merge (split: the scissor on the
    keyboard)" are filed as single lines, so no part of them can be shown alone without rewording (R1). Lean: the
    three controls are icons (up, merge, down) whose spoken names are the handles `[MP·35]` and `[MP·17]` until the
    register gives each its own part (" / " parts, as EM·11 has); the scissor likewise. Product files the parts.
11. **The scissor "on the keyboard".** Flutter cannot add a key to the iPhone's own keyboard. Lean: while a dream is
    being edited, the scissor is a control beside it, splitting at the caret. If it must sit on the keyboard, it is a
    bar above the keyboard (the same control, placed there), a design question for Product.
12. **The heard read-back (MP·18).** Lean: a later part, on the phone's own speech (iOS's speech synthesizer through a
    small Swift channel, no package, nothing leaving the phone, so the disclosure is unchanged); not in this part.
13. **The late telling (O17; Q4 open).** Its detection ("another whole dream, unprompted") is the model's. Lean: a
    later part, after the instructions say how it is recognised and Q4 is settled; MP·51 waits.
14. **The counts kept across all dreamers (O9, O12, O18)** and the depth judgement. Lean: none in this part; they
    come with the server's counts (the combined totals, docs/workflow.md (d)) in their own plan.
15. **Dreams still waiting to be turned into text at Start Interpretation.** Today the readings read only the dreams
    in words. Lean: the mirror shows the dreams in words; at "Looks right" they are the night's first dreams, the
    waiting ones kept after them, in their order. If a night with a dream waiting should not be read until it is in
    words, Start Interpretation waits (a new rule and perhaps words, Product).

**Draft 2 and the build (for the owner)**

16. **The zip's four documents.** Lean: fingerprinted, never copied: Claude Code reads only filed copies, and Draft 2
    is a draft (R6, R7). When the approved filing comes, its documents are imported like any filing.
17. **The zip's hash.** Lean: the owner computes it on the Mac when the zip arrives (`shasum -a 256`) and gives it to
    the head, who confirms it against the Model Work worker's own before the intake runs (Task 12, Paste 1).
18. **The settings table.** Its file's name and its columns are unknown until Thursday. Lean: the owner names the file
    at the intake (`--settings`); it is copied as `server/instructions/settings.md`; at Task 12 Claude Code transcribes
    its values (numbers and model names, no words) into `SETUPS`, with a test that reads the copied table and
    compares, and the owner checks it by eye. A column the interface has no field for is a question then.
19. **The step letters.** Lean: Task 12 maps each letter to one of the interface's steps (`mirror`, `opening`,
    `readings`, `checks`, `scenery`, `recurrence`) in `LETTERS`, and each `X-check.md` to the same step's check model;
    a letter that maps to none, or two letters to one step, is a stop and a question.
20. **The model's answer format.** The server reads the opening's model answer as `{"next": ...}` (Task 3) and the
    readings' as today. Lean: the head passes both formats to the Model Work worker; if Draft 2 answers otherwise, the
    parsers change at Task 12, test first.
21. **The lens guard (G10).** Lean: built now on `server/instructions/lenses/` (none there yet), allowing only the
    `## ` headings of sections 3, 4, 5, 6 and 11 (C155-I item 8); the lens files' import kind and rows wait for the
    owner's paths and the head's word that they come.
22. **Draft 2 shown as a draft.** Lean: in `FINGERPRINTS.txt`'s header, in `INSTRUCTIONS_STATUS` (logged as a number
    at each cold start), and in Status; nothing on the phone. The approved filing replaces the line.
23. **A spoken answer without a connection.** Lean: as the typing page without a keep: the words heard stay; nothing
    waits on the phone. If answers should wait offline like dreams, it is a storage change of its own.
24. **The page after the readings.** Lean: it returns to the night's page at its readings, until the close (part
    two) continues the page.
25. **Merge, split and a blank box** (decided under D91, listed for the owner): a merge joins two dreams with a line
    break; a split trims both parts and is refused when either would be blank; "Looks right" waits while a box is
    blank, so no dream is dropped by an edit.

**Found while building (for the head and the owner)**

26. **The answer field has no placeholder line (for Product).** MP·12 is the typing page's ("type a dream"), which
    does not fit an answer. Lean: the field shows none until Product files one.
27. **The approved filing.** G2 already accepts a `# APPROVED:` line, but nothing writes one. Lean: the approved
    filing comes through the same intake with an approved label, which a later small task adds; until then Draft 2
    stays marked a draft.
28. **W6 as filed reads "This is what the order look like."** Lean: shown as filed (R1); noted for Product.

## Part 5 · How this plan was proven

1. **Built in three copies of the tracked tree**, each from `git archive` of `33abaca` with the pinned Flutter
   (`app/.fvm`), the app's `.dart_tool` and the server's installed packages: `.scratch/if/build-t` (Task 1),
   `build-s` (Tasks 2 and 3) and `build-a` (Tasks 4, 6 and 7), each touching only its own files. After each task a
   snapshot (`.scratch/if/snaps/t1`, `s2`, `s3`, `a4`, `a6`, `a7`, by `snap.sh`, without caches); each block is
   `git diff --no-index -M` between two snapshots (`mkpatch.py`).
2. **Test first.** Each task's tests were written before its code and failed, measured on the replays:
   - Task 1: `Ran 329 tests`, 35 failures, 3 errors (the intake, G10's module and G2's new function missing).
   - Task 2: 15 type errors, `ℹ tests 196`, `ℹ fail 8`. Task 3: 17 type errors, `ℹ tests 219`, `ℹ fail 15`.
   - Task 4: `92 issues found`, `+825 -6`. Task 6: `57 issues found`, `+887 -1`. Task 7: `76 issues found`.
3. **Each stream replayed on a clean copy** (`GIT_CEILING_DIRECTORIES` set, so `git apply` applies inside the
   repository's folder), each block's tests alone first, then the rest. Whole: Task 1 `Ran 334 tests` with only
   `test_check_all`'s error; Task 2 `ℹ tests 215`, Task 3 `ℹ tests 245`, `ℹ fail 0`, the check clean; Task 4 `+887`,
   Task 6 `+920`, Task 7 `+933`, `No issues found!`. Each replay's tree was identical, file for file, to its last
   snapshot.
4. **All the blocks together** (`.scratch/if/replay-all`, from `git archive` of `33abaca`): blocks 1, 2, 3, 4, 6 and 7
   applied in order with no refusal; the tree is identical, file for file, to the three streams' changes laid over
   the base (no file changed by two streams); `ℹ tests 245`, `ℹ fail 0`, the check clean; `No issues found!`,
   `+933: All tests passed!`; `Ran 334 tests`, only `test_check_all`'s error (no `.git` in a copy: with one, `Ran 336
   tests`, `OK`, 47 new); `guards (walk): all passed` on its snapshot and on every stream's. Block 8 (Status) was made
   on that tree, and the guards pass on it.
5. **Mutations** (targeted, D126), every one caught:
   - Guards: rows 109 to 158 new, 61 and 89 following moved lines; every row on the six changed files, `67 run, all
     caught`. Row 130 first survived (a loose file caught the same zips); a zip two folders deep with no folder
     entries now proves it alone.
   - Server: S208 to S276 new; S152, S158, S160, S163, S199, S202 and S222 follow moved lines; every row on the
     changed `src/` files: Task 2 `38 run, 38 caught`, Task 3 `134 run, 134 caught`. Eight first missed or did not
     apply and were repaired in the rows, never the code (S237, S241, S258, S270 left a name unused, which stops the
     build in `src/`; S247 changed nothing on its test's input).
   - App: A976 to A1069 new (A1068 dropped before numbering); 23 rows repointed at moved code; fourteen dropped with
     the night's page's own reading (Part 1, item 13); `--files` on Task 7's changed files `203 run, 203 caught` and
     `journal_page.dart` `70 run, 70 caught`; `night.dart` and `journal.dart` 78 run, those not found repointed and
     caught.
   - G4 first refused five server test names and three row fragments of twelve words or more, shortened in every
     snapshot before the rows ran again.
   - Totals after the branch: app 992 rows, server 271, guards 158 (Task 11).
6. **Not proven here**: the storage rehearsal on a phone (Task 5); the deploy (Task 9; `cdk diff` against the
   account); the look on a phone, VoiceOver, the real keyboard and scissor, a real Soniox recording into the field,
   the dark theme and large text (Task 10); the intake on the real zip (Task 12). `test_check_all.py` cannot run in a
   copy with no `.git`. One full app run during the build had `retries_test.dart` "oldest night first" fail once
   while the server's tests ran beside it; it passed alone and in every run after (a timing test under load, not this
   branch's code). Nothing here reached our server, AWS or Soniox; no zip was read.

## Part 6 · The parts after this one

- **Part two, the close** (main-path, The Readings & Close; How the AI Appears §3; The Close Draft 5 once imported,
  question 1): the image line, the press, the series question, the invitations with Next, the waking-life invitation,
  the reflections, Add to Journal, marks, and the night ending by itself after a day. Its answers feed Life Context
  the same way, and the night's file changes again (a storage change).
- **Part three, the Bedrock adapter** (D164 item 3): Claude Opus 5.5 through the EU inference profile in eu-north-1,
  one caller behind `callModel`, tested against a fake; `MODELS_LIVE` stays false until AWS grants access; retention
  mode "none"; only the Bedrock actions the SCP allows; prompt caching only after AWS's answer (D158). Its model IDs,
  prices and actions are read on AWS's own pages when it is planned, never assumed here.
- **Banked for later**: the heard read-back (question 12), the late telling (13), the counts (14), the shimmer.

## Part 7 · D170: the rest of the interpretation journey, built in this branch (appended 2026-11-26)

Ruling D170 (founder): build the rest of the interpretation journey now, in this branch, and test on the phone once,
at the end; D91 and D126 apply. Each item below is planned briefly, built test-first, reviewed by Opus and committed.

1. **Start Interpretation on the typing screen** (built). `TypingPage` gains `canStart`; Start saves what is there as
   Save does (a new dream, an edit, or into the night as before; with nothing typed it does nothing) and pops with the
   night's id, which the caller (the journal list, a night's page) opens the interpretation for; before agreeing, the
   MP·101 popup, as before. `Journal.addDreamTo` gives the id (`addDream` keeps its answer). Where the caller has no
   reader or sender (the tester and founder builds), Start does nothing, as before.
2. **The defect seen on the phone** (found, fixed, not reproduced). From the code and from real HTTP against the test
   server: a 404, 500, 403 or 502 on `/mirror`, `/opening` or `/reading`, or a body of the wrong shape, ends at the
   failure sentence with the night unread (`failed_routes_test.dart`). The one path by which an unread night with no
   opening reached `/reading` without the dreamer's act was a server answering the very first turn with "readings":
   it is now a failure. Two other things could make a night look read, which the code cannot tell apart from here: a
   night already read on `main` (the session resumes at once into the night's page), and a build made with
   `--dart-define=PREVIEW_READ=true` (every night looks read). The server's log tells them apart by numbers: a
   `notFound` line for `/mirror` means the deploy had not landed.
3. **Part two, the close** (not built: waiting for the import). The Opening and Close documents (The Opening Draft 8,
   The Close Draft 5) are not checked copies here (question 1). Two rows in `tool/checks/import_rows.py` and the owner's
   import come first; the plan for it is written from them: the image line, the press, the series question, the
   invitations with Next, Add to Journal, the reflections and marks, a storage change of its own (docs/workflow.md
   (c)), its steps taken from `STEP_RUNS` (the table's entries U-read, U-unread, X and the checks).
4. **Part three, the Bedrock adapter** (built, switched off). `server/src/bedrock.ts`: Claude through the EU inference
   profiles in eu-north-1 behind the one interface, asking an injected `converse` shaped as Bedrock's Converse call, so
   it is tested against a fake and carries no AWS package; fixed text first as the system, the words last as the only
   user turn; caching off (`no-caching`); a model's profile id and price unset until AWS's pages are read, and a call
   with either unset fails (`no-profile`, `no-price`). `MODELS_LIVE` stays false. The step ids are mapped to the table's
   entries (`STEP_RUNS`, `filesFor`; question 30, D168): every Cohort 0 entry is run by exactly one interface step, M by
   none, and the composing preface goes to every call whose words a dreamer reads (C156-I section 4). Two scripts for
   the day AWS opens, `server/scripts/three-models.ts` (the three-model plan, for the steps whose tail is only the night)
   and `known-bad.ts` (every check shown failing on Interpretation's known-bad fixture; LP-23), run through `run.ts`
   with `--live` by the owner; they log numbers only and keep what a model says in a file of their own.

**Questions from this part** (leans are what is built):

33. `tokensFor` adds a step's reasoning budget to its output cap (Bedrock counts the thinking within the cap). Read
    AWS's page at activation; one line changes if it does not.
34. A check step takes the data preface (C156-I section 4 names the composing preface for words a dreamer reads only).
35. `run.ts` loads `@aws-sdk/client-bedrock-runtime` by name when it runs. The owner installs it for the scripts (a new
    package, R10); the server and the Lambda carry none.
36. The profile ids, the prices, the region's availability and the SCP's allowed actions are read on AWS's own pages
    when access is granted and go into the scripts' config file, never into the code.
37. The known-bad fixtures (`<check id>.json`: `input`, `failMarker`) are Interpretation's to write (R7); the scripts
    write none.
38. The build-time inserts (the founder's lists, the register's Must/Never) are not built: they come with the
    orchestration, from the app's generated lists, which the server does not have.
40. Decided under D91 after the review: a price is read and validated (four finite numbers, none below zero) before any
    request goes out; the three-model plan skips a step with build-time inserts (D, J) until they are built
    (question 38), so its answers do not mislead; known-bad refuses a marker found in its own input and runs each
    check on both setups' models. To confirm on AWS's pages at activation: whether the 5.5 models take
    `thinking.type: "enabled"` with `budget_tokens` through Converse (a budget is at least 1024, which the table's
    values meet but the parser does not enforce), and each model's output ceiling against the cap plus the budget.
39. The defect of item 2 is not reproduced; the owner's phone log and CloudWatch lines (numbers only) tell which of the
    three causes it was.


## Part 8 · D171: the known-bad tables, and part two, the close (appended 2026-11-26)

D171 (owner): Q35 yes (`@aws-sdk/client-bedrock-runtime` for `server/scripts` only, installed by the owner when AWS
opens); Q37: the known-bad fixtures are Interpretation's, written in the five Draft 2 documents (head's message 37).
Q30 confirmed. The Opening Draft 8 and The Close Draft 5 are imported (`acb8df5`; C143-I, C150-I).

### The known-bad tables reach `server/scripts` through a checked copy (planned, not built)

Each of Draft 2's five documents ends with a known-bad table, one or more rows per model check (C156-I section 4;
LP-23). The documents are fingerprinted by the intake and not copied (a draft is not a filed copy), so the tables travel
by a second owner-run intake from the same zip, which is already in `~/Downloads`:

- `tool/import_known_bad.sh <zip> <sha256>` runs `tool/checks/known_bad_import.py`. It refuses unless the zip's sha256 is
  the `zip` line of `server/instructions/FINGERPRINTS.txt` (the same checked zip), reads only the five `docs/*.md`
  members under the intake's own member rules (its refusal codes), and checks each document's hash against the
  `document` lines already recorded. It writes nothing on any doubt.
- It extracts each document's known-bad table (the section whose heading says known-bad; a pipe table) and writes
  `server/scripts/known-bad/<check id>.json`, an array of `{input, failMarker}` (one or more per check), and
  `server/scripts/known-bad/FINGERPRINTS.txt` (the zip, each file's sha256, each document's hash). G2 proves that folder
  against its fingerprints as it proves `server/instructions/`; G0 knows the one `.txt` by exact path; G4 exempts the
  folder (made-up outputs are long); `known-bad.ts` takes an array per check and a check is shown failing when at least
  one of its fixtures fails (LP-23) and on each setup's model.
- It prints counts and the ids of checks with no row (ids, never text), so the Build chat can tell the head which check
  has none. It ships no fixture of its own (R7).
- **Question 41 (for the head):** the tables' format is not known here (heading text, column names, whether a failure
  marker is given). The intake is strict and fails closed (`refused table-format <document>`); it is built when the head
  confirms the format or sends the header lines of one table. Until then `run.ts known-bad` reads `<id>.json` from a
  folder as it does now.

### Part two, the close (built at the stand-in level)

The spec is `docs/plans/interpretation-flow-close-spec.md` (an Opus investigation of The Close Draft 5, main-path and the register): the close
lives on the night's page below the readings (main-path's one continuous page); the series is the band (press, series
question), invitations 1 and 2, the waking-life invitation with Add to Journal from it on, up to three reflections,
and the space; a thin night is as a full one; the capture-only night has only the space. The night file becomes
version 5 (`readings[].kind`, `band`, `close` with the asked invitations, the writes, the reflections, `marks` (an empty
list now), `added` and `last`, and `before`); a storage change (docs/workflow.md (c)), whose rehearsal rides in the one
sitting at the end (D167, D170). On the server: `/reading`'s answer gains the band, and `POST /reflection` (a request
whitelist that makes H8's exclusions impossible by construction) runs the new step `reflection` (U-read, U-unread;
question 1 of the spec). Life Context gets the dreamer's close answers and writes and never the app's paragraph.

Built to main-path where it and The Close differ (the owner's ruling); the leans taken are the spec's questions 1 to 15.
Not built: marks (their sentence boundaries are Lens Practice's, spec question 10), the heard read-back, the shimmer,
the late telling, the cap note, counts across dreamers, anything needing a model, the holding register.

**What was built** (each part test first, targeted mutation rows, an Opus review under D91, its findings fixed):
the server's band and `POST /reflection` with the `reflection` step (`da678df`, `2a95b8e`); the night file version 5, a
storage change (`9766906`), with `keepClose` and `keepBefore` refusing anything that does not extend what the dreamer
already wrote; the band read and kept (`89708c8`); the close in plain Dart, `app/lib/readings/close.dart` (`7d1fa14`);
the screens, `app/lib/journal/pages/close_view.dart` (five commits: the band and invitations, the space and
reflections, the unread night's space, the failures, no Add dreams on a read night); and the review fixes (a kept
word captured whether or not the page closed, a failed read-back, a double send, a guarded start, `reflectionRead`
logged without a figure).

**Questions from this part** (leans are what is built; for the head unless marked):

41. The known-bad tables' format (heading, columns, whether a failure marker is given); the intake is built when it is
    confirmed (above).
42. The `source` of a quoted site is `{list: dreams|readings|writes, index}` with the span counted inside that source's
    text, in the request's `quoted` and the answer's `quotes`; the `readings` index counts the list sent (declines left
    out), not the night's readings. Confirm, or give the shape the model's answer will have.
43. (owner) The 24 hours on an unread night: The Close says the window runs on the clock from the last action; the
    stored `before` has no `last`, so the unread space has only the three-reflection limit. A stored `last` is a
    storage change of its own.
44. Marks are not built: their sentence boundaries are Lens Practice's (span-addressable readings). The night file
    validates a mark and holds none; nothing writes one.
45. (Product) Words left in the field when Next is tapped become the next invitation's answer; Add to Journal tapped
    while a reflection is composing is ignored and the button stays; a failed save has no sentence (the words stay in
    the field); a failed reflection shows nothing and the next hand-over carries the write.
46. W16 (the press) and W18 (the series question) are composed with no stand-in line: the server's marked stand-ins
    show in their places. W13 shows its handle `[W13]` until the register gives it a line.
47. (owner) C159-I item 1 keeps the close's answers and the waking answer for Life Context; The Close's H12 and W20 as
    filed say they never shape a later night. Built: captured (honouring Off); no reading reads kept words yet, so W20
    is true today and must be rewritten before the readings' kept words are built.
48. Reflection usage is checked and not kept (the journal has nowhere to store it).

## Part 9 · D174 (the hold area, step A's splits)

Built in three commits and one fix: the mirror's boxes lift on a 0.4 s hold anywhere but on the text; step A's split
offsets travel from the server (`/mirror`'s optional `splits`, left out when none) to the phone, which validates, cuts
and shows one box per dream; an invented three-dreams-in-one-recording night is in the fixtures. Questions:

49. (head) MP·35 to be filed in two parts, move up and move down.
50. (head) The unit of `after_char` is a Unicode code point index, a cut after code point k, which must be whitespace;
    A's instructions must say it. If a filler rule is applied before step A, its offsets no longer match what the phone
    sent and every split is ignored.
51. (owner) A hold on the empty space after a short last line selects text (it is inside the field); say if it should
    lift the box.

## Part 10 · D176 (step A's phrases)

Head's message 39 replaces the offsets of message 38: step A returns each later dream's first words, verbatim; the
phone finds each exactly once after the previous cut, just after whitespace, and cuts before it; anything else is
ignored. Built as in Status.md's D176 entry. Question:

52. (head) The wire key is `starts` in `{recording, starts: [phrase, ...]}`, one list per recording, only for a
    recording with more than one dream, the first dream needing none. Confirm, or give the key A's answer will use.

## Part 11 · D177 (head's messages 40 to 42)

Built: step A's cut to message 41's check (Status.md, D177); step B's plumbing, from the copied `B.md` and `steps.json`
(Status.md, D177): `POST /correction`, the phone's checked application of the operations, `Session.correct`; no screen.
The opening document's fixtures N21 to N24 are not copied. Questions:

53. (head, after the intake) Step A's answer shape for a recording with no split, and what the server may drop:
    the server still refuses all splits when any start is blank or a list is empty, where message 41 ignores a failing
    start alone; align the server's shape check to A's `steps.json` entry once it is copied.
54. (owner) Message 42 item 5, a night where no tradition can be drawn (C154-I item 3: the close comes, no decline
    shows, the readings' place shows nothing, its jump button hidden). The night file holds one to three readings
    and a close needs readings, so such a night has no way to be written; allowing a read night with no readings is
    a change to how the night is stored, which `docs/workflow.md` (c) ships alone, in a build of its own, with the
    owner's export first. Nothing yet produces that night (Y is out of the nights, item 6). Build it now as that
    storage change, or hold it until Y?
55. (owner) Item 4's lists (TECH·9) are not in `founder-lists-for-technology.md` as imported (it holds TECH·1 to
    TECH·5): the lists file with the scenery lists, `hopeful` struck from MOOD, needs the owner's import before Y's
    lists can be built (R1).
56. (head) Dream numbers in step B's operations are counted from one and refer to the list as it stands when the
    operation is applied, after the earlier ones in the same answer (so a split makes the later numbers move up);
    `move`'s `to` is a place counted from one, after the dream leaves (as the reorder). The files do not say; each is
    one named constant or function in `correction.dart` (`dreamNumberBase`, `numberingList`). Confirm, or give the
    other base or the list as shown.
57. (head) The `add` operation's meaning: it is not applied in this build (every `add` shows its text unplaced). Does
    `add` with a dream join that dream, after its last word, and with `null` become a box of its own at the end of the
    night, and with which joining, and does it count towards the one-box-per-dream rule?
58. (head) A and B both map to the step `mirror` in `STEP_RUNS`, so `instructionsFor('mirror')` cannot tell them apart
    and would hand both letters to one call once `LETTERS` is filled. Until then the correction asks for `B.md` alone
    (`instructionOfLetter('B')`) and the mirror's route is unchanged. Does B get a step of its own in the interface,
    or does the mirror route select `A.md` alone?
59. (owner, through Product) The mirror has no utterance field, line or microphone yet: the phone's `Session.correct`
    is built and tested but nothing calls it, and R1 forbids a line of mine. It needs a handle in the register for the
    field's hint and for the words that stay unplaced.
60. (head) Fixtures N21 to N24 live in the Opening document §6, which the intake records but does not copy. Send their
    text for the tests, or say how to read them; until then the tests name behaviour only and use invented words.
61. (head) Two small guesses in the phone's checks, to confirm: a failing op's text is shown unplaced even when it is
    not a part of the utterance (the files say "its words"); and a cut or insertion never falls inside a mark, a
    joiner, a skin tone or a surrogate pair (the files say code point exact).

## Part 12 · D177, head's message 43

Answers to 56 to 64 built (Status.md, D177). 56 to 58, 61 to 64 are closed; 59 (the utterance field's line) is queued
for Product's weekly batch, and the mirror shows a handle until then; 60 is built as the second intake and waits for
the owner's run. Open questions:

65. (head) The other steps that still hand several letters to one call once `LETTERS` is filled: opening (C D E F G I
    J), readings (K L N O P Q), recurrence (W X), reflection (U-read, U-unread) and the checks. Each needs its own
    step id, or the orchestration's letter-per-call selection; only A and B are separate now.
66. (owner) Cuts and insertions use no package, so full grapheme clusters (Indic conjuncts, prepended characters) are
    not looked at; a package that does (`characters`, already in Flutter's own tree) is a new dependency, R10's
    question. Is the guess enough for Cohort 0?
67. (head) `move`'s `to` is a position in the current list (after earlier ops); the numbers of the dreams are the
    shown list's. Confirm, or say that `to` is also the shown list's.
68. (owner) R2: the copied fixtures sections in `server/scripts/draft2/` hold invented nights written by Interpretation
    outside `fixtures/invented-nights.json`. Item 60 rules it (head's message 43); confirm it is fine under R2.
69. (head) Two replaces in a row can still empty a dream (`replace` has the whole-dream refusal only), and a replace
    has no word-boundary rule (`cat` becomes `dog` inside `concatenate`). Add rules, or accept.

## Part 13 · D178 (head's messages 44 and 45)

Answers to 65, 67 and 69 built, 66 and 68 answered by the owner (Status.md, D178). Open questions:

70. (head) An empty `new` removes `old` and one adjacent space. Which one when both sides have a space? Built: the
    one before it, else the one after (`red cat` loses `red `; `the red cat` loses ` red`). B.md's `exact_check` may
    say otherwise; it is read after the re-run of the intakes.
71. (head) A merge naming a dream that a split op in the same answer names is refused whether or not that split holds
    (built as written: "a dream split in the same utterance"). Say if a merge should stand when its split is refused.
72. (head) A file is now named by its stem (`A`, `A-check`, `U-read`) and `LETTERS` maps each stem to one step, so a
    check step and a letter step each get only their own file; the table is filled on the AWS day. Confirm that
    `U-read`, `U-unread` and `U-check` are three files of those names, as the folder has them.
73. (head) The old group names (opening, readings, checks, recurrence, reflection) stay as steps only because the
    routes call them today; they carry no instruction file and a live call fails closed. Remove them when the
    orchestration calls the letters?
74. (head) Several moves in one answer: each is read against the list as shown, so the moved dreams take their places
    and the others fill the places left in their order; two moves claiming one place are both refused (built so;
    the message did not say). Confirm, or say which of the two stands.
75. (head) An empty `new` follows the rule to the letter, so `well` out of `a well-known road` gives `a-known road`
    and `dog` out of `the dog's bone` gives `the's bone`. Refuse a removal that leaves a word touching punctuation
    it was not touching, or accept?
76. (head) Replaces, inserts and adds run as one group, in the order given. If the order is kind by kind (all
    replaces, then all inserts, then all adds), say so.

## Part 14 · D178, head's message 45 (the second zip, B's `exact_check`)

The two intakes were re-run on the second zip (commit cafb656). Read from the new `B.md` and B's `exact_check`:
70, 71 and 76 are answered as built (the order inside the middle group is the listed one; a merge naming a dream split
in the same utterance is refused; an empty `new` removes `old` and one adjacent space). The merge was changed to the
text: dream m's text is joined onto the end of dream n wherever each sits (N26), and `add` with no number means the
last dream as shown. The copier now copies each document's whole tests section, known-bad tables included (they sit
under bold labels, not headings); a document that points to `review/fixtures.md` is recorded as waiting. Still open:

77. (head) `exact_check` does not say which side's space goes when an empty `new` has a space on both sides; built: the
    one before it, else the one after. And it does not say two moves claiming one place: built, both refused (74).
78. (head) The known-bad tables give each check's bad output only. The script (`known-bad.ts`) needs, for each
    check, its tail as the orchestration will give it and its fail marker; both are Interpretation's and stay
    unwritten (R7). What is built and tested: a reader of the tables in the checked copy, and a test that every
    check of the table has at least one output (`known-bad-table.test.ts`). Send the tails and markers, or say the
    owner's `--fixtures` folder holds them.

*No matter where you are on your journey, the steps you take are equally important.*

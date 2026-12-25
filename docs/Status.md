# Status — SoulDreams app

Last updated: 2026-12-25, in branch `one-conversation`, from `main` (D213: a night is one conversation, built on the server and the phone; nothing deployed or installed), by Claude Code. Before it: 2026-12-25, the same branch (the founder app's install made safe; the plan written); 2026-12-22, in branch `practice-test`, from `orchestration` (D212: the practice test's script, the owner's to run; nothing deployed changes); before it, in branch `orchestration` (the pruned set of head's messages 73 and 74, zip ade5acde, built on the server and the phone: the close as one invitation, Life Context's kept words to N, U-read and V, the rounds as the only turn; its mutation rows repaired; the redeploy, the six nights, the diagnosis and the owner's look next; the gate's entry, the founder's install steps and the merge are the owner's), by Claude Code.

*No matter where you are on your journey, the steps you take are equally important.*

Status is not the record. Rulings live in `technology/technology-change-record.md` in the documents repository; this
file points to them and never restates them. The rulings for branch 1 (D1 to D14, D16 and D17) were given in the Build
chat and are listed in `docs/plans/scaffold-1-guards.md`, Part 1, and the answers to its questions in Part 4. The
owner's rulings of 2026-11-07 on the third amendment's questions are listed in its Part 5, fourth amendment, the
ruling on the review of Task 2b in its sixth, and the ruling on the review of Task 2c in its seventh. The owner's
ruling D20 of 2026-11-09 for branch 2 is listed in `docs/plans/scaffold-2-app.md`, Part 1. From branch 2 on, the
rulings given during each branch are listed in this file, one line each, under "Rulings during branch N".

## Current branch

**One conversation, 2026-12-25 (branch `one-conversation`, from `main`, which now holds `orchestration` and
`practice-test`).** D213 (founder ruling, below), with the owner's answers to questions 129 to 145
(`docs/plans/one-conversation.md`). Built: the founder app is installed in place only (`tool/install_founder.sh`, R12);
storage version 7, the night's conversation; the server with three routes for a night (`/mirror`, `/correction`,
`/night`) under the owner's four texts, the old steps, lenses and scripts deleted; the phone's mirror, rounds, readings,
the passage across, the three questions back, writing and replies; `server/scripts/rehearsal.ts`; the words script in
`.scratch/add_conversation_lines.sh`; `tool/import_text.sh`. Not done: the words script, the deploy, the live run of two
invented nights, the Dev rehearsal, the install. All are the owner's, in that order. Until the deploy and the new build,
the installed founder app and the new server do not match.

**The practice test, 2026-12-22 (branch `practice-test`, from `orchestration`, which is not merged).** D212 (founder ruling,
below) before any change to the deployed server: one local script, `server/scripts/practice-test.ts`, that tells three
invented nights (`two-dreams-en`, `framed-opening-en`, `long-dream-en`) two ways to the same Opus model, X with the
owner's `.scratch/original-practice.txt` as the only instruction in one continuing conversation, Y with today's
instructions, K's top three composed once each and shown, no model check asked and no build refusal made, the opening and
the close the same way. It writes `compare.md` (A and B, a random order per night) and `key.md` under
`.scratch/practice-test/`, and stops when its total cost passes three dollars. It imports the server's pieces and
changes none; `src/` does not name it and the build does not carry it (tested). The owner runs it.

**The gate and the founder's build, 2026-12-22.** THE GATE's entry is pushed (C6-T, head's message 76): `Gate.anthropicTermsSaved` is
`true` (commit `2a6ae62`) and the founder's Cohort 0 app (`main_founder.dart`) is SoulDreams Dev's journal on real nights, against the
Cohort 0 server with the beta key by define, signed under the owner's free personal team (D208). Proved by test: no tester build names
the Cohort 0 server or holds a key or address, nothing built into the app names Anthropic, the testers' stack names Anthropic nowhere.
The Opus review of the branch (D91): the server's partial kept quote in U-read and the `kept` key on `/opening` fixed (`f0f51f5`), the
re-review's three gaps fixed (`f575722`); questions 114 to 123 are in the build chat's list. D209, D210 and D211 (owner, 2026-12-22) are below. The install steps and the paid-team analysis are `founder-install-steps.md`.

**Orchestration, 2026-12-21.** Built on `orchestration` since `92de6b9` (the zip ade5acde's intake): `831089d`
(the depth score's budget leaves the inserts; the list less its in-the-night time words is made), `46c4bc6` (the
server's pruned set: F, G, I, L, O, P, Q and their checks, the markers, the second paragraph and the bridge are gone;
E, N, D (MP·21 alone), U-read and V on the new schemas; the floors read once from `steps.json`), `7c838de` (the phone:
the close is one invitation, rounds are the only turn, an opening begun under the old turn kinds restarts at the
mirror, a first answer of readings goes straight to them, kept words go to N, U-read and V with Life Context on and
never tonight's night, returning dates are written as people say them) and `c1a0467` (the server's mutation rows,
`tool/server_rows_73.py`; the six-night script sends concepts and the grounding flags). The questions for the head are
in `.scratch/for-build-chat/orchestration-questions-7.md` (91 to 113). Not built: Y and Y-check (TECH·9's lists are the
owner's, `.scratch/for-build-chat/hopeful-tech9.sh` files "hopeful"), and the phone side of Z (kept longer: a storage
change that ships alone). THE GATE is shut (`Gate.anthropicTermsSaved` is false).

`anthropic-api` (plan `docs/plans/anthropic-api.md`; D179, D180, D181; head's messages 46 and 47): the two steps that
run one Draft 2 entry each, the mirror (A) and the correction (B), can call Claude through Anthropic's own Messages API,
from a second deployment of the server, the Cohort 0 server (`SoulDreamsCohort0`: its own stack, function URL, beta
key, bucket and logs). Built (Tasks 1 to 11, from `3a1e508`), the Console workspace, the two keys and the deploy done by
the owner (Tasks 13 to 15, 2026-11-30), the address filled in (Task 16, `0b4e66e`), the first real run on invented
nights read (Task 17), the switch `COHORT0_MODELS` turned to `'anthropic'` on the owner's word (Task 12, 2026-11-30,
`2fc1d9b`), and the by-eye look in SoulDreams Dev passed (Task 18, 2026-12-01: three boxes for
`one-telling-three-dreams-en`, two for `two-dreams-en`, one for `one-dream-sv`). Left: the full mutation runs (Task 20),
then the merge, the owner's.
**Which build calls which.** SoulDreams Dev calls the Cohort 0 server (`Hosts.cohort0Server`; its beta key, the
Cohort 0 server's own, is in `~/.soul-dreams/recording-dev.json`). The testers' build (`main.dart`) calls the testers'
server (`Hosts.server`), which has neither Anthropic's key nor the permission to read it and never builds the Anthropic
caller, whatever the setting. The founder's build calls no server (D167) and, while THE GATE is shut, takes no Cohort 0
address (a test proves it). With the switch on, Dev's mirror (step A, setup A, all Claude Opus 5.5) is live; the
correction (B) is reached by the scripts only, the mirror having no utterance field; every other step keeps its
stand-in until the orchestration.
**THE GATE** (C4-T item 3; head's message 46): `Gate.anthropicTermsSaved` (`app/lib/core/gate.dart`) is false. The
founder opens it, on his word, in a commit of its own, after confirming that Anthropic's data processing terms are
saved (alongside Soniox's). Until then invented nights only, whatever the switch says. The founder's zero-data-retention
application (D180 item 7) is not answered yet.
**Found by the by-eye look.** The first real mirror showed C4-P·6: a call's cost at the US prices is a fraction
(6890.4 millionths) and the phone keeps a cost as a whole number, so it refused the answer's usage. The server now
rounds each call's cost to whole millionths (`1a57993`; row S508). The phone still refuses any usage that is not whole,
by design (head's message 34); banked item 176.
**The first real run** (Task 17, invented nights, USD 0.116 for 39 calls): 8 of 9 cases passed the phone's own judge;
N23 on Claude Haiku 5.5 failed (its replacement held words of the telling the dreamer had not said, which the phone
refuses), and Haiku is the weakest of the three on step A. Both went to the head; the lean for step B in setup B is
Sonnet 5.5. The effort values (`server/src/effort.ts`) are the plan's provisional ones until Model Work's arrive.

`interpretation-flow` is merged (`main` at `1c04150`); its entry follows as it stood.

`interpretation-flow`, part one: the opening (D164; plan `docs/plans/interpretation-flow.md`). In SoulDreams Dev,
Start Interpretation opens the night's interpretation (`interpretation_page.dart`): the mirror (AI·7 while our
server's `POST /mirror` prepares it; the mirror's line C125-I·3 as its stand-in, W6 on a night of several dreams, each
dream in its box with its tag MP·34 in the app's look; move up, merge, move down, and a scissor beside a dream being
edited, their spoken names the handles `[MP·35]` and `[MP·17]`; "Looks right", MP·16, waiting while a box is
blank), then the opening's turns from `POST /opening` in the filed order (what stood out, the questions, the stance,
the asking, the bridge; AI·1, AI·2, AI·3 while waiting), answered by typing or by voice (Soniox, no audio kept),
Interpret Now (W2) as a control above the field and as the last words of an answer; then the readings as before.
The stand-ins (head's message 33): the mirror hands each dream back word for word; the opening gives W1's, W3's,
W4's and W5's stand-in lines (W5's image `[STAND-IN · image]`) and two questions, `[STAND-IN · question 1]` and
`[STAND-IN · question 2]`, reading only the turns' kinds. The night's file is version 4 (D164 item 2; docs/workflow.md
(c)): `opening`, kept while it runs (Back pauses; Start Interpretation resumes exactly there) and beside the
readings once read, shown on the read night's page between its dreams and MP·20 (the Questions jump). Life Context
gets each answer when the readings are kept (D134: nothing while Off). A failure shows C4-P·6 alone and keeps
nothing of the session but the mirror's corrections. A dream whose words arrive while the mirror is open is kept
after the corrected ones (D166). Draft 2 of the model's instructions (head's messages 35 and 36) came in by the
owner's `tool/import_instructions.sh` (commit `0bf5c8d`): a DRAFT in `server/instructions/` (the step files, the
settings table `steps.json`, `FINGERPRINTS.txt`, which G2 proves), its five documents fingerprinted and not copied,
its `review/` folder left out (not run until Interpretation reviews it, C159-I item 10); G10 guards the lens
sections. The server loads the table strictly (`steps-table.ts`, 31 entries: each step's file, check step, two setups
and output cap); the interface's steps (`steps.ts`, `LETTERS`, still empty) and `SETUPS` do not yet map onto its
entries (question 30); `MODELS_LIVE` is false (D164 item 3: every step answers with its stand-in); the
instructions' status is logged as a number. The close is part two, the Bedrock adapter part three. `painting` is
merged (`main` at `33abaca`).

`painting` (D162; plan `docs/plans/painting.md`): the readings' plumbing, part two, the night's personal painting
(D143, D145, D146, D123). In SoulDreams Dev, while Night images is Personal, a read night with no painting of its own
asks our server's `POST /painting` with the beta key and nothing of the night (`{}`); the server's scenery step
(the one model interface, its stand-in `stand-in-scenery`) names one fixed placeholder scene, the curated set's
first, and Black Forest Labs' `flux-2-klein-4b` on `api.eu.bfl.ai` paints it in the one style at 1280 x 960 as a
JPEG, which our code tags with the invisible AI tag (D123) and sends back; nothing is kept on the server, which logs
the cost alone. While it is made, the night's header shows its curated painting with MP·81 ("New painting on the
way"); the night's own painting replaces it when it comes, and is kept beside the night in the journal's folder
(`painting-<id>.jpg`, written whole, deleted with the night; a storage change, docs/workflow.md (c)). A failure
leaves the curated painting, silently, and is counted (`painting-<id>.tries`): the next opening of the night tries
again, three tries at most. Random shows a curated painting, Off the gradient. The BFL key's permanent name is
`/souldreams/bfl-key` (the owner's move); the Lambda's timeout is 60 seconds. `c19p-import` is merged (`main` at
`399a199`).

`c19p-import` (D161; plan `docs/plans/c19p-import.md`): Product's C19-P (the register, the Design System, Product's
record) imported and reconciled with the founder's rulings. The pending Back and Turn on are MP·107 and MP·108, and
"I don't agree" is the pending MP·109, EM·6's last filed words, EM·6 being retired at C19-P (D161 items 1 and 2);
C19-P's MP·98 (the voice paused) is shown nowhere (D161 item 3); Night/Day mode offers Automatic, Day and Night,
the quick toggle setting Day or Night (D161 item 4); Language shows MP·99's "English"; the dark delete icon keeps
#D0775A against the filed #8F3D24 (D161 item 5). The rest of C19-P is words only: W27·2, W27·6 (shown in the
disclosure), MP·66 to rewrite, MP·67, MP·68, MP·70 (shown nowhere) and MP·71 (as shown); the design values add
the dark `color.lifecontext.delete`, which nothing shows. `readings-plumbing` part one is merged (`main` at
`c72fca2`).

`readings-plumbing`, part one: the reading (head's message 33; D155; plan `docs/plans/readings-plumbing.md`). In
SoulDreams Dev, Start Interpretation on a night's page sends the night (its language, its dreams in words and, only
while Life Context is On, the sentences it keeps, D134) to our server's `POST /reading` with the beta key; the server
hands it to its stand-in model, which answers three fixed placeholder readings marked `[STAND-IN · n]`, the same for
every night, reading nothing of it. AI·3 shows while it waits; the readings are kept in the night, which is then
read (its painting, its jump buttons); a failure shows C4-P·6 alone and the night stays unread. A read night shows
MP·20, "The Readings" (MP·36) and its readings, each under its tradition's label, `[W13]` until W13 has a line,
with "Made by AI" (MP·71) quietly under each. The
night's file is version 3 (D155 item 2, docs/workflow.md (c)). The model's instructions drop in as files in
`server/instructions/`, which holds only the empty placeholder `AWAITING-INSTRUCTIONS.md` (R7). Every model call goes
through one interface, each step's model named in one setting (`server/src/models.ts`, `SETUP`), its tokens and cost
counted and logged as numbers, and kept beside the night's readings in SoulDreams Dev (head's message 34); prompts put
fixed text first and the dreamer's words last, and prompt caching is off until AWS's pages say it fits retention mode
none. Part two, the painting (D143, D145, D146, D123), is planned after this part's merge; the founder's blind
comparison (head's message 34 item 4) is planned, not built. Also D156: a feedback of invisible characters only is
blank.

`feedback` is merged (`de0a315`), its by-eye check and first reading passed (Task 9).

`curated-set` is merged (`4a22d1a`): the curated set of night paintings (D147, with D149 to D151). Its Status was not
updated at the merge (this entry records it).

`image-trial` is merged (`a8d0099`): the open-model trial in AWS (D135 to D141, torn down), the Nebius test (D142,
D143, set aside) and the Black Forest Labs test (D144 to D146), whose model and style the set uses.

`life-context` is merged (`eaf0da1`): Life Context, the mechanical part (D110, head's message 24 item 2; C159-I item 1; D127; D128; D131; plan
`docs/plans/life-context.md`): what counts as a sentence, the kept sentences on the phone, the Recent window's sweep,
Off deleting what is kept, the page "What you've told Soul Dreams" from Settings, and SoulDreams Dev's invented kept
sentences. Nothing calls the capture yet: a night holds only dreams, and its real sources come with Questions and
Reflection. The kept-longer choice and the readings' use of kept words wait (D110 item 2).
`faster-mutations` (the parallel mutation run, D129, D130) is merged (`79fbf6a`); its Status was not updated at the
merge (this entry records it).

## Road ahead

- `anthropic-api`: the full mutation runs (`app mutations`, `server mutations`; D126), then the merge, the owner's. After
  it: the orchestration branch (plan Part 8: every Cohort 0 entry of `steps.json` with its check, through the one
  interface, on the Cohort 0 server; it needs from the head each entry's request layout, the checks' tails and fail
  markers, the build-time inserts by import, and the preface mark, question 4), real readings in Dev on invented nights
  by eye, response streaming or a longer timeout for the chain (banked B4), Cohort 0's feedback reader (D181). Waiting
  on others: Model Work's restated effort values, the head's reading of the Task 17 findings, and the founder's ZDR
  decision and the confirmation of Anthropic's terms (THE GATE).
- `c19p-import` (merged): it changes no storage. Before `readings-plumbing`'s merged build, and `painting`'s, reach
  the Cohort 0 app, the owner's safety export (docs/workflow.md (c) item 4).
- `interpretation-flow`: the deploy (Task 9), then one sitting (Task 10, D167): invented nights put on from `main`,
  the finished branch installed over them, the by-eye check; the full mutation runs (Task 11, D126), then the merge,
  the owner's. The storage change reaches the Cohort 0 app only after the owner's safety export (docs/workflow.md (c)
  item 4); the Cohort 0 app has no journal (D167). Draft 2's intake is done. D170 (founder): the rest of the journey
  is built in this branch and tested on the phone once, at the end: built, Start Interpretation on the typing screen
  and the Bedrock adapter (switched off) with its scripts; waiting for the owner's import, part two, the close (the
  Opening and Close documents, with two rows in `tool/checks/import_rows.py`). The plan's Part 7 holds the rest.
- `painting` (merged, `33abaca`). The night's image controls in its menu
  (MP·78 to MP·80) are a later branch (D162 item 5); the scenery written by the readings' model comes with its
  instructions (D143, R7).
- `life-context` (merged): the owner's by-eye review passed (plan Task 7, with D133 and D134; VoiceOver waits for
  the full pass, D98) and the full mutation run was done: `app mutations: 726 run, 726 caught` at `46d5ebd` (9 min
  1 s on the owner's Mac, parallel). The Product questions are banked (items 167 and 169).
- Then "Made by AI". Life Context's sources (the opening's answers,
  what is said after it, the reflection, Waking Life) come with Questions and Reflection, and with them the mark on a
  tapped sentence's night (D131 item 3).
- Onboarding in the founder and tester apps: a later, separate ruling (D103 item 1); the pending lines are filed at
  C17-P (and, for the founder app, with his export).
- The readings: our server's own spending counter comes with them (D69), and response streaming on the function
  URL (head's message 14; whether eu-north-1 has it is checked first).
- A later branch, by the Head of Technology's direction (with D32): the import gains a kind for lens sections 3, 4, 5,
  6 and 11 only, with a guard G10 refusing any other `## ` heading in them, and a kind for
  `lens-register-waking-material-pass.md`, imported whole into `server/instructions/`. The importer's `KINDS` table
  (`tool/checks/importer.py`) and `tool/checks/import_rows.py` are where both land.

## The app

- Flutter 3.47.9, pinned in `app/.fvmrc` through FVM. iPhone only, iOS 15.0 and later. A blank screen, no text.
- Three flavours, each with its Xcode scheme, entry point and settings file in `app/ios/Flutter/`: `dev` (SoulDreams
  Dev, `app.souldreams.dev`, `main_dev.dart`), `founder` (`app.souldreams.founder`, `main_founder.dart`, release
  builds only) and `tester` (`app.souldreams`, `main.dart`). Each entry point refuses to start under another flavour.
- Only `dev` can be signed: it includes the owner's untracked `app/ios/Flutter/Signing.xcconfig`. `founder` and
  `tester` include no signing until the paid membership (D20 Q9b, Q10).
- The founder and tester apps take their home-screen name, and `CFBundleName`, from MP·55 through the generated
  `app/ios/Flutter/words.g.xcconfig`; all three flavours carry the microphone text, EM·3, in English and Swedish
  (`InfoPlist.strings`). No screen uses a line yet. The owner's Task 8 built each flavour in debug with no code
  signing: names, microphone text and both languages as expected.
- The words are generated by `tool/checks/wordsgen.py` (`--write`, `--check`) from the places register and the
  founder's lists: `lines.g.dart`, `lists.g.dart` (ten constants, `tech1En` to `tech5Sv`), `words.g.xcconfig` and the
  two `InfoPlist.strings`. A place waiting for a line shows its handle in square brackets (R1).
- The design values (D49 a): `tool/checks/designgen.py` reads the Design System's §1, §2, §3 and §5 into
  `app/lib/design/tokens.g.dart` (`TypeRoles`, `LightColours`, `DarkColours`, `Spacing`), and G1 proves it. One value
  is unset in the source (`space.journal.end`) and has no constant. No prose of the Design System reaches the output:
  a comment carries the role name only (D52).
- C18-P's voices (D118): Bellefair Regular (the app's voice) and Inter Bold (search's match) added, with
  Bellefair's OFL, fingerprinted; Inter Bold's OFL is the Inter one already filed (checked byte for byte, and its
  SemiBold is the installed file). "Inter Display" is built in Inter. Nunito and Habibi are now named by no type
  role; they stay declared until a ruling removes them.
- The fonts (D49 a): Tangerine, Sorts Mill Goudy, Inter (Regular and SemiBold, the 18pt statics), Nunito (Regular,
  Italic) and Habibi, static TTFs with their OFL licences in `app/assets/fonts/`, each listed in `fingerprints.txt`
  (G2), declared in `pubspec.yaml`. The owner's download; never fetched at run time (R10).
- The journal's store (D49 b, c), with no screen yet: `app/lib/journal/`. One JSON file per night, format version 4
  (versions 1 to 3 still read; D164 item 2: `opening`, null, or `{"mirror", "built", "turns", "now"}`, each turn
  `{"kind", "line", "image", "answer"}`, `usage` beside it too; D93 Q2: a dream is told in words or a recording waiting, `{"waiting", "from"}`;
  D155 item 2: `readings`, null while unread, else one to three `{"lens", "text"}`; head's message 34: `usage`,
  each model call's `{"step", "model", "input", "output", "cacheRead", "cacheWrite", "cost"}`, beside the readings
  only, where the build keeps them),
  in `Library/Application Support/Journal`; the folder excluded from backup; the folder and every file with complete
  file protection, through the Swift channel in `AppDelegate.swift`. A save writes a temporary file, flushes it to the
  disk (F_FULLFSYNC, else fsync) and renames it; a failed save removes its own temporary file. Every store operation
  waits for the one before it (one queue). Deleting a night removes its file and any temporary file of its save; a
  file that does not read as a night is skipped (`journalFileSkipped`) and never touched; Delete journal is a native
  delete-all that removes every entry whatever its name and does not stop at one it cannot remove, the first-use flag
  included (D54). The format may change freely until it first reaches the founder app (D49 O5).
- The cover (D50 2; P11): from `inactive` on, every page of the app is covered by the current theme's plain page
  colour (`color.page`), no logo, no words; `resumed` removes it (`app/lib/core/privacy_cover.dart`, in
  `app.dart`'s builder, so in all three apps).
- Third-party keyboards are refused in all three apps (D50 1): `AppDelegate.swift` answers `false` for the keyboard
  extension point, `true` for every other.
- SoulDreams Dev runs the phone check when built with `--dart-define=JOURNAL_SELF_CHECK=true`, and shows one empty
  field, no words, when built with `--dart-define=KEYBOARD_CHECK=true` (the plan's Task 13). Journal code reaches
  `main_dev.dart` only (D49 O1). The owner's phone checks passed (2026-11-12): the self-check logged
  `journalCheckPassed`; the downloaded container held no file in the journal's folder and no trace of the probe; a
  third-party keyboard was not offered in SoulDreams Dev and was in Notes; the app-switcher card was plain, with no
  field, keyboard, logo, words or suggestion bar, including with an invented word typed. The backup size (optional)
  was not looked at.
- The journal's pages (D56), in SoulDreams Dev only: `main_dev.dart` opens on `JournalHome`, and a test follows every
  import from `main.dart` and `main_founder.dart` to prove neither reaches `lib/journal/` or the pending lines
  (`app/test/dev_only_test.dart`). The pages: the journal list (rows newest first, the date or the name and date,
  the first dream cut to three lines with TECH·1's framing trimmed, month dividers, the record button, C4-P·5 when
  empty); the typing screen (MP·10 once, then MP·32; the field only, MP·12 its placeholder; Save and Back both
  save; the same screen edits a dream); a night's page (the header, "Dreams", the dreams, "Add dreams", the "⋯" menu
  holding only delete, one confirmation with Cancel first and Delete destructive). No Settings, search, naming,
  recording or Start Interpretation (P7, P8).
- The typing screen, as ruled during the build (D62, D63): a failed save keeps the screen and the words, logs
  `journalSaveFailed` and shows MP·62 in the scroll area below the field, cleared when Save is tried again; Save,
  Back, the system back and the iPhone edge swipe (a 20 px strip, a rightward drag of 60 px or a flick of 300 px/s)
  each save, and each retries after a failure. The field takes no focus by itself. Leaving the app (hidden or
  paused) saves once per trip away and leaves the screen; `inactive` saves nothing; whitespace alone keeps nothing
  and stays.
- The typing screen's design (D70, TO TRY; D71): MP·10 or MP·32 centred in the button type, in its own scroll area,
  with MP·62 under it; the field a pill (corners half one line's height) that grows with its words up to
  `StandIns.fieldCap` (0.7) of the space between Back and the buttons; Save (MP·13) bottom left and Start
  Interpretation (EM·1) bottom right, which does nothing yet (D71 Q3); at large text the two pills shrink their
  words to stay on one row.
- Recording (D69, as D71 corrects it; `app/lib/recording/`, SoulDreams Dev only): the microphone inside the field,
  named MP·11, asks for the microphone the first time (EM·3, the phone's alert). A tap starts the recording at once
  (D88): the microphone and the clock start, the audio is held in memory only until the stream opens and is then
  sent first, in order; meanwhile a short-lived key (from our server: one POST, the beta key as bearer, no user
  agent; fetched in advance when the typing screen opens and after each recording, used once and only while under 45
  seconds old, else fetched at the tap) opens Soniox's EU real-time stream with the key in the handshake's header,
  the settings sent exactly (`stt-rt-v6`, `pcm_s16le`, 16 kHz, mono, English only), then the frames as they come; an
  empty text frame ends it. A key or a stream that fails after the start stops the recording as a broken stream
  does, holding nothing (D71, D88). The words go in at the caret where the recording started (a selection's end; the
  end if the dreamer has not placed it); the text after stays after; one space before the words where neither side
  has one (D74) and one after them where the text after does not start with whitespace (D87); provisional words
  are replaced by the next reply; Soniox's sub-word pieces are joined exactly as sent (D73; `heard_text.dart`).
  While recording, any edit attempt (a key, a paste, a cut, a tap or a handle) only stops the recording as Stop
  does and is never applied; a tapped caret is placed after the words land (before the insertion point it stays,
  at or after it moves with the words); further attempts in the wait are ignored; then the caret is at the end of
  the dictated words (D87, D90). The field follows the insertion point; the dreamer's upward drag pauses that, and a
  drag of theirs that ends with the insertion point in view resumes it; the app's own scrolls change nothing; a
  scheduled jump checks again when it runs and never fires during the dreamer's drag (D79 a, D80, D81, D87). While
  it runs: a level line and a timer (stand-ins), and MP·33 told once to a screen reader. A tap, Save or Back waits
  up to five seconds, one budget for a stream still opening and the last words; leaving the app ends it at once,
  also while Save waits (D75, D88). The clock stops the moment a stop begins (D83). A call, Siri or any other audio
  taker (an alarm, FaceTime) stops the recording as Stop does, with one code, `recordingInterrupted` (D79 b). When a
  recording ends, the phone's audio is given back with notify-others, so music resumes: a Swift channel in
  `AppDelegate.swift` (`souldreams/audio_session`), built into all three apps and reached from SoulDreams Dev only,
  as D65; a failed release logs `recordingReleaseFailed` (D79 c, D84, D85). Recording off, a refused microphone or
  a microphone that fails: nothing starts, a code, nothing new shown, and the field takes typing at once; a stream
  that breaks stops, keeping the words shown, when no audio is kept (D71). Nothing in `lib/recording/` can write a
  file, and the `record` package is used in stream mode only (`no_storage_test.dart`). Off while `Hosts.server` is
  empty or the build has no beta key. A refused microphone shows MP·63 where MP·62 shows, until the next tap; the
  microphone is named MP·64 while it records (head's message 21).
- Offline recording (D92 to D94; SoulDreams Dev only). Every recording's audio is kept from its first frame in the
  journal's folder (`audio-<id>-<start>.pcm`, plain 16 kHz PCM, complete protection, `JournalAudio`), and deleted at
  once when every word is final. No connection at the tap (our own Swift channel over Apple's path monitor,
  `souldreams/network`): no key, MP·15, no MP·33. A key, a stream or Soniox's budget failing: MP·54, and the
  recording goes on; the words not yet final leave the field; what is not in final words waits, from Soniox's
  `final_audio_proc_ms`. Every recording stops itself at ten minutes. A Save puts each waiting recording after its
  words, as a dream of its own; nothing typed but a recording waiting keeps the night. The retries
  (`lib/recording/retries.dart`): the saved audio replayed through the real-time stream with a fresh key, at
  real-time pace, one at a time, oldest night first, only while the app is open (when the journal opens, the app
  comes back, a typing screen closes or the connection returns), never while a typing screen is open; progress kept
  on any cut (the final words a dream before it, the audio they cover cut away). AI·6 in the waiting dream's place
  on the night's page while it runs (no shimmer, a stand-in). Deleting a night deletes its waiting audio; at open,
  audio no night names is swept (`audioSwept`). The phone check has steps 6 and 7 for a probe of silence.
- The journal list's read failures and the typing screen's first-use read (D71 Q18): a failed list read keeps
  the rows shown and logs `journalListFailed`; at the record button it opens nothing; a failed first-use read
  shows MP·32, marks nothing and logs `firstUseReadFailed`; a failed mark still shows MP·10.
- A night's page (D64): a failed delete or read logs `journalDeleteFailed` or `journalReadFailed`, keeps the page and
  shows nothing new; while a delete runs, the menu, Add dreams and the dreams ignore taps; each dream is announced as
  a button. SoulDreams Dev's list waits for the phone check before it opens the folder (D65).
- The journal design pass (head's message 20, Product message 19; `journal-design`; TO TRY where marked): a row's
  summary in the button type, `color.text.summary` (#767676 on white; the dark theme's text on the gradient), a thin
  drawn chevron at its trailing edge (`Chevron`, no icon font); the month divider centred; the empty journal's line
  in the button type, centred; the back control a thin chevron in a round bordered button of 41 (`color.button`); a
  night's page with its header centred, the "⋯" menu a bordered pill opening `CupertinoMenuAnchor` (Flutter's
  rendering of the phone's pull-down menu), the dreamer's bubbles 30 from the screen's left edge and 10 from its
  right (`Spacing.bubbleDreamer`), and at its foot Add dreams (MP·29) left and Start Interpretation (EM·1) right,
  inert (P3, as D71 Q3), the same `ButtonRow` as the typing screen's; the side margins 30 and the rows 12 apart
  (TO TRY). Not built: the night's page's floating field, which comes with the readings (D101). The back control and
  the menu's pill look 41 and take a tap in a box of 44 (`StandIns.hitMin`, D102), their looks anchored to the row's top
  and the page's margin; what stands below starts where the looks end (`BelowTapBox`), so nothing moved. A tap outside
  the open menu only closes it (D102).
- Onboarding (D103; `app/lib/onboarding/`, SoulDreams Dev only): `JournalHome` opens the folder, reads the consent,
  and shows onboarding until it is given, holding the whole app in the light theme, the cover included
  (`core/always_light.dart`). The steps: MP·2 into the wordmark (h1) and MP·3; MP·4 and MP·5; C4-P·2 with MP·6's seven
  bands in a dropdown (MP·50), Next inert until one is chosen; under 18, EM·5 and MP·31 on one card, which stays
  (MP·31 changes nothing) and nothing is kept; the disclosure's first page (W27·1, W27·2, W27·5, W27·13, then MP·30)
  and its consent page (W27·14, W27·15, W27·17, MP·57, MP·58, MP·59, then EM·6 left and MP·8 right); EM·6 back to
  the first page; MP·58 opens the disclosure and privacy page (every part, W27·1 to W27·17, in order), whose back
  control returns to the consent. "I agree" keeps `consent.json` in the journal's folder (`{"version":1,"over18":true}`,
  written whole and renamed; never the band), then the journal opens (the first empty journal's MP·9 and arrow went in `redesign-c`, D125 item 3). The recording and its retries start only then. A consent that cannot be
  read or kept logs `consentReadFailed` or `consentKeepFailed`; onboarding asks again at the next opening. Since
  `redesign-c` the full disclosure page ends with the two consents (below), and only Delete journal (`Journal.deleteAll`, which
  takes every file) closes every page and starts onboarding again; a consent withdrawn is an answer kept (D121 item 5). A part with no line
  would show nothing in its place, not its handle (D106 3); since C17-P every part shown has its line. Every step's box is centred between the top and the foot, and scrolls from the top when taller (D106 1), and
  its words appear whole (D106 2). The stand-ins: the box (`Spacing.onboardingBox` inside `color.surface`), the arrow (`StandIns.firstArrow`,
  `arrowGap`); no logo and no drawn signature (none filed).
- The founder's export (D107, D108; C142-I item 3; `app/lib/founder/`, SoulDreams Dev only in this branch; the founder
  app gains it with its journal, by a later ruling): each night's "⋯" menu holds MP·65 (filed at C17-P) above delete,
  given by `main_dev.dart` through `JournalHome`, `JournalPage` and `NightPage` as a `NightAction` (`lib/journal/`
  holds only the hook, and reaches nothing in `lib/founder/`, a test). The file: plain UTF-8 text, the night's name if
  it has one, its date as its page shows it, then each dream told in words, in order, a blank line between; a
  recording still waiting is left out; named `YYYY-MM-DD.txt`. Our Swift channel `souldreams/founder_export` in
  `AppDelegate.swift`, compiled only under `SOULDREAMS_EXPORT`, which `dev.xcconfig` and `founder.xcconfig` set and
  `tester.xcconfig` never does: it writes the file to `tmp/Export` with complete protection, opens the phone's share
  with every type Apple names excluded but AirDrop (and the people row on iOS 18 and later), gives the file to AirDrop
  alone (any other target receives nothing), and deletes it when the share closes; the folder is also emptied before
  each share and at launch. A failure shows nothing and logs `exportFailed`. No package.
- The redesign A (D110, D112 to D115; `redesign-a`; TO TRY where a stand-in): the journal opens on a sun (08:00 to
  21:00) or a moon (21:00 to 08:00, the Night/Day hours; `journal/sky.dart`, `pages/sky_mark.dart`, drawn in code, the moon dark blue over the light theme and the light colour over the dark, D151,
  silent), then a greeting by the part of the day (05, 12, 17, 21 by the wall clock; `journal/greeting.dart`),
  centred in h2, then New Dream (a pill on a night sky drawn in code, `NightSky`) opening the typing screen as the record button did, which is gone; each night a fully rounded row (D151) of
  at least 74 (D150), 48 from each side of the screen (`StandIns.rowSide`) and edged by a 1 pt grey border (`#9E9E9E` in the
  light theme, `#8A8A8A` in the dark, stand-ins in `StandIns`, `Palette.rowBorder`; the gradient rows too, D115), carrying only its date (h6, day/month/yy: `shownDate`; the founder's export keeps `dayDigits`'
  four-digit year) over the night's picture, with #000000 at 40% over the whole picture over a painting (D150), none over
  the painted gradient (`ArtOverlay.row`, D149), 74 high with the date padded 5 more above and below (D150); month dividers and C4-P·5 as before; the first
  empty journal shows C4-P·5 and nothing more (no MP·9, no arrow, D125 item 3). A night's page: a header 240 below the status bar,
  the night's picture from the screen's top with the back control and the menu over it and the date (h2's face at 55 pt, D150, scaled down to the room it has) at its
  foot (over a painting its bottom half fades to #000000, 100% at the foot, 70% at the fade's middle, 0% at its top:
  `ArtOverlay.header`, D149), "Dreams" centred, light status-bar text over the header in both themes, and
  everywhere else the status bar follows the app's own theme (D114: light text over the dark theme, dark text over
  the light, whatever the phone's setting is; `core/status_bar.dart`, held under every page in `app.dart`, since
  Flutter keeps the last style when a frame has none);
  on a read night, four jump buttons at the top of the scrolling part (Dreams brings "Dreams" to the top; the
  other three do nothing until the readings); everything below as before. Naming is removed: a name kept in a file
  is not shown (the store's field stays; the export still writes it). A night's picture (`journal/night_look.dart`,
  `pages/night_art.dart`): a read night's painting chosen from its id alone, nothing stored; an unread night's the
  painted gradient (the dark theme's bubble gradient, both themes); in SoulDreams Dev a night is read when it holds
  its readings (`isRead`), in the other builds none is (`noneRead`), and SoulDreams Dev built with
  `--dart-define=PREVIEW_READ=true` shows every night as read, for the owner's review.
- The night's own painting (D162; `app/lib/readings/painting.dart`; SoulDreams Dev only, `dev_only_test.dart`): while
  Night images is Personal, a read night with no painting of its own and fewer than three failed tries is painted
  once each time its page opens (`Painter`, one request per night at a time): one POST to our server's `painting`
  with the beta key and `{}`, no user agent, 75 seconds; anything but 200 with a whole JPEG of at most 4 MiB is a
  `PaintingFailure` (the status; 0 no answer; -1 not a JPEG; -2 no server or key). While it is made the header shows
  MP·81 over the curated painting, as a live region, scaled down to its room; when it comes, the page and the row
  show it (`PersonalPainting`, from its bytes, under the same overlays); a failure is counted and shows nothing.
  The journal keeps it as `painting-<id>.jpg` beside the night (written whole, only while the night's file is
  there), and the count as `painting-<id>.tries`, removed when a painting comes; deleting the night deletes both
  first; at open, either one whose night is gone is swept (`paintingSwept`). Codes: `paintingMade` (bytes),
  `paintingFailed` (status; -3 anything else), `paintingKeepFailed`.
- The readings (head's message 33; `app/lib/readings/readings.dart`; SoulDreams Dev only, `dev_only_test.dart`):
  `postReading` (one POST to `Hosts.server` + `reading`, the beta key, `{"lang", "dreams", "kept"?}`, 30 seconds;
  anything but 200 with one to three whole readings fails: the status, 0 no answer, -1 unreadable, -2 no server or
  key; the answer's `usage` kept only by `liveReading(keepUsage: true)`, SoulDreams Dev's), `keptFor` (Life
  Context's Recent list while On, nothing while Off, D134), `interpret` (a night already read
  or with no dream in words is not sent; the readings kept with `Journal.keepReadings`, a night's first kept; codes
  `readingRead`, `readingFailed`, `readingKeepFailed`). On the night's page: Start Interpretation (EM·1) reads with
  the page's reader, AI·3 (`waitingKey`, brought into view) while it waits, C4-P·6 (`failedKey`) alone on a
  failure; a read night shows MP·20, MP·36 and each reading in `ReadingBubble` (`parts.dart`: the readings'
  bubble from the left, its tradition's pill, the readings' voice, MP·71 under it in `type.button.small` and the
  summary's grey, stand-ins), and no Start Interpretation; the Readings jump
  brings "The Readings" to the top; the list lays out every part (`scrollCacheExtent`).
  The curated set (D147): sixty paintings in `app/assets/paintings/`, each covering its box from the middle over
  the gradient, decoded no larger than the box needs; New Dream's sky is the set's strip, under the row's
  40% (D150). The words Product owes show as provisional
  handles, `[owed·…]` (`journal/owed.dart`): four greetings, New Dream, the four jump buttons.
- The night rules (`app/lib/journal/night_rules.dart`, `journal.dart`): a night stores its closing instant, the
  first 21:00 after its first recording in the zone then in force (format version 1, D57 Q14); the typing screen's
  target is fixed when it opens; an empty Save keeps nothing; an emptied dream disappears; a night with no dream left
  is deleted (D58 Q2, Q3; P9, P10).
- Night/Day automatic (`app/lib/core/night_day.dart`): dark 21:00 to 08:00 by the phone's clock, a five-second
  ease-in-out fade while the app is open (head's message 20, item 13), instant with Reduce Motion (read from the platform's own flag, which iOS does not put
  in `MediaQuery`), at start and on returning (D57 Q15). Word Animation is on by default, and only the app's
  responses appear word by word (D110, superseding D106 2's "off everywhere"; `AppLine(response: true)`, used by none
  yet); every other line appears whole, and a response too with the setting off or Reduce Motion on (a word every
  60 ms, D58 Q17; the setting comes with Settings). The palette (`app/lib/design/palette.dart`) fades with the
  theme. The app shows English only (D57 Q12; `app/lib/core/language.dart`).
- Packages: `flutter_localizations` (SDK) and `intl` 0.20.3, the owner's pub add (D57 Q9): the month names, and
  Flutter's own framework words, which are not ours under R1. `record` 7.1.2, exactly, the owner's pub add (D71
  Q14; its platform packages `record_ios` and `record_macos` 2.1.1, `record_android`, `record_linux`, `record_web`,
  `record_windows`, `record_platform_interface`, `plugin_platform_interface` 2.1.8, `web` 1.1.2 and `flutter_web_plugins`
  from the SDK; the plan's `record_darwin` is the old name, D78): the microphone, in stream mode, the built-in
  microphone only (D71 Q15). Its native code is registered in all
  three apps and reached from SoulDreams Dev only (D71 Q16).
- The pending lines (D57 Q11; D58 Q11): `app/assets/words/pending-lines.csv` and its fingerprint, the owner's;
  `wordsgen.py` makes `app/lib/words/pending.g.dart`, whose `PendingLine` is not a `Line` and shows its words in
  SoulDreams Dev only (any other flavour gets its handle), and G1 proves both. A row whose handle the register holds
  stops the generator (`pending-filed`). Since C17-P none is pending: the file holds its header only, and nothing in
  `lib/` imports `pending.g.dart` (a test in `test/words/` keeps the Dev-only rule proved on a line built there).
- Waiting statuses (D109): "English written, Swedish to write" (W12, W13) has no line, as "to write"; the readings
  branch revisits them. "to rewrite" (D119) is built as written, a stand-in, until rewritten (MP·66 and C125-I·3
  since C19-P); a sentence still owed, whole in braces, would show as written: none is filed since C19-P.
- Design values: `Spacing.pageSide` (30) and `Spacing.journalRow` (12) are filed at C17-P and replace the stand-ins
  `StandIns.pageSide` and `rowGap` (the same values). §5's second table, the controls, is prose and not generated.
  At C18-P (D118): `TypeRoles.rowDate` (Inter SemiBold 20) carries a row's date; a line or letter "[to set in
  Framer]" is null, the font's own; a colour "[to try ...]" or "[proposed ...]" has no constant
  (`color.label.questions`), one "[owed: ...]" keeps its value. At C19-P: "#hex, as in the light theme (a ruling):
  prose" is read as the light value, and stops the generator if it differs (`as-differs`); the dark
  `color.lifecontext.delete` is #8F3D24 there, and the app keeps #D0775A (D161 item 5; `StandIns.keptDeleteDark`).
- The journal's greeting (C18-P; D119 item 4): MP·72 to MP·75 by the part of the day, from 05:00, 11:00, 17:00
  and 21:00, one line of the part's four a day, in turn; a night after midnight keeps the line of the evening it
  began on (the day counted under D91). New Dream is MP·11; a read night's jump buttons are MP·77's four parts.
  `owed.dart` is gone: no owed handle is left on a screen.
- Search (D110; D116; D117; `redesign-b`; TO TRY where a stand-in): the journal's field at the top (20 down, 50 tall,
  as wide as a row; `color.field` with its border; EM·4 its placeholder; a magnifier drawn in code, silent; no clear
  button; no autocorrect or suggestions), the sky mark still 140 down. From three characters (code points, the
  spaces around left out): where the list starts, the count of nights (MP·76, "1 match" or "{n} matches") or W25,
  then only the matching nights' rows, newest first, under their month dividers, each with a context line under it:
  up to three words before the match (an ellipsis when words were left off), the match in Inter Bold, then the
  rest, one line, the button type in `color.text.summary`. The matcher (`journal/search.dart`, `firstMatch`, one
  function for recurring images later): each character folded by itself (Dart's own folding), marks kept, the curly
  quotes and the en and em dash folded to the straight ones (D120), the typed characters at the start of a word
  (D117 Q4), the told dreams in order, never a name, the first place. A result
  opens its night with the match in Inter Bold in its dream (D117 Q6), found again on each read, gone when the page
  goes. The query is never kept or logged (R3).
- The agreement (C159-I item 5; D110; D121; D122; D125 items 2 and 8; D127 item 1; D128; `redesign-c`;
  `app/lib/settings/`, SoulDreams Dev only). Onboarding's second page ends with the disclosure parts, MP·58
  ("Read everything", optional, opening the full disclosure page, the text only, with back), then at the foot MP·109
  "I don't agree" left (a pending line, EM·6's last filed words, D161 item 2) and MP·100 "I agree" right (a pending line), equal, neither chosen beforehand. "I agree"
  accepts the disclosure and gives the readings (a) and Life Context (b) together, so Life Context is On from
  then; "I don't agree" gives neither and the journal opens as a private journal. D127 amends MP·83's "never on
  before consent" and C159-I's separate consents; the Build chat carries it to the head. There is no withdrawing
  (D128 item 2): Settings has no Give or Withdraw row and no readings page. Each feature is the dreamer's own act:
  readings only on Start Interpretation (nothing to start yet), voice only on the microphone, Life Context by its
  On/Off row (Off pauses it and asks nothing, D134; On shows its page, MP·69 over Back MP·98 and Turn on
  MP·99, D125 item 9). Kept in `consent.json`, version 3: "18 or over" and the two answers, each with the UTC day
  of its last change; versions 2 (which also held the retired night images consent) and 1 still read
  (`consents.dart`); only (a) and (b) are written. Agreed means (a) given (`SettingsController.agreed`). Until the
  dreamer agrees nothing leaves the phone: no recording by voice and no retries (`JournalHome`), every night kept;
  the microphone, Start Interpretation and the Life Context row stay visible, and a tap on one shows a popup,
  MP·101 with one button MP·102 (pending lines, `agreement_popup.dart`), changing and sending nothing. The
  Disclosure & privacy page from Settings is then the text with one button at its end, MP·100, which gives both
  consents (`SettingsController.agree`), starts the recording and the retries, and goes; once agreed the page has
  no button. MP·66, MP·67, MP·68, MP·70, MP·95 to MP·97 and MP·9 are shown nowhere now. The word "consent" is on no
  screen but one line: the pending MP·109's Swedish, "Jag samtycker inte", which the founder accepts (banked item
  164 closed; D161 item 2).
  C19-P's MP·98 (the voice paused until consent) is shown nowhere: the microphone stays, with the popup (D161 item 3). Night images has no consent: Personal
  by default (D160: in a fresh journal and after Delete journal, with "I agree" or not), a read night its painting;
  Off, one tap away in Settings, shows every night the gradient (`lookOf`'s `images`); Random shows the curated
  painting; Personal shows a read night's own painting once it has come (D162), the curated one until then.
- Settings (main-path.md, Settings; D110; D121; D122; D125; D128; `settings_page.dart`; TO TRY where a stand-in): the
  settings button top left on the journal, on the search field's row, the field to its right and ending where the
  rows end (three drawn sliders in place of the gear, 41 in a 44 tap box, its own semantics node, spoken MP·25; the
  sky mark stays 140 down). The page: the back control, the quick toggle top centre (MP·45), which shows what it
  switches to, a moon in the light theme drawn in the dark page colour and a sun in the dark, switches the theme in
  half a second and sets Day or Night (D161 item 4; the 5 s fade stays for the clock's 21:00 and 08:00, `NightDay.fade`; a change the
  dreamer makes takes `NightDay.quickFade`); MP·25 in h2; six rows of one height, each a white rounded row with a
  value pill, all one width, its border the row's grey, the gap from its right edge to the row's equal to the gap above
  and below it (D128 item 6; inside it the value and its chevron are centred, as before D127), opening the phone's
  menu: Language (EM·9, MP·99's "English", one choice), Word Animation (MP·26), Night images (MP·85), Night/Day mode (MP·44:
  Automatic, Day or Night, C19-P; D161 item 4), Life Context (MP·83), Life Context length (MP·84); then MP·48 (the full disclosure) and
  Delete journal (EM·11, `color.destructive`); no Give or Withdraw row (D128 item 2). Life Context On shows its
  page (`ConsentPage`), Off asks nothing (D134), and before the dreamer has agreed either shows the popup instead;
  Night images asks nothing; Delete journal asks C4-P·4 once, then everything goes and onboarding starts again. The setting lines are read by
  form ("Name (A / B)", `setting_line.dart`). Kept in `settings.json` (version 2; Word Animation, Night/Day mode,
  Night images, Life Context length; version 1, which chose a painting for while (c) was given, reads as that
  choice only beside a version 2 consents file with (c) given, else Night images is Off, and is kept again as
  version 2), followed by the journal's home (`SettingsController`): Word Animation into `AppLine` and the theme's
  fade (off, instant, as with Reduce Motion), Night/Day mode through `NightDayChoice` above the app. A change that
  cannot be kept logs `settingsKeepFailed` or `consentKeepFailed` and holds until the app closes; a read that fails, `settingsReadFailed`, and the defaults stand. No
  region, no Help (R9). Feedback: below.
- Feedback (D110; C18-P; D152; `app/lib/feedback/`, SoulDreams Dev only, built in `feedback`; TO TRY where a stand-in):
  on Settings after "What you've told Soul Dreams" and before MP·48, MP·49 in h2, then a white card with C4-P·8 in
  the app's voice, the field (MP·46 its hint, the dreamer's voice, its border the Settings value pills' `surfaceBorder`, D154, at most 2,000 characters as a person counts them,
  no counter) and Submit (MP·47, `color.button.filled`, in the palette as `filledTop`, `filledBottom`, `filledText`).
  Empty or blank does nothing; before "I agree", the popup (MP·101) and nothing sent; while sending, the box is
  closed and a second Submit does nothing; sent, the box empties and MP·106 shows; not sent, the text stays and
  MP·105 shows (both pending lines, D153: their words in SoulDreams Dev only); typing takes either line away. The text is in the box only, never kept on the phone. One POST to
  `Hosts.server` + `feedback`, the beta key and `{"text": ...}`, no user agent; anything but 204 fails. Logs
  `feedbackSent`, `feedbackFailed` with the status (0 no answer, -1 other, -2 no server or beta key). The section
  shows only when SoulDreams Dev hands Settings its sender (`main_dev.dart`, `liveFeedback`).
- Life Context (C159-I item 1; D110, head's message 24 item 2; D127; D128; D131; `app/lib/life_context/`, SoulDreams
  Dev only; TO TRY where a stand-in): what is kept is each sentence of the dreamer's words said in a night outside the
  dream, word for word (`sentences.dart`: a sentence ends at `.`, `!`, `?` or `…` with any closing quotes, then a space
  or the end, and at a line break; no abbreviation list), each with the phone's date when it was said and its night.
  Nothing calls the capture yet (`LifeContext.capture`): a night holds only dreams. Kept in `kept.json` in the
  journal's folder (version 1, written whole and renamed; nothing kept, no file), only into a night whose file is
  there; deleting a night deletes its sentences first (X11), and at open sentences whose night is gone go
  (`keptOrphansSwept`); a file that does not read shows nothing (`keptFileSkipped`) and the next change replaces it.
  On is consent (b): Off PAUSES it (D134): nothing new is kept and the readings may not use what is kept (none do
  yet), but nothing is deleted, the page shows what is kept, and On again brings it back as it was; Settings no longer
  asks MP·93 (nor shows MP·94). The Recent window (MP·84) by the calendar: a sentence is in it while its date is later
  than today less the length; older ones go when the journal opens, when the app comes back and at each local
  midnight while it is open, On or Off (D131 item 4; D134 item 2; `keptExpired` with the count). The page (`life_context_page.dart`), from
  Settings' row MP·86 under Life Context length (before agreeing, the popup): the back control, the "⋯" menu (MP·88:
  Select sentences, and a list's deletion only for a list holding anything), MP·86 in h2, then Kept longer (MP·87,
  empty until its rule exists, D131 item 5) and Recent with the window as set, each sentence in “ ” in its box
  (color.lifecontext.*; the light box edged with the surface's grey), its date (dd/mm/yy) beneath in
  type.button.small, edit (MP·89) at its left and delete at its right (#8F3D24; in the dark #D0775A, proposed by C18-P,
  a stand-in); Delete all (MP·91) at the foot; MP·92 alone when nothing is kept. Edit makes the box a field: Done or
  leaving keeps the edit, the kept copy only (D131 item 2); emptied, it asks C4-P·4. Selecting: each box, and its
  tick box, toggles; Delete selected ({n}) (MP·90) at the foot; the top left is a drawn tick, spoken MP·103 "Done",
  in the back control's round button, which ends selecting and forgets it (D133 items 1 and 2). While Life Context is
  Off the page shows MP·104 (a pending line, naming MP·83's name) in place of the lists and the empty line, with the
  back control only (D133 item 3). Every deletion asks C4-P·4 once.
  Tapping a sentence opens its night, nothing marked yet (D131 item 3 waits for the parts that show it). The labels
  take color.tag.dream (a stand-in). SoulDreams Dev built with the file `tool/preview_kept.py` writes
  (`--dart-define-from-file`) seeds, once (the flag file `preview-kept-seeded`), the invented nights that have waking
  passages, dated 0, 5, 12, 25 and 70 days back, their passages kept whatever Life Context's state, since Off only
  pauses (D131 item 1; D134 item 5); the seed logs `previewSeeded` with its two counts, so a build whose seed did not
  run shows no such line.
- `type.voice.app` is read at line height 1.3, the founder's override of the filed 1.5 (`StandIns.voiceApp`; the
  generated token keeps 1.5; D125 item 1; for Product's next filing).
- Values the Design System leaves unset are named stand-ins in `app/lib/design/stand_ins.dart`, matched by eye to the
  founder's screenshots (`docs/reference/screens/`, fingerprinted, G2) and corrected by the founder in Cohort 0
  (P13).
- The app's analyzer baseline: `No issues found!`. The app has 873 tests, and 913 mutation checks (A1 to A975; A418 to A422, A424 to A426, A429, A781 (D149), A24ah,
  A24ar, A24as, A55, A73, A80 to A83, A86 to A88, A94, A99, A128 to A130, A142, A207, A213, A223, A252 to A255, A270,
  A277, A278, A281, A288, A291, A300, A301, A302, A313, A363, A375, A507, A518, A521, A526, A527, A530, A537, A538, A539, A540, A541, A543, A546, A549, A550, A553, A554, A558, A566, A574, A575, A578, A583, A585 to A600, A610, A623, A624, A626, A627, A629, A633, A634, A635, A645, A646, A369 and A409 to A411
  dropped, each with its reason in the file; with the rows A24a to
  A24au among them) in
  `tool/app_mutations.py`, run by hand from the repository root with `python3 -I -B tool/app_mutations.py`
  (expected: `app mutations: 624 run, 624 caught`); `check_all.sh` does not call it (D55). During a task only the
  rows that target the files changed are run, with `--rows A1,A7` or `--files lib/a.dart` (D95; the full run's timing is
  D126's).
  Since D129 the run is parallel: the Mac's cores less two, at most 8, each worker in its own copy of `app/` in
  `$TMPDIR` (the real `app/` is only read), `--jobs N` to change the number; `--serial` is the old way, row by row in
  `app/` itself. The verdicts and the output are the same either way. `tool/app_mutations_compare.py` is the
  equivalence proof, run by hand: the 101-row sample by default (every tenth row, every row on `ios/` or `test/`, A1,
  A13, A481, A664, and eight built rows E1 to E8 that must survive or fail their setup), `--all` for every row. Times,
  on the owner's Mac: the sample, serial 315 s and parallel 81 s with 8 workers, `101 rows, 101 the same`; the full
  table in parallel 6 min 50 s (`real 6:50.44`), `app mutations: 624 run, 624 caught`, at `a058895`. Before: about 3.1
  s a row serially, about 33 minutes for 624 rows measured by the plan, and about an hour at the owner's last full run.
- Hosts per flavour and THE GATE (`anthropic-api`; D180; head's message 46; `app/lib/core/hosts.dart`, `gate.dart`):
  `Hosts.cohort0Server` holds the Cohort 0 server's function URL, named once, and no file in `lib/` but `hosts.dart` and
  `main_dev.dart` names it. SoulDreams Dev sends every call (recording, feedback, reading, opening, reflection,
  painting) there; `main.dart` and `main_founder.dart` never name it, and while `Gate.anthropicTermsSaved` is false the
  founder's entry point takes no server address or define (`test/server_per_flavour_test.dart`). Counts at this branch:
  the app has 1319 tests and 9 skipped (the skipped ones are the phone's judge of the real models' answers,
  `test/readings/live_cases_test.dart`, run only when `--dart-define=LIVE_CASES=<folder>` names the runner's folder), and
  its mutation rows now reach A1662 (A1656 to A1662 are this branch's, all caught).

## The server

- Node 24, pinned by `engines` in `server/package.json`; `check_all.sh` checks the running major. TypeScript, strict
  (`server/tsconfig.json`; no `exactOptionalPropertyTypes`, D42 Q6). Seven packages, for development only, at exact
  versions: `typescript` 6.0.3, `@types/node` 24.19.2, `aws-cdk-lib` 2.275.0, `constructs` 10.8.1, `aws-cdk`
  2.1147.0 (D42 Q1, Q14), and `@aws-sdk/client-ssm` and `@aws-sdk/client-s3` at the owner's version, for their types only: the Lambda runtime
  carries its own SDK, and the Lambda's code folder holds no package (D71 Q13 a). The owner installs them; Claude Code's settings deny every install, and it runs `npm ci
  --offline` only through `check_all.sh` (D42 Q13).
- `server/src/`: the opening (D164): POST `/mirror` (`{lang, dreams}`, the mirror step, 200 `{dreams, usage}`) and
  POST `/opening` (`{lang, dreams, turns, kept?}`, the opening step choosing within the order in `turns.ts`, 200
  `{next, usage}`), both with the beta key; `/reading` also takes `turns`. Steps `mirror`, `opening`, `readings`,
  `checks`, `scenery`, `recurrence`; each given only its own letter's instruction file (`steps.ts`); `SETUPS` A and
  B, `ACTIVE`, `MODELS_LIVE` false (the stand-ins answer every step); `instructionsStatus` logged once per cold start
  (0 awaiting, 1 draft, 2 approved).
- `server/src/`: the readings (head's message 33): POST `/reading` with the beta key and a JSON body of `lang`
  (`en` or `sv`), `dreams` (one or more non-blank strings) and, optionally, `kept` (strings), at most 262,144
  characters, gets 200 `{readings, usage}` from the readings step (`reading.ts`): its prompt the instructions first
  and the night last, its model's text parsed as one to three readings, its call's counts and cost; with the
  stand-in, three fixed `[STAND-IN · n]` readings and zero tokens; a body that is not that 400, too long 413
  (`readingRefused` with the status), the model failing or its text not readings 502 (`readingFailed`), given
  `readingGiven` with the count. Every model call goes through `callModel` (`models.ts`, head's message 34): the step's
  model from `SETUP` (opening, readings, checks, scenery, recurrence; each the stand-in now), its caller, its tokens
  and cost (`PRICES`, millionths of a dollar) logged as `modelUsage` numbers; `PROMPT_CACHING` false. The steps
  are handed the instructions read once from `dist/src/instructions/` (`instructions.ts`; every `.md` but the
  placeholder, in name order), which `infra/dist.ts`
  copies from `server/instructions/` (R7: only the empty `AWAITING-INSTRUCTIONS.md`). No Bedrock call, no new
  permission.
- `server/src/`: the night's painting (D162; `painting.ts`): POST `/painting` with the beta key and a body of `{}`
  exactly (anything else 400, over 64 characters 413, `paintingRefused`) reads BFL's key (`/souldreams/bfl-key`),
  asks the scenery step (`SCENERY_PROMPT`, nothing of the night; its stand-in names the curated set's first scene),
  and paints `<scene>, <FRAME>, <STYLE>` with `flux-2-klein-4b` at 1280 x 960 as a JPEG on `api.eu.bfl.ai`, polling
  every half second for 30 seconds at most, each request 10 seconds at most, the key sent only to BFL's own hosts
  over https; the image must be a JPEG of that size, at most 4 MiB, holding no XMP packet of its own, and gets the AI
  tag (`jpeg.ts`, moved from `trial/`). 200 with the JPEG as base64 (`isBase64Encoded`), `paintingGiven` with its
  cost in millionths of a dollar; BFL or the scene failing 502, `paintingFailed` with its code. `STYLE` and `FRAME`
  live in `painting.ts`; the trial's files import them.
- `server/src/`: the front door (`door.ts`, head's message 14; D71): POST `/` with the beta key as a bearer token gets
  a short-lived Soniox key (200, `{key, expiresAt}`); a missing, wrong or misshapen key 401 with no body, before
  anything is read when misshapen; another method or path 404; Parameter Store failing 500; Soniox failing 502
  with its status logged. POST `/feedback` with the beta key and a JSON body of one non-blank `text` of at most 2,000
  characters (graphemes) keeps it (`feedback.ts`, `feedback-store.ts`, D152): 204; a body that is not that 400, too
  long 413 (`feedbackRefused` with the status), the bucket failing 502 (`feedbackFailed`), kept `feedbackKept`. The
  object is `<UTC day>/<32 random hex>.txt`, the text alone, `text/plain; charset=utf-8`, in the bucket the
  Lambda's one variable `FEEDBACK_BUCKET` names. It reads the method, the path and the authorization header, and the
  body only for feedback after the key, never the caller's address or another header. The stack's bucket
  (`infra/stack.ts`): SSE-S3, every public access blocked, no ACLs, TLS only, unversioned, objects deleted after 90
  days, kept if the stack goes; the Lambda may only put objects; output `FeedbackBucket`. The owner reads with
  `tool/read_feedback.sh <profile>` (`aws s3 mv` into `~/SoulDreams-feedback/<day>/`, each file dated to its day). The beta key's check hashes both keys and compares them in constant time
  (`beta-key.ts`). The temporary key's request is exactly four fields: `transcribe_websocket`, 60 seconds to open,
  single use, 1800 seconds at most (`soniox.ts`, D71 Q10), sent to `api.eu.soniox.com` (`hosts.ts`). The two keys
  are read from Parameter Store as SecureStrings, with BFL's for the painting (`parameters.ts`, `parameter-names.ts`); `handler.ts` wires them.
  `safe-log.ts` (codes and numbers only). `server/infra/`: the CDK app, its account refusal and the stack.
  `npm run build` writes `dist/src` with the module marker beside the compiled files (D42 Q5).
- The stack: one Lambda (`nodejs24.x`, arm64, CDK's default memory, a 60-second timeout, D71 Q20, D162) behind its own
  function URL in eu-north-1, with no authentication of the URL's own (the beta key is checked in the code), no CORS,
  and the two permissions a public function URL needs (`InvokeFunctionUrl` and `InvokeFunction` through the URL;
  CDK 2.275.0 makes both); one output, the URL's address; logs kept 7 days, JSON, application INFO, system WARN; a
  role that writes only to its own log group, reads the three parameters only, and decrypts only through Parameter
  Store; no access logs, tracing or environment; no reserved concurrency yet (D71 Q12); termination protection on
  (D42 Q4, Q7 to Q9). The CDK CLI's telemetry, notices and version reporting are off (D42 Q3). **Deployed once**, on
  2026-11-13 by the owner, to the workload account (stack `SoulDreamsServer`); its address is in `hosts.dart`.
- `npm test` proves the template in-process, with no AWS credentials, CLI or network (D42 Q16). The account is never
  in the repository: with credentials, the app refuses unless the resolved account equals `-c account=<id>` (D42 Q9).
  The template tests also pin that the role has no inline policy, that the Lambda logs to the stack's own log group,
  and that the log group is deleted with the stack (D44 a, b, c).
- The CDK CLI's own synth was run once, with no credentials (Task 8, D45): the `Resources` section holds the nine
  types of `test/stack.test.ts` and no `AWS::CDK::Metadata`; `Parameters` holds only `BootstrapVersion`.
- The image trial (D135, D136; `docs/plans/image-trial.md`), beside the server and not part of it:
  `server/infra/image-trial.ts` (the stack `SoulDreamsImageTrial`, made by `infra/app.ts` only with
  `-c imageTrial=...`; its log groups are made with the bucket, D138), `server/trial/code/inference.py` (the serving code, run in AWS's Hugging Face container),
  `server/trial/measure.ts` and `server/trial/run.ts` (the six invented prompts, the run on the owner's Mac and the
  costs) and `server/trial/fetch-weights.sh` (the weights, from the model hub into the bucket, in CloudShell). Its
  tests run with the server's, against fakes: no AWS, no network.
- The curated set's painter (D147; `docs/plans/curated-set.md`), on the owner's Mac only: `server/trial/curated.ts`
  (paint, repaint, proof, ship; the USD 3 cap from BFL's own replies), `server/trial/scenes.ts` (the sixty invented
  scenes and the sky) and `server/src/jpeg.ts` (sizes, the sRGB profile and the AI tag, written by our own code;
  its names in `server/src/hosts.ts`, never fetched). macOS's `sips` makes each JPEG, and our code embeds the OS's own
  sRGB profile in it, since `sips` on macOS 26 writes none. Tested against fakes.
- The server's analyzer baseline: `npm run check` prints only its header and exits 0. The server has 204 tests, and
  202 mutation checks (S1 to S207, S42 retired with the budget resource, D138, S82 to S85 with the style test, D146)
  in `tool/server_mutations.py`, run by
  hand from the repository root with `python3 -I -B tool/server_mutations.py` (expected: `server mutations: 202 run,
  202 caught`); `check_all.sh` does not
  call it (D43 Q3). It first runs the type check and the tests on the unbroken server, and stops with
  `server mutations: FAILED (the unbroken server fails)`, exit 1, if either fails (the final review, `2fbaad6`).
- `anthropic-api` (D179, D180, D181; head's messages 46 and 47): **two deployments of the one code**, chosen by one Lambda
  variable (`SOULDREAMS_DEPLOYMENT`, `deploymentOf` in `parameter-names.ts`): `SoulDreamsServer` (the testers', its
  template unchanged: three parameters, one variable) and `SoulDreamsCohort0` (`infra/app.ts`; its role reads its own
  beta key `/souldreams/cohort0/beta-key`, Soniox's, BFL's and Anthropic's `/souldreams/anthropic-key`, which no other
  role may read; deployed by the owner on 2026-11-30, in eu-north-1, and redeployed for the switch and the cost fix).
  `anthropic.ts` is the adapter (no package: the runtime's `fetch`; the system as text blocks, the dreamer's words last;
  no `cache_control`, no metadata, no identifier; US-only inference and an answer that does not say it ran there fails;
  every failure a `ModelFailure` code, `modelFailed` in the log; a request over 90,000 bytes never sent; Anthropic's
  prices times 1.1); `effort.ts` sends each step's thinking as an effort level on both adapters (the plan's values,
  provisional; the Bedrock adapter stays switched off); `systemOf` composes each live step's system from the table
  (the preface where the file marks it); step A's answer is its splits alone, `recording` counted from 1, which the
  server hands the phone from 0 (`opening.ts`); `COHORT0_MODELS` is `'anthropic'`, and only in the Cohort 0 server the
  mirror and the correction call their setup (`ACTIVE`, A) through Anthropic. A call's cost is rounded to whole
  millionths in `callModel`. `server/scripts/run.ts --via anthropic --out <folder>` runs `setup`, `three-models` and
  `cases` on the owner's profile and key. Counts at this branch: 400 tests; the mutation rows run S467 to S509 (this
  branch's, all caught; S164's search text was made unique, having reported "not-applied" since the `modelFailed` line).

## Before the first deploy

The owner's, in this order (D42 Q10, Q12, Q16; D44 d; D45; D71). The plan's Tasks 13 and 14 give the commands.

1. DONE (head's message 14): the front door is a Lambda function URL, authorised by the beta key.
2. DONE in `recording` (D69, D71): the beta key's check is built; the spending stop for transcription is Soniox's
   own $20 monthly budget; our server's counter comes with the readings.
3. In Soniox's Console: EU region access approved; an EU project; a project key with the temporary-key and
   transcription permissions; a $20 monthly budget; the DPA countersigned (technical-answers a). Soniox also needs a
   payment method and a prepaid balance before it transcribes: without them it answered 402 (Task 16, 2026-11-17).
   The owner added both and topped up by hand; autopay is off, so the balance is watched by hand.
4. The beta key generated (48 characters of A-Z, a-z, 0-9, D18) into `~/.soul-dreams/`; the two SecureStrings,
   `/souldreams/beta-key` and `/souldreams/soniox-key`, made in the workload account in eu-north-1 on the `aws/ssm`
   key, standard tier, never typed on a command line.
5. The workload account is bootstrapped for the CDK in eu-north-1 (never the management account; C4-T item 15), with
   `-c account=<workload id>` on the bootstrap command too: the app's account refusal runs on bootstrap as well
   (found at the first deploy). DONE.
6. In the workload account: Bedrock model invocation logging is off, and the retention mode is `none` under the
   service control policy (technical-answers b).
7. The deploy runs from the workload account's profile with `-c account=<workload id>`; the app refuses any other.
   Always deploy through the app, never `cdk deploy --app cdk.out` (banked item 49).
8. After the first requests (a 404, a 401 and a 200): CloudWatch holds codes and numbers only; no `/aws/lambda/...`
   log group exists; CloudTrail records no Lambda data events; Soniox's usage log shows the stream with no reference
   of ours (technical-answers e and p, "[ASSUMED until built and shown]").
9. The head has ruled on the CLI's two notices (banked item 53).
10. Reserved concurrency returns once the workload account's Lambda concurrency quota is above 100 plus the
    reservation (D71 Q12): a branch adds it, with its template test.
11. Optional: `npx cdk synth`, its `Resources` compared with `server/test/stack.test.ts`.

## The guards

- G0 and G1 to G9: armed, on every commit (`.githooks/pre-commit`) and in `tool/check_all.sh`. G1 and G2 were armed
  by the first import (commit `ca29414`, which deleted `tool/checks/awaiting-import`).
- G7's high-entropy rule does not apply under `docs/source/` (D39); every key-shape rule still does.
- The hook runs once `core.hooksPath` is `.githooks`, which the owner sets on each clone. `check_all.sh` fails loudly
  if it is not.
- `check_all.sh` also checks that the Flutter running is the one pinned, then runs `pub get` offline against the
  lockfile, the analyzer and the app's tests; and that the Node running is the major pinned, then runs `npm ci`
  offline against the server's lockfile, `npm run check` and `npm test` (D42 Q2), each with npm's update check off
  (`NPM_CONFIG_UPDATE_NOTIFIER=false`; D46, proved by `test_check_all.py`).
- G1 also proves the design values; G2 also proves every file in `app/assets/fonts/` against `fingerprints.txt`,
  armed or not; G0 knows `.txt` in `app/assets/fonts/` only (D49 a).
- G1 also proves the pending lines against `pending-fingerprint.txt` and `pending.g.dart` against the generator; G2
  also proves every file in `docs/reference/screens/` against its `fingerprints.txt`; G0 knows those two
  fingerprint files by exact path (D57 Q11, D58).
- G2 also proves every file in `app/assets/paintings/` against its `fingerprints.txt`, armed or not; G0 knows that
  file by exact path (D147).
- G2 also proves `server/instructions/` against its `FINGERPRINTS.txt` (a DRAFT or APPROVED line, the zip's hash,
  every file listed), or, before the intake, that it holds only the empty placeholder, and that nothing sits in a
  subfolder but `lenses/`; G0 knows that file by exact path; G4 exempts the folder; G10, the lens guard, allows only the
  `## ` headings of sections 3, 4, 5, 6 and 11 in `server/instructions/lenses/` (head's messages 33 and 35; C155-I
  item 8). The intake (`tool/import_instructions.sh`, run by the owner only) takes a zip of `instructions/` (copied,
  with its `steps.json`), `docs/` (exactly five documents, fingerprinted) and `review/` (left out, never read); it
  refuses on any doubt and prints codes and counts only. Measured at `interpretation-flow`: 444 guard tests and 272
  guard mutation checks (273 was a miscount of mine; the list holds 272, and the owner's run caught all 272); 1312 app tests, 1526 app rows; 355 server tests, 453 server rows. The owner's full runs
  each showed one row not caught, both stale rows, not survivors (D67): A1187 named a test renamed in `b1920bc`
  ("...; null only where none is kept"), and S378's pattern predated `/correction` in the path list (`37eda69`); each
  is repointed to the current test or line, and both are caught.
- Totals: 255 guard tests and 102 mutation checks (c18p-import: the generators' new forms, D118, D119). Measured at
  `curated-set`: 279 guard tests (276 at its start, 3 added by D147's Task 1; its plan said 274) and 2 more guard
  mutation checks. At `feedback`: 287 guard tests (`test_read_feedback.py`, 8).

## Banked

1. CLOSED in branch 3: the microphone text, place EM·3, is written by the generator into `words.g.xcconfig` and the
   two `InfoPlist.strings`, and G1 checks them as it checks `lines.g.dart`.
2. CLOSED in branch 4: the server's safe logger (`server/src/safe-log.ts`) and hosts file (`server/src/hosts.ts`).
3. CLOSED in branch 4: the server's analyzer baseline is in "The server", above.
4. In tracked mode (`check_all.sh`), a tracked symlink, or a tracked file deleted from the working tree, is refused
   by G0 as `unknown-kind` whatever its kind (fails closed; the reason code is misleading for a missing file), and no
   other guard reads it. The hook reads the index, but skips staged symlinks and gitlinks with no finding; tracked
   mode refuses them before a merge (D16).
5. Replace the hand-written lexers in `tool/checks/lex.py` with the official Dart analyzer and TypeScript scanner,
   once branches 2 and 4 bring them (D16).
6. YAML: G4 reads multi-line plain and quoted scalars line by line, so a long one can pass (D17; `scaffold-1-review-2a.md`, finding 5, B4).
7. Python: the code in an f-string's `{}` is blanked as string, so G5 can miss a writer there (D17; `scaffold-1-review-2a.md`, finding 7, B6).
8. Shell: backticks inside double quotes are blanked as string, so the guards can miss code there (D17; `scaffold-1-review-2a.md`, finding 7, B6).
9. Shell: substitutions in an unquoted heredoc's body are blanked as string, so the guards can miss them (D17; `scaffold-1-review-2a.md`, finding 7, B6).
10. The reviewer's seven minor notes on Task 2a, C1 to C7 in `scaffold-1-review-2a.md` (D17).
11. Shell: inside double quotes, `$(( ))` is blanked as string, so a command substitution in it, as in `"$(( $(cmd) + 1 ))"`, is hidden from the guards (D17; `scaffold-1-review-2a.md`, A/B-1).
12. The model's instructions need their own home, exempt from G4; defined when they arrive.
13. Plan Part 2 S1/S2 expectations amended by D15 during implementation (S1 proved by the sandbox on a real canary; S2's shell results on missing files are not evidence).
14. Banked by D17 at Task 2b's review: K2 (shell <<< read as a heredoc), K3 (shift by a variable name in (( )) read as a heredoc), K4 (a NUL-byte file with an unlisted extension counts as binary). See scaffold-1-review-2b.md.
15. G0 refuses .gitkeep. These fail closed as unlexable (false findings, safe): Swift 'x! / y' and '} / n'; shell '<<=' and '<<\EOF'.
16. G1/G2 stop with an internal error (exit 2, no file named) when a file they hash cannot be read: fails closed, banked.
17. D18: G7's assigned-secret rule knows only the names in g7_secrets.py; the beta key will be 48 characters of A-Z, a-z and 0-9 so the high-entropy rule catches it.
18. D19: /simplify skipped for branch 1.
19. G3 cannot see a dreamer-facing `text=` or `title=` attribute in a storyboard; the two template storyboards have
    none (D20 Q13).
20. Flutter in Claude Code's sandbox: `~/.config/flutter` is writable and local-port binding is allowed (D21 Q1, D23), so `fvm flutter analyze --no-pub` and `fvm flutter test --no-pub` run through the pinned 3.47.9; the unpinned `stable` SDK still tries a download there, so it is not used (D22), and `pub get` stays the owner's.
21. B1 (D17, D26): no test checks the debug banner is off; fix if wanted: `expect(find.byType(CheckedModeBanner), findsNothing);` in `app/test/app_test.dart`.
22. B2 (D17): `app/test/app_test.dart`'s `find.byType(RichText)` cannot see text drawn by `EditableText` or `CustomPaint`; add a check if such a widget arrives.
23. B3 (D17): `if (kReleaseMode) return;` in `app/lib/core/safe_log.dart` cannot be tested under `flutter test`; release `developer.log` is a no-op anyway.
24. B4 (D17): profile builds log, to the VM service only; the founder app is installed as release, never profile.
25. B5 (D17): G8 checks direct imports only; a shared file importing `main_dev.dart` or `main_founder.dart` could reach `lib/founder/` transitively (with banked item 5).
26. B6 (D17): `app/test/entry_points_test.dart` reads text by regex: a `*main` function holding the check, or a string or block comment, can fake "first statement"; parse with the Dart analyzer.
27. B7 (D17): the same test: a `//` inside a string hides the rest of its line, a check in a never-called function passes, and `requireFlavour (` with a space is missed.
28. B8 (D17): the same test's line 30 is 86 columns, so `dart format` would rewrap it; nothing checks formatting.
29. CLOSED in branch 3 (B9; D17, D28): `CFBundleName` in `app/ios/Runner/Info.plist` is `$(APP_DISPLAY_NAME)`; Task 8 built all three flavours and read the names.
30. B10 (D17): `Runner`'s plain `Debug`, `Release` and `Profile` configurations have no bundle identifier or display name; no scheme uses them.
31. B11 (D17): no test runs `check_all.sh`'s Flutter version and offline `pub get` step; only the owner's run (Task 11) proved it.
32. D30: /simplify skipped for the scaffolding branches.
33. `requireFlavour`'s `flavor:` parameter (for tests) is public, so app code could pass any name; only `app/test/entry_points_test.dart` pins the three calls; mark it `@visibleForTesting` if wanted.

Banked in branch 3 (reviewers' notes, banked by D17 under D35, D37 and the later rulings):

34. D32 Q13: no plural or grammar logic; slots are plain replacement, `{n}` an `int`.
35. The waiting places, the placeholders (handles only; each shows `[HANDLE]` through `Line.parts()`, and no screen
    uses one yet): `W27·2 W27·3 W27·6 W27·10 W27·17 EM·10 W1 W13 W18 AI·12 W12 W14 W16 W28 MP·56`.
36. Task 1's review (D35), notes 4 to 7: `refused-document` is case-sensitive and checks the source path only; HEAD is
    read twice in the importer, and a local upstream counts as synced; the copy is written before `SOURCES`, so a
    failure between them leaves an unrecorded copy (G2 flags it); `mkstemp` gives the copies mode 0600 on disk.
37. Task 4's review (D37), notes 1, 3, 4, 5 and 7: the BOM test in `wordsgen.py` holds the literal invisible
    character; `**English**es` passes as a marker (prefix test); `merged into <handle>` checks only that the target
    exists; xcconfig values pass `#`, `"`, `;` and a trailing `\` through literally (Task 8's build with the real
    values settled it: all three flavours built); `write_all` is atomic per file, not for the set (G1 catches).
38. Task 5a's review (D38): a rule written `- - -` under a marker is taken as an item with the text `- -`; `* * *`
    stops with `lists-shape`; `1. x` closes an open list silently, and `-5` stops.
39. Task 5's review: G2's refused-document rule does not fold case; re-running an import after a generator refusal
    prints `unchanged` and exits 0 without regenerating (G1 then flags the stale files; the fix is `wordsgen.py
    --write`); until the guards were armed, a long literal under `app/lib/words/` was exempt from G4.
40. D39: G7's high-entropy exemption under `docs/source/` rests on G2, and `SOURCES` sits in the same repository, so a
    branch that edits a copy and its hash line together passes G2. The backstop is the owner's review of any diff
    that touches `docs/source/` outside an import.
41. The microphone usage string is now in all three flavours' `Info.plist`. It does nothing until code asks for the
    microphone and opens no connection; App Review may question it until recording lands.
42. Branch 3 ran with the owner's rulings D33 to D40 (below). The plan's Task 4 and Task 5 text, its Part 5 and its
    totals are superseded by them; the plan's Part 6 lists each correction.
43. The final whole-branch review's notes (verdict: approve with notes; no defect, no rule broken); ruled by D40:
    a. RULED (D40): a generator refusal at the end of an import leaves the copy and `SOURCES` written and the
       generated words stale (G1 then refuses any commit that includes the copy; the fix is `wordsgen.py --write`
       if the generator's code changed, or, if the register or lists are at fault, a corrected filing imported
       again, or the uncommitted copy and `SOURCES` discarded); no rollback; the importer's header and
       `docs/workflow.md` say so, and a test pins the state.
    b. DONE (D40): `CLAUDE.md`'s G7 line names D39's exemption under `docs/source/`.
    c. OWNER'S (D40): the owner adds "ask" for `tool/checks/importer.py`, `import_rows.py` and `wordsgen.py` in
       `.claude/settings.json`. Until then those files can be edited without a prompt; the sandbox's `denyWrite`
       covers shell writes only.
    d. DONE (D40): tests for the importer's copy-kind rule and exit 2, and the generator's `bad-csv`, `missing` and
       symlinked-input refusals (mutation rows 64 to 68).
    e. DONE (D40): the unused `posixpath` import is removed.
    f. Banked: the importer's refused-document check also refuses a file named `restricted`; G2's checks folders
       only (the importer's is the stricter).
    g. Banked: between the register's import and the lists' import, G1 reports the lists as `unlisted`, next to the
       importer's "the generator waits"; both are expected.

Banked in branch 4:

44. CLOSED in `recording` (head's message 14): the front door is a function URL; a function's limit is 15 minutes,
    against the HTTP API's 30 seconds [READ, AWS's Lambda and API Gateway quotas pages].
45. D42 Q11: `npm audit` reports 2 moderate findings, in the `minimatch` that `aws-cdk-lib` bundles
    (GHSA-g3hv-75wg-m249). It runs at build time on the Mac and is not in the Lambda's code. No downgrade (the fix
    offered is `aws-cdk-lib` 2.239.0); recheck at each dependency change, never `npm audit fix --force`.
46. `tool/server_mutations.py` is run by hand, not by `check_all.sh` (D43 Q3): a server change that weakens a test
    is caught only when someone runs it. It takes about 40 seconds.
47. The account refusal assumes the CDK CLI sets `CDK_DEFAULT_ACCOUNT` whenever credentials resolve; shown at the
    first deploy (step 5 above).
48. System logs at WARN leave out Lambda's START, END and REPORT lines; if their counts are wanted, the level is INFO
    (D42 Q7).

Banked by D17 (D44, from the review of Task 6; its notes a, b and c were fixed as Task 6a, rows S14 to S16):

49. D44 d: the account refusal runs only when the app is synthesized, and a synth with no credentials writes an
    account-agnostic assembly. Always deploy through the app; never `cdk deploy --app cdk.out` (step 5 above).
50. D44 e: in `server/test/account.test.ts`, `app.ts` never calls `synth()`, so the child process's `'ok'` means
    the constructors ran without throwing, not that the app synthesized. Enough here: `pickAccount` runs first.
51. D44 f: `tool/server_mutations.py` counts a `check` row (S3) as caught on any TypeScript error in the named
    file, whatever its code; a later row of that kind could be caught by an unrelated error.

Banked by D45 (Task 8, the CLI's own synth):

52. The template's `Parameters` holds `BootstrapVersion` (type `AWS::SSM::Parameter::Value<String>`) and a
    `CheckBootstrapVersion` rule, so a deploy needs a bootstrapped account. `test/stack.test.ts` reads `Resources`
    only. Optional later task: a test pinning `Parameters` to `BootstrapVersion` alone.
53. The CLI printed two notices with `cdk.json`'s three opt-outs on: advice about 85 unset feature flags, and a
    newer-version banner (2.1148.0). For the head before the first deploy; `cdk.json` is unchanged. Whether the
    version check contacts the network is not known (the CLI was not run in the sandbox).

Banked by D46 (the reviews of Task 7 and Task 6a):

54. Task 7, note 1: `check_all.sh` reads the pinned Node from `engines` only in the shape `">=N "`, and only the
    lower bound; any other shape fails safe (`FAILED: node-version`), and a range such as `">=24 <26"` would refuse
    Node 25.
55. Task 7, note 2: a failed `npm ci --offline` (a cache miss, a lockfile out of step) has already deleted
    `server/node_modules`; the owner reinstalls before the checks can run again. Loud, not a pass.
56. Task 7, note 4: the offline install rests on `check_all.sh`'s text and the lockfile, both writable by Claude Code
    in the sandbox; an edited script could run an online `npm ci` past the deny rules. Edits to `tool/check_all.sh`
    and `.githooks/**` ask again (D46, the owner's `62221ed`); the lockfile rests on the owner's reading of each
    commit (D43 Q1).
57. Task 6a, note a: the test named "logs: 7 days, JSON, application INFO, system WARN" also pins the group's
    deletion and the Lambda's own group; its name undersells it.
58. Task 6a, note b: S7, S15 and S16 name the same test, and the runner checks the test, not the assertion, so a
    row whose change trips another assertion in it still reads as `caught` (each row's own assertion was seen to
    fire by hand). A test that fails unbroken now stops the runner (`2fbaad6`).

Banked in journal-core:

59. The check lists will become English only (head, C156-I and C157-I), so the lists' per-language shape
    (`lists-shape`, D36 Q3) needs a ruling at the next lists filing (D49).
60. CLOSED in journal-core (D55): the app's mutation checks are committed as `tool/app_mutations.py`, with three
    tests, run by hand.
61. The importer does not regenerate the tokens after an import of `design-system.md`; G1 refuses until
    `python3 -I -B tool/checks/designgen.py --write` (the plan's Part 4, Q11).
62. `designgen.py` knows the Design System's value forms and notes exactly; a new form or note stops it
    (`colour-form`, `spacing-form`) until a branch teaches it. The notes ("no border", "only ever on white") are read
    and never written out (D52); code honours them by hand.
63. The fonts' fingerprints prove the files have not changed since the owner's download, not where they came from.
    The zip names and Inter's 18pt statics are `fonts.sh`'s assumptions.
64. The phone check logs through `SafeLog` only, so its result shows in DevTools' Logging view, not the terminal.
65. Apple calls the backup exclusion guidance to the system, not a guarantee (D49 O10).
66. The cover is drawn by Flutter on `inactive`; the owner's look at the app switcher (2026-11-12) showed it plain.
    A native cover in `SceneDelegate.swift` is the fallback if it ever does not.
67. The cover follows the theme the app shows (`color.page`, light or dark). The app has no theme rules yet; they
    come with Night/Day mode (Design System §6) in a later branch, and the cover follows them unchanged.

Banked by D17 (the reviews in journal-core; D52, D54):

68. Task 2's review: the generator does not refuse a repeated type role, colliding spacing names (`space.radius` next
    to `radius`) or Dart reserved words (`color.new`); Dart's compiler catches them. `table-missing` and a repeated
    role in §5 have no test; two real value forms (a two-part note in dark `color.text`, quote marks in
    `space.label.readings`) are not in the invented tables. Mutation rows 70 and 71 are caught by an uncaught refusal,
    not by a direct assertion on the sign or the unset handling. Dark `color.surface` has a border colour and no width
    (`borderWidth` null); `LightColours` and `DarkColours` have different roles (no dark `surfaceBorder`,
    `fieldBorder` or `textSummary`; no light `fieldText`).
69. Task 2a's review: role names are free text (the ROLE pattern) and reach identifiers, comments and the unset list,
    and no guard scans for Help or crisis names (R9); the "after" grammar still lets a clause in words with no digit
    or comma through; `used` is still passed through `read_type` and `tokens_dart`, unused.
70. Tasks 8 to 10's review: `decodeNight` accepts, harmlessly, `"version": 1.0`, an offset timestamp, duplicate keys,
    an empty name or dream and lone surrogates; Product decides whether an empty name or dream is valid. Whether
    device-to-device migration honours the backup exclusion is to be confirmed once on a phone.
71. The re-review of Tasks 9a and 10a (D54): the folder is not fsynced after a delete or a rename (a deleted night
    could in theory reappear after a power loss; the fix is F_FULLFSYNC on the folder); a locked phone gives the same
    code (`journal-io`) as a broken one (a `journal-locked` code via `isProtectedDataAvailable` is the fix); the sweep
    in `open()` deletes by name, so an odd `.tmp-` name would make `open()`, and `deleteAll` through it, fail; if the
    first delete in `delete(id)` throws, the temporary file's delete is skipped; the Swift `deleteAll` answers
    `journal-io` if the folder is missing; one channel call that never answers would block the queue; a read that
    throws on a directory named `night-<hex>.json` takes down `nights()`; the Mac test folder's `list` returns files
    only, the phone's returns directories too.
72. Task 11's review (the cover): VoiceOver probably loses its place at every `inactive` (ASSUMED; for the owner's
    look on a phone); the microphone permission alert, a Face ID sheet and Control Centre turn the screen plain while
    they show; the keyboard is a separate window and is not covered (the owner's check showed no suggestion bar in the
    card); a page-level `Theme` override would not be seen by the cover; the app's default Scaffold background is not
    yet the page token.
73. Task 12's review: no Mac test runs the Swift; the text test can be fooled (the method inside a block comment, an
    `#if false`, another class, or a second method bound by `@objc` under another name; later, reject `/*` in the
    file and assert the method sits inside `class AppDelegate`); a dreamer who relies on a third-party accessibility
    keyboard cannot use it in the app (founder-ruled); `dart format` would reformat `main_dev.dart` and
    `keyboards_test.dart`.
74. CLOSED in journal-core (D55, the owner's `3c8af83`): `tool/check_all.sh`'s `fvm flutter --version --machine` cannot run in Claude Code's sandbox (Flutter writes its
    telemetry session file in `~/.dart-tool`, outside the writable paths), so the script reports `running none` and
    `FAILED: flutter-version`; Claude Code runs the guards, mutations, analyzer, tests and server checks one by one,
    and the owner runs `tool/check_all.sh` whole. Flutter may now write `~/.dart-tool`, and the app's analyzer and
    tests run in the sandbox again.

Banked in journal-screens:

75. `JournalStore.newQueueForTests()`: the store's one queue (D54) is static, and a widget test's fake-async zone
    strands it for the next test; each widget test starts a new queue inside its own zone. App code never calls it.
76. MP·39, the menu's spoken name, names naming, which is not built (D58 Q1): as written, Dev only, until naming.
77. The stand-ins (`stand_ins.dart`) and these choices await the founder's look in Cohort 0 (P13): Material's
    "hotel" icon for Save's sleeping person and the dark field's absent border drawn as a transparent one. (The
    summary's type role, the back control, the menu's form and the fade's curve were ruled by head's message 20 and
    built in `journal-design`.)
78. A named night's row is built (D57 Q6) but nothing in the app can name a night yet (P7).
79. Word Animation, the setting, is not built (P8): the default is off, so no line appears word by word (D106 2); only
    the fade follows Reduce Motion.
80. The month names come from `intl`'s CLDR data, assumed to match iOS's own for English and Swedish (D56).

Banked by D68 (the reviewers' notes in journal-screens; the detail is in
`.scratch/for-build-chat/journal-screens-implementation.md`):

81. Task 2's review: the pending lines' Dev-only rule is a run-time flavour test, so their words are built into the
    tester and founder binaries though never shown (the checklist line in "Before Cohort 1" covers it); a
    fingerprint with an extra blank line passes G1 (`$` before a final newline; `fullmatch` would close it); the
    generator's control-character test lets C1 controls and format characters through; the fingerprint proves the
    CSV and its fingerprint changed together, not who wrote them; guard mutation row 84 is caught by
    `dart-name-clash`; the `place` column is not checked.
82. Task 5a's re-review: in a zone whose clock moves back more than two hours (Antarctica/Casey), `closesAfter` can
    give a `closes` beyond D61's 26 hours, which the `Night` constructor refuses, so a Save there throws (the lean:
    accept, a Swedish cohort); the PhoneZone sweep needs a zone with a clock change to mean anything; the first
    `instantAt` assertion repeats the implementation's expression; the U+FEFF case catches nothing (Dart trims it);
    `update` skips an unreadable file without logging `journalFileSkipped`.
83. Task 9's review, banked by D62: the typing screen's save ignores `addDream`'s false (the night gone) and an edit
    of a missing index, and pops, so the words vanish silently; unreachable until a Delete journal exists.
84. Task 9a's re-review: `on Object` also catches programming errors, and a lasting failure (a full disk) leaves the
    dreamer on the screen with MP·62 only; `SafeLog.event` runs before `_saving` is reset (cannot throw today);
    the edge swipe is looser than Flutter's own (a reversed swipe still leaves; 60 px or 300 px/s against half the
    screen or about 390 px/s), stays 20 px in landscape and does not follow the finger; its detector adds an
    unlabelled semantics node (`excludeFromSemantics: true` would remove it). Untested: either swipe threshold
    alone, `.abs()` on the velocity, the drag-start reset, `keyboardAppearance` and `stylusHandwritingEnabled`, the
    keyboard comparison on iOS, and a new night made across 21:00 in an empty journal.
85. Task 9b's review: on first use at larger text sizes the field starts below the fold, with nothing hinting at it
    (as ruled, "MP·10 scrolls away"; for the owner's look at the largest size); a brief switch to another app closes
    the typing screen (D63 as written); `liveRegion` on MP·62 and the `paused` case are not pinned by a mutation row.
86. Task 9c's re-review: a failure scrolls to MP·62 below the end of a long text, away from the caret, until the next
    keystroke; at 3.1x with a keyboard of 300 or more, `ensureVisible` targets the padding, so the bottom of MP·62
    can be clipped until the dreamer scrolls.
87. Task 10's review, banked by D64: a night's page re-reads only when the typing screen returns, so a night gone
    another way shows stale dreams until the next tap, which resolves safely.
88. Task 10a's re-review: if the first read fails, the page shows Back and an enabled "⋯" menu only (D64 as written;
    the owner may want the menu off while nothing is shown). Untested: Cancel in the confirmation then using the page
    again (a `_busy` set before the dialog would survive); that the dreams stay after a failed read; that nothing new
    is shown after a failure; the unreachable `if (_busy) return;` in `_delete` and `|| !mounted` after the dialog.
89. Task 12's review, banked by D65: `JournalHome` catches the folder's open failure only; the Swift `JournalFiles`
    channel is built into all three apps (ruled acceptable, D65).
90. Task 12a's re-review, banked by D66: the import walk covers the ordinary forms of import, export and part and
    is a floor: no space after the keyword, a raw string, metadata or a script tag before a directive, a `//` inside
    an address, a different case on macOS's file system, and a `/*` inside a `//` comment each slip past it; a greedy
    condition or block-comment pattern and `main_dev.dart` handing over a null check survive.
91. Task 15a: the record button's label fit (`FittedBox`) is not pinned by a mutation row; with the real MP·11 words
    and the padding the words have 80 by 90 pt, and the circle or the padding is the lever if the founder wants them
    larger.

Banked in recording:

92. The `record` plugin's native code is in all three apps, unused outside SoulDreams Dev (D71 Q16, as D65). Its
    stream is resampled to the asked rate (`AVAudioConverter`, read in `record_ios` 2.1.1, D78), so the app's 16 kHz
    to Soniox is right whatever the hardware rate; the phone check still shows it as words that come out right.
93. At large text the typing screen's two pills shrink their words to stay on one row (as the record button does,
    banked item 91); the founder may prefer them to wrap (P13).
94. Not testable on the Mac, shown at the first deploy: `parameters.ts` (the SDK call, `WithDecryption`), the
    handler's wiring to it and to Soniox, the role's `kms:Decrypt` condition, and the runtime's own SDK resolving
    `@aws-sdk/client-ssm`.
95. Soniox's budget reached (402), the key's session ending (403 at 1800 s) and every other break show nothing new
    and log a code (D71); Product's places for them are asked (D71 Q4).
96. A test that makes real requests on loopback must sit in a file with no widget test: Flutter's test binding
    answers every HTTP request with 400 once a widget test has run in the file. Awaiting a stream subscription's
    `cancel()` never resumes under the widget tests' fake clock, so recording does not await it.
97. Lambda Web Functions (AWS, 2026-10-12) are not offered in eu-north-1 [READ, AWS News Blog]; whether response
    streaming is offered there is checked before the readings.
98. The journal-screens final review's item 3 stays open: a row tapped while the record button's read is in flight
    opens that night, then the typing screen over it.

99. The server's front door and Parameter Store wiring, reviewers' notes (none fixed): a stored beta key with a
    trailing newline or space makes every request 401, like a wrong key (door.ts); the SSM client has no request
    timeout and default retries (a stalled Parameter Store is cut by the 10-second Lambda timeout, as the URL
    service's 502 with no `parameterFailed` logged); two `GetParameter` calls per request (a cache must not keep a
    failure); only HTTP 201 counts as Soniox's success (shown at the first deploy, with item 94); an error reply's
    body is never read; the order of the two reads, the timeout's length and the dist test's import scan
    (`from "..."` only) are not pinned by tests; the 200 carries no `cache-control: no-store`; `kms:Decrypt` could
    also require the `PARAMETER_ARN` encryption context.
100. Recording's core, reviewers' notes (the call or Siri and the music: CLOSED by D79 b, c in Task 16): nothing notices a dead connection (no ping, no watchdog); the microphone's
     stream has no error or done handler, and the plugin's audio session is never deactivated, so a phone call or
     Siri pauses the engine without ending the session (the level line goes flat) and music stopped by a recording
     does not resume (candidates: `onStateChanged` and `setAudioSessionActive(false)`); a `stop()` before `start()`
     logs `recordingEnded` though nothing started; a reply with no `tokens` and no error ends the recording as
     `Refused(-1)`; a connect that times out leaves its socket behind; one loopback test sleeps 200 ms. An old
     session whose `microphone.start()` outlasts a whole second key fetch, connect and start could stop a newer
     session's microphone (the microphone object is shared). A Save that waits while the microphone is still
     starting is not cut short by leaving the app (a few seconds at most).
101. The typing screen: at 2x and 3.1x text, recording a long dream, MP·62 is hidden until recording ends (its live
     region still announces it); typed words land before the heard words (`x AB`): to watch at the phone check
     (Task 16); the microphone is a Material suffix icon, centred in a tall field (check against D70's drawing).
102. SUPERSEDED by D87 and D90 (no editing while recording; the code it described is gone). The heard text, banked by D77 (D17, strictly): one multi-character insertion (a paste or QuickType) exactly at
     the piece's start that goes on as the piece's own text puts words in the wrong order (`P the` + ` the cat`
     gives `P cat the`); two edits between replies, one before and one after the piece, can remove a copy of the
     piece's text at the old offset; deleting a selection across the piece's start leaves the rest of the stale
     piece. A fix for the first would anchor the diff at the caret.
103. The `record` plugin's two `print(` calls (a format-adjusted message and an interruption-resume error's text)
     carry no dreamer's words (D78); its native code is linked into all three apps. `no_storage_test.dart` lists
     `lib/recording/` without recursing and matches `start (` spelled with a space; `journal_home_test.dart`'s wiring
     test reads the source text only; the microphone's comment "the built-in microphone only" is stronger than an
     empty `categoryOptions` (a wired headset's microphone would still be used).
104. Task 16a (the owner's answers after it): the owner's crash on 2026-11-17 was iOS refusing a new debug-JIT code page once
     the debugger had detached (code 50, an instruction fetch 144 bytes into a fresh executable region; 31 frames),
     not the app's code; `86f519c` pins backspacing over heard words while finals arrive. Phone checks run in a
     profile build of Dev, or attached to `flutter run`.
105. Follow the end (D82: D17 governs it strictly, as D77 does the heard text): a jump skipped during a drag is never
     made up, so if the last reply after Stop lands during a drag, the last words stay below the view until the
     dreamer scrolls; an app `animateTo` ending at the bottom during a dreamer's drag switches following on; an
     `updateEditingValue` the iOS keyboard sends by itself with the caret mid-text would pause following (watch on
     the phone).
106. Interruptions (D83, D84): an audio engine that stops by itself (AirPods changing the route) sends no state
     event, so the old symptom remains there (a known limit); no page test for Save or Back freezing the clock (the
     session test covers its path), none pinning that a stop while starting never starts the clock (older logic),
     and leaving the app never says a stop began (the session ends at once).
107. Dictation and edits (D87 to D91): a selection tapped while recording comes back as a caret at its extent (D89,
     note 3); iOS undo while recording replays the shown value from the undo history (D89, note 5; the owner's phone
     check showed nothing harmful); the "paste" and "cut" tests send whole keyboard values, not the toolbar's paths
     (the put-back covers any controller change); the element walk to `EditableTextState` on each reply could be a
     `GlobalKey`.
108. The instant start (D88, the review of 16h): a stop whose five seconds run out before the stream opens drops the
     held audio with only `recordingEnded` (no code saying why); a stop during the permission alert followed by a
     refusal logs that code after the end; one key is fetched from our server each time the typing screen opens, even
     if the dreamer only types; "refreshed as needed" is read as a stale advance key replaced at the tap, with no
     background refresh (the held audio covers the fetch); A73, A83 and A142 dropped as constructed microtask races
     (D17), their checks kept; pre-existing: a send on a socket the server has closed could throw.
109. The final review of `recording`: the interruptions subscription has no `onError` (the shape of item 100; a
     plugin error would be an uncaught async error with native text, no dreamer's words); a `finished` reply with no
     stop pending would leave the session open with the microphone on (Soniox sends it only after the end frame:
     D17); the five-second budget starts after the microphone's stop and the audio's release (both fast).
110. Offline recording (the plan's decisions under D91): a crash during a recording loses that recording's audio,
     swept at the next open, as it loses unsaved typing; a keep that fails (a full phone) logs `audioKeepFailed`:
     with a stream the recording goes on as D71 has it, with none it stops as a broken stream does and the notice
     goes (D96 Q1); AI·6 has no shimmer; a retry does not keep the screen awake, so the dreamer's lock pauses it (its
     progress kept); a recording's audio is retried with no cap on attempts until its words come or its night is
     deleted, a failed retry going to the back of the queue so the others have their turn (D96 Q4); the Swift
     channel's new methods and the path monitor are proved by the owner's build and phone checks only.
111. The reviews of `offline-recording`, banked (none changes what the dreamer sees):
     - Test gaps. Task 2: the version-1 inputs are made by the new encoder with `version` set to 1, not frozen bytes
       (the owner's rehearsal on the phone, with files the old app wrote, covers it). Task 4: no test deletes a
       damaged night that names audio; the open's sweep has no leftover `.tmp-audio-` file; the Swift checks are
       text matches, which cannot see a wrong order inside `append` or `copyTail`. Task 6: no widget test for Back,
       the edge swipe, or leaving during a Save's wait with a recording waiting; none for nothing typed into an
       existing night; the failed Save with a recording does not check that the audio file survives. Task 7: no
       test has `hold()` cut a running retry and keep its progress, nor two typing screens held and one released,
       nor `editDream(was:)` through an open typing screen while a retry moves its dream, nor `JournalHome`'s
       lifecycle calls.
     - A cut reads the rest of the audio into memory at once (`readToEnd`); with the ten-minute cap that is at most
       19.2 MB.
     - After a Soniox budget refusal (402) each recording of the run still opens a stream that is refused; stopping
       the run on 402 is not built.
112. Phone checks 2 and 3 (all words lost at a cut; no progress kept at Home) were the stream sending no endpoint
     detection, which Soniox's documentation names, with a manual `finalize`, as the only trigger of final tokens:
     answered by D99 (`enable_endpoint_detection` on, its three tunings at Soniox's defaults, `<end>` never shown).
     The owner's phone checks 6 to 8 after it are by eye only (D99).
113. Banked from the re-review of the phone-check fixes: `ChannelConnection` makes the bindings itself, but
     `main_dev.dart` could also call `WidgetsFlutterBinding.ensureInitialized()` first, removing a dependency on two
     calls being deferred; `JournalAudio.logCounts` still reads the nights after each retry in a release build
     (nothing is printed); no vanished-night test for leaving the app, nor for an edit with a recording waiting.
     Phone check 6's missing MP·54 is fixed (a stop that waits in vain for the last words says so, with the audio
     kept, and it stays until the next tap).
114. The final review of `offline-recording` (D91): fixed, a retry now stops when the connection goes (it kept pacing
     audio into a dead socket, with AI·6 shown), and the audio of a night whose file stopped reading is no longer
     deleted by a retry's words (only a night truly gone loses it). Banked: an edit finds its moved dream by its
     words and then the nearest equal one, but cannot tell two dreams with identical words apart when a cut put
     words before them (the screen would have to pass the dream's place among its equals); a failed cut leaves its
     `.tmp-audio-` copy until the next open's sweep (up to 19.2 MB; a deletion still removes it); no mutation rows
     for the night page's and the journal page's reload on words, `release()`, `copyTail`, `rename` and `_part`
     (their tests catch each); the D99 re-review's notes (a reply of markers alone leaves the shown
     words as they were; the first word after a pause is assumed to carry its own space).
115. CLOSED: (a) by D100 (MP·54 at once, built in `journal-design`); (b) stays as built (head's message 20).
     Open questions for the owner from the final review (the leans in brackets): (a) a connection that drops during a
     live recording is shown as MP·54 only at Stop, after the five-second wait, since the stream gives no sign
     (the lean: leave it; the phone's own connection state could show it at once, a change to what the dreamer
     sees); (b) D97's "new night" is built as wherever a new Save would go, which is the open night if there is
     one (the lean: keep it, the case is a night vanishing while its page opens).
116. The reviews of `journal-design` (D91; none changes what the dreamer sees beyond the rulings): the tap box of 44 is
     layout, since Flutter's hit-testing is bounded by every ancestor, so the top row is 3 pt taller and `BelowTapBox`
     overlaps what stands below it by the same 3 pt; a touch in that 3 pt strip under the controls' boxes (and the
     strip's overlap with a scrolled list) reaches nothing but the two boxes; the controls' long-press tooltips
     appear about 1.5 pt off where they did, since each wraps the 44 box; the menu's growth origin sits on the pill's
     right edge (it opens at the look's attachment point by `controller.open(position:)`), not at its middle; on a
     very short body (keyboard up with the largest text) the typing page overflows 3 pt sooner than before.

Banked in onboarding (the plan's decisions; none changes what the dreamer sees beyond D103):

117. The consent is not asked again when the disclosure changes (the W27 rewrites before Cohort 1): the plan's question
     7. The file's format may change freely until it reaches the founder app (D49 O5).
118. Nothing on screen withdraws the consent or deletes the journal yet: both wait for Settings (P8) and, for the
     withdrawal, a place from Product (the plan's question 3). Their effect is built and tested.
119. The founder's logo (onboarding's first step and the first empty journal) and his drawn signature and smiley
     (the note) are not built: no file is filed (the handover §11). The note's signature is MP·5's words.
120. MP·6's seven labels are parted at "; ", a separator the handover §4 does not name; MP·2's Swedish has no
     paragraph break, so in Swedish it shows whole with no wordmark; MP·4's Swedish is shorter than its English (the
     plan's question 9). English only is shown (D57 Q12).
121. The Opus review of Tasks 1 to 4 (D91). Fixed in their own commits: a second "I agree" landing before onboarding
     left the tree opened the journal twice and left a retry engine nobody stopped (`_agreeing` stays set once
     agreed, and `_onboard` resets it; rows A303 and A304); `main_dev.dart`'s header. Banked (constructed sequences or
     unreachable today): `JournalHome` removed while onboarding shows leaves the app held light (it is the permanent
     home); the consent's reader also accepts `"version":1.0`, another key order or whitespace (only our own writer
     makes the file); `consentGone` ticks only when a withdrawal or delete-all finishes, so a delete-all that throws
     partway can leave the journal running until the next opening (no control calls it yet); a Save in flight while
     the consent goes could pop the first route or write its night back into the deleted folder (neither reachable
     before Settings); the onboarding test "I agree is told once" taps once, the guard being `JournalHome`'s (A297,
     A303). The re-review of the fix found no defect; its notes: the consent going while a keep is in flight would reset
     the guard (nothing a dreamer can do reaches it), and the second-tap test checks the streams two pumps after the
     tap (A303 is caught as written). The full mutation run (D95) found three older rows (A24an, A39, A66) naming the
     dev-only test by its old name, which Task 4 renamed; they follow it (D67), and A305 pins the tester build's walk
     reaching no `lib/onboarding/`.
123. The review of D106 (D91; none changes what the dreamer sees beyond D106). Fixed: the guard's `missing` covers
     every part shown, MP·57 included (A318); a room under two margins high no longer trips the layout (A319); the
     tall-box test checks it is taller than its room. Banked: the pre-Cohort-1 guard repeats, today, the older
     assertion that neither entry point reaches `lib/onboarding/` (it matters when a later ruling lets them); if every
     part of a page lacked a line, that step would show an empty box with only Next (Dev only; the guard blocks the
     other builds).
122. CLOSED by D105 (the loading page stays as built): at night the page shown while the folder opens and the consent is read (a blank `Scaffold`)
     is in Night/Day's dark theme, so a dreamer sees a dark blank, then the light onboarding. Whether it should be
     held light, as onboarding is, changes what is seen, so it is asked and not built.

Banked in founder-export (none changes what the dreamer sees beyond D107 and D108):

124. The phone's side of the export is proven from its source (`test/founder/native_test.dart`, which reads
     `AppDelegate.swift` and the xcconfigs) and by the owner's checks: `flutter test` runs no Swift. Both forms of
     `AppDelegate.swift` were type-checked with the iOS SDK while the plan was proven.
125. A share the app never sees close (the app ended while the share shows) leaves its file in `tmp/Export` until the
     next export or the next launch, which empty the folder, or until iOS clears `tmp`.
126. The menu item ignores a tap while a delete runs (D64), unreachable: the menu does not open then; no test.
127. AirDrop cannot be limited to the founder's Mac, nor the share to AirDrop: the other targets stay in the share and
     receive nothing (D108). That each one opens empty, Apple's own included, is the owner's check (Task 9).
128. The reviews of the export (Opus, D91; Tasks 4, 5 and 6): no defect. Fixed as test gaps, with rows A344 to A354:
     `native_test.dart` now also refuses an `#else` branch, any other Swift or header file under `ios/Runner` that
     names the export, any Runner configuration in `project.pbxproj` that sets or drops the condition, and pins the
     method and its two keys, the file name against Swift's own pattern, the share's end (`sharing = false`,
     `result(nil)`) and the error's code-only answer; `exportFailed`'s comment now lists its causes.
129. Banked, a constructed sequence (D17): if `present` does nothing (the presenting controller is being dismissed),
     the completion never runs, so the Dart call waits and `sharing` stays on: every later export is refused as busy
     until the app restarts, and the file stays in `tmp/Export` until then. A fix (check the presenter's window and
     `isBeingDismissed`, or give `present` a completion) is Swift that no test on the Mac runs.
130. Banked, platform behaviour not testable here: iOS can call `completionWithItemsHandler` when a share extension
     the person picked is cancelled, while the sheet stays open; the file is then swept and AirDrop, chosen next,
     is handed a deleted file and sends nothing. Privacy holds. The owner's Task 9 adds a look (step 3's extra).
131. Banked: Swift's `valid` pattern ends in `$`, which in ICU also matches before a final newline (`\z` would not);
     harmless, as the name is made from digits by `exportFileName`.
132. Banked: the label's test cannot tell English from Swedish under `flutter test` (`appFlavor` is null, so both
     give the handle); `appLanguage` is a constant English. Row A342 is caught by the journal assertion in
     `dev_only_test.dart` as well as by the founder one, as every founder file reaches `lib/journal/`; the founder
     assertion alone is not isolated by a row.

Banked in c17p-import (D91; none changes what the dreamer sees beyond D109 and the filed lines and values):

133. Every part onboarding shows is filed, so D106 3 ("a part with no line shows nothing") is proved on parts a test
     hands in (`Onboarding`'s `first`, `second`, `full`; `DisclosurePage`'s `shown`; rows A355 to A358). Row A313
     (`missing` emptied) is dropped: an empty `missing` is now the real one. It comes back when a part loses its line.
     `dev_only_test.dart`'s D106 3 test is empty while no part lacks a line; rows A316 and A317 now name the test that
     keeps onboarding out of the tester and founder apps (D103 item 1). The full app run: 386 rows, all caught.
134. The Design System's §5 controls table (C17-P) is prose and not generated. The app's stand-ins agree with it:
     the record button a 120 circle, the back control about 41, the row's chevron, the field capped at 0.7, the
     month divider centred.
135. §6 at C17-P (Word Animation off by default, about one word every 60 ms when on, the theme's fade ease-in-out
     over five seconds) was already built as filed; no value moved.

Banked in redesign-a (D91; none changes what the dreamer sees beyond D110; the plan's Part 4 holds the questions):

136. `opening()` in `row_text.dart` (the first dream with TECH·1's framing trimmed) is no longer shown; it stays,
     tested, for search (a later branch). `Palette.summary` and the record colours are unused; `color.record` stays
     in the tokens as filed.
137. MP·39, the menu's spoken name, still names naming (as banked item 76); its words are Product's.
138. The jump buttons' colours: the section label's green, the tradition label's terracotta, the light theme's dream
     tag's blue (in both themes) and a stand-in brown for Questions, after the founder's screen; the header's height,
     the rows' height and the greeting's places are stand-ins (`stand_ins.dart`), for the founder's look.
139. A night's header does not scroll; on a short phone at large text the dreams have less room (the tests' phone,
     390 by 844, has room at twice the size).
140. From redesign-a's Opus review (D91): three test gaps closed, with rows A394 to A397 (the greeting on returning,
     the header's room for the status bar, the jump's time); no code changed. Banked, none a defect: on returning, the greeting follows the clock only
     when the journal read succeeds (a failed read leaves it until the next minute); no test checks the first-empty
     arrow's direction; the picture's silence test reads the nearest ancestor's label, with A371 biting on its second
     half; the reflowed comment at `parts.dart:80` runs past the line width; a date in h2 cannot wrap at the largest
     text sizes and is clipped at the sides (as before the branch).
141. The preview's placeholder paintings: the date over them was low contrast in places (about 1.2 to 4.0 to 1);
     answered by D113's shade (7.2 to 1 at the lowest, measured). The shade's values (`DateShade`: colour, 0.66,
     reach 22, softness 8) are stand-ins, re-proved with the founder's set by the same pixel test.
142. The status bar: D113 (light text over a night's header, both themes), then D114 (everywhere else it follows the
     app's own theme, not the phone's setting, which differs after 21:00 on a phone in light mode). A held-light page
     (onboarding) at night has dark text. Answered; nothing open.
143. From the Opus reviews of D112 and D113 (D91): fixed, with rows A427 to A429, the light text staying on after
     Back and the header's shade being a band across the page. Banked, none a defect: the sky mark has its own
     minute timer, so for up to a minute around 08:00 and 21:00 it and the theme can differ; on returning, the mark
     and the greeting follow the clock only when the journal read succeeds; the night's picture now clips what
     stands over it, so a header date too wide at extreme text sizes is cut off rather than painting over the list;
     the 22:00 (dark theme) half of the status-bar test would also pass with no outer region (the noon half covers
     it).
144. Shown dates now have a two-digit year (D112). MP·27 and `main-path.md` (Every Screen) say `dd/mm/yyyy`, and the
     C17-P copies stay as filed: for Product's next filing, with Part 4 item 12's list. The export is unchanged.
     (C18-P files MP·27 as dd/mm/yy; `main-path.md` waits for Product's next pass.)

Banked in redesign-b (D91; none changes what the dreamer sees beyond D116 to D119 and the filed lines and values):

145. For Product's next filing, through the head: names no longer searched (D116 item 1, against `main-path.md`'s
     "night names included"); "1 match" shown against C134-I item 6's "by itself, with no line" (D117 Q3); the
     microphone's spoken name still MP·11, now "New Dream" (D119 item 3); a night greeting after midnight keeps the
     evening's line (the day counted under D91). For Interpretation, through the head: the matcher's rule, the typed
     characters at the start of a word, against C140-I item 6's plain forms (D117 Q4).
146. Text and query are not normalised (NFC would need a package): a letter typed composed does not match the same
     letter stored as a letter and a mark. Keyboards and Soniox give composed letters.
147. Dart folds each character to one (a capital I with a dot to a plain i); a folding that changed a character's
     length would still map back to whole characters. Greek's final sigma folds as Dart folds it.
148. Since C18-P no type role names Nunito or Habibi; both stay declared until a ruling removes them. The dreamer's
     words quoted in a reflection take "Inter Display Italic" (§1), which the app does not have (no Inter Italic
     file): for the readings' branch.
149. `opening()` (`row_text.dart`) stays unused: D116 item 3's context replaced it for search (banked item 136).
150. For Product's next filing, through the head (D119 item 3, the owner's task of 2026-11-21): a place in the register
     for the microphone's own spoken name. The typing screen's microphone is heard as MP·11 (`typing_page.dart`),
     which is now New Dream's word, so a screen reader says "New Dream" for the microphone. It stays MP·11 until
     Product files a place for it; nothing is built for it before then (as banked item 145).
151. The search review's notes still open (D120): the context line's three words before the match are not shortened,
     so at the largest text the match may fall past the ellipsis (waits for the owner's by-eye item 16, D120 item 2);
     the field keeps focus when a night opens and closes, so the keyboard may return over the results (to look for
     in item 14; unconfirmed). A fold-length test cannot be written while Dart folds every character to one
     (item 147). `recording_test.dart`, "a stream not open in time: the stop ends, holding nothing", failed once in
     a full run under load and passed on every rerun, alone and with the whole suite: a timing flake, not looked into.

Banked in redesign-c (D91; none changes what the dreamer sees beyond D110, D121 and D122):

152. For Product, through the head (D122): the ten questions in `.scratch/for-build-chat/redesign-c-product-questions.md`,
     each built as leaned: (a) refused pauses voice too; "recording paused" shows no line; the consent page's layout
     and Next; the language's name (`[owed·language]`); Manual's "Day" and "Night"; Night images and Life Context
     after their consent was refused; what Personal and Random show; the consent record; "Give consent" behind
     MP·68. Also: `main-path.md`, the handover and X2 still describe one consent (C159-I item 5 governs, C18-P).
153. `JournalPage.didUpdateWidget` moves the list's listener to a new recording's retries when consent (a) is given
     again; no row proves it (a retry finishing after the consent is given again is a constructed sequence, D17).
154. The consent record keeps the UTC day, not the instant (decided under D91); Interpretation may want the
     consent text's version as well (item 152).
155. Fixed under D91 after the three Opus reviews (rows A571 to A580): a Manual mode kept shows at once when the
     journal opens, not after a five-second fade (D57 Q15); the Settings toggle heads for the other theme from where
     it is going, so a second tap within the fade undoes the first; the Settings page's header no longer names Help
     (R9); the gating tests now count key fetches and prove the waiting audio survives a withdrawal; the Night images
     refusal proves nothing is kept; the dialogs' Cancel-first order and destructive action; a midnight flake in
     the consent day test.
156. D124's withdrawing is replaced by D128 (there is no withdrawing): its code is gone (`SettingsController`'s
     `_withdraw`, `stopSending`, `withdrawalNotKept`, `Retries.idle`, the MP·62 line in Settings, rows A585 to A600);
     what stays is the retries' halt checks, before the key and after each frame is read (rows A581, A582, A584),
     and the item (c) below, still banked: consents that did not read, answered again, ignore a settings file that
     did (`_agree` uses the defaults).
157. The Settings page's notes: every value pill is one width (D125 item 4), its words shrinking inside it at large
     text, but the heights follow the words there (a short value stays large, a long one shrinks to the width), as
     the pill was before D127, which D128 item 6 put back; and where a row's name wraps to two lines the pill is
     centred, so its gaps above and below exceed the right one (D128 item 6 holds for one-line rows); in an Automatic fade the toggle still reads the theme on screen; a
     failed deletion shows nothing and may leave some files; choices map to their enum by index, so a later
     register import that changes MP·85's count would throw rather than show a handle (R1); the gear has no guard
     against two taps, or against New Dream still opening.
158. The storage task's notes: `version` 1.0 and 2.0 read as 1 and 2 (the `assert(images != NightImages.off)` went
     with D125 item 8); the day pattern accepts impossible dates (nothing finer than a day passes); the keep
     tests compare file names after the store's open, which sweeps temporary files, and the cut ones start from an
     empty folder; the test "I agree keeps the consent, then the journal and its retries" kept its old name (rows
     A296, A507 and A508 key on it); `JournalHome` counts any readable consents file as agreed, a withdrawn (a)
     included (D121 item 5).
159. D125 item 8, for the owner (decided under D91, test-first, rows A615 to A634; the review found that a yes to (c) with no
     settings file was lost, now kept as Personal, and that the full page could be opened again after Next, now inert): (a) Night images is Off by
     default now, since no consent stands behind it and it was Off while (c) was not given; a journal from before
     keeps its painting only where (c) was given, and a "no" to (c) makes it Off, the settings kept again as version 2
     in the same read so the answer is not lost when the consents are next kept as version 3; if that keep fails the
     old file is read again at the next opening, and a consents keep in between would drop the "no" (Off, the safe
     way) but could also drop a "yes" (the painting returns to Off); (b) storage changes under docs/workflow.md (c):
     `consent.json` version 3 and `settings.json` version 2, each with a test that loads the old format and loses
     nothing; (c) "a storage change ships alone, in a build that changes nothing else" (workflow (c) 3) is the
     owner's to weigh against shipping it with the founder's corrections; (d) MP·70 (the night images consent) and MP·9
     are in the register and shown nowhere now; MP·66's "each choice is separate" opens two consents, not three.
160. D127 item 1 replaced D125 item 2's flow, for the owner: "I don't agree" no longer goes back to the first page
     (C127-I I7 is superseded); it decides, like "I agree", and opens the journal as a private journal. D128 makes
     that recoverable: Settings' Disclosure & privacy page ends with MP·100 until the dreamer has agreed. Tapping
     either onboarding button is final within the session (`_decide`, told once); MP·58 opens the text, and back
     returns to the second page.
161. D125 item 6, confirmed by the owner: the half second applies to every change the dreamer makes (the toggle and
     the Night/Day mode row); only the clock's 21:00 and 08:00 keep the five seconds. D125 item 10: the settings
     button's sliders (`_SlidersLine`) replace the gear, which is in git history (`8674d92`); the founder's eye
     decides, and nothing here could be looked at (R12).
162. D125 item 9 is done (the owner added the pending lines MP·98 "Back" / "Tillbaka" and MP·99 "Turn on" / "Slå på",
     `pending-lines.csv` sha256 `1edd342b…a5e`, committed as given): Life Context's consent page, from Settings, has
     Back on the left (answers no) and Turn on on the right (answers yes), in place of MP·67's pair, same keys, same
     look, neither filled (`TurnOnChoice`; rows A635 to A638). Their words show in SoulDreams Dev only, a handle
     elsewhere. Onboarding's end of the full page keeps MP·67's pair for Life Context, and the readings page
     keeps it, since the ruling names only Life Context's consent page; Product's next filing may take MP·98 and
     MP·99 (then the handles change).
163. D127 notes, for the owner: (a) Life Context is On after "I agree" while nothing is kept yet (D121 item 2), so
     what "On" does waits on Life Context being built; (b) MP·100 is a pending line (the owner wrote it, sha256
     `e57e1e8b…9852`; handle proposed to Product); (c) D127's pill inside (value left, chevron right, the unseen empty
     line) was put back as it was before by D128 item 6: the value and its chevron centred, the pill 44 high.
164. D128, for the owner and Product: (1) item 5, settled: MP·101 first named "Disclosure & privacy" / "Villkor och
     integritet", which is not MP·48's filed name; the owner reworded MP·101 to name MP·48 exactly ("Read disclosure &
     privacy" / "Läs om sekretess och personlig data", then "I agree" / "Jag godkänner"), sha256 `afebb8b9…7cd5`, and
     a test (`lines_test.dart`) keeps both names in it, in both languages;
     (2) item 4: of the filed lines shown, only EM·6 holds the word, in Swedish, "Jag samtycker inte" (English "I
     don't agree" is fine): the owner takes it to Product to reword; MP·67 ("I consent" / "I don't consent"), MP·95 ("Withdraw consent" /
     "Give consent") and MP·96 hold it too and are shown nowhere now (a test, `shown_lines_test.dart`, keeps the
     list at EM·6, MP·109 since C19-P; closed at c19p-import: the founder accepts "Jag samtycker inte"); (3) the popup (MP·101, MP·102) is on the microphone, Start Interpretation (still doing nothing
     once agreed, as before) and Life Context's row, in the typing screen, a night and Settings; the readings'
     "only on Start Interpretation" waits on the readings being built; (4) a journal that has (a) not given from an
     earlier build (a withdrawn or refused one) is "not agreed" now: everything visible, the popup, and MP·100 at the
     end of the disclosure; one with (b) given and (a) not shows Life Context On while its row shows the popup.
165. The parallel mutation runner (D129) has no standing mutation rows: `tool/checks/tests/mutations.py` breaks
     `tool/checks/` only. Its tests were proven by hand mutation (M1 to M14 on the runner, C1 to C6 on the comparison,
     all caught; two first survived and were strengthened), as `app_mutations.py`'s own tests were in journal-core.
166. Notes from the one Opus review of the runner (`a058895`), no defect found, nothing changed (D91): (a) an
     interrupt that reaches only Python (`kill -INT <pid>`, not Ctrl-C in the terminal) may leave a copy in
     `$TMPDIR/app-mutations-*` and a `flutter test` still running; nothing partial is ever printed; (b) up to 8
     `flutter test` runs at once could change a timing-sensitive test, and a flaky test would show as UNBROKEN or caught
     where the serial way shows it differently; the tests that look at real time check lower bounds only (plan Part 1,
     finding 7); (c) the comparison script does not itself prove a copy is put back between rows; the unit test
     `test_each_row_puts_its_copy_back` does (M8).
167. For Product, through the head (`life-context`, D91; plan Part 4): the questions on Life Context's page, built as
     leaned and shown as stand-ins: the quotation marks, the labels' colour, the dark delete icon, the page with nothing
     kept and while Off, the menu's items, leaving a selection, editing without words, MP·86's row, the date's form,
     the order, and the tapped sentence's mark.
168. Life Context notes (`life-context`, D91): what counts as a sentence has no abbreviation list ("Dr." ends one); a
     sentence's date is the day it was said, and the window counts by it; the sweep also runs when the app comes back
     (a day may have passed away from it); the seed's own Life Context gate (`lifeContext:`) is not seen from the
     journal's home, whose opening sweep deletes everything kept while Off (a row for it would survive, so none).
     The review's two minor notes (not fixed, D91): the midnight timer is not rescheduled on return, so after the phone
     has slept it may fire late and old sentences stay in the file until then or the next return (the page never shows
     them); and while `kept.json` does not read, deleting a night leaves that night's sentences in the unreadable file
     until the next capture, Off or Delete journal. The review's one defect, the orphans' sweep at open stopping the
     journal opening when it cannot write, is fixed (`keptDeleteFailed`; row A754).
     The D133 round's two VoiceOver notes (the tick box a node of its own; `DoneControl`'s name spoken twice) were fixed
     in D134 item 4 (one element while selecting; the tooltip alone): still for a VoiceOver look in SoulDreams Dev.
169. For Product, through the head (D134): MP·93 (the confirmation of turning Life Context off) and its button MP·94
     are no longer shown anywhere: Off pauses and asks nothing. Also, while Life Context is Off the page shows MP·104
     above the lists, or alone when nothing is kept, where MP·92 ("What you share about your waking life will appear
     here.") would stand (plan Part 4, question 5).

Banked in image-trial (D91; nothing a dreamer sees changes):

170. For Product, through the head, before any image model ships (licences read 2026-11-22 on each model's page):
     SDXL's licence (CreativeML Open RAIL++-M) requires its use restrictions (Attachment A) as an enforceable
     provision in the agreement with every user; FLUX.1 [schnell] is Apache-2.0 (its page; its LICENSE link gave 404)
     and gated: the download needs a Hugging Face account that shares its contact details; SD 3.5 Medium, skipped
     (D136), would have required registration and "Powered by Stability AI" shown publicly.
171. The trial's price basis: AWS's Price List for eu-north-1 has no hosting or asynchronous-inference entry for any
     g6e size (published 2026-11-22), though the console offers ml.g6e.xlarge (D136). The trial's g6e cost uses the
     Training price, USD 2.7636 per hour, until the owner's bill shows the rate (plan Task 12).

172. The Opus review of image-trial (D138; plan Part 6, "Banked from the review"): the CDK's staging copy of the
     template stays after the teardown; the forecast budget alert is likely silent for lack of history; diffusers
     logs the cut-off words of an over-long prompt, which matters for the production painting under R3.
173. The Opus review of feedback's server route and bucket (D91; notes, no defect): (a) the bucket's removal policy
     is `RETAIN` but its bucket policy has none, so if the stack is ever removed the kept bucket loses its TLS-only
     policy (termination protection is on; the other protections and the 90 days stay); (b) the lifecycle has no
     rule aborting incomplete multipart uploads (our code only puts whole objects); (c) a text of only U+200B or
     U+0000 is not "blank" (`trim` as Dart's does; the app and the server agree), a question for the owner if it
     matters (closed for the app by D156: such a text is blank and not sent; the server still keeps it); (d) a base64 body is decoded before the 65,536 check, which Lambda's own 6 MB limit bounds; (e) a
     body with a repeated `text` key keeps the last (still one field).
174. The Opus reviews of readings-plumbing (D91; notes, no defect left open): (a) the app's 30 seconds is a limit on
     each phase (connect, send, reply, body), not one deadline, so a very slow server could keep the dreamer waiting
     about a minute or more; (b) `interpret` sends the night the page holds, which the page reloads after each typing
     screen and retry; (c) a lost race still logs `readingRead` with its count and returns read; (d) `lens` has no
     upper bound, on the phone or the server (the page falls back to the handle past W13's parts); (e) the server's
     `callModel` does not refuse a Caller's negative or fractional counts, and `PRICES` as whole millionths of a
     dollar per token cannot hold a real cache rate (0.5 or 6.25 millionths): price per million tokens with one
     rounding, when Claude's callers join; (f) a folder holding only the placeholder gives an empty instruction set
     and the reading goes ahead, right for the stand-in, but the Claude caller must refuse it; (g) the server's
     dreams count as blank by `trim` only, and `kept` entries may be empty; (h) a wrong key sent with a valid night
     is not proven unread by a test, and the missing instructions folder is tested at the reader, not through the
     door; (i) `instructions.test.ts` and `dist.test.ts` list the placeholder as the folder's only file, so the
     owner's import of real instruction files changes them with it; (j) an older build skips version 3 nights (it
     does not delete them); (k) the old-format night tests are made from the current encoder, not from fixed files,
     and the store-level version 2 test holds no waiting recording; (l) a lone surrogate in a reading's text comes
     back as U+FFFD, as dreams' do.

Banked in c19p-import (D91; for Product, through the head; nothing a dreamer sees changes beyond D161):

175. For Product (D161): (a) the pending handles: C19-P filed MP·98 and MP·99 over the two the pending lines held,
     so Back and Turn on are now MP·107 and MP·108, and the founder keeps EM·6's "I don't agree" as MP·109; Product
     to file all ten pending lines (MP·100 to MP·109) under handles it confirms; (b) EM·6's retirement and the
     consent page's "Next alone" do not stand in the app: onboarding's foot is "I don't agree" / "I agree" (D127,
     D128; D161 item 2); (c) C19-P's MP·98 is not shown: the microphone stays, a tap before "I agree" shows the
     popup MP·101 (D128; D161 item 3), so MP·66 and MP·68's flags (refusing (a) pauses the voice) describe a screen
     the app does not have; (d) the dark delete icon stays #D0775A, against C19-P item 6's #8F3D24, which is 1.45:1
     and 2.02:1 on the dark surface where an icon needs 3:1 (D161 item 5): a filing to match, or the founder's look
     on his phone; (e) MP·99 is read as one name per language, in the order English, Svenska, and Language shows
     the app's own (English only, D121 item 1); (f) the word "consent" is still on one screen, MP·109's Swedish; the
     founder accepts it ("Jag samtycker inte", banked item 164 closed, the owner's brief, 2026-11-25), so nothing is
     asked of Product here.

Banked in anthropic-api (D91; the plan's Part 7 and the reviews; nothing a dreamer sees changes):

176. (a) The phone refuses a whole answer when the usage bookkeeping is not whole (every call's counts and a whole
     cost), even in builds that keep no usage (head's message 34 as built); ignoring a malformed usage would stop that
     failure from reaching the dreamer, a choice for the head. (b) Plan B1 to B5: the Bedrock adapter's effort fields
     are read on AWS's page when it opens; `SETUPS` and `LETTERS` give two ways to a step's model until the
     orchestration; the known-bad script still sends the preface and file as two blocks; requests are not streamed
     (50 seconds each inside the Lambda's 60); `tool/read_feedback.sh` reads the testers' stack's bucket only (Cohort
     0's bucket by the same command with `--stack-name SoulDreamsCohort0`). (c) The Opus review's notes: with Anthropic
     on, a missing `steps.json` would fail the stand-in steps too (a constructed case); a wrongly typed `splits` answer
     reads as no split; an answer wrapped in a code fence fails safely (none seen in 30 raw answers); the gate test cuts
     each line at its first `//`, even inside a string. (d) The first real run's findings, with the head: step B on
     Haiku 5.5 (N23), and step A on Haiku 5.5, which put splits under recording 1 whose starts are not in it on
     the multi-recording nights and once answered in prose; Sonnet's replace dropped a word of the telling, which the
     phone's judge does not check. (e) The full server mutation run may find older rows gone "not-applied" since this
     branch's changes, as S164 was.

## Before Cohort 1

1. No tester build while `app/assets/words/pending-lines.csv` holds any line (the owner's ruling on Task 2's review,
   note 1; D68).
2. Product gives exact values for Task 14's thirteen questions below (P13).
3. No tester or founder build while any disclosure part shown in onboarding or on the full disclosure page lacks a
   line: none since C17-P (D106 3). `Onboarding.missing` lists them (every part shown, MP·57 included), and a test in
   `dev_only_test.dart` fails if either entry point reaches `lib/onboarding/` while it is not empty.
4. No tester or founder build may show an unfilled braced sentence (D119 item 2: a place "to rewrite" is built as
   written, and a sentence still owed in it stays whole in braces, as MP·68 and MP·70 did until C19-P). None is filed since C19-P
   (D122, Q1 (B)). `test/words/shown_lines_test.dart` fails if any file that
   `main.dart` or `main_founder.dart` reaches (following imports, as `dev_only_test.dart` does) names a place whose
   line, in either language, holds a `{` or `}` that is not one of the four slots (`{n}`, `{pointed image}`,
   `{tradition}`, `{read image}`). Onboarding reaches neither app until a later ruling (D103 item 1).

Task 14's questions for Product (D68), from the founder's screenshots; none built, each more than a number
(questions 2, 7 and 8 were answered by D70 and built in `recording`, TO TRY; questions 1, 3, 4, 5, 7, 9 to 13 by head's
message 20 and built in `journal-design`, except the night's page's field in 10, which comes with the readings
(D101); 6 waits for P8):

1. The summary's type role: the screenshots show `TypeRoles.button` (Inter 14); switching needs the row's minimum
   height changed.
2. The typing field: a single-line pill with a microphone in the screenshots, against D63's five-line minimum.
3. The record button's shape: a 120 pt circle (built in Task 15a); words inside it in some screenshots, none in
   others.
4. A chevron at each row's trailing edge (ours have none).
5. The month divider: centred, sometimes with the year, and a shorter two-digit-year date in one row (ours are
   left-aligned).
6. The journal's top bar: a settings button, and a search field in the list screens (not built, P8; the screenshots'
   other pill is not built, R9).
7. Fonts: the empty journal's line and the typing instruction look like Inter, centred (ours `voiceApp`).
8. The typing screen's layout: two pill buttons at the bottom, left and right, the instruction centred (ours: one
   Save on the right with an icon, a full-width field).
9. The back control: a thin chevron in a round bordered button of about 41 pt (ours: Material's arrow, no circle).
10. A night's page: the title centred, the menu a bordered pill, a floating field with a microphone and two buttons
    at the bottom (ours: left-aligned, Material's menu button, one centred Add button).
11. The bubbles' placement: nearly full width in the screenshot, against the Design System's `space.bubble.dreamer`;
    nothing changed.
12. One `gap` stand-in, three measured values (about 30, 20 and 12); separate stand-ins would need new names.
13. The fade curve and the menu's style beyond its button cannot be measured from stills.

## Pending lines, to file before Cohort 1

Lines given and approved, shown in SoulDreams Dev only until Product registers them (D58 Q11):

- MP·107 "Back" / "Tillbaka" and MP·108 "Turn on" / "Slå på", on Life Context's consent page in Settings (the
  founder, 2026-11-22, D125 item 9; the owner wrote them in `pending-lines.csv`; handles proposed to Product, banked
  item 162; first MP·98 and MP·99, renumbered when C19-P filed those handles, D161 item 1); MP·109 "I don't
  agree" / "Jag samtycker inte", onboarding's decline, EM·6's last filed words (D161 item 2; banked item 175); MP·100 "I agree" / "Jag godkänner", on onboarding's second page and at the end of Settings' Disclosure & privacy page (D127 item 1; D128 item 3; banked item 163); MP·101 (the popup's words) and MP·102 "OK" / "OK" (D128 item 3; banked item 164); MP·103 "Done" / "Klar" (the tick that ends selecting on Life Context's page) and MP·104 (the line shown there while Life Context is Off) (the founder, D133; handles proposed to Product). MP·105 (Feedback, a send that failed) and MP·106 (Feedback, a send that worked), added to `pending-lines.csv` by the owner (D153; D152 item 4; plan `docs/plans/feedback.md`, Part 4; handles proposed to Product). MP·60 to MP·65 were filed at C17-P, word for word as pending (checked in `c17p-import`).

## Rulings during branch 2

- D21: answers Q1 to Q7 before Task 0: Flutter may write `~/.config/flutter` (`flutter config` and analytics denied); only the owner runs `check_all.sh` in this branch; CLAUDE.md's G5 line names Apple's loggers; a debug `--no-codesign` build per flavour; RunnerTests kept; founder scheme Run is `Release-founder`; the template's orientations kept.
- D22: Task 0's P5 skipped on the unpinned `stable` SDK; run on the pinned 3.47.9 in Task 2 instead.
- D23: the sandbox allows local port binding, so `flutter test` runs; the outbound allowlist is unchanged.
- D24: Task 2 step 5 runs without the `':!app/.fvm'` exclusion; the duplicate `.fvm/` and missing final newline in `app/.gitignore` come from `fvm use`, not the plan.
- D25: Task 5's ignore check runs without `-q`; a plan command that fails only on a tool's syntax may be replaced by the smallest equivalent command, recorded, and the build stops if any file's text or expected result would change.
- D26: Task 5 reviewer's finding 1 (the debug banner is untested) is banked (item 21).
- D27: the founder app is built and installed only by the CLI command (`docs/workflow.md` §i); Task 7a adds the entry-point test.
- D27a: the entry-point test also requires the check to be the first statement of `main`.
- D28: Task 9's `xcodebuild -list` runs on `-project Runner.xcodeproj`, generated package schemes allowed; the compile checks use `-t` per flavour; `CFBundleName` banked for branch 3 (item 29).
- D29: banked item 20's sentence approved; the implementation report's D17 items reach Status.md as one-line banked items in the final review's docs pass.
- D30: /simplify skipped for the scaffolding branches; the CLAUDE.md Commands line stays as it is.

## Rulings during branch 3

- D31: the brief that opened the branch: the owner runs the import with each file's expected sha256; refusals on a dirty or unsynced documents repository; lines only for "written", "written, in its parts" and "composed (stand-in written)"; an unknown status stops the generator; both languages; MP·55 and EM·3 to iOS.
- D32: answers Q1 to Q21 before Task 0 (the plan's Part 1 table): import first; the wrapper `tool/import.sh`; the status table; the compile-time Dart API; the lists' shape settled at Task 3; the home-screen name not localized; `words.g.xcconfig`; the guards' changes; the settings after a canary proof; the import refuses on `main`.
- D33: D31's text as given; `SOUL_DREAMS_DOCS` set in the owner's paste; Markdown and CSV only; the two test-fixture changes approved; Claude Code may run `check_all.sh` from branch 3 on; Task 3's counts are reported, not a stop (only a new status kind, slot, separator or column stops).
- D34: Task 0's canary is waived (the auto-mode classifier blocks the probe; the write-block mechanism was proven in branches 1 and 2); the owner read `.claude/settings.json` instead: all 8 Part 2 entries present.
- D35: Task 1's review: notes 1, 2, 3, 8 and 9 fixed as Task 1a; 4 to 7 banked (item 36). The gate runs on the staged state. The Task 2a rows.
- D36: Task 3's three structural findings: the register's real handle forms with `dart-name-clash`; `written, in its parts` may be empty and gets no constant; the lists read per language under the five `TECH·n` sections, stopping with `lists-shape`. Task 4 written test-first from the ruling, not replayed from the plan; Task 5 amended to match.
- D37: Task 4's review: note 2 fixed as Task 4a (prose closes a list; a later item stops); the rest banked (item 37).
- D38: Task 4a's note 4: an item-like line that is not a valid item stops with `lists-shape`; fixed as Task 5a.
- D39: Task 6's first run failed only on G7's high-entropy rule in `docs/source/product-change-record.md` (archive file names); fixed as Task 5b: the rule does not apply under `docs/source/`, every key-shape rule still does (banked item 40).
- D40: the final review's notes (item 43): when the generator refuses at the end of an import nothing is rolled back (the importer's header and `docs/workflow.md` say so; G1 refuses any commit that includes the copy until the words are regenerated); the G7 line in `CLAUDE.md` names D39's exemption; the owner adds "ask" for `importer.py`, `import_rows.py` and `wordsgen.py` in `.claude/settings.json` himself; the missing tests added (rows 64 to 68) and the unused `posixpath` import removed. Task 5a's edge cases stay banked (item 38).

## Rulings during branch 4

- D41: the brainstorm that opened the branch: infrastructure as code, tested, nothing deployed; minimal packages; the owner installs them; the model's instructions and the lens files in a later branch.
- D42: answers Q1 to Q16 of the investigation, every lean accepted: the five packages at exact versions; `check_all.sh` pins Node and installs offline; the CDK CLI's three reports off, with a test; the HTTP API kept, its 30-second limit banked (item 44); the module marker; no `exactOptionalPropertyTypes`; arm64, JSON logs, application INFO, system WARN; the scoped log policy; region literal, no account in the repository, the deploy refusal; no beta key or spending stop before the first deploy's branch; the audit findings banked (item 45); the first-deploy checklist; installs denied to Claude Code in the settings; TypeScript 6.0.3; 404 with no body; synth proven in-process only.
- D43: answers the plan's Part 4: every direct `npm ci` denied, `check_all.sh` installs offline; the nine extra deny rules; the server's mutation checks committed as `tool/server_mutations.py`, run by hand; a different lockfile hash is not a stop by itself; `registry.npmjs.org` stays on the allowlist; Task 8 run once. Tasks 6 and 7 reviewed by Opus.
- D44: Task 6's review (approve with notes): notes a, b and c fixed as Task 6a, test-first, rows S14 to S16 (the role's inline policies, the Lambda's own log group, the group's deletion policy); d, e and f banked (items 49 to 51); Task 7's review notes await a ruling.
- D45: Task 8: the CLI's synth shows nine resource types and a `BootstrapVersion` parameter, accepted and banked with an optional test (item 52); the CLI's two notices banked for the head before the first deploy (item 53), `cdk.json` unchanged; Task 8 done.
- D46: Task 7's review notes 1, 2 and 4 and Task 6a's notes a and b banked (items 54 to 58); edits to
  `tool/check_all.sh` and `.githooks/**` ask again (the owner's `62221ed`); note 3: npm's update check off for
  `check_all.sh`'s npm calls, with a test; `/simplify` skipped (D30).

## Rulings during journal-core

- D47: the sandbox reaches no package registry, only `storage.googleapis.com`; `pub get` and `pub add` are the
  owner's (the owner's commit `1b3e93b`).
- D48 (owner, 2026-11-11): the journal brainstorm's five leans accepted: (1) the slice is the core loop (open the app,
  tonight's night, type a dream, kept on the phone, past nights, delete); (2) the journal on the phone only, excluded
  from backup, protected by the phone's file protection, with as little package code as possible; (3) design values
  from Product's design system through the checked import and a generator, never typed; (4) screens exactly to
  main-path.md at C16-P, anything unclear a question to Product, never a guess; (5) English shown, Swedish built. D49
  later split the slice: journal-core builds the foundations, journal-screens the pages.
- D49: the investigation's rulings. This branch builds only what needs no Product answer: the design values
  generator with G1, and the fonts (G0, G2); the store (one JSON file per night, the folder out of backups, complete
  file protection, a version field, a Swift channel, no package); the deletion tests, and the unreadable file
  skipped and never touched. The screens, the night rules and typing wait for P1 to P14, sent through the head. O1
  to O10 accepted; O10's two Apple facts read by the Build chat. The lists becoming English only banked (item 59).
  The plan's Part 4 answered (owner, 2026-11-11): the fixture committed with the plan's amendment; the other leans
  accepted.
- D50 (the head's messages 16 and 17; owner, 2026-11-11), app-wide and independent of any screen: (1) third-party
  keyboards refused (founder-ruled), through `application(_:shouldAllowExtensionPointIdentifier:)`, Apple's
  documented way [Build chat READ, developer.apple.com, `UIApplication.ExtensionPointIdentifier.keyboard`]; (2) P11:
  when the app leaves the foreground, the plain page colour covers the screen, no logo, no words; on at `inactive`,
  off at `resumed`. Product's other answers are for journal-screens.
- D51: Part 4's Q12 to Q15 accepted: the cover follows the theme and covers at `inactive` (Control Centre,
  notifications, Face ID and calls included); the keyboard check exists only in Dev builds made with
  `KEYBOARD_CHECK`; our method answers alone.
- D52: `designgen.py` never copies the Design System's prose into generated code (the "Used for" cell or any other
  descriptive column; a comment carries the role name only; `h6` stays a constant), and an "after" spacing value with
  trailing text it does not fully parse stops with `spacing-form` (Task 2a); the colour notes are read and never
  written out (Task 3a). The tokens' sha256 after Task 3a: `986aec4a…`.
- D53: a standing rule that an analyzer `unnecessary_import` in the plan's verbatim code may be fixed by removing one
  import line. It was asked on a wrong premise (the finding came from a line Claude Code mistyped, not from the
  plan) and was never needed.
- D54: the Tasks 8 to 10 review's findings fixed: a delete takes a cut save's temporary file and a failed save
  removes its own; every store operation through one queue; a native delete-all; a flush before the rename (Tasks
  9a, 10a); the cover's tests strengthened (Task 11a); the other notes banked (items 71 to 73). A Task 13 check for
  the keyboard's suggestion bar was added.
- D55 (owner, 2026-11-12): Flutter may write its session file in `~/.dart-tool` (the owner's `3c8af83`; banked item
  74 closed); `/simplify` skipped for journal-core (the store, cover and keyboard code are pinned by the app
  mutations and the phone checks); the app's mutation runner committed as `tool/app_mutations.py`, run by hand like
  `tool/server_mutations.py` (D43; banked item 60 closed); `CLAUDE.md`'s G0, G1 and G2 lines name the branch's
  additions; the plan gains a Part 6, where the build differs from it.

## Rulings during journal-screens

- D56 (owner, 2026-11-12): the brainstorm's five leans: the scope (the journal list with month dividers, the typing
  screen, a night's page with edit and delete night, the 21:00 rule, Night/Day automatic); pending lines in a small
  file the owner adds; month names through Flutter's own localization package; the screenshots as design reference
  only; Night/Day automatic now.
- D57: the investigation's build questions: Q5, Q6, Q9 (Flutter's framework words are not ours under R1), Q10, Q11,
  Q13 to Q16 and Q18 as leaned; Q12 English only for Cohort 0, Swedish built and tested, one switch later; Q14
  format version 1, the owner removes and reinstalls SoulDreams Dev.
- D58 (Product, through the head): Q1 MP·39 as written, Dev only; Q2 the typing screen's opening fixes a typed
  night's date and 21:00; Q3 an emptied dream disappears, whitespace alone is empty (founder); Q4 editing in the
  typing screen (founder); Q7 the first dream cut to three lines, TECH·1 whole word or phrase, ignoring case; Q8 the
  phone's standard confirmation, Cancel first, Delete destructive (founder); Q11 MP·60 and MP·61 pending; Q17 a word
  every 60 ms. The screenshots: not filed; the owner's reference folder, fingerprinted.
- D59 (owner, 2026-11-12): the plan's Part 4: `CLAUDE.md`'s R1, G0, G1 and G2 lines in the plan's words, approved at
  the prompt; Opus changes the stand-ins' numbers only; `newQueueForTests()` test-only; the other leans; the new
  invented night committed with the plan's amendment.
- D60: `tool/checks/`, `tool/check_all.sh`, `.githooks/` and the words folders stay write-protected for Claude Code;
  the owner applies those patches, and his applying them is the approval for `wordsgen.py`, `importer.py` and
  `import_rows.py`.
- D61 (Task 5's review): a read and its write are one turn of the store's queue (`JournalStore.update`); U+200B,
  U+200C, U+200D, U+2060 and U+FEFF count as whitespace; a night open longer than 26 hours is damaged (Tasks 5a, 5b).
- D62 (Task 9's review): a failed save keeps the screen and the words, with a code; the iPhone edge swipe saves;
  the tests widened (Task 9a); the field's layout and the leaving question to Product; the silent drops banked.
- D63 (head's message 19, Product message 18, founder-ruled): no automatic focus, the page scrolls, the field keeps a
  usable height; a failed save shows MP·62; leaving the app saves (Tasks 9b, 9c).
- D64 (A on Task 10's review): a night's page survives a failed delete or read with a code, ignores taps while a
  delete runs, and its dreams are buttons (Task 10a); the stale page banked.
- D65 (A on Task 12's review): the Swift channel in all three apps is acceptable; the import walk reads every form of
  directive (Task 12a); the open-failure catch banked. Standing: a plan hunk that no longer applies is a stop and a
  question.
- D66 (B on Task 12a's review): the walk's constructed-input holes banked (item 90), its comments say what it covers;
  Task 13 applied without its typing test hunk, already in from Task 9a.
- D67 (A): Task 13's rows A29 and A38 follow the code D61 and D64 rewrote. Standing for the branch: a stale count in
  the plan's text is replaced by the re-measured one and recorded, not a stop.
- D68 (owner, 2026-11-13): Status.md and the plan's Part 6 carry what Task 16 held back; `/simplify` skipped (the app
  code is pinned by 84 mutation rows; revisit at the next feature branch); the final review fixes real defects only,
  test-first, in their own commits.

## Rulings during recording

- D69 (owner, 2026-11-13), as D71 corrects it: the scope (recording on the typing screen, Dev only: EM·3, live text,
  Save keeps it as a dream; the audio never stored on our server, and on the phone kept only until transcribed, the
  documents governing); the first task fixes the two banked read failures; the spending stop for transcription is
  Soniox's $20 monthly budget; keys in Parameter Store (SecureString); the beta key 48 characters, in
  `~/.soul-dreams` and Parameter Store, compiled into Dev through `--dart-define-from-file`; one microphone package;
  Soniox over `dart:io`'s WebSocket; English only for Cohort 0.
- D70 (head's message 20, Product message 19): the typing screen's items 2 (the pill field with the microphone,
  growing, never focused by itself; TO TRY), 7 (the instruction in the button type, centred) and 8 (Save left, Start
  Interpretation right, as built so far). The other ten items are a later journal design pass.
- D71 (owner, 2026-11-13): the investigation's 21 questions. This slice needs a connection (no connection, key or
  stream: the microphone does not start; a break keeps the words shown; a code, nothing new; MP·15 and MP·54 not
  shown); offline recording is the next slice. Q2 D70's order (Product refiles main-path); Q3 Start Interpretation
  shown, inert; Q4 the four missing places to Product; Q5 MP·11; Q6 at the end, never at the caret; Q7 the level
  line, the timer and the 0.7 cap as stand-ins; Q8 the Authorization header; Q9 `stt-rt-v6` in one constant; Q10 60
  s, single use, 1800 s; Q11 200, 401, 502, 500; Q12 no reserved concurrency now; Q13 (a); Q14 `record` 7.1.2
  exactly; Q15 the built-in microphone only; Q16 accepted; Q17 the server's address committed after the deploy; Q18
  the read failures as leaned; Q19 the structural test; Q20 10 s; Q21 Status.md in the branch.
- D72: the plan's Part 4 questions take their leans.
- D73: Task 7a (an ended session leaves nothing running; a close is never waited for); Soniox's tokens are sub-word
  pieces joined exactly as sent, trimming only a leading space at the very start of an empty field; finals append
  once, non-finals are replaced; a plan hunk that no longer applies stops and asks (D65), stale counts follow D67.
- D74: at the start of a session only, one space joins typed words and the first piece; Task 7b (a stop while the
  microphone starts stops it at once); Task 11's rows follow the code, A55 dropped (cancel reaches `_shut`, which sets
  `_ended` first, so `_cancelled` is never the only thing that stops a late start), rows added for each fix.
- D75: Task 8a (a late start acts only if its session is current; no overflow recording on an iPhone SE at 2x and
  3.1x text with the newest words above Save; typing during a recording drops the stale provisional piece; leaving
  the app while Save waits saves at once; the new test's transcript in `fixtures/invented-nights.json`; the keyboard's
  composing text kept, and the missing `mounted` check).
- D76: Task 8b (the piece's start offset kept, the piece dropped only where it was put). D77: Task 8c (a bounds
  check, the offset carried along an edit before it by `movedTo`, `at` required); after it, a finding that needs a
  constructed sequence of edits is banked, a crash or words lost from an ordinary edit still stops (item 102).
- D78: Task 9's result accepted with `record_ios` and `record_macos` for the plan's `record_darwin` (item 103); Part 4
  question 4 is answered: the plugin resamples to the asked rate, so 16 kHz is what is sent.
- D79 (the founder's, Task 16): (a) while recording, the field follows its end, paused while the dreamer scrolls up;
  (b) an audio interruption stops the recording as Stop does, words kept, one code, the timer stopped; (c) the audio
  session deactivated with notify-others when a recording ends, so music resumes; Soniox's billing recorded
  ("Before the first deploy", item 3).
- D80: following pauses on the dreamer's upward drag or a caret anywhere but the end, resumes at the bottom or with
  the caret at the end; the app's own jumps change nothing; a recording starts with a jump to the end (Task 16b-1).
- D81: a scheduled jump checks again when it runs and never fires during the dreamer's drag (Task 16b-2).
- D82: 16b-2's notes banked (item 105); D17 governs the follow-the-end code strictly.
- D83: the clock stops the moment Stop is tapped or an interruption arrives (Task 16c-1); the AirPods case banked
  (item 106); alarms, FaceTime and other audio takers stopping a recording is intended; the owner's final phone checks.
- D84: 16c-1's notes banked (item 106); Task 16d with D65's per-flavour arrangement.
- D85: a failed release has its own code, `recordingReleaseFailed`; the comments corrected (Task 16d-1, no review).
- D86: the full mutation run found A94 surviving (D81's check when the jump runs made `if (_following)` before it
  redundant); the check removed and A94 dropped, its reason in the file, as A55; no review.
- D87 (founder): replaces D71 Q6 and all editing during dictation: the words go in at the caret where the recording
  started; any edit attempt first stops the recording; following follows the insertion point; the edit-tracking code
  removed. The owner's answers: a selection's END; further attempts in the wait IGNORED (Task 16f).
- D88 (founder): recording starts the instant the microphone is tapped; audio before the stream opens held in memory
  and sent first; a key may be fetched in advance; a failing connection stops as a break, holding nothing (Task 16h).
- D89: on the 16f review: a failed start leaves the field typeable; the stale comments; note 4 folded into 16h;
  notes 3 and 5 banked (item 107).
- D90 (founder): an edit attempt while recording ONLY stops it, never applied; a tapped caret is placed after the
  words land; the replay and its guard removed (Task 16g-1, after the data loss of 16f's replay).
- D91 (standing): when a review finding stops the build and when Claude Code decides and continues (ruling-restoring
  fixes, stale comments, test gaps, weak rows; D17 notes banked); reports in batches.

## Rulings during offline-recording

- D92 (owner, 2026-11-17): every recording's audio kept in the journal's folder until its text is final, then
  deleted at once; retries replay it through Soniox's real-time stream with a fresh key; retries only while the app
  is open (launch, foreground, connection back), no background task; deleting a night deletes its waiting audio;
  plain 16 kHz mono PCM under complete protection. Product (head's message 21): MP·54 for a cut connection and a
  reached budget, MP·15 with no connection at the tap; MP·63 and MP·64.
- D93 (founder, 2026-11-17): the investigation's Q2 to Q7 as leaned (a retried recording's words a dream of their
  own in its place; nothing shown while it waits, AI·6 while transcribed; the lines where MP·62 shows until the next
  tap, MP·15 heard instead of MP·33; the words not yet final leave at a break; nothing typed but a recording waiting
  keeps the night), except Q6: a ten-minute cap on every recording. Its Q1 B (Soniox's file API) is replaced by D94.
- D94 (founder): route D: retries through the real-time stream (D92 item 2 restored), only while the app is open,
  progress kept across openings, words may appear in parts; no server, AWS or Soniox change.
- D95 (owner, standing; its timing replaced by D126): the full app mutation run (every row), and during a task only the
  rows that target the files changed.
- D96 (owner, 2026-11-18): after the reviews of Tasks 5 to 7. Q1: a keep that fails with no stream stops the
  recording as a broken stream does, the notice clears, one code. Q2: leaving the app never removes a dream; an
  emptied field on leaving keeps the old words; only a Save removes it. Q3: a Save that cannot land is a failed Save
  (MP·62; the screen, words and recordings kept). Q4: a failed retry goes to the back of the queue, never deleted.
  The four fixes of the reviews (the keep's writes in order and awaited, the night page leaving by its own route, no
  retry offline, an edit finding its dream by where it was) approved.
- D97 (owner, 2026-11-18): a Save into a night that is gone goes into a new night. (Task 10's checks: 1 to 3, 5, 8,
  9, 11, 12 and 13 passed; 4 failed on the connection watcher, built before the bindings existed, now fixed.)
- D98 (owner, 2026-11-18): the VoiceOver checks wait for one full pass when the app is complete; container downloads
  are dropped; SoulDreams Dev logs `journalAudio <files> <waiting>` (numbers only) at launch and after each retry.
- D99 (owner, 2026-11-18): Soniox's endpoint detection on, with Soniox's defaults for its delay, sensitivity and
  latency; `<end>` tokens never shown (as D73). From then on the owner's checks are by eye only, with no DevTools.

## Rulings during journal-design

- Head's message 20 (Product message 19): the journal design pass, items 1, 3 to 5, 7 and 9 to 13 (the "current
  design" the founder's dark-theme screens of 2026-10-29 and their light versions, read with every ruling since); item
  6 waits for P8; the spacings TO TRY.
- D100 (founder): during a recording, when the phone reports it has lost its connection, MP·54 shows at once (the
  words stop; the audio is kept, as built), not only at Stop; it stays until the next tap or the screen closes. The
  offline-recording final review's Q2 (item 115 b) stays as built.
- D101 (founder): the plan's Part 4. Q1: the night's page's floating field is not built in this branch; it comes with
  the readings (the conversation needs the model's instructions and its own storage change). Q2 to Q6 as leaned:
  MP·29 "Add dreams"; "Delete this" plain; the 30 pt margins left and right only; a named night's date centred under
  the name; the bubbles' margins from the screen's edges.
- D102 (founder): a tap outside the open "⋯" menu only closes it (`consumeOutsideTaps: true`); the pill and the back
  control keep their look at 41 pt and each get an invisible tap box of at least 44 pt (Apple's minimum). The owner's
  by-eye review of the branch passed, and matches his design; his verdicts for Product: the growing pill field and the
  spacings (30 / 20 / 12) are good as built.

## Rulings during onboarding

- D103 (owner, the brainstorm): (1) SoulDreams Dev only; the founder and tester apps a later, separate ruling;
  (2) the age band kept on the phone only and never sent, under 18 refused with EM·5; (3) the disclosure as filed at
  C16-P, W27·5's rewrite to Product; (4) the consent kept on the phone; withdrawing it, or deleting the journal,
  returns to the start.
- D104 (founder, 2026-11-19): all fifteen of the plan's questions take their leans (Product's 1 to 11 as founder
  rulings; the Build chat tells the head). D91 and D95 apply; the Opus review on the consent store, the start-over path
  and the retry gating found one defect, fixed (banked item 121).
- D105 (founder): the loading page stays as built (the dark blank while the folder opens; banked item 122 closed).
  The age limit stays 18 or over in the build, for Cohorts 0 and 1.
- D106 (founder, after the owner's by-eye review of Task 7, which passed otherwise): (1) every onboarding box is
  centred; (2) no word-by-word motion: onboarding's text appears all at once, and Word Animation defaults to off
  everywhere (the app's own lines appear whole; the setting itself comes with Settings); (3) a disclosure part with no
  line shows nothing in its place, not its handle, in Dev; a guard on the pre-Cohort-1 list and a test: no tester or
  founder build while any disclosure part shown lacks a line.

## Rulings during founder-export

- D107 (owner, the brainstorm): (1) one night at a time, from the night's "⋯" menu; (2) the format the documents
  rule, and as they rule none, plain text with the night's date and each dream in order; (3) AirDrop only, as far as
  iOS allows, every other target that can be excluded excluded; (4) the file exists only for the share and is deleted
  at once after (R11); nothing through any server.
- D108 (founder): AirDrop alone is handed the night, every other target receiving no file (the owner's check); no
  undocumented hiding by internal identifiers; the owner turns off AirDrop's "Use Cellular Data" and keeps the Mac
  close. MP·65, "Export night", a pending line, the founder's. A waiting recording is left out; a failed export shows
  nothing and logs a code; MP·39 unchanged; SoulDreams Dev only in this branch; our own Swift channel, compiled only
  into the dev and founder apps (the xcconfig change approved).

## Rulings during c17p-import

- D109 (owner): "English written, Swedish to write" is a waiting status with no line, as "to write" (W12, W13); the
  readings branch revisits them (Cohort 0 is English only). C125-I·3 to rewrite: noted, unused, nothing to do.

## Rulings during redesign-a

- `c17p-import` merged by the owner (`a2580db`); its Status was not updated at the merge (this entry records it).
- D110 (founder, 2026-11-20; head's message 24, with message 25 on the night's image): the redesign. The journal: a
  greeting by time of day; New Dream opening the typing screen; the round record button removed; rounded rows
  carrying only the date over the night's image, an unread night's the painted gradient; naming a night removed
  (MP·28 and the menu's naming). A night's page: a header with its image and date; on read nights, jump buttons to
  Dreams, Questions, Readings and Reflection; an unread night, the gradient header and no jump buttons. Word by word
  only for the app's responses, on by default (supersedes D106 2's "off everywhere"). The night's image: a curated
  set shipped in the app, placeholders until the founder's (about 60); the gradient where there is no image. Owed
  words show as handles. Where it differs from the C17-P copies (the record button, naming, Word Animation's
  default), D110 governs, listed for Product's next filing. Search, Settings, consent, Life Context and "Made by
  AI" are later branches. D91 and D95 apply.
- D112 (founder, 2026-11-21): above the journal's greeting a sun from 08:00 to 21:00 and a moon from 21:00 to 08:00
  (the Night/Day hours), drawn in code as stand-ins until the founder supplies the images, silent to screen readers;
  a night-sky image inside New Dream's pill (a code-drawn stand-in); dates with a two-digit year (dd/mm/yy) wherever
  a night's date is shown (rows and the night's header), month dividers unchanged; the "Dreams" label centred. The
  row's border and width stay as built (Product's).
- D113 (founder, 2026-11-21), on the two questions of the review: light status-bar text (time, battery) over a night's
  header, in both themes; a soft dark shade behind the date over any night's picture (rows and header), so the date
  reads at 4.5 to 1 or better over any painting, the gradient rows unchanged.
- D114 (founder, 2026-11-21): the status bar follows the app's own theme everywhere (light text over the dark theme,
  dark text over the light), with a night's header keeping D113's light text. (Answers banked item 142's question.)
- D115 (founder's by-eye corrections, P13, 2026-11-21): the journal's rows 48 pt from each side (was 30); a thin 1 pt
  grey border round every row, the gradient rows too, in both themes (the values were left to the build: `#9E9E9E` in
  the light theme, `#8A8A8A` in the dark, TO TRY); 100 pt more empty space above the sky mark and the greeting (140,
  was 40).

## Rulings during redesign-b

- `redesign-a` merged by the owner (`e81f29c`).
- The owner's task for this branch (2026-11-21) added to the plan: Before Cohort 1 item 4 with its test (D119 item 2),
  and banked item 150 (D119 item 3).
- D116 (owner, the brainstorm): (1) search covers the dreams' text in every night (no readings or Life Context
  yet); (2) matching ignores case, Unicode-aware, and keeps letters with marks distinct; (3) the context line is a
  short stretch around the first match, the matched characters in bold; (4) the count lines and "No matches" as
  pending lines where the register has no place (C18-P has since filed them: MP·76 and W25); (5) the settings gear
  stays out until redesign C.
- D117 (owner, on the stop of 2026-11-21): Q1 a pending line takes the register's slots, and Q2 MP·68 for "No
  matches" (both superseded by C18-P's filing: the count is MP·76, the empty result W25, no pending line); Q3 D110
  governs ("1 match" shown; C134-I item 6 to the head); Q4 the typed characters at the start of a word, one
  reusable function, flagged to the head for Interpretation; Q5 nights are counted; Q6 the opened night's match in
  bold (Inter Bold since C18-P, D118); Q7 the journal while searching as leaned, no clear button; Q8 the context
  line as leaned.
- D118 (founder): where the Design System names "Inter Display", the app uses Inter (already installed), at the same
  sizes and spacing; the Build chat tells Product.
- D119 (owner, on C18-P's import stop, `.scratch/for-build-chat/c18p-import-stop.md`), as leaned: (1) until the three
  consents are built, onboarding's consent button is MP·67's first part, MP·59's line goes, EM·6 stays the decline;
  (2) "to rewrite" is built as written, its braced owed sentences included, C125-I·3 too; (3) the microphone's
  spoken name stays MP·11 until Product files a place for it; (4) the filed lines for the handles still on screen
  (the greeting, New Dream, the jump buttons) are redesign-b's first task.
- D120 (owner, on the redesign-b report): (1) smart punctuation stays on in the search field; the matcher folds ’ ‘
  to ', “ ” to " and – — to -, in the typed query and in the night's text (`search.dart`, `_straight`; rows A484 to
  A491), the span still on the text's own characters; (2) the large-text context line waits for the owner's item
  16; (3) the search review's test gaps and the stale comment are fixed (the months' dividers, the silent
  magnifier, smart punctuation; rows A492 to A496). A451 followed the code (D67). The widget test for the fold
  derives its night from `two-dreams-en` with a few words changed, since `fixtures/invented-nights.json` could not
  be written to in this session.

## Rulings during redesign-c

- `redesign-b` merged by the owner (`8243128`).
- D121 (owner, the brainstorm): (1) Language shown, English only selectable (D57); (2) the Life Context rows shown and
  remembered now, taking effect when Life Context is built; "What you've told Soul Dreams" arrives with Life Context;
  (3) Night images: Off shows the gradient for every night; Personal and Random both show the curated set until the
  personal painting exists; (4) Feedback is a later branch (a server change); (5) withdrawn consent: nothing leaves
  the phone, recording paused, nights kept; which consent gates what mapped from the documents, and asked where they
  leave it open.
- D122 (owner, "all fine", on the stop `.scratch/for-build-chat/redesign-c-stop.md`): every lean. Q1 (B): the
  shown-lines test covers only what the tester and founder apps reach; SoulDreams Dev shows MP·68 and MP·70 as filed,
  braces included; "Before Cohort 1" item 4 still blocks any tester or founder build. Q2 to Q11 as leaned, sent to
  Product (banked item 152). Q12 to Q14: consent version 2 and `settings.json` under docs/workflow.md (c), version 1
  read as (a) given and (b) and (c) not; the setting lines split in Dart; the look as stand-ins.
- D123 (founder, 2026-11-22): no visible AI mark on images; the invisible machine-readable tag stays on every shipped
  or generated image; first launch still says the readings come from AI. It amends the head's message 24 item 4 and
  C159-I item 5 for images; the Build chat carries it to the head. Nothing in this branch builds an image mark.

- D124 (owner, on banked items 155 to 158, consent (a)): (1) a withdrawal completes only after any retry in flight
  has stopped, with no key fetch, stream open or audio frame after it; (2) a withdrawal that cannot be written
  still stops sending at once for the session, MP·62 shows, and the button stays "Withdraw consent" so the dreamer
  can try again, never shown as withdrawn when it is not kept; (3) the rest stays banked. Done in the commit after
  8674d92.

- D125 (founder, by-eye corrections, P13, before the merge), items: (1) `type.voice.app` line height 1.3, not the
  filed 1.5 (for Product's next filing); (2) onboarding's page two ends at MP·58, and the consents (MP·66, the
  consents, their pairs) and Next move to the end of the full disclosure page shown from onboarding, Settings'
  "Read disclosure & privacy" showing it without them; (3) MP·9 and its arrow removed from the first empty journal;
  (4) every Settings value pill one size, its border the setting row's lighter grey, every row one height; (5) the
  search field on the gear's row, the gear left; (6) the quick toggle's theme change takes 0.5 s, the 5 s fade
  stays only for the automatic 21:00 and 08:00; (7) the toggle shows what it switches to, a moon in the light theme,
  in the dark theme's page colour, and a sun in the dark (the journal's greeting mark is unchanged, D112); (8) Night
  images has no consent at all: (c) is removed from onboarding and Settings, older files that hold (c) still read,
  only (a) and (b) are written (it amends C159-I item 5; the Build chat carries it to the head); (9) Life
  Context's consent page buttons read "Back" and "Turn on": the register had no places for them, so this stopped
  until the owner added the pending lines MP·98 and MP·99 (banked item 162), then it was built; (10) a different drawn icon for the gear, three sliders as a stand-in, the gear if nothing reads
  better. Done in `redesign-c` after `2938323`; items 9 and 10's look wait for the owner.

- D126 (owner, standing; replaces D95's timing): the full app mutation run happens once per branch: after the owner's
  by-eye look has passed and any correction rounds are done, immediately before the merge, when the Build chat asks
  for it. During tasks and correction rounds, only the rows for the files changed. In `redesign-c` it ran once, at
  `bb5a15a`, after the owner's look: 624 run, 622 caught; the two survivors (A480 and A545, the braced-sentence
  scan, which no screen reaches now that D128 took MP·68 off every screen) were fixed by a test of the helper on the
  filed braced lines and a row that reaches one, and both are caught.
- D127 (founder, a correction round, by eye): (1) onboarding: no consents inside the full disclosure page (the text
  only, with back); page two ends with the disclosure parts, MP·58 "Read everything" (optional), then EM·6 "I don't
  agree" left and MP·100 "I agree" right, equal, neither pre-chosen; "I agree" accepts the disclosure and gives
  consent (a) and consent (b), Life Context On by default after it; "I don't agree" leaves both not given, a private
  journal; in Settings turning Life Context off deletes what is kept (MP·93, as built) and turning it on again
  shows its page (MP·98, MP·99); it amends MP·83's "never on before consent" and C159-I's separate consents, and
  the Build chat carries it to the head; (2) Settings value pills: the space right of the value and its chevron
  equals the space above and below it. Targeted rows only (D126).

- D128 (founder, a correction round; replaces D127's Settings side and D124's withdraw): (1) onboarding stays, EM·6
  "I don't agree" / MP·100 "I agree" ("I agree" gives readings and Life Context; Life Context On by default); (2)
  after "I agree" the Disclosure & privacy page (from Settings) is text only, no buttons; the Give/Withdraw consent
  row and the readings consent page are removed from Settings; there is no withdraw; each feature is the dreamer's
  own act (readings only on Start Interpretation, voice only on the microphone, Life Context by its On/Off row:
  Off deletes what is kept, MP·93; On shows MP·98 Back / MP·99 Turn on); (3) after "I don't agree" everything stays
  visible (the microphone, Start Interpretation, the Life Context row); tapping one shows a popup with MP·101 and
  one button MP·102 "OK", nothing is sent; the Disclosure & privacy page then ends with one button, MP·100 "I
  agree", which gives agreement as in onboarding and disappears; (4) the word "consent" appears nowhere on screen,
  and the filed lines still shown that hold it are listed for Product (banked item 164); (5) MP·101 names
  "Disclosure & privacy" / "Villkor och integritet": where MP·48 differs, stop and tell the Build chat the filed
  text (banked item 164); (6) Settings pills: the inside as before D127 item 2, the gap from the pill's right edge
  to the row's right edge equal to the gap above and below it. Storage: every older consent file still reads.
  Targeted rows only (D126).

## Rulings during faster-mutations

- D129 (owner, the leans for a faster full run): (1) parallel rows, each worker in its own copy of `app/`: built; (2)
  only the tests that can reach the mutated file: not built, because a row already runs only its one named test and
  the lean as written would let another test catch a row; (3) fail fast: not built, as there is nothing to stop early;
  added: one unbroken run per test and name (plan Part 1).
- D130 (owner, on the plan's Part 4): Q1 to Q3 take the leans (leans 2 and 3 stay unbuilt; the worker count is the
  Mac's cores less two, at most 8; parallel is the default and `--serial` the old way). Task 4's 40-minute `--all`
  comparison is replaced. The last serial full run was 622 of 624 caught at `bb5a15a` (D126, above); its two survivors,
  A480 and A545, were then fixed in tests only (`cc2ea8c`) and caught. The new parallel full run is 624 of 624 caught
  at `a058895`, the one before the merge, recorded under "The app". The equivalence rests on the 101-row sample (the
  same both ways) and on those two rows being the only difference between the two full runs, explained by their
  changed tests. D91 and D126 apply.

## Rulings during life-context

- `faster-mutations` merged by the owner (`79fbf6a`).
- D131 (owner, the brainstorm): (1) a Dev-only set of invented kept sentences (fixtures) so the page can be seen; (2)
  editing changes only the kept copy, never the night's text; (3) the marked sentence on its night in Bold, as
  search's; (4) expiry: sentences older than the chosen length are deleted at launch and once a day while open; (5)
  "Kept longer" shows its heading and stays empty until its rule exists. D91 and D126 apply.
- D132 (owner): every question of the plan's Part 4 takes its lean: questions 1 to 11 for Product, written into
  `.scratch/for-build-chat/life-context-product-questions.md` (banked item 167); 12 to 14 as leaned.
- D133 (the founder, a correction round, targeted rows only, D126): (1) in selecting, the tick box itself selects and
  unselects, as the row does; (2) while selecting, the top left is a drawn tick (done), not the back chevron, which
  ends selecting, its spoken name MP·103 "Done" / "Klar"; (3) while Life Context is Off, the page shows MP·104
  instead of the empty line and the lists. The owner added MP·103 and MP·104 to `pending-lines.csv` (seven lines
  now); MP·104's first filing spelled the Settings row "Life context", differing from MP·83's filed "Life Context" /
  "Livssammanhang", so the round stopped and asked; the owner corrected it to the register's name, and a test pins
  that MP·104 contains MP·83's name in both languages (as MP·101's test does for MP·48 and MP·100).
- D134 (the founder, replacing "Off deletes what is kept", head's message 24 item 2, and D127's and D128's "Off
  deletes"; a correction round, targeted rows only, D126): (1) Life Context Off PAUSES: nothing new is kept and the
  readings may not use what is kept; On again brings everything back as it was; Off no longer asks MP·93, which is no
  longer shown (banked item 169); On still shows MP·98 Back / MP·99 Turn on; (2) the window's sweep keeps running
  while Off; (3) while Off the page shows MP·104 above the lists, which all work as when On (alone when nothing is
  kept); (4) the tick box and its sentence are one accessibility element while selecting, and the Done control
  speaks MP·103 through the tooltip alone; (5) the preview seed: the cause of a fresh Dev install showing no invented
  sentences was not found by reading or by any test (the seed works from "I agree", on real files and through the
  real `--dart-define-from-file` parsing); the one dependency that could have hidden them, the seed keeping
  sentences only while Life Context was On at that moment, is gone, and the seed logs `previewSeeded`.

## Rulings during image-trial

- `life-context` merged by the owner (`eaf0da1`).
- D135 (owner, the brainstorm): (1) a trial of FLUX.1 [schnell] on ml.g6e.xlarge and SDXL on ml.g6.xlarge (SD 3.5
  Medium if simple), each licence read on its own page; (2) eu-north-1 only; SageMaker asynchronous inference; the
  requests and results in a private, encrypted bucket that deletes them within a day; no logging of prompts; (3) a
  USD 30 budget alarm, at most one instance per endpoint, scale to zero after 10 idle minutes, a teardown removing
  everything; (4) the owner runs every AWS step. Also: the cost per painting when each wakes the machine, at idle
  times of 2 and 10 minutes, against warm, and a daily batch's.
- D136 (owner, on the stop `.scratch/for-build-chat/image-trial-stop.md`): the console offers ml.g6e.xlarge in
  eu-north-1. FLUX.1 [schnell] at full precision on ml.g6e.xlarge, SDXL on ml.g6.xlarge; SD 3.5 Medium skipped. The
  plan's first AWS task proves g6e; if it fails as unsupported, FLUX in 8 bits on ml.g6.xlarge (one package inside
  the serving container, pinned). The Hugging Face token, if needed, an owner task, kept in Parameter Store (R5).
- D138 (owner, on the Opus review; the owner's `describe-type` found `AWS::Budgets::Budget` missing in eu-north-1):
  (1) the budget is made with `aws budgets create-budget` in Task 7 and deleted in Task 12, whose proof checks it is
  gone; (2) `run.ts` deletes its model's `in/`, `out/` and `fail/` objects when it ends, the lifecycle rule the
  backstop, and the wording is corrected; (3) `SAGEMAKER_MODEL_SERVER_TIMEOUT=3600`. With the review's D2 to D4 (the
  log groups with the bucket, a recovery step if an endpoint does not scale to zero, the weights' staging name).
- D139 (owner, on the re-review's one question): a run that stops keeps `fail/` in the bucket and deletes only `in/`
  and `out/` (the failure objects are the only record of a failure on SageMaker's side); the teardown empties the
  bucket.
- D140 (owner, after Task 10's first attempt; plan Part 6): the first wake of FLUX's g6e endpoint took 87 minutes
  (`InsufficientInstanceCapacity`, the endpoint's own `FailureReason`; the first create took 36 minutes). A stop
  with no result keeps `in/` as well as `fail/` (SageMaker still holds the request).
- D141 (the founder; replaces D140's three-hour wait): FLUX on g6e is set aside (for the cost sheet and the
  founder's decision: g6e scale-to-zero in eu-north-1 risked a capacity wait of about 90 minutes in one sample).
  FLUX's endpoint is removed (the bucket, the FLUX weights and the log groups stay until the teardown); Task 11,
  SDXL on ml.g6.xlarge, follows. `run.ts` waits 20 minutes for a round's results, the trial's give-up time; a stop
  there is reported as the finding. FLUX 8-bit on g6.xlarge (Fallback F) stays the fallback if SDXL's quality
  disappoints.
- D142 (the founder): the night's painting uses Nebius Token Factory (an image API with zero data retention), not our
  own AWS GPUs. The AWS trial is set aside: the owner tears it down (plan Task 12, rewritten for any state) and its code
  stays in the branch, unused. The Nebius test (`docs/plans/nebius-test.md`): `server/trial/nebius.ts` (since replaced, D144) sent the six
  invented prompts to FLUX schnell and SDXL on Nebius and saves the images and times on the owner's Mac; the API key
  goes in Parameter Store (owner task). Nebius's own pages do not show that image requests are processed in the EU
  (public endpoints are "Global") or that Zero Data Retention covers images: written answers are needed before any
  night's text is sent (plan, "What this means for the founder's ruling").
- D143 (the founder; settles D142's open point): the painting's prompt is written inside our own chain (the readings'
  model) as a neutral scenery description (no names, places, people, dates or anything identifying; landscape,
  light, weather, colour and mood only), so no dreamer's words reach Nebius and its "Global" processing is not a
  blocker. ZDR stays on. The three questions to Nebius (EU processing of image requests, ZDR on images, a dedicated
  EU endpoint's terms) are sent for the record, not as a gate. The prompt-writing comes with the readings (R7). The
  Nebius address in `server/src/hosts.ts` is fine as it is (the R10 question, answered). Task 12 is done by the
  owner (the AWS trial torn down, its proof read).
- D144 (the founder): Nebius no longer offers image generation (the owner's console: the catalogue lists only text,
  embedding and vision), so the test moves to Black Forest Labs' own API (FLUX), EU endpoint (`api.eu.bfl.ai`).
  `docs/plans/bfl-test.md`: `server/trial/bfl.ts` (replacing `nebius.ts`) sends the six invented prompts to
  `flux-3-image-klein` and `flux-2-klein-4b` and saves the images, times and credits on the owner's Mac; the key goes
  in Parameter Store (owner task), and the Nebius key is removed in the same step. BFL's pages: training on inputs and
  outputs is allowed by default (opt-out by email), no DPA or zero-retention statement found, and the EU endpoint
  is "routing limited to EU regions"; under D143 these are for the record, not a gate.
- D145 (the founder): the night's painting uses Black Forest Labs' `flux-2-klein-4b` on the EU endpoint
  (`api.eu.bfl.ai`): about 4 seconds and 1.4 US cents per 1024 x 1024 painting in the test. The BFL key stays in
  Parameter Store for the build (renamed when the painting is built). The AWS GPU trial and the Nebius test stay set
  aside in the branch.
- D146 (the founder, revised): the paintings were to be more dreamlike, a blend of "dreamlike Van Gogh" and
  "ethereal". Two strengths were tried on `flux-2-klein-4b` (AC1, more Van Gogh, and AC2, more ethereal; the same six
  invented scenes and seeds); neither looked painted enough, so both are set aside and the style stays as in the
  first BFL test, the original Van Gogh-like painterly style, as the one constant (`STYLE` in
  `server/trial/measure.ts`). The style test's code was removed again (it is in the history at `4e77e9f`); the plan
  records the wording of both. The owner deletes `~/Desktop/image-trial/bfl-style`. Next: the full server mutation
  run once (D126), then the merge, which is the owner's.

## Rulings during curated-set

- `image-trial` merged by the owner (`a8d0099`); its Status's first line was not updated at the merge (this entry
  records it).
- D147 (owner, the brainstorm): (1) about sixty paintings from invented scenery prompts written by Claude Code
  (landscape, sky, weather, season, light, mood; no people, no text, nothing from any dream); the owner reviews a
  contact sheet and rejects any, which are painted again with new seeds; (2) JPEG, sRGB (D148 later set 1280 x 960
  at quality 75), the subject in the middle horizontal band; (3) also New Dream's night-sky strip (about 1200 x 340, D112); the
  sun and moon stay drawn in code; (4) a cost cap of USD 3 for everything, repaints included. Every shipped image
  carries the invisible AI tag (IPTC digital source type "trainedAlgorithmicMedia", D123), written by our own script;
  fingerprinted under G2 like the fonts; the picture choice (from the night's id) moves to the set; the generation
  runs on the owner's Mac with the BFL key from Parameter Store.
- Owner, standing for this branch (as D67): a guard-test total higher by the same measured baseline difference
  is not a stop; re-measure and record it. The 60 scenes (`server/trial/scenes.ts`) were read by the owner and fine.
- Task 3 found that `sips` on macOS 26.5.2 writes no ICC profile into a JPEG (every variant: `-E`, `-e`, `-E` with
  `-m`, none), though it reports sRGB: the set's own check refused it. The check is unchanged; `withProfile` and
  `sipsConvert` embed the OS's own `/System/Library/ColorSync/Profiles/sRGB Profile.icc` (plan Part 6 A1).
- D148 (owner): Task 3's first proof of 740,928 bytes put sixty paintings at 1600 x 1200 and quality 82 at about 81 MB;
  paint at 1280 x 960 and save at JPEG quality 75, the count staying 60, and above about 50 MB the next step would be
  45 paintings, not lower quality. The proof run again: 41.3 MB projected from the image enlarged to 1280 x 960, 49.2
  MB from a crop at its own detail (the larger is the one to read). Measured after Task 5: `app/assets/paintings` is
  46M by `du` (1024-based; about 48 MB).
- Task 4 (owner): all 61 accepted by the founder on the contact sheet, none painted again; BFL counted 91.40 credits
  (USD 0.914) of the USD 3 cap.
- D149 (the founder's by-eye correction, before the merge; replaces D113 item 2's date shade): (1) a journal row over a
  painting has no soft shade behind its date; instead #000000 at 30% over the whole row above the painting (the
  gradient rows unchanged); (2) a night's header over a painting has no date shade; instead a vertical fade over the
  bottom half of the header image, #000000 at 100% at the very bottom, 70% at the fade's middle, 0% at its top (stops
  0.0, 0.5, 1.0 from the bottom edge); (3) New Dream's night-sky pill has the same 30% #000000 instead of the shade
  behind its words. The date-contrast gate (4.5 to 1) stays; where a painting falls under it the overlay and the test
  are not changed, and the paintings and their contrast are listed for the founder (keep, repaint, or a darker
  overlay). Built (`ArtOverlay` in `night_art.dart`; `DateShade` is gone), test first.
- D149's findings at 30%, superseded by D150: all 60 rows were under 4.5 to 1 (2.01 to 4.05) and New Dream's pill 4.01;
  headers passed (7.31 at the lowest).
- D150 (the founder's by-eye corrections; replaces D149's 30%): (1) journal rows: 5 pt more padding above and below the
  date inside each row, so a row grows by 10 pt (`StandIns.rowHeight` 64 to 74; `rowDatePadding`, `labelPadding` and
  5 more above and below); (2) the overlay on painted rows and on New Dream's sky is #000000 at 40%, the founder's
  ceiling (never darker); the header fade stays as D149; (3) a night's header date is 55 pt (`StandIns.headerDate`:
  `type.h2`'s face, line height and spacing in em at 55), centred at the header's foot; (4) the readability gate: the
  rows' and New Dream's contrast checks are measured and reported, not gated: a test fails only if the overlay is not
  40% or the text is missing, and writes `build/contrast_rows.txt` and `build/contrast_new_dream.txt`; the header
  keeps its 4.5 to 1 gate; (5) a soft text shadow under the row date is prepared and not applied (below).
- D150's measurements at 40%, on real pixels, by the founder's ruling by eye (not a gate): the ten weakest rows are 39
  (2.70), 40 (2.78), 35 (2.85), 4 (2.88), 11 (2.89), 59 (2.89), 33 (2.91), 51 (2.91), 54 (2.93) and 56 (2.95); six of
  the sixty reach 4.5 to 1 (the best, 12, at 5.21), the mean is 3.52; New Dream's pill is 5.15; the header's gate passes
  with the 55 pt date. A painting's figure is the lowest contrast of any pixel in the date's box against the date's
  colour.
- D150, decided under D91 (restoring existing rulings' intent, nothing the dreamer sees beyond D150): at twice the text
  size a 55 pt date could not fit the 240 pt header (four existing overflow tests failed, by 210 pt), so the date
  takes the room under the controls and scales down to it (`FittedBox`), at normal size unchanged; and the divider
  test's set-up scrolls to the last divider, since 74 pt rows push it past the test screen (its assertions are
  unchanged).
- D151 (the founder's by-eye corrections): (1) journal rows, painted and gradient, have fully rounded ends, the corner
  radius half the row's height (74 pt, so 37, and following the row when it grows): the picture, its 40% overlay and
  the border (`ClipPath` with a `StadiumBorder` clip, and a `StadiumBorder` border, in place of the 30 pt corner);
  (2) the moon over a light background, the greeting's sky mark in the light theme (for example Manual light after
  21:00) and the Settings quick toggle in the light theme, is drawn in the dark theme's page colour (dark blue), not a
  light colour; the dark theme's moon is unchanged. The quick toggle already drew its moon so (D125 item 7); the
  greeting's did not, so `SkyMark` now chooses by the app's theme unless given a colour.
- D151, one test adjusted, not weakened: the border test's exact-grey check at the rows' outermost left and right
  pixels (`every row has a 1 pt grey border`) held when those edges were straight; on a half circle that pixel is a
  tangent and is antialiased (about 93% covered), so the exact check moves to the straight top and foot edges and the
  two ends are checked to within 20 of the grey, with new checks that all four corners are clear and that the arc and
  the inside are drawn.
- The full mutation runs (D126), once, after the owner's look: the server `104 run, 104 caught`; the app `747 run, 744
  caught` on two runs, the three uncaught being A261, A387 and A442, stale after D150 (the header date's style became
  `StandIns.headerDate`; the row date's text lost a bracket with the shade) and missed by the targeted runs. They are
  repointed and caught, so the app is 747 of 747.
- The prepared soft text shadow for the row date, not applied: `.scratch/for-build-chat/d150-row-date-shadow.patch`
  (values: #000000 at 65%, blur radius 6, offset 0 and 1 down; over a painting only), for the founder to try if dates
  read poorly.

## Rulings during feedback

- `curated-set` merged by the owner (`4a22d1a`).
- D152 (owner, the brainstorm): (1) feedback goes through our server to a private S3 bucket in the workload account,
  eu-north-1, encrypted, blocked from public access, holding only the text and the UTC day (no install ID, device,
  journal or IP; the Lambda logs codes only), deleted by its lifecycle after 90 days; (2) the owner reads it with
  one command on his Mac that downloads the new feedback to a folder and then deletes it from the bucket; (3) at
  most 2,000 characters; an empty Submit does nothing; before "I agree" the D128 popup (MP·101) instead of sending;
  (4) a failed send keeps the text in the box and shows a "couldn't send" line (a pending line if the register has
  none); (5) SoulDreams Dev only for now. D91 and D126 apply.
- D153 (owner): the plan's Part 4 question 1 yes (`@aws-sdk/client-s3` 3.1161.0, installed by the owner); questions 2
  to 14 their leans; MP·105 and MP·106 added by the owner to `pending-lines.csv` (the lines of question 2; the
  fingerprint and `pending.g.dart` regenerated), so Feedback shows their words in SoulDreams Dev and no handle is
  owed; the Opus review of the server route and the bucket under D91; owner tasks 1, 8, 9 and 10 stop.
- Decided under D91 (after the Opus review of the route and the bucket, which found no defect): two test gaps
  closed in `0f6518d` (the body limit's edge, rows S136; the bucket variable's wiring, `wire` in `handler.ts`, rows
  S137, S138), re-reviewed, approved. Server tests 154 to 156, rows 130 to 133.
- Task 9 (the owner's by-eye check and first reading) passed: every step; the reading gave 2 new, the bucket 0, the log
  check kept 2 and the typed words 0.
- D154 (the founder's by-eye correction): the Feedback box's border is the colour of the Settings value pills' border
  (`surfaceBorder`), light and dark (it was `fieldBorder`, which is clear in the dark theme). App tests 790, rows 776.

## Rulings during readings-plumbing

- `feedback` merged by the owner (`de0a315`).
- D155 (owner, the brainstorm): (1) a large plan is split, first the reading (request, answer, night read), then the
  painting; (2) the night file gains its readings as a storage change under docs/workflow.md (c), with the owner's
  rehearsal on the phone; (3) the BFL key moves to a permanent Parameter Store name (owner task); (4) owed words
  show as handles, listed for the head. D91 and D126 apply.
- D156 (owner, on banked item 173 (c)): a feedback text of invisible characters only (zero-width spaces, U+0000 and
  the like) counts as blank and is not sent (`feedback.dart`: whitespace, `Cc` and `Default_Ignorable_Code_Point`;
  row A838).
- D157 (owner): the plan's Part 4 questions take their leans (Q2 straight to the readings for now; Q8 the Recent
  window sent while On; Q15 D156 on the app only; Q19 the storage change ships alone, with the safety export before
  the founder's app). Added from the head's message 34 (2026-11-24, from Organisation's business-model.md): one
  interface for every model call, the model per step in one setting; token counts and cost per call, the server
  logging numbers only and the app keeping each night's beside it (Dev, and the founder's build later); prompts with
  fixed text first and the dreamer's words last, caching off until AWS's pages confirm it fits retention mode none;
  the founder's blind comparison planned, not built (plan Part 7).
- D158 (owner): the plan's questions 21 to 28 take their leans; question 25 (prompt caching): built switched off,
  and the Build chat asks AWS in writing (a case from the account) and carries the answer to the head.
- The C19-P import (the design system, the product change record, the register; the plan's Task 0a) stopped: the
  words generator refused `pending-filed` at the pending lines' row 2, since C19-P files MP·98 (the voice paused
  without consent (a)) and MP·99 (the language names), the handles the pending lines give Life Context's consent
  page's Back and Turn on. C19-P also retires EM·6 (onboarding's decline), gives MP·44 three values where Settings
  has two, changes MP·67's English, and rules the dark `color.lifecontext.delete`. None of the readings' places or
  values changed; the import waits for its own branch (plan Task 0b). The readings' screen gained MP·71 under each
  reading, filed since C18-P and missed by the first plan.
- D159 (owner): the C19-P import is not on this branch (the tree is back to C18-P, and Task 0a and 0b are done); the
  plan's question 29 (MP·71's look, under each reading, stand-ins) takes its lean.
- Task 3 (the storage rehearsal) passed on the owner's phone, 2026-11-25 (the simulator skipped): three invented nights
  (one dream, three dreams, a recording waiting) carried from `main` to `2a46989` whole; the waiting one was
  transcribed; editing and adding worked.
- Task 8 (the deploy) and Task 9 (the by-eye check) passed (owner, 2026-11-25): only the function's code changed, the
  same address; the readings, the painting (once Night images was switched on, it being Off then), the jump buttons,
  reopening, the dark theme, the failure and its retry, older nights whole and large text; the log shows `modelUsage`
  and `readingGiven` lines only.
- D160 (founder): Night images defaults to Personal (On) after "I agree", in a fresh journal and after Delete journal;
  Off stays one tap away in Settings (`Settings.images`; rows A919, A920; A513, A557, A621, A628 follow). The
  default is the setting's, so a dreamer who declines also has Personal, which does nothing without readings; a
  settings file that already holds Off keeps it.
- The full mutation runs (D126), at `d6f6861`: `app mutations: 859 run, 859 caught` and `server mutations: 175 run,
  175 caught`.
- D91 reviews, Opus, of the storage change, the server's route and Life Context's gating, each fixed and re-proven
  where a defect or a test gap was found: the night file's tests (two "damaged" files that no longer were, the
  version check with no test of its own; `412f84a`, `6d37cd0`); Life Context turned Off while the kept sentences
  are read, which sent them (the check is repeated after the read), and an unreadable reply logging 0 for -1 (rows
  A916 to A918, A877 repointed; `3cc84a1`); the server's limit in characters and a reading's text a string (rows S179,
  S180; `ac5a949`). Row A890 sits in Task 5's block but breaks Task 6's code, so it is caught only from Task 6 on.

## Rulings during c19p-import

- D161 (founder; the owner's brief for this branch): (1) the pending MP·98 "Back" and MP·99 "Turn on" move to the
  next handles above C19-P's highest, MP·107 and MP·108, by one owner's paste that renames, re-fingerprints and
  regenerates; MP·100 to MP·106 do not clash; (2) EM·6, retired at C19-P, keeps its last filed words as the pending
  MP·109 (D127, D128); (3) C19-P's MP·98 (the voice paused "until you give consent") is not shown: D128 keeps the
  microphone and the MP·101 popup; (4) Night/Day mode adopts MP·44's Automatic, Day and Night as three choices;
  the quick toggle stays; (5) the dark delete icon keeps #D0775A: C19-P's #8F3D24 is 1.45:1 on the dark surface;
  every other change adopted, or a question where it contradicts a founder ruling. D91 and D126 apply; the owner
  checks by eye only.
- The design generator reads C19-P's "#hex, as in the light theme (...): ..." (rows in `tool/checks/tests/
  mutations.py`, 108 now; 289 guard tests, 287 without `test_check_all`'s two). Row A480 dropped (no filed braced
  line to reach; the helper is proved on made-up lines, A545); rows A921 to A925 new; four tests renamed from
  "Manual" (their rows follow). App 837 tests.
- The founder accepts MP·109's Swedish, "Jag samtycker inte" (owner's brief, 2026-11-25): banked item 164 is closed.
  The documents repository was at `8a92a57` for the import.

## Rulings during painting

- `c19p-import` merged by the owner (`399a199`).
- D162 (owner, the brainstorm): (1) while the painting is made, the night shows its curated painting with "New
  painting on the way" (MP·81); the personal painting replaces it when it arrives; (2) a failed painting leaves the
  curated one, silently, retried on the next opening of that night, up to 3 tries; (3) the painting is kept on the
  phone in the journal's folder (protected, backup-excluded), deleted with its night (R11), nothing kept on our
  server; a storage change under docs/workflow.md (c); (4) the BFL key moves from `/souldreams/trial/bfl-key` to a
  permanent name (owner task); (5) the image controls in the night's menu are a later branch. Personal shows the
  painting, Random a curated one, Off the gradient. D91 and D126 apply; the owner checks by eye only. BFL's training
  opt-out was requested by email (2026-11-23).
- Built as planned (`docs/plans/painting.md`, Part 1, "Decided under D91"); Part 4's questions and their answers
  are listed there.
- D163 (owner): Part 4's fifteen questions take their leans. Question 1: build as the rulings say; the difference
  between the filed MP·70 and the rulings (BFL, our invisible tag) goes to Product through the head, and is settled
  before any build a real dreamer uses paints. The owner's "Q3" names the BFL account's balance, which is the plan's question 10 (its question 3
  is when a painting is asked for; both take their leans): the balance is kept small, with no automatic top-up,
  until the spending counter comes.

## Rulings during interpretation-flow

- `painting` merged by the owner (`33abaca`).
- D164 (owner, the brainstorm): (1) split if large: first the opening (the mirror and the questions, the answers by
  typing or voice, kept in the night), then the close, then the Bedrock connection; (2) the answers kept in the night
  (a storage change under (c), with the owner's phone rehearsal), feeding Life Context as sentences written outside
  the dream (C159-I item 1), honouring Off; (3) the Bedrock adapter (Claude Opus 5.5 via the EU inference profile,
  eu-north-1) behind the one interface, tested against a fake, switched off until AWS grants access (one setting),
  retention mode "none" and the SCP's allowed actions respected; (4) anything unclear about the opening or the
  close: a numbered question with a lean. D91 and D126 apply; the owner checks by eye only.
- The head's message 35 (2026-11-24): Draft 2 of the model's instructions (the Model Work worker's), due 2026-11-26
  as a zip of documents and one instruction file per step (English only, by step letter, each check model's as
  `A-check` and so on), with a per-step settings table for setups A and B; straight to the build, a DRAFT until
  Interpretation's review (2026-11-27) and the approved filing replace it; the painting's scenery composed only from
  closed word lists the founder fills.
- The head's message 36 (2026-11-25): Draft 2 arrived (`instructions/`, `review/`, `docs/`; `steps.json` is the
  settings table). Take `instructions/` only, through the checked copy; `review/` (Z, Z-check, Y, Y-check,
  N-kept-words) not copied and not run until Interpretation reviews it (C159-I item 10), so Life Context's kept words
  never reach a reading and the painting stays curated; `docs/` fingerprinted, not copied; caching off until AWS
  answers on retention mode "none"; the three-model test plan and the known-bad fixtures for every model check
  (C156-I §4) are planned as part three.
- D165 (owner): all 28 of the plan's Part 4 questions take their leans (question 2's conflict between O11 and
  main-path goes to the head; question 1: the Opening and Close documents are imported before part two). D166: question
  29, `keepOpening` uses the dreams the mirror was built from, and told dreams added since are kept after the
  corrected ones (Task 6). D167: Task 5's rehearsal is folded into Task 10 (one sitting); Dev holds only invented
  nights and the Cohort 0 app has no journal. The intake refused its first run (the zip holds five documents, not
  four, `documents-not-four`, nothing written); the intake was changed to take five, and its commit staged the deleted
  placeholder first (stage, then check `--staged`).
- Decided under D91, after Opus reviews: the intake refuses more than 256 members or 8 MiB, names that differ only
  in case or Unicode form, a document name with a control or format character, and the placeholder's name, and G2
  refuses any subfolder of `server/instructions/` but `lenses/`; `keepReadings` keeps an opening and calls already
  kept (an opening still at its mirror is dropped), and `keepOpening` leaves no night with no dream (P10); in the
  session, one tap is one send (a second Looks right, answer or Interpret Now meanwhile does nothing, nor a mirror
  edit), a session whose page is gone (Back) keeps, captures and shows nothing of what a request still in flight
  brings, and a sent answer ends the recording and drops what it still hears.
- Question 30 (for the head, with a lean): Draft 2's 31 entries are each their own call with their own file, so they
  do not map onto the interface's six steps (question 19's stop). Lean: the interface's steps become the entries'
  ids when the orchestration is built (part three); `LETTERS` stays empty and no file is handed to a model until
  then.
- D168 (owner): question 31 yes, and question 30 on the lean above (it goes to the head). A session resumed at a
  kept mirror used to take the dreams it found as the ones the mirror was built from, so a dream that arrived between
  the first session and the resume was replaced at "Looks right". `Opening` now keeps the built-from dreams beside
  `mirror` (`built`, one more field in the night file's version 4, written whenever the mirror is, read as none when a
  version-4 file has no such key; docs/workflow.md (c), before Task 10's sitting so it ships with the one storage
  change). `built` holds the told dreams exactly as the night has them (a blank one already on disk included). A
  version-4 file written before the field falls back to the dreams found at resume; none exists outside this
  branch's builds.
- D170 (founder): build the rest of the interpretation journey now, in this branch, and test on the phone once, at
  the end (no more by-eye stops; D91 and D126 apply). (1) Start Interpretation on the typing screen saves what is there
  and goes into the flow for that night; before "I agree", the MP·101 popup. (2) A defect seen on the phone (an unread
  night, one dream recorded by voice, "Preparing questions..." and then the night appeared read): every failed route
  keeps the night unread (tested over real HTTP), "readings" as the very first turn is now a failure, and the cause is
  not reproduced (plan Part 7, question 39). (3) Part two, the close: waits for the import of the Opening and Close
  documents. (4) Part three, the Bedrock adapter: `server/src/bedrock.ts` behind the one interface, switched off
  (`MODELS_LIVE` false), tested against a fake, no new package; the step ids mapped to `steps.json`'s entries
  (`STEP_RUNS`, question 30); `server/scripts/` (`three-models.ts`, `known-bad.ts`, `run.ts`) for the day AWS opens;
  caching off.
- D171 (owner): question 35 yes (`@aws-sdk/client-bedrock-runtime` for `server/scripts` only, installed by the owner
  when AWS opens); question 37: the known-bad fixtures are Interpretation's, written in Draft 2's five documents
  (head's message 37), reaching `server/scripts` through a checked copy (planned, plan Part 8, awaiting the tables'
  format, question 41); question 30 confirmed; The Opening Draft 8 and The Close Draft 5 imported (`acb8df5`;
  C143-I, C150-I). Part two, the close, built at the stand-in level (plan Part 8 and
  `docs/plans/interpretation-flow-close-spec.md`): the night file is version 5 (`band`, `close`, `before`, a
  reading's `kind`), the server's `/reading` answers a band and `POST /reflection` runs the `reflection` step, the
  close lives on the night's page below the readings (the band, the three invitations with Next, Add to Journal, up to
  three reflections, the space, the unread night's space; no Add dreams on a read night). Built to main-path where it
  and The Close differ (the owner's ruling, question 2 gone to Interpretation through Product). Not built: marks
  (question 44), the heard read-back, the shimmer, the late telling, the cap note, counts across dreamers, anything
  needing a model.
- D177 (head's messages 40 to 42; owner's ruling), built so far: step A's cut to message 41's check: one text only (the
  recording as sent, which is the kept text; `mirrorSearchText` stays the one function to align); each start is
  tried alone and a failing start is ignored while the others stand (it was: one bad start ignored the recording's
  whole split); a start is found exactly once, code point for code point except that any whitespace run matches any
  whitespace run, never at the text's first character, just after whitespace, after the previous accepted cut; no
  end-of-word rule; the cut is immediately before the start; a start that leaves a blank part before it is ignored;
  the boxes must still hold the recording's words exactly (blanks aside) or the recording stays whole. The key
  `starts` is confirmed (message 40). Waiting for the owner's re-intake (the new Draft 2 zip): A's exact check in its
  `steps.json` entry (to compare with the above), step B's operations and fixtures N21 to N24, which come with the
  zip's `docs/model-work-opening-draft-2.md`; the scenery lists (TECH·9) are in a lists file not yet imported. Not
  built: step B's ops, Y's lists, and item 5 (a night where no tradition can be drawn: question 54).
- D177, step B's plumbing (head's message 42; built from the copied `B.md` and `steps.json` B): `POST /correction`
  (`server/src/correction.ts`) takes `{lang, dreams, utterance}` and answers `{ops, unapplied, usage}`, one call on the
  mirror's step with `B.md` alone (`instructionOfLetter`); the server checks each op's shape only, and an answer of any
  other shape gives no op and the utterance whole as `unapplied`; the stand-in does the same; the log events are
  `correctionGiven`, `correctionRefused`, `correctionFailed`. The phone (`app/lib/readings/correction.dart`,
  `opening.dart`): `postCorrection` reads the answer strictly; `applyOps` checks and applies each op on its own, in
  order, on the list as it stands, and a failing one's text is unplaced (split, insert and the anchor share one matcher
  with step A's cut; an insertion adds a single space only beside a non-space; nothing is cut inside a mark or a
  joined emoji); `Session.correct(utterance)` sends the mirror's boxes, keeps the new ones, and gives back the words left
  unplaced, the model's first. Not built: any screen (the mirror has no utterance field, line or microphone: question
  59), the `add` op (every `add` shows its text unplaced: question 57), fixtures N21 to N24 (question 60). Guesses to
  confirm: questions 56 and 61. The review (D91, one loop): no word is lost; fixed: a huge dream number in an op
  (the server now takes safe integers only), the model's `unapplied` and a failing op's text shown as the dreamer's
  only when they were said (else the utterance whole, once), a replace that changes a word edge refused; asked of the
  head: an anchor ending inside a word (62), a replace that wipes a dream (63). Counts: server 342 tests, app 1250
  tests; server rows S404 to S441, app rows A1472 to A1575 (A1486 dropped), targeted runs only.
- D177, head's message 43 (answers to 56 to 64), built: (56) step B's dream numbers are the shown list's: the phone
  carries each box's origin numbers through split (both halves keep them), merge (the union) and move, so a number
  finds its box or boxes; a text anchor must occur once across all of them, a merge joins the last box of the first
  number to the first box of the second and they must be side by side, a move needs one box (`to`: a position in
  the current list: still a question); (57) `add` appends verbatim at the end of dream n (null: the night's last
  box) with a joining space only where needed, never a new dream, behind `addIsApplied = false` (until B.md states
  it; `applyOps(..., applyAdd:)` runs it in tests), so every add still shows unplaced; (58) `correction` is a step
  of its own with step id and stand-in, `STEP_RUNS` is mirror: A, correction: B, each call gets only its own
  files, and a live call of a step with instruction files that was given none fails closed (`no-instructions`);
  (61) cuts and insertions only at character boundaries: not inside a mark, a joiner (also the non-joiner), a skin
  tone, a tag character, a surrogate pair, a flag (the cut between regional indicators), a Hangul vowel or final
  jamo, and not where new text that starts with a mark or ends with a joiner would join old text; no package, so
  Indic and prepended clusters are not looked at (question 66); unapplied words show only if said, else the
  utterance whole, once; (62) an insert anchor must end at whitespace, punctuation or the dream's end; (63) a
  replace whose old text is all of a dream's words is refused (a heuristic: `alpha beta`, then `gamma`, in two
  replaces can still empty one); (64) a replace that changes whitespace at its edges is refused. (60) The second
  intake, `tool/import_draft2_fixtures.sh`, copies each document's fixtures section and known-bad section
  byte-exact into `server/scripts/draft2/` with `FINGERPRINTS.txt` under the same checked zip; G2, G0 and G4 know
  the folder; headings found by ATX hash or by underline, a section by its heading's level; ambiguity refuses.
  Not yet: fixtures N21 to N24 and the known-bad tables as tests, which wait for the owner's run of that intake.
  The review of these (D91, one loop) fixed: cluster cases above, setext headings in the intake, the live-call
  check. Note: the new stand-in model sits before the Claude names, so the Claude models' places in the
  `modelUsage` log move by one (nothing live).
- D178 (owner: no `characters` package now, English and Swedish only (question 66); Model Work's fixtures are
  invented (68); merge with version 5, no journal on the Cohort 0 app yet; head's messages 44 and 45), built: (65)
  one step id per letter everywhere: `LETTER_STEPS` (C D E F G I J, K L N O P Q, W X, U-read, U-unread and the eleven
  checks) are steps of the one interface after the old eight (no logged place moves), each with a stand-in and one
  setup entry, `STEP_RUNS` runs the letter itself; the group names (opening, readings, checks, recurrence,
  reflection) stay as the places the routes call until the orchestration calls the letters and run none, and every
  step but the curated scenery takes instruction files (`takesInstructions`, so a live call with none fails closed);
  `checkLetters` refuses a letters table that gives one step two letters; a file is named by its stem (`A`,
  `A-check`, `U-read`) and `LETTERS` maps each stem to its one step (the Opus review's finding: the check and
  reflection steps could not get their own files). (67) The phone applies B's ops in a fixed order: every move
  first, all of them against the list as shown (the moved dreams take their places, the others fill the places
  left; two moves claiming one place are both refused: question 74), then replace, insert and add, then split and
  merge, each number mapped through what came before; a dream named in more than one move has every move refused;
  a merge naming a dream a split names is refused; an add with no number respects a blocked last dream. (69, 45) Empty means no letter or digit left: an op that
  would leave a box empty is refused with every later op on that dream (its words unplaced); the whole-dream test is
  gone, judged on the result; a replace's old must start and end at word boundaries, neither old nor new begins or
  ends with whitespace, and an empty new removes old and one adjacent space (the one before it, else the one after:
  question 70). The flag test was dropped (unreachable now). N21 to N24 are tests (`draft2_cases_test.dart`) that
  read the checked copy in `server/scripts/draft2/` (`draft2_fixtures.dart`; the mutation runner's copies carry the
  folder). Not yet: B aligned to its `exact_check`, N25 and N26, and the known-bad tables as tests: they wait for
  the owner's re-run of both intakes on the zip of message 45. Rows: A1624 to A1650 new; A1571, A1572, A1611, A1612,
  A1618, A1619 went with their code, and A1519, A1582, A1583, A1584, A1586, A1595, A1627, A1637, A1643 are
  equivalent now (noted in `app_mutations.py`); S453 to S462 (S388, S217, S218 dropped with the code they broke).
- D178, head's message 45 (the second zip, both intakes re-run: cafb656; B.md and B's `exact_check` read): the second
  intake copies each document's whole "## 6. Tests" section byte-exact (the known-bad tables sit inside it under
  bold labels, so the separate known-bad kind is gone) and records `# none:` or, for a document that points to
  `review/fixtures.md`, `# waiting:` (no error); G2 knows both lines. `FINGERPRINTS.txt` in `server/scripts/draft2/`
  was brought to that line format by hand (hashes unchanged), so the owner's re-run should leave no diff. B is
  aligned to its `exact_check`: a merge joins dream m's text onto the end of dream n wherever each sits (N26;
  the neighbour rule is gone), `add` with no number is the last dream as shown, and N25 (emptying) and N26 are
  tests in `draft2_cases_test.dart`, with N21 to N24, read from the copy. `server/scripts/known-bad-table.ts`
  reads the known-bad tables from the copy and a test proves every check has at least one output; the checks' tails
  and fail markers are Interpretation's and unwritten (question 78). The review (D91) of the first part found: two
  moves of different dreams were read in the shifted list, the check and reflection steps could not get their own
  files, an add with no number got past a blocked dream: all fixed. Rows: A1651 to A1655 and the rows named in
  `app_mutations.py`'s note, S463 to S466, the copier's guard rows rewritten (known-bad rows out, waiting rows in).
- D175 (owner): a hold on the empty space after a short last line lifts the box; a hold counts as on the words only
  where a letter of its line is (A1449 to A1451; A1427 dropped, equivalent).
- D176 (head's message 39 replaces message 38's offsets; owner's ruling): step A's splits are phrases, not offsets.
  `/mirror` answers `splits: [{recording, starts: [phrase, ...]}]` only when there are some (the key is mine: the
  message gave none; question 52); `starts` are the first five to eight words of each dream after the first in a
  recording, verbatim, and the server checks the shape only (non-blank strings, at least one) and passes them on; the
  stand-in gives none. The phone finds each phrase exactly once in the recording's text, after the previous cut (so
  not at the text's start, and out of order is ignored), beginning just after whitespace and ending before whitespace
  or the end, and cuts before it; each part is trimmed (only whitespace is lost); a phrase not found, found more than
  once, out of order, blank, with a space at its edge, or one that leaves a blank part, ignores that recording's whole
  split, never a guess. The text it searches is one named function, `mirrorSearchText` in
  `app/lib/readings/opening.dart` (the recording as sent today), and `cutMirror` takes it as a parameter, so a test
  proves the cut searches that text; align it when The Model Work states what A receives with respect to the filler
  rule. The review of D175 and D176 (D91, one loop): no word can be lost, duplicated or reordered; the cut now also
  keeps a result only when its boxes hold the recording's words exactly (blanks aside), so a later search text that
  differs from the words cannot lose any, and a phrase may not fall inside the one before. A hold between lines of
  words was checked and is not a defect (the glyph boxes of neighbouring lines meet). The invented three-dreams telling has its expected phrases in `server/test/scripts.test.ts`. MP·35 in two
  parts is queued for Product's weekly batch.
- D174 (owner; head's message 38): (1) a mirror box lifts after a 0.4 s hold anywhere but on the text itself (the tag,
  the padding, the margins); a hold on a word selects text as iOS does, so the scissor's caret placing works; no grip
  mark. (D175, owner: the empty space after a short last line is not text, so a hold there lifts the box; a hold counts as
  on the words only where a letter of its line is.) MP·35 goes to the head to be filed in two parts
  (move up, move down); the zero-width-space workaround stays until then. (2) (Superseded by D176: phrases, not offsets.) Step A's splits: `/mirror` answers
  `{dreams, usage}` and, only when step A gave any, `splits: [{recording, after_char: [...]}]`, offsets only, shape
  checked on the server and passed through (the stand-in gives none, so it leaves the key out, and a phone built before
  D174 still reads the answer). The phone validates (each offset a Unicode code point index inside its recording, on
  whitespace, increasing, every part non-blank, the read-back equal to the words sent; one bad offset and that
  recording's split is ignored whole), cuts, and shows one box per dream; `built` stays the told dreams, so D169's
  resume rule holds. An invented night with three dreams in one recording ("and then I had another dream") is last
  in `fixtures/invented-nights.json` for the three-model script. Open for the head: the offset unit is pinned on the
  phone only (code points); A's instructions must say it (R7). The review's other notes: a long press now leaves a
  word selected, and the scissor then cuts at the word's start; a combining mark on a space moves to the next box.
- D173 (founder's phone test): (1) every text input uses one white field look (`app/lib/design/field_look.dart`; the
  typing screen and the search keep their pill corners, Feedback its Settings-grey edge, D154; the keyboard check is a
  developer diagnostic); (2) the mirror's boxes are white and reorder by a 0.4 s long press and drag (a page that
  scrolls while a box is dragged); the up and down icons are gone, the VoiceOver path being a move-up and a move-down
  action on each box named by MP·35's handle (one name for both: open question whether MP·35 is filed in two parts);
  (3) Interpret Now lands on that night's page at the top of the readings, from the night's page and from the typing
  screen; (4) after Next the close's field is empty, and words typed after Next are kept. Open for the owner: holding
  a finger in a box now lifts the box instead of selecting text (the 0.4 s hold wins over iOS's long-press): hold area
  the whole box (as built) or the tag only.
- D169 (owner): question 32 on the lean. A dreamer who edits a told dream on the night page while the mirror is
  paused (or whose recording's words arrive meanwhile) used to end with both the mirror's version and the edit. A
  resumed session whose night's told dreams are no longer the ones the mirror was built from now asks the mirror
  again from the current dreams (the mirror's corrections are lost, no word is); a kept mirror with no built-from
  dreams (a file written before the field) resumes as it is. A dream that arrives while one session stays open is
  still kept after the corrected ones (D166). Banked notes of the reviews: some keep calls throw `ArgumentError` instead of returning; `keepOpening` on a
  read night silently ignores its input; turn order and a bridge with both a line and an image are not checked when
  a night is decoded; `Stage.gone` and `Stage.nothing` show a blank page with only Back; the readings arriving but
  not kept leave the opening in the night, so the readings are asked again on return; if Life Context's capture
  throws after the readings are kept, the page stays on its waiting line; a recording that fails to start after it
  was cancelled is kept from clearing a newer one's handle by one condition (`mine == _voiceGen`) that no test
  proves (a test of it could not be made to fail without it, D91's two loops).

## Rulings during anthropic-api

- D179 (founder): the readings run on Anthropic's own API for Cohort 0 only, behind the one model interface and one
  server setting; Bedrock is refused for now and stays switched off; SoulDreams Dev and the founder's app may use it,
  the testers' build never.
- D180 (owner): a separate Cohort 0 deployment, the only one holding Anthropic's key and the permission to read it;
  the lean `"us"` for inference; the founder applies for zero data retention; the orchestration is the next branch.
- Head's message 46 (answers 49 and 50): D179 and D180 are an exception to C3-T 2c, 2d and 2l for Cohort 0 only;
  THE GATE gains Anthropic's data processing terms (C4-T item 3), built as a gate; A returns its splits alone; effort
  levels on both adapters, the values provisional. Head's message 47: A's `recording` counts from 1.
- D181 (owner): Soniox's and BFL's keys are shared by both servers; Cohort 0's feedback reader comes in the
  orchestration branch; Dev's define file is `~/.soul-dreams/recording-dev.json`, carrying the Cohort 0 beta key.
- The owner's answers to the plan's questions: the workspace `souldreams-cohort0` (geo US, data residency Allowed `us`
  only, Default `us`) and a spend limit of USD 50 a month (question 14), set in the Console on 2026-11-30.
- D91 applied to the Opus review of the deployment split and the adapter (one test gap, THE GATE checked across
  `lib/`; two loops, `a97897b` and `d1a682f`), and to the defect the by-eye look found (`1a57993`).
- The owner's word for the switch (Task 12), 2026-11-30: `COHORT0_MODELS` is `'anthropic'`; THE GATE stays shut.

## Rulings during orchestration

- D184 (owner, standing): a test name or mutation-row fragment that G4 refuses (twelve words or more) is shortened,
  keeping its meaning, in the task's own commit, and any later block that rewrites those lines is adjusted; the guards
  run on the staged files before every commit; the hook is never bypassed; the departures are in the plan's Part 8.
- D185 (owner, standing): every wait and every long-running job has a time limit. Long jobs run as tracked background
  jobs that report their exit, never an unbounded wait loop; each is given an expected duration, and if it runs past
  twice that, it is stopped, checked and reported before any retry.
- D199 (head's message 63, Interpretation): the instructions N, N-check (N1 to N23), P, P-check, U-read, U-unread and
  both U checks were rewritten and came in at b31e080. The build now holds the exact checks they name, the hidden
  grounding, the rule ids with the recomposition, and U-unread-check; the plan's Part 9 lists them.
- D200 (owner, question 28): an unread night whose opening has begun shows the turns so far on its page, the app's
  questions and the dreamer's bubbles, in order. A reflection with nothing to respond to, or left out after its second
  try, shows nothing and is not one of the three (no stand-in, no W22).
- D201 (owner, on questions 29 to 36 of orchestration-questions-3; head's messages 63 (resent) and 64): a stored
  reflection with no text shows nothing, never W22 (Q29); the paragraph for the image's own dream names the image
  (Q30); U's request carries the night's inventory words so the first-person floor's exemption works (Q31);
  U-unread-check on Opus until Model Work's next zip (Q34, head's 64.2). The new zip (65bbf4e) brings the concepts
  (a hidden `concepts` field in N, P and U-read, checked by rule), Opus in setup B for N-check, P-check and U-check, a
  reflection with no ceiling of words or quotations, and a U-unread that names no tradition and no concept; the
  build holds all of it (plan Part 9). Questions 32, 33, 35 and 36 stand on my leans.
- D202 (founder, 2026-12-17; head's message 65, Product message 39; the number is proposed by the build): the screens
  of the rounds and of the close. The opening is up to three rounds, each one app turn with its three questions
  numbered 1, 2, 3 and one answer in the dreamer's own bubble; Interpret Now is visible at every point and every
  question is skippable. On a night of several dreams each reading carries a small label under its tradition's name
  naming its dream ("Dream {n}", a pending line, MP·110 proposed); a one-dream night shows none, and nothing shows
  rank. After the reflection the close shows three reflective questions numbered 1, 2, 3, the answer field still open
  and Add to Journal in its place. Of an earlier night only the phone's own match leaves the phone: the returning word
  as the dreamer spelled it there, and its date or dates, never an account, an answer or a composed line; nothing of
  recurrence is stored off the phone. The night file's format version 6 is this branch's one storage change and holds
  the rounds' and the questions' fields (plan Part 10).
- D203 (founder, 2026-12-17; head's message 65a, Product message 40): every answer after the three reflective questions
  gets a response that spends none of the three reflections and has no cap; the field stays open and unmarked, and
  nothing counts, prompts or marks what is left. W21's second state ("The app's part is done") and its unread-night
  form, and W23's read-night and unread-night lines, are retired from the screen; W21 keeps "The app will still
  respond" while reflections remain and "This has been entered into the Journal" after Add to Journal.
- D204 (head's message 66, Model Work's zip ef24fb85, committed 9d7a452): the model side of D202 and D203. E composes
  three numbered questions with their kinds and an optional plain acknowledgement; round 1 always, rounds 2 and 3 only
  after an answer beyond "I don't know", E saying it brought something new and E returning a round; Interpret Now ends
  the rounds; the bridge runs only if no round asked a bridge question. V composes the three reflective questions (read
  nights only, nothing shows if V fails twice), placed after the first reflection shown or, with none, after the close's
  invitations; every write after them gets a U-read response given the questions it answers. steps.json's `payload_never`
  is enforced. E-check, V-check and both U checks run on Opus in setup B.
- D205 (owner, on question 76): the phone stops sending Life Context's kept lines on every request until a step uses
  them (data minimisation; kept words stay out until Interpretation's check). They stay stored; nothing sends them.
  MP·111 (MP·68's first sentence, pending) stays as approved and describes the future state.
- D206 (owner, on question 74): if the three reflective questions were never received (app killed, network), they are
  asked for again the next time the night's close opens, once; the ask is counted before the request goes
  (`questionsTries` in the close, an optional key of version 6). None from the server ends it.
- D207 (owner, on question 79, option (a)): MP·110 is filed as the word alone, "Dream" / "Dröm" (a pending line holds
  no slot); the label under a reading's tradition is that line, a space and the dream's number from 1. Its words show
  in SoulDreams Dev only, its handle elsewhere.
- D208 (owner, 2026-12-21; head's message 69): Apple's paid enrolment is pending. The founder's Cohort 0 app
  (`app.souldreams.founder`) is unlocked and installed on the free personal team for now, and moves to the paid team
  once enrolled; the steps (signing on the free team, the 7-day profile, each re-signing installing over the app and
  never deleting it, and the move to the paid team with a founder export of every night first) are given when the
  gate's entry is pushed.
- The pruned set (head's messages 73 and 74, zip ade5acde; the build had proposed the number D209 for it, which the owner's ruling below took). F, G, I, L, O,
  P and Q retire with their checks; E, N, D (MP·21 only), U-read and V take the new schemas and the floors; the plain
  possibility (`grounding_due`) follows V; a night whose first opening call answers readings goes straight to them
  (Q63); an opening begun under the old turn kinds restarts at the mirror (Q75); the close is one invitation with every
  write answered; kept words go to N, U-read and V with Life Context on. The questions are numbers 91 to 113 of
  `orchestration-questions-7.md`.
- D209 (owner, 2026-12-22; question 91): N's hidden grounding follows head's message 61 item 2 exactly: the recorded words
  it stands on, verified verbatim against the account. The check that the span stands inside the image's own word
  (`grounding_span_not_inside_the_image`, 62 of the 65 exact refusals in the diagnosis of the six nights, five of which
  showed no reading) is dropped; the span must still be words of the image's own dream (`403cc2e`).
- D210 (owner, 2026-12-22; question 121): in the founder's build the pending lines show their words (Cohort 0 is the
  owner alone); the testers' build keeps the handles. The words generator's pending template and its tests changed; the
  owner makes `pending.g.dart` with `founder-pending-words.sh`.
- D211 (owner, 2026-12-22; question 122): before the move to the paid team the app gets a restore from the export, so
  that a forced delete never loses nights; planned as the next short branch after this merge
  (`docs/plans/restore-from-export.md`), not built on `orchestration`.
- D212 (founder ruling, 2026-12-22): every night with an image shows the three top-ranked readings; no check hides a
  reading. Not yet in the deployed server: first a practice test (`server/scripts/practice-test.ts`, above), whose
  readings the owner reads against the original practice's.

- D213 (founder ruling, 2026-12-25): a night is one conversation with one Opus model, run from one instruction text. It
  replaces the separate opening, ranking, reading and close steps, and every model check on them. The mirror's splitting
  and corrections stay; nothing hides a reading or a reply; a technical failure is tried twice more, then said plainly;
  Life Context stays out of the first version. The plan: `docs/plans/one-conversation.md`.

## Documents as last imported

Imported by the owner in branch `c19p-import` (C19-P: the register, the Design System and Product's record), at the
documents repository's `8a92a57`; before it, at the documents repository's `ac3a013`, in branch `redesign-b` (C18-P and C160-I); the
others unchanged since C17-P's import (`d8d71c3`, branch `c17p-import`). The ordinal
is the owning department's filing. Each line: path, ordinal, first 12 hex digits of the sha256, as in
`docs/source/SOURCES`.

- `app/assets/words/founder-lists-for-technology.md`, C13-P, `4326cfcc5cb8`
- `app/assets/words/places-register.csv`, C19-P, `013289928989`
- `docs/source/design-system.md`, C19-P, `1a07ffc3c3fb`
- `docs/source/experience-map.md`, C16-P, `3c8878f6f03b`
- `docs/source/how-the-ai-appears.md`, C17-P, `80618ad95378`
- `docs/source/interpretation-change-record.md`, C160-I, `57644c167efb`
- `docs/source/main-path.md`, C16-P, `6d503665ef9e`
- `docs/source/product-change-record.md`, C19-P, `505abf1c8ae1`
- `docs/source/product-principles.md`, C16-P, `1f8992a7ec51`
- `docs/source/requirements-list.md`, C11-P, `22f742c740ab`
- `docs/source/technical-answers.md`, C5-T, `c6b1d05a56a0`
- `docs/source/technology-change-record.md`, C5-T, `6499825fde54`
- `docs/source/technology-handover.md`, C16-P, `0f40be6b5c80`
- `docs/source/tester-disclosure-specification.md`, C11-P, `f28b64e16cc8`

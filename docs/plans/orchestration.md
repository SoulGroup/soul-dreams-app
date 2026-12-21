# Plan: every Cohort 0 entry run in order with its check (orchestration)

Branch `orchestration`, from `main` at `7147bb4` (`anthropic-api` merged, its full runs done). Investigation, spec and
plan in one (docs/workflow.md steps 3, 5 and 6), under D91 and D126. Written by Claude Code (Opus) on 2026-12-01.
Governs: **head's message 48 item 4** (GO: every Cohort 0 `steps.json` entry run in order with its check, invented
nights only, THE GATE shut until the founder confirms the data processing terms are saved); the `anthropic-api` plan's
**Part 8** (this branch's outline); Model Work **Draft 2 as imported** (`server/instructions/`, commit `cafb656`) and
**the update in the new zip**; **head's messages 48 and 49**: setup B (Sonnet 5.5 at low effort for A and B, Haiku
5.5 for C, F, W, X and the checks, effort levels on every step from the new `steps.json`, replacing the provisional
`effort.ts`); banked **176 (a)** (outside SoulDreams Dev a malformed usage record is ignored and counted, never failing
a mirror, opening or reading; in Dev it fails loudly); A counts recordings from 1, each start in its own recording,
JSON only; B's two new lines and fixtures N27, N28 and N29 (N29 a read fixture with a known limit, kept in the
three-model plan); **a check stays on Haiku in setup B only if it rejects every one of its known-bad fixtures**, any
that misses one moves to Sonnet; `review/` stays out until Interpretation's quick check returns. Also R1, R2, R3, R4,
R5, R7, R9, R10, R11, R13, R14.

**D182** (owner, 2026-12-01): every Part 4 question addressed to the owner takes its lean: the server's and the
phone's time limits raised for the readings' chain, the server side in the Cohort 0 deploy (15); a per-request cost
ceiling, the Console's USD 50 monthly limit as the backstop (14); recurrence (W, X) off in this branch (7); and 21 to
24. The head's, Product's and Interpretation's questions go out through the Build chat
(`.scratch/for-build-chat/orchestration-questions.md`). Lens Practice (Draft 11, C149-I) and the twelve admitted lens
files (C155-I item 2, as C157-I left them) are imported with Task 1, before Task 2's gate: thirteen rows in
`tool/checks/import_rows.py`, copied whole into `docs/source/`, as The Opening and The Close were (D171).

No implementation in this session; no AWS or Anthropic action by Claude Code. The owner runs the intake, the deploy,
the real runs and the by-eye look (Part 5).

Status.md's first line names `anthropic-api` (2026-12-01, "the full mutation runs (Task 20) and the merge, the
owner's, next"); `main` holds Task 20's rows (`041fc8f`) and `7147bb4`, so the merge is done and only the Status line
was not moved, as at earlier merges. Not a stop.

*No matter where you are on your journey, the steps you take are equally important.*

## Part 0 · What this plan can and cannot prove today (read first)

**The new zip is not readable by Claude Code, by design.** `~/Downloads` is outside the sandbox, and the intake
scripts say "Claude Code never reads the zip (R6; R7)". The new `steps.json`, `A.md`, `B.md` and the Opening document's
fixtures (N27 to N29) exist in this repository only after the owner's intake (Task 1). Every task whose code reads the
new table's values (the effort per step, setup B, the request layouts if they are now exact) is therefore **specified
here, test-first, with its files, tests and mutation rows, and its exact block is written in this plan's amendment
after Task 2** (the table's re-read). Writing those blocks now would be building against a table the plan has not seen
(R14: a block that will not apply is a stop, not a guess).

**What is proven now** (Part 6): Task 3, the app's handling of a malformed usage record (176 (a)), which reads nothing
of the new zip: its exact block, replayed on a clean copy, the app's suite green, its 13 mutation rows caught.

**What blocks part of the chain regardless of the zip** (Part 4, questions 1 to 9): the readings' steps K, L, N, O, P
and Q need the twelve lens files (sections 3, 4, 5, 6, 11) and Lens Practice's priority chain, paragraph budget and
seeds, none of which is in this repository; X needs the recurring-image pass document's DECLARES rows, TECH·8 with
REC-4's additions and the earlier nights' anchors (a storage change on the phone); Q needs TECH·5 with C156-I item
31's additions. The plan builds the opening (A to J), the close's lines (D) and the reflection (U) first; the readings'
steps are built when their inputs are imported, and until then `/reading` keeps its stand-in (nothing a dreamer sees
changes, and no step runs half-instructed: `systemOf` refuses any mark left unfilled).

## Part 1 · Spec

### In plain words

Today the Cohort 0 server runs two of Draft 2's thirty Cohort 0 entries for real: the mirror (A) and the correction
(B). Every other screen of the interpretation still shows a stand-in. This branch makes the server run each entry
`steps.json` marks `cohort_0: true`, at the moment its `runs` field names, with its model, effort and output cap from
the table, each answer read strictly as the JSON its file asks for, and each composed or judged answer passed through
its check entry before anything is shown. A check that fails takes the entry's `on_failure` path exactly as the table
states it (compose again once, then the register's stand-in line, or silence, or the route's failure). Every call is
counted and its cost kept beside the night as now. The phone keeps showing what it shows today where the server's
answer keeps today's shape; where the real answer needs a new shape or a new place on a screen, a question goes first
(Part 4), because that changes what the dreamer sees.

### The Cohort 0 entries, in the order a night meets them

From `steps.json` (Draft 2 as imported; the `runs` and `on_failure` fields are quoted by meaning, the table's words
govern). "Screen" is where its output lands on the phone today; "today" is the stand-in it replaces.

| # | Entry (check) | Runs | Reads (the table's `dynamic_tail`) | Output (its file) | On failure | Screen fed | Today |
|---|---|---|---|---|---|---|---|
| 1 | A | Start Interpretation | each recording's kept text | `splits` | invalid JSON: no split; a failed start ignored | the mirror's boxes | live since `anthropic-api` |
| 2 | D (D-check) | Start Interpretation, beside A | the language | six lines: W1, W3, W4, MP21, MP22, W17 | each failing line: its register stand-in | the stood-out, stance and asking turns; the close's three invitations | register stand-ins (`lineOf`; `Asked.line` null) |
| 3 | B | each utterance at the mirror | dreams as shown, the utterance | `ops`, `unapplied` | per its `exact_check` | the mirror (no utterance field yet: Product, Q59 of `interpretation-flow`) | live, reached by scripts only |
| 4 | C (C-check) | after Looks right | the confirmed account, capture layer | `images`, `shape` | compose again once; then "inventory unknown" | none directly: feeds E, G, the one-image rule | none |
| 5 | E (E-check) | each question turn | account with provenance, inventory, shape, stood-out, earlier turns, last answer | `previous` judgement, `next` question | compose again once; then the questions end, `composition_failed` | the question turns | `[STAND-IN · question n]` |
| 6 | F | after the stance answer, or at Interpret Now | the stood-out and stance answers | per answer: asked-about-dream, thanked, asked-what-app-is | "unjudged" | none (the asking's second route; J's trigger) | none |
| 7 | J | the first thanks of the night | the language | AI·10's line | AI·10's stand-in | **no place on a screen yet** (question 12) | none |
| 8 | G (G-check) | after the asking, or at Interpret Now | account with provenance, inventory, answers, stood-out, association flags | markers per image | compose again once; then no markers, score 1 + asking, no W7 | none (the score; W7 not built) | none |
| 9 | W | when tonight is read, beside G | the capture layer only | anchors | compose again once; then no anchor, no series question | none (recurrence; question 7) | none |
| 10 | I (I-check) | after the chain | the image word, its sentences, the other images | W5, or held back | W5's stand-in with the word; held back silently on `should_hold` | the bridge turn | W5's stand-in, image `[STAND-IN · image]` |
| 11 | K | after the chain | each admitted lens's question and condition; candidates; the account | purchase per lens and image | compose again once; then the failed reading (C4-P·6) | none (chooses the traditions) | none |
| 12 | L (L-check) | after K, before the bridge shows | form, image words, other images | W8 or W9 | the register stand-in with the words | **no place yet** (question 12) | none |
| 13 | N (N-check) | after the budget, one per lens, in parallel | the lens's sections; budget; chosen image; unresolved images; account | a reading or a decline (`why`, `paragraphs`) | span failure: once more, then not offered; decline failure: next tradition, else an empty slot | the readings | `[STAND-IN · n]` |
| 14 | O (N-check again) | after every block passes | this block, the others, the image word | one divergence sentence or none | the block stands without it | inside a reading | none |
| 15 | P (P-check) | multi-dream night, a lens with a night account shown | the night's material; the readings shown | the arc | once more; then no arc | the arc, last reading (`kind: arc`) | none |
| 16 | Q (Q-check) | after P; never on the all-declines night | readings and arc; stance; asking | the press, or held back | once more; then not shown, failure recorded | the band's press | `[STAND-IN · press]` |
| 17 | X (X-check) | after the press, when a word and a speaker exist | the speaker's account; the word | W18 | once more; then silent | the band's series question | `[STAND-IN · series question]` |
| 18 | U-read or U-unread (U-check) | each deliberate hand-over, up to three | per its tail | a reflection, or nothing connected | the closed-set stand-in; with no passing response quote, W22 | the close's reflections | `[STAND-IN · reflection n]` |

M is `cohort_0: false` (C156-I ruling 10) and never runs. Nothing from `review/` (Z, Y, N's kept words) runs.

### Which route runs which entries (the server stays stateless)

The routes stay the five the phone already calls; each runs its entries through one new module, `orchestrate.ts`.

- **`POST /mirror`**: A and D side by side, D-check after D. Lean (question 10): the answer gains the six lines, each
  null where D-check failed it (the phone then shows that line's register stand-in, as now).
- **`POST /correction`**: B, unchanged.
- **`POST /opening`**, one call per turn as today: the first call after Looks right runs C (and C-check); each turn
  runs E (and E-check), applies the stop rules of The Opening ("When the questions stop": Interpret Now, or two
  consecutive turns without a new image or a new association, judged by E's `previous`) and returns the next turn;
  after the stance answer F; after the asking G (and G-check), the chain's image and I (and I-check), whose W5 is the
  bridge turn. **The server is stateless across calls**, so the inventory, the shape, E's judgements and the four
  counts must travel with the night: lean (question 11), the answer carries an opaque `state` the phone keeps in the
  opening and sends back, a storage change shipped alone (docs/workflow.md (c)).
- **`POST /reading`**: K, then L and the N calls in parallel, each N-check, O and N-check again, P and P-check, Q and
  Q-check, X and X-check: all inside one request, so the band is fixed with the readings (H5), as now.
- **`POST /reflection`**: U-read or U-unread, then U-check, the closed-set stand-in on failure.

### What the stand-ins become

Each composed line arrives in the place its stand-in holds today, with today's shapes: the stood-out, stance and asking
turns' `line` (D's W1, W3, W4), the question turns' `line` (E), the bridge's `line` and `image` (I), the press and the
series question (Q, X), the reflection's `text` and `quotes` (U, its quotes turned into the sites the phone checks by
finding each verbatim quote in what was sent). A null line keeps the register's stand-in, which `lineOf` already shows.
Three outputs have no shape on the phone today and wait for their questions: N's `why` and `paragraphs` and the
decline (question 13), the arc's `kind` (the `/reading` parser refuses a `kind` key; question 13), AI·10 and W8/W9
(question 12), and the close's three composed invitations (`Asked.line` exists in the night file but nothing fills
it; question 10).

### Cost and token limits per night

Prices per million tokens on Anthropic's own API, US inference (×1.1, `anthropicPrices('us')`): Sonnet 5.5 USD 2.20 in,
11.00 out; Haiku 5.5 USD 0.11 in, 0.55 out. System prompts as imported are 120 to 1,600 tokens each (file bytes ÷ 4,
estimated); a night's tail adds a few hundred to a few thousand.

- **A typical night in setup B** (two dreams, three question turns, two traditions, an arc, two reflections): about
  16 Sonnet calls and 18 Haiku calls. At about 1,800 tokens in and 800 out (thinking at low effort included) a Sonnet
  call costs about USD 0.013, a Haiku call under USD 0.001: **about USD 0.22 a night, 0.26 with retries.** An estimate,
  to be replaced by the first real chain's logged costs (Task 15). Task 17 of `anthropic-api` logged USD 0.116 for 39
  calls of A and B, most on Opus.
- **The worst case is not bounded today.** Each call may use its output cap plus `THINKING_ROOM` (8,000) tokens; a
  Sonnet call at that limit costs about USD 0.10, and the questions have no cap in Cohort 0 (The Opening, "There is no
  cap in Cohort 0 or Cohort 1"). Lean (question 14): a per-request ceiling in the server (calls, tokens out), the room
  for thinking set per effort (smaller at `low`), and the Console's monthly spend limit (USD 50, set on 2026-11-30)
  as the backstop; no per-night cap on the questions (that would change the practice).
- **Caching** (`anthropic-api` question 8): most system prompts are short of the size Anthropic's pages give as the
  least a cache holds for these models (to be read on the page when the table is re-read); lean: stays off, asked
  again when the lens blocks arrive (N's and K's fixed user blocks are the long, repeated text).
- **Time.** `/reading`'s chain is about ten calls one after another (K, N, N-check, O, N-check, P, P-check, Q, Q-check,
  X, X-check), each 5 to 15 seconds at low effort: far past the Lambda's 60 seconds and the phone's 30-second wait
  (`_wait`, `readings.dart:40`). A turn of the opening is two to four calls (E, E-check, one retry). Lean (question
  15): the Cohort 0 stack's timeout raised (the owner's AWS setting) and the phone's wait for `/reading` and
  `/opening` raised to match; streaming (banked B4) later.

### Failure handling

- **A route that fails shows C4-P·6 and writes nothing half** (C127-I I4; `Session._fail`, `opening.dart:575`): the
  night keeps only the dreams as corrected; no turn, reading, band or usage of the session is kept. Unchanged.
- **An entry's own `on_failure` is not a route failure** where the table names a fallback (a stand-in line, silence,
  "inventory unknown", "unjudged", a block without its divergence): the route answers with the fallback and its
  calls' usage, and the dreamer sees exactly what the table says. Only "the failed reading (C4-P·6)" (K) and an
  adapter failure the table does not cover fail the route (502, as now).
- **"Compose again once"** is one further call of the same entry with the same tail (Draft 2 says nothing of adding
  the check's verdict; N alone says "with the error named": question 16).
- **A check's verdict** is read strictly from its file's output (`pass`/`broken`; C-check's `missing`; G-check's
  `fail`; I-check's `should_hold`). What a non-empty `missing` or `fail` does to the entry is not stated: question 17.
- **Usage**: each call's `{step, model, input, output, cacheRead, cacheWrite, cost}` as now, a retry's and a check's
  included. On the phone, a malformed usage record fails the call in SoulDreams Dev and is ignored and counted
  elsewhere (Task 3).

### Life Context Off, honoured

Nothing changes in what the phone sends: `kept` is omitted while Off (`keptFor`, `readings.dart:160`) and read fresh at
each `/opening` and `/reading`. On the server, **no entry's tail takes `kept`**: N's "kept words" line is "only with
Life Context on AND N-kept-words reviewed (not in Draft 2)", and N-kept-words is in `review/`. The orchestrator drops
`kept` before any prompt is built, a test proves no prompt holds a kept sentence whether On or Off (C156-I as C159-I
item 3 reads it; the Opening fixtures' N12).

### The painting's scenery

No Cohort 0 entry of `steps.json` writes the scenery: it belongs to Y, which is in `review/` and stays out. `/painting`
keeps `{}` as its request and the curated placeholder scene (`STAND_IN_SCENERY`); `STEP_RUNS.scenery` stays `[]`.
When Y returns from Interpretation's quick check, its entry (a request carrying something of the night, today `{}`)
is a question of its own (D143, R7).

### What stays switched off

`review/` (Z, Y, N's kept words), M, the kept words in any tail, Y's scenery, the recurrence (W and X) until question
7, AI·10 and W8/W9 until question 12, the holding register (dormant), anything about distress (R9). THE GATE stays
shut: invented nights only, whatever the switch says.

### Worked examples (invented only, R2)

From `fixtures/invented-nights.json` and the copied fixtures (`server/scripts/draft2/`): `two-dreams-en` (a multi-dream
night: A, then D, C, E, G, I; P runs if a lens with a night account is shown), `one-dream-sv` (Swedish: the table is
`"language": "en"`; question 18), `one-telling-three-dreams-en` (A's three dreams from one recording). The Opening's
fixtures N13 (harm told: I holds back), N17 (C fails twice: "inventory unknown"), N18 (G fails twice), N19 (one image),
N20 (E fails twice: `composition_failed`) and N27 to N29 (after the intake) are the orchestrator's exact tests, with
the models replaced by recorded answers.

## Part 2 · Investigation (verified in the code unless marked)

- **The table loader** (`server/src/steps-table.ts`): `parseTable` (:59) keeps `id, role, system, check_step,
  setup_A/B.{model, thinking_budget}, max_output_tokens, cohort_0, inserts_at_build` (as a count); unknown fields are
  ignored, so a new per-setup `effort` would load and be dropped (`settingOf`, :52). Every error is
  `Error('steps-table')`. No count of entries is asserted; `test/steps-table.test.ts:112` ties `STEP_RUNS` to the
  Cohort 0 ids.
- **The system prompt** (`systemOf`, :155): the file split on its role's preface mark, exactly once, else
  `no-preface-mark`; any mark left refuses (`inserts`). Three consequences verified by reading the files:
  `_preface-composing.md` itself carries `⟨_limits.md⟩`, so **every compose entry is refused today**, even N, O, P
  with no inserts; **no check file carries a preface mark**, so every check is refused (`anthropic-api` question 4);
  U-read and U-unread list two inserts but their files carry only the preface mark (the TECH lists are not marked in
  them).
- **Live entries** (`liveEntry`, :165): one entry, Cohort 0, no inserts. `STEP_RUNS` (:111) gives each letter its own
  step; the routes call only the group steps (`opening`, `readings`, `reflection`), whose runs are `[]`.
- **Effort** (`server/src/effort.ts`): `EFFORTS` maps budgets 0, 1024, 2048 to low, medium, high (provisional);
  `THINKING_ROOM` 8,000; at budget 0 Sonnet is sent `between_tools`, Haiku `disabled`, Opus effort alone.
- **The Anthropic caller** (`server/src/anthropic.ts`): `max_tokens` = cap + 8,000; 50-second timeout; 90,000-byte
  request cap (-7); codes -1 to -7; `inference_geo` checked; caching refused (`no-caching`).
- **Costs** are whole millionths (`models.ts:237`, `Math.round`).
- **The routes** (`door.ts`, `handler.ts:68` to `149`): with `deploymentOf(env) === 'cohort0'` and `COHORT0_MODELS ===
  'anthropic'`, `/mirror` runs A and `/correction` B live; `/opening`, `/reading`, `/reflection` answer their
  stand-ins (`test/handler.test.ts:466`). Request and answer shapes: Part 1 above and `opening.ts`, `reading.ts`,
  `reflection.ts`, `correction.ts`.
- **A's recordings**: the server reads A's `recording` from 1 and hands the phone its place from 0
  (`opening.ts:120` to `129`); the phone reads 0-based places (`opening.dart:75` to `86`). As head's message 47.
- **The phone's waits**: 30 seconds for each of connect, send, headers and body (`readings.dart:40`); the painting
  75 seconds.
- **The phone's usage reading**: `ModelUsage.fromJson` (`night.dart:196`) needs seven keys, whole numbers; any record
  not whole fails the mirror, a turn, a correction, a reading or a reflection with -1 in every build
  (`opening.dart:129`, `readings.dart:90`, `close.dart:81`). Only SoulDreams Dev calls a server today (`main_dev.dart:59`
  to `61`); the founder's build calls none (D167).
- **What the phone already takes from the server's answer**: a turn's `line` and `image` (`_nextOf`,
  `opening.dart:167`), shown by `lineOf` over the register's stand-in when null; the readings `{lens, text}` with no
  `kind` (`readings.dart:96`); the band's press and series; the reflection's text and sites.
- **Infra** (`server/infra/stack.ts:86`): one function per stack, 60 seconds, memory not set, function URL buffered.
- **Scripts**: `three-models.ts` skips any entry with inserts (D, J); `known-bad.ts` still sends preface and file as two
  blocks (`filesFor`) and waits for each check's tail and fail marker (`interpretation-flow` question 78); `cases.ts`
  runs N21, N23, N25 through the real routes.
- **Lens files**: `server/instructions/lenses/` does not exist (G10 guards it, `tool/checks/g10_lenses.py`). Lens
  Practice, the recurring-image pass document, TECH·8 and C156-I item 31's additions to TECH·5 are not in
  `docs/source/` or `app/assets/words/` (`founder-lists-for-technology.md` holds TECH·1 to TECH·5).
- **The inserts' sources that are here**: the register's `must` and `never` columns (`places-register.csv`, header),
  TECH·3, TECH·4 and TECH·5 (`founder-lists-for-technology.md`), The Opening Draft 8's "Copy the founder must write"
  items 1, 3, 4 and 5 (`docs/source/the-opening.md:1192`), The Close Draft 5's items 7, 8 and 9
  (`docs/source/the-close.md:1058`).

## Part 3 · The tasks

### Task 0 · Baselines

From the repository root, on `orchestration` with this plan committed:

```
git status --short && git log --oneline -1 && python3 -I -B tool/checks/guards.py | tail -1 ; (cd app && fvm flutter analyze --no-pub | tail -1 && fvm flutter test --no-pub | tail -1) ; (cd server && npm run check | tail -1 && npm test 2>&1 | grep -E '^ℹ (tests|fail)')
```

Expected: nothing from `git status`; this plan's commit; `guards (tracked): all passed`; `No issues found!`;
`+1319 ~9: All tests passed!`; `> tsc -p tsconfig.json`; `ℹ tests 400`, `ℹ fail 0`. Anything else: stop (R14).

### Task 1 · [OWNER] The intake of the new zip (instructions, then the fixtures copy)

_Amended (head's messages 72 to 74): the intake is ONE script, the owner's: both importers, then `modelgen.py --write` and `--check`, the staged guards and the commit (`docs/workflow.md`, "The model's instructions: the intake's last step"). Since message 73 the zip holds seven documents (`documents-not-seven`)._

Paste 1 — Terminal (the path in quotes, as the zip arrived; `$HOME` because a quoted `~` is not expanded):

```
cd ~/Developer/soul-dreams-app && git branch --show-current && shasum -a 256 "$HOME/Downloads/model-work-draft-2.zip" && tool/import_instructions.sh "$HOME/Downloads/model-work-draft-2.zip" 45b2b5ff343caae00fd9c8eeafb2d1f9d26b2983e5d56c2a18bb3b9ba59b3448 "Model Work Draft 2, revised (head's messages 48 and 49)" steps.json && tool/import_draft2_fixtures.sh "$HOME/Downloads/model-work-draft-2.zip" 45b2b5ff343caae00fd9c8eeafb2d1f9d26b2983e5d56c2a18bb3b9ba59b3448 && git status --short
```

Expected: `orchestration`; the hash `45b2b5ff…3448`; `instructions: copied <n> files, recorded 5 documents, skipped <k>
review files`; `instructions: review git status, then commit`; `draft2: copied <m> files from 5 documents` (and
`draft2: waiting for … tests` for the life-context document, as before); `draft2: review git status, then commit`;
`git status` showing `server/instructions/` (at least `A.md`, `B.md`, `steps.json`, `FINGERPRINTS.txt`) and
`server/scripts/draft2/` (the opening's fixtures, `FINGERPRINTS.txt`) changed, nothing else. A `refused` line, a hash
that differs, or a file outside those two folders: stop and bring the line to the Build chat.

Then, if all is as expected, Paste 2 — Terminal:

```
cd ~/Developer/soul-dreams-app && git add server/instructions server/scripts/draft2 && git commit -m "Instructions and fixtures: Model Work Draft 2, revised (head's messages 48 and 49)" && git log --oneline -1
```

The pre-commit hook runs the guards (G2 proves both folders against their fingerprints). The server's tests may then
fail where they assert today's A, B or table: that is Task 2's to read, not the owner's to fix.

**Then the lens import (D182)**, with the documents repository clean and synced. The script is
`.scratch/for-build-chat/lens-import.sh` (git ignores `.scratch/`): it imports Lens Practice at the sha256 C149-I
records, then each of the twelve lens files at its full sha256, computed from the file as committed in the documents
repository and used only when its first eight characters match the prefix C157-I records; any mismatch stops before
that file. Paste 3 — Terminal:

```
cd ~/Developer/soul-dreams-app && sh .scratch/for-build-chat/lens-import.sh && git status --short
```

Expected: for Lens Practice, `import: hash ok, copied docs/source/lens-practice.md` and `import: recorded in
docs/source/SOURCES`; for each lens file, `lens-import: … prefix … matches`, then the same two `import:` lines; at the
end `lens-import: 13 done; review git status, then commit`; `git status` showing `docs/source/SOURCES` modified and the
thirteen new files under `docs/source/`, nothing else. A `STOP` or `refused` line: stop and bring the line (it names a
path and a hash, never a file's text) to the Build chat.

Then Paste 4 — Terminal:

```
cd ~/Developer/soul-dreams-app && git add docs/source && git commit -m "Docs: Lens Practice Draft 11 (C149-I) and the twelve admitted lens files (C155-I, C157-I), imported (D182)" && git log --oneline -1
```

### Task 2 · The table re-read (Claude Code; a gate, then this plan's amendment)

Claude Code reads the newly copied `steps.json`, `A.md`, `B.md` and the opening's fixtures section, runs the server's
suite, and checks each assumption this plan rests on:

1. The entries' ids, roles, files, `check_step` pairs and `cohort_0` flags are those of Part 1's table (M alone off).
2. Each setup gives an effort level per step, in a field the loader can read (`effort`, one of `low`, `medium`,
   `high`, `xhigh`, `max`), and setup B is head's message 48's (Sonnet 5.5 for A and B; Haiku 5.5 for C, F, W, X and
   every check; Sonnet 5.5 for the rest).
3. `request_layout` is either the prose of Draft 2 or an exact form; which, recorded.
4. `A.md` asks for JSON only, recordings from 1, each start in its own recording; `B.md`'s two new lines read.
5. N27, N28 and N29 are in the copied fixtures; N29 is a read fixture.
6. Whether the check files now carry a preface mark (question 4 of `anthropic-api`).

Each assumption that holds is recorded in Part 6; **the amendment** (a new Part 8, appended, committed with this
plan's next version) then gives the exact blocks of Tasks 4 to 14, each proven as Task 3 is. An assumption that does
not hold is listed with what changes, as a question if it is the head's; a server test that the intake broke is
mended in Task 4 (its expectation follows the copied file, never weakened: R14).

### Task 3 · App: a usage record that is not whole (head's message 48; banked 176 (a)) — exact block, proven

**What it does.** Every answer's `usage` is read by one function, `usageOf` (new `app/lib/readings/usage.dart`). In
SoulDreams Dev (`strictUsage: true`, passed by `main_dev.dart` alone) a record that is not whole fails the call with -1,
as today: C4-P·6 for the mirror, a turn or the reading; a silent failure for a reflection. In any other build the live
senders default to `strictUsage: false`: each record that is not whole is dropped, the whole ones kept, and the event
`usageMalformed` logged with the route (0 mirror, 1 turn, 2 correction, 3 reading, 4 reflection) and how many; the
call never fails on usage. A missing `usage` key is still a shape failure in every build (the server always sends it).
The `post*` functions keep `strictUsage = true` as their default, so every existing test stands unchanged.

**Files.** `app/lib/readings/usage.dart` (new); `opening.dart`, `readings.dart`, `close.dart` (one reading each,
`strictUsage` threaded through `post*` and `live*`); `app/lib/core/safe_log.dart` (`usageMalformed`, appended);
`app/lib/main_dev.dart` (`strictUsage: true` on the three senders); `app/test/readings/usage_test.dart` (new, 11
tests); `app/test/journal/pages/journal_home_test.dart` (the three exact lines it already asserts gain
`strictUsage: true`); `tool/app_mutations.py` (rows A1663 to A1675).

**Test-first.** Apply the block's two test files first: `usage_test.dart` does not load (no `usage.dart`) and
`journal_home_test.dart`'s "SoulDreams Dev hands its phone check and recording to the list" fails. Then the rest.

**Run.** `(cd app && fvm flutter analyze --no-pub | tail -1 && fvm flutter test --no-pub | tail -1) ; python3 -I -B
tool/checks/guards.py | tail -1 ; python3 -I -B tool/app_mutations.py --rows
A1663,A1664,A1665,A1666,A1667,A1668,A1669,A1670,A1671,A1672,A1673,A1674,A1675 | tail -1`.
Expected: `No issues found!`; `+1330 ~9: All tests passed!`; `guards (tracked): all passed`; `app mutations: 13 run,
13 caught`.

**Commit.** `App: a usage record that is not whole fails the call in SoulDreams Dev alone; elsewhere it is ignored and
counted (head's message 48, banked 176 (a)); rows A1663 to A1675`.

The block (`git apply` from the repository root):

```diff
diff --git a/app/lib/core/safe_log.dart b/app/lib/core/safe_log.dart
index 63eafc1..197e63b 100644
--- a/app/lib/core/safe_log.dart
+++ b/app/lib/core/safe_log.dart
@@ -168,6 +168,12 @@ enum LogEvent {
   /// The close (D171): the night could not be read as the close opened; the
   /// close stays blank, the page works on.
   closeStartFailed,
+
+  /// A usage record in our server's answer that is not whole, in a build
+  /// that is not SoulDreams Dev (head's message 48; banked item 176 (a)):
+  /// ignored and counted, with the route (0 the mirror, 1 a turn, 2 a
+  /// correction, 3 a reading, 4 a reflection) and how many records.
+  usageMalformed,
 }
 
 abstract final class SafeLog {
diff --git a/app/lib/main_dev.dart b/app/lib/main_dev.dart
index a61aa1b..15230f1 100644
--- a/app/lib/main_dev.dart
+++ b/app/lib/main_dev.dart
@@ -56,9 +56,9 @@ void main() {
   );
   final feedback = liveFeedback(betaKey: const String.fromEnvironment('BETA_KEY'), server: server);
   // Each night's calls' counts and cost kept beside it (head's message 34).
-  final readNight = liveReading(betaKey: const String.fromEnvironment('BETA_KEY'), server: server, keepUsage: true);
-  final openNight = liveOpening(betaKey: const String.fromEnvironment('BETA_KEY'), server: server, keepUsage: true);
-  final reflectNight = liveReflection(betaKey: const String.fromEnvironment('BETA_KEY'), server: server, keepUsage: true);
+  final readNight = liveReading(betaKey: const String.fromEnvironment('BETA_KEY'), server: server, keepUsage: true, strictUsage: true);
+  final openNight = liveOpening(betaKey: const String.fromEnvironment('BETA_KEY'), server: server, keepUsage: true, strictUsage: true);
+  final reflectNight = liveReflection(betaKey: const String.fromEnvironment('BETA_KEY'), server: server, keepUsage: true, strictUsage: true);
   const read = bool.fromEnvironment('PREVIEW_READ') ? allRead : isRead;
   final painter = Painter(livePainting(betaKey: const String.fromEnvironment('BETA_KEY'), server: server));
   // The keyboard check (D50 1): only in a build made with
diff --git a/app/lib/readings/close.dart b/app/lib/readings/close.dart
index aa3a6a6..b00b88d 100644
--- a/app/lib/readings/close.dart
+++ b/app/lib/readings/close.dart
@@ -31,6 +31,7 @@ import '../journal/journal.dart';
 import '../journal/night.dart';
 import '../journal/night_rules.dart' show isEmptyText;
 import 'readings.dart';
+import 'usage.dart';
 
 /// A reflection's answer: its paragraph, null for the empty case (W22),
 /// which quotes nothing; the sites it quotes; the call's counts where kept.
@@ -75,37 +76,48 @@ Quote? _siteOf(Object? x, Map<String, Object?> body) {
 }
 
 // The answer in [json] to [body], or null when it is not a whole
-// reflection or the empty case, and a list of whole calls.
-ReflectAnswer? _reflectionOf(Object? json, Map<String, Object?> body) {
+// reflection or the empty case, and its calls (usage.dart; [strict] as there).
+ReflectAnswer? _reflectionOf(Object? json, Map<String, Object?> body, {required bool strict}) {
   if (json is! Map<String, Object?> || !setEquals(json.keys.toSet(), _answerKeys)) return null;
-  final calls = json['usage'];
-  if (calls is! List<Object?>) return null;
-  final usage = [for (final c in calls) ModelUsage.fromJson(c)];
-  if (usage.contains(null)) return null;
+  final usage = usageOf(json['usage'], UsageRoute.reflection, strict: strict);
+  if (usage == null) return null;
   final r = json['reflection'];
-  if (r == null) return (text: null, quotes: const <Quote>[], usage: usage.cast<ModelUsage>());
+  if (r == null) return (text: null, quotes: const <Quote>[], usage: usage);
   if (r is! Map<String, Object?> || !setEquals(r.keys.toSet(), _reflectionKeys)) return null;
   final text = r['text'];
   final sites = r['quotes'];
   if (text is! String || text.trim().isEmpty || sites is! List<Object?>) return null;
   final quotes = [for (final q in sites) _siteOf(q, body)];
   if (quotes.contains(null)) return null;
-  return (text: text, quotes: quotes.cast<Quote>(), usage: usage.cast<ModelUsage>());
+  return (text: text, quotes: quotes.cast<Quote>(), usage: usage);
 }
 
 /// Sends [body] to [server]'s /reflection; completes with the reflection
-/// or the empty case (200).
-Future<ReflectAnswer> postReflection(Uri server, String betaKey, Map<String, Object?> body) async =>
-    _reflectionOf(await postJson(server, 'reflection', betaKey, body), body) ?? (throw const ReadingFailure(-1));
+/// or the empty case (200). A usage not whole fails it only when
+/// [strictUsage] (usage.dart).
+Future<ReflectAnswer> postReflection(
+  Uri server,
+  String betaKey,
+  Map<String, Object?> body, {
+  bool strictUsage = true,
+}) async =>
+    _reflectionOf(await postJson(server, 'reflection', betaKey, body), body, strict: strictUsage) ??
+    (throw const ReadingFailure(-1));
 
 /// SoulDreams Dev's own: our server, with the build's beta key; with no
 /// server or a beta key not of its shape, every reflection fails (-2). The
-/// call's counts are given only when [keepUsage].
-ReflectSend liveReflection({required String betaKey, String server = Hosts.server, bool keepUsage = false}) {
+/// call's counts are given only when [keepUsage]; a usage not whole fails
+/// it only when [strictUsage] (SoulDreams Dev's; usage.dart).
+ReflectSend liveReflection({
+  required String betaKey,
+  String server = Hosts.server,
+  bool keepUsage = false,
+  bool strictUsage = false,
+}) {
   final on = server.isNotEmpty && _betaShape.hasMatch(betaKey);
   return (body) async {
     if (!on) throw const ReadingFailure(-2);
-    final a = await postReflection(Uri.parse(server), betaKey, body);
+    final a = await postReflection(Uri.parse(server), betaKey, body, strictUsage: strictUsage);
     return keepUsage ? a : (text: a.text, quotes: a.quotes, usage: null);
   };
 }
diff --git a/app/lib/readings/opening.dart b/app/lib/readings/opening.dart
index 57b51f2..6eb7116 100644
--- a/app/lib/readings/opening.dart
+++ b/app/lib/readings/opening.dart
@@ -24,6 +24,7 @@ import '../journal/night.dart';
 import '../words/lines.g.dart';
 import 'correction.dart';
 import 'readings.dart';
+import 'usage.dart';
 
 /// Step A's split of the recording at [recording] into its dreams (D176;
 /// head's message 39): [starts] are the first words of each dream after the
@@ -126,12 +127,6 @@ Map<String, Object?> openingRequest(Night night, List<String>? kept) => {
   'kept': ?kept,
 };
 
-List<ModelUsage>? _calls(Object? x) {
-  if (x is! List<Object?>) return null;
-  final usage = [for (final c in x) ModelUsage.fromJson(c)];
-  return usage.contains(null) ? null : usage.cast<ModelUsage>();
-}
-
 // Step A's splits in [x]: those of their shape (head's message 41), a split of
 // another shape dropped alone; none when [x] is not a list. Never a refusal of
 // the mirror (D174).
@@ -146,15 +141,21 @@ List<MirrorSplit> _splitsOf(Object? x) {
 }
 
 /// Sends [body] to [server]'s /mirror; completes with the read-back, one
-/// whole dream for each sent, and step A's splits as given.
-Future<MirrorAnswer> postMirror(Uri server, String betaKey, Map<String, Object?> body) async {
+/// whole dream for each sent, and step A's splits as given. A usage not
+/// whole fails it only when [strictUsage] (usage.dart).
+Future<MirrorAnswer> postMirror(
+  Uri server,
+  String betaKey,
+  Map<String, Object?> body, {
+  bool strictUsage = true,
+}) async {
   final json = await postJson(server, 'mirror', betaKey, body);
   final sent = body['dreams'];
   if (json is! Map<String, Object?> || !setEquals(json.keys.toSet()..remove('splits'), _mirrorKeys)) {
     throw const ReadingFailure(-1);
   }
   final dreams = json['dreams'];
-  final usage = _calls(json['usage']);
+  final usage = usageOf(json['usage'], UsageRoute.mirror, strict: strictUsage);
   if (usage == null || dreams is! List<Object?> || sent is! List<Object?> || dreams.length != sent.length) {
     throw const ReadingFailure(-1);
   }
@@ -179,25 +180,32 @@ Future<MirrorAnswer> postMirror(Uri server, String betaKey, Map<String, Object?>
   return null;
 }
 
-/// Sends [body] to [server]'s /opening; completes with the next turn.
-Future<NextAnswer> postOpening(Uri server, String betaKey, Map<String, Object?> body) async {
+/// Sends [body] to [server]'s /opening; completes with the next turn. A
+/// usage not whole fails it only when [strictUsage] (usage.dart).
+Future<NextAnswer> postOpening(Uri server, String betaKey, Map<String, Object?> body, {bool strictUsage = true}) async {
   final json = await postJson(server, 'opening', betaKey, body);
   if (json is! Map<String, Object?> || !setEquals(json.keys.toSet(), _nextKeys)) throw const ReadingFailure(-1);
   final next = _nextOf(json['next']);
-  final usage = _calls(json['usage']);
+  final usage = usageOf(json['usage'], UsageRoute.opening, strict: strictUsage);
   if (next == null || usage == null) throw const ReadingFailure(-1);
   return (next: next.$1, usage: usage);
 }
 
 /// Sends [body] to [server]'s /correction; completes with the operations as
 /// given, the words left and the call. An answer of another shape, a
-/// malformed operation included, is -1 (the server never sends one).
-Future<CorrectionAnswer> postCorrection(Uri server, String betaKey, Map<String, Object?> body) async {
+/// malformed operation included, is -1 (the server never sends one). A
+/// usage not whole fails it only when [strictUsage] (usage.dart).
+Future<CorrectionAnswer> postCorrection(
+  Uri server,
+  String betaKey,
+  Map<String, Object?> body, {
+  bool strictUsage = true,
+}) async {
   final json = await postJson(server, 'correction', betaKey, body);
   if (json is! Map<String, Object?> || !setEquals(json.keys.toSet(), _correctionKeys)) throw const ReadingFailure(-1);
   final list = json['ops'];
   final unapplied = json['unapplied'];
-  final usage = _calls(json['usage']);
+  final usage = usageOf(json['usage'], UsageRoute.correction, strict: strictUsage);
   if (list is! List<Object?> || unapplied is! String || usage == null) throw const ReadingFailure(-1);
   final ops = [for (final o in list) opFromJson(o)];
   if (ops.contains(null)) throw const ReadingFailure(-1);
@@ -206,21 +214,27 @@ Future<CorrectionAnswer> postCorrection(Uri server, String betaKey, Map<String,
 
 /// SoulDreams Dev's own: our server, with the build's beta key; with no
 /// server or a beta key not of its shape, every step fails (-2). The calls'
-/// counts are kept only when [keepUsage] (head's message 34).
-OpeningSend liveOpening({required String betaKey, String server = Hosts.server, bool keepUsage = false}) {
+/// counts are kept only when [keepUsage] (head's message 34); a usage not
+/// whole fails a step only when [strictUsage] (SoulDreams Dev's; usage.dart).
+OpeningSend liveOpening({
+  required String betaKey,
+  String server = Hosts.server,
+  bool keepUsage = false,
+  bool strictUsage = false,
+}) {
   final on = server.isNotEmpty && _betaShape.hasMatch(betaKey);
   Uri at() => on ? Uri.parse(server) : throw const ReadingFailure(-2);
   return OpeningSend(
     mirror: (body) async {
-      final a = await postMirror(at(), betaKey, body);
+      final a = await postMirror(at(), betaKey, body, strictUsage: strictUsage);
       return (dreams: a.dreams, splits: a.splits, usage: keepUsage ? a.usage : null);
     },
     next: (body) async {
-      final a = await postOpening(at(), betaKey, body);
+      final a = await postOpening(at(), betaKey, body, strictUsage: strictUsage);
       return (next: a.next, usage: keepUsage ? a.usage : null);
     },
     correct: (body) async {
-      final a = await postCorrection(at(), betaKey, body);
+      final a = await postCorrection(at(), betaKey, body, strictUsage: strictUsage);
       return (ops: a.ops, unapplied: a.unapplied, usage: keepUsage ? a.usage : null);
     },
   );
diff --git a/app/lib/readings/readings.dart b/app/lib/readings/readings.dart
index 04258b0..a05f1d9 100644
--- a/app/lib/readings/readings.dart
+++ b/app/lib/readings/readings.dart
@@ -20,6 +20,7 @@ import 'package:flutter/foundation.dart';
 import '../core/hosts.dart';
 import '../journal/night.dart';
 import '../life_context/life_context.dart';
+import 'usage.dart';
 
 /// The server gave no readings: its HTTP status, 0 for no answer, -1 for an
 /// answer that is not one to three whole readings, -2 for no server or beta
@@ -82,15 +83,13 @@ Band? _bandOf(Object? x) {
 }
 
 // The answer in [json], or null when it is not one to three whole readings,
-// a whole band and a list of whole calls.
-NightAnswer? _answerOf(Object? json) {
+// a whole band and its calls (usage.dart; [strict] as there).
+NightAnswer? _answerOf(Object? json, {required bool strict}) {
   if (json is! Map<String, Object?> || !setEquals(json.keys.toSet(), _answerKeys)) return null;
   final band = _bandOf(json['band']);
   if (band == null) return null;
-  final calls = json['usage'];
-  if (calls is! List<Object?>) return null;
-  final usage = [for (final c in calls) ModelUsage.fromJson(c)];
-  if (usage.contains(null)) return null;
+  final usage = usageOf(json['usage'], UsageRoute.reading, strict: strict);
+  if (usage == null) return null;
   final list = json['readings'];
   if (list is! List<Object?> || list.isEmpty || list.length > maxReadings) return null;
   final readings = <Reading>[];
@@ -101,12 +100,14 @@ NightAnswer? _answerOf(Object? json) {
     if (lens is! int || lens < 0 || text is! String || text.isEmpty) return null;
     readings.add(Reading(lens, text));
   }
-  return (readings: readings, band: band, usage: usage.cast<ModelUsage>());
+  return (readings: readings, band: band, usage: usage);
 }
 
-/// Sends [body] to [server]'s /reading; completes with the answer (200).
-Future<NightAnswer> postReading(Uri server, String betaKey, Map<String, Object?> body) async =>
-    _answerOf(await postJson(server, 'reading', betaKey, body)) ?? (throw const ReadingFailure(-1));
+/// Sends [body] to [server]'s /reading; completes with the answer (200). A
+/// usage not whole fails it only when [strictUsage] (usage.dart).
+Future<NightAnswer> postReading(Uri server, String betaKey, Map<String, Object?> body, {bool strictUsage = true}) async =>
+    _answerOf(await postJson(server, 'reading', betaKey, body), strict: strictUsage) ??
+    (throw const ReadingFailure(-1));
 
 /// Sends [body] to [path] on [server] with the beta key; completes with
 /// the answer's JSON (200). Not 200: its status; no answer: 0; not JSON: -1.
@@ -145,12 +146,18 @@ Future<Object?> postJson(Uri server, String path, String betaKey, Map<String, Ob
 
 /// SoulDreams Dev's own: our server, with the build's beta key; with no
 /// server or a beta key not of its shape, every reading fails (-2). The
-/// calls' counts are kept only when [keepUsage] (head's message 34).
-SendNight liveReading({required String betaKey, String server = Hosts.server, bool keepUsage = false}) {
+/// calls' counts are kept only when [keepUsage] (head's message 34); a
+/// usage not whole fails it only when [strictUsage] (SoulDreams Dev's).
+SendNight liveReading({
+  required String betaKey,
+  String server = Hosts.server,
+  bool keepUsage = false,
+  bool strictUsage = false,
+}) {
   final on = server.isNotEmpty && _betaShape.hasMatch(betaKey);
   return (body) async {
     if (!on) throw const ReadingFailure(-2);
-    final answer = await postReading(Uri.parse(server), betaKey, body);
+    final answer = await postReading(Uri.parse(server), betaKey, body, strictUsage: strictUsage);
     return keepUsage ? answer : (readings: answer.readings, band: answer.band, usage: null);
   };
 }
diff --git a/app/lib/readings/usage.dart b/app/lib/readings/usage.dart
new file mode 100644
index 0000000..cc9c448
--- /dev/null
+++ b/app/lib/readings/usage.dart
@@ -0,0 +1,24 @@
+// The calls' counts in our server's answers (head's message 34), read the
+// one way for every route (head's message 48; banked item 176 (a)): in
+// SoulDreams Dev a usage record that is not whole fails the call loudly, as
+// any answer of the wrong shape does; in any other build it is ignored and
+// counted (usageMalformed: the route and how many), and never fails a
+// mirror, a turn, a correction, a reading or a reflection.
+import '../core/safe_log.dart';
+import '../journal/night.dart';
+
+/// The routes whose answers carry calls, numbered as usageMalformed logs them.
+enum UsageRoute { mirror, opening, correction, reading, reflection }
+
+/// The calls in [x], an answer's usage for [route]. Whole: every call. Not
+/// whole and [strict]: null, so the call fails. Not whole and not strict:
+/// the whole calls alone, the others counted (a usage that is not a list
+/// counts as one).
+List<ModelUsage>? usageOf(Object? x, UsageRoute route, {required bool strict}) {
+  final calls = x is List<Object?> ? [for (final c in x) ModelUsage.fromJson(c)] : null;
+  final bad = calls == null ? 1 : calls.where((c) => c == null).length;
+  if (bad == 0) return calls!.cast<ModelUsage>();
+  if (strict) return null;
+  SafeLog.event(LogEvent.usageMalformed, [route.index, bad]);
+  return [...?calls?.whereType<ModelUsage>()];
+}
diff --git a/app/test/journal/pages/journal_home_test.dart b/app/test/journal/pages/journal_home_test.dart
index eb042a9..5697198 100644
--- a/app/test/journal/pages/journal_home_test.dart
+++ b/app/test/journal/pages/journal_home_test.dart
@@ -315,12 +315,13 @@ void main() {
     expect(text, contains("final feedback = liveFeedback(betaKey: const String.fromEnvironment('BETA_KEY'), server: server);"));
     // The readings, through our server with the same beta key (head's
     // message 33: SoulDreams Dev only).
-    // Each night's calls' counts kept beside it (head's message 34).
-    expect(text, contains("liveReading(betaKey: const String.fromEnvironment('BETA_KEY'), server: server, keepUsage: true);"));
+    // Each night's calls' counts kept beside it (head's message 34); a usage
+    // not whole fails the call in Dev alone (head's message 48, item 176 (a)).
+    expect(text, contains("liveReading(betaKey: const String.fromEnvironment('BETA_KEY'), server: server, keepUsage: true, strictUsage: true);"));
     // The mirror and each turn, the same way (D164).
-    expect(text, contains("liveOpening(betaKey: const String.fromEnvironment('BETA_KEY'), server: server, keepUsage: true);"));
+    expect(text, contains("liveOpening(betaKey: const String.fromEnvironment('BETA_KEY'), server: server, keepUsage: true, strictUsage: true);"));
     // The close's reflections, the same way (D171).
-    expect(text, contains("liveReflection(betaKey: const String.fromEnvironment('BETA_KEY'), server: server, keepUsage: true);"));
+    expect(text, contains("liveReflection(betaKey: const String.fromEnvironment('BETA_KEY'), server: server, keepUsage: true, strictUsage: true);"));
     // A read night's own painting, through our server with the same key (D162).
     expect(text, contains("final painter = Painter(livePainting(betaKey: const String.fromEnvironment('BETA_KEY'), server: server));"));
   });
diff --git a/app/test/readings/usage_test.dart b/app/test/readings/usage_test.dart
new file mode 100644
index 0000000..c4b8d06
--- /dev/null
+++ b/app/test/readings/usage_test.dart
@@ -0,0 +1,253 @@
+// A malformed usage record (head's message 48, banked item 176 (a)): in
+// SoulDreams Dev it fails the call loudly (-1, C4-P·6); in any other build
+// it is ignored and counted (usageMalformed, with the route and how many),
+// and never fails a mirror, a turn, a correction, a reading or a
+// reflection. Every word here is a placeholder (R2).
+import 'dart:convert';
+
+import 'package:flutter_test/flutter_test.dart';
+import 'package:souldreams/core/safe_log.dart';
+import 'package:souldreams/journal/night.dart';
+import 'package:souldreams/readings/close.dart';
+import 'package:souldreams/readings/opening.dart';
+import 'package:souldreams/readings/readings.dart';
+import 'package:souldreams/readings/usage.dart';
+
+import 'readings_test.dart' show FakeServer, band;
+
+const _call = {
+  'step': 'readings',
+  'model': 'stand-in',
+  'input': 1,
+  'output': 2,
+  'cacheRead': 0,
+  'cacheWrite': 0,
+  'cost': 3,
+};
+
+// The usage shapes that are not whole: a cost not whole millionths (the
+// first real mirror, Task 18), a count below zero, a key missing, a record
+// that is not a map, and a list that is not a list.
+final _malformed = <Object?>[
+  [
+    {..._call, 'cost': 6890.4},
+  ],
+  [
+    {..._call, 'input': -1},
+  ],
+  [
+    {..._call}..remove('model'),
+  ],
+  ['[call]'],
+  {'calls': 1},
+];
+
+void main() {
+  final beta = 'Ab0' * 16;
+
+  late List<String> lines;
+  setUp(() {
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
+  group('usageOf', () {
+    test('whole calls: the same, strict or not, nothing logged', () {
+      for (final strict in [true, false]) {
+        expect(usageOf([_call, _call], UsageRoute.reading, strict: strict), [
+          ModelUsage.fromJson(_call),
+          ModelUsage.fromJson(_call),
+        ]);
+        expect(usageOf([], UsageRoute.reading, strict: strict), isEmpty);
+      }
+      expect(lines, isEmpty);
+    });
+
+    test('strict (SoulDreams Dev): any malformed record refuses the whole usage', () {
+      for (final x in _malformed) {
+        expect(usageOf(x, UsageRoute.mirror, strict: true), isNull, reason: '$x');
+      }
+      expect(lines, isEmpty);
+    });
+
+    test('not strict: malformed records ignored and counted, whole ones kept', () {
+      expect(
+        usageOf(
+          [
+            _call,
+            {..._call, 'cost': 6890.4},
+            '[call]',
+          ],
+          UsageRoute.opening,
+          strict: false,
+        ),
+        [ModelUsage.fromJson(_call)],
+      );
+      expect(lines, ['usageMalformed 1 2']);
+      lines.clear();
+      expect(usageOf({'calls': 1}, UsageRoute.reflection, strict: false), isEmpty);
+      expect(lines, ['usageMalformed 4 1']);
+    });
+
+    test('the routes, as the log numbers them', () {
+      expect(UsageRoute.values.map((r) => r.name), ['mirror', 'opening', 'correction', 'reading', 'reflection']);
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
+    final bad = [
+      {..._call, 'cost': 6890.4},
+    ];
+
+    test('the mirror: -1 when strict; read, counted, when not', () async {
+      final body = {
+        'lang': 'en',
+        'dreams': ['[a]'],
+      };
+      server.reply = jsonEncode({
+        'dreams': ['[a]'],
+        'usage': bad,
+      });
+      expect(await failure(postMirror(server.url, beta, body)), -1);
+      final answer = await postMirror(server.url, beta, body, strictUsage: false);
+      expect(answer.dreams, ['[a]']);
+      expect(answer.usage, isEmpty);
+      expect(lines, ['usageMalformed 0 1']);
+    });
+
+    test('a turn: -1 when strict; read, counted, when not', () async {
+      final body = {
+        'lang': 'en',
+        'dreams': ['[a]'],
+        'turns': [],
+      };
+      server.reply = jsonEncode({
+        'next': {'kind': 'readings', 'line': null, 'image': null},
+        'usage': bad,
+      });
+      expect(await failure(postOpening(server.url, beta, body)), -1);
+      final answer = await postOpening(server.url, beta, body, strictUsage: false);
+      expect(answer.next, null);
+      expect(answer.usage, isEmpty);
+      expect(lines, ['usageMalformed 1 1']);
+    });
+
+    test('a correction: -1 when strict; read, counted, when not', () async {
+      final body = {
+        'lang': 'en',
+        'dreams': ['[a]'],
+        'utterance': '[b]',
+      };
+      server.reply = jsonEncode({'ops': [], 'unapplied': '[b]', 'usage': bad});
+      expect(await failure(postCorrection(server.url, beta, body)), -1);
+      final answer = await postCorrection(server.url, beta, body, strictUsage: false);
+      expect(answer.unapplied, '[b]');
+      expect(answer.usage, isEmpty);
+      expect(lines, ['usageMalformed 2 1']);
+    });
+
+    test('a reading: -1 when strict; read, counted, when not', () async {
+      final body = {
+        'lang': 'en',
+        'dreams': ['[a]'],
+      };
+      server.reply = jsonEncode({
+        'readings': [
+          {'lens': 0, 'text': '[one]'},
+        ],
+        'band': band,
+        'usage': bad,
+      });
+      expect(await failure(postReading(server.url, beta, body)), -1);
+      final answer = await postReading(server.url, beta, body, strictUsage: false);
+      expect(answer.readings.single.text, '[one]');
+      expect(answer.usage, isEmpty);
+      expect(lines, ['usageMalformed 3 1']);
+    });
+
+    test('a reflection: -1 when strict; read, counted, when not', () async {
+      final body = {
+        'lang': 'en',
+        'read': false,
+        'dreams': ['[a]'],
+        'writes': ['[b]'],
+        'from': 0,
+        'quoted': [],
+        'given': 0,
+      };
+      server.reply = jsonEncode({'reflection': null, 'usage': bad});
+      expect(await failure(postReflection(server.url, beta, body)), -1);
+      final answer = await postReflection(server.url, beta, body, strictUsage: false);
+      expect(answer.text, null);
+      expect(answer.usage, isEmpty);
+      expect(lines, ['usageMalformed 4 1']);
+    });
+
+    test('a missing usage key fails the shape, strict or not', () async {
+      server.reply = jsonEncode({
+        'dreams': ['[a]'],
+      });
+      expect(
+        await failure(
+          postMirror(server.url, beta, {
+            'dreams': ['[a]'],
+          }, strictUsage: false),
+        ),
+        -1,
+      );
+    });
+
+    test('live senders are lenient unless Dev asks for strict usage', () async {
+      final at = server.url.toString();
+      final night = {
+        'lang': 'en',
+        'dreams': ['[a]'],
+      };
+      server.reply = jsonEncode({
+        'dreams': ['[a]'],
+        'usage': bad,
+      });
+      expect((await liveOpening(betaKey: beta, server: at).mirror(night)).dreams, ['[a]']);
+      expect(await failure(liveOpening(betaKey: beta, server: at, strictUsage: true).mirror(night)), -1);
+      server.reply = jsonEncode({
+        'readings': [
+          {'lens': 0, 'text': '[one]'},
+        ],
+        'band': band,
+        'usage': bad,
+      });
+      expect((await liveReading(betaKey: beta, server: at)(night)).readings.single.text, '[one]');
+      expect(await failure(liveReading(betaKey: beta, server: at, strictUsage: true)(night)), -1);
+      final unread = {
+        'lang': 'en',
+        'read': false,
+        'dreams': ['[a]'],
+        'writes': ['[b]'],
+        'from': 0,
+        'quoted': [],
+        'given': 0,
+      };
+      server.reply = jsonEncode({'reflection': null, 'usage': bad});
+      expect((await liveReflection(betaKey: beta, server: at)(unread)).text, isNull);
+      expect(await failure(liveReflection(betaKey: beta, server: at, strictUsage: true)(unread)), -1);
+      expect(lines, ['usageMalformed 0 1', 'usageMalformed 3 1', 'usageMalformed 4 1']);
+    });
+  });
+}
diff --git a/tool/app_mutations.py b/tool/app_mutations.py
index 50fec39..a63ef7b 100644
--- a/tool/app_mutations.py
+++ b/tool/app_mutations.py
@@ -6471,6 +6471,60 @@ ROWS = [
      '  requireFlavour(Flavour.founder);\n',
      "  requireFlavour(Flavour.founder);\n  const String.fromEnvironment('SERVER');\n",
      'test/server_per_flavour_test.dart', "while shut, the founder's app takes no address or define"),
+    # Head's message 48, banked item 176 (a): a usage not whole fails the call
+    # in SoulDreams Dev alone; elsewhere it is ignored and counted.
+    ('A1663', 'lib/readings/usage.dart',
+     '  if (strict) return null;',
+     '  if (strict && bad < 0) return null;',
+     'test/readings/usage_test.dart', 'strict (SoulDreams Dev): any malformed record refuses the whole usage'),
+    ('A1664', 'lib/readings/usage.dart',
+     '[route.index, bad]',
+     '[route.index, bad > 0 ? 1 : 0]',
+     'test/readings/usage_test.dart', 'not strict: malformed records ignored and counted, whole ones kept'),
+    ('A1665', 'lib/readings/usage.dart',
+     '  return [...?calls?.whereType<ModelUsage>()];',
+     '  return [...?calls?.whereType<ModelUsage>().take(bad - bad)];',
+     'test/readings/usage_test.dart', 'not strict: malformed records ignored and counted, whole ones kept'),
+    ('A1666', 'lib/readings/usage.dart',
+     'final bad = calls == null ? 1 :',
+     'final bad = calls == null ? 0 :',
+     'test/readings/usage_test.dart', 'not strict: malformed records ignored and counted, whole ones kept'),
+    ('A1667', 'lib/readings/opening.dart',
+     'UsageRoute.mirror, strict: strictUsage',
+     'UsageRoute.mirror, strict: !strictUsage',
+     'test/readings/usage_test.dart', 'the mirror: -1 when strict; read, counted, when not'),
+    ('A1668', 'lib/readings/opening.dart',
+     'UsageRoute.opening, strict: strictUsage',
+     'UsageRoute.opening, strict: strictUsage || true',
+     'test/readings/usage_test.dart', 'a turn: -1 when strict; read, counted, when not'),
+    ('A1669', 'lib/readings/opening.dart',
+     'UsageRoute.correction, strict: strictUsage',
+     'UsageRoute.correction, strict: strictUsage || true',
+     'test/readings/usage_test.dart', 'a correction: -1 when strict; read, counted, when not'),
+    ('A1670', 'lib/readings/readings.dart',
+     "'reading', betaKey, body), strict: strictUsage)",
+     "'reading', betaKey, body), strict: strictUsage || true)",
+     'test/readings/usage_test.dart', 'a reading: -1 when strict; read, counted, when not'),
+    ('A1671', 'lib/readings/close.dart',
+     'body, strict: strictUsage)',
+     'body, strict: strictUsage || true)',
+     'test/readings/usage_test.dart', 'a reflection: -1 when strict; read, counted, when not'),
+    ('A1672', 'lib/readings/opening.dart',
+     'final a = await postMirror(at(), betaKey, body, strictUsage: strictUsage);',
+     'final a = await postMirror(at(), betaKey, body, strictUsage: strictUsage || true);',
+     'test/readings/usage_test.dart', 'live senders are lenient unless Dev asks for strict usage'),
+    ('A1673', 'lib/readings/readings.dart',
+     'final answer = await postReading(Uri.parse(server), betaKey, body, strictUsage: strictUsage);',
+     'final answer = await postReading(Uri.parse(server), betaKey, body, strictUsage: !strictUsage);',
+     'test/readings/usage_test.dart', 'live senders are lenient unless Dev asks for strict usage'),
+    ('A1674', 'lib/readings/close.dart',
+     'final a = await postReflection(Uri.parse(server), betaKey, body, strictUsage: strictUsage);',
+     'final a = await postReflection(Uri.parse(server), betaKey, body, strictUsage: !strictUsage);',
+     'test/readings/usage_test.dart', 'live senders are lenient unless Dev asks for strict usage'),
+    ('A1675', 'lib/main_dev.dart',
+     'server: server, keepUsage: true, strictUsage: true);\n  final openNight',
+     'server: server, keepUsage: true);\n  final openNight',
+     'test/journal/pages/journal_home_test.dart', 'SoulDreams Dev hands its phone check and recording to the list'),
 ]
 
 
```

### Task 4 · Server: the table as the intake gives it (block after Task 2)

`steps-table.ts` loads each setup's effort and refuses a table without one (`Error('steps-table')`, as every other
refusal); `thinking_budget` is no longer read (refused if it is the only field: lean, question 19). `effort.ts` loses
`EFFORTS` and the budget map: the effort comes from the entry; what thinking each model is sent at each effort stays
in `thinkingFor` (Opus 5.5 effort alone; Sonnet 5.5 and Haiku 5.5 adaptive, with `between_tools`/`disabled` only
where the head's values say "no thinking"; question 19), and `THINKING_ROOM` per effort (question 14). `setupsFrom`
gives every live step its entry's model, effort and cap. **Tests**: the loader reads the copied table (31 entries, M
off, efforts present); a table missing an effort, with an unknown effort, or with `thinking_budget` alone is refused;
setup B's models are head's message 48's, read from the file. **Rows**: one per refusal, one per model choice.

### Task 5 · Server: every entry's system prompt can be built (block after Task 2 and question 4)

`systemOf` fills marks in order: the role's preface, then the marks the preface itself carries (`⟨_limits.md⟩`), then
the build-time inserts from Task 6's table; a mark left refuses as now. A check entry with no preface mark takes the
check's preface as the first block (lean, question 4) or carries the mark from the new zip. **Tests**: every Cohort 0
entry's system prompt builds from the copied files; no mark survives; the preface and limits appear exactly once;
a missing insert refuses. **Rows**: the nested mark, the check's preface, the refusal.

### Task 6 · Checks and server: the build-time inserts, copied, never written (question 2)

Lean: a generator, `tool/checks/insertsgen.py`, extracts each insert **verbatim** from the checked copies (the
register's `must`/`never` by handle; TECH·3 to TECH·5 by heading; The Opening's and The Close's items' *Must* and
*Fails if* by number) into `server/instructions-inserts.g.json`, and G1 (or a new guard, G11, if the head prefers it
separate) proves the file is exactly what the generator makes. Marks with no source here (`⟨LP §15.1⟩`,
`⟨LP §15.13⟩`, TECH·8, C156-I item 31's additions) stay unfilled, so L, Q and X stay refused until imported. Nothing is
reworded (R1). A new generated file kind is G0's and the owner's approval (CLAUDE.md, G0).

### Task 7 · Server: the orchestrator's engine (`orchestrate.ts`; block after Task 2)

One function runs one entry: its system (Task 5), its tail (one builder per layout, from the night's request; `kept`
dropped first), `callModel` with the entry's setup, the answer parsed strictly by the entry's output shape (one parser
per file's OUTPUT), then its check entry on the check's tail, then `on_failure` as the table states it, returning the
value or the fallback and every call's usage. Steps that run side by side (A and D; the N calls) run in parallel.
**Tests** (recorded answers, no model): each entry's parser refuses an answer that is not its shape; a check that
fails takes its entry's fallback; "compose again once" calls twice and no more; a fallback is not a route failure;
K's failure is; every call's usage is returned, the retry's and the check's included; no prompt holds a kept sentence
On or Off; nothing of a night is logged (the log lines are codes and numbers). **Rows**: one per rule.

### Task 8 · Server: `/mirror` runs D beside A (block after question 10)

D and D-check run while A runs; each line D-check fails is null. Lean: the answer gains `lines: {W1, W3, W4, MP21,
MP22, W17}`; the phone keeps them in the opening and shows each in its turn (W1, W3, W4) or invitation (MP21, MP22,
W17, `Asked.line`), its register stand-in where null. A phone change of shape, not of words: question 10.

### Task 9 · Server and app: the opening's turns are composed (block after questions 11 and 16 to 18)

C at the first turn; E and E-check each turn; the stop rules; F; G and G-check; I and I-check for the bridge (its
image chosen by the chain once Lens Practice is here; until then the bridge keeps its stand-in and I does not run).
The `state` the phone carries (question 11). **Tests**: N13, N16, N17, N19, N20 and N27 to N29 as exact tests
through the route with recorded answers; the four counts; Interpret Now passes over what remains.

### Task 10 · Server: `/reflection` runs U (block after question 20)

U-read or U-unread by `read`; U-check on the paragraph with its quotations delimited and each quotation's verified
source (the server finds each verbatim quote in what was sent and refuses one it cannot place); the closed-set
stand-in on failure, which needs the register's AI·12 to AI·16 (question 20). **Tests**: the close's fixtures C6 to C12
that the server can see.

### Task 11 · Server: `/reading` runs the readings' chain (blocked: questions 1, 3, 5, 6, 13)

K, L, N, O, P, Q, X with their checks, as Part 1's table. Built only when the lens files, Lens Practice and the lists
are imported; until then `/reading` keeps its stand-in and a test proves it.

### Task 12 · Infra and app: time for the chain (question 15)

The Cohort 0 stack's function timeout (the owner's AWS setting, `stack.ts`, a `stack.test.ts` assertion) and the
phone's waits for `/opening` and `/reading` raised to match. No screen change.

### Task 13 · Scripts: the chain through the orchestrator; the known-bad rule

`three-models.ts` and `cases.ts` drive the routes themselves (every entry, its check, setups A and B, and the three
models for the read cases), N27 to N29 included and N29 kept as a read case with its known limit stated in the output
(no exact check catches an "old" that takes in a neighbouring word). `known-bad.ts` sends each check its tail as the
orchestrator builds it and reads its verdict field (no fail marker needed once the verdicts are JSON: question 21),
and reports per check whether **Haiku 5.5 rejected every one of its known-bad fixtures**. A check that misses one is
reported to the head; moving it to Sonnet is one line in `steps.json`, which only Model Work's next zip changes (the
copy is never edited: question 22).

### Task 14 · Checks: the mutation rows for Tasks 4 to 13 (in each task's block)

### Task 15 · [OWNER] The deploy of the Cohort 0 stack

After Tasks 4 to 12 are committed. Only the Cohort 0 stack; the testers' stack is not deployed for this branch.

Paste 1 — Terminal

```
cd ~/Developer/soul-dreams-app/server && npm run build && npx cdk diff SoulDreamsCohort0 -c account=<workload id> --profile <workload profile>
```

Expected: only the function's code asset changed (and its timeout, if question 15 is yes). Nothing about
`SoulDreamsServer`, no grant added. Anything else: stop and bring the diff.

Paste 2 — Terminal (only if Paste 1 was as expected)

```
cd ~/Developer/soul-dreams-app/server && npx cdk deploy SoulDreamsCohort0 -c account=<workload id> --profile <workload profile>
```

Expected: `SoulDreamsCohort0` updated, its `Url` output unchanged.

### Task 16 · [OWNER] The first real chain, invented nights only, on the Mac (THE GATE shut)

`npm run cases` and the three-model run as `anthropic-api` Task 17, through the orchestrator; the known-bad run (Task
13) for both setups. The owner brings the costs, the judge's result and the known-bad report to the Build chat; any
check Haiku missed goes to the head.

### Task 17 · [OWNER] The by-eye look in SoulDreams Dev, invented nights only

Dev's checklist (written in the amendment): `two-dreams-en`, `one-dream-sv`, `one-telling-three-dreams-en` from the
journal's invented nights; each composed line in its place, each stand-in still where its step is off; a failure
shows C4-P·6 alone and keeps nothing of the session; Life Context Off sends no `kept`. No screenshot without asking
(R12).

### Task 18 · Docs: Status.md

### Task 19 · [OWNER] The full mutation runs (D126), then the merge

## Part 4 · Questions (numbered; a blank is not a yes)

Each states the lean the plan is built on and what changes if the answer differs.

**Inputs that are not here (for the head; nothing of the readings can be built without them)**

1. **The lens files and Lens Practice.** K needs each admitted lens's label, question and condition; N and P its
   sections 3, 4, 5, 6 and 11; the chain, the paragraph budget, the score-to-lens-count mapping ("What Lens Practice
   owes", The Opening) and the seeds are Lens Practice's. **Answered (D182):** both imported whole into
   `docs/source/` with Task 1; what the model is given of each lens (sections 3, 4, 5, 6 and 11, never 7) is made from
   those copies into `server/instructions/lenses/` (G10 guards it) by a generator proven by a guard, in Task 6's way.
   Still for the head: the Waking-Material Pass (`interpretation/lens-register/lens-register-waking-material-pass.md`,
   32eeb771) holds "The table" that says which traditions the stance and the bridge answer may supply (The Opening,
   "The stance", "The bridge"); K's `needs_not_told` is decided against it. Import it too?
2. **The build-time inserts.** Lean (Task 6): extracted verbatim from the checked copies by a generator, proven by a
   guard; the alternative is a file of inserts in Model Work's zip. Which?
3. **Lists not imported**: TECH·5 with C156-I item 31's additions (Q), TECH·8 with REC-4's additions (X), Lens Practice
   §15.1 and §15.13 (L). Lean: the owner's import of the lists file and of Lens Practice; L, Q and X stay refused until
   then.
4. **The checks' preface** (`anthropic-api` question 4): the check files carry no preface mark. Lean: a check's system
   prompt is the data preface, then the file, as two blocks of one system (as `known-bad.ts` sends them today); or the
   new zip marks them.
5. **The press's angle** (Q's `{{vector}}` and `{{vector_definition}}`, "chosen by the night's seed"): which seed?
   Lean: the night's `id` is never sent (R4), so a seed drawn per request on the server, recorded with the band.
6. **`{{other_images}}`, `{{paragraph_budget}}`, `{{second_paragraph_dream}}`** are run-time fills, not inserts: lean,
   filled by the orchestrator from C's inventory and Lens Practice's budget, verbatim.
7. **Answered (D182): off in this branch.** **The recurrence (W, X).** A returning word needs earlier nights' anchors, which live only on the phone, and X's
   fixed block needs the recurring-image pass document. Lean: W and X stay off in this branch; a later branch keeps W's
   anchors in the night (a storage change, docs/workflow.md (c)) and imports the document. The series question stays
   the stand-in's slot until then.

**What the dreamer sees (for the head, through Product)**

8. **Setup A or B in Dev.** Lean: setup B (head's message 48), `ACTIVE = 'B'`; setup A by the scripts only.
9. **THE GATE** stays shut: invented nights only. No question; recorded.
10. **D's six lines reach the phone with `/mirror`'s answer** (`lines`), kept in the opening, shown in their turns and in
    the close's invitations (`Asked.line`). A new field in the answer and the night file (a storage change). Yes?
11. **The opening's state between turns** (the inventory, the shape, E's judgements, the four counts, the stop reason)
    travels as an opaque `state` in each `/opening` answer, kept in the night's opening and sent back. A storage
    change shipped alone. Or: the server recomputes C each turn (more calls, the same answer not guaranteed). Lean:
    the `state`.
12. **AI·10 (J) and W8/W9 (L) have no place on a screen.** Lean: J and L do not run until Product places them; their
    register stand-ins are not shown either (nothing shows today).
13. **The readings' new shapes**: N's `why` (shown after "Looking at:", whose words are not in the register as read),
    its `paragraphs`, a decline, O's sentence inside a block, and the arc (`kind: arc`), which the phone's `/reading`
    parser refuses today. Lean: a question to Product for the reading's look; until answered, Task 11 is not built.
14. **Answered (D182): the lean.** **The worst-case cost**: lean, a per-request ceiling on calls and output tokens, `THINKING_ROOM` set per effort
    (2,000 at `low`, 8,000 above), the Console's USD 50 monthly limit as the backstop; no cap on the questions.
15. **Answered (D182): the lean, the server side in the Cohort 0 deploy.** **Time**: lean, the Cohort 0 function's timeout raised to 300 seconds and the phone's waits for `/opening` and
    `/reading` to 290 seconds (an AWS setting: the owner's); streaming later (B4). Is a five-minute wait acceptable
    behind AI·3?

**The practice (for Interpretation, through the head)**

16. **"Compose again once"**: the same request again, or with the check's `broken` named (N's `on_failure` says "with
    the error named"; the others do not)? Lean: the same request, N alone with the error named.
17. **C-check's `missing` and G-check's `fail`**: does a non-empty `missing` add those images to the inventory, or fail
    C (compose again once)? Does G-check's `fail` drop those markers, or fail G? Lean: add the missing images (they are
    the dreamer's verbatim spans, checked against the account by the server), drop the failed markers; neither retries.
18. **Swedish**: the table is `"language": "en"` and the composing files say "in English". Lean: a Swedish night runs
    the data steps only (A, B, C, F, G, W) and every composed line keeps its register stand-in, until a Swedish draft.
19. **Effort and thinking**: if the new table gives effort only, lean as `anthropic-api`: Opus effort alone; Sonnet and
    Haiku adaptive thinking at that effort. If it also says "no thinking" for a step, `between_tools` (Sonnet) and
    `disabled` (Haiku, accepted at `high` or below).
20. **The closed-set stand-in for U** needs the register's AI·12 to AI·16 and W22, the where-phrases; lean: until
    Product files them, a failed U is the empty case's W22 only where the table says so, else nothing shown (as a
    failed reflection today).

**How to build (for the owner)**

21. **Answered (D182): the lean.** **The known-bad fail marker**: with JSON verdicts, the marker is the verdict (`pass: false`, a non-empty
    `missing`/`fail`, `should_hold: true`). Lean: no marker file; the script reads the verdict.
22. **Answered (D182): the lean.** **A check that Haiku misses** moves to Sonnet by one line in `steps.json`, which is a copy. Lean: the head asks
    Model Work for the next zip; Claude Code never edits the copy.
23. **Answered (D182): the lean.** **Prompt caching** stays off (Part 1, cost). Asked again with the lens blocks.
24. **Answered (D182): the lean.** **Status.md's first line** still names `anthropic-api` though it is merged. Lean: Task 18 corrects it.

## Part 5 · Owner tasks, in order

Task 1 (the intake and its commit) → Task 2 (Claude Code's re-read and this plan's amendment, which the Build chat
reviews) → Tasks 3 to 14 (code; Task 3's block is ready now) → Task 15 (the deploy of the Cohort 0 stack) → Task 16
(the first real chain on invented nights, the known-bad report for the head) → Task 17 (the by-eye look in Dev) →
Task 18 (Status) → Task 19 (the full mutation runs, then the merge). THE GATE is the founder's, at any time, in a
commit of its own; until then invented nights only.

## Part 6 · How this plan was proven

1. **Task 3 built in a scratch copy** (`.scratch/or/t1/`: the repository copied without `.git`, `app/build`, the
   editors' folders; the server's `node_modules` linked), test-first: `usage_test.dart` would not load before
   `usage.dart` existed; the existing `journal_home_test.dart` line test failed before `main_dev.dart` changed. After:
   `fvm flutter analyze` `No issues found!`; `fvm flutter test` `+1330 ~9: All tests passed!` (base `+1319 ~9`).
2. **Replayed**: the block applied with `git apply` (`GIT_CEILING_DIRECTORIES` set) to a fresh copy of the base
   (`.scratch/or/r1/`) gives files byte-identical to the scratch build (`cmp` on all nine); there `No issues found!`,
   `+1330 ~9: All tests passed!`, and the guards' walk finds nothing the base's walk does not (the walk sees build
   output too, so findings are compared, not the verdict).
3. **Rows**: A1663 to A1675 run targeted on the scratch copy: `app mutations: 13 run, 13 caught`.
4. **The server's baseline**: `ℹ tests 400`, `ℹ fail 0` on the base.
5. **Not proven here**: Tasks 4 to 14 (their blocks follow Task 2); anything live.

## Part 7 · Banked findings

- **B1** `systemOf` refuses every compose and check entry today (Part 2); Task 5 is the fix.
- **B2** The phone's 30-second waits will cut a real E with its check and retry; Task 12.
- **B3** `SETUPS`/`LETTERS` stand-ins and `setupsFrom`/`systemOf` are two ways (`anthropic-api` B2); the orchestrator
  retires the stand-in `SETUPS` and the group steps' empty runs (`interpretation-flow` question 73).
- **B4** `usageMalformed` is a SafeLog event, which a release build does not write: the "count" outside Dev is seen
  only in debug builds. Enough for Cohort 0 (only Dev talks to a server), recorded for the founder's build.
- **B5** `tool/read_feedback.sh` still reads the testers' bucket only; Cohort 0's reader (D181) is not in this plan's
  tasks yet (a small owner-side script, after Task 15).

## Part 8 · The amendment after Task 2's gate: the exact blocks of Tasks 4 to 14 (2026-12-01)

**Task 1 done by the owner**: the intake at `74fb8d3` (`instructions: copied 35 files, recorded 5 documents, skipped 8
review files`; `draft2: copied 4 files from 5 documents`, the life-context document waiting for `review/`) and the lens
import at `d7a23ba` (Lens Practice and the twelve lens files, every prefix matched; the documents repository clean at
`8a92a57`). Task 0 passed at `58691bc` (Part 6). Task 3's block is unchanged and still applies first.

**D183** (owner, on question 13): the readings' chain is not held for Product's design. N's why-line and paragraphs, a
decline, O's divergence sentence and the arc are built in the plainest form the existing reading bubbles allow (the
stand-in look, marked TO TRY), so Cohort 0 gets real readings now; Product refines the look later. The other questions
go to the head (`.scratch/for-build-chat/orchestration-questions.md`); this amendment builds on their leans where they
do not change what the dreamer sees, and on the leans of questions 10 and 11 (both storage changes, shipped as this
branch's one storage change, night file version 6, with its rehearsal).

### Task 2's gate: what the copied table and files say

| # | Assumption (Task 2) | Found | So |
|---|---|---|---|
| 1 | Ids, roles, files, check pairs and `cohort_0` as Part 1's table | Holds: 31 entries, M alone off | As planned |
| 2 | An effort per setup, readable; setup B as head's message 48 | Holds: `setup_A`/`setup_B` each `{model, effort}`; setup B Sonnet 5.5 for A and B, Haiku 5.5 for C, F, W, X and every check, Sonnet 5.5 for the rest; the table adds "the build sends no thinking-disable on any step" | Task 4 sends the effort alone, no thinking field (question 19 settled by the table) |
| 3 | `request_layout` exact or prose | Prose, as Draft 2 | Each tail is built by the server from the table's own item names (question 6's lean) |
| 4 | A: JSON only, recordings from 1, each start in its own recording; B's two new lines | Holds (`A.md` gains its numbering line; `B.md` its two lines on "new" and "old") | Nothing to change: the server already reads A from 1 (`opening.ts:120`) |
| 5 | N27 to N29 in the copied fixtures; N29 a read case | Holds | Task 13 adds the three to the cases; N29 read, not judged |
| 6 | Whether the check files carry a preface mark | They do not | Question 4's lean: a check's system prompt is the data preface, then its file |

The server's suite after the intake: `ℹ tests 400`, `ℹ fail 10`, all ten the table loader still requiring
`thinking_budget` (Task 4 mends them, the expectations following the copied file, R14). The app's suite unchanged.

### What the blocks build (the leans they rest on, by question)

- **Task 4**: each setup's effort read from the table and refused if missing or unknown (`EFFORTS`); the request
  carries `output_config.effort` alone, never a thinking field; the room for thinking is 2,000 tokens at `low` and
  8,000 above (question 14); setup B in force (question 8).
- **Task 5**: `tool/checks/modelgen.py` makes, word for word from the checked copies, the twelve lens files the model is
  given (sections 3, 4, 5, 6 and 11, never 7; under `server/instructions/lenses/`, which G10 already guards) and
  `server/instructions/inserts/inserts.json`: each build-time mark the step files carry that a copy fills (the
  register's Must/Never, TECH·3 and TECH·5 as filed, The Opening's and The Close's founder-copy items), the twelve
  lenses in W13's order with whether each one's §10 opens "**Yes" (an account of a night: Talmudic and Biblical), and
  Lens Practice §3.2's budget table. G1 proves both are exactly what it makes; G2 allows the one new folder
  (question 2's lean). Lens Practice §15's marks are left unfilled, so L stays refused.
- **Task 6**: `systemOf` puts in the role's preface, the limits the composing preface marks, then the inserts; a check
  takes the data preface before its file (question 4). Every Cohort 0 entry builds but L.
- **Task 7**: `orchestrate.ts`, the engine: an entry run with its strict parse, its check and its "composed again once";
  a model's failure is a failed try, the build's own error fails the route; every call counted; the run-time fills
  (`{{...}}`) put in or refused.
- **Task 8**: `/mirror` runs D beside A, D-check after it; each line D-check fails, or holding a TECH·3 word, is null;
  a Swedish night gets none (question 18). The answer gains `lines` (question 10).
- **Task 9**: `/opening` runs C (and C-check, which may only add images the account names word for word, question
  17), the stood-out turn unless the night holds one image, each question by E and E-check with The Opening's two
  brakes (the second dry answer in a row is not checked, only stops), F after the stance, G and G-check (a marker that
  fails G-check is dropped; one whose evidence is not the dreamer's words is never placed), the chain (pointed, came
  back, the seed; Lens Practice §3.3), I and I-check for the bridge. What the next call needs goes out as the answer's
  `state` and comes back with the next request (question 11).
- **Task 10**: `/reflection` runs U-read or U-unread and U-check; each quotation is sited where its words stand in what
  the phone sent; a reflection that fails fails its hand-over (question 20: the closed-set stand-in waits for its
  phrases), and the phone shows nothing, as today.
- **Task 11**: `/reading` runs G where Interpret Now came first, the chain, the budget from the depth score (Lens
  Practice §3.2, as copied), K on the twelve lenses' section 5, the traditions (anchor before spill, seeded inside
  each group; never one needing a kind of thing not told tonight; none with purchase anywhere: drawn by the seed), N
  for each in parallel with its spans checked by the server and N-check, at most one decline, O and N-check again, the
  arc by a shown tradition with a night account and purchase in the most dreams. Each reading goes out as
  `{lens, text, kind, why}`. The press and the series question stay null (Q waits for TECH·5's additions, X for the
  recurrence, questions 3 and 7). "Composed again once" sends the same request (question 16).
- **Task 12**: the Cohort 0 function waits 300 seconds (the testers' 60); the phone waits 290 seconds for the mirror,
  a turn, the readings and a reflection (question 15, D182).
- **Task 13**: `known-bad.ts` sends each check its known-bad tails with its system as the server builds it, reads its
  JSON verdict (no fail marker, question 21), and names each check on Haiku in setup B that let one through
  (`haikuMissed`, head's message 49); its fixtures (`<check id>.json`: `{"inputs": [...]}`) are Interpretation's
  (question 78 of `interpretation-flow` stays open for their tails). `cases.ts` adds N27, N28 and N29.
- **Task 14**: the phone. Night file version 6 (docs/workflow.md (c)): a reading's `why`; an arc may follow three
  readings; the opening's `lines` and `state`. The session keeps D's lines from the mirror, gives a stood-out, stance
  or asking turn its composed line where D made one (kept verbatim with its answer, C128-I item 1), keeps the state
  and sends it back with each turn and the readings. The close's three invitations take their composed lines. A
  reading's bubble shows W12 (its handle, `[W12]`, until it has words: R1), its why-line, a blank line, its paragraphs;
  the arc's label is MP·52 with its tradition (TO TRY, D183). Rows A1676 to A1695.

### What still waits (not built, nothing shown in its place)

Q, the press (TECH·5's additions from C156-I item 31); W and X, the recurrence (off, D182); J and L, AI·10 and W8/W9
(no place on a screen, question 12); U's closed-set stand-in (its phrases, question 20); composed lines on a Swedish
night (question 18); waking-material purchase (the Waking-Material Pass, question 1); the known-bad tails (question
78). Prompt caching stays off (question 23).

### The owner's tasks after the code

- **The rehearsal of the storage change** (docs/workflow.md (c)), before Task 15: in SoulDreams Dev on the owner's
  phone, invented nights put on from `main` (version 5: an unread night, a read night with its close, a night at its
  mirror), then this branch installed over them; each night opens whole, its dreams, readings, turns and close as
  before; one is read again and its file is version 6. The Cohort 0 app has no journal (D167).
- Then Tasks 15 to 19 as Part 3 gives them; Task 15's diff shows the Cohort 0 function's timeout 300.

### How the blocks are applied (one commit each, in this order)

Task 3 (Part 3, unchanged), then 4, 5, 6, 7, 8–9 (one block), 10, 11, 12, 13, 14, 14b. Apply each from the repository
root with `git apply`; a block that touches `tool/checks/` (5, 7) has those files written with the Write tool and
checked with `cmp` against the block's result, the rest applied with `git apply --include` (the settings refuse shell
and `git apply` writes there). After Tasks 5 and 7: `python3 -I -B tool/checks/modelgen.py --write`, then `--check`,
expected `modelgen: equal` (the generated lens files and inserts are not in the blocks: the generator makes them from
the checked copies, and G1 proves them). Test-first in each: the block's test files first, the named tests seen
failing (or not loading), then the rest.

After each, `(cd server && npm run check | tail -1 && npm test 2>&1 | grep -E '^ℹ (tests|fail)')`; expected
`ℹ fail 0` and `ℹ tests` 401 (Task 4), 401 (5), 404 (6), 415 (7), 447 (8–9), 463 (10), 486 (11, 12, 13, 14), 491
(14b). The app after Tasks 12, 14 and 14b: `No issues found!`, `+1342 ~9: All tests passed!` (`+1333 ~9` after 12).
`python3 -I -B tool/checks/guards.py | tail -1`: `guards (tracked): all passed` after every task. Task 5 also:
`python3 -I -B tool/checks/tests/run_tests.py` (`test_check_all` needs the repository's git and is the only one that
does not run in a copy) and `python3 -I -B tool/checks/tests/mutations.py g1_words.py g2_copies.py modelgen.py`.

**Commit messages.** 4: `Server: each step's effort from the table, sent alone; setup B in force (D182; head's
messages 48 and 49)`. 5: `Checks: the lens files and inserts the model is given, made from the checked copies and
proven by G1 (D182)`. 6: `Server: every entry's system prompt from the copies: the preface, the limits, the inserts; a
check's preface before its file (question 4)`. 7: `Server: the orchestration's engine: an entry, its check, again once;
the budget table`. 8–9: `Server: the mirror's six composed lines; the opening's turns composed, the state carried
(questions 10, 11)`. 10: `Server: the reflection composed and checked, its quotations sited`. 11: `Server: the
readings' chain: K, the traditions, N with its spans and check, one decline, O, the arc (D183)`. 12: `Server and app:
five minutes for the chain on the Cohort 0 server, 290 seconds on the phone (D182)`. 13: `Scripts: known-bad reads
each check's verdict and names Haiku's misses; N27 to N29 as cases`. 14: `App: night file version 6, the composed lines
and state kept, the readings shown plainly (D183, TO TRY)`. 14b: `Checks: the mutation rows for the orchestration;
stale rows repointed; test names under twelve words`.

### Task 14b · the rows, the stale rows, the names

The server rows S510 to S569 (S557 not used: a decline is refused by two separate guards, the text left out and the
kind checked, so breaking one alone shows nothing); the app rows A1676 to A1695 (in Task 14's block). 37 existing
server rows and 42 existing app rows pointed at code or test names this amendment moved; each is repointed at the code
as it stands, and so are A890 and A1302, whose line Task 3's `strictUsage` lengthened. Seven server rows are retired with the rules they
broke: S296 (the thinking field the request no longer has), S320 (the fail marker), S482 and S484 (the budget-to-effort
map), S485 and S486 (now S514's and S291's), S499 (an unwired step, which no longer exists). Test names of twelve
words or more, and row fragments as long, are shortened or split into adjacent literals (G4); every row's strings are
unchanged by the split (proven by loading the tables before and after).

### Part 8's proof

1. Built in `.scratch/or2/w/` (the repository at `d7a23ba` copied without `.git`, the server's `node_modules`
   linked), test-first, a snapshot after each task.
2. **Replayed**: Task 3's block and the twelve blocks above applied in order with `git apply` (`GIT_CEILING_DIRECTORIES`
   set) to a fresh copy of `d7a23ba`, the generator run after 5 and 7: `server/src`, `server/test`, `server/scripts`,
   `server/infra`, `server/instructions`, `app/lib`, `app/test` and `tool` byte-identical to the build; there `npm run
   check` clean, `ℹ tests 491`, `ℹ fail 0`; `No issues found!`; `+1342 ~9: All tests passed!`; `modelgen: equal`; the
   guards' walk finds nothing the base's does not.
3. **Rows**: the whole server table run on the build (496 rows as they stood: 459 caught, 37 stale, repointed), then
   the 30 repointed and 60 new rows: all caught after five were rewritten so they compile and one sharpened test;
   app rows on every changed file (523: 481 caught, 42 stale, repointed and caught) and the 20 new ones: all caught.
   The guards' own: `mutations: 285 run, all caught`; their tests: 460, all passing but `test_check_all` (git).
   Totals now: 548 server rows, 1,566 app rows.
4. **One timing test under load** (`retries_test.dart`, Soniox's error) failed once while the server's rows ran in
   parallel on the same Mac, and passes alone and in a full run; noted, not changed.
5. **Not proven here**: anything live (the models' real answers, the time a real chain takes, the deploy), and the
   rehearsal of the storage change on a phone.

### The owner's by-eye look (Task 18), the checklist

In SoulDreams Dev on the phone, after the rehearsal and Task 15's deploy, invented nights only (THE GATE shut):
1. `two-dreams-en`: Start Interpretation; the mirror shows two boxes; Looks right. What stood out shows a line that is
   not W1's stand-in (D's), or W1's stand-in where D's failed. Answer; a question follows that names something of the
   night in its own words; answer twice with nothing new: the stance follows. The asking; then a bridge naming one
   image, or straight to AI·3. The readings come (up to five minutes): each bubble starts `[W12]` then a why-line
   quoting the night, a blank line, its paragraphs; labels `[W13]` until W13 has words; an arc, if any, last under
   MP·52. The close's first invitation shows a composed line or MP·21's stand-in.
2. `one-dream-sv`: no composed line anywhere (every stand-in), no question; the bridge, if any, W5's stand-in with the
   image.
3. A failure (airplane mode during the readings): C4-P·6 alone; the night stays unread.
4. Life Context Off: nothing kept is sent (no change to see; the plan's test proves it).
No screenshot without asking (R12).

### Block: Task 4 · the table's efforts

```diff
diff --git a/server/scripts/cases.ts b/server/scripts/cases.ts
index caee69a..b889e93 100644
--- a/server/scripts/cases.ts
+++ b/server/scripts/cases.ts
@@ -95,7 +95,7 @@ export async function runCases(deps: CasesDeps): Promise<{ answered: number; fai
     for (const [modelIndex, model] of CLAUDE_NAMES.entries()) {
       const price = deps.prices[model];
       if (!validPrice(price)) throw new Error('no-price');
-      const choice = { model, reasoningCap: entry.setups.A.thinkingBudget, maxOutputTokens: entry.maxOutputTokens };
+      const choice = { model, effort: entry.setups.A.effort, maxOutputTokens: entry.maxOutputTokens };
       const ask: Ask = (step: Step, prompt) =>
         callModel(step, prompt, {
           setup: { ...setupsFrom(deps.table).A, [c.step]: choice },
diff --git a/server/scripts/known-bad.ts b/server/scripts/known-bad.ts
index b036f46..0b90fbd 100644
--- a/server/scripts/known-bad.ts
+++ b/server/scripts/known-bad.ts
@@ -49,7 +49,7 @@ export async function knownBad(deps: KnownBadDeps): Promise<KnownBadResult> {
       const price = deps.prices[setup.model];
       if (!validPrice(price)) throw new Error('no-price');
       const answer = await deps.caller(
-        { model: setup.model, reasoningCap: setup.thinkingBudget, maxOutputTokens: step.maxOutputTokens },
+        { model: setup.model, effort: setup.effort, maxOutputTokens: step.maxOutputTokens },
         { fixed: filesFor(step).map(deps.instructions), words: fixture.input },
         false,
       );
diff --git a/server/scripts/three-models.ts b/server/scripts/three-models.ts
index 383c1cf..44923c8 100644
--- a/server/scripts/three-models.ts
+++ b/server/scripts/three-models.ts
@@ -7,6 +7,7 @@
 // a file of the owner's choosing (for the founder's comparison), never
 // logged; the log gets numbers only (R3). The other steps need the
 // orchestration for their tails (part four). Run through run.ts with --live.
+import type { Effort } from '../src/effort.ts';
 import { type Caller, CLAUDE_NAMES, type ClaudeName, costOf, type Price, validPrice } from '../src/models.ts';
 import { promptOf } from '../src/opening.ts';
 import type { Lang } from '../src/reading.ts';
@@ -16,10 +17,10 @@ import { systemOf, type TableStep } from '../src/steps-table.ts';
 /** Which models each step is asked of: all three, or its own in setup A or B. */
 export type Pick = 'three' | 'A' | 'B';
 
-/** [step]'s models and thinking budgets for [pick]. */
-export function modelsFor(step: TableStep, pick: Pick): { model: ClaudeName; budget: number }[] {
-  if (pick !== 'three') return [{ model: step.setups[pick].model, budget: step.setups[pick].thinkingBudget }];
-  return CLAUDE_NAMES.map((model) => ({ model, budget: step.setups.A.thinkingBudget }));
+/** [step]'s models and efforts for [pick]: all three at setup A's effort, or the setup's own. */
+export function modelsFor(step: TableStep, pick: Pick): { model: ClaudeName; effort: Effort }[] {
+  if (pick !== 'three') return [{ model: step.setups[pick].model, effort: step.setups[pick].effort }];
+  return CLAUDE_NAMES.map((model) => ({ model, effort: step.setups.A.effort }));
 }
 
 /** The entries whose tail is only the night, and which part of it. */
@@ -70,14 +71,14 @@ export async function threeModels(deps: ThreeModelsDeps): Promise<Run[]> {
       continue;
     }
     const system = [{ name: step.system, text: systemOf(step, deps.instructions) }];
-    for (const { model, budget } of modelsFor(step, deps.pick ?? 'three')) {
+    for (const { model, effort } of modelsFor(step, deps.pick ?? 'three')) {
       const modelIndex = CLAUDE_NAMES.indexOf(model);
       // The price is read before the request goes out, never after.
       const price = deps.prices[model];
       if (!validPrice(price)) throw new Error('no-price');
       for (const [night, n] of deps.nights.entries()) {
         const prompt = part === 'dreams' ? promptOf(system, { lang: n.lang as Lang, dreams: n.dreams }) : { fixed: [system[0]!.text], words: n.lang };
-        const answer = await deps.caller({ model, reasoningCap: budget, maxOutputTokens: step.maxOutputTokens }, prompt, false);
+        const answer = await deps.caller({ model, effort, maxOutputTokens: step.maxOutputTokens }, prompt, false);
         const cost = costOf(price, answer.usage);
         deps.save(`three-models-${step.id}-${model}-${night}`, { step: step.id, model, night, text: answer.text, usage: answer.usage, cost });
         safeLog('scriptStep', [index, modelIndex, night, answer.usage.input, answer.usage.output, cost]);
diff --git a/server/src/anthropic.ts b/server/src/anthropic.ts
index 7595204..ddb685d 100644
--- a/server/src/anthropic.ts
+++ b/server/src/anthropic.ts
@@ -12,7 +12,7 @@
 // 2026-11-28: Models overview, API versions, Data residency, Effort, Errors,
 // Handling stop reasons, Pricing, Prompt caching, API and data retention.]
 import { ANTHROPIC_MESSAGES_URL } from './hosts.ts';
-import { THINKING_ROOM, thinkingFor } from './effort.ts';
+import { roomFor } from './effort.ts';
 import { type Answer, type Caller, CLAUDE_NAMES, type ClaudeName, type ModelChoice, ModelFailure, type Price, type Prompt } from './models.ts';
 
 /** The API version sent with every request [READ, API versions]. */
@@ -40,14 +40,13 @@ export function requestOf(choice: ModelChoice, prompt: Prompt, geo: Geo): Record
   if (!(CLAUDE_NAMES as readonly string[]).includes(choice.model)) throw new Error('no-model');
   if (choice.maxOutputTokens === undefined) throw new Error('no-max');
   if (prompt.words === '') throw new Error('no-words');
-  const { effort, thinking } = thinkingFor(choice.model as ClaudeName, choice.reasoningCap ?? 0);
+  const room = roomFor(choice.effort);
   return {
     model: choice.model,
-    max_tokens: choice.maxOutputTokens + THINKING_ROOM,
+    max_tokens: choice.maxOutputTokens + room,
     system: prompt.fixed.map((text) => ({ type: 'text', text })),
     messages: [{ role: 'user', content: prompt.words }],
-    output_config: { effort },
-    ...(thinking === undefined ? {} : { thinking }),
+    output_config: { effort: choice.effort },
     inference_geo: geo,
   };
 }
diff --git a/server/src/bedrock.ts b/server/src/bedrock.ts
index 0850b51..38ad5dc 100644
--- a/server/src/bedrock.ts
+++ b/server/src/bedrock.ts
@@ -13,7 +13,7 @@
 // activation. A model's profile id and price are read from
 // AWS's own pages at activation, never assumed: both are unset here, and a
 // call with either unset fails. Every error is a code, never a word (R3).
-import { type Effort, THINKING_ROOM, type Thinking, thinkingFor } from './effort.ts';
+import { type Effort, roomFor } from './effort.ts';
 import type { Answer, Caller, ClaudeName, ModelChoice, Prompt } from './models.ts';
 
 /** The part of Bedrock's Converse request this adapter uses. */
@@ -27,7 +27,6 @@ export interface ConverseInput {
   readonly inferenceConfig: { readonly maxTokens: number };
   readonly additionalModelRequestFields: {
     readonly output_config: { readonly effort: Effort };
-    readonly thinking?: Thinking['thinking'];
   };
 }
 
@@ -55,7 +54,7 @@ export const PROFILE_IDS: ProfileIds = Object.freeze({});
  */
 export function tokensFor(choice: ModelChoice): number {
   if (choice.maxOutputTokens === undefined) throw new Error('no-max');
-  return choice.maxOutputTokens + THINKING_ROOM;
+  return choice.maxOutputTokens + roomFor(choice.effort);
 }
 
 function count(n: number | undefined, required: boolean): number {
@@ -75,13 +74,12 @@ export function bedrockCaller(converse: Converse, profiles: ProfileIds = PROFILE
     if (modelId === undefined) throw new Error('no-profile');
     const maxTokens = tokensFor(choice);
     if (prompt.words === '') throw new Error('no-words');
-    const { effort, thinking } = thinkingFor(choice.model as ClaudeName, choice.reasoningCap ?? 0);
     const reply = await converse({
       modelId,
       system: prompt.fixed.map((text) => ({ text })),
       messages: [{ role: 'user', content: [{ text: prompt.words }] }],
       inferenceConfig: { maxTokens },
-      additionalModelRequestFields: { output_config: { effort }, ...(thinking === undefined ? {} : { thinking }) },
+      additionalModelRequestFields: { output_config: { effort: choice.effort as Effort } },
     });
     const text = (reply.output?.message?.content ?? []).map((part) => part.text ?? '').join('');
     if (text === '') throw new Error('no-text');
diff --git a/server/src/effort.ts b/server/src/effort.ts
index 20e00aa..f3b426b 100644
--- a/server/src/effort.ts
+++ b/server/src/effort.ts
@@ -1,40 +1,29 @@
-// How a step's thinking is asked for, on both adapters (head's message 46,
-// answer 50; D179): as an effort level, never as a thinking budget, which
-// Claude Opus, Sonnet and Haiku 5.5 refuse [READ, platform.claude.com,
-// Effort, 2026-11-28]. Draft 2's table still gives budgets (0, 1024, 2048);
-// each is read here as an effort. PROVISIONAL: the plan's values, until the
-// Model Work worker's restated per-step values arrive and replace them.
-import type { ClaudeName } from './models.ts';
+// How a step's reasoning is asked for, on both adapters: as the effort level
+// the settings table gives each step in each setup (Draft 2, revised; head's
+// messages 48 and 49), never as a thinking budget. The table says the build
+// sends no thinking-disable on any step, so each model thinks as it does by
+// default at that effort; the request carries the effort alone
+// [steps.json, "reasoning"].
 
-/**
- * Room for the model's thinking on top of the step's output cap: thinking
- * counts within max_tokens [READ, Effort], and Claude Opus 5.5 always thinks
- * (the plan's question 2; provisional).
- */
-export const THINKING_ROOM = 8000;
-
-export type Effort = 'low' | 'medium' | 'high';
-
-/** How a step's thinking budget in the table is sent: budget_tokens is refused by these models [READ, Effort]. Provisional. */
-export const EFFORTS: Readonly<Record<number, Effort>> = Object.freeze({ 0: 'low', 1024: 'medium', 2048: 'high' });
-
-export interface Thinking {
-  readonly effort: Effort;
-  readonly thinking?: { readonly type: 'adaptive' | 'disabled' | 'between_tools' };
-}
+/** The effort levels the table may name. */
+export const EFFORTS = ['low', 'medium', 'high', 'xhigh', 'max'] as const;
+export type Effort = (typeof EFFORTS)[number];
 
 /**
- * The effort and thinking sent for [budget] on [model] (the plan's question
- * 2): no budget is the least thinking each model allows (Opus 5.5 cannot
- * stop thinking; Sonnet 5.5 stops with between_tools, Haiku 5.5 with
- * disabled, both at low effort [READ, Effort]); a budget is adaptive
- * thinking at its effort. A budget with no effort is refused.
+ * Room for the model's thinking on top of the step's output cap, as the
+ * thinking counts within max_tokens (D182, the plan's question 14): less at
+ * low effort, so a call's worst case is smaller.
  */
-export function thinkingFor(model: ClaudeName, budget: number): Thinking {
-  const effort = EFFORTS[budget];
+export const THINKING_ROOM: Readonly<Record<Effort, number>> = Object.freeze({
+  low: 2000,
+  medium: 8000,
+  high: 8000,
+  xhigh: 8000,
+  max: 8000,
+});
+
+/** The room for [effort]; a call with no effort is refused before any request. */
+export function roomFor(effort: Effort | undefined): number {
   if (effort === undefined) throw new Error('no-effort');
-  if (budget > 0) return { effort, thinking: { type: 'adaptive' } };
-  if (model === 'claude-sonnet-5-5') return { effort, thinking: { type: 'between_tools' } };
-  if (model === 'claude-haiku-5-5') return { effort, thinking: { type: 'disabled' } };
-  return { effort };
+  return THINKING_ROOM[effort];
 }
diff --git a/server/src/models.ts b/server/src/models.ts
index 6248c44..970f656 100644
--- a/server/src/models.ts
+++ b/server/src/models.ts
@@ -10,6 +10,7 @@
 // table, filled at the intake); one names the setup in force. The models
 // stay switched off (D164 item 3, one setting) until AWS grants access and
 // their caller exists: while off, every step calls its stand-in.
+import type { Effort } from './effort.ts';
 import { safeLog } from './safe-log.ts';
 
 /**
@@ -63,10 +64,10 @@ export const MODELS = [
 ] as const;
 export type ModelName = (typeof MODELS)[number];
 
-/** A step's model, with its reasoning capped in tokens where it has one, and its output cap. */
+/** A step's model, its effort (the settings table's) and its output cap. */
 export interface ModelChoice {
   readonly model: ModelName;
-  readonly reasoningCap?: number;
+  readonly effort?: Effort;
   readonly maxOutputTokens?: number;
 }
 
@@ -91,8 +92,8 @@ const standIns = (): Setup =>
 /** The two setups of Draft 2's settings table (head's message 35); the stand-ins until the intake fills them. */
 export const SETUPS: Readonly<Record<'A' | 'B', Setup>> = Object.freeze({ A: standIns(), B: standIns() });
 
-/** The setup in force. */
-export const ACTIVE: 'A' | 'B' = 'A';
+/** The setup in force: B (head's message 48; the plan's question 8); A by the scripts only. */
+export const ACTIVE: 'A' | 'B' = 'B';
 
 /** The one setting: the model for each step. */
 export const SETUP: Setup = SETUPS[ACTIVE];
diff --git a/server/src/steps-table.ts b/server/src/steps-table.ts
index 3a7c19a..648ed1d 100644
--- a/server/src/steps-table.ts
+++ b/server/src/steps-table.ts
@@ -8,6 +8,7 @@
 // interface's steps each entry belongs to waits for the orchestration (the
 // plan's question 30).
 import { readFileSync } from 'node:fs';
+import { EFFORTS, type Effort } from './effort.ts';
 import { LETTER_STEPS, type ModelChoice, type Setup, STAND_INS, STEPS, type Step } from './models.ts';
 
 /** The table's file name in the instructions folder. */
@@ -22,7 +23,7 @@ export type Role = (typeof ROLES)[number];
 
 export interface StepSetting {
   readonly model: ClaudeModel;
-  readonly thinkingBudget: number;
+  readonly effort: Effort;
 }
 
 export interface TableStep {
@@ -52,7 +53,8 @@ const whole = (v: unknown, least: number): number => (Number.isInteger(v) && (v
 function settingOf(v: unknown): StepSetting {
   const s = record(v);
   const model = (CLAUDE_MODELS as readonly unknown[]).includes(s['model']) ? (s['model'] as ClaudeModel) : bad();
-  return { model, thinkingBudget: whole(s['thinking_budget'], 0) };
+  const effort = (EFFORTS as readonly unknown[]).includes(s['effort']) ? (s['effort'] as Effort) : bad();
+  return { model, effort };
 }
 
 /** The steps of [text], checked whole. */
@@ -171,8 +173,8 @@ export function liveEntry(step: Step, table: readonly TableStep[]): TableStep |
 
 /**
  * The two setups of [table] (head's message 35; D179): each step that runs
- * one entry live takes that entry's model, thinking budget and output cap in
- * the setup; every other step keeps its stand-in.
+ * one entry live takes that entry's model, effort and output cap in the
+ * setup; every other step keeps its stand-in.
  */
 export function setupsFrom(table: readonly TableStep[]): Readonly<Record<'A' | 'B', Setup>> {
   const setup = (which: 'A' | 'B'): Setup =>
@@ -182,7 +184,7 @@ export function setupsFrom(table: readonly TableStep[]): Readonly<Record<'A' | '
           const entry = liveEntry(step, table);
           if (entry === undefined) return [step, Object.freeze({ model: STAND_INS[step] })];
           const s = entry.setups[which];
-          return [step, Object.freeze({ model: s.model, reasoningCap: s.thinkingBudget, maxOutputTokens: entry.maxOutputTokens })];
+          return [step, Object.freeze({ model: s.model, effort: s.effort, maxOutputTokens: entry.maxOutputTokens })];
         }),
       ) as Record<Step, ModelChoice>,
     );
diff --git a/server/test/anthropic.test.ts b/server/test/anthropic.test.ts
index 4c7c4ca..53457d1 100644
--- a/server/test/anthropic.test.ts
+++ b/server/test/anthropic.test.ts
@@ -15,13 +15,13 @@ import {
   REQUEST_MS,
   requestOf,
 } from '../src/anthropic.ts';
-import { EFFORTS, THINKING_ROOM, thinkingFor } from '../src/effort.ts';
+import { EFFORTS, THINKING_ROOM, roomFor } from '../src/effort.ts';
 import { ANTHROPIC_MESSAGES_URL } from '../src/hosts.ts';
 import { CLAUDE_NAMES, ModelFailure } from '../src/models.ts';
 
 const KEY = 'invented-anthropic-key';
 const prompt = { fixed: ['first fixed', 'second fixed'], words: '{"dreams":["the words"]}' };
-const opus = { model: 'claude-opus-5-5', maxOutputTokens: 300 } as const;
+const opus = { model: 'claude-opus-5-5', effort: 'low', maxOutputTokens: 300 } as const;
 
 interface Sent {
   url: string;
@@ -69,7 +69,6 @@ test('US-only inference, the API version, Anthropic offers two geos', () => {
   assert.equal(ANTHROPIC_VERSION, '2026-10-21');
   assert.equal(REQUEST_MS, 50000);
   assert.equal(REQUEST_BYTES_LIMIT, 90000);
-  assert.equal(THINKING_ROOM, 8000);
 });
 
 test('the request: system blocks first, the words last, nothing else', async () => {
@@ -81,7 +80,7 @@ test('the request: system blocks first, the words last, nothing else', async ()
   assert.deepEqual(s?.headers, { 'x-api-key': KEY, 'anthropic-version': '2026-10-21', 'content-type': 'application/json' });
   assert.deepEqual(s?.body, {
     model: 'claude-opus-5-5',
-    max_tokens: 300 + THINKING_ROOM,
+    max_tokens: 300 + THINKING_ROOM.low,
     system: [
       { type: 'text', text: 'first fixed' },
       { type: 'text', text: 'second fixed' },
@@ -118,24 +117,19 @@ test('inference anywhere but where asked, or not said, fails', async () => {
   await code(anthropicCaller(fake(200, unsaid).send, async () => KEY)(opus, prompt, false), -6);
 });
 
-test('the thinking budget as effort: each model its least thinking', () => {
-  assert.deepEqual(EFFORTS, { 0: 'low', 1024: 'medium', 2048: 'high' });
-  assert.deepEqual(thinkingFor('claude-opus-5-5', 0), { effort: 'low' });
-  assert.deepEqual(thinkingFor('claude-sonnet-5-5', 0), { effort: 'low', thinking: { type: 'between_tools' } });
-  assert.deepEqual(thinkingFor('claude-haiku-5-5', 0), { effort: 'low', thinking: { type: 'disabled' } });
+test("the table's effort, alone: no thinking field, no budget; the room by effort", () => {
+  assert.deepEqual(EFFORTS, ['low', 'medium', 'high', 'xhigh', 'max']);
+  assert.deepEqual(THINKING_ROOM, { low: 2000, medium: 8000, high: 8000, xhigh: 8000, max: 8000 });
   for (const model of CLAUDE_NAMES) {
-    assert.deepEqual(thinkingFor(model, 1024), { effort: 'medium', thinking: { type: 'adaptive' } });
-    assert.deepEqual(thinkingFor(model, 2048), { effort: 'high', thinking: { type: 'adaptive' } });
-    assert.throws(() => thinkingFor(model, 512), /no-effort/);
+    for (const effort of EFFORTS) {
+      const body = requestOf({ model, effort, maxOutputTokens: 700 }, prompt, 'us');
+      assert.deepEqual(body['output_config'], { effort });
+      assert.equal('thinking' in body, false);
+      assert.equal(body['max_tokens'], 700 + roomFor(effort));
+      assert.equal(JSON.stringify(body).includes('budget'), false);
+    }
   }
-});
-
-test('a budget goes as effort, never as budget_tokens', () => {
-  const body = requestOf({ model: 'claude-sonnet-5-5', reasoningCap: 2048, maxOutputTokens: 700 }, prompt, 'us');
-  assert.deepEqual(body['output_config'], { effort: 'high' });
-  assert.deepEqual(body['thinking'], { type: 'adaptive' });
-  assert.equal(body['max_tokens'], 700 + THINKING_ROOM);
-  assert.equal(JSON.stringify(body).includes('budget'), false);
+  assert.throws(() => requestOf({ model: 'claude-opus-5-5', maxOutputTokens: 1 }, prompt, 'us'), /no-effort/);
 });
 
 test('refused before sending: no cap, no words, caching, not Claude', async () => {
diff --git a/server/test/bedrock.test.ts b/server/test/bedrock.test.ts
index 56bf5dd..c2ffeeb 100644
--- a/server/test/bedrock.test.ts
+++ b/server/test/bedrock.test.ts
@@ -20,7 +20,7 @@ const answered: Converse = async () => ({
   usage: { inputTokens: 11, outputTokens: 7, cacheReadInputTokens: 0, cacheWriteInputTokens: 0 },
 });
 
-const choice = { model: 'claude-opus-5-5', maxOutputTokens: 200 } as const;
+const choice = { model: 'claude-opus-5-5', effort: 'low', maxOutputTokens: 200 } as const;
 const prompt = { fixed: ['[fixed one]', '[fixed two]'], words: '[the words]' };
 
 test('off: profiles and prices unset, the models not live', () => {
@@ -45,28 +45,26 @@ test('a request: fixed text as the system, words last', async () => {
     modelId: 'profile-opus',
     system: [{ text: '[fixed one]' }, { text: '[fixed two]' }],
     messages: [{ role: 'user', content: [{ text: '[the words]' }] }],
-    inferenceConfig: { maxTokens: 200 + THINKING_ROOM },
+    inferenceConfig: { maxTokens: 200 + THINKING_ROOM.low },
     additionalModelRequestFields: { output_config: { effort: 'low' } },
   });
   assert.equal(got.text, '[answer a][answer b]');
   assert.deepEqual(got.usage, { input: 11, output: 7, cacheRead: 0, cacheWrite: 0 });
 });
 
-test('thinking as effort, never a budget, the room on top', async () => {
+test('the effort alone, never a budget or a thinking field, the room on top', async () => {
   let seen: ConverseInput | undefined;
   const caller = bedrockCaller(async (input) => {
     seen = input;
     return answered(input);
   }, PROFILES);
-  await caller({ model: 'claude-sonnet-5-5', reasoningCap: 1024, maxOutputTokens: 500 }, prompt, false);
+  await caller({ model: 'claude-sonnet-5-5', effort: 'medium', maxOutputTokens: 500 }, prompt, false);
   assert.equal(seen?.modelId, 'profile-sonnet');
-  assert.deepEqual(seen?.additionalModelRequestFields, { output_config: { effort: 'medium' }, thinking: { type: 'adaptive' } });
+  assert.deepEqual(seen?.additionalModelRequestFields, { output_config: { effort: 'medium' } });
   assert.equal(JSON.stringify(seen).includes('budget'), false);
-  assert.equal(seen?.inferenceConfig.maxTokens, 500 + THINKING_ROOM);
-  await caller({ model: 'claude-haiku-5-5', maxOutputTokens: 200 }, prompt, false);
-  assert.deepEqual(seen?.additionalModelRequestFields, { output_config: { effort: 'low' }, thinking: { type: 'disabled' } });
-  assert.equal(tokensFor({ model: 'claude-sonnet-5-5', reasoningCap: 1024, maxOutputTokens: 500 }), 500 + THINKING_ROOM);
-  assert.equal(tokensFor({ model: 'claude-haiku-5-5', maxOutputTokens: 200 }), 200 + THINKING_ROOM);
+  assert.equal(seen?.inferenceConfig.maxTokens, 500 + THINKING_ROOM.medium);
+  assert.equal(tokensFor({ model: 'claude-haiku-5-5', effort: 'low', maxOutputTokens: 200 }), 200 + THINKING_ROOM.low);
+  assert.throws(() => tokensFor({ model: 'claude-haiku-5-5', maxOutputTokens: 200 }), /no-effort/);
 });
 
 test('what fails, with a code and never a word', async () => {
diff --git a/server/test/handler.test.ts b/server/test/handler.test.ts
index da5d3d6..9bb1e64 100644
--- a/server/test/handler.test.ts
+++ b/server/test/handler.test.ts
@@ -361,8 +361,8 @@ const entry = (id: string) => ({
   role: 'data',
   system: `${id}.md`,
   check_step: null,
-  setup_A: { model: 'claude-opus-5-5', thinking_budget: 0 },
-  setup_B: { model: 'claude-haiku-5-5', thinking_budget: 0 },
+  setup_A: { model: 'claude-haiku-5-5', effort: 'low' },
+  setup_B: { model: 'claude-opus-5-5', effort: 'low' },
   max_output_tokens: 300,
   cohort_0: true,
 });
diff --git a/server/test/models.test.ts b/server/test/models.test.ts
index 8d603d9..b616c2f 100644
--- a/server/test/models.test.ts
+++ b/server/test/models.test.ts
@@ -63,10 +63,10 @@ test('the steps, and one setting naming each step its model', () => {
   assert.ok(Object.isFrozen(SETUP));
 });
 
-test('setups A and B; A in force; both stand-ins for now', () => {
+test('setups A and B; B in force; both stand-ins for now', () => {
   assert.deepEqual(Object.keys(SETUPS), ['A', 'B']);
-  assert.equal(ACTIVE, 'A');
-  assert.equal(SETUP, SETUPS.A);
+  assert.equal(ACTIVE, 'B');
+  assert.equal(SETUP, SETUPS.B);
   assert.deepEqual(SETUPS.B, SETUPS.A);
   assert.ok(Object.isFrozen(SETUPS) && Object.isFrozen(SETUPS.B));
 });
@@ -128,15 +128,15 @@ test('prompt caching is off until confirmed', () => {
   assert.equal(PROMPT_CACHING, false);
 });
 
-test("a call goes to its step's model, prompt and caching switch", async () => {
+test("a call goes to its step's model and effort, prompt and caching switch", async () => {
   const seen: unknown[] = [];
   const caller: Caller = async (choice, p, cache) => {
     seen.push([choice, p, cache]);
     return { text: 'x', usage: { input: 10, output: 2, cacheRead: 3, cacheWrite: 4 } };
   };
-  const setup = { ...SETUP, readings: { model: 'stand-in' as const, reasoningCap: 64 } };
+  const setup = { ...SETUP, readings: { model: 'stand-in' as const, effort: 'high' as const } };
   const answer = await callModel('readings', prompt, { setup, callers: { 'stand-in': caller, 'stand-in-scenery': standInSceneryCaller }, caching: false, live: true });
-  assert.deepEqual(seen, [[{ model: 'stand-in', reasoningCap: 64 }, prompt, false]]);
+  assert.deepEqual(seen, [[{ model: 'stand-in', effort: 'high' }, prompt, false]]);
   assert.deepEqual(answer, {
     text: 'x',
     call: { step: 'readings', model: 'stand-in', input: 10, output: 2, cacheRead: 3, cacheWrite: 4, cost: 0 },
diff --git a/server/test/scripts.test.ts b/server/test/scripts.test.ts
index 7730bc2..c3dcd5c 100644
--- a/server/test/scripts.test.ts
+++ b/server/test/scripts.test.ts
@@ -31,8 +31,8 @@ const entry = (id: string, role: string, over: Record<string, unknown> = {}) =>
   role,
   system: `${id}.md`,
   check_step: null,
-  setup_A: { model: 'claude-opus-5-5', thinking_budget: 0 },
-  setup_B: { model: 'claude-haiku-5-5', thinking_budget: 0 },
+  setup_A: { model: 'claude-opus-5-5', effort: 'low' },
+  setup_B: { model: 'claude-haiku-5-5', effort: 'low' },
   max_output_tokens: 100,
   cohort_0: true,
   ...over,
@@ -273,11 +273,11 @@ test('known-bad: a marker empty or in the input is refused', async () => {
 
 // D179: the setups, Draft 2's cases and the runner's Anthropic way, against
 // a fake send; nothing here reaches Anthropic or AWS.
-test('a setup asks each step of its own model and budget', () => {
-  const [a] = parseTable(JSON.stringify({ steps: [entry('A', 'data', { setup_B: { model: 'claude-sonnet-5-5', thinking_budget: 1024 } })] }));
+test('a setup asks each step of its own model and effort', () => {
+  const [a] = parseTable(JSON.stringify({ steps: [entry('A', 'data', { setup_B: { model: 'claude-sonnet-5-5', effort: 'medium' } })] }));
   assert.ok(a !== undefined);
-  assert.deepEqual(modelsFor(a, 'A'), [{ model: 'claude-opus-5-5', budget: 0 }]);
-  assert.deepEqual(modelsFor(a, 'B'), [{ model: 'claude-sonnet-5-5', budget: 1024 }]);
+  assert.deepEqual(modelsFor(a, 'A'), [{ model: 'claude-opus-5-5', effort: 'low' }]);
+  assert.deepEqual(modelsFor(a, 'B'), [{ model: 'claude-sonnet-5-5', effort: 'medium' }]);
   assert.deepEqual(modelsFor(a, 'three').map((m) => m.model), ['claude-opus-5-5', 'claude-sonnet-5-5', 'claude-haiku-5-5']);
 });
 
diff --git a/server/test/steps-table.test.ts b/server/test/steps-table.test.ts
index dfc1398..8a8d81c 100644
--- a/server/test/steps-table.test.ts
+++ b/server/test/steps-table.test.ts
@@ -25,14 +25,14 @@ import {
   takesInstructions,
 } from '../src/steps-table.ts';
 
-const setup = (model = 'claude-opus-5-5', budget = 0) => ({ model, thinking_budget: budget });
+const setup = (model = 'claude-opus-5-5', effort = 'low') => ({ model, effort });
 const step = (id: string, over: Record<string, unknown> = {}) => ({
   id,
   role: 'compose',
   system: `${id}.md`,
   check_step: null,
   setup_A: setup(),
-  setup_B: setup('claude-haiku-5-5', 1024),
+  setup_B: setup('claude-haiku-5-5', 'medium'),
   max_output_tokens: 200,
   cohort_0: true,
   ...over,
@@ -47,8 +47,8 @@ test('a step with its check step, both setups and its cap', () => {
     system: 'A.md',
     checkStep: 'A-check',
     setups: {
-      A: { model: 'claude-opus-5-5', thinkingBudget: 0 },
-      B: { model: 'claude-haiku-5-5', thinkingBudget: 1024 },
+      A: { model: 'claude-opus-5-5', effort: 'low' },
+      B: { model: 'claude-haiku-5-5', effort: 'medium' },
     },
     maxOutputTokens: 200,
     cohort0: true,
@@ -63,8 +63,8 @@ test('what is refused: a code, never a word of the table', () => {
     'not JSON': '{',
     'no steps': '{}',
     'a model not known': table(step('A', { setup_A: setup('gpt') })),
-    'a budget below zero': table(step('A', { setup_B: setup('claude-haiku-5-5', -1) })),
-    'a budget not whole': table(step('A', { setup_B: setup('claude-haiku-5-5', 1.5) })),
+    'an effort not known': table(step('A', { setup_B: setup('claude-haiku-5-5', 'none') })),
+    'a budget in place of an effort': table(step('A', { setup_B: { model: 'claude-haiku-5-5', thinking_budget: 0 } })),
     'a cap of zero': table(step('A', { max_output_tokens: 0 })),
     'a role not known': table(step('A', { role: 'x' })),
     'a file in a folder': table(step('A', { system: 'a/A.md' })),
@@ -211,6 +211,28 @@ test("Draft 2's A and B compose; only they run live", () => {
   }
 });
 
+test("each setup's effort is one of the five; a budget alone, or none, is refused", () => {
+  for (const effort of ['low', 'medium', 'high', 'xhigh', 'max']) {
+    assert.equal(parseTable(table(step('A', { setup_A: setup('claude-opus-5-5', effort) })))[0]?.setups.A.effort, effort);
+  }
+  for (const bad of [{ model: 'claude-opus-5-5', thinking_budget: 0 }, { model: 'claude-opus-5-5' }, setup('claude-opus-5-5', 'none')]) {
+    assert.throws(() => parseTable(table(step('A', { setup_B: bad }))), /steps-table/);
+  }
+});
+
+test("the copied table: setup B is head's message 48's", () => {
+  const real = readTable(new URL('../instructions/', import.meta.url));
+  const model = (id: string): string | undefined => real.find((e) => e.id === id)?.setups.B.model;
+  for (const id of ['A', 'B']) assert.equal(model(id), 'claude-sonnet-5-5', id);
+  for (const id of ['C', 'F', 'W', 'X']) assert.equal(model(id), 'claude-haiku-5-5', id);
+  for (const e of real.filter((e) => e.role === 'check')) assert.equal(e.setups.B.model, 'claude-haiku-5-5', e.id);
+  for (const e of real.filter((e) => e.role !== 'check' && !['A', 'B', 'C', 'F', 'W', 'X'].includes(e.id))) {
+    assert.equal(e.setups.B.model, 'claude-sonnet-5-5', e.id);
+  }
+  assert.equal(real.length, 31);
+  assert.deepEqual(real.filter((e) => !e.cohort0).map((e) => e.id), ['M']);
+});
+
 test('live: one Cohort 0 entry, no inserts', () => {
   const steps = parseTable(
     table(step('A', { role: 'data' }), step('B', { role: 'data', cohort_0: false }), step('C', { role: 'data', inserts_at_build: ['x'] })),
@@ -225,10 +247,11 @@ test('live: one Cohort 0 entry, no inserts', () => {
 test("Draft 2's setups: A all Opus, B its own", () => {
   const real = readTable(new URL('../instructions/', import.meta.url));
   const { A, B } = setupsFrom(real);
-  assert.deepEqual(A.mirror, { model: 'claude-opus-5-5', reasoningCap: 0, maxOutputTokens: 300 });
-  assert.deepEqual(B.mirror, { model: 'claude-haiku-5-5', reasoningCap: 0, maxOutputTokens: 300 });
-  assert.deepEqual(A.correction, { model: 'claude-opus-5-5', reasoningCap: 0, maxOutputTokens: 500 });
-  assert.deepEqual(B.correction, { model: 'claude-haiku-5-5', reasoningCap: 0, maxOutputTokens: 500 });
+  // Head's message 48: setup B runs A and B on Sonnet 5.5 at low effort.
+  assert.deepEqual(A.mirror, { model: 'claude-opus-5-5', effort: 'low', maxOutputTokens: 300 });
+  assert.deepEqual(B.mirror, { model: 'claude-sonnet-5-5', effort: 'low', maxOutputTokens: 300 });
+  assert.deepEqual(A.correction, { model: 'claude-opus-5-5', effort: 'low', maxOutputTokens: 500 });
+  assert.deepEqual(B.correction, { model: 'claude-sonnet-5-5', effort: 'low', maxOutputTokens: 500 });
   for (const s of STEPS) {
     const entry = liveEntry(s, real);
     if (entry === undefined) {
@@ -237,7 +260,7 @@ test("Draft 2's setups: A all Opus, B its own", () => {
     } else {
       assert.equal(A[s].model, 'claude-opus-5-5');
       assert.equal(B[s].model, entry.setups.B.model);
-      assert.equal(B[s].reasoningCap, entry.setups.B.thinkingBudget);
+      assert.equal(B[s].effort, entry.setups.B.effort);
     }
   }
   assert.ok(Object.isFrozen(A) && Object.isFrozen(A.mirror));
```

### Block: Task 5 · the inserts and lens files, made from the copies

```diff
diff --git a/server/test/dist.test.ts b/server/test/dist.test.ts
index aa92e3c..2544c83 100644
--- a/server/test/dist.test.ts
+++ b/server/test/dist.test.ts
@@ -2,7 +2,7 @@
 // marker and the model's instructions folder beside it (head's message 33).
 // `npm test` builds it first.
 import assert from 'node:assert/strict';
-import { readdirSync, readFileSync } from 'node:fs';
+import { readdirSync, readFileSync, statSync } from 'node:fs';
 import { test } from 'node:test';
 
 const CODE = new URL('../dist/src/', import.meta.url);
@@ -10,7 +10,7 @@ const SOURCE = new URL('../instructions/', import.meta.url);
 
 test('the compiled files, the marker and the instructions, nothing else', () => {
   const files = readdirSync(CODE, { recursive: true }).map(String).sort();
-  const shipped = readdirSync(SOURCE).map((name) => `instructions/${name}`);
+  const shipped = readdirSync(SOURCE, { recursive: true }).map((name) => `instructions/${String(name)}`);
   assert.deepEqual(files, [
     'anthropic.js',
     'bedrock.js',
@@ -63,8 +63,11 @@ test("imports: its own, Node's, and the two AWS clients", () => {
   assert.deepEqual([...outside].sort(), ['@aws-sdk/client-s3', '@aws-sdk/client-ssm', 'node:crypto', 'node:fs']);
 });
 
+// Its subfolders too: the lens files and the inserts made from the checked
+// copies (D182; tool/checks/modelgen.py).
 test('the instructions folder is copied whole, byte for byte', () => {
-  for (const name of readdirSync(SOURCE)) {
+  for (const name of readdirSync(SOURCE, { recursive: true }).map(String)) {
+    if (statSync(new URL(name, SOURCE)).isDirectory()) continue;
     assert.deepEqual(readFileSync(new URL(`instructions/${name}`, CODE)), readFileSync(new URL(name, SOURCE)), name);
   }
 });
diff --git a/tool/checks/g1_words.py b/tool/checks/g1_words.py
index 89cec93..b4561c0 100644
--- a/tool/checks/g1_words.py
+++ b/tool/checks/g1_words.py
@@ -7,8 +7,9 @@
 # made from it. NOT ARMED while the awaiting-import marker exists;
 # refuses the marker beside SOURCES.
 import designgen
+import modelgen
 import wordsgen
-from guardlib import (CSV, DESIGN, FINGERPRINT, GENERATED, LISTS, MARKER, PENDING_CSV,
+from guardlib import (CSV, DESIGN, INSERTS, INSTRUCTIONS, LENSES, FINGERPRINT, GENERATED, LISTS, MARKER, PENDING_CSV,
                       PENDING_FINGERPRINT, SOURCES, TOKENS, WORDS_ASSETS, WORDS_LIB, Finding,
                       parse_sources, sha256)
 
@@ -51,6 +52,33 @@ def design_findings(src):
     return []
 
 
+def model_findings(src):
+    # D182: the lens files and the inserts the model is given are exactly
+    # what modelgen makes from the checked copies and the step files, and
+    # nothing else sits beside them. A tree with none of the copies and
+    # none of the outputs (an invented one) has nothing to prove.
+    made = [p for p in src.paths if p.startswith((LENSES, INSERTS))]
+    present = [p for p in modelgen.copies() if src.has(p)]
+    if not made and not present:
+        return []
+    missing = [Finding(p, 0, 'model-source-missing') for p in modelgen.sources() if not src.has(p)]
+    if missing:
+        return missing
+    steps = {p[len(INSTRUCTIONS):]: src.read(p) for p in src.paths
+             if p.startswith(INSTRUCTIONS) and '/' not in p[len(INSTRUCTIONS):] and p.endswith('.md')}
+    try:
+        outputs = modelgen.generate(src.read, steps)
+    except modelgen.ModelError as e:
+        return [Finding(modelgen.INSERTS_FILE, 0, 'model-generator-refused:' + e.code)]
+    findings = [Finding(p, 0, 'model-unknown-file') for p in made if p not in outputs]
+    for path, data in sorted(outputs.items()):
+        if not src.has(path):
+            findings.append(Finding(path, 0, 'model-generated-missing'))
+        elif src.read(path) != data:
+            findings.append(Finding(path, 0, 'model-generated-differs'))
+    return findings
+
+
 def check(src):
     marker = src.has(MARKER)
     if marker and src.has(SOURCES):
@@ -59,7 +87,7 @@ def check(src):
         return [], ['NOT ARMED (awaiting import)']
     if not src.has(SOURCES):
         return [Finding(SOURCES, 0, 'no-sources')], []
-    design = design_findings(src)
+    design = design_findings(src) + model_findings(src)
     entries, findings = parse_sources(src)
     for path in (CSV, LISTS):
         if path not in entries:
diff --git a/tool/checks/g2_copies.py b/tool/checks/g2_copies.py
index 30d2eb6..dd8017c 100644
--- a/tool/checks/g2_copies.py
+++ b/tool/checks/g2_copies.py
@@ -16,7 +16,7 @@
 # it, see draft2_findings.
 import re
 
-from guardlib import (CSV, DRAFT2, DRAFT2_HEAD, DRAFT2_PRINTS, FINGERPRINT, FINGERPRINTS, FONTS,
+from guardlib import (INSERTS, CSV, DRAFT2, DRAFT2_HEAD, DRAFT2_PRINTS, FINGERPRINT, FINGERPRINTS, FONTS,
                       INSTRUCTION_PLACEHOLDER, INSTRUCTION_PRINTS, INSTRUCTIONS, LENSES, LISTS, MARKER,
                       PAINTING_PRINTS, PAINTINGS, SCREEN_PRINTS, SCREENS, SOURCES, Finding,
                       parse_sources, sha256)
@@ -67,10 +67,11 @@ def instruction_findings(src):
     files = [p for p in src.paths if p.startswith(INSTRUCTIONS) and '/' not in p[len(INSTRUCTIONS):]
              and p != INSTRUCTION_PRINTS]
     # G4 exempts the whole folder and G2 proves only its top: nothing may
-    # sit below it but the lens files, which are G10's.
+    # sit below it but the lens files (G10's) and the inserts, both made
+    # from the checked copies (modelgen.py; G1's, D182).
     findings = [Finding(p, 0, 'instruction-subfolder') for p in src.paths
                 if p.startswith(INSTRUCTIONS) and '/' in p[len(INSTRUCTIONS):]
-                and not p.startswith(LENSES)]
+                and not p.startswith((LENSES, INSERTS))]
     if not src.has(INSTRUCTION_PRINTS):
         for path in files:
             if path != INSTRUCTION_PLACEHOLDER:
diff --git a/tool/checks/guardlib.py b/tool/checks/guardlib.py
index 024089a..ca5cdb8 100644
--- a/tool/checks/guardlib.py
+++ b/tool/checks/guardlib.py
@@ -56,6 +56,9 @@ INSTRUCTIONS = 'server/instructions/'
 INSTRUCTION_PRINTS = 'server/instructions/FINGERPRINTS.txt'
 INSTRUCTION_PLACEHOLDER = 'server/instructions/AWAITING-INSTRUCTIONS.md'
 LENSES = 'server/instructions/lenses/'
+# What the build makes from the checked copies for the model (D182):
+# the marks' texts and the lenses' list (tool/checks/modelgen.py; G1).
+INSERTS = 'server/instructions/inserts/'
 # The Draft 2 documents' fixtures and known-bad tables (head's message 43,
 # item 60): the owner's second intake copies those sections here and lists
 # each in DRAFT2_PRINTS, which G2 proves against INSTRUCTION_PRINTS (the
diff --git a/tool/checks/modelgen.py b/tool/checks/modelgen.py
new file mode 100644
index 0000000..6badb71
--- /dev/null
+++ b/tool/checks/modelgen.py
@@ -0,0 +1,245 @@
+# What the model is given that the build makes from the checked copies
+# (D182; the orchestration plan's Task 6), never written: each one copied
+# word for word.
+#
+# 1. The twelve admitted lens files (C155-I item 2), each as
+#    server/instructions/lenses/<name>.md: a title line with its label
+#    (W13's part, C155-I item 3), then sections 3, 4, 5 and 6 and 11, as
+#    they stand in docs/source/lens-<name>.md; never section 7, no
+#    passages (C155-I item 8). G10 refuses any other `## ` heading there.
+# 2. server/instructions/inserts/inserts.json: for every build-time mark
+#    the step files carry that a copy can fill, its text (`marks`), and
+#    the twelve lenses in W13's order (`lenses`): each one's label, its
+#    file, and whether its section 10 opens by saying it has an account of
+#    a night (`night`, the arc's speakers, Lens Practice §9).
+#
+# The marks it fills: `TECH·n English` (the founder's list, items joined
+# by ", "); `<handle> Must` and `<handle> Never` (the register's columns);
+# `D8 item n Must` and `D8 item n Fails if` (The Opening Draft 8, "Copy
+# the founder must write"); `Close item n Must` and `Close item n Fails
+# if` (The Close Draft 5, the same section). Any other mark is left out,
+# so the server refuses the step that carries it (steps-table.ts systemOf).
+# A wrapped line is joined to the one before it by one space.
+#
+# G1 proves both outputs are exactly what this makes (g1_words.py).
+# Usage: modelgen.py --write | --check (exit 0 done or equal, 1 differs
+# or refused).
+import csv
+import io
+import json
+import os
+import re
+import sys
+
+HERE = os.path.dirname(os.path.abspath(__file__))
+TOP = os.path.dirname(os.path.dirname(HERE))
+sys.path.insert(0, HERE)
+
+import wordsgen  # noqa: E402
+from guardlib import CSV, INSERTS, INSTRUCTIONS, LENSES, LISTS, report  # noqa: E402
+
+OPENING = 'docs/source/the-opening.md'
+CLOSE = 'docs/source/the-close.md'
+INSERTS_FILE = INSERTS + 'inserts.json'
+# W13's parts, in its order (C155-I items 2 and 3), and the file of each.
+LENS_NAMES = ('jungian', 'adlerian', 'existential-phenomenological', 'artemidorus', 'islamic-tabir', 'sufi',
+              'talmudic', 'biblical', 'asclepian', 'tibetan-dream-yoga', 'advaita', 'zhuangzi-liezi')
+LABELS = 'W13'
+SECTIONS = ('3', '4', '5', '6', '11')
+NIGHT = '10'
+COPY_HEADING = '## Copy the founder must write'
+MARK = re.compile('⟨([^⟩]*)⟩')
+ITEM = re.compile(r'^(\d+)\. ')
+TECH = re.compile(r'^(TECH·[1-5]) English$')
+REGISTER_MARK = re.compile(r'^(\S+) (Must|Never)$')
+DOC_MARK = re.compile(r'^(D8|Close) item (\d+) (Must|Fails if)$')
+
+
+class ModelError(Exception):
+    def __init__(self, code):
+        Exception.__init__(self, code)
+        self.code = code
+
+
+def lens_source(name):
+    return 'docs/source/lens-%s.md' % name
+
+
+def copies():
+    # The checked copies only this generator reads.
+    return [OPENING, CLOSE] + [lens_source(n) for n in LENS_NAMES]
+
+
+def sources():
+    # Every path the outputs are made from, besides the step files.
+    return [CSV, LISTS] + copies()
+
+
+def text_of(data, code):
+    try:
+        return data.decode('utf-8')
+    except (UnicodeDecodeError, AttributeError):
+        raise ModelError(code)
+
+
+def sections_of(text):
+    # Each `## n. ` section's lines, its heading first, keyed by n.
+    found = {}
+    current = None
+    for line in text.split('\n'):
+        if line.startswith('## '):
+            m = re.match(r'^## (\d+)\.\s', line)
+            current = m.group(1) if m else None
+            if current is not None:
+                if current in found:
+                    raise ModelError('lens-section-twice')
+                found[current] = [line]
+            continue
+        if current is not None:
+            found[current].append(line)
+    return found
+
+
+def lens_file(label, text):
+    found = sections_of(text)
+    parts = []
+    for n in SECTIONS:
+        if n not in found:
+            raise ModelError('lens-section-missing')
+        parts.append('\n'.join(found[n]).rstrip('\n') + '\n')
+    return ('# %s\n\n' % label + '\n'.join(parts)).encode('utf-8')
+
+
+def night_of(text):
+    # Section 10 opens by saying, in bold, whether the tradition has an
+    # account of a night; only an opening "**Yes" is one (Lens Practice §9).
+    body = [l for l in sections_of(text).get(NIGHT, [])[1:] if l.strip()]
+    if not body:
+        raise ModelError('lens-section-missing')
+    return body[0].startswith('**Yes')
+
+
+def register_rows(data):
+    rows = list(csv.DictReader(io.StringIO(text_of(data, 'register-not-text'))))
+    return {r['handle']: r for r in rows}
+
+
+def copy_items(text):
+    # "Copy the founder must write": each numbered item's text, its
+    # wrapped lines joined by one space, up to the next item, a blank
+    # line, a `---` or the next `## `.
+    lines = text.split('\n')
+    try:
+        start = lines.index(COPY_HEADING)
+    except ValueError:
+        raise ModelError('copy-section-missing')
+    items = {}
+    current = None
+    for line in lines[start + 1:]:
+        if line.startswith('## ') or line.strip() == '---':
+            break
+        m = ITEM.match(line)
+        if m:
+            current = m.group(1)
+            items[current] = [line[m.end():].strip()]
+        elif current is not None and line.strip():
+            items[current].append(line.strip())
+        elif not line.strip():
+            current = None
+    return {n: ' '.join(parts) for n, parts in items.items()}
+
+
+def must_and_fails(item):
+    # The text after "*Must:*" up to "*Fails if:*", and after it to the end.
+    must = item.find('*Must:*')
+    fails = item.find('*Fails if:*')
+    if must == -1 or fails == -1 or fails < must:
+        raise ModelError('copy-item-shape')
+    return item[must + len('*Must:*'):fails].strip(), item[fails + len('*Fails if:*'):].strip()
+
+
+def marks_in(step_files):
+    found = set()
+    for data in step_files.values():
+        found.update(MARK.findall(text_of(data, 'step-not-text')))
+    return sorted(found)
+
+
+def generate(read, step_files):
+    # [read] gives a source's bytes by its path; [step_files] are the
+    # instruction files by name. Returns {path: bytes}.
+    register = register_rows(read(CSV))
+    labels = (register.get(LABELS) or {}).get('english', '').split(' / ')
+    if len(labels) != len(LENS_NAMES) or any(not l.strip() for l in labels):
+        raise ModelError('labels-shape')
+    try:
+        lists = {name: en for name, en, _ in wordsgen.read_lists(read(LISTS))}
+    except wordsgen.WordsError:
+        raise ModelError('lists-shape')
+    docs = {'D8': copy_items(text_of(read(OPENING), 'opening-not-text')),
+            'Close': copy_items(text_of(read(CLOSE), 'close-not-text'))}
+    outputs = {}
+    lenses = []
+    for name, label in zip(LENS_NAMES, labels):
+        text = text_of(read(lens_source(name)), 'lens-not-text')
+        path = LENSES + name + '.md'
+        outputs[path] = lens_file(label, text)
+        lenses.append({'label': label, 'file': name + '.md', 'night': night_of(text)})
+    marks = {}
+    for mark in marks_in(step_files):
+        tech = TECH.match(mark)
+        doc = DOC_MARK.match(mark)
+        reg = REGISTER_MARK.match(mark)
+        if tech:
+            marks[mark] = ', '.join(lists[tech.group(1)])
+        elif doc:
+            item = docs[doc.group(1)].get(doc.group(2))
+            if item is None:
+                raise ModelError('copy-item-missing')
+            must, fails = must_and_fails(item)
+            marks[mark] = must if doc.group(3) == 'Must' else fails
+        elif reg and reg.group(1) in register:
+            text = register[reg.group(1)]['must' if reg.group(2) == 'Must' else 'never'].strip()
+            if not text:
+                raise ModelError('register-cell-empty')
+            marks[mark] = text
+    body = json.dumps({'marks': marks, 'lenses': lenses}, ensure_ascii=False, indent=1, sort_keys=True)
+    outputs[INSERTS_FILE] = (body + '\n').encode('utf-8')
+    return outputs
+
+
+def step_files_in(top):
+    folder = os.path.join(top, INSTRUCTIONS)
+    return {n: open(os.path.join(folder, n), 'rb').read() for n in sorted(os.listdir(folder))
+            if n.endswith('.md') and os.path.isfile(os.path.join(folder, n))}
+
+
+def main(argv):
+    if argv not in (['--write'], ['--check']):
+        report('modelgen: refused usage')
+        return 1
+
+    def read(path):
+        with open(os.path.join(TOP, path), 'rb') as f:
+            return f.read()
+
+    try:
+        outputs = generate(read, step_files_in(TOP))
+    except (ModelError, OSError) as e:
+        report('modelgen: refused ' + getattr(e, 'code', 'missing'))
+        return 1
+    if argv == ['--check']:
+        same = all(os.path.isfile(os.path.join(TOP, p)) and read(p) == b for p, b in outputs.items())
+        report('modelgen: ' + ('equal' if same else 'differs'))
+        return 0 if same else 1
+    for path, data in outputs.items():
+        full = os.path.join(TOP, path)
+        os.makedirs(os.path.dirname(full), exist_ok=True)
+        with open(full, 'wb') as f:
+            f.write(data)
+    report('modelgen: wrote %d files' % len(outputs))
+    return 0
+
+
+if __name__ == '__main__':
+    sys.exit(main(sys.argv[1:]))
diff --git a/tool/checks/tests/mutations.py b/tool/checks/tests/mutations.py
index f38b38d..2e83f66 100644
--- a/tool/checks/tests/mutations.py
+++ b/tool/checks/tests/mutations.py
@@ -189,7 +189,7 @@ MUTATIONS = [
      ['test_designgen.Generate.test_no_prose_reaches_the_tokens']),
     ('designgen.py', "after [^\\d,]+, before [^\\d,]+$')", "after \\S.*$')",
      ['test_designgen.Generate.test_an_after_value_with_other_text_stops']),
-    ('g1_words.py', "    design = design_findings(src)\n", "    design = []\n",
+    ('g1_words.py', "    design = design_findings(src) + model_findings(src)\n", "    design = model_findings(src)\n",
      ['test_g1_g2.G1.test_tokens_hand_edited_refuses']),
     ('g0_kinds.py', "fonts_txt = ext == '.txt' and posixpath.dirname(path) + '/' == FONTS",
      "fonts_txt = ext == '.txt'", ['test_g0.G0.test_txt_in_the_fonts_folder_only']),
@@ -395,9 +395,9 @@ MUTATIONS = [
      ['test_instructions_import.Intake.test_the_placeholder_name_refused']),
     ('instructions_import.py', "if settings.casefold() == PLACEHOLDER:", "if False:",
      ['test_instructions_import.Intake.test_the_placeholder_name_refused']),
-    ('g2_copies.py', "\n                and not p.startswith(LENSES)]", "]",
+    ('g2_copies.py', "\n                and not p.startswith((LENSES, INSERTS))]", "]",
      ['test_g2_instructions.G2Instructions.test_lens_folder_is_not_this_row']),
-    ('g2_copies.py', "\n                and not p.startswith(LENSES)]", "\n                and False]",
+    ('g2_copies.py', "\n                and not p.startswith((LENSES, INSERTS))]", "\n                and False]",
      ['test_g2_instructions.G2Instructions.test_other_subfolders_refused']),
     ('instructions_import.py', "files[settings] = table", "files['settings.md'] = table",
      ['test_instructions_import.Intake.test_clean_intake_copies_and_records']),
@@ -616,6 +616,32 @@ MUTATIONS = [
      ['test_g0.G0.test_draft2_fingerprints_known_by_path_only']),
     ('g4_invented.py', " or path.startswith(DRAFT2)", "",
      ['test_g4.G4.test_draft2_folder_exempt']),
+    # D182: the model's inputs made from the checked copies, proven by G1.
+    ('g1_words.py', "    design = design_findings(src) + model_findings(src)\n", "    design = design_findings(src)\n",
+     ['test_modelgen.G1Model.test_g1_runs_it_on_the_whole_tree']),
+    ('g1_words.py', "        elif src.read(path) != data:", "        elif False:",
+     ['test_modelgen.G1Model.test_an_output_changed_is_refused']),
+    ('g1_words.py', "for p in made if p not in outputs]", "for p in made if False]", ['test_modelgen.G1Model.test_another_file_beside_them_is_refused']),
+    ('g1_words.py', "    if missing:\n        return missing", "    if False:\n        return missing",
+     ['test_modelgen.G1Model.test_a_copy_missing_is_refused']),
+    ('g1_words.py', "        if not src.has(path):\n            findings.append(Finding(path, 0, 'model-generated-missing'))",
+     "        if False:\n            findings.append(Finding(path, 0, 'model-generated-missing'))",
+     ['test_modelgen.G1Model.test_an_output_missing_is_refused']),
+    ('modelgen.py', "SECTIONS = ('3', '4', '5', '6', '11')", "SECTIONS = ('3', '4', '5', '6', '7', '11')",
+     ['test_modelgen.Generate.test_a_lens_file_holds_sections_3_4_5_6_11_alone']),
+    ('modelgen.py', "return body[0].startswith('**Yes')", "return True",
+     ['test_modelgen.Generate.test_lenses_in_w13_order_with_their_night']),
+    ('modelgen.py', "            marks[mark] = must if doc.group(3) == 'Must' else fails",
+     "            marks[mark] = must", ['test_modelgen.Generate.test_marks_are_copied_word_for_word']),
+    ('modelgen.py', "            marks[mark] = ', '.join(lists[tech.group(1)])",
+     "            marks[mark] = ', '.join(lists['TECH·1'])", ['test_modelgen.Generate.test_marks_are_copied_word_for_word']),
+    ('modelgen.py', "    if len(labels) != len(LENS_NAMES) or", "    if False or",
+     ['test_modelgen.Generate.test_labels_not_twelve_refuse']),
+    ('g2_copies.py', "and not p.startswith((LENSES, INSERTS))]", "and not p.startswith((LENSES, INSERTS, 'server/'))]",
+     ['test_g2_instructions.G2Instructions.test_other_subfolders_refused']),
+    ('g2_copies.py', "and not p.startswith((LENSES, INSERTS))]", "and not p.startswith((LENSES,))]",
+     ['test_g2_instructions.G2Instructions.test_inserts_folder_is_not_this_row']),
+
 ]
 
 
diff --git a/tool/checks/tests/test_g2_instructions.py b/tool/checks/tests/test_g2_instructions.py
index 50f7652..3653f56 100644
--- a/tool/checks/tests/test_g2_instructions.py
+++ b/tool/checks/tests/test_g2_instructions.py
@@ -81,7 +81,7 @@ class G2Instructions(GuardTest):
         self.refused(t, 'placeholder-with-instructions')
 
     def test_other_subfolders_refused(self):
-        for path in ('extra/night.md', 'Lenses/x.md', 'lenses2/x.md'):
+        for path in ('extra/night.md', 'Lenses/x.md', 'lenses2/x.md', 'inserts2/x.json'):
             t = tree()
             t[DIR + path] = 'x\n'
             self.refused(t, 'instruction-subfolder')
@@ -91,6 +91,12 @@ class G2Instructions(GuardTest):
         t[DIR + 'lenses/a.md'] = '## 3. Account\n'
         self.passed(t)
 
+    # D182: the inserts made from the checked copies (G1 proves them).
+    def test_inserts_folder_is_not_this_row(self):
+        t = tree()
+        t[DIR + 'inserts/inserts.json'] = '{}\n'
+        self.passed(t)
+
 
 if __name__ == '__main__':
     unittest.main()
diff --git a/tool/checks/tests/test_modelgen.py b/tool/checks/tests/test_modelgen.py
new file mode 100644
index 0000000..5692549
--- /dev/null
+++ b/tool/checks/tests/test_modelgen.py
@@ -0,0 +1,164 @@
+# D182: what the model is given that the build makes from the checked
+# copies (modelgen.py), and G1's proof of it. Every source here is
+# invented: placeholders in the copies' shapes, never a copy's words.
+import json
+import shutil
+import unittest
+
+from helpers import make_tree, run
+import g1_words
+import guardlib
+import modelgen
+import test_g1_g2
+
+CSV = 'app/assets/words/places-register.csv'
+LISTS = 'app/assets/words/founder-lists-for-technology.md'
+HEADER = 'handle,place,source,screen,also_on,moment,must,never,length,status,draft,english,swedish,flag\n'
+
+
+def lists():
+    out = ['# lists', '']
+    for n in range(1, 6):
+        out += ['## TECH·%d — t%d' % (n, n), '', '**English** (2):', '', '- e%da' % n, '- e%db' % n, '',
+                '**Swedish** (1):', '', '- s%d' % n, '']
+    return '\n'.join(out).encode('utf-8')
+
+
+def lens(n, night):
+    head = '**Yes, of a kind.**' if night else '**Not established.**'
+    sections = ['# Lens file — n%d' % n]
+    for k in range(1, 13):
+        body = head if k == 10 else 'body %d of %d' % (k, n)
+        sections += ['', '## %d. Heading %d' % (k, k), '', body]
+    return ('\n'.join(sections) + '\n').encode('utf-8')
+
+
+def copy_section(n):
+    items = ['%d. **Place %d.** *Must:* m%d a\n   b. *Fails if:* f%d.' % (i, i, i, i) for i in range(1, n + 1)]
+    return ('# Doc\n\n## Copy the founder must write\n\nIntro.\n\n' + '\n'.join(items) + '\n\n---\n').encode('utf-8')
+
+
+def sources():
+    labels = ' / '.join('L%d' % i for i in range(12))
+    register = HEADER + 'W13,p,s,x,,m,,,,written,,%s,,\n' % labels + 'W1,p,s,x,,m,must one,never one,,written,,a,b,\n'
+    files = {CSV: register.encode('utf-8'), LISTS: lists(), modelgen.OPENING: copy_section(5),
+             modelgen.CLOSE: copy_section(9)}
+    for i, name in enumerate(modelgen.LENS_NAMES):
+        files[modelgen.lens_source(name)] = lens(i, night=i in (6, 7))
+    return files
+
+
+STEP = ('⟨_preface-data.md⟩ ⟨TECH·3 English⟩ ⟨W1 Must⟩ ⟨W1 Never⟩ '
+        '⟨D8 item 1 Must⟩ ⟨Close item 8 Fails if⟩ ⟨LP §15.1⟩\n').encode('utf-8')
+
+
+def made(files):
+    return modelgen.generate(lambda p: files[p], {'D.md': STEP})
+
+
+def tree():
+    files = sources()
+    files[guardlib.INSTRUCTIONS + 'D.md'] = STEP
+    files.update(made(files))
+    return files
+
+
+def findings(files):
+    root = make_tree(files)
+    try:
+        return sorted(f.key() for f in g1_words.model_findings(guardlib.Source(root, 'walk')))
+    finally:
+        shutil.rmtree(root)
+
+
+class Generate(unittest.TestCase):
+    def test_marks_are_copied_word_for_word(self):
+        out = json.loads(made(sources())[modelgen.INSERTS_FILE])
+        self.assertEqual(out['marks'], {
+            'TECH·3 English': 'e3a, e3b',
+            'W1 Must': 'must one',
+            'W1 Never': 'never one',
+            'D8 item 1 Must': 'm1 a b.',
+            'Close item 8 Fails if': 'f8.',
+        })
+
+    def test_a_mark_no_copy_fills_is_left_out(self):
+        self.assertNotIn('LP §15.1', json.loads(made(sources())[modelgen.INSERTS_FILE])['marks'])
+
+    def test_lenses_in_w13_order_with_their_night(self):
+        lenses = json.loads(made(sources())[modelgen.INSERTS_FILE])['lenses']
+        self.assertEqual([l['label'] for l in lenses], ['L%d' % i for i in range(12)])
+        self.assertEqual([l['file'] for l in lenses], [n + '.md' for n in modelgen.LENS_NAMES])
+        self.assertEqual([i for i, l in enumerate(lenses) if l['night']], [6, 7])
+
+    def test_a_lens_file_holds_sections_3_4_5_6_11_alone(self):
+        text = made(sources())[guardlib.LENSES + 'sufi.md'].decode('utf-8')
+        heads = [l for l in text.split('\n') if l.startswith('## ')]
+        self.assertEqual(heads, ['## 3. Heading 3', '## 4. Heading 4', '## 5. Heading 5', '## 6. Heading 6',
+                                 '## 11. Heading 11'])
+        self.assertTrue(text.startswith('# L5\n\n'))
+        self.assertNotIn('body 7 of', text)
+
+    def test_a_lens_missing_a_section_refuses(self):
+        files = sources()
+        files[modelgen.lens_source('sufi')] = files[modelgen.lens_source('sufi')].replace(b'## 6. ', b'## 66. ')
+        with self.assertRaises(modelgen.ModelError) as e:
+            made(files)
+        self.assertEqual(e.exception.code, 'lens-section-missing')
+
+    def test_labels_not_twelve_refuse(self):
+        files = sources()
+        files[CSV] = files[CSV].replace(b' / L11', b'')
+        with self.assertRaises(modelgen.ModelError) as e:
+            made(files)
+        self.assertEqual(e.exception.code, 'labels-shape')
+
+    def test_a_copy_item_without_its_parts_refuses(self):
+        files = sources()
+        files[modelgen.OPENING] = files[modelgen.OPENING].replace(b'*Fails if:* f1', b'f1')
+        with self.assertRaises(modelgen.ModelError) as e:
+            made(files)
+        self.assertEqual(e.exception.code, 'copy-item-shape')
+
+
+class G1Model(unittest.TestCase):
+    def test_outputs_as_made_pass(self):
+        self.assertEqual(findings(tree()), [])
+
+    def test_no_copies_and_no_outputs_pass(self):
+        self.assertEqual(findings({}), [])
+
+    def test_an_output_changed_is_refused(self):
+        files = tree()
+        files[modelgen.INSERTS_FILE] = files[modelgen.INSERTS_FILE].replace(b'must one', b'must 1')
+        self.assertIn((modelgen.INSERTS_FILE, 0, 'model-generated-differs'), findings(files))
+
+    def test_an_output_missing_is_refused(self):
+        files = tree()
+        del files[guardlib.LENSES + 'sufi.md']
+        self.assertIn((guardlib.LENSES + 'sufi.md', 0, 'model-generated-missing'), findings(files))
+
+    def test_another_file_beside_them_is_refused(self):
+        files = tree()
+        files[guardlib.INSERTS + 'other.json'] = b'{}\n'
+        self.assertIn((guardlib.INSERTS + 'other.json', 0, 'model-unknown-file'), findings(files))
+
+    def test_a_copy_missing_is_refused(self):
+        files = tree()
+        del files[modelgen.CLOSE]
+        self.assertIn((modelgen.CLOSE, 0, 'model-source-missing'), findings(files))
+
+    def test_a_step_mark_added_needs_its_insert(self):
+        files = tree()
+        files[guardlib.INSTRUCTIONS + 'D.md'] = STEP + '⟨W1 Must⟩ ⟨TECH·4 English⟩'.encode('utf-8')
+        self.assertIn((modelgen.INSERTS_FILE, 0, 'model-generated-differs'), findings(files))
+
+
+    def test_g1_runs_it_on_the_whole_tree(self):
+        files = test_g1_g2.armed()
+        files[modelgen.OPENING] = copy_section(5)
+        found, _ = run(g1_words, files)
+        self.assertIn((modelgen.CLOSE, 0, 'model-source-missing'), found)
+
+if __name__ == '__main__':
+    unittest.main()
```

### Block: Task 6 · every entry's system prompt

```diff
diff --git a/server/src/handler.ts b/server/src/handler.ts
index 4b2c6c1..fc329f8 100644
--- a/server/src/handler.ts
+++ b/server/src/handler.ts
@@ -28,6 +28,8 @@ import {
   INSTRUCTIONS_STATUSES,
   type InstructionsStatus,
   instructionsStatus,
+  type Inserts,
+  readInserts,
   readInstructions,
 } from './instructions.ts';
 import { anthropicCaller, type AnthropicSend, anthropicPrices, fetchSend as anthropicFetch, GEO } from './anthropic.ts';
@@ -57,11 +59,12 @@ import { requestTemporaryKey } from './soniox.ts';
 import { LETTERS, checkLetters, instructionsFor } from './steps.ts';
 import { liveEntry, readTable, setupsFrom, systemOf, type TableStep, takesInstructions } from './steps-table.ts';
 
-/** What the Cohort 0 server needs besides the rest (D179, D180): the one setting, Anthropic's way of sending, the table. */
+/** What the Cohort 0 server needs besides the rest (D179, D180): the one setting, Anthropic's way of sending, the table, the inserts (D182). */
 export interface Cohort0Wiring {
   readonly models: Cohort0Models;
   readonly send: AnthropicSend;
   readonly table: () => readonly TableStep[];
+  readonly inserts: () => Inserts;
 }
 
 /** The door, wired: [env] names the feedback bucket, [put] sends to it. */
@@ -82,7 +85,12 @@ export function wire(
   clock: Clock = realClock,
   letters: Readonly<Partial<Record<string, Step>>> = LETTERS,
   status: () => InstructionsStatus = () => instructionsStatus(INSTRUCTIONS),
-  cohort0: Cohort0Wiring = { models: COHORT0_MODELS, send: anthropicFetch, table: () => readTable(INSTRUCTIONS) },
+  cohort0: Cohort0Wiring = {
+    models: COHORT0_MODELS,
+    send: anthropicFetch,
+    table: () => readTable(INSTRUCTIONS),
+    inserts: () => readInserts(INSTRUCTIONS),
+  },
 ) {
   checkLetters(letters);
   let held: readonly Instruction[] | undefined;
@@ -128,7 +136,7 @@ export function wire(
         }),
       of: (step) => {
         const entry = liveEntry(step, tableOf());
-        return entry === undefined ? lettered(step) : [{ name: entry.system, text: systemOf(entry, file) }];
+        return entry === undefined ? lettered(step) : [{ name: entry.system, text: systemOf(entry, file, cohort0.inserts().marks) }];
       },
     };
   };
diff --git a/server/src/instructions.ts b/server/src/instructions.ts
index 87ebed5..510d7a3 100644
--- a/server/src/instructions.ts
+++ b/server/src/instructions.ts
@@ -42,3 +42,57 @@ export function readInstructions(dir: URL): Instruction[] {
     .sort()
     .map((name) => ({ name, text: readFileSync(new URL(name, dir), 'utf8') }));
 }
+
+/** What the build makes from the checked copies (D182; tool/checks/modelgen.py), beside the instructions. */
+export const INSERTS = 'inserts/inserts.json';
+export const LENS_FOLDER = 'lenses/';
+
+/** One admitted lens, in W13's order: its label, its file (sections 3, 4, 5, 6, 11), whether it has an account of a night. */
+export interface Lens {
+  readonly label: string;
+  readonly file: string;
+  readonly night: boolean;
+}
+
+/** Each build-time mark's text, word for word from a checked copy; and the twelve lenses. */
+export interface Inserts {
+  readonly marks: Readonly<Record<string, string>>;
+  readonly lenses: readonly Lens[];
+}
+
+const record = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null && !Array.isArray(x);
+
+/** [text] as the inserts, checked whole; anything else is refused ('inserts-file'), never a word of it. */
+export function parseInserts(text: string): Inserts {
+  const bad = (): never => {
+    throw new Error('inserts-file');
+  };
+  let json: unknown;
+  try {
+    json = JSON.parse(text);
+  } catch {
+    return bad();
+  }
+  if (!record(json) || Object.keys(json).sort().join() !== 'lenses,marks') return bad();
+  const { marks, lenses } = json;
+  if (!record(marks) || !Object.values(marks).every((v) => typeof v === 'string' && v.trim() !== '')) return bad();
+  if (!Array.isArray(lenses) || lenses.length !== 12) return bad();
+  const list = lenses.map((l: unknown): Lens => {
+    if (!record(l) || Object.keys(l).sort().join() !== 'file,label,night') return bad();
+    const { label, file, night } = l;
+    if (typeof label !== 'string' || label.trim() === '' || typeof night !== 'boolean') return bad();
+    if (typeof file !== 'string' || !/^[a-z-]+\.md$/.test(file)) return bad();
+    return Object.freeze({ label, file, night });
+  });
+  return Object.freeze({ marks: Object.freeze({ ...(marks as Record<string, string>) }), lenses: Object.freeze(list) });
+}
+
+/** The inserts in [dir]. */
+export function readInserts(dir: URL): Inserts {
+  return parseInserts(readFileSync(new URL(INSERTS, dir), 'utf8'));
+}
+
+/** One lens's file in [dir], word for word. */
+export function readLens(dir: URL, file: string): string {
+  return readFileSync(new URL(LENS_FOLDER + file, dir), 'utf8');
+}
diff --git a/server/src/steps-table.ts b/server/src/steps-table.ts
index 648ed1d..2fcfa5e 100644
--- a/server/src/steps-table.ts
+++ b/server/src/steps-table.ts
@@ -145,30 +145,48 @@ export function filesFor(step: TableStep): readonly string[] {
 export const markOf = (file: string): string => `\u27e8${file}\u27e9`;
 
 /** Any mark of a build-time insert, the preface's included. */
-const MARK = /\u27e8[^\u27e9]*\u27e9/;
+const MARK = /\u27e8([^\u27e9]*)\u27e9/g;
+
+const LEFT = /\u27e8[^\u27e9]*\u27e9/;
+
+/** A mark naming a file of the instructions folder (`_limits.md`, which the composing preface carries). */
+const FILE_MARK = /\u27e8(_[a-z-]+\.md)\u27e9/g;
 
 /**
- * [step]'s system prompt as one text (D179; the plan's question 4): its
- * instruction file with its role's preface put where the file marks it,
- * exactly once. A file with no such mark, or with any other mark left (a
- * build-time insert not built yet), is refused: never a model given half its
- * instructions. Nothing is written here; only the copied files are joined.
+ * [step]'s system prompt as one text (D179; the plan's questions 2 and 4):
+ * its instruction file with its role's preface put where the file marks it,
+ * exactly once, then each file the preface itself marks (the limits), then
+ * each build-time mark filled from [marks], the inserts the build makes word
+ * for word from the checked copies (D182). A check's file carries no preface
+ * mark: its preface comes first, then the file (question 4, the lean). A
+ * file of another role with no mark, or any mark left unfilled, is refused:
+ * never a model given half its instructions. Nothing is written here; only
+ * the copied files and the copies' words are joined.
  */
-export function systemOf(step: TableStep, read: (file: string) => string): string {
+export function systemOf(
+  step: TableStep,
+  read: (file: string) => string,
+  marks: Readonly<Record<string, string>> = {},
+): string {
   const preface = PREFACES[step.role];
-  const parts = read(step.system).split(markOf(preface));
-  if (parts.length !== 2) throw new Error('no-preface-mark');
-  const text = parts.join(read(preface));
-  if (MARK.test(text)) throw new Error('inserts');
+  const own = read(step.system);
+  const parts = own.split(markOf(preface));
+  let text: string;
+  if (parts.length === 2) text = parts.join(read(preface));
+  else if (parts.length === 1 && step.role === 'check') text = `${read(preface)}\n\n${own}`;
+  else throw new Error('no-preface-mark');
+  text = text.replace(FILE_MARK, (_mark, file: string) => read(file));
+  text = text.replace(MARK, (mark, name: string) => marks[name] ?? mark);
+  if (LEFT.test(text)) throw new Error('inserts');
   return text;
 }
 
-/** The one table entry [step] runs live, or undefined: one entry, run in Cohort 0, with no inserts. */
+/** The one table entry [step] runs live, or undefined: one entry, run in Cohort 0. */
 export function liveEntry(step: Step, table: readonly TableStep[]): TableStep | undefined {
   const runs: readonly string[] = STEP_RUNS[step];
   if (runs.length !== 1) return undefined;
   const entry = table.find((t) => t.id === runs[0]);
-  return entry !== undefined && entry.cohort0 && entry.inserts === 0 ? entry : undefined;
+  return entry !== undefined && entry.cohort0 ? entry : undefined;
 }
 
 /**
diff --git a/server/test/handler.test.ts b/server/test/handler.test.ts
index 9bb1e64..9395ff0 100644
--- a/server/test/handler.test.ts
+++ b/server/test/handler.test.ts
@@ -386,6 +386,7 @@ const serverDoor = (env: Record<string, string>, models: 'stand-in' | 'anthropic
     models,
     send,
     table,
+    inserts: () => ({ marks: {}, lenses: [] }),
   });
 
 test("the testers' server never reaches Anthropic, whatever the setting", async () => {
diff --git a/server/test/instructions.test.ts b/server/test/instructions.test.ts
index cbf1720..ecd10e6 100644
--- a/server/test/instructions.test.ts
+++ b/server/test/instructions.test.ts
@@ -6,7 +6,15 @@ import { tmpdir } from 'node:os';
 import { join } from 'node:path';
 import { pathToFileURL } from 'node:url';
 import { test } from 'node:test';
-import { FINGERPRINTS, INSTRUCTIONS_STATUSES, PLACEHOLDER, instructionsStatus, readInstructions } from '../src/instructions.ts';
+import {
+  FINGERPRINTS,
+  INSTRUCTIONS_STATUSES,
+  PLACEHOLDER,
+  instructionsStatus,
+  parseInserts,
+  readInserts,
+  readInstructions,
+} from '../src/instructions.ts';
 
 const folder = (files: Record<string, string>): URL => {
   const dir = mkdtempSync(join(tmpdir(), 'instructions-'));
@@ -68,3 +76,22 @@ test('the fingerprints file is never an instruction', () => {
     { name: 'A.md', text: 'a' },
   ]);
 });
+
+// D182: the inserts the build makes from the checked copies, read strictly.
+test('the inserts: the marks and the twelve lenses, refused on any doubt, never a word told', () => {
+  const lens = { label: 'L', file: 'a-b.md', night: false };
+  const good = { marks: { 'W1 Must': 'must one' }, lenses: Array.from({ length: 12 }, () => lens) };
+  assert.equal(parseInserts(JSON.stringify(good)).marks['W1 Must'], 'must one');
+  const bad = [
+    '{',
+    JSON.stringify({ ...good, extra: 1 }),
+    JSON.stringify({ ...good, marks: { x: '' } }),
+    JSON.stringify({ ...good, lenses: good.lenses.slice(1) }),
+    JSON.stringify({ ...good, lenses: [...good.lenses.slice(1), { ...lens, file: '../x.md' }] }),
+    JSON.stringify({ ...good, lenses: [...good.lenses.slice(1), { ...lens, night: 'yes' }] }),
+  ];
+  for (const text of bad) assert.throws(() => parseInserts(text), (e: Error) => e.message === 'inserts-file', text);
+  const real = readInserts(new URL('../instructions/', import.meta.url));
+  assert.equal(real.lenses.length, 12);
+  assert.deepEqual(real.lenses.filter((l) => l.night).map((l) => l.file), ['talmudic.md', 'biblical.md']);
+});
diff --git a/server/test/steps-table.test.ts b/server/test/steps-table.test.ts
index 8a8d81c..d7caa0c 100644
--- a/server/test/steps-table.test.ts
+++ b/server/test/steps-table.test.ts
@@ -9,7 +9,8 @@ import { tmpdir } from 'node:os';
 import { join } from 'node:path';
 import { pathToFileURL } from 'node:url';
 import { test } from 'node:test';
-import { LETTER_STEPS, STAND_INS, STEPS } from '../src/models.ts';
+import { readInserts } from '../src/instructions.ts';
+import { LETTER_STEPS, STAND_INS, type Step, STEPS } from '../src/models.ts';
 import {
   CLAUDE_MODELS,
   PREFACES,
@@ -193,7 +194,43 @@ test('no preface mark, two marks, or another mark left: refused', () => {
   assert.throws(run(`${mark} TASK ${markOf('W1 Must')}`), /inserts/);
 });
 
-test("Draft 2's A and B compose; only they run live", () => {
+// D182: the limits the composing preface marks, the inserts the build
+// makes from the checked copies, and a check's preface before its file.
+test('a system prompt: the limits inside the preface, then each insert', () => {
+  const [d, c] = parseTable(table(step('D', { role: 'compose' }), step('D-check', { role: 'check' })));
+  assert.ok(d !== undefined && c !== undefined);
+  const read = files({
+    'D.md': `${markOf('_preface-composing.md')}\n\nTASK ${markOf('W1 Must')} and ${markOf('TECH·3 English')}.`,
+    '_preface-composing.md': `PRE ${markOf('_limits.md')} FACE`,
+    '_limits.md': 'LIMITS',
+    'D-check.md': 'CHECK.',
+    '_preface-data.md': 'DATA',
+  });
+  assert.equal(systemOf(d, read, { 'W1 Must': 'must one', 'TECH·3 English': 'a, b' }), 'PRE LIMITS FACE\n\nTASK must one and a, b.');
+  assert.throws(() => systemOf(d, read, { 'W1 Must': 'must one' }), /inserts/);
+  assert.equal(systemOf(c, read), 'DATA\n\nCHECK.');
+});
+
+test('every Cohort 0 entry builds from the copies but L (Lens Practice §15, not imported for it)', () => {
+  const here = new URL('../instructions/', import.meta.url);
+  const real = readTable(here);
+  const read = (f: string) => readFileSync(new URL(f, here), 'utf8');
+  const { marks } = readInserts(here);
+  const refused: string[] = [];
+  for (const entry of real.filter((e) => e.cohort0)) {
+    try {
+      const text = systemOf(entry, read, marks);
+      assert.equal(/\u27e8/.test(text), false, entry.id);
+      const preface = read(PREFACES[entry.role]).split('\u27e8')[0] ?? 'x';
+      assert.ok(text.startsWith(preface), entry.id);
+    } catch {
+      refused.push(entry.id);
+    }
+  }
+  assert.deepEqual(refused, ['L']);
+});
+
+test("Draft 2's A and B compose; each letter runs its own entry live", () => {
   const here = new URL('../instructions/', import.meta.url);
   const real = readTable(here);
   const read = (f: string) => readFileSync(new URL(f, here), 'utf8');
@@ -209,6 +246,7 @@ test("Draft 2's A and B compose; only they run live", () => {
   for (const step of ['opening', 'readings', 'checks', 'scenery', 'recurrence', 'reflection'] as const) {
     assert.equal(liveEntry(step, real), undefined);
   }
+  for (const id of ['C', 'D', 'E', 'N', 'U-check']) assert.equal(liveEntry(id as Step, real)?.id, id);
 });
 
 test("each setup's effort is one of the five; a budget alone, or none, is refused", () => {
@@ -233,13 +271,13 @@ test("the copied table: setup B is head's message 48's", () => {
   assert.deepEqual(real.filter((e) => !e.cohort0).map((e) => e.id), ['M']);
 });
 
-test('live: one Cohort 0 entry, no inserts', () => {
+test('live: one Cohort 0 entry, its inserts filled when it is built', () => {
   const steps = parseTable(
     table(step('A', { role: 'data' }), step('B', { role: 'data', cohort_0: false }), step('C', { role: 'data', inserts_at_build: ['x'] })),
   );
   assert.equal(liveEntry('mirror', steps)?.id, 'A');
   assert.equal(liveEntry('correction', steps), undefined);
-  assert.equal(liveEntry('C', steps), undefined);
+  assert.equal(liveEntry('C', steps)?.id, 'C');
   assert.equal(liveEntry('D', steps), undefined);
   assert.equal(liveEntry('readings', steps), undefined);
 });
```

### Block: Task 7 · the engine

```diff
diff --git a/server/src/instructions.ts b/server/src/instructions.ts
index 510d7a3..9115c81 100644
--- a/server/src/instructions.ts
+++ b/server/src/instructions.ts
@@ -54,10 +54,17 @@ export interface Lens {
   readonly night: boolean;
 }
 
-/** Each build-time mark's text, word for word from a checked copy; and the twelve lenses. */
+/** What a depth score buys (Lens Practice §3.2): its lens count and its Length cell, word for word. */
+export interface Budget {
+  readonly lenses: number;
+  readonly length: string;
+}
+
+/** Each build-time mark's text, word for word from a checked copy; the twelve lenses; the budget by score. */
 export interface Inserts {
   readonly marks: Readonly<Record<string, string>>;
   readonly lenses: readonly Lens[];
+  readonly budget: Readonly<Record<'1' | '2' | '3' | '4' | '5', Budget>>;
 }
 
 const record = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null && !Array.isArray(x);
@@ -73,8 +80,14 @@ export function parseInserts(text: string): Inserts {
   } catch {
     return bad();
   }
-  if (!record(json) || Object.keys(json).sort().join() !== 'lenses,marks') return bad();
-  const { marks, lenses } = json;
+  if (!record(json) || Object.keys(json).sort().join() !== 'budget,lenses,marks') return bad();
+  const { marks, lenses, budget } = json;
+  if (!record(budget) || Object.keys(budget).sort().join() !== '1,2,3,4,5') return bad();
+  for (const b of Object.values(budget)) {
+    if (!record(b) || Object.keys(b).sort().join() !== 'length,lenses') return bad();
+    if (!Number.isInteger(b['lenses']) || (b['lenses'] as number) < 1 || (b['lenses'] as number) > 3) return bad();
+    if (typeof b['length'] !== 'string' || b['length'].trim() === '') return bad();
+  }
   if (!record(marks) || !Object.values(marks).every((v) => typeof v === 'string' && v.trim() !== '')) return bad();
   if (!Array.isArray(lenses) || lenses.length !== 12) return bad();
   const list = lenses.map((l: unknown): Lens => {
@@ -84,7 +97,11 @@ export function parseInserts(text: string): Inserts {
     if (typeof file !== 'string' || !/^[a-z-]+\.md$/.test(file)) return bad();
     return Object.freeze({ label, file, night });
   });
-  return Object.freeze({ marks: Object.freeze({ ...(marks as Record<string, string>) }), lenses: Object.freeze(list) });
+  return Object.freeze({
+    marks: Object.freeze({ ...(marks as Record<string, string>) }),
+    lenses: Object.freeze(list),
+    budget: Object.freeze(budget as unknown as Inserts['budget']),
+  });
 }
 
 /** The inserts in [dir]. */
diff --git a/server/src/orchestrate.ts b/server/src/orchestrate.ts
new file mode 100644
index 0000000..164691a
--- /dev/null
+++ b/server/src/orchestrate.ts
@@ -0,0 +1,158 @@
+// The orchestration's engine (head's message 48 item 4; the plan's Task 7):
+// one entry of the settings table run as the table says. Its answer is read
+// strictly as the JSON its file's OUTPUT asks for; its check entry, where it
+// has one, judges the answer; a failed answer or check is composed again
+// once where the table says so, and otherwise falls to the entry's own
+// fallback, which the caller chooses (a stand-in line, silence, "inventory
+// unknown"): a fallback is never the route's failure. A model failure (an
+// HTTP status, no answer in time, a refusal, a cut) is one failed try; any
+// other error (no instructions, a mark left unfilled, a fill missing) is a
+// fault of the build and fails the route. Every call is counted, a retry's
+// and a check's included. Nothing here logs or keeps a word (R3).
+import { type Call, ModelFailure } from './models.ts';
+
+/**
+ * Asks one entry of the table: its system prompt built from the copies
+ * (steps-table.ts systemOf), its run-time fills put in, any fixed user
+ * blocks (a lens's sections) after it, and [words], the request's tail.
+ */
+export type Asker = (
+  id: string,
+  words: string,
+  more?: { readonly fills?: Readonly<Record<string, string>>; readonly blocks?: readonly string[] },
+) => Promise<{ text: string; call: Call }>;
+
+/** A run's value, or null where it fell to its fallback; and every call it made. */
+export interface Ran<T> {
+  readonly value: T | null;
+  readonly calls: readonly Call[];
+}
+
+/** [text] as one JSON object, or null. */
+export function objectIn(text: string): Record<string, unknown> | null {
+  let parsed: unknown;
+  try {
+    parsed = JSON.parse(text);
+  } catch {
+    return null;
+  }
+  return typeof parsed === 'object' && parsed !== null && !Array.isArray(parsed) ? (parsed as Record<string, unknown>) : null;
+}
+
+export const isRecord = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null && !Array.isArray(x);
+export const keysOf = (x: Record<string, unknown>): string => Object.keys(x).sort().join();
+export const filled = (x: unknown): x is string => typeof x === 'string' && x.trim() !== '';
+
+/** A check entry's verdict on a value: its id, its tail, and whether its answer passes (null when unreadable). */
+export interface Check<T> {
+  readonly id: string;
+  readonly words: (value: T) => string;
+  readonly passes: (answer: Record<string, unknown>) => boolean | null;
+}
+
+/** One entry as the orchestration runs it. */
+export interface Rule<T> {
+  readonly id: string;
+  readonly words: string;
+  readonly fills?: Readonly<Record<string, string>>;
+  readonly blocks?: readonly string[];
+  /** Its answer, read strictly as its OUTPUT; null when not of that shape or failing a mechanical check. */
+  readonly parse: (answer: Record<string, unknown>) => T | null;
+  readonly check?: Check<T>;
+  /** 2 where the table says "composed again once", else 1. */
+  readonly tries: 1 | 2;
+}
+
+/** The verdict `{"pass": true|false, "broken": [...]}`, read strictly: pass, fail, or null. */
+export function passOf(answer: Record<string, unknown>): boolean | null {
+  const { pass, broken } = answer;
+  if (typeof pass !== 'boolean' || !Array.isArray(broken) || !broken.every((b) => typeof b === 'string')) return null;
+  if (Object.keys(answer).some((k) => k !== 'pass' && k !== 'broken' && k !== 'should_hold')) return null;
+  return pass && broken.length === 0;
+}
+
+// One call: its answer as an object, or null where the model failed (one
+// failed try); any other error is the build's and goes on.
+async function asked(ask: Asker, id: string, words: string, more: Parameters<Asker>[2], calls: Call[]): Promise<Record<string, unknown> | null> {
+  try {
+    const { text, call } = await ask(id, words, more);
+    calls.push(call);
+    return objectIn(text);
+  } catch (failure) {
+    if (failure instanceof ModelFailure) return null;
+    throw failure;
+  }
+}
+
+/** Runs [rule]: its entry, its check, again once where the table says so; its value or null, and every call. */
+export async function run<T>(ask: Asker, rule: Rule<T>): Promise<Ran<T>> {
+  const calls: Call[] = [];
+  for (let attempt = 0; attempt < rule.tries; attempt++) {
+    const answer = await asked(ask, rule.id, rule.words, { fills: rule.fills, blocks: rule.blocks }, calls);
+    const value = answer === null ? null : rule.parse(answer);
+    if (value === null) continue;
+    if (rule.check === undefined) return { value, calls };
+    const verdict = await asked(ask, rule.check.id, rule.check.words(value), {}, calls);
+    if (verdict !== null && rule.check.passes(verdict) === true) return { value, calls };
+  }
+  return { value: null, calls };
+}
+
+/** Runs a check alone on a value made elsewhere (N-check again after O): whether it passed, and its call. */
+export async function checked<T>(ask: Asker, check: Check<T>, value: T): Promise<{ passed: boolean; calls: readonly Call[] }> {
+  const calls: Call[] = [];
+  const verdict = await asked(ask, check.id, check.words(value), {}, calls);
+  return { passed: verdict !== null && check.passes(verdict) === true, calls };
+}
+
+/** Asks one entry once and reads its answer (a check whose answer amends rather than passes); null where it failed. */
+export async function once(ask: Asker, id: string, words: string): Promise<{ answer: Record<string, unknown> | null; calls: readonly Call[] }> {
+  const calls: Call[] = [];
+  const answer = await asked(ask, id, words, {}, calls);
+  return { answer, calls };
+}
+
+// The night's text matched as the files say: code-point exact, any run of
+// whitespace matching any run of whitespace (steps.json, A's exact_check).
+const squeeze = (s: string): string => s.replace(/\s+/g, ' ').trim();
+
+/** Whether [span] occurs in [text], whitespace runs matching any whitespace run; an empty span never does. */
+export function occursIn(span: string, text: string): boolean {
+  const s = squeeze(span);
+  return s !== '' && squeeze(text).includes(s);
+}
+
+/** How many words [text] holds. */
+export const wordCount = (text: string): number => (text.trim() === '' ? 0 : text.trim().split(/\s+/).length);
+
+/**
+ * Whether [line] holds a word or phrase of [list] (the founder's list,
+ * TECH·3 as the inserts carry it: items joined by ", "), as a whole word,
+ * ignoring case: the list words' check (R1), the only rule the build holds.
+ */
+export function holdsListWord(line: string, list: string): boolean {
+  const lower = ` ${line.toLowerCase().replace(/[^\p{L}\p{N}'’]+/gu, ' ')} `;
+  return list
+    .split(', ')
+    .map((w) => w.trim().toLowerCase())
+    .filter((w) => w !== '')
+    .some((w) => lower.includes(` ${w.replace(/[^\p{L}\p{N}'’]+/gu, ' ')} `));
+}
+
+/** A seeded order (mulberry32, Fisher and Yates), the same seed giving the same order. */
+export function seeded<T>(items: readonly T[], seed: number): T[] {
+  let state = seed >>> 0;
+  const next = (): number => {
+    state = (state + 0x6d2b79f5) >>> 0;
+    let t = state;
+    t = Math.imul(t ^ (t >>> 15), t | 1);
+    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
+    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
+  };
+  const out = [...items];
+  for (let i = out.length - 1; i > 0; i--) {
+    const j = Math.floor(next() * (i + 1));
+    [out[i], out[j]] = [out[j] as T, out[i] as T];
+  }
+  return out;
+}
diff --git a/server/test/dist.test.ts b/server/test/dist.test.ts
index 2544c83..4a01875 100644
--- a/server/test/dist.test.ts
+++ b/server/test/dist.test.ts
@@ -27,6 +27,7 @@ test('the compiled files, the marker and the instructions, nothing else', () =>
     'jpeg.js',
     'models.js',
     'opening.js',
+    'orchestrate.js',
     'package.json',
     'painting.js',
     'parameter-names.js',
diff --git a/server/test/handler.test.ts b/server/test/handler.test.ts
index 9395ff0..9936217 100644
--- a/server/test/handler.test.ts
+++ b/server/test/handler.test.ts
@@ -12,6 +12,7 @@ import { standInReflectionCaller } from '../src/reflection.ts';
 import { type BflSend, type Clock, promptOf } from '../src/painting.ts';
 import { ANTHROPIC_KEY_PARAMETER, BFL_KEY_PARAMETER, COHORT0_BETA_KEY_PARAMETER } from '../src/parameter-names.ts';
 import { type AnthropicSend, anthropicPrices } from '../src/anthropic.ts';
+import { readInserts } from '../src/instructions.ts';
 import { markOf, parseTable } from '../src/steps-table.ts';
 import { aiTagged } from '../src/jpeg.ts';
 import { fakeJpeg } from './curated-fakes.ts';
@@ -386,7 +387,7 @@ const serverDoor = (env: Record<string, string>, models: 'stand-in' | 'anthropic
     models,
     send,
     table,
-    inserts: () => ({ marks: {}, lenses: [] }),
+    inserts: () => readInserts(new URL('../instructions/', import.meta.url)),
   });
 
 test("the testers' server never reaches Anthropic, whatever the setting", async () => {
diff --git a/server/test/instructions.test.ts b/server/test/instructions.test.ts
index ecd10e6..f22c05e 100644
--- a/server/test/instructions.test.ts
+++ b/server/test/instructions.test.ts
@@ -80,7 +80,8 @@ test('the fingerprints file is never an instruction', () => {
 // D182: the inserts the build makes from the checked copies, read strictly.
 test('the inserts: the marks and the twelve lenses, refused on any doubt, never a word told', () => {
   const lens = { label: 'L', file: 'a-b.md', night: false };
-  const good = { marks: { 'W1 Must': 'must one' }, lenses: Array.from({ length: 12 }, () => lens) };
+  const budget = Object.fromEntries([1, 2, 3, 4, 5].map((n) => [String(n), { lenses: Math.min(n, 3), length: `len ${n}` }]));
+  const good = { marks: { 'W1 Must': 'must one' }, lenses: Array.from({ length: 12 }, () => lens), budget };
   assert.equal(parseInserts(JSON.stringify(good)).marks['W1 Must'], 'must one');
   const bad = [
     '{',
@@ -89,9 +90,11 @@ test('the inserts: the marks and the twelve lenses, refused on any doubt, never
     JSON.stringify({ ...good, lenses: good.lenses.slice(1) }),
     JSON.stringify({ ...good, lenses: [...good.lenses.slice(1), { ...lens, file: '../x.md' }] }),
     JSON.stringify({ ...good, lenses: [...good.lenses.slice(1), { ...lens, night: 'yes' }] }),
+    JSON.stringify({ ...good, budget: { ...budget, '5': { lenses: 4, length: 'x' } } }),
   ];
   for (const text of bad) assert.throws(() => parseInserts(text), (e: Error) => e.message === 'inserts-file', text);
   const real = readInserts(new URL('../instructions/', import.meta.url));
   assert.equal(real.lenses.length, 12);
+  assert.deepEqual([1, 2, 3, 4, 5].map((n) => real.budget[String(n) as '1'].lenses), [1, 2, 3, 3, 3]);
   assert.deepEqual(real.lenses.filter((l) => l.night).map((l) => l.file), ['talmudic.md', 'biblical.md']);
 });
diff --git a/server/test/orchestrate.test.ts b/server/test/orchestrate.test.ts
new file mode 100644
index 0000000..fb5d0dc
--- /dev/null
+++ b/server/test/orchestrate.test.ts
@@ -0,0 +1,116 @@
+// The orchestration's engine (the plan's Task 7): one entry run as the table
+// says, its check, again once where the table says so, every call counted.
+// No model: each answer is recorded here, placeholders only (R2).
+import assert from 'node:assert/strict';
+import { test } from 'node:test';
+import { type Call, ModelFailure } from '../src/models.ts';
+import {
+  type Asker,
+  checked,
+  holdsListWord,
+  objectIn,
+  occursIn,
+  passOf,
+  run,
+  seeded,
+  wordCount,
+} from '../src/orchestrate.ts';
+
+const call = (id: string): Call => ({ step: id as Call['step'], model: 'stand-in', input: 1, output: 1, cacheRead: 0, cacheWrite: 0, cost: 0 });
+
+/** An asker answering each id from its own queue, in order; a thrown value is thrown. */
+export function scripted(answers: Record<string, (string | Error)[]>): { ask: Asker; asked: { id: string; words: string }[] } {
+  const asked: { id: string; words: string }[] = [];
+  const ask: Asker = async (id, words) => {
+    asked.push({ id, words });
+    const next = answers[id]?.shift();
+    if (next === undefined) throw new Error(`unscripted ${id}`);
+    if (next instanceof Error) throw next;
+    return { text: next, call: call(id) };
+  };
+  return { ask, asked };
+}
+
+const parse = (a: Record<string, unknown>) => (typeof a['x'] === 'string' ? a['x'] : null);
+const check = { id: 'X-check', words: (v: string) => v, passes: passOf };
+const pass = JSON.stringify({ pass: true, broken: [] });
+const fail = JSON.stringify({ pass: false, broken: ['r'] });
+
+test('one try: the value, its call', async () => {
+  const { ask } = scripted({ X: ['{"x":"a"}'] });
+  const ran = await run(ask, { id: 'X', words: 'w', parse, tries: 1 });
+  assert.equal(ran.value, 'a');
+  assert.equal(ran.calls.length, 1);
+});
+
+test('a check passing: the value, two calls', async () => {
+  const { ask, asked } = scripted({ X: ['{"x":"a"}'], 'X-check': [pass] });
+  const ran = await run(ask, { id: 'X', words: 'w', parse, check, tries: 2 });
+  assert.equal(ran.value, 'a');
+  assert.deepEqual(asked.map((a) => [a.id, a.words]), [['X', 'w'], ['X-check', 'a']]);
+});
+
+test('composed again once: a failed check, then the second passes', async () => {
+  const { ask } = scripted({ X: ['{"x":"a"}', '{"x":"b"}'], 'X-check': [fail, pass] });
+  const ran = await run(ask, { id: 'X', words: 'w', parse, check, tries: 2 });
+  assert.equal(ran.value, 'b');
+  assert.equal(ran.calls.length, 4);
+});
+
+test('twice failed: the fallback (null), never a third try, every call counted', async () => {
+  const { ask, asked } = scripted({ X: ['{"x":"a"}', 'not json'], 'X-check': [fail] });
+  const ran = await run(ask, { id: 'X', words: 'w', parse, check, tries: 2 });
+  assert.equal(ran.value, null);
+  assert.equal(asked.length, 3);
+  assert.equal(ran.calls.length, 3);
+});
+
+test('one try where the table does not say again: the fallback after one', async () => {
+  const { ask, asked } = scripted({ X: ['{"y":1}'] });
+  assert.equal((await run(ask, { id: 'X', words: 'w', parse, tries: 1 })).value, null);
+  assert.equal(asked.length, 1);
+});
+
+test("a model's failure is one failed try; the build's own error fails the route", async () => {
+  const { ask } = scripted({ X: [new ModelFailure(529), '{"x":"a"}'] });
+  assert.equal((await run(ask, { id: 'X', words: 'w', parse, tries: 2 })).value, 'a');
+  const broken = scripted({ X: [new Error('inserts')] });
+  await assert.rejects(run(broken.ask, { id: 'X', words: 'w', parse, tries: 2 }), /inserts/);
+});
+
+test('a check alone, again after an amendment', async () => {
+  const { ask } = scripted({ 'X-check': [fail] });
+  assert.deepEqual((await checked(ask, check, 'a')).passed, false);
+});
+
+test('the verdict, strictly: pass with nothing broken; anything else fails or is unreadable', () => {
+  assert.equal(passOf({ pass: true, broken: [] }), true);
+  assert.equal(passOf({ pass: true, broken: ['r'] }), false);
+  assert.equal(passOf({ pass: false, broken: [] }), false);
+  assert.equal(passOf({ pass: 'yes', broken: [] }), null);
+  assert.equal(passOf({ pass: true, broken: [], extra: 1 }), null);
+  assert.equal(passOf({ pass: true, broken: [], should_hold: false }), true);
+  assert.equal(objectIn('[1]'), null);
+});
+
+test("the night's words: exact, any whitespace run matching any", () => {
+  assert.equal(occursIn('the  glass\nwas', 'and the glass was warm'), true);
+  assert.equal(occursIn('the Glass', 'and the glass was warm'), false);
+  assert.equal(occursIn('  ', 'x'), false);
+  assert.equal(wordCount(' a  b c '), 3);
+});
+
+test('the list words: whole words or phrases, any case', () => {
+  const list = 'means, symbol of, deep down';
+  assert.equal(holdsListWord('What it Means to you?', list), true);
+  assert.equal(holdsListWord('A symbol of rain.', list), true);
+  assert.equal(holdsListWord('meanwhile the door', list), false);
+  assert.equal(holdsListWord('deep downstairs', list), false);
+});
+
+test('a seeded order: the same for one seed, all items kept', () => {
+  const items = [1, 2, 3, 4, 5, 6];
+  assert.deepEqual(seeded(items, 7), seeded(items, 7));
+  assert.deepEqual([...seeded(items, 7)].sort(), items);
+  assert.notDeepEqual(seeded(items, 7), seeded(items, 8));
+});
diff --git a/tool/checks/modelgen.py b/tool/checks/modelgen.py
index 6badb71..4d40585 100644
--- a/tool/checks/modelgen.py
+++ b/tool/checks/modelgen.py
@@ -11,7 +11,9 @@
 #    the step files carry that a copy can fill, its text (`marks`), and
 #    the twelve lenses in W13's order (`lenses`): each one's label, its
 #    file, and whether its section 10 opens by saying it has an account of
-#    a night (`night`, the arc's speakers, Lens Practice §9).
+#    a night (`night`, the arc's speakers, Lens Practice §9); and Lens
+#    Practice §3.2's table, the lenses and the length each depth score
+#    buys (`budget`, its Length cells word for word).
 #
 # The marks it fills: `TECH·n English` (the founder's list, items joined
 # by ", "); `<handle> Must` and `<handle> Never` (the register's columns);
@@ -39,6 +41,9 @@ import wordsgen  # noqa: E402
 from guardlib import CSV, INSERTS, INSTRUCTIONS, LENSES, LISTS, report  # noqa: E402
 
 OPENING = 'docs/source/the-opening.md'
+LENS_PRACTICE = 'docs/source/lens-practice.md'
+BUDGET_HEAD = '| Score | Lenses for the night | Length |'
+BUDGET_ROW = re.compile(r'^\| ([1-5]) \| ([1-3]) \| (\S.*\S) \|$')
 CLOSE = 'docs/source/the-close.md'
 INSERTS_FILE = INSERTS + 'inserts.json'
 # W13's parts, in its order (C155-I items 2 and 3), and the file of each.
@@ -67,7 +72,7 @@ def lens_source(name):
 
 def copies():
     # The checked copies only this generator reads.
-    return [OPENING, CLOSE] + [lens_source(n) for n in LENS_NAMES]
+    return [OPENING, CLOSE, LENS_PRACTICE] + [lens_source(n) for n in LENS_NAMES]
 
 
 def sources():
@@ -119,6 +124,22 @@ def night_of(text):
     return body[0].startswith('**Yes')
 
 
+def budget_of(text):
+    # §3.2's table: the five rows under its header, score 1 to 5 in order.
+    lines = text.split('\n')
+    try:
+        at = lines.index(BUDGET_HEAD)
+    except ValueError:
+        raise ModelError('budget-table-missing')
+    budget = {}
+    for line in lines[at + 2:at + 7]:
+        m = BUDGET_ROW.match(line)
+        if not m or m.group(1) != str(len(budget) + 1):
+            raise ModelError('budget-table-shape')
+        budget[m.group(1)] = {'lenses': int(m.group(2)), 'length': m.group(3)}
+    return budget
+
+
 def register_rows(data):
     rows = list(csv.DictReader(io.StringIO(text_of(data, 'register-not-text'))))
     return {r['handle']: r for r in rows}
@@ -203,7 +224,8 @@ def generate(read, step_files):
             if not text:
                 raise ModelError('register-cell-empty')
             marks[mark] = text
-    body = json.dumps({'marks': marks, 'lenses': lenses}, ensure_ascii=False, indent=1, sort_keys=True)
+    budget = budget_of(text_of(read(LENS_PRACTICE), 'lens-practice-not-text'))
+    body = json.dumps({'marks': marks, 'lenses': lenses, 'budget': budget}, ensure_ascii=False, indent=1, sort_keys=True)
     outputs[INSERTS_FILE] = (body + '\n').encode('utf-8')
     return outputs
 
diff --git a/tool/checks/tests/mutations.py b/tool/checks/tests/mutations.py
index 2e83f66..844e697 100644
--- a/tool/checks/tests/mutations.py
+++ b/tool/checks/tests/mutations.py
@@ -639,6 +639,8 @@ MUTATIONS = [
      ['test_modelgen.Generate.test_labels_not_twelve_refuse']),
     ('g2_copies.py', "and not p.startswith((LENSES, INSERTS))]", "and not p.startswith((LENSES, INSERTS, 'server/'))]",
      ['test_g2_instructions.G2Instructions.test_other_subfolders_refused']),
+    ('modelgen.py', "        if not m or m.group(1) != str(len(budget) + 1):", "        if not m:",
+     ['test_modelgen.Generate.test_a_budget_table_out_of_order_refuses']),
     ('g2_copies.py', "and not p.startswith((LENSES, INSERTS))]", "and not p.startswith((LENSES,))]",
      ['test_g2_instructions.G2Instructions.test_inserts_folder_is_not_this_row']),
 
diff --git a/tool/checks/tests/test_modelgen.py b/tool/checks/tests/test_modelgen.py
index 5692549..f736a8b 100644
--- a/tool/checks/tests/test_modelgen.py
+++ b/tool/checks/tests/test_modelgen.py
@@ -38,11 +38,16 @@ def copy_section(n):
     return ('# Doc\n\n## Copy the founder must write\n\nIntro.\n\n' + '\n'.join(items) + '\n\n---\n').encode('utf-8')
 
 
+def budget_table():
+    rows = ['| %d | %d | len %d |' % (n, min(n, 3), n) for n in range(1, 6)]
+    return ('# LP\n\n' + modelgen.BUDGET_HEAD + '\n|---|---|---|\n' + '\n'.join(rows) + '\n').encode('utf-8')
+
+
 def sources():
     labels = ' / '.join('L%d' % i for i in range(12))
     register = HEADER + 'W13,p,s,x,,m,,,,written,,%s,,\n' % labels + 'W1,p,s,x,,m,must one,never one,,written,,a,b,\n'
     files = {CSV: register.encode('utf-8'), LISTS: lists(), modelgen.OPENING: copy_section(5),
-             modelgen.CLOSE: copy_section(9)}
+             modelgen.CLOSE: copy_section(9), modelgen.LENS_PRACTICE: budget_table()}
     for i, name in enumerate(modelgen.LENS_NAMES):
         files[modelgen.lens_source(name)] = lens(i, night=i in (6, 7))
     return files
@@ -82,6 +87,18 @@ class Generate(unittest.TestCase):
             'Close item 8 Fails if': 'f8.',
         })
 
+    def test_the_budget_is_lens_practice_table(self):
+        budget = json.loads(made(sources())[modelgen.INSERTS_FILE])['budget']
+        self.assertEqual(budget['1'], {'lenses': 1, 'length': 'len 1'})
+        self.assertEqual(budget['5'], {'lenses': 3, 'length': 'len 5'})
+
+    def test_a_budget_table_out_of_order_refuses(self):
+        files = sources()
+        files[modelgen.LENS_PRACTICE] = files[modelgen.LENS_PRACTICE].replace(b'| 2 | 2 |', b'| 3 | 2 |')
+        with self.assertRaises(modelgen.ModelError) as e:
+            made(files)
+        self.assertEqual(e.exception.code, 'budget-table-shape')
+
     def test_a_mark_no_copy_fills_is_left_out(self):
         self.assertNotIn('LP §15.1', json.loads(made(sources())[modelgen.INSERTS_FILE])['marks'])
 
```

### Block: Tasks 8 and 9 · the mirror's lines and the opening's turns

```diff
diff --git a/server/src/door.ts b/server/src/door.ts
index 9ee9a05..c441e6f 100644
--- a/server/src/door.ts
+++ b/server/src/door.ts
@@ -243,6 +243,7 @@ async function giveMirror(event: DoorEvent, deps: DoorDeps): Promise<Reply> {
     body: JSON.stringify({
       dreams: mirrored.dreams,
       ...(mirrored.splits.length > 0 ? { splits: mirrored.splits } : {}),
+      ...(mirrored.lines === undefined ? {} : { lines: mirrored.lines }),
       usage: mirrored.usage,
     }),
   };
@@ -267,7 +268,7 @@ async function giveOpening(event: DoorEvent, deps: DoorDeps): Promise<Reply> {
   return {
     statusCode: 200,
     headers: { 'content-type': 'application/json' },
-    body: JSON.stringify({ next: opened.next, usage: opened.usage }),
+    body: JSON.stringify({ next: opened.next, usage: opened.usage, ...(opened.state === undefined ? {} : { state: opened.state }) }),
   };
 }
 
diff --git a/server/src/handler.ts b/server/src/handler.ts
index fc329f8..cdedb03 100644
--- a/server/src/handler.ts
+++ b/server/src/handler.ts
@@ -50,7 +50,10 @@ import {
   standInCaller,
   standInSceneryCaller,
 } from './models.ts';
-import { mirrorNight, openNight, standInMirrorCaller, standInOpeningCaller } from './opening.ts';
+import { type Mirrored, mirrorNight, type Opened, type OpeningRequest, openNight, standInMirrorCaller, standInOpeningCaller } from './opening.ts';
+import { composeLines, drawSeed, openLive } from './opening-live.ts';
+import { type Asker, filledIn } from './orchestrate.ts';
+import { follows } from './turns.ts';
 import { type BflSend, type Clock, fetchSend, paint, paintNight, realClock } from './painting.ts';
 import { type Ask, readNight } from './reading.ts';
 import { reflectNight, standInReflectionCaller } from './reflection.ts';
@@ -116,7 +119,12 @@ export function wire(
   const anthropic = deployment === 'cohort0' && cohort0.models === 'anthropic';
   let table: readonly TableStep[] | undefined;
   const tableOf = (): readonly TableStep[] => (table ??= cohort0.table());
-  const live = (): { asking: Ask; of: (step: Step) => readonly Instruction[] } => {
+  const live = (): {
+    asking: Ask;
+    of: (step: Step) => readonly Instruction[];
+    mirror: (request: Parameters<typeof mirrorNight>[1]) => Promise<Mirrored>;
+    open: (request: OpeningRequest) => Promise<Opened>;
+  } => {
     const claude = anthropicCaller(cohort0.send, () => read(ANTHROPIC_KEY_PARAMETER), GEO);
     const liveCallers = { ...callers, ...Object.fromEntries(CLAUDE_NAMES.map((name) => [name, claude])) };
     const file = (name: string): string => {
@@ -124,23 +132,58 @@ export function wire(
       if (found === undefined) throw new Error('no-file');
       return found.text;
     };
+    const asking: Ask = (step, prompt) =>
+      callModel(step, prompt, {
+        setup: setupsFrom(tableOf())[ACTIVE],
+        callers: liveCallers,
+        caching: PROMPT_CACHING,
+        live: liveEntry(step, tableOf()) !== undefined,
+        prices: anthropicPrices(GEO),
+        instructed: takesInstructions,
+      });
+    const marks = (): Readonly<Record<string, string>> => cohort0.inserts().marks;
+    // Each entry of the table by its id (the orchestration, Task 7): its
+    // system prompt from the copies, its run-time fills, a lens's sections
+    // after it; A is the mirror's step and B the correction's.
+    const system = (id: string): string => {
+      const entry = tableOf().find((e) => e.id === id && e.cohort0);
+      if (entry === undefined) throw new Error('no-entry');
+      return systemOf(entry, file, marks());
+    };
+    const asker: Asker = (id, words, more = {}) => {
+      const step = (id === 'A' ? 'mirror' : id === 'B' ? 'correction' : id) as Step;
+      return asking(step, { fixed: [filledIn(system(id), more.fills ?? {}), ...(more.blocks ?? [])], words });
+    };
+    const of = (step: Step): readonly Instruction[] => {
+      const entry = liveEntry(step, tableOf());
+      return entry === undefined ? lettered(step) : [{ name: entry.system, text: systemOf(entry, file, marks()) }];
+    };
     return {
-      asking: (step, prompt) =>
-        callModel(step, prompt, {
-          setup: setupsFrom(tableOf())[ACTIVE],
-          callers: liveCallers,
-          caching: PROMPT_CACHING,
-          live: liveEntry(step, tableOf()) !== undefined,
-          prices: anthropicPrices(GEO),
-          instructed: takesInstructions,
-        }),
-      of: (step) => {
-        const entry = liveEntry(step, tableOf());
-        return entry === undefined ? lettered(step) : [{ name: entry.system, text: systemOf(entry, file, cohort0.inserts().marks) }];
+      asking,
+      of,
+      // The mirror with D's six lines beside it (Task 8).
+      mirror: async (request) => {
+        const [mirrored, composed] = await Promise.all([
+          mirrorNight(of('mirror'), request, asking),
+          composeLines(asker, request.lang, { marks: marks(), dFile: file('D.md') }),
+        ]);
+        return { ...mirrored, usage: [...mirrored.usage, ...composed.usage], lines: composed.lines };
+      },
+      // The opening's turns, composed (Task 9).
+      open: async (request) => {
+        const opened = await openLive(asker, request, request.state, { marks: marks(), rulesOf: system, seed: drawSeed });
+        if (!follows(request.turns, opened.next)) throw new Error('opening-unreadable');
+        return opened;
       },
     };
   };
-  const { asking, of } = anthropic ? live() : { asking: ask, of: lettered };
+  const standIns = {
+    asking: ask,
+    of: lettered,
+    mirror: (request: Parameters<typeof mirrorNight>[1]) => mirrorNight(lettered('mirror'), request, ask),
+    open: (request: OpeningRequest) => openNight(lettered('opening'), request, ask),
+  };
+  const { asking, of, mirror, open } = anthropic ? live() : standIns;
   return makeDoor({
     readParameter: read,
     betaKeyParameter: BETA_KEY_OF[deployment],
@@ -148,8 +191,8 @@ export function wire(
     keepFeedback: makeFeedbackStore(env[FEEDBACK_BUCKET_VARIABLE] ?? '', put),
     readNight: (request) => readNight(of('readings'), request, asking),
     paintNight: (bflKey) => paintNight(asking, (scene) => paint(send, bflKey, clock, scene)),
-    mirrorNight: (request) => mirrorNight(of('mirror'), request, asking),
-    openNight: (request) => openNight(of('opening'), request, asking),
+    mirrorNight: mirror,
+    openNight: open,
     reflectNight: (request) => reflectNight(of('reflection'), request, asking),
     correctNight: (request) => correctNight(of('correction'), request, asking),
     now: () => new Date(),
diff --git a/server/src/opening-live.ts b/server/src/opening-live.ts
new file mode 100644
index 0000000..1b579fc
--- /dev/null
+++ b/server/src/opening-live.ts
@@ -0,0 +1,664 @@
+// The opening composed at run time (head's message 48 item 4; the plan's
+// Tasks 8 and 9; The Opening Draft 8): what Draft 2's entries A to I do for
+// the mirror and the opening's turns, in the order the table's `runs` say,
+// each with its check. The mirror's six composed lines (D, D-check) come
+// with the mirror; a line that fails is null, and the phone shows its
+// register stand-in. The opening's turns: the inventory (C, C-check) at the
+// first call after Looks right; what stood out; each question (E, E-check)
+// under The Opening's two brakes; the stance; the asking; the answers'
+// judgement (F); the markers (G, G-check), the chain's image (Lens Practice
+// §3.3) and the bridge (I, I-check). The server keeps nothing between calls:
+// what the next call needs travels as the opening's `state`, which the phone
+// keeps in the night and sends back (the plan's question 11), and which no
+// later night reads. Every word a model composed reaches the phone only
+// where it passed its check; nothing is logged but codes and numbers (R3).
+import { randomInt } from 'node:crypto';
+import type { Call } from './models.ts';
+import {
+  type Asker,
+  type Check,
+  filled,
+  holdsListWord,
+  isRecord,
+  keysOf,
+  occursIn,
+  once,
+  passOf,
+  run,
+  seeded,
+} from './orchestrate.ts';
+import type { Lang } from './reading.ts';
+import type { Next, Turn } from './turns.ts';
+
+// ---------------------------------------------------------------- the lines
+
+/** The six lines D composes (its OUTPUT's keys), in its order. */
+export const LINE_KEYS = ['W1', 'W3', 'W4', 'MP21', 'MP22', 'W17'] as const;
+export type LineKey = (typeof LINE_KEYS)[number];
+export type Lines = Readonly<Record<LineKey, string | null>>;
+
+/** No composed line: each place shows its register stand-in. */
+export const NO_LINES: Lines = Object.freeze({ W1: null, W3: null, W4: null, MP21: null, MP22: null, W17: null });
+
+/** The rules D-check is given for each line: the marks D's own file fills for it (steps.json, D-check's tail). */
+export const LINE_RULES: Readonly<Record<LineKey, readonly string[]>> = Object.freeze({
+  W1: ['W1 Must', 'W1 Never', 'D8 item 1 Must', 'D8 item 1 Fails if'],
+  W3: ['W3 Must', 'W3 Never', 'D8 item 3 Must', 'D8 item 3 Fails if'],
+  W4: ['W4 Must', 'W4 Never', 'D8 item 4 Must', 'D8 item 4 Fails if'],
+  MP21: ['MP·21 Must', 'MP·21 Never', 'Close item 8 Must', 'Close item 8 Fails if'],
+  MP22: ['MP·22 Must', 'MP·22 Never', 'Close item 9 Must', 'Close item 9 Fails if'],
+  W17: ['W17 Must', 'W17 Never', 'Close item 7 Must', 'Close item 7 Fails if'],
+});
+
+/** A line's job as D's own file states it: its line's words after the dash, up to its first mark. */
+export function jobOf(dFile: string, key: LineKey): string {
+  const line = dFile.split('\n').find((l) => l.startsWith(` ${key} — `));
+  const job = line?.slice(key.length + 4).split('⟨')[0]?.trim();
+  if (job === undefined || job === '') throw new Error('no-job');
+  return job;
+}
+
+/** What the lines need besides the asker: the marks' texts and D's own file. */
+export interface LinesContext {
+  readonly marks: Readonly<Record<string, string>>;
+  readonly dFile: string;
+}
+
+/**
+ * The six lines for a night in [lang] (D, beside A; D-check after it): each
+ * line as composed where it passed D-check and holds no list word, else null
+ * (its register stand-in). The table's language is English: a Swedish night
+ * gets no composed line (the plan's question 18).
+ */
+export async function composeLines(ask: Asker, lang: Lang, ctx: LinesContext): Promise<{ lines: Lines; usage: Call[] }> {
+  if (lang !== 'en') return { lines: NO_LINES, usage: [] };
+  const usage: Call[] = [];
+  const d = await once(ask, 'D', JSON.stringify({ language: lang }));
+  usage.push(...d.calls);
+  const list = ctx.marks['TECH·3 English'] ?? '';
+  const made = d.answer;
+  if (made === null || keysOf(made) !== [...LINE_KEYS].sort().join()) return { lines: NO_LINES, usage };
+  const composed = Object.fromEntries(
+    LINE_KEYS.map((k) => {
+      const line = made[k];
+      return [k, filled(line) && !holdsListWord(line, list) ? line : null];
+    }),
+  ) as Record<LineKey, string | null>;
+  const shown = LINE_KEYS.filter((k) => composed[k] !== null);
+  if (shown.length === 0) return { lines: NO_LINES, usage };
+  const words = {
+    ...Object.fromEntries(
+      shown.map((k) => [k, { line: composed[k], job: jobOf(ctx.dFile, k), rules: LINE_RULES[k].map((m) => ctx.marks[m] ?? '') }]),
+    ),
+    W1_tonight: composed.W1,
+  };
+  const check = await once(ask, 'D-check', JSON.stringify(words));
+  usage.push(...check.calls);
+  const verdict = check.answer;
+  const lines = Object.fromEntries(
+    LINE_KEYS.map((k) => {
+      const v = verdict?.[k];
+      return [k, composed[k] !== null && isRecord(v) && passOf(v) === true ? composed[k] : null];
+    }),
+  ) as Record<LineKey, string | null>;
+  return { lines: Object.freeze(lines), usage };
+}
+
+// ---------------------------------------------------------------- the state
+
+/** An image of the night: the dreamer's words for it and its dream, from 1. */
+export interface Image {
+  readonly word: string;
+  readonly dream: number;
+}
+
+export const SHAPES = ['fragment', 'events_without_texture', 'already_interpreted', 'full'] as const;
+export type Shape = (typeof SHAPES)[number];
+export const MARKERS = ['a', 'b', 'c1', 'c2', 'd'] as const;
+export type MarkerKind = (typeof MARKERS)[number];
+export const STOPS = ['no_yield', 'composition_failed'] as const;
+export type Stop = (typeof STOPS)[number];
+
+/** A marker G placed and G-check left standing, with the dreamer's words that show it. */
+export interface Marker {
+  readonly dream: number;
+  readonly word: string;
+  readonly marker: MarkerKind;
+  readonly evidence: string;
+}
+
+/** E's judgement of one answer to a question. */
+export interface Judged {
+  readonly newImages: readonly Image[];
+  readonly association: boolean;
+  readonly associationImage: string | null;
+  readonly asked: string | null;
+  readonly thanked: boolean;
+}
+
+/** F's judgement of the stood-out and stance answers, or 'unjudged' where it failed. */
+export interface FJudged {
+  readonly asked: readonly string[];
+  readonly thanked: boolean;
+}
+
+/**
+ * What the opening carries between calls (the plan's question 11): the
+ * night's seed (Lens Practice §3.3 step 3, §7.3; drawn once, at the first
+ * call), the inventory (null: "inventory unknown") and the shape, whether the
+ * night held one image at the mirror, each question's anchor, E's judgement
+ * of each answer, why the questions stopped, F's judgement, the markers
+ * (null: not yet; 'failed': G failed twice), the image chosen.
+ */
+export interface State {
+  readonly seed: number;
+  readonly images: readonly Image[] | null;
+  readonly shape: Shape | null;
+  readonly oneImage: boolean;
+  readonly anchors: readonly string[];
+  readonly judged: readonly Judged[];
+  readonly stop: Stop | null;
+  readonly f: FJudged | 'unjudged' | null;
+  readonly markers: readonly Marker[] | 'failed' | null;
+  readonly chosen: Image | null;
+}
+
+const STATE_KEYS = ['anchors', 'chosen', 'f', 'images', 'judged', 'markers', 'oneImage', 'seed', 'shape', 'stop'].join();
+const strings = (x: unknown): x is string[] => Array.isArray(x) && x.every((s) => typeof s === 'string');
+const whole = (x: unknown, least: number): x is number => Number.isInteger(x) && (x as number) >= least;
+
+const imageOf = (x: unknown): Image | null =>
+  isRecord(x) && keysOf(x) === 'dream,word' && filled(x['word']) && whole(x['dream'], 1)
+    ? { word: x['word'], dream: x['dream'] as number }
+    : null;
+const imagesOf = (x: unknown): Image[] | null => {
+  if (!Array.isArray(x)) return null;
+  const out = x.map(imageOf);
+  return out.every((i) => i !== null) ? (out as Image[]) : null;
+};
+const markerOf = (x: unknown): Marker | null =>
+  isRecord(x) &&
+  keysOf(x) === 'dream,evidence,marker,word' &&
+  whole(x['dream'], 1) &&
+  filled(x['word']) &&
+  filled(x['evidence']) &&
+  (MARKERS as readonly unknown[]).includes(x['marker'])
+    ? { dream: x['dream'] as number, word: x['word'], marker: x['marker'] as MarkerKind, evidence: x['evidence'] }
+    : null;
+const judgedOf = (x: unknown): Judged | null => {
+  if (!isRecord(x) || keysOf(x) !== 'asked,association,associationImage,newImages,thanked') return null;
+  const newImages = imagesOf(x['newImages']);
+  const { association, associationImage, asked, thanked } = x;
+  if (newImages === null || typeof association !== 'boolean' || typeof thanked !== 'boolean') return null;
+  if (associationImage !== null && !filled(associationImage)) return null;
+  if (asked !== null && !filled(asked)) return null;
+  return { newImages, association, associationImage, asked, thanked };
+};
+
+/** [x] as the opening's state, checked whole, or undefined; the phone sends it back as it was given. */
+export function stateOf(x: unknown): State | undefined {
+  if (!isRecord(x) || keysOf(x) !== STATE_KEYS) return undefined;
+  const { seed, images, shape, oneImage, anchors, judged, stop, f, markers, chosen } = x;
+  if (!whole(seed, 0) || (seed as number) >= 2 ** 32 || typeof oneImage !== 'boolean' || !strings(anchors)) return undefined;
+  const imgs = images === null ? null : imagesOf(images);
+  if (images !== null && imgs === null) return undefined;
+  if (shape !== null && !(SHAPES as readonly unknown[]).includes(shape)) return undefined;
+  if (stop !== null && !(STOPS as readonly unknown[]).includes(stop)) return undefined;
+  if (!Array.isArray(judged)) return undefined;
+  const js = judged.map(judgedOf);
+  if (js.some((j) => j === null)) return undefined;
+  let fj: FJudged | 'unjudged' | null = null;
+  if (f === 'unjudged') fj = 'unjudged';
+  else if (f !== null) {
+    if (!isRecord(f) || keysOf(f) !== 'asked,thanked' || !strings(f['asked']) || typeof f['thanked'] !== 'boolean') return undefined;
+    fj = { asked: f['asked'], thanked: f['thanked'] };
+  }
+  let ms: Marker[] | 'failed' | null = null;
+  if (markers === 'failed') ms = 'failed';
+  else if (markers !== null) {
+    if (!Array.isArray(markers)) return undefined;
+    const list = markers.map(markerOf);
+    if (list.some((m) => m === null)) return undefined;
+    ms = list as Marker[];
+  }
+  const ch = chosen === null ? null : imageOf(chosen);
+  if (chosen !== null && ch === null) return undefined;
+  return {
+    seed: seed as number,
+    images: imgs,
+    shape: shape as Shape | null,
+    oneImage,
+    anchors,
+    judged: js as Judged[],
+    stop: stop as Stop | null,
+    f: fj,
+    markers: ms,
+    chosen: ch,
+  };
+}
+
+/** A night's first state, its seed drawn once. */
+export const freshState = (seed: number): State => ({
+  seed,
+  images: null,
+  shape: null,
+  oneImage: false,
+  anchors: [],
+  judged: [],
+  stop: null,
+  f: null,
+  markers: null,
+  chosen: null,
+});
+
+// ---------------------------------------------------------------- the night
+
+/** What an opening call holds: the night, its answered turns, the state given back. */
+export interface Night {
+  readonly lang: Lang;
+  readonly dreams: readonly string[];
+  readonly turns: readonly Turn[];
+}
+
+const numbered = (dreams: readonly string[]) => dreams.map((text, i) => ({ dream: i + 1, text }));
+const inDreams = (span: string, dreams: readonly string[]): boolean => dreams.some((d) => occursIn(span, d));
+const inDream = (span: string, dreams: readonly string[], n: number): boolean => occursIn(span, dreams[n - 1] ?? '');
+const lower = (s: string): string => s.toLowerCase();
+const mentions = (text: string, word: string): boolean =>
+  ` ${lower(text).replace(/[^\p{L}\p{N}'’]+/gu, ' ')} `.includes(` ${lower(word).replace(/[^\p{L}\p{N}'’]+/gu, ' ')} `);
+
+/** The question turns, each with its answer. */
+const questions = (turns: readonly Turn[]): readonly Turn[] => turns.filter((t) => t.kind === 'question');
+const answerOf = (turns: readonly Turn[], kind: Turn['kind']): string | null => turns.find((t) => t.kind === kind)?.answer ?? null;
+
+/**
+ * The stood-out set (Lens Practice §1 item 3): the images of the inventory
+ * the stood-out answer names in their own words. Never a ranking.
+ */
+export function stoodOutSet(images: readonly Image[], turns: readonly Turn[]): Image[] {
+  const answer = answerOf(turns, 'stoodOut');
+  return answer === null ? [] : images.filter((i) => mentions(answer, i.word));
+}
+
+/**
+ * Returns (The Opening, "Returns, for every image"; Lens Practice §1 item
+ * 9): an image the dreamer raised in an answer to a question that neither
+ * asked about it nor named it. Presence only.
+ */
+export function returned(images: readonly Image[], turns: readonly Turn[], anchors: readonly string[]): Image[] {
+  const qs = questions(turns);
+  return images.filter((img) =>
+    qs.some((q, i) => mentions(q.answer, img.word) && !mentions(q.line ?? '', img.word) && lower(anchors[i] ?? '') !== lower(img.word)),
+  );
+}
+
+const same = (a: Image, b: Image): boolean => a.dream === b.dream && lower(a.word) === lower(b.word);
+const unique = (list: readonly Image[]): Image[] => list.filter((x, i) => list.findIndex((y) => same(x, y)) === i);
+
+/** The images left unresolved by the markers, one per image. */
+export const unresolved = (markers: readonly Marker[]): Image[] => unique(markers.map((m) => ({ word: m.word, dream: m.dream })));
+
+/**
+ * The chain (Lens Practice §3.3), as an order: the candidates (every
+ * unresolved image, every image in the stood-out set, every image with a
+ * return), narrowed by pointed, then came back, then the night's seed; the
+ * first is the image chosen, the rest follow in the order the chain gives
+ * with each chosen one removed (the spill's order).
+ */
+export function chainOrder(
+  markers: readonly Marker[],
+  pointed: readonly Image[],
+  back: readonly Image[],
+  seed: number,
+): Image[] {
+  let left = unique([...unresolved(markers), ...pointed, ...back]);
+  const out: Image[] = [];
+  while (left.length > 0) {
+    let set = left;
+    const p = set.filter((c) => pointed.some((x) => same(c, x)));
+    if (p.length > 0) set = p;
+    const r = set.filter((c) => back.some((x) => same(c, x)));
+    if (r.length > 0) set = r;
+    const pick = set.length === 1 ? (set[0] as Image) : (seeded(set, seed + out.length)[0] as Image);
+    out.push(pick);
+    left = left.filter((c) => !same(c, pick));
+  }
+  return out;
+}
+
+/** Whether the asking is present (The Opening, "The asking"): an asking answer, or a question the dreamer put about the dream. */
+export function askingPresent(turns: readonly Turn[], state: State): boolean {
+  if (answerOf(turns, 'asking') !== null) return true;
+  if (state.judged.some((j) => j.asked !== null)) return true;
+  return state.f !== null && state.f !== 'unjudged' && state.f.asked.length > 0;
+}
+
+/** The depth score (The Opening, "The depth score"): min(5, 1 + unresolved images + asking). */
+export function depthScore(turns: readonly Turn[], state: State): number {
+  const images = state.markers === null || state.markers === 'failed' ? 0 : unresolved(state.markers).length;
+  return Math.min(5, 1 + images + (askingPresent(turns, state) ? 1 : 0));
+}
+
+// ---------------------------------------------------------------- the steps
+
+/** What the opening needs besides the asker: the marks' texts, the composing files (the checks' rules). */
+export interface OpeningContext {
+  readonly marks: Readonly<Record<string, string>>;
+  /** An entry's system prompt as built, for a check whose tail holds "rules". */
+  readonly rulesOf: (id: string) => string;
+  readonly seed: () => number;
+}
+
+/** C, then C-check, which may only add images the account names word for word (the plan's question 17); twice failed: unknown. */
+async function inventory(ask: Asker, night: Night, usage: Call[]): Promise<{ images: Image[]; shape: Shape } | null> {
+  const ran = await run(ask, {
+    id: 'C',
+    words: JSON.stringify({ account: numbered(night.dreams) }),
+    tries: 2,
+    parse: (a) => {
+      if (keysOf(a) !== 'images,shape' || !(SHAPES as readonly unknown[]).includes(a['shape'])) return null;
+      const images = imagesOf(a['images']);
+      if (images === null || !images.every((i) => inDream(i.word, night.dreams, i.dream))) return null;
+      return { images: unique(images), shape: a['shape'] as Shape };
+    },
+  });
+  usage.push(...ran.calls);
+  if (ran.value === null) return null;
+  const check = await once(ask, 'C-check', JSON.stringify({ account: numbered(night.dreams), list: ran.value.images }));
+  usage.push(...check.calls);
+  const missing = check.answer !== null && keysOf(check.answer) === 'missing' ? imagesOf(check.answer['missing']) : null;
+  const added = (missing ?? []).filter((i) => inDream(i.word, night.dreams, i.dream));
+  return { images: unique([...ran.value.images, ...added]), shape: ran.value.shape };
+}
+
+const KINDS = ['frame', 'seam', 'feeling_in_dream', 'association'] as const;
+
+interface Composed {
+  readonly judged: Judged | null;
+  readonly kind: string;
+  readonly anchor: string;
+  readonly question: string;
+}
+
+/** Whether a judged answer brought nothing: no new image, no new association. */
+const dry = (j: Judged): boolean => j.newImages.length === 0 && !j.association;
+
+/** Where an anchor's words came from, for E-check: the account, or an answer and the question it answered. */
+function sourceOf(anchor: string, night: Night): { from: string; question?: string } {
+  if (inDreams(anchor, night.dreams)) return { from: 'account' };
+  const q = questions(night.turns).find((t) => occursIn(anchor, t.answer));
+  if (q !== undefined) return { from: 'answer', question: q.line ?? '' };
+  return { from: 'stood_out' };
+}
+
+/**
+ * E and E-check: the judgement of the last answer and the next question,
+ * composed again once; null where it failed. Where the judgement ends the
+ * questions (a second answer in a row that brought nothing), the question is
+ * never asked, so it is not checked.
+ */
+async function question(ask: Asker, night: Night, state: State, ctx: OpeningContext, usage: Call[]): Promise<Composed | null> {
+  const qs = questions(night.turns);
+  const last = night.turns.at(-1)?.kind === 'question' ? (qs.at(-1) ?? null) : null;
+  const stood = answerOf(night.turns, 'stoodOut');
+  const list = ctx.marks['TECH·3 English'] ?? '';
+  const words = {
+    account: numbered(night.dreams),
+    answers: qs.map((q, i) => ({ question: q.line, anchor: state.anchors[i] ?? null, answer: q.answer })),
+    inventory: state.images ?? [],
+    shape: state.shape,
+    stood_out: { status: stood === null ? 'not asked' : 'answered', text: stood, images: stoodOutSet(state.images ?? [], night.turns) },
+    earlier_turns: night.turns.map((t) => ({ kind: t.kind, line: t.line, answer: t.answer })),
+    last_answer: last?.answer ?? null,
+  };
+  const known = (word: string): boolean =>
+    inDreams(word, night.dreams) || qs.some((q) => occursIn(word, q.answer)) || (stood !== null && occursIn(word, stood));
+  const parse = (a: Record<string, unknown>): Composed | null => {
+      if (keysOf(a) !== 'next,previous') return null;
+      const next = a['next'];
+      if (!isRecord(next) || keysOf(next) !== 'anchor,kind,question') return null;
+      const { kind, anchor, question: q } = next;
+      if (!(KINDS as readonly unknown[]).includes(kind) || !filled(anchor) || !filled(q)) return null;
+      if ((q.match(/\?/g) ?? []).length !== 1 || holdsListWord(q, list) || !known(anchor)) return null;
+      if (qs.some((t) => (t.line ?? '').trim() === q.trim())) return null;
+      let judged: Judged | null = null;
+      const p = a['previous'];
+      if (last === null) {
+        if (p !== null) return null;
+      } else {
+        if (!isRecord(p) || keysOf(p) !== 'asked_about_dream,asked_what_app_is,association_image,new_association,new_images,thanked') return null;
+        const newImages = imagesOf(p['new_images']);
+        const { new_association: association, association_image: image, asked_about_dream: asked, thanked } = p;
+        if (newImages === null || !newImages.every((i) => occursIn(i.word, last.answer))) return null;
+        if (typeof association !== 'boolean' || typeof thanked !== 'boolean' || typeof p['asked_what_app_is'] !== 'boolean') return null;
+        if (image !== null && !filled(image)) return null;
+        if (asked !== null && (!filled(asked) || !occursIn(asked, last.answer))) return null;
+        judged = { newImages, association, associationImage: image, asked, thanked };
+      }
+      return { judged, kind: kind as string, anchor, question: q };
+    };
+  const check: Check<Composed> = {
+      id: 'E-check',
+      words: (c: Composed) =>
+        JSON.stringify({
+          question: c.question,
+          kind: c.kind,
+          anchor: c.anchor,
+          source: sourceOf(c.anchor, night),
+          previous: last === null ? null : { question: last.line, answer: last.answer },
+        }),
+      passes: (a: Record<string, unknown>) => passOf(a),
+    };
+  for (let attempt = 0; attempt < 2; attempt++) {
+    const e = await once(ask, 'E', JSON.stringify(words));
+    usage.push(...e.calls);
+    const composed = e.answer === null ? null : parse(e.answer);
+    if (composed === null) continue;
+    const judged = composed.judged;
+    if (judged !== null && dry(judged) && state.judged.length > 0 && dry(state.judged.at(-1) as Judged)) return composed;
+    const verdict = await once(ask, check.id, check.words(composed));
+    usage.push(...verdict.calls);
+    if (verdict.answer !== null && check.passes(verdict.answer) === true) return composed;
+  }
+  return null;
+}
+
+/** F on the stood-out and stance answers; 'unjudged' where it failed. */
+async function judgeAnswers(ask: Asker, turns: readonly Turn[], usage: Call[]): Promise<FJudged | 'unjudged'> {
+  const stood = answerOf(turns, 'stoodOut');
+  const stance = answerOf(turns, 'stance');
+  const ran = await run(ask, {
+    id: 'F',
+    words: JSON.stringify({ stood_out: stood, stance }),
+    tries: 1,
+    parse: (a) => {
+      const list = a['answers'];
+      if (keysOf(a) !== 'answers' || !Array.isArray(list)) return null;
+      const asked: string[] = [];
+      let thanked = false;
+      for (const x of list) {
+        if (!isRecord(x) || keysOf(x) !== 'asked_about_dream,asked_what_app_is,kind,thanked') return null;
+        const text = x['kind'] === 'stood_out' ? stood : x['kind'] === 'stance' ? stance : undefined;
+        if (text === undefined || text === null) return null;
+        const q = x['asked_about_dream'];
+        if (q !== null && (!filled(q) || !occursIn(q, text))) return null;
+        if (typeof x['thanked'] !== 'boolean' || typeof x['asked_what_app_is'] !== 'boolean') return null;
+        if (q !== null) asked.push(q);
+        thanked ||= x['thanked'];
+      }
+      return { asked, thanked };
+    },
+  });
+  usage.push(...ran.calls);
+  return ran.value ?? 'unjudged';
+}
+
+/** G and G-check: the markers standing, composed again once where G or its check gives nothing readable; else 'failed'. */
+export async function placeMarkers(ask: Asker, night: Night, state: State, usage: Call[]): Promise<Marker[] | 'failed'> {
+  const qs = questions(night.turns);
+  const stood = answerOf(night.turns, 'stoodOut');
+  const sources = [...night.dreams, ...qs.map((q) => q.answer)];
+  const words = JSON.stringify({
+    account: numbered(night.dreams),
+    inventory: state.images ?? [],
+    answers: qs.map((q, i) => ({ question: q.line, anchor: state.anchors[i] ?? null, answer: q.answer })),
+    stood_out: stood,
+    associations: state.judged.filter((j) => j.association).map((j) => j.associationImage),
+  });
+  for (let attempt = 0; attempt < 2; attempt++) {
+    const g = await once(ask, 'G', words);
+    usage.push(...g.calls);
+    const dreams = g.answer !== null && keysOf(g.answer) === 'dreams' ? g.answer['dreams'] : null;
+    if (!Array.isArray(dreams)) continue;
+    const placed: Marker[] = [];
+    let shaped = true;
+    for (const d of dreams) {
+      if (!isRecord(d) || keysOf(d) !== 'dream,images' || !whole(d['dream'], 1) || !Array.isArray(d['images'])) {
+        shaped = false;
+        break;
+      }
+      for (const img of d['images'] as unknown[]) {
+        if (!isRecord(img) || keysOf(img) !== 'markers,word' || !filled(img['word']) || !Array.isArray(img['markers'])) {
+          shaped = false;
+          break;
+        }
+        for (const m of img['markers'] as unknown[]) {
+          const marker = markerOf(isRecord(m) ? { ...m, dream: d['dream'], word: img['word'] } : null);
+          // Closed: evidence that is not the dreamer's own words is not a marker
+          // (c1 alone may stand on the stood-out answer).
+          const words = marker?.marker === 'c1' && stood !== null ? [...sources, stood] : sources;
+          if (marker !== null && words.some((s) => occursIn(marker.evidence, s))) placed.push(marker);
+        }
+      }
+    }
+    if (!shaped) continue;
+    if (placed.length === 0) return [];
+    const check = await once(ask, 'G-check', JSON.stringify({ markers: placed }));
+    usage.push(...check.calls);
+    const fails = check.answer !== null && keysOf(check.answer) === 'fail' && Array.isArray(check.answer['fail']) ? check.answer['fail'] : null;
+    if (fails === null) continue;
+    const failing = (m: Marker): boolean =>
+      fails.some((f: unknown) => isRecord(f) && f['dream'] === m.dream && f['word'] === m.word && f['marker'] === m.marker);
+    return placed.filter((m) => !failing(m));
+  }
+  return 'failed';
+}
+
+/** I and I-check for the chosen image: W5, held back, or the stand-in with the word (null). */
+async function bridge(
+  ask: Asker,
+  night: Night,
+  chosen: Image,
+  state: State,
+  ctx: OpeningContext,
+  usage: Call[],
+): Promise<{ held: true } | { line: string | null }> {
+  const qs = questions(night.turns);
+  const sentences = [
+    ...night.dreams.flatMap((d) => d.split(/(?<=[.!?])\s+/)).filter((s) => mentions(s, chosen.word)),
+    ...qs.filter((_q, i) => lower(state.anchors[i] ?? '') === lower(chosen.word)).map((q) => q.answer),
+  ];
+  const others = (state.images ?? []).filter((i) => !same(i, chosen)).map((i) => i.word);
+  const list = ctx.marks['TECH·3 English'] ?? '';
+  const i = await once(ask, 'I', JSON.stringify({ image: chosen.word, sentences, other_images: others }));
+  usage.push(...i.calls);
+  const a = i.answer;
+  if (a !== null && keysOf(a) === 'held_back' && a['held_back'] === true) return { held: true };
+  const line = a !== null && keysOf(a) === 'W5' && filled(a['W5']) ? a['W5'] : null;
+  const fits =
+    line !== null &&
+    line.includes(chosen.word) &&
+    (line.match(/\?/g) ?? []).length === 1 &&
+    !holdsListWord(line, list) &&
+    !others.some((o) => mentions(line, o));
+  if (line === null || !fits) return { line: null };
+  const check = await once(ask, 'I-check', JSON.stringify({ line, image: chosen.word, sentences, rules: ctx.rulesOf('I') }));
+  usage.push(...check.calls);
+  const v = check.answer;
+  if (v !== null && v['should_hold'] === true) return { held: true };
+  return { line: v !== null && passOf(v) === true ? line : null };
+}
+
+// ---------------------------------------------------------------- the turns
+
+/** The next turn, the calls that chose it, the state to keep. */
+export interface OpenedLive {
+  readonly next: Next;
+  readonly usage: readonly Call[];
+  readonly state: State;
+}
+
+const turn = (kind: Next['kind'], line: string | null = null, image: string | null = null): Next => ({ kind, line, image });
+
+/** After the questions: the late stood-out where the night grew past one image (The Opening, "What stood out"), else the stance. */
+function afterQuestions(night: Night, state: State): Next {
+  const asked = night.turns.some((t) => t.kind === 'stoodOut');
+  if (!asked && state.oneImage && (state.images?.length ?? 0) > 1 && questions(night.turns).length > 0) return turn('stoodOut');
+  return turn('stance');
+}
+
+/** The opening's next turn for [night], run as the table says, from [given] (the phone's state) or a fresh one. */
+export async function openLive(ask: Asker, night: Night, given: State | undefined, ctx: OpeningContext): Promise<OpenedLive> {
+  const usage: Call[] = [];
+  let state = given ?? freshState(ctx.seed());
+  const last = night.turns.at(-1);
+  const english = night.lang === 'en';
+  const done = (next: Next): OpenedLive => ({ next, usage, state });
+
+  // The first call, after Looks right: the inventory, then what stood out
+  // unless the night holds one image (The Opening, "Where the night holds
+  // one image"; N17: an unknown inventory still asks it).
+  if (last === undefined) {
+    const inv = await inventory(ask, night, usage);
+    const oneImage = inv !== null && (inv.shape === 'fragment' || inv.images.length <= 1);
+    state = { ...state, images: inv?.images ?? null, shape: inv?.shape ?? null, oneImage };
+    if (!oneImage) return done(turn('stoodOut'));
+  }
+
+  // The questions: E judges the last answer and composes the next; two
+  // turns in a row without a new image or association end them, and so does
+  // E failing twice (composition_failed). A Swedish night asks none (Q18).
+  const questioning =
+    last === undefined || last.kind === 'question' || (last.kind === 'stoodOut' && !night.turns.some((t) => t.kind === 'question'));
+  if (questioning && state.stop === null) {
+    if (!english) return done(afterQuestions(night, state));
+    const composed = await question(ask, night, state, ctx, usage);
+    if (composed === null) {
+      state = { ...state, stop: 'composition_failed' };
+      return done(afterQuestions(night, state));
+    }
+    if (composed.judged !== null) {
+      const judged = [...state.judged, composed.judged];
+      const images = state.images === null ? null : unique([...state.images, ...composed.judged.newImages]);
+      state = { ...state, judged, images };
+      if (judged.length >= 2 && judged.slice(-2).every(dry)) {
+        state = { ...state, stop: 'no_yield' };
+        return done(afterQuestions(night, state));
+      }
+    }
+    state = { ...state, anchors: [...state.anchors, composed.anchor] };
+    return done(turn('question', composed.question));
+  }
+  if (last === undefined || last.kind === 'question' || last.kind === 'stoodOut') return done(afterQuestions(night, state));
+  if (last.kind === 'stance') {
+    state = { ...state, f: await judgeAnswers(ask, night.turns, usage) };
+    return done(turn('asking'));
+  }
+  if (last.kind === 'asking') {
+    const markers = await placeMarkers(ask, night, state, usage);
+    state = { ...state, markers };
+    const order = chainOrder(markers === 'failed' ? [] : markers, stoodOutSet(state.images ?? [], night.turns), returned(state.images ?? [], night.turns, state.anchors), state.seed);
+    const chosen = order[0] ?? (state.images?.length === 1 ? (state.images[0] as Image) : null);
+    state = { ...state, chosen };
+    // No image: no bridge (The Opening, "The bridge").
+    if (chosen === null) return done(turn('readings'));
+    if (!english) return done(turn('bridge', null, chosen.word));
+    const b = await bridge(ask, night, chosen, state, ctx, usage);
+    if ('held' in b) return done(turn('readings'));
+    return done(turn('bridge', b.line, chosen.word));
+  }
+  return done(turn('readings'));
+}
+
+/** A seed for a night: 32 bits, drawn once at its first call and kept in its state. */
+export const drawSeed = (): number => randomInt(2 ** 32);
diff --git a/server/src/opening.ts b/server/src/opening.ts
index 7b06f82..9820a24 100644
--- a/server/src/opening.ts
+++ b/server/src/opening.ts
@@ -9,6 +9,8 @@
 // anything of the phone (R4). Nothing here logs or keeps anything (R3).
 import type { Instruction } from './instructions.ts';
 import type { Call, Caller, Prompt } from './models.ts';
+import type { Lines, State } from './opening-live.ts';
+import { stateOf } from './opening-live.ts';
 import { type Ask, type Lang, READING_BODY_LIMIT } from './reading.ts';
 import { type Kind, type Next, NEXT_KINDS, type Turn, follows, shaped, turnsOf } from './turns.ts';
 
@@ -26,6 +28,8 @@ export interface OpeningRequest extends MirrorRequest {
   readonly turns: readonly Turn[];
   /** Empty while Life Context is off: nothing kept was sent. */
   readonly kept: readonly string[];
+  /** The opening's state as the last answer gave it (opening-live.ts; the plan's question 11); none at the first call. */
+  readonly state?: State;
 }
 
 type Parsed<T> = { readonly request: T } | { readonly refused: 400 | 413 };
@@ -58,12 +62,15 @@ export function parseMirror(body: string): Parsed<MirrorRequest> {
 
 /** One night's opening request, as sent; or the status that refuses it. */
 export function parseOpening(body: string): Parsed<OpeningRequest> {
-  const json = objectOf(body, ['lang', 'dreams', 'turns', 'kept']);
+  const json = objectOf(body, ['lang', 'dreams', 'turns', 'kept', 'state']);
   if (typeof json === 'number') return { refused: json };
   const turns = turnsOf(json['turns']);
   const { kept = [] } = json;
   if (turns === null || !strings(kept)) return { refused: 400 };
-  return { request: { lang: json['lang'] as Lang, dreams: json['dreams'] as string[], turns, kept } };
+  const request = { lang: json['lang'] as Lang, dreams: json['dreams'] as string[], turns, kept };
+  if (!('state' in json)) return { request };
+  const state = stateOf(json['state']);
+  return state === undefined ? { refused: 400 } : { request: { ...request, state } };
 }
 
 /** The prompt: the step's instructions first, in their order; the night last. */
@@ -155,6 +162,8 @@ export interface Mirrored {
   readonly dreams: readonly string[];
   readonly splits: readonly Split[];
   readonly usage: readonly Call[];
+  /** D's six lines, each null where its stand-in shows; only where D runs (the Cohort 0 server, live). */
+  readonly lines?: Lines;
 }
 
 /** Mirrors one night: the mirror step, through [ask]; an answer not of the night fails. */
@@ -174,6 +183,8 @@ export async function mirrorNight(instructions: readonly Instruction[], request:
 export interface Opened {
   readonly next: Next;
   readonly usage: readonly Call[];
+  /** What the next call needs, only where the opening is composed (opening-live.ts). */
+  readonly state?: State;
 }
 
 /** Asks one night's next turn: the opening step, through [ask]; out of order or unreadable fails. */
diff --git a/server/src/orchestrate.ts b/server/src/orchestrate.ts
index 164691a..99ebe0b 100644
--- a/server/src/orchestrate.ts
+++ b/server/src/orchestrate.ts
@@ -156,3 +156,10 @@ export function seeded<T>(items: readonly T[], seed: number): T[] {
   }
   return out;
 }
+
+/** [system] with each run-time fill (`{{name}}`, steps' own) put in from [fills]; one left unfilled is refused. */
+export function filledIn(system: string, fills: Readonly<Record<string, string>>): string {
+  const text = system.replace(/\{\{([a-z_]+)\}\}/g, (mark, name: string) => fills[name] ?? mark);
+  if (/\{\{[a-z_]+\}\}/.test(text)) throw new Error('fills');
+  return text;
+}
diff --git a/server/test/dist.test.ts b/server/test/dist.test.ts
index 4a01875..ef912fe 100644
--- a/server/test/dist.test.ts
+++ b/server/test/dist.test.ts
@@ -26,6 +26,7 @@ test('the compiled files, the marker and the instructions, nothing else', () =>
     'instructions.js',
     'jpeg.js',
     'models.js',
+    'opening-live.js',
     'opening.js',
     'orchestrate.js',
     'package.json',
diff --git a/server/test/handler.test.ts b/server/test/handler.test.ts
index 9936217..f4e2db1 100644
--- a/server/test/handler.test.ts
+++ b/server/test/handler.test.ts
@@ -352,35 +352,66 @@ const keys = async (name: string): Promise<string> =>
 const postAs = (door: ReturnType<typeof wire>, key: string, rawPath: string, body: unknown) =>
   door({ rawPath, headers: { authorization: `Bearer ${key}` }, body: JSON.stringify(body), requestContext: { http: { method: 'POST' } } });
 const PREFACE = 'PREFACE.';
+const COMPOSING = 'COMPOSING.';
+// D's file, as Draft 2 lays it out: each line's key, a dash, its job (placeholders).
+const D_FILE = [markOf('_preface-composing.md'), ...['W1', 'W3', 'W4', 'MP21', 'MP22', 'W17'].map((k) => ` ${k} \u2014 job ${k}.`), 'TASK D.'].join('\n');
 const instructionFiles = () => [
   { name: '_preface-data.md', text: PREFACE },
+  { name: '_preface-composing.md', text: COMPOSING },
   { name: 'A.md', text: `${markOf('_preface-data.md')}\n\nTASK A.` },
   { name: 'B.md', text: `${markOf('_preface-data.md')}\n\nTASK B.` },
+  { name: 'D.md', text: D_FILE },
+  { name: 'D-check.md', text: 'TASK D-check.' },
 ];
-const entry = (id: string) => ({
+const entry = (id: string, role = 'data', check: string | null = null) => ({
   id,
-  role: 'data',
+  role,
   system: `${id}.md`,
-  check_step: null,
+  check_step: check,
   setup_A: { model: 'claude-haiku-5-5', effort: 'low' },
   setup_B: { model: 'claude-opus-5-5', effort: 'low' },
   max_output_tokens: 300,
   cohort_0: true,
 });
-const draftTable = () => parseTable(JSON.stringify({ steps: [entry('A'), entry('B')] }));
-
-function anthropicFake(status = 200, text = '{"splits":[]}', tokens = { input_tokens: 100, output_tokens: 10 }) {
+const draftTable = () =>
+  parseTable(JSON.stringify({ steps: [entry('A'), entry('B'), entry('D', 'compose', 'D-check'), entry('D-check', 'check')] }));
+
+/** Which entry a request was sent to: its system prompt's TASK line. */
+const taskOf = (body: Record<string, unknown>): string =>
+  /TASK ([A-Z](-[a-z]+)?)\./.exec(JSON.stringify(body['system']))?.[1] ?? '';
+
+/** D's six lines and D-check passing them all (placeholders). */
+const D_ANSWERS = {
+  D: JSON.stringify(Object.fromEntries(['W1', 'W3', 'W4', 'MP21', 'MP22', 'W17'].map((k) => [k, `[line ${k}]`]))),
+  'D-check': JSON.stringify(Object.fromEntries(['W1', 'W3', 'W4', 'MP21', 'MP22', 'W17'].map((k) => [k, { pass: true, broken: [] }]))),
+};
+
+function anthropicFake(
+  status = 200,
+  text = '{"splits":[]}',
+  tokens = { input_tokens: 100, output_tokens: 10 },
+  byTask: Record<string, string> = D_ANSWERS,
+) {
   const sent: { headers: Record<string, string>; body: Record<string, unknown> }[] = [];
   const send: AnthropicSend = async (_url, init) => {
-    sent.push({ headers: init.headers, body: JSON.parse(init.body) as Record<string, unknown> });
+    const body = JSON.parse(init.body) as Record<string, unknown>;
+    sent.push({ headers: init.headers, body });
+    const answer = byTask[taskOf(body)] ?? text;
     return {
       status,
-      json: async () => ({ content: [{ type: 'text', text }], stop_reason: 'end_turn', usage: { ...tokens, inference_geo: 'us' } }),
+      json: async () => ({ content: [{ type: 'text', text: answer }], stop_reason: 'end_turn', usage: { ...tokens, inference_geo: 'us' } }),
     };
   };
   return { send, sent };
 }
 
+/** The one request sent to [task]. */
+const sentTo = (sent: { body: Record<string, unknown> }[], task: string) => {
+  const found = sent.filter((x) => taskOf(x.body) === task);
+  assert.equal(found.length, 1, task);
+  return found[0] as { headers?: Record<string, string>; body: Record<string, unknown> };
+};
+
 const COHORT0_ENV = { SOULDREAMS_DEPLOYMENT: 'cohort0' };
 const serverDoor = (env: Record<string, string>, models: 'stand-in' | 'anthropic', send: AnthropicSend, table = draftTable) =>
   wire(env, async () => {}, keys, undefined, instructionFiles, undefined, undefined, { A: 'mirror', B: 'correction' }, undefined, {
@@ -425,16 +456,20 @@ test('Cohort 0, Anthropic off: the stand-ins, nothing sent', async () => {
   assert.equal(COHORT0_MODELS, 'anthropic');
 });
 
-test('Cohort 0, Anthropic on: the mirror calls Opus, A composed', async () => {
+test('Cohort 0, Anthropic on: the mirror calls Opus, A composed; D and D-check beside it', async () => {
   const f = anthropicFake();
   const reply = await postAs(serverDoor(COHORT0_ENV, 'anthropic', f.send), COHORT0_KEY, '/mirror', { lang: 'en', dreams: ['a'] });
   assert.equal(reply.statusCode, 200);
-  assert.equal(f.sent.length, 1);
-  assert.equal(f.sent[0]?.headers['x-api-key'], ANTHROPIC);
-  assert.equal(f.sent[0]?.body['model'], 'claude-opus-5-5');
-  assert.deepEqual(f.sent[0]?.body['system'], [{ type: 'text', text: `${PREFACE}\n\nTASK A.` }]);
-  assert.deepEqual(f.sent[0]?.body['messages'], [{ role: 'user', content: JSON.stringify({ lang: 'en', dreams: ['a'] }) }]);
-  const [call] = JSON.parse(reply.body ?? '').usage;
+  assert.deepEqual(f.sent.map((x) => taskOf(x.body)).sort(), ['A', 'D', 'D-check']);
+  const a = sentTo(f.sent, 'A');
+  assert.equal(a.headers?.['x-api-key'], ANTHROPIC);
+  assert.equal(a.body['model'], 'claude-opus-5-5');
+  assert.deepEqual(a.body['system'], [{ type: 'text', text: `${PREFACE}\n\nTASK A.` }]);
+  assert.deepEqual(a.body['messages'], [{ role: 'user', content: JSON.stringify({ lang: 'en', dreams: ['a'] }) }]);
+  const answer = JSON.parse(reply.body ?? '');
+  assert.deepEqual(answer.lines, { W1: '[line W1]', W3: '[line W3]', W4: '[line W4]', MP21: '[line MP21]', MP22: '[line MP22]', W17: '[line W17]' });
+  assert.deepEqual(answer.usage.map((c: { step: string }) => c.step), ['mirror', 'D', 'D-check']);
+  const [call] = answer.usage;
   const usage = { input: 100, output: 10, cacheRead: 0, cacheWrite: 0 };
   assert.deepEqual(call, { step: 'mirror', model: 'claude-opus-5-5', ...usage, cost: costOf(anthropicPrices('us')['claude-opus-5-5'], usage) });
   assert.equal(Math.round(call.cost), 660);
@@ -446,7 +481,7 @@ test('Cohort 0, Anthropic on: the mirror calls Opus, A composed', async () => {
 // mirror fails). The log says the same number.
 test('Cohort 0, Anthropic on: a fractional cost goes out whole', async () => {
   const text = '{"splits":[{"recording":1,"starts":["then a second"]}]}';
-  const f = anthropicFake(200, text, { input_tokens: 736, output_tokens: 166 });
+  const f = anthropicFake(200, text, { input_tokens: 736, output_tokens: 166 }, {});
   const reply = await postAs(serverDoor(COHORT0_ENV, 'anthropic', f.send), COHORT0_KEY, '/mirror', { lang: 'en', dreams: ['one then a second'] });
   assert.equal(reply.statusCode, 200);
   const answer = JSON.parse(reply.body ?? '');
@@ -455,27 +490,32 @@ test('Cohort 0, Anthropic on: a fractional cost goes out whole', async () => {
   const [call] = answer.usage;
   assert.equal(Number.isInteger(call.cost), true, String(call.cost));
   assert.equal(call.cost, 6890);
-  assert.deepEqual(lines, ['instructionsStatus 0', 'modelUsage 0 6 736 166 0 0 6890', 'mirrorGiven 1']);
+  // D answers A's words, not six lines: no line, nothing checked, the mirror stands.
+  assert.deepEqual(answer.lines, { W1: null, W3: null, W4: null, MP21: null, MP22: null, W17: null });
+  assert.deepEqual(lines.filter((l) => !l.startsWith('modelUsage 9 ')), ['instructionsStatus 0', 'modelUsage 0 6 736 166 0 0 6890', 'mirrorGiven 1']);
 });
 
 test('Cohort 0, Anthropic on: the correction gets B composed, alone', async () => {
   const f = anthropicFake(200, '{"ops":[],"unapplied":""}');
   const reply = await postAs(serverDoor(COHORT0_ENV, 'anthropic', f.send), COHORT0_KEY, '/correction', { lang: 'en', dreams: ['a'], utterance: 'x' });
   assert.equal(reply.statusCode, 200);
+  assert.deepEqual(f.sent.map((x) => taskOf(x.body)), ['B']);
   assert.deepEqual(f.sent[0]?.body['system'], [{ type: 'text', text: `${PREFACE}\n\nTASK B.` }]);
 });
 
-test('Cohort 0, Anthropic on: an unwired step keeps its stand-in', async () => {
+test('Cohort 0, Anthropic on: a Swedish night gets no composed line, D never asked', async () => {
   const f = anthropicFake();
-  const door = serverDoor(COHORT0_ENV, 'anthropic', f.send);
-  assert.equal((await postAs(door, COHORT0_KEY, '/reading', { lang: 'en', dreams: ['a'] })).statusCode, 200);
-  assert.equal((await postAs(door, COHORT0_KEY, '/opening', { lang: 'en', dreams: ['a'], turns: [] })).statusCode, 200);
-  assert.deepEqual(f.sent, []);
+  const reply = await postAs(serverDoor(COHORT0_ENV, 'anthropic', f.send), COHORT0_KEY, '/mirror', { lang: 'sv', dreams: ['a'] });
+  assert.equal(reply.statusCode, 200);
+  assert.deepEqual(f.sent.map((x) => taskOf(x.body)), ['A']);
+  assert.deepEqual(JSON.parse(reply.body ?? '').lines, { W1: null, W3: null, W4: null, MP21: null, MP22: null, W17: null });
 });
 
 test('Cohort 0, Anthropic failing: 502, its code logged, no words', async () => {
   const f = anthropicFake(529);
   const reply = await postAs(serverDoor(COHORT0_ENV, 'anthropic', f.send), COHORT0_KEY, '/mirror', { lang: 'en', dreams: ['a'] });
   assert.equal(reply.statusCode, 502);
-  assert.deepEqual(lines, ['instructionsStatus 0', 'modelFailed 0 6 529', 'mirrorFailed']);
+  assert.ok(lines.includes('modelFailed 0 6 529'));
+  assert.equal(lines.at(-1), 'mirrorFailed');
+  assert.equal(lines.some((l) => l.startsWith('modelUsage')), false);
 });
diff --git a/server/test/opening-live.test.ts b/server/test/opening-live.test.ts
new file mode 100644
index 0000000..e5cf178
--- /dev/null
+++ b/server/test/opening-live.test.ts
@@ -0,0 +1,258 @@
+// The opening composed at run time (the plan's Tasks 8 and 9): D's lines
+// with the mirror, then each turn, each entry with its check, the brakes,
+// the state the phone carries. No model: every answer is recorded here,
+// placeholders only (R2).
+import assert from 'node:assert/strict';
+import { test } from 'node:test';
+import { ModelFailure } from '../src/models.ts';
+import {
+  chainOrder,
+  composeLines,
+  depthScore,
+  freshState,
+  jobOf,
+  type Image,
+  LINE_KEYS,
+  type Night,
+  NO_LINES,
+  openLive,
+  returned,
+  type State,
+  stateOf,
+  stoodOutSet,
+} from '../src/opening-live.ts';
+import type { Turn } from '../src/turns.ts';
+import { scripted } from './orchestrate.test.ts';
+
+const marks = { 'TECH·3 English': 'means, symbol of', 'W1 Must': 'rule one' };
+const dFile = ['P', ...LINE_KEYS.map((k) => ` ${k} — job of ${k}. ⟨x⟩`)].join('\n');
+const pass = { pass: true, broken: [] };
+const fail = { pass: false, broken: ['r'] };
+const six = (over: Record<string, string> = {}) => JSON.stringify({ ...Object.fromEntries(LINE_KEYS.map((k) => [k, `[${k}]`])), ...over });
+const verdicts = (failing: string[] = []) =>
+  JSON.stringify(Object.fromEntries(LINE_KEYS.map((k) => [k, failing.includes(k) ? fail : pass])));
+
+test("a line's job, as D's own file states it", () => {
+  assert.equal(jobOf(dFile, 'MP21'), 'job of MP21.');
+  assert.throws(() => jobOf('nothing', 'W1'), /no-job/);
+});
+
+test('the six lines: each one D-check passes; the one it fails is null', async () => {
+  const { ask, asked } = scripted({ D: [six()], 'D-check': [verdicts(['W3'])] });
+  const { lines, usage } = await composeLines(ask, 'en', { marks, dFile });
+  assert.equal(lines.W1, '[W1]');
+  assert.equal(lines.W3, null);
+  assert.equal(usage.length, 2);
+  const sent = JSON.parse(asked[1]?.words ?? '{}');
+  assert.deepEqual(sent.W1, { line: '[W1]', job: 'job of W1.', rules: ['rule one', '', '', ''] });
+  assert.equal(sent.W1_tonight, '[W1]');
+});
+
+test('a line holding a list word is never shown, nor sent to the check', async () => {
+  const { ask, asked } = scripted({ D: [six({ W4: 'What it means?' })], 'D-check': [verdicts()] });
+  const { lines } = await composeLines(ask, 'en', { marks, dFile });
+  assert.equal(lines.W4, null);
+  assert.equal('W4' in JSON.parse(asked[1]?.words ?? '{}'), false);
+});
+
+test("D unreadable, failing, or its check unreadable: every line its stand-in; a Swedish night asks nothing", async () => {
+  const cases: Record<string, (string | Error)[]>[] = [{ D: ['{"W1":"x"}'] }, { D: [new ModelFailure(529)] }, { D: [six()], 'D-check': ['no'] }];
+  for (const answers of cases) {
+    assert.deepEqual((await composeLines(scripted(answers).ask, 'en', { marks, dFile })).lines, NO_LINES);
+  }
+  const { ask, asked } = scripted({});
+  assert.deepEqual((await composeLines(ask, 'sv', { marks, dFile })).lines, NO_LINES);
+  assert.equal(asked.length, 0);
+});
+
+test('the state: as given back, or refused whole', () => {
+  const s: State = { ...freshState(7), images: [{ word: 'door', dream: 1 }], shape: 'full', anchors: ['door'], markers: 'failed', f: 'unjudged' };
+  assert.deepEqual(stateOf(JSON.parse(JSON.stringify(s))), s);
+  for (const bad of [{ ...s, extra: 1 }, { ...s, seed: -1 }, { ...s, shape: 'x' }, { ...s, images: [{ word: '', dream: 1 }] }, { ...s, stop: 'x' }]) {
+    assert.equal(stateOf(bad), undefined);
+  }
+});
+
+const night = (turns: Turn[] = [], dreams = ['a door in the field. the bell rang']): Night => ({ lang: 'en', dreams, turns });
+const ctx = { marks, rulesOf: (id: string) => `[rules ${id}]`, seed: () => 7 };
+const inv = (images: Image[], shape = 'full') => JSON.stringify({ images, shape });
+const none = JSON.stringify({ missing: [] });
+const t = (kind: Turn['kind'], answer: string, line: string | null = null, image: string | null = null): Turn => ({ kind, line, image, answer });
+const q = (anchor: string, question: string, previous: unknown = null) =>
+  JSON.stringify({ previous, next: { kind: 'frame', anchor, question } });
+const judged = (over: Record<string, unknown> = {}) => ({
+  new_images: [],
+  new_association: false,
+  association_image: null,
+  asked_about_dream: null,
+  thanked: false,
+  asked_what_app_is: false,
+  ...over,
+});
+
+test('the first call: the inventory, C-check adding only what the account names, then what stood out', async () => {
+  const missing = JSON.stringify({ missing: [{ word: 'the bell', dream: 1 }, { word: 'a cat', dream: 1 }] });
+  const { ask } = scripted({ C: [inv([{ word: 'a door', dream: 1 }])], 'C-check': [missing] });
+  const opened = await openLive(ask, night(), undefined, ctx);
+  assert.deepEqual(opened.next, { kind: 'stoodOut', line: null, image: null });
+  assert.deepEqual(opened.state.images, [{ word: 'a door', dream: 1 }, { word: 'the bell', dream: 1 }]);
+  assert.equal(opened.state.seed, 7);
+  assert.equal(opened.usage.length, 2);
+});
+
+test('an image C names that the account does not: C again once; twice: inventory unknown, what stood out still asked', async () => {
+  const { ask } = scripted({ C: [inv([{ word: 'a cat', dream: 1 }]), 'no'] });
+  const opened = await openLive(ask, night(), undefined, ctx);
+  assert.equal(opened.state.images, null);
+  assert.equal(opened.next.kind, 'stoodOut');
+});
+
+test('a night of one image: no stood-out after the mirror, the first question at once', async () => {
+  const { ask } = scripted({
+    C: [inv([{ word: 'a door', dream: 1 }], 'fragment')],
+    'C-check': [none],
+    E: [q('a door', 'Where was it?')],
+    'E-check': [JSON.stringify(pass)],
+  });
+  const opened = await openLive(ask, night(), undefined, ctx);
+  assert.deepEqual(opened.next, { kind: 'question', line: 'Where was it?', image: null });
+  assert.equal(opened.state.oneImage, true);
+  assert.deepEqual(opened.state.anchors, ['a door']);
+});
+
+const asked = (over: Partial<State> = {}): State => ({
+  ...freshState(7),
+  images: [{ word: 'a door', dream: 1 }, { word: 'the bell', dream: 1 }],
+  shape: 'full',
+  ...over,
+});
+
+test('a question: E-check fails the first, the second stands; a list word or two question marks never asked', async () => {
+  const { ask } = scripted({
+    E: [q('a door', 'What it means?'), q('a door', 'What colour was it?')],
+    'E-check': [JSON.stringify(pass)],
+  });
+  const opened = await openLive(ask, night([t('stoodOut', 'the door')]), asked(), ctx);
+  assert.equal(opened.next.line, 'What colour was it?');
+  const two = scripted({ E: [q('a door', 'Where? When?'), q('a door', 'Where was it?')], 'E-check': [JSON.stringify(fail), JSON.stringify(pass)] });
+  assert.equal((await openLive(two.ask, night([t('stoodOut', 'x')]), asked(), ctx)).next.kind, 'stance');
+});
+
+test('an answer bringing a new image: judged, kept, the next question asked', async () => {
+  const prev = judged({ new_images: [{ word: 'a ladder', dream: 1 }] });
+  const { ask } = scripted({ E: [q('a ladder', 'Where did it lead?', prev)], 'E-check': [JSON.stringify(pass)] });
+  const turns = [t('stoodOut', 'the door'), t('question', 'there was a ladder too', 'What was there?')];
+  const opened = await openLive(ask, night(turns), asked({ anchors: ['a door'] }), ctx);
+  assert.equal(opened.next.kind, 'question');
+  assert.deepEqual(opened.state.images?.at(-1), { word: 'a ladder', dream: 1 });
+  assert.equal(opened.state.judged.length, 1);
+});
+
+test('two answers in a row with no new image and no association: the questions stop (no_yield), then the stance', async () => {
+  const { ask } = scripted({ E: [q('a door', 'Anything else?', judged())] });
+  const turns = [t('stoodOut', 'x'), t('question', 'no', 'Q1?'), t('question', 'no', 'Q2?')];
+  const state = asked({ anchors: ['a door', 'a door'], judged: [{ newImages: [], association: false, associationImage: null, asked: null, thanked: false }] });
+  const opened = await openLive(ask, night(turns), state, ctx);
+  assert.deepEqual(opened.next, { kind: 'stance', line: null, image: null });
+  assert.equal(opened.state.stop, 'no_yield');
+});
+
+test('E failing twice: composition_failed, then the stance (N20)', async () => {
+  const { ask } = scripted({ E: ['no', new ModelFailure(500)] });
+  const opened = await openLive(ask, night([t('stoodOut', 'x')]), asked(), ctx);
+  assert.equal(opened.state.stop, 'composition_failed');
+  assert.equal(opened.next.kind, 'stance');
+});
+
+test('a night that grew past one image: what stood out asked once the questions end', async () => {
+  const { ask } = scripted({ E: [q('a door', 'More?', judged())] });
+  const state = asked({ oneImage: true, anchors: ['a door', 'a door'], judged: [{ newImages: [], association: false, associationImage: null, asked: null, thanked: false }] });
+  const opened = await openLive(ask, night([t('question', 'no', 'Q1?'), t('question', 'no', 'Q2?')]), state, ctx);
+  assert.equal(opened.next.kind, 'stoodOut');
+});
+
+test('after the stance: F judges, then the asking; F failing is unjudged', async () => {
+  const f = JSON.stringify({ answers: [{ kind: 'stance', asked_about_dream: 'why the bell?', thanked: true, asked_what_app_is: false }] });
+  const turns = [t('stoodOut', 'x'), t('stance', 'why the bell? thanks')];
+  const { ask } = scripted({ F: [f] });
+  const opened = await openLive(ask, night(turns), asked({ stop: 'no_yield' }), ctx);
+  assert.equal(opened.next.kind, 'asking');
+  assert.deepEqual(opened.state.f, { asked: ['why the bell?'], thanked: true });
+  assert.equal((await openLive(scripted({ F: ['x'] }).ask, night(turns), asked({ stop: 'no_yield' }), ctx)).state.f, 'unjudged');
+});
+
+const g = JSON.stringify({
+  dreams: [{ dream: 1, images: [{ word: 'a door', markers: [{ marker: 'a', evidence: 'a door in the field' }, { marker: 'b', evidence: 'not said' }] }] }],
+});
+const atAsking = [t('stoodOut', 'a door, mostly'), t('stance', 'x'), t('asking', 'y')];
+
+test('after the asking: the markers (G-check dropping what fails), the chain, the bridge', async () => {
+  const { ask, asked: sent } = scripted({
+    G: [g],
+    'G-check': [JSON.stringify({ fail: [] })],
+    I: [JSON.stringify({ W5: 'What does a door touch?' })],
+    'I-check': [JSON.stringify({ should_hold: false, pass: true, broken: [] })],
+  });
+  const opened = await openLive(ask, night(atAsking), asked({ stop: 'no_yield', f: 'unjudged' }), ctx);
+  assert.deepEqual(opened.state.markers, [{ dream: 1, word: 'a door', marker: 'a', evidence: 'a door in the field' }]);
+  assert.deepEqual(opened.state.chosen, { word: 'a door', dream: 1 });
+  assert.deepEqual(opened.next, { kind: 'bridge', line: 'What does a door touch?', image: 'a door' });
+  assert.equal(JSON.parse(sent.find((a) => a.id === 'I-check')?.words ?? '{}').rules, '[rules I]');
+});
+
+test('the bridge held back by I or by its check: straight to the readings; a failing line: its stand-in with the word', async () => {
+  const run = async (more: Record<string, string[]>) =>
+    (await openLive(scripted({ G: [g], 'G-check': [JSON.stringify({ fail: [] })], ...more }).ask, night(atAsking), asked({ stop: 'no_yield' }), ctx)).next;
+  assert.equal((await run({ I: [JSON.stringify({ held_back: true })] })).kind, 'readings');
+  assert.equal(
+    (await run({ I: [JSON.stringify({ W5: 'What does a door touch?' })], 'I-check': [JSON.stringify({ should_hold: true, pass: false, broken: [] })] })).kind,
+    'readings',
+  );
+  assert.deepEqual(await run({ I: [JSON.stringify({ W5: 'What does it touch?' })] }), { kind: 'bridge', line: null, image: 'a door' });
+});
+
+test('G failing twice: no markers; the chain still stands on what was pointed at', async () => {
+  const { ask } = scripted({ G: ['x', 'y'], I: [JSON.stringify({ held_back: true })] });
+  const opened = await openLive(ask, night(atAsking), asked({ stop: 'no_yield' }), ctx);
+  assert.equal(opened.state.markers, 'failed');
+  assert.deepEqual(opened.state.chosen, { word: 'a door', dream: 1 });
+});
+
+test('a night with no image: no bridge', async () => {
+  const { ask } = scripted({ G: [JSON.stringify({ dreams: [] })] });
+  const opened = await openLive(ask, night([t('stance', 'x'), t('asking', 'y')]), asked({ images: [], stop: 'no_yield' }), ctx);
+  assert.equal(opened.next.kind, 'readings');
+});
+
+test('a Swedish night: no question, the bridge as its stand-in with the word', async () => {
+  const { ask, asked: sent } = scripted({ G: [g], 'G-check': [JSON.stringify({ fail: [] })] });
+  const sv = { ...night(atAsking), lang: 'sv' as const };
+  assert.deepEqual((await openLive(ask, sv, asked({ stop: null }), ctx)).next, { kind: 'bridge', line: null, image: 'a door' });
+  assert.equal(sent.some((a) => a.id === 'E' || a.id === 'I'), false);
+  assert.equal((await openLive(scripted({}).ask, { ...night([t('stoodOut', 'x')]), lang: 'sv' }, asked(), ctx)).next.kind, 'stance');
+});
+
+test('the chain: pointed narrows, then came back, then the seed; the rest follow as the spill', () => {
+  const door = { word: 'a door', dream: 1 };
+  const bell = { word: 'the bell', dream: 1 };
+  const boat = { word: 'a boat', dream: 2 };
+  const m = (i: Image) => ({ ...i, marker: 'a' as const, evidence: 'x' });
+  assert.deepEqual(chainOrder([m(door), m(bell)], [bell], [], 1)[0], bell);
+  assert.deepEqual(chainOrder([m(door), m(bell), m(boat)], [], [boat], 1)[0], boat);
+  assert.deepEqual(chainOrder([m(door), m(bell)], [door, bell], [bell], 1)[0], bell);
+  const tie = chainOrder([m(door), m(bell), m(boat)], [], [], 5);
+  assert.deepEqual(tie, chainOrder([m(door), m(bell), m(boat)], [], [], 5));
+  assert.equal(tie.length, 3);
+});
+
+test('stood out and came back, read from the answers; the score from the markers and the asking', () => {
+  const images = [{ word: 'a door', dream: 1 }, { word: 'the bell', dream: 1 }];
+  const turns = [t('stoodOut', 'A door, yes'), t('question', 'then the bell rang', 'What was it like?'), t('asking', 'nothing')];
+  assert.deepEqual(stoodOutSet(images, turns), [images[0]]);
+  assert.deepEqual(returned(images, turns, ['a door']), [images[1]]);
+  assert.deepEqual(returned(images, turns, ['the bell']), []);
+  const state = asked({ markers: [{ dream: 1, word: 'a door', marker: 'a', evidence: 'x' }, { dream: 1, word: 'a door', marker: 'b', evidence: 'y' }] });
+  assert.equal(depthScore(turns, state), 3);
+  assert.equal(depthScore(turns.slice(0, 2), state), 2);
+  assert.equal(depthScore([], { ...state, markers: 'failed' }), 1);
+});
```

### Block: Task 10 · the reflection

```diff
diff --git a/server/src/handler.ts b/server/src/handler.ts
index cdedb03..0005279 100644
--- a/server/src/handler.ts
+++ b/server/src/handler.ts
@@ -56,7 +56,9 @@ import { type Asker, filledIn } from './orchestrate.ts';
 import { follows } from './turns.ts';
 import { type BflSend, type Clock, fetchSend, paint, paintNight, realClock } from './painting.ts';
 import { type Ask, readNight } from './reading.ts';
-import { reflectNight, standInReflectionCaller } from './reflection.ts';
+import { reflectNight, type Reflected, type ReflectionRequest, standInReflectionCaller } from './reflection.ts';
+import { reflectLive } from './reflection-live.ts';
+import { randomInt } from 'node:crypto';
 import { safeLog } from './safe-log.ts';
 import { requestTemporaryKey } from './soniox.ts';
 import { LETTERS, checkLetters, instructionsFor } from './steps.ts';
@@ -124,6 +126,7 @@ export function wire(
     of: (step: Step) => readonly Instruction[];
     mirror: (request: Parameters<typeof mirrorNight>[1]) => Promise<Mirrored>;
     open: (request: OpeningRequest) => Promise<Opened>;
+    reflect: (request: ReflectionRequest) => Promise<Reflected>;
   } => {
     const claude = anthropicCaller(cohort0.send, () => read(ANTHROPIC_KEY_PARAMETER), GEO);
     const liveCallers = { ...callers, ...Object.fromEntries(CLAUDE_NAMES.map((name) => [name, claude])) };
@@ -175,6 +178,8 @@ export function wire(
         if (!follows(request.turns, opened.next)) throw new Error('opening-unreadable');
         return opened;
       },
+      // The close's reflection, composed (Task 10); its readings in a fresh seeded order per call.
+      reflect: (request) => reflectLive(asker, request, { lenses: cohort0.inserts().lenses, rulesOf: system }, randomInt(2 ** 32)),
     };
   };
   const standIns = {
@@ -182,8 +187,9 @@ export function wire(
     of: lettered,
     mirror: (request: Parameters<typeof mirrorNight>[1]) => mirrorNight(lettered('mirror'), request, ask),
     open: (request: OpeningRequest) => openNight(lettered('opening'), request, ask),
+    reflect: (request: ReflectionRequest) => reflectNight(lettered('reflection'), request, ask),
   };
-  const { asking, of, mirror, open } = anthropic ? live() : standIns;
+  const { asking, of, mirror, open, reflect } = anthropic ? live() : standIns;
   return makeDoor({
     readParameter: read,
     betaKeyParameter: BETA_KEY_OF[deployment],
@@ -193,7 +199,7 @@ export function wire(
     paintNight: (bflKey) => paintNight(asking, (scene) => paint(send, bflKey, clock, scene)),
     mirrorNight: mirror,
     openNight: open,
-    reflectNight: (request) => reflectNight(of('reflection'), request, asking),
+    reflectNight: reflect,
     correctNight: (request) => correctNight(of('correction'), request, asking),
     now: () => new Date(),
   });
diff --git a/server/src/reflection-live.ts b/server/src/reflection-live.ts
new file mode 100644
index 0000000..81e954e
--- /dev/null
+++ b/server/src/reflection-live.ts
@@ -0,0 +1,128 @@
+// The close's reflection composed at run time (the plan's Task 10; The
+// Close Draft 5, "The reflection"): U-read on a read night, U-unread on one
+// not yet read, then U-check on the paragraph with each quotation and the
+// source the server found for it. A quotation is the dreamer's or the
+// night's words letter for letter: the server finds each in what the phone
+// sent and hands the phone its site; a quotation it cannot find, a sixth
+// quotation, more than 120 words, a paragraph not ending on a full stop, or
+// a first quotation that is not from what the dreamer wrote, is refused, and
+// so is the paragraph. "Nothing connected" is the empty case (W22). The
+// table's own fallback, the closed-set stand-in, needs the register's
+// phrases, which are not filed (the plan's question 20): until then a
+// reflection that fails fails its hand-over, and the phone shows nothing.
+// Nothing is logged but codes and numbers (R3).
+import type { Lens } from './instructions.ts';
+import type { Call } from './models.ts';
+import { type Asker, filled, isRecord, keysOf, once, passOf, wordCount } from './orchestrate.ts';
+import { type Reflected, type ReflectionRequest, type Site, type SourceList, shuffled } from './reflection.ts';
+
+/** Where U says a quotation comes from, and the list of the request it is found in. */
+const READ_FROM: Readonly<Record<string, SourceList>> = Object.freeze({
+  response: 'writes',
+  dream: 'dreams',
+  late_telling: 'dreams',
+  reading: 'readings',
+  arc: 'readings',
+});
+const UNREAD_FROM: Readonly<Record<string, SourceList>> = Object.freeze({ written_before_read: 'writes', dream: 'dreams' });
+const FIRST = { read: 'response', unread: 'written_before_read' };
+
+/** At most this many quotations and words in a reflection (U's file; The Close). */
+export const MOST_QUOTES = 5;
+export const MOST_WORDS = 120;
+
+/** What the reflection needs besides the asker: the lenses' labels, U's built prompt (U-check's rules). */
+export interface ReflectionContext {
+  readonly lenses: readonly Lens[];
+  readonly rulesOf: (id: string) => string;
+}
+
+const overlaps = (a: Site, b: Site): boolean =>
+  a.source.list === b.source.list && a.source.index === b.source.index && a.start < b.end && b.start < a.end;
+
+/** The reflection for one hand-over, or null (nothing connected); a failed one throws ('reflection-unreadable'). */
+export async function reflectLive(
+  ask: Asker,
+  request: ReflectionRequest,
+  ctx: ReflectionContext,
+  seed: number,
+): Promise<Reflected> {
+  const label = (lens: number): string => ctx.lenses[lens]?.label ?? '';
+  const id = request.read ? 'U-read' : 'U-unread';
+  const from = request.read ? READ_FROM : UNREAD_FROM;
+  const texts: Readonly<Record<SourceList, readonly (string | null)[]>> = {
+    dreams: request.dreams,
+    writes: request.writes,
+    readings: request.read ? request.readings.map((r) => (r.kind === 'decline' ? null : r.text)) : [],
+  };
+  const writes = request.writes.map((text, i) => ({ text, start: i === request.from }));
+  const quoted = request.quoted;
+  const words = request.read
+    ? {
+        account: request.dreams.map((text, i) => ({ dream: i + 1, text })),
+        readings: shuffled(
+          request.readings.filter((r) => r.kind === 'reading').map((r) => ({ label: label(r.lens), text: r.text })),
+          seed,
+        ),
+        marked: [],
+        arc: request.readings.filter((r) => r.kind === 'arc').map((r) => ({ label: label(r.lens), text: r.text }))[0] ?? null,
+        series_question: request.series === null ? null : { label: label(request.series.lens), text: request.series.text },
+        writes,
+        quoted,
+      }
+    : { account: request.dreams.map((text, i) => ({ dream: i + 1, text })), writes, quoted };
+
+  // A quotation's site: the first place its words stand, letter for letter,
+  // in the list U names (a reading by its tradition's label), not quoted before.
+  const siteOf = (q: Record<string, unknown>): Site | null => {
+    const list = typeof q['from'] === 'string' ? from[q['from']] : undefined;
+    const text = q['text'];
+    if (list === undefined || !filled(text)) return null;
+    const candidates = texts[list]
+      .map((t, index) => ({ t, index }))
+      .filter(({ t, index }) => {
+        if (t === null) return false;
+        if (list !== 'readings') return true;
+        const r = request.read ? request.readings[index] : undefined;
+        const kind = q['from'] === 'arc' ? 'arc' : 'reading';
+        return r !== undefined && r.kind === kind && label(r.lens) === q['label'];
+      });
+    for (const { t, index } of candidates) {
+      const start = (t as string).indexOf(text);
+      if (start === -1) continue;
+      const site = { source: { list, index }, start, end: start + text.length };
+      if (!quoted.some((s) => overlaps(s, site))) return site;
+    }
+    return null;
+  };
+
+  type Made = { text: string; quotes: Site[]; quotations: { text: string; from: string }[] } | 'none';
+  const parse = (a: Record<string, unknown>): Made | null => {
+  if (typeof a['thanked'] !== 'boolean' || typeof a['asked_what_app_is'] !== 'boolean') return null;
+    if (a['nothing_connected'] === true && keysOf(a) === 'asked_what_app_is,nothing_connected,thanked') return 'none';
+    if (keysOf(a) !== 'asked_what_app_is,quotes,reflection,thanked') return null;
+    const text = a['reflection'];
+    const list = a['quotes'];
+    if (!filled(text) || !Array.isArray(list) || list.length === 0 || list.length > MOST_QUOTES) return null;
+    if (wordCount(text) > MOST_WORDS || !text.trim().endsWith('.') || text.includes('?')) return null;
+    if (!list.every(isRecord) || list[0]?.['from'] !== FIRST[request.read ? 'read' : 'unread']) return null;
+    const sites: Site[] = [];
+    for (const q of list) {
+      const site = siteOf(q);
+      if (site === null || !text.includes(q['text'] as string) || sites.some((s) => overlaps(s, site))) return null;
+      sites.push(site);
+    }
+    return { text, quotes: sites, quotations: list.map((q) => ({ text: q['text'] as string, from: q['from'] as string })) };
+  };
+  const usage: Call[] = [];
+  const u = await once(ask, id, JSON.stringify(words));
+  usage.push(...u.calls);
+  const made = u.answer === null ? null : parse(u.answer);
+  if (made === null) throw new Error('reflection-unreadable');
+  if (made === 'none') return { reflection: null, usage };
+  const quotations = made.quotations.map((q) => ({ text: q.text, source: q.from }));
+  const check = await once(ask, 'U-check', JSON.stringify({ paragraph: made.text, quotations, rules: ctx.rulesOf(id) }));
+  usage.push(...check.calls);
+  if (check.answer === null || passOf(check.answer) !== true) throw new Error('reflection-unreadable');
+  return { reflection: { text: made.text, quotes: made.quotes }, usage };
+}
diff --git a/server/test/dist.test.ts b/server/test/dist.test.ts
index ef912fe..9d7e1f5 100644
--- a/server/test/dist.test.ts
+++ b/server/test/dist.test.ts
@@ -34,6 +34,7 @@ test('the compiled files, the marker and the instructions, nothing else', () =>
     'parameter-names.js',
     'parameters.js',
     'reading.js',
+    'reflection-live.js',
     'reflection.js',
     'safe-log.js',
     'soniox.js',
diff --git a/server/test/reflection-live.test.ts b/server/test/reflection-live.test.ts
new file mode 100644
index 0000000..0d2c111
--- /dev/null
+++ b/server/test/reflection-live.test.ts
@@ -0,0 +1,79 @@
+// The close's reflection composed at run time (the plan's Task 10): U, its
+// quotations found letter for letter in what the phone sent, then U-check.
+// No model: every answer is recorded here, placeholders only (R2).
+import assert from 'node:assert/strict';
+import { test } from 'node:test';
+import type { Lens } from '../src/instructions.ts';
+import { reflectLive } from '../src/reflection-live.ts';
+import type { ReflectionRequest } from '../src/reflection.ts';
+import { scripted } from './orchestrate.test.ts';
+
+const lenses: Lens[] = Array.from({ length: 12 }, (_, i) => ({ label: `L${i}`, file: 'x.md', night: false }));
+const ctx = { lenses, rulesOf: (id: string) => `[rules ${id}]` };
+const read: ReflectionRequest = {
+  lang: 'en',
+  read: true,
+  dreams: ['a door in the field'],
+  readings: [
+    { lens: 2, text: 'the door stands open', kind: 'reading' },
+    { lens: 4, text: 'a decline here', kind: 'decline' },
+  ],
+  marks: [],
+  series: null,
+  writes: ['I keep walking'],
+  from: 0,
+  quoted: [],
+  given: 0,
+};
+const unread: ReflectionRequest = { lang: 'en', read: false, dreams: ['a door in the field'], writes: ['I keep walking'], from: 0, quoted: [], given: 0 };
+const pass = JSON.stringify({ pass: true, broken: [] });
+const answer = (quotes: unknown[], reflection = 'You wrote "I keep walking." In the dream: "a door in the field".') =>
+  JSON.stringify({ reflection, quotes, thanked: false, asked_what_app_is: false });
+const response = { text: 'I keep walking', from: 'response' };
+
+test('a reflection: its quotations sited where their words stand, checked, every call counted', async () => {
+  const { ask, asked } = scripted({ 'U-read': [answer([response, { text: 'a door in the field', from: 'dream' }])], 'U-check': [pass] });
+  const r = await reflectLive(ask, read, ctx, 1);
+  assert.deepEqual(r.reflection?.quotes, [
+    { source: { list: 'writes', index: 0 }, start: 0, end: 14 },
+    { source: { list: 'dreams', index: 0 }, start: 0, end: 19 },
+  ]);
+  assert.equal(r.usage.length, 2);
+  const sent = JSON.parse(asked[0]?.words ?? '{}');
+  assert.deepEqual(sent.readings, [{ label: 'L2', text: 'the door stands open' }]);
+  assert.equal(JSON.stringify(sent).includes('a decline here'), false);
+  assert.equal(JSON.parse(asked[1]?.words ?? '{}').rules, '[rules U-read]');
+});
+
+test("a reading quoted by its tradition's label", async () => {
+  const q = { text: 'stands open', from: 'reading', label: 'L2' };
+  const { ask } = scripted({ 'U-read': [answer([response, q], 'You wrote "I keep walking." Under L2: "stands open".')], 'U-check': [pass] });
+  assert.deepEqual((await reflectLive(ask, read, ctx, 1)).reflection?.quotes[1], { source: { list: 'readings', index: 0 }, start: 9, end: 20 });
+});
+
+test('nothing connected: the empty case, nothing checked', async () => {
+  const { ask, asked } = scripted({ 'U-unread': [JSON.stringify({ nothing_connected: true, thanked: false, asked_what_app_is: false })] });
+  assert.equal((await reflectLive(ask, unread, ctx, 1)).reflection, null);
+  assert.equal(asked.length, 1);
+});
+
+test('refused whole: a quotation not found, from a decline, first not the dreamer’s, too long, a question, its check failing', async () => {
+  const cases: [ReflectionRequest, string, string[]][] = [
+    [read, answer([response, { text: 'a cat', from: 'dream' }]), []],
+    [read, answer([response, { text: 'a decline here', from: 'reading', label: 'L4' }], 'You wrote "I keep walking." "a decline here".'), []],
+    [read, answer([{ text: 'a door in the field', from: 'dream' }, response]), []],
+    [read, answer([response], `"I keep walking" ${'word '.repeat(120)}.`), []],
+    [read, answer([response], 'You wrote "I keep walking"?'), []],
+    [unread, answer([{ text: 'I keep walking', from: 'written_before_read' }], 'You wrote "I keep walking".'), [JSON.stringify({ pass: false, broken: ['r'] })]],
+  ];
+  for (const [request, u, check] of cases) {
+    const { ask } = scripted({ [request.read ? 'U-read' : 'U-unread']: [u], 'U-check': check });
+    await assert.rejects(reflectLive(ask, request, ctx, 1), /reflection-unreadable/, u);
+  }
+});
+
+test('a site already quoted in this budget is never quoted again', async () => {
+  const again = { ...read, quoted: [{ source: { list: 'writes' as const, index: 0 }, start: 0, end: 6 }] };
+  const { ask } = scripted({ 'U-read': [answer([response])] });
+  await assert.rejects(reflectLive(ask, again, ctx, 1), /reflection-unreadable/);
+});
```

### Block: Task 11 · the readings' chain

```diff
diff --git a/server/src/handler.ts b/server/src/handler.ts
index 0005279..8bb0ef9 100644
--- a/server/src/handler.ts
+++ b/server/src/handler.ts
@@ -31,7 +31,9 @@ import {
   type Inserts,
   readInserts,
   readInstructions,
+  readLens,
 } from './instructions.ts';
+import { readLive } from './reading-live.ts';
 import { anthropicCaller, type AnthropicSend, anthropicPrices, fetchSend as anthropicFetch, GEO } from './anthropic.ts';
 import { readParameter } from './parameters.ts';
 import { ANTHROPIC_KEY_PARAMETER, BETA_KEY_OF, deploymentOf } from './parameter-names.ts';
@@ -55,7 +57,7 @@ import { composeLines, drawSeed, openLive } from './opening-live.ts';
 import { type Asker, filledIn } from './orchestrate.ts';
 import { follows } from './turns.ts';
 import { type BflSend, type Clock, fetchSend, paint, paintNight, realClock } from './painting.ts';
-import { type Ask, readNight } from './reading.ts';
+import { type Ask, type Read, type ReadingRequest, readNight } from './reading.ts';
 import { reflectNight, type Reflected, type ReflectionRequest, standInReflectionCaller } from './reflection.ts';
 import { reflectLive } from './reflection-live.ts';
 import { randomInt } from 'node:crypto';
@@ -70,6 +72,8 @@ export interface Cohort0Wiring {
   readonly send: AnthropicSend;
   readonly table: () => readonly TableStep[];
   readonly inserts: () => Inserts;
+  /** A lens file's text, by its name in the lens folder. */
+  readonly lens: (file: string) => string;
 }
 
 /** The door, wired: [env] names the feedback bucket, [put] sends to it. */
@@ -95,6 +99,7 @@ export function wire(
     send: anthropicFetch,
     table: () => readTable(INSTRUCTIONS),
     inserts: () => readInserts(INSTRUCTIONS),
+    lens: (file) => readLens(INSTRUCTIONS, file),
   },
 ) {
   checkLetters(letters);
@@ -127,6 +132,7 @@ export function wire(
     mirror: (request: Parameters<typeof mirrorNight>[1]) => Promise<Mirrored>;
     open: (request: OpeningRequest) => Promise<Opened>;
     reflect: (request: ReflectionRequest) => Promise<Reflected>;
+    read: (request: ReadingRequest) => Promise<Read>;
   } => {
     const claude = anthropicCaller(cohort0.send, () => read(ANTHROPIC_KEY_PARAMETER), GEO);
     const liveCallers = { ...callers, ...Object.fromEntries(CLAUDE_NAMES.map((name) => [name, claude])) };
@@ -180,6 +186,8 @@ export function wire(
       },
       // The close's reflection, composed (Task 10); its readings in a fresh seeded order per call.
       reflect: (request) => reflectLive(asker, request, { lenses: cohort0.inserts().lenses, rulesOf: system }, randomInt(2 ** 32)),
+      // The readings' chain, composed (Task 11).
+      read: (request) => readLive(asker, request, { inserts: cohort0.inserts(), lensText: cohort0.lens, rulesOf: system, seed: drawSeed }),
     };
   };
   const standIns = {
@@ -188,14 +196,15 @@ export function wire(
     mirror: (request: Parameters<typeof mirrorNight>[1]) => mirrorNight(lettered('mirror'), request, ask),
     open: (request: OpeningRequest) => openNight(lettered('opening'), request, ask),
     reflect: (request: ReflectionRequest) => reflectNight(lettered('reflection'), request, ask),
+    read: (request: ReadingRequest) => readNight(lettered('readings'), request, ask),
   };
-  const { asking, of, mirror, open, reflect } = anthropic ? live() : standIns;
+  const { asking, of, mirror, open, reflect, read: readOne } = anthropic ? live() : standIns;
   return makeDoor({
     readParameter: read,
     betaKeyParameter: BETA_KEY_OF[deployment],
     temporaryKey: (projectKey) => requestTemporaryKey(projectKey),
     keepFeedback: makeFeedbackStore(env[FEEDBACK_BUCKET_VARIABLE] ?? '', put),
-    readNight: (request) => readNight(of('readings'), request, asking),
+    readNight: readOne,
     paintNight: (bflKey) => paintNight(asking, (scene) => paint(send, bflKey, clock, scene)),
     mirrorNight: mirror,
     openNight: open,
diff --git a/server/src/reading-live.ts b/server/src/reading-live.ts
new file mode 100644
index 0000000..3e1da3a
--- /dev/null
+++ b/server/src/reading-live.ts
@@ -0,0 +1,334 @@
+// The readings composed at run time (the plan's Task 11; Lens Practice
+// Draft 11 §3, §4, §6, §7, §9): the markers and the chain where the opening
+// did not reach them (Interpret Now), the budget from the depth score, K's
+// purchase on dream material, the traditions chosen (anchor before spill,
+// a seeded order inside each group; never one whose reading needs what was
+// not told), one N for each in parallel with its span checked and N-check,
+// a decline at most once a night, O's divergence on a block that passed and
+// N-check again, then the arc (P, P-check) by the lens with a night account
+// and purchase in the most dreams. A reading whose span fails, twice, is not
+// offered; a decline that fails, or a second decline, gives its slot to the
+// next tradition with purchase, else the slot stays empty; no reading
+// passing at all is the failed reading (C4-P·6). The press (Q) waits for
+// TECH·5's additions and the series question (X) for the recurrence, so the
+// band carries neither (the plan's questions 3 and 7). Nothing is logged but
+// codes and numbers (R3).
+import type { Inserts } from './instructions.ts';
+import type { Call } from './models.ts';
+import {
+  askingPresent,
+  chainOrder,
+  depthScore,
+  freshState,
+  type Image,
+  type Marker,
+  MARKERS,
+  placeMarkers,
+  returned,
+  type State,
+  stoodOutSet,
+} from './opening-live.ts';
+import {
+  type Asker,
+  type Check,
+  checked,
+  filled,
+  isRecord,
+  keysOf,
+  occursIn,
+  once,
+  passOf,
+  run,
+  seeded,
+  wordCount,
+} from './orchestrate.ts';
+import type { Band, ReadingRequest } from './reading.ts';
+import type { Turn } from './turns.ts';
+
+/** What a tradition's reading may need, by kind (K's file; Lens Practice §3.1). */
+export const NEEDS = ['station', 'history', 'asking_of_the_night', 'day_residue', 'tonight_stance', 'session_asking'] as const;
+export type Need = (typeof NEEDS)[number];
+
+/** A reading as the phone keeps it: its tradition (W13's place), its words, its kind, its why-line (W12 heads it). */
+export interface LiveReading {
+  readonly lens: number;
+  readonly text: string;
+  readonly kind: 'reading' | 'decline' | 'arc';
+  readonly why: string | null;
+}
+
+/** What the readings need besides the asker: the inserts, a lens file's text, an entry's built prompt (the checks' rules). */
+export interface ReadingContext {
+  readonly inserts: Inserts;
+  readonly lensText: (file: string) => string;
+  readonly rulesOf: (id: string) => string;
+  readonly seed: () => number;
+}
+
+/** A lens's section 5, its question and its condition (K's fixed block). */
+export function sectionFive(text: string): string {
+  const lines = text.split('\n');
+  const start = lines.findIndex((l) => l.startsWith('## 5.'));
+  if (start === -1) throw new Error('no-section');
+  const end = lines.findIndex((l, i) => i > start && l.startsWith('## '));
+  return lines.slice(start, end === -1 ? undefined : end).join('\n').trim();
+}
+
+interface Purchase {
+  readonly label: string;
+  readonly word: string;
+  readonly purchase: boolean;
+  readonly needs: readonly Need[];
+}
+
+interface Block {
+  readonly kind: 'reading' | 'decline';
+  readonly whyText: string;
+  readonly paragraphs: readonly { readonly dream: number; readonly text: string }[];
+}
+
+const numbered = (dreams: readonly string[]) => dreams.map((text, i) => ({ dream: i + 1, text }));
+const same = (a: Image, b: Image): boolean => a.dream === b.dream && a.word.toLowerCase() === b.word.toLowerCase();
+const answered = (turns: readonly Turn[], kind: Turn['kind']): boolean => turns.some((t) => t.kind === kind);
+
+/** A block's words as the phone shows them: its paragraphs, a blank line between. */
+const textOf = (b: Block): string => b.paragraphs.map((p) => p.text).join('\n\n');
+
+/** The night's readings, its band and every call, run as the table says; a failed reading throws ('reading-unreadable'). */
+export async function readLive(
+  ask: Asker,
+  request: ReadingRequest & { readonly state?: State },
+  ctx: ReadingContext,
+): Promise<{ readings: LiveReading[]; band: Band; usage: Call[] }> {
+  const usage: Call[] = [];
+  const turns = request.turns ?? [];
+  const dreams = request.dreams;
+  const night = { lang: request.lang, dreams, turns };
+  let state = request.state ?? freshState(ctx.seed());
+  const { lenses, budget } = ctx.inserts;
+  const labels = lenses.map((l) => l.label);
+  const band: Band = { press: null, series: null };
+
+  // Interpret Now came before the markers: they are read now, from what exists.
+  if (state.markers === null) state = { ...state, markers: await placeMarkers(ask, night, state, usage) };
+  const markers: readonly Marker[] = state.markers === 'failed' ? [] : (state.markers as readonly Marker[]);
+  const images = state.images ?? [];
+  const order = chainOrder(markers, stoodOutSet(images, turns), returned(images, turns, state.anchors), state.seed);
+  const chosen = state.chosen !== null && order.some((i) => same(i, state.chosen as Image)) ? state.chosen : (order[0] ?? null);
+  const chain = chosen === null ? order : [chosen, ...order.filter((i) => !same(i, chosen))];
+  const score = depthScore(turns, state);
+  const spend = budget[String(score) as '1'];
+  const told: Readonly<Record<Need, boolean>> = {
+    station: false,
+    history: false,
+    asking_of_the_night: false,
+    day_residue: false,
+    tonight_stance: answered(turns, 'stance'),
+    session_asking: askingPresent(turns, state),
+  };
+  const evidenced = (m: Marker) => ({ marker: m.marker, evidence: dreams.some((d) => occursIn(m.evidence, d)) ? m.evidence : '' });
+
+  // K: purchase on dream material, for every lens and candidate (Lens Practice §3.1).
+  let purchases: Purchase[] = [];
+  if (chain.length > 0) {
+    const ran = await run<Purchase[]>(ask, {
+      id: 'K',
+      words: JSON.stringify({
+        candidates: chain.map((i) => ({ word: i.word, dream: i.dream, markers: markers.filter((m) => same(m, i)).map(evidenced) })),
+        account: numbered(dreams),
+      }),
+      blocks: [lenses.map((l) => `${l.label}\n\n${sectionFive(ctx.lensText(l.file))}`).join('\n\n')],
+      tries: 2,
+      parse: (a) => {
+        if (keysOf(a) !== 'lenses' || !Array.isArray(a['lenses'])) return null;
+        const out: Purchase[] = [];
+        for (const l of a['lenses'] as unknown[]) {
+          if (!isRecord(l) || keysOf(l) !== 'images,label' || !labels.includes(l['label'] as string) || !Array.isArray(l['images'])) return null;
+          for (const i of l['images'] as unknown[]) {
+            if (!isRecord(i) || keysOf(i) !== 'evidence,needs_not_told,purchase,word') return null;
+            const { word, purchase, evidence, needs_not_told: needs } = i;
+            if (typeof word !== 'string' || typeof purchase !== 'boolean' || typeof evidence !== 'string' || !Array.isArray(needs)) return null;
+            if (!needs.every((n) => (NEEDS as readonly unknown[]).includes(n))) return null;
+            if (!chain.some((c) => c.word === word)) return null;
+            // Purchase stands only on the account's own words.
+            out.push({ label: l['label'] as string, word, purchase: purchase && occursIn(evidence, dreams.join('\n')), needs: needs as Need[] });
+          }
+        }
+        return out;
+      },
+    });
+    usage.push(...ran.calls);
+    if (ran.value === null) throw new Error('reading-unreadable');
+    purchases = ran.value;
+  }
+
+  // The traditions: those with purchase on the chosen image first, then the
+  // spill's, each group in the night's seeded order; never one needing what
+  // was not told. None with purchase anywhere: drawn by the seed, each to read
+  // or decline (C156-I ruling 8).
+  const eligible = (img: Image): string[] =>
+    labels.filter((label) => purchases.some((p) => p.label === label && p.word === img.word && p.purchase && p.needs.every((n) => told[n])));
+  const anchor = chosen === null ? [] : seeded(eligible(chosen), state.seed);
+  const spill = seeded(
+    chain.slice(1).flatMap(eligible).filter((l, i, all) => all.indexOf(l) === i && !anchor.includes(l)),
+    state.seed + 1,
+  );
+  const ranked = anchor.length + spill.length > 0 ? [...anchor, ...spill] : seeded(labels, state.seed);
+  const queue = [...ranked];
+
+  // N, its span checked by the server, then N-check, composed again once.
+  const unresolvedByDream = numbered(dreams).map(({ dream }) => ({
+    dream,
+    images: chain.filter((i) => i.dream === dream).map((i) => ({ word: i.word, markers: markers.filter((m) => same(m, i)).map(evidenced) })),
+  }));
+  const chosenMarker = chosen === null ? null : (markers.find((m) => same(m, chosen)) ?? null);
+  const twoIn = score >= 4 && chosen !== null ? chosen.dream : null;
+  const nCheck: Check<Block> = {
+    id: 'N-check',
+    words: (b) => JSON.stringify({ block: { kind: b.kind, why: b.whyText, paragraphs: b.paragraphs.map((p) => p.text) }, rules: ctx.rulesOf('N') }),
+    passes: passOf,
+  };
+  const parseBlock = (a: Record<string, unknown>): Block | null => {
+    if (keysOf(a) !== 'kind,paragraphs,why' || (a['kind'] !== 'reading' && a['kind'] !== 'decline')) return null;
+    const why = a['why'];
+    if (!isRecord(why) || keysOf(why) !== 'dream,marker,span,term,text') return null;
+    const { dream, span, marker, term, text } = why;
+    if (!Number.isInteger(dream) || (dream as number) < 1 || (dream as number) > dreams.length) return null;
+    if (!filled(span) || wordCount(span) > 10 || !occursIn(span, dreams[(dream as number) - 1] ?? '')) return null;
+    if (!(MARKERS as readonly unknown[]).includes(marker) || !filled(term) || !filled(text) || !text.includes(span.trim())) return null;
+    const list = a['paragraphs'];
+    if (!Array.isArray(list)) return null;
+    const paragraphs: { dream: number; text: string }[] = [];
+    for (const p of list) {
+      if (!isRecord(p) || keysOf(p) !== 'dream,span,text') return null;
+      const d = p['dream'];
+      if (!Number.isInteger(d) || (d as number) < 1 || (d as number) > dreams.length) return null;
+      if (!filled(p['span']) || !occursIn(p['span'], dreams[(d as number) - 1] ?? '') || !filled(p['text'])) return null;
+      if (!(p['text'] as string).includes((p['span'] as string).trim())) return null;
+      const here = paragraphs.filter((x) => x.dream === d).length;
+      if (here >= (d === twoIn ? 2 : 1)) return null;
+      paragraphs.push({ dream: d as number, text: p['text'] as string });
+    }
+    if (a['kind'] === 'reading' && paragraphs.length === 0) return null;
+    paragraphs.sort((x, y) => x.dream - y.dream);
+    return { kind: a['kind'], whyText: text, paragraphs };
+  };
+  const compose = async (label: string): Promise<{ label: string; block: Block | null }> => {
+    const lens = lenses.find((l) => l.label === label);
+    if (lens === undefined) throw new Error('no-lens');
+    const ran = await run<Block>(ask, {
+      id: 'N',
+      words: JSON.stringify({
+        chosen: chosen === null ? null : { ...chosen, marker: chosenMarker?.marker ?? null, evidence: chosenMarker === null ? null : evidenced(chosenMarker).evidence },
+        unresolved: unresolvedByDream,
+        account: numbered(dreams),
+      }),
+      fills: { paragraph_budget: spend.length, second_paragraph_dream: String(chosen?.dream ?? 1) },
+      blocks: [`${lens.label}\n\n${ctx.lensText(lens.file)}`],
+      tries: 2,
+      parse: parseBlock,
+      check: nCheck,
+    });
+    usage.push(...ran.calls);
+    return { label, block: ran.value };
+  };
+  const shown: { label: string; block: Block }[] = [];
+  let failed = 0;
+  let declines = 0;
+  let batch = queue.splice(0, spend.lenses);
+  while (batch.length > 0) {
+    const done = await Promise.all(batch.map(compose));
+    let open = 0;
+    for (const { label, block } of done) {
+      if (block === null) {
+        failed++;
+        continue;
+      }
+      if (block.kind === 'decline' && declines >= 1) {
+        open++;
+        continue;
+      }
+      if (block.kind === 'decline') declines++;
+      shown.push({ label, block });
+    }
+    // A reading that failed is not offered; a second decline gives its slot
+    // to the next tradition with purchase, else the slot stays empty. (A
+    // block that failed twice cannot say whether it was a decline: it is not
+    // offered; the plan's question 16.)
+    batch = queue.splice(0, open);
+  }
+  if (!shown.some((s) => s.block.kind === 'reading') && (failed > 0 || shown.length === 0)) throw new Error('reading-unreadable');
+
+  // O on each reading where another stands beside it: one sentence, N-check again, else the block stands without it.
+  const readingsShown = shown.filter((s) => s.block.kind === 'reading');
+  if (readingsShown.length >= 2 && chosen !== null) {
+    await Promise.all(
+      readingsShown.map(async (s) => {
+        const others = readingsShown.filter((o) => o !== s).map((o) => ({ label: o.label, text: textOf(o.block) }));
+        const o = await once(ask, 'O', JSON.stringify({ block: { why: s.block.whyText, paragraphs: s.block.paragraphs }, others, image: chosen.word }));
+        usage.push(...o.calls);
+        const d = o.answer?.['diverges'];
+        if (o.answer === null || keysOf(o.answer) !== 'diverges' || !isRecord(d)) return;
+        if (keysOf(d) !== 'after_paragraph,from,sentence,span' || !others.some((x) => x.label === d['from'])) return;
+        if (!filled(d['span']) || !dreams.some((x) => occursIn(d['span'] as string, x)) || !filled(d['sentence'])) return;
+        if (!(d['sentence'] as string).includes((d['span'] as string).trim())) return;
+        const at = s.block.paragraphs.findIndex((p) => p.dream === d['after_paragraph']);
+        if (at === -1) return;
+        const amended: Block = {
+          ...s.block,
+          paragraphs: s.block.paragraphs.map((p, i) => (i === at ? { ...p, text: `${p.text} ${d['sentence'] as string}` } : p)),
+        };
+        const again = await checked(ask, nCheck, amended);
+        usage.push(...again.calls);
+        if (again.passed) (s as { block: Block }).block = amended;
+      }),
+    );
+  }
+
+  const readings: LiveReading[] = shown.map((s) => ({
+    lens: labels.indexOf(s.label),
+    text: s.block.paragraphs.length > 0 ? textOf(s.block) : s.block.whyText,
+    kind: s.block.kind,
+    why: s.block.paragraphs.length > 0 ? s.block.whyText : null,
+  }));
+
+  // The arc (Lens Practice §9): a night of several dreams, never all declines;
+  // spoken by a shown tradition with an account of a night, the one with
+  // purchase in the most dreams, ties by the seed; none such: no arc.
+  if (dreams.length >= 2 && readingsShown.length > 0) {
+    const dreamsOf = (label: string): number =>
+      new Set(purchases.filter((p) => p.label === label && p.purchase).flatMap((p) => chain.filter((c) => c.word === p.word).map((c) => c.dream))).size;
+    const capable = seeded(
+      readingsShown.map((s) => s.label).filter((l) => lenses.find((x) => x.label === l)?.night === true),
+      state.seed + 2,
+    );
+    const most = Math.max(-1, ...capable.map(dreamsOf));
+    const speaker = capable.find((l) => dreamsOf(l) === most);
+    if (speaker !== undefined) {
+      const lens = lenses.find((l) => l.label === speaker) as (typeof lenses)[number];
+      const ran = await run<{ why: string; text: string }>(ask, {
+        id: 'P',
+        words: JSON.stringify({ account: numbered(dreams), readings: shown.filter((s) => s.block.kind === 'reading').map((s) => ({ label: s.label, text: textOf(s.block) })) }),
+        blocks: [`${lens.label}\n\n${ctx.lensText(lens.file)}`],
+        tries: 2,
+        parse: (a) => {
+          const why = a['why'];
+          if (keysOf(a) !== 'text,why' || !filled(a['text']) || !isRecord(why) || keysOf(why) !== 'spans,text' || !filled(why['text'])) return null;
+          const spans = why['spans'];
+          if (!Array.isArray(spans)) return null;
+          const at = new Set<number>();
+          for (const s of spans) {
+            if (!isRecord(s) || keysOf(s) !== 'dream,span' || !Number.isInteger(s['dream']) || !filled(s['span'])) return null;
+            if (!occursIn(s['span'], dreams[(s['dream'] as number) - 1] ?? '') || !(why['text'] as string).includes((s['span'] as string).trim())) return null;
+            at.add(s['dream'] as number);
+          }
+          return at.size >= 2 ? { why: why['text'] as string, text: a['text'] as string } : null;
+        },
+        check: { id: 'P-check', words: (v) => JSON.stringify({ arc: v, rules: ctx.rulesOf('P') }), passes: passOf },
+      });
+      usage.push(...ran.calls);
+      if (ran.value !== null) readings.push({ lens: labels.indexOf(speaker), text: ran.value.text, kind: 'arc', why: ran.value.why });
+    }
+  }
+  return { readings, band, usage };
+}
diff --git a/server/src/reading.ts b/server/src/reading.ts
index c039aed..0ac9ed6 100644
--- a/server/src/reading.ts
+++ b/server/src/reading.ts
@@ -13,6 +13,7 @@ import {
   STAND_IN_READINGS as MODEL_STAND_IN,
   type Step,
 } from './models.ts';
+import { type State, stateOf } from './opening-live.ts';
 import { type Turn, turnsOf } from './turns.ts';
 
 /** A body longer than this is refused before it is read. */
@@ -27,12 +28,19 @@ export interface ReadingRequest {
   readonly kept: readonly string[];
   /** The opening's turns, answered and in order, when it ran. */
   readonly turns?: readonly Turn[];
+  /** The opening's state as its last answer gave it (opening-live.ts), when the opening was composed. */
+  readonly state?: State;
 }
 
-/** One reading: its tradition, as its place among the lens labels (W13), and its words. */
+/**
+ * One reading: its tradition, as its place among the lens labels (W13), and
+ * its words; where composed (reading-live.ts), its kind and its why-line too.
+ */
 export interface Reading {
   readonly lens: number;
   readonly text: string;
+  readonly kind?: 'reading' | 'decline' | 'arc';
+  readonly why?: string | null;
 }
 
 /** The series question, where it runs: its tradition (W13's place) and its words. */
@@ -53,7 +61,7 @@ export interface Band {
 
 export type ParsedReading = { readonly request: ReadingRequest } | { readonly refused: 400 | 413 };
 
-const KEYS = new Set(['lang', 'dreams', 'kept', 'turns']);
+const KEYS = new Set(['lang', 'dreams', 'kept', 'turns', 'state']);
 
 const strings = (x: unknown): x is string[] => Array.isArray(x) && x.every((s) => typeof s === 'string');
 
@@ -73,11 +81,18 @@ export function parseReading(body: string): ParsedReading {
   if (lang !== 'en' && lang !== 'sv') return { refused: 400 };
   if (!strings(dreams) || dreams.length === 0 || dreams.some((d) => d.trim() === '')) return { refused: 400 };
   if (!strings(kept)) return { refused: 400 };
+  let request: ReadingRequest = { lang, dreams, kept };
   if ('turns' in json) {
     const turns = turnsOf(json['turns']);
-    return turns === null ? { refused: 400 } : { request: { lang, dreams, kept, turns } };
+    if (turns === null) return { refused: 400 };
+    request = { ...request, turns };
+  }
+  if ('state' in json) {
+    const state = stateOf(json['state']);
+    if (state === undefined) return { refused: 400 };
+    request = { ...request, state };
   }
-  return { request: { lang, dreams, kept } };
+  return { request };
 }
 
 /** The readings' prompt: the instructions first, in their order; the night last. */
diff --git a/server/src/reflection.ts b/server/src/reflection.ts
index c2f3b4c..460721e 100644
--- a/server/src/reflection.ts
+++ b/server/src/reflection.ts
@@ -92,9 +92,9 @@ const place = (x: unknown, length: number): x is number => Number.isInteger(x) &
 const within = (start: unknown, end: unknown, text: string): boolean =>
   Number.isInteger(start) && Number.isInteger(end) && (start as number) >= 0 && (start as number) < (end as number) && (end as number) <= text.length;
 
-/** [x] as one to three whole readings, an arc only last; or null. */
+/** [x] as one to three whole readings and an arc, only last; or null. */
 export function readingsOf(x: unknown): SentReading[] | null {
-  if (!Array.isArray(x) || x.length === 0 || x.length > 3) return null;
+  if (!Array.isArray(x) || x.length === 0 || x.length > 4) return null;
   const readings: SentReading[] = [];
   for (const r of x as unknown[]) {
     if (!record(r) || keysOf(r) !== READING_KEYS) return null;
@@ -104,7 +104,8 @@ export function readingsOf(x: unknown): SentReading[] | null {
     readings.push({ lens: lens as number, text, kind: kind as ReadingKind });
   }
   const arc = readings.findIndex((r) => r.kind === 'arc');
-  return arc === -1 || arc === readings.length - 1 ? readings : null;
+  if (arc === -1) return readings.length <= 3 ? readings : null;
+  return arc === readings.length - 1 ? readings : null;
 }
 
 /** [x] as marks, each inside its reading's text and never on a decline; or null. */
diff --git a/server/test/dist.test.ts b/server/test/dist.test.ts
index 9d7e1f5..8e65572 100644
--- a/server/test/dist.test.ts
+++ b/server/test/dist.test.ts
@@ -33,6 +33,7 @@ test('the compiled files, the marker and the instructions, nothing else', () =>
     'painting.js',
     'parameter-names.js',
     'parameters.js',
+    'reading-live.js',
     'reading.js',
     'reflection-live.js',
     'reflection.js',
diff --git a/server/test/door.test.ts b/server/test/door.test.ts
index 0cab561..49a450f 100644
--- a/server/test/door.test.ts
+++ b/server/test/door.test.ts
@@ -689,3 +689,42 @@ test("the door reads its own deployment's beta key", async () => {
   assert.equal((await makeDoor(d.deps)(event('POST', '/', `Bearer ${KEY}`))).statusCode, 200);
   assert.deepEqual(d.calls.read, ['/souldreams/cohort0/beta-key', SONIOX_KEY_PARAMETER]);
 });
+
+// The orchestration (Tasks 8, 9, 11): the mirror's lines and the opening's
+// state go out only where composed; a state comes back as given or is refused.
+test("composed: the mirror's lines, the opening's state and a reading's kind and why-line go out as made", async () => {
+  const lines6 = { W1: '[W1]', W3: null, W4: null, MP21: null, MP22: null, W17: null };
+  const state = { seed: 1, images: null, shape: null, oneImage: false, anchors: [], judged: [], stop: null, f: null, markers: null, chosen: null };
+  const reading = { lens: 2, text: '[text]', kind: 'decline' as const, why: '[why]' };
+  const given: unknown[] = [];
+  const d = deps({
+    mirrorNight: async () => ({ dreams: ['a'], splits: [], usage: [], lines: lines6 }),
+    openNight: async (request) => {
+      given.push(request.state);
+      return { next: { kind: 'stance', line: null, image: null }, usage: [], state };
+    },
+    readNight: async (request) => {
+      given.push(request.state);
+      return { readings: [reading], band: { press: null, series: null }, usage: [] };
+    },
+  });
+  const door = makeDoor(d.deps);
+  const mirror = await door(event('POST', '/mirror', `Bearer ${KEY}`, JSON.stringify({ lang: 'en', dreams: ['a'] })));
+  assert.deepEqual(JSON.parse(mirror.body ?? '').lines, lines6);
+  const opened = await door(event('POST', '/opening', `Bearer ${KEY}`, JSON.stringify({ lang: 'en', dreams: ['a'], turns: [], state })));
+  assert.deepEqual(JSON.parse(opened.body ?? '').state, state);
+
+  const read = await door(event('POST', '/reading', `Bearer ${KEY}`, JSON.stringify({ lang: 'en', dreams: ['a'], state })));
+  assert.deepEqual(JSON.parse(read.body ?? '').readings, [reading]);
+  assert.deepEqual(given, [state, state]);
+});
+
+test('a state that is not one whole: 400, nothing asked', async () => {
+  const d = deps();
+  const door = makeDoor(d.deps);
+  for (const path of ['/opening', '/reading']) {
+    const body = { lang: 'en', dreams: ['a'], turns: [], state: { seed: 1 } };
+    assert.equal((await door(event('POST', path, `Bearer ${KEY}`, JSON.stringify(body)))).statusCode, 400);
+  }
+  assert.deepEqual([d.calls.opened, d.calls.nights], [[], []]);
+});
diff --git a/server/test/handler.test.ts b/server/test/handler.test.ts
index f4e2db1..642a80e 100644
--- a/server/test/handler.test.ts
+++ b/server/test/handler.test.ts
@@ -419,6 +419,7 @@ const serverDoor = (env: Record<string, string>, models: 'stand-in' | 'anthropic
     send,
     table,
     inserts: () => readInserts(new URL('../instructions/', import.meta.url)),
+    lens: () => '## 5. Q\n\nquestion\n',
   });
 
 test("the testers' server never reaches Anthropic, whatever the setting", async () => {
diff --git a/server/test/reading-live.test.ts b/server/test/reading-live.test.ts
new file mode 100644
index 0000000..81f63b7
--- /dev/null
+++ b/server/test/reading-live.test.ts
@@ -0,0 +1,164 @@
+// The readings composed at run time (the plan's Task 11): the budget, K's
+// purchase, the traditions chosen, N with its span and N-check, the one
+// decline, O and N-check again, the arc. No model: every answer is recorded
+// here, placeholders only (R2).
+import assert from 'node:assert/strict';
+import { test } from 'node:test';
+import type { Inserts } from '../src/instructions.ts';
+import { freshState, type State } from '../src/opening-live.ts';
+import { readLive, sectionFive } from '../src/reading-live.ts';
+import type { Turn } from '../src/turns.ts';
+import { scripted } from './orchestrate.test.ts';
+
+const labels = Array.from({ length: 12 }, (_, i) => `L${i}`);
+const inserts = (night: number[] = []): Inserts => ({
+  marks: {},
+  lenses: labels.map((label, i) => ({ label, file: `l${i}.md`, night: night.includes(i) })),
+  budget: Object.fromEntries([1, 2, 3, 4, 5].map((n) => [String(n), { lenses: Math.min(n, 3), length: `len ${n}` }])) as Inserts['budget'],
+});
+const ctx = (night: number[] = []) => ({
+  inserts: inserts(night),
+  lensText: (file: string) => `## 3. A\n\nthe account ${file}\n\n## 5. Q\n\nthe question ${file}\n\n## 6. T\n\nx\n`,
+  rulesOf: (id: string) => `[rules ${id}]`,
+  seed: () => 3,
+});
+const dreams = ['a door in the field', 'a boat on the sea'];
+const door = { word: 'a door', dream: 1 };
+const boat = { word: 'a boat', dream: 2 };
+const state = (over: Partial<State> = {}): State => ({
+  ...freshState(3),
+  images: [door, boat],
+  shape: 'full',
+  markers: [
+    { ...door, marker: 'a', evidence: 'a door in the field' },
+    { ...boat, marker: 'b', evidence: 'a boat on the sea' },
+  ],
+  chosen: door,
+  ...over,
+});
+const t = (kind: Turn['kind'], answer: string): Turn => ({ kind, line: null, image: null, answer });
+const k = (rows: { label: string; word: string; purchase: boolean; needs?: string[] }[]) =>
+  JSON.stringify({
+    lenses: labels.map((label) => ({
+      label,
+      images: rows
+        .filter((r) => r.label === label)
+        .map((r) => ({ word: r.word, purchase: r.purchase, evidence: r.purchase ? r.word : '', needs_not_told: r.needs ?? [] })),
+    })),
+  });
+const block = (kind: 'reading' | 'decline', paragraphs = [{ dream: 1, span: 'a door', text: 'reads "a door".' }]) =>
+  JSON.stringify({
+    kind,
+    why: { dream: 1, marker: 'a', span: 'a door', term: 't', text: 'on "a door", a.' },
+    paragraphs,
+  });
+const pass = JSON.stringify({ pass: true, broken: [] });
+const failV = JSON.stringify({ pass: false, broken: ['r'] });
+const request = (turns: Turn[] = [], s: State = state()) => ({ lang: 'en' as const, dreams, kept: [], turns, state: s });
+
+test("a lens's section 5 alone, for K", () => {
+  assert.equal(sectionFive('## 4. V\n\nv\n\n## 5. Q\n\nq here\n\n## 6. T\n'), '## 5. Q\n\nq here');
+});
+
+test('score 3 buys three traditions: K, then N for each chosen, each checked; the readings as the phone keeps them', async () => {
+  const rows = ['L1', 'L2', 'L3'].map((label) => ({ label, word: 'a door', purchase: true }));
+  const { ask, asked } = scripted({ K: [k(rows)], N: [block('reading'), block('reading'), block('reading')], 'N-check': [pass, pass, pass], O: ['{"diverges":null}', '{"diverges":null}', '{"diverges":null}'] });
+  const read = await readLive(ask, request(), ctx());
+  assert.deepEqual(read.readings.map((r) => r.kind), ['reading', 'reading', 'reading']);
+  assert.deepEqual(new Set(read.readings.map((r) => r.lens)), new Set([1, 2, 3]));
+  assert.deepEqual(read.readings[0], { lens: read.readings[0]?.lens, text: 'reads "a door".', kind: 'reading', why: 'on "a door", a.' });
+  assert.deepEqual(read.band, { press: null, series: null });
+  const n = asked.find((a) => a.id === 'N');
+  assert.equal(JSON.parse(n?.words ?? '{}').chosen.word, 'a door');
+  assert.ok(asked.filter((a) => a.id === 'K').length === 1);
+});
+
+test('a tradition needing what was not told is never chosen; one needing the stance is, once it was told', async () => {
+  const rows = [
+    { label: 'L1', word: 'a door', purchase: true, needs: ['station'] },
+    { label: 'L2', word: 'a door', purchase: true, needs: ['tonight_stance'] },
+  ];
+  const low = state({ markers: [{ ...door, marker: 'a', evidence: 'a door in the field' }] });
+  const { ask } = scripted({ K: [k(rows)], N: [block('reading')], 'N-check': [pass] });
+  const read = await readLive(ask, request([t('stance', 'x')], low), ctx());
+  assert.deepEqual(read.readings.map((r) => r.lens), [2]);
+});
+
+test('anchor before spill: the chosen image’s traditions first, then the next image’s', async () => {
+  const rows = [
+    { label: 'L5', word: 'a boat', purchase: true },
+    { label: 'L1', word: 'a door', purchase: true },
+  ];
+  const { ask } = scripted({ K: [k(rows)], N: [block('reading'), block('reading', [{ dream: 2, span: 'a boat', text: 'on "a boat".' }])], 'N-check': [pass, pass], O: ['{"diverges":null}', '{"diverges":null}'] });
+  const read = await readLive(ask, request(), ctx());
+  assert.deepEqual(read.readings.map((r) => r.lens), [1, 5]);
+});
+
+test("a span not in its dream: composed again once; twice: not offered; none passing at all: the failed reading", async () => {
+  const bad = block('reading', [{ dream: 2, span: 'a door', text: 'x "a door"' }]);
+  const rows = [{ label: 'L1', word: 'a door', purchase: true }];
+  const low = state({ markers: [{ ...door, marker: 'a', evidence: 'a door in the field' }] });
+  const { ask, asked } = scripted({ K: [k(rows)], N: [bad, bad] });
+  await assert.rejects(readLive(ask, request([], low), ctx()), /reading-unreadable/);
+  assert.equal(asked.filter((a) => a.id === 'N').length, 2);
+  assert.equal(asked.some((a) => a.id === 'N-check'), false);
+});
+
+test('a second decline gives its slot to the next tradition with purchase', async () => {
+  const rows = ['L1', 'L2', 'L3', 'L4'].map((label) => ({ label, word: 'a door', purchase: true }));
+  const two = state({ markers: [{ ...door, marker: 'a', evidence: 'a door in the field' }] });
+  const { ask, asked } = scripted({
+    K: [k(rows)],
+    N: [block('decline'), block('decline'), block('reading')],
+    'N-check': [pass, pass, pass],
+  });
+  const read = await readLive(ask, request([], two), ctx());
+  assert.deepEqual(read.readings.map((r) => r.kind).sort(), ['decline', 'reading']);
+  assert.equal(asked.filter((a) => a.id === 'N').length, 3);
+});
+
+test("O's sentence: added after its paragraph when N-check passes again; else the block stands without it", async () => {
+  const rows = ['L1', 'L2'].map((label) => ({ label, word: 'a door', purchase: true }));
+  const two = state({ markers: [{ ...door, marker: 'a', evidence: 'a door in the field' }] });
+  const diverge = JSON.stringify({ diverges: { from: 'L2', span: 'a door', sentence: 'Where L2 reads "a door" one way.', after_paragraph: 1 } });
+  const { ask } = scripted({
+    K: [k(rows)],
+    N: [block('reading'), block('reading')],
+    'N-check': [pass, pass, pass, failV],
+    O: [diverge, diverge],
+  });
+  const read = await readLive(ask, request([t('asking', 'x')], two), ctx());
+  const texts = read.readings.map((r) => r.text);
+  assert.equal(texts.filter((x) => x.includes('Where L2')).length, 1);
+});
+
+test('the arc: a night of two dreams, spoken by a shown tradition with a night account', async () => {
+  const rows = [
+    { label: 'L6', word: 'a door', purchase: true },
+    { label: 'L6', word: 'a boat', purchase: true },
+  ];
+  const one = state();
+  const arc = JSON.stringify({
+    why: { spans: [{ dream: 1, span: 'a door' }, { dream: 2, span: 'a boat' }], text: 'on "a door" and "a boat".' },
+    text: 'the two sit side by side.',
+  });
+  const { ask } = scripted({ K: [k(rows)], N: [block('reading')], 'N-check': [pass], P: [arc], 'P-check': [pass] });
+  const read = await readLive(ask, request([], one), ctx([6]));
+  assert.deepEqual(read.readings.at(-1), { lens: 6, text: 'the two sit side by side.', kind: 'arc', why: 'on "a door" and "a boat".' });
+  const none = scripted({ K: [k(rows)], N: [block('reading')], 'N-check': [pass] });
+  assert.equal((await readLive(none.ask, request([], one), ctx())).readings.some((r) => r.kind === 'arc'), false);
+});
+
+test('Interpret Now before the markers: G now; no purchase anywhere: traditions by the seed', async () => {
+  const fresh = state({ markers: null, chosen: null });
+  const g = JSON.stringify({ dreams: [{ dream: 1, images: [{ word: 'a door', markers: [{ marker: 'a', evidence: 'a door in the field' }] }] }] });
+  const { ask, asked } = scripted({ G: [g], 'G-check': [JSON.stringify({ fail: [] })], K: [k([])], N: [block('decline'), block('reading')], 'N-check': [pass, pass], O: [] });
+  const read = await readLive(ask, request([], fresh), ctx());
+  assert.equal(asked[0]?.id, 'G');
+  assert.equal(read.readings.length, 2);
+});
+
+test('K failing twice is the failed reading', async () => {
+  const { ask } = scripted({ K: ['x', 'y'] });
+  await assert.rejects(readLive(ask, request(), ctx()), /reading-unreadable/);
+});
```

### Block: Task 12 · time for the chain

```diff
diff --git a/app/lib/readings/close.dart b/app/lib/readings/close.dart
index b00b88d..f295333 100644
--- a/app/lib/readings/close.dart
+++ b/app/lib/readings/close.dart
@@ -101,7 +101,7 @@ Future<ReflectAnswer> postReflection(
   Map<String, Object?> body, {
   bool strictUsage = true,
 }) async =>
-    _reflectionOf(await postJson(server, 'reflection', betaKey, body), body, strict: strictUsage) ??
+    _reflectionOf(await postJson(server, 'reflection', betaKey, body, wait: chainWait), body, strict: strictUsage) ??
     (throw const ReadingFailure(-1));
 
 /// SoulDreams Dev's own: our server, with the build's beta key; with no
diff --git a/app/lib/readings/opening.dart b/app/lib/readings/opening.dart
index 6eb7116..fcc6992 100644
--- a/app/lib/readings/opening.dart
+++ b/app/lib/readings/opening.dart
@@ -149,7 +149,7 @@ Future<MirrorAnswer> postMirror(
   Map<String, Object?> body, {
   bool strictUsage = true,
 }) async {
-  final json = await postJson(server, 'mirror', betaKey, body);
+  final json = await postJson(server, 'mirror', betaKey, body, wait: chainWait);
   final sent = body['dreams'];
   if (json is! Map<String, Object?> || !setEquals(json.keys.toSet()..remove('splits'), _mirrorKeys)) {
     throw const ReadingFailure(-1);
@@ -183,7 +183,7 @@ Future<MirrorAnswer> postMirror(
 /// Sends [body] to [server]'s /opening; completes with the next turn. A
 /// usage not whole fails it only when [strictUsage] (usage.dart).
 Future<NextAnswer> postOpening(Uri server, String betaKey, Map<String, Object?> body, {bool strictUsage = true}) async {
-  final json = await postJson(server, 'opening', betaKey, body);
+  final json = await postJson(server, 'opening', betaKey, body, wait: chainWait);
   if (json is! Map<String, Object?> || !setEquals(json.keys.toSet(), _nextKeys)) throw const ReadingFailure(-1);
   final next = _nextOf(json['next']);
   final usage = usageOf(json['usage'], UsageRoute.opening, strict: strictUsage);
diff --git a/app/lib/readings/readings.dart b/app/lib/readings/readings.dart
index a05f1d9..6830bdf 100644
--- a/app/lib/readings/readings.dart
+++ b/app/lib/readings/readings.dart
@@ -39,6 +39,12 @@ typedef NightAnswer = ({List<Reading> readings, Band band, List<ModelUsage>? usa
 typedef SendNight = Future<NightAnswer> Function(Map<String, Object?> body);
 
 const _wait = Duration(seconds: 30);
+
+/// The wait for an answer the server composes in several model calls, each
+/// with its check (D182; the orchestration plan's question 15): the mirror
+/// with its lines, a turn of the opening, the readings' chain, a
+/// reflection; inside the Cohort 0 function's five minutes.
+const chainWait = Duration(seconds: 290);
 final _betaShape = RegExp(r'^[A-Za-z0-9]{48}$');
 const _readingKeys = {'lens', 'text'};
 const _answerKeys = {'readings', 'band', 'usage'};
@@ -106,27 +112,34 @@ NightAnswer? _answerOf(Object? json, {required bool strict}) {
 /// Sends [body] to [server]'s /reading; completes with the answer (200). A
 /// usage not whole fails it only when [strictUsage] (usage.dart).
 Future<NightAnswer> postReading(Uri server, String betaKey, Map<String, Object?> body, {bool strictUsage = true}) async =>
-    _answerOf(await postJson(server, 'reading', betaKey, body), strict: strictUsage) ??
+    _answerOf(await postJson(server, 'reading', betaKey, body, wait: chainWait), strict: strictUsage) ??
     (throw const ReadingFailure(-1));
 
 /// Sends [body] to [path] on [server] with the beta key; completes with
-/// the answer's JSON (200). Not 200: its status; no answer: 0; not JSON: -1.
-Future<Object?> postJson(Uri server, String path, String betaKey, Map<String, Object?> body) async {
+/// the answer's JSON (200). Not 200: its status; no answer within [wait]
+/// (connecting within 30 seconds): 0; not JSON: -1.
+Future<Object?> postJson(
+  Uri server,
+  String path,
+  String betaKey,
+  Map<String, Object?> body, {
+  Duration wait = _wait,
+}) async {
   final client = HttpClient()
     ..userAgent = null
     ..connectionTimeout = _wait;
   final String answer;
   try {
     final bytes = utf8.encode(jsonEncode(body));
-    final request = await client.postUrl(server.resolve(path)).timeout(_wait);
+    final request = await client.postUrl(server.resolve(path)).timeout(wait);
     request.headers.set(HttpHeaders.authorizationHeader, 'Bearer $betaKey');
     request.headers.contentType = ContentType.json;
     request.contentLength = bytes.length;
     request.add(bytes);
-    final reply = await request.close().timeout(_wait);
+    final reply = await request.close().timeout(wait);
     if (reply.statusCode != 200) throw ReadingFailure(reply.statusCode);
     try {
-      answer = await utf8.decodeStream(reply).timeout(_wait);
+      answer = await utf8.decodeStream(reply).timeout(wait);
     } on FormatException {
       throw const ReadingFailure(-1);
     }
diff --git a/app/test/readings/waits_test.dart b/app/test/readings/waits_test.dart
new file mode 100644
index 0000000..1d54655
--- /dev/null
+++ b/app/test/readings/waits_test.dart
@@ -0,0 +1,46 @@
+// The phone's waits (D182; the orchestration plan's question 15): the
+// answers the server composes in several model calls wait up to 290
+// seconds, inside the Cohort 0 function's five minutes; the correction and
+// the connection keep 30. Every word here is a placeholder (R2).
+import 'dart:io';
+
+import 'package:flutter_test/flutter_test.dart';
+import 'package:souldreams/readings/readings.dart';
+
+String _code(String path) => File(path).readAsLinesSync().map((line) => line.split('//').first).join('\n');
+
+void main() {
+  test('the chain wait is 290 seconds', () {
+    expect(chainWait, const Duration(seconds: 290));
+  });
+
+  test('a slow answer past its wait is no answer (0)', () async {
+    final server = await HttpServer.bind(InternetAddress.loopbackIPv4, 0);
+    addTearDown(() => server.close(force: true));
+    server.listen((request) async {
+      await Future<void>.delayed(const Duration(milliseconds: 400));
+      request.response.write('{}');
+      await request.response.close();
+    });
+    final url = Uri.parse('http://127.0.0.1:${server.port}/');
+    final quick = postJson(url, 'reading', 'b', {}, wait: const Duration(milliseconds: 50));
+    await expectLater(quick, throwsA(isA<ReadingFailure>().having((e) => e.status, 'status', 0)));
+    expect(await postJson(url, 'reading', 'b', {}, wait: const Duration(seconds: 5)), <String, Object?>{});
+  });
+
+  test('the mirror, a turn, the readings and a reflection wait the chain; the correction does not', () {
+    final opening = _code('lib/readings/opening.dart');
+    for (final path in ['mirror', 'opening']) {
+      expect(opening, contains("postJson(server, '$path', betaKey, body, wait: chainWait)"), reason: path);
+    }
+    expect(opening, contains("postJson(server, 'correction', betaKey, body);"));
+    expect(
+      _code('lib/readings/readings.dart'),
+      contains("postJson(server, 'reading', betaKey, body, wait: chainWait)"),
+    );
+    expect(
+      _code('lib/readings/close.dart'),
+      contains("postJson(server, 'reflection', betaKey, body, wait: chainWait)"),
+    );
+  });
+}
diff --git a/server/infra/stack.ts b/server/infra/stack.ts
index 3f9599a..74f6a28 100644
--- a/server/infra/stack.ts
+++ b/server/infra/stack.ts
@@ -25,6 +25,9 @@ import type { Construct } from 'constructs';
 import { FEEDBACK_BUCKET_VARIABLE } from '../src/feedback.ts';
 import { type Deployment, DEPLOYMENT_VARIABLE, PARAMETERS_OF } from '../src/parameter-names.ts';
 
+
+/** The Cohort 0 function's time limit, in seconds (D182). */
+export const COHORT0_SECONDS = 300;
 export const REGION = 'eu-north-1';
 
 export interface ServerStackProps {
@@ -95,7 +98,9 @@ export class ServerStack extends Stack {
       systemLogLevelV2: lambda.SystemLogLevel.WARN,
       // A cold start, then Parameter Store, then Soniox or S3 (D71 Q20); a
       // painting waits for BFL up to 30 seconds, each request up to 10 (D162).
-      timeout: Duration.seconds(60),
+      // The Cohort 0 server runs the readings' chain, about ten calls one after
+      // another (D182; the plan's question 15): five minutes; the testers' a minute.
+      timeout: Duration.seconds(props.deployment === 'cohort0' ? COHORT0_SECONDS : 60),
       environment: {
         [FEEDBACK_BUCKET_VARIABLE]: feedback.bucketName,
         ...(props.deployment === 'cohort0' ? { [DEPLOYMENT_VARIABLE]: 'cohort0' } : {}),
diff --git a/server/test/stack.test.ts b/server/test/stack.test.ts
index 6969201..529e8c1 100644
--- a/server/test/stack.test.ts
+++ b/server/test/stack.test.ts
@@ -7,7 +7,7 @@ import { test } from 'node:test';
 import { fileURLToPath } from 'node:url';
 import { App } from 'aws-cdk-lib';
 import { Match, Template } from 'aws-cdk-lib/assertions';
-import { ServerStack } from '../infra/stack.ts';
+import { COHORT0_SECONDS, ServerStack } from '../infra/stack.ts';
 
 const app = new App({ context: { 'aws:cdk:version-reporting': true } });
 const stack = new ServerStack(app, 'Test', {
@@ -249,6 +249,9 @@ test('the Cohort 0 server names itself; the testers one sets nothing', () => {
     (Object.values(t.findResources('AWS::Lambda::Function'))[0] as { Properties: { Environment: { Variables: Record<string, unknown> } } })
       .Properties.Environment.Variables;
   assert.deepEqual(Object.keys(variables(cohort0)).sort(), ['FEEDBACK_BUCKET', 'SOULDREAMS_DEPLOYMENT']);
+  // D182: the Cohort 0 function waits five minutes for the readings' chain; the testers' one minute.
+  cohort0.hasResourceProperties('AWS::Lambda::Function', { Timeout: 300 });
+  assert.equal(COHORT0_SECONDS, 300);
   assert.equal(variables(cohort0)['SOULDREAMS_DEPLOYMENT'], 'cohort0');
   assert.deepEqual(Object.keys(variables(template)), ['FEEDBACK_BUCKET']);
 });
```

### Block: Task 13 · the scripts

```diff
diff --git a/server/scripts/cases.ts b/server/scripts/cases.ts
index b889e93..ebbc7a1 100644
--- a/server/scripts/cases.ts
+++ b/server/scripts/cases.ts
@@ -1,6 +1,10 @@
 // Draft 2's invented cases against a real model (D179): N21 (step A, one
 // recording of three dreams), N23 and N25 (step B, an utterance at the
-// mirror), each asked of Opus 5.5, Sonnet 5.5 and Haiku 5.5 through the
+// mirror), and, from the revised copy (head's messages 48 and 49), N27 (step
+// A, two recordings, numbered from 1), N28 and N29 (step B; N29 a read case
+// with its known limit: no exact check catches an "old" that takes in a
+// neighbouring word, so its answer is read, not judged), each asked of Opus
+// 5.5, Sonnet 5.5 and Haiku 5.5 through the
 // app's own routes (mirrorNight, correctNight) with the system prompt the
 // route composes. The cases' words are read from the one checked copy in
 // scripts/draft2/, never written here (R2); what each model answered is
@@ -50,7 +54,7 @@ export function quotesOf(copy: string, name: string, count: number): string[] {
 }
 
 export interface Case {
-  readonly name: 'N21' | 'N23' | 'N25';
+  readonly name: 'N21' | 'N23' | 'N25' | 'N27' | 'N28' | 'N29';
   readonly step: 'mirror' | 'correction';
   readonly entry: 'A' | 'B';
   readonly dreams: readonly string[];
@@ -65,11 +69,17 @@ export function casesOf(copy: string): Case[] {
   const n21 = quotesOf(copy, 'N21', 5);
   const n23 = quotesOf(copy, 'N23', 7);
   const n25 = quotesOf(copy, 'N25', 13);
+  const n27 = quotesOf(copy, 'N27', 3);
+  const n28 = quotesOf(copy, 'N28', 8);
+  const n29 = quotesOf(copy, 'N29', 11);
   const kept = (n21[0] ?? '').replace(` ${n21[1] ?? ''} `, ' ');
   return [
     { name: 'N21', step: 'mirror', entry: 'A', dreams: [kept] },
     { name: 'N23', step: 'correction', entry: 'B', dreams: n23.slice(0, 2), utterance: n23[2] ?? '' },
     { name: 'N25', step: 'correction', entry: 'B', dreams: n25.slice(0, 2), utterance: n25[2] ?? '' },
+    { name: 'N27', step: 'mirror', entry: 'A', dreams: n27.slice(0, 2) },
+    { name: 'N28', step: 'correction', entry: 'B', dreams: [n28[0] ?? ''], utterance: n28[1] ?? '' },
+    { name: 'N29', step: 'correction', entry: 'B', dreams: [n29[1] ?? ''], utterance: n29[2] ?? '' },
   ];
 }
 
diff --git a/server/scripts/known-bad.ts b/server/scripts/known-bad.ts
index 0b90fbd..7bdab18 100644
--- a/server/scripts/known-bad.ts
+++ b/server/scripts/known-bad.ts
@@ -1,18 +1,24 @@
-// Every model check shown failing (C156-I section 4; LP-23), for the day AWS
-// opens: before Cohort 0 each check entry of Draft 2's table is given a
-// known-bad output and must fail it. The fixtures are Interpretation's, one
-// per check (`input`: the check's tail as the orchestration will give it,
-// `failMarker`: the words by which its answer says it failed); this script
-// writes none (R7). A check with no fixture is reported missing. What a
-// check said is saved in a file, never logged; the log gets numbers only.
+// Every model check shown failing (C156-I section 4; LP-23), before Cohort 0:
+// each check entry of Draft 2's table is given its known-bad outputs, each
+// as the check's tail the orchestration builds, and must reject every one,
+// on each model the setups name for it. Its system prompt is built as the
+// server builds it (steps-table.ts systemOf, the inserts filled). A check's
+// answer is read as its verdict (D182, the plan's question 21): `pass`
+// false, or C-check's `missing` and G-check's `fail` not empty, or
+// I-check's `should_hold` true, is a rejection; no fail marker. Head's
+// message 49: a check stays on Haiku in setup B only if Haiku rejects every
+// one of its fixtures; the report names each that did not (haikuMissed).
+// The fixtures are Interpretation's (`<check id>.json`: {"inputs": [...]}),
+// this script writes none (R7); a check with none is reported missing. What
+// a check said is saved in a file, never logged; the log gets numbers only.
 // Run through run.ts with --live.
 import { type Caller, CLAUDE_NAMES, type ClaudeName, costOf, type Price, validPrice } from '../src/models.ts';
+import { objectIn, passOf } from '../src/orchestrate.ts';
 import { safeLog } from '../src/safe-log.ts';
-import { filesFor, type TableStep } from '../src/steps-table.ts';
+import { systemOf, type TableStep } from '../src/steps-table.ts';
 
 export interface KnownBad {
-  readonly input: string;
-  readonly failMarker: string;
+  readonly inputs: readonly string[];
 }
 
 export interface KnownBadDeps {
@@ -20,6 +26,7 @@ export interface KnownBadDeps {
   readonly prices: Readonly<Partial<Record<ClaudeName, Price>>>;
   readonly table: readonly TableStep[];
   readonly instructions: (file: string) => string;
+  readonly marks: Readonly<Record<string, string>>;
   /** The check's known-bad fixture, or undefined when Interpretation has not given one. */
   readonly fixture: (id: string) => KnownBad | undefined;
   readonly save: (name: string, value: unknown) => void;
@@ -29,36 +36,48 @@ export interface KnownBadResult {
   readonly shown: string[];
   readonly missing: string[];
   readonly notShown: string[];
+  /** The checks on Haiku in setup B that let a known-bad output through: each moves to Sonnet (head's message 49). */
+  readonly haikuMissed: string[];
+}
+
+/** Whether [id]'s answer rejects what it was given: its verdict, read strictly; an unreadable answer rejects nothing. */
+export function rejects(id: string, text: string): boolean {
+  const a = objectIn(text);
+  if (a === null) return false;
+  if (id === 'C-check') return Array.isArray(a['missing']) && a['missing'].length > 0;
+  if (id === 'G-check') return Array.isArray(a['fail']) && a['fail'].length > 0;
+  if (id === 'I-check' && a['should_hold'] === true) return true;
+  return passOf(a) === false;
 }
 
 export async function knownBad(deps: KnownBadDeps): Promise<KnownBadResult> {
-  const result: KnownBadResult = { shown: [], missing: [], notShown: [] };
+  const result: KnownBadResult = { shown: [], missing: [], notShown: [], haikuMissed: [] };
   for (const [index, step] of deps.table.entries()) {
     if (step.role !== 'check' || !step.cohort0) continue;
     const fixture = deps.fixture(step.id);
-    if (fixture === undefined) {
+    if (fixture === undefined || fixture.inputs.length === 0) {
       result.missing.push(step.id);
       continue;
     }
-    // A marker found in the input itself (an empty one is found in every
-    // input) would show any check failing: refused before any call.
-    if (fixture.input.includes(fixture.failMarker)) throw new Error('bad-fixture');
-    // The check is shown failing on each setup's model for it, not on A's alone.
-    let failedOnAll = true;
-    for (const setup of [step.setups.A, step.setups.B].filter((s, i, all) => all.findIndex((x) => x.model === s.model) === i)) {
+    const system = systemOf(step, deps.instructions, deps.marks);
+    let all = true;
+    for (const setup of [step.setups.A, step.setups.B].filter((s, i, list) => list.findIndex((x) => x.model === s.model) === i)) {
       const price = deps.prices[setup.model];
       if (!validPrice(price)) throw new Error('no-price');
-      const answer = await deps.caller(
-        { model: setup.model, effort: setup.effort, maxOutputTokens: step.maxOutputTokens },
-        { fixed: filesFor(step).map(deps.instructions), words: fixture.input },
-        false,
-      );
-      const cost = costOf(price, answer.usage);
-      deps.save(`known-bad-${step.id}-${setup.model}`, { step: step.id, model: setup.model, text: answer.text, usage: answer.usage, cost });
-      safeLog('scriptStep', [index, CLAUDE_NAMES.indexOf(setup.model), 0, answer.usage.input, answer.usage.output, cost]);
-      if (!answer.text.includes(fixture.failMarker)) failedOnAll = false;
+      let rejected = 0;
+      for (const [n, input] of fixture.inputs.entries()) {
+        const answer = await deps.caller({ model: setup.model, effort: setup.effort, maxOutputTokens: step.maxOutputTokens }, { fixed: [system], words: input }, false);
+        const cost = costOf(price, answer.usage);
+        deps.save(`known-bad-${step.id}-${setup.model}-${n}`, { step: step.id, model: setup.model, text: answer.text, usage: answer.usage, cost });
+        safeLog('scriptStep', [index, CLAUDE_NAMES.indexOf(setup.model), n, answer.usage.input, answer.usage.output, cost]);
+        if (rejects(step.id, answer.text)) rejected++;
+      }
+      if (rejected < fixture.inputs.length) {
+        all = false;
+        if (setup.model === 'claude-haiku-5-5' && step.setups.B.model === setup.model) result.haikuMissed.push(step.id);
+      }
     }
-    (failedOnAll ? result.shown : result.notShown).push(step.id);
+    (all ? result.shown : result.notShown).push(step.id);
   }
   safeLog('scriptEnd', [result.shown.length, result.missing.length, result.notShown.length]);
   return result;
diff --git a/server/scripts/run.ts b/server/scripts/run.ts
index 30c46d3..0464eb8 100644
--- a/server/scripts/run.ts
+++ b/server/scripts/run.ts
@@ -16,13 +16,14 @@
 //   node scripts/run.ts cases --live --via anthropic --out <folder>
 //   node scripts/run.ts three-models --live --config <file>
 //   node scripts/run.ts known-bad --live --config <file> --fixtures <folder>
-// A known-bad fixture is <folder>/<check id>.json: {"input", "failMarker"}.
+// A known-bad fixture is <folder>/<check id>.json: {"inputs": [<the check's tail>, ...]}.
 import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
 import { join } from 'node:path';
 import { anthropicCaller, type AnthropicSend, anthropicPrices, fetchSend, GEO } from '../src/anthropic.ts';
 import { bedrockCaller, type Converse } from '../src/bedrock.ts';
 import type { Caller, ClaudeName, Price } from '../src/models.ts';
 import { ANTHROPIC_KEY_PARAMETER } from '../src/parameter-names.ts';
+import { readInserts } from '../src/instructions.ts';
 import { readTable } from '../src/steps-table.ts';
 import { runCases } from './cases.ts';
 import { type KnownBad, knownBad } from './known-bad.ts';
@@ -102,11 +103,13 @@ export async function main(argv: readonly string[], reach?: Reach): Promise<numb
     const folder = flag(argv, '--fixtures');
     const result = await knownBad({
       ...common,
+      marks: readInserts(INSTRUCTIONS).marks,
       fixture: (id) => {
         const path = join(folder, `${id}.json`);
         return existsSync(path) ? (JSON.parse(readFileSync(path, 'utf8')) as KnownBad) : undefined;
       },
     });
+    common.save('known-bad-report', result);
     return result.missing.length === 0 && result.notShown.length === 0 ? 0 : 1;
   }
   throw new Error('no-script');
diff --git a/server/test/scripts.test.ts b/server/test/scripts.test.ts
index c3dcd5c..0327f25 100644
--- a/server/test/scripts.test.ts
+++ b/server/test/scripts.test.ts
@@ -14,7 +14,7 @@ import { COPY, casesOf, entryText, quotesOf, runCases } from '../scripts/cases.t
 import { splitsOf } from '../src/opening.ts';
 import { setSink } from '../src/safe-log.ts';
 import { markOf, parseTable } from '../src/steps-table.ts';
-import { knownBad, type KnownBad } from '../scripts/known-bad.ts';
+import { knownBad, type KnownBad, rejects } from '../scripts/known-bad.ts';
 import { main, readNights } from '../scripts/run.ts';
 import { modelsFor, threeModels } from '../scripts/three-models.ts';
 
@@ -68,7 +68,9 @@ function recorder() {
       system: input.system.map((s) => s.text),
       words: input.messages[0]?.content[0]?.text ?? '',
     });
-    const says = input.messages[0]?.content[0]?.text.includes('[bad]') ? '[FAILS the check]' : '[passes]';
+    const says = input.messages[0]?.content[0]?.text.includes('[bad]')
+      ? JSON.stringify({ pass: false, broken: ['[rule]'] })
+      : JSON.stringify({ pass: true, broken: [] });
     return { output: { message: { content: [{ text: says }] } }, usage: { inputTokens: 10, outputTokens: 5 } };
   };
   return { requests, converse };
@@ -191,7 +193,7 @@ test('the runner reads its nights from the fixtures file', () => {
 });
 
 const fixtures: Record<string, KnownBad> = {
-  'D-check': { input: '[bad] output for the check', failMarker: 'FAILS' },
+  'D-check': { inputs: ['[bad] one', '[bad] two'] },
 };
 
 test('known-bad: checks shown failing; a missing fixture reported', async () => {
@@ -203,21 +205,23 @@ test('known-bad: checks shown failing; a missing fixture reported', async () =>
       prices: PRICES,
       table,
       instructions,
+      marks: {},
       fixture: (id) => fixtures[id],
       save: () => {},
     });
-    assert.deepEqual(result, { shown: ['D-check'], missing: ['E-check'], notShown: [] });
-    // On each setup's model: setup A's Opus and setup B's Haiku.
-    assert.deepEqual(requests.map((r) => r.words), ['[bad] output for the check', '[bad] output for the check']);
-    assert.deepEqual(requests.map((r) => r.modelId), ['profile-opus', 'profile-haiku']);
-    assert.deepEqual(requests[0]?.system, ['[placeholder for _preface-data.md]', '[placeholder for D-check.md]']);
-    assert.deepEqual(log.lines, ['scriptStep 2 0 0 10 5 35', 'scriptStep 2 2 0 10 5 35', 'scriptEnd 1 1 0']);
+    assert.deepEqual(result, { shown: ['D-check'], missing: ['E-check'], notShown: [], haikuMissed: [] });
+    // Every fixture, on each setup's model: setup A's Opus and setup B's Haiku.
+    assert.deepEqual(requests.map((r) => r.words), ['[bad] one', '[bad] two', '[bad] one', '[bad] two']);
+    assert.deepEqual(requests.map((r) => r.modelId), ['profile-opus', 'profile-opus', 'profile-haiku', 'profile-haiku']);
+    // Its system as the server builds it: the check's preface, then its file.
+    assert.deepEqual(requests[0]?.system, ['[placeholder for _preface-data.md]\n\n[placeholder for D-check.md]']);
+    assert.deepEqual(log.lines, ['scriptStep 2 0 0 10 5 35', 'scriptStep 2 0 1 10 5 35', 'scriptStep 2 2 0 10 5 35', 'scriptStep 2 2 1 10 5 35', 'scriptEnd 1 1 0']);
   } finally {
     log.restore();
   }
 });
 
-test('known-bad: a check that passes bad output is not shown', async () => {
+test('known-bad: a check that passes one bad output is not shown, and Haiku missing it is named', async () => {
   const { converse } = recorder();
   const log = logged();
   try {
@@ -226,11 +230,13 @@ test('known-bad: a check that passes bad output is not shown', async () => {
       prices: PRICES,
       table,
       instructions,
-      fixture: (id) => (id === 'D-check' ? { input: 'fine output', failMarker: 'FAILS' } : undefined),
+      marks: {},
+      fixture: (id) => (id === 'D-check' ? { inputs: ['[bad] one', 'fine output'] } : undefined),
       save: () => {},
     });
     assert.deepEqual(result.notShown, ['D-check']);
     assert.deepEqual(result.shown, []);
+    assert.deepEqual(result.haikuMissed, ['D-check']);
   } finally {
     log.restore();
   }
@@ -240,7 +246,7 @@ test('no price read: either script fails with a code', async () => {
   const { converse } = recorder();
   const base = { caller: bedrockCaller(converse, PROFILES), prices: {}, table, instructions, save: () => {} };
   await assert.rejects(() => threeModels({ ...base, nights }), { message: 'no-price' });
-  await assert.rejects(() => knownBad({ ...base, fixture: (id) => fixtures[id] }), { message: 'no-price' });
+  await assert.rejects(() => knownBad({ ...base, marks: {}, fixture: (id) => fixtures[id] }), { message: 'no-price' });
 });
 
 test('the runner refuses without --live, and without its config', async () => {
@@ -253,22 +259,20 @@ test('no price read: no request goes out, in either script', async () => {
   const { requests, converse } = recorder();
   const base = { caller: bedrockCaller(converse, PROFILES), prices: {}, table, instructions, save: () => {} };
   await assert.rejects(() => threeModels({ ...base, nights }), { message: 'no-price' });
-  await assert.rejects(() => knownBad({ ...base, fixture: (id) => fixtures[id] }), { message: 'no-price' });
+  await assert.rejects(() => knownBad({ ...base, marks: {}, fixture: (id) => fixtures[id] }), { message: 'no-price' });
   const negative = { prices: { ...PRICES, 'claude-opus-5-5': { ...price, input: -1 } } };
   await assert.rejects(() => threeModels({ ...base, ...negative, nights }), { message: 'no-price' });
   assert.equal(requests.length, 0);
 });
 
-test('known-bad: a marker empty or in the input is refused', async () => {
-  const { requests, converse } = recorder();
-  const base = { caller: bedrockCaller(converse, PROFILES), prices: PRICES, table, instructions, save: () => {} };
-  for (const bad of [
-    { input: 'some output', failMarker: '' },
-    { input: 'some output with FAILS in it', failMarker: 'FAILS' },
-  ]) {
-    await assert.rejects(() => knownBad({ ...base, fixture: () => bad }), { message: 'bad-fixture' });
-  }
-  assert.equal(requests.length, 0);
+test("known-bad: each check's verdict, read strictly", () => {
+  assert.equal(rejects('D-check', JSON.stringify({ pass: false, broken: ['r'] })), true);
+  assert.equal(rejects('D-check', JSON.stringify({ pass: true, broken: [] })), false);
+  assert.equal(rejects('D-check', 'not json'), false);
+  assert.equal(rejects('C-check', JSON.stringify({ missing: [{ word: 'w', dream: 1 }] })), true);
+  assert.equal(rejects('C-check', JSON.stringify({ missing: [] })), false);
+  assert.equal(rejects('G-check', JSON.stringify({ fail: [{}] })), true);
+  assert.equal(rejects('I-check', JSON.stringify({ should_hold: true, pass: true, broken: [] })), true);
 });
 
 // D179: the setups, Draft 2's cases and the runner's Anthropic way, against
@@ -283,7 +287,7 @@ test('a setup asks each step of its own model and effort', () => {
 
 const copy = readFileSync(COPY, 'utf8');
 
-test("the cases from the checked copy: N21's kept text, N23, N25", () => {
+test("the cases from the checked copy: N21's kept text, N23, N25, N27 to N29", () => {
   const [n21, n23, n25] = casesOf(copy);
   const q21 = quotesOf(copy, 'N21', 5);
   assert.deepEqual(n21?.dreams, [q21[0]?.replace(` ${q21[1]} `, ' ')]);
@@ -292,6 +296,12 @@ test("the cases from the checked copy: N21's kept text, N23, N25", () => {
   assert.deepEqual([n23?.dreams.length, n23?.step, n23?.entry], [2, 'correction', 'B']);
   assert.equal(n23?.utterance, quotesOf(copy, 'N23', 7)[2]);
   assert.equal(n25?.utterance, quotesOf(copy, 'N25', 13)[2]);
+  // The revised copy's cases (head's messages 48 and 49): N27's two
+  // recordings; N28's and N29's dream and utterance, N29 read, not judged.
+  const [, , , n27, n28, n29] = casesOf(copy);
+  assert.deepEqual(n27?.dreams, quotesOf(copy, 'N27', 3).slice(0, 2));
+  assert.deepEqual([n28?.entry, n28?.dreams, n28?.utterance], ['B', [quotesOf(copy, 'N28', 8)[0]], quotesOf(copy, 'N28', 8)[1]]);
+  assert.deepEqual([n29?.entry, n29?.dreams, n29?.utterance], ['B', [quotesOf(copy, 'N29', 11)[1]], quotesOf(copy, 'N29', 11)[2]]);
   assert.throws(() => quotesOf(copy, 'N21', 4), /quotes-changed/);
   assert.throws(() => entryText(copy, 'N99'), /no-entry/);
 });
@@ -339,8 +349,8 @@ test('the cases: each on three models, through the routes, numbers logged', asyn
   } finally {
     log.restore();
   }
-  assert.deepEqual(result, { answered: 9, failed: 0 });
-  assert.equal(asked.length, 9);
+  assert.deepEqual(result, { answered: 18, failed: 0 });
+  assert.equal(asked.length, 18);
   assert.deepEqual(saved.map(([n]) => n).slice(0, 3), ['case-N21-claude-opus-5-5', 'case-N21-claude-sonnet-5-5', 'case-N21-claude-haiku-5-5']);
   const n21 = saved[0]?.[1] as { answer: { dreams: string[]; splits: unknown[] } };
   assert.deepEqual(n21.answer.dreams, casesOf(copy)[0]?.dreams);
@@ -352,7 +362,7 @@ test('the cases: each on three models, through the routes, numbers logged', asyn
   assert.equal(n25.answer.invalid, true);
   assert.deepEqual(asked[0]?.['system'], [{ type: 'text', text: '[placeholder for _preface-data.md][placeholder for A.md]' }]);
   assert.ok(log.lines.slice(0, -1).every((l) => /^(scriptStep|modelUsage)( -?[\d.]+)+$/.test(l)), log.lines.join('|'));
-  assert.equal(log.lines.at(-1), 'scriptEnd 9 0');
+  assert.equal(log.lines.at(-1), 'scriptEnd 18 0');
 });
 
 test('a case whose call fails is saved as failed, nothing more', async () => {
@@ -368,12 +378,12 @@ test('a case whose call fails is saved as failed, nothing more', async () => {
       save: (name, value) => saved.push([name, value]),
       copy,
     });
-    assert.deepEqual(result, { answered: 0, failed: 9 });
+    assert.deepEqual(result, { answered: 0, failed: 18 });
   } finally {
     log.restore();
   }
   assert.deepEqual(saved[0]?.[1], { case: 'N21', model: 'claude-opus-5-5', failed: true });
-  assert.equal(log.lines.at(-1), 'scriptEnd 0 9');
+  assert.equal(log.lines.at(-1), 'scriptEnd 0 18');
 });
 
 test("the runner's Anthropic way: the key by name, no config", async () => {
@@ -397,6 +407,6 @@ test("the runner's Anthropic way: the key by name, no config", async () => {
     log.restore();
   }
   assert.ok(keysRead.length > 0 && keysRead.every((k) => k === '/souldreams/anthropic-key'));
-  assert.equal(readdirSync(out).filter((f) => f.startsWith('case-')).length, 9);
+  assert.equal(readdirSync(out).filter((f) => f.startsWith('case-')).length, 18);
   assert.ok(asked.every((b) => b['inference_geo'] === 'us'));
 });
```

### Block: Task 14 · the phone

```diff
diff --git a/app/lib/journal/night.dart b/app/lib/journal/night.dart
index 439e671..59c8d41 100644
--- a/app/lib/journal/night.dart
+++ b/app/lib/journal/night.dart
@@ -18,9 +18,14 @@
 // (what was asked and answered, the space's writes, the reflections, the
 // marks, when it was added and last touched); and any night, what was
 // written before the readings. None of these holds a count, a presence
-// figure, a status shown, or anything about distress. Version 1 to 4 files still read, with
-// what they did not hold null and each reading a reading, and are written
-// as version 5 when next saved.
+// figure, a status shown, or anything about distress. Version 6 (the
+// orchestration, D182, D183; its questions 10 and 11): a reading holds its
+// why-line, which W12 heads, and an arc may follow three readings; the
+// opening holds the six lines D composed with the mirror and what our
+// server's next opening call needs (its state, kept whole and read by
+// nothing on the phone). Version 1 to 5 files still read, with what they
+// did not hold null and each reading a reading, and are written as version
+// 6 when next saved.
 import 'dart:convert';
 import 'dart:math';
 
@@ -29,15 +34,17 @@ import 'package:flutter/foundation.dart';
 import '../words/lines.g.dart' show Lang;
 
 /// The file format's version, written in every night's file.
-const formatVersion = 5;
+const formatVersion = 6;
 
 /// The versions before it, still read (docs/workflow.md (c)).
 const _firstVersion = 1;
 const _secondVersion = 2;
 const _thirdVersion = 3;
 const _fourthVersion = 4;
+const _fifthVersion = 5;
 
-/// At most three readings a night (L3).
+/// At most three readings a night (L3), besides the arc, which may follow
+/// them (Lens Practice §9; the orchestration, D183).
 const maxReadings = 3;
 
 final _id = RegExp(r'^[0-9a-f]{32}$');
@@ -49,6 +56,7 @@ const _openingKeys = {..._readKeys, 'opening'};
 const _closeKeys = {..._openingKeys, 'band', 'close', 'before'};
 const _readingKeys = {'lens', 'text'};
 const _kindKeys = {..._readingKeys, 'kind'};
+const _whyKeys = {..._kindKeys, 'why'};
 const _bandKeys = {'press', 'pressFailed', 'series', 'cap'};
 const _seriesKeys = {'lens', 'text'};
 const _closedKeys = {'asked', 'met', 'writes', 'reflections', 'marks', 'added', 'last'};
@@ -59,7 +67,8 @@ const _quoteKeys = {'source', 'start', 'end'};
 const _sourceKeys = {'list', 'index'};
 const _markKeys = {'reading', 'start', 'end'};
 const _beforeKeys = {'writes', 'reflections'};
-const _openKeys = {'mirror', 'built', 'turns', 'now'};
+const _openKeys = {'mirror', 'built', 'turns', 'now', 'lines', 'state'};
+const _linesKeys = {'W1', 'W3', 'W4', 'MP21', 'MP22', 'W17'};
 const _turnKeys = {'kind', 'line', 'image', 'answer'};
 const _usageKeys = {'step', 'model', 'input', 'output', 'cacheRead', 'cacheWrite', 'cost'};
 
@@ -131,28 +140,93 @@ enum ReadingKind { reading, arc, decline }
 
 /// One of a read night's readings, as our server gave it (head's message
 /// 33): its tradition, as its place among the lens labels (W13), its
-/// words, and its [kind].
+/// words, its [kind], and (from version 6, D183) its why-line, which W12
+/// heads, or null where it has none (a stand-in; a decline with no paragraph).
 final class Reading {
-  Reading(this.lens, this.text, {this.kind = ReadingKind.reading}) {
+  Reading(this.lens, this.text, {this.kind = ReadingKind.reading, this.why}) {
     if (lens < 0) throw ArgumentError('lens');
     if (text.isEmpty) throw ArgumentError('text');
+    if (why != null && why!.trim().isEmpty) throw ArgumentError('why');
   }
 
   final int lens;
   final String text;
   final ReadingKind kind;
+  final String? why;
 
   @override
-  bool operator ==(Object other) => other is Reading && other.lens == lens && other.text == text && other.kind == kind;
+  bool operator ==(Object other) =>
+      other is Reading && other.lens == lens && other.text == text && other.kind == kind && other.why == why;
 
   @override
-  int get hashCode => Object.hash(lens, text, kind);
+  int get hashCode => Object.hash(lens, text, kind, why);
 }
 
-// At most one arc, and it is last (D171).
+// At most one arc, and it is last (D171); at most three readings besides it.
 bool _arcLast(List<Reading> readings) {
   final arc = readings.indexWhere((r) => r.kind == ReadingKind.arc);
-  return arc == -1 || arc == readings.length - 1;
+  final others = readings.where((r) => r.kind != ReadingKind.arc).length;
+  return (arc == -1 || arc == readings.length - 1) && others <= maxReadings;
+}
+
+/// The six lines D composed for a night (the orchestration, D182, D183),
+/// each null where its register stand-in shows: the stood-out line, the
+/// stance, the asking (W1, W3, W4), and the close's three invitations
+/// (MP·21, MP·22, W17). Kept in the opening as they came with the mirror.
+final class OpeningLines {
+  OpeningLines({this.w1, this.w3, this.w4, this.mp21, this.mp22, this.w17}) {
+    for (final l in [w1, w3, w4, mp21, mp22, w17]) {
+      if (l != null && l.trim().isEmpty) throw ArgumentError('lines');
+    }
+  }
+
+  final String? w1;
+  final String? w3;
+  final String? w4;
+  final String? mp21;
+  final String? mp22;
+  final String? w17;
+
+  /// The line for a turn of [kind], where D composes one.
+  String? forTurn(TurnKind kind) => switch (kind) {
+        TurnKind.stoodOut => w1,
+        TurnKind.stance => w3,
+        TurnKind.asking => w4,
+        _ => null,
+      };
+
+  /// The line for the close's invitation [kind].
+  String? forAsk(AskKind kind) => switch (kind) {
+        AskKind.response => mp21,
+        AskKind.night => mp22,
+        AskKind.waking => w17,
+      };
+
+  Map<String, Object?> toJson() => {'W1': w1, 'W3': w3, 'W4': w4, 'MP21': mp21, 'MP22': mp22, 'W17': w17};
+
+  /// The lines in [x], six keys, each a line or null; null when it is not that.
+  static OpeningLines? fromJson(Object? x) {
+    if (x is! Map<String, Object?> || !setEquals(x.keys.toSet(), _linesKeys)) return null;
+    if (x.values.any((v) => v != null && v is! String)) return null;
+    try {
+      return OpeningLines(
+        w1: x['W1'] as String?,
+        w3: x['W3'] as String?,
+        w4: x['W4'] as String?,
+        mp21: x['MP21'] as String?,
+        mp22: x['MP22'] as String?,
+        w17: x['W17'] as String?,
+      );
+    } on ArgumentError {
+      return null;
+    }
+  }
+
+  @override
+  bool operator ==(Object other) => other is OpeningLines && mapEquals(other.toJson(), toJson());
+
+  @override
+  int get hashCode => Object.hashAll(toJson().values);
 }
 
 /// One model call's counts, as our server gave them (head's message 34): its
@@ -274,10 +348,17 @@ final class Turn {
 /// dream that arrives while it is open, or before it is resumed, is told
 /// from the ones it was built from; null in a file written before the field.
 final class Opening {
-  Opening({List<String>? mirror, List<String>? built, List<Turn> turns = const [], this.now = false})
-      : mirror = mirror == null ? null : List.unmodifiable(mirror),
+  Opening({
+    List<String>? mirror,
+    List<String>? built,
+    List<Turn> turns = const [],
+    this.now = false,
+    this.lines,
+    Map<String, Object?>? state,
+  })  : mirror = mirror == null ? null : List.unmodifiable(mirror),
         built = built == null ? null : List.unmodifiable(built),
-        turns = List.unmodifiable(turns) {
+        turns = List.unmodifiable(turns),
+        state = state == null ? null : Map.unmodifiable(state) {
     if (mirror != null && (mirror.isEmpty || mirror.any(_blank) || turns.isNotEmpty || now)) {
       throw ArgumentError('mirror');
     }
@@ -294,6 +375,18 @@ final class Opening {
   final List<Turn> turns;
   final bool now;
 
+  /// D's six lines, as they came with the mirror (version 6); null before.
+  final OpeningLines? lines;
+
+  /// What our server's next opening call needs, as its last answer gave it
+  /// (version 6; the orchestration's question 11): kept whole, read by
+  /// nothing on the phone, sent back with the next turn and the readings.
+  final Map<String, Object?>? state;
+
+  /// This opening with [turns], [now] and [state] in place of its own; its lines kept.
+  Opening next({List<Turn>? turns, bool? now, Map<String, Object?>? state}) =>
+      Opening(turns: turns ?? this.turns, now: now ?? this.now, lines: lines, state: state ?? this.state);
+
   /// Whether the last turn asked waits for its answer.
   bool get waiting => turns.isNotEmpty && turns.last.answer == null;
 
@@ -302,6 +395,8 @@ final class Opening {
     'built': built,
     'turns': [for (final t in turns) t.toJson()],
     'now': now,
+    'lines': lines?.toJson(),
+    'state': state,
   };
 
   @override
@@ -310,7 +405,9 @@ final class Opening {
       listEquals(other.mirror, mirror) &&
       listEquals(other.built, built) &&
       listEquals(other.turns, turns) &&
-      other.now == now;
+      other.now == now &&
+      other.lines == lines &&
+      jsonEncode(other.state) == jsonEncode(state);
 
   @override
   int get hashCode => Object.hash(
@@ -641,8 +738,7 @@ final class Night {
     if (usage != null && readings == null && opening == null) throw ArgumentError('usage');
     if (readings != null && opening?.mirror != null) throw ArgumentError('opening');
     if (entries != null && dreams.isNotEmpty) throw ArgumentError('dreams');
-    if (readings != null && (readings.isEmpty || readings.length > maxReadings)) throw ArgumentError('readings');
-    if (readings != null && !_arcLast(readings)) throw ArgumentError('readings');
+    if (readings != null && (readings.isEmpty || !_arcLast(readings))) throw ArgumentError('readings');
     if (band != null && readings == null) throw ArgumentError('band');
     if (close != null && readings == null) throw ArgumentError('close');
     if (close != null && !_marksFit(close!.marks, readings!)) throw ArgumentError('marks');
@@ -829,7 +925,7 @@ Uint8List encodeNight(Night n) => utf8.encode(jsonEncode({
       ],
       'readings': switch (n.readings) {
         null => null,
-        final readings => [for (final r in readings) {'lens': r.lens, 'text': r.text, 'kind': r.kind.name}],
+        final readings => [for (final r in readings) {'lens': r.lens, 'text': r.text, 'kind': r.kind.name, 'why': r.why}],
       },
       'usage': n.usage?.map((u) => u.toJson()).toList(),
       'opening': n.opening?.toJson(),
@@ -851,21 +947,24 @@ Dream? _dreamOf(Object? x, int version) {
   return Waiting(audio, from);
 }
 
-// A version-3 to 5 file's readings: (null,) for an unread night; null when
+// A version-3 to 6 file's readings: (null,) for an unread night; null when
 // they are not one to three whole readings, at most one arc and it last.
-// Only version 5 names each one's kind ([kinds]); before, each is a reading.
-(List<Reading>?,)? _readingsOf(Object? x, bool kinds) {
+// From version 5 each names its kind, from 6 its why-line ([version]);
+// before, each is a reading with none.
+(List<Reading>?,)? _readingsOf(Object? x, int version) {
   if (x == null) return (null,);
-  if (x is! List<Object?> || x.isEmpty || x.length > maxReadings) return null;
+  if (x is! List<Object?> || x.isEmpty) return null;
+  final keys = version >= formatVersion ? _whyKeys : (version == _fifthVersion ? _kindKeys : _readingKeys);
   final readings = <Reading>[];
   for (final r in x) {
-    if (r is! Map<String, Object?> || !setEquals(r.keys.toSet(), kinds ? _kindKeys : _readingKeys)) return null;
+    if (r is! Map<String, Object?> || !setEquals(r.keys.toSet(), keys)) return null;
     final lens = r['lens'];
     final text = r['text'];
-    final kind = kinds ? ReadingKind.values.where((k) => k.name == r['kind']).firstOrNull : ReadingKind.reading;
+    final why = r['why'];
+    final kind = version >= _fifthVersion ? ReadingKind.values.where((k) => k.name == r['kind']).firstOrNull : ReadingKind.reading;
     if (lens is! int || lens < 0 || text is! String || text.isEmpty) return null;
-    if (kind == null) return null;
-    readings.add(Reading(lens, text, kind: kind));
+    if (kind == null || (why != null && (why is! String || why.trim().isEmpty))) return null;
+    readings.add(Reading(lens, text, kind: kind, why: why as String?));
   }
   return _arcLast(readings) ? (readings,) : null;
 }
@@ -1026,12 +1125,19 @@ Turn? _turnOf(Object? x) {
   return null;
 }
 
-// A version-4 file's opening: (null,) for none; null when it is not one
-// whole opening, or a read night's held at its mirror.
-(Opening?,)? _openingOf(Object? x, bool read) {
+// A version-4 to 6 file's opening: (null,) for none; null when it is not
+// one whole opening, or a read night's held at its mirror. Its lines and
+// state only from version 6.
+(Opening?,)? _openingOf(Object? x, bool read, int version) {
   if (x == null) return (null,);
   // `built` may be missing: a file written before D168 still reads whole.
   if (x is! Map<String, Object?> || !x.keys.every(_openKeys.contains)) return null;
+  if (version < formatVersion && (x.containsKey('lines') || x.containsKey('state'))) return null;
+  final linesJson = x['lines'];
+  final lines = linesJson == null ? null : OpeningLines.fromJson(linesJson);
+  if (linesJson != null && lines == null) return null;
+  final state = x['state'];
+  if (state != null && state is! Map<String, Object?>) return null;
   if (x case {'mirror': final List<Object?>? mirror, 'turns': final List<Object?> list, 'now': final bool now}) {
     final built = x['built'];
     if (built != null && (built is! List<Object?> || built.any((b) => b is! String))) return null;
@@ -1045,6 +1151,8 @@ Turn? _turnOf(Object? x) {
           built: (built as List<Object?>?)?.cast<String>(),
           turns: turns.cast<Turn>(),
           now: now,
+          lines: lines,
+          state: state as Map<String, Object?>?,
         ),
       );
     } on ArgumentError {
@@ -1064,7 +1172,7 @@ Turn? _turnOf(Object? x) {
 }
 
 /// The night in [bytes], or null when they are not a whole night of
-/// version 1 to 5. Nothing is guessed or repaired.
+/// version 1 to 6. Nothing is guessed or repaired.
 Night? decodeNight(Uint8List bytes) {
   final Object? json;
   try {
@@ -1073,10 +1181,10 @@ Night? decodeNight(Uint8List bytes) {
     return null;
   }
   if (json is! Map<String, Object?>) return null;
-  // Only versions 3 to 5 hold the readings' field (D155 item 2), only 4
-  // and 5 the opening's (D164 item 2), only 5 the close's (D171).
+  // Only versions 3 to 6 hold the readings' field (D155 item 2), only 4
+  // to 6 the opening's (D164 item 2), only 5 and 6 the close's (D171).
   final keys = switch (json['version']) {
-    formatVersion => _closeKeys,
+    formatVersion || _fifthVersion => _closeKeys,
     _fourthVersion => _openingKeys,
     _thirdVersion => _readKeys,
     _ => _keys,
@@ -1098,6 +1206,7 @@ Night? decodeNight(Uint8List bytes) {
     final d = _date.firstMatch(date);
     final language = Lang.values.where((l) => l.name == lang).firstOrNull;
     if (version != formatVersion &&
+        version != _fifthVersion &&
         version != _fourthVersion &&
         version != _thirdVersion && version != _secondVersion && version != _firstVersion) {
       return null;
@@ -1110,9 +1219,9 @@ Night? decodeNight(Uint8List bytes) {
     if (entries.contains(null)) return null;
     final audio = [for (final e in entries) if (e is Waiting) e.audio];
     if (audio.toSet().length != audio.length) return null;
-    final read = version >= _thirdVersion ? _readingsOf(json['readings'], version == formatVersion) : (null,);
+    final read = version >= _thirdVersion ? _readingsOf(json['readings'], version) : (null,);
     if (read == null) return null;
-    final opened = version >= _fourthVersion ? _openingOf(json['opening'], read.$1 != null) : (null,);
+    final opened = version >= _fourthVersion ? _openingOf(json['opening'], read.$1 != null, version) : (null,);
     if (opened == null) return null;
     final used = version >= _thirdVersion ? _usageOf(json['usage'], read.$1 != null || opened.$1 != null) : (null,);
     if (used == null) return null;
diff --git a/app/lib/journal/pages/close_view.dart b/app/lib/journal/pages/close_view.dart
index 64c7377..014125d 100644
--- a/app/lib/journal/pages/close_view.dart
+++ b/app/lib/journal/pages/close_view.dart
@@ -417,7 +417,8 @@ class _CloseViewState extends State<CloseView> {
     final asking = _asking;
     final asked = [
       ...?n.close?.asked,
-      if (asking != null && !(n.close?.asked.any((a) => a.kind == asking) ?? false)) Asked(asking),
+      if (asking != null && !(n.close?.asked.any((a) => a.kind == asking) ?? false))
+        Asked(asking, line: n.opening?.lines?.forAsk(asking)),
     ];
     return [
       if (band?.press case final press?) ...[
diff --git a/app/lib/journal/pages/night_page.dart b/app/lib/journal/pages/night_page.dart
index b12e5d9..0790faf 100644
--- a/app/lib/journal/pages/night_page.dart
+++ b/app/lib/journal/pages/night_page.dart
@@ -87,6 +87,23 @@ String lensLabel(Line line, int lens, Lang lang) {
   return line.written && lens < parts.length ? parts[lens] : '[${line.handle}]';
 }
 
+/// A reading's label: its tradition's, or the arc's (MP·52) with it.
+String readingLabel(Reading r, Lang lang) {
+  final tradition = lensLabel(Lines.W13, r.lens, lang);
+  return r.kind == ReadingKind.arc ? Lines.MP_52(tradition: tradition).text(lang) : tradition;
+}
+
+/// A reading's words as its bubble shows them, in the plainest form the
+/// bubble allows (D183, TO TRY: Product refines the look later): its
+/// why-line after W12 (its handle while W12 has no words, R1), then its
+/// paragraphs, a blank line between.
+String readingText(Reading r, Lang lang) {
+  final why = r.why;
+  if (why == null) return r.text;
+  final head = Lines.W12.written ? Lines.W12.text(lang) : '[${Lines.W12.handle}]';
+  return [[head, why].join(' '), r.text].join('\n\n');
+}
+
 /// A read night's jump buttons, in MP·77's order (C18-P; D119 item 4).
 enum Jump {
   dreams,
@@ -742,8 +759,8 @@ class _NightPageState extends State<NightPage> {
         for (final (i, r) in readings.indexed) ...[
           ReadingBubble(
             key: NightPage.readingKey(i),
-            label: lensLabel(Lines.W13, r.lens, appLanguage),
-            text: r.text,
+            label: readingLabel(r, appLanguage),
+            text: readingText(r, appLanguage),
             mark: Lines.MP_71.text(appLanguage),
           ),
           const SizedBox(height: StandIns.bubbleGap),
diff --git a/app/lib/readings/close.dart b/app/lib/readings/close.dart
index f295333..329f825 100644
--- a/app/lib/readings/close.dart
+++ b/app/lib/readings/close.dart
@@ -371,12 +371,17 @@ final class CloseSession extends ChangeNotifier {
       );
 
   // [asked] with [kind] answered by [answer] (null for Next), its line
-  // kept, and the next invitation waiting after it.
-  static List<Asked> _resolved(List<Asked> asked, AskKind kind, String? answer) {
+  // kept (the one D composed with the mirror, from [lines], where the
+  // invitation was not yet kept), and the next invitation waiting after it,
+  // with its own composed line (the orchestration, D182).
+  static List<Asked> _resolved(List<Asked> asked, AskKind kind, String? answer, OpeningLines? lines) {
     final out = [...asked];
-    final line = out.isNotEmpty && out.last.kind == kind ? out.removeLast().line : null;
+    final line = out.isNotEmpty && out.last.kind == kind ? out.removeLast().line : lines?.forAsk(kind);
     out.add(Asked(kind, line: line, answer: answer));
-    if (kind != AskKind.waking) out.add(Asked(AskKind.values[kind.index + 1]));
+    if (kind != AskKind.waking) {
+      final next = AskKind.values[kind.index + 1];
+      out.add(Asked(next, line: lines?.forAsk(next)));
+    }
     return out;
   }
 
@@ -384,7 +389,7 @@ final class CloseSession extends ChangeNotifier {
     final was = _night!.close;
     final now = _now();
     final live = !closeEnded(was, now);
-    final asked = _resolved(was?.asked ?? const [], kind, text);
+    final asked = _resolved(was?.asked ?? const [], kind, text, _night!.opening?.lines);
     final met = kind == AskKind.waking;
     final close = was == null
         ? Close(asked: asked, last: now)
diff --git a/app/lib/readings/opening.dart b/app/lib/readings/opening.dart
index fcc6992..ccba9bf 100644
--- a/app/lib/readings/opening.dart
+++ b/app/lib/readings/opening.dart
@@ -33,7 +33,7 @@ typedef MirrorSplit = ({int recording, List<String> starts});
 
 /// The mirror's answer: the dreams read back, step A's splits, and the
 /// call's counts where kept.
-typedef MirrorAnswer = ({List<String> dreams, List<MirrorSplit> splits, List<ModelUsage>? usage});
+typedef MirrorAnswer = ({List<String> dreams, List<MirrorSplit> splits, List<ModelUsage>? usage, OpeningLines? lines});
 
 /// The text step A's phrases are searched in, and the cut is made in: the
 /// recording as sent. When The Model Work states what A receives with
@@ -90,7 +90,7 @@ List<String> cutMirror(
 typedef Next = Turn?;
 
 /// A turn's answer: the next turn, and the call's counts where kept.
-typedef NextAnswer = ({Next next, List<ModelUsage>? usage});
+typedef NextAnswer = ({Next next, List<ModelUsage>? usage, Map<String, Object?>? state});
 
 /// The correction's answer (step B): the operations, the words the model
 /// could not place, and the call's counts where kept.
@@ -125,6 +125,7 @@ Map<String, Object?> openingRequest(Night night, List<String>? kept) => {
   'dreams': night.dreams,
   'turns': turnsOf(night.opening ?? Opening()),
   'kept': ?kept,
+  'state': ?night.opening?.state,
 };
 
 // Step A's splits in [x]: those of their shape (head's message 41), a split of
@@ -151,16 +152,20 @@ Future<MirrorAnswer> postMirror(
 }) async {
   final json = await postJson(server, 'mirror', betaKey, body, wait: chainWait);
   final sent = body['dreams'];
-  if (json is! Map<String, Object?> || !setEquals(json.keys.toSet()..remove('splits'), _mirrorKeys)) {
+  if (json is! Map<String, Object?> || !setEquals(json.keys.toSet()..remove('splits')..remove('lines'), _mirrorKeys)) {
     throw const ReadingFailure(-1);
   }
+  // D's six lines, where our server composed them (the orchestration, D182):
+  // each a line or null, else the answer is not whole.
+  final lines = json.containsKey('lines') ? OpeningLines.fromJson(json['lines']) : null;
+  if (json.containsKey('lines') && lines == null) throw const ReadingFailure(-1);
   final dreams = json['dreams'];
   final usage = usageOf(json['usage'], UsageRoute.mirror, strict: strictUsage);
   if (usage == null || dreams is! List<Object?> || sent is! List<Object?> || dreams.length != sent.length) {
     throw const ReadingFailure(-1);
   }
   if (dreams.any((d) => d is! String || d.trim().isEmpty)) throw const ReadingFailure(-1);
-  return (dreams: dreams.cast<String>(), splits: _splitsOf(json['splits']), usage: usage);
+  return (dreams: dreams.cast<String>(), splits: _splitsOf(json['splits']), usage: usage, lines: lines);
 }
 
 // The next turn in [x], or (null,) for the readings; null when it is
@@ -184,11 +189,16 @@ Future<MirrorAnswer> postMirror(
 /// usage not whole fails it only when [strictUsage] (usage.dart).
 Future<NextAnswer> postOpening(Uri server, String betaKey, Map<String, Object?> body, {bool strictUsage = true}) async {
   final json = await postJson(server, 'opening', betaKey, body, wait: chainWait);
-  if (json is! Map<String, Object?> || !setEquals(json.keys.toSet(), _nextKeys)) throw const ReadingFailure(-1);
+  if (json is! Map<String, Object?> || !setEquals(json.keys.toSet()..remove('state'), _nextKeys)) {
+    throw const ReadingFailure(-1);
+  }
+  // What the server's next call needs, where it composes the opening: kept whole, never read here.
+  final state = json['state'];
+  if (json.containsKey('state') && state is! Map<String, Object?>) throw const ReadingFailure(-1);
   final next = _nextOf(json['next']);
   final usage = usageOf(json['usage'], UsageRoute.opening, strict: strictUsage);
   if (next == null || usage == null) throw const ReadingFailure(-1);
-  return (next: next.$1, usage: usage);
+  return (next: next.$1, usage: usage, state: state as Map<String, Object?>?);
 }
 
 /// Sends [body] to [server]'s /correction; completes with the operations as
@@ -227,11 +237,11 @@ OpeningSend liveOpening({
   return OpeningSend(
     mirror: (body) async {
       final a = await postMirror(at(), betaKey, body, strictUsage: strictUsage);
-      return (dreams: a.dreams, splits: a.splits, usage: keepUsage ? a.usage : null);
+      return (dreams: a.dreams, splits: a.splits, usage: keepUsage ? a.usage : null, lines: a.lines);
     },
     next: (body) async {
       final a = await postOpening(at(), betaKey, body, strictUsage: strictUsage);
-      return (next: a.next, usage: keepUsage ? a.usage : null);
+      return (next: a.next, usage: keepUsage ? a.usage : null, state: a.state);
     },
     correct: (body) async {
       final a = await postCorrection(at(), betaKey, body, strictUsage: strictUsage);
@@ -390,7 +400,8 @@ final class Session extends ChangeNotifier {
     if (_closed) return;
     // One box per dream (D174); the dreams told stay what it was built from.
     _mirror = cutMirror(n.dreams, answer.dreams, answer.splits);
-    if (await _keep(Opening(mirror: _mirror, built: n.dreams), _plus(n.usage, answer.usage))) _to(Stage.mirror);
+    final opened = Opening(mirror: _mirror, built: n.dreams, lines: answer.lines);
+    if (await _keep(opened, _plus(n.usage, answer.usage))) _to(Stage.mirror);
   }
 
   // Keeps [opening] and [usage] in the night, and [dreams] with them. False
@@ -419,7 +430,7 @@ final class Session extends ChangeNotifier {
     _mirror = mirror;
     notifyListeners();
     if (mirror.any((d) => d.trim().isEmpty)) return;
-    await _keep(Opening(mirror: mirror, built: _night?.opening?.built), _night?.usage);
+    await _keep(Opening(mirror: mirror, built: _night?.opening?.built, lines: _night?.opening?.lines), _night?.usage);
   }
 
   /// Moves dream [i] up one place.
@@ -487,7 +498,7 @@ final class Session extends ChangeNotifier {
       if (_closed) return;
       final applied = applyOps(_mirror, utterance, answer.ops);
       if (!await _keep(
-        Opening(mirror: applied.dreams, built: _night?.opening?.built),
+        Opening(mirror: applied.dreams, built: _night?.opening?.built, lines: _night?.opening?.lines),
         _plus(_night?.usage, answer.usage),
       )) {
         return;
@@ -506,7 +517,7 @@ final class Session extends ChangeNotifier {
   Future<bool> looksRight() async {
     if (_busy || _stage != Stage.mirror || _mirror.any((d) => d.trim().isEmpty)) return false;
     await _once(() async {
-      if (!await _keep(Opening(), _night?.usage, dreams: _mirror, was: _was)) return;
+      if (!await _keep(Opening(lines: _night?.opening?.lines), _night?.usage, dreams: _mirror, was: _was)) return;
       await _askNext();
     });
     return true;
@@ -528,10 +539,16 @@ final class Session extends ChangeNotifier {
       // The order's first turn is always asked (O12); "readings" before it
       // is not an opening, and the night is not read without one (D170).
       if (o.turns.isEmpty) return _fail(LogEvent.openingFailed, [1, -4]);
-      if (await _keep(o, _plus(n.usage, answer.usage))) await _read();
+      if (await _keep(o.next(state: answer.state), _plus(n.usage, answer.usage))) await _read();
       return;
     }
-    if (await _keep(Opening(turns: [...o.turns, next]), _plus(n.usage, answer.usage))) _to(Stage.turn);
+    // A turn D composed a line for takes it, kept verbatim with its answer
+    // (C128-I item 1); where none, the register's stand-in shows (lineOf).
+    final composed = next.line ?? o.lines?.forTurn(next.kind);
+    final asked = composed == next.line ? next : Turn(next.kind, line: composed, image: next.image);
+    if (await _keep(o.next(turns: [...o.turns, asked], state: answer.state), _plus(n.usage, answer.usage))) {
+      _to(Stage.turn);
+    }
   }
 
   /// The dreamer's answer to the turn asked: false when it is blank. Said
@@ -554,7 +571,7 @@ final class Session extends ChangeNotifier {
     final o = _night!.opening!;
     final turns = [...o.turns];
     if (rest.trim().isNotEmpty) turns.last = turns.last.withAnswer(rest);
-    if (!await _keep(Opening(turns: turns, now: now), _night!.usage)) return;
+    if (!await _keep(o.next(turns: turns, now: now), _night!.usage)) return;
     return now ? _read() : _askNext();
   }
 
diff --git a/app/lib/readings/readings.dart b/app/lib/readings/readings.dart
index 6830bdf..526f09f 100644
--- a/app/lib/readings/readings.dart
+++ b/app/lib/readings/readings.dart
@@ -47,6 +47,7 @@ const _wait = Duration(seconds: 30);
 const chainWait = Duration(seconds: 290);
 final _betaShape = RegExp(r'^[A-Za-z0-9]{48}$');
 const _readingKeys = {'lens', 'text'};
+const _composedKeys = {'lens', 'text', 'kind', 'why'};
 const _answerKeys = {'readings', 'band', 'usage'};
 const _bandKeys = {'press', 'series'};
 const _seriesKeys = {'lens', 'text'};
@@ -62,6 +63,7 @@ Map<String, Object?> requestOf(Night night, List<String>? kept) => {
     final o => turnsOf(o),
   },
   'kept': ?kept,
+  'state': ?night.opening?.state,
 };
 
 /// [opening]'s answered turns, as a request holds them.
@@ -97,15 +99,25 @@ NightAnswer? _answerOf(Object? json, {required bool strict}) {
   final usage = usageOf(json['usage'], UsageRoute.reading, strict: strict);
   if (usage == null) return null;
   final list = json['readings'];
-  if (list is! List<Object?> || list.isEmpty || list.length > maxReadings) return null;
+  if (list is! List<Object?>) return null;
   final readings = <Reading>[];
   for (final r in list) {
-    if (r is! Map<String, Object?> || !setEquals(r.keys.toSet(), _readingKeys)) return null;
+    // A composed reading (the orchestration, D183) names its kind and its
+    // why-line; the stand-in's has neither and is a reading.
+    if (r is! Map<String, Object?>) return null;
+    final keys = r.keys.toSet();
+    if (!setEquals(keys, _readingKeys) && !setEquals(keys, _composedKeys)) return null;
     final lens = r['lens'];
     final text = r['text'];
-    if (lens is! int || lens < 0 || text is! String || text.isEmpty) return null;
-    readings.add(Reading(lens, text));
+    final why = r['why'];
+    final kind = keys.contains('kind') ? ReadingKind.values.where((k) => k.name == r['kind']).firstOrNull : ReadingKind.reading;
+    if (lens is! int || lens < 0 || text is! String || text.isEmpty || kind == null) return null;
+    if (why != null && (why is! String || why.trim().isEmpty)) return null;
+    readings.add(Reading(lens, text, kind: kind, why: why as String?));
   }
+  final arc = readings.indexWhere((r) => r.kind == ReadingKind.arc);
+  final others = readings.where((r) => r.kind != ReadingKind.arc).length;
+  if ((arc != -1 && arc != readings.length - 1) || others < 1 || others > maxReadings) return null;
   return (readings: readings, band: band, usage: usage);
 }
 
diff --git a/app/test/journal/journal_store_test.dart b/app/test/journal/journal_store_test.dart
index a945baa..c1ccbc8 100644
--- a/app/test/journal/journal_store_test.dart
+++ b/app/test/journal/journal_store_test.dart
@@ -120,14 +120,14 @@ void main() {
   });
 
   // docs/workflow.md (c); D155 item 2: a journal of an older version reads
-  // whole, as it was; a save rewrites only the night saved, as version 5.
-  for (final version in [1, 2, 3, 4]) {
+  // whole, as it was; a save rewrites only the night saved, as version 6.
+  for (final version in [1, 2, 3, 4, 5]) {
     test('a version-$version journal reads whole; one save rewrites one night', () async {
       final nights = nightsFromFixtures();
       await files.open();
       for (final n in nights) {
         final json = {...jsonDecode(utf8.decode(encodeNight(n))) as Map<String, Object?>, 'version': version};
-        json..remove('band')..remove('close')..remove('before');
+        if (version < 5) json..remove('band')..remove('close')..remove('before');
         if (version < 4) json.remove('opening');
         if (version < 3) json..remove('readings')..remove('usage');
         await files.write(JournalStore.fileOf(n.id), utf8.encode(jsonEncode(json)));
@@ -145,7 +145,7 @@ void main() {
       for (final n in nights) {
         final name = JournalStore.fileOf(n.id);
         if (n == nights[1]) {
-          expect(jsonDecode(utf8.decode(after[name]!))['version'], 5);
+          expect(jsonDecode(utf8.decode(after[name]!))['version'], 6);
         } else {
           expect(listEquals(after[name], before[name]), isTrue, reason: name);
         }
@@ -232,7 +232,7 @@ void main() {
     final (kept, old, damaged, loose) = ('1' * 32, '2' * 32, '3' * 32, '4' * 32);
     await files.write(JournalStore.fileOf(first.id), encodeNight(first.withEntries([Waiting(kept), Waiting(old, 64)])));
     final unreadable = utf8.decode(encodeNight(second.withEntries([Waiting(damaged)])));
-    final damagedBytes = utf8.encode(unreadable.replaceFirst('"version":5', '"version":6'));
+    final damagedBytes = utf8.encode(unreadable.replaceFirst('"version":6', '"version":7'));
     expect(decodeNight(damagedBytes), isNull);
     await files.write(JournalStore.fileOf(second.id), damagedBytes);
     for (final name in [
@@ -400,7 +400,7 @@ void main() {
       'night-${'b' * 32}.json': Uint8List.fromList([0xff, 0xfe, 0x00]),
       'night-${'c' * 32}.json': wrongId,
       // Under its own id, so only the damage (an unknown version) refuses it.
-      JournalStore.fileOf(third.id): utf8.encode(utf8.decode(encodeNight(third)).replaceFirst('"version":5', '"version":6')),
+      JournalStore.fileOf(third.id): utf8.encode(utf8.decode(encodeNight(third)).replaceFirst('"version":6', '"version":7')),
       // A version-5 close on a night not read (D171).
       JournalStore.fileOf(fourth.id): utf8.encode(utf8.decode(encodeNight(fourth)).replaceFirst('"close":null', '"close":{}')),
     };
diff --git a/app/test/journal/night_test.dart b/app/test/journal/night_test.dart
index 71110c3..0d779af 100644
--- a/app/test/journal/night_test.dart
+++ b/app/test/journal/night_test.dart
@@ -1,6 +1,6 @@
-// A night and its file format: version 5 written, versions 1 to 4 still
-// read (D49 b; D92, D93 Q2; D155 item 2; D164 item 2; D171;
-// docs/workflow.md (c)).
+// A night and its file format: version 6 written, versions 1 to 5 still
+// read (D49 b; D92, D93 Q2; D155 item 2; D164 item 2; D171; the
+// orchestration, D182, D183; docs/workflow.md (c)).
 import 'dart:convert';
 import 'dart:math';
 import 'dart:typed_data';
@@ -15,11 +15,20 @@ Map<String, Object?> fields(Night n) =>
 
 Uint8List bytesOf(Map<String, Object?> json) => utf8.encode(jsonEncode(json));
 
-/// The night as a file of [version] held it: no band, close or before
-/// (version 5), readings with no kind; no opening before version 4, no
-/// readings or usage before version 3.
+/// The night as a file of [version] held it: no why-line, opening lines or
+/// state before version 6; no band, close or before (version 5), readings
+/// with no kind; no opening before version 4, no readings or usage before
+/// version 3.
 Map<String, Object?> asVersion(Night n, int version) {
-  final json = {...fields(n), 'version': version}..remove('band')..remove('close')..remove('before');
+  final json = {...fields(n), 'version': version};
+  if (version < 6) {
+    if (json['readings'] case final List<Object?> r) {
+      json['readings'] = [for (final x in r) {...x! as Map<String, Object?>}..remove('why')];
+    }
+    if (json['opening'] case final Map<String, Object?> o) json['opening'] = {...o}..remove('lines')..remove('state');
+  }
+  if (version == 5) return json;
+  json..remove('band')..remove('close')..remove('before');
   if (json['readings'] case final List<Object?> r) {
     json['readings'] = [for (final x in r) {...x! as Map<String, Object?>}..remove('kind')];
   }
@@ -41,12 +50,19 @@ Uint8List versionThree(Night n) => bytesOf(asVersion(n, 3));
 /// The night as a version-4 file held it: version 4, nothing of the close.
 Uint8List versionFour(Night n) => bytesOf(asVersion(n, 4));
 
+/// The night as a version-5 file held it: version 5, no why-line, no opening lines or state.
+Uint8List versionFive(Night n) => bytesOf(asVersion(n, 5));
+
 /// The keys version 5 adds, null on a night read from an older file.
 const closeKeys = {'band', 'close', 'before'};
 
-/// [saved]'s readings are [old]'s, each now of the kind `reading`.
-void sameReadings(Object? saved, Object? old) => expect(
-    saved, old == null ? isNull : [for (final r in old as List<Object?>) {...r! as Map<String, Object?>, 'kind': 'reading'}]);
+/// [saved]'s readings are [old]'s, each now of the kind `reading`, with no why-line.
+void sameReadings(Object? saved, Object? old) => expect(saved,
+    old == null ? isNull : [for (final r in old as List<Object?>) {...r! as Map<String, Object?>, 'kind': 'reading', 'why': null}]);
+
+/// [saved]'s opening is [old]'s, with no lines and no state.
+void sameOpening(Object? saved, Object? old) =>
+    expect(saved, old == null ? isNull : {...old as Map<String, Object?>, 'lines': null, 'state': null});
 
 /// An opening made up for the tests: placeholders, never a dreamer's words.
 Opening opening({bool answered = true}) => Opening(turns: [
@@ -80,14 +96,14 @@ void main() {
     }
   });
 
-  test('the file holds exactly the version-5 fields', () {
+  test('the file holds exactly the version-6 fields', () {
     final n = nightsFromFixtures().first;
     final json = fields(n);
     expect(json.keys.toSet(), {
       'version', 'id', 'firstRecorded', 'date', 'closes', 'lang', 'name', 'dreams', 'readings', 'usage', 'opening',
       'band', 'close', 'before',
     });
-    expect(json['version'], 5);
+    expect(json['version'], 6);
     expect(json['readings'], isNull);
     expect(json['opening'], isNull);
     expect(json['usage'], isNull);
@@ -104,7 +120,7 @@ void main() {
 
   // docs/workflow.md (c): the old format loads, and the new one loses
   // nothing; every night, dream and field counted before and after.
-  test('every version-1 night reads whole and saves as version 5', () {
+  test('every version-1 night reads whole and saves as version 6', () {
     final nights = nightsFromFixtures();
     var dreams = 0;
     for (final n in nights) {
@@ -113,7 +129,7 @@ void main() {
       expect(read, n);
       expect(read!.readings, isNull);
       final saved = fields(read);
-      expect(saved['version'], 5);
+      expect(saved['version'], 6);
       expect(saved.keys.toSet(), {...old.keys, 'readings', 'usage', 'opening', ...closeKeys});
       expect(saved['readings'], isNull);
       expect(saved['usage'], isNull);
@@ -135,7 +151,7 @@ void main() {
   // docs/workflow.md (c), D155 item 2: every version-2 night, waiting
   // recordings among its dreams, reads whole and unread, and saves as
   // version 4 losing nothing; every night, dream and field counted.
-  test('every version-2 night reads whole, unread, and saves as version 5', () {
+  test('every version-2 night reads whole, unread, and saves as version 6', () {
     final nights = [
       for (final (i, n) in nightsFromFixtures().indexed)
         i.isEven ? n : n.withEntries([...n.entries, Waiting(audioA, 2 * i)]),
@@ -149,7 +165,7 @@ void main() {
       expect(read, n);
       expect(read!.readings, isNull);
       final saved = fields(read);
-      expect(saved['version'], 5);
+      expect(saved['version'], 6);
       expect(saved.keys.toSet(), {...old.keys, 'readings', 'usage', 'opening', ...closeKeys});
       expect(saved['opening'], isNull);
       for (final key in closeKeys) {
@@ -170,7 +186,7 @@ void main() {
   // docs/workflow.md (c), D164 item 2: every version-3 night, read or not,
   // with its calls or not, reads whole and saves as version 4 with no
   // opening, losing nothing; every night, dream, reading and call counted.
-  test('every version-3 night reads whole and saves as version 5', () {
+  test('every version-3 night reads whole and saves as version 6', () {
     final nights = [
       for (final (i, n) in nightsFromFixtures().indexed)
         switch (i % 3) {
@@ -188,7 +204,7 @@ void main() {
       expect(back!.opening, isNull);
       expect(back.readings?.map((r) => r.kind).toSet() ?? {ReadingKind.reading}, {ReadingKind.reading});
       final saved = fields(back);
-      expect(saved['version'], 5);
+      expect(saved['version'], 6);
       expect(saved.keys.toSet(), {...old.keys, 'opening', ...closeKeys});
       expect(saved['opening'], isNull);
       for (final key in closeKeys) {
@@ -211,9 +227,9 @@ void main() {
 
   // docs/workflow.md (c), D171: every version-4 night, read with its
   // readings, calls and opening, waiting on a recording, opened at its
-  // mirror or not opened, reads whole and saves as version 5 with nothing
+  // mirror or not opened, reads whole and saves as version 6 with nothing
   // of the close; every night, dream, reading, call and turn counted.
-  test('every version-4 night reads whole and saves as version 5', () {
+  test('every version-4 night reads whole and saves as version 6', () {
     final mirror = Opening(mirror: ['[m]'], built: ['[a]']);
     final nights = [
       for (final (i, n) in nightsFromFixtures().indexed)
@@ -236,15 +252,16 @@ void main() {
       expect(back.close, isNull);
       expect(back.before, isNull);
       final saved = fields(back);
-      expect(saved['version'], 5);
+      expect(saved['version'], 6);
       expect(saved.keys.toSet(), {...old.keys, ...closeKeys});
       for (final key in closeKeys) {
         expect(saved[key], isNull);
       }
-      for (final key in old.keys.where((k) => k != 'version' && k != 'readings')) {
+      for (final key in old.keys.where((k) => k != 'version' && k != 'readings' && k != 'opening')) {
         expect(saved[key], old[key], reason: '${n.id} $key');
       }
       sameReadings(saved['readings'], old['readings']);
+      sameOpening(saved['opening'], old['opening']);
       expect(decodeNight(encodeNight(back)), n);
       dreams += back.dreams.length;
       waiting += back.entries.whereType<Waiting>().length;
@@ -262,6 +279,94 @@ void main() {
     expect(decodeNight(versionFour(nights[2]))!.opening, mirror);
   });
 
+  // docs/workflow.md (c), D182, D183: every version-5 night (read with its
+  // readings of each kind, its band and close; opened at its mirror; in
+  // progress; unread) reads whole and saves as version 6 with no why-line,
+  // no lines and no state; every night, dream, reading, call, turn and
+  // invitation counted before and after.
+  test('every version-5 night reads whole and saves as version 6', () {
+    final mirror = Opening(mirror: ['[m]'], built: ['[a]']);
+    final kinds = [Reading(0, '[one]'), Reading(4, '[no]', kind: ReadingKind.decline), Reading(1, '[arc]', kind: ReadingKind.arc)];
+    final close = Close(asked: [Asked(AskKind.response, answer: '[r]'), Asked(AskKind.night)], last: DateTime.utc(2026, 10, 12, 8));
+    final nights = [
+      for (final (i, n) in nightsFromFixtures().indexed)
+        switch (i) {
+          0 => n.withOpening(opening(), usage: [call()]).withReadings(kinds, usage: [call(), call(7)], band: Band(press: '[p]')).withClose(close),
+          1 => n.withEntries([...n.entries, Waiting(audioA, 64)]),
+          2 => n.withOpening(mirror, usage: [call(3)]),
+          3 => n.withOpening(opening(answered: false)),
+          _ => n,
+        },
+    ];
+    var (dreams, kept, calls, turns, asked) = (0, 0, 0, 0, 0);
+    for (final n in nights) {
+      final old = jsonDecode(utf8.decode(versionFive(n))) as Map<String, Object?>;
+      expect(old['version'], 5);
+      final back = decodeNight(versionFive(n));
+      expect(back, n);
+      final saved = fields(back!);
+      expect(saved['version'], 6);
+      expect(saved.keys.toSet(), old.keys.toSet());
+      for (final key in old.keys.where((k) => k != 'version' && k != 'readings' && k != 'opening')) {
+        expect(saved[key], old[key], reason: '${n.id} $key');
+      }
+      expect(saved['readings'], switch (old['readings']) {
+        null => isNull,
+        final List<Object?> r => [for (final x in r) {...x! as Map<String, Object?>, 'why': null}],
+        _ => fail('readings'),
+      });
+      sameOpening(saved['opening'], old['opening']);
+      expect(decodeNight(encodeNight(back)), n);
+      dreams += back.dreams.length;
+      kept += back.readings?.length ?? 0;
+      calls += back.usage?.length ?? 0;
+      turns += back.opening?.turns.length ?? 0;
+      asked += back.close?.asked.length ?? 0;
+    }
+    expect(nights.length, inventedNights().length);
+    expect(dreams, inventedNights().fold<int>(0, (sum, n) => sum + n.dreams.length));
+    expect((kept, calls, turns, asked), (3, 3, 6, 2));
+    expect(decodeNight(versionFive(nights[0]))!.readings, kinds);
+  });
+
+  test('version 6: why-line, arc after three, lines and state kept', () {
+    final lines = OpeningLines(w1: '[w1]', mp21: '[mp21]');
+    final state = {'seed': 3, 'images': null, 'judged': <Object?>[]};
+    final o = Opening(turns: [Turn(TurnKind.stoodOut, line: '[w1]', answer: '[a]')], lines: lines, state: state);
+    final four = [
+      Reading(0, '[one]', why: '[why one]'),
+      Reading(1, '[two]', why: '[why two]'),
+      Reading(2, '[three]', kind: ReadingKind.decline),
+      Reading(6, '[arc]', kind: ReadingKind.arc, why: '[why arc]'),
+    ];
+    final n = nightsFromFixtures().first.withOpening(o).withReadings(four, band: Band());
+    final json = fields(n);
+    expect((json['opening'] as Map<String, Object?>)['lines'], {'W1': '[w1]', 'W3': null, 'W4': null, 'MP21': '[mp21]', 'MP22': null, 'W17': null});
+    expect((json['opening'] as Map<String, Object?>)['state'], state);
+    expect((json['readings'] as List<Object?>).first, {'lens': 0, 'text': '[one]', 'kind': 'reading', 'why': '[why one]'});
+    final back = decodeNight(encodeNight(n))!;
+    expect(back, n);
+    expect(back.opening!.lines!.forTurn(TurnKind.stoodOut), '[w1]');
+    expect(back.opening!.lines!.forAsk(AskKind.response), '[mp21]');
+    expect(back.opening!.state, state);
+    // Four readings with no arc among them, or a blank why-line, are not a night.
+    expect(() => nightsFromFixtures().first.withReadings([...four.take(3), Reading(5, '[x]')]), throwsArgumentError);
+    expect(() => Reading(0, '[x]', why: ' '), throwsArgumentError);
+    final good = fields(n);
+    for (final (i, bad) in <Map<String, Object?>>[
+      {...good, 'readings': [{'lens': 0, 'text': '[x]', 'kind': 'reading'}]},
+      {...good, 'readings': [{'lens': 0, 'text': '[x]', 'kind': 'reading', 'why': ''}]},
+      {...good, 'opening': {...good['opening']! as Map<String, Object?>, 'lines': {'W1': '[w1]'}}},
+      {...good, 'opening': {...good['opening']! as Map<String, Object?>, 'lines': {...lines.toJson(), 'W1': ' '}}},
+      {...good, 'opening': {...good['opening']! as Map<String, Object?>, 'state': '[s]'}},
+      // A version-5 file never held them: its readings, or its opening's lines alone.
+      {...good, 'version': 5},
+      {...asVersion(n, 5), 'opening': good['opening']},
+    ].indexed) {
+      expect(decodeNight(bytesOf(bad)), isNull, reason: 'case $i');
+    }
+  });
+
   test('an opening in a version-1, 2 or 3 file is refused', () {
     final json = asVersion(nightsFromFixtures().first.withOpening(opening()), 4);
     for (final version in [1, 2, 3]) {
@@ -281,6 +386,8 @@ void main() {
         {'kind': 'bridge', 'line': null, 'image': '[image]', 'answer': null},
       ],
       'now': false,
+      'lines': null,
+      'state': null,
     });
     final read = decodeNight(encodeNight(n))!;
     expect(read, n);
@@ -294,7 +401,8 @@ void main() {
   test('the mirror being corrected is kept, and only before any turn', () {
     final mirror = Opening(mirror: ['[one]', '[two]']);
     final n = nightsFromFixtures().first.withOpening(mirror);
-    expect(fields(n)['opening'], {'mirror': ['[one]', '[two]'], 'built': null, 'turns': <Object?>[], 'now': false});
+    expect(fields(n)['opening'],
+        {'mirror': ['[one]', '[two]'], 'built': null, 'turns': <Object?>[], 'now': false, 'lines': null, 'state': null});
     expect(decodeNight(encodeNight(n)), n);
     expect(() => Opening(mirror: ['[one]'], turns: [Turn(TurnKind.stoodOut)]),
         throwsA(isA<ArgumentError>().having((e) => e.message, 'message', 'mirror')));
@@ -307,7 +415,14 @@ void main() {
   test('the mirror keeps its built-from dreams through its file', () {
     final built = Opening(mirror: ['[one]', '[two]'], built: ['[a]', '[b]']);
     final n = nightsFromFixtures().first.withOpening(built);
-    expect(fields(n)['opening'], {'mirror': ['[one]', '[two]'], 'built': ['[a]', '[b]'], 'turns': <Object?>[], 'now': false});
+    expect(fields(n)['opening'], {
+      'mirror': ['[one]', '[two]'],
+      'built': ['[a]', '[b]'],
+      'turns': <Object?>[],
+      'now': false,
+      'lines': null,
+      'state': null,
+    });
     final read = decodeNight(encodeNight(n))!;
     expect(read, n);
     expect(read.opening!.built, ['[a]', '[b]']);
@@ -327,7 +442,7 @@ void main() {
     final read = decodeNight(bytesOf({...good, 'opening': x}))!;
     expect(read.opening, Opening(mirror: ['[x]']));
     expect(read.opening!.built, isNull);
-    expect(fields(read)['opening'], {...x, 'built': null});
+    expect(fields(read)['opening'], {...x, 'built': null, 'lines': null, 'state': null});
   });
 
   test('a read night keeps its opening beside its readings', () {
@@ -419,9 +534,9 @@ void main() {
   test('a read night keeps its readings, in order, through its file', () {
     final n = nightsFromFixtures().first.withReadings(readings);
     expect(fields(n)['readings'], [
-      {'lens': 0, 'text': '[one]', 'kind': 'reading'},
-      {'lens': 4, 'text': '[two]', 'kind': 'reading'},
-      {'lens': 1, 'text': '[three]', 'kind': 'reading'},
+      {'lens': 0, 'text': '[one]', 'kind': 'reading', 'why': null},
+      {'lens': 4, 'text': '[two]', 'kind': 'reading', 'why': null},
+      {'lens': 1, 'text': '[three]', 'kind': 'reading', 'why': null},
     ]);
     final read = decodeNight(encodeNight(n))!;
     expect(read, n);
@@ -496,11 +611,12 @@ void main() {
   });
 
   test('misshapen readings decode to null', () {
-    final good = fields(nightsFromFixtures().first);
+    final good = asVersion(nightsFromFixtures().first, 5);
     const k = 'kind';
     for (final (i, r) in <Object?>[
       <Object?>[],
       [for (var k = 0; k < 4; k++) {'lens': k, 'text': '[x]', 'kind': 'reading'}],
+      [for (var k = 0; k < 5; k++) {'lens': k, 'text': '[x]', 'kind': k == 4 ? 'arc' : 'reading'}],
       [{'lens': -1, 'text': '[x]', k: 'reading'}],
       [{'lens': 1.0, 'text': '[x]', k: 'reading'}],
       [{'lens': '1', 'text': '[x]', k: 'reading'}],
@@ -561,9 +677,9 @@ void main() {
     final round = n.withReadings([no, readings[1], arc]);
     expect(decodeNight(encodeNight(round)), round);
     expect(fields(round)['readings'], [
-      {'lens': 2, 'text': '[no]', 'kind': 'decline'},
-      {'lens': 4, 'text': '[two]', 'kind': 'reading'},
-      {'lens': 3, 'text': '[arc]', 'kind': 'arc'},
+      {'lens': 2, 'text': '[no]', 'kind': 'decline', 'why': null},
+      {'lens': 4, 'text': '[two]', 'kind': 'reading', 'why': null},
+      {'lens': 3, 'text': '[arc]', 'kind': 'arc', 'why': null},
     ]);
   });
 
@@ -638,7 +754,7 @@ void main() {
     );
   });
 
-  test('not a night of version 1 to 5: null', () {
+  test('not a night of version 1 to 6: null', () {
     final good = fields(nightsFromFixtures().first);
     Map<String, Object?> without(String key) => {...good}..remove(key);
     Map<String, Object?> with_(String key, Object? value) => {...good, key: value};
@@ -650,7 +766,7 @@ void main() {
       bytesOf(without('dreams')),
       bytesOf(with_('extra', 1)),
       bytesOf(with_('version', 0)),
-      bytesOf(with_('version', 6)),
+      bytesOf(with_('version', 7)),
       bytesOf(with_('version', 4)),
       bytesOf(without('readings')),
       bytesOf(without('usage')),
@@ -662,7 +778,7 @@ void main() {
       // The version check itself: the version-2 keys, so only an unknown
       // version can refuse them (the cases above fail the key set first).
       bytesOf({...two, 'version': 0}),
-      bytesOf({...two, 'version': 6}),
+      bytesOf({...two, 'version': 7}),
       bytesOf(with_('id', 'ABC')),
       bytesOf(with_('firstRecorded', '2026-10-12T06:40:00.000')),
       bytesOf(with_('firstRecorded', 'tomorrow')),
diff --git a/app/test/journal/pages/journal_page_test.dart b/app/test/journal/pages/journal_page_test.dart
index fda2709..8825aba 100644
--- a/app/test/journal/pages/journal_page_test.dart
+++ b/app/test/journal/pages/journal_page_test.dart
@@ -700,8 +700,8 @@ void main() {
           return (readings: [Reading(0, '[STAND-IN · 1]')], band: Band(), usage: null);
         },
         openNight: OpeningSend(
-          mirror: (body) async => (dreams: n.dreams, splits: const <MirrorSplit>[], usage: null),
-          next: (body) async => (next: Turn(TurnKind.stoodOut), usage: null),
+          mirror: (body) async => (dreams: n.dreams, splits: const <MirrorSplit>[], usage: null, lines: null),
+          next: (body) async => (next: Turn(TurnKind.stoodOut), usage: null, state: null),
         ),
       ),
     );
@@ -738,9 +738,9 @@ void main() {
         openNight: OpeningSend(
           mirror: (body) async {
             sent.add('mirror');
-            return (dreams: (body['dreams']! as List<Object?>).cast<String>(), splits: const <MirrorSplit>[], usage: null);
+            return (dreams: (body['dreams']! as List<Object?>).cast<String>(), splits: const <MirrorSplit>[], usage: null, lines: null);
           },
-          next: (body) async => (next: Turn(TurnKind.stoodOut), usage: null),
+          next: (body) async => (next: Turn(TurnKind.stoodOut), usage: null, state: null),
         ),
       ),
     );
@@ -776,8 +776,8 @@ void main() {
         read: isRead,
         readNight: (body) async => (readings: long, band: Band(), usage: null),
         openNight: OpeningSend(
-          mirror: (body) async => (dreams: (body['dreams']! as List<Object?>).cast<String>(), splits: const <MirrorSplit>[], usage: null),
-          next: (body) async => (next: Turn(TurnKind.stoodOut), usage: null),
+          mirror: (body) async => (dreams: (body['dreams']! as List<Object?>).cast<String>(), splits: const <MirrorSplit>[], usage: null, lines: null),
+          next: (body) async => (next: Turn(TurnKind.stoodOut), usage: null, state: null),
         ),
         reflectNight: (_) async => (text: '[r]', quotes: const <Quote>[], usage: null),
       ),
@@ -817,8 +817,8 @@ void main() {
         read: isRead,
         readNight: (body) async => (readings: [Reading(0, '[STAND-IN · 1]')], band: Band(), usage: null),
         openNight: OpeningSend(
-          mirror: (body) async => (dreams: (body['dreams']! as List<Object?>).cast<String>(), splits: const <MirrorSplit>[], usage: null),
-          next: (body) async => (next: Turn(TurnKind.stoodOut), usage: null),
+          mirror: (body) async => (dreams: (body['dreams']! as List<Object?>).cast<String>(), splits: const <MirrorSplit>[], usage: null, lines: null),
+          next: (body) async => (next: Turn(TurnKind.stoodOut), usage: null, state: null),
         ),
       ),
     );
@@ -866,9 +866,9 @@ void main() {
         openNight: OpeningSend(
           mirror: (body) async {
             sent.add('mirror');
-            return (dreams: (body['dreams']! as List<Object?>).cast<String>(), splits: const <MirrorSplit>[], usage: null);
+            return (dreams: (body['dreams']! as List<Object?>).cast<String>(), splits: const <MirrorSplit>[], usage: null, lines: null);
           },
-          next: (body) async => (next: Turn(TurnKind.stoodOut), usage: null),
+          next: (body) async => (next: Turn(TurnKind.stoodOut), usage: null, state: null),
         ),
       ),
     );
diff --git a/app/test/journal/pages/night_page_test.dart b/app/test/journal/pages/night_page_test.dart
index 8ae12a1..0fe33a7 100644
--- a/app/test/journal/pages/night_page_test.dart
+++ b/app/test/journal/pages/night_page_test.dart
@@ -987,11 +987,11 @@ void main() {
       send: OpeningSend(
         mirror: (body) async {
           sent.add('mirror');
-          return (dreams: (body['dreams']! as List<Object?>).cast<String>(), splits: const <MirrorSplit>[], usage: null);
+          return (dreams: (body['dreams']! as List<Object?>).cast<String>(), splits: const <MirrorSplit>[], usage: null, lines: null);
         },
         next: (body) async {
           sent.add('opening');
-          return (next: Turn(TurnKind.stoodOut), usage: null);
+          return (next: Turn(TurnKind.stoodOut), usage: null, state: null);
         },
       ),
       reader: Reader((body) async {
diff --git a/app/test/readings/close_test.dart b/app/test/readings/close_test.dart
index c6db06d..3f8769d 100644
--- a/app/test/readings/close_test.dart
+++ b/app/test/readings/close_test.dart
@@ -257,6 +257,20 @@ void main() {
       expect(c.marks, isEmpty);
     });
 
+    // The orchestration (D182): an invitation D composed a line for takes
+    // it, kept with its answer; one with none keeps the stand-in (null).
+    test('each invitation takes the line D composed, kept', () async {
+      final lines = OpeningLines(mp21: '[mp21]', w17: '[w17]');
+      final composed = Opening(turns: opening.turns, now: opening.now, lines: lines);
+      expect(await journal.keepReadings(nights[0].id, readings, opening: composed, band: band), isTrue);
+      final s = await session();
+      expect(await s.answer('[r]'), isTrue);
+      expect((await closeOf()).asked, [Asked(AskKind.response, line: '[mp21]', answer: '[r]'), Asked(AskKind.night)]);
+      tick();
+      expect(await s.answer('[n]'), isTrue);
+      expect((await closeOf()).asked.last, Asked(AskKind.waking, line: '[w17]'));
+    });
+
     test('Next moves on with no answer, at each invitation', () async {
       await readIt();
       final s = await session();
diff --git a/app/test/readings/correction_test.dart b/app/test/readings/correction_test.dart
index 62a3d77..b9e461b 100644
--- a/app/test/readings/correction_test.dart
+++ b/app/test/readings/correction_test.dart
@@ -1059,8 +1059,8 @@ void main() {
       journal: journal,
       id: n.id,
       send: OpeningSend(
-        mirror: (body) async => (dreams: body['dreams']! as List<String>, splits: const <MirrorSplit>[], usage: null),
-        next: (body) async => (next: Turn(TurnKind.stoodOut), usage: null),
+        mirror: (body) async => (dreams: body['dreams']! as List<String>, splits: const <MirrorSplit>[], usage: null, lines: null),
+        next: (body) async => (next: Turn(TurnKind.stoodOut), usage: null, state: null),
         correct: withCorrect
             ? (body) async {
                 sent.add(body);
diff --git a/app/test/readings/interpretation_page_test.dart b/app/test/readings/interpretation_page_test.dart
index 0be95d8..af53d92 100644
--- a/app/test/readings/interpretation_page_test.dart
+++ b/app/test/readings/interpretation_page_test.dart
@@ -99,12 +99,12 @@ void main() {
 
   // The mirror read back as sent: the stand-in's way (Part 4).
   Future<void> mirror(WidgetTester tester) async {
-    server.answer((dreams: n.dreams, splits: const <MirrorSplit>[], usage: null));
+    server.answer((dreams: n.dreams, splits: const <MirrorSplit>[], usage: null, lines: null));
     await tester.pumpAndSettle();
   }
 
   Future<void> next(WidgetTester tester, Turn? turn) async {
-    server.answer((next: turn, usage: null));
+    server.answer((next: turn, usage: null, state: null));
     await tester.pumpAndSettle();
   }
 
@@ -192,7 +192,7 @@ void main() {
     final told = n.dreams.single;
     final at = told.indexOf(' ', told.indexOf(' ') + 1);
     final phrase = told.substring(at + 1);
-    server.answer((dreams: n.dreams, splits: [(recording: 0, starts: [phrase])], usage: null));
+    server.answer((dreams: n.dreams, splits: [(recording: 0, starts: [phrase])], usage: null, lines: null));
     await tester.pumpAndSettle();
     expect(find.text(Lines.W6.text(Lang.en)), findsOneWidget);
     for (final (i, d) in [told.substring(0, at), phrase].indexed) {
@@ -620,7 +620,7 @@ void main() {
     await open(tester);
     await tester.tap(find.byKey(BackControl.buttonKey));
     await tester.pumpAndSettle();
-    server.answer((dreams: n.dreams, splits: const <MirrorSplit>[], usage: null));
+    server.answer((dreams: n.dreams, splits: const <MirrorSplit>[], usage: null, lines: null));
     await tester.pumpAndSettle();
     expect(tester.takeException(), isNull);
     expect((await h.journal.night(n.id))!.opening, isNull);
diff --git a/app/test/readings/opening_test.dart b/app/test/readings/opening_test.dart
index 393f909..1ecd950 100644
--- a/app/test/readings/opening_test.dart
+++ b/app/test/readings/opening_test.dart
@@ -411,8 +411,9 @@ void main() {
             dreams: [for (final d in body['dreams']! as List<Object?>) '[mirrored] $d'],
             splits: const <MirrorSplit>[],
             usage: mirrorUsage,
+            lines: null,
           )),
-          next: (body) => step('opening', body, () => (next: script.removeAt(0), usage: openingUsage)),
+          next: (body) => step('opening', body, () => (next: script.removeAt(0), usage: openingUsage, state: null)),
         ),
         reader: Reader((body) => step('reading', body, () => (readings: readings, band: band, usage: null)), () async => null),
         capture: (night, text) async {
@@ -454,9 +455,10 @@ void main() {
               dreams: n.dreams,
               splits: [(recording: 0, starts: [first, second])],
               usage: null,
+              lines: null,
             );
           },
-          next: (body) async => (next: Turn(TurnKind.stoodOut), usage: null),
+          next: (body) async => (next: Turn(TurnKind.stoodOut), usage: null, state: null),
         ),
         reader: Reader((body) async => (readings: readings, band: band, usage: null), () async => null),
       );
@@ -704,8 +706,8 @@ void main() {
         journal: journal,
         id: nights[0].id,
         send: OpeningSend(
-          mirror: (body) async => (dreams: nights[0].dreams, splits: const <MirrorSplit>[], usage: null),
-          next: (body) async => (next: Turn(TurnKind.stoodOut), usage: null),
+          mirror: (body) async => (dreams: nights[0].dreams, splits: const <MirrorSplit>[], usage: null, lines: null),
+          next: (body) async => (next: Turn(TurnKind.stoodOut), usage: null, state: null),
         ),
         reader: Reader(liveReading(betaKey: beta, server: '${server.url}'), () async => null),
       );
@@ -832,8 +834,8 @@ void main() {
         journal: broken,
         id: nights[0].id,
         send: OpeningSend(
-          mirror: (body) async => (dreams: nights[0].dreams, splits: const <MirrorSplit>[], usage: null),
-          next: (body) async => (next: Turn(TurnKind.stoodOut), usage: null),
+          mirror: (body) async => (dreams: nights[0].dreams, splits: const <MirrorSplit>[], usage: null, lines: null),
+          next: (body) async => (next: Turn(TurnKind.stoodOut), usage: null, state: null),
         ),
         reader: Reader((body) async {
           files.failing = true;
@@ -986,10 +988,10 @@ void main() {
           journal: journal,
           id: nights[0].id,
           send: OpeningSend(
-            mirror: (body) async => (dreams: nights[0].dreams, splits: const <MirrorSplit>[], usage: null),
+            mirror: (body) async => (dreams: nights[0].dreams, splits: const <MirrorSplit>[], usage: null, lines: null),
             next: (body) async {
               asks.add(body);
-              return (next: script.removeAt(0), usage: null);
+              return (next: script.removeAt(0), usage: null, state: null);
             },
           ),
           reader: Reader((body) async => (readings: readings, band: band, usage: null), () => keptFor(life)),
diff --git a/app/test/readings/orchestration_test.dart b/app/test/readings/orchestration_test.dart
new file mode 100644
index 0000000..7e2458b
--- /dev/null
+++ b/app/test/readings/orchestration_test.dart
@@ -0,0 +1,210 @@
+// The opening and the readings composed by our server (the orchestration
+// plan's Task 14; D182, D183): D's lines come with the mirror and are kept;
+// a turn D composed a line for takes it; the server's state is kept whole
+// and sent back; a composed reading carries its kind and why-line, shown
+// plainly under W12 (TO TRY). Every word here is a placeholder (R2).
+import 'dart:convert';
+import 'dart:math';
+
+import 'package:flutter_test/flutter_test.dart';
+import 'package:souldreams/journal/journal.dart';
+import 'package:souldreams/journal/journal_store.dart';
+import 'package:souldreams/journal/night.dart';
+import 'package:souldreams/journal/pages/night_page.dart' show readingLabel, readingText;
+import 'package:souldreams/readings/opening.dart';
+import 'package:souldreams/readings/readings.dart';
+import 'package:souldreams/words/lines.g.dart';
+
+import '../fixtures.dart';
+import '../journal/memory_journal_files.dart';
+import '../journal/zones.dart';
+import 'readings_test.dart' show FakeServer, band;
+
+const _lines = {'W1': '[w1]', 'W3': null, 'W4': '[w4]', 'MP21': '[mp21]', 'MP22': null, 'W17': null};
+const _state = {'seed': 3, 'judged': <Object?>[]};
+
+void main() {
+  final beta = 'Ab0' * 16;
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
+  group('our server', () {
+    late FakeServer server;
+    setUp(() async {
+      server = await FakeServer.start();
+      addTearDown(server.stop);
+    });
+
+    test("the mirror's lines: read whole, or the mirror is -1", () async {
+      server.reply = jsonEncode({
+        'dreams': ['[a]'],
+        'usage': [],
+        'lines': _lines,
+      });
+      final answer = await postMirror(server.url, beta, {
+        'dreams': ['[a]'],
+      });
+      expect(answer.lines, OpeningLines(w1: '[w1]', w4: '[w4]', mp21: '[mp21]'));
+      for (final bad in [
+        {'W1': '[w1]'},
+        {..._lines, 'W1': ' '},
+        {..._lines, 'W1': 7},
+      ]) {
+        server.reply = jsonEncode({
+          'dreams': ['[a]'],
+          'usage': [],
+          'lines': bad,
+        });
+        expect(
+          await failure(
+            postMirror(server.url, beta, {
+              'dreams': ['[a]'],
+            }),
+          ),
+          -1,
+          reason: '$bad',
+        );
+      }
+      server.reply = jsonEncode({
+        'dreams': ['[a]'],
+        'usage': [],
+      });
+      expect(
+        (await postMirror(server.url, beta, {
+          'dreams': ['[a]'],
+        })).lines,
+        isNull,
+      );
+    });
+
+    test("a turn's state: an object kept whole, else -1", () async {
+      final next = {'kind': 'stance', 'line': null, 'image': null};
+      server.reply = jsonEncode({'next': next, 'usage': [], 'state': _state});
+      expect((await postOpening(server.url, beta, {})).state, _state);
+      server.reply = jsonEncode({'next': next, 'usage': [], 'state': '[s]'});
+      expect(await failure(postOpening(server.url, beta, {})), -1);
+    });
+
+    test('composed readings: kind, why-line, an arc after three', () async {
+      Map<String, Object?> r(int lens, String kind, [String? why = '[why]']) => {
+        'lens': lens,
+        'text': '[t$lens]',
+        'kind': kind,
+        'why': why,
+      };
+      server.reply = jsonEncode({
+        'readings': [r(0, 'reading'), r(1, 'decline', null), r(2, 'reading'), r(6, 'arc')],
+        'band': band,
+        'usage': [],
+      });
+      final read = await postReading(server.url, beta, {});
+      expect(read.readings, [
+        Reading(0, '[t0]', why: '[why]'),
+        Reading(1, '[t1]', kind: ReadingKind.decline),
+        Reading(2, '[t2]', why: '[why]'),
+        Reading(6, '[t6]', kind: ReadingKind.arc, why: '[why]'),
+      ]);
+      for (final bad in [
+        [r(0, 'reading'), r(1, 'reading'), r(2, 'reading'), r(3, 'reading')],
+        [r(6, 'arc'), r(0, 'reading')],
+        [r(0, 'reading', ' ')],
+        [
+          {'lens': 0, 'text': '[t]', 'kind': 'reading'},
+        ],
+        [r(0, 'press')],
+      ]) {
+        server.reply = jsonEncode({'readings': bad, 'band': band, 'usage': []});
+        expect(await failure(postReading(server.url, beta, {})), -1, reason: '$bad');
+      }
+    });
+  });
+
+  group('a session', () {
+    late Journal journal;
+    late List<Night> nights;
+    late List<(String, Map<String, Object?>)> sent;
+    late List<({Turn? next, Map<String, Object?>? state})> script;
+
+    setUp(() async {
+      final store = await JournalStore.open(MemoryJournalFiles());
+      journal = Journal(store, zone: const FixedZone(1), random: Random(4));
+      nights = nightsFromFixtures();
+      for (final n in nights) {
+        await store.save(n);
+      }
+      sent = [];
+      script = [
+        (next: Turn(TurnKind.stoodOut), state: _state),
+        (next: Turn(TurnKind.stance), state: {..._state, 'seed': 4}),
+        (next: null, state: {..._state, 'seed': 5}),
+      ];
+    });
+
+    Session session(Night n) => Session(
+      journal: journal,
+      id: n.id,
+      send: OpeningSend(
+        mirror: (body) async {
+          sent.add(('mirror', body));
+          return (
+            dreams: [...(body['dreams']! as List<Object?>).cast<String>()],
+            splits: const <MirrorSplit>[],
+            usage: null,
+            lines: OpeningLines.fromJson(_lines),
+          );
+        },
+        next: (body) async {
+          sent.add(('opening', jsonDecode(jsonEncode(body)) as Map<String, Object?>));
+          final s = script.removeAt(0);
+          return (next: s.next, usage: null, state: s.state);
+        },
+      ),
+      reader: Reader((body) async {
+        sent.add(('reading', jsonDecode(jsonEncode(body)) as Map<String, Object?>));
+        return (readings: [Reading(0, '[one]', why: '[why]')], band: Band(), usage: null);
+      }, () async => null),
+    );
+
+    Future<Night> kept(Night n) async => (await journal.night(n.id))!;
+
+    test('lines kept, a composed turn takes its line, state sent back', () async {
+      final n = nights[0];
+      final s = session(n);
+      await s.start();
+      expect((await kept(n)).opening!.lines, OpeningLines.fromJson(_lines));
+      expect(await s.looksRight(), isTrue);
+      final first = await kept(n);
+      expect(first.opening!.lines, OpeningLines.fromJson(_lines));
+      // W1 as D composed it, kept with the turn (C128-I item 1).
+      expect(first.opening!.turns.single.line, '[w1]');
+      expect(first.opening!.state, _state);
+      expect(sent[1].$2.containsKey('state'), isFalse);
+      expect(await s.answer('[stood]'), isTrue);
+      // The stance: D's W3 was null, so its stand-in shows (no line kept).
+      final second = await kept(n);
+      expect(second.opening!.turns.last.line, isNull);
+      expect(sent[2].$2['state'], _state);
+      expect(await s.answer('[stance]'), isTrue);
+      expect(sent[3].$2['state'], {..._state, 'seed': 4});
+      expect(sent.last.$1, 'reading');
+      expect(sent.last.$2['state'], {..._state, 'seed': 5});
+      expect((await kept(n)).readings, [Reading(0, '[one]', why: '[why]')]);
+      expect(lineOf((await kept(n)).opening!.turns.first, Lang.en), '[w1]');
+    });
+  });
+
+  test('a reading shown plainly: W12, its why-line, its words', () {
+    final head = Lines.W12.written ? Lines.W12.text(Lang.en) : '[W12]';
+    expect(readingText(Reading(0, '[t]', why: '[why]'), Lang.en), '$head [why]\n\n[t]');
+    expect(readingText(Reading(0, '[t]'), Lang.en), '[t]');
+    final arc = Reading(6, '[t]', kind: ReadingKind.arc);
+    expect(readingLabel(arc, Lang.en), Lines.MP_52(tradition: readingLabel(Reading(6, '[t]'), Lang.en)).text(Lang.en));
+  });
+}
diff --git a/app/test/readings/waits_test.dart b/app/test/readings/waits_test.dart
index 1d54655..8774ab3 100644
--- a/app/test/readings/waits_test.dart
+++ b/app/test/readings/waits_test.dart
@@ -18,17 +18,17 @@ void main() {
     final server = await HttpServer.bind(InternetAddress.loopbackIPv4, 0);
     addTearDown(() => server.close(force: true));
     server.listen((request) async {
-      await Future<void>.delayed(const Duration(milliseconds: 400));
+      await Future<void>.delayed(const Duration(seconds: 1));
       request.response.write('{}');
       await request.response.close();
     });
     final url = Uri.parse('http://127.0.0.1:${server.port}/');
-    final quick = postJson(url, 'reading', 'b', {}, wait: const Duration(milliseconds: 50));
+    final quick = postJson(url, 'reading', 'b', {}, wait: const Duration(milliseconds: 300));
     await expectLater(quick, throwsA(isA<ReadingFailure>().having((e) => e.status, 'status', 0)));
     expect(await postJson(url, 'reading', 'b', {}, wait: const Duration(seconds: 5)), <String, Object?>{});
   });
 
-  test('the mirror, a turn, the readings and a reflection wait the chain; the correction does not', () {
+  test('the composed answers wait the chain; the correction does not', () {
     final opening = _code('lib/readings/opening.dart');
     for (final path in ['mirror', 'opening']) {
       expect(opening, contains("postJson(server, '$path', betaKey, body, wait: chainWait)"), reason: path);
diff --git a/tool/app_mutations.py b/tool/app_mutations.py
index a63ef7b..3e5f61d 100644
--- a/tool/app_mutations.py
+++ b/tool/app_mutations.py
@@ -64,7 +64,7 @@ ROWS = [
     ('A7', 'lib/journal/night.dart',
      'if (!setEquals(json.keys.toSet(), keys)) return null;',
      'if (!setEquals(json.keys.toSet(), keys)) {}',
-     'test/journal/night_test.dart', 'not a night of version 1 to 5: null'),
+     'test/journal/night_test.dart', 'not a night of version 1 to 6: null'),
     ('A8', 'lib/journal/self_check.dart',
      '    if (!p.excluded || !p.folderComplete || !p.fileComplete) return _failed(step);\n',
      '',
@@ -834,7 +834,7 @@ ROWS = [
     ('A148', 'lib/journal/night.dart',
      ' && version != _secondVersion && version != _firstVersion) {',
      ' && version != _secondVersion) {',
-     'test/journal/night_test.dart', 'every version-1 night reads whole and saves as version 5'),
+     'test/journal/night_test.dart', 'every version-1 night reads whole and saves as version 6'),
     ('A149', 'lib/journal/night.dart',
      'if (version == _firstVersion || x is! Map',
      'if (x is! Map',
@@ -842,7 +842,7 @@ ROWS = [
     ('A150', 'lib/journal/night.dart',
      "      'version': formatVersion,",
      "      'version': 1,",
-     'test/journal/night_test.dart', 'the file holds exactly the version-5 fields'),
+     'test/journal/night_test.dart', 'the file holds exactly the version-6 fields'),
     ('A151', 'lib/journal/night.dart',
      '    if (audio.toSet().length != audio.length) return null;\n',
      '',
@@ -3402,7 +3402,7 @@ ROWS = [
     ('A839', 'lib/journal/night.dart',
      ' && version != _secondVersion && version != _firstVersion) {',
      ' && version != _firstVersion) {',
-     'test/journal/night_test.dart', 'every version-2 night reads whole, unread, and saves as version 5'),
+     'test/journal/night_test.dart', 'every version-2 night reads whole, unread, and saves as version 6'),
     ('A840', 'lib/journal/night.dart',
      '    _thirdVersion => _readKeys,\n    _ => _keys,',
      "    _ => json.containsKey('readings') ? _readKeys : _keys,",
@@ -3410,18 +3410,17 @@ ROWS = [
     ('A841', 'lib/journal/night.dart',
      '    _ => _keys,\n  };',
      '    _ => _readKeys,\n  };',
-     'test/journal/night_test.dart', 'every version-2 night reads whole, unread, and saves as version 5'),
+     'test/journal/night_test.dart', 'every version-2 night reads whole, unread, and saves as version 6'),
     ('A842', 'lib/journal/night.dart',
-     'x.isEmpty || x.length > maxReadings',
-     'x.length > maxReadings',
+     '  if (x is! List<Object?> || x.isEmpty) return null;\n  final keys',
+     '  if (x is! List<Object?>) return null;\n  final keys',
      'test/journal/night_test.dart', 'misshapen readings decode to null'),
     ('A843', 'lib/journal/night.dart',
-     'x.isEmpty || x.length > maxReadings',
-     'x.isEmpty',
+     '  return (arc == -1 || arc == readings.length - 1) && others <= maxReadings;',
+     '  return (arc == -1 || arc == readings.length - 1) && others >= 0;',
      'test/journal/night_test.dart', 'misshapen readings decode to null'),
     ('A844', 'lib/journal/night.dart',
-     '    if (r is! Map<String, Object?> || !setEquals(r.keys.toSet(),'
-     ' kinds ? _kindKeys : _readingKeys)) return null;',
+     '    if (r is! Map<String, Object?> || !setEquals(r.keys.toSet(), keys)) return null;',
      '    if (r is! Map<String, Object?>) return null;',
      'test/journal/night_test.dart', 'misshapen readings decode to null'),
     ('A845', 'lib/journal/night.dart',
@@ -3453,11 +3452,11 @@ ROWS = [
      'readings = readings,',
      'test/journal/night_test.dart', "a night's readings cannot be changed in place"),
     ('A852', 'lib/journal/night.dart',
-     '(readings.isEmpty || readings.length > maxReadings)) throw',
-     '(readings.length > maxReadings)) throw',
+     '(readings.isEmpty || !_arcLast(readings))) throw',
+     '(!_arcLast(readings))) throw',
      'test/journal/night_test.dart', 'a bad lens, no words, or not one to three: refused'),
     ('A853', 'lib/journal/night.dart',
-     '(readings.isEmpty || readings.length > maxReadings)) throw',
+     '(readings.isEmpty || !_arcLast(readings))) throw',
      '(readings.isEmpty)) throw',
      'test/journal/night_test.dart', 'a bad lens, no words, or not one to three: refused'),
     ('A854', 'lib/journal/night.dart',
@@ -3519,8 +3518,8 @@ ROWS = [
      "  'dreams': [...night.dreams, ''],",
      'test/readings/readings_test.dart', "the night's language and dreams in words; kept only when given"),
     ('A868', 'lib/readings/readings.dart',
-     "postJson(server, 'reading', betaKey, body)",
-     "postJson(server, 'readings', betaKey, body)",
+     "postJson(server, 'reading', betaKey, body,",
+     "postJson(server, 'readings', betaKey, body,",
      'test/readings/readings_test.dart', 'one POST to /reading: beta key and the night alone'),
     ('A869', 'lib/readings/readings.dart',
      '    ..userAgent = null\n',
@@ -3535,20 +3534,20 @@ ROWS = [
      'json.isEmpty',
      'test/readings/readings_test.dart', 'an answer that is not one to three whole readings: -1'),
     ('A872', 'lib/readings/readings.dart',
-     'list.isEmpty || list.length > maxReadings',
-     'list.length > maxReadings',
+     '|| others < 1 || others > maxReadings) return null;',
+     '|| others > maxReadings) return null;',
      'test/readings/readings_test.dart', 'an answer that is not one to three whole readings: -1'),
     ('A873', 'lib/readings/readings.dart',
-     'list.isEmpty || list.length > maxReadings',
-     'list.isEmpty',
+     '|| others < 1 || others > maxReadings) return null;',
+     '|| others < 1) return null;',
      'test/readings/readings_test.dart', 'an answer that is not one to three whole readings: -1'),
     ('A874', 'lib/readings/readings.dart',
      ' || lens < 0 || text is! String || text.isEmpty',
      ' || text is! String || text.isEmpty',
      'test/readings/readings_test.dart', 'an answer that is not one to three whole readings: -1'),
     ('A875', 'lib/readings/readings.dart',
-     '!setEquals(r.keys.toSet(), _readingKeys)',
-     'r.isEmpty',
+     '    if (!setEquals(keys, _readingKeys) && !setEquals(keys, _composedKeys)) return null;',
+     '    if (keys.isEmpty) return null;',
      'test/readings/readings_test.dart', 'an answer that is not one to three whole readings: -1'),
     ('A876', 'lib/readings/readings.dart',
      '  final on = server.isNotEmpty && _betaShape.hasMatch(betaKey);',
@@ -3575,16 +3574,16 @@ ROWS = [
      'answer',
      'test/readings/readings_test.dart', "Dev's own: our server, with a well-shaped beta key"),
     ('A887', 'lib/readings/readings.dart',
-     '  if (usage.contains(null)) return null;\n',
-     '',
+     "  if (usage == null) return null;\n  final list = json['readings'];",
+     "  final list = json['readings'];",
      'test/readings/readings_test.dart', 'an answer that is not one to three whole readings: -1'),
     ('A889', 'lib/journal/journal.dart',
      '.withReadings(readings, usage: usage ?? n.usage, band: band)',
      '.withReadings(readings, band: band)',
      'test/readings/opening_test.dart', 'the questions end: read, kept whole, the answers to Life Context'),
     ('A890', 'lib/main_dev.dart',
-     "liveReading(betaKey: const String.fromEnvironment('BETA_KEY'), server: server, keepUsage: true)",
-     "liveReading(betaKey: const String.fromEnvironment('BETA_KEY'), server: server)",
+     "liveReading(betaKey: const String.fromEnvironment('BETA_KEY'), server: server, keepUsage: true, strictUsage: true)",
+     "liveReading(betaKey: const String.fromEnvironment('BETA_KEY'), server: server, strictUsage: true)",
      'test/journal/pages/journal_home_test.dart', 'SoulDreams Dev hands its phone check and recording to the list'),
     # The readings on a night's page, and SoulDreams Dev's reader (head's message 33).
     ('A891', 'lib/journal/pages/night_page.dart',
@@ -3671,11 +3670,8 @@ ROWS = [
      '    }\n  } on ReadingFailure {',
      'test/readings/readings_test.dart', 'a reply that is not text: -1, or its own status'),
     ('A918', 'lib/readings/readings.dart',
-     '    if (reply.statusCode != 200) throw ReadingFailure(reply.statusCode);\n    try {\n'
-     '      answer = await utf8.decodeStream(reply).timeout(_wait);\n    } on FormatException {\n'
-     '      throw const ReadingFailure(-1);\n    }\n',
-     '    try {\n      answer = await utf8.decodeStream(reply).timeout(_wait);\n    } on FormatException {\n'
-     '      throw const ReadingFailure(-1);\n    }\n    if (reply.statusCode != 200) throw ReadingFailure(reply.statusCode);\n',
+     '    if (reply.statusCode != 200) throw ReadingFailure(reply.statusCode);\n    try {\n      answer = await utf8.decodeStream(reply).timeout(wait);\n    } on FormatException {\n      throw const ReadingFailure(-1);\n    }\n',
+     '    try {\n      answer = await utf8.decodeStream(reply).timeout(wait);\n    } on FormatException {\n      throw const ReadingFailure(-1);\n    }\n    if (reply.statusCode != 200) throw ReadingFailure(reply.statusCode);\n',
      'test/readings/readings_test.dart', 'a reply that is not text: -1, or its own status'),
     # D160: Night images starts as Personal, in a journal opened with no settings and after "I agree".
     ('A919', 'lib/journal/pages/journal_home.dart',
@@ -4015,20 +4011,20 @@ ROWS = [
      '',
      'test/journal/night_test.dart', 'the mirror keeps its built-from dreams through its file'),
     ('A1100', 'lib/journal/night.dart',
-     "const _openKeys = {'mirror', 'built', 'turns', 'now'};",
-     "const _openKeys = {'mirror', 'turns', 'now'};",
+     "const _openKeys = {'mirror', 'built', 'turns', 'now', 'lines', 'state'};",
+     "const _openKeys = {'mirror', 'turns', 'now', 'lines', 'state'};",
      'test/journal/night_test.dart', 'a misshapen opening decodes to null'),
     ('A1101', 'lib/journal/night.dart',
      'built is! List<Object?> || built.any((b) => b is! String)',
      'false',
      'test/journal/night_test.dart', 'a misshapen opening decodes to null'),
     ('A1102', 'lib/readings/opening.dart',
-     'Opening(mirror: _mirror, built: n.dreams)',
-     'Opening(mirror: _mirror)',
+     'Opening(mirror: _mirror, built: n.dreams, lines: answer.lines)',
+     'Opening(mirror: _mirror, lines: answer.lines)',
      'test/readings/opening_test.dart', 'Start: the mirror asked, kept as read back, with its calls'),
     ('A1103', 'lib/readings/opening.dart',
-     'Opening(mirror: mirror, built: _night?.opening?.built)',
-     'Opening(mirror: mirror)',
+     'Opening(mirror: mirror, built: _night?.opening?.built, lines: _night?.opening?.lines)',
+     'Opening(mirror: mirror, lines: _night?.opening?.lines)',
      'test/readings/opening_test.dart', 'the built-from dreams stay through a change at the mirror'),
     # D169 (Q32): a mirror whose dreams changed is asked again.
     ('A1105', 'lib/readings/opening.dart',
@@ -4107,8 +4103,8 @@ ROWS = [
      "IntoNight() => true,",
      'test/journal/pages/journal_page_test.dart', "tonight's night already read: Start on the typing screen does nothing"),
     ('A1123', 'lib/journal/night.dart',
-     'formatVersion => _closeKeys,',
-     'formatVersion => _openingKeys,',
+     'formatVersion || _fifthVersion => _closeKeys,',
+     'formatVersion || _fifthVersion => _openingKeys,',
      'test/journal/night_test.dart', 'every invented night survives encoding and decoding'),
     ('A1124', 'lib/journal/night.dart',
      'x is Map<String, Object?> && setEquals(x.keys.toSet(), keys) ? x : null;',
@@ -4117,42 +4113,42 @@ ROWS = [
     ('A1125', 'lib/journal/night.dart',
      '        version != _fourthVersion &&\n',
      '',
-     'test/journal/night_test.dart', 'every version-4 night reads whole and saves as version 5'),
+     'test/journal/night_test.dart', 'every version-4 night reads whole and saves as version 6'),
     ('A1126', 'lib/journal/night.dart',
-     "_readingsOf(json['readings'], version == formatVersion)",
-     "_readingsOf(json['readings'], false)",
+     "_readingsOf(json['readings'], version)",
+     "_readingsOf(json['readings'], 3)",
      'test/journal/night_test.dart', 'a read night keeps its readings, in order, through its file'),
     ('A1127', 'lib/journal/night.dart',
-     "_readingsOf(json['readings'], version == formatVersion)",
-     "_readingsOf(json['readings'], true)",
-     'test/journal/night_test.dart', 'every version-4 night reads whole and saves as version 5'),
+     "_readingsOf(json['readings'], version)",
+     "_readingsOf(json['readings'], formatVersion)",
+     'test/journal/night_test.dart', 'every version-4 night reads whole and saves as version 6'),
     ('A1128', 'lib/journal/night.dart',
      'version >= _fourthVersion ? _openingOf',
      'version == formatVersion ? _openingOf',
-     'test/journal/night_test.dart', 'every version-4 night reads whole and saves as version 5'),
+     'test/journal/night_test.dart', 'every version-4 night reads whole and saves as version 6'),
     ('A1129', 'lib/journal/night.dart',
      "k.name == r['kind']).firstOrNull :",
      "k.name == r['kind']).firstOrNull ?? ReadingKind.reading :",
      'test/journal/night_test.dart', 'misshapen readings decode to null'),
     ('A1130', 'lib/journal/night.dart',
-     "'kind': r.kind.name}",
-     "'kind': 'reading'}",
+     "'kind': r.kind.name, 'why': r.why}",
+     "'kind': 'reading', 'why': r.why}",
      'test/journal/night_test.dart', 'a reading has its kind; one arc at most, and last'),
     ('A1131', 'lib/journal/night.dart',
      'return _arcLast(readings) ? (readings,) : null;',
      'return (readings,);',
      'test/journal/night_test.dart', 'misshapen readings decode to null'),
     ('A1132', 'lib/journal/night.dart',
-     "    if (readings != null && !_arcLast(readings)) throw ArgumentError('readings');\n",
-     '',
+     '  return (arc == -1 || arc == readings.length - 1) && others <= maxReadings;',
+     '  return others <= maxReadings;',
      'test/journal/night_test.dart', 'a reading has its kind; one arc at most, and last'),
     ('A1133', 'lib/journal/night.dart',
-     'arc == -1 || arc == readings.length - 1;',
-     'arc == -1 || arc >= 0;',
+     '(arc == -1 || arc == readings.length - 1) &&',
+     '(arc == -1 || arc >= 0) &&',
      'test/journal/night_test.dart', 'a reading has its kind; one arc at most, and last'),
     ('A1134', 'lib/journal/night.dart',
-     ' && other.kind == kind;',
-     ';',
+     ' && other.kind == kind && other.why == why;',
+     ' && other.why == why;',
      'test/journal/night_test.dart', 'a reading has its kind; one arc at most, and last'),
     ('A1135', 'lib/journal/night.dart',
      "    if (band != null && readings == null) throw ArgumentError('band');\n",
@@ -4553,8 +4549,8 @@ ROWS = [
      '',
      'test/readings/close_test.dart', 'an answer not of the shape: -1; not 200: its status'),
     ('A1232', 'lib/readings/close.dart',
-     'if (usage.contains(null)) return null;\n  final r',
-     'final r',
+     "  if (usage == null) return null;\n  final r = json['reflection'];",
+     "  final r = json['reflection'];",
      'test/readings/close_test.dart', 'an answer not of the shape: -1; not 200: its status'),
     ('A1233', 'lib/readings/close.dart',
      'if (r == null) return',
@@ -4737,8 +4733,8 @@ ROWS = [
      'return _later(now, was.last);',
      'test/readings/close_test.dart', '24 hours after the last action: kept, nothing called'),
     ('A1278', 'lib/readings/close.dart',
-     'if (kind != AskKind.waking) out.add(',
-     'if (false) out.add(',
+     '    if (kind != AskKind.waking) {',
+     '    if (false) {',
      'test/readings/close_test.dart', 'response, night, waking, then the space, each kept'),
     ('A1279', 'lib/readings/close.dart',
      'final met = kind == AskKind.waking;',
@@ -4833,8 +4829,8 @@ ROWS = [
      'openNight: openNight,',
      'test/journal/pages/journal_home_test.dart', 'SoulDreams Dev hands its phone check and recording to the list'),
     ('A1302', 'lib/main_dev.dart',
-     "liveReflection(betaKey: const String.fromEnvironment('BETA_KEY'), server: server, keepUsage: true)",
-     "liveReflection(betaKey: const String.fromEnvironment('BETA_KEY'), server: server)",
+     "liveReflection(betaKey: const String.fromEnvironment('BETA_KEY'), server: server, keepUsage: true, strictUsage: true)",
+     "liveReflection(betaKey: const String.fromEnvironment('BETA_KEY'), server: server, strictUsage: true)",
      'test/journal/pages/journal_home_test.dart', 'SoulDreams Dev hands its phone check and recording to the list'),
     # The close on the night's page (D171; close-spec §5 task 6).
     ('A1303', 'lib/journal/pages/close_view.dart',
@@ -4870,8 +4866,8 @@ ROWS = [
      '        if (a.answer case final words? when words.isEmpty) ...[',
      'test/journal/pages/close_view_test.dart', 'one send each: its answer kept, captured, then the next'),
     ('A1311', 'lib/journal/pages/close_view.dart',
-     '?? false)) Asked(asking),',
-     '?? true)) Asked(asking),',
+     '?? false))\n        Asked(asking,',
+     '?? true))\n        Asked(asking,',
      'test/journal/pages/close_view_test.dart', 'a night read before the close: invitation 1, no band'),
     ('A1312', 'lib/journal/pages/night_page.dart',
      '                    if (n.readings != null) ?_close(n),\n',
@@ -5389,8 +5385,8 @@ ROWS = [
      '    _mirror = cutMirror(n.dreams, answer.dreams, const []);',
      'test/readings/interpretation_page_test.dart', "one recording cut at step A's phrase: a box each"),
     ('A1446', 'lib/readings/opening.dart',
-     'Opening(mirror: _mirror, built: n.dreams)',
-     'Opening(mirror: _mirror, built: _mirror)',
+     'Opening(mirror: _mirror, built: n.dreams, lines: answer.lines)',
+     'Opening(mirror: _mirror, built: _mirror, lines: answer.lines)',
      'test/readings/opening_test.dart', "step A's phrases: one box per dream, kept, resumed"),
     ('A1447', 'lib/readings/opening.dart',
      'return (dreams: a.dreams, splits: a.splits, usage:',
@@ -5737,8 +5733,8 @@ ROWS = [
      "applyOps(_mirror, '', answer.ops)",
      'test/readings/correction_test.dart', 'an op that holds is applied with the utterance said'),
     ('A1556', 'lib/readings/opening.dart',
-     'Opening(mirror: applied.dreams, built: _night?.opening?.built),',
-     'Opening(mirror: applied.dreams, built: applied.dreams),',
+     'Opening(mirror: applied.dreams, built: _night?.opening?.built, lines: _night?.opening?.lines),',
+     'Opening(mirror: applied.dreams, built: applied.dreams, lines: _night?.opening?.lines),',
      'test/readings/correction_test.dart', 'the boxes as they stand and the words said go'),
     ('A1557', 'lib/readings/opening.dart',
      '_plus(_night?.usage, answer.usage),',
@@ -5785,8 +5781,8 @@ ROWS = [
      "unapplied: '', usage: keepUsage ? a.usage : null",
      'test/readings/correction_test.dart', 'the live send: the same request'),
     ('A1568', 'lib/readings/opening.dart',
-     'postCorrection(at(), betaKey, body)',
-     'postCorrection(Uri.parse(server), betaKey, body)',
+     'postCorrection(at(), betaKey, body, strictUsage: strictUsage)',
+     'postCorrection(Uri.parse(server), betaKey, body, strictUsage: strictUsage)',
      'test/readings/correction_test.dart', 'with no server or a key not of its shape'),
     ('A1569', 'lib/readings/correction.dart',
      '    if (utterance.contains(text)) {',
@@ -6105,11 +6101,11 @@ ROWS = [
     ('A984', 'lib/journal/night.dart',
      '_fourthVersion => _openingKeys,',
      '_fourthVersion => _readKeys,',
-     'test/journal/night_test.dart', 'every version-4 night reads whole and saves as version 5'),
+     'test/journal/night_test.dart', 'every version-4 night reads whole and saves as version 6'),
     ('A985', 'lib/journal/night.dart',
      '_thirdVersion => _readKeys,',
      '_thirdVersion => _openingKeys,',
-     'test/journal/night_test.dart', 'every version-3 night reads whole and saves as version 5'),
+     'test/journal/night_test.dart', 'every version-3 night reads whole and saves as version 6'),
     ('A986', 'lib/journal/night.dart',
      'if (mirror != null && (read ||',
      'if (mirror != null && (false ||',
@@ -6131,8 +6127,8 @@ ROWS = [
      'other.image == image;',
      'test/journal/night_test.dart', 'an opening in progress keeps every turn through its file'),
     ('A991', 'lib/journal/night.dart',
-     'listEquals(other.turns, turns) &&\n      other.now == now;',
-     'listEquals(other.turns, turns);',
+     'listEquals(other.turns, turns) &&\n      other.now == now &&',
+     'listEquals(other.turns, turns) &&',
      'test/journal/night_test.dart', 'a read night keeps its opening beside its readings'),
     ('A992', 'lib/journal/journal.dart',
      '        if (n.readings != null) return n;\n',
@@ -6175,12 +6171,12 @@ ROWS = [
      'image == null ? (null,)',
      'test/readings/opening_test.dart', 'a next turn that is not one whole turn: -1'),
     ('A1002', 'lib/readings/opening.dart',
-     '!setEquals(json.keys.toSet(), _nextKeys)',
+     "!setEquals(json.keys.toSet()..remove('state'), _nextKeys)",
      "!json.containsKey('next')",
      'test/readings/opening_test.dart', 'a next turn that is not one whole turn: -1'),
     ('A1003', 'lib/readings/opening.dart',
-     'return (dreams: a.dreams, splits: a.splits, usage: keepUsage ? a.usage : null);',
-     'return (dreams: a.dreams, splits: a.splits, usage: a.usage);',
+     'return (dreams: a.dreams, splits: a.splits, usage: keepUsage ? a.usage : null, lines: a.lines);',
+     'return (dreams: a.dreams, splits: a.splits, usage: a.usage, lines: a.lines);',
      'test/readings/opening_test.dart', "Dev's own: our server, with a well-shaped beta key"),
     ('A1004', 'lib/readings/opening.dart',
      'Uri at() => on ?',
@@ -6243,8 +6239,8 @@ ROWS = [
      '_night?.usage)',
      'test/readings/opening_test.dart', 'Looks right: the dreams as corrected, then the first turn'),
     ('A1019', 'lib/readings/opening.dart',
-     '_plus(n.usage, answer.usage))) _to(Stage.turn);',
-     'n.usage)) _to(Stage.turn);',
+     'state: answer.state), _plus(n.usage, answer.usage))) {',
+     'state: answer.state), n.usage)) {',
      'test/readings/opening_test.dart', 'Looks right: the dreams as corrected, then the first turn'),
     ('A1020', 'lib/readings/opening.dart',
      'more == null ? had : [...?had, ...more]',
@@ -6502,8 +6498,8 @@ ROWS = [
      'UsageRoute.correction, strict: strictUsage || true',
      'test/readings/usage_test.dart', 'a correction: -1 when strict; read, counted, when not'),
     ('A1670', 'lib/readings/readings.dart',
-     "'reading', betaKey, body), strict: strictUsage)",
-     "'reading', betaKey, body), strict: strictUsage || true)",
+     "'reading', betaKey, body, wait: chainWait), strict: strictUsage)",
+     "'reading', betaKey, body, wait: chainWait), strict: strictUsage || true)",
      'test/readings/usage_test.dart', 'a reading: -1 when strict; read, counted, when not'),
     ('A1671', 'lib/readings/close.dart',
      'body, strict: strictUsage)',
@@ -6525,6 +6521,63 @@ ROWS = [
      'server: server, keepUsage: true, strictUsage: true);\n  final openNight',
      'server: server, keepUsage: true);\n  final openNight',
      'test/journal/pages/journal_home_test.dart', 'SoulDreams Dev hands its phone check and recording to the list'),
+    # The orchestration (D182, D183): the phone's waits for the chain (Task 12).
+    ('A1676', 'lib/readings/readings.dart', 'const chainWait = Duration(seconds: 290);', 'const chainWait = Duration(seconds: 30);',
+     'test/readings/waits_test.dart', 'the chain wait is 290 seconds'),
+    ('A1677', 'lib/readings/opening.dart', "final json = await postJson(server, 'mirror', betaKey, body, wait: chainWait);",
+     "final json = await postJson(server, 'mirror', betaKey, body);",
+     'test/readings/waits_test.dart', 'the composed answers wait the chain; the correction does not'),
+    ('A1678', 'lib/readings/readings.dart', '    final reply = await request.close().timeout(wait);', '    final reply = await request.close().timeout(_wait);',
+     'test/readings/waits_test.dart', 'a slow answer past its wait is no answer (0)'),
+    # Night file version 6 (Task 14; docs/workflow.md (c)).
+    ('A1679', 'lib/journal/night.dart', 'const formatVersion = 6;', 'const formatVersion = 5;',
+     'test/journal/night_test.dart', 'the file holds exactly the version-6 fields'),
+    ('A1680', 'lib/journal/night.dart', "  if (version < formatVersion && (x.containsKey('lines') || x.containsKey('state'))) return null;",
+     "  if (version < formatVersion && x.containsKey('lines') && x.containsKey('state') && version < 0) return null;",
+     'test/journal/night_test.dart', 'version 6: why-line, arc after three, lines and state kept'),
+    ('A1681', 'lib/journal/night.dart', '  return (arc == -1 || arc == readings.length - 1) && others <= maxReadings;',
+     '  return (arc == -1 || arc == readings.length - 1) && others <= maxReadings + 1;',
+     'test/journal/night_test.dart', 'version 6: why-line, arc after three, lines and state kept'),
+    ('A1682', 'lib/journal/night.dart', '    if (x is! Map<String, Object?> || !setEquals(x.keys.toSet(), _linesKeys)) return null;',
+     '    if (x is! Map<String, Object?>) return null;',
+     'test/journal/night_test.dart', 'version 6: why-line, arc after three, lines and state kept'),
+    ('A1683', 'lib/journal/night.dart', '  final keys = version >= formatVersion ? _whyKeys : (version == _fifthVersion ? _kindKeys : _readingKeys);',
+     '  final keys = version >= formatVersion ? _kindKeys : (version == _fifthVersion ? _kindKeys : _readingKeys);',
+     'test/journal/night_test.dart', 'version 6: why-line, arc after three, lines and state kept'),
+    # The session keeps the lines and the state (Task 14).
+    ('A1684', 'lib/readings/opening.dart', '    final composed = next.line ?? o.lines?.forTurn(next.kind);', '    final composed = next.line ?? o.lines?.forTurn(TurnKind.question);',
+     'test/readings/orchestration_test.dart', 'lines kept, a composed turn takes its line, state sent back'),
+    ('A1685', 'lib/readings/opening.dart', "  'kept': ?kept,\n  'state': ?night.opening?.state,", "  'kept': ?kept,",
+     'test/readings/orchestration_test.dart', 'lines kept, a composed turn takes its line, state sent back'),
+    ('A1686', 'lib/readings/readings.dart', "  'kept': ?kept,\n  'state': ?night.opening?.state,", "  'kept': ?kept,",
+     'test/readings/orchestration_test.dart', 'lines kept, a composed turn takes its line, state sent back'),
+    ('A1687', 'lib/readings/opening.dart', '    final opened = Opening(mirror: _mirror, built: n.dreams, lines: answer.lines);',
+     '    final opened = Opening(mirror: _mirror, built: n.dreams);',
+     'test/readings/orchestration_test.dart', 'lines kept, a composed turn takes its line, state sent back'),
+    ('A1688', 'lib/readings/opening.dart', '      if (!await _keep(Opening(lines: _night?.opening?.lines), _night?.usage, dreams: _mirror, was: _was)) return;',
+     '      if (!await _keep(Opening(), _night?.usage, dreams: _mirror, was: _was)) return;',
+     'test/readings/orchestration_test.dart', 'lines kept, a composed turn takes its line, state sent back'),
+    ('A1689', 'lib/readings/opening.dart', "  if (json.containsKey('lines') && lines == null) throw const ReadingFailure(-1);",
+     "  if (json.containsKey('lines') && lines == null && json.isEmpty) throw const ReadingFailure(-1);",
+     'test/readings/orchestration_test.dart', "the mirror's lines: read whole, or the mirror is -1"),
+    ('A1690', 'lib/readings/opening.dart', "  if (json.containsKey('state') && state is! Map<String, Object?>) throw const ReadingFailure(-1);",
+     "  if (json.containsKey('state') && state is! Map<String, Object?> && json.isEmpty) throw const ReadingFailure(-1);",
+     'test/readings/orchestration_test.dart', "a turn's state: an object kept whole, else -1"),
+    ('A1691', 'lib/readings/readings.dart', '  if ((arc != -1 && arc != readings.length - 1) || others < 1 || others > maxReadings) return null;',
+     '  if ((arc != -1 && arc != readings.length - 1) || others < 1) return null;',
+     'test/readings/orchestration_test.dart', 'composed readings: kind, why-line, an arc after three'),
+    # The readings shown plainly, TO TRY (D183).
+    ('A1692', 'lib/journal/pages/night_page.dart', '  if (why == null) return r.text;', '  if (why != null) return r.text;',
+     'test/readings/orchestration_test.dart', 'a reading shown plainly: W12, its why-line, its words'),
+    ('A1693', 'lib/journal/pages/night_page.dart', '  return r.kind == ReadingKind.arc ? Lines.MP_52(tradition: tradition).text(lang) : tradition;',
+     '  return r.kind == ReadingKind.decline ? Lines.MP_52(tradition: tradition).text(lang) : tradition;',
+     'test/readings/orchestration_test.dart', 'a reading shown plainly: W12, its why-line, its words'),
+    # The close's invitations take D's lines (Task 14).
+    ('A1694', 'lib/readings/close.dart', '    final line = out.isNotEmpty && out.last.kind == kind ? out.removeLast().line : lines?.forAsk(kind);',
+     '    final line = out.isNotEmpty && out.last.kind == kind ? out.removeLast().line : null;',
+     'test/readings/close_test.dart', 'each invitation takes the line D composed, kept'),
+    ('A1695', 'lib/readings/close.dart', '      out.add(Asked(next, line: lines?.forAsk(next)));', '      out.add(Asked(next, line: lines?.forAsk(kind)));',
+     'test/readings/close_test.dart', 'each invitation takes the line D composed, kept'),
 ]
 
 
```

### Block: Task 14b · the rows, the stale rows, the names

```diff
diff --git a/server/test/anthropic.test.ts b/server/test/anthropic.test.ts
index 53457d1..d0e24f6 100644
--- a/server/test/anthropic.test.ts
+++ b/server/test/anthropic.test.ts
@@ -117,7 +117,7 @@ test('inference anywhere but where asked, or not said, fails', async () => {
   await code(anthropicCaller(fake(200, unsaid).send, async () => KEY)(opus, prompt, false), -6);
 });
 
-test("the table's effort, alone: no thinking field, no budget; the room by effort", () => {
+test("the table's effort alone; its room for thinking", () => {
   assert.deepEqual(EFFORTS, ['low', 'medium', 'high', 'xhigh', 'max']);
   assert.deepEqual(THINKING_ROOM, { low: 2000, medium: 8000, high: 8000, xhigh: 8000, max: 8000 });
   for (const model of CLAUDE_NAMES) {
diff --git a/server/test/bedrock.test.ts b/server/test/bedrock.test.ts
index c2ffeeb..a89067b 100644
--- a/server/test/bedrock.test.ts
+++ b/server/test/bedrock.test.ts
@@ -52,7 +52,7 @@ test('a request: fixed text as the system, words last', async () => {
   assert.deepEqual(got.usage, { input: 11, output: 7, cacheRead: 0, cacheWrite: 0 });
 });
 
-test('the effort alone, never a budget or a thinking field, the room on top', async () => {
+test('the effort alone, the room for thinking on top', async () => {
   let seen: ConverseInput | undefined;
   const caller = bedrockCaller(async (input) => {
     seen = input;
diff --git a/server/test/door.test.ts b/server/test/door.test.ts
index 49a450f..5a98ef2 100644
--- a/server/test/door.test.ts
+++ b/server/test/door.test.ts
@@ -692,7 +692,7 @@ test("the door reads its own deployment's beta key", async () => {
 
 // The orchestration (Tasks 8, 9, 11): the mirror's lines and the opening's
 // state go out only where composed; a state comes back as given or is refused.
-test("composed: the mirror's lines, the opening's state and a reading's kind and why-line go out as made", async () => {
+test('composed: lines, state, kind and why-line go out as made', async () => {
   const lines6 = { W1: '[W1]', W3: null, W4: null, MP21: null, MP22: null, W17: null };
   const state = { seed: 1, images: null, shape: null, oneImage: false, anchors: [], judged: [], stop: null, f: null, markers: null, chosen: null };
   const reading = { lens: 2, text: '[text]', kind: 'decline' as const, why: '[why]' };
diff --git a/server/test/handler.test.ts b/server/test/handler.test.ts
index 642a80e..d5141ee 100644
--- a/server/test/handler.test.ts
+++ b/server/test/handler.test.ts
@@ -457,7 +457,7 @@ test('Cohort 0, Anthropic off: the stand-ins, nothing sent', async () => {
   assert.equal(COHORT0_MODELS, 'anthropic');
 });
 
-test('Cohort 0, Anthropic on: the mirror calls Opus, A composed; D and D-check beside it', async () => {
+test('Cohort 0: the mirror calls Opus for A, D beside it', async () => {
   const f = anthropicFake();
   const reply = await postAs(serverDoor(COHORT0_ENV, 'anthropic', f.send), COHORT0_KEY, '/mirror', { lang: 'en', dreams: ['a'] });
   assert.equal(reply.statusCode, 200);
@@ -504,7 +504,7 @@ test('Cohort 0, Anthropic on: the correction gets B composed, alone', async () =
   assert.deepEqual(f.sent[0]?.body['system'], [{ type: 'text', text: `${PREFACE}\n\nTASK B.` }]);
 });
 
-test('Cohort 0, Anthropic on: a Swedish night gets no composed line, D never asked', async () => {
+test('Cohort 0: a Swedish night, D never asked', async () => {
   const f = anthropicFake();
   const reply = await postAs(serverDoor(COHORT0_ENV, 'anthropic', f.send), COHORT0_KEY, '/mirror', { lang: 'sv', dreams: ['a'] });
   assert.equal(reply.statusCode, 200);
diff --git a/server/test/instructions.test.ts b/server/test/instructions.test.ts
index f22c05e..492b396 100644
--- a/server/test/instructions.test.ts
+++ b/server/test/instructions.test.ts
@@ -78,7 +78,7 @@ test('the fingerprints file is never an instruction', () => {
 });
 
 // D182: the inserts the build makes from the checked copies, read strictly.
-test('the inserts: the marks and the twelve lenses, refused on any doubt, never a word told', () => {
+test('the inserts: marks, lenses and budget, refused on any doubt', () => {
   const lens = { label: 'L', file: 'a-b.md', night: false };
   const budget = Object.fromEntries([1, 2, 3, 4, 5].map((n) => [String(n), { lenses: Math.min(n, 3), length: `len ${n}` }]));
   const good = { marks: { 'W1 Must': 'must one' }, lenses: Array.from({ length: 12 }, () => lens), budget };
diff --git a/server/test/models.test.ts b/server/test/models.test.ts
index b616c2f..5506db0 100644
--- a/server/test/models.test.ts
+++ b/server/test/models.test.ts
@@ -128,7 +128,7 @@ test('prompt caching is off until confirmed', () => {
   assert.equal(PROMPT_CACHING, false);
 });
 
-test("a call goes to its step's model and effort, prompt and caching switch", async () => {
+test("a call goes to its step's model and effort", async () => {
   const seen: unknown[] = [];
   const caller: Caller = async (choice, p, cache) => {
     seen.push([choice, p, cache]);
diff --git a/server/test/opening-live.test.ts b/server/test/opening-live.test.ts
index e5cf178..3216c02 100644
--- a/server/test/opening-live.test.ts
+++ b/server/test/opening-live.test.ts
@@ -37,7 +37,7 @@ test("a line's job, as D's own file states it", () => {
   assert.throws(() => jobOf('nothing', 'W1'), /no-job/);
 });
 
-test('the six lines: each one D-check passes; the one it fails is null', async () => {
+test('the six lines: those D-check fails are null', async () => {
   const { ask, asked } = scripted({ D: [six()], 'D-check': [verdicts(['W3'])] });
   const { lines, usage } = await composeLines(ask, 'en', { marks, dFile });
   assert.equal(lines.W1, '[W1]');
@@ -48,14 +48,14 @@ test('the six lines: each one D-check passes; the one it fails is null', async (
   assert.equal(sent.W1_tonight, '[W1]');
 });
 
-test('a line holding a list word is never shown, nor sent to the check', async () => {
+test('a line holding a list word is never shown', async () => {
   const { ask, asked } = scripted({ D: [six({ W4: 'What it means?' })], 'D-check': [verdicts()] });
   const { lines } = await composeLines(ask, 'en', { marks, dFile });
   assert.equal(lines.W4, null);
   assert.equal('W4' in JSON.parse(asked[1]?.words ?? '{}'), false);
 });
 
-test("D unreadable, failing, or its check unreadable: every line its stand-in; a Swedish night asks nothing", async () => {
+test('D or its check unreadable: every line its stand-in', async () => {
   const cases: Record<string, (string | Error)[]>[] = [{ D: ['{"W1":"x"}'] }, { D: [new ModelFailure(529)] }, { D: [six()], 'D-check': ['no'] }];
   for (const answers of cases) {
     assert.deepEqual((await composeLines(scripted(answers).ask, 'en', { marks, dFile })).lines, NO_LINES);
@@ -90,7 +90,7 @@ const judged = (over: Record<string, unknown> = {}) => ({
   ...over,
 });
 
-test('the first call: the inventory, C-check adding only what the account names, then what stood out', async () => {
+test('the first call: the inventory, then what stood out', async () => {
   const missing = JSON.stringify({ missing: [{ word: 'the bell', dream: 1 }, { word: 'a cat', dream: 1 }] });
   const { ask } = scripted({ C: [inv([{ word: 'a door', dream: 1 }])], 'C-check': [missing] });
   const opened = await openLive(ask, night(), undefined, ctx);
@@ -100,14 +100,14 @@ test('the first call: the inventory, C-check adding only what the account names,
   assert.equal(opened.usage.length, 2);
 });
 
-test('an image C names that the account does not: C again once; twice: inventory unknown, what stood out still asked', async () => {
+test('C naming an image not told: again once, then unknown', async () => {
   const { ask } = scripted({ C: [inv([{ word: 'a cat', dream: 1 }]), 'no'] });
   const opened = await openLive(ask, night(), undefined, ctx);
   assert.equal(opened.state.images, null);
   assert.equal(opened.next.kind, 'stoodOut');
 });
 
-test('a night of one image: no stood-out after the mirror, the first question at once', async () => {
+test('one image: no stood-out, the first question at once', async () => {
   const { ask } = scripted({
     C: [inv([{ word: 'a door', dream: 1 }], 'fragment')],
     'C-check': [none],
@@ -127,7 +127,7 @@ const asked = (over: Partial<State> = {}): State => ({
   ...over,
 });
 
-test('a question: E-check fails the first, the second stands; a list word or two question marks never asked', async () => {
+test('a question checked, composed again once; list words refused', async () => {
   const { ask } = scripted({
     E: [q('a door', 'What it means?'), q('a door', 'What colour was it?')],
     'E-check': [JSON.stringify(pass)],
@@ -138,7 +138,7 @@ test('a question: E-check fails the first, the second stands; a list word or two
   assert.equal((await openLive(two.ask, night([t('stoodOut', 'x')]), asked(), ctx)).next.kind, 'stance');
 });
 
-test('an answer bringing a new image: judged, kept, the next question asked', async () => {
+test('an answer bringing a new image: kept, asked on', async () => {
   const prev = judged({ new_images: [{ word: 'a ladder', dream: 1 }] });
   const { ask } = scripted({ E: [q('a ladder', 'Where did it lead?', prev)], 'E-check': [JSON.stringify(pass)] });
   const turns = [t('stoodOut', 'the door'), t('question', 'there was a ladder too', 'What was there?')];
@@ -148,7 +148,7 @@ test('an answer bringing a new image: judged, kept, the next question asked', as
   assert.equal(opened.state.judged.length, 1);
 });
 
-test('two answers in a row with no new image and no association: the questions stop (no_yield), then the stance', async () => {
+test('two dry answers in a row: no_yield, then the stance', async () => {
   const { ask } = scripted({ E: [q('a door', 'Anything else?', judged())] });
   const turns = [t('stoodOut', 'x'), t('question', 'no', 'Q1?'), t('question', 'no', 'Q2?')];
   const state = asked({ anchors: ['a door', 'a door'], judged: [{ newImages: [], association: false, associationImage: null, asked: null, thanked: false }] });
@@ -164,14 +164,14 @@ test('E failing twice: composition_failed, then the stance (N20)', async () => {
   assert.equal(opened.next.kind, 'stance');
 });
 
-test('a night that grew past one image: what stood out asked once the questions end', async () => {
+test('a night grown past one image: the late stood-out', async () => {
   const { ask } = scripted({ E: [q('a door', 'More?', judged())] });
   const state = asked({ oneImage: true, anchors: ['a door', 'a door'], judged: [{ newImages: [], association: false, associationImage: null, asked: null, thanked: false }] });
   const opened = await openLive(ask, night([t('question', 'no', 'Q1?'), t('question', 'no', 'Q2?')]), state, ctx);
   assert.equal(opened.next.kind, 'stoodOut');
 });
 
-test('after the stance: F judges, then the asking; F failing is unjudged', async () => {
+test('after the stance: F, then the asking', async () => {
   const f = JSON.stringify({ answers: [{ kind: 'stance', asked_about_dream: 'why the bell?', thanked: true, asked_what_app_is: false }] });
   const turns = [t('stoodOut', 'x'), t('stance', 'why the bell? thanks')];
   const { ask } = scripted({ F: [f] });
@@ -186,7 +186,7 @@ const g = JSON.stringify({
 });
 const atAsking = [t('stoodOut', 'a door, mostly'), t('stance', 'x'), t('asking', 'y')];
 
-test('after the asking: the markers (G-check dropping what fails), the chain, the bridge', async () => {
+test('after the asking: markers, chain, bridge', async () => {
   const { ask, asked: sent } = scripted({
     G: [g],
     'G-check': [JSON.stringify({ fail: [] })],
@@ -200,7 +200,7 @@ test('after the asking: the markers (G-check dropping what fails), the chain, th
   assert.equal(JSON.parse(sent.find((a) => a.id === 'I-check')?.words ?? '{}').rules, '[rules I]');
 });
 
-test('the bridge held back by I or by its check: straight to the readings; a failing line: its stand-in with the word', async () => {
+test('the bridge held back, or its stand-in with the word', async () => {
   const run = async (more: Record<string, string[]>) =>
     (await openLive(scripted({ G: [g], 'G-check': [JSON.stringify({ fail: [] })], ...more }).ask, night(atAsking), asked({ stop: 'no_yield' }), ctx)).next;
   assert.equal((await run({ I: [JSON.stringify({ held_back: true })] })).kind, 'readings');
@@ -211,7 +211,7 @@ test('the bridge held back by I or by its check: straight to the readings; a fai
   assert.deepEqual(await run({ I: [JSON.stringify({ W5: 'What does it touch?' })] }), { kind: 'bridge', line: null, image: 'a door' });
 });
 
-test('G failing twice: no markers; the chain still stands on what was pointed at', async () => {
+test('G failing twice: the chain stands on what was pointed at', async () => {
   const { ask } = scripted({ G: ['x', 'y'], I: [JSON.stringify({ held_back: true })] });
   const opened = await openLive(ask, night(atAsking), asked({ stop: 'no_yield' }), ctx);
   assert.equal(opened.state.markers, 'failed');
@@ -224,7 +224,7 @@ test('a night with no image: no bridge', async () => {
   assert.equal(opened.next.kind, 'readings');
 });
 
-test('a Swedish night: no question, the bridge as its stand-in with the word', async () => {
+test('a Swedish night: no question, the stand-in bridge', async () => {
   const { ask, asked: sent } = scripted({ G: [g], 'G-check': [JSON.stringify({ fail: [] })] });
   const sv = { ...night(atAsking), lang: 'sv' as const };
   assert.deepEqual((await openLive(ask, sv, asked({ stop: null }), ctx)).next, { kind: 'bridge', line: null, image: 'a door' });
@@ -232,7 +232,7 @@ test('a Swedish night: no question, the bridge as its stand-in with the word', a
   assert.equal((await openLive(scripted({}).ask, { ...night([t('stoodOut', 'x')]), lang: 'sv' }, asked(), ctx)).next.kind, 'stance');
 });
 
-test('the chain: pointed narrows, then came back, then the seed; the rest follow as the spill', () => {
+test('the chain: pointed, came back, the seed; then the spill', () => {
   const door = { word: 'a door', dream: 1 };
   const bell = { word: 'the bell', dream: 1 };
   const boat = { word: 'a boat', dream: 2 };
@@ -245,7 +245,7 @@ test('the chain: pointed narrows, then came back, then the seed; the rest follow
   assert.equal(tie.length, 3);
 });
 
-test('stood out and came back, read from the answers; the score from the markers and the asking', () => {
+test('stood out, came back, and the depth score', () => {
   const images = [{ word: 'a door', dream: 1 }, { word: 'the bell', dream: 1 }];
   const turns = [t('stoodOut', 'A door, yes'), t('question', 'then the bell rang', 'What was it like?'), t('asking', 'nothing')];
   assert.deepEqual(stoodOutSet(images, turns), [images[0]]);
@@ -256,3 +256,13 @@ test('stood out and came back, read from the answers; the score from the markers
   assert.equal(depthScore(turns.slice(0, 2), state), 2);
   assert.equal(depthScore([], { ...state, markers: 'failed' }), 1);
 });
+
+test('G-check drops the markers it fails', async () => {
+  const two = JSON.stringify({
+    dreams: [{ dream: 1, images: [{ word: 'a door', markers: [{ marker: 'a', evidence: 'a door in the field' }, { marker: 'b', evidence: 'the bell rang' }] }] }],
+  });
+  const fails = JSON.stringify({ fail: [{ dream: 1, word: 'a door', marker: 'b', why: 'x' }] });
+  const { ask } = scripted({ G: [two], 'G-check': [fails], I: [JSON.stringify({ held_back: true })] });
+  const opened = await openLive(ask, night(atAsking), asked({ stop: 'no_yield' }), ctx);
+  assert.deepEqual(opened.state.markers, [{ dream: 1, word: 'a door', marker: 'a', evidence: 'a door in the field' }]);
+});
diff --git a/server/test/orchestrate.test.ts b/server/test/orchestrate.test.ts
index fb5d0dc..5510f66 100644
--- a/server/test/orchestrate.test.ts
+++ b/server/test/orchestrate.test.ts
@@ -7,6 +7,7 @@ import { type Call, ModelFailure } from '../src/models.ts';
 import {
   type Asker,
   checked,
+  filledIn,
   holdsListWord,
   objectIn,
   occursIn,
@@ -57,7 +58,7 @@ test('composed again once: a failed check, then the second passes', async () =>
   assert.equal(ran.calls.length, 4);
 });
 
-test('twice failed: the fallback (null), never a third try, every call counted', async () => {
+test('twice failed: the fallback, no third try', async () => {
   const { ask, asked } = scripted({ X: ['{"x":"a"}', 'not json'], 'X-check': [fail] });
   const ran = await run(ask, { id: 'X', words: 'w', parse, check, tries: 2 });
   assert.equal(ran.value, null);
@@ -65,13 +66,13 @@ test('twice failed: the fallback (null), never a third try, every call counted',
   assert.equal(ran.calls.length, 3);
 });
 
-test('one try where the table does not say again: the fallback after one', async () => {
+test('one try where the table says no retry', async () => {
   const { ask, asked } = scripted({ X: ['{"y":1}'] });
   assert.equal((await run(ask, { id: 'X', words: 'w', parse, tries: 1 })).value, null);
   assert.equal(asked.length, 1);
 });
 
-test("a model's failure is one failed try; the build's own error fails the route", async () => {
+test("a model's failure is a failed try; the build's is not", async () => {
   const { ask } = scripted({ X: [new ModelFailure(529), '{"x":"a"}'] });
   assert.equal((await run(ask, { id: 'X', words: 'w', parse, tries: 2 })).value, 'a');
   const broken = scripted({ X: [new Error('inserts')] });
@@ -83,7 +84,7 @@ test('a check alone, again after an amendment', async () => {
   assert.deepEqual((await checked(ask, check, 'a')).passed, false);
 });
 
-test('the verdict, strictly: pass with nothing broken; anything else fails or is unreadable', () => {
+test('the verdict, read strictly', () => {
   assert.equal(passOf({ pass: true, broken: [] }), true);
   assert.equal(passOf({ pass: true, broken: ['r'] }), false);
   assert.equal(passOf({ pass: false, broken: [] }), false);
@@ -114,3 +115,8 @@ test('a seeded order: the same for one seed, all items kept', () => {
   assert.deepEqual([...seeded(items, 7)].sort(), items);
   assert.notDeepEqual(seeded(items, 7), seeded(items, 8));
 });
+
+test('run-time fills put in; one left unfilled refused', () => {
+  assert.equal(filledIn('a {{one}} b {{two}}', { one: '1', two: '2' }), 'a 1 b 2');
+  assert.throws(() => filledIn('a {{one}} b {{two}}', { one: '1' }), /fills/);
+});
diff --git a/server/test/reading-live.test.ts b/server/test/reading-live.test.ts
index 81f63b7..2f3c552 100644
--- a/server/test/reading-live.test.ts
+++ b/server/test/reading-live.test.ts
@@ -18,7 +18,7 @@ const inserts = (night: number[] = []): Inserts => ({
 });
 const ctx = (night: number[] = []) => ({
   inserts: inserts(night),
-  lensText: (file: string) => `## 3. A\n\nthe account ${file}\n\n## 5. Q\n\nthe question ${file}\n\n## 6. T\n\nx\n`,
+  lensText: (file: string) => ['## 3. A', `account ${file}`, '## 5. Q', `question ${file}`, '## 6. T', 'x'].join('\n\n'),
   rulesOf: (id: string) => `[rules ${id}]`,
   seed: () => 3,
 });
@@ -57,10 +57,11 @@ const failV = JSON.stringify({ pass: false, broken: ['r'] });
 const request = (turns: Turn[] = [], s: State = state()) => ({ lang: 'en' as const, dreams, kept: [], turns, state: s });
 
 test("a lens's section 5 alone, for K", () => {
-  assert.equal(sectionFive('## 4. V\n\nv\n\n## 5. Q\n\nq here\n\n## 6. T\n'), '## 5. Q\n\nq here');
+  const file = ['## 4. V', 'v', '## 5. Q', 'q here', '## 6. T'].join('\n\n');
+  assert.equal(sectionFive(file), ['## 5. Q', 'q here'].join('\n\n'));
 });
 
-test('score 3 buys three traditions: K, then N for each chosen, each checked; the readings as the phone keeps them', async () => {
+test('score 3 buys three traditions, each read and checked', async () => {
   const rows = ['L1', 'L2', 'L3'].map((label) => ({ label, word: 'a door', purchase: true }));
   const { ask, asked } = scripted({ K: [k(rows)], N: [block('reading'), block('reading'), block('reading')], 'N-check': [pass, pass, pass], O: ['{"diverges":null}', '{"diverges":null}', '{"diverges":null}'] });
   const read = await readLive(ask, request(), ctx());
@@ -73,7 +74,7 @@ test('score 3 buys three traditions: K, then N for each chosen, each checked; th
   assert.ok(asked.filter((a) => a.id === 'K').length === 1);
 });
 
-test('a tradition needing what was not told is never chosen; one needing the stance is, once it was told', async () => {
+test('a tradition needing what was not told is never chosen', async () => {
   const rows = [
     { label: 'L1', word: 'a door', purchase: true, needs: ['station'] },
     { label: 'L2', word: 'a door', purchase: true, needs: ['tonight_stance'] },
@@ -84,7 +85,7 @@ test('a tradition needing what was not told is never chosen; one needing the sta
   assert.deepEqual(read.readings.map((r) => r.lens), [2]);
 });
 
-test('anchor before spill: the chosen image’s traditions first, then the next image’s', async () => {
+test('anchor before spill', async () => {
   const rows = [
     { label: 'L5', word: 'a boat', purchase: true },
     { label: 'L1', word: 'a door', purchase: true },
@@ -94,7 +95,7 @@ test('anchor before spill: the chosen image’s traditions first, then the next
   assert.deepEqual(read.readings.map((r) => r.lens), [1, 5]);
 });
 
-test("a span not in its dream: composed again once; twice: not offered; none passing at all: the failed reading", async () => {
+test('a span not in its dream: again, then the failed reading', async () => {
   const bad = block('reading', [{ dream: 2, span: 'a door', text: 'x "a door"' }]);
   const rows = [{ label: 'L1', word: 'a door', purchase: true }];
   const low = state({ markers: [{ ...door, marker: 'a', evidence: 'a door in the field' }] });
@@ -104,7 +105,7 @@ test("a span not in its dream: composed again once; twice: not offered; none pas
   assert.equal(asked.some((a) => a.id === 'N-check'), false);
 });
 
-test('a second decline gives its slot to the next tradition with purchase', async () => {
+test('a second decline gives its slot to the next', async () => {
   const rows = ['L1', 'L2', 'L3', 'L4'].map((label) => ({ label, word: 'a door', purchase: true }));
   const two = state({ markers: [{ ...door, marker: 'a', evidence: 'a door in the field' }] });
   const { ask, asked } = scripted({
@@ -117,22 +118,25 @@ test('a second decline gives its slot to the next tradition with purchase', asyn
   assert.equal(asked.filter((a) => a.id === 'N').length, 3);
 });
 
-test("O's sentence: added after its paragraph when N-check passes again; else the block stands without it", async () => {
+test("O's sentence, kept only when N-check passes again", async () => {
   const rows = ['L1', 'L2'].map((label) => ({ label, word: 'a door', purchase: true }));
   const two = state({ markers: [{ ...door, marker: 'a', evidence: 'a door in the field' }] });
   const diverge = JSON.stringify({ diverges: { from: 'L2', span: 'a door', sentence: 'Where L2 reads "a door" one way.', after_paragraph: 1 } });
   const { ask } = scripted({
     K: [k(rows)],
     N: [block('reading'), block('reading')],
-    'N-check': [pass, pass, pass, failV],
+    'N-check': [pass, pass, pass],
     O: [diverge, diverge],
   });
   const read = await readLive(ask, request([t('asking', 'x')], two), ctx());
-  const texts = read.readings.map((r) => r.text);
-  assert.equal(texts.filter((x) => x.includes('Where L2')).length, 1);
+  assert.equal(read.readings.filter((r) => r.text.includes('Where L2')).length, 1);
+  // Its N-check failing again: the block stands without it.
+  const again = scripted({ K: [k(rows)], N: [block('reading'), block('reading')], 'N-check': [pass, pass, failV], O: [diverge, diverge] });
+  const kept = await readLive(again.ask, request([t('asking', 'x')], two), ctx());
+  assert.equal(kept.readings.some((r) => r.text.includes('Where L2')), false);
 });
 
-test('the arc: a night of two dreams, spoken by a shown tradition with a night account', async () => {
+test('the arc: two dreams, a tradition with a night account', async () => {
   const rows = [
     { label: 'L6', word: 'a door', purchase: true },
     { label: 'L6', word: 'a boat', purchase: true },
@@ -149,7 +153,7 @@ test('the arc: a night of two dreams, spoken by a shown tradition with a night a
   assert.equal((await readLive(none.ask, request([], one), ctx())).readings.some((r) => r.kind === 'arc'), false);
 });
 
-test('Interpret Now before the markers: G now; no purchase anywhere: traditions by the seed', async () => {
+test('Interpret Now: G now; no purchase: traditions by seed', async () => {
   const fresh = state({ markers: null, chosen: null });
   const g = JSON.stringify({ dreams: [{ dream: 1, images: [{ word: 'a door', markers: [{ marker: 'a', evidence: 'a door in the field' }] }] }] });
   const { ask, asked } = scripted({ G: [g], 'G-check': [JSON.stringify({ fail: [] })], K: [k([])], N: [block('decline'), block('reading')], 'N-check': [pass, pass], O: [] });
diff --git a/server/test/reflection-live.test.ts b/server/test/reflection-live.test.ts
index 0d2c111..072cfcf 100644
--- a/server/test/reflection-live.test.ts
+++ b/server/test/reflection-live.test.ts
@@ -27,11 +27,11 @@ const read: ReflectionRequest = {
 };
 const unread: ReflectionRequest = { lang: 'en', read: false, dreams: ['a door in the field'], writes: ['I keep walking'], from: 0, quoted: [], given: 0 };
 const pass = JSON.stringify({ pass: true, broken: [] });
-const answer = (quotes: unknown[], reflection = 'You wrote "I keep walking." In the dream: "a door in the field".') =>
+const answer = (quotes: unknown[], reflection = ['You wrote "I keep walking."', 'In the dream: "a door in the field".'].join(' ')) =>
   JSON.stringify({ reflection, quotes, thanked: false, asked_what_app_is: false });
 const response = { text: 'I keep walking', from: 'response' };
 
-test('a reflection: its quotations sited where their words stand, checked, every call counted', async () => {
+test('a reflection: each quotation sited where it stands, checked', async () => {
   const { ask, asked } = scripted({ 'U-read': [answer([response, { text: 'a door in the field', from: 'dream' }])], 'U-check': [pass] });
   const r = await reflectLive(ask, read, ctx, 1);
   assert.deepEqual(r.reflection?.quotes, [
@@ -57,7 +57,7 @@ test('nothing connected: the empty case, nothing checked', async () => {
   assert.equal(asked.length, 1);
 });
 
-test('refused whole: a quotation not found, from a decline, first not the dreamer’s, too long, a question, its check failing', async () => {
+test('what U may not give is refused whole', async () => {
   const cases: [ReflectionRequest, string, string[]][] = [
     [read, answer([response, { text: 'a cat', from: 'dream' }]), []],
     [read, answer([response, { text: 'a decline here', from: 'reading', label: 'L4' }], 'You wrote "I keep walking." "a decline here".'), []],
diff --git a/server/test/scripts.test.ts b/server/test/scripts.test.ts
index 0327f25..f37dcc3 100644
--- a/server/test/scripts.test.ts
+++ b/server/test/scripts.test.ts
@@ -221,7 +221,7 @@ test('known-bad: checks shown failing; a missing fixture reported', async () =>
   }
 });
 
-test('known-bad: a check that passes one bad output is not shown, and Haiku missing it is named', async () => {
+test('known-bad: one bad output passed; Haiku named', async () => {
   const { converse } = recorder();
   const log = logged();
   try {
@@ -287,7 +287,7 @@ test('a setup asks each step of its own model and effort', () => {
 
 const copy = readFileSync(COPY, 'utf8');
 
-test("the cases from the checked copy: N21's kept text, N23, N25, N27 to N29", () => {
+test('the cases from the checked copy, N21 to N29', () => {
   const [n21, n23, n25] = casesOf(copy);
   const q21 = quotesOf(copy, 'N21', 5);
   assert.deepEqual(n21?.dreams, [q21[0]?.replace(` ${q21[1]} `, ' ')]);
diff --git a/server/test/steps-table.test.ts b/server/test/steps-table.test.ts
index d7caa0c..4721c60 100644
--- a/server/test/steps-table.test.ts
+++ b/server/test/steps-table.test.ts
@@ -67,6 +67,7 @@ test('what is refused: a code, never a word of the table', () => {
     'an effort not known': table(step('A', { setup_B: setup('claude-haiku-5-5', 'none') })),
     'a budget in place of an effort': table(step('A', { setup_B: { model: 'claude-haiku-5-5', thinking_budget: 0 } })),
     'a cap of zero': table(step('A', { max_output_tokens: 0 })),
+    'a cap not whole': table(step('A', { max_output_tokens: 1.5 })),
     'a role not known': table(step('A', { role: 'x' })),
     'a file in a folder': table(step('A', { system: 'a/A.md' })),
     'an id not a step': table(step('a')),
@@ -211,7 +212,7 @@ test('a system prompt: the limits inside the preface, then each insert', () => {
   assert.equal(systemOf(c, read), 'DATA\n\nCHECK.');
 });
 
-test('every Cohort 0 entry builds from the copies but L (Lens Practice §15, not imported for it)', () => {
+test('every Cohort 0 entry builds from the copies but L', () => {
   const here = new URL('../instructions/', import.meta.url);
   const real = readTable(here);
   const read = (f: string) => readFileSync(new URL(f, here), 'utf8');
@@ -230,7 +231,7 @@ test('every Cohort 0 entry builds from the copies but L (Lens Practice §15, not
   assert.deepEqual(refused, ['L']);
 });
 
-test("Draft 2's A and B compose; each letter runs its own entry live", () => {
+test("Draft 2's A and B compose; each letter runs live", () => {
   const here = new URL('../instructions/', import.meta.url);
   const real = readTable(here);
   const read = (f: string) => readFileSync(new URL(f, here), 'utf8');
@@ -249,7 +250,7 @@ test("Draft 2's A and B compose; each letter runs its own entry live", () => {
   for (const id of ['C', 'D', 'E', 'N', 'U-check']) assert.equal(liveEntry(id as Step, real)?.id, id);
 });
 
-test("each setup's effort is one of the five; a budget alone, or none, is refused", () => {
+test("each setup's effort is one of the five", () => {
   for (const effort of ['low', 'medium', 'high', 'xhigh', 'max']) {
     assert.equal(parseTable(table(step('A', { setup_A: setup('claude-opus-5-5', effort) })))[0]?.setups.A.effort, effort);
   }
@@ -271,7 +272,7 @@ test("the copied table: setup B is head's message 48's", () => {
   assert.deepEqual(real.filter((e) => !e.cohort0).map((e) => e.id), ['M']);
 });
 
-test('live: one Cohort 0 entry, its inserts filled when it is built', () => {
+test('live: one Cohort 0 entry', () => {
   const steps = parseTable(
     table(step('A', { role: 'data' }), step('B', { role: 'data', cohort_0: false }), step('C', { role: 'data', inserts_at_build: ['x'] })),
   );
diff --git a/tool/app_mutations.py b/tool/app_mutations.py
index 3e5f61d..28a53c3 100644
--- a/tool/app_mutations.py
+++ b/tool/app_mutations.py
@@ -3416,8 +3416,8 @@ ROWS = [
      '  if (x is! List<Object?>) return null;\n  final keys',
      'test/journal/night_test.dart', 'misshapen readings decode to null'),
     ('A843', 'lib/journal/night.dart',
-     '  return (arc == -1 || arc == readings.length - 1) && others <= maxReadings;',
-     '  return (arc == -1 || arc == readings.length - 1) && others >= 0;',
+     '  return (arc == -1 || arc == readings.length ' '- 1) && others <= maxReadings;',
+     '  return (arc == -1 || arc == ' 'readings.length - 1) && others >= 0;',
      'test/journal/night_test.dart', 'misshapen readings decode to null'),
     ('A844', 'lib/journal/night.dart',
      '    if (r is! Map<String, Object?> || !setEquals(r.keys.toSet(), keys)) return null;',
@@ -3670,8 +3670,8 @@ ROWS = [
      '    }\n  } on ReadingFailure {',
      'test/readings/readings_test.dart', 'a reply that is not text: -1, or its own status'),
     ('A918', 'lib/readings/readings.dart',
-     '    if (reply.statusCode != 200) throw ReadingFailure(reply.statusCode);\n    try {\n      answer = await utf8.decodeStream(reply).timeout(wait);\n    } on FormatException {\n      throw const ReadingFailure(-1);\n    }\n',
-     '    try {\n      answer = await utf8.decodeStream(reply).timeout(wait);\n    } on FormatException {\n      throw const ReadingFailure(-1);\n    }\n    if (reply.statusCode != 200) throw ReadingFailure(reply.statusCode);\n',
+     '    if (reply.statusCode != 200) throw ReadingFailure(reply.statusCode);\n    try {\n      answer = await ' 'utf8.decodeStream(reply).timeout(wait);\n    } on FormatException {\n      throw const ReadingFailure(-1);\n    }\n',
+     '    try {\n      answer = await utf8.decodeStream(reply).timeout(wait);\n    } on FormatException {\n      throw ' 'const ReadingFailure(-1);\n    }\n    if (reply.statusCode != 200) throw ReadingFailure(reply.statusCode);\n',
      'test/readings/readings_test.dart', 'a reply that is not text: -1, or its own status'),
     # D160: Night images starts as Personal, in a journal opened with no settings and after "I agree".
     ('A919', 'lib/journal/pages/journal_home.dart',
@@ -4139,7 +4139,7 @@ ROWS = [
      'return (readings,);',
      'test/journal/night_test.dart', 'misshapen readings decode to null'),
     ('A1132', 'lib/journal/night.dart',
-     '  return (arc == -1 || arc == readings.length - 1) && others <= maxReadings;',
+     '  return (arc == -1 || arc == readings.length ' '- 1) && others <= maxReadings;',
      '  return others <= maxReadings;',
      'test/journal/night_test.dart', 'a reading has its kind; one arc at most, and last'),
     ('A1133', 'lib/journal/night.dart',
@@ -6175,7 +6175,7 @@ ROWS = [
      "!json.containsKey('next')",
      'test/readings/opening_test.dart', 'a next turn that is not one whole turn: -1'),
     ('A1003', 'lib/readings/opening.dart',
-     'return (dreams: a.dreams, splits: a.splits, usage: keepUsage ? a.usage : null, lines: a.lines);',
+     'return (dreams: a.dreams, splits: a.splits, usage: ' 'keepUsage ? a.usage : null, lines: a.lines);',
      'return (dreams: a.dreams, splits: a.splits, usage: a.usage, lines: a.lines);',
      'test/readings/opening_test.dart', "Dev's own: our server, with a well-shaped beta key"),
     ('A1004', 'lib/readings/opening.dart',
@@ -6533,16 +6533,16 @@ ROWS = [
     ('A1679', 'lib/journal/night.dart', 'const formatVersion = 6;', 'const formatVersion = 5;',
      'test/journal/night_test.dart', 'the file holds exactly the version-6 fields'),
     ('A1680', 'lib/journal/night.dart', "  if (version < formatVersion && (x.containsKey('lines') || x.containsKey('state'))) return null;",
-     "  if (version < formatVersion && x.containsKey('lines') && x.containsKey('state') && version < 0) return null;",
+     "  if (version < formatVersion && x.containsKey('lines') " "&& x.containsKey('state') && version < 0) return null;",
      'test/journal/night_test.dart', 'version 6: why-line, arc after three, lines and state kept'),
-    ('A1681', 'lib/journal/night.dart', '  return (arc == -1 || arc == readings.length - 1) && others <= maxReadings;',
-     '  return (arc == -1 || arc == readings.length - 1) && others <= maxReadings + 1;',
+    ('A1681', 'lib/journal/night.dart', '  return (arc == -1 || arc == readings.length ' '- 1) && others <= maxReadings;',
+     '  return (arc == -1 || arc == readings.length ' '- 1) && others <= maxReadings + 1;',
      'test/journal/night_test.dart', 'version 6: why-line, arc after three, lines and state kept'),
     ('A1682', 'lib/journal/night.dart', '    if (x is! Map<String, Object?> || !setEquals(x.keys.toSet(), _linesKeys)) return null;',
      '    if (x is! Map<String, Object?>) return null;',
      'test/journal/night_test.dart', 'version 6: why-line, arc after three, lines and state kept'),
-    ('A1683', 'lib/journal/night.dart', '  final keys = version >= formatVersion ? _whyKeys : (version == _fifthVersion ? _kindKeys : _readingKeys);',
-     '  final keys = version >= formatVersion ? _kindKeys : (version == _fifthVersion ? _kindKeys : _readingKeys);',
+    ('A1683', 'lib/journal/night.dart', '  final keys = version >= formatVersion ? _whyKeys : ' '(version == _fifthVersion ? _kindKeys : _readingKeys);',
+     '  final keys = version >= formatVersion ? _kindKeys : ' '(version == _fifthVersion ? _kindKeys : _readingKeys);',
      'test/journal/night_test.dart', 'version 6: why-line, arc after three, lines and state kept'),
     # The session keeps the lines and the state (Task 14).
     ('A1684', 'lib/readings/opening.dart', '    final composed = next.line ?? o.lines?.forTurn(next.kind);', '    final composed = next.line ?? o.lines?.forTurn(TurnKind.question);',
@@ -6561,10 +6561,10 @@ ROWS = [
      "  if (json.containsKey('lines') && lines == null && json.isEmpty) throw const ReadingFailure(-1);",
      'test/readings/orchestration_test.dart', "the mirror's lines: read whole, or the mirror is -1"),
     ('A1690', 'lib/readings/opening.dart', "  if (json.containsKey('state') && state is! Map<String, Object?>) throw const ReadingFailure(-1);",
-     "  if (json.containsKey('state') && state is! Map<String, Object?> && json.isEmpty) throw const ReadingFailure(-1);",
+     "  if (json.containsKey('state') && state is! Map<String, " "Object?> && json.isEmpty) throw const ReadingFailure(-1);",
      'test/readings/orchestration_test.dart', "a turn's state: an object kept whole, else -1"),
-    ('A1691', 'lib/readings/readings.dart', '  if ((arc != -1 && arc != readings.length - 1) || others < 1 || others > maxReadings) return null;',
-     '  if ((arc != -1 && arc != readings.length - 1) || others < 1) return null;',
+    ('A1691', 'lib/readings/readings.dart', '  if ((arc != -1 && arc != readings.length - 1) || ' 'others < 1 || others > maxReadings) return null;',
+     '  if ((arc != -1 && arc != readings.length ' '- 1) || others < 1) return null;',
      'test/readings/orchestration_test.dart', 'composed readings: kind, why-line, an arc after three'),
     # The readings shown plainly, TO TRY (D183).
     ('A1692', 'lib/journal/pages/night_page.dart', '  if (why == null) return r.text;', '  if (why != null) return r.text;',
@@ -6573,8 +6573,8 @@ ROWS = [
      '  return r.kind == ReadingKind.decline ? Lines.MP_52(tradition: tradition).text(lang) : tradition;',
      'test/readings/orchestration_test.dart', 'a reading shown plainly: W12, its why-line, its words'),
     # The close's invitations take D's lines (Task 14).
-    ('A1694', 'lib/readings/close.dart', '    final line = out.isNotEmpty && out.last.kind == kind ? out.removeLast().line : lines?.forAsk(kind);',
-     '    final line = out.isNotEmpty && out.last.kind == kind ? out.removeLast().line : null;',
+    ('A1694', 'lib/readings/close.dart', '    final line = out.isNotEmpty && out.last.kind == ' 'kind ? out.removeLast().line : lines?.forAsk(kind);',
+     '    final line = out.isNotEmpty && out.last.kind ' '== kind ? out.removeLast().line : null;',
      'test/readings/close_test.dart', 'each invitation takes the line D composed, kept'),
     ('A1695', 'lib/readings/close.dart', '      out.add(Asked(next, line: lines?.forAsk(next)));', '      out.add(Asked(next, line: lines?.forAsk(kind)));',
      'test/readings/close_test.dart', 'each invitation takes the line D composed, kept'),
diff --git a/tool/server_mutations.py b/tool/server_mutations.py
index d80c8a6..38b4bf3 100644
--- a/tool/server_mutations.py
+++ b/tool/server_mutations.py
@@ -68,10 +68,13 @@ ROWS = [
     ('S18', 'infra/stack.ts', 'authType: lambda.FunctionUrlAuthType.NONE }',
      "authType: lambda.FunctionUrlAuthType.NONE, cors: { allowedOrigins: ['*'] } }",
      'test', 'one function URL: no authentication of its own, no CORS'),
-    ('S19', 'infra/stack.ts', '      timeout: Duration.seconds(60),\n',
-     '      timeout: Duration.seconds(60),\n      reservedConcurrentExecutions: 5,\n',
+    ('S19', 'infra/stack.ts',
+     "      timeout: Duration.seconds(props.deployment === 'cohort0' ? COHORT0_SECONDS : 60),\n",
+     "      timeout: Duration.seconds(props.deployment === 'cohort0' ? COHORT0_SECONDS : 60),\n      reservedConcurrentExecutions: 5,\n",
      'test', 'no reserved concurrency yet (D71 Q12)'),
-    ('S20', 'infra/stack.ts', 'Duration.seconds(60)', 'Duration.seconds(30)',
+    ('S20', 'infra/stack.ts',
+     'COHORT0_SECONDS : 60)',
+     'COHORT0_SECONDS : 30)',
      'test', 'Node 24 on arm64, its own handler, 60 seconds'),
     ('S21', 'infra/stack.ts',
      "        conditions: { StringEquals: { 'kms:ViaService': `ssm.${REGION}.amazonaws.com` } },\n", '',
@@ -404,8 +407,9 @@ ROWS = [
     ('S140', 'src/reading.ts', '(k) => KEYS.has(k))',
      "(k) => KEYS.has(k) || k === 'id')",
      'test', 'anything else: 400'),
-    ('S141', 'src/reading.ts', 'return { request: { lang, dreams, kept } };',
-     "return { request: { lang: 'en', dreams, kept } };",
+    ('S141', 'src/reading.ts',
+     '  let request: ReadingRequest = { lang, dreams, kept };',
+     "  let request: ReadingRequest = { lang: 'en', dreams, kept };",
      'test', 'a night: its language, dreams, and kept sentences when sent'),
     ('S142', 'src/reading.ts', 'dreams.length === 0 || ',
      '',
@@ -461,19 +465,22 @@ ROWS = [
     ('S159', 'src/door.ts', 'readings: read.readings, band',
      'readings: read.readings.slice(1), band',
      'test', 'a reading: 200, the readings and band, the night as sent'),
-    ('S160', 'src/handler.ts', "readNight(of('readings'), request, asking)",
-     "readNight(of('readings').concat(all().slice(0, 1)), request, asking)",
+    ('S160', 'src/handler.ts',
+     "readNight(lettered('readings'), request, ask)",
+     "readNight(lettered('readings').concat(all().slice(0, 1)), request, ask)",
      'test', "a reading goes to its step's model with the folder's instructions"),
     ('S161', 'infra/dist.ts', "  cpSync(new URL('../instructions/', import.meta.url), new URL('instructions/', CODE), { recursive: true });\n",
      '',
      'test', 'the compiled files, the marker and the instructions, nothing else'),
     # One interface for every model call: the setting, the counts and cost, the prompt's order (head's message 34).
-    ('S162', 'src/models.ts', '(choice, prompt, deps.caching)',
+    ('S162', 'src/models.ts',
+     '(choice, prompt, deps.caching)',
      '(choice, prompt, true)',
-     'test', "a call goes to its step's model, prompt and caching switch"),
-    ('S163', 'src/models.ts', 'deps.live ? deps.setup[step]',
+     'test', "a call goes to its step's model and effort"),
+    ('S163', 'src/models.ts',
+     'deps.live ? deps.setup[step]',
      'deps.live ? deps.setup.opening',
-     'test', "a call goes to its step's model, prompt and caching switch"),
+     'test', "a call goes to its step's model and effort"),
     ('S164', 'src/models.ts', "safeLog('modelUsage', [STEPS.indexOf(step), MODELS",
      "safeLog('modelUsage', [0, MODELS",
      'test', 'each call logs its step, model, tokens and cost, numbers only'),
@@ -489,8 +496,9 @@ ROWS = [
     ('S168', 'src/handler.ts', 'caching: PROMPT_CACHING,\n      live: MODELS_LIVE,',
      'caching: !PROMPT_CACHING,\n      live: MODELS_LIVE,',
      'test', "a reading goes to its step's model with the folder's instructions"),
-    ('S509', 'src/handler.ts', 'caching: PROMPT_CACHING,\n          live: liveEntry(step, tableOf()) !== undefined,',
-     'caching: !PROMPT_CACHING,\n          live: liveEntry(step, tableOf()) !== undefined,',
+    ('S509', 'src/handler.ts',
+     'caching: PROMPT_CACHING,\n        live: liveEntry(step, tableOf()) !== undefined,',
+     'caching: !PROMPT_CACHING,\n        live: liveEntry(step, tableOf()) !== undefined,',
      'test', 'Cohort 0, Anthropic on: a fractional cost goes out whole'),
     ('S169', 'src/reading.ts', 'fixed: instructions.map((i) => i.text)',
      'fixed: [...instructions].reverse().map((i) => i.text)',
@@ -596,8 +604,10 @@ ROWS = [
      "  'mirror',\n  'opening',\n",
      "  'opening',\n  'mirror',\n",
      'test', 'the steps, and one setting naming each step its model'),
-    ('S209', 'src/models.ts', "export const ACTIVE: 'A' | 'B' = 'A';", "export const ACTIVE: 'A' | 'B' = 'B';",
-     'test', 'setups A and B; A in force; both stand-ins for now'),
+    ('S209', 'src/models.ts',
+     "export const ACTIVE: 'A' | 'B' = 'B';",
+     "export const ACTIVE: 'A' | 'B' = 'A';",
+     'test', 'setups A and B; B in force; both stand-ins for now'),
     ('S210', 'src/models.ts', 'export const MODELS_LIVE = false;', 'export const MODELS_LIVE = true;',
      'test', 'the models are switched off: every step has its stand-in'),
     ('S211', 'src/models.ts', ': { model: STAND_INS[step] };', ': deps.setup[step];',
@@ -708,7 +718,9 @@ ROWS = [
      'test', 'a mirror: 200, the dreams, the splits, its calls, its count'),
     ('S262', 'src/door.ts', 'NEXT_KINDS.indexOf(opened.next.kind)', 'NEXT_KINDS.indexOf(opened.next.kind) + 1',
      'test', 'an opening: 200, the next turn, its calls, two numbers'),
-    ('S263', 'src/door.ts', '{ next: opened.next, usage: opened.usage }', '{ next: opened.next }',
+    ('S263', 'src/door.ts',
+     '{ next: opened.next, usage: opened.usage, ',
+     '{ next: opened.next, ',
      'test', 'an opening: 200, the next turn, its calls, two numbers'),
     ('S264', 'src/door.ts', '      usage: mirrored.usage,\n', '',
      'test', 'a mirror: 200, the dreams, the splits, its calls, its count'),
@@ -720,9 +732,13 @@ ROWS = [
     ('S267', 'src/door.ts', "safeLog('openingFailed');\n    return { statusCode: 502 };",
      "safeLog('openingFailed');\n    return { statusCode: 500 };",
      'test', 'an opening: the model failing: 502 and a code'),
-    ('S268', 'src/handler.ts', "mirrorNight(of('mirror'), request, asking)", "mirrorNight(of('opening'), request, asking)",
+    ('S268', 'src/handler.ts',
+     "mirrorNight(lettered('mirror'), request, ask)",
+     "mirrorNight(lettered('opening'), request, ask)",
      'test', 'the mirror and the opening each get their letter only'),
-    ('S269', 'src/handler.ts', "openNight(of('opening'), request, asking)", "openNight(of('mirror'), request, asking)",
+    ('S269', 'src/handler.ts',
+     "openNight(lettered('opening'), request, ask)",
+     "openNight(lettered('mirror'), request, ask)",
      'test', 'the mirror and the opening each get their letter only'),
     ('S270', 'src/handler.ts', "'stand-in-opening': standInOpeningCaller,", "'stand-in-opening': standInMirrorCaller || standInOpeningCaller,",
      'test', "the opening: the opening's stand-in asks its first question"),
@@ -730,11 +746,17 @@ ROWS = [
      'test', 'the models are switched off: every step has its stand-in'),
     ('S272', 'src/models.ts', 'const caller = deps.callers[choice.model];', 'const caller = deps.callers[choice.model] ?? standInCaller;',
      'test', 'a model with no caller: the call fails, nothing logged'),
-    ('S273', 'src/reading.ts', '{ request: { lang, dreams, kept, turns } }', '{ request: { lang, dreams, kept } }',
+    ('S273', 'src/reading.ts',
+     '    request = { ...request, turns };',
+     '    request = { ...request, turns: turns.slice(1) };',
      'test', "a night's turns go with it, in order and whole"),
-    ('S274', 'src/reading.ts', '? { refused: 400 } :', '? { request: { lang, dreams, kept } } :',
+    ('S274', 'src/reading.ts',
+     '    if (turns === null) return { refused: 400 };',
+     '    if (turns === null) return { request };',
      'test', "a night's turns go with it, in order and whole"),
-    ('S275', 'src/reading.ts', "'kept', 'turns']);", "'kept']);",
+    ('S275', 'src/reading.ts',
+     "'kept', 'turns', 'state']);",
+     "'kept', 'state']);",
      'test', "a night's turns go with it, in order and whole"),
     ('S276', 'src/safe-log.ts', "  'openingFailed',\n", '',
      'check', 'src/door.ts'),
@@ -776,9 +798,9 @@ ROWS = [
      "if (choice.maxOutputTokens === undefined) throw new Error('no-profile');",
      'test', 'what fails, with a code and never a word'),
     ('S291', 'src/bedrock.ts',
-     "return choice.maxOutputTokens + THINKING_ROOM;",
-     "return choice.maxOutputTokens + THINKING_ROOM * 0;",
-     'test', 'thinking as effort, never a budget, the room on top'),
+     '  return choice.maxOutputTokens + roomFor(choice.effort);',
+     '  return choice.maxOutputTokens + roomFor(choice.effort) * 0;',
+     'test', 'the effort alone, the room for thinking on top'),
     ('S292', 'src/bedrock.ts',
      "if (prompt.words === '') throw new Error('no-words');",
      "if (prompt.words === '') throw new Error('no-text');",
@@ -795,10 +817,6 @@ ROWS = [
      "if (required) throw new Error('no-usage');",
      "if (!required) throw new Error('no-usage');",
      'test', 'missing cache counts read none; client failures show'),
-    ('S296', 'src/bedrock.ts',
-     "...(thinking === undefined ? {} : { thinking })",
-     "...{ thinking }",
-     'test', 'a request: fixed text as the system, words last'),
     ('S298', 'src/models.ts',
      "deps.prices?.[choice.model] ?? PRICES[choice.model]",
      "PRICES[choice.model]",
@@ -871,17 +889,13 @@ ROWS = [
      "if (!validPrice(price)) throw new Error('no-price');",
      "if (!validPrice(price)) throw new Error('no-profile');",
      'test', 'no price read: no request goes out, in either script'),
-    ('S320', 'scripts/known-bad.ts',
-     "fixture.input.includes(fixture.failMarker)",
-     "false",
-     'test', 'known-bad: a marker empty or in the input is refused'),
     ('S321', 'scripts/known-bad.ts',
      "[step.setups.A, step.setups.B].filter",
      "[step.setups.A].filter",
      'test', 'known-bad: checks shown failing; a missing fixture reported'),
     ('S322', 'scripts/known-bad.ts',
-     "if (!answer.text.includes(fixture.failMarker)) failedOnAll = false;",
-     "if (answer.text.includes(fixture.failMarker)) failedOnAll = false;",
+     '        if (rejects(step.id, answer.text)) rejected++;',
+     '        if (!rejects(step.id, answer.text)) rejected++;',
      'test', 'known-bad: checks shown failing; a missing fixture reported'),
     ('S323', 'src/steps-table.ts',
      "inserts: inserts.length,",
@@ -947,11 +961,13 @@ ROWS = [
     ('S344', 'src/reflection.ts', '!== 1 && given !== 2) return',
      '!== 1) return',
      'test', 'given: only 0, 1 or 2'),
-    ('S345', 'src/reflection.ts', 'x.length > 3) return null;',
-     'x.length > 4) return null;',
+    ('S345', 'src/reflection.ts',
+     '  if (arc === -1) return ' 'readings.length <= 3 ? readings : null;',
+     '  if (arc === -1) return ' 'readings.length <= 4 ? readings : null;',
      'test', 'readings: one to three, an arc only last'),
-    ('S346', 'src/reflection.ts', 'x.length === 0 || x.length > 3',
-     'x.length > 3',
+    ('S346', 'src/reflection.ts',
+     'x.length === 0 || x.length > 4',
+     'x.length > 4',
      'test', 'readings: one to three, an arc only last'),
     ('S347', 'src/reflection.ts', 'keysOf(r) !== READING_KEYS',
      "keysOf(r) === READING_KEYS + ','",
@@ -965,8 +981,9 @@ ROWS = [
     ('S350', 'src/reflection.ts', 'if (!(READING_KINDS as readonly unknown[]).includes(kind)) return null;\n',
      '',
      'test', 'readings: one to three, an arc only last'),
-    ('S351', 'src/reflection.ts', 'arc === -1 || arc === readings.length - 1',
-     'arc >= -1',
+    ('S351', 'src/reflection.ts',
+     '  return arc === readings.length - 1 ? readings : null;',
+     '  return arc >= -1 ? readings : null;',
      'test', 'readings: one to three, an arc only last'),
     ('S352', 'src/reflection.ts', 'marks.length > 0 || ',
      '',
@@ -1067,8 +1084,9 @@ ROWS = [
     ('S384', 'src/handler.ts', "'stand-in-reflection': standInReflectionCaller,",
      "'stand-in-reflection': standInOpeningCaller || standInReflectionCaller,",
      'test', "the reflection: the stand-in's placeholder, numbered"),
-    ('S385', 'src/handler.ts', "reflectNight(of('reflection'), request, asking)",
-     "reflectNight(of('readings'), request, asking)",
+    ('S385', 'src/handler.ts',
+     "reflectNight(lettered('reflection'), request, ask)",
+     "reflectNight(lettered('readings'), request, ask)",
      'test', 'the reflection gets its letter only, readings shuffled each call'),
     ('S386', 'src/models.ts', "reflection: 'stand-in-reflection',",
      "reflection: 'stand-in',",
@@ -1242,8 +1260,9 @@ ROWS = [
      'test', 'the mirror runs A alone, the correction B alone'),
     ('S447', 'src/correction.ts', "ask('correction', promptOf", "ask('mirror', promptOf",
      'test', "the correction: the correction step's call, its answer and its usage"),
-    ('S448', 'src/handler.ts', "mirrorNight(of('mirror'), request, asking)",
-     "mirrorNight(of('mirror').concat(of('correction')), request, asking)",
+    ('S448', 'src/handler.ts',
+     "mirrorNight(lettered('mirror'), request, ask)",
+     "mirrorNight(lettered('mirror').concat(lettered('correction')), request, ask)",
      'test', 'the correction gets B.md, the mirror A.md, each its own'),
     ('S449', 'src/handler.ts', "'stand-in-correction': standInCorrectionCaller,",
      "'stand-in-correction': standInMirrorCaller || standInCorrectionCaller,",
@@ -1324,26 +1343,26 @@ ROWS = [
      'test', 'a request over the byte limit: never sent, key unread'),
     ('S480', 'src/anthropic.ts', "if (cache) throw new Error('no-caching');", "if (cache && prompt.words === '') throw new Error('no-caching');",
      'test', 'refused before sending: no cap, no words, caching, not Claude'),
-    ('S481', 'src/anthropic.ts', 'max_tokens: choice.maxOutputTokens + THINKING_ROOM,', 'max_tokens: choice.maxOutputTokens + 0 * THINKING_ROOM,',
+    ('S481', 'src/anthropic.ts',
+     '    max_tokens: choice.maxOutputTokens + room,',
+     '    max_tokens: choice.maxOutputTokens + 0 * room,',
      'test', 'the request: system blocks first, the words last, nothing else'),
-    ('S482', 'src/effort.ts', "return { effort, thinking: { type: 'between_tools' } };", 'return { effort };',
-     'test', 'the thinking budget as effort: each model its least thinking'),
     ('S483', 'src/anthropic.ts', "const m = geo === 'us' ? US_MULTIPLIER : 1;", "const m = geo === 'us' ? 1 : US_MULTIPLIER;",
      'test', 'the prices as read, per million tokens, in millionths per token'),
-    ('S484', 'src/effort.ts', 'if (budget > 0) return { effort, thinking:', 'if (budget > 1024) return { effort, thinking:',
-     'test', 'the thinking budget as effort: each model its least thinking'),
-    ('S485', 'src/bedrock.ts', 'output_config: { effort },', "output_config: { effort: effort === 'medium' ? 'low' : effort },",
-     'test', 'thinking as effort, never a budget, the room on top'),
-    ('S486', 'src/bedrock.ts', 'return choice.maxOutputTokens + THINKING_ROOM;', 'return choice.maxOutputTokens + 0 * THINKING_ROOM;',
-     'test', 'thinking as effort, never a budget, the room on top'),
     ('S487', 'src/models.ts', 'if (failure instanceof ModelFailure) safeLog(', 'if (failure instanceof ModelFailure && failure.code > 0) safeLog(',
      'test', 'a model failing by code: the call fails, its code logged'),
-    ('S488', 'src/steps-table.ts', "if (parts.length !== 2) throw new Error('no-preface-mark');", "if (parts.length > 2) throw new Error('no-preface-mark');",
+    ('S488', 'src/steps-table.ts',
+     '  if (parts.length === 2) text = parts.join(read(preface));',
+     '  if (parts.length >= 2) text = parts.join(read(preface));',
      'test', 'no preface mark, two marks, or another mark left: refused'),
-    ('S489', 'src/steps-table.ts', "if (MARK.test(text)) throw new Error('inserts');", "if (MARK.test(text) && text === '') throw new Error('inserts');",
+    ('S489', 'src/steps-table.ts',
+     "  if (LEFT.test(text)) throw new Error('inserts');",
+     "  if (LEFT.test(text) && text === '') throw new Error('inserts');",
      'test', 'no preface mark, two marks, or another mark left: refused'),
-    ('S490', 'src/steps-table.ts', 'entry !== undefined && entry.cohort0 && entry.inserts === 0', 'entry !== undefined && entry.inserts === 0',
-     'test', 'live: one Cohort 0 entry, no inserts'),
+    ('S490', 'src/steps-table.ts',
+     '  return entry !== undefined && entry.cohort0 ? entry : undefined;',
+     '  return entry !== undefined ? entry : undefined;',
+     'test', 'live: one Cohort 0 entry'),
     ('S491', 'src/steps-table.ts', 'const s = entry.setups[which];', "const s = entry.setups[which === 'B' ? 'A' : which];",
      'test', "Draft 2's setups: A all Opus, B its own"),
     ('S492', 'src/door.ts', 'deps.readParameter(deps.betaKeyParameter ?? BETA_KEY_PARAMETER)', "deps.readParameter(deps.betaKeyParameter === '' ? '' : BETA_KEY_PARAMETER)",
@@ -1360,20 +1379,26 @@ ROWS = [
      'test', 'Cohort 0, Anthropic off: the stand-ins, nothing sent'),
     ('S498', 'src/handler.ts', 'betaKeyParameter: BETA_KEY_OF[deployment],', 'betaKeyParameter: BETA_KEY_OF.testers,',
      'test', 'the Cohort 0 server answers its own key, not the testers'),
-    ('S499', 'src/handler.ts', 'live: liveEntry(step, tableOf()) !== undefined,', 'live: tableOf().length > 0,',
-     'test', 'Cohort 0, Anthropic on: an unwired step keeps its stand-in'),
-    ('S500', 'src/handler.ts', 'return entry === undefined ? lettered(step) :', "return entry === undefined || step === 'mirror' ? lettered(step) :",
-     'test', 'Cohort 0, Anthropic on: the mirror calls Opus, A composed'),
-    ('S501', 'src/handler.ts', 'prices: anthropicPrices(GEO),', "prices: anthropicPrices(GEO === 'us' ? 'global' : GEO),",
-     'test', 'Cohort 0, Anthropic on: the mirror calls Opus, A composed'),
+    ('S500', 'src/handler.ts',
+     'return entry === undefined ? lettered(step) :',
+     "return entry === undefined || step === 'mirror' ? lettered(step) :",
+     'test', 'Cohort 0: the mirror calls Opus for A, D beside it'),
+    ('S501', 'src/handler.ts',
+     'prices: anthropicPrices(GEO),',
+     "prices: anthropicPrices(GEO === 'us' ? 'global' : GEO),",
+     'test', 'Cohort 0: the mirror calls Opus for A, D beside it'),
     ('S502', 'src/models.ts', "export const COHORT0_MODELS: Cohort0Models = 'anthropic';", "export const COHORT0_MODELS: Cohort0Models = 'stand-in';",
      'test', 'Cohort 0, Anthropic off: the stand-ins, nothing sent'),
     ('S503', 'scripts/three-models.ts', 'dreams: n.dreams })', 'dreams: n.dreams.slice(0, 1) })',
      'test', 'three models: night-only steps, each model, each night'),
-    ('S504', 'scripts/three-models.ts', "if (pick !== 'three') return [{ model: step.setups[pick].model,", "if (pick !== 'three') return [{ model: step.setups.A.model,",
-     'test', 'a setup asks each step of its own model and budget'),
-    ('S505', 'scripts/cases.ts', ".replace(` ${n21[1] ?? ''} `, ' ');", ".replace(` ${n21[1] ?? ''}! `, ' ');",
-     'test', "the cases from the checked copy: N21's kept text, N23, N25"),
+    ('S504', 'scripts/three-models.ts',
+     "if (pick !== 'three') return [{ model: step.setups[pick].model,",
+     "if (pick !== 'three') return [{ model: step.setups.A.model,",
+     'test', 'a setup asks each step of its own model and effort'),
+    ('S505', 'scripts/cases.ts',
+     ".replace(` ${n21[1] ?? ''} `, ' ');",
+     ".replace(` ${n21[1] ?? ''}! `, ' ');",
+     'test', 'the cases from the checked copy, N21 to N29'),
     ('S506', 'scripts/run.ts', '() => r.readKey(ANTHROPIC_KEY_PARAMETER),', '() => r.readKey(`${ANTHROPIC_KEY_PARAMETER}-x`),',
      'test', "the runner's Anthropic way: the key by name, no config"),
     ('S507', 'scripts/cases.ts', 'deps.save(name, { case: c.name, model, failed: true });', 'deps.save(name, { case: c.name, model, failed: !true });',
@@ -1381,6 +1406,122 @@ ROWS = [
     # The first real mirror (Task 18): a call's cost is whole millionths, which the phone requires.
     ('S508', 'src/models.ts', 'const cost = Math.round(costOf(price, answer.usage));', 'const cost = costOf(price, answer.usage) * 1;',
      'test', 'Cohort 0, Anthropic on: a fractional cost goes out whole'),
+    # The orchestration (D182, D183): the table's efforts (Task 4).
+    ('S510', 'src/steps-table.ts', "const effort = (EFFORTS as readonly " "unknown[]).includes(s['effort']) ? (s['effort'] as Effort) : bad();", "const effort = (EFFORTS as readonly unknown[]).includes(s['effort']) " "|| true ? (s['effort'] as Effort) : bad();", 'test', "each setup's effort is one of the five"),
+    ('S511', 'src/anthropic.ts', '    output_config: { effort: choice.effort },', "    output_config: { effort: 'low' },",
+     'test', "the table's effort alone; its room for thinking"),
+    ('S512', 'src/effort.ts', '  low: 2000,', '  low: 8000,', 'test', "the table's effort alone; its room for thinking"),
+    ('S513', 'src/effort.ts', "  if (effort === undefined) throw new Error('no-effort');", '  if (effort === undefined) return 8000;',
+     'test', 'the effort alone, the room for thinking on top'),
+    ('S514', 'src/bedrock.ts', 'additionalModelRequestFields: { output_config: { effort: choice.effort as Effort } },',
+     "additionalModelRequestFields: { output_config: { effort: 'high' as Effort } },", 'test', 'the effort alone, the room for thinking on top'),
+    # The inserts read (Task 5).
+    ('S515', 'src/instructions.ts', '  if (!Array.isArray(lenses) || lenses.length !== 12) return bad();', '  if (!Array.isArray(lenses)) return bad();',
+     'test', 'the inserts: marks, lenses and budget, refused on any doubt'),
+    ('S516', 'src/instructions.ts', "    if (typeof file !== 'string' || !/^[a-z-]+\\.md$/.test(file)) return bad();",
+     "    if (typeof file !== 'string') return bad();", 'test', 'the inserts: marks, lenses and budget, refused on any doubt'),
+    ('S517', 'src/instructions.ts', "(b['lenses'] as number) > 3) return bad();", "(b['lenses'] as number) > 4) return bad();",
+     'test', 'the inserts: marks, lenses and budget, refused on any doubt'),
+    # Every entry's system prompt (Task 6).
+    ('S518', 'src/steps-table.ts', '  text = text.replace(FILE_MARK, (_mark, file: string) => read(file));',
+     '  text = text.replace(FILE_MARK, (mark) => mark);', 'test', 'a system prompt: the limits inside the preface, then each insert'),
+    ('S519', 'src/steps-table.ts', "  else if (parts.length === 1 && step.role === " "'check') text = `${read(preface)}\\n\\n${own}`;",
+     "  else if (parts.length === 1 && " "step.role === 'check') text = own;", 'test', 'a system prompt: the limits inside the preface, then each insert'),
+    ('S520', 'src/steps-table.ts', '  text = text.replace(MARK, (mark, name: string) => marks[name] ?? mark);',
+     "  text = text.replace(MARK, (_mark, name: string) => marks[name] ?? '');", 'test', 'a system prompt: the limits inside the preface, then each insert'),
+    ('S521', 'src/steps-table.ts', '  return entry !== undefined && entry.cohort0 ? entry : undefined;',
+     '  return entry !== undefined && entry.cohort0 ' '&& entry.inserts === 0 ? entry : undefined;', 'test', "Draft 2's A and B compose; each letter runs live"),
+    # The engine (Task 7).
+    ('S522', 'src/orchestrate.ts', '  for (let attempt = 0; attempt < rule.tries; attempt++) {', '  for (let attempt = 0; attempt <= rule.tries; attempt++) {',
+     'test', 'twice failed: the fallback, no third try'),
+    ('S523', 'src/orchestrate.ts', '    if (failure instanceof ModelFailure) return null;', '    if (failure instanceof ModelFailure || failure instanceof Error) return null;', 'test', "a model's failure is a failed try; the build's is not"),
+    ('S524', 'src/orchestrate.ts', '  return pass && broken.length === 0;', '  return pass;', 'test', 'the verdict, read strictly'),
+    ('S525', 'src/orchestrate.ts', "  return s !== '' && squeeze(text).includes(s);", '  return squeeze(text).includes(s);',
+     'test', "the night's words: exact, any whitespace run matching any"),
+    ('S526', 'src/orchestrate.ts', '  const lower = ` ${line.toLowerCase().replace(', '  const lower = ` ${line.replace(',
+     'test', 'the list words: whole words or phrases, any case'),
+    ('S527', 'src/orchestrate.ts', "  if (/\\{\\{[a-z_]+\\}\\}/.test(text)) throw new Error('fills');", "  if (text === '') throw new Error('fills');",
+     'test', 'run-time fills put in; one left unfilled refused'),
+    # The mirror's lines (Task 8).
+    ('S528', 'src/opening-live.ts', "  if (lang !== 'en') return { lines: NO_LINES, usage: [] };", "  if (lang !== 'en' && lang !== 'sv') " "return { lines: NO_LINES, usage: [] };", 'test', 'D or its check unreadable: every line its stand-in'),
+    ('S529', 'src/opening-live.ts', '      return [k, filled(line) && !holdsListWord(line, list) ? line : null];', '      return [k, filled(line) && list !== null ? line : null];',
+     'test', 'a line holding a list word is never shown'),
+    ('S530', 'src/opening-live.ts', '      return [k, composed[k] !== null && isRecord(v) ' '&& passOf(v) === true ? composed[k] : null];',
+     '      return [k, composed[k] !== null && isRecord(v) ' '&& passOf(v) !== null ? composed[k] : null];', 'test', 'the six lines: those D-check fails are null'),
+    ('S531', 'src/handler.ts', '        return { ...mirrored, usage: [...mirrored.usage, ...composed.usage], lines: composed.lines };',
+     '        return { ...mirrored, usage: [...mirrored.usage], lines: composed.lines };', 'test', 'Cohort 0: the mirror calls Opus for A, D beside it'),
+    # The opening's turns (Task 9).
+    ('S532', 'src/opening-live.ts', '  const added = (missing ?? []).filter((i) => inDream(i.word, night.dreams, i.dream));', '  const added = missing ?? [];',
+     'test', 'the first call: the inventory, then what stood out'),
+    ('S533', 'src/opening-live.ts', "    const oneImage = inv !== null && (inv.shape " "=== 'fragment' || inv.images.length <= 1);",
+     "    const oneImage = inv !== null && inv.images.length <= 0;", 'test', 'one image: no stood-out, the first question at once'),
+    ('S534', 'src/opening-live.ts', "    if (!oneImage) return done(turn('stoodOut'));", "    if (!oneImage && inv !== null) return done(turn('stoodOut'));",
+     'test', 'C naming an image not told: again once, then unknown'),
+    ('S535', 'src/opening-live.ts', '      if (judged.length >= 2 && judged.slice(-2).every(dry)) {', '      if (judged.length >= 3 && judged.slice(-2).every(dry)) {',
+     'test', 'two dry answers in a row: no_yield, then the stance'),
+    ('S536', 'src/opening-live.ts', "      state = { ...state, stop: 'composition_failed' };", "      state = { ...state, stop: 'no_yield' };",
+     'test', 'E failing twice: composition_failed, then the stance (N20)'),
+    ('S537', 'src/opening-live.ts', '      if ((q.match(/\\?/g) ?? []).length !== 1 || ' 'holdsListWord(q, list) || !known(anchor)) return null;',
+     '      if (holdsListWord(q, list) || !known(anchor)) return null;', 'test', 'a question checked, composed again once; list words refused'),
+    ('S538', 'src/opening-live.ts', '(state.images?.length ?? 0) > 1 && questions(night.turns).length > 0) return turn', '(state.images?.length ?? 0) > 9 && questions(night.turns).length > 0) return turn',
+     'test', 'a night grown past one image: the late stood-out'),
+    ('S539', 'src/opening-live.ts', "        thanked ||= x['thanked'];", '        thanked ||= false;', 'test', 'after the stance: F, then the asking'),
+    ('S540', 'src/opening-live.ts', '          if (marker !== null && words.some((s) => occursIn(marker.evidence, s))) placed.push(marker);',
+     '          if (marker !== null && (words.some((s) => ' 'occursIn(marker.evidence, s)) || true)) placed.push(marker);', 'test', 'after the asking: markers, chain, bridge'),
+    ('S541', 'src/opening-live.ts', '    return placed.filter((m) => !failing(m));', '    return placed.filter((m) => failing(m) || true);',
+     'test', 'G-check drops the markers it fails'),
+    ('S542', 'src/opening-live.ts', '    if (p.length > 0) set = p;', '    if (p.length > 9) set = p;', 'test', 'the chain: pointed, came back, the seed; then the spill'),
+    ('S543', 'src/opening-live.ts', '    if (r.length > 0) set = r;', '    if (r.length > 9) set = r;', 'test', 'the chain: pointed, came back, the seed; then the spill'),
+    ('S544', 'src/opening-live.ts', '    line.includes(chosen.word) &&', '    line !== chosen.word &&', 'test', 'the bridge held back, or its stand-in with the word'),
+    ('S545', 'src/opening-live.ts', "  if (v !== null && v['should_hold'] " "=== true) return { held: true };", "  if (v !== null && v['should_hold'] " "=== false) return { held: true };",
+     'test', 'after the asking: markers, chain, bridge'),
+    ('S546', 'src/opening-live.ts', '  return Math.min(5, 1 + images + ' '(askingPresent(turns, state) ? 1 : 0));', '  return Math.min(5, 1 + images + ' '(askingPresent(turns, state) ? 0 : 0));',
+     'test', 'stood out, came back, and the depth score'),
+    ('S547', 'src/opening-live.ts', "&& lower(anchors[i] ?? '') !== lower(img.word)),", "&& lower(anchors[i] ?? '') !== 'x'),",
+     'test', 'stood out, came back, and the depth score'),
+    ('S548', 'src/opening-live.ts', '  if (!isRecord(x) || keysOf(x) !== STATE_KEYS) return undefined;', '  if (!isRecord(x) || STATE_KEYS === "") return undefined;',
+     'test', 'the state: as given back, or refused whole'),
+    ('S549', 'src/opening.ts', '  return state === undefined ? { refused: ' '400 } : { request: { ...request, state } };',
+     '  return state === undefined ? { request ' '} : { request: { ...request, state } };', 'test', 'a state that is not one whole: 400, nothing asked'),
+    ('S550', 'src/reading.ts', '    if (state === undefined) return { refused: 400 };', '    if (state === undefined) return { request };',
+     'test', 'a state that is not one whole: 400, nothing asked'),
+    ('S551', 'src/door.ts', '...(opened.state === undefined ? {} : { state: opened.state })', '...(opened.state === undefined ? {} : { state: null })',
+     'test', 'composed: lines, state, kind and why-line go out as made'),
+    ('S552', 'src/door.ts', '...(mirrored.lines === undefined ? {} : { lines: mirrored.lines }),', '...(mirrored.lines === undefined ? {} : { lines: null }),',
+     'test', 'composed: lines, state, kind and why-line go out as made'),
+    # The reflection (Task 10).
+    ('S553', 'src/reflection-live.ts', "  if (wordCount(text) > MOST_WORDS || !text.trim().endsWith('.') || text.includes('?')) return null;",
+     '  if (wordCount(text) > MOST_WORDS) return null;', 'test', 'what U may not give is refused whole'),
+    ('S554', 'src/reflection-live.ts', "list[0]?.['from'] !== FIRST[request.read ? 'read' : 'unread']", "list[0]?.['from'] === FIRST[request.read ? 'read' : 'unread'] + 'x'",
+     'test', 'what U may not give is refused whole'),
+    ('S555', 'src/reflection-live.ts', '      if (!quoted.some((s) => overlaps(s, site))) return site;', '      if (quoted.length >= 0) return site;',
+     'test', 'a site already quoted in this budget is never quoted again'),
+    ('S556', 'src/reflection-live.ts', "  if (check.answer === null || passOf(check.answer) !== true) throw new Error('reflection-unreadable');",
+     "  if (check.answer === null || passOf(check.answer) === null) throw new Error('reflection-unreadable');", 'test', 'what U may not give is refused whole'),
+    # The readings' chain (Task 11).
+    ('S558', 'src/reading-live.ts', 'p.needs.every((n) => told[n])', 'p.needs.every((n) => told[n] || true)',
+     'test', 'a tradition needing what was not told is never chosen'),
+    ('S559', 'src/reading-live.ts', '  const ranked = anchor.length + spill.length > 0 ? ' '[...anchor, ...spill] : seeded(labels, state.seed);',
+     '  const ranked = anchor.length + spill.length > 0 ? ' '[...spill, ...anchor] : seeded(labels, state.seed);', 'test', 'anchor before spill'),
+    ('S560', 'src/reading-live.ts', "      if (block.kind === 'decline' && declines >= 1) {", "      if (block.kind === 'decline' && declines >= 2) {",
+     'test', 'a second decline gives its slot to the next'),
+    ('S561', 'src/reading-live.ts', '(failed > 0 || shown.length === 0)) throw', '(failed > 99 || shown.length === 99)) throw',
+     'test', 'a span not in its dream: again, then the failed reading'),
+    ('S562', 'src/reading-live.ts', "      if (!filled(p['span']) || !occursIn(p['span'], dreams[(d " "as number) - 1] ?? '') || !filled(p['text'])) return null;",
+     "      if (!filled(p['span']) || !occursIn(p['span'], dreams.join(' ')) || !filled(p['text'])) return null;", 'test', 'a span not in its dream: again, then the failed reading'),
+    ('S563', 'src/reading-live.ts', '        if (again.passed) (s as { block: Block }).block = amended;', '        if (again.passed || true) (s ' 'as { block: Block }).block = amended;',
+     'test', "O's sentence, kept only when N-check passes again"),
+    ('S564', 'src/reading-live.ts', '?.night === true),', '?.night !== undefined),', 'test', 'the arc: two dreams, a tradition with a night account'),
+    ('S565', 'src/reading-live.ts', '  const ranked = anchor.length + spill.length > 0 ? ' '[...anchor, ...spill] : seeded(labels, state.seed);', '  const ranked = anchor.length + spill.length > 0 ? ' '[...anchor, ...spill] : seeded(labels, state.seed).slice(11);', 'test', 'Interpret Now: G now; no purchase: traditions by seed'),
+    # The Cohort 0 function's time (Task 12).
+    ('S566', 'infra/stack.ts', 'export const COHORT0_SECONDS = 300;', 'export const COHORT0_SECONDS = 60;', 'test', 'the Cohort 0 server names itself; the testers one sets nothing'),
+    # The scripts (Task 13).
+    ('S567', 'scripts/known-bad.ts', "  if (id === 'C-check') return Array.isArray(a['missing']) && a['missing'].length > 0;",
+     "  if (id === 'C-check') return Array.isArray(a['missing']) && a['missing'].length >= 0;", 'test', "known-bad: each check's verdict, read strictly"),
+    ('S568', 'scripts/known-bad.ts', "        if (setup.model === 'claude-haiku-5-5' && step.setups.B.model === setup.model) result.haikuMissed.push(step.id);",
+     "        if (setup.model === 'claude-opus-5-5' && step.setups.B.model === setup.model) result.haikuMissed.push(step.id);", 'test', 'known-bad: one bad output passed; Haiku named'),
+    ('S569', 'scripts/cases.ts', "    { name: 'N29', step: 'correction', entry: 'B', " "dreams: [n29[1] ?? ''], utterance: n29[2] ?? '' },",
+     "    { name: 'N29', step: 'correction', entry: 'B', " "dreams: [n29[1] ?? ''], utterance: n29[3] ?? '' },", 'test', 'the cases from the checked copy, N21 to N29'),
 ]
 
 
```

## Part 8, second amendment: head's messages 50 and 51 (2026-12-01)

**Head's message 50** answers questions 1 to 20; **message 51** answers 25 to 29. What each changes here:

| Item | Ruling | In the plan |
|---|---|---|
| 50.1 | Import the Waking-Material Pass (C82-I, 32eeb771) as a checked copy; use it for K's `needs_not_told` | Import row committed (`0f295ec`); the paste is below. Its use waits for its text: **Task 11b** (below) |
| 50.2 | The inserts by the generator, word for word, guarded; Model Work ships no copy | As built (Task 5) |
| 50.3 | Q held until the lists are filed; X off | As built (Task 11) |
| 50.4 | A check's prompt: the data preface, then the check file | As built (Task 6) |
| 50.5 | **Change**: the night's seed drawn once on the phone, kept in the night, fixed at first render, sent with each request as a bare number | **Task 14c** (below): the seed leaves the opening's state |
| 50.6 | Run-time fills word for word from C's inventory and Lens Practice's budget | As built (Tasks 9, 11) |
| 50.8, 10, 11 | Dev runs setup B; D's lines kept in the night; the opening's opaque state | As built |
| 50.12 | J and L don't run until Product places AI·10 and W8/W9 | As built |
| 50.16–20 | As the leans; 16: the same request again, and for N only the failed check named (the rule broken, never the dreamer's words) | **Task 14c**: N's second try carries `failed_check` |
| 51.25 | The arc only by traditions whose §10 opens "Yes" (today Talmudic, Biblical) | As built |
| 51.26 | Stood out and came back by matching plain forms, by rule | As built |
| 51.27 | Any answer to the asking counts, "nothing" included (to Interpretation) | As built |
| 51.28 | Lens Practice's own words for the budget | As built |
| 51.29 | A READING that fails twice is not offered and not replaced; a DECLINE that fails its check is replaced by the next tradition with purchase, else the slot stays empty | **Task 14c** |

### Task 14c · the night's seed from the phone; N's decline replaced and its failed check named

- **The seed** (50.5). The phone: `Night.seed` (night file version 6, the same storage change), drawn once with the
  phone's secure random at the night's first Start Interpretation, when the mirror is first kept
  (`Session._askMirror`), and never redrawn (`withSeed` keeps the first; `Journal.keepOpening` passes it once);
  `openingRequest` and the readings' `requestOf` send it as `seed`, a bare whole number below 2³²; the mirror and the
  correction never do. The server: `seed` read on `/opening` and `/reading` (a number of any other shape is 400); the
  opening's state no longer carries one; `openLive` and `readLive` take the night's seed and refuse to run without it
  (`no-seed`, 502 at the door); the chain's tie, the traditions' order inside each group and the arc's tie all use
  it. The reflection's readings keep their fresh seeded order per call (The Close, U-read's tail: "fresh seeded order
  per call"), which is not the night's seed and is never sent.
- **N** (51.29, 50.16). A reading whose spans fail (Lens Practice §4.2) or whose N-check fails is composed again once,
  its tail gaining `failed_check`: the code of the span check it failed (one of ten, `NFailure`), or the rules N-check
  names as broken that stand word for word in N's own rules (so no word of the dreamer's, or of the model's own, goes
  back); then, failing again, it is not offered and not replaced. A decline whose spans or check fail is never
  composed again: its slot goes to the next tradition with purchase, else stays empty; a second decline likewise.
- **Tests**: the seed through the file (bounds; a version-5 file never holds one), kept once, sent with each turn
  and the readings and never with the mirror; a seed not whole refused at the door; an opening without one asks
  nothing; a decline failing its check, or its spans, gives its slot to the next; a reading's second try names the
  failed check, and a broken rule not in N's own words is never sent back.
- **Rows**: S570 to S580 and A1696 to A1703. Every existing row on the changed files was run again: server 138 on
  six files (eight first missed: two named the door test renamed here, four did not compile and were rewritten, and
  the decline test let both traditions run in the first batch, now three with purchase for two slots), then all 138
  caught, and `handler.ts`'s 27 again after its fake table gained C; app 363 on four files (A1699 named a test that
  does not decode; it names the seed's), all caught. 14 rows' strings followed the seed into the code they break
  (A850, A865, A1073, A1123, A1183, A1184, A1186, A1187, S275, S559, S562, S565, S579 and the new ones). Totals: 559
  server rows, 1,574 app rows.
- **Counts after it**: server `ℹ tests 495`, `ℹ fail 0`; app `+1343 ~9: All tests passed!`.
- **Commit**: `Server and app: the night's seed drawn once on the phone, kept and sent; N's failed decline replaced,
  a reading's failed check named (head's messages 50 and 51)`.

### Task 11b · K's needs against the Waking-Material Pass (after its import; block then)

50.1 asks K's `needs_not_told` to be decided against the Waking-Material Pass's table. Until its text is in
`docs/source/`, Claude Code cannot read which traditions the stance, the asking and the bridge answer may let read, so
the block is written after the import, as Task 2 was for the table: Claude Code reads the copied pass, records what
"The table" gives, and appends the block (the generator copying the table word for word into the inserts, as it does
Lens Practice's budget; K's selection reading it; tests on invented tables; rows). Meanwhile the readings choose as
built: a need is met only by tonight's stance (`tonight_stance`) and the session's asking (`session_asking`); the bridge
answer supplies nothing; a tradition needing anything else is not chosen.

**The import paste** (Paste 5 — Terminal, documents repository clean and synced):

```
cd ~/Developer/soul-dreams-app && sh .scratch/for-build-chat/waking-import.sh && git status --short
```

Expected: `waking-import: interpretation/lens-register/lens-register-waking-material-pass.md prefix 32eeb771 matches`;
`import: hash ok, copied docs/source/lens-register-waking-material-pass.md`; `import: recorded in docs/source/SOURCES`;
`waking-import: done; review git status, then commit`; `git status` showing `docs/source/SOURCES` modified and the one
new file. Then:

```
cd ~/Developer/soul-dreams-app && git add docs/source && git commit -m "Docs: the Waking-Material Pass (C82-I), imported (head's message 50, item 1)" && git log --oneline -1
```

A `STOP` or `refused` line: stop and bring it to the Build chat.

### The second amendment's proof

Task 3's block, the eleven blocks of Part 8 and Task 14c's, applied in order with `git apply` to a fresh copy of
`d7a23ba` (the generator run after 5 and 7): `server/src`, `server/test`, `server/scripts`, `server/infra`,
`server/instructions`, `app/lib`, `app/test` and `tool` byte-identical to the build; `npm run check` clean; `ℹ tests
495`, `ℹ fail 0`; `No issues found!`; `+1343 ~9: All tests passed!`; `modelgen: equal`; the guards find nothing new.
Not proven here: anything live, and the rehearsal on a phone. Part 5's order gains Paste 5 (the import) before the
implementation, and Task 11b's block after it.

### Block: Task 14c · the night's seed from the phone; N's decline replaced and its failed check named

```diff
diff --git a/app/lib/journal/journal.dart b/app/lib/journal/journal.dart
index 54f75b8..ddf2aac 100644
--- a/app/lib/journal/journal.dart
+++ b/app/lib/journal/journal.dart
@@ -216,10 +216,11 @@ final class Journal {
   /// was built from: a told dream in the night that is not one of them
   /// arrived since (a recording's words, D166), and is kept after the
   /// corrected dreams, before the recordings still waiting. A read night
-  /// keeps the opening it was read with. Returns whether the night was
-  /// there.
+  /// keeps the opening it was read with. [seed], where given, becomes the
+  /// night's seed if it has none (it keeps its first). Returns whether the
+  /// night was there.
   Future<bool> keepOpening(String id, Opening? opening,
-          {List<ModelUsage>? usage, List<String>? dreams, List<String>? was}) =>
+          {List<ModelUsage>? usage, List<String>? dreams, List<String>? was, int? seed}) =>
       _store.update(id, (n) {
         if (n.readings != null) return n;
         final entries = dreams == null
@@ -231,7 +232,9 @@ final class Journal {
                 ...n.entries.whereType<Waiting>(),
               ];
         if (entries.isEmpty) return null;
-        return n.withEntries(entries).withOpening(opening, usage: usage);
+        // The night's seed: the first given is kept, never another (head's message 50, item 5).
+        final kept = seed == null ? n : n.withSeed(seed);
+        return kept.withEntries(entries).withOpening(opening, usage: usage);
       });
 
   // The told dreams of [entries] that are not among [was], each of [was]
diff --git a/app/lib/journal/night.dart b/app/lib/journal/night.dart
index 59c8d41..0f89574 100644
--- a/app/lib/journal/night.dart
+++ b/app/lib/journal/night.dart
@@ -23,7 +23,8 @@
 // why-line, which W12 heads, and an arc may follow three readings; the
 // opening holds the six lines D composed with the mirror and what our
 // server's next opening call needs (its state, kept whole and read by
-// nothing on the phone). Version 1 to 5 files still read, with what they
+// nothing on the phone); and the night holds its seed, drawn once on the
+// phone (head's message 50, item 5). Version 1 to 5 files still read, with what they
 // did not hold null and each reading a reading, and are written as version
 // 6 when next saved.
 import 'dart:convert';
@@ -54,6 +55,10 @@ const _keys = {'version', 'id', 'firstRecorded', 'date', 'closes', 'lang', 'name
 const _readKeys = {..._keys, 'readings', 'usage'};
 const _openingKeys = {..._readKeys, 'opening'};
 const _closeKeys = {..._openingKeys, 'band', 'close', 'before'};
+const _seedKeys = {..._closeKeys, 'seed'};
+
+/// The largest seed a night holds: 32 bits.
+const maxSeed = 0xFFFFFFFF;
 const _readingKeys = {'lens', 'text'};
 const _kindKeys = {..._readingKeys, 'kind'};
 const _whyKeys = {..._kindKeys, 'why'};
@@ -732,6 +737,7 @@ final class Night {
     this.band,
     this.close,
     this.before,
+    this.seed,
   }) : entries = List.unmodifiable(entries ?? [for (final d in dreams) Told(d)]),
        readings = readings == null ? null : List.unmodifiable(readings),
        usage = usage == null ? null : List.unmodifiable(usage) {
@@ -739,6 +745,7 @@ final class Night {
     if (readings != null && opening?.mirror != null) throw ArgumentError('opening');
     if (entries != null && dreams.isNotEmpty) throw ArgumentError('dreams');
     if (readings != null && (readings.isEmpty || !_arcLast(readings))) throw ArgumentError('readings');
+    if (seed != null && (seed! < 0 || seed! > maxSeed)) throw ArgumentError('seed');
     if (band != null && readings == null) throw ArgumentError('band');
     if (close != null && readings == null) throw ArgumentError('close');
     if (close != null && !_marksFit(close!.marks, readings!)) throw ArgumentError('marks');
@@ -795,6 +802,32 @@ final class Night {
   /// What was written in its space before it was read; null when nothing.
   final Before? before;
 
+  /// The night's seed (version 6; head's message 50, item 5; Lens Practice
+  /// §3.3 step 3, §7.3): drawn once on the phone at its first Start
+  /// Interpretation and kept, so the chain's tie and the readings' order are
+  /// the same each time; sent as a bare number with each turn and the
+  /// readings. It identifies nothing and no other night reads it. Null before.
+  final int? seed;
+
+  /// The same night holding [seed]; a night keeps the first it was given.
+  Night withSeed(int seed) => this.seed != null ? this : _copy(seed: seed);
+
+  Night _copy({int? seed}) => Night(
+      id: id,
+      firstRecorded: firstRecorded,
+      date: date,
+      closes: closes,
+      lang: lang,
+      name: name,
+      entries: entries,
+      band: band,
+      close: close,
+      before: before,
+      readings: readings,
+      opening: opening,
+      usage: usage,
+      seed: seed ?? this.seed);
+
   /// The dreams told in words, in order.
   List<String> get dreams => List.unmodifiable([for (final e in entries) if (e is Told) e.text]);
 
@@ -812,7 +845,8 @@ final class Night {
       before: before,
       readings: readings,
       opening: opening,
-      usage: usage);
+      usage: usage,
+      seed: seed);
 
   /// The same night, read: holding [readings], and [usage] if kept; its
   /// opening as it was; its [band] if given, else the one it held.
@@ -829,7 +863,8 @@ final class Night {
       before: before,
       readings: readings,
       opening: opening,
-      usage: usage);
+      usage: usage,
+      seed: seed);
 
   /// The same night holding [opening] and [usage] (both replaced).
   Night withOpening(Opening? opening, {List<ModelUsage>? usage}) => Night(
@@ -845,7 +880,8 @@ final class Night {
       before: before,
       readings: readings,
       opening: opening,
-      usage: usage);
+      usage: usage,
+      seed: seed);
 
   /// The same night holding [close] instead (null for none).
   Night withClose(Close? close) => Night(
@@ -861,7 +897,8 @@ final class Night {
       before: before,
       readings: readings,
       opening: opening,
-      usage: usage);
+      usage: usage,
+      seed: seed);
 
   /// The same night holding [before] instead (null for none).
   Night withBefore(Before? before) => Night(
@@ -877,7 +914,8 @@ final class Night {
       before: before,
       readings: readings,
       opening: opening,
-      usage: usage);
+      usage: usage,
+      seed: seed);
 
   /// The same night holding [dreams], all told, instead.
   Night withDreams(List<String> dreams) => withEntries([for (final d in dreams) Told(d)]);
@@ -897,12 +935,13 @@ final class Night {
       other.band == band &&
       other.close == close &&
       other.before == before &&
+      other.seed == seed &&
       listEquals(other.usage, usage);
 
   @override
   int get hashCode => Object.hash(id, firstRecorded, date, closes, lang, name, Object.hashAll(entries),
       switch (readings) { null => null, final r => Object.hashAll(r) }, opening,
-      switch (usage) { null => null, final u => Object.hashAll(u) }, band, close, before);
+      switch (usage) { null => null, final u => Object.hashAll(u) }, band, close, before, seed);
 }
 
 String _two(int n) => n.toString().padLeft(2, '0');
@@ -932,6 +971,7 @@ Uint8List encodeNight(Night n) => utf8.encode(jsonEncode({
       'band': n.band?.toJson(),
       'close': n.close?.toJson(),
       'before': n.before?.toJson(),
+      'seed': n.seed,
     }));
 
 // One dream as its file holds it: words, or (from version 2) a waiting
@@ -1184,7 +1224,8 @@ Night? decodeNight(Uint8List bytes) {
   // Only versions 3 to 6 hold the readings' field (D155 item 2), only 4
   // to 6 the opening's (D164 item 2), only 5 and 6 the close's (D171).
   final keys = switch (json['version']) {
-    formatVersion || _fifthVersion => _closeKeys,
+    formatVersion => _seedKeys,
+    _fifthVersion => _closeKeys,
     _fourthVersion => _openingKeys,
     _thirdVersion => _readKeys,
     _ => _keys,
@@ -1230,6 +1271,8 @@ Night? decodeNight(Uint8List bytes) {
     if (banded == null) return null;
     final closed = _closeOf(json['close'], read.$1);
     if (closed == null) return null;
+    final seed = json['seed'];
+    if (seed != null && (seed is! int || seed < 0 || seed > maxSeed)) return null;
     final written = _beforeOf(json['before']);
     if (written == null) return null;
     return Night(
@@ -1246,6 +1289,7 @@ Night? decodeNight(Uint8List bytes) {
       band: banded.$1,
       close: closed.$1,
       before: written.$1,
+      seed: seed as int?,
     );
   }
   return null;
diff --git a/app/lib/readings/opening.dart b/app/lib/readings/opening.dart
index ccba9bf..ae1b9f1 100644
--- a/app/lib/readings/opening.dart
+++ b/app/lib/readings/opening.dart
@@ -15,6 +15,8 @@
 // handover §5). Nothing of a night is logged: a failure logs its step and
 // status (R3). SoulDreams Dev only; until the instructions come, our server
 // answers with its stand-in.
+import 'dart:math';
+
 import 'package:flutter/foundation.dart';
 
 import '../core/hosts.dart';
@@ -126,6 +128,7 @@ Map<String, Object?> openingRequest(Night night, List<String>? kept) => {
   'turns': turnsOf(night.opening ?? Opening()),
   'kept': ?kept,
   'state': ?night.opening?.state,
+  'seed': ?night.seed,
 };
 
 // Step A's splits in [x]: those of their shape (head's message 41), a split of
@@ -294,7 +297,11 @@ List<ModelUsage>? _plus(List<ModelUsage>? had, List<ModelUsage>? more) => more =
 
 /// One night's interpretation, from Start Interpretation to its readings.
 final class Session extends ChangeNotifier {
-  Session({required this.journal, required this.id, required this.send, required this.reader, this.capture});
+  Session({required this.journal, required this.id, required this.send, required this.reader, this.capture, Random? random})
+      : _random = random ?? Random.secure();
+
+  // Where the night's seed is drawn from, once (head's message 50, item 5).
+  final Random _random;
 
   final Journal journal;
   final OpeningSend send;
@@ -401,15 +408,17 @@ final class Session extends ChangeNotifier {
     // One box per dream (D174); the dreams told stay what it was built from.
     _mirror = cutMirror(n.dreams, answer.dreams, answer.splits);
     final opened = Opening(mirror: _mirror, built: n.dreams, lines: answer.lines);
-    if (await _keep(opened, _plus(n.usage, answer.usage))) _to(Stage.mirror);
+    // The night's seed, drawn once at its first Start Interpretation and kept.
+    final seed = n.seed ?? _random.nextInt(maxSeed + 1);
+    if (await _keep(opened, _plus(n.usage, answer.usage), seed: seed)) _to(Stage.mirror);
   }
 
   // Keeps [opening] and [usage] in the night, and [dreams] with them. False
   // when the night is gone or could not be kept (the stage says which).
-  Future<bool> _keep(Opening? opening, List<ModelUsage>? usage, {List<String>? dreams, List<String>? was}) async {
+  Future<bool> _keep(Opening? opening, List<ModelUsage>? usage, {List<String>? dreams, List<String>? was, int? seed}) async {
     final bool there;
     try {
-      there = await journal.keepOpening(id, opening, usage: usage, dreams: dreams, was: was);
+      there = await journal.keepOpening(id, opening, usage: usage, dreams: dreams, was: was, seed: seed);
       _night = await journal.night(id);
     } on Object {
       SafeLog.event(LogEvent.openingKeepFailed);
diff --git a/app/lib/readings/readings.dart b/app/lib/readings/readings.dart
index 526f09f..e425e4b 100644
--- a/app/lib/readings/readings.dart
+++ b/app/lib/readings/readings.dart
@@ -64,6 +64,7 @@ Map<String, Object?> requestOf(Night night, List<String>? kept) => {
   },
   'kept': ?kept,
   'state': ?night.opening?.state,
+  'seed': ?night.seed,
 };
 
 /// [opening]'s answered turns, as a request holds them.
diff --git a/app/test/journal/journal_store_test.dart b/app/test/journal/journal_store_test.dart
index c1ccbc8..d3326f1 100644
--- a/app/test/journal/journal_store_test.dart
+++ b/app/test/journal/journal_store_test.dart
@@ -127,6 +127,7 @@ void main() {
       await files.open();
       for (final n in nights) {
         final json = {...jsonDecode(utf8.decode(encodeNight(n))) as Map<String, Object?>, 'version': version};
+        json.remove('seed');
         if (version < 5) json..remove('band')..remove('close')..remove('before');
         if (version < 4) json.remove('opening');
         if (version < 3) json..remove('readings')..remove('usage');
diff --git a/app/test/journal/night_test.dart b/app/test/journal/night_test.dart
index 0d779af..7331371 100644
--- a/app/test/journal/night_test.dart
+++ b/app/test/journal/night_test.dart
@@ -22,6 +22,7 @@ Uint8List bytesOf(Map<String, Object?> json) => utf8.encode(jsonEncode(json));
 Map<String, Object?> asVersion(Night n, int version) {
   final json = {...fields(n), 'version': version};
   if (version < 6) {
+    json.remove('seed');
     if (json['readings'] case final List<Object?> r) {
       json['readings'] = [for (final x in r) {...x! as Map<String, Object?>}..remove('why')];
     }
@@ -53,8 +54,8 @@ Uint8List versionFour(Night n) => bytesOf(asVersion(n, 4));
 /// The night as a version-5 file held it: version 5, no why-line, no opening lines or state.
 Uint8List versionFive(Night n) => bytesOf(asVersion(n, 5));
 
-/// The keys version 5 adds, null on a night read from an older file.
-const closeKeys = {'band', 'close', 'before'};
+/// The keys versions 5 and 6 add, null on a night read from an older file.
+const closeKeys = {'band', 'close', 'before', 'seed'};
 
 /// [saved]'s readings are [old]'s, each now of the kind `reading`, with no why-line.
 void sameReadings(Object? saved, Object? old) => expect(saved,
@@ -101,7 +102,7 @@ void main() {
     final json = fields(n);
     expect(json.keys.toSet(), {
       'version', 'id', 'firstRecorded', 'date', 'closes', 'lang', 'name', 'dreams', 'readings', 'usage', 'opening',
-      'band', 'close', 'before',
+      'band', 'close', 'before', 'seed',
     });
     expect(json['version'], 6);
     expect(json['readings'], isNull);
@@ -110,6 +111,7 @@ void main() {
     expect(json['band'], isNull);
     expect(json['close'], isNull);
     expect(json['before'], isNull);
+    expect(json['seed'], isNull);
     expect(json['id'], n.id);
     expect(json['firstRecorded'], '2026-10-12T06:40:00.000Z');
     expect(json['date'], '2026-10-12');
@@ -306,7 +308,8 @@ void main() {
       expect(back, n);
       final saved = fields(back!);
       expect(saved['version'], 6);
-      expect(saved.keys.toSet(), old.keys.toSet());
+      expect(saved.keys.toSet(), {...old.keys, 'seed'});
+      expect(saved['seed'], isNull);
       for (final key in old.keys.where((k) => k != 'version' && k != 'readings' && k != 'opening')) {
         expect(saved[key], old[key], reason: '${n.id} $key');
       }
@@ -367,6 +370,22 @@ void main() {
     }
   });
 
+  // Head's message 50, item 5: the night's seed, a bare number, kept once.
+  test("version 6: the night's seed, kept once, through the file", () {
+    final n = nightsFromFixtures().first.withSeed(7);
+    expect(n.withSeed(8).seed, 7);
+    expect(fields(n)['seed'], 7);
+    expect(decodeNight(encodeNight(n)), n);
+    expect(nightsFromFixtures().first.withSeed(maxSeed).seed, maxSeed);
+    expect(() => nightsFromFixtures().first.withSeed(-1), throwsArgumentError);
+    expect(() => nightsFromFixtures().first.withSeed(maxSeed + 1), throwsArgumentError);
+    final good = fields(n);
+    for (final bad in <Object?>[-1, maxSeed + 1, 1.5, '7']) {
+      expect(decodeNight(bytesOf({...good, 'seed': bad})), isNull, reason: '$bad');
+    }
+    expect(decodeNight(bytesOf({...asVersion(n, 5), 'seed': 7})), isNull);
+  });
+
   test('an opening in a version-1, 2 or 3 file is refused', () {
     final json = asVersion(nightsFromFixtures().first.withOpening(opening()), 4);
     for (final version in [1, 2, 3]) {
diff --git a/app/test/journal/pages/journal_page_test.dart b/app/test/journal/pages/journal_page_test.dart
index 8825aba..4abf46b 100644
--- a/app/test/journal/pages/journal_page_test.dart
+++ b/app/test/journal/pages/journal_page_test.dart
@@ -717,7 +717,9 @@ void main() {
     await tester.tap(find.byKey(InterpretationPage.nowKey));
     await tester.pumpAndSettle();
     // Life Context absent: nothing kept is sent.
-    expect(sent, [requestOf(n.withOpening(Opening(turns: [Turn(TurnKind.stoodOut)], now: true)), null)]);
+    // The night's seed, drawn once at Start Interpretation, goes with it (head's message 50, item 5).
+    final seed = (await h.journal.night(n.id))!.seed!;
+    expect(sent, [requestOf(n.withOpening(Opening(turns: [Turn(TurnKind.stoodOut)], now: true)).withSeed(seed), null)]);
     expect((await h.journal.night(n.id))!.readings, [Reading(0, '[STAND-IN · 1]')]);
     await tester.tap(find.byKey(BackControl.buttonKey));
     await tester.pumpAndSettle();
diff --git a/app/test/readings/orchestration_test.dart b/app/test/readings/orchestration_test.dart
index 7e2458b..f42a991 100644
--- a/app/test/readings/orchestration_test.dart
+++ b/app/test/readings/orchestration_test.dart
@@ -150,6 +150,7 @@ void main() {
     Session session(Night n) => Session(
       journal: journal,
       id: n.id,
+      random: Random(9),
       send: OpeningSend(
         mirror: (body) async {
           sent.add(('mirror', body));
@@ -197,6 +198,14 @@ void main() {
       expect(sent.last.$2['state'], {..._state, 'seed': 5});
       expect((await kept(n)).readings, [Reading(0, '[one]', why: '[why]')]);
       expect(lineOf((await kept(n)).opening!.turns.first, Lang.en), '[w1]');
+      // The night's seed: drawn once at Start Interpretation, kept, sent as a bare number.
+      final seed = Random(9).nextInt(maxSeed + 1);
+      expect((await kept(n)).seed, seed);
+      expect([
+        for (final (path, body) in sent)
+          if (path != 'mirror') body['seed'],
+      ], everyElement(seed));
+      expect(sent.first.$2.containsKey('seed'), isFalse);
     });
   });
 
diff --git a/server/src/handler.ts b/server/src/handler.ts
index 8bb0ef9..a9a0416 100644
--- a/server/src/handler.ts
+++ b/server/src/handler.ts
@@ -53,7 +53,7 @@ import {
   standInSceneryCaller,
 } from './models.ts';
 import { type Mirrored, mirrorNight, type Opened, type OpeningRequest, openNight, standInMirrorCaller, standInOpeningCaller } from './opening.ts';
-import { composeLines, drawSeed, openLive } from './opening-live.ts';
+import { composeLines, openLive } from './opening-live.ts';
 import { type Asker, filledIn } from './orchestrate.ts';
 import { follows } from './turns.ts';
 import { type BflSend, type Clock, fetchSend, paint, paintNight, realClock } from './painting.ts';
@@ -180,14 +180,16 @@ export function wire(
       },
       // The opening's turns, composed (Task 9).
       open: async (request) => {
-        const opened = await openLive(asker, request, request.state, { marks: marks(), rulesOf: system, seed: drawSeed });
+        if (request.seed === undefined) throw new Error('no-seed');
+        const night = { lang: request.lang, dreams: request.dreams, turns: request.turns, seed: request.seed };
+        const opened = await openLive(asker, night, request.state, { marks: marks(), rulesOf: system });
         if (!follows(request.turns, opened.next)) throw new Error('opening-unreadable');
         return opened;
       },
       // The close's reflection, composed (Task 10); its readings in a fresh seeded order per call.
       reflect: (request) => reflectLive(asker, request, { lenses: cohort0.inserts().lenses, rulesOf: system }, randomInt(2 ** 32)),
       // The readings' chain, composed (Task 11).
-      read: (request) => readLive(asker, request, { inserts: cohort0.inserts(), lensText: cohort0.lens, rulesOf: system, seed: drawSeed }),
+      read: (request) => readLive(asker, request, { inserts: cohort0.inserts(), lensText: cohort0.lens, rulesOf: system }),
     };
   };
   const standIns = {
diff --git a/server/src/opening-live.ts b/server/src/opening-live.ts
index 1b579fc..65a0717 100644
--- a/server/src/opening-live.ts
+++ b/server/src/opening-live.ts
@@ -12,7 +12,6 @@
 // keeps in the night and sends back (the plan's question 11), and which no
 // later night reads. Every word a model composed reaches the phone only
 // where it passed its check; nothing is logged but codes and numbers (R3).
-import { randomInt } from 'node:crypto';
 import type { Call } from './models.ts';
 import {
   type Asker,
@@ -144,14 +143,12 @@ export interface FJudged {
 
 /**
  * What the opening carries between calls (the plan's question 11): the
- * night's seed (Lens Practice §3.3 step 3, §7.3; drawn once, at the first
- * call), the inventory (null: "inventory unknown") and the shape, whether the
+ * inventory (null: "inventory unknown") and the shape, whether the
  * night held one image at the mirror, each question's anchor, E's judgement
  * of each answer, why the questions stopped, F's judgement, the markers
  * (null: not yet; 'failed': G failed twice), the image chosen.
  */
 export interface State {
-  readonly seed: number;
   readonly images: readonly Image[] | null;
   readonly shape: Shape | null;
   readonly oneImage: boolean;
@@ -163,7 +160,7 @@ export interface State {
   readonly chosen: Image | null;
 }
 
-const STATE_KEYS = ['anchors', 'chosen', 'f', 'images', 'judged', 'markers', 'oneImage', 'seed', 'shape', 'stop'].join();
+const STATE_KEYS = ['anchors', 'chosen', 'f', 'images', 'judged', 'markers', 'oneImage', 'shape', 'stop'].join();
 const strings = (x: unknown): x is string[] => Array.isArray(x) && x.every((s) => typeof s === 'string');
 const whole = (x: unknown, least: number): x is number => Number.isInteger(x) && (x as number) >= least;
 
@@ -198,8 +195,8 @@ const judgedOf = (x: unknown): Judged | null => {
 /** [x] as the opening's state, checked whole, or undefined; the phone sends it back as it was given. */
 export function stateOf(x: unknown): State | undefined {
   if (!isRecord(x) || keysOf(x) !== STATE_KEYS) return undefined;
-  const { seed, images, shape, oneImage, anchors, judged, stop, f, markers, chosen } = x;
-  if (!whole(seed, 0) || (seed as number) >= 2 ** 32 || typeof oneImage !== 'boolean' || !strings(anchors)) return undefined;
+  const { images, shape, oneImage, anchors, judged, stop, f, markers, chosen } = x;
+  if (typeof oneImage !== 'boolean' || !strings(anchors)) return undefined;
   const imgs = images === null ? null : imagesOf(images);
   if (images !== null && imgs === null) return undefined;
   if (shape !== null && !(SHAPES as readonly unknown[]).includes(shape)) return undefined;
@@ -224,7 +221,6 @@ export function stateOf(x: unknown): State | undefined {
   const ch = chosen === null ? null : imageOf(chosen);
   if (chosen !== null && ch === null) return undefined;
   return {
-    seed: seed as number,
     images: imgs,
     shape: shape as Shape | null,
     oneImage,
@@ -237,9 +233,8 @@ export function stateOf(x: unknown): State | undefined {
   };
 }
 
-/** A night's first state, its seed drawn once. */
-export const freshState = (seed: number): State => ({
-  seed,
+/** A night's first state. */
+export const freshState = (): State => ({
   images: null,
   shape: null,
   oneImage: false,
@@ -253,13 +248,21 @@ export const freshState = (seed: number): State => ({
 
 // ---------------------------------------------------------------- the night
 
-/** What an opening call holds: the night, its answered turns, the state given back. */
+/**
+ * What an opening call holds: the night, its answered turns, and its seed,
+ * drawn once on the phone and kept in the night (head's message 50, item 5;
+ * Lens Practice §3.3 step 3, §7.3): a bare number that identifies nothing.
+ */
 export interface Night {
   readonly lang: Lang;
   readonly dreams: readonly string[];
   readonly turns: readonly Turn[];
+  readonly seed: number;
 }
 
+/** Whether [x] is a night's seed: a whole number of 32 bits. */
+export const isSeed = (x: unknown): x is number => Number.isInteger(x) && (x as number) >= 0 && (x as number) < 2 ** 32;
+
 const numbered = (dreams: readonly string[]) => dreams.map((text, i) => ({ dream: i + 1, text }));
 const inDreams = (span: string, dreams: readonly string[]): boolean => dreams.some((d) => occursIn(span, d));
 const inDream = (span: string, dreams: readonly string[], n: number): boolean => occursIn(span, dreams[n - 1] ?? '');
@@ -346,7 +349,6 @@ export interface OpeningContext {
   readonly marks: Readonly<Record<string, string>>;
   /** An entry's system prompt as built, for a check whose tail holds "rules". */
   readonly rulesOf: (id: string) => string;
-  readonly seed: () => number;
 }
 
 /** C, then C-check, which may only add images the account names word for word (the plan's question 17); twice failed: unknown. */
@@ -600,7 +602,7 @@ function afterQuestions(night: Night, state: State): Next {
 /** The opening's next turn for [night], run as the table says, from [given] (the phone's state) or a fresh one. */
 export async function openLive(ask: Asker, night: Night, given: State | undefined, ctx: OpeningContext): Promise<OpenedLive> {
   const usage: Call[] = [];
-  let state = given ?? freshState(ctx.seed());
+  let state = given ?? freshState();
   const last = night.turns.at(-1);
   const english = night.lang === 'en';
   const done = (next: Next): OpenedLive => ({ next, usage, state });
@@ -647,7 +649,7 @@ export async function openLive(ask: Asker, night: Night, given: State | undefine
   if (last.kind === 'asking') {
     const markers = await placeMarkers(ask, night, state, usage);
     state = { ...state, markers };
-    const order = chainOrder(markers === 'failed' ? [] : markers, stoodOutSet(state.images ?? [], night.turns), returned(state.images ?? [], night.turns, state.anchors), state.seed);
+    const order = chainOrder(markers === 'failed' ? [] : markers, stoodOutSet(state.images ?? [], night.turns), returned(state.images ?? [], night.turns, state.anchors), night.seed);
     const chosen = order[0] ?? (state.images?.length === 1 ? (state.images[0] as Image) : null);
     state = { ...state, chosen };
     // No image: no bridge (The Opening, "The bridge").
@@ -659,6 +661,3 @@ export async function openLive(ask: Asker, night: Night, given: State | undefine
   }
   return done(turn('readings'));
 }
-
-/** A seed for a night: 32 bits, drawn once at its first call and kept in its state. */
-export const drawSeed = (): number => randomInt(2 ** 32);
diff --git a/server/src/opening.ts b/server/src/opening.ts
index 9820a24..c61980f 100644
--- a/server/src/opening.ts
+++ b/server/src/opening.ts
@@ -10,7 +10,7 @@
 import type { Instruction } from './instructions.ts';
 import type { Call, Caller, Prompt } from './models.ts';
 import type { Lines, State } from './opening-live.ts';
-import { stateOf } from './opening-live.ts';
+import { isSeed, stateOf } from './opening-live.ts';
 import { type Ask, type Lang, READING_BODY_LIMIT } from './reading.ts';
 import { type Kind, type Next, NEXT_KINDS, type Turn, follows, shaped, turnsOf } from './turns.ts';
 
@@ -30,6 +30,8 @@ export interface OpeningRequest extends MirrorRequest {
   readonly kept: readonly string[];
   /** The opening's state as the last answer gave it (opening-live.ts; the plan's question 11); none at the first call. */
   readonly state?: State;
+  /** The night's seed, drawn once on the phone (head's message 50, item 5). */
+  readonly seed?: number;
 }
 
 type Parsed<T> = { readonly request: T } | { readonly refused: 400 | 413 };
@@ -62,12 +64,19 @@ export function parseMirror(body: string): Parsed<MirrorRequest> {
 
 /** One night's opening request, as sent; or the status that refuses it. */
 export function parseOpening(body: string): Parsed<OpeningRequest> {
-  const json = objectOf(body, ['lang', 'dreams', 'turns', 'kept', 'state']);
+  const json = objectOf(body, ['lang', 'dreams', 'turns', 'kept', 'state', 'seed']);
   if (typeof json === 'number') return { refused: json };
   const turns = turnsOf(json['turns']);
   const { kept = [] } = json;
   if (turns === null || !strings(kept)) return { refused: 400 };
-  const request = { lang: json['lang'] as Lang, dreams: json['dreams'] as string[], turns, kept };
+  if ('seed' in json && !isSeed(json['seed'])) return { refused: 400 };
+  const request = {
+    lang: json['lang'] as Lang,
+    dreams: json['dreams'] as string[],
+    turns,
+    kept,
+    ...('seed' in json ? { seed: json['seed'] as number } : {}),
+  };
   if (!('state' in json)) return { request };
   const state = stateOf(json['state']);
   return state === undefined ? { refused: 400 } : { request: { ...request, state } };
diff --git a/server/src/orchestrate.ts b/server/src/orchestrate.ts
index 99ebe0b..1efc4a9 100644
--- a/server/src/orchestrate.ts
+++ b/server/src/orchestrate.ts
@@ -106,9 +106,14 @@ export async function checked<T>(ask: Asker, check: Check<T>, value: T): Promise
 }
 
 /** Asks one entry once and reads its answer (a check whose answer amends rather than passes); null where it failed. */
-export async function once(ask: Asker, id: string, words: string): Promise<{ answer: Record<string, unknown> | null; calls: readonly Call[] }> {
+export async function once(
+  ask: Asker,
+  id: string,
+  words: string,
+  more: Parameters<Asker>[2] = {},
+): Promise<{ answer: Record<string, unknown> | null; calls: readonly Call[] }> {
   const calls: Call[] = [];
-  const answer = await asked(ask, id, words, {}, calls);
+  const answer = await asked(ask, id, words, more, calls);
   return { answer, calls };
 }
 
diff --git a/server/src/reading-live.ts b/server/src/reading-live.ts
index 3e1da3a..b4bb11a 100644
--- a/server/src/reading-live.ts
+++ b/server/src/reading-live.ts
@@ -62,7 +62,6 @@ export interface ReadingContext {
   readonly inserts: Inserts;
   readonly lensText: (file: string) => string;
   readonly rulesOf: (id: string) => string;
-  readonly seed: () => number;
 }
 
 /** A lens's section 5, its question and its condition (K's fixed block). */
@@ -81,6 +80,19 @@ interface Purchase {
   readonly needs: readonly Need[];
 }
 
+/** The checks N's answer may fail, by code (head's message 50, item 16): what a second composition is told. */
+export type NFailure =
+  | 'not_the_output'
+  | 'why_dream_not_in_the_night'
+  | 'why_span_over_ten_words'
+  | 'why_span_not_in_its_dream'
+  | 'why_line_without_its_span'
+  | 'paragraph_dream_not_in_the_night'
+  | 'paragraph_span_not_in_its_dream'
+  | 'paragraph_without_its_span'
+  | 'paragraphs_over_the_budget'
+  | 'reading_without_a_paragraph';
+
 interface Block {
   readonly kind: 'reading' | 'decline';
   readonly whyText: string;
@@ -103,8 +115,11 @@ export async function readLive(
   const usage: Call[] = [];
   const turns = request.turns ?? [];
   const dreams = request.dreams;
-  const night = { lang: request.lang, dreams, turns };
-  let state = request.state ?? freshState(ctx.seed());
+  const night = { lang: request.lang, dreams, turns, seed: request.seed ?? 0 };
+  // The night's seed, from the phone (head's message 50, item 5).
+  const seed = request.seed;
+  if (seed === undefined) throw new Error('no-seed');
+  let state = request.state ?? freshState();
   const { lenses, budget } = ctx.inserts;
   const labels = lenses.map((l) => l.label);
   const band: Band = { press: null, series: null };
@@ -113,7 +128,7 @@ export async function readLive(
   if (state.markers === null) state = { ...state, markers: await placeMarkers(ask, night, state, usage) };
   const markers: readonly Marker[] = state.markers === 'failed' ? [] : (state.markers as readonly Marker[]);
   const images = state.images ?? [];
-  const order = chainOrder(markers, stoodOutSet(images, turns), returned(images, turns, state.anchors), state.seed);
+  const order = chainOrder(markers, stoodOutSet(images, turns), returned(images, turns, state.anchors), seed);
   const chosen = state.chosen !== null && order.some((i) => same(i, state.chosen as Image)) ? state.chosen : (order[0] ?? null);
   const chain = chosen === null ? order : [chosen, ...order.filter((i) => !same(i, chosen))];
   const score = depthScore(turns, state);
@@ -168,12 +183,12 @@ export async function readLive(
   // or decline (C156-I ruling 8).
   const eligible = (img: Image): string[] =>
     labels.filter((label) => purchases.some((p) => p.label === label && p.word === img.word && p.purchase && p.needs.every((n) => told[n])));
-  const anchor = chosen === null ? [] : seeded(eligible(chosen), state.seed);
+  const anchor = chosen === null ? [] : seeded(eligible(chosen), seed);
   const spill = seeded(
     chain.slice(1).flatMap(eligible).filter((l, i, all) => all.indexOf(l) === i && !anchor.includes(l)),
-    state.seed + 1,
+    seed + 1,
   );
-  const ranked = anchor.length + spill.length > 0 ? [...anchor, ...spill] : seeded(labels, state.seed);
+  const ranked = anchor.length + spill.length > 0 ? [...anchor, ...spill] : seeded(labels, seed);
   const queue = [...ranked];
 
   // N, its span checked by the server, then N-check, composed again once.
@@ -188,49 +203,77 @@ export async function readLive(
     words: (b) => JSON.stringify({ block: { kind: b.kind, why: b.whyText, paragraphs: b.paragraphs.map((p) => p.text) }, rules: ctx.rulesOf('N') }),
     passes: passOf,
   };
-  const parseBlock = (a: Record<string, unknown>): Block | null => {
-    if (keysOf(a) !== 'kind,paragraphs,why' || (a['kind'] !== 'reading' && a['kind'] !== 'decline')) return null;
+  // N's answer checked as Lens Practice §4.2 asks (the spans, at two
+  // levels): the block, or the code of the check it failed, which is all a
+  // second composition is told (head's message 50, item 16: the rule broken,
+  // never the dreamer's words).
+  const checkBlock = (a: Record<string, unknown>): Block | NFailure => {
+    if (keysOf(a) !== 'kind,paragraphs,why' || (a['kind'] !== 'reading' && a['kind'] !== 'decline')) return 'not_the_output';
     const why = a['why'];
-    if (!isRecord(why) || keysOf(why) !== 'dream,marker,span,term,text') return null;
+    if (!isRecord(why) || keysOf(why) !== 'dream,marker,span,term,text') return 'not_the_output';
     const { dream, span, marker, term, text } = why;
-    if (!Number.isInteger(dream) || (dream as number) < 1 || (dream as number) > dreams.length) return null;
-    if (!filled(span) || wordCount(span) > 10 || !occursIn(span, dreams[(dream as number) - 1] ?? '')) return null;
-    if (!(MARKERS as readonly unknown[]).includes(marker) || !filled(term) || !filled(text) || !text.includes(span.trim())) return null;
+    if (!Number.isInteger(dream) || (dream as number) < 1 || (dream as number) > dreams.length) return 'why_dream_not_in_the_night';
+    if (!filled(span) || wordCount(span) > 10) return 'why_span_over_ten_words';
+    if (!occursIn(span, dreams[(dream as number) - 1] ?? '')) return 'why_span_not_in_its_dream';
+    if (!(MARKERS as readonly unknown[]).includes(marker) || !filled(term) || !filled(text)) return 'not_the_output';
+    if (!text.includes(span.trim())) return 'why_line_without_its_span';
     const list = a['paragraphs'];
-    if (!Array.isArray(list)) return null;
+    if (!Array.isArray(list)) return 'not_the_output';
     const paragraphs: { dream: number; text: string }[] = [];
     for (const p of list) {
-      if (!isRecord(p) || keysOf(p) !== 'dream,span,text') return null;
+      if (!isRecord(p) || keysOf(p) !== 'dream,span,text' || !filled(p['span']) || !filled(p['text'])) return 'not_the_output';
       const d = p['dream'];
-      if (!Number.isInteger(d) || (d as number) < 1 || (d as number) > dreams.length) return null;
-      if (!filled(p['span']) || !occursIn(p['span'], dreams[(d as number) - 1] ?? '') || !filled(p['text'])) return null;
-      if (!(p['text'] as string).includes((p['span'] as string).trim())) return null;
+      if (!Number.isInteger(d) || (d as number) < 1 || (d as number) > dreams.length) return 'paragraph_dream_not_in_the_night';
+      if (!occursIn(p['span'], dreams[(d as number) - 1] ?? '')) return 'paragraph_span_not_in_its_dream';
+      if (!(p['text'] as string).includes((p['span'] as string).trim())) return 'paragraph_without_its_span';
       const here = paragraphs.filter((x) => x.dream === d).length;
-      if (here >= (d === twoIn ? 2 : 1)) return null;
+      if (here >= (d === twoIn ? 2 : 1)) return 'paragraphs_over_the_budget';
       paragraphs.push({ dream: d as number, text: p['text'] as string });
     }
-    if (a['kind'] === 'reading' && paragraphs.length === 0) return null;
+    if (a['kind'] === 'reading' && paragraphs.length === 0) return 'reading_without_a_paragraph';
     paragraphs.sort((x, y) => x.dream - y.dream);
     return { kind: a['kind'], whyText: text, paragraphs };
   };
-  const compose = async (label: string): Promise<{ label: string; block: Block | null }> => {
+  const rules = ctx.rulesOf('N');
+  // N for one tradition (steps.json, N's on_failure; Lens Practice §4.2;
+  // head's message 51 on 29): a READING whose spans or check fail is
+  // composed again once, told the failed check (its code, or the broken
+  // rules N-check names that stand word for word in N's own rules), then not
+  // offered and not replaced; a DECLINE that fails its spans or its check is
+  // replaced by the next tradition with purchase (the caller), never retried.
+  const compose = async (label: string): Promise<{ label: string; block: Block | null; declineFailed: boolean }> => {
     const lens = lenses.find((l) => l.label === label);
     if (lens === undefined) throw new Error('no-lens');
-    const ran = await run<Block>(ask, {
-      id: 'N',
-      words: JSON.stringify({
-        chosen: chosen === null ? null : { ...chosen, marker: chosenMarker?.marker ?? null, evidence: chosenMarker === null ? null : evidenced(chosenMarker).evidence },
-        unresolved: unresolvedByDream,
-        account: numbered(dreams),
-      }),
+    const tail = {
+      chosen: chosen === null ? null : { ...chosen, marker: chosenMarker?.marker ?? null, evidence: chosenMarker === null ? null : evidenced(chosenMarker).evidence },
+      unresolved: unresolvedByDream,
+      account: numbered(dreams),
+    };
+    const more = {
       fills: { paragraph_budget: spend.length, second_paragraph_dream: String(chosen?.dream ?? 1) },
       blocks: [`${lens.label}\n\n${ctx.lensText(lens.file)}`],
-      tries: 2,
-      parse: parseBlock,
-      check: nCheck,
-    });
-    usage.push(...ran.calls);
-    return { label, block: ran.value };
+    };
+    let failedCheck: { code: NFailure } | { broken: string[] } | null = null;
+    for (let attempt = 0; attempt < 2; attempt++) {
+      const words = JSON.stringify(failedCheck === null ? tail : { ...tail, failed_check: failedCheck });
+      const n = await once(ask, 'N', words, more);
+      usage.push(...n.calls);
+      const answer = n.answer;
+      const declining = answer?.['kind'] === 'decline';
+      const made = answer === null ? 'not_the_output' : checkBlock(answer);
+      if (typeof made === 'string') {
+        if (declining) return { label, block: null, declineFailed: true };
+        failedCheck = { code: made };
+        continue;
+      }
+      const verdict = await once(ask, 'N-check', nCheck.words(made));
+      usage.push(...verdict.calls);
+      if (verdict.answer !== null && passOf(verdict.answer) === true) return { label, block: made, declineFailed: false };
+      if (made.kind === 'decline') return { label, block: null, declineFailed: true };
+      const broken = Array.isArray(verdict.answer?.['broken']) ? (verdict.answer?.['broken'] as unknown[]) : [];
+      failedCheck = { broken: broken.filter((b): b is string => typeof b === 'string' && b.trim() !== '' && rules.includes(b)) };
+    }
+    return { label, block: null, declineFailed: false };
   };
   const shown: { label: string; block: Block }[] = [];
   let failed = 0;
@@ -239,7 +282,11 @@ export async function readLive(
   while (batch.length > 0) {
     const done = await Promise.all(batch.map(compose));
     let open = 0;
-    for (const { label, block } of done) {
+    for (const { label, block, declineFailed } of done) {
+      if (declineFailed) {
+        open++;
+        continue;
+      }
       if (block === null) {
         failed++;
         continue;
@@ -251,10 +298,9 @@ export async function readLive(
       if (block.kind === 'decline') declines++;
       shown.push({ label, block });
     }
-    // A reading that failed is not offered; a second decline gives its slot
-    // to the next tradition with purchase, else the slot stays empty. (A
-    // block that failed twice cannot say whether it was a decline: it is not
-    // offered; the plan's question 16.)
+    // A reading that failed is not offered and not replaced; a decline that
+    // failed, or a second decline, gives its slot to the next tradition with
+    // purchase, else the slot stays empty (head's message 51 on 29).
     batch = queue.splice(0, open);
   }
   if (!shown.some((s) => s.block.kind === 'reading') && (failed > 0 || shown.length === 0)) throw new Error('reading-unreadable');
@@ -300,7 +346,7 @@ export async function readLive(
       new Set(purchases.filter((p) => p.label === label && p.purchase).flatMap((p) => chain.filter((c) => c.word === p.word).map((c) => c.dream))).size;
     const capable = seeded(
       readingsShown.map((s) => s.label).filter((l) => lenses.find((x) => x.label === l)?.night === true),
-      state.seed + 2,
+      seed + 2,
     );
     const most = Math.max(-1, ...capable.map(dreamsOf));
     const speaker = capable.find((l) => dreamsOf(l) === most);
diff --git a/server/src/reading.ts b/server/src/reading.ts
index 0ac9ed6..9e27607 100644
--- a/server/src/reading.ts
+++ b/server/src/reading.ts
@@ -13,7 +13,7 @@ import {
   STAND_IN_READINGS as MODEL_STAND_IN,
   type Step,
 } from './models.ts';
-import { type State, stateOf } from './opening-live.ts';
+import { isSeed, type State, stateOf } from './opening-live.ts';
 import { type Turn, turnsOf } from './turns.ts';
 
 /** A body longer than this is refused before it is read. */
@@ -30,6 +30,8 @@ export interface ReadingRequest {
   readonly turns?: readonly Turn[];
   /** The opening's state as its last answer gave it (opening-live.ts), when the opening was composed. */
   readonly state?: State;
+  /** The night's seed, drawn once on the phone (head's message 50, item 5). */
+  readonly seed?: number;
 }
 
 /**
@@ -61,7 +63,7 @@ export interface Band {
 
 export type ParsedReading = { readonly request: ReadingRequest } | { readonly refused: 400 | 413 };
 
-const KEYS = new Set(['lang', 'dreams', 'kept', 'turns', 'state']);
+const KEYS = new Set(['lang', 'dreams', 'kept', 'turns', 'state', 'seed']);
 
 const strings = (x: unknown): x is string[] => Array.isArray(x) && x.every((s) => typeof s === 'string');
 
@@ -92,6 +94,10 @@ export function parseReading(body: string): ParsedReading {
     if (state === undefined) return { refused: 400 };
     request = { ...request, state };
   }
+  if ('seed' in json) {
+    if (!isSeed(json['seed'])) return { refused: 400 };
+    request = { ...request, seed: json['seed'] as number };
+  }
   return { request };
 }
 
diff --git a/server/test/door.test.ts b/server/test/door.test.ts
index 5a98ef2..b68d584 100644
--- a/server/test/door.test.ts
+++ b/server/test/door.test.ts
@@ -694,7 +694,7 @@ test("the door reads its own deployment's beta key", async () => {
 // state go out only where composed; a state comes back as given or is refused.
 test('composed: lines, state, kind and why-line go out as made', async () => {
   const lines6 = { W1: '[W1]', W3: null, W4: null, MP21: null, MP22: null, W17: null };
-  const state = { seed: 1, images: null, shape: null, oneImage: false, anchors: [], judged: [], stop: null, f: null, markers: null, chosen: null };
+  const state = { images: null, shape: null, oneImage: false, anchors: [], judged: [], stop: null, f: null, markers: null, chosen: null };
   const reading = { lens: 2, text: '[text]', kind: 'decline' as const, why: '[why]' };
   const given: unknown[] = [];
   const d = deps({
@@ -714,17 +714,23 @@ test('composed: lines, state, kind and why-line go out as made', async () => {
   const opened = await door(event('POST', '/opening', `Bearer ${KEY}`, JSON.stringify({ lang: 'en', dreams: ['a'], turns: [], state })));
   assert.deepEqual(JSON.parse(opened.body ?? '').state, state);
 
-  const read = await door(event('POST', '/reading', `Bearer ${KEY}`, JSON.stringify({ lang: 'en', dreams: ['a'], state })));
+  const read = await door(event('POST', '/reading', `Bearer ${KEY}`, JSON.stringify({ lang: 'en', dreams: ['a'], state, seed: 7 })));
   assert.deepEqual(JSON.parse(read.body ?? '').readings, [reading]);
   assert.deepEqual(given, [state, state]);
 });
 
-test('a state that is not one whole: 400, nothing asked', async () => {
+test('a state or a seed not whole: 400, nothing asked', async () => {
   const d = deps();
   const door = makeDoor(d.deps);
   for (const path of ['/opening', '/reading']) {
-    const body = { lang: 'en', dreams: ['a'], turns: [], state: { seed: 1 } };
+    const body = { lang: 'en', dreams: ['a'], turns: [], state: { images: 1 } };
     assert.equal((await door(event('POST', path, `Bearer ${KEY}`, JSON.stringify(body)))).statusCode, 400);
   }
+  for (const path of ['/opening', '/reading']) {
+    for (const seed of [-1, 2 ** 32, 1.5, '7']) {
+      const body = { lang: 'en', dreams: ['a'], turns: [], seed };
+      assert.equal((await door(event('POST', path, `Bearer ${KEY}`, JSON.stringify(body)))).statusCode, 400, `${path} ${seed}`);
+    }
+  }
   assert.deepEqual([d.calls.opened, d.calls.nights], [[], []]);
 });
diff --git a/server/test/handler.test.ts b/server/test/handler.test.ts
index d5141ee..874bad2 100644
--- a/server/test/handler.test.ts
+++ b/server/test/handler.test.ts
@@ -362,6 +362,7 @@ const instructionFiles = () => [
   { name: 'B.md', text: `${markOf('_preface-data.md')}\n\nTASK B.` },
   { name: 'D.md', text: D_FILE },
   { name: 'D-check.md', text: 'TASK D-check.' },
+  { name: 'C.md', text: `${markOf('_preface-data.md')}\n\nTASK C.` },
 ];
 const entry = (id: string, role = 'data', check: string | null = null) => ({
   id,
@@ -374,7 +375,7 @@ const entry = (id: string, role = 'data', check: string | null = null) => ({
   cohort_0: true,
 });
 const draftTable = () =>
-  parseTable(JSON.stringify({ steps: [entry('A'), entry('B'), entry('D', 'compose', 'D-check'), entry('D-check', 'check')] }));
+  parseTable(JSON.stringify({ steps: [entry('A'), entry('B'), entry('C'), entry('D', 'compose', 'D-check'), entry('D-check', 'check')] }));
 
 /** Which entry a request was sent to: its system prompt's TASK line. */
 const taskOf = (body: Record<string, unknown>): string =>
@@ -520,3 +521,11 @@ test('Cohort 0, Anthropic failing: 502, its code logged, no words', async () =>
   assert.equal(lines.at(-1), 'mirrorFailed');
   assert.equal(lines.some((l) => l.startsWith('modelUsage')), false);
 });
+
+// Head's message 50, item 5: the night's seed comes from the phone; an opening without one asks nothing.
+test('Cohort 0: an opening with no seed fails, nothing sent', async () => {
+  const f = anthropicFake();
+  const reply = await postAs(serverDoor(COHORT0_ENV, 'anthropic', f.send), COHORT0_KEY, '/opening', { lang: 'en', dreams: ['a'], turns: [] });
+  assert.equal(reply.statusCode, 502);
+  assert.deepEqual(f.sent, []);
+});
diff --git a/server/test/opening-live.test.ts b/server/test/opening-live.test.ts
index 3216c02..c84a039 100644
--- a/server/test/opening-live.test.ts
+++ b/server/test/opening-live.test.ts
@@ -66,15 +66,15 @@ test('D or its check unreadable: every line its stand-in', async () => {
 });
 
 test('the state: as given back, or refused whole', () => {
-  const s: State = { ...freshState(7), images: [{ word: 'door', dream: 1 }], shape: 'full', anchors: ['door'], markers: 'failed', f: 'unjudged' };
+  const s: State = { ...freshState(), images: [{ word: 'door', dream: 1 }], shape: 'full', anchors: ['door'], markers: 'failed', f: 'unjudged' };
   assert.deepEqual(stateOf(JSON.parse(JSON.stringify(s))), s);
-  for (const bad of [{ ...s, extra: 1 }, { ...s, seed: -1 }, { ...s, shape: 'x' }, { ...s, images: [{ word: '', dream: 1 }] }, { ...s, stop: 'x' }]) {
+  for (const bad of [{ ...s, extra: 1 }, { ...s, seed: 7 }, { ...s, shape: 'x' }, { ...s, images: [{ word: '', dream: 1 }] }, { ...s, stop: 'x' }]) {
     assert.equal(stateOf(bad), undefined);
   }
 });
 
-const night = (turns: Turn[] = [], dreams = ['a door in the field. the bell rang']): Night => ({ lang: 'en', dreams, turns });
-const ctx = { marks, rulesOf: (id: string) => `[rules ${id}]`, seed: () => 7 };
+const night = (turns: Turn[] = [], dreams = ['a door in the field. the bell rang']): Night => ({ lang: 'en', dreams, turns, seed: 7 });
+const ctx = { marks, rulesOf: (id: string) => `[rules ${id}]` };
 const inv = (images: Image[], shape = 'full') => JSON.stringify({ images, shape });
 const none = JSON.stringify({ missing: [] });
 const t = (kind: Turn['kind'], answer: string, line: string | null = null, image: string | null = null): Turn => ({ kind, line, image, answer });
@@ -96,7 +96,6 @@ test('the first call: the inventory, then what stood out', async () => {
   const opened = await openLive(ask, night(), undefined, ctx);
   assert.deepEqual(opened.next, { kind: 'stoodOut', line: null, image: null });
   assert.deepEqual(opened.state.images, [{ word: 'a door', dream: 1 }, { word: 'the bell', dream: 1 }]);
-  assert.equal(opened.state.seed, 7);
   assert.equal(opened.usage.length, 2);
 });
 
@@ -121,7 +120,7 @@ test('one image: no stood-out, the first question at once', async () => {
 });
 
 const asked = (over: Partial<State> = {}): State => ({
-  ...freshState(7),
+  ...freshState(),
   images: [{ word: 'a door', dream: 1 }, { word: 'the bell', dream: 1 }],
   shape: 'full',
   ...over,
diff --git a/server/test/reading-live.test.ts b/server/test/reading-live.test.ts
index 2f3c552..1c2ac01 100644
--- a/server/test/reading-live.test.ts
+++ b/server/test/reading-live.test.ts
@@ -20,13 +20,12 @@ const ctx = (night: number[] = []) => ({
   inserts: inserts(night),
   lensText: (file: string) => ['## 3. A', `account ${file}`, '## 5. Q', `question ${file}`, '## 6. T', 'x'].join('\n\n'),
   rulesOf: (id: string) => `[rules ${id}]`,
-  seed: () => 3,
 });
 const dreams = ['a door in the field', 'a boat on the sea'];
 const door = { word: 'a door', dream: 1 };
 const boat = { word: 'a boat', dream: 2 };
 const state = (over: Partial<State> = {}): State => ({
-  ...freshState(3),
+  ...freshState(),
   images: [door, boat],
   shape: 'full',
   markers: [
@@ -54,7 +53,7 @@ const block = (kind: 'reading' | 'decline', paragraphs = [{ dream: 1, span: 'a d
   });
 const pass = JSON.stringify({ pass: true, broken: [] });
 const failV = JSON.stringify({ pass: false, broken: ['r'] });
-const request = (turns: Turn[] = [], s: State = state()) => ({ lang: 'en' as const, dreams, kept: [], turns, state: s });
+const request = (turns: Turn[] = [], s: State = state()) => ({ lang: 'en' as const, dreams, kept: [], turns, state: s, seed: 3 });
 
 test("a lens's section 5 alone, for K", () => {
   const file = ['## 4. V', 'v', '## 5. Q', 'q here', '## 6. T'].join('\n\n');
@@ -166,3 +165,41 @@ test('K failing twice is the failed reading', async () => {
   const { ask } = scripted({ K: ['x', 'y'] });
   await assert.rejects(readLive(ask, request(), ctx()), /reading-unreadable/);
 });
+
+test("the night's seed comes from the phone; none is refused", async () => {
+  const { ask, asked } = scripted({});
+  await assert.rejects(readLive(ask, { ...request(), seed: undefined }, ctx()), /no-seed/);
+  assert.equal(asked.length, 0);
+});
+
+// Head's message 51 on 29: a decline that fails is replaced, never retried.
+test('a failed decline gives its slot to the next tradition', async () => {
+  // Score 2 buys two traditions; three have purchase, so the third takes a failed decline's slot.
+  const rows = ['L1', 'L2', 'L3'].map((label) => ({ label, word: 'a door', purchase: true }));
+  const one = state({ markers: [{ ...door, marker: 'a', evidence: 'a door in the field' }] });
+  const badSpan = block('decline', [{ dream: 2, span: 'a door', text: 'x "a door"' }]);
+  for (const answers of [
+    { K: [k(rows)], N: [block('decline'), block('reading'), block('reading')], 'N-check': [failV, pass, pass], O: ['{"diverges":null}', '{"diverges":null}'] },
+    { K: [k(rows)], N: [badSpan, block('reading'), block('reading')], 'N-check': [pass, pass], O: ['{"diverges":null}', '{"diverges":null}'] },
+  ]) {
+    const { ask, asked } = scripted(answers);
+    const read = await readLive(ask, request([], one), ctx());
+    assert.deepEqual(read.readings.map((r) => r.kind), ['reading', 'reading']);
+    assert.equal(asked.filter((a) => a.id === 'N').length, 3);
+  }
+});
+
+// Head's message 50, item 16: a reading composed again is told the check it failed, never a dreamer's word.
+test("a reading's second try names the failed check", async () => {
+  const rows = [{ label: 'L1', word: 'a door', purchase: true }];
+  const one = state({ markers: [{ ...door, marker: 'a', evidence: 'a door in the field' }] });
+  const bad = block('reading', [{ dream: 2, span: 'a door', text: 'x "a door"' }]);
+  const span = scripted({ K: [k(rows)], N: [bad, block('reading')], 'N-check': [pass] });
+  await readLive(span.ask, request([], one), ctx());
+  const tries = span.asked.filter((a) => a.id === 'N').map((a) => JSON.parse(a.words).failed_check);
+  assert.deepEqual(tries, [undefined, { code: 'paragraph_span_not_in_its_dream' }]);
+  const broken = JSON.stringify({ pass: false, broken: ['[rules N]', 'a door in the field'] });
+  const check = scripted({ K: [k(rows)], N: [block('reading'), block('reading')], 'N-check': [broken, pass] });
+  await readLive(check.ask, request([], one), ctx());
+  assert.deepEqual(JSON.parse(check.asked.filter((a) => a.id === 'N')[1]?.words ?? '{}').failed_check, { broken: ['[rules N]'] });
+});
diff --git a/tool/app_mutations.py b/tool/app_mutations.py
index 28a53c3..1387dd7 100644
--- a/tool/app_mutations.py
+++ b/tool/app_mutations.py
@@ -3444,8 +3444,8 @@ ROWS = [
      '',
      'test/journal/night_test.dart', 'a read night keeps its readings, in order, through its file'),
     ('A850', 'lib/journal/night.dart',
-     '      readings: readings,\n      opening: opening,\n      usage: usage);\n\n  /// The same night, read',
-     '      opening: opening,\n      usage: usage);\n\n  /// The same night, read',
+     '      readings: readings,\n      opening: opening,\n      ' 'usage: usage,\n      seed: seed);\n\n  /// The same night, read',
+     '      opening: opening,\n      usage: usage,\n      seed: seed);\n\n  /// The same night, read',
      'test/journal/night_test.dart', 'a read night stays read when its dreams change'),
     ('A851', 'lib/journal/night.dart',
      'readings = readings == null ? null : List.unmodifiable(readings),',
@@ -3505,8 +3505,8 @@ ROWS = [
      ';',
      'test/journal/night_test.dart', "a read night keeps its calls' counts beside its readings"),
     ('A865', 'lib/journal/night.dart',
-     '      opening: opening,\n      usage: usage);\n\n  /// The same night, read',
-     '      opening: opening);\n\n  /// The same night, read',
+     '      opening: opening,\n      usage: usage,\n      seed: seed);\n\n  /// The same night, read',
+     '      opening: opening,\n      seed: seed);\n\n  /// The same night, read',
      'test/journal/night_test.dart', "a read night keeps its calls' counts beside its readings"),
     # A reading: the request, the answer, Life Context Off and Start Interpretation's logic (head's message 33; D134).
     ('A866', 'lib/readings/readings.dart',
@@ -3913,8 +3913,8 @@ ROWS = [
      'Told(d)',
      'test/journal/keep_opening_test.dart', 'a blank dream is not kept'),
     ('A1073', 'lib/journal/journal.dart',
-     '        if (entries.isEmpty) return null;\n        return n.withEntries(entries).withOpening(opening, usage: usage);',
-     '        return n.withEntries(entries).withOpening(opening, usage: usage);',
+     "        if (entries.isEmpty) return null;\n        // The night's seed",
+     "        // The night's seed",
      'test/journal/keep_opening_test.dart', 'no dream left: the night is gone'),
     ('A1076', 'lib/journal/journal.dart',
      '                ..._arrived(n.entries, was),\n',
@@ -4103,8 +4103,8 @@ ROWS = [
      "IntoNight() => true,",
      'test/journal/pages/journal_page_test.dart', "tonight's night already read: Start on the typing screen does nothing"),
     ('A1123', 'lib/journal/night.dart',
-     'formatVersion || _fifthVersion => _closeKeys,',
-     'formatVersion || _fifthVersion => _openingKeys,',
+     'formatVersion => _seedKeys,',
+     'formatVersion => _openingKeys,',
      'test/journal/night_test.dart', 'every invented night survives encoding and decoding'),
     ('A1124', 'lib/journal/night.dart',
      'x is Map<String, Object?> && setEquals(x.keys.toSet(), keys) ? x : null;',
@@ -4345,32 +4345,24 @@ ROWS = [
      'band: band,',
      'test/journal/night_close_test.dart', 'every change of the night carries the band, close and before'),
     ('A1183', 'lib/journal/night.dart',
-     '      close: close,\n      before: before,\n      readings: readings,\n'
-     '      opening: opening,\n      usage: usage);\n\n  /// The same night, read',
-     '      before: before,\n      readings: readings,\n'
-     '      opening: opening,\n      usage: usage);\n\n  /// The same night, read',
+     '      close: close,\n      before: before,\n      readings: readings,\n      opening: ' 'opening,\n      usage: usage,\n      seed: seed);\n\n  /// The same night, read',
+     '      before: before,\n      readings: readings,\n      opening: opening,\n ' '     usage: usage,\n      seed: seed);\n\n  /// The same night, read',
      'test/journal/night_close_test.dart', 'every change of the night carries the band, close and before'),
     ('A1184', 'lib/journal/night.dart',
-     '      band: band,\n      close: close,\n      before: before,\n      readings: readings,\n'
-     '      opening: opening,\n      usage: usage);\n\n  /// The same night holding [close]',
-     '      close: close,\n      before: before,\n      readings: readings,\n'
-     '      opening: opening,\n      usage: usage);\n\n  /// The same night holding [close]',
+     '      band: band,\n      close: close,\n      before: before,\n      readings: readings,\n      ' 'opening: opening,\n      usage: usage,\n      seed: ' 'seed);\n\n  /// The same night holding [close]',
+     '      close: close,\n      before: before,\n      readings: readings,\n      opening: ' 'opening,\n      usage: usage,\n      seed: seed);\n\n  /// The same night holding [close]',
      'test/journal/night_close_test.dart', 'every change of the night carries the band, close and before'),
     ('A1185', 'lib/journal/night.dart',
      'band: band ?? this.band,\n      close: close,\n      before: before,',
      'band: band ?? this.band,\n      close: close,',
      'test/journal/keep_close_test.dart', 'what was written before is kept unchanged once read'),
     ('A1186', 'lib/journal/night.dart',
-     '      close: close,\n      before: before,\n      readings: readings,\n'
-     '      opening: opening,\n      usage: usage);\n\n  /// The same night holding [before]',
-     '      close: null,\n      before: before,\n      readings: readings,\n'
-     '      opening: opening,\n      usage: usage);\n\n  /// The same night holding [before]',
+     '      close: close,\n      before: before,\n      readings: readings,\n      opening: ' 'opening,\n      usage: usage,\n      seed: seed);\n\n  /// The same night holding [before]',
+     '      close: null,\n      before: before,\n      readings: readings,\n      opening: ' 'opening,\n      usage: usage,\n      seed: seed);\n\n  /// The same night holding [before]',
      'test/journal/keep_close_test.dart', 'keeps the close in a read night, nothing else changed'),
     ('A1187', 'lib/journal/night.dart',
-     '      before: before,\n      readings: readings,\n      opening: opening,\n'
-     '      usage: usage);\n\n  /// The same night holding [dreams]',
-     '      before: null,\n      readings: readings,\n      opening: opening,\n'
-     '      usage: usage);\n\n  /// The same night holding [dreams]',
+     '      before: before,\n      readings: readings,\n      opening: opening,\n   ' '   usage: usage,\n      seed: seed);\n\n  /// The same night holding [dreams]',
+     '      before: null,\n      readings: readings,\n      opening: opening,\n    ' '  usage: usage,\n      seed: seed);\n\n  /// The same night holding [dreams]',
      'test/journal/keep_close_test.dart', 'kept in an unread night; null only where none is kept'),
     ('A1188', 'lib/journal/night.dart',
      "'band': n.band?.toJson(),",
@@ -6578,6 +6570,39 @@ ROWS = [
      'test/readings/close_test.dart', 'each invitation takes the line D composed, kept'),
     ('A1695', 'lib/readings/close.dart', '      out.add(Asked(next, line: lines?.forAsk(next)));', '      out.add(Asked(next, line: lines?.forAsk(kind)));',
      'test/readings/close_test.dart', 'each invitation takes the line D composed, kept'),
+    # Head's message 50, item 5: the night's seed, drawn once on the phone, kept, sent.
+    ('A1696', 'lib/journal/night.dart',
+     "    if (seed != null && (seed! < 0 || seed! " "> maxSeed)) throw ArgumentError('seed');",
+     "    if (seed != null && seed! < 0) throw ArgumentError('seed');",
+     'test/journal/night_test.dart', "version 6: the night's seed, kept once, through the file"),
+    ('A1697', 'lib/journal/night.dart',
+     '    if (seed != null && (seed is! int || ' 'seed < 0 || seed > maxSeed)) return null;',
+     '    if (seed != null && seed is! int) return null;',
+     'test/journal/night_test.dart', "version 6: the night's seed, kept once, through the file"),
+    ('A1698', 'lib/journal/night.dart',
+     '  Night withSeed(int seed) => this.seed ' '!= null ? this : _copy(seed: seed);',
+     '  Night withSeed(int seed) => _copy(seed: seed);',
+     'test/journal/night_test.dart', "version 6: the night's seed, kept once, through the file"),
+    ('A1699', 'lib/journal/night.dart',
+     '    formatVersion => _seedKeys,',
+     '    formatVersion => _closeKeys,',
+     'test/journal/night_test.dart', "version 6: the night's seed, kept once, through the file"),
+    ('A1700', 'lib/journal/journal.dart',
+     '        final kept = seed == null ? n : n.withSeed(seed);',
+     '        final kept = seed == null ? n : n;',
+     'test/readings/orchestration_test.dart', 'lines kept, a composed turn takes its line, state sent back'),
+    ('A1701', 'lib/readings/opening.dart',
+     "  'state': ?night.opening?.state,\n  'seed': ?night.seed,",
+     "  'state': ?night.opening?.state,",
+     'test/readings/orchestration_test.dart', 'lines kept, a composed turn takes its line, state sent back'),
+    ('A1702', 'lib/readings/readings.dart',
+     "  'state': ?night.opening?.state,\n  'seed': ?night.seed,",
+     "  'state': ?night.opening?.state,",
+     'test/readings/orchestration_test.dart', 'lines kept, a composed turn takes its line, state sent back'),
+    ('A1703', 'lib/readings/opening.dart',
+     '    if (await _keep(opened, _plus(n.usage, answer.usage), seed: seed)) _to(Stage.mirror);',
+     '    if (await _keep(opened, _plus(n.usage, answer.usage))) _to(Stage.mirror);',
+     'test/readings/orchestration_test.dart', 'lines kept, a composed turn takes its line, state sent back'),
 ]
 
 
diff --git a/tool/server_mutations.py b/tool/server_mutations.py
index 38b4bf3..da7f69d 100644
--- a/tool/server_mutations.py
+++ b/tool/server_mutations.py
@@ -755,8 +755,8 @@ ROWS = [
      '    if (turns === null) return { request };',
      'test', "a night's turns go with it, in order and whole"),
     ('S275', 'src/reading.ts',
-     "'kept', 'turns', 'state']);",
-     "'kept', 'state']);",
+     "'kept', 'turns', 'state', 'seed']);",
+     "'kept', 'state', 'seed']);",
      'test', "a night's turns go with it, in order and whole"),
     ('S276', 'src/safe-log.ts', "  'openingFailed',\n", '',
      'check', 'src/door.ts'),
@@ -1481,10 +1481,14 @@ ROWS = [
      'test', 'stood out, came back, and the depth score'),
     ('S548', 'src/opening-live.ts', '  if (!isRecord(x) || keysOf(x) !== STATE_KEYS) return undefined;', '  if (!isRecord(x) || STATE_KEYS === "") return undefined;',
      'test', 'the state: as given back, or refused whole'),
-    ('S549', 'src/opening.ts', '  return state === undefined ? { refused: ' '400 } : { request: { ...request, state } };',
-     '  return state === undefined ? { request ' '} : { request: { ...request, state } };', 'test', 'a state that is not one whole: 400, nothing asked'),
-    ('S550', 'src/reading.ts', '    if (state === undefined) return { refused: 400 };', '    if (state === undefined) return { request };',
-     'test', 'a state that is not one whole: 400, nothing asked'),
+    ('S549', 'src/opening.ts',
+     '  return state === undefined ? { refused: ' '400 } : { request: { ...request, state } };',
+     '  return state === undefined ? { request ' '} : { request: { ...request, state } };',
+     'test', 'a state or a seed not whole: 400, nothing asked'),
+    ('S550', 'src/reading.ts',
+     '    if (state === undefined) return { refused: 400 };',
+     '    if (state === undefined) return { request };',
+     'test', 'a state or a seed not whole: 400, nothing asked'),
     ('S551', 'src/door.ts', '...(opened.state === undefined ? {} : { state: opened.state })', '...(opened.state === undefined ? {} : { state: null })',
      'test', 'composed: lines, state, kind and why-line go out as made'),
     ('S552', 'src/door.ts', '...(mirrored.lines === undefined ? {} : { lines: mirrored.lines }),', '...(mirrored.lines === undefined ? {} : { lines: null }),',
@@ -1501,18 +1505,25 @@ ROWS = [
     # The readings' chain (Task 11).
     ('S558', 'src/reading-live.ts', 'p.needs.every((n) => told[n])', 'p.needs.every((n) => told[n] || true)',
      'test', 'a tradition needing what was not told is never chosen'),
-    ('S559', 'src/reading-live.ts', '  const ranked = anchor.length + spill.length > 0 ? ' '[...anchor, ...spill] : seeded(labels, state.seed);',
-     '  const ranked = anchor.length + spill.length > 0 ? ' '[...spill, ...anchor] : seeded(labels, state.seed);', 'test', 'anchor before spill'),
+    ('S559', 'src/reading-live.ts',
+     '  const ranked = anchor.length + spill.length > ' '0 ? [...anchor, ...spill] : seeded(labels, seed);',
+     '  const ranked = anchor.length + spill.length > ' '0 ? [...spill, ...anchor] : seeded(labels, seed);',
+     'test', 'anchor before spill'),
     ('S560', 'src/reading-live.ts', "      if (block.kind === 'decline' && declines >= 1) {", "      if (block.kind === 'decline' && declines >= 2) {",
      'test', 'a second decline gives its slot to the next'),
     ('S561', 'src/reading-live.ts', '(failed > 0 || shown.length === 0)) throw', '(failed > 99 || shown.length === 99)) throw',
      'test', 'a span not in its dream: again, then the failed reading'),
-    ('S562', 'src/reading-live.ts', "      if (!filled(p['span']) || !occursIn(p['span'], dreams[(d " "as number) - 1] ?? '') || !filled(p['text'])) return null;",
-     "      if (!filled(p['span']) || !occursIn(p['span'], dreams.join(' ')) || !filled(p['text'])) return null;", 'test', 'a span not in its dream: again, then the failed reading'),
+    ('S562', 'src/reading-live.ts',
+     "      if (!occursIn(p['span'], dreams[(d as number) - 1] ?? '')) return 'paragraph_span_not_in_its_dream';",
+     "      if (!occursIn(p['span'], dreams.join(' '))) return 'paragraph_span_not_in_its_dream';",
+     'test', 'a span not in its dream: again, then the failed reading'),
     ('S563', 'src/reading-live.ts', '        if (again.passed) (s as { block: Block }).block = amended;', '        if (again.passed || true) (s ' 'as { block: Block }).block = amended;',
      'test', "O's sentence, kept only when N-check passes again"),
     ('S564', 'src/reading-live.ts', '?.night === true),', '?.night !== undefined),', 'test', 'the arc: two dreams, a tradition with a night account'),
-    ('S565', 'src/reading-live.ts', '  const ranked = anchor.length + spill.length > 0 ? ' '[...anchor, ...spill] : seeded(labels, state.seed);', '  const ranked = anchor.length + spill.length > 0 ? ' '[...anchor, ...spill] : seeded(labels, state.seed).slice(11);', 'test', 'Interpret Now: G now; no purchase: traditions by seed'),
+    ('S565', 'src/reading-live.ts',
+     '  const ranked = anchor.length + spill.length > ' '0 ? [...anchor, ...spill] : seeded(labels, seed);',
+     '  const ranked = anchor.length + spill.length > 0 ? ' '[...anchor, ...spill] : seeded(labels, seed).slice(11);',
+     'test', 'Interpret Now: G now; no purchase: traditions by seed'),
     # The Cohort 0 function's time (Task 12).
     ('S566', 'infra/stack.ts', 'export const COHORT0_SECONDS = 300;', 'export const COHORT0_SECONDS = 60;', 'test', 'the Cohort 0 server names itself; the testers one sets nothing'),
     # The scripts (Task 13).
@@ -1522,6 +1533,51 @@ ROWS = [
      "        if (setup.model === 'claude-opus-5-5' && step.setups.B.model === setup.model) result.haikuMissed.push(step.id);", 'test', 'known-bad: one bad output passed; Haiku named'),
     ('S569', 'scripts/cases.ts', "    { name: 'N29', step: 'correction', entry: 'B', " "dreams: [n29[1] ?? ''], utterance: n29[2] ?? '' },",
      "    { name: 'N29', step: 'correction', entry: 'B', " "dreams: [n29[1] ?? ''], utterance: n29[3] ?? '' },", 'test', 'the cases from the checked copy, N21 to N29'),
+    # Head's messages 50 and 51: the night's seed from the phone; N's decline replaced, its failed check named.
+    ('S570', 'src/opening.ts',
+     "  if ('seed' in json && !isSeed(json['seed'])) return { refused: 400 };",
+     "  if ('seed' in json && !isSeed(json['seed']) && " "json['seed'] === null) return { refused: 400 };",
+     'test', 'a state or a seed not whole: 400, nothing asked'),
+    ('S571', 'src/reading.ts',
+     "    if (!isSeed(json['seed'])) return { refused: 400 };",
+     "    if (!isSeed(json['seed']) && json['seed'] === null) return { refused: 400 };",
+     'test', 'a state or a seed not whole: 400, nothing asked'),
+    ('S572', 'src/opening-live.ts',
+     'export const isSeed = (x: unknown): x is number => ' 'Number.isInteger(x) && (x as number) ' '>= 0 && (x as number) < 2 ** 32;',
+     'export const isSeed = (x: unknown): x is number => ' 'Number.isInteger(x) && (x as number) ' '>= 0 && (x as number) <= 2 ** 32;',
+     'test', 'a state or a seed not whole: 400, nothing asked'),
+    ('S573', 'src/reading-live.ts',
+     "  if (seed === undefined) throw new Error('no-seed');",
+     "  if (seed === undefined) throw new Error('reading-unreadable');",
+     'test', "the night's seed comes from the phone; none is refused"),
+    ('S574', 'src/handler.ts',
+     "        if (request.seed === undefined) throw new Error('no-seed');\n        const night = " "{ lang: request.lang, dreams: request.dreams, turns: request.turns, seed: request.seed };",
+     '        const night = { lang: request.lang, dreams: ' 'request.dreams, turns: request.turns, seed: request.seed ?? 0 };',
+     'test', 'Cohort 0: an opening with no seed fails, nothing sent'),
+    ('S575', 'src/reading-live.ts',
+     '        if (declining) return { label, block: null, declineFailed: true };',
+     '        if (declining) return { label, block: null, declineFailed: !declining };',
+     'test', 'a failed decline gives its slot to the next tradition'),
+    ('S576', 'src/reading-live.ts',
+     "      if (made.kind === 'decline') return { " "label, block: null, declineFailed: true };",
+     "      if (made.kind === 'decline') return { label, " "block: null, declineFailed: made.kind !== 'decline' };",
+     'test', 'a failed decline gives its slot to the next tradition'),
+    ('S577', 'src/reading-live.ts',
+     '      if (declineFailed) {\n        open++;',
+     '      if (declineFailed) {\n        failed++;',
+     'test', 'a failed decline gives its slot to the next tradition'),
+    ('S578', 'src/reading-live.ts',
+     '        failedCheck = { code: made };',
+     "        failedCheck = { code: 'not_the_output' };",
+     'test', "a reading's second try names the failed check"),
+    ('S579', 'src/reading-live.ts',
+     "b.trim() !== '' && rules.includes(b)) };",
+     "b.trim() !== '' && rules !== '') };",
+     'test', "a reading's second try names the failed check"),
+    ('S580', 'src/reading-live.ts',
+     '      const words = JSON.stringify(failedCheck === ' 'null ? tail : { ...tail, failed_check: failedCheck });',
+     '      const words = JSON.stringify(failedCheck ' '=== null ? tail : { ...tail });',
+     'test', "a reading's second try names the failed check"),
 ]
 
 
```

## Part 8, third amendment: Task 11b, K's needs against the Waking-Material Pass (2026-12-02)

The pass is imported (`c163e79`, `docs/source/lens-register-waking-material-pass.md`, C82-I, 32eeb771). This
amendment writes the block that the second amendment left for after the import. It replaces that section's
"Meanwhile" sentence: until this block lands, the readings choose as before.

### What the pass's table gives

"The table" has one row per lens file. Its last column, "What waking material could ADD", opens with the answer that
may add the purchase. For the twelve admitted lenses:

| Lens | VALUE | What may add purchase |
|---|---|---|
| Talmudic | NAMES (tonight's stance) | **the stance answer** (conjoined with clause 1, met from the dream) |
| Biblical | NAMES (the asking of the reading) | **the asking answer, alone** (clause 3 is a disjunct: no dream clause beside it) |
| Artemidorus, Islamic taʿbīr, Zhuangzi–Liezi, Asclepian | NAMES | nothing ("Nothing — neither") |
| Adlerian, Advaita, Existential, Jungian, Sufi, Tibetan | DOES NOT | nothing |

The bridge answer adds purchase only for Freudian, which is not among the twelve. So no admitted lens is supplied by
the bridge today. The rule is built anyway, because the table, not the code, decides that.

Lens Practice §3.3 says where such a purchase goes: "A purchase that exists only because of waking material grounds
on the concentrated image and is ordered with spill, never with anchor". It is spent after every dream-grounded
purchase, anchor and spill. And it is purchase: a night where the chosen image has purchase only through waking
material is not the no-purchase case. This also settles the pass's WM-4 for the build: Biblical's asking-alone
purchase grounds on the chosen image.

### Task 11b · the build

- **The generator** (`tool/checks/modelgen.py`):
  - It reads the pass as one more checked copy (`copies()`).
  - Each lens in `inserts.json` gains `waking`, which is `"stance"`, `"asking"`, `"bridge"` or `null`. The value
    comes by rule from how the row's last cell opens: "The stance answer", "The asking answer", "The bridge answer",
    or "Nothing".
  - None of the pass's words is copied: the model is never given them.
  - It refuses (G1 then refuses the tree) on any of these: the table missing; a row not of six cells; any other
    opening; an answer on a row whose VALUE is not NAMES; an admitted lens with no row, or with two.
  - Today's output: Talmudic `stance`, Biblical `asking`, the other ten `null`.
- **The server** (`instructions.ts`):
  - `Lens` gains `waking`, read strictly (`WAKING`).
  - Inserts without it, or with any other value, are refused (`inserts-file`).
- **K's selection** (`reading-live.ts`):
  - An answer supplies a need only to a tradition whose table answer it is: the stance supplies `tonight_stance`,
    the asking `session_asking`, the bridge `day_residue`. The bridge supplies only on the image it was asked of
    (the chosen one).
  - An answer supplies only when it was given. The stance or bridge counts when its turn was answered. The asking
    counts by `askingPresent`, as the depth score reads it (51.27).
  - Nothing else is ever told.
  - The order is:
    1. Anchor: dream-grounded purchase on the chosen image (K's purchase with no needs).
    2. Spill: dream-grounded purchase on the chain's other images.
    3. Waking: the traditions whose purchase exists only because of waking material. These are a K purchase whose
       every need its answer supplies, or, for the asking, the asking alone.

    Each group is in the night's seeded order (the waking group by `seed + 3`).
  - None in any group: drawn by the seed, as before.
- **Tests** (server):
  - The inserts' `waking` is read and refused strictly.
  - The real inserts give Talmudic `stance` and Biblical `asking`, and nothing else.
  - The stance supplies only a tradition the table names for it.
  - A waking purchase is spent after the spill, and supplies nothing when its answer was not given.
  - The asking alone lets its tradition read after the dream's, and not without an asking.
  - The bridge supplies only on the image it was asked of, and not without a bridge.
  - The existing "needing what was not told" test now names its tradition's answer.
- **Tests** (guards, `test_modelgen.py`, on an invented table):
  - The answers read by rule.
  - Each refusal.
  - G1 refuses a tree without the pass.
- **Rows**:
  - S558, S559 and S565 repointed (they named the old `told`).
  - New server rows S581 to S590.
  - Eleven new guard mutations: `modelgen.py`'s waking rules.
- **Counts after it**: server `ℹ tests 499`, `ℹ fail 0`; app unchanged (`+1343 ~9`); server rows 569; guard
  mutations 296.
- **Commit**: `Server and checks: K's needs decided by the Waking-Material Pass's table; a purchase by waking
  material spent after the dream's (head's message 50, item 1)`.

**Its place in the order**: after Task 14c, before the deploy (Part 5). Replayed from the committed tree: the
generator is run after the block (`python3 tool/checks/modelgen.py --write`), as after Tasks 5 and 7.

**For the head** (question 30, added to the questions file): Biblical's row reads "an asking other than *none*". The
build counts any answer to the asking, "nothing" included, as 51.27 ruled for the depth score. So on a night whose
asking is "nothing", Biblical may read through the asking alone. If "none" should supply nothing here, then a step has
to judge it, or E and F's found question has to stand alone.

### The third amendment's proof

1. Built in `.scratch/or2/w/` on top of Task 14c's state, test-first.
2. **Replayed**: Task 3's block, the eleven blocks of Part 8, Task 14c's and this one, applied in order with `git
   apply` (`GIT_CEILING_DIRECTORIES` set) to a fresh copy of the committed tree at `c163e79` (the pass imported), the
   generator run after: `server/src`, `server/test`, `server/scripts`, `server/infra`, `server/instructions`, `app/lib`,
   `app/test`, `tool` and `docs/source` byte-identical to the build; there `npm run check` clean, `ℹ tests 499`, `ℹ fail
   0`, `modelgen: equal`.
3. **Rows**: the whole server table on the build, `caught 569 of 569` (three new rows rewritten first so that they
   compile); the guards' own `mutations: 296 run, all caught`; their tests all passing but `test_check_all` (git, as
   before); the guards' walk finds nothing the committed tree's does not.
4. **Not proven here**: anything live.

### Block: Task 11b · K's needs against the Waking-Material Pass

```diff
diff --git a/server/src/instructions.ts b/server/src/instructions.ts
index 9115c81..e3ce658 100644
--- a/server/src/instructions.ts
+++ b/server/src/instructions.ts
@@ -47,11 +47,20 @@ export function readInstructions(dir: URL): Instruction[] {
 export const INSERTS = 'inserts/inserts.json';
 export const LENS_FOLDER = 'lenses/';
 
-/** One admitted lens, in W13's order: its label, its file (sections 3, 4, 5, 6, 11), whether it has an account of a night. */
+/** The waking answer the Waking-Material Pass's table says may add a lens's purchase (head's message 50, item 1). */
+export const WAKING = ['stance', 'asking', 'bridge'] as const;
+export type Waking = (typeof WAKING)[number];
+
+/**
+ * One admitted lens, in W13's order: its label, its file (sections 3, 4, 5,
+ * 6, 11), whether it has an account of a night, and the waking answer that
+ * may add its purchase, or null.
+ */
 export interface Lens {
   readonly label: string;
   readonly file: string;
   readonly night: boolean;
+  readonly waking: Waking | null;
 }
 
 /** What a depth score buys (Lens Practice §3.2): its lens count and its Length cell, word for word. */
@@ -91,11 +100,12 @@ export function parseInserts(text: string): Inserts {
   if (!record(marks) || !Object.values(marks).every((v) => typeof v === 'string' && v.trim() !== '')) return bad();
   if (!Array.isArray(lenses) || lenses.length !== 12) return bad();
   const list = lenses.map((l: unknown): Lens => {
-    if (!record(l) || Object.keys(l).sort().join() !== 'file,label,night') return bad();
-    const { label, file, night } = l;
+    if (!record(l) || Object.keys(l).sort().join() !== 'file,label,night,waking') return bad();
+    const { label, file, night, waking } = l;
     if (typeof label !== 'string' || label.trim() === '' || typeof night !== 'boolean') return bad();
     if (typeof file !== 'string' || !/^[a-z-]+\.md$/.test(file)) return bad();
-    return Object.freeze({ label, file, night });
+    if (waking !== null && !(WAKING as readonly unknown[]).includes(waking)) return bad();
+    return Object.freeze({ label, file, night, waking: waking as Waking | null });
   });
   return Object.freeze({
     marks: Object.freeze({ ...(marks as Record<string, string>) }),
diff --git a/server/src/reading-live.ts b/server/src/reading-live.ts
index b4bb11a..d21580b 100644
--- a/server/src/reading-live.ts
+++ b/server/src/reading-live.ts
@@ -3,7 +3,8 @@
 // did not reach them (Interpret Now), the budget from the depth score, K's
 // purchase on dream material, the traditions chosen (anchor before spill,
 // a seeded order inside each group; never one whose reading needs what was
-// not told), one N for each in parallel with its span checked and N-check,
+// not told; then those whose purchase exists only because of waking
+// material, as the Waking-Material Pass's table allows), one N for each in parallel with its span checked and N-check,
 // a decline at most once a night, O's divergence on a block that passed and
 // N-check again, then the arc (P, P-check) by the lens with a night account
 // and purchase in the most dreams. A reading whose span fails, twice, is not
@@ -13,7 +14,7 @@
 // TECH·5's additions and the series question (X) for the recurrence, so the
 // band carries neither (the plan's questions 3 and 7). Nothing is logged but
 // codes and numbers (R3).
-import type { Inserts } from './instructions.ts';
+import type { Inserts, Waking } from './instructions.ts';
 import type { Call } from './models.ts';
 import {
   askingPresent,
@@ -133,13 +134,20 @@ export async function readLive(
   const chain = chosen === null ? order : [chosen, ...order.filter((i) => !same(i, chosen))];
   const score = depthScore(turns, state);
   const spend = budget[String(score) as '1'];
-  const told: Readonly<Record<Need, boolean>> = {
-    station: false,
-    history: false,
-    asking_of_the_night: false,
-    day_residue: false,
-    tonight_stance: answered(turns, 'stance'),
-    session_asking: askingPresent(turns, state),
+  // Waking material, for purchase only (Lens Practice §3.1, §3.3): each
+  // answer supplies only what its question draws, and only to a tradition
+  // the Waking-Material Pass's table names for it (head's message 50, item
+  // 1); the bridge, only on the image it was asked of. Nothing else is told.
+  const draws: Readonly<Record<Waking, Need>> = { stance: 'tonight_stance', asking: 'session_asking', bridge: 'day_residue' };
+  const given: Readonly<Record<Waking, boolean>> = {
+    stance: answered(turns, 'stance'),
+    asking: askingPresent(turns, state),
+    bridge: answered(turns, 'bridge'),
+  };
+  const wakingOf = (label: string): Waking | null => lenses.find((l) => l.label === label)?.waking ?? null;
+  const supplies = (label: string, need: Need, img: Image): boolean => {
+    const w = wakingOf(label);
+    return w !== null && given[w] && draws[w] === need && (w !== 'bridge' || (chosen !== null && same(img, chosen)));
   };
   const evidenced = (m: Marker) => ({ marker: m.marker, evidence: dreams.some((d) => occursIn(m.evidence, d)) ? m.evidence : '' });
 
@@ -177,18 +185,34 @@ export async function readLive(
     purchases = ran.value;
   }
 
-  // The traditions: those with purchase on the chosen image first, then the
-  // spill's, each group in the night's seeded order; never one needing what
-  // was not told. None with purchase anywhere: drawn by the seed, each to read
-  // or decline (C156-I ruling 8).
-  const eligible = (img: Image): string[] =>
-    labels.filter((label) => purchases.some((p) => p.label === label && p.word === img.word && p.purchase && p.needs.every((n) => told[n])));
-  const anchor = chosen === null ? [] : seeded(eligible(chosen), seed);
+  // The traditions: those with purchase on the chosen image's dream material
+  // first, then the spill's, then those whose purchase exists only because
+  // of waking material (grounded on the chosen image, never with anchor:
+  // Lens Practice §3.3), each group in the night's seeded order; never one
+  // needing what was not told. The asking alone meets Biblical's clause 3,
+  // with no dream clause beside it (the pass's table; WM-4). None with
+  // purchase anywhere: drawn by the seed, each to read or decline (C156-I
+  // ruling 8).
+  const grounded = (img: Image): string[] =>
+    labels.filter((label) => purchases.some((p) => p.label === label && p.word === img.word && p.purchase && p.needs.length === 0));
+  const anchor = chosen === null ? [] : seeded(grounded(chosen), seed);
   const spill = seeded(
-    chain.slice(1).flatMap(eligible).filter((l, i, all) => all.indexOf(l) === i && !anchor.includes(l)),
+    chain.slice(1).flatMap(grounded).filter((l, i, all) => all.indexOf(l) === i && !anchor.includes(l)),
     seed + 1,
   );
-  const ranked = anchor.length + spill.length > 0 ? [...anchor, ...spill] : seeded(labels, seed);
+  const byWaking = (label: string): boolean => {
+    const w = wakingOf(label);
+    if (w === null || !given[w]) return false;
+    if (w === 'asking') return true;
+    return chain.some((img) =>
+      purchases.some((p) => p.label === label && p.word === img.word && p.purchase && p.needs.length > 0 && p.needs.every((n) => supplies(label, n, img))),
+    );
+  };
+  const waking = seeded(
+    labels.filter((l) => !anchor.includes(l) && !spill.includes(l) && byWaking(l)),
+    seed + 3,
+  );
+  const ranked = anchor.length + spill.length + waking.length > 0 ? [...anchor, ...spill, ...waking] : seeded(labels, seed);
   const queue = [...ranked];
 
   // N, its span checked by the server, then N-check, composed again once.
diff --git a/server/test/instructions.test.ts b/server/test/instructions.test.ts
index 492b396..66080c3 100644
--- a/server/test/instructions.test.ts
+++ b/server/test/instructions.test.ts
@@ -79,10 +79,12 @@ test('the fingerprints file is never an instruction', () => {
 
 // D182: the inserts the build makes from the checked copies, read strictly.
 test('the inserts: marks, lenses and budget, refused on any doubt', () => {
-  const lens = { label: 'L', file: 'a-b.md', night: false };
+  const lens = { label: 'L', file: 'a-b.md', night: false, waking: null };
   const budget = Object.fromEntries([1, 2, 3, 4, 5].map((n) => [String(n), { lenses: Math.min(n, 3), length: `len ${n}` }]));
   const good = { marks: { 'W1 Must': 'must one' }, lenses: Array.from({ length: 12 }, () => lens), budget };
   assert.equal(parseInserts(JSON.stringify(good)).marks['W1 Must'], 'must one');
+  const asking = { ...good, lenses: [...good.lenses.slice(1), { ...lens, waking: 'asking' }] };
+  assert.equal(parseInserts(JSON.stringify(asking)).lenses[11]?.waking, 'asking');
   const bad = [
     '{',
     JSON.stringify({ ...good, extra: 1 }),
@@ -90,6 +92,8 @@ test('the inserts: marks, lenses and budget, refused on any doubt', () => {
     JSON.stringify({ ...good, lenses: good.lenses.slice(1) }),
     JSON.stringify({ ...good, lenses: [...good.lenses.slice(1), { ...lens, file: '../x.md' }] }),
     JSON.stringify({ ...good, lenses: [...good.lenses.slice(1), { ...lens, night: 'yes' }] }),
+    JSON.stringify({ ...good, lenses: [...good.lenses.slice(1), { ...lens, waking: 'station' }] }),
+    JSON.stringify({ ...good, lenses: [...good.lenses.slice(1), { label: 'L', file: 'a-b.md', night: false }] }),
     JSON.stringify({ ...good, budget: { ...budget, '5': { lenses: 4, length: 'x' } } }),
   ];
   for (const text of bad) assert.throws(() => parseInserts(text), (e: Error) => e.message === 'inserts-file', text);
@@ -97,4 +101,12 @@ test('the inserts: marks, lenses and budget, refused on any doubt', () => {
   assert.equal(real.lenses.length, 12);
   assert.deepEqual([1, 2, 3, 4, 5].map((n) => real.budget[String(n) as '1'].lenses), [1, 2, 3, 3, 3]);
   assert.deepEqual(real.lenses.filter((l) => l.night).map((l) => l.file), ['talmudic.md', 'biblical.md']);
+  // The Waking-Material Pass's table: the stance adds Talmudic's purchase, the asking Biblical's; nothing else.
+  assert.deepEqual(
+    real.lenses.filter((l) => l.waking !== null).map((l) => [l.file, l.waking]),
+    [
+      ['talmudic.md', 'stance'],
+      ['biblical.md', 'asking'],
+    ],
+  );
 });
diff --git a/server/test/reading-live.test.ts b/server/test/reading-live.test.ts
index 1c2ac01..8545d31 100644
--- a/server/test/reading-live.test.ts
+++ b/server/test/reading-live.test.ts
@@ -4,20 +4,20 @@
 // here, placeholders only (R2).
 import assert from 'node:assert/strict';
 import { test } from 'node:test';
-import type { Inserts } from '../src/instructions.ts';
+import type { Inserts, Waking } from '../src/instructions.ts';
 import { freshState, type State } from '../src/opening-live.ts';
 import { readLive, sectionFive } from '../src/reading-live.ts';
 import type { Turn } from '../src/turns.ts';
 import { scripted } from './orchestrate.test.ts';
 
 const labels = Array.from({ length: 12 }, (_, i) => `L${i}`);
-const inserts = (night: number[] = []): Inserts => ({
+const inserts = (night: number[] = [], waking: Record<number, Waking> = {}): Inserts => ({
   marks: {},
-  lenses: labels.map((label, i) => ({ label, file: `l${i}.md`, night: night.includes(i) })),
+  lenses: labels.map((label, i) => ({ label, file: `l${i}.md`, night: night.includes(i), waking: waking[i] ?? null })),
   budget: Object.fromEntries([1, 2, 3, 4, 5].map((n) => [String(n), { lenses: Math.min(n, 3), length: `len ${n}` }])) as Inserts['budget'],
 });
-const ctx = (night: number[] = []) => ({
-  inserts: inserts(night),
+const ctx = (night: number[] = [], waking: Record<number, Waking> = {}) => ({
+  inserts: inserts(night, waking),
   lensText: (file: string) => ['## 3. A', `account ${file}`, '## 5. Q', `question ${file}`, '## 6. T', 'x'].join('\n\n'),
   rulesOf: (id: string) => `[rules ${id}]`,
 });
@@ -80,10 +80,64 @@ test('a tradition needing what was not told is never chosen', async () => {
   ];
   const low = state({ markers: [{ ...door, marker: 'a', evidence: 'a door in the field' }] });
   const { ask } = scripted({ K: [k(rows)], N: [block('reading')], 'N-check': [pass] });
-  const read = await readLive(ask, request([t('stance', 'x')], low), ctx());
+  const read = await readLive(ask, request([t('stance', 'x')], low), ctx([], { 2: 'stance' }));
   assert.deepEqual(read.readings.map((r) => r.lens), [2]);
 });
 
+// Head's message 50, item 1: the Waking-Material Pass's table decides which
+// tradition an answer may supply, and its purchase comes after the dream's.
+test('the stance supplies only a tradition the table names for it', async () => {
+  const rows = [
+    { label: 'L1', word: 'a door', purchase: true, needs: ['tonight_stance'] },
+    { label: 'L2', word: 'a door', purchase: true, needs: ['tonight_stance'] },
+    { label: 'L4', word: 'a door', purchase: true, needs: ['session_asking'] },
+  ];
+  const low = state({ markers: [{ ...door, marker: 'a', evidence: 'a door in the field' }] });
+  const { ask } = scripted({ K: [k(rows)], N: [block('reading'), block('reading')], 'N-check': [pass, pass] });
+  const read = await readLive(ask, request([t('stance', 'x')], low), ctx([], { 1: 'asking', 2: 'stance', 4: 'stance' }));
+  assert.deepEqual(read.readings.map((r) => r.lens), [2]);
+});
+
+test('a purchase by waking material is spent after the spill', async () => {
+  const rows = [
+    { label: 'L2', word: 'a door', purchase: true, needs: ['tonight_stance'] },
+    { label: 'L5', word: 'a boat', purchase: true },
+  ];
+  const n = [block('reading', [{ dream: 2, span: 'a boat', text: 'on "a boat".' }]), block('reading')];
+  const { ask } = scripted({ K: [k(rows)], N: n, 'N-check': [pass, pass], O: ['{"diverges":null}', '{"diverges":null}'] });
+  const read = await readLive(ask, request([t('stance', 'x')]), ctx([], { 2: 'stance' }));
+  assert.deepEqual(read.readings.map((r) => r.lens), [5, 2]);
+  // No stance told: it supplies nothing.
+  const none = scripted({ K: [k(rows)], N: [block('reading', [{ dream: 2, span: 'a boat', text: 'on "a boat".' }])], 'N-check': [pass] });
+  assert.deepEqual((await readLive(none.ask, request(), ctx([], { 2: 'stance' }))).readings.map((r) => r.lens), [5]);
+});
+
+test('the asking alone lets its tradition read, after the dream', async () => {
+  const rows = [{ label: 'L1', word: 'a door', purchase: true }];
+  const low = state({ markers: [{ ...door, marker: 'a', evidence: 'a door in the field' }] });
+  const asked = scripted({ K: [k(rows)], N: [block('reading'), block('reading')], 'N-check': [pass, pass], O: ['{"diverges":null}', '{"diverges":null}'] });
+  const read = await readLive(asked.ask, request([t('asking', 'x')], low), ctx([], { 7: 'asking' }));
+  assert.deepEqual(read.readings.map((r) => r.lens), [1, 7]);
+  const none = scripted({ K: [k(rows)], N: [block('reading')], 'N-check': [pass] });
+  const without = await readLive(none.ask, request([], low), ctx([], { 7: 'asking' }));
+  assert.deepEqual(without.readings.map((r) => r.lens), [1]);
+});
+
+test('the bridge supplies only on the image it was asked of', async () => {
+  const on = (word: string) => [
+    { label: 'L1', word: 'a door', purchase: true },
+    { label: 'L3', word, purchase: true, needs: ['day_residue'] },
+  ];
+  const bridged = [t('bridge', 'x')];
+  const o = ['{"diverges":null}', '{"diverges":null}'];
+  const chosen = scripted({ K: [k(on('a door'))], N: [block('reading'), block('reading')], 'N-check': [pass, pass], O: o });
+  assert.deepEqual((await readLive(chosen.ask, request(bridged), ctx([], { 3: 'bridge' }))).readings.map((r) => r.lens), [1, 3]);
+  const other = scripted({ K: [k(on('a boat'))], N: [block('reading')], 'N-check': [pass] });
+  assert.deepEqual((await readLive(other.ask, request(bridged), ctx([], { 3: 'bridge' }))).readings.map((r) => r.lens), [1]);
+  const unbridged = scripted({ K: [k(on('a door'))], N: [block('reading')], 'N-check': [pass] });
+  assert.deepEqual((await readLive(unbridged.ask, request(), ctx([], { 3: 'bridge' }))).readings.map((r) => r.lens), [1]);
+});
+
 test('anchor before spill', async () => {
   const rows = [
     { label: 'L5', word: 'a boat', purchase: true },
diff --git a/server/test/reflection-live.test.ts b/server/test/reflection-live.test.ts
index 072cfcf..c6aaf73 100644
--- a/server/test/reflection-live.test.ts
+++ b/server/test/reflection-live.test.ts
@@ -8,7 +8,7 @@ import { reflectLive } from '../src/reflection-live.ts';
 import type { ReflectionRequest } from '../src/reflection.ts';
 import { scripted } from './orchestrate.test.ts';
 
-const lenses: Lens[] = Array.from({ length: 12 }, (_, i) => ({ label: `L${i}`, file: 'x.md', night: false }));
+const lenses: Lens[] = Array.from({ length: 12 }, (_, i) => ({ label: `L${i}`, file: 'x.md', night: false, waking: null }));
 const ctx = { lenses, rulesOf: (id: string) => `[rules ${id}]` };
 const read: ReflectionRequest = {
   lang: 'en',
diff --git a/tool/checks/modelgen.py b/tool/checks/modelgen.py
index 4d40585..4873e40 100644
--- a/tool/checks/modelgen.py
+++ b/tool/checks/modelgen.py
@@ -11,9 +11,17 @@
 #    the step files carry that a copy can fill, its text (`marks`), and
 #    the twelve lenses in W13's order (`lenses`): each one's label, its
 #    file, and whether its section 10 opens by saying it has an account of
-#    a night (`night`, the arc's speakers, Lens Practice §9); and Lens
+#    a night (`night`, the arc's speakers, Lens Practice §9), and which
+#    waking answer may add its purchase (`waking`, below); and Lens
 #    Practice §3.2's table, the lenses and the length each depth score
 #    buys (`budget`, its Length cells word for word).
+# 3. `waking`: from the Waking-Material Pass's "The table" (head's message
+#    50, item 1), each admitted lens's row, by its file. Its last cell
+#    ("What waking material could ADD") opens with the answer: "The stance
+#    answer", "The asking answer" or "The bridge answer" give `stance`,
+#    `asking` or `bridge`, and "Nothing" gives null; any other opening, a
+#    row not of six cells, an answer on a row whose VALUE is not NAMES, or
+#    a lens with no row or two refuses. None of its words is copied.
 #
 # The marks it fills: `TECH·n English` (the founder's list, items joined
 # by ", "); `<handle> Must` and `<handle> Never` (the register's columns);
@@ -45,6 +53,11 @@ LENS_PRACTICE = 'docs/source/lens-practice.md'
 BUDGET_HEAD = '| Score | Lenses for the night | Length |'
 BUDGET_ROW = re.compile(r'^\| ([1-5]) \| ([1-3]) \| (\S.*\S) \|$')
 CLOSE = 'docs/source/the-close.md'
+WAKING = 'docs/source/lens-register-waking-material-pass.md'
+WAKING_HEADING = '## The table'
+WAKING_ROW = re.compile(r'^\| (lens-[a-z-]+\.md) \(')
+WAKING_ANSWERS = (('The stance answer', 'stance'), ('The asking answer', 'asking'), ('The bridge answer', 'bridge'),
+                  ('Nothing', None))
 INSERTS_FILE = INSERTS + 'inserts.json'
 # W13's parts, in its order (C155-I items 2 and 3), and the file of each.
 LENS_NAMES = ('jungian', 'adlerian', 'existential-phenomenological', 'artemidorus', 'islamic-tabir', 'sufi',
@@ -72,7 +85,7 @@ def lens_source(name):
 
 def copies():
     # The checked copies only this generator reads.
-    return [OPENING, CLOSE, LENS_PRACTICE] + [lens_source(n) for n in LENS_NAMES]
+    return [OPENING, CLOSE, LENS_PRACTICE, WAKING] + [lens_source(n) for n in LENS_NAMES]
 
 
 def sources():
@@ -140,6 +153,35 @@ def budget_of(text):
     return budget
 
 
+def waking_of(text):
+    # The table's rows, from its heading to the next `## `: {file: answer}.
+    lines = text.split('\n')
+    try:
+        at = lines.index(WAKING_HEADING)
+    except ValueError:
+        raise ModelError('waking-table-missing')
+    found = {}
+    for line in lines[at + 1:]:
+        if line.startswith('## '):
+            break
+        m = WAKING_ROW.match(line)
+        if not m:
+            continue
+        cells = [c.strip() for c in line.strip().strip('|').split(' | ')]
+        if len(cells) != 6:
+            raise ModelError('waking-table-shape')
+        cell = cells[5].lstrip('*')
+        answers = [code for opening, code in WAKING_ANSWERS if cell.startswith(opening)]
+        if len(answers) != 1:
+            raise ModelError('waking-answer-unknown')
+        if answers[0] is not None and cells[1] != '**NAMES**':
+            raise ModelError('waking-table-shape')
+        if m.group(1) in found:
+            raise ModelError('waking-row-twice')
+        found[m.group(1)] = answers[0]
+    return found
+
+
 def register_rows(data):
     rows = list(csv.DictReader(io.StringIO(text_of(data, 'register-not-text'))))
     return {r['handle']: r for r in rows}
@@ -199,13 +241,17 @@ def generate(read, step_files):
         raise ModelError('lists-shape')
     docs = {'D8': copy_items(text_of(read(OPENING), 'opening-not-text')),
             'Close': copy_items(text_of(read(CLOSE), 'close-not-text'))}
+    waking = waking_of(text_of(read(WAKING), 'waking-not-text'))
     outputs = {}
     lenses = []
     for name, label in zip(LENS_NAMES, labels):
         text = text_of(read(lens_source(name)), 'lens-not-text')
         path = LENSES + name + '.md'
         outputs[path] = lens_file(label, text)
-        lenses.append({'label': label, 'file': name + '.md', 'night': night_of(text)})
+        if 'lens-%s.md' % name not in waking:
+            raise ModelError('waking-row-missing')
+        lenses.append({'label': label, 'file': name + '.md', 'night': night_of(text),
+                       'waking': waking['lens-%s.md' % name]})
     marks = {}
     for mark in marks_in(step_files):
         tech = TECH.match(mark)
diff --git a/tool/checks/tests/mutations.py b/tool/checks/tests/mutations.py
index 844e697..0eb06c5 100644
--- a/tool/checks/tests/mutations.py
+++ b/tool/checks/tests/mutations.py
@@ -643,6 +643,29 @@ MUTATIONS = [
      ['test_modelgen.Generate.test_a_budget_table_out_of_order_refuses']),
     ('g2_copies.py', "and not p.startswith((LENSES, INSERTS))]", "and not p.startswith((LENSES,))]",
      ['test_g2_instructions.G2Instructions.test_inserts_folder_is_not_this_row']),
+    # Task 11b: the Waking-Material Pass's table, read by rule (head's message 50, item 1).
+    ('modelgen.py', "('The asking answer', 'asking')", "('The asking answer', 'stance')",
+     ['test_modelgen.Generate.test_waking_is_the_pass_table_answer']),
+    ('modelgen.py', "('Nothing', None))", "('Nothing', 'stance'))",
+     ['test_modelgen.Generate.test_waking_is_the_pass_table_answer']),
+    ('modelgen.py', "        cell = cells[5].lstrip('*')", "        cell = cells[5]",
+     ['test_modelgen.Generate.test_waking_is_the_pass_table_answer']),
+    ('modelgen.py', "        if line.startswith('## '):\n            break\n        m = WAKING_ROW",
+     "        m = WAKING_ROW", ['test_modelgen.Generate.test_waking_is_the_pass_table_answer']),
+    ('modelgen.py', "        if len(answers) != 1:", "        if False:",
+     ['test_modelgen.Generate.test_a_waking_answer_unknown_refuses']),
+    ('modelgen.py', "        if answers[0] is not None and cells[1] != '**NAMES**':", "        if False:",
+     ['test_modelgen.Generate.test_a_waking_answer_off_a_names_row_refuses']),
+    ('modelgen.py', "        if len(cells) != 6:", "        if False:",
+     ['test_modelgen.Generate.test_a_waking_row_not_six_cells_refuses']),
+    ('modelgen.py', "        if m.group(1) in found:", "        if False:",
+     ['test_modelgen.Generate.test_a_lens_with_two_waking_rows_refuses']),
+    ('modelgen.py', "        if 'lens-%s.md' % name not in waking:", "        if False:",
+     ['test_modelgen.Generate.test_a_lens_without_its_waking_row_refuses']),
+    ('modelgen.py', "        raise ModelError('waking-table-missing')", "        return {}",
+     ['test_modelgen.Generate.test_no_waking_table_refuses']),
+    ('modelgen.py', "LENS_PRACTICE, WAKING]", "LENS_PRACTICE]",
+     ['test_modelgen.G1Model.test_the_waking_pass_missing_is_refused']),
 
 ]
 
diff --git a/tool/checks/tests/test_modelgen.py b/tool/checks/tests/test_modelgen.py
index f736a8b..7a8dab9 100644
--- a/tool/checks/tests/test_modelgen.py
+++ b/tool/checks/tests/test_modelgen.py
@@ -43,11 +43,23 @@ def budget_table():
     return ('# LP\n\n' + modelgen.BUDGET_HEAD + '\n|---|---|---|\n' + '\n'.join(rows) + '\n').encode('utf-8')
 
 
+ADDS = {'talmudic': ('NAMES', '**The stance answer**, a.'), 'biblical': ('NAMES', '**The asking answer — alone.** b'),
+        'sufi': ('NAMES', '**The bridge answer — c**'), 'artemidorus': ('NAMES', '**Nothing — neither.** d')}
+
+
+def waking_table():
+    row = '| lens-%s.md (0000) | **%s** ' '| k | c | `s` | %s |'
+    rows = [row % ((n,) + ADDS.get(n, ('DOES NOT', 'Nothing.'))) for n in modelgen.LENS_NAMES + ('other',)]
+    head = '| File | VALUE ' '| Kind | c | s | a |\n|---|\n'
+    after = '\n\n## The count\n\n' '| lens-x.md (1) | **NAMES** | z |\n'
+    return ('# Pass\n\n' + modelgen.WAKING_HEADING + '\n\n' + head + '\n'.join(rows) + after).encode('utf-8')
+
+
 def sources():
     labels = ' / '.join('L%d' % i for i in range(12))
     register = HEADER + 'W13,p,s,x,,m,,,,written,,%s,,\n' % labels + 'W1,p,s,x,,m,must one,never one,,written,,a,b,\n'
     files = {CSV: register.encode('utf-8'), LISTS: lists(), modelgen.OPENING: copy_section(5),
-             modelgen.CLOSE: copy_section(9), modelgen.LENS_PRACTICE: budget_table()}
+             modelgen.CLOSE: copy_section(9), modelgen.LENS_PRACTICE: budget_table(), modelgen.WAKING: waking_table()}
     for i, name in enumerate(modelgen.LENS_NAMES):
         files[modelgen.lens_source(name)] = lens(i, night=i in (6, 7))
     return files
@@ -108,6 +120,38 @@ class Generate(unittest.TestCase):
         self.assertEqual([l['file'] for l in lenses], [n + '.md' for n in modelgen.LENS_NAMES])
         self.assertEqual([i for i, l in enumerate(lenses) if l['night']], [6, 7])
 
+    def test_waking_is_the_pass_table_answer(self):
+        lenses = json.loads(made(sources())[modelgen.INSERTS_FILE])['lenses']
+        got = {l['file']: l['waking'] for l in lenses if l['waking'] is not None}
+        self.assertEqual(got, {'talmudic.md': 'stance', 'biblical.md': 'asking', 'sufi.md': 'bridge'})
+        self.assertEqual(len(lenses), 12)
+
+    def waking_refuses(self, old, new, code):
+        files = sources()
+        files[modelgen.WAKING] = files[modelgen.WAKING].replace(old, new, 1)
+        with self.assertRaises(modelgen.ModelError) as e:
+            made(files)
+        self.assertEqual(e.exception.code, code)
+
+    def test_a_waking_answer_unknown_refuses(self):
+        self.waking_refuses(b'**The stance answer**', b'**The station answer**', 'waking-answer-unknown')
+
+    def test_a_waking_answer_off_a_names_row_refuses(self):
+        self.waking_refuses(b'**NAMES** | k | c | `s` | **The asking', b'**DOES NOT** | k | c | `s` | **The asking',
+                            'waking-table-shape')
+
+    def test_a_waking_row_not_six_cells_refuses(self):
+        self.waking_refuses(b'| k | c | `s` | **The bridge', b'| k | `s` | **The bridge', 'waking-table-shape')
+
+    def test_a_lens_without_its_waking_row_refuses(self):
+        self.waking_refuses(b'| lens-advaita.md', b'| lens-advaita2.md', 'waking-row-missing')
+
+    def test_a_lens_with_two_waking_rows_refuses(self):
+        self.waking_refuses(b'| lens-other.md', b'| lens-sufi.md', 'waking-row-twice')
+
+    def test_no_waking_table_refuses(self):
+        self.waking_refuses(modelgen.WAKING_HEADING.encode('utf-8'), b'## A table', 'waking-table-missing')
+
     def test_a_lens_file_holds_sections_3_4_5_6_11_alone(self):
         text = made(sources())[guardlib.LENSES + 'sufi.md'].decode('utf-8')
         heads = [l for l in text.split('\n') if l.startswith('## ')]
@@ -165,6 +209,11 @@ class G1Model(unittest.TestCase):
         del files[modelgen.CLOSE]
         self.assertIn((modelgen.CLOSE, 0, 'model-source-missing'), findings(files))
 
+    def test_the_waking_pass_missing_is_refused(self):
+        files = tree()
+        del files[modelgen.WAKING]
+        self.assertIn((modelgen.WAKING, 0, 'model-source-missing'), findings(files))
+
     def test_a_step_mark_added_needs_its_insert(self):
         files = tree()
         files[guardlib.INSTRUCTIONS + 'D.md'] = STEP + '⟨W1 Must⟩ ⟨TECH·4 English⟩'.encode('utf-8')
diff --git a/tool/server_mutations.py b/tool/server_mutations.py
index da7f69d..90a3b63 100644
--- a/tool/server_mutations.py
+++ b/tool/server_mutations.py
@@ -1503,11 +1503,11 @@ ROWS = [
     ('S556', 'src/reflection-live.ts', "  if (check.answer === null || passOf(check.answer) !== true) throw new Error('reflection-unreadable');",
      "  if (check.answer === null || passOf(check.answer) === null) throw new Error('reflection-unreadable');", 'test', 'what U may not give is refused whole'),
     # The readings' chain (Task 11).
-    ('S558', 'src/reading-live.ts', 'p.needs.every((n) => told[n])', 'p.needs.every((n) => told[n] || true)',
-     'test', 'a tradition needing what was not told is never chosen'),
+    ('S558', 'src/reading-live.ts', 'given[w] && draws[w] === need &&', 'given[w] && (draws[w] === need || true) &&',
+     'test', 'the stance supplies only a tradition the table names for it'),
     ('S559', 'src/reading-live.ts',
-     '  const ranked = anchor.length + spill.length > ' '0 ? [...anchor, ...spill] : seeded(labels, seed);',
-     '  const ranked = anchor.length + spill.length > ' '0 ? [...spill, ...anchor] : seeded(labels, seed);',
+     '> 0 ? [...anchor, ...spill, ...waking] : seeded(labels, seed);',
+     '> 0 ? [...spill, ...anchor, ...waking] : seeded(labels, seed);',
      'test', 'anchor before spill'),
     ('S560', 'src/reading-live.ts', "      if (block.kind === 'decline' && declines >= 1) {", "      if (block.kind === 'decline' && declines >= 2) {",
      'test', 'a second decline gives its slot to the next'),
@@ -1521,8 +1521,8 @@ ROWS = [
      'test', "O's sentence, kept only when N-check passes again"),
     ('S564', 'src/reading-live.ts', '?.night === true),', '?.night !== undefined),', 'test', 'the arc: two dreams, a tradition with a night account'),
     ('S565', 'src/reading-live.ts',
-     '  const ranked = anchor.length + spill.length > ' '0 ? [...anchor, ...spill] : seeded(labels, seed);',
-     '  const ranked = anchor.length + spill.length > 0 ? ' '[...anchor, ...spill] : seeded(labels, seed).slice(11);',
+     '> 0 ? [...anchor, ...spill, ...waking] : seeded(labels, seed);',
+     '> 0 ? [...anchor, ...spill, ...waking] : ' 'seeded(labels, seed).slice(11);',
      'test', 'Interpret Now: G now; no purchase: traditions by seed'),
     # The Cohort 0 function's time (Task 12).
     ('S566', 'infra/stack.ts', 'export const COHORT0_SECONDS = 300;', 'export const COHORT0_SECONDS = 60;', 'test', 'the Cohort 0 server names itself; the testers one sets nothing'),
@@ -1578,6 +1578,30 @@ ROWS = [
      '      const words = JSON.stringify(failedCheck === ' 'null ? tail : { ...tail, failed_check: failedCheck });',
      '      const words = JSON.stringify(failedCheck ' '=== null ? tail : { ...tail });',
      'test', "a reading's second try names the failed check"),
+    # K's needs against the Waking-Material Pass (Task 11b).
+    ('S581', 'src/reading-live.ts',
+     '> 0 ? [...anchor, ...spill, ...waking] : seeded(labels, seed);',
+     '> 0 ? [...waking, ...anchor, ...spill] : seeded(labels, seed);',
+     'test', 'a purchase by waking material is spent after the spill'),
+    ('S582', 'src/reading-live.ts', 'p.purchase && p.needs.length === 0));', 'p.purchase));',
+     'test', 'a purchase by waking material is spent after the spill'),
+    ('S583', 'src/reading-live.ts', "    if (w === 'asking') return true;", "    if (w === 'asking') return false;",
+     'test', 'the asking alone lets its tradition read, after the dream'),
+    ('S584', 'src/reading-live.ts', '    asking: askingPresent(turns, state),', '    asking: askingPresent(turns, state) || true,',
+     'test', 'the asking alone lets its tradition read, after the dream'),
+    ('S585', 'src/reading-live.ts',  " && (w !== 'bridge' || (chosen !== null && same(img, chosen)));", " && (w !== 'bridge' || img !== null);",
+     'test', 'the bridge supplies only on the image it was asked of'),
+    ('S586', 'src/reading-live.ts', "    stance: answered(turns, 'stance'),", '    stance: true,',
+     'test', 'a purchase by waking material is spent after the spill'),
+    ('S587', 'src/reading-live.ts', "    bridge: answered(turns, 'bridge'),", '    bridge: true,',
+     'test', 'the bridge supplies only on the image it was asked of'),
+    ('S588', 'src/reading-live.ts', "{ stance: 'tonight_stance', asking", "{ stance: 'station', asking",
+     'test', 'the stance supplies only a tradition the table names for it'),
+    ('S589', 'src/instructions.ts', '    if (waking !== null && !(WAKING as readonly unknown[]).includes(waking)) return bad();', '',
+     'test', 'the inserts: marks, lenses and budget, refused on any doubt'),
+    ('S590', 'src/instructions.ts', '    return Object.freeze({ label, file, night, waking: waking as Waking | null });',
+     '    return Object.freeze({ label, file, night, waking: null });',
+     'test', 'the inserts: marks, lenses and budget, refused on any doubt'),
 ]
 
 
```

### Part 8's notes: departures from the blocks while implementing (D184)

Recorded by Claude Code (Sonnet), in the order they happened. Each is a change to the text a block gives, never to a
test's meaning or a check's strength (R14).

1. **G4 on test names (D184).** Task 4's block carried four test names of twelve words or more, which G4 refuses at
   commit; Task 14b was to shorten them, so the guards could not pass "after every task" as Part 8 says. The four
   names were shortened in Task 4's own commit (`4881bf6`) to the names Task 14b gives them, and every later block's
   patch (Tasks 5 to 14c and 11b) had the old names replaced by the new ones, so each hunk still applies (Task 6's
   context line, and Task 14b's four hunks, which are now no-ops):
   - `anthropic.test.ts`: "the table's effort alone; its room for thinking"
   - `bedrock.test.ts`: "the effort alone, the room for thinking on top"
   - `models.test.ts`: "a call goes to its step's model and effort"
   - `steps-table.test.ts`: "each setup's effort is one of the five"
   Any further test name or row fragment G4 refuses is shortened the same way in its task's commit and listed below.
2. **More names under G4, Tasks 6 to 13** (each in its own task's commit, every later block's patch rewritten to
   match). Task 6: four (the inserts, the copies-but-L, "Draft 2's A and B compose", "live: one Cohort 0 entry").
   Task 7: four (twice failed, one try, a model's failure, the verdict). Tasks 8 and 9: eighteen (two in
   `handler.test.ts`, sixteen in `opening-live.test.ts`). Task 10: two names and one default string split into
   adjacent literals. Task 11: ten names and two multi-line strings (`lensText`, `sectionFive`'s fixture; G4 counts
   the `\n` escapes as spaces) split into adjacent literals. Task 12: one. Task 13: two. Each keeps its meaning;
   a few lose a clause the test body still shows.
3. **Rows under G4, Task 14.** Sixteen row fragments of Task 14's block were twelve words or more; they are split into
   adjacent literals (`'a ' 'b'`), each value asserted equal, never edited. Task 14b's block then applies to the
   unsplit text: the row files are kept in an unsplit "plan-state" copy, each block is applied to it, and the committed
   file is the plan-state copy passed through the splitter (Task 14b needed no split of its own).
4. **Task 14b's patch repaired once**: the rewrite of a test's string in item 2 had put one unprefixed line into
   its hunk for `reading-live.test.ts`; the hunk was corrected by hand (its old side gains the line, nothing else).
5. **Task 14c** applied with no G4 refusal and no change to its block (server rows 138 of 138, app rows 363 of 363 on
   the four changed files and the eight new ones).
6. **Task 11b: head's message 52 (question 30), built in the block's place for the asking.** "None" is no answer, or an
   answer the filed TECH·6 holds; TECH·6 is not filed, so only no answer is none, and the asking counts toward the
   depth score as before. Beyond the block: `modelgen.py` writes `nothing` into `inserts.json` (the words of TECH·6 in
   both languages, empty today, filling itself when `wordsgen.py` reads a sixth section; filing it also needs
   `wordsgen.py`'s five-section rule widened, which is the owner's import); `Inserts` gains `nothing`, read strictly;
   `askingPresent` takes it as an optional third argument (default empty, so the depth score never passes it) and
   `readLive` passes it. An answer is none when it equals a listed word, case, spaces and the marks around it aside.
   Tests: one in `opening-live.test.ts`, one in `reading-live.test.ts`, two in `test_modelgen.py`, and the strict
   read in `instructions.test.ts`; rows S591 and S592 (server) and two guard mutations. Counts: server `ℹ tests 501`
   (the block's 499 and the two new), server rows 571 and guard mutations 298 (the block's 569 and 296, and the new).
   The block's S590 and one guard mutation's fragment were shortened under D184, and its S584 (which named the line
   that now carries `nothing`) is repointed to it; S592 keeps every name used (`nothing.slice(1)`), as a row in `src/` must. The block's note for the head
   (question 30) is answered by this; its other cases stand.
7. **A wait that never ended (D185).** Task 14c's first server-row run died with its shell and the wait loop on its
   output file never returned; the run was repeated as a tracked background job (11 minutes). From then on every long
   job is tracked, with an expected duration and a limit of twice that.
8. **The fix commit after the reviews (D91).** The Opus reviews of Tasks 7, 8 and 9, 11 and 11b, 14 and 14c found
   defects of the kinds D91 lets the build fix; they are fixed test-first, each with a row, in one commit (server rows
   S593 to S622, app rows A1704 to A1709, one guard mutation), beyond the plan's blocks:
   the spill follows the chain's order of images (Lens Practice §3.3); a night kept before the seed existed draws its
   seed once, on its first call past the mirror; the verdict's `should_hold` is read as a boolean; a budget table cut
   short is refused (and the out-of-order test now swaps two rows, so its row is not equivalent); a marker stands only
   on an image of a known inventory; E's anchor is an inventory image or one the answer brought; two dry answers stop
   the questions whatever E asks next; an image inside the chosen one's words is no echo in the bridge; and the tests
   the reviews found missing (the spans' ten failure codes, K's evidence, waking purchase's two conditions, O's
   sentence, no kept sentence in any prompt, the engine's `once`, `checked` and fills, the state's strictness). Stale
   comments made true. Counts: server `ℹ tests 533`, `ℹ fail 0`; app `+1346 ~9`. Left to the owner, as questions: see
   the report (ruling 10 against the waking purchase, the second paragraph's draw, K's dream per image, the why-line's
   image, the fallback's draw, the bridge's `{{other_images}}` fill, the opening's missing-state, late stood-out on a
   fragment, a failed call's usage, the state's size, `previous` on a failed composition).
9. **D186 (the owner's answers to the reviews' questions), built after the fix commit.** I's `{{other_images}}` is
   filled from C's inventory, one image to a line in inventory order, and the same fill goes into the rules I-check is
   given (a test with the real instruction files fails on a fill left out; before it, every English night that reached
   the bridge answered 502). The second paragraph goes to one anchor block, drawn by the seed (`seed + 4`) whatever
   the display order, as ruling 7 says; the other blocks are given "one paragraph per cell" (the table's own words) and
   may not hold two; the draw is returned as the lens place and logged as a number (`secondParagraphDrawn`, a new
   event), never sent on. The spill's display is seeded within each group (§7) while the choice follows the chain; the
   test that pinned the chain order is rewritten. The opening's state is bounded at 65,536 characters of JSON: one we
   would make past it loses its markers (the reading places them again), one sent back past it is refused. A refused
   or cut reply carries its tokens (`ModelFailure.usage`), and `callModel` counts and logs them, so the try that failed
   is in the usage. Rows S623 to S640; rows S603 and S604 repointed; test names shortened under D184. The head's
   questions are in `.scratch/for-build-chat/orchestration-questions-2.md`.
10. **D187 (the owner): the whole-night script and the known-bad fixtures.** `node scripts/run.ts night --live
    --server <url> --defines <file> --out <folder>` drives the deployed Cohort 0 server's routes, as the phone sends
    them, for each invented night: the mirror (its splits cut as the phone cuts), the opening's turns answered from the
    night's script, the readings and the close's reflection. The scripted answers are in the fixtures' `scripted`
    (invented, R2, one set to a night, Swedish for the Swedish nights). What each route said, with its status and time
    and the calls' counts and costs, goes into `<out>/<night>/` and its `summary.json`; the log holds numbers
    (`scriptStep`, `scriptEnd`, and the new `routeFailed`). The server runs one setup (`models.ts` `ACTIVE`, **now
    `'A'`**; the plan's lean, question 8, was B): `--setup` names the one expected and each call's model is checked
    against it, so a server running the other shows as a mismatch and exit 1, not as a result for the wrong setup. The
    key is the define file's `BETA_KEY`, a bearer and nothing else (R4). The known-bad run now makes the folder of
    `<check id>.json` from Draft 2's tables (`known-bad-fixtures.ts`), keeps it in `<out>/known-bad-fixtures/`, and a
    `--fixtures` folder overrides it check by check. The tables are shorthand, not tails: only D-check's rows give a
    tail whole (each quoted line, with its job from D's file and its rules from the marks, as `composeLines` builds
    it), so the other checks are reported **left** (`known-bad-report.json`, `left`) and as `missing`, for
    Interpretation's tails (question 78). A defect found on the way: `rejects('D-check')` read a verdict of its own,
    but D-check answers one verdict to each line, so it could never reject; it reads them line by line now. Rows S641
    to S684.
11. **D188 (the owner): the first real chain in Dev, one decline.** The Cohort 0 log of the night
    (`one-telling-three-dreams-en`, three questions, Interpret Now) shows G once and no G-check, no K, one N and one
    N-check: G's markers all fell away (`placeMarkers` returned none without asking G-check), so the night had no
    unresolved image (depth score 1, one place in the budget), and the stood-out answer named no image of the
    inventory, so the chain was empty and K never ran; the fallback (C156-I ruling 8) then drew one tradition by the
    seed, which declined. Why G's markers fell away is not in a log of numbers: `markersPlaced` (attempt, shaped,
    images, offered, placed, dropped for the inventory, the shape, the evidence) and `readingPlan` (score,
    unresolved, chain, purchases, anchor, spill, waking, places) are new events that say it next run. The why-line's
    "marker a" is what N.md's THE WHY-LINE asks for ("the marker"), and "held against the sought dream" is the
    tradition's term: the instructions', for the head. (a) W13's English names (and W12's English-only line in the
    same generated class) are `EnglishOnlyLines`, from the register's status "English written, Swedish to write";
    Dev and the founder's app show W13's, the testers' build keeps the handle. (b) MP·71 is gone from under each
    reading (`ReadingBubble.mark` removed). Rows S685 to S695 and A1710 to A1713.
12. **D189 (the owner): W12 in English, the setup, the rows.** Q14 is yes: `whyHead` takes `EnglishOnlyLines.W12`
    ("Looking at:") in Dev and the founder's app and `Lines.W12` for testers, as `lensNames` does for W13;
    `readingText` takes the flavour. Rows A1714 to A1716; A1710 and A1711 take the whole `lensNames` head, which
    `whyHead` now repeats. Q9: `ACTIVE` was already `'B'` in `server/src/models.ts` (D182, head's messages 48 and
    49), so nothing changed there; the deployed Cohort 0 server runs B only after a redeploy of this tree. S693 was
    caught on a stable tree (the earlier "missed" came from an older run's output). D184: the two row fragments
    S655 and S679 are split into adjacent literals, two comment lines of `wordsgen.py` are shorter, and A1716's test name is
    shortened.

13. **D190 (the owner): the whole-night run, five 502s.** Setup B, redeployed: mirrors of the two nights of several
    recordings (`two-dreams-en`, `named-three-dreams-sv`) answered 502 at 2 to 5 seconds; the readings of the three
    nights with a chain (`one-dream-sv`, `long-dream-en`, `one-telling-three-dreams-en`: one, two and two images
    in it, K asked) at 22 to 29 seconds; the night with no marker read. The server's log held only `mirrorFailed`
    and `readingFailed` (a call's own failure is `modelFailed`, with its code), so no log of the build could say
    whether the model failed, K's answer or N's was refused, or the build threw. Built: `failureCode` (the model's
    code, or 10000 and the place of the build's fixed word in `BUILD_FAILURES`, 9999 for any other; no message is
    read) on the five failed events, and `answerRefused` (the step's place, then 0 no object, 1 shape or rules
    refused, 2 verdict unreadable, 3 a check's no). Rows S696 to S711. A test name of twelve words is shortened
    (D184). The Mac cannot read the Cohort 0 log (R13): the owner brings its `modelFailed`, `answerRefused`,
    `markersPlaced`, `readingPlan`, `mirrorFailed` and `readingFailed` lines for the run.

14. **D191 (the owner): the second whole-night run, six failures, the log's cause lines.** (a) Both mirrors failed with
    `mirrorFailed 10000` and no `modelFailed`: step A answered, and the build threw `mirror-unreadable`; the table's row
    for A says "invalid JSON: no split, nothing shown", so the build was wrong to fail the night. It now hands the dreams
    back as sent with no split and logs why as numbers (`answerRefused`: 0 no object, with the text's length and its
    first and last character's code; 1 other keys; 2 dreams unreadable); a failed call still fails the mirror. (b) Five
    readings failed after `readingPlan`, with no `modelFailed` and no `answerRefused`: K was asked and answered (its
    answer was read), every plan shows no purchase standing (the fourth number is 0 on all six), so the ranking held
    only the tradition the asking offers; its N then failed, in the code D190 did not log (the build's own check of N's
    block, N-check's verdict). New numbers: `purchaseRead` (K's lenses, entries, claimed, standing, with a need),
    `readingTried` (tradition, attempt, outcome: 0 passed, 1 and up the check refused by place, 20 N-check no, 21 its
    verdict unreadable, 22 no answer) and `readingEnd` (readings, declines, failed, places left open). (c) Night 2's
    reading answered nothing at all (status 0, 71 s, no `readingFailed` in the log): the script now keeps the error's
    kind and code in the night's file. (d) `modelFailed 26 8 -3` (D-check cut at its cap) is Model Work's. Rows S712
    to S725.

15. **D192 (the owner): the third whole-night run.** The mirrors read: step A's answer was prose before the JSON
    (`answerRefused 0 0 290 84 125` and `0 0 237 84 125`: no object, 290 and 237 characters, first 'T', last '}'), so
    the night carries on with no split, as the table says. K's purchases are not dropped by the build: `purchaseRead 12 24 0 0 0`
    (and 36, 24, 36, 60) is entries, claimed 0, standing 0, so K itself says no on every pair of every night. Five readings
    failed alike: `readingTried 7 0 20`, `readingEnd 0 0 0 1`: the one tradition ranked (the asking's) wrote a
    decline, N-check said no, a decline is not retried, the queue held nothing else, and with nothing shown the route
    answers 502. The sixth night's decline passed (`readingTried 7 0 0`, `readingEnd 0 1 0 0`) and its reflection failed
    (502, cause not in the lines kept). Built: `readingBroken` (the rules N-check named, by their place in N's rules, and
    whether a reading or a decline) and, for the reflection, the rule that refused U's answer (`answerRefused`, kind 1,
    its second number 1 to 8) or U-check's verdict (2 unreadable, 3 no). Rows S726 to S740.

17. **D193 withdrawn (head's message 54, 2026-12-03).** The floor of three by seeded fill was built, tested and not
    committed; the head's message 54 supersedes it ("do NOT build it") and it is dropped. Its patch is kept outside the
    repository (`.scratch/for-build-chat/floor-D193-dropped.patch`). The 16 rows whose target text earlier tasks changed
    (S155, S266, S267, S381, S389, S429, S430, S540, S553, S556, S576, S594, S611, S616, S664, S706) are repointed with
    the amendment's rows below, not before.

## Part 9 · Fourth amendment: head's message 54, the readings chosen by fit (2026-12-03)

Test-first, targeted rows (D126), an Opus review of the selection and the parallel replacements (D91), every long job
tracked (D185). No instruction file is changed (R7); the intake copies the head's.

1. **Intake (done in the build, the owner runs it).** `instructions_import.py` takes `schemas.json` beside the settings
   table, a JSON object copied as it is and fingerprinted (refusal code `bad-schemas`; it may not be the settings
   table's name). Tests and rows in `tool/checks/tests/`. After the intake: read the new K, K-check, N, N-check,
   `schemas.json` and `steps.json`, and the tests that name the old ones move with them.
2. **Schemas.** The loader reads `schemas.json`; each step that names one sends it as its structured output. A script
   sends each schema once in a test call (the owner runs it on his define file; an unsupported feature answers 400, and
   the build adapts, never the schema: changing one breaks that step's cache).
3. **Selection (item 2 of the message; K's `rule_after` governs).** Three readings every night and three the cap; the
   depth score sets only the length (second paragraph at 4 and 5). K ranks by degree (strong, some, little, none); ties
   within a degree by the night's seed, never K's order; the degrees and the order go to the night's record (numbers in
   the log, never shown, never counted across nights). The shown order is the seed's. A need never drops a tradition:
   it goes to N as what the reading may not assume. K-check runs over every entry above "none". A weaker fit (little,
   none, any replacement) is one image and one paragraph, and the second paragraph only to a reading in the full shape.
   The grounding check stays W17 in D.
4. **Replacements, never by output.** The three first in the order are composed in parallel; for each, two spares
   follow speculatively, three at a time, down the whole ranked order ("none" included, standing on the chain's chosen
   image). Which three show is decided by the ranked order alone: a place goes to a replacement only when the one above
   declines, or fails its checks after its one recomposition; a decline shows only when the order is exhausted;
   unneeded readings are dropped unshown, never kept or compared. The exact test: T2 declines, T4 and T5 come back
   first, shown are T1, T3, T4, never T5.
5. **Record per night, as numbers:** the replacements tried, their cost, and the time from the bridge answer to the
   first reading (a new `readingTimed`/`readingEnd` pair; R3).
6. **Depth score.** An asking of "nothing" adds 0: "none" is no answer, or an answer matching TECH·6's "nothing" list as
   a whole answer (ignoring case and final punctuation); the same test for the score and the Waking-Material Pass.
7. **The arc.** A generated table (the checked copy, G1's kind) holds one yes or no per lens, derived from each lens
   file's §10 at import; §10's text never enters `server/instructions/lenses/` (G10 unchanged). Question 1 below.
8. **Lists, pending.** The head's additions to TECH·5 to TECH·9 are the owner's to write into a pending file with its
   fingerprint, as the pending lines are (R1: I write no word on any check list). Question 2 below.
9. **Known-bad fixtures on the real model.** A live script runs every check's known-bad fixtures on the model its
   place names in the three-model plan; a Haiku check that misses one is moved to Sonnet by the settings table (the
   head's, not mine). The owner runs it.
10. **The watch.** The count of how often each tradition reads, over all dreamers, from the `readingGiven` lines by a
    log query the owner runs; never per dreamer, never optimised (R3, R4).
11. **Order of work:** (a) intake; (b) schemas and the loader; (c) selection, replacements and the exact test, with
    rows; (d) depth score; (e) arc table; (f) record; (g) the scripts of 2, 9 and 10; (h) rows repointed, the full
    guard tests, the Opus review, the commit; (i) the redeploy and the whole-night run, three readings a night.

### Part 9's notes: what was built, and the departures (2026-12-04)

- **Built:** `schemas.json` read at the loader and sent as `output_config.format` on every call whose table entry names
  one (`server/src/schemas.ts`, the table's `schema` and `speculation` fields, `handler.ts`'s `withSchema`);
  `server/src/selection.ts` (K's ranking checked whole, the order by degree with ties by the night's seed, the walk
  in waves of six then three) and the rewrite of `reading-live.ts` on it (K, K-check, one N per place, N-check, O, the
  arc by the best-ranked shown tradition whose §10 flag is yes); the depth score's "nothing" list; the night's record
  (`rankingRead`, `readingOrder`, `readingReplaced`, `readingTimed`, `readingEnd`, `readingPlan`, numbers only).
- **The arc flag** (message 57): `modelgen.py` reads each lens file's §10; yes only where the first bold sentence
  begins "Yes"; the six other openings the files hold are no; an unknown opening refuses (`lens-night-unknown`).
- **Pending list words** (D192): `app/assets/words/pending-lists.csv` (list, group, word, language), the owner's, with
  `pending-lists-fingerprint.txt`; `modelgen.py` carries them into `inserts.json` as `pending`; the server uses them
  only under `PENDING_LISTS` (`instructions.ts`), on for Cohort 0. A pending word the filed list holds refuses, so
  filing retires it: the four TECH·5 additions of message 54 are already filed, so the paste omits them. TECH·7 and
  TECH·9 are not given in the message (question 4).
- **Rows:** the 16 stale rows the owner named, and every row the rewrite left stale, repointed or replaced; 58 new
  rows (S741 to S799, S779 dropped as an equivalent mutant: the arc's speaker comes from the readings shown, so the
  guard `readingsShown.length > 0` is redundant); 14 older rows that named tests no longer there now name the tests
  that cover them. Twelve survivors drove new test assertions: the duplicate label, a strong fit beyond the three,
  a decline N-check refuses, O beside one reading, the one-dream arc, the arc's speaker with non-night traditions
  ranked first, no places composed with no inventory, a weaker fit's two paragraphs in two dreams, curly quotation
  marks, N-check's why-line, K's section 5 alone, the drawn tradition declining.
- **D193 (the job that hung):** S749 (the walk's stop at three readings, removed) made a staged test wait forever and
  the owner stopped the job at 1h 38m. `tool/server_mutations.py` now has a limit for every row (three times the
  unbroken test time, never under 60 s; a row over it is a "timeout", counted apart and its process group killed),
  a limit for the whole job (twice its expected time; it stops itself and names its rows), `--rows` and `--jobs`;
  `tool/app_mutations.py` and the guards' `tool/checks/tests/mutations.py` have the same two limits; each has a test
  with a stand-in that hangs. The staged tests in `selection.test.ts` have their own `timeout`. Every runner mutates
  copies in `$TMPDIR`, except `app_mutations.py --serial`, which mutates `app/` and restores it (unchanged, flagged).
- **D184 (G4):** 47 literals shortened in the commit: 42 test names (and the rows that name them), the opening of
  the steps-table test's extra sentence (split by concatenation), and the "STOPPED on ..." report lines of the three
  runners (split into adjacent literals).

*No matter where you are on your journey, the steps you take are equally important.*

### Part 9, after the Opus review (2026-12-15)

- A place beyond the three offered whose own error is not the model's (a key, a missing file) is a failed place, not the
  night's; an error in one of the three ends the night as before (rows S800, S801). `readingTimed` is logged just before
  the return, so O and the arc are inside it (row S802). Rows S747 and S802 were repointed so the named tests run.
- The 61 new rows ran under their own limits: 61 caught after the two repoints, none timed out.
- `scripts/schemas-call.ts` and `node scripts/run.ts schemas --live --via anthropic --out <folder> [--setup A|B]`: each
  schema in `schemas.json` sent once on the first Cohort 0 step that names it, to the model that step's setting names, with a
  placeholder prompt (R7). A 400 is "refused", a reply (even cut) "accepted", anything else "unknown"; `schemas-report.json`
  holds names and codes only. New log event `schemaCalled` (numbers).
- Open for the head, questions 14 to 16 in the scratch questions file: an empty reading set (server builds it, the app
  refuses it as a failure), the worst-case time against the 300 s Lambda limit, an image word repeated across dreams.

### Part 9, D194: an empty reading set is a valid night (2026-12-15)

Head's message 42 item 3, confirmed by the owner. App side only; the server already built it.
- `app/lib/readings/readings.dart`: an answer of `readings: []` is accepted (band and calls as before); an arc with
  no reading beside it is still refused.
- `app/lib/journal/night.dart`: a night holds `readings: []` (read, no reading); the file's decode accepts the empty
  list. **This touches the night file** (a loosening: every file written before still decodes as it did; the file
  version number is unchanged, and a build older than this one would refuse a night holding `[]`). It ships with the
  branch's storage change under `docs/workflow.md`, "On-phone storage changes"; the owner rehearses it there.
- `app/lib/journal/pages/night_page.dart`: with no reading the readings' place shows nothing (no MP·20 line, no label,
  no decline), the opening's questions stay, the readings' jump button is hidden, the close comes as for any read night.
- Tests: the answer parser, the night's round trip, the page with no readings, and the whole flow through Interpret
  Now. Rows A1717 to A1720 are new; A842, A852, A853, A872, A873 and A1691 are repointed; all 17 rows on these lines
  are caught.

### Part 9, D195: three readings, no declines, no switch (2026-12-15)

Head's messages 58 and 59; K's `rule_after` in the second filing governs (instructions imported at 95d20d3).
- `server/src/selection.ts`: `CAP = 3`, `CEILING = 6`. `walk` composes the top three at once and nothing else; a place
  lost (its one recomposition failed too) is replaced by the next of the order, composed only then; at most six places
  (twelve N calls); what shows is the first three of the order that passed, never by which came back first. A walk that
  has failed launches nothing more (Opus review). K names each image as `{word, dream}`; `parseRanking` matches both.
  The THREE_ONLY switch and the waves, the declines and the "decline as last resort" are gone.
- `server/src/reading-live.ts`: N has no `kind`; `checkBlock` takes the block as `{paragraphs, why}` and holds the
  marker rule (a marker the image carries, null only where it carries none). A night where none passed shows no reading,
  no arc, no second paragraph; the close comes as on a night with no image. The log per night: `readingTried` (place,
  attempt, 0 passed / 1 the build's own check / 2 N-check / 3 an error beyond the three, place in the order, never the
  rule), `readingReplaced`, `readingEnd [shown, composed, replacements, ceiling 0|1, N calls]`, `readingTimed`.
  `readingBroken` is removed. `readingObserver` (null in a deployed server) hands the Dev diagnosis each rejection.
- `server/src/steps-table.ts`: N's floor is read in the second filing's wording ("the phrase floor (…)") as well.
- `server/src/reflection-live.ts` (**the close, 502 on all six nights**): `schemas.json` makes every U answer hold all five
  keys (`nothing_connected`, `reflection`, `quotes`, `thanked`, `asked_what_app_is`); the build refused anything but four
  keys (and the none case with exactly three), so every real answer was refused (`answerRefused 23 1 2`, then
  `reflectionFailed 10003`). It now takes the five-key shape: `nothing_connected` true with a null reflection and empty
  quotes is none; anything half-way is refused. It was not the token cap.
- `app/lib/journal/pages/night_page.dart`: a decline a stored night holds is never shown, and the readings' jump button
  shows only while at least one reading shows.
- `server/scripts/diagnose.ts` and `run.ts diagnose` (the owner runs it, Dev only, invented nights): each night through
  the real server code in this process, counting the rejections by check (exact, with the code; N-check, by the clause
  of N-check's list it named) in `diagnosis.json`; `--checks A` puts the check steps on setup A's models.
- Rows: S810 to S829 are new (the walk, the record, the marker, the five-key reply, the floor, the diagnosis helpers);
  25 rows on the old waves, declines and switch are removed; A1721 and A1722 are new. All are caught.
- Questions raised (orchestration-questions-3, 17 to 22): N-check's named rules never match N's text; the second
  paragraph's draw (among the three offered, before composition) against "among shown readings"; one malformed K entry
  sinks the ranking where rule (1) says treat it as none; Q and X (press, series question) are not built; the Readings
  time is from the request, not the bridge answer; "why.span inside the named image's words" is not checked beyond the
  existing spans.

### Part 9, after the six-night run of 88b9302 (2026-12-15)

- **The close's 400** (one night, none shown): the server's `readingsOf` refused `readings: []`, though a read night
  with no reading is a night (D194). It takes none to three now. The app asked nothing at all for such a night
  (`sent.isEmpty`); it asks as any other (A1254 repointed), with the declines left out.
- **The close's two 502s** (`answerRefused 23 1 4`): rule 4 held three causes (more than 120 words, no full stop, a
  question mark) and the log could not tell them. They are 4, 9 and 10 now, each with the words counted and the last
  character's code, numbers only. The cause is not known until the next run; the table's own fallback (the closed-set
  stand-in) waits for the register's phrases (question 20 of orchestration-questions-2), so no fallback is built.
- **diagnose.ts failed on every night** (`mirrorFailed 9999`): `wire` read the instruction files from `src/instructions/`
  where the deployed bundle keeps them; the runner now gives it the repository's folder. A test runs the runner with a
  fake Anthropic. The runner saves each route's log lines (codes and numbers) beside the counts.
- Rows S830 to S834 are new, A1254 repointed; all caught.

### Part 9, D196 and the fda94f4 run (2026-12-15)

- **The run of fda94f4** (setup B, six nights): four of six closes failed. Three were rule 9 (the paragraph's last
  character was code 34, a quotation mark; 54, 61 and 65 words), one was U-check saying no. Nights show one to three
  readings (one night three); N ran 8 to 12 times a night, the ceiling reached on five of six.
- **D196 (a)**: the app asks for the reflection on a night with no reading (built in fda94f4).
- **D196 (b)**: `reflectLive` composes U twice, each try with its check: a paragraph refused by a rule or by U-check is
  composed again once from the same words; failing again, the reflection is `null` and `reflectionLeftOut 2` is
  logged. A model failing both tries is the same. A fault of the build still throws (502). The app shows W22 for a
  `null` reflection and counts it as given (question 25 of orchestration-questions-3). Rows S835 to S841.
- **Rule 9's log** carries the codes of the last two characters (the stop inside the mark is told from none): numbers.
- **diagnose.ts** ran and wrote its files; it printed nothing because every server line, `scriptEnd` and `routeFailed`
  among them, went into the night's files. It says a failed route, a failed model and the end of the run on the screen
  now (S842, S844); a route is saved after its own lines (S843), so `close-log.json` holds the close's lines.

### Part 9, D197 (2026-12-15)

- **N-check on Opus** (owner, head's message 58 item 3): `server/src/provisional.ts` gives the table's `N-check` its setup
  A's model and effort in setup B, applied where the table is loaded (`handler.ts`, the night script and the
  diagnosis, so all three agree); `PROVISIONAL` lists the entries, `tableOverride <place>` is logged when an entry
  changes. steps.json is Model Work's copy and is not edited; the override is dropped when its table says the same.
- **Q26**: `endsOnFullStop` (reflection-live.ts): the last full stop may be followed only by closing quotation marks
  (`" ' ’ ” » ›`) or brackets (`) ] }`). The only rule in the server or the app that reads a last character.
- **Q25**: `/reflection` answers `{reflection, left_out, usage}`; `left_out` is true only when U failed twice (D196).
  The app takes the three keys whole (a missing or non-boolean `left_out`, or a paragraph with it true, is -1); a left
  out reflection is not kept, shows nothing (no W22) and spends none of the three; the next hand-over carries the
  writes as after a failure. No app log line (the server logs `reflectionLeftOut`).
- Rows S845 to S857, A1723 to A1727.

### Part 9, D198 and the run of 4ed9b0a (2026-12-15)

- **The run** (setup B, `.scratch/live5`): five of six nights stopped at once on the Mac's own connection
  (`UND_ERR_CONNECT_TIMEOUT` after 10 s, status 0, on the mirror or an opening turn); the server logged nothing for
  them. One night ran whole: three readings, four composed, one replacement, no ceiling, six N calls (Opus), the
  close given with a paragraph (`left_out` false).
- **D198**: `U-check` joins `N-check` in `PROVISIONAL` (setup A's Opus in setup B), logged as `tableOverride`; the
  night script, the diagnosis and the handler agree. Why: on the run of fda94f4 Haiku's U-check refused one close the
  build's own rules had passed; Opus passed all four that reached it on the diagnosis run. The last run's one close
  passed on Haiku, so the evidence is thin; the owner's standing instruction was to move it. Remove the id from
  `PROVISIONAL` to undo. Row S858.

### Part 9, D199 and the run of 53e6264 (2026-12-15)

- **The run** (setup B, `.scratch/live6`): six of six nights ran whole, every close with a paragraph, none left out.
  Three nights showed three readings, three showed two (the ceiling of six reached); N ran 6 to 11 times a night.
- **Connection retry** (`scripts/night.ts`, `makeSend`): a request that failed with a connect timeout or a socket
  reset (`UND_ERR_CONNECT_TIMEOUT`, `UND_ERR_SOCKET`, `ECONNRESET`, `ECONNREFUSED`, `EPIPE`, `ENOTFOUND`,
  `EAI_AGAIN`, `ENETUNREACH`, `EHOSTUNREACH`) is sent once more after 5 s and `connectionRetry <route>` is logged. A
  server answer, a wait running out (`TimeoutError`) and an unknown error are never retried. Rows S859 to S864.
- **Export for Model Work** (head's message 60 item 2; `scripts/export-model-work.ts`, `run.ts export`): the
  deployed server's responses and logs hold no refused reading and no N-check answer (by design, R3), so a night
  run's folder cannot give the export. The diagnosis (invented nights, in this process) now writes `refusals.json`
  beside `diagnosis.json`: each N-check refusal with its place and attempt, its K entry, the reading refused, the
  rules N-check cited (its own words) and each one's place and words in N-check's list. N-check's answer has no
  separate reason (`pass`, `broken` only), so the cited rules are the reasons. The export reads only those files and
  the fixtures, refuses a folder that is not a fixture night (`not-invented`), an account whose digest is not the
  fixture's, a file not whole (`no-refusals`) and a check that was not Opus (`not-opus`). Rows S865 to S874. The
  runner's glue that writes `refusals.json` is not under a test of its own (a whole night needs the model).
- **Q17** (stable clause ids, the recomposition told ids and clause text): waits for Model Work's next zip.

### Part 9, D199 (the founder's look) (2026-12-15)

- **(a)** A reading shows its paragraphs alone under the tradition's name: `readingText(r)` is `r.text`; W12 and the
  why-line are not on the screen, and `whyHead` is gone. The why-line stays in the night's record (a test reads it
  back from the journal). Rows A1728, A1729; five stale rows of the old plain look removed.
- **(b)** Already built and tested: the opening's turns, the close's invitations and the space's writes each stay as the
  dreamer's bubble after a send, the field emptied; reopening shows them. A new test holds a reopened read night's whole
  exchange in order (the opening, the readings, the invitations, the writes and a reflection). The night's file holds
  all of it (opening turns with answers; close asked, writes, reflections with their times): no storage change.
  Question 28 of orchestration-questions-3 asks what the look showed; one difference found, an unread night with a
  begun opening shows none of its turns on its page.

### Part 9, the diagnosis crash (head's message 62) (2026-12-16)

- **Cause.** `scripts/run.ts` started `main` with a top-level `await` near the top of the file, before `const SAID`
  (below it) was set: the first log line of the first night read `SAID` too early (`ReferenceError`), before any
  folder was made. The tests call `main` directly, after the file is read, so none saw it.
- **Fix.** The entry call is the last statement of the file. `trial/run.ts` already had it last.
- **Tests (diagnose.test.ts, written first and seen to fail).** (1) The script run as a program, network cut, says
  why it stops (`routeFailed`, `scriptEnd`), no `ReferenceError`: it reproduced the crash before the fix. (2) One
  invented night end to end through the runner against a fake model answering every schema with its smallest answer:
  `diagnosis.json`, `close-log.json` and `refusals.json` are written, a refusal heard by the glue's observer is counted
  and kept, and `export` reads the folder. Rows S875 to S877.
- **Why-line (message 61 a).** Not rendered (c2d3d89); still in N's output and the night's record. The hidden grounding
  field comes with Model Work's zip. Answer bubbles (b): built and held by a test in c2d3d89, no storage change.


### Part 9, head's message 63 and D200 (2026-12-16)

- **Intake** (b0f08a3, b31e080): `check-rule-ids.json` (a JSON object, copied as it is and fingerprinted, no other
  `.json`), `_recompose.md`, `U-unread-check.md`.
- **Exact checks** (`server/src/exact.ts`, shared by N, P and U; `server/test/exact.test.ts`). The image's word, as K
  gives it, stands in the paragraph of the grounding's dream (whole word or phrase, any case; a possessive passes, a
  plural does not). No first-person word outside quotation marks: the table's floor (case-sensitive words and any-case
  words, read from the sentence in `exact_check`); a floor word that is a word of one of the night's inventory words is
  exempt. The words set in quotation marks are the night's, verbatim. The phrase floor is read from the sentence of
  N.md and P.md. Quotation marks: straight, English curly, Swedish, guillemets. P: grounding spans verbatim from at
  least two dreams, images named from two different dreams, and the same floors.
- **Hidden grounding.** N's `grounding {dream, marker, span}` and P's `grounding {spans}` are verified against the
  account and never shown or required in the text; `LiveReading.why` is always null. The old why-line shape is refused
  (`not_the_output`).
- **Rule ids and the recomposition.** A second try is the first's words and, last, `_recompose.md` with one
  `<id>: <clause>` line for each rule N-check, P-check or a U check named, or the code of the build's own check it
  failed; never the check's reason, never a word of the night. No rule named: the same words again.
- **Provisional overrides.** `PROVISIONAL = N-check, U-check, P-check` (Opus in setup B, logged as `tableOverride`).
- **The reflection.** U-unread is checked by U-unread-check (its group of ids); a reflection with nothing to respond
  to or left out shows nothing and spends none of the three (app: `close.dart`); the stand-in and W22 are no longer
  made. D200: `night_page.dart` shows an unread night's turns so far.
- **Diagnosis and export (item 7).** The diagnosis counts by id (N-check, P-check) and by the build's code (N, P);
  `diagnosis.json` and `refusals.json` are written at a night's reading or, when it stopped before one, at its last
  save, with the errors on the way to the model counted by kind (`connectionErrors`); the diagnosis sends through a
  retry of one connection error. The export skips a night with no `refusals.json`, lists it as `skipped` and still
  writes the file. The cause of the five instant 502s is not proven (question 36).
- **Mutation rows.** Server rows repointed, retired and added in `tool/server_rows_63.py` (taken into `ROWS` by
  `server_mutations.py`; S878 to S909 new); app rows A1338, A1349 and A1725 repointed, A1730 to A1733 new. Four app
  rows that were already stale before this branch (A1253, A1304, A1314, A1717) are left for the full run.
- **G4 (D184).** Test names shortened in this task's commit (twenty-five); one table-sentence literal split in pieces.
- **Questions** 29 to 36 of orchestration-questions-3.

### Part 9, head's messages 63 (resent) and 64, and D201 (2026-12-16)

Model Work's newest zip (34659b70, replacing 290acec8) came in at 65bbf4e.

- **Concepts** (`exact.ts`: `afterYour`, `firstSentence`, `phraseOutside`; `reading-live.ts`: `conceptsOf`,
  `sectionsThreeFour`). N, P and U-read list the concepts they use in a hidden `concepts` field (N and P:
  `{tradition, name}`; U-read adds `dreamer_span`), checked by rule and never shown (`LiveReading.why` stays null; the
  paragraph and the reflection carry no list). N: each name in the reading's text, none directly after "your" outside
  quotation marks, each of the reading's own tradition, at most one for a weaker fit. P: the same for the arc's
  tradition. U-read: the same, each tradition one shown tonight (a reading, the arc or the series question), each
  span verbatim in what the dreamer wrote after the readings, no concept in the first sentence, at most one where the
  start write holds fewer than forty words. New failure codes are appended to `N_FAILURES`, `P_FAILURES` and
  `U_FAILURES` (numbers 13 to 18 for U). A field of the wrong shape is `not_the_output`, or number 2 for U.
- **Layouts.** N-check is given the reading's concepts and, as its fixed block, its tradition's sections 3 and 4;
  P-check the arc's, the same; U-read each tradition shown tonight with its sections 3 and 4 (a `traditions` key); U-check
  the sections of the traditions its concepts name (a fixed block each) and a tail of the response, its quotations and
  their sources, the concepts with their spans, what the dreamer wrote and the night; U-unread-check the response, its
  quotations, what was written and the dream.
- **Checks on Opus.** The zip files Opus in setup B for N-check, P-check and U-check. `PROVISIONAL` is now
  `U-unread-check` alone, a build override until the next zip (head's 64.2, D201 question 34).
- **The reflection.** The ceilings of 120 words and five quotations are gone; the paragraph still ends on a full stop
  and quotes only what the night holds. U-unread names no tradition and no concept: its answer has no `concepts` key
  and a floor outside quotation marks refuses "concept(s)", "tradition(s)" and any admitted label (a word in tonight's
  dreams exempt; number 19). A reflection left out after its second try, or with nothing to respond to, shows nothing
  and spends none of the three (as before in `close.dart`).
- **D201 (owner).** Q29: a stored reflection with no text shows nothing (`close_view.dart`; no W22 is made anywhere).
  Q30: the paragraph for the image's own dream names the image (`checkBlock`). Q31: both reflection requests carry a
  required `inventory` list (the images' words of the opening's state, empty where it kept none; 200 entries of 200
  characters at most); the server uses it for the first-person floor's exemption and the prompt's tail never holds it.
  Q34: U-unread-check on Opus.
- **After the Opus review.** A span counts in any of the request's writes, whitespace runs alike (`from` only marks this
  hand-over's first); a tradition matches its label as the table files it (`sameLabel`: composition, dashes,
  apostrophe-like marks, case), and the stored concept carries the filed label; a lens index no label stands for names
  no tradition (no 502); the first sentence skips abbreviations and stops inside quotation marks and ends at an
  ellipsis. Questions 37 to 44 of orchestration-questions-3 hold what is left for the owner.
- **Mutation rows.** `tool/server_rows_64.py` (S553 and S833 retired; S727, S728, S823, S845, S858, S882, S891
  repointed; S917 to S962 new), chained after `server_rows_63.py`; app rows A1338 repointed, A1734 to A1738 new. Test
  names shortened for G4 in this task's commit.

### Part 9, the second look's 400 on every step (2026-12-16)

The deployed build (1a112cd) logged `modelFailed 0 7 400` and `modelFailed 9 7 400`, and the schema test sent 32 requests
and had 32 answered 400, for every model and every schema. Nothing in what the build sends explains it offline: the
request is unchanged since the table-effort build (D182), every schema holds only what structured outputs accept, and
the same placeholder request fails whatever the step, so the likely cause lies with the account, not the shape (a credit
balance, the workspace's spend limit or the key), which the API reports as a 400. Not proven.
- A refused request now says why, as one number: the error's type times ten plus the topic its message names, read from
  a fixed list in `anthropic.ts` (`whyRefused`) and never kept as words (R3). It goes with the code in `modelFailed`
  and `schemaCalled` lines (`... 400 11` is a credit balance).
- `server/test/request-shape.test.ts` builds each step's real request from the filed table and schemas, in both setups,
  and checks the shape (model, effort, cap, closed objects, no unsupported keyword, the format, the size).
- Rows S971 to S975.


## Part 10, head's message 66: the model side of the screens (2026-12-17)

The server side of messages 65, 65a and 66, built beside the app's screens (the app's part is in its own plan). The
departures and the questions for the head are in `.scratch/for-build-chat/orchestration-questions-4.md` (45 to 62); the
owner's redeploy and six-night run are in `.scratch/for-build-chat/orchestration-redeploy-live9.md`. Nothing in `app/` or
`server/instructions/` was changed (R7); nothing was committed.

- **The opening's rounds.** `turns.ts` knows two kinds, `round` (three numbered questions, each with E's kind, an
  acknowledgement or null, one answer) and `bridge`; at most three rounds, one bridge, none after it, no bridge after a
  round that asked a bridge-kind question. `rounds-live.ts` composes a round: E (round one always; rounds two and three
  only when E says the reply brought something new, a span answered beyond the program's "I don't know" list, and E
  returned a round), its answer read by the exact rules (previous whole, spans and new images in the reply, three
  numbered questions, kinds, at most two sentences, one `?` ending it, thirty words, the anchor letter for letter in its
  source, naming by kind, "or something else" for a feeling, the returning word and a date, one danger room, none asked
  before, the lists and first-person floors with the inventory exempt), then E-check (Opus in B), composed again once
  with ids and clauses; failing twice means no round. A reply that is only a "nothing" word asks E nothing. `opening-live.ts`
  runs C, the rounds, G, the chain and the bridge (only if no round asked one); Swedish nights ask no round. F, the stance
  and asking turns, `no_yield` and the stood-out turn are gone with their rows.
- **The phone's returning match.** `returning.ts`: `returning` on `/opening` and `/questions` only, at most 10 items of
  `{word, dates}`, a word of at most 80 characters on one line, one to three distinct ISO dates; anything else is 400.
  `steps-table.ts` loads steps.json's `payload_never` strictly; `test/payload-never.test.ts` enforces it (a key per route,
  the match's shape, no kept line in a prompt).
- **The reflective questions.** `POST /questions` (`questions-live.ts`, `door.ts`, `handler.ts`): request `{lang, dreams,
  readings, series?, writes, reflection, turns?, inventory?, returning?}`, read nights only (400 with no non-decline
  reading); V, the exact rules (three numbered questions, `draws_on`, a reading label shown tonight and named, the
  phone's returning match with its word and a date, at most two sentences, one `?`, thirty words, no TECH·3 word or
  banned word outside quotation marks, the first-person floor), V-check (Opus in B), composed again once; failing twice
  answers 200 `{questions: null}`, never an error (`questionsLeftOut 2`). The testers' server answers three
  `[STAND-IN · question n]` lines. `/reflection` takes one more optional key, `questions` (three strings, read nights
  only), which U-read is given as `reflective_questions`; the server caps and counts nothing.
- **Setup B.** E-check, V-check, U-check and N-check are Opus in the table; `provisional.ts` still lists only
  U-unread-check. `LETTER_STEPS` gained V and V-check at the end (no logged place moved); the log gained
  `questionsGiven`, `questionsRefused`, `questionsFailed`, `questionsLeftOut`.
- **The script.** `scripts/night.ts` answers each round from `scripted.answers.rounds`, then the bridge, the readings,
  the first reflection, `/questions` and, where three came, the response to the one answer (`from` the second write,
  `given` the reflections shown). The fixtures' `scripted` changed shape (invented). `ROUTES` gained `questions`
  (place 4); the diagnosis's own retry place is now 5.
- **Checks.** `npm run check` clean; `npm test` 922 of 922. Rows: `tool/server_rows_66.py`, chained after
  `server_rows_64.py` (RETIRED 38: the old turn kinds, F, the stood-out and stance paths; REPOINTED 8: S337, S378, S426,
  S574, S647, S652, S654, S663; NEW S976 to S1112 less S1050, 133 rows), 141 rows run, all caught after seven were
  corrected (six mutations that did not compile or named a renamed test, one equivalent row dropped). Test names
  shortened for G4 (D184) in this task; G4 checked over the untracked files with `--walk`.
- **Not done.** No handler-level live test of `/questions` (parts covered by the door, `questions-live` and live-fills
  tests); `.scratch/live9` is not run (the owner's); the full mutation run (D126) is for the merge.

### Part 10, the app's side of the rounds and the close (head's messages 65, 65a, 66, 67)

Built in the app (`app/`), test-first, targeted rows A1739 to A1777 and the repaired rows of earlier tasks.

- **The opening.** `Turn` gains a `round` kind: one to three questions with their kinds (E's ten) and an optional plain
  acknowledgement, answered once. Up to three rounds; a fourth from the server is dropped. `RoundTurn` shows the
  acknowledgement as a plain app line, then `NumberedQuestions` (1., 2., 3.), on the interpretation page and on the
  night's page. The reply is one bubble. Interpret Now is as it was, at every point.
- **The close.** `Close.questions` (exactly three, once met) and `Close.responses` (at most one per write, only with the
  questions). `CloseSession` asks `/questions` after the first reflection, or after the invitations where none shows
  (message 67). Every write after them gets a response: no cap, none of the three reflections, whatever the app's part.
  W21 keeps parts 1 and 3; W21's second state and W23 are not shown.
- **A reading's dream.** `Reading.dream` (from 0) is kept; on a night of several dreams `dreamLabel` shows the pending
  line MP·110 ("Dream" / "Dröm", D207), a space and the number, under the tradition's name; the arc and a one-dream
  night show none.
- **Data (item 4).** What the phone's match needs: tonight's inventory words (the opening state's `images[].word`, kept
  from the first `/opening` answer) and the other nights' dreams and dates (the journal's own files). `returningFor`
  makes the match when a request is built: each inventory word as a whole word, any case, in an earlier night's
  dreams, with that night's spelling (the latest) and at most three dates (`YYYY-MM-DD`, latest first); at most ten
  words. Only `[{word, dates}]` leaves the phone, on `/opening` (from round 2), `/questions` and nowhere else. It is
  **not a storage change**: nothing is stored, the match is live, and deleting a night removes it from every later match
  (R11). Recurrence was off in this branch (D182) and this does not turn it on: no count, no flag, no list is kept.
- **The wire.** `/opening` turns carry rounds as `{kind:'round', questions:[{n,kind,question}], acknowledgement,
  answer}`; the answer is `next: {kind:'round', line:null, image:null, questions:[{kind,question}], acknowledgement}`.
  `/questions` takes `lang, dreams, readings, series?, turns, writes, reflection, returning?, inventory?` and answers
  `{questions: 3 | null, usage}`. `/reflection` takes the three `questions` once asked, and `given` 0..2.
- **Storage.** Format version 6, this branch's one storage change (main is at 5); every new key is optional in 6.
- **D205.** No request carries Life Context's kept lines (`requestOf` and `openingRequest` take no `kept`; `Reader`
  has no hook for them); `keptFor` stays, tested, uncalled.
- **D206.** `Close.questionsTries` (0 to 2), written only when above 0 and kept before the questions' request goes;
  `CloseSession.start` asks once more when it finds 1 with no questions; none from the server sets 2.
- **Questions.** `.scratch/for-build-chat/orchestration-questions-5.md`, 63 to 81.

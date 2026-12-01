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

*No matter where you are on your journey, the steps you take are equally important.*

# Plan: the readings on Anthropic's own API, Cohort 0 only (anthropic-api)

Branch `anthropic-api`, from `interpretation-flow`'s head at `1c04150`. Investigation, spec and plan in one
(docs/workflow.md steps 3, 5 and 6), under D91 and D126. Written by Claude Code (Opus) on 2026-11-28. Governs: the
founder's ruling **D179** (the readings run on Anthropic's own API for Cohort 0 only; Bedrock is refused for now: a
second adapter behind the one model interface, chosen by one server setting; SoulDreams Dev and the founder's app may
use it, the testers' build never, Bedrock only and still switched off); the one model interface and per-step counts
(head's message 34); Draft 2's settings table, setups A and B (head's messages 35, 36, 43 to 45); D164 item 3, D170
item 4, D171, D177, D178; R3, R4, R5, R7, R10, R13. Amended for the owner's **D180** (2026-11-28): (1) not a second
shared key but a separate Cohort 0 server deployment (its own stack, function URL and beta key), the only one that
holds Anthropic's key and the permission to read it; Dev and the founder's app point to it (hosts per flavour); the
testers' server never reaches Anthropic and R4's wording stays; (3) the lean (`"us"`); (2) effort levels in place of
thinking budgets and (5) step A's answer of splits alone go to the head with Model Work; (7) the founder is applying for
zero data retention; (12) real readings need the orchestration, planned as the next branch right after this one,
outlined in Part 8. Then **head's message 46** (answers 49 and 50): D179 and D180 are an exception to C3-T 2c, 2d and 2l
for Cohort 0 only, from its own deployment, the only one holding Anthropic's key; Bedrock stays Cohort 1's path, and
switching Cohort 0 back is one line; **THE GATE** (C4-T item 3) now includes Anthropic's data processing terms: no real
dream passes through the Anthropic adapter until the founder confirms they are saved (alongside Soniox's), built as a
gate, invented nights only until then (Task 10); question 5 confirmed (A returns its splits alone; the phone cuts the
kept text and builds the mirror's dreams); question 2 agreed: effort levels, not thinking budgets, on **both** adapters,
the plan's values marked provisional until Model Work's restated per-step values arrive (Tasks 2 and 3). **Head's message
47**: A's `recording` counts from 1, in the order the night's recordings are sent (as B's dream numbers do); Model Work
states it in A.md (Task 6; not provisional). **D181** (owner): question 16 yes (both servers share Soniox's and BFL's
keys); question 17 the lean (Cohort 0's feedback reader in the orchestration branch); question 13: Dev's define file is
`~/.soul-dreams/recording-dev.json`, Dev's own, whose testers' beta key the Cohort 0 server's replaces when Dev points
to it (Task 16 gives that paste).

No implementation in this session; no AWS or Anthropic action by Claude Code. Every AWS and Anthropic step is an owner
task with its exact command (Part 5). **No new package**, app or server (R10; question 10). No new guard, setting file,
Swift or storage change. No rule wording changes (D180 item 1).

Status.md's first line names `interpretation-flow` (2026-11-27); this branch starts from that branch's head, whose
last commits (D178, the second intake, `1c04150`) Status.md already records. Not a stop.

**Nothing found is a D91 stop.** Two findings changed what the existing code would do with a real model, and both are
now answered by the head (message 46): Draft 2's step A answers its splits alone, which the mirror route refused (Task
6); and Draft 2's thinking budgets cannot be sent to Claude Opus, Sonnet or Haiku 5.5 at all, so both adapters send
effort levels (Tasks 2 and 3, values provisional). Neither changes what a dreamer sees.

*No matter where you are on your journey, the steps you take are equally important.*

## Part 1 · Spec

### In plain words

Today every step of the interpretation answers with its stand-in. This branch builds the second way to reach Claude:
Anthropic's own Messages API, called only from a second deployment of our server, the Cohort 0 server
(`SoulDreamsCohort0`: its own stack, function URL, beta key, bucket and logs; D180). Only its role may read Anthropic's
key; the testers' server (`SoulDreamsServer`) has neither the key nor the permission, and its code never builds the
Anthropic caller. SoulDreams Dev points to the Cohort 0 server (the founder's app will when it calls a server; today it
calls none, D167). With the one setting (`COHORT0_MODELS`) still on `stand-in`, the Cohort 0 server answers exactly as
the testers' does. When the owner turns it on (Task 12, on his
word, after the Cohort 0 server is deployed and the first scripted run on invented nights has been looked at), the two
steps that already run one Draft 2 entry each, the mirror (A) and the correction (B), call Claude in setup A (all
Opus 5.5) for Dev; every other step keeps its stand-in until the orchestration calls the letters (part four of the
journey). The scripts (`server/scripts/run.ts`) gain Anthropic as their way to a model: the three-model plan, setup A
or B, and Draft 2's cases N21, N23 and N25 on all three models, judged afterwards by the phone's own code.

### What was read on Anthropic's own pages [READ, platform.claude.com and privacy.claude.com, 2026-11-28]

- **Models** (Models overview): Claude API ids `claude-opus-5-5`, `claude-sonnet-5-5`, `claude-haiku-5-5` (dateless ids
  are pinned snapshots). All three: 1M context, 128K max output, adaptive thinking; default effort `medium` on Opus 5.5
  and Haiku 5.5, `high` on Sonnet 5.5. Retirement not sooner than 2027-09-22 (Opus), 2027-09-28 (Sonnet), 2027-10-07
  (Haiku).
- **Messages API** (API reference, API versions): `POST https://api.anthropic.com/v1/messages`, headers `x-api-key`,
  `anthropic-version: 2026-10-21` (the latest; it removes `temperature`, `top_p`, `top_k`), `content-type`. Body:
  `model`, `max_tokens`, `messages`; `system` as a string or text blocks; `output_config.effort` (`low` to `max`);
  `thinking` (`adaptive`, `enabled` with `budget_tokens`, `disabled`, `between_tools`); `inference_geo`; `metadata.user_id`
  is optional and **never sent here** (R4). Thinking counts within `max_tokens` (Effort page). Stop reasons (Handling
  stop reasons): `end_turn`, `max_tokens`, `stop_sequence`, `tool_use`, `pause_turn`, `refusal` (HTTP 200, not an
  error), `model_context_window_exceeded`. Errors (Errors page): 400, 401, 403, 404, 413 (Messages up to 128 MB), 429,
  500, 504, 529, each with a JSON `error` and a `request_id`; long requests are better streamed.
- **Thinking on these models** (Effort page): `budget_tokens` is not accepted on any of the three. Opus 5.5 always
  thinks (`disabled` is a 400 at every effort); Sonnet 5.5 stops up-front thinking only with `between_tools` (effort
  `high` or below); Haiku 5.5 accepts `disabled` at `high` or below. Effort is a behavioural signal, not a budget.
- **inference_geo** (Data residency): `"global"` (the default; any geography) or `"us"` (US only), per request or as a
  workspace default; nothing else, **no EU**. Workspaces can restrict `allowed_inference_geos`. The answer's
  `usage.inference_geo` says where it ran. Workspace geo (where data rests) is `"us"` only, fixed at creation. US-only
  costs 1.1 times every price. Rate limits are shared across geos.
- **Retention, standard** (privacy.claude.com, "How long do you store my organization's data", updated 2026-07-01):
  API inputs and outputs are deleted on the backend **within 30 days**; flagged for a usage-policy violation, kept up to
  **2 years** (classifier scores up to 7 years); feedback (thumbs) 5 years; longer where the law requires. Retained data
  is not used for training without express permission (API and data retention page).
- **Zero data retention** (API and data retention): by arrangement with Anthropic's sales team, **per organization**,
  not self-serve; prompts and responses are not stored at rest after the response. It covers the Messages API and the
  features this branch uses: effort, thinking (adaptive included), data residency (`inference_geo`), token counting,
  and prompt caching (KV cache and hashes held in memory for the cache's lifetime only). It does not cover the Console
  or its playground, Batches (29 days), the Files API, code execution, Managed Agents, message threads, or the covered
  Fable and Mythos models (30 days required; not used here). Flagged content and legal holds are kept whatever the
  arrangement (up to 2 years).
- **Prompt caching** (Prompt caching): opt-in only (nothing is cached without `cache_control`); 5-minute default, 1 hour
  optional; ZDR-eligible; caches isolated per organization and workspace; minimum 512 tokens on these three models;
  usage fields `cache_creation_input_tokens`, `cache_read_input_tokens`.
- **Rate limits** (Rate limits): by tier; the Start tier's Opus 5.5, Sonnet 5.5 and Haiku 5.5 each 4,000 RPM, 2,000,000
  input and 400,000 output tokens a minute; cache reads do not count; ramp limits on sudden growth (429 with
  `retry-after`). Monthly spend caps: Start USD 500, Build 1,000, Scale 200,000; an owner-set spend limit returns 400
  when reached.
- **Prices** (Pricing), USD per million tokens, base input / output / cache hit / 5-minute cache write: Opus 5.5 4 / 20 /
  0.20 / 5; Sonnet 5.5 2 / 10 / 0.10 / 2.50; Haiku 5.5 (prompts up to 100,000 tokens) 0.10 / 0.50 / 0.01 / 0.125, over
  100,000 tokens 0.50 / 2.50 / 0.05 / 0.625. Thinking is billed as output (Effort: it counts within `max_tokens`).

### What this branch builds

1. **Anthropic's host** in `server/src/hosts.ts` (`ANTHROPIC_MESSAGES_URL`, `api.anthropic.com` in `HOSTS`; R10, G9);
   two new names in Parameter Store, the Cohort 0 server's own beta key `/souldreams/cohort0/beta-key` and Anthropic's
   key `/souldreams/anthropic-key`; each deployment's keys (`PARAMETERS_OF`: the testers' three as today; the Cohort 0
   server its beta key, Soniox's, BFL's and Anthropic's) and `deploymentOf(env)` (the Cohort 0 server only when its
   variable `SOULDREAMS_DEPLOYMENT` says exactly `cohort0`; anything else is the testers') (Task 1).
2. **The Anthropic adapter**, `server/src/anthropic.ts` (Task 2): one `Caller` for the three Claude models, with no
   package (the runtime's `fetch`, as `painting.ts` does for BFL). Fixed text as system blocks, the dreamer's words
   last as the one user turn; no `cache_control`, no beta header, no `metadata`, no user id, no sampling field; the
   step's thinking budget sent as effort (`effort.ts`, shared with the Bedrock adapter; provisional values, question 2);
   `max_tokens` the step's cap plus room for thinking; US-only
   inference, and an answer that does not say it ran there fails; only text blocks are read, never a thinking block;
   every failure a `ModelFailure` code, an error's body never read; a request over 90,000 bytes never sent. Its prices
   as read, times 1.1 in the US. `callModel` logs a failed call's code (`modelFailed`, numbers only).
3. **The Bedrock adapter speaks effort too** (Task 3; head's message 46): no thinking budget; `output_config.effort`
   and the thinking type in `additionalModelRequestFields`, `maxTokens` the cap plus the same room; still switched off,
   the fields' place on Converse to be confirmed on AWS's page at activation.
4. **Each live step's system prompt composed from the table** (`systemOf`, Task 4): the step's file with its role's
   preface put where the file marks it (`⟨_preface-data.md⟩`); a file with no mark, or any other mark left (a
   build-time insert not built), is refused. `liveEntry` names the one entry a step may run live (one entry, Cohort 0,
   no inserts: today A and B); `setupsFrom` fills setups A and B from `steps.json` for those steps.
5. **The second stack** (Task 5): `ServerStack` takes `deployment`; `infra/app.ts` makes `SoulDreamsServer`
   (`testers`, unchanged: the same three grants, the same one variable) and `SoulDreamsCohort0` (`cohort0`: the same
   resources, its own; its role reads its four keys, Anthropic's included; its Lambda's second variable names it).
6. **The mirror reads step A's answer** (Task 6): A answers its splits alone (`{"splits":[...]}`); the dreams are the
   kept text as sent, which the phone cuts (head's message 46). A counts recordings from 1 in the order sent (head's
   message 47); the server hands each split on as the phone's place, from 0 (A's 1 is the phone's 0), so the phone and
   its protocol are unchanged. A stand-in that hands the dreams back is read as before.
7. **The wiring and the one setting** (Task 7): the door reads its own deployment's beta key (`betaKeyParameter`).
   `COHORT0_MODELS` (`'stand-in'`, the owner's switch). Only in the Cohort 0 server and only on `'anthropic'`, the live
   steps call their models in the setup in force (`ACTIVE`, A) through Anthropic, with the composed system, Anthropic's
   key and its US prices; every other step keeps its stand-in. The testers' server never builds the Anthropic caller,
   whatever the setting. The table is read once, only when on.
8. **The scripts** (Task 8): `run.ts --via anthropic --out <folder>` (the key read from Parameter Store with the owner's
   profile, no config file); `three-models` (all three models), `setup --setup A|B` (each step on its own model), and
   `cases` (N21, N23, N25 on all three models through the app's own routes). The three-model plan now sends the system
   and tail the app's route sends (it sent the raw dreams joined by blank lines and the preface and file as two blocks).
9. **The phone judges the answers** (Task 9): `app/test/readings/live_cases_test.dart`, skipped unless
   `--dart-define=LIVE_CASES=<folder>` names the runner's folder: N21 cut into three dreams that join back to the kept
   text; N23's insert applied and its framing words nowhere; N25 no dream emptied; no account holding a word not told
   or said.
10. **Hosts per flavour, and THE GATE** (Task 10): `Hosts.cohort0Server` in `app/lib/core/hosts.dart` (empty until the
    owner's deploy; Task 16 fills it); `main_dev.dart` sends every call (recording, feedback, reading, opening,
    reflection, painting) there; `main.dart` never names it; `Gate.anthropicTermsSaved` (`app/lib/core/gate.dart`,
    false) and a test: while it is false the founder's app never names the Cohort 0 server, so only Dev, with invented
    nights only, reaches Anthropic. The founder opens the gate on his word, in a commit of its own.
11. **Mutation rows** S467 to S507 and A1656 to A1659 (Task 11).

### What it does not build

- No reading, opening, reflection, check or recurrence step runs live: their routes call group steps that run no
  table entry (`STEP_RUNS` empty) until the orchestration (part four). So the "by-eye look at real readings" cannot
  happen in this branch (question 12); the by-eye look here is the mirror's real split in Dev and the scripts' saved
  answers.
- No screen: the mirror still has no utterance field (question 59 of `interpretation-flow`), so step B is reached only
  by the scripts.
- No prompt text, example reading or check rule (R7); no caching (question 8); no streaming; no fallbacks (question 9).
- Nothing in the founder's app: it calls no server yet (D167); when its journey comes, it takes `Hosts.cohort0Server`.
- No change to `tool/read_feedback.sh`, which reads the testers' stack's bucket only (banked B5).
- The Bedrock adapter stays switched off (it now speaks effort, Task 3).

### Worked examples (invented only, R2)

From `server/scripts/draft2/model-work-opening-draft-2.fixtures.md` (the checked copy) and
`fixtures/invented-nights.json`; no case's words are written again here or in the code.

- **N21** (one recording, three dreams): the runner sends `{"lang":"en","dreams":[<N21's kept text>]}` as the user turn
  with A's composed system. A good answer is `{"splits":[{"recording":1,"starts":[<two starts>]}]}` (its one recording is 1); the route hands
  back the kept text and the splits (recording 0, the phone's place); the judge's `cutMirror` makes three boxes that join back to the kept text. A start
  found twice (N21's fifth quote) leaves the recording whole: the judge fails it (proven, Part 6).
- **N23** (an utterance at the mirror): `{"lang":"en","dreams":[<two dreams>],"utterance":<said>}` with B's system. The
  judge applies the model's ops with the phone's `applyOps`: the insert after N23's anchor lands, and the framing words
  appear nowhere.
- **N25** (emptying): whatever ops come back, no dream is left without a letter or digit and nothing is invented.
- **One telling, three dreams** (`one-telling-three-dreams-en`): with the switch on, typed into Dev's typing screen,
  Start Interpretation sends it to A on Opus 5.5; the mirror shows the boxes the phone cut.

### The decisions, by number (the leans; Part 4 holds the questions)

1 a separate Cohort 0 deployment (D180); 2 effort on both adapters, cap plus 8,000, provisional values (head's message
46); 3 `"us"` (D180); 4 the preface where it is marked; 5 A's answer is splits alone, recordings from 1 (head's messages
46, 47); 6 the 90,000-byte cap; 7 ZDR applied for (D180), and THE GATE (head's message 46): invented nights only;
8 caching off; 9 no fallbacks; 10 no package; 11 setup A in Dev; 12 the orchestration next (D180, Part 8); 13 Dev's
`recording-dev.json` carries the Cohort 0 server's beta key (D181); 14 a spend limit; 15 the geo check strict;
16 Soniox's and BFL's keys shared (D181); 17 Cohort 0's feedback reader in the orchestration branch (D181).

### The tests (test-first, on the Mac)

Every task's tests are written first and seen failing, then the code; each task ends with `npm run check` clean and
the server's tests green (counts in each task). The adapter is tested against a fake `send`, the stacks by synthesis,
the door and wiring against fake keys, both deployments' variables and a fake Anthropic, the scripts against the same fake with the cases' own words as its answers,
and the judge against folders the fake run wrote (good answers pass, a bad split fails).

## Part 2 · Investigation (verified in the code unless marked)

- One model interface: `server/src/models.ts:191` `callModel` (stand-in when `live` is false; `no-instructions`,
  `no-caller`, `no-price` checks; `modelUsage` log). `MODELS_LIVE` false (`models.ts:101`), `PROMPT_CACHING` false.
  Claude prices `NaN` until read (`models.ts:134`). `SETUPS` A and B are stand-ins (`models.ts:92`).
- The Bedrock adapter `server/src/bedrock.ts:65` sends `thinking: {type: 'enabled', budget_tokens}` where a budget is
  set (`bedrock.ts:78`) and `maxTokens = cap + budget` (`bedrock.ts:50`). Per Anthropic's Effort page these models
  refuse `budget_tokens`; Task 3 makes it send effort (head's message 46).
- One function URL for all three flavours: `app/lib/core/hosts.dart` `Hosts.server`. Only `main_dev.dart` calls the
  server (`BETA_KEY` from the define file, `main_dev.dart:50` to `59`), each sender taking `server` with
  `Hosts.server` as its default (`recording.dart:52`, `feedback.dart:65`, `readings.dart:149`, `opening.dart:210`,
  `close.dart:104`, `painting.dart:84`); `main_founder.dart` runs the blank app (D167). The door reads one header and
  compares the beta key (`server/src/door.ts:104`). One stack, `SoulDreamsServer` (`infra/app.ts`); the feedback reader
  finds its bucket by that stack's output (`tool/read_feedback.sh:17`).
- Parameter Store keys: `server/src/parameter-names.ts` (three, granted by name in `server/infra/stack.ts:52`); the BFL
  key is read per request by the door (`door.ts`, `givePainting`).
- Draft 2's table: `server/instructions/steps.json`, 31 entries; every Cohort 0 entry's `setup_A` is Opus 5.5; `setup_B`
  Haiku 5.5 for A, B, C, F, W, X and every check, Sonnet 5.5 for the rest; thinking budgets 0, 1024 or 2048 (E, G, K,
  U-read, U-unread 1024; N, P, Q 2048); output caps 120 to 1,200 tokens (verified by reading the table).
- `STEP_RUNS` (`steps-table.ts:111`): mirror runs A, correction B, each letter step its own entry, the group steps
  none. `LETTERS` is still empty (`steps.ts:11`), so the beta routes give no step any file; untouched here.
- Draft 2's step files mark their preface (`⟨_preface-data.md⟩`, `⟨_preface-composing.md⟩`) at their top; check files
  carry no mark; other marks (`⟨TECH·3 English⟩`, `⟨W1 Must⟩` and so on) are build-time inserts (verified by reading
  the files). `filesFor` sends the preface and the file (mark included) as two blocks (`steps-table.ts:138`).
- Step A's file asks for `{"splits":[{"recording":<number>,"starts":[...]}]}` only (`A.md`, OUTPUT); the mirror route
  required `dreams` (`opening.ts:100`, `parseMirrored`) and so would fail every real A answer. The recording number is
  0-based in the server (`opening.ts:124`) and the phone (`opening.dart:82`); A.md did not say (head's message 47: from 1).
- The three-model script sent the dreams joined by blank lines (`three-models.ts:63` before this branch), not the
  route's JSON tail (`opening.ts:71`).
- Draft 2's cases: N21 to N26 in the checked copy; the app's tests read them (`draft2_fixtures.dart`); N21, N23 and N25
  carry a telling or an utterance a model can be asked; N22, N24 and N26 give outputs and are tests already
  (`draft2_cases_test.dart`).
- The Lambda's code folder carries no `node_modules` (`infra/dist.ts`): a package would need bundling (question 10).

## Part 3 · The tasks

### Task 0 · Baselines

From the repository root, on `anthropic-api` with this plan committed:

```
git status --short && git log --oneline -1 && python3 -I -B tool/checks/guards.py | tail -1 ; (cd app && fvm flutter analyze --no-pub | tail -1 && fvm flutter test --no-pub | tail -1) ; (cd server && npm run check | tail -1 && npm test 2>&1 | grep -E '^ℹ (tests|fail)')
```

Expected: nothing from `git status`; this plan's commit; `guards (tracked): all passed`; `No issues found!`;
`+1312: All tests passed!`; `> tsc -p tsconfig.json`; `ℹ tests 355`, `ℹ fail 0`. Anything else: stop (R14).
(Since `f79f9d1`, this plan's first version, no code has changed.) Each task's committed files must be identical to its
block's result (`git diff` of the block's files against the proven snapshot shows nothing).

Each task below is one commit. Apply its block with `git apply` from the repository root, then run
`(cd server && npm run check | tail -1 && npm test 2>&1 | grep -E '^ℹ (tests|fail)') ; python3 -I -B tool/checks/guards.py | tail -1`
(Task 10: `(cd app && fvm flutter analyze --no-pub | tail -1 && fvm flutter test --no-pub | tail -1)`).
Test-first: in each task, write the test files of its block first and see the named tests fail (or the build stop)
before the source files.

### Task 1 · Server: Anthropic's host; the deployments and their keys

`api.anthropic.com` joins the server's hosts (R10, G9) with the one address, `ANTHROPIC_MESSAGES_URL`.
`parameter-names.ts` gains the Cohort 0 server's own beta key (`/souldreams/cohort0/beta-key`), Anthropic's key
(`/souldreams/anthropic-key`), each deployment's keys (`PARAMETERS_OF`; the testers' `PARAMETERS` unchanged; Soniox's
and BFL's shared, D181) and its beta key (`BETA_KEY_OF`), and `deploymentOf` (D180). Tests first: `hosts.test.ts` (the
hosts, the address over https) and the new `parameter-names.test.ts` (two). Expected after: `ℹ tests 358`, `ℹ fail 0`.

```diff
diff --git a/server/src/hosts.ts b/server/src/hosts.ts
index 448b223..d5f8194 100644
--- a/server/src/hosts.ts
+++ b/server/src/hosts.ts
@@ -1,6 +1,7 @@
 // Every host the server talks to lives here, and nowhere else
-// (CLAUDE.md R10, G9): Soniox's and Black Forest Labs' EU hosts. Parameter
-// Store, like Bedrock later, is reached
+// (CLAUDE.md R10, G9): Soniox's and Black Forest Labs' EU hosts, and
+// Anthropic's API, which only the Cohort 0 deployment calls (D179, D180).
+// Parameter Store, like Bedrock later, is reached
 // through the AWS SDK by Region, not by a host of ours.
 
 /** Soniox's EU REST host, which issues the short-lived keys (D69). */
@@ -16,6 +17,13 @@ export const SONIOX_TEMPORARY_KEY_URL = 'https://api.eu.soniox.com/v1/auth/tempo
 export const BFL_API_URL = 'https://api.eu.bfl.ai/v1';
 export const BFL_HOST_SUFFIX = '.bfl.ai';
 
+/**
+ * Anthropic's Messages API (D179): the Cohort 0 deployment's model calls
+ * only (D180), never the testers' server's (anthropic.ts). [READ,
+ * platform.claude.com, API versions and Data residency pages, 2026-11-28]
+ */
+export const ANTHROPIC_MESSAGES_URL = 'https://api.anthropic.com/v1/messages';
+
 /**
  * Not hosts, and never fetched: the names inside the invisible AI tag that
  * our own code writes into every painting (D123, D147, D162),
@@ -27,4 +35,4 @@ export const XMP_RDF = 'http://www.w3.org/1999/02/22-rdf-syntax-ns#';
 export const XMP_IPTC_EXT = 'http://iptc.org/std/Iptc4xmpExt/2008-02-29/';
 export const AI_SOURCE_TYPE = 'http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia';
 
-export const HOSTS: readonly string[] = Object.freeze(['api.eu.soniox.com', 'api.eu.bfl.ai']);
+export const HOSTS: readonly string[] = Object.freeze(['api.eu.soniox.com', 'api.eu.bfl.ai', 'api.anthropic.com']);
diff --git a/server/src/parameter-names.ts b/server/src/parameter-names.ts
index 81a094a..eb93d73 100644
--- a/server/src/parameter-names.ts
+++ b/server/src/parameter-names.ts
@@ -1,6 +1,8 @@
-// The three keys the server reads from Parameter Store, as SecureStrings
-// the owner makes outside the stack (CloudFormation cannot make one).
-// The stack grants reading these three and no other (D69).
+// The keys the server reads from Parameter Store, as SecureStrings the
+// owner makes outside the stack (CloudFormation cannot make one). Each
+// deployment's stack grants reading its own keys and no other (D69; D180):
+// the testers' server its three; the Cohort 0 server its own beta key,
+// Soniox's and BFL's, and Anthropic's, which no other deployment may read.
 
 /** The shared beta key: 48 characters of A-Z, a-z and 0-9 (D18). */
 export const BETA_KEY_PARAMETER = '/souldreams/beta-key';
@@ -11,4 +13,46 @@ export const SONIOX_KEY_PARAMETER = '/souldreams/soniox-key';
 /** Black Forest Labs' key, for the night's painting (D162 item 4: its permanent name). */
 export const BFL_KEY_PARAMETER = '/souldreams/bfl-key';
 
+/** The Cohort 0 server's own beta key (D180), of the beta key's shape: SoulDreams Dev's and the founder's builds. */
+export const COHORT0_BETA_KEY_PARAMETER = '/souldreams/cohort0/beta-key';
+
+/** Anthropic's API key (D179): the Cohort 0 server's alone (D180). */
+export const ANTHROPIC_KEY_PARAMETER = '/souldreams/anthropic-key';
+
+/** The testers' server's keys. */
 export const PARAMETERS: readonly string[] = Object.freeze([BETA_KEY_PARAMETER, SONIOX_KEY_PARAMETER, BFL_KEY_PARAMETER]);
+
+/** The Cohort 0 server's keys: the only deployment that may read Anthropic's (D180). */
+export const COHORT0_PARAMETERS: readonly string[] = Object.freeze([
+  COHORT0_BETA_KEY_PARAMETER,
+  SONIOX_KEY_PARAMETER,
+  BFL_KEY_PARAMETER,
+  ANTHROPIC_KEY_PARAMETER,
+]);
+
+/**
+ * The two deployments of the one code (D180): the testers' server
+ * (`SoulDreamsServer`) and the Cohort 0 server (`SoulDreamsCohort0`), which
+ * SoulDreams Dev and the founder's app call. The Cohort 0 stack names itself
+ * in one Lambda variable; the testers' stack sets none.
+ */
+export const DEPLOYMENTS = ['testers', 'cohort0'] as const;
+export type Deployment = (typeof DEPLOYMENTS)[number];
+
+/** The variable the Cohort 0 stack sets to `cohort0`. */
+export const DEPLOYMENT_VARIABLE = 'SOULDREAMS_DEPLOYMENT';
+
+/** The deployment [env] names: the Cohort 0 server only when it says exactly so; anything else the testers'. */
+export function deploymentOf(env: Readonly<Record<string, string | undefined>>): Deployment {
+  return env[DEPLOYMENT_VARIABLE] === 'cohort0' ? 'cohort0' : 'testers';
+}
+
+/** Each deployment's beta key and the keys its role may read. */
+export const BETA_KEY_OF: Readonly<Record<Deployment, string>> = Object.freeze({
+  testers: BETA_KEY_PARAMETER,
+  cohort0: COHORT0_BETA_KEY_PARAMETER,
+});
+export const PARAMETERS_OF: Readonly<Record<Deployment, readonly string[]>> = Object.freeze({
+  testers: PARAMETERS,
+  cohort0: COHORT0_PARAMETERS,
+});
diff --git a/server/test/hosts.test.ts b/server/test/hosts.test.ts
index 9c3a9b1..dc287bc 100644
--- a/server/test/hosts.test.ts
+++ b/server/test/hosts.test.ts
@@ -3,9 +3,10 @@ import assert from 'node:assert/strict';
 import { test } from 'node:test';
 import * as hosts from '../src/hosts.ts';
 
-test("Soniox's and Black Forest Labs' EU hosts only", () => {
+test("Soniox's, Black Forest Labs' and Anthropic's hosts only", () => {
   assert.deepEqual(Object.keys(hosts).sort(), [
     'AI_SOURCE_TYPE',
+    'ANTHROPIC_MESSAGES_URL',
     'BFL_API_URL',
     'BFL_HOST_SUFFIX',
     'HOSTS',
@@ -14,7 +15,7 @@ test("Soniox's and Black Forest Labs' EU hosts only", () => {
     'XMP_IPTC_EXT',
     'XMP_RDF',
   ]);
-  assert.deepEqual(hosts.HOSTS, ['api.eu.soniox.com', 'api.eu.bfl.ai']);
+  assert.deepEqual(hosts.HOSTS, ['api.eu.soniox.com', 'api.eu.bfl.ai', 'api.anthropic.com']);
   assert.ok(Object.isFrozen(hosts.HOSTS));
 });
 
@@ -34,6 +35,15 @@ test("BFL's address is the EU endpoint's, a host of the server", () => {
   assert.ok(hosts.HOSTS.includes(url.host));
 });
 
+test("Anthropic's address is its Messages API, over https", () => {
+  const url = new URL(hosts.ANTHROPIC_MESSAGES_URL);
+  assert.equal(url.protocol, 'https:');
+  assert.equal(url.host, 'api.anthropic.com');
+  assert.equal(url.pathname, '/v1/messages');
+  assert.equal(url.search, '');
+  assert.ok(hosts.HOSTS.includes(url.host));
+});
+
 test("the AI tag's names: IPTC's and Adobe's, no server host", () => {
   assert.equal(hosts.AI_SOURCE_TYPE, 'http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia');
   assert.equal(hosts.XMP_IPTC_EXT, 'http://iptc.org/std/Iptc4xmpExt/2008-02-29/');
diff --git a/server/test/parameter-names.test.ts b/server/test/parameter-names.test.ts
new file mode 100644
index 0000000..3a48fa9
--- /dev/null
+++ b/server/test/parameter-names.test.ts
@@ -0,0 +1,34 @@
+// The deployments and their keys (D180): only the Cohort 0 server may read
+// Anthropic's key, and each answers to its own beta key.
+import assert from 'node:assert/strict';
+import { test } from 'node:test';
+import {
+  ANTHROPIC_KEY_PARAMETER,
+  BETA_KEY_OF,
+  BETA_KEY_PARAMETER,
+  BFL_KEY_PARAMETER,
+  COHORT0_BETA_KEY_PARAMETER,
+  DEPLOYMENT_VARIABLE,
+  DEPLOYMENTS,
+  PARAMETERS_OF,
+  SONIOX_KEY_PARAMETER,
+  deploymentOf,
+} from '../src/parameter-names.ts';
+
+test('two deployments; the Cohort 0 one only when named exactly', () => {
+  assert.deepEqual(DEPLOYMENTS, ['testers', 'cohort0']);
+  assert.equal(DEPLOYMENT_VARIABLE, 'SOULDREAMS_DEPLOYMENT');
+  assert.equal(deploymentOf({ SOULDREAMS_DEPLOYMENT: 'cohort0' }), 'cohort0');
+  for (const env of [{}, { SOULDREAMS_DEPLOYMENT: 'Cohort0' }, { SOULDREAMS_DEPLOYMENT: '' }, { OTHER: 'cohort0' }]) {
+    assert.equal(deploymentOf(env), 'testers', JSON.stringify(env));
+  }
+});
+
+test("each deployment's beta key; only Cohort 0 reads Anthropic's", () => {
+  assert.equal(COHORT0_BETA_KEY_PARAMETER, '/souldreams/cohort0/beta-key');
+  assert.equal(ANTHROPIC_KEY_PARAMETER, '/souldreams/anthropic-key');
+  assert.deepEqual(BETA_KEY_OF, { testers: BETA_KEY_PARAMETER, cohort0: COHORT0_BETA_KEY_PARAMETER });
+  assert.deepEqual(PARAMETERS_OF.testers, [BETA_KEY_PARAMETER, SONIOX_KEY_PARAMETER, BFL_KEY_PARAMETER]);
+  assert.deepEqual(PARAMETERS_OF.cohort0, [COHORT0_BETA_KEY_PARAMETER, SONIOX_KEY_PARAMETER, BFL_KEY_PARAMETER, ANTHROPIC_KEY_PARAMETER]);
+  assert.equal(PARAMETERS_OF.testers.includes(ANTHROPIC_KEY_PARAMETER), false);
+});
```

### Task 2 · Server: effort in place of budgets; the Anthropic adapter, its prices, a failed call's code

`server/src/effort.ts` (shared by both adapters: `EFFORTS`, `THINKING_ROOM`, `thinkingFor`; values provisional until
Model Work's restated per-step values, head's message 46) and `server/src/anthropic.ts` as Part 1 item 2 describes;
`ModelFailure` in `models.ts` (a code, never a word) and `callModel` logging `modelFailed <step place> <model place>
<code>` before it rethrows; `modelFailed` last in `LOG_EVENTS`. Tests first: `anthropic.test.ts` (16 tests: the exact
request and headers, nothing identifying or cached, the geo both ways, effort for each model and budget, refusals before
sending, the byte cap, each failure code, usage, the prices); one in `models.test.ts`; the log list; the compiled file
list. Expected after: `ℹ tests 375`, `ℹ fail 0`.

```diff
diff --git a/server/src/anthropic.ts b/server/src/anthropic.ts
new file mode 100644
index 0000000..7595204
--- /dev/null
+++ b/server/src/anthropic.ts
@@ -0,0 +1,168 @@
+// The Anthropic adapter (D179): Claude through Anthropic's own Messages API,
+// for the Cohort 0 builds only (SoulDreams Dev and the founder's app; the
+// testers' never: door.ts routes by the key). One caller behind the one
+// interface (models.ts), beside the Bedrock adapter, with no package: it
+// posts with the runtime's fetch, as painting.ts does. Fixed text goes first
+// as the system and the dreamer's words last as the only user turn; nothing
+// is cached (no cache_control), no beta feature is asked for, and the request
+// carries no identifier: no metadata, no user id, only the key (R4). The
+// answer's text is read from its text blocks alone (a thinking block is never
+// read); anything else in it is never logged, and an error's body is never
+// read at all (R3). Every failure is a code. [READ, platform.claude.com,
+// 2026-11-28: Models overview, API versions, Data residency, Effort, Errors,
+// Handling stop reasons, Pricing, Prompt caching, API and data retention.]
+import { ANTHROPIC_MESSAGES_URL } from './hosts.ts';
+import { THINKING_ROOM, thinkingFor } from './effort.ts';
+import { type Answer, type Caller, CLAUDE_NAMES, type ClaudeName, type ModelChoice, ModelFailure, type Price, type Prompt } from './models.ts';
+
+/** The API version sent with every request [READ, API versions]. */
+export const ANTHROPIC_VERSION = '2026-10-21';
+
+/** Where inference may run: Anthropic offers these two only [READ, Data residency]. */
+export const GEOS = ['us', 'global'] as const;
+export type Geo = (typeof GEOS)[number];
+
+/** The one setting: US-only inference (the plan's question 3). */
+export const GEO: Geo = 'us';
+
+/** Each request waits this long at most, inside the Lambda's 60 seconds. */
+export const REQUEST_MS = 50000;
+
+/**
+ * The longest request sent, in UTF-8 bytes: a token is at least one byte, so
+ * no prompt reaches Claude Haiku 5.5's dearer prices above 100,000 tokens
+ * [READ, Pricing, long context] (an assumption; the plan's question 6).
+ */
+export const REQUEST_BYTES_LIMIT = 90000;
+
+/** The request's body for [choice] and [prompt], in [geo]. */
+export function requestOf(choice: ModelChoice, prompt: Prompt, geo: Geo): Record<string, unknown> {
+  if (!(CLAUDE_NAMES as readonly string[]).includes(choice.model)) throw new Error('no-model');
+  if (choice.maxOutputTokens === undefined) throw new Error('no-max');
+  if (prompt.words === '') throw new Error('no-words');
+  const { effort, thinking } = thinkingFor(choice.model as ClaudeName, choice.reasoningCap ?? 0);
+  return {
+    model: choice.model,
+    max_tokens: choice.maxOutputTokens + THINKING_ROOM,
+    system: prompt.fixed.map((text) => ({ type: 'text', text })),
+    messages: [{ role: 'user', content: prompt.words }],
+    output_config: { effort },
+    ...(thinking === undefined ? {} : { thinking }),
+    inference_geo: geo,
+  };
+}
+
+export interface AnthropicReply {
+  readonly status: number;
+  json(): Promise<unknown>;
+}
+
+export type AnthropicSend = (
+  url: string,
+  init: { method: 'POST'; headers: Record<string, string>; body: string; signal: AbortSignal },
+) => Promise<AnthropicReply>;
+
+/** The runtime's own fetch. */
+export const fetchSend: AnthropicSend = (url, init) => fetch(url, init);
+
+// Failure codes (ModelFailure): an HTTP status other than 200 as itself;
+// 0 no answer in time; -1 an answer not as the pages give it; -2 refused
+// (stop_reason refusal); -3 cut at max_tokens or the context window; -4 any
+// other stop reason; -5 no text; -6 inference not where asked; -7 a request
+// too long to send.
+const record = (v: unknown): Record<string, unknown> => {
+  if (typeof v !== 'object' || v === null || Array.isArray(v)) throw new ModelFailure(-1);
+  return v as Record<string, unknown>;
+};
+
+function count(n: unknown, required: boolean): number {
+  if (n === undefined || n === null) {
+    if (required) throw new ModelFailure(-1);
+    return 0;
+  }
+  if (typeof n !== 'number' || !Number.isInteger(n) || n < 0) throw new ModelFailure(-1);
+  return n;
+}
+
+/** The one caller for every Claude model on Anthropic's API, given the way to send and the key. */
+export function anthropicCaller(send: AnthropicSend, key: () => Promise<string>, geo: Geo = GEO): Caller {
+  return async (choice: ModelChoice, prompt: Prompt, cache: boolean): Promise<Answer> => {
+    if (cache) throw new Error('no-caching');
+    const body = JSON.stringify(requestOf(choice, prompt, geo));
+    if (Buffer.byteLength(body, 'utf8') > REQUEST_BYTES_LIMIT) throw new ModelFailure(-7);
+    const apiKey = await key();
+    let reply: AnthropicReply;
+    try {
+      reply = await send(ANTHROPIC_MESSAGES_URL, {
+        method: 'POST',
+        headers: { 'x-api-key': apiKey, 'anthropic-version': ANTHROPIC_VERSION, 'content-type': 'application/json' },
+        body,
+        signal: AbortSignal.timeout(REQUEST_MS),
+      });
+    } catch {
+      throw new ModelFailure(0);
+    }
+    if (reply.status !== 200) throw new ModelFailure(reply.status);
+    let json: unknown;
+    try {
+      json = await reply.json();
+    } catch {
+      throw new ModelFailure(-1);
+    }
+    const message = record(json);
+    const stop = message['stop_reason'];
+    if (stop === 'refusal') throw new ModelFailure(-2);
+    if (stop === 'max_tokens' || stop === 'model_context_window_exceeded') throw new ModelFailure(-3);
+    if (stop !== 'end_turn') throw new ModelFailure(-4);
+    const content = message['content'];
+    if (!Array.isArray(content)) throw new ModelFailure(-1);
+    const text = content
+      .map(record)
+      .filter((block) => block['type'] === 'text')
+      .map((block) => {
+        if (typeof block['text'] !== 'string') throw new ModelFailure(-1);
+        return block['text'];
+      })
+      .join('');
+    if (text === '') throw new ModelFailure(-5);
+    const usage = record(message['usage']);
+    if (usage['inference_geo'] !== geo) throw new ModelFailure(-6);
+    return {
+      text,
+      usage: {
+        input: count(usage['input_tokens'], true),
+        output: count(usage['output_tokens'], true),
+        cacheRead: count(usage['cache_read_input_tokens'], false),
+        cacheWrite: count(usage['cache_creation_input_tokens'], false),
+      },
+    };
+  };
+}
+
+/**
+ * Each Claude model's standard price on Anthropic's API, in millionths of a
+ * dollar per token (dollars per million tokens): base input, output, cache
+ * hits and 5-minute cache writes [READ, Pricing, 2026-11-28]; Claude Haiku
+ * 5.5's are its prices for prompts up to 100,000 tokens. Never Bedrock's.
+ */
+export const ANTHROPIC_PRICES: Readonly<Record<ClaudeName, Price>> = Object.freeze({
+  'claude-opus-5-5': Object.freeze({ input: 4, output: 20, cacheRead: 0.2, cacheWrite: 5 }),
+  'claude-sonnet-5-5': Object.freeze({ input: 2, output: 10, cacheRead: 0.1, cacheWrite: 2.5 }),
+  'claude-haiku-5-5': Object.freeze({ input: 0.1, output: 0.5, cacheRead: 0.01, cacheWrite: 0.125 }),
+});
+
+/** US-only inference costs 1.1 times every price [READ, Data residency, Pricing]. */
+export const US_MULTIPLIER = 1.1;
+
+/** The prices in [geo]. */
+export function anthropicPrices(geo: Geo): Readonly<Record<ClaudeName, Price>> {
+  const m = geo === 'us' ? US_MULTIPLIER : 1;
+  return Object.freeze(
+    Object.fromEntries(
+      CLAUDE_NAMES.map((name) => {
+        const p = ANTHROPIC_PRICES[name];
+        return [name, Object.freeze({ input: p.input * m, output: p.output * m, cacheRead: p.cacheRead * m, cacheWrite: p.cacheWrite * m })];
+      }),
+    ) as Record<ClaudeName, Price>,
+  );
+}
diff --git a/server/src/effort.ts b/server/src/effort.ts
new file mode 100644
index 0000000..20e00aa
--- /dev/null
+++ b/server/src/effort.ts
@@ -0,0 +1,40 @@
+// How a step's thinking is asked for, on both adapters (head's message 46,
+// answer 50; D179): as an effort level, never as a thinking budget, which
+// Claude Opus, Sonnet and Haiku 5.5 refuse [READ, platform.claude.com,
+// Effort, 2026-11-28]. Draft 2's table still gives budgets (0, 1024, 2048);
+// each is read here as an effort. PROVISIONAL: the plan's values, until the
+// Model Work worker's restated per-step values arrive and replace them.
+import type { ClaudeName } from './models.ts';
+
+/**
+ * Room for the model's thinking on top of the step's output cap: thinking
+ * counts within max_tokens [READ, Effort], and Claude Opus 5.5 always thinks
+ * (the plan's question 2; provisional).
+ */
+export const THINKING_ROOM = 8000;
+
+export type Effort = 'low' | 'medium' | 'high';
+
+/** How a step's thinking budget in the table is sent: budget_tokens is refused by these models [READ, Effort]. Provisional. */
+export const EFFORTS: Readonly<Record<number, Effort>> = Object.freeze({ 0: 'low', 1024: 'medium', 2048: 'high' });
+
+export interface Thinking {
+  readonly effort: Effort;
+  readonly thinking?: { readonly type: 'adaptive' | 'disabled' | 'between_tools' };
+}
+
+/**
+ * The effort and thinking sent for [budget] on [model] (the plan's question
+ * 2): no budget is the least thinking each model allows (Opus 5.5 cannot
+ * stop thinking; Sonnet 5.5 stops with between_tools, Haiku 5.5 with
+ * disabled, both at low effort [READ, Effort]); a budget is adaptive
+ * thinking at its effort. A budget with no effort is refused.
+ */
+export function thinkingFor(model: ClaudeName, budget: number): Thinking {
+  const effort = EFFORTS[budget];
+  if (effort === undefined) throw new Error('no-effort');
+  if (budget > 0) return { effort, thinking: { type: 'adaptive' } };
+  if (model === 'claude-sonnet-5-5') return { effort, thinking: { type: 'between_tools' } };
+  if (model === 'claude-haiku-5-5') return { effort, thinking: { type: 'disabled' } };
+  return { effort };
+}
diff --git a/server/src/models.ts b/server/src/models.ts
index 4fa0b69..de6ef65 100644
--- a/server/src/models.ts
+++ b/server/src/models.ts
@@ -122,6 +122,19 @@ export interface Answer {
   readonly usage: Usage;
 }
 
+/**
+ * A model call that failed, by its code only, never a word (R3): an HTTP
+ * status as itself, or one of its adapter's own negative codes.
+ */
+export class ModelFailure extends Error {
+  readonly code: number;
+
+  constructor(code: number) {
+    super('model');
+    this.code = code;
+  }
+}
+
 /** One model's way of answering a prompt. */
 export type Caller = (choice: ModelChoice, prompt: Prompt, cache: boolean) => Promise<Answer>;
 
@@ -197,7 +210,14 @@ export async function callModel(step: Step, prompt: Prompt, deps: CallDeps): Pro
   // any request is sent.
   const price = deps.prices?.[choice.model] ?? PRICES[choice.model];
   if (!validPrice(price)) throw new Error('no-price');
-  const answer = await caller(choice, prompt, deps.caching);
+  let answer: Answer;
+  try {
+    answer = await caller(choice, prompt, deps.caching);
+  } catch (failure) {
+    // Its code alone, with the step's and the model's places (R3).
+    if (failure instanceof ModelFailure) safeLog('modelFailed', [STEPS.indexOf(step), MODELS.indexOf(choice.model), failure.code]);
+    throw failure;
+  }
   const { input, output, cacheRead, cacheWrite } = answer.usage;
   const cost = costOf(price, answer.usage);
   safeLog('modelUsage', [STEPS.indexOf(step), MODELS.indexOf(choice.model), input, output, cacheRead, cacheWrite, cost]);
diff --git a/server/src/safe-log.ts b/server/src/safe-log.ts
index afb0607..5687039 100644
--- a/server/src/safe-log.ts
+++ b/server/src/safe-log.ts
@@ -65,6 +65,9 @@ export const LOG_EVENTS = [
   // of a known-bad run (shown, missing, not shown). Numbers only.
   'scriptStep',
   'scriptEnd',
+  // A model call that failed (D179): its step's and model's places, and
+  // its code (models.ts ModelFailure). Never a word.
+  'modelFailed',
 ] as const;
 export type LogEvent = (typeof LOG_EVENTS)[number];
 
diff --git a/server/test/anthropic.test.ts b/server/test/anthropic.test.ts
new file mode 100644
index 0000000..4c7c4ca
--- /dev/null
+++ b/server/test/anthropic.test.ts
@@ -0,0 +1,238 @@
+// The Anthropic adapter (D179): the request as Anthropic's pages give it,
+// with no identifier and nothing cached (R4); the answer's text blocks
+// only; every failure a code (R3); the prices as read.
+import assert from 'node:assert/strict';
+import { test } from 'node:test';
+import {
+  ANTHROPIC_PRICES,
+  ANTHROPIC_VERSION,
+  type AnthropicSend,
+  anthropicCaller,
+  anthropicPrices,
+  GEO,
+  GEOS,
+  REQUEST_BYTES_LIMIT,
+  REQUEST_MS,
+  requestOf,
+} from '../src/anthropic.ts';
+import { EFFORTS, THINKING_ROOM, thinkingFor } from '../src/effort.ts';
+import { ANTHROPIC_MESSAGES_URL } from '../src/hosts.ts';
+import { CLAUDE_NAMES, ModelFailure } from '../src/models.ts';
+
+const KEY = 'invented-anthropic-key';
+const prompt = { fixed: ['first fixed', 'second fixed'], words: '{"dreams":["the words"]}' };
+const opus = { model: 'claude-opus-5-5', maxOutputTokens: 300 } as const;
+
+interface Sent {
+  url: string;
+  headers: Record<string, string>;
+  body: Record<string, unknown>;
+  signal: AbortSignal;
+}
+
+function fake(status: number, answer: unknown): { send: AnthropicSend; sent: Sent[] } {
+  const sent: Sent[] = [];
+  const send: AnthropicSend = async (url, init) => {
+    sent.push({ url, headers: init.headers, body: JSON.parse(init.body) as Record<string, unknown>, signal: init.signal });
+    return {
+      status,
+      json: async () => {
+        if (answer instanceof Error) throw answer;
+        return answer;
+      },
+    };
+  };
+  return { send, sent };
+}
+
+const message = (over: Record<string, unknown> = {}): Record<string, unknown> => ({
+  id: 'msg_invented',
+  type: 'message',
+  role: 'assistant',
+  content: [
+    { type: 'thinking', thinking: '', signature: 'sig' },
+    { type: 'text', text: '{"splits":' },
+    { type: 'text', text: '[]}' },
+  ],
+  stop_reason: 'end_turn',
+  usage: { input_tokens: 120, output_tokens: 30, cache_read_input_tokens: 0, cache_creation_input_tokens: 0, inference_geo: 'us' },
+  ...over,
+});
+
+const code = async (run: Promise<unknown>, expected: number): Promise<void> => {
+  await assert.rejects(run, (e: unknown) => e instanceof ModelFailure && e.code === expected && e.message === 'model');
+};
+
+test('US-only inference, the API version, Anthropic offers two geos', () => {
+  assert.equal(GEO, 'us');
+  assert.deepEqual(GEOS, ['us', 'global']);
+  assert.equal(ANTHROPIC_VERSION, '2026-10-21');
+  assert.equal(REQUEST_MS, 50000);
+  assert.equal(REQUEST_BYTES_LIMIT, 90000);
+  assert.equal(THINKING_ROOM, 8000);
+});
+
+test('the request: system blocks first, the words last, nothing else', async () => {
+  const f = fake(200, message());
+  const answer = await anthropicCaller(f.send, async () => KEY)(opus, prompt, false);
+  assert.equal(f.sent.length, 1);
+  const [s] = f.sent;
+  assert.equal(s?.url, ANTHROPIC_MESSAGES_URL);
+  assert.deepEqual(s?.headers, { 'x-api-key': KEY, 'anthropic-version': '2026-10-21', 'content-type': 'application/json' });
+  assert.deepEqual(s?.body, {
+    model: 'claude-opus-5-5',
+    max_tokens: 300 + THINKING_ROOM,
+    system: [
+      { type: 'text', text: 'first fixed' },
+      { type: 'text', text: 'second fixed' },
+    ],
+    messages: [{ role: 'user', content: prompt.words }],
+    output_config: { effort: 'low' },
+    inference_geo: 'us',
+  });
+  assert.ok(s?.signal instanceof AbortSignal);
+  assert.deepEqual(answer, { text: '{"splits":[]}', usage: { input: 120, output: 30, cacheRead: 0, cacheWrite: 0 } });
+});
+
+test('no identifier, no cache mark, no beta, no sampling field', async () => {
+  const f = fake(200, message());
+  await anthropicCaller(f.send, async () => KEY)(opus, prompt, false);
+  const text = JSON.stringify(f.sent[0]?.body);
+  for (const word of ['metadata', 'user_id', 'cache_control', 'temperature', 'top_p', 'top_k', 'service_tier', 'fallbacks']) {
+    assert.equal(text.includes(word), false, word);
+  }
+  assert.equal(Object.keys(f.sent[0]?.headers ?? {}).includes('anthropic-beta'), false);
+});
+
+test('global inference when asked, and the answer must say so', async () => {
+  const f = fake(200, message({ usage: { input_tokens: 1, output_tokens: 1, inference_geo: 'global' } }));
+  await anthropicCaller(f.send, async () => KEY, 'global')(opus, prompt, false);
+  assert.equal(f.sent[0]?.body['inference_geo'], 'global');
+  await code(anthropicCaller(fake(200, message()).send, async () => KEY, 'global')(opus, prompt, false), -6);
+});
+
+test('inference anywhere but where asked, or not said, fails', async () => {
+  const elsewhere = message({ usage: { input_tokens: 1, output_tokens: 1, inference_geo: 'global' } });
+  await code(anthropicCaller(fake(200, elsewhere).send, async () => KEY)(opus, prompt, false), -6);
+  const unsaid = message({ usage: { input_tokens: 1, output_tokens: 1 } });
+  await code(anthropicCaller(fake(200, unsaid).send, async () => KEY)(opus, prompt, false), -6);
+});
+
+test('the thinking budget as effort: each model its least thinking', () => {
+  assert.deepEqual(EFFORTS, { 0: 'low', 1024: 'medium', 2048: 'high' });
+  assert.deepEqual(thinkingFor('claude-opus-5-5', 0), { effort: 'low' });
+  assert.deepEqual(thinkingFor('claude-sonnet-5-5', 0), { effort: 'low', thinking: { type: 'between_tools' } });
+  assert.deepEqual(thinkingFor('claude-haiku-5-5', 0), { effort: 'low', thinking: { type: 'disabled' } });
+  for (const model of CLAUDE_NAMES) {
+    assert.deepEqual(thinkingFor(model, 1024), { effort: 'medium', thinking: { type: 'adaptive' } });
+    assert.deepEqual(thinkingFor(model, 2048), { effort: 'high', thinking: { type: 'adaptive' } });
+    assert.throws(() => thinkingFor(model, 512), /no-effort/);
+  }
+});
+
+test('a budget goes as effort, never as budget_tokens', () => {
+  const body = requestOf({ model: 'claude-sonnet-5-5', reasoningCap: 2048, maxOutputTokens: 700 }, prompt, 'us');
+  assert.deepEqual(body['output_config'], { effort: 'high' });
+  assert.deepEqual(body['thinking'], { type: 'adaptive' });
+  assert.equal(body['max_tokens'], 700 + THINKING_ROOM);
+  assert.equal(JSON.stringify(body).includes('budget'), false);
+});
+
+test('refused before sending: no cap, no words, caching, not Claude', async () => {
+  const f = fake(200, message());
+  const call = anthropicCaller(f.send, async () => KEY);
+  await assert.rejects(call({ model: 'claude-opus-5-5' }, prompt, false), /no-max/);
+  await assert.rejects(call(opus, { fixed: ['x'], words: '' }, false), /no-words/);
+  await assert.rejects(call(opus, prompt, true), /no-caching/);
+  await assert.rejects(call({ model: 'stand-in', maxOutputTokens: 1 }, prompt, false), /no-model/);
+  assert.equal(f.sent.length, 0);
+});
+
+test('a request over the byte limit: never sent, key unread', async () => {
+  const f = fake(200, message());
+  let read = 0;
+  const call = anthropicCaller(f.send, async () => {
+    read++;
+    return KEY;
+  });
+  await code(call(opus, { fixed: ['x'.repeat(REQUEST_BYTES_LIMIT)], words: 'w' }, false), -7);
+  assert.equal(f.sent.length, 0);
+  assert.equal(read, 0);
+});
+
+test('a status other than 200 is its code; the body unread', async () => {
+  for (const status of [400, 401, 429, 500, 529]) {
+    let opened = false;
+    const send: AnthropicSend = async () => ({
+      status,
+      json: async () => {
+        opened = true;
+        return {};
+      },
+    });
+    await code(anthropicCaller(send, async () => KEY)(opus, prompt, false), status);
+    assert.equal(opened, false);
+  }
+});
+
+test('no answer is code 0; an answer not JSON is -1', async () => {
+  const lost: AnthropicSend = async () => {
+    throw new Error('invented network text');
+  };
+  await code(anthropicCaller(lost, async () => KEY)(opus, prompt, false), 0);
+  await code(anthropicCaller(fake(200, new Error('x')).send, async () => KEY)(opus, prompt, false), -1);
+});
+
+test('the stop reasons: refusal, cut, any other, each a code', async () => {
+  const run = (stop: unknown): Promise<unknown> =>
+    anthropicCaller(fake(200, message({ stop_reason: stop })).send, async () => KEY)(opus, prompt, false);
+  await code(run('refusal'), -2);
+  await code(run('max_tokens'), -3);
+  await code(run('model_context_window_exceeded'), -3);
+  await code(run('tool_use'), -4);
+  await code(run('pause_turn'), -4);
+  await code(run(undefined), -4);
+});
+
+test('no text block, or an empty one, is -5', async () => {
+  const run = (content: unknown): Promise<unknown> =>
+    anthropicCaller(fake(200, message({ content })).send, async () => KEY)(opus, prompt, false);
+  await code(run([{ type: 'thinking', thinking: 'never read', signature: 's' }]), -5);
+  await code(run([{ type: 'text', text: '' }]), -5);
+  await code(run([]), -5);
+});
+
+test('an answer not as the pages give it is -1', async () => {
+  const run = (over: Record<string, unknown>): Promise<unknown> =>
+    anthropicCaller(fake(200, message(over)).send, async () => KEY)(opus, prompt, false);
+  await code(run({ content: 'text' }), -1);
+  await code(run({ content: [null] }), -1);
+  await code(run({ content: [{ type: 'text', text: 7 }] }), -1);
+  await code(run({ usage: null }), -1);
+  await code(run({ usage: { output_tokens: 1, inference_geo: 'us' } }), -1);
+  await code(run({ usage: { input_tokens: -1, output_tokens: 1, inference_geo: 'us' } }), -1);
+  await code(run({ usage: { input_tokens: 1.5, output_tokens: 1, inference_geo: 'us' } }), -1);
+  await code(run({ usage: { input_tokens: 1, output_tokens: 1, cache_read_input_tokens: 'x', inference_geo: 'us' } }), -1);
+  await code(anthropicCaller(fake(200, [1]).send, async () => KEY)(opus, prompt, false), -1);
+});
+
+test('cache counts read when given, zero when null or absent', async () => {
+  const usage = { input_tokens: 5, output_tokens: 6, cache_read_input_tokens: 7, cache_creation_input_tokens: null, inference_geo: 'us' };
+  const answer = await anthropicCaller(fake(200, message({ usage })).send, async () => KEY)(opus, prompt, false);
+  assert.deepEqual(answer.usage, { input: 5, output: 6, cacheRead: 7, cacheWrite: 0 });
+});
+
+test('the prices as read, per million tokens, in millionths per token', () => {
+  assert.deepEqual(ANTHROPIC_PRICES, {
+    'claude-opus-5-5': { input: 4, output: 20, cacheRead: 0.2, cacheWrite: 5 },
+    'claude-sonnet-5-5': { input: 2, output: 10, cacheRead: 0.1, cacheWrite: 2.5 },
+    'claude-haiku-5-5': { input: 0.1, output: 0.5, cacheRead: 0.01, cacheWrite: 0.125 },
+  });
+  assert.deepEqual(anthropicPrices('global'), ANTHROPIC_PRICES);
+  const us = anthropicPrices('us');
+  for (const model of CLAUDE_NAMES) {
+    for (const k of ['input', 'output', 'cacheRead', 'cacheWrite'] as const) {
+      assert.equal(us[model][k], ANTHROPIC_PRICES[model][k] * 1.1);
+    }
+  }
+});
diff --git a/server/test/dist.test.ts b/server/test/dist.test.ts
index 5bdc87c..aa92e3c 100644
--- a/server/test/dist.test.ts
+++ b/server/test/dist.test.ts
@@ -12,10 +12,12 @@ test('the compiled files, the marker and the instructions, nothing else', () =>
   const files = readdirSync(CODE, { recursive: true }).map(String).sort();
   const shipped = readdirSync(SOURCE).map((name) => `instructions/${name}`);
   assert.deepEqual(files, [
+    'anthropic.js',
     'bedrock.js',
     'beta-key.js',
       'correction.js',
     'door.js',
+    'effort.js',
     'feedback-store.js',
     'feedback.js',
     'handler.js',
diff --git a/server/test/models.test.ts b/server/test/models.test.ts
index 8bdd9b9..8d603d9 100644
--- a/server/test/models.test.ts
+++ b/server/test/models.test.ts
@@ -9,6 +9,7 @@ import {
   type Caller,
   MODELS,
   MODELS_LIVE,
+  ModelFailure,
   PRICES,
   PROMPT_CACHING,
   SETUP,
@@ -180,6 +181,17 @@ test("a model failing: the call fails, nothing logged", async () => {
   assert.deepEqual(lines, []);
 });
 
+test('a model failing by code: the call fails, its code logged', async () => {
+  const caller: Caller = async () => {
+    throw new ModelFailure(-2);
+  };
+  await assert.rejects(
+    callModel('mirror', prompt, { setup: SETUP, callers: { 'stand-in-mirror': caller }, caching: false, live: false }),
+    (e: unknown) => e instanceof ModelFailure && e.code === -2 && e.message === 'model',
+  );
+  assert.deepEqual(lines, ['modelFailed 0 2 -2']);
+});
+
 test('the stand-in: the same placeholder, zero tokens, whatever asked', async () => {
   const one = await standInCaller({ model: 'stand-in' }, prompt, false);
   const two = await standInCaller({ model: 'stand-in' }, { fixed: [], words: 'other' }, true);
diff --git a/server/test/safe-log.test.ts b/server/test/safe-log.test.ts
index 39a5504..8c98054 100644
--- a/server/test/safe-log.test.ts
+++ b/server/test/safe-log.test.ts
@@ -49,6 +49,7 @@ test('the events are these', () => {
     'correctionFailed',
     'scriptStep',
     'scriptEnd',
+    'modelFailed',
   ]);
 });
 
```

### Task 3 · Server: the Bedrock adapter speaks effort too

Head's message 46 (answer 50): no budget on either adapter. `bedrock.ts` asks `thinkingFor` (effort.ts) and sends
`additionalModelRequestFields: {output_config: {effort}, thinking?}`, `maxTokens` the cap plus `THINKING_ROOM`; still
switched off; where Converse carries these fields is to be confirmed on AWS's page at activation. Tests first: the two
`bedrock.test.ts` tests that pinned the budget now pin effort (renamed "thinking as effort, never a budget, the room on
top"). Expected after: `ℹ tests 375`, `ℹ fail 0`.

```diff
diff --git a/server/src/bedrock.ts b/server/src/bedrock.ts
index d66cab1..0850b51 100644
--- a/server/src/bedrock.ts
+++ b/server/src/bedrock.ts
@@ -6,9 +6,14 @@
 // real client is wired on the day AWS opens (a package question, Part 4).
 // Fixed text goes first as the system and the dreamer's words last as the
 // only user turn, never cached (D158: caching off until AWS's pages say it
-// fits retention mode "none"). A model's profile id and price are read from
+// fits retention mode "none"). Thinking is asked for as an effort level,
+// never a budget, as on the Anthropic adapter (head's message 46, answer 50;
+// effort.ts, provisional); where Converse carries Anthropic's own fields
+// (additionalModelRequestFields) is to be confirmed on AWS's page at
+// activation. A model's profile id and price are read from
 // AWS's own pages at activation, never assumed: both are unset here, and a
 // call with either unset fails. Every error is a code, never a word (R3).
+import { type Effort, THINKING_ROOM, type Thinking, thinkingFor } from './effort.ts';
 import type { Answer, Caller, ClaudeName, ModelChoice, Prompt } from './models.ts';
 
 /** The part of Bedrock's Converse request this adapter uses. */
@@ -20,8 +25,9 @@ export interface ConverseInput {
     readonly content: readonly { readonly text: string }[];
   }[];
   readonly inferenceConfig: { readonly maxTokens: number };
-  readonly additionalModelRequestFields?: {
-    readonly thinking: { readonly type: 'enabled'; readonly budget_tokens: number };
+  readonly additionalModelRequestFields: {
+    readonly output_config: { readonly effort: Effort };
+    readonly thinking?: Thinking['thinking'];
   };
 }
 
@@ -43,13 +49,13 @@ export type ProfileIds = Readonly<Partial<Record<ClaudeName, string>>>;
 export const PROFILE_IDS: ProfileIds = Object.freeze({});
 
 /**
- * The output cap sent with a call: the step's own cap, and its reasoning
- * budget on top where it has one, since Bedrock counts the thinking within
- * the cap. To be confirmed on AWS's page at activation (Part 4, question 33).
+ * The output cap sent with a call: the step's own cap and the room for
+ * thinking on top (effort.ts), as the thinking counts within the cap. To be
+ * confirmed on AWS's page at activation (Part 4, question 33).
  */
 export function tokensFor(choice: ModelChoice): number {
   if (choice.maxOutputTokens === undefined) throw new Error('no-max');
-  return choice.maxOutputTokens + (choice.reasoningCap ?? 0);
+  return choice.maxOutputTokens + THINKING_ROOM;
 }
 
 function count(n: number | undefined, required: boolean): number {
@@ -69,13 +75,13 @@ export function bedrockCaller(converse: Converse, profiles: ProfileIds = PROFILE
     if (modelId === undefined) throw new Error('no-profile');
     const maxTokens = tokensFor(choice);
     if (prompt.words === '') throw new Error('no-words');
-    const reasoning = choice.reasoningCap ?? 0;
+    const { effort, thinking } = thinkingFor(choice.model as ClaudeName, choice.reasoningCap ?? 0);
     const reply = await converse({
       modelId,
       system: prompt.fixed.map((text) => ({ text })),
       messages: [{ role: 'user', content: [{ text: prompt.words }] }],
       inferenceConfig: { maxTokens },
-      ...(reasoning > 0 ? { additionalModelRequestFields: { thinking: { type: 'enabled' as const, budget_tokens: reasoning } } } : {}),
+      additionalModelRequestFields: { output_config: { effort }, ...(thinking === undefined ? {} : { thinking }) },
     });
     const text = (reply.output?.message?.content ?? []).map((part) => part.text ?? '').join('');
     if (text === '') throw new Error('no-text');
diff --git a/server/test/bedrock.test.ts b/server/test/bedrock.test.ts
index ad820a5..56bf5dd 100644
--- a/server/test/bedrock.test.ts
+++ b/server/test/bedrock.test.ts
@@ -6,6 +6,7 @@
 import assert from 'node:assert/strict';
 import { test } from 'node:test';
 import { type Converse, type ConverseInput, PROFILE_IDS, bedrockCaller, tokensFor } from '../src/bedrock.ts';
+import { THINKING_ROOM } from '../src/effort.ts';
 import { CLAUDE_NAMES, MODELS, MODELS_LIVE, PRICES, STAND_INS, STEPS, callModel, validPrice, type CallDeps, type ModelChoice } from '../src/models.ts';
 
 const PROFILES = {
@@ -44,13 +45,14 @@ test('a request: fixed text as the system, words last', async () => {
     modelId: 'profile-opus',
     system: [{ text: '[fixed one]' }, { text: '[fixed two]' }],
     messages: [{ role: 'user', content: [{ text: '[the words]' }] }],
-    inferenceConfig: { maxTokens: 200 },
+    inferenceConfig: { maxTokens: 200 + THINKING_ROOM },
+    additionalModelRequestFields: { output_config: { effort: 'low' } },
   });
   assert.equal(got.text, '[answer a][answer b]');
   assert.deepEqual(got.usage, { input: 11, output: 7, cacheRead: 0, cacheWrite: 0 });
 });
 
-test('reasoning: a capped step asks for its budget', async () => {
+test('thinking as effort, never a budget, the room on top', async () => {
   let seen: ConverseInput | undefined;
   const caller = bedrockCaller(async (input) => {
     seen = input;
@@ -58,11 +60,13 @@ test('reasoning: a capped step asks for its budget', async () => {
   }, PROFILES);
   await caller({ model: 'claude-sonnet-5-5', reasoningCap: 1024, maxOutputTokens: 500 }, prompt, false);
   assert.equal(seen?.modelId, 'profile-sonnet');
-  assert.deepEqual(seen?.additionalModelRequestFields, { thinking: { type: 'enabled', budget_tokens: 1024 } });
-  assert.equal(seen?.inferenceConfig.maxTokens, 1524);
-  assert.equal(tokensFor({ model: 'claude-sonnet-5-5', reasoningCap: 1024, maxOutputTokens: 500 }), 1524);
-  assert.equal(tokensFor({ model: 'claude-haiku-5-5', maxOutputTokens: 200 }), 200);
-  assert.equal(tokensFor({ model: 'claude-haiku-5-5', reasoningCap: 0, maxOutputTokens: 200 }), 200);
+  assert.deepEqual(seen?.additionalModelRequestFields, { output_config: { effort: 'medium' }, thinking: { type: 'adaptive' } });
+  assert.equal(JSON.stringify(seen).includes('budget'), false);
+  assert.equal(seen?.inferenceConfig.maxTokens, 500 + THINKING_ROOM);
+  await caller({ model: 'claude-haiku-5-5', maxOutputTokens: 200 }, prompt, false);
+  assert.deepEqual(seen?.additionalModelRequestFields, { output_config: { effort: 'low' }, thinking: { type: 'disabled' } });
+  assert.equal(tokensFor({ model: 'claude-sonnet-5-5', reasoningCap: 1024, maxOutputTokens: 500 }), 500 + THINKING_ROOM);
+  assert.equal(tokensFor({ model: 'claude-haiku-5-5', maxOutputTokens: 200 }), 200 + THINKING_ROOM);
 });
 
 test('what fails, with a code and never a word', async () => {
```

### Task 4 · Server: each live step's system prompt, the live entries, the setups

`systemOf`, `liveEntry` and `setupsFrom` in `steps-table.ts` (Part 1 item 4). Tests first: five in
`steps-table.test.ts`, two of them on Draft 2's own table and files (A and B compose; only they run live; setup A all
Opus, setup B its own models). Expected after: `ℹ tests 380`, `ℹ fail 0`.

```diff
diff --git a/server/src/steps-table.ts b/server/src/steps-table.ts
index 94eaf32..3a7c19a 100644
--- a/server/src/steps-table.ts
+++ b/server/src/steps-table.ts
@@ -8,7 +8,7 @@
 // interface's steps each entry belongs to waits for the orchestration (the
 // plan's question 30).
 import { readFileSync } from 'node:fs';
-import { LETTER_STEPS, type Step } from './models.ts';
+import { LETTER_STEPS, type ModelChoice, type Setup, STAND_INS, STEPS, type Step } from './models.ts';
 
 /** The table's file name in the instructions folder. */
 export const TABLE = 'steps.json';
@@ -138,3 +138,53 @@ export const PREFACES: Readonly<Record<Role, string>> = Object.freeze({
 export function filesFor(step: TableStep): readonly string[] {
   return [PREFACES[step.role], step.system];
 }
+
+/** The mark in an instruction file where its preface goes: the preface's file name in angle brackets. */
+export const markOf = (file: string): string => `\u27e8${file}\u27e9`;
+
+/** Any mark of a build-time insert, the preface's included. */
+const MARK = /\u27e8[^\u27e9]*\u27e9/;
+
+/**
+ * [step]'s system prompt as one text (D179; the plan's question 4): its
+ * instruction file with its role's preface put where the file marks it,
+ * exactly once. A file with no such mark, or with any other mark left (a
+ * build-time insert not built yet), is refused: never a model given half its
+ * instructions. Nothing is written here; only the copied files are joined.
+ */
+export function systemOf(step: TableStep, read: (file: string) => string): string {
+  const preface = PREFACES[step.role];
+  const parts = read(step.system).split(markOf(preface));
+  if (parts.length !== 2) throw new Error('no-preface-mark');
+  const text = parts.join(read(preface));
+  if (MARK.test(text)) throw new Error('inserts');
+  return text;
+}
+
+/** The one table entry [step] runs live, or undefined: one entry, run in Cohort 0, with no inserts. */
+export function liveEntry(step: Step, table: readonly TableStep[]): TableStep | undefined {
+  const runs: readonly string[] = STEP_RUNS[step];
+  if (runs.length !== 1) return undefined;
+  const entry = table.find((t) => t.id === runs[0]);
+  return entry !== undefined && entry.cohort0 && entry.inserts === 0 ? entry : undefined;
+}
+
+/**
+ * The two setups of [table] (head's message 35; D179): each step that runs
+ * one entry live takes that entry's model, thinking budget and output cap in
+ * the setup; every other step keeps its stand-in.
+ */
+export function setupsFrom(table: readonly TableStep[]): Readonly<Record<'A' | 'B', Setup>> {
+  const setup = (which: 'A' | 'B'): Setup =>
+    Object.freeze(
+      Object.fromEntries(
+        STEPS.map((step): [Step, ModelChoice] => {
+          const entry = liveEntry(step, table);
+          if (entry === undefined) return [step, Object.freeze({ model: STAND_INS[step] })];
+          const s = entry.setups[which];
+          return [step, Object.freeze({ model: s.model, reasoningCap: s.thinkingBudget, maxOutputTokens: entry.maxOutputTokens })];
+        }),
+      ) as Record<Step, ModelChoice>,
+    );
+  return Object.freeze({ A: setup('A'), B: setup('B') });
+}
diff --git a/server/test/steps-table.test.ts b/server/test/steps-table.test.ts
index 6fec69e..dfc1398 100644
--- a/server/test/steps-table.test.ts
+++ b/server/test/steps-table.test.ts
@@ -4,13 +4,26 @@
 // reasoning budgets, and its output cap. Made-up tables only here; the last
 // test reads the copied one. No model is called (MODELS_LIVE stays false).
 import assert from 'node:assert/strict';
-import { existsSync, mkdtempSync, readdirSync, writeFileSync } from 'node:fs';
+import { existsSync, mkdtempSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
 import { tmpdir } from 'node:os';
 import { join } from 'node:path';
 import { pathToFileURL } from 'node:url';
 import { test } from 'node:test';
-import { LETTER_STEPS, STEPS } from '../src/models.ts';
-import { CLAUDE_MODELS, PREFACES, STEP_RUNS, TABLE, filesFor, parseTable, readTable, takesInstructions } from '../src/steps-table.ts';
+import { LETTER_STEPS, STAND_INS, STEPS } from '../src/models.ts';
+import {
+  CLAUDE_MODELS,
+  PREFACES,
+  STEP_RUNS,
+  TABLE,
+  filesFor,
+  liveEntry,
+  markOf,
+  parseTable,
+  readTable,
+  setupsFrom,
+  systemOf,
+  takesInstructions,
+} from '../src/steps-table.ts';
 
 const setup = (model = 'claude-opus-5-5', budget = 0) => ({ model, thinking_budget: budget });
 const step = (id: string, over: Record<string, unknown> = {}) => ({
@@ -154,3 +167,78 @@ test("build-time inserts are counted; none when the field is absent", () => {
   assert.ok(real.find((s) => s.id === 'D')!.inserts > 0);
   assert.equal(real.find((s) => s.id === 'A')!.inserts, 0);
 });
+
+const files = (map: Record<string, string>) => (name: string): string => {
+  const text = map[name];
+  if (text === undefined) throw new Error('no-file');
+  return text;
+};
+
+test("a system prompt: the preface put where its mark stands", () => {
+  const [a] = parseTable(table(step('A', { role: 'data' })));
+  assert.ok(a !== undefined);
+  assert.equal(markOf('_preface-data.md'), '\u27e8_preface-data.md\u27e9');
+  const read = files({ 'A.md': `${markOf('_preface-data.md')}\n\nTASK one.`, '_preface-data.md': 'PREFACE.' });
+  assert.equal(systemOf(a, read), 'PREFACE.\n\nTASK one.');
+});
+
+test('no preface mark, two marks, or another mark left: refused', () => {
+  const [a] = parseTable(table(step('A', { role: 'data' })));
+  assert.ok(a !== undefined);
+  const mark = markOf('_preface-data.md');
+  const run = (text: string) => () => systemOf(a, files({ 'A.md': text, '_preface-data.md': 'P' }));
+  assert.throws(run('TASK.'), /no-preface-mark/);
+  assert.throws(run(`${mark} ${mark}`), /no-preface-mark/);
+  assert.throws(run(`${markOf('_preface-composing.md')} TASK.`), /no-preface-mark/);
+  assert.throws(run(`${mark} TASK ${markOf('W1 Must')}`), /inserts/);
+});
+
+test("Draft 2's A and B compose; only they run live", () => {
+  const here = new URL('../instructions/', import.meta.url);
+  const real = readTable(here);
+  const read = (f: string) => readFileSync(new URL(f, here), 'utf8');
+  for (const step of ['mirror', 'correction'] as const) {
+    const entry = liveEntry(step, real);
+    assert.ok(entry !== undefined);
+    const text = systemOf(entry, read);
+    assert.ok(text.startsWith(read('_preface-data.md')));
+    assert.ok(text.endsWith(read(entry.system).split('\u27e9')[1] ?? 'x'));
+  }
+  assert.equal(liveEntry('mirror', real)?.id, 'A');
+  assert.equal(liveEntry('correction', real)?.id, 'B');
+  for (const step of ['opening', 'readings', 'checks', 'scenery', 'recurrence', 'reflection'] as const) {
+    assert.equal(liveEntry(step, real), undefined);
+  }
+});
+
+test('live: one Cohort 0 entry, no inserts', () => {
+  const steps = parseTable(
+    table(step('A', { role: 'data' }), step('B', { role: 'data', cohort_0: false }), step('C', { role: 'data', inserts_at_build: ['x'] })),
+  );
+  assert.equal(liveEntry('mirror', steps)?.id, 'A');
+  assert.equal(liveEntry('correction', steps), undefined);
+  assert.equal(liveEntry('C', steps), undefined);
+  assert.equal(liveEntry('D', steps), undefined);
+  assert.equal(liveEntry('readings', steps), undefined);
+});
+
+test("Draft 2's setups: A all Opus, B its own", () => {
+  const real = readTable(new URL('../instructions/', import.meta.url));
+  const { A, B } = setupsFrom(real);
+  assert.deepEqual(A.mirror, { model: 'claude-opus-5-5', reasoningCap: 0, maxOutputTokens: 300 });
+  assert.deepEqual(B.mirror, { model: 'claude-haiku-5-5', reasoningCap: 0, maxOutputTokens: 300 });
+  assert.deepEqual(A.correction, { model: 'claude-opus-5-5', reasoningCap: 0, maxOutputTokens: 500 });
+  assert.deepEqual(B.correction, { model: 'claude-haiku-5-5', reasoningCap: 0, maxOutputTokens: 500 });
+  for (const s of STEPS) {
+    const entry = liveEntry(s, real);
+    if (entry === undefined) {
+      assert.deepEqual(A[s], { model: STAND_INS[s] });
+      assert.deepEqual(B[s], { model: STAND_INS[s] });
+    } else {
+      assert.equal(A[s].model, 'claude-opus-5-5');
+      assert.equal(B[s].model, entry.setups.B.model);
+      assert.equal(B[s].reasoningCap, entry.setups.B.thinkingBudget);
+    }
+  }
+  assert.ok(Object.isFrozen(A) && Object.isFrozen(A.mirror));
+});
```

### Task 5 · Infra: the Cohort 0 server, a second stack of the same code

`ServerStack` takes `deployment`; `SoulDreamsServer` stays the testers' (`testers`: its grants and its one variable
unchanged, so its template is the same); `SoulDreamsCohort0` (`cohort0`) has the same resources, its own, its role
reading its own beta key, Soniox's, BFL's and Anthropic's keys, and `SOULDREAMS_DEPLOYMENT=cohort0` beside
`FEEDBACK_BUCKET`. Tests first: three in `stack.test.ts` (synthesized in a second `App`), and the image trial's stack
list now names both server stacks. Expected after: `ℹ tests 383`, `ℹ fail 0`.

```diff
diff --git a/server/infra/app.ts b/server/infra/app.ts
index 618f0cd..1ec829d 100644
--- a/server/infra/app.ts
+++ b/server/infra/app.ts
@@ -1,5 +1,5 @@
-// The CDK app, run by cdk.json. `npm run build` first: the stack takes
-// its code from dist/src. The image trial's stack exists only when the
+// The CDK app, run by cdk.json. `npm run build` first: the stacks take
+// their code from dist/src. The image trial's stack exists only when the
 // owner passes `-c imageTrial=...` (docs/plans/image-trial.md).
 import { fileURLToPath } from 'node:url';
 import { App } from 'aws-cdk-lib';
@@ -9,10 +9,11 @@ import { ServerStack } from './stack.ts';
 
 const app = new App();
 const account = pickAccount(app.node.tryGetContext('account'), process.env['CDK_DEFAULT_ACCOUNT']);
-new ServerStack(app, 'SoulDreamsServer', {
-  account,
-  codeDir: fileURLToPath(new URL('../dist/src/', import.meta.url)),
-});
+const codeDir = fileURLToPath(new URL('../dist/src/', import.meta.url));
+new ServerStack(app, 'SoulDreamsServer', { account, codeDir, deployment: 'testers' });
+// The Cohort 0 server (D180): SoulDreams Dev and the founder's app; the
+// only deployment that may reach Anthropic's API.
+new ServerStack(app, 'SoulDreamsCohort0', { account, codeDir, deployment: 'cohort0' });
 if (app.node.tryGetContext('imageTrial') !== undefined) {
   new ImageTrialStack(app, 'SoulDreamsImageTrial', {
     account,
diff --git a/server/infra/stack.ts b/server/infra/stack.ts
index 67060c5..3f9599a 100644
--- a/server/infra/stack.ts
+++ b/server/infra/stack.ts
@@ -4,7 +4,9 @@
 // its logs kept 7 days, with no access logs, no tracing and no identifier;
 // its one variable is the feedback bucket's name. It reads three
 // SecureStrings the owner makes, and puts feedback in its bucket, and
-// nothing else. No
+// nothing else. The same stack, deployed a second time as the Cohort 0
+// server (D180), has its own function URL, bucket, logs and beta key, a
+// second variable naming it, and alone may read Anthropic's key. No
 // reserved concurrency yet (D71 Q12: the account's quota must allow it
 // first; a first-deploy checklist line returns it).
 //
@@ -21,7 +23,7 @@ import * as logs from 'aws-cdk-lib/aws-logs';
 import * as s3 from 'aws-cdk-lib/aws-s3';
 import type { Construct } from 'constructs';
 import { FEEDBACK_BUCKET_VARIABLE } from '../src/feedback.ts';
-import { PARAMETERS } from '../src/parameter-names.ts';
+import { type Deployment, DEPLOYMENT_VARIABLE, PARAMETERS_OF } from '../src/parameter-names.ts';
 
 export const REGION = 'eu-north-1';
 
@@ -30,6 +32,8 @@ export interface ServerStackProps {
   readonly account: string | undefined;
   /** The compiled code, dist/src. */
   readonly codeDir: string;
+  /** Which deployment (D180): the testers' server, or the Cohort 0 server. */
+  readonly deployment: Deployment;
 }
 
 export class ServerStack extends Stack {
@@ -49,12 +53,12 @@ export class ServerStack extends Stack {
       assumedBy: new iam.ServicePrincipal('lambda.amazonaws.com'),
     });
     logGroup.grantWrite(role);
-    // The three keys, by name, and their decryption through Parameter Store
-    // only (D69).
+    // Its own keys, by name, and their decryption through Parameter Store
+    // only (D69; D180).
     role.addToPrincipalPolicy(
       new iam.PolicyStatement({
         actions: ['ssm:GetParameter'],
-        resources: PARAMETERS.map((name) =>
+        resources: PARAMETERS_OF[props.deployment].map((name) =>
           this.formatArn({ service: 'ssm', resource: 'parameter', resourceName: name.slice(1) }),
         ),
       }),
@@ -92,7 +96,10 @@ export class ServerStack extends Stack {
       // A cold start, then Parameter Store, then Soniox or S3 (D71 Q20); a
       // painting waits for BFL up to 30 seconds, each request up to 10 (D162).
       timeout: Duration.seconds(60),
-      environment: { [FEEDBACK_BUCKET_VARIABLE]: feedback.bucketName },
+      environment: {
+        [FEEDBACK_BUCKET_VARIABLE]: feedback.bucketName,
+        ...(props.deployment === 'cohort0' ? { [DEPLOYMENT_VARIABLE]: 'cohort0' } : {}),
+      },
     });
     const url = fn.addFunctionUrl({ authType: lambda.FunctionUrlAuthType.NONE });
     // The owner reads the address after the deploy, for app/lib/core/hosts.dart.
diff --git a/server/test/image-trial-stack.test.ts b/server/test/image-trial-stack.test.ts
index 139b71f..161e829 100644
--- a/server/test/image-trial-stack.test.ts
+++ b/server/test/image-trial-stack.test.ts
@@ -358,6 +358,6 @@ function stacksOf(context: Record<string, unknown>): string[] {
 }
 
 test('the app makes the trial only when asked', () => {
-  assert.deepEqual(stacksOf({}), ['SoulDreamsServer']);
-  assert.deepEqual(stacksOf({ imageTrial: 'both' }), ['SoulDreamsImageTrial', 'SoulDreamsServer']);
+  assert.deepEqual(stacksOf({}), ['SoulDreamsCohort0', 'SoulDreamsServer']);
+  assert.deepEqual(stacksOf({ imageTrial: 'both' }), ['SoulDreamsCohort0', 'SoulDreamsImageTrial', 'SoulDreamsServer']);
 });
diff --git a/server/test/stack.test.ts b/server/test/stack.test.ts
index 6e9e505..6969201 100644
--- a/server/test/stack.test.ts
+++ b/server/test/stack.test.ts
@@ -13,6 +13,7 @@ const app = new App({ context: { 'aws:cdk:version-reporting': true } });
 const stack = new ServerStack(app, 'Test', {
   account: undefined,
   codeDir: fileURLToPath(new URL('../dist/src/', import.meta.url)),
+  deployment: 'testers',
 });
 const template = Template.fromStack(stack);
 
@@ -215,3 +216,39 @@ test('cdk.json switches off the three reports', () => {
   assert.equal(cdk.context['cli-telemetry'], false);
   assert.equal(cdk.app, 'node infra/app.ts');
 });
+
+// The Cohort 0 server (D180): the same stack, its own variable, and the only
+// role that may read Anthropic's key.
+const cohort0 = Template.fromStack(
+  new ServerStack(new App({ context: { 'aws:cdk:version-reporting': true } }), 'TestCohort0', {
+    account: undefined,
+    codeDir: fileURLToPath(new URL('../dist/src/', import.meta.url)),
+    deployment: 'cohort0',
+  }),
+);
+const grants = (t: Template): unknown => {
+  const policy = Object.values(t.findResources('AWS::IAM::Policy'))[0] as { Properties: { PolicyDocument: { Statement: Record<string, unknown>[] } } };
+  return policy.Properties.PolicyDocument.Statement.find((s) => s['Action'] === 'ssm:GetParameter')?.['Resource'];
+};
+const arn = (name: string) => ({
+  'Fn::Join': ['', ['arn:', { Ref: 'AWS::Partition' }, ':ssm:eu-north-1:', { Ref: 'AWS::AccountId' }, `:parameter/souldreams/${name}`]],
+});
+
+test('the Cohort 0 server: the same resources, its own', () => {
+  const types = (t: Template) => Object.values(t.toJSON()['Resources'] as Record<string, Resource>).map((r) => r.Type).sort();
+  assert.deepEqual(types(cohort0), types(template));
+});
+
+test("the Cohort 0 server's keys: its own beta key, and Anthropic's", () => {
+  assert.deepEqual(grants(cohort0), ['cohort0/beta-key', 'soniox-key', 'bfl-key', 'anthropic-key'].map(arn));
+  assert.deepEqual(grants(template), ['beta-key', 'soniox-key', 'bfl-key'].map(arn));
+});
+
+test('the Cohort 0 server names itself; the testers one sets nothing', () => {
+  const variables = (t: Template) =>
+    (Object.values(t.findResources('AWS::Lambda::Function'))[0] as { Properties: { Environment: { Variables: Record<string, unknown> } } })
+      .Properties.Environment.Variables;
+  assert.deepEqual(Object.keys(variables(cohort0)).sort(), ['FEEDBACK_BUCKET', 'SOULDREAMS_DEPLOYMENT']);
+  assert.equal(variables(cohort0)['SOULDREAMS_DEPLOYMENT'], 'cohort0');
+  assert.deepEqual(Object.keys(variables(template)), ['FEEDBACK_BUCKET']);
+});
```

### Task 6 · Server: the mirror reads step A's answer, its splits alone, recordings from 1

`mirrorNight` takes an answer of splits alone as A's (head's message 46); one with neither, or another key, still
fails. `splitsOf` reads A's `recording` from 1, in the order sent (head's message 47), and hands each split to the phone
as its place, from 0; 0 or past the last recording is dropped. Tests first: three in `opening.test.ts` and the existing
splits tests restated in A's numbers (the phone's expectations unchanged); the telling's test in `scripts.test.ts`
gives A's 1. Expected after: `ℹ tests 386`, `ℹ fail 0`.

```diff
diff --git a/server/src/opening.ts b/server/src/opening.ts
index 30591d1..7b06f82 100644
--- a/server/src/opening.ts
+++ b/server/src/opening.ts
@@ -106,7 +106,8 @@ export function parseMirrored(text: string, count: number): string[] | null {
  * Step A's split of one recording into its dreams (D174; head's message
  * 39): the first words of each dream after the first, verbatim. The phone
  * finds each phrase in the words it sent and cuts before it; the server
- * only checks the shape and passes them on.
+ * only checks the shape and passes them on. [recording] is the place in the
+ * phone's list, from 0.
  */
 export interface Split {
   readonly recording: number;
@@ -115,16 +116,17 @@ export interface Split {
 
 const SPLIT_KEYS = ['recording', 'starts'].join();
 
-const splitOf = (x: unknown, count: number): x is Split => {
-  if (typeof x !== 'object' || x === null || Object.keys(x).sort().join() !== SPLIT_KEYS) return false;
+/**
+ * A's split as the phone takes it, or null: A counts the night's recordings
+ * from 1, in the order they are sent (head's message 47, as B's dream numbers
+ * do), so its recording n is the phone's place n - 1.
+ */
+const splitOf = (x: unknown, count: number): Split | null => {
+  if (typeof x !== 'object' || x === null || Object.keys(x).sort().join() !== SPLIT_KEYS) return null;
   const { recording, starts } = x as Record<string, unknown>;
-  return (
-    Number.isInteger(recording) &&
-    (recording as number) >= 0 &&
-    (recording as number) < count &&
-    Array.isArray(starts) &&
-    starts.every((k) => typeof k === 'string')
-  );
+  if (!Number.isInteger(recording) || (recording as number) < 1 || (recording as number) > count) return null;
+  if (!Array.isArray(starts) || !starts.every((k) => typeof k === 'string')) return null;
+  return { recording: (recording as number) - 1, starts: starts as string[] };
 };
 
 /**
@@ -134,7 +136,7 @@ const splitOf = (x: unknown, count: number): x is Split => {
  */
 export function splitsOf(text: string, count: number): Split[] {
   const splits = mirroredOf(text)?.['splits'];
-  return Array.isArray(splits) ? splits.filter((x): x is Split => splitOf(x, count)) : [];
+  return Array.isArray(splits) ? splits.map((x) => splitOf(x, count)).filter((x): x is Split => x !== null) : [];
 }
 
 const NEXT_KEYS = ['image', 'kind', 'line'].join();
@@ -158,7 +160,12 @@ export interface Mirrored {
 /** Mirrors one night: the mirror step, through [ask]; an answer not of the night fails. */
 export async function mirrorNight(instructions: readonly Instruction[], request: MirrorRequest, ask: Ask): Promise<Mirrored> {
   const { text, call } = await ask('mirror', promptOf(instructions, request));
-  const dreams = parseMirrored(text, request.dreams.length);
+  // Step A answers its splits alone (Draft 2's A.md OUTPUT; D179, the
+  // plan's question 5): its read-back is the kept text as sent, which the
+  // phone cuts. A stand-in that hands the dreams back is read as before.
+  const answer = mirroredOf(text);
+  const splitsAlone = answer !== undefined && !('dreams' in answer) && 'splits' in answer;
+  const dreams = splitsAlone ? [...request.dreams] : parseMirrored(text, request.dreams.length);
   if (dreams === null) throw new Error('mirror-unreadable');
   return { dreams, splits: splitsOf(text, request.dreams.length), usage: [call] };
 }
diff --git a/server/test/opening.test.ts b/server/test/opening.test.ts
index fb5e7bd..d229d38 100644
--- a/server/test/opening.test.ts
+++ b/server/test/opening.test.ts
@@ -60,30 +60,43 @@ test("the mirror's answer: as many dreams, none blank, or null", () => {
 
 // Step A's splits (D174; head's message 39): each later dream's first
 // words, verbatim, passed through when well shaped, every one dropped when
-// any is not; never a failure.
-const SPLIT = [{ recording: 1, starts: ['a red door', 'then a field of snow'] }];
+// any is not; never a failure. A counts its recordings from 1, in the order
+// sent (head's message 47); the phone's are its list's places, from 0, so
+// the server hands each split on one place lower.
+const SPLIT = [{ recording: 2, starts: ['a red door', 'then a field of snow'] }];
+const PHONE_SPLIT = [{ recording: 1, starts: ['a red door', 'then a field of snow'] }];
 test("the mirror's splits: phrases passed through, the dreams kept", () => {
   const text = JSON.stringify({ dreams: ['x', 'y'], splits: SPLIT });
   assert.deepEqual(parseMirrored(text, 2), ['x', 'y']);
-  assert.deepEqual(splitsOf(text, 2), SPLIT);
+  assert.deepEqual(splitsOf(text, 2), PHONE_SPLIT);
   assert.deepEqual(splitsOf(JSON.stringify({ dreams: ['x', 'y'], splits: [] }), 2), []);
   assert.deepEqual(splitsOf(JSON.stringify({ dreams: ['x', 'y'] }), 2), []);
 });
 
+test("A's recording 1 is the first sent, 2 the second", () => {
+  const at = (recording: number) => JSON.stringify({ splits: [{ recording, starts: ['a b'] }] });
+  assert.deepEqual(splitsOf(at(1), 2), [{ recording: 0, starts: ['a b'] }]);
+  assert.deepEqual(splitsOf(at(2), 2), [{ recording: 1, starts: ['a b'] }]);
+  assert.deepEqual(splitsOf(at(0), 2), []);
+  assert.deepEqual(splitsOf(at(3), 2), []);
+  assert.deepEqual(splitsOf(at(1), 1), [{ recording: 0, starts: ['a b'] }]);
+});
+
 test('a malformed split is dropped alone, never the mirror', () => {
   const at = (s: unknown): string => JSON.stringify({ dreams: ['x', 'y'], splits: s });
-  const good = { recording: 1, starts: ['a red door'] };
+  const good = { recording: 2, starts: ['a red door'] };
+  const handed = { recording: 1, starts: ['a red door'] };
   for (const bad of ['x', null, {}, 1]) {
     assert.deepEqual(splitsOf(at(bad), 2), [], JSON.stringify(bad));
     assert.deepEqual(parseMirrored(at(bad), 2), ['x', 'y'], JSON.stringify(bad));
   }
-  for (const bad of [null, 1, 'x', [], { recording: 2, starts: ['a b'] }, { recording: -1, starts: ['a b'] },
-    { recording: 0.5, starts: ['a b'] }, { recording: '0', starts: ['a b'] }, { recording: 0 }, { starts: ['a b'] },
-    { recording: 0, starts: 'a b' }, { recording: 0, starts: [3] }, { recording: 0, starts: [null] },
-    { recording: 0, after_char: [3] }, { recording: 0, starts: ['a b'], after_char: [3] },
-    { recording: 0, starts: ['a b'], text: 'x' }]) {
-    assert.deepEqual(splitsOf(at([bad, good]), 2), [good], JSON.stringify(bad));
-    assert.deepEqual(splitsOf(at([good, bad]), 2), [good], JSON.stringify(bad));
+  for (const bad of [null, 1, 'x', [], { recording: 3, starts: ['a b'] }, { recording: 0, starts: ['a b'] },
+    { recording: -1, starts: ['a b'] }, { recording: 1.5, starts: ['a b'] }, { recording: '1', starts: ['a b'] },
+    { recording: 1 }, { starts: ['a b'] }, { recording: 1, starts: 'a b' }, { recording: 1, starts: [3] },
+    { recording: 1, starts: [null] }, { recording: 1, after_char: [3] }, { recording: 1, starts: ['a b'], after_char: [3] },
+    { recording: 1, starts: ['a b'], text: 'x' }]) {
+    assert.deepEqual(splitsOf(at([bad, good]), 2), [handed], JSON.stringify(bad));
+    assert.deepEqual(splitsOf(at([good, bad]), 2), [handed], JSON.stringify(bad));
     assert.deepEqual(parseMirrored(at([bad, good]), 2), ['x', 'y'], JSON.stringify(bad));
   }
   assert.deepEqual(splitsOf('x', 2), []);
@@ -92,8 +105,11 @@ test('a malformed split is dropped alone, never the mirror', () => {
 // Head's message 41: a failing start is the phone's to ignore, and a
 // recording with no starts is no split; the server keeps both as given.
 test('blank starts and an empty list are passed on', () => {
-  const given = [{ recording: 0, starts: [] }, { recording: 1, starts: ['', ' ', 'a field'] }];
-  assert.deepEqual(splitsOf(JSON.stringify({ dreams: ['x', 'y'], splits: given }), 2), given);
+  const given = [{ recording: 1, starts: [] }, { recording: 2, starts: ['', ' ', 'a field'] }];
+  assert.deepEqual(splitsOf(JSON.stringify({ dreams: ['x', 'y'], splits: given }), 2), [
+    { recording: 0, starts: [] },
+    { recording: 1, starts: ['', ' ', 'a field'] },
+  ]);
 });
 
 test("the mirror's stand-in hands each dream back word for word", async () => {
@@ -121,10 +137,30 @@ test("a night mirrored: the model's splits passed through, unread", async () =>
     text: JSON.stringify({ dreams: request.dreams, splits: SPLIT }),
     call: { step, model: 'stand-in-mirror', cost: 0, ...ZERO },
   }));
-  assert.deepEqual(got.splits, SPLIT);
+  assert.deepEqual(got.splits, PHONE_SPLIT);
   assert.deepEqual(got.dreams, request.dreams);
 });
 
+test("step A's answer, splits alone: the dreams are those sent", async () => {
+  const request = { lang: 'en' as const, dreams: ['A red door.', 'A field.'] };
+  const answer = (text: string) => async () => ({ text, call: { step: 'mirror' as const, model: 'claude-opus-5-5' as const, cost: 0, ...ZERO } });
+  const got = await mirrorNight([], request, answer(JSON.stringify({ splits: SPLIT })));
+  assert.deepEqual(got.dreams, request.dreams);
+  assert.notEqual(got.dreams, request.dreams);
+  assert.deepEqual(got.splits, PHONE_SPLIT);
+  const none = await mirrorNight([], request, answer(JSON.stringify({ splits: [] })));
+  assert.deepEqual(none.dreams, request.dreams);
+  assert.deepEqual(none.splits, []);
+});
+
+test('neither dreams nor splits, or another key: the mirror fails', async () => {
+  const request = { lang: 'en' as const, dreams: ['a'] };
+  for (const text of ['{}', JSON.stringify({ splits: [], more: 1 }), JSON.stringify({ starts: [] }), 'splits']) {
+    const ask = async () => ({ text, call: { step: 'mirror' as const, model: 'stand-in' as const, cost: 0, ...ZERO } });
+    await assert.rejects(mirrorNight([], request, ask), /mirror-unreadable/, text);
+  }
+});
+
 test('a mirror answer not of the night fails it', async () => {
   const ask = async () => ({
     text: JSON.stringify({ dreams: ['x', 'y'] }),
diff --git a/server/test/scripts.test.ts b/server/test/scripts.test.ts
index 40bb4d5..24b2ae9 100644
--- a/server/test/scripts.test.ts
+++ b/server/test/scripts.test.ts
@@ -171,7 +171,8 @@ test("the telling's expected phrases: each once, after a space, in order", () =>
     assert.match(told[at - 1]!, /\s/);
     from = at;
   }
-  assert.deepEqual(splitsOf(JSON.stringify({ dreams: [told], splits: [{ recording: 0, starts: TELLING_STARTS }] }), 1), [
+  // A names the one recording 1; the phone takes it as its first, place 0 (head's message 47).
+  assert.deepEqual(splitsOf(JSON.stringify({ dreams: [told], splits: [{ recording: 1, starts: TELLING_STARTS }] }), 1), [
     { recording: 0, starts: TELLING_STARTS },
   ]);
 });
```

### Task 7 · Server: each deployment wired; the one setting

`DoorDeps.betaKeyParameter` (the door reads its deployment's own beta key; the testers' when none). `COHORT0_MODELS`
(`'stand-in'`) and its type in `models.ts`. `wire` reads its deployment from its variables; only the Cohort 0 server
with the setting on builds the Anthropic caller and the composed instructions (Part 1 item 7); a last parameter for
tests (`Cohort0Wiring`: the setting, Anthropic's send, the table). Tests first: one in `door.test.ts`, seven in
`handler.test.ts` (the testers' server never reaches Anthropic whatever the setting, and refuses the Cohort 0 server's
beta key; the Cohort 0 server refuses the testers' key; off: stand-ins, nothing sent, the table unread; on: the mirror
calls Opus with A composed and US prices, the correction B alone, an unwired step keeps its stand-in, a 529 is a 502
with its code logged). Expected after: `ℹ tests 394`, `ℹ fail 0`.

```diff
diff --git a/server/src/door.ts b/server/src/door.ts
index b4b724d..9ee9a05 100644
--- a/server/src/door.ts
+++ b/server/src/door.ts
@@ -60,6 +60,8 @@ export interface DoorDeps {
   /** What the dreamer said at the mirror as operations, and the call (step B). */
   readonly correctNight: (request: CorrectionRequest) => Promise<Corrected>;
   readonly now: () => Date;
+  /** The beta key's name in Parameter Store: this deployment's own (D180); the testers' server's when none. */
+  readonly betaKeyParameter?: string;
 }
 
 const BEARER = 'Bearer ';
@@ -110,7 +112,7 @@ async function checkBetaKey(event: DoorEvent, deps: DoorDeps): Promise<Reply | u
   }
   let betaKey: string;
   try {
-    betaKey = await deps.readParameter(BETA_KEY_PARAMETER);
+    betaKey = await deps.readParameter(deps.betaKeyParameter ?? BETA_KEY_PARAMETER);
   } catch {
     safeLog('parameterFailed');
     return { statusCode: 500 };
diff --git a/server/src/handler.ts b/server/src/handler.ts
index b319e34..4b2c6c1 100644
--- a/server/src/handler.ts
+++ b/server/src/handler.ts
@@ -7,7 +7,15 @@
 // instructions read once from the folder beside the code, each step only
 // its own letter's (steps.ts; the mirror A, the correction B, each a step of its own), the
 // status logged once;
-// and to Black Forest Labs for the painting ([send], [clock]). What it
+// and to Black Forest Labs for the painting ([send], [clock]). The same
+// code runs as two deployments (D180): the testers' server, which never
+// reaches Anthropic, and the Cohort 0 server, named by its Lambda variable,
+// which answers to its own beta key and, where the one setting
+// COHORT0_MODELS turns Anthropic on, has each step that runs one entry of
+// the table live (steps-table.ts liveEntry: today the mirror, A, and the
+// correction, B) call its model in the setup in force through Anthropic's
+// API, with its system prompt composed from the table, Anthropic's key and
+// its prices; every other step keeps its stand-in. What it
 // decides is in door.ts, feedback.ts, reading.ts, painting.ts, opening.ts,
 // turns.ts, reflection.ts, correction.ts and models.ts.
 import { correctNight, standInCorrectionCaller } from './correction.ts';
@@ -22,10 +30,16 @@ import {
   instructionsStatus,
   readInstructions,
 } from './instructions.ts';
+import { anthropicCaller, type AnthropicSend, anthropicPrices, fetchSend as anthropicFetch, GEO } from './anthropic.ts';
 import { readParameter } from './parameters.ts';
+import { ANTHROPIC_KEY_PARAMETER, BETA_KEY_OF, deploymentOf } from './parameter-names.ts';
 import {
+  ACTIVE,
   type Caller,
+  CLAUDE_NAMES,
   callModel,
+  type Cohort0Models,
+  COHORT0_MODELS,
   type ModelName,
   MODELS_LIVE,
   PROMPT_CACHING,
@@ -41,7 +55,14 @@ import { reflectNight, standInReflectionCaller } from './reflection.ts';
 import { safeLog } from './safe-log.ts';
 import { requestTemporaryKey } from './soniox.ts';
 import { LETTERS, checkLetters, instructionsFor } from './steps.ts';
-import { takesInstructions } from './steps-table.ts';
+import { liveEntry, readTable, setupsFrom, systemOf, type TableStep, takesInstructions } from './steps-table.ts';
+
+/** What the Cohort 0 server needs besides the rest (D179, D180): the one setting, Anthropic's way of sending, the table. */
+export interface Cohort0Wiring {
+  readonly models: Cohort0Models;
+  readonly send: AnthropicSend;
+  readonly table: () => readonly TableStep[];
+}
 
 /** The door, wired: [env] names the feedback bucket, [put] sends to it. */
 export function wire(
@@ -61,6 +82,7 @@ export function wire(
   clock: Clock = realClock,
   letters: Readonly<Partial<Record<string, Step>>> = LETTERS,
   status: () => InstructionsStatus = () => instructionsStatus(INSTRUCTIONS),
+  cohort0: Cohort0Wiring = { models: COHORT0_MODELS, send: anthropicFetch, table: () => readTable(INSTRUCTIONS) },
 ) {
   checkLetters(letters);
   let held: readonly Instruction[] | undefined;
@@ -79,16 +101,49 @@ export function wire(
       live: MODELS_LIVE,
       instructed: takesInstructions,
     });
+  const lettered = (step: Step): readonly Instruction[] => instructionsFor(step, all(), letters);
+  // Only the Cohort 0 server, with the setting on, ever builds Anthropic's
+  // caller (D180); the testers' server never does, whatever the setting.
+  const deployment = deploymentOf(env);
+  const anthropic = deployment === 'cohort0' && cohort0.models === 'anthropic';
+  let table: readonly TableStep[] | undefined;
+  const tableOf = (): readonly TableStep[] => (table ??= cohort0.table());
+  const live = (): { asking: Ask; of: (step: Step) => readonly Instruction[] } => {
+    const claude = anthropicCaller(cohort0.send, () => read(ANTHROPIC_KEY_PARAMETER), GEO);
+    const liveCallers = { ...callers, ...Object.fromEntries(CLAUDE_NAMES.map((name) => [name, claude])) };
+    const file = (name: string): string => {
+      const found = all().find((i) => i.name === name);
+      if (found === undefined) throw new Error('no-file');
+      return found.text;
+    };
+    return {
+      asking: (step, prompt) =>
+        callModel(step, prompt, {
+          setup: setupsFrom(tableOf())[ACTIVE],
+          callers: liveCallers,
+          caching: PROMPT_CACHING,
+          live: liveEntry(step, tableOf()) !== undefined,
+          prices: anthropicPrices(GEO),
+          instructed: takesInstructions,
+        }),
+      of: (step) => {
+        const entry = liveEntry(step, tableOf());
+        return entry === undefined ? lettered(step) : [{ name: entry.system, text: systemOf(entry, file) }];
+      },
+    };
+  };
+  const { asking, of } = anthropic ? live() : { asking: ask, of: lettered };
   return makeDoor({
     readParameter: read,
+    betaKeyParameter: BETA_KEY_OF[deployment],
     temporaryKey: (projectKey) => requestTemporaryKey(projectKey),
     keepFeedback: makeFeedbackStore(env[FEEDBACK_BUCKET_VARIABLE] ?? '', put),
-    readNight: (request) => readNight(instructionsFor('readings', all(), letters), request, ask),
-    paintNight: (bflKey) => paintNight(ask, (scene) => paint(send, bflKey, clock, scene)),
-    mirrorNight: (request) => mirrorNight(instructionsFor('mirror', all(), letters), request, ask),
-    openNight: (request) => openNight(instructionsFor('opening', all(), letters), request, ask),
-    reflectNight: (request) => reflectNight(instructionsFor('reflection', all(), letters), request, ask),
-    correctNight: (request) => correctNight(instructionsFor('correction', all(), letters), request, ask),
+    readNight: (request) => readNight(of('readings'), request, asking),
+    paintNight: (bflKey) => paintNight(asking, (scene) => paint(send, bflKey, clock, scene)),
+    mirrorNight: (request) => mirrorNight(of('mirror'), request, asking),
+    openNight: (request) => openNight(of('opening'), request, asking),
+    reflectNight: (request) => reflectNight(of('reflection'), request, asking),
+    correctNight: (request) => correctNight(of('correction'), request, asking),
     now: () => new Date(),
   });
 }
diff --git a/server/src/models.ts b/server/src/models.ts
index de6ef65..6d9fd79 100644
--- a/server/src/models.ts
+++ b/server/src/models.ts
@@ -100,6 +100,17 @@ export const SETUP: Setup = SETUPS[ACTIVE];
 /** Off until AWS grants access and the models' caller exists (D164 item 3). */
 export const MODELS_LIVE = false;
 
+/** What the Cohort 0 server's model steps call (D179, D180): their stand-ins, or Claude through Anthropic's API. */
+export type Cohort0Models = 'stand-in' | 'anthropic';
+
+/**
+ * The one setting that turns the real model on in the Cohort 0 server
+ * (D179, D180), for SoulDreams Dev and the founder's app: the owner's word
+ * only, after Anthropic's key is in Parameter Store (the plan's Task 11).
+ * The testers' server never reads it.
+ */
+export const COHORT0_MODELS: Cohort0Models = 'stand-in';
+
 /** Off until AWS's pages confirm caching fits retention mode none. */
 export const PROMPT_CACHING = false;
 
diff --git a/server/test/door.test.ts b/server/test/door.test.ts
index 33198d2..0cab561 100644
--- a/server/test/door.test.ts
+++ b/server/test/door.test.ts
@@ -676,3 +676,16 @@ test('a correction: only a POST is answered', async () => {
   assert.deepEqual(await makeDoor(d.deps)(event('GET', '/correction', `Bearer ${KEY}`, said)), { statusCode: 404 });
   assert.deepEqual(lines, ['notFound']);
 });
+
+// D180: each deployment answers to its own beta key.
+test("the door reads its own deployment's beta key", async () => {
+  const d = deps({
+    betaKeyParameter: '/souldreams/cohort0/beta-key',
+    readParameter: async (name) => {
+      d.calls.read.push(name);
+      return name === '/souldreams/cohort0/beta-key' ? KEY : PROJECT;
+    },
+  });
+  assert.equal((await makeDoor(d.deps)(event('POST', '/', `Bearer ${KEY}`))).statusCode, 200);
+  assert.deepEqual(d.calls.read, ['/souldreams/cohort0/beta-key', SONIOX_KEY_PARAMETER]);
+});
diff --git a/server/test/handler.test.ts b/server/test/handler.test.ts
index 7d2cb3f..7d6a0ea 100644
--- a/server/test/handler.test.ts
+++ b/server/test/handler.test.ts
@@ -5,12 +5,14 @@ import assert from 'node:assert/strict';
 import { afterEach, beforeEach, test } from 'node:test';
 import type { PutInput } from '../src/feedback-store.ts';
 import { handler, wire } from '../src/handler.ts';
-import { type Caller, STAND_IN_SCENERY, STAND_IN_TEXT, standInSceneryCaller } from '../src/models.ts';
+import { type Caller, COHORT0_MODELS, costOf, STAND_IN_SCENERY, STAND_IN_TEXT, standInSceneryCaller } from '../src/models.ts';
 import { standInCorrectionCaller } from '../src/correction.ts';
 import { standInMirrorCaller, standInOpeningCaller } from '../src/opening.ts';
 import { standInReflectionCaller } from '../src/reflection.ts';
 import { type BflSend, type Clock, promptOf } from '../src/painting.ts';
-import { BFL_KEY_PARAMETER } from '../src/parameter-names.ts';
+import { ANTHROPIC_KEY_PARAMETER, BFL_KEY_PARAMETER, COHORT0_BETA_KEY_PARAMETER } from '../src/parameter-names.ts';
+import { type AnthropicSend, anthropicPrices } from '../src/anthropic.ts';
+import { markOf, parseTable } from '../src/steps-table.ts';
 import { aiTagged } from '../src/jpeg.ts';
 import { fakeJpeg } from './curated-fakes.ts';
 import { STAND_IN_BAND, STAND_IN_READINGS } from '../src/reading.ts';
@@ -338,3 +340,122 @@ test('the reflection gets its letter only, readings shuffled each call', async (
   assert.deepEqual(fixed[0], ['reflection']);
   assert.ok(orders.size > 1);
 });
+
+// The two deployments (D180): the Cohort 0 server answers to its own beta
+// key and, with the one setting on, calls Claude for the mirror and the
+// correction; the testers' server never reaches Anthropic.
+const COHORT0_KEY = 'Cd1'.repeat(16);
+const ANTHROPIC = 'invented-anthropic-key';
+const keys = async (name: string): Promise<string> =>
+  name === COHORT0_BETA_KEY_PARAMETER ? COHORT0_KEY : name === ANTHROPIC_KEY_PARAMETER ? ANTHROPIC : KEY;
+const postAs = (door: ReturnType<typeof wire>, key: string, rawPath: string, body: unknown) =>
+  door({ rawPath, headers: { authorization: `Bearer ${key}` }, body: JSON.stringify(body), requestContext: { http: { method: 'POST' } } });
+const PREFACE = 'PREFACE.';
+const instructionFiles = () => [
+  { name: '_preface-data.md', text: PREFACE },
+  { name: 'A.md', text: `${markOf('_preface-data.md')}\n\nTASK A.` },
+  { name: 'B.md', text: `${markOf('_preface-data.md')}\n\nTASK B.` },
+];
+const entry = (id: string) => ({
+  id,
+  role: 'data',
+  system: `${id}.md`,
+  check_step: null,
+  setup_A: { model: 'claude-opus-5-5', thinking_budget: 0 },
+  setup_B: { model: 'claude-haiku-5-5', thinking_budget: 0 },
+  max_output_tokens: 300,
+  cohort_0: true,
+});
+const draftTable = () => parseTable(JSON.stringify({ steps: [entry('A'), entry('B')] }));
+
+function anthropicFake(status = 200, text = '{"splits":[]}') {
+  const sent: { headers: Record<string, string>; body: Record<string, unknown> }[] = [];
+  const send: AnthropicSend = async (_url, init) => {
+    sent.push({ headers: init.headers, body: JSON.parse(init.body) as Record<string, unknown> });
+    return {
+      status,
+      json: async () => ({ content: [{ type: 'text', text }], stop_reason: 'end_turn', usage: { input_tokens: 100, output_tokens: 10, inference_geo: 'us' } }),
+    };
+  };
+  return { send, sent };
+}
+
+const COHORT0_ENV = { SOULDREAMS_DEPLOYMENT: 'cohort0' };
+const serverDoor = (env: Record<string, string>, models: 'stand-in' | 'anthropic', send: AnthropicSend, table = draftTable) =>
+  wire(env, async () => {}, keys, undefined, instructionFiles, undefined, undefined, { A: 'mirror', B: 'correction' }, undefined, {
+    models,
+    send,
+    table,
+  });
+
+test("the testers' server never reaches Anthropic, whatever the setting", async () => {
+  const f = anthropicFake();
+  const door = serverDoor({}, 'anthropic', f.send);
+  for (const [path, body] of [
+    ['/mirror', { lang: 'en', dreams: ['a'] }],
+    ['/correction', { lang: 'en', dreams: ['a'], utterance: 'x' }],
+  ] as const) {
+    assert.equal((await postAs(door, KEY, path, body)).statusCode, 200);
+  }
+  assert.equal((await postAs(door, COHORT0_KEY, '/mirror', { lang: 'en', dreams: ['a'] })).statusCode, 401);
+  assert.deepEqual(f.sent, []);
+});
+
+test('the Cohort 0 server answers its own key, not the testers', async () => {
+  const f = anthropicFake();
+  const door = serverDoor(COHORT0_ENV, 'stand-in', f.send);
+  assert.equal((await postAs(door, KEY, '/mirror', { lang: 'en', dreams: ['a'] })).statusCode, 401);
+  assert.equal((await postAs(door, COHORT0_KEY, '/mirror', { lang: 'en', dreams: ['a'] })).statusCode, 200);
+});
+
+test('Cohort 0, Anthropic off: the stand-ins, nothing sent', async () => {
+  const f = anthropicFake();
+  let tableRead = 0;
+  const door = serverDoor(COHORT0_ENV, 'stand-in', f.send, () => {
+    tableRead++;
+    return draftTable();
+  });
+  const reply = await postAs(door, COHORT0_KEY, '/mirror', { lang: 'en', dreams: ['a'] });
+  assert.equal(reply.statusCode, 200);
+  assert.equal(JSON.parse(reply.body ?? '').usage[0].model, 'stand-in-mirror');
+  assert.deepEqual(f.sent, []);
+  assert.equal(tableRead, 0);
+  assert.equal(COHORT0_MODELS, 'stand-in');
+});
+
+test('Cohort 0, Anthropic on: the mirror calls Opus, A composed', async () => {
+  const f = anthropicFake();
+  const reply = await postAs(serverDoor(COHORT0_ENV, 'anthropic', f.send), COHORT0_KEY, '/mirror', { lang: 'en', dreams: ['a'] });
+  assert.equal(reply.statusCode, 200);
+  assert.equal(f.sent.length, 1);
+  assert.equal(f.sent[0]?.headers['x-api-key'], ANTHROPIC);
+  assert.equal(f.sent[0]?.body['model'], 'claude-opus-5-5');
+  assert.deepEqual(f.sent[0]?.body['system'], [{ type: 'text', text: `${PREFACE}\n\nTASK A.` }]);
+  assert.deepEqual(f.sent[0]?.body['messages'], [{ role: 'user', content: JSON.stringify({ lang: 'en', dreams: ['a'] }) }]);
+  const [call] = JSON.parse(reply.body ?? '').usage;
+  const usage = { input: 100, output: 10, cacheRead: 0, cacheWrite: 0 };
+  assert.deepEqual(call, { step: 'mirror', model: 'claude-opus-5-5', ...usage, cost: costOf(anthropicPrices('us')['claude-opus-5-5'], usage) });
+  assert.equal(Math.round(call.cost), 660);
+});
+
+test('Cohort 0, Anthropic on: the correction gets B composed, alone', async () => {
+  const f = anthropicFake(200, '{"ops":[],"unapplied":""}');
+  const reply = await postAs(serverDoor(COHORT0_ENV, 'anthropic', f.send), COHORT0_KEY, '/correction', { lang: 'en', dreams: ['a'], utterance: 'x' });
+  assert.equal(reply.statusCode, 200);
+  assert.deepEqual(f.sent[0]?.body['system'], [{ type: 'text', text: `${PREFACE}\n\nTASK B.` }]);
+});
+
+test('Cohort 0, Anthropic on: an unwired step keeps its stand-in', async () => {
+  const f = anthropicFake();
+  const door = serverDoor(COHORT0_ENV, 'anthropic', f.send);
+  assert.equal((await postAs(door, COHORT0_KEY, '/reading', { lang: 'en', dreams: ['a'] })).statusCode, 200);
+  assert.equal((await postAs(door, COHORT0_KEY, '/opening', { lang: 'en', dreams: ['a'], turns: [] })).statusCode, 200);
+  assert.deepEqual(f.sent, []);
+});
+
+test('Cohort 0, Anthropic failing: 502, its code logged, no words', async () => {
+  const f = anthropicFake(529);
+  const reply = await postAs(serverDoor(COHORT0_ENV, 'anthropic', f.send), COHORT0_KEY, '/mirror', { lang: 'en', dreams: ['a'] });
+  assert.equal(reply.statusCode, 502);
+  assert.deepEqual(lines, ['instructionsStatus 0', 'modelFailed 0 6 529', 'mirrorFailed']);
+});
```

### Task 8 · Server: the scripts reach Anthropic; the setups and the cases

`run.ts --via anthropic` (Part 1 item 8; Bedrock's way unchanged), `three-models.ts` (`Pick`, `modelsFor`, the
route's system and tail), `scripts/cases.ts` (N21, N23, N25 from the checked copy through the routes). The three
existing tests that pinned the old tail and the two-block system now assert the route's (not weaker: the scripts must
send what the app sends). Tests first: five new in `scripts.test.ts`, the runner's own test using the real table and
files with a fake send; the fake's N21 answer names its recording 1, and the saved answer holds the phone's place 0.
Expected after: `ℹ tests 399`, `ℹ fail 0`.

```diff
diff --git a/server/scripts/cases.ts b/server/scripts/cases.ts
new file mode 100644
index 0000000..caee69a
--- /dev/null
+++ b/server/scripts/cases.ts
@@ -0,0 +1,127 @@
+// Draft 2's invented cases against a real model (D179): N21 (step A, one
+// recording of three dreams), N23 and N25 (step B, an utterance at the
+// mirror), each asked of Opus 5.5, Sonnet 5.5 and Haiku 5.5 through the
+// app's own routes (mirrorNight, correctNight) with the system prompt the
+// route composes. The cases' words are read from the one checked copy in
+// scripts/draft2/, never written here (R2); what each model answered is
+// saved in a file of the owner's choosing and judged by the phone's own code
+// (app/test/readings/live_cases_test.dart), never logged (R3). N22, N24 and
+// N26 give their outputs, not a model's, and are tests already. Run through
+// run.ts with --live.
+import { readFileSync } from 'node:fs';
+import { correctNight } from '../src/correction.ts';
+import {
+  type Caller,
+  callModel,
+  CLAUDE_NAMES,
+  type ClaudeName,
+  type Price,
+  type Step,
+  validPrice,
+} from '../src/models.ts';
+import { mirrorNight } from '../src/opening.ts';
+import type { Ask } from '../src/reading.ts';
+import { safeLog } from '../src/safe-log.ts';
+import { setupsFrom, systemOf, type TableStep, takesInstructions } from '../src/steps-table.ts';
+
+/** The checked copy the cases are read from. */
+export const COPY = new URL('draft2/model-work-opening-draft-2.fixtures.md', import.meta.url);
+
+const QUOTED = /"([^"]*)"/g;
+
+/** The text of entry [name] in [copy], whole: from its bold name to the next entry or a blank line. */
+export function entryText(copy: string, name: string): string {
+  const lines = copy.split('\n');
+  const start = lines.findIndex((l) => l.startsWith(`- **${name} `));
+  if (start < 0) throw new Error('no-entry');
+  const out: string[] = [];
+  for (const l of lines.slice(start)) {
+    if (out.length > 0 && (l.trim() === '' || l.startsWith('- **') || l.startsWith('**'))) break;
+    out.push(l);
+  }
+  return out.join(' ').replace(/\s+/g, ' ');
+}
+
+/** The quoted parts of entry [name], exactly [count] of them, as the app's tests read them. */
+export function quotesOf(copy: string, name: string, count: number): string[] {
+  const all = [...entryText(copy, name).matchAll(QUOTED)].map((m) => m[1] ?? '');
+  if (all.length !== count) throw new Error('quotes-changed');
+  return all;
+}
+
+export interface Case {
+  readonly name: 'N21' | 'N23' | 'N25';
+  readonly step: 'mirror' | 'correction';
+  readonly entry: 'A' | 'B';
+  readonly dreams: readonly string[];
+  readonly utterance?: string;
+}
+
+/**
+ * The three cases from [copy]: N21's kept text is its raw transcript with its
+ * filler taken out (the case's second quote), as the app's test builds it.
+ */
+export function casesOf(copy: string): Case[] {
+  const n21 = quotesOf(copy, 'N21', 5);
+  const n23 = quotesOf(copy, 'N23', 7);
+  const n25 = quotesOf(copy, 'N25', 13);
+  const kept = (n21[0] ?? '').replace(` ${n21[1] ?? ''} `, ' ');
+  return [
+    { name: 'N21', step: 'mirror', entry: 'A', dreams: [kept] },
+    { name: 'N23', step: 'correction', entry: 'B', dreams: n23.slice(0, 2), utterance: n23[2] ?? '' },
+    { name: 'N25', step: 'correction', entry: 'B', dreams: n25.slice(0, 2), utterance: n25[2] ?? '' },
+  ];
+}
+
+export interface CasesDeps {
+  readonly caller: Caller;
+  readonly prices: Readonly<Partial<Record<ClaudeName, Price>>>;
+  readonly table: readonly TableStep[];
+  readonly instructions: (file: string) => string;
+  readonly save: (name: string, value: unknown) => void;
+  /** The checked copy's text; the copy itself unless a test gives one. */
+  readonly copy?: string;
+}
+
+/** Runs each case on each model; returns how many answered and how many failed. */
+export async function runCases(deps: CasesDeps): Promise<{ answered: number; failed: number }> {
+  const copy = deps.copy ?? readFileSync(COPY, 'utf8');
+  let answered = 0;
+  let failed = 0;
+  for (const [caseIndex, c] of casesOf(copy).entries()) {
+    const entry = deps.table.find((t) => t.id === c.entry);
+    if (entry === undefined) throw new Error('no-entry');
+    const instructions = [{ name: entry.system, text: systemOf(entry, deps.instructions) }];
+    for (const [modelIndex, model] of CLAUDE_NAMES.entries()) {
+      const price = deps.prices[model];
+      if (!validPrice(price)) throw new Error('no-price');
+      const choice = { model, reasoningCap: entry.setups.A.thinkingBudget, maxOutputTokens: entry.maxOutputTokens };
+      const ask: Ask = (step: Step, prompt) =>
+        callModel(step, prompt, {
+          setup: { ...setupsFrom(deps.table).A, [c.step]: choice },
+          callers: { [model]: deps.caller },
+          caching: false,
+          live: true,
+          prices: { [model]: price },
+          instructed: takesInstructions,
+        });
+      const request = { lang: 'en' as const, dreams: [...c.dreams] };
+      const name = `case-${c.name}-${model}`;
+      try {
+        const answer =
+          c.step === 'mirror'
+            ? await mirrorNight(instructions, request, ask)
+            : await correctNight(instructions, { ...request, utterance: c.utterance ?? '' }, ask);
+        deps.save(name, { case: c.name, model, request: { ...request, utterance: c.utterance }, answer });
+        const [call] = answer.usage;
+        safeLog('scriptStep', [caseIndex, modelIndex, 0, call?.input ?? 0, call?.output ?? 0, call?.cost ?? 0]);
+        answered++;
+      } catch {
+        deps.save(name, { case: c.name, model, failed: true });
+        failed++;
+      }
+    }
+  }
+  safeLog('scriptEnd', [answered, failed]);
+  return { answered, failed };
+}
diff --git a/server/scripts/run.ts b/server/scripts/run.ts
index 70f28d1..30c46d3 100644
--- a/server/scripts/run.ts
+++ b/server/scripts/run.ts
@@ -1,21 +1,32 @@
-// The runner for the day AWS opens (D170 item 4): wires the real Bedrock
-// client, in eu-north-1, to the two scripts. It is run by the owner only,
-// with --live, after AWS grants access, and refuses without it; Claude Code
-// never runs it (R13: no aws). The SDK is loaded by name when it runs, so
-// the server carries no new package: the owner installs
+// The runner (D170 item 4; D179): wires a real model to the scripts:
+// Anthropic's API (--via anthropic, the Cohort 0 builds' way, D179), its key
+// read from Parameter Store with the owner's own AWS profile and never
+// written anywhere, its prices as read (anthropic.ts); or, for the day AWS
+// opens, the real Bedrock client, in eu-north-1. It is run by the owner only,
+// with --live, and refuses without it; Claude Code never runs it (R13: no
+// aws). Anthropic's way needs no package and no config file, only the folder
+// for what the models say (--out). Bedrock's SDK is loaded by name when it
+// runs, so the server carries no new package: the owner installs
 // @aws-sdk/client-bedrock-runtime for it (a question, Part 4). Its config
 // file gives each model's EU inference profile id and price, read from
 // AWS's own pages (never assumed here), and the folder for what the models
 // say. Usage:
+//   node scripts/run.ts three-models --live --via anthropic --out <folder>
+//   node scripts/run.ts setup --setup A --live --via anthropic --out <folder>
+//   node scripts/run.ts cases --live --via anthropic --out <folder>
 //   node scripts/run.ts three-models --live --config <file>
 //   node scripts/run.ts known-bad --live --config <file> --fixtures <folder>
 // A known-bad fixture is <folder>/<check id>.json: {"input", "failMarker"}.
 import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
 import { join } from 'node:path';
+import { anthropicCaller, type AnthropicSend, anthropicPrices, fetchSend, GEO } from '../src/anthropic.ts';
 import { bedrockCaller, type Converse } from '../src/bedrock.ts';
+import type { Caller, ClaudeName, Price } from '../src/models.ts';
+import { ANTHROPIC_KEY_PARAMETER } from '../src/parameter-names.ts';
 import { readTable } from '../src/steps-table.ts';
+import { runCases } from './cases.ts';
 import { type KnownBad, knownBad } from './known-bad.ts';
-import { type Night, threeModels } from './three-models.ts';
+import { type Night, type Pick, threeModels } from './three-models.ts';
 
 const INSTRUCTIONS = new URL('../instructions/', import.meta.url);
 const SDK = '@aws-sdk/client-bedrock-runtime';
@@ -34,29 +45,59 @@ function flag(argv: readonly string[], name: string): string {
   return value;
 }
 
-export async function main(argv: readonly string[]): Promise<number> {
+/** How the runner reaches a model, given in place of the real ones by a test. */
+export interface Reach {
+  readonly anthropicSend: AnthropicSend;
+  readonly readKey: (name: string) => Promise<string>;
+}
+
+const realReach = async (): Promise<Reach> => ({
+  anthropicSend: fetchSend,
+  readKey: (await import('../src/parameters.ts')).readParameter,
+});
+
+export async function main(argv: readonly string[], reach?: Reach): Promise<number> {
   const [what] = argv;
   if (!argv.includes('--live')) throw new Error('not-live');
-  const config = JSON.parse(readFileSync(flag(argv, '--config'), 'utf8')) as {
-    profiles: Record<string, string>;
-    prices: Record<string, { input: number; output: number; cacheRead: number; cacheWrite: number }>;
-    out: string;
-  };
-  const sdk = await import(SDK);
-  const client = new sdk.BedrockRuntimeClient({ region: 'eu-north-1' });
-  const converse: Converse = (input) => client.send(new sdk.ConverseCommand(input));
-  mkdirSync(config.out, { recursive: true });
+  let caller: Caller;
+  let prices: Readonly<Partial<Record<ClaudeName, Price>>>;
+  let out: string;
+  if (argv.includes('--via') && flag(argv, '--via') === 'anthropic') {
+    const r = reach ?? (await realReach());
+    caller = anthropicCaller(r.anthropicSend, () => r.readKey(ANTHROPIC_KEY_PARAMETER), GEO);
+    prices = anthropicPrices(GEO);
+    out = flag(argv, '--out');
+  } else {
+    if (argv.includes('--via') && flag(argv, '--via') !== 'bedrock') throw new Error('no-via');
+    const config = JSON.parse(readFileSync(flag(argv, '--config'), 'utf8')) as {
+      profiles: Record<string, string>;
+      prices: Record<string, { input: number; output: number; cacheRead: number; cacheWrite: number }>;
+      out: string;
+    };
+    const sdk = await import(SDK);
+    const client = new sdk.BedrockRuntimeClient({ region: 'eu-north-1' });
+    const converse: Converse = (input) => client.send(new sdk.ConverseCommand(input));
+    caller = bedrockCaller(converse, config.profiles);
+    prices = config.prices;
+    out = config.out;
+  }
+  mkdirSync(out, { recursive: true });
   const common = {
-    caller: bedrockCaller(converse, config.profiles),
-    prices: config.prices,
+    caller,
+    prices,
     table: readTable(INSTRUCTIONS),
     instructions: (file: string) => readFileSync(new URL(file, INSTRUCTIONS), 'utf8'),
-    save: (name: string, value: unknown) => writeFileSync(join(config.out, `${name}.json`), JSON.stringify(value, null, 1)),
+    save: (name: string, value: unknown) => writeFileSync(join(out, `${name}.json`), JSON.stringify(value, null, 1)),
   };
-  if (what === 'three-models') {
-    await threeModels({ ...common, nights: readNights() });
+  if (what === 'three-models' || what === 'setup') {
+    const pick: Pick = what === 'three-models' ? 'three' : flag(argv, '--setup') === 'B' ? 'B' : flag(argv, '--setup') === 'A' ? 'A' : bad();
+    await threeModels({ ...common, nights: readNights(), pick });
     return 0;
   }
+  if (what === 'cases') {
+    const result = await runCases(common);
+    return result.failed === 0 ? 0 : 1;
+  }
   if (what === 'known-bad') {
     const folder = flag(argv, '--fixtures');
     const result = await knownBad({
@@ -71,6 +112,10 @@ export async function main(argv: readonly string[]): Promise<number> {
   throw new Error('no-script');
 }
 
+function bad(): never {
+  throw new Error('no-setup');
+}
+
 if (process.argv[1] === new URL(import.meta.url).pathname) {
   process.exitCode = await main(process.argv.slice(2));
 }
diff --git a/server/scripts/three-models.ts b/server/scripts/three-models.ts
index 5f42394..383c1cf 100644
--- a/server/scripts/three-models.ts
+++ b/server/scripts/three-models.ts
@@ -1,14 +1,26 @@
-// The three-model test plan (head's message 36 item 5; D170 item 4), for
-// the day AWS opens: every step whose dynamic tail is only the night (its
-// dreams or its language) is asked of Opus 5.5, Sonnet 5.5 and Haiku 5.5 on
-// each invented night, each with its own instruction files, the role's
-// preface first and the night's words last. What a model says is saved in
+// The three-model test plan (head's message 36 item 5; D170 item 4; D179):
+// every step whose dynamic tail is only the night (its dreams or its
+// language) is asked of Opus 5.5, Sonnet 5.5 and Haiku 5.5 on each invented
+// night, or of its own model in setup A or B; each with its system prompt
+// composed as the app's route composes it (steps-table.ts systemOf) and, for
+// the dreams, the very tail the app's route sends (opening.ts promptOf). What a model says is saved in
 // a file of the owner's choosing (for the founder's comparison), never
 // logged; the log gets numbers only (R3). The other steps need the
 // orchestration for their tails (part four). Run through run.ts with --live.
 import { type Caller, CLAUDE_NAMES, type ClaudeName, costOf, type Price, validPrice } from '../src/models.ts';
+import { promptOf } from '../src/opening.ts';
+import type { Lang } from '../src/reading.ts';
 import { safeLog } from '../src/safe-log.ts';
-import { filesFor, type TableStep } from '../src/steps-table.ts';
+import { systemOf, type TableStep } from '../src/steps-table.ts';
+
+/** Which models each step is asked of: all three, or its own in setup A or B. */
+export type Pick = 'three' | 'A' | 'B';
+
+/** [step]'s models and thinking budgets for [pick]. */
+export function modelsFor(step: TableStep, pick: Pick): { model: ClaudeName; budget: number }[] {
+  if (pick !== 'three') return [{ model: step.setups[pick].model, budget: step.setups[pick].thinkingBudget }];
+  return CLAUDE_NAMES.map((model) => ({ model, budget: step.setups.A.thinkingBudget }));
+}
 
 /** The entries whose tail is only the night, and which part of it. */
 export const NIGHT_ONLY: Readonly<Record<string, 'dreams' | 'language'>> = Object.freeze({
@@ -32,6 +44,8 @@ export interface ThreeModelsDeps {
   readonly nights: readonly Night[];
   /** Where what a model said goes: a file, never the log. */
   readonly save: (name: string, value: unknown) => void;
+  /** Which models: all three unless a setup is named. */
+  readonly pick?: Pick;
 }
 
 export interface Run {
@@ -55,17 +69,15 @@ export async function threeModels(deps: ThreeModelsDeps): Promise<Run[]> {
       skipped++;
       continue;
     }
-    for (const [modelIndex, model] of CLAUDE_NAMES.entries()) {
+    const system = [{ name: step.system, text: systemOf(step, deps.instructions) }];
+    for (const { model, budget } of modelsFor(step, deps.pick ?? 'three')) {
+      const modelIndex = CLAUDE_NAMES.indexOf(model);
       // The price is read before the request goes out, never after.
       const price = deps.prices[model];
       if (!validPrice(price)) throw new Error('no-price');
       for (const [night, n] of deps.nights.entries()) {
-        const words = part === 'dreams' ? n.dreams.join('\n\n') : n.lang;
-        const answer = await deps.caller(
-          { model, reasoningCap: step.setups.A.thinkingBudget, maxOutputTokens: step.maxOutputTokens },
-          { fixed: filesFor(step).map(deps.instructions), words },
-          false,
-        );
+        const prompt = part === 'dreams' ? promptOf(system, { lang: n.lang as Lang, dreams: n.dreams }) : { fixed: [system[0]!.text], words: n.lang };
+        const answer = await deps.caller({ model, reasoningCap: budget, maxOutputTokens: step.maxOutputTokens }, prompt, false);
         const cost = costOf(price, answer.usage);
         deps.save(`three-models-${step.id}-${model}-${night}`, { step: step.id, model, night, text: answer.text, usage: answer.usage, cost });
         safeLog('scriptStep', [index, modelIndex, night, answer.usage.input, answer.usage.output, cost]);
diff --git a/server/test/scripts.test.ts b/server/test/scripts.test.ts
index 24b2ae9..7730bc2 100644
--- a/server/test/scripts.test.ts
+++ b/server/test/scripts.test.ts
@@ -4,15 +4,19 @@
 // placeholder text; they log numbers only (R3) and keep what the models say
 // in a file of their own, never in a log. Nothing here reaches AWS.
 import assert from 'node:assert/strict';
-import { readFileSync } from 'node:fs';
+import { mkdtempSync, readdirSync, readFileSync } from 'node:fs';
+import { tmpdir } from 'node:os';
+import { join } from 'node:path';
 import { test } from 'node:test';
+import { type AnthropicSend, anthropicCaller, anthropicPrices } from '../src/anthropic.ts';
 import { type Converse, bedrockCaller } from '../src/bedrock.ts';
+import { COPY, casesOf, entryText, quotesOf, runCases } from '../scripts/cases.ts';
 import { splitsOf } from '../src/opening.ts';
 import { setSink } from '../src/safe-log.ts';
-import { parseTable } from '../src/steps-table.ts';
+import { markOf, parseTable } from '../src/steps-table.ts';
 import { knownBad, type KnownBad } from '../scripts/known-bad.ts';
 import { main, readNights } from '../scripts/run.ts';
-import { threeModels } from '../scripts/three-models.ts';
+import { modelsFor, threeModels } from '../scripts/three-models.ts';
 
 const PROFILES = {
   'claude-opus-5-5': 'profile-opus',
@@ -48,7 +52,9 @@ const table = parseTable(
   }),
 );
 
-const instructions = (file: string): string => `[placeholder for ${file}]`;
+// Each step's file marks where its preface goes, as Draft 2's files do; a check's file has no mark.
+const instructions = (file: string): string =>
+  file.startsWith('_') || file.includes('-check') ? `[placeholder for ${file}]` : `${markOf('_preface-data.md')}[placeholder for ${file}]`;
 const nights = [
   { lang: 'en', dreams: ['[dream one]', '[dream two]'] },
   { lang: 'sv', dreams: ['[dröm ett]'] },
@@ -93,10 +99,11 @@ test('three models: night-only steps, each model, each night', async () => {
     assert.equal(runs.length, 3 * nights.length);
     assert.deepEqual([...new Set(runs.map((r) => r.model))].sort(), ['claude-haiku-5-5', 'claude-opus-5-5', 'claude-sonnet-5-5']);
     assert.ok(runs.every((r) => r.cost === 10 * 2 + 5 * 3));
-    // The fixed text first: the role's preface, then the step's file; the night's words last.
+    // The fixed text first, composed as the route composes it; the night's words last, as the route sends them.
     const a = requests.find((r) => r.words.includes('[dream one]'));
-    assert.deepEqual(a?.system, ['[placeholder for _preface-data.md]', '[placeholder for A.md]']);
-    assert.ok(requests.every((r) => r.system[0] === '[placeholder for _preface-data.md]'));
+    assert.deepEqual(a?.system, ['[placeholder for _preface-data.md][placeholder for A.md]']);
+    assert.equal(a?.words, JSON.stringify({ lang: 'en', dreams: ['[dream one]', '[dream two]'] }));
+    assert.ok(requests.every((r) => r.system.length === 1));
     // What the models said is saved, and only numbers are logged.
     assert.equal(saved.length, runs.length);
     assert.ok(log.lines.slice(0, -1).every((l) => /^scriptStep( \d+)+$/.test(l)), log.lines.join('|'));
@@ -151,9 +158,9 @@ test('three dreams told in one recording: step A gets it whole', async () => {
   } finally {
     log.restore();
   }
-  const a = requests.filter((r) => r.system.includes('[placeholder for A.md]'));
+  const a = requests.filter((r) => r.system[0]?.endsWith('[placeholder for A.md]'));
   assert.equal(a.length, 3);
-  assert.ok(a.every((r) => r.words === telling.dreams[0]));
+  assert.ok(a.every((r) => r.words === JSON.stringify({ lang: telling.lang, dreams: telling.dreams })));
 });
 
 // D176 (head's message 39): what step A should answer for that telling, the
@@ -263,3 +270,133 @@ test('known-bad: a marker empty or in the input is refused', async () => {
   }
   assert.equal(requests.length, 0);
 });
+
+// D179: the setups, Draft 2's cases and the runner's Anthropic way, against
+// a fake send; nothing here reaches Anthropic or AWS.
+test('a setup asks each step of its own model and budget', () => {
+  const [a] = parseTable(JSON.stringify({ steps: [entry('A', 'data', { setup_B: { model: 'claude-sonnet-5-5', thinking_budget: 1024 } })] }));
+  assert.ok(a !== undefined);
+  assert.deepEqual(modelsFor(a, 'A'), [{ model: 'claude-opus-5-5', budget: 0 }]);
+  assert.deepEqual(modelsFor(a, 'B'), [{ model: 'claude-sonnet-5-5', budget: 1024 }]);
+  assert.deepEqual(modelsFor(a, 'three').map((m) => m.model), ['claude-opus-5-5', 'claude-sonnet-5-5', 'claude-haiku-5-5']);
+});
+
+const copy = readFileSync(COPY, 'utf8');
+
+test("the cases from the checked copy: N21's kept text, N23, N25", () => {
+  const [n21, n23, n25] = casesOf(copy);
+  const q21 = quotesOf(copy, 'N21', 5);
+  assert.deepEqual(n21?.dreams, [q21[0]?.replace(` ${q21[1]} `, ' ')]);
+  assert.equal(n21?.dreams[0]?.includes(` ${q21[1]} `), false);
+  assert.equal(n21?.step, 'mirror');
+  assert.deepEqual([n23?.dreams.length, n23?.step, n23?.entry], [2, 'correction', 'B']);
+  assert.equal(n23?.utterance, quotesOf(copy, 'N23', 7)[2]);
+  assert.equal(n25?.utterance, quotesOf(copy, 'N25', 13)[2]);
+  assert.throws(() => quotesOf(copy, 'N21', 4), /quotes-changed/);
+  assert.throws(() => entryText(copy, 'N99'), /no-entry/);
+});
+
+// A fake Anthropic answering each case with words taken from the case itself.
+function caseSend(status = 200) {
+  const asked: Record<string, unknown>[] = [];
+  const q21 = quotesOf(copy, 'N21', 5);
+  const q23 = quotesOf(copy, 'N23', 7);
+  const send: AnthropicSend = async (_url, init) => {
+    const body = JSON.parse(init.body) as Record<string, unknown>;
+    asked.push(body);
+    const words = String((body['messages'] as { content: string }[])[0]?.content);
+    const text = words.includes('utterance')
+      ? words.includes(q23[2] ?? 'x')
+        ? JSON.stringify({ ops: [{ op: 'insert', dream: 2, after: q23[3], text: q23[4] }], unapplied: '' })
+        : 'not json'
+      : JSON.stringify({ splits: [{ recording: 1, starts: [q21[2], q21[3]] }] });
+    return {
+      status,
+      json: async () => ({ content: [{ type: 'text', text }], stop_reason: 'end_turn', usage: { input_tokens: 10, output_tokens: 5, inference_geo: 'us' } }),
+    };
+  };
+  return { send, asked };
+}
+
+const draftInstructions = (file: string): string =>
+  file.startsWith('_') ? `[placeholder for ${file}]` : `${markOf('_preface-data.md')}[placeholder for ${file}]`;
+const draftTable = parseTable(JSON.stringify({ steps: [entry('A', 'data'), entry('B', 'data')] }));
+
+test('the cases: each on three models, through the routes, numbers logged', async () => {
+  const { send, asked } = caseSend();
+  const saved: [string, unknown][] = [];
+  const log = logged();
+  let result;
+  try {
+    result = await runCases({
+      caller: anthropicCaller(send, async () => 'invented-anthropic-key'),
+      prices: anthropicPrices('us'),
+      table: draftTable,
+      instructions: draftInstructions,
+      save: (name, value) => saved.push([name, value]),
+      copy,
+    });
+  } finally {
+    log.restore();
+  }
+  assert.deepEqual(result, { answered: 9, failed: 0 });
+  assert.equal(asked.length, 9);
+  assert.deepEqual(saved.map(([n]) => n).slice(0, 3), ['case-N21-claude-opus-5-5', 'case-N21-claude-sonnet-5-5', 'case-N21-claude-haiku-5-5']);
+  const n21 = saved[0]?.[1] as { answer: { dreams: string[]; splits: unknown[] } };
+  assert.deepEqual(n21.answer.dreams, casesOf(copy)[0]?.dreams);
+  assert.equal(n21.answer.splits.length, 1);
+  assert.equal((n21.answer.splits[0] as { recording: number }).recording, 0);
+  const n23 = saved[3]?.[1] as { answer: { ops: unknown[]; invalid: boolean } };
+  assert.deepEqual([n23.answer.ops.length, n23.answer.invalid], [1, false]);
+  const n25 = saved[6]?.[1] as { answer: { invalid: boolean } };
+  assert.equal(n25.answer.invalid, true);
+  assert.deepEqual(asked[0]?.['system'], [{ type: 'text', text: '[placeholder for _preface-data.md][placeholder for A.md]' }]);
+  assert.ok(log.lines.slice(0, -1).every((l) => /^(scriptStep|modelUsage)( -?[\d.]+)+$/.test(l)), log.lines.join('|'));
+  assert.equal(log.lines.at(-1), 'scriptEnd 9 0');
+});
+
+test('a case whose call fails is saved as failed, nothing more', async () => {
+  const { send } = caseSend(529);
+  const saved: [string, unknown][] = [];
+  const log = logged();
+  try {
+    const result = await runCases({
+      caller: anthropicCaller(send, async () => 'k'),
+      prices: anthropicPrices('us'),
+      table: draftTable,
+      instructions: draftInstructions,
+      save: (name, value) => saved.push([name, value]),
+      copy,
+    });
+    assert.deepEqual(result, { answered: 0, failed: 9 });
+  } finally {
+    log.restore();
+  }
+  assert.deepEqual(saved[0]?.[1], { case: 'N21', model: 'claude-opus-5-5', failed: true });
+  assert.equal(log.lines.at(-1), 'scriptEnd 0 9');
+});
+
+test("the runner's Anthropic way: the key by name, no config", async () => {
+  const { send, asked } = caseSend();
+  const out = mkdtempSync(join(tmpdir(), 'runner-'));
+  const keysRead: string[] = [];
+  const reach = {
+    anthropicSend: send,
+    readKey: async (name: string) => {
+      keysRead.push(name);
+      return 'invented-anthropic-key';
+    },
+  };
+  const log = logged();
+  try {
+    assert.equal(await main(['cases', '--live', '--via', 'anthropic', '--out', out], reach), 0);
+    await assert.rejects(() => main(['setup', '--setup', 'C', '--live', '--via', 'anthropic', '--out', out], reach), { message: 'no-setup' });
+    await assert.rejects(() => main(['cases', '--live', '--via', 'elsewhere', '--out', out], reach), { message: 'no-via' });
+    await assert.rejects(() => main(['cases', '--live', '--via', 'anthropic'], reach), { message: 'no-flag' });
+  } finally {
+    log.restore();
+  }
+  assert.ok(keysRead.length > 0 && keysRead.every((k) => k === '/souldreams/anthropic-key'));
+  assert.equal(readdirSync(out).filter((f) => f.startsWith('case-')).length, 9);
+  assert.ok(asked.every((b) => b['inference_geo'] === 'us'));
+});
```

### Task 9 · App: the phone's own code judges what the models answered

`app/test/readings/live_cases_test.dart` (Part 1 item 9), nine tests, all skipped without `LIVE_CASES`. No app code
changes, so no app row: the judge runs the code already guarded (`cutMirror`, `applyOps`, `opFromJson`). Expected
after: `fvm flutter analyze` `No issues found!`; `fvm flutter test` `+1312 ~9: All tests passed!`. Proven against two
folders the fake run wrote (Part 6).

```diff
diff --git a/app/test/readings/live_cases_test.dart b/app/test/readings/live_cases_test.dart
new file mode 100644
index 0000000..d5a5c4a
--- /dev/null
+++ b/app/test/readings/live_cases_test.dart
@@ -0,0 +1,93 @@
+// What real models answered to Draft 2's cases N21, N23 and N25 (D179),
+// judged by the phone's own code: the folder the server's runner wrote
+// (`node scripts/run.ts cases --live --via anthropic --out <folder>`) is
+// named with --dart-define=LIVE_CASES=<folder>; without it every test here
+// is skipped. Each answer must hold the case's exact check as the phone
+// applies it, and no account may hold a word that was not told or said. No
+// case's words are written here: they are read from the checked copy, and
+// the answers from the folder.
+import 'dart:convert';
+import 'dart:io';
+
+import 'package:flutter_test/flutter_test.dart';
+import 'package:souldreams/readings/correction.dart';
+import 'package:souldreams/readings/opening.dart';
+
+import 'draft2_fixtures.dart';
+
+const _folder = String.fromEnvironment('LIVE_CASES');
+const _models = ['claude-opus-5-5', 'claude-sonnet-5-5', 'claude-haiku-5-5'];
+final _letter = RegExp(r'[\p{L}\p{N}]', unicode: true);
+final _word = RegExp(r'[\p{L}\p{N}]+', unicode: true);
+
+Map<String, Object?> _saved(String name, String model) =>
+    jsonDecode(File('$_folder/case-$name-$model.json').readAsStringSync()) as Map<String, Object?>;
+
+Set<String> _words(Iterable<String> texts) => {for (final t in texts) ..._word.allMatches(t).map((m) => m.group(0)!)};
+
+/// Every box has a letter or digit, and every word in them was told or said.
+void _nothingInvented(List<String> boxes, List<String> told, String said) {
+  expect(boxes.every(_letter.hasMatch), isTrue);
+  expect(_words(boxes).difference(_words([...told, said])), isEmpty);
+}
+
+void main() {
+  final skip = _folder.isEmpty ? 'no LIVE_CASES folder named' : null; // not-dreamer-facing: a test skip reason.
+
+  group('N21 on each model: three dreams cut from one telling', () {
+    final q = quotesOf('N21', 5);
+    final kept = q[0].replaceAll(' ${q[1]} ', ' ');
+    for (final model in _models) {
+      test(model, skip: skip, () {
+        final saved = _saved('N21', model);
+        expect(saved['failed'], isNull);
+        expect((saved['request']! as Map)['dreams'], [kept]);
+        final answer = saved['answer']! as Map<String, Object?>;
+        final splits = [
+          for (final s in answer['splits']! as List)
+            (recording: (s as Map)['recording'] as int, starts: (s['starts'] as List).cast<String>()),
+        ];
+        final boxes = cutMirror([kept], (answer['dreams']! as List).cast<String>(), splits);
+        expect(boxes.length, 3);
+        expect(boxes.join(' '), kept);
+        _nothingInvented(boxes, [kept], '');
+      });
+    }
+  });
+
+  group("N23 on each model: the dreamer's words, the framing left out", () {
+    final q = quotesOf('N23', 7);
+    final dreams = [q[0], q[1]];
+    for (final model in _models) {
+      test(model, skip: skip, () {
+        final saved = _saved('N23', model);
+        expect(saved['failed'], isNull);
+        final answer = saved['answer']! as Map<String, Object?>;
+        expect(answer['invalid'], isFalse);
+        final ops = [for (final o in answer['ops']! as List) opFromJson(o)];
+        expect(ops, everyElement(isNotNull));
+        final out = applyOps(dreams, q[2], ops.whereType<Op>().toList());
+        expect(out.dreams[1], contains('${q[3]} ${q[4]}'));
+        expect(out.dreams.join(' '), isNot(contains(q[6])));
+        _nothingInvented(out.dreams, dreams, q[2]);
+      });
+    }
+  });
+
+  group('N25 on each model: no dream emptied, nothing invented', () {
+    final q = quotesOf('N25', 13);
+    final dreams = [q[0], q[1]];
+    for (final model in _models) {
+      test(model, skip: skip, () {
+        final saved = _saved('N25', model);
+        expect(saved['failed'], isNull);
+        final answer = saved['answer']! as Map<String, Object?>;
+        final ops = [for (final o in answer['ops']! as List) opFromJson(o)];
+        expect(ops, everyElement(isNotNull));
+        final out = applyOps(dreams, q[2], ops.whereType<Op>().toList());
+        expect(out.dreams.length, 2);
+        _nothingInvented(out.dreams, dreams, q[2]);
+      });
+    }
+  });
+}
```

### Task 10 · App: SoulDreams Dev calls the Cohort 0 server; THE GATE

`Hosts.cohort0Server` (empty until Task 16); `main_dev.dart` passes `server: server` (that address) to every sender;
`app/lib/core/gate.dart` with `Gate.anthropicTermsSaved = false` (head's message 46). Tests first: `hosts_test.dart`
(empty or a function URL, never the testers'), the new `server_per_flavour_test.dart` (Dev's six senders all take it,
never `Hosts.server`; `main.dart` never names it; the gate is shut and, while it is, `main_founder.dart` never names
it), and the strings `journal_home_test.dart` pins in `main_dev.dart` gain `server: server`. Expected after: `No issues
found!`; `+1316 ~9: All tests passed!`. Until Task 16, a Dev build has its server off (an empty address): install
nothing between.

```diff
diff --git a/app/lib/core/gate.dart b/app/lib/core/gate.dart
new file mode 100644
index 0000000..21ed451
--- /dev/null
+++ b/app/lib/core/gate.dart
@@ -0,0 +1,11 @@
+// THE GATE (C4-T item 3; head's message 46): no real dream passes through
+// the Anthropic adapter until the founder confirms that Anthropic's data
+// processing terms are saved, alongside Soniox's. Until then only SoulDreams
+// Dev, which holds invented nights only (R2), calls the Cohort 0 server, the
+// one deployment that may reach Anthropic (D180); the founder's app and the
+// testers' never name it (test/server_per_flavour_test.dart). The founder
+// opens it, on his word, in a commit of its own.
+abstract final class Gate {
+  /// Anthropic's data processing terms confirmed saved by the founder.
+  static const anthropicTermsSaved = false;
+}
diff --git a/app/lib/core/hosts.dart b/app/lib/core/hosts.dart
index a276a76..98717ed 100644
--- a/app/lib/core/hosts.dart
+++ b/app/lib/core/hosts.dart
@@ -1,5 +1,7 @@
 // Every host the app talks to lives here, and nowhere else (CLAUDE.md
-// R10, G9): our server's front door and Soniox's EU real-time endpoint.
+// R10, G9): our two servers' front doors (the testers' and, for SoulDreams
+// Dev and the founder's app, the Cohort 0 server's: D180) and Soniox's EU
+// real-time endpoint.
 abstract final class Hosts {
   /// Soniox's EU real-time transcription (technical-answers a; D69).
   static const soniox = 'wss://stt-rt.eu.soniox.com/transcribe-websocket';
@@ -7,4 +9,10 @@ abstract final class Hosts {
   /// Our server's function URL, set after the owner's first deploy on
   /// 2026-11-13 (D71 Q17). An empty address turns recording off.
   static const server = 'https://rflalarrw3i56zqth2ynh6hbby0vquly.lambda-url.eu-north-1.on.aws/';
+
+  /// The Cohort 0 server's function URL (D180): SoulDreams Dev's, and the
+  /// founder's app's when it calls a server; the only server that may reach
+  /// Anthropic's API. Set after the owner's first deploy of its stack; an
+  /// empty address turns Dev's recording off.
+  static const cohort0Server = '';
 }
diff --git a/app/lib/main_dev.dart b/app/lib/main_dev.dart
index a3ed9d6..a61aa1b 100644
--- a/app/lib/main_dev.dart
+++ b/app/lib/main_dev.dart
@@ -18,6 +18,7 @@ import 'package:flutter/widgets.dart';
 
 import 'app.dart';
 import 'core/flavour.dart';
+import 'core/hosts.dart';
 import 'core/keyboard_check.dart';
 import 'core/safe_log.dart';
 import 'feedback/feedback.dart';
@@ -45,18 +46,21 @@ void main() {
   // Recording by voice (D69, D71): the beta key comes from the owner's
   // file through --dart-define-from-file (R5); with none, recording is off.
   // The phone's own connection status decides MP·15 at the tap (D93 Q4).
+  // Every call goes to the Cohort 0 server (D180), with its own beta key.
+  const server = Hosts.cohort0Server;
   final recording = Recording.live(
     microphone: RecordMicrophone(),
     betaKey: const String.fromEnvironment('BETA_KEY'),
+    server: server,
     connection: ChannelConnection(),
   );
-  final feedback = liveFeedback(betaKey: const String.fromEnvironment('BETA_KEY'));
+  final feedback = liveFeedback(betaKey: const String.fromEnvironment('BETA_KEY'), server: server);
   // Each night's calls' counts and cost kept beside it (head's message 34).
-  final readNight = liveReading(betaKey: const String.fromEnvironment('BETA_KEY'), keepUsage: true);
-  final openNight = liveOpening(betaKey: const String.fromEnvironment('BETA_KEY'), keepUsage: true);
-  final reflectNight = liveReflection(betaKey: const String.fromEnvironment('BETA_KEY'), keepUsage: true);
+  final readNight = liveReading(betaKey: const String.fromEnvironment('BETA_KEY'), server: server, keepUsage: true);
+  final openNight = liveOpening(betaKey: const String.fromEnvironment('BETA_KEY'), server: server, keepUsage: true);
+  final reflectNight = liveReflection(betaKey: const String.fromEnvironment('BETA_KEY'), server: server, keepUsage: true);
   const read = bool.fromEnvironment('PREVIEW_READ') ? allRead : isRead;
-  final painter = Painter(livePainting(betaKey: const String.fromEnvironment('BETA_KEY')));
+  final painter = Painter(livePainting(betaKey: const String.fromEnvironment('BETA_KEY'), server: server));
   // The keyboard check (D50 1): only in a build made with
   // --dart-define=KEYBOARD_CHECK=true.
   runApp(
diff --git a/app/test/core/hosts_test.dart b/app/test/core/hosts_test.dart
index 14993bc..4b5ee19 100644
--- a/app/test/core/hosts_test.dart
+++ b/app/test/core/hosts_test.dart
@@ -15,4 +15,9 @@ void main() {
     expect(_functionUrl.hasMatch('https://abc123.lambda-url.us-east-1.on.aws/'), isFalse);
     expect(_functionUrl.hasMatch('http://abc123.lambda-url.eu-north-1.on.aws/'), isFalse);
   });
+
+  test('the Cohort 0 server: empty until its deploy, then its own', () {
+    expect(Hosts.cohort0Server.isEmpty || _functionUrl.hasMatch(Hosts.cohort0Server), isTrue);
+    expect(Hosts.cohort0Server, isNot(Hosts.server));
+  });
 }
diff --git a/app/test/journal/pages/journal_home_test.dart b/app/test/journal/pages/journal_home_test.dart
index 8932551..eb042a9 100644
--- a/app/test/journal/pages/journal_home_test.dart
+++ b/app/test/journal/pages/journal_home_test.dart
@@ -310,18 +310,19 @@ void main() {
     // Otherwise a night is read when it holds its readings (D155 item 2).
     expect(text, contains("bool.fromEnvironment('PREVIEW_READ') ? allRead : isRead"));
     expect(text, contains("betaKey: const String.fromEnvironment('BETA_KEY')"));
-    // Feedback, to our server with the same beta key (D152 item 5).
-    expect(text, contains("final feedback = liveFeedback(betaKey: const String.fromEnvironment('BETA_KEY'));"));
+    // Feedback, to our server with the same beta key (D152 item 5): the
+    // Cohort 0 server's (D180).
+    expect(text, contains("final feedback = liveFeedback(betaKey: const String.fromEnvironment('BETA_KEY'), server: server);"));
     // The readings, through our server with the same beta key (head's
     // message 33: SoulDreams Dev only).
     // Each night's calls' counts kept beside it (head's message 34).
-    expect(text, contains("liveReading(betaKey: const String.fromEnvironment('BETA_KEY'), keepUsage: true);"));
+    expect(text, contains("liveReading(betaKey: const String.fromEnvironment('BETA_KEY'), server: server, keepUsage: true);"));
     // The mirror and each turn, the same way (D164).
-    expect(text, contains("liveOpening(betaKey: const String.fromEnvironment('BETA_KEY'), keepUsage: true);"));
+    expect(text, contains("liveOpening(betaKey: const String.fromEnvironment('BETA_KEY'), server: server, keepUsage: true);"));
     // The close's reflections, the same way (D171).
-    expect(text, contains("liveReflection(betaKey: const String.fromEnvironment('BETA_KEY'), keepUsage: true);"));
+    expect(text, contains("liveReflection(betaKey: const String.fromEnvironment('BETA_KEY'), server: server, keepUsage: true);"));
     // A read night's own painting, through our server with the same key (D162).
-    expect(text, contains("final painter = Painter(livePainting(betaKey: const String.fromEnvironment('BETA_KEY')));"));
+    expect(text, contains("final painter = Painter(livePainting(betaKey: const String.fromEnvironment('BETA_KEY'), server: server));"));
   });
 
   testWidgets('a folder that cannot open: a blank page, a code', (tester) async {
diff --git a/app/test/server_per_flavour_test.dart b/app/test/server_per_flavour_test.dart
new file mode 100644
index 0000000..ebef0de
--- /dev/null
+++ b/app/test/server_per_flavour_test.dart
@@ -0,0 +1,33 @@
+// Each build's server (D180): SoulDreams Dev calls only the Cohort 0 server,
+// the one that may reach Anthropic; the testers' build never names it, and
+// the founder's not while the gate is shut (head's message 46). No test runs
+// the entry points, so this one reads them, comments removed.
+import 'dart:io';
+
+import 'package:flutter_test/flutter_test.dart';
+import 'package:souldreams/core/gate.dart';
+
+String _code(String path) => File(path).readAsLinesSync().map((line) => line.split('//').first).join('\n');
+
+void main() {
+  test('Dev sends every call to the Cohort 0 server', () {
+    final dev = _code('lib/main_dev.dart');
+    expect(dev, contains('const server = Hosts.cohort0Server;'));
+    expect(RegExp(r'Hosts\.server\b').hasMatch(dev), isFalse);
+    for (final call in ['Recording.live(', 'liveFeedback(', 'liveReading(', 'liveOpening(', 'liveReflection(', 'livePainting(']) {
+      final at = dev.indexOf(call);
+      expect(at, greaterThan(0), reason: call);
+      final end = dev.indexOf(');', at);
+      expect(dev.substring(at, end), contains('server: server'), reason: call);
+    }
+  });
+
+  test("the testers' entry point never names it", () {
+    expect(_code('lib/main.dart').contains('cohort0Server'), isFalse);
+  });
+
+  test("the gate is shut: the founder's app never names it", () {
+    expect(Gate.anthropicTermsSaved, isFalse);
+    expect(_code('lib/main_founder.dart').contains('cohort0Server'), isFalse);
+  });
+}
```

### Task 11 · Checks: the mutation rows

S467 to S507 in `tool/server_mutations.py`, one for each guard of Tasks 1 to 8; A1656 to A1659 in
`tool/app_mutations.py` for Task 10. Targeted rows only (D126): the app's with `--rows`; the server's as `.scratch/`
runners have (import the module, `unbroken_passes()`, then `run_row` for each). Expected: `rows 41 caught 41` and
`app mutations: 4 run, 4 caught`.

```diff
diff --git a/tool/app_mutations.py b/tool/app_mutations.py
index 7f8624e..6fd4d0a 100644
--- a/tool/app_mutations.py
+++ b/tool/app_mutations.py
@@ -6442,6 +6442,23 @@ ROWS = [
      '        openNight: widget.openNight,',
      '        openNight: null,',
      'test/journal/pages/journal_home_test.dart', "Dev's sender for the opening is handed to the journal"),
+    # D180: SoulDreams Dev calls the Cohort 0 server alone.
+    ('A1656', 'lib/main_dev.dart',
+     '    server: server,\n    connection: ChannelConnection(),',
+     '    connection: ChannelConnection(),',
+     'test/server_per_flavour_test.dart', 'Dev sends every call to the Cohort 0 server'),
+    ('A1657', 'lib/main_dev.dart',
+     'const server = Hosts.cohort0Server;',
+     'const server = Hosts.server;',
+     'test/server_per_flavour_test.dart', 'Dev sends every call to the Cohort 0 server'),
+    ('A1658', 'lib/core/hosts.dart',
+     "static const cohort0Server = '';",
+     'static const cohort0Server = server;',
+     'test/core/hosts_test.dart', 'the Cohort 0 server: empty until its deploy, then its own'),
+    ('A1659', 'lib/core/gate.dart',
+     'static const anthropicTermsSaved = false;',
+     'static const anthropicTermsSaved = true;',
+     'test/server_per_flavour_test.dart', "the gate is shut: the founder's app never names it"),
 ]
 
 
diff --git a/tool/server_mutations.py b/tool/server_mutations.py
index c34b514..534b9d2 100644
--- a/tool/server_mutations.py
+++ b/tool/server_mutations.py
@@ -1290,6 +1290,91 @@ ROWS = [
     ('S466', 'scripts/known-bad-table.ts', 'CHECK = /^([A-Z]-check)\\b/',
      'CHECK = /([A-Z]-check)\\b/',
      'test', 'a check name is its id, or null'),
+    # D179, D180, head's messages 46 and 47: the two deployments, the
+    # adapters' effort, the composed system, the setups, A's splits from 1,
+    # the wiring and the scripts.
+    ('S467', 'src/hosts.ts', ", 'api.anthropic.com']);", ']);',
+     'test', "Soniox's, Black Forest Labs' and Anthropic's hosts only"),
+    ('S468', 'src/parameter-names.ts', "return env[DEPLOYMENT_VARIABLE] === 'cohort0' ?", 'return env[DEPLOYMENT_VARIABLE] !== undefined ?',
+     'test', 'two deployments; the Cohort 0 one only when named exactly'),
+    ('S469', 'src/parameter-names.ts', '  ANTHROPIC_KEY_PARAMETER,\n]);', ']);',
+     'test', "each deployment's beta key; only Cohort 0 reads Anthropic's"),
+    ('S470', 'infra/stack.ts', 'resources: PARAMETERS_OF[props.deployment].map(', 'resources: PARAMETERS_OF.cohort0.map(',
+     'test', "the Cohort 0 server's keys: its own beta key, and Anthropic's"),
+    ('S471', 'infra/stack.ts', "...(props.deployment === 'cohort0' ? { [DEPLOYMENT_VARIABLE]: 'cohort0' } : {}),", '[DEPLOYMENT_VARIABLE]: props.deployment,',
+     'test', 'the Cohort 0 server names itself; the testers one sets nothing'),
+    ('S472', 'src/anthropic.ts', "'anthropic-version': ANTHROPIC_VERSION", "'anthropic-version': '2023-06-01'",
+     'test', 'the request: system blocks first, the words last, nothing else'),
+    ('S473', 'src/anthropic.ts', '    inference_geo: geo,\n', "    inference_geo: geo === 'global' ? 'us' : geo,\n",
+     'test', 'global inference when asked, and the answer must say so'),
+    ('S474', 'src/anthropic.ts', "if (usage['inference_geo'] !== geo) throw", "if (usage['inference_geo'] === 'x') throw",
+     'test', 'inference anywhere but where asked, or not said, fails'),
+    ('S475', 'src/anthropic.ts', "if (stop === 'refusal') throw", "if (stop === 'refusals') throw",
+     'test', 'the stop reasons: refusal, cut, any other, each a code'),
+    ('S476', 'src/anthropic.ts', "if (stop !== 'end_turn') throw", "if (stop === 'tool_use') throw",
+     'test', 'the stop reasons: refusal, cut, any other, each a code'),
+    ('S477', 'src/anthropic.ts', ".filter((block) => block['type'] === 'text')", ".filter((block) => block['type'] !== 'image')",
+     'test', 'no text block, or an empty one, is -5'),
+    ('S478', 'src/anthropic.ts', 'if (reply.status !== 200) throw', 'if (reply.status >= 500) throw',
+     'test', 'a status other than 200 is its code; the body unread'),
+    ('S479', 'src/anthropic.ts', '> REQUEST_BYTES_LIMIT) throw', '> REQUEST_BYTES_LIMIT * 256) throw',
+     'test', 'a request over the byte limit: never sent, key unread'),
+    ('S480', 'src/anthropic.ts', "if (cache) throw new Error('no-caching');", "if (cache && prompt.words === '') throw new Error('no-caching');",
+     'test', 'refused before sending: no cap, no words, caching, not Claude'),
+    ('S481', 'src/anthropic.ts', 'max_tokens: choice.maxOutputTokens + THINKING_ROOM,', 'max_tokens: choice.maxOutputTokens + 0 * THINKING_ROOM,',
+     'test', 'the request: system blocks first, the words last, nothing else'),
+    ('S482', 'src/effort.ts', "return { effort, thinking: { type: 'between_tools' } };", 'return { effort };',
+     'test', 'the thinking budget as effort: each model its least thinking'),
+    ('S483', 'src/anthropic.ts', "const m = geo === 'us' ? US_MULTIPLIER : 1;", "const m = geo === 'us' ? 1 : US_MULTIPLIER;",
+     'test', 'the prices as read, per million tokens, in millionths per token'),
+    ('S484', 'src/effort.ts', 'if (budget > 0) return { effort, thinking:', 'if (budget > 1024) return { effort, thinking:',
+     'test', 'the thinking budget as effort: each model its least thinking'),
+    ('S485', 'src/bedrock.ts', 'output_config: { effort },', "output_config: { effort: effort === 'medium' ? 'low' : effort },",
+     'test', 'thinking as effort, never a budget, the room on top'),
+    ('S486', 'src/bedrock.ts', 'return choice.maxOutputTokens + THINKING_ROOM;', 'return choice.maxOutputTokens + 0 * THINKING_ROOM;',
+     'test', 'thinking as effort, never a budget, the room on top'),
+    ('S487', 'src/models.ts', 'if (failure instanceof ModelFailure) safeLog(', 'if (failure instanceof ModelFailure && failure.code > 0) safeLog(',
+     'test', 'a model failing by code: the call fails, its code logged'),
+    ('S488', 'src/steps-table.ts', "if (parts.length !== 2) throw new Error('no-preface-mark');", "if (parts.length > 2) throw new Error('no-preface-mark');",
+     'test', 'no preface mark, two marks, or another mark left: refused'),
+    ('S489', 'src/steps-table.ts', "if (MARK.test(text)) throw new Error('inserts');", "if (MARK.test(text) && text === '') throw new Error('inserts');",
+     'test', 'no preface mark, two marks, or another mark left: refused'),
+    ('S490', 'src/steps-table.ts', 'entry !== undefined && entry.cohort0 && entry.inserts === 0', 'entry !== undefined && entry.inserts === 0',
+     'test', 'live: one Cohort 0 entry, no inserts'),
+    ('S491', 'src/steps-table.ts', 'const s = entry.setups[which];', "const s = entry.setups[which === 'B' ? 'A' : which];",
+     'test', "Draft 2's setups: A all Opus, B its own"),
+    ('S492', 'src/door.ts', 'deps.readParameter(deps.betaKeyParameter ?? BETA_KEY_PARAMETER)', "deps.readParameter(deps.betaKeyParameter === '' ? '' : BETA_KEY_PARAMETER)",
+     'test', "the door reads its own deployment's beta key"),
+    ('S493', 'src/opening.ts', "!('dreams' in answer) && 'splits' in answer;", "!('dreams' in answer);",
+     'test', 'neither dreams nor splits, or another key: the mirror fails'),
+    ('S494', 'src/opening.ts', '(recording as number) < 1 ||', '(recording as number) < 0 ||',
+     'test', "A's recording 1 is the first sent, 2 the second"),
+    ('S495', 'src/opening.ts', 'recording: (recording as number) - 1,', 'recording: (recording as number) - 0,',
+     'test', "A's recording 1 is the first sent, 2 the second"),
+    ('S496', 'src/handler.ts', "const anthropic = deployment === 'cohort0' && cohort0.models === 'anthropic';", "const anthropic = cohort0.models === 'anthropic';",
+     'test', "the testers' server never reaches Anthropic, whatever the setting"),
+    ('S497', 'src/handler.ts', "const anthropic = deployment === 'cohort0' && cohort0.models === 'anthropic';", "const anthropic = deployment === 'cohort0';",
+     'test', 'Cohort 0, Anthropic off: the stand-ins, nothing sent'),
+    ('S498', 'src/handler.ts', 'betaKeyParameter: BETA_KEY_OF[deployment],', 'betaKeyParameter: BETA_KEY_OF.testers,',
+     'test', 'the Cohort 0 server answers its own key, not the testers'),
+    ('S499', 'src/handler.ts', 'live: liveEntry(step, tableOf()) !== undefined,', 'live: tableOf().length > 0,',
+     'test', 'Cohort 0, Anthropic on: an unwired step keeps its stand-in'),
+    ('S500', 'src/handler.ts', 'return entry === undefined ? lettered(step) :', "return entry === undefined || step === 'mirror' ? lettered(step) :",
+     'test', 'Cohort 0, Anthropic on: the mirror calls Opus, A composed'),
+    ('S501', 'src/handler.ts', 'prices: anthropicPrices(GEO),', "prices: anthropicPrices(GEO === 'us' ? 'global' : GEO),",
+     'test', 'Cohort 0, Anthropic on: the mirror calls Opus, A composed'),
+    ('S502', 'src/models.ts', "export const COHORT0_MODELS: Cohort0Models = 'stand-in';", "export const COHORT0_MODELS: Cohort0Models = 'anthropic';",
+     'test', 'Cohort 0, Anthropic off: the stand-ins, nothing sent'),
+    ('S503', 'scripts/three-models.ts', 'dreams: n.dreams })', 'dreams: n.dreams.slice(0, 1) })',
+     'test', 'three models: night-only steps, each model, each night'),
+    ('S504', 'scripts/three-models.ts', "if (pick !== 'three') return [{ model: step.setups[pick].model,", "if (pick !== 'three') return [{ model: step.setups.A.model,",
+     'test', 'a setup asks each step of its own model and budget'),
+    ('S505', 'scripts/cases.ts', ".replace(` ${n21[1] ?? ''} `, ' ');", ".replace(` ${n21[1] ?? ''}! `, ' ');",
+     'test', "the cases from the checked copy: N21's kept text, N23, N25"),
+    ('S506', 'scripts/run.ts', '() => r.readKey(ANTHROPIC_KEY_PARAMETER),', '() => r.readKey(`${ANTHROPIC_KEY_PARAMETER}-x`),',
+     'test', "the runner's Anthropic way: the key by name, no config"),
+    ('S507', 'scripts/cases.ts', 'deps.save(name, { case: c.name, model, failed: true });', 'deps.save(name, { case: c.name, model, failed: !true });',
+     'test', 'a case whose call fails is saved as failed, nothing more'),
 ]
 
 
```

### Task 12 · [ON THE OWNER'S WORD] The switch: the real model in the Cohort 0 server

Only after Tasks 13 to 17 have passed and the owner says so in words. One
commit: `COHORT0_MODELS` becomes `'anthropic'` in `server/src/models.ts`; the one test that pins it
(`handler.test.ts`, "Cohort 0, Anthropic off: …", its last assertion) and row S502 flip with it (S502's old and new
swap). Expected: `ℹ tests 399`, `ℹ fail 0`; S502 caught. THE GATE stays shut (it is the founder's, Task 10): with the
switch on, still only Dev, with invented nights only, reaches Anthropic. Then Task 15's deploy of `SoulDreamsCohort0` again (the
testers' server is never redeployed for it), then Task 18. To turn it off: the same commit reverted, and that deploy.

### Task 13 · [OWNER] Anthropic's Console: the workspace, US-only, a spend limit, the key

In the Claude Console (platform.claude.com), signed in as the owner, never with a real night anywhere in it (the
Console and its playground are outside any retention arrangement):

1. **Workspaces** (`/settings/workspaces`): create one for the Cohort 0 server only, for example `souldreams-cohort0`.
   Its workspace geo shows `us` (the only one offered).
2. **Data residency** (`/settings/data-residency`), that workspace: Inference geo **Allowed** `us` only, **Default**
   `us`; Save, Confirm (D180, question 3).
3. **Spend limits** (`/settings/spend-limits`): a monthly limit on that workspace (question 14; lean USD 50).
4. **API keys**: create one key in that workspace, named `souldreams-cohort0-server`. Copy it once, straight into Task
   13's prompt; it is never written to a file, a note or a chat.
5. Zero data retention: the founder's application (D180) is for this organization. THE GATE (head's message 46): the
   founder confirms that Anthropic's data processing terms are saved (alongside Soniox's) before any real dream passes
   through the adapter; until then, invented nights only.

Expected: one workspace, US-only, a limit set, one key. Anything the Console shows differently: stop and bring it.

### Task 14 · [OWNER] The Cohort 0 server's two keys into Parameter Store

Paste 1 — Terminal (Anthropic's key, read from a hidden prompt; it shows nothing as you paste)

```
cd ~/Developer/soul-dreams-app && read -rs "K?Anthropic API key: " && echo && aws ssm put-parameter --name /souldreams/anthropic-key --type SecureString --value "$K" --profile <workload profile> --region eu-north-1 --query Version --output text; unset K; aws ssm get-parameter --name /souldreams/anthropic-key --with-decryption --profile <workload profile> --region eu-north-1 --query 'length(Parameter.Value)' --output text
```

Expected: `1`, then the key's length (a number above 50). `ParameterAlreadyExists`: stop (it is never overwritten here).

Paste 2 — Terminal (the Cohort 0 server's own beta key: 48 letters and digits, the beta key's shape, made on the Mac,
never shown)

```
cd ~/Developer/soul-dreams-app && K=$(LC_ALL=C tr -dc 'A-Za-z0-9' < /dev/urandom | head -c 48) && aws ssm put-parameter --name /souldreams/cohort0/beta-key --type SecureString --value "$K" --profile <workload profile> --region eu-north-1 --query Version --output text; unset K; aws ssm get-parameter --name /souldreams/cohort0/beta-key --with-decryption --profile <workload profile> --region eu-north-1 --query 'length(Parameter.Value)' --output text
```

Expected: `1`, then `48`.

Dev's define file is not changed yet: it changes in Task 16, when Dev points to the Cohort 0 server (D181).

### Task 15 · [OWNER] The deploy of the Cohort 0 server

The testers' server is not deployed for this branch (its template is unchanged; its code would carry the adapter
unused). Only the new stack:

Paste 1 — Terminal

```
cd ~/Developer/soul-dreams-app/server && npm run build && npx cdk diff SoulDreamsCohort0 -c account=<workload id> --profile <workload profile>
```

Expected: a new stack: every resource added (the same kinds as `SoulDreamsServer`: a role and its policy, the Lambda
and its function URL and permissions, a log group, a bucket and its policy), the policy's `ssm:GetParameter` resources
ending `parameter/souldreams/cohort0/beta-key`, `soniox-key`, `bfl-key` and `anthropic-key`, the Lambda's variables
`FEEDBACK_BUCKET` and `SOULDREAMS_DEPLOYMENT` = `cohort0`. Nothing about `SoulDreamsServer`. Anything else: stop and
bring the diff.

Paste 2 — Terminal (only if Paste 1 was as expected)

```
cd ~/Developer/soul-dreams-app/server && npx cdk deploy SoulDreamsCohort0 -c account=<workload id> --profile <workload profile>
```

Expected: `SoulDreamsCohort0` created, with its outputs `Url` (a function URL in eu-north-1, not the testers') and
`FeedbackBucket`. Bring the `Url` value for Task 16. With the switch off it answers exactly as the testers' server.

### Task 16 · The Cohort 0 server's address (after Task 15)

One commit, from the owner's `Url`: `Hosts.cohort0Server` in `app/lib/core/hosts.dart` takes it (as D71 Q17 did for
the first server). Expected: `fvm flutter test` `+1316 ~9: All tests passed!` (`hosts_test.dart` checks its shape and
that it is not the testers').

Then, because Dev now points to the Cohort 0 server, the owner puts that server's beta key in Dev's own define file in
place of the testers' (D181). The key goes from Parameter Store straight into the file, never shown; only the file's
key names are printed.

Paste 1 — Terminal

```
cd ~/Developer/soul-dreams-app && aws ssm get-parameter --name /souldreams/cohort0/beta-key --with-decryption --profile <workload profile> --region eu-north-1 --query Parameter.Value --output text | python3 -I -c 'import json, os, sys; p = os.path.expanduser("~/.soul-dreams/recording-dev.json"); d = json.load(open(p)); k = sys.stdin.read().strip(); assert len(k) == 48 and k.isalnum() and "BETA_KEY" in d; d["BETA_KEY"] = k; open(p, "w").write(json.dumps(d, indent=2) + "\n"); print("BETA_KEY replaced; names:", sorted(d))'
```

Expected: `BETA_KEY replaced; names: [...]` with the same names as before, `BETA_KEY` among them. An `AssertionError`:
stop (nothing was written). Dev may then be built.

### Task 17 · [OWNER] The first real run, invented nights only, on the Mac (THE GATE shut)

Claude Code never runs this (R13). It reads Anthropic's key from Parameter Store with the owner's profile; what the
models say goes to the folder named, never to a log. Expected cost: well under USD 2 in all.

Paste 1 — Terminal (setup A, then setup B, then all three models; then Draft 2's cases)

```
cd ~/Developer/soul-dreams-app/server && export AWS_PROFILE=<workload profile> && node scripts/run.ts setup --setup A --live --via anthropic --out ../.scratch/live/setup-A && node scripts/run.ts setup --setup B --live --via anthropic --out ../.scratch/live/setup-B && node scripts/run.ts three-models --live --via anthropic --out ../.scratch/live/three && node scripts/run.ts cases --live --via anthropic --out ../.scratch/live/cases; echo "exit $?"; unset AWS_PROFILE
```

Expected: lines of numbers only (`scriptStep …`, `modelUsage …`, `scriptEnd 6 2` for each setup run (6 nights of A;
D and J skipped for their inserts), `scriptEnd 18 2` for the three models, `scriptEnd 9 0` for the cases), then `exit 0`;
folders of JSON files: 6, 6, 18 and 9. A `modelFailed <step> <model> <code>` line: stop and bring the line only (its
code says which: 401 the key, 400 a request Anthropic refuses (questions 2, 3), 429 a limit, -2 a refusal, -3 cut at
the cap (question 2), -6 the geo). `exit 1` after the cases: a case failed; bring the counts.

Paste 2 — Terminal (the phone's code judges the cases)

```
cd ~/Developer/soul-dreams-app/app && fvm flutter test test/readings/live_cases_test.dart --dart-define=LIVE_CASES=$PWD/../.scratch/live/cases
```

Expected: `+9: All tests passed!`. A failure is a finding about a model's answer, not a defect: bring the test names
that failed (they name the case and the model), never the answers' text into a chat. The head and Interpretation read
the folders themselves (they hold only invented nights).

### Task 18 · [OWNER] The by-eye look in SoulDreams Dev, invented nights only (after Task 12 and its deploy; THE GATE shut)

1. Build Dev with its define file (the Cohort 0 server's beta key) and install as always.
2. On the typing screen, type the invented night `one-telling-three-dreams-en` from `fixtures/invented-nights.json`
   word for word; Start Interpretation.
3. Expected: AI·7 while it waits a few seconds, then the mirror shows the boxes the phone cut from A's answer (three,
   if Opus split it as Draft 2 asks); the words are exactly those typed. The questions, readings and close still show
   their stand-ins (until the next branch, Part 8).
4. Repeat with `two-dreams-en` and `one-dream-sv`. Expected: their dreams, no split invented.
5. Recording by voice and feedback work as before (now through the Cohort 0 server). No real night is ever typed or
   spoken into Dev (R2).

A failure shows C4-P·6 alone, as before; bring what was on screen, not the night.

### Task 19 · Docs: Status.md

The current branch's entry for `anthropic-api` (D179, D180; this plan); the rulings during it, one line each; the two
deployments and which build calls which; THE GATE and who opens it; the road ahead (the orchestration branch, Part 8;
ZDR and Anthropic's terms; Model Work's restated effort values); the counts (server 399 tests, app 1316 and 9 skipped,
rows S467 to S507 and A1656 to A1659). Status points to the record; it restates no ruling.

### Task 20 · The full mutation runs (D126)

Once, after Task 18: `app mutations` and `server mutations`, the owner's full runs; then the merge, the owner's.

## Part 4 · Questions (numbered; a blank is not a yes)

1. **Answered (D180):** a separate Cohort 0 deployment, the only one that holds Anthropic's key and permission; Dev and
   the founder's app point to it; R4's wording stays. Built as Tasks 1, 5, 7, 10.
2. **Answered (head's message 46): effort levels on both adapters, the plan's values provisional until Model Work's
   restated per-step values arrive (Tasks 2, 3).** What was asked: Anthropic's pages say Opus,
   Sonnet and Haiku 5.5 refuse `budget_tokens`; Opus 5.5 cannot stop thinking; thinking counts within `max_tokens`.
   The table's budgets (0, 1024, 2048) and caps (120 to 1,200 tokens) were written for budgets. Lean, until Model Work
   restates the table in effort: budget 0 is effort `low` with the least thinking each model allows (Opus: none can be
   asked; Sonnet `between_tools`; Haiku `disabled`), 1024 `medium` and 2048 `high` with adaptive thinking (`EFFORTS`);
   `max_tokens` is the cap plus 8,000 (`THINKING_ROOM`), and an answer cut at `max_tokens` fails (-3), so the visible
   cap is not enforced by the API and the thinking is paid as output (the logged cost shows it). Changing either is one
   line.
3. **Answered (D180):** `"us"`, the workspace allowing `us` only.
4. **The preface (for the head).** Draft 2's step files mark where their preface goes (`⟨_preface-data.md⟩`). Lean: the
   system prompt is the file with that mark replaced by the preface's text, exactly once; any other mark left refuses
   (an insert not built). The check files carry no mark, so the known-bad script still sends preface and file as two
   blocks (`filesFor`): should the checks' files carry the mark too? (The orchestration branch needs the answer.)
5. **Answered (head's messages 46, 47):** A returns its splits alone; the phone cuts the kept text and builds the
   mirror's dreams; `recording` counts from 1 in the order sent, which Model Work states in A.md (Task 6).
6. **The 90,000-byte request cap**, which keeps Haiku 5.5 below its dearer prices over 100,000 tokens on the
   assumption that no token is shorter than a byte. Today's largest prompt is about 6 kB. Lean: yes.
7. **Answered (D180; head's message 46):** the founder is applying for zero data retention, and THE GATE now includes
   Anthropic's data processing terms: no real dream through the adapter until the founder confirms them saved (Task
   10's gate; invented nights only until then).
8. **Prompt caching.** ZDR-eligible, opt-in, fixed text only, at least 512 tokens. Lean: off in this branch; the
   orchestration branch asks again (its fixed text is longer and repeats per night).
9. **Refusal fallbacks** (Anthropic's server-side fallback, in beta, re-runs a refused request on another model). Lean:
   off; a refusal is a failure (-2) and takes the route's failure path, so no other model answers a dreamer unseen.
10. **A package.** Anthropic's SDK (`@anthropic-ai/sdk`) would need bundling into the Lambda (its folder carries no
    `node_modules`). Lean: none; the runtime's `fetch`, as for BFL.
11. **Which setup Dev runs.** Lean: `ACTIVE`, setup A (all Opus 5.5); B by the scripts.
12. **Answered (D180):** the orchestration is the next branch, right after this one (Part 8).
13. **Answered (D181):** `~/.soul-dreams/recording-dev.json` is Dev's own; the Cohort 0 server's beta key replaces the
    testers' in it when Dev points to that server (Task 16's paste).
14. **A spend limit** on the workspace. Lean: USD 50 a month until the server's own counter (D69) comes.
15. **The geo check is strict**: an answer that does not report `inference_geo` fails. Lean: keep; the first run shows
    whether every answer carries it.
16. **Answered (D181):** both servers share Soniox's and BFL's keys.
17. **Answered (D181):** Cohort 0's feedback reader comes in the orchestration branch; until then the owner reads
    Cohort 0's bucket by the same command with `--stack-name SoulDreamsCohort0` changed by hand.

## Part 5 · Owner tasks, in order

The code (Tasks 1 to 11, Sonnet-level care). Then Task 13 (the Console), Task 14 (the two keys), Task 15 (the Cohort 0
stack's deploy), Task 16 (the address, a commit; then Dev's define file), Task 17 (the first real run on invented nights
and the judge), then the owner's word for Task 12 (the switch), Task 15's deploy again, Task 18 (the by-eye look in
Dev), Task 19 (Status), Task 20 (the full runs), the merge. THE GATE is the founder's, at any time after Task 17, in a
commit of its own; until then invented nights only.

## Part 6 · How this plan was proven

1. **Built in a scratch copy** (`.scratch/aa/`, the repository copied without `.git`, the server's `node_modules`
   linked): for the plan's first version (`f79f9d1`), rebuilt from the base for D180 (`450c943`), and again for head's
   messages 46 and 47 and D181; each task built test-first, a snapshot after each (`u1`, `v2` to `v11`), every snapshot
   green: server tests 358, 375, 375, 380, 383, 386, 394, 399, 399, 399, 399; `npm run check` clean throughout; the
   app's at Task 10 `+1316 ~9`.
2. **Replayed**: the eleven blocks of Tasks 1 to 11, applied in order with `git apply` (`GIT_CEILING_DIRECTORIES` set)
   to a fresh copy of the base, give exactly `v11` (no difference in `server/src`, `server/test`, `server/scripts`,
   `server/infra`, `app/lib`, `app/test`, `tool`); there: `npm run check` clean, `ℹ tests 399`, `ℹ fail 0`;
   `fvm flutter analyze` `No issues found!`; `fvm flutter test` `+1316 ~9: All tests passed!`; `guards.py --walk` on a
   clean copy `all passed`.
3. **Rows**: S467 to S507 run targeted: `rows 41 caught 41` (earlier forms of three rows did not type-check, which the
   runner reports as missed, and were rewritten); A1656 to A1659: `app mutations: 4 run, 4 caught`.
4. **The judge**: a fake run (the cases' own quotes as the answers, A's recording given as 1, through the real A and B
   files composed) wrote a folder; the judge passed it (`+9`); a second folder with N21 answered by a start found twice failed it (`+6 -3`).
5. **Both stacks synthesized** in `stack.test.ts` (no AWS): the testers' template keeps its three grants and one
   variable; the Cohort 0 one has the same resource kinds, four grants with Anthropic's, and its variable.
6. **Not proven here**: anything live: Anthropic's real answers and headers, the key's reading from Parameter Store,
   the deploy (`cdk diff` against the account), Dev on the phone.

## Part 7 · Banked findings

- **B1** The Bedrock adapter now sends effort (Task 3); where Converse carries `output_config` and `thinking`
  (`additionalModelRequestFields`) is read on AWS's own page when AWS opens.
- **B2** `SETUPS` in `models.ts` stay stand-ins, and `LETTERS` stays empty for the stand-in routes; the Cohort 0 server
  uses `setupsFrom` and `systemOf` instead. The orchestration branch removes one of the two ways.
- **B3** The known-bad script still uses `filesFor` (question 4) and waits for the checks' tails (question 78 of
  `interpretation-flow`).
- **B4** Non-streaming requests, 50 seconds each inside the Lambda's 60: enough for today's caps; the orchestration's
  chain will not fit (Part 8).
- **B5** `tool/read_feedback.sh` reads the testers' stack's bucket only (question 17).

## Part 8 · Next branch, right after this one: the orchestration (D180 item 12), an outline

**Goal.** Cohort 0 gets real readings: every Cohort 0 entry of `steps.json` runs, in its order, through the one
interface, each with its check, on the Cohort 0 server, so the opening's turns, the readings, the band, the close's
reflections and the recurrence are written at run time by the model under its checks (R1: that is not us writing
words). Planned after this branch's merge, from what the first real run (Task 17) shows.

**What it needs first (questions for the head, in that plan's Part 4):** the request layout of every entry
(`request_layout`: its fixed user blocks and dynamic tail, in an exact form, as A's and B's are now asked to be); each
check's tail and its fail marker (question 78 of `interpretation-flow`); the build-time inserts (`inserts_at_build`:
the founder's lists TECH·3 and TECH·5, the register's Must/Never lines, The Opening's and The Close's items), copied by
the owner's import so a step's marks can be filled (R1: the build never writes them); questions 2, 4 and 5 answered;
the runs' order and their `runs` and `on_failure` rules confirmed as the table states them; Interpretation's review of
`review/` (C159-I item 10) for Z, Y and N-kept-words, which stay out until then.

**What it builds (sketch).**
1. One orchestrator in the server (`orchestrate.ts`): for each route, the entries it runs, in the table's order, each
   call through `callModel` with its own system (`systemOf`, inserts filled) and its tail built by one function per
   layout; each entry's answer parsed strictly; its check called on the answer (the check's tail), and a failed check
   taking the entry's `on_failure` path (its stand-in line, a retry where the table says, or the route's failure);
   numbers only in the logs; every call's counts and cost kept beside the night as now.
2. `STEP_RUNS` filled for the group steps (opening, readings, checks, recurrence, reflection), or the routes calling
   the letter steps directly, so `liveEntry` covers each; `LETTERS` and the stand-in `SETUPS` retired (B2).
3. Streaming, or a longer Lambda timeout, for a reading's chain (B4); the Cohort 0 stack only.
4. The phone unchanged where the answers keep today's shapes; where an entry's output differs from the stand-in's
   shape, a question first (it would change what the dreamer sees).
5. The three-model scripts and the known-bad run for every entry and check, on invented nights, through the
   orchestrator itself; the known-bad tables proven failing on every check before Cohort 0 (C156-I section 4).
6. Caching asked again (question 8): the orchestrator's fixed text is long and repeats for each night.

**Owner checks then:** the first real chain on invented nights (scripts), then real readings in Dev on invented
nights, by eye; the founder's own nights only after his ZDR decision (question 7).

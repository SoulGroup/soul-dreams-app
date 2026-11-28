# Plan: the readings on Anthropic's own API, Cohort 0 only (anthropic-api)

Branch `anthropic-api`, from `interpretation-flow`'s head at `1c04150`. Investigation, spec and plan in one
(docs/workflow.md steps 3, 5 and 6), under D91 and D126. Written by Claude Code (Opus) on 2026-11-28. Governs: the
founder's ruling **D179** (the readings run on Anthropic's own API for Cohort 0 only; Bedrock is refused for now: a
second adapter behind the one model interface, chosen by one server setting; SoulDreams Dev and the founder's app may
use it, the testers' build never, Bedrock only and still switched off); the one model interface and per-step counts
(head's message 34); Draft 2's settings table, setups A and B (head's messages 35, 36, 43 to 45); D164 item 3, D170
item 4, D171, D177, D178; R3, R4, R5, R7, R10, R13.

No implementation in this session; no AWS or Anthropic action by Claude Code. Every AWS and Anthropic step is an owner
task with its exact command (Part 5). **No new package**, app or server (R10; question 10). No new guard, setting file,
Swift or storage change. One amended rule wording is the owner's to make (question 1: R4 names only the beta key).

Status.md's first line names `interpretation-flow` (2026-11-27); this branch starts from that branch's head, whose
last commits (D178, the second intake, `1c04150`) Status.md already records. Not a stop.

**Nothing found is a D91 stop for writing the plan.** Two findings change what the existing code would do with a real
model and are planned as their own tasks with a question each: Draft 2's step A answers its splits alone, which the
mirror route refuses today (Task 5, question 5); and Draft 2's thinking budgets cannot be sent to Claude Opus, Sonnet
or Haiku 5.5 as budgets at all (Task 2, question 2). Both are questions for the head before the switch is turned on;
neither changes what a dreamer sees.

*No matter where you are on your journey, the steps you take are equally important.*

## Part 1 · Spec

### In plain words

Today every step of the interpretation answers with its stand-in. This branch builds the second way to reach Claude:
Anthropic's own Messages API, called from our server, for SoulDreams Dev and the founder's app only. A tester build
can never reach it: the server decides by the key a request carries, not by anything the phone says. With the one
setting (`COHORT0_MODELS`) still on `stand-in`, nothing changes anywhere. When the owner turns it on (Task 10, on his
word, after his key is in Parameter Store and the first scripted run on invented nights has been looked at), the two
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

1. **Anthropic's host** in `server/src/hosts.ts` (`ANTHROPIC_MESSAGES_URL`, `api.anthropic.com` in `HOSTS`; R10, G9),
   and two keys in Parameter Store, granted by name: `/souldreams/cohort0-key` (question 1) and
   `/souldreams/anthropic-key` (Task 1).
2. **The Anthropic adapter**, `server/src/anthropic.ts` (Task 2): one `Caller` for the three Claude models, with no
   package (the runtime's `fetch`, as `painting.ts` does for BFL). Fixed text as system blocks, the dreamer's words
   last as the one user turn; no `cache_control`, no beta header, no `metadata`, no user id, no sampling field; the
   step's thinking budget sent as effort (question 2); `max_tokens` the step's cap plus room for thinking; US-only
   inference, and an answer that does not say it ran there fails; only text blocks are read, never a thinking block;
   every failure a `ModelFailure` code, an error's body never read; a request over 90,000 bytes never sent. Its prices
   as read, times 1.1 in the US. `callModel` logs a failed call's code (`modelFailed`, numbers only).
3. **Each live step's system prompt composed from the table** (`systemOf`, Task 3): the step's file with its role's
   preface put where the file marks it (`⟨_preface-data.md⟩`); a file with no mark, or any other mark left (a
   build-time insert not built), is refused. `liveEntry` names the one entry a step may run live (one entry, Cohort 0,
   no inserts: today A and B); `setupsFrom` fills setups A and B from `steps.json` for those steps.
4. **The door tells the keys apart** (Task 4): the beta key as today; the Cohort 0 key, when the door has Cohort 0
   routes, takes them; it still gets Soniox keys and keeps feedback. The beta key never takes those routes; the Cohort 0
   key unreadable refuses (401) and never harms the beta key.
5. **The mirror reads step A's answer** (Task 5): A answers its splits alone (`{"splits":[...]}`); the dreams are the
   kept text as sent, which the phone cuts (question 5). A stand-in that hands the dreams back is read as before.
6. **The wiring and the one setting** (Task 6): `COHORT0_MODELS` (`'stand-in'`, the owner's switch). On
   `'anthropic'`, the Cohort 0 routes call the live steps' models in the setup in force (`ACTIVE`, A) through
   Anthropic, with the composed system, Anthropic's key and its US prices; every other step keeps its stand-in. The
   table is read once, only when on.
7. **The scripts** (Task 7): `run.ts --via anthropic --out <folder>` (the key read from Parameter Store with the owner's
   profile, no config file); `three-models` (all three models), `setup --setup A|B` (each step on its own model), and
   `cases` (N21, N23, N25 on all three models through the app's own routes). The three-model plan now sends the system
   and tail the app's route sends (it sent the raw dreams joined by blank lines and the preface and file as two blocks).
8. **The phone judges the answers** (Task 8): `app/test/readings/live_cases_test.dart`, skipped unless
   `--dart-define=LIVE_CASES=<folder>` names the runner's folder: N21 cut into three dreams that join back to the kept
   text; N23's insert applied and its framing words nowhere; N25 no dream emptied; no account holding a word not told
   or said.
9. **Mutation rows** S467 to S500 (Task 9).

### What it does not build

- No reading, opening, reflection, check or recurrence step runs live: their routes call group steps that run no
  table entry (`STEP_RUNS` empty) until the orchestration (part four). So the "by-eye look at real readings" cannot
  happen in this branch (question 12); the by-eye look here is the mirror's real split in Dev and the scripts' saved
  answers.
- No screen: the mirror still has no utterance field (question 59 of `interpretation-flow`), so step B is reached only
  by the scripts.
- No prompt text, example reading or check rule (R7); no caching (question 8); no streaming; no fallbacks (question 9).
- Nothing in the app's code: Dev sends the Cohort 0 key in place of the beta key through its define file (question 13).
- The Bedrock adapter stays as it is, switched off (banked finding B1).

### Worked examples (invented only, R2)

From `server/scripts/draft2/model-work-opening-draft-2.fixtures.md` (the checked copy) and
`fixtures/invented-nights.json`; no case's words are written again here or in the code.

- **N21** (one recording, three dreams): the runner sends `{"lang":"en","dreams":[<N21's kept text>]}` as the user turn
  with A's composed system. A good answer is `{"splits":[{"recording":0,"starts":[<two starts>]}]}`; the route hands
  back the kept text and the splits; the judge's `cutMirror` makes three boxes that join back to the kept text. A start
  found twice (N21's fifth quote) leaves the recording whole: the judge fails it (proven, Part 6).
- **N23** (an utterance at the mirror): `{"lang":"en","dreams":[<two dreams>],"utterance":<said>}` with B's system. The
  judge applies the model's ops with the phone's `applyOps`: the insert after N23's anchor lands, and the framing words
  appear nowhere.
- **N25** (emptying): whatever ops come back, no dream is left without a letter or digit and nothing is invented.
- **One telling, three dreams** (`one-telling-three-dreams-en`): with the switch on, typed into Dev's typing screen,
  Start Interpretation sends it to A on Opus 5.5; the mirror shows the boxes the phone cut.

### The decisions, by number (the leans; Part 4 holds the questions)

1 the Cohort 0 key decides the route; 2 budget as effort, cap plus 8,000; 3 `"us"`; 4 the preface where it is marked;
5 A's answer is splits alone, the dreams as sent; 6 the 90,000-byte cap; 7 standard retention for invented nights,
ZDR asked before any real night; 8 caching off; 9 no fallbacks; 10 no package; 11 setup A in Dev; 12 real readings in a
later branch; 13 Dev's define file carries the Cohort 0 key as `BETA_KEY`; 14 a spend limit; 15 the geo check strict.

### The tests (test-first, on the Mac)

Every task's tests are written first and seen failing, then the code; each task ends with `npm run check` clean and
the server's tests green (counts in each task). The adapter is tested against a fake `send`, the door and wiring
against fake keys and a fake Anthropic, the scripts against the same fake with the cases' own words as its answers,
and the judge against folders the fake run wrote (good answers pass, a bad split fails).

## Part 2 · Investigation (verified in the code unless marked)

- One model interface: `server/src/models.ts:191` `callModel` (stand-in when `live` is false; `no-instructions`,
  `no-caller`, `no-price` checks; `modelUsage` log). `MODELS_LIVE` false (`models.ts:101`), `PROMPT_CACHING` false.
  Claude prices `NaN` until read (`models.ts:134`). `SETUPS` A and B are stand-ins (`models.ts:92`).
- The Bedrock adapter `server/src/bedrock.ts:65` sends `thinking: {type: 'enabled', budget_tokens}` where a budget is
  set (`bedrock.ts:78`) and `maxTokens = cap + budget` (`bedrock.ts:50`). Per Anthropic's Effort page these models
  refuse `budget_tokens`; Bedrock's own page is still to be read (banked B1).
- One function URL for all three flavours: `app/lib/core/hosts.dart` `Hosts.server`. Only `main_dev.dart` calls the
  server (`BETA_KEY` from the define file, `main_dev.dart:50` to `59`); `main_founder.dart` runs the blank app (D167).
  The door reads one header and compares the beta key (`server/src/door.ts:104` before this branch). So the server
  cannot tell a tester from Dev except by a key (question 1).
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
  0-based in the server (`opening.ts:124`) and the phone (`opening.dart:82`); A.md does not say (question 5).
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

Each task below is one commit. Apply its block with `git apply` from the repository root, then run
`(cd server && npm run check | tail -1 && npm test 2>&1 | grep -E '^ℹ (tests|fail)') ; python3 -I -B tool/checks/guards.py | tail -1`.
Test-first: in each task, write the test files of its block first and see the named tests fail (or the build stop)
before the source files.

### Task 1 · Server: Anthropic's host and the two keys' names

`api.anthropic.com` joins the server's hosts (R10, G9) with the one address, `ANTHROPIC_MESSAGES_URL`; the Cohort 0
key (`/souldreams/cohort0-key`, question 1) and Anthropic's key (`/souldreams/anthropic-key`) join the names the role
may read, by name only (D69). Tests first: `hosts.test.ts` (the hosts, the address over https) and `stack.test.ts`
(five keys granted). Expected after: `ℹ tests 356`, `ℹ fail 0`.

```diff
diff --git a/server/infra/stack.ts b/server/infra/stack.ts
index 67060c5..ebf4543 100644
--- a/server/infra/stack.ts
+++ b/server/infra/stack.ts
@@ -2,7 +2,7 @@
 // one Lambda in eu-north-1 behind its own function URL, with no
 // authentication of the URL's own (the beta key is checked in the code),
 // its logs kept 7 days, with no access logs, no tracing and no identifier;
-// its one variable is the feedback bucket's name. It reads three
+// its one variable is the feedback bucket's name. It reads five
 // SecureStrings the owner makes, and puts feedback in its bucket, and
 // nothing else. No
 // reserved concurrency yet (D71 Q12: the account's quota must allow it
@@ -49,7 +49,7 @@ export class ServerStack extends Stack {
       assumedBy: new iam.ServicePrincipal('lambda.amazonaws.com'),
     });
     logGroup.grantWrite(role);
-    // The three keys, by name, and their decryption through Parameter Store
+    // The five keys, by name, and their decryption through Parameter Store
     // only (D69).
     role.addToPrincipalPolicy(
       new iam.PolicyStatement({
diff --git a/server/src/hosts.ts b/server/src/hosts.ts
index 448b223..0630197 100644
--- a/server/src/hosts.ts
+++ b/server/src/hosts.ts
@@ -1,5 +1,6 @@
 // Every host the server talks to lives here, and nowhere else
-// (CLAUDE.md R10, G9): Soniox's and Black Forest Labs' EU hosts. Parameter
+// (CLAUDE.md R10, G9): Soniox's and Black Forest Labs' EU hosts, and
+// Anthropic's API for the Cohort 0 builds' readings (D179). Parameter
 // Store, like Bedrock later, is reached
 // through the AWS SDK by Region, not by a host of ours.
 
@@ -16,6 +17,13 @@ export const SONIOX_TEMPORARY_KEY_URL = 'https://api.eu.soniox.com/v1/auth/tempo
 export const BFL_API_URL = 'https://api.eu.bfl.ai/v1';
 export const BFL_HOST_SUFFIX = '.bfl.ai';
 
+/**
+ * Anthropic's Messages API (D179): the Cohort 0 builds' model calls only,
+ * never the testers' (anthropic.ts). [READ, platform.claude.com, API
+ * versions and Data residency pages, 2026-11-28]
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
index 81a094a..be23e3d 100644
--- a/server/src/parameter-names.ts
+++ b/server/src/parameter-names.ts
@@ -1,6 +1,6 @@
-// The three keys the server reads from Parameter Store, as SecureStrings
-// the owner makes outside the stack (CloudFormation cannot make one).
-// The stack grants reading these three and no other (D69).
+// The keys the server reads from Parameter Store, as SecureStrings the
+// owner makes outside the stack (CloudFormation cannot make one). The
+// stack grants reading these five and no other (D69; D179).
 
 /** The shared beta key: 48 characters of A-Z, a-z and 0-9 (D18). */
 export const BETA_KEY_PARAMETER = '/souldreams/beta-key';
@@ -11,4 +11,20 @@ export const SONIOX_KEY_PARAMETER = '/souldreams/soniox-key';
 /** Black Forest Labs' key, for the night's painting (D162 item 4: its permanent name). */
 export const BFL_KEY_PARAMETER = '/souldreams/bfl-key';
 
-export const PARAMETERS: readonly string[] = Object.freeze([BETA_KEY_PARAMETER, SONIOX_KEY_PARAMETER, BFL_KEY_PARAMETER]);
+/**
+ * The Cohort 0 key (D179): shared like the beta key and of its shape, built
+ * only into SoulDreams Dev and the founder's app, never the testers'. A
+ * request with it may reach Anthropic's API; one with the beta key never can.
+ */
+export const COHORT0_KEY_PARAMETER = '/souldreams/cohort0-key';
+
+/** Anthropic's API key, for the Cohort 0 builds' model calls (D179). */
+export const ANTHROPIC_KEY_PARAMETER = '/souldreams/anthropic-key';
+
+export const PARAMETERS: readonly string[] = Object.freeze([
+  BETA_KEY_PARAMETER,
+  SONIOX_KEY_PARAMETER,
+  BFL_KEY_PARAMETER,
+  COHORT0_KEY_PARAMETER,
+  ANTHROPIC_KEY_PARAMETER,
+]);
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
diff --git a/server/test/stack.test.ts b/server/test/stack.test.ts
index 6e9e505..96d47be 100644
--- a/server/test/stack.test.ts
+++ b/server/test/stack.test.ts
@@ -162,7 +162,7 @@ test("two outputs: the URL and the feedback bucket", () => {
   template.hasOutput('Url', { Value: { 'Fn::GetAtt': [Match.stringLikeRegexp('^HandlerFunctionUrl'), 'FunctionUrl'] } });
 });
 
-test('the role: its log group, the three keys, putting feedback', () => {
+test('the role: its log group, the five keys, putting feedback', () => {
   assert.equal(only('AWS::IAM::Role').Properties?.['ManagedPolicyArns'], undefined);
   // No inline policy on the role either (D44 a).
   assert.equal(only('AWS::IAM::Role').Properties?.['Policies'], undefined);
@@ -177,7 +177,7 @@ test('the role: its log group, the three keys, putting feedback', () => {
         {
           Action: 'ssm:GetParameter',
           Effect: 'Allow',
-          Resource: ['beta-key', 'soniox-key', 'bfl-key'].map((name) => ({
+          Resource: ['beta-key', 'soniox-key', 'bfl-key', 'cohort0-key', 'anthropic-key'].map((name) => ({
             'Fn::Join': [
               '',
               ['arn:', { Ref: 'AWS::Partition' }, ':ssm:eu-north-1:', { Ref: 'AWS::AccountId' }, `:parameter/souldreams/${name}`],
```

### Task 2 · Server: the Anthropic adapter, its prices, a failed call's code

`server/src/anthropic.ts` as Part 1 item 2 describes; `ModelFailure` in `models.ts` (a code, never a word) and
`callModel` logging `modelFailed <step place> <model place> <code>` before it rethrows; `modelFailed` last in
`LOG_EVENTS`. Tests first: `anthropic.test.ts` (16 tests: the exact request and headers, nothing identifying or cached,
the geo both ways, effort for each model and budget, refusals before sending, the byte cap, each failure code, usage,
the prices); one in `models.test.ts`; the log list; the compiled file list. Expected after: `ℹ tests 373`, `ℹ fail 0`.
Under question 2 the effort table and `THINKING_ROOM` are one line each; under question 3 `GEO` is one line.

```diff
diff --git a/server/src/anthropic.ts b/server/src/anthropic.ts
new file mode 100644
index 0000000..f518cc2
--- /dev/null
+++ b/server/src/anthropic.ts
@@ -0,0 +1,200 @@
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
+/**
+ * Room for the model's thinking on top of the step's output cap: thinking
+ * counts within max_tokens [READ, Effort], and Claude Opus 5.5 always thinks
+ * (the plan's question 2).
+ */
+export const THINKING_ROOM = 8000;
+
+export type Effort = 'low' | 'medium' | 'high';
+
+/** How a step's thinking budget in the table is sent: budget_tokens is refused by these models [READ, Effort]. */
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
index 0000000..1413125
--- /dev/null
+++ b/server/test/anthropic.test.ts
@@ -0,0 +1,240 @@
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
+  EFFORTS,
+  GEO,
+  GEOS,
+  REQUEST_BYTES_LIMIT,
+  REQUEST_MS,
+  requestOf,
+  THINKING_ROOM,
+  thinkingFor,
+} from '../src/anthropic.ts';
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
index 5bdc87c..c1c6580 100644
--- a/server/test/dist.test.ts
+++ b/server/test/dist.test.ts
@@ -12,6 +12,7 @@ test('the compiled files, the marker and the instructions, nothing else', () =>
   const files = readdirSync(CODE, { recursive: true }).map(String).sort();
   const shipped = readdirSync(SOURCE).map((name) => `instructions/${name}`);
   assert.deepEqual(files, [
+    'anthropic.js',
     'bedrock.js',
     'beta-key.js',
       'correction.js',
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

### Task 3 · Server: each live step's system prompt, the live entries, the setups

`systemOf`, `liveEntry` and `setupsFrom` in `steps-table.ts` (Part 1 item 3). Tests first: five in
`steps-table.test.ts`, two of them on Draft 2's own table and files (A and B compose; only they run live; setup A all
Opus, setup B its own models). Expected after: `ℹ tests 378`, `ℹ fail 0`.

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

### Task 4 · Server: the door tells the beta key from the Cohort 0 key

`DoorDeps.cohort0` (the Cohort 0 routes) and `RouteDeps`; `checkBetaKey` answers which key or the refusal, reading
the Cohort 0 key only after the beta key did not match and only when the door has Cohort 0 routes. Both keys compared
with `sameKey` (the pinned method, `beta-key.test.ts`, now pinned for both). Tests first: six in `door.test.ts`.
Expected after: `ℹ tests 384`, `ℹ fail 0`. Under question 1's other answer (a second deployment) this task is
replaced.

```diff
diff --git a/server/src/door.ts b/server/src/door.ts
index b4b724d..a3a4945 100644
--- a/server/src/door.ts
+++ b/server/src/door.ts
@@ -12,13 +12,17 @@
 // gets nothing. It reads the method, the path and one header, and the body only
 // for feedback, a reading, a painting, a mirror, an opening, a correction and a
 // reflection, after the key: never the caller's network address or any other
-// header. It logs codes and numbers only (R3, R4).
+// header. It logs codes and numbers only (R3, R4). The Cohort 0 key (D179),
+// shared like the beta key and built only into SoulDreams Dev and the
+// founder's app, answers the same paths, its night routes through
+// [cohort0]: the only routes that may reach Anthropic's API. A request
+// with the beta key never uses them.
 import { isBetaKeyShape, sameKey } from './beta-key.ts';
 import { type Corrected, type CorrectionRequest, parseCorrection } from './correction.ts';
 import { parseFeedback, utcDay } from './feedback.ts';
 import { type Mirrored, type MirrorRequest, type Opened, type OpeningRequest, parseMirror, parseOpening } from './opening.ts';
 import { PaintingFailure, paintingRefused, type Painted } from './painting.ts';
-import { BETA_KEY_PARAMETER, BFL_KEY_PARAMETER, SONIOX_KEY_PARAMETER } from './parameter-names.ts';
+import { BETA_KEY_PARAMETER, BFL_KEY_PARAMETER, COHORT0_KEY_PARAMETER, SONIOX_KEY_PARAMETER } from './parameter-names.ts';
 import { parseReading, type Read, type ReadingRequest } from './reading.ts';
 import { parseReflection, type Reflected, type ReflectionRequest } from './reflection.ts';
 import { safeLog } from './safe-log.ts';
@@ -60,8 +64,13 @@ export interface DoorDeps {
   /** What the dreamer said at the mirror as operations, and the call (step B). */
   readonly correctNight: (request: CorrectionRequest) => Promise<Corrected>;
   readonly now: () => Date;
+  /** The night's routes for a request with the Cohort 0 key (D179); none: that key opens nothing. */
+  readonly cohort0?: RouteDeps;
 }
 
+/** The routes that read a night or ask a model, which the Cohort 0 key's requests take from [DoorDeps.cohort0]. */
+export type RouteDeps = Pick<DoorDeps, 'readNight' | 'paintNight' | 'mirrorNight' | 'openNight' | 'reflectNight' | 'correctNight'>;
+
 const BEARER = 'Bearer ';
 const PATHS = new Set(['/', '/feedback', '/reading', '/painting', '/mirror', '/opening', '/reflection', '/correction']);
 
@@ -83,8 +92,9 @@ async function answer(event: DoorEvent, deps: DoorDeps): Promise<Reply> {
     safeLog('notFound');
     return { statusCode: 404 };
   }
-  const refused = await checkBetaKey(event, deps);
-  if (refused !== undefined) return refused;
+  const checked = await checkBetaKey(event, deps);
+  if (checked !== 'beta' && checked !== 'cohort0') return checked;
+  if (checked === 'cohort0' && deps.cohort0 !== undefined) deps = { ...deps, ...deps.cohort0 };
   if (path === '/') return issueKey(deps);
   if (path === '/feedback') return takeFeedback(event, deps);
   if (path === '/mirror') return giveMirror(event, deps);
@@ -100,8 +110,11 @@ function bodyOf(event: DoorEvent): string {
   return event.isBase64Encoded === true ? Buffer.from(raw, 'base64').toString('utf8') : raw;
 }
 
-// The beta key, by its shape and then by the kept one; undefined when right.
-async function checkBetaKey(event: DoorEvent, deps: DoorDeps): Promise<Reply | undefined> {
+// The beta key, by its shape and then by the kept one, then the Cohort 0
+// key where the door has its routes (D179): which key it is, or the reply
+// that refuses. The Cohort 0 key unreadable (not yet made) refuses, as a
+// wrong key does, and never stops the beta key.
+async function checkBetaKey(event: DoorEvent, deps: DoorDeps): Promise<Reply | 'beta' | 'cohort0'> {
   const header = event.headers?.['authorization'];
   const given = header !== undefined && header.startsWith(BEARER) ? header.slice(BEARER.length) : '';
   if (!isBetaKeyShape(given)) {
@@ -115,11 +128,19 @@ async function checkBetaKey(event: DoorEvent, deps: DoorDeps): Promise<Reply | u
     safeLog('parameterFailed');
     return { statusCode: 500 };
   }
-  if (!sameKey(given, betaKey)) {
-    safeLog('keyRefused');
-    return { statusCode: 401 };
+  if (sameKey(given, betaKey)) return 'beta';
+  if (deps.cohort0 !== undefined) {
+    let cohort0Key: string;
+    try {
+      cohort0Key = await deps.readParameter(COHORT0_KEY_PARAMETER);
+    } catch {
+      safeLog('parameterFailed');
+      return { statusCode: 401 };
+    }
+    if (sameKey(given, cohort0Key)) return 'cohort0';
   }
-  return undefined;
+  safeLog('keyRefused');
+  return { statusCode: 401 };
 }
 
 async function issueKey(deps: DoorDeps): Promise<Reply> {
diff --git a/server/test/beta-key.test.ts b/server/test/beta-key.test.ts
index a1f841d..8e02c51 100644
--- a/server/test/beta-key.test.ts
+++ b/server/test/beta-key.test.ts
@@ -28,6 +28,7 @@ test('the comparison hashes both keys and takes the same time', () => {
   assert.match(text, /return timingSafeEqual\(a, b\);/);
   assert.equal(text.match(/createHash\('sha256'\)/g)?.length, 2);
   const door = readFileSync(new URL('../src/door.ts', import.meta.url), 'utf8');
-  assert.match(door, /!sameKey\(given, betaKey\)/);
-  assert.doesNotMatch(door, /betaKey\s*[!=]==|[!=]==\s*betaKey/);
+  assert.match(door, /sameKey\(given, betaKey\)/);
+  assert.match(door, /sameKey\(given, cohort0Key\)/);
+  assert.doesNotMatch(door, /(betaKey|cohort0Key)\s*[!=]==|[!=]==\s*(betaKey|cohort0Key)/);
 });
diff --git a/server/test/door.test.ts b/server/test/door.test.ts
index 33198d2..afdc751 100644
--- a/server/test/door.test.ts
+++ b/server/test/door.test.ts
@@ -9,7 +9,7 @@ import assert from 'node:assert/strict';
 import { afterEach, beforeEach, test } from 'node:test';
 import { type DoorDeps, type DoorEvent, makeDoor } from '../src/door.ts';
 import { PaintingFailure } from '../src/painting.ts';
-import { BETA_KEY_PARAMETER, BFL_KEY_PARAMETER, SONIOX_KEY_PARAMETER } from '../src/parameter-names.ts';
+import { BETA_KEY_PARAMETER, BFL_KEY_PARAMETER, COHORT0_KEY_PARAMETER, SONIOX_KEY_PARAMETER } from '../src/parameter-names.ts';
 import type { CorrectionRequest } from '../src/correction.ts';
 import type { MirrorRequest, OpeningRequest } from '../src/opening.ts';
 import type { ReflectionRequest } from '../src/reflection.ts';
@@ -676,3 +676,107 @@ test('a correction: only a POST is answered', async () => {
   assert.deepEqual(await makeDoor(d.deps)(event('GET', '/correction', `Bearer ${KEY}`, said)), { statusCode: 404 });
   assert.deepEqual(lines, ['notFound']);
 });
+
+// The Cohort 0 key (D179): its own routes; the beta key never takes them.
+const COHORT0 = 'Cd1'.repeat(16);
+const C0_USAGE = [{ step: 'mirror', model: 'claude-opus-5-5', ...ZERO }] as const;
+
+function cohort0Deps(over: Partial<DoorDeps> = {}) {
+  const taken: string[] = [];
+  const base = deps({
+    readParameter: async (name) => {
+      base.calls.read.push(name);
+      if (name === COHORT0_KEY_PARAMETER) return COHORT0;
+      return name === BETA_KEY_PARAMETER ? KEY : name === BFL_KEY_PARAMETER ? BFL : PROJECT;
+    },
+    cohort0: {
+      readNight: async () => {
+        taken.push('reading');
+        return { readings: STAND_IN_READINGS, band: STAND_IN_BAND, usage: USAGE };
+      },
+      paintNight: async () => {
+        taken.push('painting');
+        return { jpeg: PAINTED, cost: 1 };
+      },
+      mirrorNight: async (request) => {
+        taken.push('mirror');
+        return { dreams: request.dreams, splits: [], usage: C0_USAGE };
+      },
+      openNight: async () => {
+        taken.push('opening');
+        return { next: NEXT, usage: OPENING_USAGE };
+      },
+      reflectNight: async () => {
+        taken.push('reflection');
+        return { reflection: REFLECTION, usage: REFLECTION_USAGE };
+      },
+      correctNight: async () => {
+        taken.push('correction');
+        return { ...CORRECTION, invalid: false, usage: CORRECTION_USAGE };
+      },
+    },
+    ...over,
+  });
+  return { ...base, taken };
+}
+
+const mirrorBody = JSON.stringify({ lang: 'en', dreams: ['a'] });
+
+test('the Cohort 0 key takes its own routes, one code', async () => {
+  const d = cohort0Deps();
+  const reply = await makeDoor(d.deps)(event('POST', '/mirror', `Bearer ${COHORT0}`, mirrorBody));
+  assert.equal(reply.statusCode, 200);
+  assert.deepEqual(d.taken, ['mirror']);
+  assert.deepEqual(d.calls.mirrored, []);
+  assert.deepEqual(d.calls.read, [BETA_KEY_PARAMETER, COHORT0_KEY_PARAMETER]);
+  assert.deepEqual(lines, ['mirrorGiven 1']);
+});
+
+test('the beta key never takes the Cohort 0 routes', async () => {
+  const d = cohort0Deps();
+  for (const path of ['/mirror', '/reading', '/opening', '/correction', '/reflection', '/painting']) {
+    await makeDoor(d.deps)(event('POST', path, `Bearer ${KEY}`, path === '/painting' ? '{}' : mirrorBody));
+  }
+  assert.deepEqual(d.taken, []);
+  assert.equal(d.calls.read.includes(COHORT0_KEY_PARAMETER), false);
+});
+
+test('the Cohort 0 key still gets Soniox keys and feedback', async () => {
+  const d = cohort0Deps();
+  assert.equal((await makeDoor(d.deps)(event('POST', '/', `Bearer ${COHORT0}`))).statusCode, 200);
+  const kept = await makeDoor(d.deps)(event('POST', '/feedback', `Bearer ${COHORT0}`, feedback('fine')));
+  assert.equal(kept.statusCode, 204);
+  assert.deepEqual(d.calls.soniox, [PROJECT]);
+  assert.equal(d.calls.kept.length, 1);
+});
+
+test('with no Cohort 0 routes, its key opens nothing, unread', async () => {
+  const d = deps();
+  const reply = await makeDoor(d.deps)(event('POST', '/mirror', `Bearer ${COHORT0}`, mirrorBody));
+  assert.equal(reply.statusCode, 401);
+  assert.deepEqual(d.calls.read, [BETA_KEY_PARAMETER]);
+  assert.deepEqual(lines, ['keyRefused']);
+});
+
+test('a wrong key with Cohort 0 routes: 401, nothing taken', async () => {
+  const d = cohort0Deps();
+  const reply = await makeDoor(d.deps)(event('POST', '/mirror', `Bearer ${'Zz9'.repeat(16)}`, mirrorBody));
+  assert.equal(reply.statusCode, 401);
+  assert.deepEqual(d.taken, []);
+  assert.deepEqual(lines, ['keyRefused']);
+});
+
+test('the Cohort 0 key unreadable: 401, the beta key unharmed', async () => {
+  const d = cohort0Deps({
+    readParameter: async (name) => {
+      if (name === COHORT0_KEY_PARAMETER) throw new Error('ParameterNotFound');
+      return name === BETA_KEY_PARAMETER ? KEY : PROJECT;
+    },
+  });
+  const refused = await makeDoor(d.deps)(event('POST', '/mirror', `Bearer ${COHORT0}`, mirrorBody));
+  assert.equal(refused.statusCode, 401);
+  assert.deepEqual(lines, ['parameterFailed']);
+  const beta = await makeDoor(d.deps)(event('POST', '/mirror', `Bearer ${KEY}`, mirrorBody));
+  assert.equal(beta.statusCode, 200);
+  assert.deepEqual(d.taken, []);
+});
```

### Task 5 · Server: the mirror reads step A's answer, its splits alone

`mirrorNight` takes an answer of splits alone as A's (Part 1 item 5); one with neither, or another key, still fails.
Tests first: two in `opening.test.ts`. Expected after: `ℹ tests 386`, `ℹ fail 0`. Question 5.

```diff
diff --git a/server/src/opening.ts b/server/src/opening.ts
index 30591d1..a4e059d 100644
--- a/server/src/opening.ts
+++ b/server/src/opening.ts
@@ -158,7 +158,12 @@ export interface Mirrored {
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
index fb5e7bd..405d501 100644
--- a/server/test/opening.test.ts
+++ b/server/test/opening.test.ts
@@ -125,6 +125,26 @@ test("a night mirrored: the model's splits passed through, unread", async () =>
   assert.deepEqual(got.dreams, request.dreams);
 });
 
+test("step A's answer, splits alone: the dreams are those sent", async () => {
+  const request = { lang: 'en' as const, dreams: ['A red door.', 'A field.'] };
+  const answer = (text: string) => async () => ({ text, call: { step: 'mirror' as const, model: 'claude-opus-5-5' as const, cost: 0, ...ZERO } });
+  const got = await mirrorNight([], request, answer(JSON.stringify({ splits: SPLIT })));
+  assert.deepEqual(got.dreams, request.dreams);
+  assert.notEqual(got.dreams, request.dreams);
+  assert.deepEqual(got.splits, SPLIT);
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
```

### Task 6 · Server: the Cohort 0 routes wired, and the one setting

`COHORT0_MODELS` (`'stand-in'`) and its type in `models.ts`; `wire` builds the beta routes as before and the Cohort 0
routes beside them (Part 1 item 6), with a last parameter for tests (`Cohort0Wiring`: the setting, Anthropic's send,
the table). Tests first: six in `handler.test.ts` (off: stand-ins, nothing sent, the table unread; on: the mirror
calls Opus with A composed and US prices, the correction B alone, the beta key never reaches Anthropic, a step not
live keeps its stand-in, a 529 is a 502 with its code logged). Expected after: `ℹ tests 392`, `ℹ fail 0`.

```diff
diff --git a/server/src/handler.ts b/server/src/handler.ts
index b319e34..0913c25 100644
--- a/server/src/handler.ts
+++ b/server/src/handler.ts
@@ -7,11 +7,18 @@
 // instructions read once from the folder beside the code, each step only
 // its own letter's (steps.ts; the mirror A, the correction B, each a step of its own), the
 // status logged once;
-// and to Black Forest Labs for the painting ([send], [clock]). What it
+// and to Black Forest Labs for the painting ([send], [clock]). The Cohort 0
+// key's routes (D179) are the same, but where the one setting
+// COHORT0_MODELS turns Anthropic on, each step that runs one entry of the
+// table live (steps-table.ts liveEntry: today the mirror, A, and the
+// correction, B) calls its model in the setup in force through Anthropic's
+// API, with its system prompt composed from the table, Anthropic's key and
+// its prices; every other step keeps its stand-in. The beta key's routes
+// never call Anthropic. What it
 // decides is in door.ts, feedback.ts, reading.ts, painting.ts, opening.ts,
 // turns.ts, reflection.ts, correction.ts and models.ts.
 import { correctNight, standInCorrectionCaller } from './correction.ts';
-import { makeDoor } from './door.ts';
+import { makeDoor, type RouteDeps } from './door.ts';
 import { FEEDBACK_BUCKET_VARIABLE } from './feedback.ts';
 import { makeFeedbackStore, putToS3, type Put } from './feedback-store.ts';
 import {
@@ -22,10 +29,16 @@ import {
   instructionsStatus,
   readInstructions,
 } from './instructions.ts';
+import { anthropicCaller, type AnthropicSend, anthropicPrices, fetchSend as anthropicFetch, GEO } from './anthropic.ts';
 import { readParameter } from './parameters.ts';
+import { ANTHROPIC_KEY_PARAMETER } from './parameter-names.ts';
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
@@ -41,7 +54,14 @@ import { reflectNight, standInReflectionCaller } from './reflection.ts';
 import { safeLog } from './safe-log.ts';
 import { requestTemporaryKey } from './soniox.ts';
 import { LETTERS, checkLetters, instructionsFor } from './steps.ts';
-import { takesInstructions } from './steps-table.ts';
+import { liveEntry, readTable, setupsFrom, systemOf, type TableStep, takesInstructions } from './steps-table.ts';
+
+/** What the Cohort 0 routes need besides the rest (D179): the one setting, Anthropic's way of sending, the table. */
+export interface Cohort0Wiring {
+  readonly models: Cohort0Models;
+  readonly send: AnthropicSend;
+  readonly table: () => readonly TableStep[];
+}
 
 /** The door, wired: [env] names the feedback bucket, [put] sends to it. */
 export function wire(
@@ -61,6 +81,7 @@ export function wire(
   clock: Clock = realClock,
   letters: Readonly<Partial<Record<string, Step>>> = LETTERS,
   status: () => InstructionsStatus = () => instructionsStatus(INSTRUCTIONS),
+  cohort0: Cohort0Wiring = { models: COHORT0_MODELS, send: anthropicFetch, table: () => readTable(INSTRUCTIONS) },
 ) {
   checkLetters(letters);
   let held: readonly Instruction[] | undefined;
@@ -79,17 +100,49 @@ export function wire(
       live: MODELS_LIVE,
       instructed: takesInstructions,
     });
+  const routes = (asking: Ask, of: (step: Step) => readonly Instruction[]): RouteDeps => ({
+    readNight: (request) => readNight(of('readings'), request, asking),
+    paintNight: (bflKey) => paintNight(asking, (scene) => paint(send, bflKey, clock, scene)),
+    mirrorNight: (request) => mirrorNight(of('mirror'), request, asking),
+    openNight: (request) => openNight(of('opening'), request, asking),
+    reflectNight: (request) => reflectNight(of('reflection'), request, asking),
+    correctNight: (request) => correctNight(of('correction'), request, asking),
+  });
+  const lettered = (step: Step): readonly Instruction[] => instructionsFor(step, all(), letters);
+  // The Cohort 0 routes: the table read once, and only when Anthropic is on.
+  const anthropic = cohort0.models === 'anthropic';
+  let table: readonly TableStep[] | undefined;
+  const tableOf = (): readonly TableStep[] => (table ??= cohort0.table());
+  const claude = anthropicCaller(cohort0.send, () => read(ANTHROPIC_KEY_PARAMETER), GEO);
+  const cohort0Callers = { ...callers, ...Object.fromEntries(CLAUDE_NAMES.map((name) => [name, claude])) };
+  const cohort0Ask: Ask = (step, prompt) =>
+    anthropic
+      ? callModel(step, prompt, {
+          setup: setupsFrom(tableOf())[ACTIVE],
+          callers: cohort0Callers,
+          caching: PROMPT_CACHING,
+          live: liveEntry(step, tableOf()) !== undefined,
+          prices: anthropicPrices(GEO),
+          instructed: takesInstructions,
+        })
+      : ask(step, prompt);
+  const composed = (step: Step): readonly Instruction[] => {
+    const entry = anthropic ? liveEntry(step, tableOf()) : undefined;
+    if (entry === undefined) return lettered(step);
+    const file = (name: string): string => {
+      const found = all().find((i) => i.name === name);
+      if (found === undefined) throw new Error('no-file');
+      return found.text;
+    };
+    return [{ name: entry.system, text: systemOf(entry, file) }];
+  };
   return makeDoor({
     readParameter: read,
     temporaryKey: (projectKey) => requestTemporaryKey(projectKey),
     keepFeedback: makeFeedbackStore(env[FEEDBACK_BUCKET_VARIABLE] ?? '', put),
-    readNight: (request) => readNight(instructionsFor('readings', all(), letters), request, ask),
-    paintNight: (bflKey) => paintNight(ask, (scene) => paint(send, bflKey, clock, scene)),
-    mirrorNight: (request) => mirrorNight(instructionsFor('mirror', all(), letters), request, ask),
-    openNight: (request) => openNight(instructionsFor('opening', all(), letters), request, ask),
-    reflectNight: (request) => reflectNight(instructionsFor('reflection', all(), letters), request, ask),
-    correctNight: (request) => correctNight(instructionsFor('correction', all(), letters), request, ask),
+    ...routes(ask, lettered),
     now: () => new Date(),
+    cohort0: routes(cohort0Ask, composed),
   });
 }
 
diff --git a/server/src/models.ts b/server/src/models.ts
index de6ef65..b8bb000 100644
--- a/server/src/models.ts
+++ b/server/src/models.ts
@@ -100,6 +100,16 @@ export const SETUP: Setup = SETUPS[ACTIVE];
 /** Off until AWS grants access and the models' caller exists (D164 item 3). */
 export const MODELS_LIVE = false;
 
+/** What the Cohort 0 builds' model steps call (D179): their stand-ins, or Claude through Anthropic's API. */
+export type Cohort0Models = 'stand-in' | 'anthropic';
+
+/**
+ * The one setting that turns the real model on for SoulDreams Dev and the
+ * founder's app (D179): the owner's word only, after Anthropic's key is in
+ * Parameter Store (the plan's Task 9). The testers' build never reaches it.
+ */
+export const COHORT0_MODELS: Cohort0Models = 'stand-in';
+
 /** Off until AWS's pages confirm caching fits retention mode none. */
 export const PROMPT_CACHING = false;
 
diff --git a/server/test/handler.test.ts b/server/test/handler.test.ts
index 7d2cb3f..d90abb4 100644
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
+import { ANTHROPIC_KEY_PARAMETER, BFL_KEY_PARAMETER, COHORT0_KEY_PARAMETER } from '../src/parameter-names.ts';
+import { type AnthropicSend, anthropicPrices } from '../src/anthropic.ts';
+import { markOf, parseTable } from '../src/steps-table.ts';
 import { aiTagged } from '../src/jpeg.ts';
 import { fakeJpeg } from './curated-fakes.ts';
 import { STAND_IN_BAND, STAND_IN_READINGS } from '../src/reading.ts';
@@ -338,3 +340,119 @@ test('the reflection gets its letter only, readings shuffled each call', async (
   assert.deepEqual(fixed[0], ['reflection']);
   assert.ok(orders.size > 1);
 });
+
+// The Cohort 0 routes (D179): the stand-ins until the one setting turns
+// Anthropic on; then the mirror and the correction call Claude, every
+// other step keeps its stand-in, and the beta key never reaches Anthropic.
+const COHORT0 = 'Cd1'.repeat(16);
+const ANTHROPIC = 'invented-anthropic-key';
+const keys = async (name: string): Promise<string> =>
+  name === COHORT0_KEY_PARAMETER ? COHORT0 : name === ANTHROPIC_KEY_PARAMETER ? ANTHROPIC : KEY;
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
+      json: async () => ({
+        content: [{ type: 'text', text }],
+        stop_reason: 'end_turn',
+        usage: { input_tokens: 100, output_tokens: 10, inference_geo: 'us' },
+      }),
+    };
+  };
+  return { send, sent };
+}
+
+const cohort0Door = (models: 'stand-in' | 'anthropic', send: AnthropicSend, table = draftTable) =>
+  wire({}, async () => {}, keys, undefined, instructionFiles, undefined, undefined, { A: 'mirror', B: 'correction' }, undefined, {
+    models,
+    send,
+    table,
+  });
+
+test('Anthropic off: the Cohort 0 key gets the stand-ins, nothing sent', async () => {
+  const f = anthropicFake();
+  let tableRead = 0;
+  const door = cohort0Door('stand-in', f.send, () => {
+    tableRead++;
+    return draftTable();
+  });
+  const reply = await postAs(door, COHORT0, '/mirror', { lang: 'en', dreams: ['a'] });
+  assert.equal(reply.statusCode, 200);
+  assert.equal(JSON.parse(reply.body ?? '').usage[0].model, 'stand-in-mirror');
+  assert.deepEqual(f.sent, []);
+  assert.equal(tableRead, 0);
+  assert.equal(COHORT0_MODELS, 'stand-in');
+});
+
+test('Anthropic on: the mirror calls Opus with A composed, US prices', async () => {
+  const f = anthropicFake();
+  const reply = await postAs(cohort0Door('anthropic', f.send), COHORT0, '/mirror', { lang: 'en', dreams: ['a'] });
+  assert.equal(reply.statusCode, 200);
+  assert.equal(f.sent.length, 1);
+  assert.equal(f.sent[0]?.headers['x-api-key'], ANTHROPIC);
+  assert.equal(f.sent[0]?.body['model'], 'claude-opus-5-5');
+  assert.deepEqual(f.sent[0]?.body['system'], [{ type: 'text', text: `${PREFACE}\n\nTASK A.` }]);
+  assert.deepEqual(f.sent[0]?.body['messages'], [{ role: 'user', content: JSON.stringify({ lang: 'en', dreams: ['a'] }) }]);
+  const [call] = JSON.parse(reply.body ?? '').usage;
+  assert.deepEqual(call, { step: 'mirror', model: 'claude-opus-5-5', input: 100, output: 10, cacheRead: 0, cacheWrite: 0, cost: costOf(anthropicPrices('us')['claude-opus-5-5'], { input: 100, output: 10, cacheRead: 0, cacheWrite: 0 }) });
+  assert.equal(Math.round(call.cost), 660);
+});
+
+test('Anthropic on: the correction gets B composed, alone', async () => {
+  const f = anthropicFake(200, '{"ops":[],"unapplied":""}');
+  const reply = await postAs(cohort0Door('anthropic', f.send), COHORT0, '/correction', { lang: 'en', dreams: ['a'], utterance: 'x' });
+  assert.equal(reply.statusCode, 200);
+  assert.deepEqual(f.sent[0]?.body['system'], [{ type: 'text', text: `${PREFACE}\n\nTASK B.` }]);
+});
+
+test('Anthropic on: the beta key still never reaches Anthropic', async () => {
+  const f = anthropicFake();
+  const door = cohort0Door('anthropic', f.send);
+  for (const [path, body] of [
+    ['/mirror', { lang: 'en', dreams: ['a'] }],
+    ['/correction', { lang: 'en', dreams: ['a'], utterance: 'x' }],
+    ['/reading', { lang: 'en', dreams: ['a'] }],
+  ] as const) {
+    assert.equal((await postAs(door, KEY, path, body)).statusCode, 200);
+  }
+  assert.deepEqual(f.sent, []);
+});
+
+test('Anthropic on: a step not wired live keeps its stand-in', async () => {
+  const f = anthropicFake();
+  const door = cohort0Door('anthropic', f.send);
+  const read = await postAs(door, COHORT0, '/reading', { lang: 'en', dreams: ['a'] });
+  const opened = await postAs(door, COHORT0, '/opening', { lang: 'en', dreams: ['a'], turns: [] });
+  assert.equal(read.statusCode, 200);
+  assert.equal(opened.statusCode, 200);
+  assert.deepEqual(f.sent, []);
+});
+
+test("Anthropic failing: 502, its code logged, never the answer's words", async () => {
+  const f = anthropicFake(529);
+  const reply = await postAs(cohort0Door('anthropic', f.send), COHORT0, '/mirror', { lang: 'en', dreams: ['a'] });
+  assert.equal(reply.statusCode, 502);
+  assert.deepEqual(lines, ['instructionsStatus 0', 'modelFailed 0 6 529', 'mirrorFailed']);
+});
```

### Task 7 · Server: the scripts reach Anthropic; the setups and the cases

`run.ts --via anthropic` (Part 1 item 7; Bedrock's way unchanged), `three-models.ts` (`Pick`, `modelsFor`, the
route's system and tail), `scripts/cases.ts` (N21, N23, N25 from the checked copy through the routes). The three
existing tests that pinned the old tail and the two-block system now assert the route's (not weaker: the scripts must
send what the app sends). Tests first: five new in `scripts.test.ts`, the runner's own test using the real table and
files with a fake send. Expected after: `ℹ tests 397`, `ℹ fail 0`.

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
index 40bb4d5..5096ace 100644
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
@@ -262,3 +269,132 @@ test('known-bad: a marker empty or in the input is refused', async () => {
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
+      : JSON.stringify({ splits: [{ recording: 0, starts: [q21[2], q21[3]] }] });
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

### Task 8 · App: the phone's own code judges what the models answered

`app/test/readings/live_cases_test.dart` (Part 1 item 8), nine tests, all skipped without `LIVE_CASES`. No app code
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

### Task 9 · Checks: the mutation rows

S467 to S500 in `tool/server_mutations.py`, one for each guard of Tasks 1 to 7. Targeted rows only (D126): run them
as `.scratch/` runners have (import the module, `unbroken_passes()`, then `run_row` for each). Expected: `rows 34
caught 34`.

```diff
diff --git a/tool/server_mutations.py b/tool/server_mutations.py
index c34b514..5e0b3bf 100644
--- a/tool/server_mutations.py
+++ b/tool/server_mutations.py
@@ -1290,6 +1290,76 @@ ROWS = [
     ('S466', 'scripts/known-bad-table.ts', 'CHECK = /^([A-Z]-check)\\b/',
      'CHECK = /([A-Z]-check)\\b/',
      'test', 'a check name is its id, or null'),
+    # D179: the Anthropic adapter, the Cohort 0 key, the composed system,
+    # the setups, the mirror's splits alone, the wiring and the scripts.
+    ('S467', 'src/hosts.ts', ", 'api.anthropic.com']);", "]);",
+     'test', "Soniox's, Black Forest Labs' and Anthropic's hosts only"),
+    ('S468', 'src/parameter-names.ts', '  ANTHROPIC_KEY_PARAMETER,\n]);', ']);',
+     'test', 'the role: its log group, the five keys, putting feedback'),
+    ('S469', 'src/anthropic.ts', "'anthropic-version': ANTHROPIC_VERSION", "'anthropic-version': '2023-06-01'",
+     'test', 'the request: system blocks first, the words last, nothing else'),
+    ('S470', 'src/anthropic.ts', "    inference_geo: geo,\n", "    inference_geo: geo === 'global' ? 'us' : geo,\n",
+     'test', 'global inference when asked, and the answer must say so'),
+    ('S471', 'src/anthropic.ts', "if (usage['inference_geo'] !== geo) throw", "if (usage['inference_geo'] === 'x') throw",
+     'test', 'inference anywhere but where asked, or not said, fails'),
+    ('S472', 'src/anthropic.ts', "if (stop === 'refusal') throw", "if (stop === 'refusals') throw",
+     'test', 'the stop reasons: refusal, cut, any other, each a code'),
+    ('S473', 'src/anthropic.ts', "if (stop !== 'end_turn') throw", "if (stop === 'tool_use') throw",
+     'test', 'the stop reasons: refusal, cut, any other, each a code'),
+    ('S474', 'src/anthropic.ts', ".filter((block) => block['type'] === 'text')", ".filter((block) => block['type'] !== 'image')",
+     'test', 'no text block, or an empty one, is -5'),
+    ('S475', 'src/anthropic.ts', 'if (reply.status !== 200) throw', 'if (reply.status >= 500) throw',
+     'test', 'a status other than 200 is its code; the body unread'),
+    ('S476', 'src/anthropic.ts', "> REQUEST_BYTES_LIMIT) throw", "> REQUEST_BYTES_LIMIT * 256) throw",
+     'test', 'a request over the byte limit: never sent, key unread'),
+    ('S477', 'src/anthropic.ts', "if (cache) throw new Error('no-caching');", "if (cache && prompt.words === '') throw new Error('no-caching');",
+     'test', 'refused before sending: no cap, no words, caching, not Claude'),
+    ('S478', 'src/anthropic.ts', 'max_tokens: choice.maxOutputTokens + THINKING_ROOM,', 'max_tokens: choice.maxOutputTokens + 0 * THINKING_ROOM,',
+     'test', 'the request: system blocks first, the words last, nothing else'),
+    ('S479', 'src/anthropic.ts', "return { effort, thinking: { type: 'between_tools' } };", "return { effort };",
+     'test', 'the thinking budget as effort: each model its least thinking'),
+    ('S480', 'src/anthropic.ts', "const m = geo === 'us' ? US_MULTIPLIER : 1;", "const m = geo === 'us' ? 1 : US_MULTIPLIER;",
+     'test', 'the prices as read, per million tokens, in millionths per token'),
+    ('S481', 'src/anthropic.ts', 'if (budget > 0) return { effort, thinking:', 'if (budget > 1024) return { effort, thinking:',
+     'test', 'the thinking budget as effort: each model its least thinking'),
+    ('S482', 'src/models.ts', 'if (failure instanceof ModelFailure) safeLog(', 'if (failure instanceof ModelFailure && failure.code > 0) safeLog(',
+     'test', 'a model failing by code: the call fails, its code logged'),
+    ('S483', 'src/steps-table.ts', "if (parts.length !== 2) throw new Error('no-preface-mark');", "if (parts.length > 2) throw new Error('no-preface-mark');",
+     'test', 'no preface mark, two marks, or another mark left: refused'),
+    ('S484', 'src/steps-table.ts', "if (MARK.test(text)) throw new Error('inserts');", "if (MARK.test(text) && text === '') throw new Error('inserts');",
+     'test', 'no preface mark, two marks, or another mark left: refused'),
+    ('S485', 'src/steps-table.ts', 'entry !== undefined && entry.cohort0 && entry.inserts === 0', 'entry !== undefined && entry.inserts === 0',
+     'test', 'live: one Cohort 0 entry, no inserts'),
+    ('S486', 'src/steps-table.ts', 'const s = entry.setups[which];', "const s = entry.setups[which === 'B' ? 'A' : which];",
+     'test', "Draft 2's setups: A all Opus, B its own"),
+    ('S487', 'src/door.ts', "if (checked === 'cohort0' && deps.cohort0 !== undefined) deps =", "if (deps.cohort0 !== undefined) deps =",
+     'test', 'the beta key never takes the Cohort 0 routes'),
+    ('S488', 'src/door.ts', "if (sameKey(given, cohort0Key)) return 'cohort0';", "if (sameKey(given, cohort0Key) || given !== '') return 'cohort0';",
+     'test', 'a wrong key with Cohort 0 routes: 401, nothing taken'),
+    ('S489', 'src/door.ts', "      safeLog('parameterFailed');\n      return { statusCode: 401 };", "      safeLog('parameterFailed');\n      return { statusCode: 500 };",
+     'test', 'the Cohort 0 key unreadable: 401, the beta key unharmed'),
+    ('S490', 'src/opening.ts', "!('dreams' in answer) && 'splits' in answer;", "!('dreams' in answer);",
+     'test', 'neither dreams nor splits, or another key: the mirror fails'),
+    ('S491', 'src/handler.ts', 'live: liveEntry(step, tableOf()) !== undefined,', 'live: tableOf().length > 0,',
+     'test', 'Anthropic on: a step not wired live keeps its stand-in'),
+    ('S492', 'src/handler.ts', "const anthropic = cohort0.models === 'anthropic';", "const anthropic = cohort0.models !== 'anthropic' || true;",
+     'test', 'Anthropic off: the Cohort 0 key gets the stand-ins, nothing sent'),
+    ('S493', 'src/handler.ts', 'cohort0: routes(cohort0Ask, composed),', 'cohort0: routes(cohort0Ask, (s) => composed(s).slice(0, 0)),',
+     'test', 'Anthropic on: the mirror calls Opus with A composed, US prices'),
+    ('S494', 'src/handler.ts', 'prices: anthropicPrices(GEO),', "prices: anthropicPrices(GEO === 'us' ? 'global' : GEO),",
+     'test', 'Anthropic on: the mirror calls Opus with A composed, US prices'),
+    ('S495', 'src/models.ts', "export const COHORT0_MODELS: Cohort0Models = 'stand-in';", "export const COHORT0_MODELS: Cohort0Models = 'anthropic';",
+     'test', 'Anthropic off: the Cohort 0 key gets the stand-ins, nothing sent'),
+    ('S496', 'scripts/three-models.ts', 'dreams: n.dreams })', 'dreams: n.dreams.slice(0, 1) })',
+     'test', 'three models: night-only steps, each model, each night'),
+    ('S497', 'scripts/three-models.ts', "if (pick !== 'three') return [{ model: step.setups[pick].model,", "if (pick !== 'three') return [{ model: step.setups.A.model,",
+     'test', 'a setup asks each step of its own model and budget'),
+    ('S498', 'scripts/cases.ts', ".replace(` ${n21[1] ?? ''} `, ' ');", ".replace(` ${n21[1] ?? ''}! `, ' ');",
+     'test', "the cases from the checked copy: N21's kept text, N23, N25"),
+    ('S499', 'scripts/run.ts', '() => r.readKey(ANTHROPIC_KEY_PARAMETER),', "() => r.readKey(`${ANTHROPIC_KEY_PARAMETER}-x`),",
+     'test', "the runner's Anthropic way: the key by name, no config"),
+    ('S500', 'scripts/cases.ts', 'deps.save(name, { case: c.name, model, failed: true });', 'deps.save(name, { case: c.name, model, failed: !true });',
+     'test', 'a case whose call fails is saved as failed, nothing more'),
 ]
 
 
```

### Task 10 · [ON THE OWNER'S WORD] The switch: the real model in SoulDreams Dev

Only after Tasks 11 to 14 have passed and the owner says so in words. One commit: `COHORT0_MODELS` becomes
`'anthropic'` in `server/src/models.ts`; the one test that pins it (`handler.test.ts`, "Anthropic off: …", its last
assertion) and row S495 flip with it (S495's old and new swap). Expected: `ℹ tests 397`, `ℹ fail 0`; S495 caught. Then
Task 13's deploy again, then Task 15. To turn it off: the same commit reverted, and a deploy.

### Task 11 · [OWNER] Anthropic's Console: the workspace, US-only, a spend limit, the key

In the Claude Console (platform.claude.com), signed in as the owner, never with a real night anywhere in it (the
Console and its playground are outside any retention arrangement):

1. **Workspaces** (`/settings/workspaces`): create one for this server only, for example `souldreams-cohort0`. Its
   workspace geo shows `us` (the only one offered).
2. **Data residency** (`/settings/data-residency`), that workspace: Inference geo **Allowed** `us` only, **Default**
   `us`; Save, Confirm (question 3).
3. **Spend limits** (`/settings/spend-limits`): a monthly limit on that workspace (question 14; lean USD 50).
4. **API keys**: create one key in that workspace, named `souldreams-server`. Copy it once, straight into Task 12's
   prompt; it is never written to a file, a note or a chat.
5. Data retention (question 7): only if the owner chooses, ask Anthropic's sales team for zero data retention for this
   organization (claude.com/contact-sales) before any real night goes through.

Expected: one workspace, US-only, a limit set, one key. Anything the Console shows differently: stop and bring it.

### Task 12 · [OWNER] The two keys into Parameter Store

Paste 1 — Terminal (Anthropic's key, read from a hidden prompt; it shows nothing as you paste)

```
cd ~/Developer/soul-dreams-app && read -rs "K?Anthropic API key: " && echo && aws ssm put-parameter --name /souldreams/anthropic-key --type SecureString --value "$K" --profile <workload profile> --region eu-north-1 --query Version --output text; unset K; aws ssm get-parameter --name /souldreams/anthropic-key --with-decryption --profile <workload profile> --region eu-north-1 --query 'length(Parameter.Value)' --output text
```

Expected: `1`, then the key's length (a number above 50). `ParameterAlreadyExists`: stop (it is never overwritten here).

Paste 2 — Terminal (the Cohort 0 key: 48 letters and digits, the beta key's shape, made on the Mac, never shown)

```
cd ~/Developer/soul-dreams-app && K=$(LC_ALL=C tr -dc 'A-Za-z0-9' < /dev/urandom | head -c 48) && aws ssm put-parameter --name /souldreams/cohort0-key --type SecureString --value "$K" --profile <workload profile> --region eu-north-1 --query Version --output text; unset K; aws ssm get-parameter --name /souldreams/cohort0-key --with-decryption --profile <workload profile> --region eu-north-1 --query 'length(Parameter.Value)' --output text
```

Expected: `1`, then `48`.

Then, by hand: open SoulDreams Dev's define file in `~/.soul-dreams/` (the one passed to `--dart-define-from-file`
for the `dev` flavour only) and replace `BETA_KEY`'s value with the Cohort 0 key, read once with
`aws ssm get-parameter --name /souldreams/cohort0-key --with-decryption --profile <workload profile> --region eu-north-1 --query Parameter.Value --output text`.
The founder's and the testers' define files are not touched (question 13: if the flavours share one file, stop).

### Task 13 · [OWNER] The deploy

Paste 1 — Terminal

```
cd ~/Developer/soul-dreams-app/server && npm run build && npx cdk diff -c account=<workload id> --profile <workload profile>
```

Expected: `AWS::Lambda::Function` `SoulDreamsServer…` with its `Code` (the asset's hash) changed, and the role's policy
(`AWS::IAM::Policy`) gaining two `ssm:GetParameter` resources ending `parameter/souldreams/cohort0-key` and
`parameter/souldreams/anthropic-key`; nothing else (no bucket, URL, output, timeout or log group change). Anything
else: stop and bring the diff.

Paste 2 — Terminal (only if Paste 1 was as expected)

```
cd ~/Developer/soul-dreams-app/server && npx cdk deploy -c account=<workload id> --profile <workload profile>
```

Expected: `SoulDreamsServer` updated, the same `FunctionUrl` output. With the switch off, Dev built with the Cohort 0
key behaves exactly as before (stand-ins); a Dev build still carrying the beta key does too.

### Task 14 · [OWNER] The first real run, invented nights only, on the Mac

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

### Task 15 · [OWNER] The by-eye look in SoulDreams Dev, invented nights only (after Task 10 and its deploy)

1. Build Dev with its define file (now the Cohort 0 key) and install as always.
2. On the typing screen, type the invented night `one-telling-three-dreams-en` from `fixtures/invented-nights.json`
   word for word; Start Interpretation.
3. Expected: AI·7 while it waits a few seconds, then the mirror shows the boxes the phone cut from A's answer (three,
   if Opus split it as Draft 2 asks); the words are exactly those typed. The questions, readings and close still show
   their stand-ins (question 12).
4. Repeat with `two-dreams-en` and `one-dream-sv`. Expected: their dreams, no split invented.
5. Nothing else is looked at with the switch on; no real night is ever typed into Dev (R2).

A failure shows C4-P·6 alone, as before; bring what was on screen, not the night.

### Task 16 · Docs: Status.md

The current branch's entry for `anthropic-api` (D179; this plan); the rulings during it, one line each; the road
ahead (the orchestration for real readings, question 12; ZDR, question 7; Bedrock's budgets, B1); the counts (server
397 tests, app 1312 and 9 skipped, rows S467 to S500). Status points to the record; it restates no ruling.

### Task 17 · The full mutation runs (D126)

Once, after Task 15: `app mutations` and `server mutations`, the owner's full runs; then the merge, the owner's.

## Part 4 · Questions (numbered; a blank is not a yes)

1. **How the server knows a build (D179: Dev and the founder's app may reach Anthropic, the testers' never).** One
   function URL serves all three flavours, and a request carries only a key; the server cannot trust anything the
   phone says about itself. Lean: **a second shared key, the Cohort 0 key**, of the beta key's shape, built only into
   Dev's (and later the founder's) define file; the server routes a request with it through the Cohort 0 routes, one
   with the beta key never (Tasks 4 and 6). It identifies no device or person beyond "a Cohort 0 build", never leaves
   our server and is never logged. It needs R4's wording changed (the owner's; "only the shared beta key" becomes "only
   a shared key: the beta key, or in SoulDreams Dev and the founder's app the Cohort 0 key"). Other answer: a second
   deployment with its own function URL and the setting as its variable, `hosts.dart` naming two servers and each
   entry point its own (Tasks 4 and 6 replaced; a stack and app change).
2. **Draft 2's thinking budgets cannot be sent (for the head and Model Work).** Anthropic's pages say Opus, Sonnet and
   Haiku 5.5 refuse `budget_tokens`; Opus 5.5 cannot stop thinking; thinking counts within `max_tokens`. The table's
   budgets (0, 1024, 2048) and caps (120 to 1,200 tokens) were written for budgets. Lean, until Model Work restates the
   table in effort: budget 0 is effort `low` with the least thinking each model allows (Opus: none can be asked;
   Sonnet `between_tools`; Haiku `disabled`), 1024 `medium` and 2048 `high` with adaptive thinking (`EFFORTS`);
   `max_tokens` is the cap plus 8,000 (`THINKING_ROOM`), and an answer cut at `max_tokens` fails (-3), so the visible
   cap is not enforced by the API and the thinking is paid as output (the logged cost shows it). Changing either is one
   line.
3. **Where inference runs.** Anthropic offers `"us"` or `"global"`, no EU; data at rest is in the US either way. Lean:
   `"us"` (one known jurisdiction, as at rest; 1.1 times the price, pennies at Cohort 0's volume), the workspace
   allowing `us` only, and every answer must say `us` (question 15).
4. **The preface (for the head).** Draft 2's step files mark where their preface goes (`⟨_preface-data.md⟩`). Lean: the
   system prompt is the file with that mark replaced by the preface's text, exactly once; any other mark left refuses
   (an insert not built). The check files carry no mark, so the known-bad script still sends preface and file as two
   blocks (`filesFor`): should the checks' files carry the mark too?
5. **Step A's answer and its recording number (for the head).** A.md asks for `{"splits":[…]}` alone, so the read-back
   is the kept text as sent (Task 5). Lean: yes. A.md does not say whether `"recording"` counts from 0 or 1; the
   server and phone count from 0. Lean: the head says so in A.md (from 0, as the tail's list is). Until then nothing
   can be lost: a number past the last recording is dropped, and a start sought in the wrong recording is not found
   and ignored, so the recording stays whole.
6. **The 90,000-byte request cap**, which keeps Haiku 5.5 below its dearer prices over 100,000 tokens on the
   assumption that no token is shorter than a byte. Today's largest prompt is about 6 kB. Lean: yes.
7. **Retention.** Without an arrangement, Anthropic deletes API inputs and outputs within 30 days, keeps flagged ones up
   to 2 years, and trains on none without permission. Zero data retention is by arrangement with sales, per
   organization, and covers everything this branch uses. Lean: invented nights now under standard retention; the
   owner asks for ZDR, and no real night (the founder's included) goes through until the founder decides with that
   answer in hand.
8. **Prompt caching.** ZDR-eligible, opt-in, fixed text only (the instructions; never a dreamer's word before the
   breakpoint), at least 512 tokens. Lean: off in this branch (`PROMPT_CACHING` false); a later switch when the volume
   makes it worth a question.
9. **Refusal fallbacks** (Anthropic's server-side fallback, in beta, re-runs a refused request on another model). Lean:
   off; a refusal is a failure (-2) and takes the route's failure path, so no other model answers a dreamer unseen.
10. **A package.** Anthropic's SDK (`@anthropic-ai/sdk`) would need bundling into the Lambda (its folder carries no
    `node_modules`). Lean: none; the runtime's `fetch`, as for BFL.
11. **Which setup Dev runs.** Lean: `ACTIVE`, setup A (all Opus 5.5), as Draft 2 names it first; B by the scripts.
12. **Real readings.** No reading, question or close step runs a table entry until the orchestration calls the letters
    (part four of the journey). Lean: a next branch builds it; the by-eye look here is the mirror and the saved answers.
13. **Dev's define file.** Lean: the Cohort 0 key replaces `BETA_KEY`'s value in Dev's own file, no app change; the
    founder's app gets it with its journey. Please confirm each flavour has its own define file.
14. **A spend limit** on the workspace. Lean: USD 50 a month until the server's own counter (D69) comes.
15. **The geo check is strict**: an answer that does not report `inference_geo` fails. Lean: keep; the first run shows
    whether every answer carries it.

## Part 5 · Owner tasks, in order

Task 11 (the Console), Task 12 (the two keys; Dev's define file), Task 13 (the deploy), Task 14 (the first real run on
invented nights and the judge), then the owner's word for Task 10 (the switch), Task 13 again, Task 15 (the by-eye
look in Dev), Task 17 (the full runs), the merge. Questions 1, 2, 3 and 5 are needed before Task 10; question 7 before
any real night.

## Part 6 · How this plan was proven

1. **Built in a scratch copy** (`.scratch/aa/`, the repository copied without `.git`, the server's `node_modules`
   linked): each task built test-first, a snapshot after each (`t1` to `t9`), every snapshot green: server tests 356,
   373, 378, 384, 386, 392, 397, 397, 397; `npm run check` clean throughout.
2. **Replayed**: the nine blocks of Tasks 1 to 9, applied in order with `git apply` (`GIT_CEILING_DIRECTORIES` set) to a fresh copy
   of the base, give exactly `t9` (no difference in `server/src`, `server/test`, `server/scripts`, `server/infra`,
   `app/test`, `tool`); there: `npm run check` clean, `ℹ tests 397`, `ℹ fail 0`; `fvm flutter analyze` `No issues
   found!`; `fvm flutter test` `+1312 ~9: All tests passed!`; `guards.py --walk` on a clean copy `all passed` (G4 found
   five test names of twelve words first; shortened).
3. **Rows**: S467 to S500 run targeted on the replayed build: `rows 34 caught 34` (S470 and S482 were rewritten once:
   their first forms did not type-check, which the runner reports as missed).
4. **The judge**: a fake run (the cases' own quotes as the answers, through the real A and B files composed) wrote a
   folder; the judge passed it (`+9`); a second folder with N21 answered by a start found twice failed it (`+6 -3`).
5. **Not proven here**: anything live: Anthropic's real answers and headers, the key's reading from Parameter Store, the
   deploy (`cdk diff` against the account), Dev on the phone. The stack's synthesis is proven by `stack.test.ts`.

## Part 7 · Banked findings

- **B1** The Bedrock adapter (switched off) sends `budget_tokens` and adds the budget to `maxTokens`
  (`bedrock.ts:50`, `:78`); Anthropic's pages say these models refuse budgets. When AWS opens, Bedrock's own page
  decides; the same effort mapping (question 2) is the likely fix.
- **B2** `SETUPS` in `models.ts` stay stand-ins, and `LETTERS` stays empty for the beta routes; the Cohort 0 routes use
  `setupsFrom` and `systemOf` instead. When the orchestration comes, one of the two ways should go.
- **B3** The known-bad script still uses `filesFor` (question 4) and waits for the checks' tails (question 78 of
  `interpretation-flow`).
- **B4** Non-streaming requests, 50 seconds each inside the Lambda's 60: enough for today's caps; the orchestration's
  longer steps will want streaming (head's message 14 already plans it).


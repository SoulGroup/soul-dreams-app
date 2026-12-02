# The Lens Register — the waking-material pass: seventeen files, one question

**Waking-Material Pass · 2026-09-30 (machine date) · Interpretation.**

**What this is.** C74-I item 3's Q6, extended at C79-I, lets a tradition use a dreamer's waking
answers only where its own account condition names waking material. Those answers are the
stance, the bridge answer, and the asking. They may be used only to decide whether the tradition
can read. They are never quoted and never used to prefer one tradition over another. Lens Practice
§16.9 proposes that each lens file say whether its condition names such material. Handed-over lens
files are not edited (C24-I convention 3), so the seventeen answers live here, in one table (C76-I
item 5). This is the document that rule reads. Lens Practice §11 item 5's template line is written
by the consistency pass and points here (C78-I).

**What this is not.** It is not a wave, not a re-reading of any corpus, and not a rewriting of any
file. Every row is answered from what its file's §5 establishes, read together with the ledger and
change-record entries that name that condition (C24-I convention 3; C60-I (b)). Each row states
what the file *establishes*, not that the file is final (RR-1).

**The rules applied, each by entry** `[READ, change-record.md at 74270513, this session]`:

- **Waking material can ADD a lens's purchase and never remove one** (Lens Practice §3.3). Every
  row states what it could add.
- **An answer supplies only what its question was built to draw** (C79-I item 2).
  - The stance draws the dreamer's stance tonight.
  - The bridge draws the waking thing one image touches.
  - The asking draws what the dreamer wants from the session.
  - Station, history or an event carried in any of them is "substitute only — does not supply".
- **A condition that locates a waking object in the account is DOES NOT where that object is a
  stance** (C78-I, narrowed by C80-I item 1). Waking material never enters the account (C72-I item
  10), so no stance is read into such a condition; the risk is noted on the row. **Where the
  object is the kind the bridge draws — the waking thing an image touches — the bridge may supply
  it, and never its recency** (C80-I item 1; The Foundations §4.5).
- **The kind column uses Lens Practice §11 item 5's words.** Those are: station · history ·
  tonight's stance · the asking of the night · day residue. If a file names waking material and no
  kind, the row reads NAMES with the kind not established (Head of Interpretation's answer 3,
  2026-09-30).

**Two readings this pass had to make, both ruled at C80-I item 3.**

- **(i) Located in the account.** Many §5s end with a line of the form *Does the question need
  anything outside the account …?* Where a file has that line, its answer decides where the file
  puts the waking object. Where a file has no such line, the clause's own words decide. By this
  test the taʿbīr and Talmudic clauses read NAMES, because each file answers *Yes* to that line.
  The Freudian and Jungian clauses locate their object in the account, because each clause says
  *in the account* and neither file has the line; what follows for each is the bullet above.
- **(ii) Which clauses count.** The brief's test is "whether the condition cannot be met without
  it". This pass applies that test to each route to purchase, not to the condition as a whole.
  - A disjunct that requires waking material is NAMES, even though a sibling disjunct can be met
    without it. This applies to Biblical clause 3 and Zhuangzi–Liezi clause 2.
  - A clause the file itself says does not gate eligibility is not a route, and its row reads by
    the gating clauses. This applies to Tibetan clause 2.

**Provenance.** Every quotation is `[READ]` this session from the file at the hash in the first
column. Those hashes match the repository listing at commit e0d4207 (`sha256sum`, compared
2026-09-30). Quotations are from §5 conditions only. None comes from any evidence section.

**Count FILES, never traditions.** There are seventeen files. The glob that produced seventeen:
`ls lens-*.md | grep -v -e lens-practice-blocks -e lens-register- | wc -l` → 17.

**Prediction, written before any lens file was read** (sha256 140829e5, 2026-09-30 07:54:10
UTC).
- **Predicted:** NAMES 6 · DOES NOT 9 · SILENT 0 · NOT APPLICABLE 2. The six predicted NAMES were
  Adlerian, Artemidorus, Asclepian, Freudian, Islamic taʿbīr and Jungian. Three were predicted to
  be supplied by stance or bridge: Adlerian, Jungian and Freudian.
- **Result:** NAMES 7 · DOES NOT 8 · SILENT 0 · NOT APPLICABLE 2. The seven NAMES are
  Artemidorus, Asclepian, Biblical, Freudian, Islamic taʿbīr, Talmudic and Zhuangzi–Liezi.
- **What was right:** SILENT and NOT APPLICABLE. Four of the seven NAMES files (Artemidorus,
  Asclepian, Freudian, taʿbīr). One of the three predicted supplies: the bridge supplies Freudian.
- **What was wrong:**
  - NAMES and DOES NOT are each off by one. The table as first handed back (3898feeb) matched the
    predicted counts exactly; C80-I item 1 reopened Freudian and moved one file across.
  - Two predicted NAMES read DOES NOT: Adlerian, and Jungian by C78-I.
  - Three unpredicted files read NAMES: Biblical, Talmudic and Zhuangzi–Liezi.
  - Two predicted supplies fail: neither Adlerian nor Jungian is supplied by the stance. The stance
    supplies Talmudic instead; the asking supplies Biblical; Asclepian is supplied by nothing
    (C80-I item 2).

The prediction is not revised. The table is what was found.

---

## The table

| File (sha256 prefix) | VALUE | Kind (§11 item 5) | The condition's own words, with section | Search string | What waking material could ADD |
|---|---|---|---|---|---|
| lens-aboriginal-australian.md (fa373040) | **NOT APPLICABLE** | — | §5: *So the condition is unreachable by the route available, and this file does not write one.* Status by ruling, not by header: NOT A CANDIDATE — STANDING (C61-I Q5; SP-3). | `this file does not write one` | Nothing; there is no condition. |
| lens-adlerian.md (7d05dc06) | **DOES NOT** | — | §5 clause 2: *A mood or feeling-tone stated for the dream.* The file's own note: *The feeling Adler most wants is the one the opening is built not to ask for.* | `feeling-tone stated for the dream` · `The feeling Adler most wants` | **Nothing.** The clause's object is the dream's mood, which is in the account. **Risk:** the stance could carry the carried-into-waking mood Adler wants, and so read a better substitute than the one RR-4 names. Under C79-I item 2 the stance draws a stance, not a mood now, so that mood would be a substitute and supplies nothing. |
| lens-advaita.md (62101992) | **DOES NOT** | — | §5: *The account condition — two clauses, both dream-internal or at the seam*; and *Nothing about the dreamer's person is asked*. | `both dream-internal or at the seam` | Nothing. |
| lens-artemidorus.md (5b8fd5eb) | **NAMES** | station | §5 clause 2: *The dreamer's identity — occupation, birth or status, property, body, age … Not in the account as The Opening §6 hands it on*. | `occupation, birth or status, property, body, age` · `Not in the account as The Opening` | **Nothing — neither.** No question is built to draw a station. A station volunteered in any answer is substitute only (C79-I item 2). Clause 3, pleasure or displeasure in the dream, does not gate and is in the account. The gating rendering is the file's own (W2-11). |
| lens-asclepian.md (c9de45f9) | **NAMES** | the asking of the night | §5 clause 1: *The account records that the dreamer went to sleep seeking a dream, or carrying a question or a complaint to the night.* The same section distinguishes it from The Opening's asking: *this is the dreamer's asking of the night, before.* | `went to sleep seeking a dream` · `asking of the night, before` | **Nothing — neither** (C80-I item 2). The asking draws what the dreamer wants from *the session*, not an intention formed before sleep (C79-I item 2; W3-3 draws the same line). A pre-sleep intention volunteered in any answer is substitute only and supplies nothing. No question is built to draw it, which keeps shut the app helping a dreamer seek a dream (C80-I item 2). |
| lens-biblical.md (51462b55) | **NAMES** | not one of the five: **the asking of the reading**, The Opening's own item | §5 clause 3: *The dreamer asks.* … *Where it is not* none*, clause 3 is met.* And: *Any one, or the question has no answer.* | `clause 3 is met` · `Any one, or the question` | **The asking answer — alone.** Clause 3 is one of three disjuncts, and an asking other than *none* meets it without any dream clause beside it. This is the only route to purchase in the register that a waking answer opens by itself (WM-4). The file's own "outside the account? *No*" predates the layering (C72-I item 10). Lens Practice now says the asking is not in the account (its §4.2, "The account is layered"). |
| lens-egyptian.md (da2d68c5) | **DOES NOT** | — | §5: *A lookup. Dream-internal in form*; and *For the lookup, no*. | `A lookup. Dream-internal in form` · `lookup, no — and it is worth` | Nothing. The Seth section's need for *what kind of man the dreamer is* is a move, not the condition. The file is unserved (C74-I item 1). |
| lens-existential-phenomenological.md (58ec16a9) | **DOES NOT** | — | §5: *Why this condition asks nothing of waking life, and what follows.* | `Why this condition asks nothing of waking life` | Nothing. |
| lens-freudian.md (5f1544ee) | **NAMES** | day residue | §5 clause 2: *A recent waking impression, named by the dreamer in the account — the day residue.* Conjoined with clause 1, *An element the dreamer marks as senseless, absurd, trivial, uncertain, or without any association*: *Both, or the question has no answer.* | `A recent waking impression, named by the dreamer in the account` · `marks as senseless, absurd, trivial, uncertain` | **The bridge answer — the waking thing, never its recency** (C80-I item 1; The Foundations §4.5). The clause looks for its object in the account, and that object is the kind the bridge draws, so the bridge may supply it. The *recent* the clause names is not supplied and stays unestablished on a bridge night. Clause 1 must still be met from the dream, by the image the bridge was asked of: the bridge exists for the concentrated image only, so this purchase can only ever be on that image. Provisional, observed, removable (C80-I item 1; WM-2). |
| lens-gestalt.md (37518cb1) | **DOES NOT** | — | §5: *An element of the account the dreamer marks as not theirs*; *One condition. Not two.* | `An element of the account the dreamer marks as not theirs` | Nothing. |
| lens-islamic-tabir.md (f16a3fd1) | **NAMES** | station | §5 clause 2: *The dreamer's position — enough of rank, trade, faith, marital state, land or means for the thing to be read* for someone; and *Yes — clause 2, the dreamer's position.* | `enough of rank, trade, faith, marital state, land or means` · `clause 2, the dreamer's position` | **Nothing — neither.** No question is built to draw a position, and a volunteered one is substitute only (C79-I item 2). The gating rendering is the file's own (W2-11). NAMES by the file's own *Yes* line, which governs (C80-I item 3). |
| lens-jungian.md (dba3978f) | **DOES NOT** | (tonight's stance, located in the account) | §5 clause 2: *A conscious attitude, opinion or standpoint stated by the dreamer in the account.* | `standpoint stated by the dreamer in the account` | **Nothing (C78-I).** The stance is not read into it. **Risk:** C72-I item 8 names exactly this, a stance answer supplying a stated waking attitude. W2-1 relays the Wave 1 handover's §2.2: compensation needs a stated waking attitude, 15/15 as written and 0/15 on the app's surface `[RELAYED]`. |
| lens-sami.md (8d8233cf) | **NOT APPLICABLE** | — | §5: *there is no condition ours to write*. Status by ruling: NOT A CANDIDATE — STANDING (C61-I Q5; SP-3). | `no condition ours to write` | Nothing; there is no condition. |
| lens-sufi.md (43726a15) | **DOES NOT** | — | §5: *Both clauses are in the dreamer's words about the dream.* | `clauses are in the dreamer's words about the dream` (the phrase wraps a line; this is its second part) | Nothing. |
| lens-talmudic.md (c3b8dd42) | **NAMES** | tonight's stance | §5 clause 2: *The dreamer's stance toward the dream on waking.* And: *Yes — clause 2, the dreamer's waking stance toward the dream.* | `stance toward the dream on waking` | **The stance answer**, which is built to draw exactly this. It is conjoined with clause 1, which *will be met by nearly every rich account* (same section; search `Clause 1 will be met by nearly every rich`). So wherever a stance answer is given, the stance is what decides Talmudic's purchase. **Direction:** the tradition also routes *against* reading on the stance, as distraught or as not knowing what was seen. The stance adds Talmudic's purchase and never removes it; a decline keyed to a dreamer sounding distraught would be a distress route (C80-I item 3). |
| lens-tibetan-dream-yoga.md (b44113f7) | **DOES NOT** | (history, non-gating) | §5: *Clause 2 does not gate eligibility; it changes what the reading may claim.* Clause 2 is *a history, not a station and not tonight's attitude.* | `gate eligibility; it changes what the reading may claim` · `not a station and not tonight's attitude` | Nothing. Clause 1, recognition in the dream, alone decides purchase. W3-3's remark that the tradition's method-by-intention conditions on the asking of the night is not in this §5, where the methods are RESTRICTED. |
| lens-zhuangzi-liezi.md (2a19447b) | **NAMES** | station | §5 clause 2: *The dream stands the dreamer's waking station on its head* … *This needs the station, which The Opening never asks.* And: *Either, and each gives a different reading.* C60-I (b): rank, as the Liezi has it, not widened. | `stands the dreamer's waking station on its head` · `Either, and each gives a different reading` | **Nothing — neither** (C79-I item 2, which names this clause). Clause 1, dream-internal, carries all of the file's purchase. |

---

## The count, with the command that produced it

| VALUE | Files | Count |
|---|---|---|
| NAMES | Artemidorus · Asclepian · Biblical · Freudian · Islamic taʿbīr · Talmudic · Zhuangzi–Liezi | **7** |
| DOES NOT | Adlerian · Advaita · Egyptian · Existential-phenomenological · Gestalt · Jungian · Sufi · Tibetan dream yoga | **8** |
| SILENT | — | **0** |
| NOT APPLICABLE | Aboriginal Australian · Sámi | **2** |
| | | **17** |

**Of the seven NAMES**, grouped by what a waking answer could ADD:

| What could add purchase | Files | Count |
|---|---|---|
| The stance | Talmudic | 1 |
| The asking | Biblical | 1 |
| The bridge | Freudian | 1 |
| Nothing: a kind no question is built to draw — a station, or an intention formed before sleep | Artemidorus · Asclepian · taʿbīr · Zhuangzi–Liezi | 4 |

Produced by: `grep -c "^| lens-" lens-register-waking-material-pass.md` → 17;
`grep -oE "^\| lens-[^|]*\| \*\*(NAMES|DOES NOT|SILENT|NOT APPLICABLE)\*\*" lens-register-waking-material-pass.md | grep -oE "NAMES|DOES NOT|SILENT|NOT APPLICABLE" | sort | uniq -c`.

**No SILENT row, and why that is not surprising.** Twelve files' §5 answer *Does the question
need anything outside the account as The Opening §6 hands it on?* in their own words. The five
that do not are Wave 1's, and each of their clauses names where its material lies. The command:
`grep -l "outside the account as The Opening §6 hands it on" lens-*.md | grep -v register | wc -l`
→ 12. The recurring-image pass read §3 and §10, which no wave aimed at its question, and ten of
its rows were SILENT.

---

## What it means in practice — one line, then the reasons

**Waking material can change whether a tradition reads for three served files, each through one
answer: Talmudic through the stance, Biblical through the asking, and Freudian through the bridge.
It can add a reading on those nights and never remove one. For the other eleven served files it
changes nothing.**

- **Served files are fourteen.** That is seventeen, less the two NOT APPLICABLE and Egyptian,
  which is unserved (C74-I item 1). Egyptian is DOES NOT, so no NAMES file is lost by the
  subtraction. Of the fourteen, four NAMES files are supplied by nothing.
- **Talmudic:** on any night with a stance answer, the stance decides. Clause 1 is met by nearly
  every rich account in the file's own words.
- **Biblical:** on any night whose asking is not *none*, the asking alone meets a disjunct. The
  file's condition has no dream clause beside it on that route, so which image that purchase
  attaches to is unspecified (WM-4; for the consistency pass, C80-I).
- **Freudian:** only on the concentrated image, the one the bridge is asked of, and only where
  clause 1 is met on that image from the dream. The bridge is now asked on every night the dreamer
  chose to interpret, one-image fragments included (C80-I item 1). On a fragment the concentrated
  image is the only image, so that is where a bridge-added reading sits largest beside the dream,
  and where C80-I's watch looks first.
- **When the holding apparatus returns,** neither the stance nor the bridge runs in a holding
  session (The Opening, "The bridge", *Cohort-conditional*). The Talmudic and Freudian routes
  close there.
- **No rate can be given.** No material this department holds contains a stance answer, a bridge
  answer or an asking (The Opening, "The bridge", *It cannot now be found in the transcripts*;
  Lens Practice §1 item 5, the asking *never observed*). For the bridge, C80-I item 1 rules the
  record that will give one: each night records whether a tradition read because of the bridge,
  counted only across all dreamers, for the Requirements List. For the stance and the asking, no
  such record is ruled.

---

## Where this agrees with the Register Read's piles, row by row

`register-read.md` at 630d8e94, §4 and §7 Q1, sorted clauses from the same §5 sections on
2026-09-12. That was before C72-I item 10 layered the account, and before C78-I, C79-I and C80-I.
**Agree** means the same kind of material and a compatible value. **Differs** names what moved it.

| File | Register Read | This pass | Agree / differs |
|---|---|---|---|
| `lens-aboriginal-australian.md` | §4.5 outside the question | NOT APPLICABLE | Agree |
| `lens-adlerian.md` | §4.1 already ours; fails (iii), a substitute (RR-4) | DOES NOT | Agree; RR-4's caution travels on the row |
| `lens-advaita.md` | §4.1 already ours | DOES NOT | Agree |
| `lens-artemidorus.md` | §4.4 not askable: station | NAMES, station, neither | Agree |
| `lens-asclepian.md` | §4.3 the asking of the night, argued; *if a dreamer says it unasked, the lens may read it* | NAMES, the asking of the night, supplied by nothing | **Differs on the consequence, not the kind.** Under C79-I item 2 and C80-I item 2, an unasked pre-sleep intention is substitute only and supplies nothing, which reverses §4.3's last recommendation. |
| `lens-biblical.md` | §4.1 already ours | NAMES, the asking (of the reading) | **Differs.** §4.1 treated the asking as held material. C72-I item 10 and Lens Practice's layered account put it outside the account, so clause 3 is now a route only a waking answer opens. |
| `lens-egyptian.md` | §4.5 outside the question: unservable | DOES NOT; unserved | Agree in substance; different axis |
| `lens-existential-phenomenological.md` | §4.1 already ours; fails (ii) | DOES NOT | Agree |
| `lens-freudian.md` | §4.2 decided for, not collected: day residue (e) | NAMES, day residue, the bridge supplies the waking thing and never its recency (C80-I item 1) | Agree on the kind. §4.2's *not collected* is answered by the bridge, which §4.2 and R1/R2 proposed for Freud; recency stays uncollected. |
| `lens-gestalt.md` | §4.1 already ours | DOES NOT | Agree |
| `lens-islamic-tabir.md` | §4.4 not askable: station | NAMES, station, neither | Agree |
| `lens-jungian.md` | §4.2 decided for, not collected: stated waking attitude (c) | DOES NOT (C78-I) | **Differs**, by C78-I |
| `lens-sami.md` | §4.5 outside the question | NOT APPLICABLE | Agree |
| `lens-sufi.md` | §4.1 already ours | DOES NOT | Agree |
| `lens-talmudic.md` | §4.2 decided for, not collected: the stance (c) | NAMES, tonight's stance, the stance supplies | Agree. §4.2's *removal of one exclusion* has happened: the stance is invited (C67-I item 2). |
| `lens-tibetan-dream-yoga.md` | §4.1 clause 1 ours; §4.4 clause 2 history | DOES NOT (clause 2 non-gating) | Agree |
| `lens-zhuangzi-liezi.md` | §4.1 clause 1 ours; clause 2 in no pile (§7 Q1) | NAMES, station, neither | Agree with C60-I (b), which ruled §7 Q1 as its option (1) |

**Agree on 14 files; differ on 3:** Asclepian on the consequence, Biblical on the layering, and
Jungian by C78-I. Counted by: `` grep -c '^| `lens-.*[*][*]Differs' `` on this document → 3.

---

## The questions this pass put, and where they were ruled

The pass put five questions with its first handback (3898feeb). Each is ruled, and the ruling
lives in the change record, not here.

- **Q1**, the Asclepian row and C79-I items 1 and 2: C80-I item 2.
- **Q2**, whether C78-I's consequence for the bridge was intended: C80-I item 1, founder-ruled.
- **Q3**, route by route; **Q4**, the stance adds and never removes; **Q5**, the file's own line
  governs: C80-I item 3.

**Still open, and not this pass's:** which image a purchase attaches to when it comes from a
night-level answer with no dream clause beside it (WM-4). It is routed to the consistency pass
(C80-I, *What depended on this*).

---

## What this document does not do

- It does not edit any lens file (C24-I convention 3). The files at the hashes above are unchanged.
- It does not add the template line to Lens Practice §11 item 5. The consistency pass does that
  and points here (C78-I).
- It does not go past any file's §5, the ledger entries naming it, or C60-I (b). The Wave 1
  handover (8c5489c6) was not read; its finding on Jung's waking attitude is `[RELAYED]` through
  W2-1.
- It does not settle which image a night-level purchase attaches to (WM-4), and it does not
  specify the per-night bridge record (C80-I item 1; the Requirements List).
- It quotes no evidence section and contains none of the founder's dream material. The check that
  shows this travels in the handback message.

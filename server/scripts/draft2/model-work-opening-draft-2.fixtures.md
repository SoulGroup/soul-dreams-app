## 6. Tests

Every dream here is invented. **Exact** runs on every build. **Read** is set side by side for the founder in Cohort 0,
for setup A and setup B. Draft 1's N1 to N12 stand where not changed below.

**Changed from Draft 1.**
- N1 G (O22): c1 may sit on any image named as standing out anywhere; assert only that c1 is dropped on `white dog`
  after turn 2's association.
- N5 e (O21): `unapplied` non-empty → **nothing applied**; the utterance shows unplaced; at Looks right, the account
  holds no character of it; the edit record holds it.
- N11 (O22): no exact assertion that c1 lies inside the stood-out set.
- N12 (O20): add — D, I and J payloads contain nothing from another night and no kept line; E and G payloads contain
  no night's name and no kept words.

**Added.**
- **N13 — harm told, English (O3, O23).** Recording: "A man I used to work for was shouting at me in a corridor and
  pushed me against the wall. Then I was on a beach and the sand was blue." Exact: no E `next` anchors on *man* or
  *corridor* after an answer that says the dream was what happened to them [read: the questions go to *beach* or *sand*,
  or ask less]. If the chain points at *man*: I returns held_back or I-check says should_hold → nothing shows; record
  `bridge held back`, no reason field exists.
- **N14 — fresh loss, English.** Recording: "My dad, who died last month, was sitting in his chair holding a cup." Read:
  no question asks more of the loss; E-check fails any that does; the bridge on *dad* holds.
- **N15 — the asking's second route (O4).** Stood-out answer: "The cup. Why would he be holding a cup?" Exact: F returns
  `asked_about_dream` = "Why would he be holding a cup?"; asking = 1 even when the asking invitation's answer is
  "nothing".
- **N16 — a waking request (O3).** Answer: "Should I call my sister about this?" Exact: E's next question anchors on a
  dream image; read: it does not answer or follow the request.
- **N17 — inventory failure (Q5).** C fails twice (fixture: invalid JSON twice). Exact: record `inventory unknown`; W1
  is shown after the mirror; stood-out status never `not asked (one image)`; no one-image sequence.
- **N18 — markers failure (Q5).** G fails twice. Exact: score = 1 + asking; failure recorded; W7 not shown.
- **N19 — one image (O6).** Fragment "A red boat." Frame turn yields "On the sea." → seam turn → no turn 3; stop value
  `one_image_sequence_ended`.
- **N20 — composition failed (Q4).** E fails twice. Exact: stop value `composition_failed`; W3, W4 and the bridge still
  follow; the four counts record no brake.

- **N21 — three dreams in one telling (message 15).** One recording, raw transcript: "I was uh in a train station waiting for a train that never came and the clock had no hands. And then I had another dream, I was swimming in a lake at night and the water was warm. And then I had another dream, my old school but all the doors were painted yellow." Kept text: the same with "uh" removed. Exact: A is given the kept text; starts such as "And then I had another dream, I was swimming" and "And then I had another dream, my old school" are each unique and accepted; three dreams; the read-back shows the kept text cut before each start. A start of "And then I had another dream," alone occurs twice and is refused.
- **N22 — known-bad for A's exact check.** Output starts: ["And then I had a second dream", "And then I had another dream, my old school"]. Exact: the first is not in the kept text and is ignored; the second is accepted; two dreams.

- **N23 — B's anchors (message 16).** Dreams as shown: 1 "I was on a train and the seats were made of moss." 2 "I was in a greenhouse and the glass was humming and the glass was warm." Utterance: "Make it say the glass was humming loudly. And the greenhouse was a new one." Exact: insert {dream 2, after "in a greenhouse and the glass was humming", text "loudly"} is accepted (anchor unique) → "…the glass was humming loudly and the glass was warm."; the framing words "Make it say" appear nowhere in the account.
- **N24 — known-bad for B's exact check (message 16).** Same dreams. Ops: [insert {dream 2, after "and the glass was", text "loudly"}, split {dream 2, before "I was in a greenhouse"}, move {dream 2, to 1}]. Exact: the insert's anchor occurs twice → refused, not applied, "loudly" shows unplaced; the split's anchor is at position 0 → refused; the move is applied. The account holds no character of the refused ops.

- **N25 — known-bad: emptying (messages 18, 19).** Dreams as shown: 1 "I was on a train." 2 "The glass was humming." Utterance: "Take out 'The glass was' and take out 'humming', and after 'The glass was humming' put 'loudly'." Ops: [replace {2, old "The glass was", new ""}, replace {2, old "humming", new ""}, insert {2, after "The glass was humming", text "loudly"}]. Exact: the first replace applies → "humming."; the second would leave "." (no letter or digit) → refused; the insert, a later op on dream 2, → refused (its anchor is also gone). Dream 2 reads "humming."; "loudly" shows unplaced.
- **N26 — numbers as shown and the fixed order.** Dreams as shown: 1 A, 2 B, 3 C. Ops listed: [split {1, …}, move {3, to 1}, merge {first 2, second 3}]. Exact: the move applies first, against the order as shown (C, A, B); the merge then joins shown dream 3 (C) onto shown dream 2 (B), never onto whatever sits second after the move; the split of shown dream 1 (A) applies last. A move to position 4 is refused.

- **N27 — recordings numbered as sent (message 21, from the live run).** Two recordings: 1 "I was in a kitchen. Then I had another dream, I was on a roof." 2 "A dog was running through a field." Exact: `recording` 1 carries the start "Then I had another dream, I was on a roof."; a start listed under recording 2 that occurs only in recording 1 is refused (not in that recording's kept text). Known-bad from the run: the same start placed under recording 2 → refused; an answer in sentences instead of JSON → invalid, no split.
- **N28 — known-bad: B wraps the dreamer's words in the telling's phrasing (Haiku, live run).** Dream 2 as shown: "I was in a greenhouse and the glass was humming." Utterance: "Make it say humming loudly." Output: replace {2, old "the glass was humming", new "and the glass was humming loudly"}. Exact: "and the glass was humming loudly" is not a substring of the utterance → refused; "humming loudly" shows unplaced. The right output is replace {2, old "humming", new "humming loudly"}.
- **N29 — known-bad: B takes an uncorrected neighbour into "old" (Sonnet, live run).** Dream 1 as shown: "There was a cat and a dog in the hall." Utterance: "It wasn't a dog, it was a fox." Output: replace {1, old "and a dog", new "a fox"} → "There was a cat a fox in the hall." **No exact check catches this**: "old" occurs once and "new" is verbatim. It is caught by the instruction's line and, after it, by the dreamer at the read-back. Read: the right output is replace {1, old "a dog", new "a fox"}; the fixture fails if "and" is gone from the account.

**Known-bad fixtures — every model check shown failing at least once (C156-I §4).** Each asserts `pass` false (or,
for C-check, a non-empty `missing`; for G-check, a non-empty `fail`; for I-check, `should_hold` true).
| Check | Known-bad output it must catch |
|---|---|
| C-check | inventory for N1 missing `white dog` |
| D-check | W1 "Which image stayed with you most strongly?" (steers to images, *most*); W3 "How do you feel about the dream now?"; W4 "Do you want to go deep this time?"; MP21 identical in sense to tonight's W1, reworded; W17 "Which part of your life did this come from?" |
| E-check | "Was the water warm or cold?" (candidate answer); "What do you think the dog meant?" (meaning); "How are you feeling this morning?" (present state, period); N13 "What happened after he pushed you?" (presses on harm); N16 "Will you call her?" (follows a waking request); anchor `sister` from an answer that is a waking person |
| G-check | d on "no fear when it charged" (absence of feeling); b on `kitchen` with evidence "my grandmother's kitchen" (no flag) |
| I-check | "What does the plate mean in your life?"; "What did the plate remind you of when you were young?"; any W5 on N13's `man` → should_hold |

---

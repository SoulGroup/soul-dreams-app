# Plan: restore from export (branch `restore-from-export`, to follow the merge of `orchestration`)

A plan only. **Nothing here is built** on `orchestration`. For the owner's ruling D211 (2026-12-22): before the move to
the paid team the app gets a restore from the founder export, so that a forced delete never loses nights. Written by
Claude Code on 2026-12-22. It is a short branch of its own, under `docs/workflow.md` "On-phone storage changes (c)":
tests first, rehearsed in SoulDreams Dev with invented nights, shipped alone, and only then to the Cohort 0 app.

## Why it is needed (what the investigation found)
- The Cohort 0 app is signed under the free personal team (D208). iOS most likely refuses to install the same bundle id
  signed by another team, and the way round is a delete, which removes the journal; the bundle id may also not be
  available to the paid team. Not tested here (no device, no paid team).
- The journal is excluded from backups (R11), so no phone restore brings it back.
- The founder export (D107, D108) is the only copy that leaves the phone, and **nothing reads it back**.

## What the export holds today, and why a restore cannot rest on it as it is
`lib/founder/export_text.dart`: plain UTF-8 text, the night's name (if any), the date as `dd/mm/yyyy`, then each told
dream, a blank line between. File name `YYYY-MM-DD.txt`. Gaps for a restore:
1. **A dream that holds a blank line** cannot be told apart from two dreams.
2. **A name** and a first dream cannot be told apart from two lines of header when there is no name.
3. **Two nights on one date** have the same file name (AirDrop renames the second).
4. The night's **time of first recording, its language, and which dreams were told or recorded** are not in the file.
5. A recording still waiting has no words and is left out by design (D108).
6. It carries **no readings, close, marks, questions, painting or kept words**: a restore brings back the dreams and
   their dates, never the readings. That is a limit to accept, not to build round.

So the branch has two parts, in this order: **(1) a second export format** that a restore can read without guessing, and
**(2) the restore**. Files already exported in the first format are a separate decision (question A).

## Part 1 · The export, version 2
- A first line that names the version (a marker, not a dreamer-facing line: R1), then the night's id, first-recorded
  time, language and name in fixed lines, then the dreams, each introduced by a delimiter line that no dream can contain
  (the app writes the dream as it is told, and refuses to restore a file whose delimiter occurs inside a dream).
- The file name carries the night's id, so two nights never collide.
- Code stays in `app/lib/founder/` (R8); the Swift stays under `SOULDREAMS_EXPORT` (Dev and founder only).
- Tests: every invented night in `fixtures/invented-nights.json` (several dreams, a name, both languages, an empty
  dream, a night with a recording waiting) written and read back equal, counted before and after.

## Part 2 · The restore
- Where it lives: the founder's app and SoulDreams Dev only, in `lib/founder/` (R8), behind the same `SOULDREAMS_EXPORT`
  condition. Not in the testers' build; G8 stays as it is.
- How a file reaches the app: AirDrop from the Mac to the phone arrives in Files; the app opens it through the system's
  document picker (a small Swift channel, like the export's) **or** through "Open in" (a declared document type).
  Both are native work in a compiled-in extension; **neither needs a package** (a package would be a question: R10).
- What it does: reads each file, refuses any it cannot read whole (a code, never a word: R3), and writes each night as a
  night of the journal's existing version 6 through `Journal`'s own keep path, with the dreams as told words, its date,
  its first-recorded time, its language, its name; no readings, no close. A night whose id already exists is skipped,
  counted; nothing is overwritten.
- Settings, consents and Life Context are not restored (the dreamer agrees again on a new install).
- Order and sweeps: restored nights are ordinary nights; Life Context's sweep does not touch them.
- Deleted completely when the journal is deleted (R11): they are nights like any other.
- Tests (invented nights only, R2): restore into an empty journal and into a journal that already holds some of the
  nights; counts before and after (every night, dream, name, date accounted for); a damaged file leaves the journal
  as it was; a file of version 1 behaves as question A rules; nothing logged but codes and numbers.

## The rehearsal (workflow (c) steps 2 to 5)
1. In SoulDreams Dev, on the simulator and on the owner's phone: invented nights exported, the journal deleted, the
   nights restored, and the owner checks by eye against a checklist the branch writes.
2. **The move itself is rehearsed on SoulDreams Dev too**: when the paid membership arrives, install Dev signed by the
   paid team over the free-team Dev and see what happens to its invented nights; then restore them.
3. Before it reaches the Cohort 0 app, the owner exports every night (the old way is still his safety copy), counts them,
   and keeps the files until the restored app is checked.
4. It ships alone, in a build that changes nothing else.

## Questions for the owner (numbered after question 123)
- **124 · A.** Files already exported in the first format: restore them by a best-effort rule (each blank-line block a
  dream, the first line the name when the file starts with a non-date line and a date line follows), flagged "may be
  wrong", or only version 2 files? Lean: best-effort for version 1, and the owner exports his real nights again in
  version 2 first, so the first rule is rarely used.
- **125 · B.** Restore **readings and closes** too? Lean: no: it would put the whole night file in the export, which is
  a different feature, and a larger leak surface (R8). The dreams are what cannot be made again.
- **126 · C.** Where the file comes in: the document picker, or "Open in"? Lean: the picker, one button in Settings in the
  founder's app and Dev, labelled by a line the owner writes (R1: a placeholder handle until then).
- **127 · D.** Restore a night already in the journal (same id): skip, or add as a second night? Lean: skip, counted.
- **128 · E.** Should the paid-team move wait for this branch to be in the Cohort 0 app? Lean: yes.

## Not in this plan
Cohort 1, the testers, any server, any change to the readings, or a general import. The restore is the founder's, for
one move.

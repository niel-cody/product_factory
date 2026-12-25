---
id: RUN-2026-12-22-24-audit
type: run
title: MOD-001 walked against PRD-001 after grill session 8, audit
status: draft
station: model
owner: Sam Rivera
links: [RUN-2026-12-22-24-drafts, RUN-2026-12-22-24-round-1, RUN-2026-12-22-24-review, RUN-2026-12-22-24-drafts-2, RUN-2026-12-22-24-round-2, RUN-2026-12-22-24-review-2, DEC-057, RUN-2026-12-22-23-review-2, MOD-001, PRD-001, PRD-001-grill, DEC-055, STORY-010, STORY-021, RUN-2026-12-22-23-review]
sources: [models/MOD-001-departure-availability.md, prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, decisions/DEC-055-a-lift-that-waits-for-a-read-ends-uncounted.md, stories/STORY-021-judge-held-busy-times-at-once-when-a-departure-changes.md, stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md, record/track-record.md, factory/runs/RUN-2026-12-22-23/grill-transcript.md, factory/runs/RUN-2026-12-22-23/sam-review.md, factory/runs/RUN-2026-12-22-16/sam-review.md, factory/runs/RUN-2026-12-22-24/sam-review.md, decisions/DEC-057-waypoint-raises-supports-alerts-after-a-leaving.md, factory/runs/RUN-2026-12-22-23/drafts-2.md, factory/runs/RUN-2026-12-22-23/sam-review-2.md, factory/runs/RUN-2026-12-22-24/sam-review-2.md]
updated: 2026-12-22
graded: none
light: green
---

# MOD-001 walked against PRD-001 after grill session 8, audit

What the doer did in RUN-2026-12-22-24: walked MOD-001 again in full against PRD-001 as grill session 8 (RUN-2026-12-22-23) left it, with every rule in step 8 of the skill and every line of `references/corrections.md`. Drafts only: 9 items and 24 edits in `drafts.md`, counted with `grep -c '^Before:'`. Nothing is applied. Read from RUN-2026-12-22-23: `drafts.md`, `grill-transcript.md`, `sam-round-1.md`, `sam-round-2.md` and `sam-review.md`; not its `audit.md`.

## 1. What changed in the sources

- PRD-001 (diff against the last commit): rule 14's D57 line and last tester line, D57's headline, Why and Turned down, Related (DEC-055 waits for its re-grade) and two change log lines. No other rule or D-entry changed; D1 to D58 and the 131 items stand.
- The grill record gains session 8, G67 and G68, and its lens walk settles five cases from sources (line on "Settled from sources in the lens walk"). Session 8 is not yet confirmed by Sam Rivera.
- DEC-055 gains the condition and quotes MOD-001's INV-10 and D57 row: "D57's words end the closure there as an edit's lift, uncounted". MV-4 keeps those words.
- MOD-001 already carries grill-me's S8-4: R17 reads settled, its note, the Links line and a change log line.
- The stories were re-cut in RUN-2026-12-22-22 into STORY-001 to STORY-024 (18 in review, 5 at draft, 1 approved as read on 2026-12-22). Another agent is editing stories now, so these counts may move.

## 2. Every identity, recomputed at every step

Each step was worked again from its event and the identity as written; the walk tables of INV-2 to INV-9 are as RUN-2026-12-22-21 applied them (the model's walks section differs from that state only in R17's row and the lines S8-4 changed), and their rules did not change. INV-4's identity A was recomputed by script over every row: each sums to 6, and B holds at each close.

| Walk | Steps | Result |
|---|---|---|
| INV-2 | 1 to 7 | each end = start + length, or 24:00 on the last date: 13:00, 14:00, 13:00, 04:00 UTC, Sat 02:00, Mon 00:00, 13:00; all hold |
| INV-3 | 1 to 17 | against the identity with rule 3's choice: 1 and 2 no (touching), 3 to 7 yes, 8 no, 9 yes (stored), 10 no (keep open), 11 yes (close), 12 and 13 yes, 14 no, 15 yes (D50), 16 no then yes, 17 yes; all hold |
| INV-4 | 1 to 13, P1 to P10 | A = 6 at every row; B: 0, 1, 2, 2, 2, 2, 2 <= 2 at rows 4 to 10, 2 <= 2 at 12 and 13, 0 and 2 <= 2 at P3 to P6; all hold |
| INV-5 | 1 to 22 | B + H + L: 0, 2, 2, 0, 0, 1, 2, 1, 0, 1, 1, 0, 0, 1 then 0, 1, 1, 1, 1, 0, 1, 0, 1; open exactly where the sum is 0; all hold |
| INV-8 | 1 to 7 | ties per guide and per feed at most 1 at every step; 0 held from untied X at steps 5 and 6; all hold |
| INV-9 | 1 to 9 | 0, 3, 4, 4 (last good read), 2, 0, 0; steps 8 and 9 from step 5: 2; all hold |
| INV-10 | 1 to 24 | first, second: 0,0; 2,0; 2,0; 2,0; 4,0; 4,0; 4,0; 4,0; 5,0; 5,1; 7,1; 8,1; 8,1; 9,2; 10,3; B unchanged; B 1,0 and E 1,0; 5,0 from step 9; 0,0; 11,3; E 2,1; 11,4; 11,3; E 2,1; second <= first at each |
| INV-10, under MV-1 | 20, 22, 23 | 20: D1 clear of T9 at the 15:00 read, so D57 ends it uncounted, 3. 22: D1 back over T9 at the read, T9 still there, so the closure goes on and counts when T9 goes, 4. 23: T9 gone, D1 still clear, uncounted, 3. The condition changes none of them |
| INV-10, under MV-1 | 25 | from step 22: D1 back over T9 at 14:30, T9 deleted 14:45, read 15:00 finds it gone; D1 is not clear of T9, so no edit lifts the close and the closure ends as a read's end, never marked: 11, 3 + 1 = 4; 4 <= 11 |
| INV-10, under MV-1 | 26 | from step 22: clear again at 14:40, T9 gone at 15:00; D1 clear at the read, so an edit's lift, uncounted: 11, 3 |
| INV-10, under MV-1 | 27 | from step 20 with tentative T11 13:30 to 14:00 held: the 14:00 edit moves D1 clear of T9 and over T11; D1 never opens, so no new closure; the 15:00 read lifts nothing; T11 goes later with no mark: 11, 3 + 1 = 4 |

Step 27 rests on the lens walk's reading that a closure belongs to the departure and goes on while any held time keeps it closed. D57's words alone, read time by time, could end it at the 15:00 read. That reading is put to Sam Rivera as question 3 of `sam-round-1.md`, not settled here.

## 3. The cap sweep

No row's figure or cap changes in this walk, but DEC-055, which R15 and R17 rest on, was amended, so every row was read again. DEC-055 stays at medium (0.5), with the same caps (DEC-048, DEC-032, DEC-023). R15 and R17 each sit at medium (0.5) and name DEC-055 and those three. R1 to R14 and R16 rest on no decision that changed. No mover is past its cap.

## 4. The pair recount

INV-10 changed, and rule 14 and D57 changed, so every invariant was read again against rule 14 and D57. Rule 14: INV-2 (a departure's start moved by an edit, INV-2's span) and INV-4 (a departure open to new bookings closes, INV-4's close) share a term and were not listed; the recount in RUN-2026-12-22-21 missed both. D57: INV-7 and INV-8 share no term with it; the rest already list it. 2 pairs added, both hold: 366 listed, 944 left out, none listed twice (counted by script).

## 5. Story citations after the re-cut

Every line of MOD-001 that cites a story was read against the story as it now stands.

| Model line | Cites | Now |
|---|---|---|
| Terms, Things that change together | STORY-003 AC5, AC4 | holds |
| INV-2 row 1, INV-3 walk identity and rows 3, 4 | STORY-002 E1 | holds |
| INV-3 rows 8, 11 | STORY-003, STORY-013 | holds |
| INV-3 note | STORY-010 AC8 and E23 | E23 is gone and AC8 leaves the switch to STORY-021: MV-6 cites STORY-021 AC5 and E10 |
| INV-4 prose, step 7 | STORY-015 AC3 | holds |
| INV-5 step 4 | STORY-010 | holds: AC7 opens at the next read |
| INV-5 steps 10, 11 | STORY-013 | holds |
| INV-5 step 19 and the steps 19 to 21 prose | STORY-010, E22 | E22 is gone: MV-6 cites STORY-021, E7 |
| INV-9 step 3 | STORY-003 AC4 | holds |
| INV-10 walk identity, steps 9 and 18 | STORY-019 E3, E5, E7 | holds |
| R6's recommended | STORY-010 AC8 | holds: AC8 still says the choice holds at the next read |

## 6. New labels and their backing words

Each quote was checked by script against the file it names.

| Where | Source | Backing words |
|---|---|---|
| MV-2, step 25 row and prose | `prds/PRD-001-guide-calendar-sync.md` | "If a later edit has moved the departure back over that time by that read, no edit lifts the close there, and the closure ends as a read's end when the time goes, counted if it was never marked." |
| MV-2, step 26 row and prose | `prds/PRD-001-grill.md` | "a departure moved clear, back and clear again before that read is judged at that read as the last edit left it (rule 2, D50), so D57 ends the closure uncounted" |
| MV-2, step 27 row and prose | `prds/PRD-001-grill.md` | "a departure moved clear of one held busy time but onto another stays closed by that one (rule 2 lifts only the close of a time it no longer overlaps), so no read opens it and the closure goes on, to end as rule 14 reads" |
| MV-2, prose, a time shown free | `prds/PRD-001-grill.md` | "a time shown free, not gone, with the departure back over it ends the closure as G67's does" |
| MV-3, Closure term and counts line | `prds/PRD-001-guide-calendar-sync.md` | "while the departure is still clear of that time, the closure ends at that read as an edit's lift" |
| MV-4, the D57 row, before session 8 | `prds/PRD-001-grill.md` | "does the closure end as an edit's lift, uncounted, as D57's words read" |
| MV-4, the D57 row, the tester line | `prds/PRD-001-guide-calendar-sync.md` | "and a tester who then moves it back over that time before a read works, and deletes the time, finds the second count up by one at the first read that works" |
| MV-5, INV-2 and rule 14 | `prds/PRD-001-guide-calendar-sync.md` | "a tester who moves a departure's start so that the tentative time that closed it no longer overlaps it" |
| MV-5, INV-4 and rule 14 | `prds/PRD-001-guide-calendar-sync.md` | "one each time a departure open to new bookings closes because a busy time now overlaps it" |
| MV-6, INV-3 note, the switch | `stories/STORY-021-judge-held-busy-times-at-once-when-a-departure-changes.md` | "it closes at once, as an edit does" |
| MV-6, INV-5 step 19 and its prose | `stories/STORY-021-judge-held-busy-times-at-once-when-a-departure-changes.md` | "The office moves the start to 11:30, so it runs to 15:30 / Open again at once, before the next read." |
| MV-7, trade-off | `prds/PRD-001-grill.md` | "are left to prd-to-stories, with a new example for G67's case" |

The share stays 0.72 on a copy: 319 cited, 116 inferred and 7 assumed by `cc.mjs`; Sam Rivera's count leaves out two assumed labels in fenced blocks, 5, as the change log line gives. 319 of 440 is 0.725, and 319 of 442 is 0.722; both are 0.72.

## 7. Checks run

- Every before in `drafts.md` matched exactly once in the real files on 2026-12-22, asserted by script; 24 `Before:` blocks counted with `grep -c`.
- On a copy with every item applied: `node scripts/check-workspace.mjs examples/waypoint --stale --hedges --movers --unlabelled` on MOD-001 raises two problems, the same two the real tree raises now: PRD-001 is approved and cites DEC-055, which is not graded pass, and DEC-055 must pass its grade. Neither comes from these drafts; both clear when DEC-055's re-grade passes. `--stale` lists one line, MV-8's change log line, which waits on a yes; `--hedges` and `--movers` list nothing; `--unlabelled` lists 56 lines, as before.
- The copy still holds the lines DEC-053, DEC-055 (both quotes) and DEC-056 quote, word for word (4 of 4).
- No break raised, and no figure of a recommendation row moved.

## 8. Slips, for `references/corrections.md`

- The pair recount in RUN-2026-12-22-21 missed INV-2 and INV-4 against rule 14, though both share a term with it. Check: in a recount, read each invariant against each rule's whole text, tester lines included.
- After a story re-cut, two model lines still cited STORY-010 examples that had moved to STORY-021. Check: when stories are re-cut, read every model line that cites a story against the story as it now stands.

## 9. Second round: Sam Rivera's answers applied, and D59 drafted

Sam Rivera answered in `sam-review.md`: questions 1 and 3 yes, question 2 a change; MV-1, MV-3 to MV-6 and MV-9 yes; MV-2, MV-7 and MV-8 changes, with full text. Read from RUN-2026-12-22-23 for this round: `drafts-2.md`, `sam-round-2.md` and `sam-review-2.md`; not its `audit.md`.

- **Answers recorded.** Each answer is in its cell of `sam-round-1.md`, word for word, and the whole of `sam-review.md` is quoted below the questions.
- **Changes in Sam Rivera's words.** Each of the three changes was matched once in its drafted after before it was made: MV-2's step 26, MV-7's trade-off clause and MV-8's change log line. Each reads once in MOD-001 after the apply.
- **Applied.** All 9 items, 24 edits: 23 to MOD-001 and 1 to the track record. Every before matched once in the real files first, asserted by script; the edits were run on a fresh copy before the real files. The track record was read again just before: R17's row was still as RUN-2026-12-22-21 left it, and rows for DEC-055 as amended and DEC-057 now follow it. MV-9 adds to R17's note only; no row is added or moved.
- **D59 walked.** D59 says who raises support's alerts while rule 11 holds a departure closed with no guide named. An alert opens and closes nothing, so it touches no invariant, as Sam Rivera read it. It shares terms with INV-4 and INV-5, as D43 and D46 do, and both pairs hold; it shares none with the other eight invariants. The Events table gains a row for the alert, since D59 makes it Waypoint's. G70 sets D48's words; the model cites D48 for the message, never its words, so nothing changes for it.
- **Drafted, not applied.** `drafts-2.md`: 7 items, MV-10 to MV-16, and 11 edits, counted with `grep -c '^Before:'`, every before matched once in the real MOD-001 after the apply. `sam-round-2.md` puts them to Sam Rivera with two questions: DEC-057 linked before its grade, and the Events row.
- **Pairs.** 132 items, 1320 pairs; 368 listed and 952 left out after the draft, with no item listed twice for one invariant, counted by script.

Checks on the real tree, after the apply:

- `node scripts/check-workspace.mjs examples/waypoint --stale --hedges --movers --unlabelled` on MOD-001 raises four problems, none from this run: PRD-001 is approved and cites DEC-055 and DEC-057, neither graded pass yet, and each decision must pass its grade. They clear when those grades pass.
- `--stale` lists one line, the Baseline, which names D1 to D58 while PRD-001 runs to D59; MV-10 drafts the fix. MV-8's change log line is no longer listed. `--hedges` and `--movers` list nothing. `--unlabelled` lists 56 lines.
- The share is 0.72: 319 cited, 116 inferred and 5 assumed, as MV-8's line says.
- The four lines DEC-053, DEC-055 and DEC-056 quote from MOD-001 are kept word for word (4 of 4).

Checks on a copy with `drafts-2.md` applied:

- The same four problems, and no other.
- `--stale` lists one line, MV-16's change log line, which waits on a yes; `--hedges` and `--movers` list nothing; `--unlabelled` lists 55 lines, as the Walks line gains a label.
- The share stays 0.72: 322 cited, 120 inferred and 5 assumed.
- The four decision-quoted lines are still kept (4 of 4).

## 10. Third pass: the second round's answers applied, and MV-17 drafted

Sam Rivera answered in `sam-review-2.md`: question 1 no, DEC-057 waits for its grade before it joins links; question 2 yes, the Events row stays; MV-10, MV-11, MV-13, MV-14 and MV-15 yes; MV-12 edit 1 no; MV-12 edit 2 and MV-16 changes, with full text.

- **Answers recorded.** Each answer is in its cell of `sam-round-2.md`, word for word, and the whole of `sam-review-2.md` is quoted below the questions.
- **Changes in Sam Rivera's words.** Each of the three changed texts was matched once in its drafted after before it was made: the Links line in MV-12 edit 2, and MV-16's two. Each reads once in MOD-001 after the apply.
- **Applied.** 10 of the 11 drafted edits, all to MOD-001, every before matched once first, asserted by script, run on a fresh copy before the real file. MV-12 edit 1 is not applied: `links` stay as they are, without DEC-057.
- **MV-17 drafted, not applied.** The header's "applied on Sam Rivera's yes and not yet confirmed" becomes session 8 among the sessions each confirmed by Sam Rivera, with a change log line; 2 edits, so `drafts-2.md` now holds 8 items and 13 edits, counted with `grep -c '^Before:'`. Each before matched once in the real file after the apply. The Baseline says only "as grill sessions 5 to 8 left it", which stays true, so it is not drafted. MV-17 is for after S8-8's confirmation is applied to the grill record; until then its before is the true line.

Checks on the real tree, after the apply:

- `node scripts/check-workspace.mjs examples/waypoint --stale --hedges --movers --unlabelled` on MOD-001 raises the same four grade problems, for DEC-055 and DEC-057, and no other.
- `--stale`, `--hedges` and `--movers` list nothing on MOD-001. `--unlabelled` lists 55 lines.
- The share is 0.72: 322 cited, 120 inferred and 5 assumed, as the change log says. Pairs: 368 listed, 952 left out, no item listed twice for one invariant.
- The four lines DEC-053, DEC-055 and DEC-056 quote from MOD-001 are kept word for word (4 of 4).

On a copy with MV-17 applied: the same four problems; `--stale` lists one line, MV-17's change log line, which waits on a yes; the share is unchanged.

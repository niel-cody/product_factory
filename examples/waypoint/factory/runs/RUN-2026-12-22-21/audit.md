---
id: RUN-2026-12-22-21-audit
type: run
title: MOD-001 rework after the fail grade of RUN-2026-12-22-19, audit
status: draft
station: model
owner: Sam Rivera
links: [RUN-2026-12-22-21-drafts, RUN-2026-12-22-21-round-3, RUN-2026-12-22-19-grade, MOD-001, DEC-004, DEC-005, DEC-014, DEC-017, DEC-018, DEC-020, DEC-023, DEC-024, DEC-025, DEC-029, DEC-032, DEC-048, DEC-049, DEC-055]
sources: [factory/runs/RUN-2026-12-22-19/grader.md, models/MOD-001-departure-availability.md, prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, record/track-record.md, decisions/DEC-020-prd-001-story-rulings.md, decisions/DEC-024-held-seat-refused-at-close.md, decisions/DEC-025-checkout-completes-at-a-leaving.md, decisions/DEC-048-broken-feed-close-stays-after-an-edit.md, decisions/DEC-049-two-guides-one-closure-each-count.md, decisions/DEC-055-a-lift-that-waits-for-a-read-ends-uncounted.md]
updated: 2026-12-22
graded: none
light: green
---

# MOD-001 rework after the fail grade of RUN-2026-12-22-19, audit

What the doer did in RUN-2026-12-22-21, after the grade in `factory/runs/RUN-2026-12-22-19/grader.md` failed MOD-001. Drafts only: `drafts.md` holds 13 items and 48 edits, counted with `grep -c '^Before:' drafts.md`; `sam-round-3.md` holds what Sam Rivera is asked. Nothing is applied to MOD-001, the track record or the skill.

## 1. The findings and where each is fixed

| Finding | Class | Fixed in |
|---|---|---|
| INV-3's identity leaves out the office's choice in rule 3; false at walk rows 10 and 16; the note said rows 1 to 17 held | major | MR-1 (rule, identity, source), MR-2 (walk identity, row 11's state, the note), MR-4 (rule 3 row) |
| R1 sits at medium (0.6) above DEC-020 (0.5); the cap class not carried to R3, R10 and R11 | major | MR-3, and the sweep in section 3, which also reaches R2, R4, R5, R8, R9 and R12 |
| Line 20 says DEC-048 to DEC-056 are at draft until their grade | minor | MR-5 |
| The pair line and the contradiction intro say the 1045 left-out pairs share no term | minor | MR-10: 99 pairs added, 364 listed, 946 left out |
| INV-9 steps 8 and 9 and INV-10 step 18 carry no marker of the step they start from | minor | MR-6 |

MR-7 to MR-9 and MR-12 raise R17, found in section 2. MR-11 is the walks line, the change log line and the evidence share. MR-13 is the sentence for `skills/domain-model/SKILL.md` step 8.

## 2. Every identity, recomputed at every step

Each step was worked from its event and the identity as written, not from the walk's own Holds cell or the note under the walk. A step marked "(from step n)" starts from step n's state. Where the identity and the walk differ, the step fails.

### INV-2, end = start + length, or 24:00 local on the last date

| Step | Worked | Walk | Holds |
|---|---|---|---|
| 1 | 09:00 + 4 h = 13:00 | 13:00 | yes |
| 2 | 10:00 + 4 h = 14:00 | 14:00 | yes |
| 3 | 10:00 + 3 h = 13:00 | 13:00 | yes |
| 4 | 01:00 CET = 00:00 UTC; + 4 h = 04:00 UTC = 06:00 CEST; 05:00 to 05:30 CEST = 03:00 to 03:30 UTC lies inside | 04:00 UTC | yes |
| 5 | 22:00 + 4 h = Sat 02:00; an all-day Sat 20 Mar time from 00:00 overlaps 00:00 to 02:00 | Sat 02:00 | yes |
| 6 | last date Sun 14 Mar, so 24:00 Sun = Mon 15 Mar 00:00; a time from Mon 00:00 only touches | Mon 00:00 | yes |
| 7 | 09:00 + 4 h = 13:00, same zone | 13:00 | yes |

### INV-3, closes = overlap, and the choice in force is not keep open (as MR-1 drafts it)

Departure 09:00 to 13:00 Paris (08:00 to 12:00 UTC). The column "old" is the identity as it stands, with no choice.

| Row | Overlap worked | Choice in force | New identity | Old identity | Walk | Holds |
|---|---|---|---|---|---|---|
| 1 | 07:00 < 13:00 yes; 09:00 > 09:00 no | none (solo) | no | no | no | yes |
| 2 | 13:00 < 13:00 no | none | no | no | no | yes |
| 3 | 09:00 < 13:00, 09:30 > 09:00 | none | yes | yes | yes | yes |
| 4 | 12:30 < 13:00, 13:30 > 09:00, zone-less in Paris time | none | yes | yes | yes | yes |
| 5 | 00:00 < 13:00, 24:00 > 09:00 | none | yes | yes | yes | yes |
| 6 | 07:00 to 09:00 touches; 11:00 to 12:00 overlaps | none | yes | yes | yes | yes |
| 7 | 10:00 to 11:00 overlaps, read at 09:00 | none | yes | yes | yes | yes |
| 8 | 08:00 to 09:00: 09:00 > 09:00 no | none | no | no | no, at the next read | yes |
| 9 | stored 10:00 to 11:00 overlaps; read fails | none | yes | yes | stays closed | yes |
| 10 | 10:00 to 11:00 overlaps | keep open | no | **yes** | no | yes under MR-1; **failed** before |
| 11 | C 10:00 to 11:00 overlaps | close, as MR-2 states it; with no state it follows row 10's keep open, and reads no | yes | yes | yes | yes once the row states its choice |
| 12 | 10:00 to 14:00 against 13:30 to 14:00: 13:30 < 14:00, 14:00 > 10:00 | none | yes, at the edit | yes | yes | yes |
| 13 | as row 12 | none | yes | yes | yes | yes |
| 14 | 09:00 to 13:00 against 13:30: 13:30 < 13:00 no | none | no | no | no | yes |
| 15 | no overlap; D50 clause: closed since 15:00, edit at 16:00, no read since 15:30 | none | yes | yes | yes | yes |
| 16 | 10:00 to 11:00 overlaps | keep open before 15:00, close from 15:00 at once | no, then yes | **yes, then yes** | open, then closed | yes under MR-1; **failed** before the switch |
| 17 | as row 16, feed broken since 14:00; held time overlaps | close from 15:00 at once | yes | yes | yes | yes |

The note under the walk said rows 1 to 17 held. Rows 10 and 16 failed the identity as written, and row 11 held only by a state it did not state. INV-5 step 5 already reads B = 0 for a busy time landing after keep open was set, so INV-3 and INV-5 disagreed until MR-1.

### INV-4, identity A: sold + held + left = 6; identity B: sold while a close holds <= checkouts started at it

| Step | A worked | Close | B worked | Holds |
|---|---|---|---|---|
| 1 | 2 + 1 + 3 = 6 | no | - | yes |
| 2 | 3 + 1 + 2 = 6 | no | - | yes |
| 3 | 3 + 1 + 2 = 6 | no | - | yes |
| 4 | 3 + 1 + 2 = 6 | read | 0 <= 2 | yes |
| 5 | 4 + 1 + 1 = 6 | read | 1 <= 2 | yes |
| 6 | 5 + 1 + 0 = 6 | read | 2 <= 2 | yes |
| 7 | 5 + 1 + 0 = 6 | read | 2 <= 2; Z refused | yes |
| 8 | 5 + 1 + 0 = 6 | read | 2 <= 2; H refused | yes |
| 9 | 5 + 0 + 1 = 6 | read | 2 <= 2 | yes |
| 10 | 4 + 0 + 2 = 6 | read | 2 <= 2 | yes |
| 11 (from 8) | 6 + 0 + 0 = 6 | none | - | yes |
| 12 | 6 + 0 + 0 = 6 | edit | 2 <= 2 | yes |
| 13 | 6 + 0 + 0 = 6 | switch | 2 <= 2 | yes |
| P1 | 3 + 1 + 2 = 6 | no | - | yes |
| P2 | 3 + 1 + 2 = 6 | no | - | yes |
| P3 | 3 + 1 + 2 = 6 | leaving | 0 <= 2 | yes |
| P4 | 5 + 1 + 0 = 6 | leaving | 2 <= 2 | yes |
| P5 | 5 + 0 + 1 = 6 | leaving | 2 <= 2 | yes |
| P6 | 4 + 0 + 2 = 6 | leaving | 2 <= 2 | yes |
| P7 | 4 + 0 + 2 = 6 | none | - | yes |
| P8 | 2 + 0 + 4 = 6 | none | - | yes |
| P9 (from P4) | 5 + 1 + 0 = 6 | none | - | yes |
| P10 | 6 + 0 + 0 = 6 | none | - | yes |

### INV-5, open if and only if B + H + L = 0

| Step | B + H + L worked | Open by identity | Walk | Holds |
|---|---|---|---|---|
| 1 | 0 | yes | yes | yes |
| 2 | 2 | no | no | yes |
| 3 | 2; keep open set while closed applies from the next busy time | no | no | yes |
| 4 | 0 | yes | yes | yes |
| 5 | 0: keep open in force for the new time | yes | yes | yes |
| 6 (from 4) | 1: read fails | no | no | yes |
| 7 | 1 + 1 | no | no | yes |
| 8 | 0 + 1 | no | no | yes |
| 9 | 0 | yes | yes | yes |
| 10 | 0 + 0 + 1 | no | no | yes |
| 11 | 1 + 0 + 0 | no | no | yes |
| 12 | 0: touching | yes | yes | yes |
| 13 | 0 | yes | yes | yes |
| 14 (from 11) | 1 until the refresh, then 0 | no, then yes | no, then yes | yes |
| 15 (from 10) | 0 + 0 + 1: naming refused | no | no | yes |
| 16 (from 10) | 0 + 0 + 1 | no | no | yes |
| 17 (from 16) | 0 + 0 + 1: B already named | no | no | yes |
| 18 (from 10) | 0 + 0 + 1 | no | no | yes |
| 19 | 0: edit clears the time at once | yes | yes | yes |
| 20 | 1: D50 keeps the close | no | no | yes |
| 21 (from 20) | 0: the first read that works | yes | yes | yes |
| 22 (from 5) | 1: switch at once | no | no | yes |

### INV-8, tied per guide <= 1, guides per feed <= 1, held from an untied feed = 0

| Step | Worked | Holds |
|---|---|---|
| 1 | A 1, B 0, C 0; X to A; Y untied, held 0 | yes |
| 2 | Y to A refused; unchanged | yes |
| 3 | X to B: A 0, B 1 | yes |
| 4 | Y to B refused, to C: B 1, C 1 | yes |
| 5 | B leaves, X untied, held from X 0; C 1 | yes |
| 6 | the late read's times are not held from untied X: 0, by rule 12's words, as the walk assumes | yes |
| 7 | X to A: A 1, C 1 | yes |

### INV-9, held = busy times in the last good read while connected, read allowed and tied; otherwise 0

| Step | Worked | Walk | Holds |
|---|---|---|---|
| 1 | before the list: 0 | 0 | yes |
| 2 | 3 in the read: 3 | 3 | yes |
| 3 | 3 - 1 + 2 = 4 | 4 | yes |
| 4 | reads fail: last good read 4, though the feed holds 2 | 4 | yes |
| 5 | 2 | 2 | yes |
| 6 | removed: 0 | 0 | yes |
| 7 | left: 0 | 0 | yes |
| 8 | from step 7, held 0 and the past time not held; from step 5, 2 held, the past one among them | kept | yes from step 5 only, so MR-6 marks it |
| 9 | from step 7, 0; from step 5, 2, one marked tentative | 2 | yes from step 5 only, so MR-6 marks it |

### INV-10, 0 <= second <= first, each moved only by rule 14's routes

Pilot guide A, solo; D1 09:00 to 13:00 and D2 10:30 to 12:00 on Sat 15 May 2027.

| Step | First worked | Second worked | Holds |
|---|---|---|---|
| 1 | 0 | 0 | yes |
| 2 | 0 + 2: one closure each for D1 and D2, marked by B1 | 0 | yes |
| 3 | 2 | 0 | yes |
| 4 | 2 | 0: marked | yes |
| 5 | 2 + 2 = 4: T2 closes D1 and D2, no mark | 0 | yes |
| 6 | 4: moved, still over both | 0 | yes |
| 7 | 4: marked | 0 | yes |
| 8 | 4 | 0: marked at step 7 | yes |
| 9 | 4 + 1 = 5: T3 09:00 to 10:00 closes D1 only; read fails | 0 | yes |
| 10 | 5 | 0 + 1 = 1: D1 unmarked | yes |
| 11 | 5 + 2 = 7 | 1: removal uncounted | yes |
| 12 | 7 + 1 = 8: edit to 08:30 closes D1 | 1 | yes |
| 13 | 8 | 1: edit's lift | yes |
| 14 | 8 + 1 = 9 | 1 + 1 = 2 when T5 goes | yes |
| 15 | 9 + 1 = 10: D1 only, D2 closed by hand | 2 + 1 = 3 | yes |
| 16 | B unchanged | B unchanged | yes |
| 17 | B 1, E 1 | B 0, E 0: E's firm time marks it | yes |
| 18 (from 9) | 5, T3's closure on D1 still going, no mark | 0 | yes from step 9 only, so MR-6 marks it; read from step 17, A has no closure going after step 15 |
| 19 | 0 | 0 | yes |
| 20 (from 15) | 10 + 1 = 11 | 3: edit's lift (D57) | yes |
| 21 (from 17) | E 1 + 1 = 2 | E 0 + 1 = 1 | yes |
| 22 (from 20, before 15:00) | 11 | 3 + 1 = 4 when T9 goes | yes |
| 23 (from 20, before 15:00) | 11 | 3 | yes |
| 24 | E 2 | E 1 | yes |
| 25 (from 22, after the 14:30 edit back) | 11 | 3 by D57's words, 4 as at step 22 | the identity holds either way; which count is right is R17 |

R17 is raised, not closed: D57 and rule 14's last tester line read one way and step 22 the other, and the identity's last clause ("the first read to work since an edit left its departure clear") fits both. The lens walk of grill session 7 settles a time moved back over the departure by D57's read, not a departure moved back with the time then gone.

## 3. The cap sweep, every row

Rule applied: a row's recommendation is no higher than the decision that settled it, any decision that decision names as its own cap, and the root decision of any D-entry the row's cells rest on; the mover raises it no higher than those allow. Figures from each decision's Status line.

| Row | Figure | Settled by, and its own caps | Rests on, from the row's cells | Before | Drafted |
|---|---|---|---|---|---|
| R1 | 0.6 to 0.5 | D29, not a root decision | DEC-020 call 2 (0.5) | no decision named; no raise | MR-3: no higher than DEC-020; mover raises no higher than DEC-020 allows |
| R2 | 0.4 | DEC-030 (0.4): Q12, DEC-024, DEC-035 (0.4) | D6 (DEC-007, 0.6, above) | DEC-030 only | MR-3: adds DEC-024 and DEC-035 |
| R3 | 0.4 | DEC-024 (0.4): DEC-014 (0.4) | D3 (DEC-004, 0.5), D16 (DEC-018, 0.4) | DEC-018, DEC-024 | MR-3: adds DEC-014, and DEC-004 above |
| R4 | 0.4 | DEC-025 (0.4): DEC-014 (0.4) | D6 (DEC-007, 0.6, above) | DEC-025, DEC-007 above | MR-3: adds DEC-014 |
| R5 | 0.5 | DEC-032 (0.5): DEC-029, DEC-008, Q2 (0.5) | D26 (DEC-029), D31 | DEC-032, DEC-008 | MR-3: adds DEC-029 |
| R6 | 0.4 | DEC-028 (0.4): DEC-003 (0.4) | rule 3 | DEC-003, DEC-028 | no change |
| R7 | 0.5 | DEC-027 (0.5): DEC-012, DEC-019, Q2 (0.5) | D11, D17 | DEC-027, DEC-012, DEC-019 | no change |
| R8 | 0.5 | DEC-023 (0.5): DEC-012, DEC-019 (0.5) | rule 2, D20; the decision cell's outfitter clause is rule 3's choice (DEC-003, 0.4) | DEC-023 | MR-3: adds DEC-012 and DEC-019; whether the clause caps it at DEC-003 is question 5 of `sam-round-3.md`, not drafted |
| R9 | 0.5 | DEC-029, DEC-031, DEC-032 (0.5); DEC-031: DEC-029, DEC-020 (0.5) | D7 (DEC-008, 0.5) | DEC-029, DEC-031, DEC-032, DEC-008 | MR-3: adds DEC-020 |
| R10 | 0.5 | DEC-048 (0.5): DEC-023 (0.5); DEC-004 and DEC-018 give the lean only | D3, D16 | DEC-048 | MR-3: adds DEC-023, and says, as DEC-048 does, that DEC-004 and DEC-018 give the lean only |
| R11 | 0.4 | DEC-049 (0.4): DEC-017, DEC-005 (0.4); DEC-029, DEC-032 above | D26 (DEC-029) | DEC-049 | MR-3: adds DEC-017 and DEC-005, and DEC-029 and DEC-032 above |
| R12 | 0.4 | DEC-050 (0.4): DEC-041, DEC-014, DEC-017 (0.4) | D41 | DEC-050, DEC-041 | MR-3: adds DEC-014 and DEC-017 |
| R13 | 0.4 | DEC-053 (0.4): Q13, DEC-024 (0.4) | D21 | DEC-053, DEC-024 | no change |
| R14 | 0.4 | DEC-051 (0.4): DEC-003 (0.4), DEC-023 (0.5) | D20's reason | DEC-051, DEC-003, DEC-023 | no change |
| R15 | 0.5 | DEC-055 (0.5): DEC-048, DEC-032, DEC-023 (0.5) | D33, D50 | all four | no change |
| R16 | 0.4 | DEC-056 (0.4): DEC-051 (0.4); DEC-029 above | D26 | all three | no change |
| R17 | 0.5 | open | D57 (DEC-055), D50 (DEC-048), D33 (DEC-032, DEC-023) | new | MR-9: no higher than DEC-055, DEC-048, DEC-032 or DEC-023 |

No row has a mover past its cap after MR-3: each mover names every cap in its row, or says "those". R3 keeps DEC-018 as a cap, as before, while R10 says DEC-018 gives the lean only, as DEC-048 does; each follows the decision that settled it.

## 4. The pair recount

Method: for each invariant, the terms in the Terms table that its statement and identity use, in the same sense; then each of the 131 items read for those terms. A pair is listed only when both use one term in one sense. A keyword script listed candidates; each was then read. Before: 265 listed. Added: 99. After: 364 listed, 946 left out, with no pair listed twice (counted by a script over the contradiction rows).

| Invariant | Added | Items |
|---|---|---|
| INV-1 | 9 | rule 2, rule 5, call 28, D23, D27, D30, D32, D33, D44 |
| INV-2 | 2 | D23, D57 |
| INV-3 | 10 | rule 1, D24, rule 10, D2, rule 14, D28, D30, D33, D57, D10 |
| INV-4 | 13 | W5, W8, D48, D28, D57, D58, D37, D47, C1, call 10, call 21, call 24, call 26 |
| INV-5 | 19 | rule 4, rule 14, D34, D54, D29, D33, W1, W2, W6, C8, call 27, D36, D38, D42, D43, D44, D56, call 20, call 35 |
| INV-6 | 10 | D30, call 22, rule 1, D7, D27, D31, D32, call 28, D54, D58 |
| INV-7 | 10 | rule 2, rule 4, rule 14, W3, D25, D28, D53, D54, D58, call 6 |
| INV-8 | 7 | rule 6, rule 14, W11, D33, call 5, call 21, call 35 |
| INV-9 | 18 | rule 2, D57, call 34, rule 3, rule 5, W6, W7, D4, D33, C8, call 5, call 8, call 18, call 21, call 23, call 30, call 31, call 35 |
| INV-10 | 1 | D54 |

Every added pair holds; its verdict and reason are in MR-10. Hits read and left out, each for using a word in another sense:

- "account" inside "count" in rule 14 and D26 to D33 against INV-7 and INV-8: no shared term.
- The told mark of D44 and D56 against INV-10's closure mark: another mark. INV-1 is paired with D44, as it already was with D56, because INV-1 is about what is stored, and the told mark is stored.
- DEC-020 calls 18 and 33 against INV-10: their closure is a leaving's close lifting, not rule 14's closure.
- Double-booking in C2, C3, C6, C9 and call 5 against INV-4: support's record, not a seat, a held seat or a checkout.
- The office's list after a leaving (D38, D43, D44) against INV-7's list of undecided departures: another list.
- An activity edit (rule 15, D41) against the edits INV-2 and INV-3 judge again: not a date, start time, length or meeting point.

## 5. New labels and their backing words

Each new line labelled evidence, with the words in its source that back it. Each quote was checked by a script against the file it names.

| Where | Source | Backing words |
|---|---|---|
| MR-4, rule 3 row | `prds/PRD-001-guide-calendar-sync.md` | "A busy time closes a departure only as the office has chosen for that departure." |
| MR-4, rule 3 row | `prds/PRD-001-guide-calendar-sync.md` | "a choice set then is kept, the office is told so, and it applies from the next busy time" |
| MR-7, step 25 prose | `prds/PRD-001-guide-calendar-sync.md` | "the first read that works finds that time still in the feed and clear of the departure, or gone from the feed or shown free" |
| MR-7, step 25 prose | `prds/PRD-001-grill.md` | "a time that moves back over the departure by D57's read keeps it closed, and the closure goes on (D30)" |
| MR-8, INV-10 and D57 | `prds/PRD-001-guide-calendar-sync.md` | "the closure ends at that read as an edit's lift: uncounted, and its mark goes" |
| MR-9, R17 recommended | `prds/PRD-001-guide-calendar-sync.md` | "nor one that ends when an edit to its departure lifts its close (rule 2)" |
| MR-9, R17 recommended | `prds/PRD-001-guide-calendar-sync.md` | "the second count goes up by one unless a busy time not marked tentative, or one that firmed up, held that closure at any point" |
| MR-10, INV-1 and rule 2, rule 5, call 28 | `prds/PRD-001-guide-calendar-sync.md` | "A time marked tentative counts as busy for this rule until it leaves the feed or a read shows it free." |
| MR-10, INV-1 and D23 | `prds/PRD-001-guide-calendar-sync.md` | "Each start and end is kept in the form the feed gives it" |
| MR-10, INV-1 and D27 to D33 | `prds/PRD-001-guide-calendar-sync.md` | "A closure that ends when an edit to its departure lifts its close is not counted as never firmed up" |
| MR-10, INV-1 and D44 | `prds/PRD-001-guide-calendar-sync.md` | "When rule 11 closes a departure with bookings, the office tells each booked traveller that the guide has left" |
| MR-10, INV-2 and D23, D57 | `prds/PRD-001-guide-calendar-sync.md` | "When an edit moves a departure clear of a busy time held from a feed that cannot be read (D50)" |
| MR-10, INV-3 and rule 1, D24 | `prds/PRD-001-guide-calendar-sync.md` | "a moment, a clock time with no time zone, or a date for an all-day time" |
| MR-10, INV-3 and rule 10, D2 | `prds/PRD-001-guide-calendar-sync.md` | "no feed is read until the office has seen the list of departures it has not chosen for" |
| MR-10, INV-3 and rule 14, D28, D30, D33, D57 | `prds/PRD-001-guide-calendar-sync.md` | "A clash is rule 4's meaning, a booking or a held seat on a departure a busy time overlaps" |
| MR-10, INV-3 and D10 | `prds/PRD-001-guide-calendar-sync.md` | "When an outfitter's company feed cannot be read, the office and the guide it is tied to are told" |
| MR-10, INV-4 and W5, W8, D48 | `prds/PRD-001-guide-calendar-sync.md` | "Travellers see the seat as unavailable" |
| MR-10, INV-4 and W5, W8, D48 | `prds/PRD-001-guide-calendar-sync.md` | "the office is sent a message at once, with the departures it closed and the bookings on them" |
| MR-10, INV-4 and D28, D57, D58 | `prds/PRD-001-guide-calendar-sync.md` | "Waypoint's booking records also count every checkout that completed after its departure closed on a read, an edit or the office's switch to close" |
| MR-10, INV-4 and D37, D47 | `prds/PRD-001-guide-calendar-sync.md` | "the hold and booking lines of Waypoint's terms in each region" |
| MR-10, INV-4 and C1 | `decisions/DEC-002-guide-calendar-sync-verdict.md` | "Read busy and free times only, never seat counts" |
| MR-10, INV-4 and calls 10, 21, 24, 26 | `decisions/DEC-020-prd-001-story-rulings.md` | "Does guide B, named on the departure, see guide A's busy time in a clash?" |
| MR-10, INV-5 and rule 4, rule 14, D34, D54 | `prds/PRD-001-guide-calendar-sync.md` | "the departure closes to new bookings where rules 2 and 3 close it" |
| MR-10, INV-5 and D29, D33 | `prds/PRD-001-guide-calendar-sync.md` | "each lifted only by its own route" |
| MR-10, INV-5 and W1, W2, W6 | `prds/PRD-001-guide-calendar-sync.md` | "Connect or remove the outfitter's company feed" |
| MR-10, INV-5 and call 27 | `decisions/DEC-020-prd-001-story-rulings.md` | "No PRD line lets the office untie a company feed: may it?" |
| MR-10, INV-5 and D36 to D56 | `prds/PRD-001-guide-calendar-sync.md` | "the office tells each booked traveller that the guide has left" |
| MR-10, INV-5 and calls 20, 35 | `decisions/DEC-020-prd-001-story-rulings.md` | "which words does a named guide see on trying to reopen it?" |
| MR-10, INV-6 and D30, call 22 | `prds/PRD-001-guide-calendar-sync.md` | "A busy time that moves but still overlaps a departure it closed starts no new closure" |
| MR-10, INV-6 and D30, call 22 | `decisions/DEC-020-prd-001-story-rulings.md` | "When a broken company feed is untied, do the departures it closed reopen?" |
| MR-10, INV-6 and rule 1, D7, D27, D31, D32, call 28 | `prds/PRD-001-guide-calendar-sync.md` | "each closure keeps one mark, with no time, while it lasts" |
| MR-10, INV-6 and D54, D58 | `prds/PRD-001-guide-calendar-sync.md` | "a switch's close joins D28's count and Q12" |
| MR-10, INV-7 and its ten items | `prds/PRD-001-guide-calendar-sync.md` | "Choose whether a busy time closes an outfitter departure" |
| MR-10, INV-8 and its seven items | `prds/PRD-001-guide-calendar-sync.md` | "See a feed's link once it is saved" |
| MR-10, INV-9 and rule 2, D57, call 34 | `prds/PRD-001-guide-calendar-sync.md` | "or gone from the feed or shown free, the closure ends at that read as an edit's lift" |
| MR-10, INV-9 and rule 3 to C8 | `prds/PRD-001-guide-calendar-sync.md` | "Tie a company feed to a guide" |
| MR-10, INV-9 and rule 3 to C8 | `decisions/DEC-002-guide-calendar-sync-verdict.md` | "Get an engineering estimate of building and running the read: refresh interval" |
| MR-10, INV-9 and its eight calls | `decisions/DEC-020-prd-001-story-rulings.md` | "Does a company feed tied to a guide count as "one is connected" for the phone ask?" |
| MR-10, INV-10 and D54 | `prds/PRD-001-guide-calendar-sync.md` | "an edit's close joins D28's count and Q12" |

The evidence share moves from 0.77 to 0.72 on a copy: 313 cited, 116 inferred, 7 assumed by count (`cc.mjs`). Sam Rivera's count leaves out two assumed labels in fenced blocks, as before, which gives 313 of 434, also 0.72.

## 6. Checks run

- Every before in `drafts.md` matched exactly once in the real files on 2026-12-22, asserted by script; 48 `Before:` blocks counted with `grep -c`.
- Applied to a copy of `examples/waypoint` and the skill: `node scripts/check-workspace.mjs examples/waypoint --stale --hedges --movers --unlabelled` on MOD-001 passes. `--stale` lists one line, MR-11's change log line, as it waits on Sam Rivera's yes; `--hedges` and `--movers` list nothing; `--unlabelled` lists 56 lines, as before.
- The copy's MOD-001 still holds, word for word, the lines DEC-053, DEC-055 and DEC-056 quote (3 of 3 found).
- `skills/domain-model/SKILL.md` stays at 90 lines.
- `node scripts/check-workspace.mjs examples/waypoint` on the real workspace with this run's three files passes.

## 7. Slips, for `references/corrections.md`

- A note under a walk said every row held when two failed the identity as written; the identity predated rule 3's choice in the walk. Check: recompute each step against the identity as written, then write the note.
- A walk row that followed a different row from the one above carried no marker, and one row held only by a state it never stated. Check: each row that does not follow the row above names its start, and each row states the state its result needs.
- Caps named the settling decision but not the caps that decision names as its own. Check: a row's cap names its settler, the settler's own caps, and the root of every D-entry its cells rest on.
- The pair count was carried from run to run while invariants gained terms. Check: recount the left-out pairs whenever an invariant's statement or identity changes.
- A header clause said decisions were at draft after their grade passed. Check: read the header against each decision's Status line at every rework.

## 8. Sam Rivera's answers, applied

Sam Rivera answered in `sam-review.md` on 2026-12-22: 9 yes, changes to MR-1, MR-11 and MR-12, MR-13 left to the factory with no objection, questions 1 to 5 all A, and R17 answered A at medium (0.5), a count of 4, to go to grill session 8 as it needs a PRD change. The answers are recorded word for word in `sam-round-3.md`.

- **Befores matched first.** Every before of MR-1 to MR-11 and MR-13 was matched exactly once in the real MOD-001 and `skills/domain-model/SKILL.md` before any edit, then applied: 47 edits.
- **Sam Rivera's changes, in Sam Rivera's words.** MR-1 edit 1: the choice goes in brackets, and the switch is named once. MR-11 edit 2: the line names R2, R3, R4, R5, R8, R9, R10, R11 and R12, reads "on Sam Rivera's yes, with INV-3's statement and this line on Sam Rivera's changes to MR-1 and MR-11, applied in Sam Rivera's words", and gives 5 assumed. Each changed text was matched once in the drafted after first.
- **R17.** Its row stays open and now holds Sam Rivera's answer in its decision cell, with no decision, and waits on grill session 8. INV-10 step 25 still reads the second count as undecided until then. This cell was not in the drafts: the coordinator asked for it. It quotes no words in quote marks, so the quote check does not read it against the row's one cited file.
- **MR-12 not applied.** Sam Rivera's change puts the R17 row after the track record's last row. This round may touch only MOD-001 and the skill file, so the track record is unchanged. The row, as Sam Rivera placed it, waits for a round that may touch the track record.
- **MR-13 applied** to `skills/domain-model/SKILL.md` step 8; the file stays at 90 lines.
- **The assumed count.** `cc.mjs` counts 7 assumed labels, Sam Rivera 5, leaving out two in fenced blocks, as in every earlier round. The line carries Sam Rivera's 5. The share is 0.72 either way, and the frontmatter reads 0.72.
- **Checks on the real files.** `node scripts/check-workspace.mjs examples/waypoint --stale --hedges --movers --unlabelled` on MOD-001 passes. `--stale`, `--hedges` and `--movers` list nothing; `--unlabelled` lists 56 lines, as before. Pairs: 364 listed, none twice. The lines DEC-053, DEC-055 and DEC-056 quote are still there word for word (3 of 3).

## 9. MR-12 applied

The coordinator widened the limit: MR-12 is approved with Sam Rivera's change. The track record was read again first. Its last row is RUN-2026-12-22-19's grade of MOD-001, the row Sam Rivera named, matched exactly once. The R17 row was added after it, as Sam Rivera wrote it, unchanged, so the file keeps its rule: append, never insert. The workspace check passes, and `--stale` and `--movers` on the track record list nothing.


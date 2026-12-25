---
id: RUN-2026-12-20-24-audit
type: run
title: Self-audit of the MOD-001 rework
status: draft
station: model
owner: Sam Rivera
links: [RUN-2026-12-20-24, MOD-001, PRD-001]
sources: [models/MOD-001-departure-availability.md, factory/runs/RUN-2026-12-20-23/grader.md, prds/PRD-001-guide-calendar-sync.md, context/glossary.md, decisions/DEC-020-prd-001-story-rulings.md, stories/STORY-003-keep-a-busy-departure-closed-until-the-calendar-frees-it.md, stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md]
updated: 2026-12-20
graded: none
light: green
---

# Self-audit of the MOD-001 rework

## How it was done
Each finding of the RUN-2026-12-20-23 grade was fixed where it was found. Then every inferred line of the model was read again, asking of each: does it decide something no source decides? Where it did, the line became a break with a question for Sam Rivera, or an assumption marked as one. Every new line labelled with a source was read against that file. Every walk row was recomputed, and the contradiction pairs were counted again by script.

## Findings and what was done
| Finding | Where | What was done |
|---|---|---|
| 1, blocker | INV-2 row 2 and the line under the table | The model's own settling ("the next read judges it at the latest, so it is not a break") removed. R8 raised, open, and walked in INV-3 rows 12 to 14: 09:00 to 13:00 moved to 10:00 to 14:00 against a held 13:30 to 14:00; a 1-seat checkout at 15:05 before the next read; the start moved back at 16:00. INV-2 rows 2 and 7 point to R8. A Departure edited row added to Events |
| 2, major | Reconciliation | Not met. R1 to R9 stay open, each in RUN-2026-12-20-24's outputs under Waiting for the person, for a grill session |
| 3, major | INV-3 row 6 | "one yes" became "both yes" under Start < 13:00 (07:00 and 11:00 are both before 13:00); End > 09:00 now says why only one is yes |
| 4, minor | Frontmatter links | Not fixed: the workspace check fails with DEC-020 in links, as DEC-020 is a draft graded none. The header says so; it goes in once DEC-020 passes its own grade |
| 5, minor | Things that change together; INV-9 identity | The part-read is now an assumption, pointed to Q3, where PRD-001 leaves what happens inside a broken feed |
| 6, minor | INV-5 step 5 note; R6; the INV-5 against rule 3 row | STORY-010 AC8 cited; read as leaning to A without settling the case, as its example E19 has no busy time over the departure |
| 7, minor | INV-4 person changes; R3 | Held column added with traveller J's seat: P5a breaks identity B, 3 against 2; P5b keeps it, the hold lapsing Sat 13 Mar 11:00. R3 widened to a guide's leaving. A hand close stated as an assumption: no rule says what it does to a held seat |

## The sweep
Gaps the model had closed by its own reading, found beyond the grade's lines:
- INV-10 step 3: whether two busy times on one departure make two closures or one. It moves the first count (4 or 2) and the week-six share (67% or 44% against 100%). Raised as R9.
- INV-4 step 6: a second card inside one checkout. Now an assumption about today's payment flow, for a test basis to check.
- INV-4, the hand close, in the walk and the INV-4 against rule 13 row. Now an assumption.
- INV-7 against rule 12: a never-tied company feed "is a first connection, so it shows the list". The line now says only what rule 12 gives: it is not read, so INV-7 holds either way.
- INV-8 step 6: the late read now rests on rule 12's words.
- INV-10 step 10: a moved tie now rests on DEC-020 call 32.
- Next refresh, in the terms: "no source sets when it runs" now points to Q3, which leaves the refresh interval to the engineering estimate.

Counts found wrong or missing beyond the grade's cell:
- INV-5's identity counted a removed feed's busy time as gone at once, while Scope lifts its block at the next refresh. B now counts closes in force until the next refresh, walked as step 14.
- The INV-10 against rule 2 pair shares the word close and was not listed. Added: 176 pairs, 684 left out.
- The header's results line, the walks summary and the contradiction check's opening line now match the 9 rows.

Recomputed without fault: every row of the INV-2, INV-3, INV-4, INV-5, INV-8, INV-9 and INV-10 walks, the new rows included; Thu 11 Mar 2027; 11:00 + 48 hours = Sat 13 Mar 11:00; 6 of 9 = 67%, 4 of 9 = 44%, 2 of 2 = 100%.

## Evidence share after the rework
168 source labels, 70 inferred, 5 assumed: 168 / 243 = 0.69. The model's frontmatter says 0.69.

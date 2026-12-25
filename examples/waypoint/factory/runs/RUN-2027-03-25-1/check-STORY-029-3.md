---
id: RUN-2027-03-25-1-check-story-029-3
type: run
title: Independent check of the STORY-029 basis
status: draft
station: test-basis
owner: Sam Rivera
links: [STORY-029, PRD-002, STORY-027, STORY-028, DEC-008, DEC-059, DES-001, MOD-002]
sources: [stories/STORY-029-find-the-closes-a-calendar-should-not-have-made.md, prds/PRD-002-calendar-sync-for-solo-guides.md, prds/PRD-002-grill.md, models/MOD-002-calendar-closes-for-solo-guides.md, designs/PRD-002/DES-001-calendar-sync-for-solo-guides.md, decisions/DEC-008-tentative-and-all-day-times-close.md, decisions/DEC-059-guide-marks-own-booking.md, factory/runs/RUN-2027-03-24-2/sam-answers.md, context/glossary.md]
updated: 2027-03-25
graded: none
light: green
---

# Check 3 of STORY-029

## Header

By a fresh reader, independent of the worker who wrote the basis, on 2027-03-25. This is the list of faults as passed on by the session that ran the reader, not the reader's full report.

## Wrong expected values

None.

## Faults

- S07: C12's changed-times half and the re-ask (DEC-059, `clash-changed.html`) untested. Then add: "closes: 1 (was 0); X shows 'This is my Waypoint booking' again".
- S11: "both counts" untested. Make X tentative; closes for nothing 0, then 1.
- S14: swapped guides pass. Give guides 25/1 and 15/3; expect those rows.
- S15: C16's counts untested. Then add: "closes counted: 3".
- C20: STORY-030 S01 has no mark. S02 When: "marks X, and the next try fails"; add C20; drop its Not covered line.
- Hand-off: AC4 and AC6 are not waiting. Delete.

## What was done

Each was checked against the story and PRD-002, found right, and fixed once in `tests/STORY-029-basis.md`. The fixes have not been read again. One fix goes a step further: in S11 the tentative time also ends without becoming firm, because until then nobody can say it never will (rule 23).

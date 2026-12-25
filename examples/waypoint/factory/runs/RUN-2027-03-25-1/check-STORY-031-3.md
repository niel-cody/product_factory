---
id: RUN-2027-03-25-1-check-story-031-3
type: run
title: Independent check of the STORY-031 basis
status: draft
station: test-basis
owner: Sam Rivera
links: [STORY-031, PRD-002, STORY-026, STORY-027, DEC-061, DES-001, MOD-002]
sources: [stories/STORY-031-remove-a-calendar-after-seeing-what-reopens.md, prds/PRD-002-calendar-sync-for-solo-guides.md, prds/PRD-002-grill.md, models/MOD-002-calendar-closes-for-solo-guides.md, designs/PRD-002/DES-001-calendar-sync-for-solo-guides.md, decisions/DEC-061-second-guide-ends-sync.md, factory/runs/RUN-2027-03-24-2/sam-answers.md, context/glossary.md]
updated: 2027-03-25
graded: none
light: green
---

# Check 3 of STORY-031

## Header

By a fresh reader, independent of the worker who wrote the basis, on 2027-03-25. This is the list of faults as passed on by the session that ran the reader, not the reader's full report.

## Wrong expected values

None.

## Faults

- S15: removing A, then connecting another, still gives 1. Then: "after each try, only A connected, and C09's words show".
- S09: reopening untested. Add "15, 22, 25 and 31 May: open; 20 May: closed".
- S08: extra dates pass. Add "and no others".
- S04: a silent removal passes. Add "calendars connected: 2".
- Hand-off: the brief line is not waiting. Delete.

## What was done

Each was checked against the story and PRD-002, found right, and fixed once in `tests/STORY-031-basis.md`. The fixes have not been read again.

---
id: RUN-2027-03-25-1-check-story-030-3
type: run
title: Independent check of the STORY-030 basis
status: draft
station: test-basis
owner: Sam Rivera
links: [STORY-030, PRD-002, STORY-026, DES-001, MOD-002]
sources: [stories/STORY-030-keep-dates-closed-while-a-calendar-cannot-be-read.md, prds/PRD-002-calendar-sync-for-solo-guides.md, prds/PRD-002-grill.md, models/MOD-002-calendar-closes-for-solo-guides.md, designs/PRD-002/DES-001-calendar-sync-for-solo-guides.md, factory/runs/RUN-2027-03-24-2/sam-answers.md, context/glossary.md]
updated: 2027-03-25
graded: none
light: green
---

# Check 3 of STORY-030

## Header

By a fresh reader, independent of the worker who wrote the basis, on 2027-03-25. This is the list of faults as passed on by the session that ran the reader, not the reader's full report.

## Wrong expected values

None.

## Faults

- S07: B showing A's read time passes. Add "Last read Thu 13 May, 16:05".
- S12: C17's no-link half unasserted. Add "names calendar.example.com; link shown: 0"; the mark leaves.

## What was done

Each was checked against the story and PRD-002, found right, and fixed once in `tests/STORY-030-basis.md`. The fixes have not been read again.

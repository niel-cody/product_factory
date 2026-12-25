---
id: RUN-2027-03-25-1-check-story-029-2
type: run
title: Check of the STORY-029 basis
status: draft
station: test-basis
owner: Sam Rivera
links: [STORY-029, PRD-002, STORY-027, STORY-028, DEC-008, DEC-059, DES-001, MOD-002]
sources: [stories/STORY-029-find-the-closes-a-calendar-should-not-have-made.md, prds/PRD-002-calendar-sync-for-solo-guides.md, prds/PRD-002-grill.md, models/MOD-002-calendar-closes-for-solo-guides.md, designs/PRD-002/DES-001-calendar-sync-for-solo-guides.md, decisions/DEC-008-tentative-and-all-day-times-close.md, decisions/DEC-059-guide-marks-own-booking.md, factory/runs/RUN-2027-03-24-2/sam-answers.md, context/glossary.md]
updated: 2027-03-25
graded: none
light: green
---

# Check 2 of STORY-029

## Header

Given: the story and the basis, now kept only in `tests/STORY-029-basis.md`. Second reading in the same context by the same worker, from the sources: **not independent**. No sub-agent could be started.

## Own list

Matches the basis line for line.

## Stale

None.

## Missed

None.

## Unsupported

None.

## Wrong

None.

## Not checked

None.

## Gaps

| Id | Lens | Criterion | Kind | What is open | Oracle | Proposed | Consequence |
|---|---|---|---|---|---|---|---|
| G01 | States and timing | AC6 | Criterion gap | A mark is deleted when its time ends, or its calendar is removed | MOD-002 INV-6: 60 marked copies stay out of the count; rule 29: a removal does not delete the counts | A close keeps its place in both counts when its busy times are deleted | high: most marks are gone by week six, so the share would be wrong |
| G02 | Edges | AC4 | Decision needed | A marked tentative time becomes firm at the same hours | none: rule 24 says the entry, D1 says the time | Does that drop the mark? | not high: the date closes until marked afresh |

## Story not well formed

None.

## Questions, ranked

G01 (AC6, AC7), then G02 (AC4).

## Testable today

All eight criteria. Two cases wait: the counts after a mark is deleted (G01), and a marked time that turns firm (G02).

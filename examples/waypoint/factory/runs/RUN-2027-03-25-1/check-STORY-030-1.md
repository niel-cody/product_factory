---
id: RUN-2027-03-25-1-check-story-030-1
type: run
title: First check of the STORY-030 basis
status: draft
station: test-basis
owner: Sam Rivera
links: [STORY-030, PRD-002, STORY-026, DES-001, MOD-002]
sources: [stories/STORY-030-keep-dates-closed-while-a-calendar-cannot-be-read.md, prds/PRD-002-calendar-sync-for-solo-guides.md, prds/PRD-002-grill.md, models/MOD-002-calendar-closes-for-solo-guides.md, designs/PRD-002/DES-001-calendar-sync-for-solo-guides.md, factory/runs/RUN-2027-03-24-2/sam-answers.md, context/glossary.md]
updated: 2027-03-25
graded: none
light: green
---

# Check 1 of STORY-030

## Header

Given: the story and the basis, now kept only in `tests/STORY-030-basis.md`. Second reading in the same context by the same worker, from the sources: **not independent**. No sub-agent could be started.

## Own list

Matches the basis but for two lines, below.

## Stale

None.

## Missed

- M1. Rule 7 deletes a busy time once it ends, even while reads fail. Bears on AC1. Source: PRD-002 rule 7.
- M2. The notice names the calendar and when it was last read. Bears on AC3. Source: `calendar-failed.html`.

## Unsupported

None.

## Wrong

None.

## Not checked

None.

## Gaps

None.

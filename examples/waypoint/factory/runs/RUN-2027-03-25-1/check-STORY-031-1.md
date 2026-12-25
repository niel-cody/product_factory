---
id: RUN-2027-03-25-1-check-story-031-1
type: run
title: First check of the STORY-031 basis
status: draft
station: test-basis
owner: Sam Rivera
links: [STORY-031, PRD-002, STORY-026, STORY-027, DEC-061, DES-001, MOD-002]
sources: [stories/STORY-031-remove-a-calendar-after-seeing-what-reopens.md, prds/PRD-002-calendar-sync-for-solo-guides.md, prds/PRD-002-grill.md, models/MOD-002-calendar-closes-for-solo-guides.md, designs/PRD-002/DES-001-calendar-sync-for-solo-guides.md, decisions/DEC-061-second-guide-ends-sync.md, factory/runs/RUN-2027-03-24-2/sam-answers.md, context/glossary.md]
updated: 2027-03-25
graded: none
light: green
---

# Check 1 of STORY-031

## Header

Given: the story and the basis, now kept only in `tests/STORY-031-basis.md`. Second reading in the same context by the same worker, from the sources: **not independent**. No sub-agent could be started.

## Own list

Matches the basis but for two lines, below.

## Stale

None.

## Missed

- M1. The removal screen also lists what stays closed, and why. Bears on AC1. Source: `calendar-remove.html`.
- M2. Only solo guides can connect, so an account that has gained a second guide must not connect again. Bears on AC5. Source: PRD-002 rule 2.

## Unsupported

None.

## Wrong

None.

## Not checked

None.

## Gaps

G01, as in the second check.

---
id: RUN-2027-03-25-1-check-story-031-2
type: run
title: Check of the STORY-031 basis
status: draft
station: test-basis
owner: Sam Rivera
links: [STORY-031, PRD-002, STORY-026, STORY-027, DEC-061, DES-001, MOD-002]
sources: [stories/STORY-031-remove-a-calendar-after-seeing-what-reopens.md, prds/PRD-002-calendar-sync-for-solo-guides.md, prds/PRD-002-grill.md, models/MOD-002-calendar-closes-for-solo-guides.md, designs/PRD-002/DES-001-calendar-sync-for-solo-guides.md, decisions/DEC-061-second-guide-ends-sync.md, factory/runs/RUN-2027-03-24-2/sam-answers.md, context/glossary.md]
updated: 2027-03-25
graded: none
light: green
---

# Check 2 of STORY-031

## Header

Given: the story and the basis, now kept only in `tests/STORY-031-basis.md`. Second reading in the same context by the same worker, from the sources: **not independent**. No sub-agent could be started.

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
| G01 | Knock-on effects | AC2 | Decision needed | Whether a backup counts as a copy of the deleted link | none | May a backup hold the link until it expires? | high: the link is a secret |

Asked and already answered: the calendars go even if no second guide is then added (`second-guide-stopped.html`); a read between the list and the removal (Must hold, rule 26).

## Story not well formed

None.

## Questions, ranked

G01 (AC2, backups only).

## Testable today

All seven criteria. Backups wait on G01.

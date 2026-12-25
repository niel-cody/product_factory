---
id: RUN-2027-03-25-1-check-story-026-1
type: run
title: Check 1 of the STORY-026 basis
status: draft
station: test-basis
owner: Sam Rivera
links: [STORY-026, PRD-002]
sources: [stories/STORY-026-connect-a-calendar-so-busy-times-close-departures.md, prds/PRD-002-calendar-sync-for-solo-guides.md, prds/PRD-002-grill.md, models/MOD-002-calendar-closes-for-solo-guides.md, designs/PRD-002/DES-001-calendar-sync-for-solo-guides.md, context/glossary.md, factory/runs/RUN-2027-03-24-2/sam-answers.md]
updated: 2027-03-25
graded: none
light: green
---

# Check 1 of the STORY-026 basis

## Header

Given: `stories/STORY-026-connect-a-calendar-so-busy-times-close-departures.md` and `tests/STORY-026-basis.md`. A second reading in the same context, by the same worker: **not independent**. No sub-agent could be started.

## Own list

The sources were read again, rule by rule and screen by screen, against the 33 claims. It matches but for the items below.

## Stale

None.

## Missed

- M1. Rule 24 (a marked entry is ignored) touches AC5 and had no claim.
- M2. Rule 7 (ended times are deleted) keeps the promise in AC2 and had no claim.

## Unsupported

None.

## Wrong

None.

## Not checked

None.

## Gaps

| Id | Lens | Criterion | Kind | What is open | Proposed criterion or question | Consequence |
|---|---|---|---|---|---|---|
| G01 | Edges | AC5 | Criterion gap | The story does not say which entries count: one marked free, or each repeat of a weekly one | Two rows. Free 10:00 to 11:00 on 12 June: open. Weekly from 5 June, 09:00 to 13:00: closed on 12 June. Oracle: PRD-002, a busy time is "any time the guide's calendar shows as taken" | high: a repeat nobody reads leaves a taken date on sale |

## Story not well formed

None.

## Questions, ranked

G01 (AC5).

## Testable today

Every criterion, with real values. The two rows of G01 wait for a yes.

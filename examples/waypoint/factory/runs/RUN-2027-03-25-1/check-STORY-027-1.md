---
id: RUN-2027-03-25-1-check-story-027-1
type: run
title: Check 1 of the STORY-027 basis
status: draft
station: test-basis
owner: Sam Rivera
links: [STORY-027, PRD-002]
sources: [stories/STORY-027-reopen-a-departure-when-the-calendar-frees.md, prds/PRD-002-calendar-sync-for-solo-guides.md, prds/PRD-002-grill.md, models/MOD-002-calendar-closes-for-solo-guides.md, designs/PRD-002/DES-001-calendar-sync-for-solo-guides.md]
updated: 2027-03-25
graded: none
light: green
---

# Check 1 of the STORY-027 basis

## Header

Given: `stories/STORY-027-reopen-a-departure-when-the-calendar-frees.md` and `tests/STORY-027-basis.md`. A second reading in the same context, by the same worker: **not independent**. No sub-agent could be started.

## Own list

The sources were read again, rule by rule and screen by screen, against the 26 claims. It matches but for the items below.

## Stale

None.

## Missed

- M1. Rule 20 (a removed calendar reopens what only it closed) touches AC1 and had no claim.
- M2. The build brief names departure-changed.html, and nothing said what it shows.

## Unsupported

None.

## Wrong

None.

## Not checked

None.

## Gaps

| Id | Lens | Criterion | Kind | What is open | Proposed criterion or question | Consequence |
|---|---|---|---|---|---|---|
| G01 | Who and where | AC3 | Decision needed | Q1: E10 has support press Reopen; support's screen has no such button | Does support get a Reopen button? | high: who may act |
| G02 | States and timing | AC3, AC5 | Decision needed | A closed departure moves clear of the busy time, and the guide presses Reopen before the next read. D12 keeps it closed, but "This time is busy" is no longer true | What does the guide read? | not high: they are told something untrue for up to 30 minutes |

## Story not well formed

None.

## Questions, ranked

G01 (AC3), then G02 (AC3 and AC5).

## Testable today

Every criterion, with real values. AC3 has one state with no words (G02).

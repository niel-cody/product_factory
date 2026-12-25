---
id: DEC-013
type: decision
title: A departure ends at its start time plus the trip's length
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001, DEC-002]
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, factory/runs/RUN-2026-12-20-6/grill-transcript.md, context/glossary.md, signals/2026-11-18-guide-interviews.md, factory/runs/RUN-2026-12-20-6/pending-changes.md]
evidence: 0.50
updated: 2026-12-21
graded: pass
light: green
---

# A departure ends at its start time plus the trip's length

## Decision

A departure runs from its start time for the trip's length, and a multi-day departure runs to the end of its last date. Travel to the meeting point is the guide's to block in their own calendar; overruns are lived with for the pilot and counted in support's record of pilot double-bookings.

Decided by Sam Rivera, 2026-12-20, in grill session 1, G1, edges. Carried in PRD-001 D1, rule 2 and Scope (block for a solo guide).

Status: held · confidence medium (0.6) · check date 2027-06-30

## Context

- A trip has a length. [E: context/glossary.md]
- A departure is one run of a trip on a set date, or dates, with a start time and a meeting point. [E: context/glossary.md]
- One guide blocks whole weeks until her roster comes out and says: "I'm losing bookings to protect myself from double-bookings." [E: signals/2026-11-18-guide-interviews.md]

## Options

| Option | What it means | What it gives up |
|---|---|---|
| A | Start time plus the trip's length; a multi-day departure to the end of its last date | Travel to the meeting point and overruns are not covered [I] |
| B | Any busy time on a departure's date closes it | Blocks free hours, the self-protection one guide says costs that guide bookings [I] |
| C | Guides add an end time to every departure | A new field on every listing [I] |

## The choice

Option A. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-20-6/grill-transcript.md`: "A. Start time plus the trip's length, and a multi-day departure runs to the end of its last date. Travel to the meeting point is the guide's to block in their own calendar; overruns we live with for the pilot and count in support's review. ..." [E: Sam Rivera, 2026-12-20]

## Output contract

| Part | Value |
|---|---|
| Baseline | Before G1, rule 2 read: "2. A busy time on a solo guide's feed closes a departure if and only if their times overlap. A departure that ends before the busy time starts, or starts after it ends, is not closed by it." [E: factory/runs/RUN-2026-12-20-6/pending-changes.md] |
| Trade-off | A busy time during travel to the meeting point, or during an overrun, closes nothing unless the guide blocks it. [I] |
| Confidence | Medium (0.6): every trip has a length, but no file counts how often departures overrun. D7 and D11 rest on it at 0.5, no surer than this. Support's count of overruns in the pilot would raise or lower it. [I] |
| Check date | 2027-06-30: support's pilot record of where the other sale was made, read for clashes marked as a departure running past the trip's length. |

## Change log

- 2026-12-20: written in RUN-2026-12-20-7 from grill session 1, G1, as a root decision of PRD-001 (D1).
- 2026-12-21: wording only, in RUN-2026-12-21-1. Options, row B's cost: "that guide" in place of a pronoun the line takes from Context, so the workspace check's pronoun rule passes. No claim or label changed.

---
id: DEC-011
type: decision
title: A broken company feed is reported to the office and the guide
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001, DEC-002]
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, factory/runs/RUN-2026-12-20-6/grill-transcript.md, factory/runs/RUN-2026-12-20-6/pending-changes.md, context/glossary.md]
evidence: 0.40
updated: 2026-12-20
graded: pass
light: green
---

# A broken company feed is reported to the office and the guide

## Decision

When an outfitter's company feed cannot be read, the office and the guide it is tied to are told. The guide's message says the office has been told and that meanwhile the guide can close a departure by hand.

Decided by Sam Rivera, 2026-12-20, in grill session 1, G10, who and where. Carried in PRD-001 D10, rule 6 and Scope (when a feed breaks).

Status: held · confidence low (0.4) · check date 2027-06-30

## Context

- DEC-002-C8 reads, word for word: "Get an engineering estimate of building and running the read: refresh interval, broken feeds and support load". [E: decisions/DEC-002-guide-calendar-sync-verdict.md]
- A guide blocks dates in the guide calendar, which today is set by hand. [E: context/glossary.md]
- Only the office can connect or remove the company feed (PRD-001, who may change it, row 6), so only the office can fix it. [I]

## Options

| Option | What it means | What it gives up |
|---|---|---|
| A | The office and the guide it is tied to | The guide gets a message they cannot act on, beyond closing by hand [I] |
| B | The office only | The guide does not know why departures stay closed [I] |
| C | The guide only | The one person told cannot fix the feed [I] |

## The choice

Option A. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-20-6/grill-transcript.md`: "A. Tell the office and the guide the feed is tied to. The guide's message says the office has been told and what they can do meanwhile: close a departure by hand." [E: Sam Rivera, 2026-12-20]

## Output contract

| Part | Value |
|---|---|
| Baseline | Before G10, Scope (when a feed breaks) ended: "How long before the guide is told is set by the engineering estimate (Q3)." [E: factory/runs/RUN-2026-12-20-6/pending-changes.md] |
| Trade-off | The guide gets a message about a feed they cannot fix. [I] |
| Confidence | Low (0.4), no higher than DEC-003 (0.4), which gives the office alone the company feed, and DEC-005 (0.4), which ties it to one guide; PRD-001 Q3 (0.5) sets how soon anyone is told. How long company feeds stay broken in the pilot would raise or lower it. [I] |
| Check date | 2027-06-30: feed status by guide for each pilot company feed, read for how long each stayed unreadable after the office was told. |

## Change log

- 2026-12-20: amended in RUN-2026-12-20-7 after the fail in RUN-2026-12-20-6: confidence lowered from 0.5 to 0.4, no surer than DEC-003 and DEC-005, which it rests on.
- 2026-12-20: written in RUN-2026-12-20-6 from grill session 1, G10, as a root decision of PRD-001 (D10).

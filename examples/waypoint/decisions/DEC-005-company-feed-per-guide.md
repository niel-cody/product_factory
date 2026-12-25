---
id: DEC-005
type: decision
title: Each company feed is tied to one guide
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001, DEC-002, DEC-064]
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, factory/runs/RUN-2026-12-20-6/grill-transcript.md, factory/runs/RUN-2026-12-20-6/pending-changes.md]
evidence: 0.30
updated: 2027-04-07
graded: pass
light: green
---

# Each company feed is tied to one guide

## Decision

The office ties each company feed to one guide, and a feed's busy times apply to every departure that guide leads or is named on. If a pilot outfitter's booking system cannot publish a feed per guide, its company feed waits.

Decided by Sam Rivera, 2026-12-20, in grill session 1, G4, who and where. Carried in PRD-001 D4, rule 3, Scope (connect a feed) and who may change it, row 7.

Status: held · confidence low (0.4) · check date 2027-02-26

## Context

- DEC-002-C1 reads, word for word: "Read busy and free times only, never seat counts, event titles or attendees; the outfitter's office chooses, departure by departure, whether a busy time closes it; shared departures it leaves open are kept by hand". [E: decisions/DEC-002-guide-calendar-sync-verdict.md]
- With event titles and attendees unread, a busy time in a whole-company feed cannot say which guide is busy. [I]
- No signal or context file says whether an outfitter's booking system can publish a feed per guide, so it is asked under PRD-001 Q10. [I]

## Options

| Option | What it means | What it gives up |
|---|---|---|
| A | The office ties each company feed to one guide | A pilot outfitter whose system cannot publish per guide has no company feed [I] |
| B | One company feed for the whole outfitter, closing every departure it overlaps | One sale closes the whole outfitter's day [I] |
| C | Company feeds close nothing and only show the clash | The office goes back to watching for clashes by hand [I] |

## The choice

Option A. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-20-6/grill-transcript.md`: "... G4: A. The office ties each company feed to one guide, and its busy times apply to every departure that guide leads or is named on. If a pilot outfitter's booking system can't publish a feed per guide, its company feed waits; add that to what I ask the two pilot outfitters under Q10, same date. ..." [E: Sam Rivera, 2026-12-20]

## Output contract

| Part | Value |
|---|---|
| Baseline | Before G4, Scope read: "On an outfitter account, the office connects the outfitter's own booking-system feed, and each guide connects ..." [E: factory/runs/RUN-2026-12-20-6/pending-changes.md] |
| Trade-off | An outfitter whose booking system cannot publish a feed per guide gets no company feed in the pilot. [I] |
| Confidence | Low (0.4), no higher than PRD-001 Q10 (0.4), which it rests on. It rises if both pilot outfitters' systems publish a feed per guide. [I] |
| Check date | 2027-02-26: the two pilot outfitters' answers under PRD-001 Q10, whether their booking systems publish a feed per guide. |

## Change log

- 2027-04-07: DEC-064 added to `links`, in RUN-2027-04-07-1. It rests on this decision. Nothing else here changes.
- 2026-12-20: written in RUN-2026-12-20-6 from grill session 1, G4, as a root decision of PRD-001 (D4).

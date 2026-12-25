---
id: DEC-019
type: decision
title: Zone-less busy times read in the departure's local time
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001, DEC-002]
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, factory/runs/RUN-2026-12-20-7/grill-transcript.md, context/glossary.md, factory/runs/RUN-2026-12-20-7/pending-changes.md]
evidence: 0.44
updated: 2026-12-20
graded: pass
light: green
---

# Zone-less busy times read in the departure's local time

## Decision

A busy time with no time zone of its own is read in the departure's local time, as an all-day time is; a departure's local time is the time zone of its meeting point.

Decided by Sam Rivera, 2026-12-20, in grill session 1, G17, edges. Carried in PRD-001 D17 and rule 2.

Status: held · confidence medium (0.5) · check date 2027-06-30

## Context

- DEC-002-C1 reads, word for word: "Read busy and free times only, never seat counts, event titles or attendees; the outfitter's office chooses, departure by departure, whether a busy time closes it; shared departures it leaves open are kept by hand". [E: decisions/DEC-002-guide-calendar-sync-verdict.md]
- A departure is one run of a trip on a set date, or dates, with a start time and a meeting point. [E: context/glossary.md]

## Options

| Option | What it means | What it gives up |
|---|---|---|
| A | Read in the departure's local time, the meeting point's zone | A guide who writes zone-less times while away may close the wrong hours [I] |
| B | Read in the guide's account time zone | Wrong for a departure kept in another zone [I] |
| C | Skipped, and the guide told | A real busy time closes nothing [I] |

## The choice

Option A. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-20-7/grill-transcript.md`: "G17: A. Read zone-less times in the departure's local time, as all-day times are, taking the meeting point's zone as the departure's. Queue the changes, before and after." [E: Sam Rivera, 2026-12-20]

## Output contract

| Part | Value |
|---|---|
| Baseline | Before G17, rule 2 read in part: "Overlap is judged on real moments, and an all-day busy time covers that date in the departure's local time (PRD-001 D11)." [E: factory/runs/RUN-2026-12-20-7/pending-changes.md] |
| Trade-off | A guide who writes zone-less times while away from the meeting point's zone may close the wrong hours. [I] |
| Confidence | Medium (0.5), no higher than DEC-012 (0.5), whose rule it extends. Support's record of pilot double-bookings would lower it if zone-less times let clashes through. [I] |
| Check date | 2027-06-30: support's record of every pilot double-booking (DEC-002-C9), read for clashes where a busy time had no time zone. |

## Change log

- 2026-12-20: written in RUN-2026-12-20-7 from grill session 1, G17, as a root decision of PRD-001 (D17).

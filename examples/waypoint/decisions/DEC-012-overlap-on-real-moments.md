---
id: DEC-012
type: decision
title: Overlap is judged on real moments, not clock times
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001, DEC-002, DEC-065]
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, factory/runs/RUN-2026-12-20-6/grill-transcript.md, factory/runs/RUN-2026-12-20-6/pending-changes.md, context/glossary.md]
evidence: 0.40
updated: 2027-07-01
graded: pass
light: green
---

# Overlap is judged on real moments, not clock times

## Decision

Overlap is judged on real moments, and an all-day busy time covers that date in the departure's local time.

Decided by Sam Rivera, 2026-12-20, in grill session 1, G11, edges. Carried in PRD-001 D11 and rule 2.

Status: held · confidence low (0.3) · check date 2027-06-30

## Context

- DEC-002-C1 reads, word for word: "Read busy and free times only, never seat counts, event titles or attendees; the outfitter's office chooses, departure by departure, whether a busy time closes it; shared departures it leaves open are kept by hand". [E: decisions/DEC-002-guide-calendar-sync-verdict.md]
- A departure has a date and a start time. [E: context/glossary.md]
- An all-day busy time carries a date, not a moment, so it needs a local time to be read in. [I]

## Options

| Option | What it means | What it gives up |
|---|---|---|
| A | Real moments; an all-day time covers its date in the departure's local time | An all-day time kept in another zone may close a few hours more or less at the day's edges [I] |
| B | Clock times as written, ignoring zones | A busy time in another zone closes the wrong hours [I] |
| C | Everything in the guide's account time zone | Wrong for a departure kept in another zone [I] |

## The choice

Option A. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-20-6/grill-transcript.md`: "A. Compare real moments, and an all-day busy time covers that date in the departure's local time." [E: Sam Rivera, 2026-12-20]

## Output contract

| Part | Value |
|---|---|
| Baseline | Before G11, rule 2 opened: "A busy time on a solo guide's feed closes a departure if and only if their times overlap." [E: factory/runs/RUN-2026-12-20-6/pending-changes.md] |
| Trade-off | An all-day busy time kept in another zone may close a few hours more or less at the edges of the day. [I] |
| Confidence | Low (0.3), no higher than DEC-065 (0.3), whose all-day times it reads in the departure's local time; no file says how many pilot guides keep calendars in another zone. Support's record of pilot double-bookings would lower it if zones let clashes through. [I] |
| Check date | 2027-06-30: support's record of every pilot double-booking (DEC-002-C9), read for clashes where the feed and the departure kept different time zones. |

## Change log

- 2027-07-01: confidence down from 0.4 to 0.3, with DEC-065: "DEC-012 goes with it." (Sam Rivera) After the grade in RUN-2027-07-01-2. RUN-2027-07-01-1.
- 2027-07-01: confidence down from 0.5 to 0.4, because DEC-065 (0.4) reversed DEC-008 and now holds the all-day rule. Asked "DEC-012 down to 0.4?", Sam Rivera answered "Yes." DEC-065 added to `links`. The call has not changed. Graded none until it is graded again. RUN-2027-07-01-1.
- 2026-12-20: written in RUN-2026-12-20-6 from grill session 1, G11, as a root decision of PRD-001 (D11).

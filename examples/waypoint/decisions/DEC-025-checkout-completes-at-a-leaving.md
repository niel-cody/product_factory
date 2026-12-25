---
id: DEC-025
type: decision
title: A checkout under way when a guide leaves completes
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001, DEC-002, DEC-007, DEC-014]
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, decisions/DEC-007-checkout-under-way-completes.md, factory/runs/RUN-2026-12-20-25/grill-transcript.md, factory/runs/RUN-2026-12-20-25/questions.md]
evidence: 0.36
updated: 2026-12-21
graded: pass
light: amber
---

# A checkout under way when a guide leaves completes

## Decision

A checkout already started when a guide's leaving closes the departure completes, as PRD-001 D6 has it for a read's close. The booking stands on a departure the office's list already shows as closed for that reason; no new notice is sent.

Decided by Sam Rivera, 2026-12-21, in grill session 2, G22, states and timing. Carried in PRD-001 D22 and rule 11.

Status: held · confidence low (0.4) · check date 2027-06-30

## Context

- DEC-002 criterion 4, the hard floor, reads, word for word: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot." [E: decisions/DEC-002-guide-calendar-sync-verdict.md]
- DEC-007 lets a checkout already started complete when a read closes the departure, because stopping it part way would change the payment flow. [E: decisions/DEC-007-checkout-under-way-completes.md]
- The same reason reaches a leaving's close, though D6's words speak only of a read. [I]

## Options

| Option | What it means | What it gives up |
|---|---|---|
| A | It completes, as D6 | That checkout's seats sell on a departure with no guide, until the office names one [I] |
| B | It is stopped | The untouched payment flow D6 keeps [I] |
| C | It completes, and the office gets a new clash notice | A message the office's list already covers [I] |

## The choice

Option A. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-20-25/grill-transcript.md`: "A." [E: Sam Rivera, 2026-12-21]

## Output contract

| Part | Value |
|---|---|
| Baseline | Before G22, rule 11's second sentence read: "A departure that still names that guide closes to new bookings until the office names another guide." [E: factory/runs/RUN-2026-12-20-25/questions.md] |
| Trade-off | A checkout's seats can sell on a departure with no guide, until the office names one. [I] |
| Confidence | Low (0.4), no higher than DEC-014 (0.4), the leaving close it applies to; DEC-007's own reason holds at 0.6. How long pilot offices take to name another guide, and the week-six count of checkouts completed after a leaving, would raise or lower it. [I] |
| Check date | 2027-06-30: Waypoint's booking records, read at week six for checkouts that completed on a departure after a guide's leaving closed it, as D28 reads them after a read's close; this assumes booking records keep when a guide's leaving closed each departure, as D28 assumes for a read's close, which PRD-001 Q12 asks [A]. Support's record of pilot double-bookings (DEC-002-C9) holds double-bookings only, so it cannot show such a checkout. |

## Change log

- 2026-12-21: after the grade in RUN-2026-12-21-8, on Sam Rivera's yes in RUN-2026-12-21-11: the Decision says "Carried in", with the condition dropped, as PRD-001 now carries each place it names; the Confidence names what would move it (R7-14).
- 2026-12-21: Check date: the assumption about booking records cites PRD-001 Q12, which asks it, as Sam Rivera decided in the second review in RUN-2026-12-20-25.
- 2026-12-21: Check date: what is read changes from support's record of double-bookings, which cannot show a checkout completed after a leaving, to Waypoint's booking records, as D28 reads them, as Sam Rivera noted in the review in RUN-2026-12-20-25. The date stays.
- 2026-12-21: written in RUN-2026-12-20-25 from grill session 2, G22, as a root decision of PRD-001 (D22). Graded none: it goes to a grader after Sam Rivera's yes to the drafted changes.

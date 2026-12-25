---
id: DEC-060
type: decision
title: A seat held before a close can still be paid for in release 1
status: draft
station: grill
owner: Sam Rivera
links: [PRD-002, DEC-002, DEC-007, DEC-024, DEC-063]
sources: [prds/PRD-002-calendar-sync-for-solo-guides.md, decisions/DEC-002-guide-calendar-sync-verdict.md, signals/2027-03-04-engineering-estimate.md, context/glossary.md, decisions/DEC-007-checkout-under-way-completes.md, decisions/DEC-024-held-seat-refused-at-close.md, factory/runs/RUN-2027-03-10-1/grill-transcript.md]
evidence: 0.45
updated: 2027-03-22
graded: pass
light: amber
---

# A seat held before a close can still be paid for in release 1

## Decision

When a departure closes with a seat held for a traveller, the traveller can still pay until the hold runs out, and the guide sees a clash. This holds for solo guides in release 1. DEC-024, which refuses that payment, stands as PRD-001's notes for the second release.

Decided by Sam Rivera, 2027-03-10, in grill session 1, G2, knock-on effects. Carried in PRD-002 D2 and rule 14.

Status: held · confidence low (0.4) · check date 2027-06-30

## Context

- DEC-002 criterion 4, the hard floor, reads, word for word: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot." [E: decisions/DEC-002-guide-calendar-sync-verdict.md]
- DEC-024 said of a held seat: "paying for that seat is a new booking, which the closed departure refuses". [E: decisions/DEC-024-held-seat-refused-at-close.md]
- It was decided before the estimate showed that, after a close by hand, "a traveller holding a seat can still pay for it until the hold runs out". [E: signals/2027-03-04-engineering-estimate.md]
- So refusing the payment would change the payment flow. [I]
- A hold "Ends after 48 hours with no reminder to anyone." [E: context/glossary.md]

## Options

| Option | What it means | What it gives up |
|---|---|---|
| A | The traveller can pay, and the guide sees a clash | May take money for a time already taken [I] |
| B | Payment is refused, as DEC-024 has it | Changes the payment flow, and treats a synced close differently from one by hand [I] |

## The choice

Option A: "A. They can do it today, and I am not touching the payment flow for a pilot." [E: Sam Rivera, 2027-03-10]

## Output contract

| Part | Value |
|---|---|
| Baseline | PRD-002 left it open as Q1, with DEC-024's refusal as PRD-001's answer. [I] |
| Trade-off | A traveller can pay for a time the guide has sold elsewhere, and be cancelled on. [I] |
| Confidence | Low (0.4): no file counts how many held seats are paid for after a close. A high count in the pilot would lower it. [I] |
| Check date | 2027-06-30: booking records, read for payments made after a departure closed: checkouts under way, seats held before the close and seats held after it, together. |

## Change log

- 2027-03-22: DEC-063 added to `links`: the traveller who pays after a close is now told. RUN-2027-03-22-1.
- 2027-03-19: the check date drops the wait for the adviser, who has answered. RUN-2027-03-18-1.
- 2027-03-10: written in RUN-2027-03-10-1 from PRD-002's grill session 1, as a root decision of PRD-002. Graded none until it goes to a grader.

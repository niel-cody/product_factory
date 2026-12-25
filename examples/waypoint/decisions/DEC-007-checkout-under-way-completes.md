---
id: DEC-007
type: decision
title: A checkout under way completes when a read closes
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001, DEC-002, DEC-060, DEC-063]
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, factory/runs/RUN-2026-12-20-6/grill-transcript.md, factory/runs/RUN-2026-12-20-6/pending-changes.md]
evidence: 0.4
updated: 2027-03-22
graded: pass
light: amber
---

# A checkout under way completes when a read closes

## Decision

A checkout already started when a read closes the departure completes; the departure closes to new checkouts and the clash goes to the guide under rule 4. The pilot leaves the payment flow as it is, in the season freeze and after it, and support counts mid-checkout clashes in its pilot record. Under PRD-001 D28, support's record keeps only the mid-checkout clashes that became double-bookings, and Waypoint's booking records count every checkout completed after a read closed its departure, if they keep when each departure closed (open: PRD-001 Q12). [E: prds/PRD-001-guide-calendar-sync.md]

Decided by Sam Rivera, 2026-12-20, in grill session 1, G6, states and timing. Carried in PRD-001 D6, rule 4, Scope (tell the guide of a clash), Risks (money) and Dependencies.

Status: held · confidence medium (0.6) · check date 2027-06-30

## Context

- DEC-002 criterion 4, the hard floor, reads, word for word: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot." [E: decisions/DEC-002-guide-calendar-sync-verdict.md]
- Stopping a checkout part way, or re-checking the read at payment, would change the payment flow. [I]

## Options

| Option | What it means | What it gives up |
|---|---|---|
| A | A checkout already started completes; the clash goes to the guide | A traveller paying in that window can still be double-booked [I] |
| B | The checkout stops before payment | Changes the booking flow [I] |
| C | Payment re-checks the latest read | Changes the payment flow [I] |

## The choice

Option A. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-20-6/grill-transcript.md`: "... G6: A. A checkout already started completes; the departure closes to new checkouts and the clash goes to the guide under rule 4. We don't touch the payment flow, freeze or no freeze, in this pilot. Count those mid-checkout clashes in support's pilot record so we know how often the window bites." [E: Sam Rivera, 2026-12-20]

## Output contract

| Part | Value |
|---|---|
| Baseline | Before G6, rule 4 read: "A read never cancels, moves or refunds a booking. When a busy time overlaps a departure with bookings, the departure closes to new bookings where rules 2 and 3 close it, and the clash is shown to the guide and, on an outfitter account, the office." [E: factory/runs/RUN-2026-12-20-6/pending-changes.md] |
| Trade-off | A traveller who is paying when the read closes the departure can still be double-booked, and the guide resolves it as today. [I] |
| Confidence | Medium (0.6): the window between a checkout starting and a read landing is short, but no file measures how often it bites. The booking records' count of checkouts completed after a read closed their departure (PRD-001 D28) would raise or lower it, once PRD-001 Q12 says the records keep when each departure closed; support's record keeps only those that became double-bookings. [I] |
| Check date | 2027-06-30: the booking records' count of checkouts completed after a read closed their departure (PRD-001 D28), which shows every late checkout, double-booking or not, once PRD-001 Q12 finds the records keep when each departure closed or it is built before the pilot; support's pilot record of where the other sale was made (DEC-002-C9) shows only those that became double-bookings. |

## Change log

- 2027-03-22: DEC-063 added to `links`: the traveller who pays after a close is now told. Nothing else here changes. RUN-2027-03-22-1.
- 2027-03-10: DEC-060 added to `links`, from PRD-002's grill session 1 in RUN-2027-03-10-1. DEC-060 lets a held seat be paid for after a close in release 1, as this decision does for a checkout. Nothing else here changes.
- 2026-12-21: in RUN-2026-12-21-14, on Sam Rivera's yes: the Decision adds what support's record and the booking records keep under PRD-001 D28; the Confidence names the booking records' count as what would move it, and the Check date reads that count, since support's record now shows only double-bookings. Graded none until graded again.
- 2026-12-20: written in RUN-2026-12-20-6 from grill session 1, G6, as a root decision of PRD-001 (D6).

---
id: DEC-063
type: decision
title: A traveller who pays after a close is told not to book travel yet
status: draft
station: design-review
owner: Sam Rivera
links: [PRD-002, DEC-007, DEC-060, REV-004]
sources: [factory/runs/RUN-2027-03-22-1/sam-review.md, factory/runs/RUN-2027-03-24-1/sam-answers.md, prds/PRD-002-calendar-sync-for-solo-guides.md, decisions/DEC-007-checkout-under-way-completes.md, decisions/DEC-060-held-seat-can-be-paid.md, signals/2027-03-22-engineering-price-after-design-review.md, context/personas/traveller-who-plans-around-the-trip.md, signals/2027-03-04-engineering-estimate.md]
evidence: 0.38
updated: 2027-03-24
graded: pass
light: amber
---

# A traveller who pays after a close is told not to book travel yet

## Decision

When a traveller pays a guide with a connected calendar after the departure closed, whether the calendar or the guide closed it, the confirmation page and email say: "This date has closed to new bookings. Please check with your guide before you book travel." The payment step does not change.

Decided by Sam Rivera, 2027-03-22, after the user panel's review of DES-001, with the words settled on 2027-03-24. Carried in PRD-002 D21, D25 and rule 30. It adds to DEC-007 and DEC-060, which let these travellers pay, and changes neither.

Status: held · confidence low (0.4) · check date 2027-06-30

## Context

- DEC-007 lets a checkout already under way complete, and DEC-060 lets a held seat be paid for. Until now only the guide learned of the clash. [I]
- PER-004, the traveller, raised it as a blocker: they would take the payment as confirmed and book flights (review transcript). A refund for the trip does not cover the flights. [I]

## Options

| Option | What it means | What it gives up |
|---|---|---|
| A | Say it on the confirmation page and email | The traveller has already paid when they read it [I] |
| B | Stop them before they pay | Four days of work in the payment step [E: signals/2027-03-22-engineering-price-after-design-review.md] |
| C | Say nothing in the pilot | A traveller may lose the cost of travel we could have warned them about [I] |

## The choice

Option A: "A. We cannot take someone's money, know the guide is busy and say nothing. B can wait until we see how often it happens." [E: Sam Rivera, 2027-03-22]

It takes half a day, and the build still ends on 7 May. [E: signals/2027-03-22-engineering-price-after-design-review.md]

It makes no difference who closed the date: "Yes. Same traveller, same flights." [E: Sam Rivera, 2027-03-22]

The first words said the guide "may have another booking" and to wait to hear from them. That told a traveller something about the guide's calendar, and nothing would have told them when to stop waiting. [I] The words now say only what the trip page shows, and put the question in the traveller's hands: "Better. They can ask today, and most will anyway." [E: Sam Rivera, 2027-03-24]

## Output contract

| Part | Value |
|---|---|
| Baseline | A traveller who paid after a close got the usual confirmation. [I] |
| Trade-off | Some travellers will be worried by a close that has nothing to do with them, and guides will answer more messages. [I] |
| Confidence | Low (0.4), as DEC-060 is, because that decision lets one of the two groups, those with a held seat, pay: the harm is plain, but nobody has counted how often it happens. The pilot's booking records would raise or lower it. [I] |
| Check date | 2027-06-30: booking records, for how many bookings were paid for after a close, and how many of those the guide then cancelled. |

## Change log

- 2027-03-24: the words and when they show, the trade-off and the confidence, after the grade in RUN-2027-03-22-1. RUN-2027-03-24-1.
- 2027-03-22: written in RUN-2027-03-22-1.

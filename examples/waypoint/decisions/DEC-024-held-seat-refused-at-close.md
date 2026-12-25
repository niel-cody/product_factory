---
id: DEC-024
type: decision
title: A seat held before a close cannot be paid for once it closes
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001, DEC-002, DEC-007, DEC-014, DEC-038, DEC-060]
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, context/glossary.md, factory/runs/RUN-2026-12-20-25/grill-transcript.md, factory/runs/RUN-2026-12-20-25/questions.md]
evidence: 0.36
updated: 2027-03-18
graded: pass
light: amber
---

# A seat held before a close cannot be paid for once it closes

## Decision

When a read, or a guide's leaving, closes a departure with a seat held for a traveller, paying for that seat is a new booking, which the closed departure refuses. The held seat shows as a clash at the close: to the guide and, on an outfitter account, the office; after a leaving, on the office's list. Waypoint does not tell the traveller the seat was held for; the guide does, and after a guide's leaving the office does (PRD-001 D38, `decisions/DEC-038-office-tells-the-traveller-after-a-leaving.md`).

Decided by Sam Rivera, 2026-12-21, in grill session 2, G21, knock-on effects. Carried in PRD-001 D21, rules 4 and 11 and Scope (Tell the guide of a clash).

Status: held · confidence low (0.4) · check date: the second release's pilot

## Context

- DEC-002 criterion 4, the hard floor, reads, word for word: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot." [E: decisions/DEC-002-guide-calendar-sync-verdict.md]
- The glossary's hold: "A seat a guide reserves for a named traveller without payment. Ends after 48 hours with no reminder to anyone." [E: context/glossary.md]
- A departure a busy time closed already refuses a new checkout, so paying for a held seat is refused the same way and the payment flow is unchanged. [I]

## Options

| Option | What it means | What it gives up |
|---|---|---|
| A | Payment completes, as D6, and shows as a clash | Starts a checkout on a closed departure and sells a seat after the close [I] |
| B | Refused as a new booking; the held seat shows as a clash at the close | The traveller is refused, and the guide must tell them [I] |
| C | Refused, and nobody told | The guide's promise lapses unseen [I] |

## The choice

Option B, adapted. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-20-25/grill-transcript.md`: "B. The guide tells the traveller; that's their relationship, not ours." [E: Sam Rivera, 2026-12-21]

## Output contract

| Part | Value |
|---|---|
| Baseline | Before G21, rule 4's second sentence read: "When a busy time overlaps a departure with bookings, the departure closes to new bookings where rules 2 and 3 close it, and the clash is shown to the guide and, on an outfitter account, the office." [E: factory/runs/RUN-2026-12-20-25/questions.md] No rule named a held seat. [I] |
| Trade-off | A traveller holding a seat is refused at payment and hears it from the guide, or after a leaving from the office, not from Waypoint. A held seat on a departure closed by hand is left to today's behaviour. [A] |
| Confidence | Low (0.4), no higher than DEC-014 (0.4), the leaving close it reaches; DEC-007 (0.6) holds for a checkout already started. Guides saying they never hold seats on days they might sell elsewhere would make it matter less. [I] |
| Check date | At the second release's pilot, because release 1 refuses nobody (DEC-060): Sam Rivera asks each pilot guide and each pilot outfitter's office, at its week-six read, whether a traveller was refused payment for a seat held before a close, and whether the guide, or after a leaving the office, told that traveller. Support's record of pilot double-bookings (DEC-002-C9) holds double-bookings only, so it cannot show a refused held seat. |

## Change log

- 2027-03-18: the check moves from 2027-06-30 to the second release's pilot, on Sam Rivera's yes in RUN-2027-03-18-1.
- 2027-03-10: DEC-060 added to `links`, from PRD-002's grill session 1 in RUN-2027-03-10-1. DEC-060 lets a held seat be paid for in release 1; this decision stands as notes for the second release. Nothing else here changes.
- 2026-12-22: the Check date asks whether the guide, or after a leaving the office, told the traveller (finding 9); the line of 2026-12-21 from grill session 4 reads as applied (from the sweep); RUN-2026-12-22-3, after the grade in RUN-2026-12-22-1, on Sam Rivera's yes.
- 2026-12-21: Decision and Trade-off: after a guide's leaving, the office tells the traveller, as PRD-001 D38 narrows D21, from grill session 4, G38, RUN-2026-12-21-15, on Sam Rivera's yes; DEC-038 joins links. Graded none until its re-grade.
- 2026-12-21: after the grade in RUN-2026-12-21-8, on Sam Rivera's yes in RUN-2026-12-21-11: the Decision says "Carried in", with the condition dropped, as PRD-001 now carries each place it names.
- 2026-12-21: Check date: what is read changes from support's record of double-bookings, which cannot show a refused held seat, to Sam Rivera asking the pilot guides and offices at the week-six read, as Sam Rivera noted in the review in RUN-2026-12-20-25. The date stays.
- 2026-12-21: Decision, "who held it" becomes "the seat was held for", in Sam Rivera's words from the review in RUN-2026-12-20-25, as the glossary's hold is the guide's.
- 2026-12-21: written in RUN-2026-12-20-25 from grill session 2, G21, as a root decision of PRD-001 (D21). Graded none: it goes to a grader after Sam Rivera's yes to the drafted changes.

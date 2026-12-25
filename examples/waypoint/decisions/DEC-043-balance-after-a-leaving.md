---
id: DEC-043
type: decision
title: A balance after a leaving is held or refunded by support
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001, DEC-002, DEC-007, DEC-014]
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, factory/runs/RUN-2026-12-21-15/grill-transcript.md, factory/runs/RUN-2026-12-21-14/sam-review-3.md, context/glossary.md, factory/runs/RUN-2026-12-21-14/sam-round-13.md]
evidence: 0.42
updated: 2026-12-22
graded: pass
light: amber
---

# A balance after a leaving is held or refunded by support

## Decision

When rule 11 closes a departure with bookings, the office's list shows each balance date, and the reminder after two working days repeats each working day from a week before the first. If no guide is named three working days before a balance date, support is alerted, and holds that balance where it can, or refunds it and charges it again only once a guide is named and the traveller's week under PRD-001 D49 has ended or the traveller says they are going (G56). The payment flow stays as it is (D6). Holding the balance in the payment flow itself is deferred: Sam Rivera decides it again once the finance lead says where the balance sits (PRD-001 Q15), by 26 February 2027, and if it sits outside client money, it is held before any pilot.

Decided by Sam Rivera, 2026-12-21, in grill session 4, G44, money. Carried in PRD-001 D43, rule 17, D12, Risks (Money), Dependencies, Order 4 and Q15.

Status: held, open: Q15 · confidence low (0.4) · check date 2027-02-26

## Context

- DEC-002 criterion 4, the hard floor, reads, word for word: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot." [E: decisions/DEC-002-guide-calendar-sync-verdict.md]
- The glossary's balance: "The rest of the fare. Charged 14 days before departure by default. Guides can move the due date on multi-day trips." [E: context/glossary.md]
- The glossary's deposit: "Waypoint keeps it in a client money account until the departure ends." [E: context/glossary.md]
- Round 13's example: "A guide leaves on 1 March. A booking on that guide's 20 March departure has its balance, about £160 on an average booking, charged on 6 March, though the office has named nobody." [E: factory/runs/RUN-2026-12-21-14/sam-round-13.md]
- The glossary says nothing of where the balance sits. [I]

## Options

| Option | What it means | What it gives up |
|---|---|---|
| A | Keep the payment flow as it is: the list shows each balance date, the reminder repeats from a week before the first, and support is alerted before that date | Telling does not stop the charge [I] |
| B | Hold the balance on any departure closed under rule 11 until a guide is named | A change to the payment flow, which D6 keeps out of the pilot [I] |
| C | Leave it, an accepted risk | The rest of a fare is taken for a trip nobody is named to lead [I] |

## The choice

Sam Rivera's own answer: A, plus a support step; B is deferred to Q15. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-21-14/sam-review-3.md`, as the session 4 transcript (`factory/runs/RUN-2026-12-21-15/grill-transcript.md`) records it: "My own answer: A, plus a support step. The list shows each balance date, the reminder repeats from a week before, and R10's alert goes to support before the date. If no guide is named three working days before a balance date, support holds that balance where it can, or refunds it and charges it again once a guide is named. We should not take the rest of a fare for a trip nobody is named to lead. Holding the balance in the payment flow itself (B) is the lasting fix. D6 keeps it out of the pilot, and I decide it again once finance answers L4." [E: Sam Rivera, 2026-12-21]

## Output contract

| Part | Value |
|---|---|
| Baseline | Before G44, no rule named the balance on a departure rule 11 closes, and the balance was charged on its date whether a guide was named or not. [I] |
| Trade-off | Support holds, or refunds and charges again, each balance by hand, and a balance refunded is charged again only once a guide is named and the traveller's week after being told has ended, or the traveller says they are going (D49). [I] |
| Confidence | Low (0.4), no higher than PRD-001 Q15 (0.4), which may send the balance back to the payment flow, or DEC-014 (0.4), the leaving close it follows. The finance lead's word under PRD-001 Q15, by 2027-02-26, would lower it, or raise it no higher than DEC-014 allows. [I] |
| Check date | 2027-02-26: the finance lead's word on where the balance sits (PRD-001 Q15), with which Sam Rivera decides option B again. |

## Change log

- 2026-12-22: the line of RUN-2026-12-22-3 says the Confidence went in on Sam Rivera's change to RG-11, in Sam Rivera's words (finding 4); RUN-2026-12-22-6, after the grade in RUN-2026-12-22-4, on Sam Rivera's yes.
- 2026-12-22: the Confidence names what would move it (from the sweep); RUN-2026-12-22-3, after the grade in RUN-2026-12-22-1, on Sam Rivera's change to RG-11, applied in Sam Rivera's words.
- 2026-12-22: Decision and Trade-off, from grill session 4, G56, Sam Rivera's own answer: a balance held or refunded is not charged again until the traveller's week under D49 ends or the traveller says they are going; RUN-2026-12-21-15, round 2, on Sam Rivera's yes.
- 2026-12-22: on Sam Rivera's yes in RUN-2026-12-21-15: the Decision says "Carried in", with the condition dropped, as PRD-001 now carries each place it names; Order 4 joins the places named, from Sam Rivera's change to S4-9.
- 2026-12-21: drafted in RUN-2026-12-21-15 from grill session 4, G44, as a root decision of PRD-001 (D43).

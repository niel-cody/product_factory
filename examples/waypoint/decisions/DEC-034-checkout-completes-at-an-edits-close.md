---
id: DEC-034
type: decision
title: A checkout under way at an edit's close completes
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001, DEC-002, DEC-007, DEC-023, DEC-030]
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, factory/runs/RUN-2026-12-21-15/grill-transcript.md, factory/runs/RUN-2026-12-21-14/sam-review.md, decisions/DEC-007-checkout-under-way-completes.md, factory/runs/RUN-2026-12-21-14/sam-round-11.md, factory/runs/RUN-2026-12-21-15/drafts.md, prds/PRD-001-grill.md]
evidence: 0.46
updated: 2026-12-22
graded: pass
light: amber
---

# A checkout under way at an edit's close completes

## Decision

A checkout already started when an edit to a departure closes it, on a busy time already held, completes, and its booking is a clash under rule 4, as PRD-001 D6 has it for a read's close. Waypoint's booking records count it with the checkouts completed after a read's close (D28), and PRD-001 Q12 asks whether they keep when an edit closed each departure.

Decided by Sam Rivera, 2026-12-21, in grill session 4, G34, states and timing. Carried in PRD-001 D34, rule 4, Scope (Tell the guide of a clash), Dependencies, Q12 and D28.

Status: held, open: Q12 · confidence low (0.4) · check date 2027-06-30

## Context

- DEC-002 criterion 4, the hard floor, reads, word for word: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot." [E: decisions/DEC-002-guide-calendar-sync-verdict.md]
- DEC-007 lets a checkout already started complete when a read closes the departure, because stopping it part way would change the payment flow. [E: decisions/DEC-007-checkout-under-way-completes.md]
- Round 11 put the gap as: "D20's grill line leaves it to today's behaviour, and no file says what that is." [E: factory/runs/RUN-2026-12-21-14/sam-round-11.md]
- An edit closes a departure against the busy times already held (rule 2, D20), so D6's reason reaches it, though D6's words speak only of a read. [I]

## Options

| Option | What it means | What it gives up |
|---|---|---|
| A | It completes, and its booking is a clash under rule 4; an edit's close joins D28's count and Q12 | That checkout's seat sells on a departure a busy time holds, until the guide settles the clash [I] |
| B | Engineering writes down today's behaviour first, then Sam Rivera decides | The answer waits on a behaviour no edit has today [I] |
| C | The checkout is stopped | The untouched payment flow D6 keeps [I] |

## The choice

Option A. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-21-14/sam-review.md`, as the session 4 transcript (`factory/runs/RUN-2026-12-21-15/grill-transcript.md`) records it: "A. The checkout completes and the booking is a clash under rule 4, as D6 has it for a read, and an edit's close joins D28's count and Q12. Today no edit closes a departure on a busy time, so there is no behaviour to write down first, and B only puts off the same answer. C changes the payment flow, which I turned down at D6 and D22." [E: Sam Rivera, 2026-12-21]

## Output contract

| Part | Value |
|---|---|
| Baseline | Before G34, rule 4's last sentence read: "A checkout already started when a read closes the departure completes, and its booking is a clash like any other (PRD-001 D6)." [E: factory/runs/RUN-2026-12-21-15/drafts.md] Session 2's record left a checkout under way at an edit's close to today's behaviour, as an assumption. [E: prds/PRD-001-grill.md] |
| Trade-off | That checkout's seat can sell on a departure a busy time already holds, and the guide settles the clash as after a read's close. [I] |
| Confidence | Low (0.4), no higher than DEC-030 (0.4), whose count it widens, or PRD-001 Q12 (0.4), which asks whether booking records keep an edit's close; DEC-007's own reason holds at 0.6. The week-six count would lower it, or raise it no higher than PRD-001 Q12 and DEC-030 allow. [I] |
| Check date | 2027-06-30: Waypoint's booking records, read at week six for checkouts completed after an edit closed their departure, as D28 reads them after a read's close; this assumes the records keep when an edit closed each departure, which PRD-001 Q12 asks [A]. |

## Change log

- 2026-12-22: the Confidence says the week-six count would lower it, or raise it no higher than PRD-001 Q12 and DEC-030 allow (the sweep after Sam Rivera's mover changes); RUN-2026-12-22-3, round 2, on Sam Rivera's yes.
- 2026-12-22: the Baseline's second sentence cites the grill record, which `sources` now names (finding 1); the evidence share is recounted, 6 cited, 6 inferred and 1 assumed, 0.46; RUN-2026-12-22-3, after the grade in RUN-2026-12-22-1, on Sam Rivera's yes.
- 2026-12-22: on Sam Rivera's yes in RUN-2026-12-21-15: the Decision says "Carried in", with the condition dropped, as PRD-001 now carries each place it names.
- 2026-12-21: drafted in RUN-2026-12-21-15 from grill session 4, G34, as a root decision of PRD-001 (D34).

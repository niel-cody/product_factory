---
id: DEC-052
type: decision
title: A checkout under way at a switch's close completes
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001, DEC-002, DEC-030, DEC-034, DEC-051]
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, decisions/DEC-034-checkout-completes-at-an-edits-close.md, decisions/DEC-051-switch-to-close-applies-at-once.md, factory/runs/RUN-2026-12-22-9/sam-review.md, factory/runs/RUN-2026-12-22-9/grill-transcript.md, factory/runs/RUN-2026-12-22-9/drafts-2.md]
evidence: 0.42
updated: 2026-12-22
graded: pass
light: amber
---

# A checkout under way at a switch's close completes

## Decision

A checkout already started when the office's switch from keep open to close (PRD-001 D53) closes a departure completes, and its booking is a clash under rule 4, as PRD-001 D6 has it for a read's close and D34 for an edit's. Waypoint's booking records count it with the checkouts completed after a read's or an edit's close (D28), and PRD-001 Q12 asks whether they keep when a switch closed each departure. A seat held before a switch's close is refused as rule 4 already reads, with no new line.

Decided by Sam Rivera, 2026-12-22, in writing (`factory/runs/RUN-2026-12-22-9/sam-review.md`, part 2), recorded in PRD-001's grill session 5, G61, states and timing, a branch the session's gap lens walk raised. Carried in PRD-001 D54, rule 4's last sentence, Dependencies, Q12 and D28.

Status: held, open: Q12 · confidence low (0.4) · check date 2027-06-30

## Context

- DEC-002 criterion 4, the hard floor, reads, word for word: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot." [E: decisions/DEC-002-guide-calendar-sync-verdict.md]
- DEC-034 lets a checkout already started complete when an edit closes the departure, as D6 does for a read, because stopping it part way would change the payment flow. [E: decisions/DEC-034-checkout-completes-at-an-edits-close.md]
- DEC-051 makes a switch from keep open to close, over a held busy time, close the departure at once, as an edit does. [E: decisions/DEC-051-switch-to-close-applies-at-once.md]
- A switch closes a departure against the busy times already held, as an edit does, so DEC-034's reason reaches it, though rule 4's words named only a read and an edit. [I]

## Options

| Option | What it means | What it gives up |
|---|---|---|
| A | It completes, and its booking is a clash under rule 4; a switch's close joins D28's count and Q12 | That checkout's seat sells on a departure the office chose to close, until the guide or office settles the clash [I] |
| B | Rule 4 stays as it reads, and engineering says what today's build does, under Q3 | A switch's checkout left unwritten until the estimate [I] |
| C | The checkout is stopped | The untouched payment flow D6 and D34 keep [I] |

## The choice

Option A, as recommended. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-22-9/sam-review.md`, part 2: "A. It completes, and its booking is a clash under rule 4, as D6 has it for a read and D34 for an edit. It joins D28's count and Q12." [E: Sam Rivera, 2026-12-22]

## Output contract

| Part | Value |
|---|---|
| Baseline | Before G61, rule 4's last sentence read: "A checkout already started when a read, or an edit to the departure (rule 2), closes the departure completes, and its booking is a clash like any other (PRD-001 D6, D34)." [E: factory/runs/RUN-2026-12-22-9/drafts-2.md] |
| Trade-off | That checkout's seat can sell on a departure the office chose to close, and the clash is settled as after a read's or an edit's close. [I] |
| Confidence | Low (0.4), as Sam Rivera set at G61: no higher than DEC-051 (0.4), whose close it follows, or DEC-034 (0.4), whose reason it applies, and no higher than DEC-030 (0.4), whose count it widens, or PRD-001 Q12 (0.4), which asks whether booking records keep a switch's close. The week-six count would lower it, or raise it no higher than DEC-051, DEC-034, DEC-030 and Q12 allow. [I] |
| Check date | 2027-06-30: Waypoint's booking records, read at week six for checkouts completed after a switch to close closed their departure, as D28 reads them after a read's or an edit's close; this assumes the records keep when a switch closed each departure, which PRD-001 Q12 asks [A]. |

## Change log

- 2026-12-22: written in round 2 of RUN-2026-12-22-9 from PRD-001's grill session 5, G61, as a root decision of PRD-001 (D54), on Sam Rivera's yes, with the Confidence cell on Sam Rivera's change to S5-19, applied in Sam Rivera's words. It says "Carried in" from the start, since it goes in only with the lines it names.

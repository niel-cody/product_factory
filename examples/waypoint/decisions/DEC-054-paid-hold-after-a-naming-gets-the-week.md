---
id: DEC-054
type: decision
title: A hold paid after a new guide is named is told and gets the week
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001, DEC-002, DEC-044, DEC-047, DEC-053]
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, decisions/DEC-044-booked-travellers-told-of-a-leaving.md, decisions/DEC-047-a-week-to-cancel-after-a-new-guide.md, decisions/DEC-053-reopened-hold-can-be-paid.md, factory/runs/RUN-2026-12-22-9/sam-review-2.md, factory/runs/RUN-2026-12-22-9/grill-transcript.md, factory/runs/RUN-2026-12-22-9/sam-review-3.md]
evidence: 0.57
updated: 2026-12-22
graded: pass
light: amber
---

# A hold paid after a new guide is named is told and gets the week

## Decision

When the office names a guide on a departure closed under rule 11, it also tells each traveller whose seat was held before the close and whose hold still runs, and marks the held seat as told, as it does a booking. A traveller who then pays for the seat, as PRD-001 D55 allows, keeps the mark on the booking and gets D49's week to cancel, from being told or from paying, whichever comes later.

Decided by Sam Rivera, 2026-12-22, in writing (`factory/runs/RUN-2026-12-22-9/sam-review-3.md`), recorded in PRD-001's grill session 6, G63, edges, a question Sam Rivera raised on reading session 6. Carried in PRD-001 D56, rule 17 and Dependencies.

Status: held, open: Q13, through D55 · confidence low (0.4) · check date 2027-06-30

## Context

- DEC-002 criterion 4, the hard floor, reads, word for word: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot." [E: decisions/DEC-002-guide-calendar-sync-verdict.md]
- DEC-044 has the office tell each booked traveller of the leaving and again when it names a guide, marking each booking as told. [E: decisions/DEC-044-booked-travellers-told-of-a-leaving.md]
- DEC-047 gives a booked traveller seven days from being told of a new guide to cancel for a full refund. [E: decisions/DEC-047-a-week-to-cancel-after-a-new-guide.md]
- DEC-053 lets a seat held before a close be paid for when another guide is named within its 48 hours. [E: decisions/DEC-053-reopened-hold-can-be-paid.md]
- Sam Rivera raised the gap: "Neither reaches a traveller who books by paying for a hold after the naming." [E: factory/runs/RUN-2026-12-22-9/sam-review-2.md]

## Options

| Option | What it means | What it gives up |
|---|---|---|
| Part 1 A, part 2 A | The office tells each traveller whose hold still runs at the naming and marks the held seat; the week runs from being told or paying, whichever is later | A message and a mark for the office, and a refund window support honours [I] |
| Part 1 B | Waypoint shows the new guide in the checkout before payment | The booking flow as it is, which DEC-002 criterion 4 keeps [I] |
| Part 1 A, part 2 B | The office tells and marks as in part 1 A, but the week runs from being told only, as D49 reads | Most of the week, for a traveller told days before paying [I] |
| Part 1 C, part 2 C | No telling beyond D38's refusal, and no week | The traveller who held a seat with the first guide [I] |

## The choice

A to both parts, as recommended. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-22-9/sam-review-3.md`, as the transcript has it: "A to both". [E: Sam Rivera, 2026-12-22] The lean Sam Rivera gave with the question, word for word from `factory/runs/RUN-2026-12-22-9/sam-review-2.md`: "My lean is yes to both." [E: Sam Rivera, 2026-12-22]

## Output contract

| Part | Value |
|---|---|
| Baseline | Before G63, rule 17 told and gave the week to booked travellers only, and a traveller who paid for a hold after the naming, as D55 allows, fell outside both. [E: factory/runs/RUN-2026-12-22-9/sam-review-2.md] |
| Trade-off | The office tells more travellers at a naming, and support honours a few more refunds, from a later date for those who pay after being told. [I] |
| Confidence | Low (0.4), no higher than DEC-053 (0.4), whose paid hold it follows, DEC-044 (0.4), whose telling it widens, or DEC-047 (0.4), whose week it widens. Support's read at week six would lower it, or raise it no higher than DEC-053, DEC-044 and DEC-047 allow; a no to PRD-001 Q13 ends the case with D55. [I] |
| Check date | 2027-06-30: at the week-six read, the office's lists show which held seats were marked told and later paid for, and support's refund record shows which of those travellers cancelled within the week. |

## Change log

- 2026-12-22: The choice quotes Sam Rivera's answer, "A to both", from `sam-review-3.md`, with the lean after it; the who-decided line names that file, and `sources` lists it; the evidence share is recounted, 8 cited, 6 inferred and 0 assumed, 0.57 (finding 8); RUN-2026-12-22-9, round 4, after the grade in RUN-2026-12-22-14, on Sam Rivera's yes, with The choice's full stop on Sam Rivera's change to S5-42, applied in Sam Rivera's words.
- 2026-12-22: written in round 3 of RUN-2026-12-22-9 from PRD-001's grill session 6, G63, as a root decision of PRD-001 (D56), on Sam Rivera's yes, with the options table's labels on Sam Rivera's change to S5-33, applied in Sam Rivera's words. It says "Carried in" from the start, since it goes in only with the lines it names.

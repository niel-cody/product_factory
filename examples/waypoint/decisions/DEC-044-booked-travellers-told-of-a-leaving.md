---
id: DEC-044
type: decision
title: The office tells booked travellers their guide has left
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001, DEC-002, DEC-014, DEC-024, DEC-038]
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, factory/runs/RUN-2026-12-21-15/grill-transcript.md, factory/runs/RUN-2026-12-21-14/sam-review-3.md, factory/runs/RUN-2026-12-21-14/sam-round-13.md]
evidence: 0.30
updated: 2026-12-22
graded: pass
light: amber
---

# The office tells booked travellers their guide has left

## Decision

When rule 11 closes a departure with bookings, the office tells each booked traveller that the guide has left, and tells them again when it names a guide. Its list orders those bookings with the held seats by whichever deadline comes first, a hold's end or a balance date, with the deadline on each row (G50). The office marks each booking as told on its list, and support reads the list at D43's alert: it reads a booking with no mark as not told, and tells that traveller before the first balance falls due (G55).

Decided by Sam Rivera, 2026-12-21, in grill session 4, G45, who and where. Carried in PRD-001 D44 and rule 17.

Status: held · confidence low (0.4) · check date 2027-06-30

## Context

- DEC-002 criterion 4, the hard floor, reads, word for word: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot." [E: decisions/DEC-002-guide-calendar-sync-verdict.md]
- Round 13's example: "A climber books a named guide for a multi-pitch day. The guide leaves the outfitter a month before. Nobody tells the climber, who pays the balance and passes the refund point still expecting that guide." [E: factory/runs/RUN-2026-12-21-14/sam-round-13.md]
- D38, drafted at G38, has the office tell a traveller their held seat is refused after a leaving, for the same reason. [I]

## Options

| Option | What it means | What it gives up |
|---|---|---|
| A | The office tells each booked traveller; its list puts those bookings first with each balance date; support tells any it has not reached before the first balance falls due | The office tells travellers it may not know, and support has to know whom it reached [I] |
| B | Waypoint messages each booked traveller at once when rule 11 closes the departure | D21's model for a leaving, and one message and its trigger to build [I] |
| C | Leave it to the office, with no rule | A traveller can pay the balance still expecting a guide who has left [I] |

## The choice

Option A, with the office telling travellers again when it names a guide. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-21-14/sam-review-3.md`, as the session 4 transcript (`factory/runs/RUN-2026-12-21-15/grill-transcript.md`) records it: "A. After a leaving, the traveller's relationship is with the outfitter, as I said for GS4-5. The office tells each booked traveller. Support tells anyone the office has not reached before the first balance falls due. The office should also tell them again when it names the new guide." [E: Sam Rivera, 2026-12-21]

## Output contract

| Part | Value |
|---|---|
| Baseline | Before G45, rule 11 named nobody to tell a booked traveller that the guide had left. [I] |
| Trade-off | The office sets one mark per booking by hand, and a traveller the office told but did not mark hears from support too. [I] |
| Confidence | Low (0.4), no higher than DEC-038 (0.4), whose reason it extends. The offices' and support's answers at the week-six read would lower it, or raise it no higher than DEC-038 allows. [I] |
| Check date | 2027-06-30: Sam Rivera asks each pilot outfitter's office and support, at the week-six read, whether each traveller booked on a departure a leaving closed was told before the first balance fell due, and by whom. |

## Change log

- 2026-12-22: the line of RUN-2026-12-22-3 says the Confidence went in on Sam Rivera's change to RG-12, in Sam Rivera's words (finding 4); RUN-2026-12-22-6, after the grade in RUN-2026-12-22-4, on Sam Rivera's yes.
- 2026-12-22: the Confidence names what would move it (finding 5); RUN-2026-12-22-3, after the grade in RUN-2026-12-22-1, on Sam Rivera's change to RG-12, applied in Sam Rivera's words.
- 2026-12-22: Decision, Status and Trade-off, from grill session 4: the list orders bookings with the held seats by deadline (G50), and the office marks each booking as told, which support reads (G55); Sam Rivera's answers A; RUN-2026-12-21-15, round 2, on Sam Rivera's yes.
- 2026-12-22: on Sam Rivera's yes in RUN-2026-12-21-15: the Decision says "Carried in", with the condition dropped, as PRD-001 now carries each place it names.
- 2026-12-21: drafted in RUN-2026-12-21-15 from grill session 4, G45, as a root decision of PRD-001 (D44).

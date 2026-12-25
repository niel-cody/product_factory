---
id: DEC-046
type: decision
title: A seven-day support check; payout while closed waits on Q14
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001, DEC-002, DEC-014, DEC-042]
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, factory/runs/RUN-2026-12-21-15/grill-transcript.md, factory/runs/RUN-2026-12-21-14/sam-review-3.md, context/glossary.md, factory/runs/RUN-2026-12-21-14/sam-round-13.md]
evidence: 0.40
updated: 2026-12-22
graded: pass
light: amber
---

# A seven-day support check; payout while closed waits on Q14

## Decision

Seven days before a departure still closed under rule 11 starts, support asks the office to name a guide or to cancel with a full refund. Whether the payout run skips a departure still closed under rule 11 at its start is decided with the engineering lead's answer on what the payout run reads (PRD-001 Q14), by 26 February 2027. It is a change to the payout run after the season freeze, which keeps to DEC-002 criterion 4 (G52).

Decided by Sam Rivera, 2026-12-21, in grill session 4, G47, states and timing. Carried in PRD-001 D46, rule 17, Risks (Money), Dependencies and Q14.

Status: held, open: Q14 · confidence low (0.4) · check date 2027-02-26

## Context

- DEC-002 criterion 4, the hard floor, reads, word for word: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot." [E: decisions/DEC-002-guide-calendar-sync-verdict.md]
- The glossary's payout comes "three working days after a departure ends, one payout per departure." [E: context/glossary.md]
- Round 13's example: "An office ignores its list. The departure's date passes with four booked travellers and no guide, and three working days later the payout run sends the fare less commission." [E: factory/runs/RUN-2026-12-21-14/sam-round-13.md]

## Options

| Option | What it means | What it gives up |
|---|---|---|
| A | Support asks the office, seven days before the start, to name a guide or cancel with a full refund, and no payout runs on a departure still closed under rule 11 at its start | A daily support check in the pilot, and one condition on the payout run after the season freeze [I] |
| B | The support check only, with no change to the payout run | The payout run can still pay out for a trip that did not run [I] |
| C | Leave it, an accepted risk | Travellers find no guide at the meeting point [I] |

## The choice

Option A, adapted: the support check is decided now, and the payout condition once Q14 is answered. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-21-14/sam-review-3.md`, as the session 4 transcript (`factory/runs/RUN-2026-12-21-15/grill-transcript.md`) records it: "A. Seven days before the start, support asks the office to name a guide or cancel with a full refund. No payout runs on a departure still closed under rule 11 at its start." [E: Sam Rivera, 2026-12-21]

## Output contract

| Part | Value |
|---|---|
| Baseline | Before G47, nothing but naming a guide ended rule 11's close, and nothing stopped the payout run on a departure still closed at its start. [I] |
| Trade-off | Support works a daily list of departures seven days out, and the payout condition, once decided, changes the payout run after the season freeze, which keeps to DEC-002 criterion 4, as Sam Rivera ruled at G52. [I] |
| Confidence | Low (0.4), no higher than DEC-014 (0.4), whose leaving close both the check and the payout question act on, or PRD-001 Q14 (0.4): no file says what the payout run reads. The engineering lead's answer under PRD-001 Q14, by 2027-02-26, would lower it, or raise it no higher than DEC-014 allows. [I] |
| Check date | 2027-02-26: the engineering lead's answer under PRD-001 Q14 on what the payout run reads; Sam Rivera decides the payout condition with it. |

## Change log

- 2026-12-22: the Confidence names DEC-014 as a cap beside Q14, and Q14's answer would lower it, or raise it no higher than DEC-014 allows (finding 1); RUN-2026-12-22-6, after the grade in RUN-2026-12-22-4, on Sam Rivera's yes.
- 2026-12-22: the Confidence names what would move it (finding 5); RUN-2026-12-22-3, after the grade in RUN-2026-12-22-1, on Sam Rivera's yes.
- 2026-12-22: Title, heading, Decision, Status and Trade-off: whether the payout run skips a departure still closed at its start waits on Q14, from Sam Rivera's note on S4-53, and the payout run is not part of the checkout and charges D6 keeps, from grill session 4, G52; RUN-2026-12-21-15, round 2, on Sam Rivera's yes.
- 2026-12-22: on Sam Rivera's yes in RUN-2026-12-21-15: the Decision says "Carried in", with the condition dropped, as PRD-001 now carries each place it names.
- 2026-12-21: drafted in RUN-2026-12-21-15 from grill session 4, G47, as a root decision of PRD-001 (D46).

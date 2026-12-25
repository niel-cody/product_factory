---
id: DEC-042
type: decision
title: Payout on a leaver's departure is asked before it is held
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001, DEC-002, DEC-014, DEC-017]
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, factory/runs/RUN-2026-12-21-15/grill-transcript.md, factory/runs/RUN-2026-12-21-14/sam-review.md, context/glossary.md, factory/runs/RUN-2026-12-21-14/sam-round-11.md]
evidence: 0.36
updated: 2026-12-22
graded: pass
light: amber
---

# Payout on a leaver's departure is asked before it is held

## Decision

Sam Rivera asks the engineering lead by 26 February 2027 where an outfitter departure's payout goes (PRD-001 Q14). If it follows the guide named on the departure, payout on a departure that still names a guide who has left is held until the office names another guide. Nothing changes the payout flow before that answer.

Decided by Sam Rivera, 2026-12-21, in grill session 4, G43, money. Carried in PRD-001 D42, Q14, Risks (Money) and Dependencies.

Status: held, open: Q14 · confidence low (0.4) · check date 2027-02-26

## Context

- DEC-002 criterion 4, the hard floor, reads, word for word: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot." [E: decisions/DEC-002-guide-calendar-sync-verdict.md]
- The glossary's payout: "Money sent to the guide: the fare less commission, three working days after a departure ends, one payout per departure." [E: context/glossary.md]
- Round 11 put the gap as: "if that follows the named guide, the fare goes to someone who has left the outfitter." [E: factory/runs/RUN-2026-12-21-14/sam-round-11.md]
- No file says how payout works on an outfitter account. [I]

## Options

| Option | What it means | What it gives up |
|---|---|---|
| A | Ask the engineering lead by 2027-02-26, beside Q12; hold payout on such a departure only if it follows the named guide | Nothing is held until the answer is in [I] |
| B | Hold that payout now | A change to the payout flow before anyone knows it is needed [I] |
| C | Leave it, an accepted risk | A fare can go to someone who has left the outfitter [I] |

## The choice

Option A. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-21-14/sam-review.md`, as the session 4 transcript (`factory/runs/RUN-2026-12-21-15/grill-transcript.md`) records it: "A. Ask the engineering lead where an outfitter departure's payout goes, by 26 February beside Q12, as a new open question, and hold payout on such a departure only if it follows the named guide. B touches the payout flow before we know it needs touching." [E: Sam Rivera, 2026-12-21]

## Output contract

| Part | Value |
|---|---|
| Baseline | Before G43, PRD-001 had no open question on payout, and Risks (Money) said the read changes no payout. [I] |
| Trade-off | If Q14 finds that payout follows the named guide, the hold is a change to the payout flow after the season freeze; at G52 Sam Rivera ruled that the payout run is not part of the checkout and charges D6 keeps, so the hold keeps to DEC-002 criterion 4 instead, and is still decided with Q14's answer. [I] |
| Confidence | Low (0.4), no higher than DEC-014 (0.4), whose leaving close the hold acts on, DEC-017 (0.4), whose naming of another guide ends the hold, or PRD-001 Q14 (0.4): no file says how payout works on an outfitter account. The engineering lead's answer under PRD-001 Q14, by 2027-02-26, would lower it, or raise it no higher than DEC-014 and DEC-017 allow. [I] |
| Check date | 2027-02-26: the engineering lead's answer under PRD-001 Q14. |

## Change log

- 2026-12-22: the Confidence names DEC-014 and DEC-017 as caps beside Q14, and Q14's answer would lower it, or raise it no higher than they allow (finding 1); RUN-2026-12-22-6, after the grade in RUN-2026-12-22-4, on Sam Rivera's yes.
- 2026-12-22: the Confidence names what would move it (finding 5); RUN-2026-12-22-3, after the grade in RUN-2026-12-22-1, on Sam Rivera's yes.
- 2026-12-22: Status and Trade-off, from grill session 4, G52, Sam Rivera's answer A: the payout run is not part of the checkout and charges D6 keeps; the hold is still decided with Q14; RUN-2026-12-21-15, round 2, on Sam Rivera's yes.
- 2026-12-22: on Sam Rivera's yes in RUN-2026-12-21-15: the Decision says "Carried in", with the condition dropped, as PRD-001 now carries each place it names.
- 2026-12-21: drafted in RUN-2026-12-21-15 from grill session 4, G43, as a root decision of PRD-001 (D42).

---
id: DEC-050
type: decision
title: Naming a guide already on a departure does not lift its close
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001, DEC-002, DEC-014, DEC-017, DEC-041]
sources: [prds/PRD-001-guide-calendar-sync.md, prds/RISK-001-guide-calendar-sync.md, models/MOD-001-departure-availability.md, factory/runs/RUN-2026-12-22-8/sam-review.md, factory/runs/RUN-2026-12-22-9/grill-transcript.md]
evidence: 0.45
updated: 2026-12-22
graded: pass
light: amber
---

# Naming a guide already on a departure does not lift its close

## Decision

When a departure names guides A and B and A leaves, naming B, already named on it, in A's place does not lift the close rule 11 makes. Only a guide not already named on the departure lifts it. The office names another guide, or cancels.

Decided by Sam Rivera, 2026-12-22, in writing on MOD-001 R12 (`factory/runs/RUN-2026-12-22-8/sam-review.md`), recorded in PRD-001's grill session 5, G59, safety. Carried in PRD-001 D52. No rule line changes: rule 11 already lifts the close only when the office names another guide in the leaver's place, and this reads "another" as a guide not already named on it.

Status: held · confidence low (0.4) · check date 2027-06-30

## Context

- Rule 11 reads: "A departure that still names that guide closes to new bookings until the office names another guide in that guide's place, and only that lifts the close" [E: prds/PRD-001-guide-calendar-sync.md]
- RISK-001 R28 rates the impact high: a group set for two guides is over one guide's ratio on glacier and avalanche ground. [E: prds/RISK-001-guide-calendar-sync.md]
- MOD-001's walk of INV-5, step 17, found the sources leave open whether naming B, already on the departure, in A's place lifts the close. [E: models/MOD-001-departure-availability.md]
- Naming a guide already named puts no one new in the leaver's place, so D41's safety reason holds. [I]

## Options

| Option | What it means | What it gives up |
|---|---|---|
| A | No: only a guide not already named on the departure lifts it | A quick reopen where one guide is enough [I] |
| B | Yes: any naming lifts it | D41's safety reason: a group set for two guides then sells to one [I] |
| C | Yes, once the office also lowers the maximum group size to what one guide may lead | A new step and words on a screen [I] |

## The choice

Option A, as recommended. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-22-8/sam-review.md`, part 2: "A: no, only a guide not already named lifts it". And, for grill session 5: "Naming a guide already on the departure in the leaver's place does not lift the close. A group set for two guides must not sell to one (RISK-001 R28). The office names another guide, or cancels." [E: Sam Rivera, 2026-12-22]

## Output contract

| Part | Value |
|---|---|
| Baseline | Before G59, rule 11 lifted the close when the office named "another guide in that guide's place", and no line said whether a guide already named counts. [E: prds/PRD-001-guide-calendar-sync.md] |
| Trade-off | An office whose departure needs one guide only must name another guide or cancel; it cannot reopen with the guide left. [I] |
| Confidence | Low (0.4), no higher than DEC-041 (0.4), whose safety reason it applies, DEC-014 (0.4), whose close it keeps, or DEC-017 (0.4), whose naming lifts it. The offices' answers at the week-six read would lower it, or raise it no higher than DEC-041, DEC-014 and DEC-017 allow. [I] |
| Check date | 2027-06-30: Sam Rivera asks each pilot outfitter's office, at the week-six read, whether a departure stayed closed after it named, in a leaver's place, a guide already on it. |

## Change log

- 2026-12-22: links gain DEC-002, the verdict PRD-001 honours, from RUN-2026-12-22-10, finding 4; round 2 of RUN-2026-12-22-9, on Sam Rivera's yes.
- 2026-12-22: applied in RUN-2026-12-22-9 on Sam Rivera's yes, with the full stop in The choice on Sam Rivera's change to S5-3, applied in Sam Rivera's words; "To be carried in" now reads "Carried in".
- 2026-12-22: drafted in RUN-2026-12-22-9 from PRD-001's grill session 5, G59, as a root decision of PRD-001 (D52), from MOD-001 R12 and Sam Rivera's answer in RUN-2026-12-22-8.

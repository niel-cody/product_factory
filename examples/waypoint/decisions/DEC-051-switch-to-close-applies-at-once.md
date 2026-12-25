---
id: DEC-051
type: decision
title: A switch from keep open to close applies at once
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001, DEC-002, DEC-003, DEC-023, DEC-028, DEC-052]
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, models/MOD-001-departure-availability.md, stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md, factory/runs/RUN-2026-12-22-8/sam-review.md, factory/runs/RUN-2026-12-22-9/grill-transcript.md, decisions/DEC-052-checkout-completes-at-a-switchs-close.md, stories/STORY-021-judge-held-busy-times-at-once-when-a-departure-changes.md, factory/runs/RUN-2026-12-22-22/source-check.md]
evidence: 0.42
updated: 2026-12-22
graded: pass
light: amber
---

# A switch from keep open to close applies at once

## Decision

When the office switches a departure from keep open to close while a held busy time overlaps it, the departure closes at once, against the busy times already held, as an edit does. It does not wait for the next read.

Decided by Sam Rivera, 2026-12-22, in writing on MOD-001 R14 (`factory/runs/RUN-2026-12-22-8/sam-review.md`), recorded in PRD-001's grill session 5, G60, states and timing. Carried in PRD-001 D53, rule 3's fourth sentence, and STORY-021 AC5 and E10, which STORY-010 AC8 points to by id (the story re-cut, round 4 of RUN-2026-12-22-22). A checkout under way at such a close completes, as G61 settled (PRD-001 D54; `decisions/DEC-052-checkout-completes-at-a-switchs-close.md`).

Status: held · confidence low (0.4) · check date 2027-03-05, then 2027-06-30

## Context

- DEC-002-C1 reads, word for word: "Read busy and free times only, never seat counts, event titles or attendees; the outfitter's office chooses, departure by departure, whether a busy time closes it; shared departures it leaves open are kept by hand" [E: decisions/DEC-002-guide-calendar-sync-verdict.md]
- Rule 3 reads: "The office's choice decides whether a busy time closes a departure" [E: prds/PRD-001-guide-calendar-sync.md]
- MOD-001's walk of INV-3, row 16, found 1 seat sells between the switch and the next read if the close waits for it. [E: models/MOD-001-departure-availability.md]
- The busy time is already held, so closing at once reads nothing new, D20's reason for judging an edit at once. [I]
- DEC-028 keeps a switch the other way, to keep open while a busy time holds the departure closed, from the next busy time; this decision is its counterpart and does not rest on it. [I]

## Options

| Option | What it means | What it gives up |
|---|---|---|
| A | At once, against the busy times already held, as D20 for an edit | STORY-010 AC8's next read, which changes [I] |
| B | At the next read, as STORY-010 AC8 reads | The seats that sell in between [I] |
| C | At once, and the office is told it closed | New words on a screen [I] |

## The choice

Option A, as recommended. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-22-8/sam-review.md`, part 2: "A: at once, against the busy times already held, as D20". And, for grill session 5: "When the office switches a departure from keep open to close while a held busy time overlaps it, it closes at once, as an edit does. STORY-010 AC8 and E15 gain this line." [E: Sam Rivera, 2026-12-22]

## Output contract

| Part | Value |
|---|---|
| Baseline | Before G60, STORY-010 AC8 had the office's choice hold "at the next read", and no line said when a switch to close applies over a busy time already held. [E: stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md] |
| Trade-off | STORY-010 AC8 and E15 change, and a switch to close takes the seats left on the departure off sale at once. [I] |
| Confidence | Low (0.4), no higher than DEC-003 (0.4), which gives the office the per-departure choice it switches, or DEC-023 (0.5), whose reason for an edit it applies. The engineering estimate (Q3) would lower it if judging on a switch proves costly, or raise it no higher than DEC-003 allows. [I] |
| Check date | 2027-03-05: the engineering estimate (PRD-001 Q3), read for what judging overlap at a switch costs; then 2027-06-30, when Sam Rivera asks each pilot outfitter's office, at the week-six read, whether a departure it switched to close took a booking before the next read. |

## Change log

- 2026-12-22: Decided by: "Carried in" names STORY-021 AC5 and E10, which now test the switch, and STORY-010 AC8's pointer to them, in place of STORY-010 AC8, E15 and an E23 the story held until that re-cut and no longer holds, after round 4 of the story re-cut in RUN-2026-12-22-22; `sources` gains STORY-021 and that run's source check. Drafted in round 3 of PRD-001's grill session 10 (RUN-2026-12-22-30), on Sam Rivera's yes. No ruling changes, so Green under BUILD-STATUS's decision of 2026-12-22, and the grade stands. Corrected in round 5 of RUN-2026-12-22-30, after finding 6 of the grade in RUN-2026-12-22-31: this line said the story never held E23.
- 2026-12-22: `sources` and `links` list DEC-052, which the Decision cites (finding 6); RUN-2026-12-22-9, round 4, after the grade in RUN-2026-12-22-14, on Sam Rivera's yes.
- 2026-12-22: Decision: a checkout under way at a switch's close completes, as G61 settled (PRD-001 D54, DEC-052), in place of "is G61, still open"; round 2 of RUN-2026-12-22-9, on Sam Rivera's yes.
- 2026-12-22: applied in RUN-2026-12-22-9 on Sam Rivera's yes, with the full stop in The choice on Sam Rivera's change to S5-4, applied in Sam Rivera's words; "To be carried in" now reads "Carried in".
- 2026-12-22: drafted in RUN-2026-12-22-9 from PRD-001's grill session 5, G60, as a root decision of PRD-001 (D53), from MOD-001 R14 and Sam Rivera's answer in RUN-2026-12-22-8.

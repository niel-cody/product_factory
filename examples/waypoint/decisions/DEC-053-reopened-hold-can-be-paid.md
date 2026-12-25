---
id: DEC-053
type: decision
title: A hold refused at a close can be paid if the departure reopens
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001, DEC-002, DEC-024]
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, decisions/DEC-024-held-seat-refused-at-close.md, models/MOD-001-departure-availability.md, context/glossary.md, factory/runs/RUN-2026-12-22-8/sam-review.md, factory/runs/RUN-2026-12-22-9/grill-transcript.md, factory/runs/RUN-2026-12-22-9/sam-review-2.md]
evidence: 0.58
updated: 2026-12-22
graded: pass
light: amber
---

# A hold refused at a close can be paid if the departure reopens

## Decision

A seat held before a close whose 48 hours have not run out when its departure opens again, at a read or an edit, or when the office names another guide after a leaving, can be paid for, as a new booking on an open departure. It is decided now, at low confidence, so the model station can answer MOD-001 R13; PRD-001 Q13's answer, once the adviser has read Waypoint's terms, is its check, and a no reverses it.

Decided by Sam Rivera, 2026-12-22, in writing on MOD-001 R13, choosing A in round 2 of RUN-2026-12-22-9 (`factory/runs/RUN-2026-12-22-9/sam-review-2.md`, part 2), recorded in PRD-001's grill session 6, G62, edges. Carried in PRD-001 D55, rules 4 and 11 and Q13.

Status: held, open: Q13 · confidence low (0.4) · check date 2027-02-26

## Context

- DEC-002 criterion 4, the hard floor, reads, word for word: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot." [E: decisions/DEC-002-guide-calendar-sync-verdict.md]
- DEC-024 refuses payment for a seat held before a close while the departure is closed. [E: decisions/DEC-024-held-seat-refused-at-close.md]
- A hold "Ends after 48 hours with no reminder to anyone." [E: context/glossary.md]
- MOD-001 R13 reads INV-4 against rules 4 and 11 and D21, and gives A as "yes, as a new booking on an open departure". [E: models/MOD-001-departure-availability.md]
- The model station's done-when needs every break answered by a decision, so R13 open under Q13 keeps the model from passing until 2027-02-26. [I]

## Options

| Option | What it means | What it gives up |
|---|---|---|
| A | Decide yes now, at low (0.4), with Q13's answer as its check | A rule line and a decision that a no from the terms reverses, before any pilot [I] |
| B | Keep R13 open until Q13 | The model station, and prd-to-prototype and prd-to-stories after it, until 2027-02-26 [I] |

## The choice

Option A, as recommended. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-22-9/sam-review-2.md`, part 2: "My answer: **A.** Decide R13 now, yes, at low (0.4), on my lean, with Q13's answer as its check." [E: Sam Rivera, 2026-12-22] The lean it names, given before the question was put, word for word from `factory/runs/RUN-2026-12-22-8/sam-review.md`: "My lean stays yes, since the traveller did nothing wrong." [E: Sam Rivera, 2026-12-22]

## Output contract

| Part | Value |
|---|---|
| Baseline | Before G62, rules 4 and 11 and D21 said nothing of a departure that reopens while a refused hold still has hours to run, and Q13 asked it. [E: prds/PRD-001-guide-calendar-sync.md] |
| Trade-off | If the terms end a hold when its departure closes, the rule lines and D55 are reversed by 2027-02-26, and any criterion written for D55 changes with them. [I] |
| Confidence | Low (0.4), no higher than PRD-001 Q13 (0.4), which waits on the terms, or DEC-024 (0.4), whose refusal at the close it ends at a reopen. Q13's answer, once the adviser's reading of the terms is in, would lower it, to a reversal if the terms end a hold at its close, or raise it no higher than DEC-024 allows. [I] |
| Check date | 2027-02-26: PRD-001 Q13's answer, from the adviser's reading of Waypoint's terms (Q2), which says whether a hold ends when its departure closes. |

## Change log

- 2026-12-22: The choice quotes Sam Rivera's answer from `sam-review-2.md`, part 2, with the lean after it; the who-decided line names that file, and `sources` lists it; the evidence share is recounted, 7 cited, 5 inferred and 0 assumed, 0.58 (finding 7); RUN-2026-12-22-9, round 4, after the grade in RUN-2026-12-22-14, on Sam Rivera's yes.
- 2026-12-22: written in round 2 of RUN-2026-12-22-9 from PRD-001's grill session 6, G62, as a root decision of PRD-001 (D55), from MOD-001 R13, on Sam Rivera's yes. It says "Carried in" from the start, since it goes in only with the lines it names.

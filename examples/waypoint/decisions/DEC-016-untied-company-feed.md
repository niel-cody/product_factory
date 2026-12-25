---
id: DEC-016
type: decision
title: An untied company feed is not read
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001, DEC-002]
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, factory/runs/RUN-2026-12-20-7/grill-transcript.md, factory/runs/RUN-2026-12-20-7/pending-changes.md]
evidence: 0.40
updated: 2026-12-20
graded: pass
light: green
---

# An untied company feed is not read

## Decision

A company feed tied to no guide stops being read, its busy times are deleted, and the office is told, until it is tied to a guide again.

Decided by Sam Rivera, 2026-12-20, in grill session 1, G14, edges. Carried in PRD-001 D14 and rule 12.

Status: held · confidence low (0.4) · check date 2027-02-26

## Context

- DEC-002-C7 reads, word for word: "Ask a data protection adviser what the law asks of a marketplace that holds a guide's busy times". [E: decisions/DEC-002-guide-calendar-sync-verdict.md]
- DEC-002 criterion 4, the hard floor, reads, word for word: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot." [E: decisions/DEC-002-guide-calendar-sync-verdict.md]
- Busy times tied to no guide apply to no departure (PRD-001 D4), so they protect nothing. [I]

## Options

| Option | What it means | What it gives up |
|---|---|---|
| A | Not read, its busy times deleted, the office told, until tied again | That feed protects nobody until it is tied again [I] |
| B | Still read, but it closes nothing | Holds data that protects nothing [I] |
| C | Removed, as rule 7 | The office connects it again to tie it [I] |

## The choice

Option A. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-20-7/grill-transcript.md`: "G14: A. An untied company feed stops being read, its busy times are deleted, and the office is told, until it's tied to a guide again. Queue the changes, before and after, with the next question; don't apply them until I've seen them." [E: Sam Rivera, 2026-12-20]

## Output contract

| Part | Value |
|---|---|
| Baseline | Before G14, the Rules list ended at rule 11, and the change that added rule 12 says so: "Before: the Rules list ends at rule 11." [E: factory/runs/RUN-2026-12-20-7/pending-changes.md] |
| Trade-off | An untied company feed protects nobody until the office ties it to a guide again. [I] |
| Confidence | Low (0.4), no higher than DEC-005 (0.4), whose tie it rests on. The adviser's answer under Q2 would raise or lower it. [I] |
| Check date | 2027-02-26: the data protection adviser's answer under PRD-001 Q2, read against rule 12. |

## Change log

- 2026-12-20: written in RUN-2026-12-20-7 from grill session 1, G14, as a root decision of PRD-001 (D14).

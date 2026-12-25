---
id: RUN-2027-07-01-2
type: run
title: Grade the pilot review and the reversal of DEC-008
status: draft
station: measure
owner: Sam Rivera
links: [MET-001, DEC-065, DEC-008, DEC-012, PRD-002]
sources: [record/MET-001-calendar-sync-pilot-review.md, decisions/DEC-065-tentative-times-stay-on-sale.md, decisions/DEC-008-tentative-and-all-day-times-close.md, decisions/DEC-012-overlap-on-real-moments.md]
updated: 2027-07-01
graded: fail
light: red
---

# Grade the pilot review and the reversal of DEC-008

## Asked
Grade two pieces of work, one grade file each. MET-001 is the work of `metrics-review`. DEC-065, with everything it changed, is the work of `decision-log`.

## Station
measure for MET-001, and read-back for DEC-065. Skill: verify-before-send, as grader, run by one agent that made neither.

## Inputs passed
- MET-001: `record/MET-001-calendar-sync-pilot-review.md`, with the exports in `record/metrics/` and `factory/runs/RUN-2027-06-30-1/numbers.md`
- DEC-065: `decisions/DEC-065-tentative-times-stay-on-sale.md`, with `impact.md`, `pending-changes.md` and `sam-answers.md` in `factory/runs/RUN-2027-07-01-1/`
- As now amended: `decisions/DEC-008-tentative-and-all-day-times-close.md` and `decisions/DEC-012-overlap-on-real-moments.md`
- done_when: as in `factory/line.yaml`

## Gate
- Action class of the station's write: write-workspace-draft
- Frontmatter above: the stricter of the two grades. MET-001 passed, and the reversal failed

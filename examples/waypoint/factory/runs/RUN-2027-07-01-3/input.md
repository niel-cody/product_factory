---
id: RUN-2027-07-01-3
type: run
title: Regrade the reversal, and grade PRD-002's amendments
status: draft
station: read-back
owner: Sam Rivera
links: [DEC-065, DEC-012, MET-001, PRD-002, MOD-002, RISK-002]
sources: [factory/runs/RUN-2027-07-01-2/grader-reversal.md, factory/runs/RUN-2027-07-01-2/grader-measure.md, factory/runs/RUN-2027-07-01-1/sam-answers.md]
updated: 2027-07-01
graded: pass
light: amber
---

# Regrade the reversal, and grade PRD-002's amendments

## Asked
First, say whether the eight findings of RUN-2027-07-01-2 are closed, and whether the rework broke anything. Second, grade PRD-002 on its amendments of 2027-05-09, 2027-05-11 and 2027-07-01 only.

## Station
read-back for the regrade, and grill for PRD-002. Skill: verify-before-send, as grader. The same agent graded RUN-2027-07-01-2. It made none of the work.

## Inputs passed
- The regrade: `decisions/DEC-065-tentative-times-stay-on-sale.md`, `decisions/DEC-012-overlap-on-real-moments.md`, `record/MET-001-calendar-sync-pilot-review.md`, and `impact.md` and `pending-changes.md` in `factory/runs/RUN-2027-07-01-1/`
- PRD-002: `prds/PRD-002-calendar-sync-for-solo-guides.md`, with the owner's answers in `factory/runs/RUN-2027-05-08-1/`, `factory/runs/RUN-2027-05-10-1/` and `factory/runs/RUN-2027-07-01-1/`
- done_when: as in `factory/line.yaml`

## Gate
- Action class of the station's write: write-workspace-draft
- Light above: Amber, the stricter of the two. PRD-002 is approved, so any next change to it is `amend-approved-artifact`

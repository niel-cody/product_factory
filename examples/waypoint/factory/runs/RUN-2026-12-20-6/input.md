---
id: RUN-2026-12-20-6
type: run
title: IDEA-002 at station grill
status: draft
station: grill
owner: Sam Rivera
links: [IDEA-002, PRD-001]
sources: [prds/PRD-001-guide-calendar-sync.md, factory/line.yaml, factory/reversibility.yaml, factory/runs/RUN-2026-12-20-5/outputs.md]
updated: 2026-12-20
graded: fail
light: red
---

# IDEA-002 at station grill

## Asked
Sam Rivera, 20 December 2026: "Approved. Fix the three minors as the grill's first edits, and move on to the grill."

## Stop switch
`factory/STOP` is absent. Checked before this station.

## Board

| Station | Mark | Artifact |
|---|---|---|
| signal | done | IDEA-002 |
| research | done | RES-002 |
| verdict | done (Go) | DEC-002 |
| prd | done | PRD-001 (graded pass in RUN-2026-12-20-5, approved by Sam Rivera) |
| grill | missing | none: no `PRD-001-grill` in `prds/` |
| model | missing (optional, run_if read once the grill is done) | |
| prototype | missing | |
| design-review | missing | |
| stories | missing | |
| test-basis | missing | |
| ready | missing | |
| build | missing | |
| verify | missing | |
| launch | missing | |
| measure | missing | |
| read-back | missing | |

Pick: grill. It is the first station not done or skipped, and its one need, prd, is done.

## Station
grill (stage define), skill grill-me, mode prd.

## Inputs passed
- idea: IDEA-002, `ideas/IDEA-002-guide-calendar-sync.md`
- needs: prd, `prds/PRD-001-guide-calendar-sync.md`
- done_when: as in `factory/line.yaml` for station grill: "grill record has no open branches and every answer is reflected in the amended PRD"
- workspace: `examples/waypoint/`

## How it runs
This client cannot start sub-agents, so grill-me runs in this session. Each question goes to Sam Rivera through the coordinator, one at a time. The grader is a separate pass and is not run in this session.

## Gate
- Writing the grill record and run files: write-workspace-draft, Green.
- Amending PRD-001, which Sam Rivera approved: amend-approved-artifact, Amber. The three minors from RUN-2026-12-20-5 were applied at Sam Rivera's word before G1. Every other change is shown before and after and waits for a yes.
- Autonomy level: 1.

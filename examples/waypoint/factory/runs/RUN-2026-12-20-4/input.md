---
id: RUN-2026-12-20-4
type: run
title: Rework of PRD-001 after the first grade
status: draft
station: prd
owner: Sam Rivera
links: [IDEA-002, PRD-001, RUN-2026-12-20-3]
sources: [prds/PRD-001-guide-calendar-sync.md, factory/runs/RUN-2026-12-20-3/grader.md, factory/line.yaml, factory/reversibility.yaml]
updated: 2026-12-20
graded: fail
light: red
---

# Rework of PRD-001 after the first grade

## Asked
"Rework it with the findings.", Sam Rivera, 20 December 2026, after the fail in RUN-2026-12-20-3.

## Stop switch
`factory/STOP` is absent. Checked before this station.

## Board

| Station | Mark | Artifact |
|---|---|---|
| signal | done | IDEA-002 |
| research | done | RES-002 |
| verdict | done (Go) | DEC-002 |
| prd | in progress (graded fail in RUN-2026-12-20-3) | PRD-001 |
| grill and every later station | missing | |

Pick: prd, rework with the last findings, as the station-picking reference sets out for a fail.

## Station
prd (stage define), skill write-prd. `also_if` read as yes in RUN-2026-12-20-3; `risk-register` is not installed, and Sam Rivera agreed there that write-prd's Risks stand-in runs in its place.

## Inputs passed
- The failed run: `factory/runs/RUN-2026-12-20-3/`, its grade in `grader.md`: two majors and five minors, all to be fixed.
- The output: `prds/PRD-001-guide-calendar-sync.md`
- done_when: as in `factory/line.yaml` for station prd
- workspace: `examples/waypoint/`

## How it ran
This client cannot start sub-agents, so write-prd ran in this session. The fresh grader is a separate pass and is not run in this session.

## Gate
- Action class: write-workspace-draft (a draft PRD no person has approved, a track record row and run files). Green.
- Autonomy level: 1.

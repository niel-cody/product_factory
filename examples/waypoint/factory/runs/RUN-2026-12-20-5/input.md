---
id: RUN-2026-12-20-5
type: run
title: Second rework of PRD-001 after the second grade
status: draft
station: prd
owner: Sam Rivera
links: [IDEA-002, PRD-001, RUN-2026-12-20-4]
sources: [prds/PRD-001-guide-calendar-sync.md, factory/runs/RUN-2026-12-20-4/grader.md, factory/line.yaml, factory/reversibility.yaml]
updated: 2026-12-20
graded: pass
light: green
---

# Second rework of PRD-001 after the second grade

## Asked
Sam Rivera, 20 December 2026, after the fail in RUN-2026-12-20-4: "Rule 5 wins. While the feed reads busy, nobody reopens the departure, the office included. Give the office its own words saying why and what to do: ask the guide to clear the busy time in their calendar. Rework it."

## Stop switch
`factory/STOP` is absent. Checked before this station.

## Board

| Station | Mark | Artifact |
|---|---|---|
| signal | done | IDEA-002 |
| research | done | RES-002 |
| verdict | done (Go) | DEC-002 |
| prd | in progress (graded fail in RUN-2026-12-20-4) | PRD-001 |
| grill and every later station | missing | |

Pick: prd, rework with the last findings and Sam Rivera's ruling.

## Station
prd (stage define), skill write-prd, on the Risks stand-in for `risk-register` that Sam Rivera agreed in RUN-2026-12-20-3.

## Inputs passed
- The failed run: `factory/runs/RUN-2026-12-20-4/`, its grade in `grader.md`: one major and four minors, all to be fixed, plus a sweep of the whole PRD for rules or rows that give opposite results for one case, and for `[E]` lines that cite a summary or a line their file labels `[I]` or `[A]`.
- The output: `prds/PRD-001-guide-calendar-sync.md`
- done_when: as in `factory/line.yaml` for station prd
- workspace: `examples/waypoint/`

## How it ran
This client cannot start sub-agents, so write-prd ran in this session. The fresh grader is a separate pass and is not run in this session.

## Gate
- Action class: write-workspace-draft. Green.
- Autonomy level: 1.

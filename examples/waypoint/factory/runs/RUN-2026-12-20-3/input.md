---
id: RUN-2026-12-20-3
type: run
title: IDEA-002 at station prd
status: draft
station: prd
owner: Sam Rivera
links: [IDEA-002, DEC-002, RES-002]
sources: [ideas/IDEA-002-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, research/RES-002-guide-calendar-sync.md, factory/line.yaml, factory/reversibility.yaml, factory/runs/RUN-2026-12-20-2/outputs.md]
updated: 2026-12-20
graded: fail
light: red
---

# IDEA-002 at station prd

## Asked
"Run the line on IDEA-002 in examples/waypoint", Sam Rivera, 20 December 2026.

## Stop switch
`factory/STOP` is absent. Checked before this station.

## Board

Built from frontmatter alone, by the rules in run-the-line's station-picking reference.

| Station | Mark | Artifact |
|---|---|---|
| signal | done | IDEA-002 (graded pass, station signal) |
| research | done | RES-002 (graded pass, station research) |
| verdict | done (Go) | DEC-002 (graded pass, approved; its Amber change was approved and applied in RUN-2026-12-20-2, and nothing waits) |
| prd | missing | none: `prds/` is empty |
| grill | missing | |
| model | missing (optional, run_if read later) | |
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

Pick: prd. It is the first station not done or skipped, and its one need, verdict, is done.

Chain note. IDEA-002 links IDEA-001, CTX-002, RES-002 and DEC-002. RES-002 and DEC-002 link IDEA-002 and CTX-002, so both are in the chain. The walk stops at IDEA-001, a second idea, so DEC-001 does not join.

`proceed_if` on verdict ("verdict is Go"), read from DEC-002's recommendation: "**Go, confidence medium (0.55).** Write the PRD for IDEA-002 now, for a read of busy and free times only". It reads Go, so the line proceeds.

## Station
prd (stage define), skill write-prd, with `also: [risk-register]`.

`also_if` ("the idea touches money, health, personal data, safety or regulation") read as yes, from DEC-002's evidence item 15: "Reading a guide's calendar means holding data about their other clients, and no signal or context file says what the law asks of holding a guide's busy times". That is personal data and regulation.

`risk-register` is not installed: `skills/` holds no such folder. The chief does not fill that gap. write-prd's own step 5 names this case: until `risk-register` exists, the PRD's Risks section stands in for it, with each touch point named and a register row for the review carrying an owner, a date and what it blocks. Whether to run the station on that stand-in is put to Sam Rivera in `outputs.md`.

## Inputs passed
- idea: IDEA-002, `ideas/IDEA-002-guide-calendar-sync.md`
- needs: verdict, `decisions/DEC-002-guide-calendar-sync-verdict.md`
- done_when: as in `factory/line.yaml` for station prd: "PRD has problem, users, goals and success metrics, scope and non-scope, rules, and open questions, and links to the idea and verdict"
- workspace: `examples/waypoint/`

## How it ran
This client cannot start sub-agents, so write-prd ran in this session, after the routing above was closed. It ran steps 1 to 3 (find the idea, ground it, show the outline) and paused there, because step 3 waits for the person to confirm or correct the frame before any drafting. The outline is in `factory/runs/RUN-2026-12-20-3/outline.md`.

Sam Rivera answered on 20 December 2026, and write-prd then ran steps 4 to 7 on that answer: the outline confirmed with the headline on the pilot guides and the platform-wide rate as a second measure, and the station run without `risk-register` on write-prd's own stand-in. Both answers are quoted word for word under What this PRD decides in PRD-001. The grader must be a separate pass and is not run in this session.

## Gate
- Action class of the station's writes: write-workspace-draft (a draft PRD, the PRD id in IDEA-002's links with a change log line, IDEA-002 being a draft no person has approved, a track record row and run files). Green.
- Autonomy level: 1. Stop after this station and show the result.

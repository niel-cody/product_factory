---
id: RUN-2026-12-20-2
type: run
title: IDEA-002 at station verdict
status: draft
station: verdict
owner: Sam Rivera
links: [IDEA-002, RES-002]
sources: [ideas/IDEA-002-guide-calendar-sync.md, research/RES-002-guide-calendar-sync.md, factory/line.yaml, factory/reversibility.yaml]
updated: 2026-12-20
graded: pass
light: amber
---

# IDEA-002 at station verdict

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
| verdict | missing | none for IDEA-002 (see the chain note) |
| prd | missing | |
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

Pick: verdict. It is the first station not done or skipped, and its one need, research, is done.

Chain note. IDEA-002 links IDEA-001, CTX-002 and RES-002. RES-002 links IDEA-002 and CTX-002, so it is in the chain. The walk stops at IDEA-001, a second idea, so DEC-001 (which links only IDEA-001 and CTX-002) does not join this chain. No verdict artifact links IDEA-002, so verdict is missing.

## Station
verdict (stage discover), skill idea-to-verdict. The station has no `also` or `also_if` skills. Its `proceed_if` ("verdict is Go") is read once the decision exists, before any later station.

## Inputs passed
- idea: IDEA-002, `ideas/IDEA-002-guide-calendar-sync.md`
- needs: research, `research/RES-002-guide-calendar-sync.md`
- done_when: as in `factory/line.yaml` for station verdict: "council verdict of Go, Not yet or No is recorded as a decision with the output contract, and the idea links to it"
- workspace: `examples/waypoint/`

## How it ran
This client cannot start sub-agents, so idea-to-verdict ran in this session, after the routing above was closed. The grader must be a separate pass and is not run in this session.

## Gate
- Action class of the station's writes: write-workspace-draft (a draft decision, the Verdict section and decision link on IDEA-002, which is a draft no person has approved, a track record row and run files). Green.
- Autonomy level: 1. Stop after this station and show the result.

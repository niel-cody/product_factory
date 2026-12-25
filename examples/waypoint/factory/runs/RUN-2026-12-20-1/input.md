---
id: RUN-2026-12-20-1
type: run
title: IDEA-002 at station research
status: draft
station: research
owner: Sam Rivera
links: [IDEA-002]
sources: [ideas/IDEA-002-guide-calendar-sync.md, factory/line.yaml, factory/reversibility.yaml]
updated: 2026-12-20
graded: pass
light: green
---

# IDEA-002 at station research

## Asked
"Run the line on IDEA-002 in examples/waypoint", Sam Rivera, 20 December 2026.

## Stop switch
`factory/STOP` is absent. Checked before this station.

## Board

Built from frontmatter alone, by the rules in run-the-line's station-picking reference.

| Station | Mark | Artifact |
|---|---|---|
| signal | done | IDEA-002 (graded pass, station signal) |
| research | missing | none: `research/` holds no brief |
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

Pick: research. It is the first station not done or skipped, and its one need, signal, is done.

Chain note. IDEA-002 links IDEA-001 and CTX-002, and IDEA-001 links DEC-001, so the chain rule pulls IDEA-001 (type idea, station signal) and DEC-001 (type verdict) into IDEA-002's chain. Neither is counted for IDEA-002: IDEA-002's own text says IDEA-001 is a different problem and is not merged, and DEC-001 links only IDEA-001 and CTX-002 and is titled for private group departures. This does not change today's pick, since research comes before verdict. It will matter at the verdict station, where the chief will not count DEC-001 as IDEA-002's verdict.

## Station
research (stage discover), skill research-brief. The station has no `also` or `also_if` skills.

## Inputs passed
- idea: IDEA-002, `ideas/IDEA-002-guide-calendar-sync.md` (the output of signal, its one need)
- done_when: as in `factory/line.yaml` for station research: "brief covers five perspectives, every claim is cited and labelled, gaps are named, and the idea links to it"
- workspace: `examples/waypoint/`

## How it ran
This client cannot start sub-agents, so research-brief ran in this session, after the routing above was closed. The grader must be a separate pass and is not run in this session.

## Gate
- Action class of the station's writes: write-workspace-draft (a draft brief, a link from IDEA-002, which is a draft not approved by a person, a track record row and run files). Green.
- Autonomy level: 1. Stop after this station and show the result.

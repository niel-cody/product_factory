---
id: RUN-2026-12-20-25
type: run
title: PRD-001 at station grill, session 2
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001, PRD-001-grill, MOD-001, RISK-001, RUN-2026-12-20-24, RUN-2026-12-20-22]
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, models/MOD-001-departure-availability.md, prds/RISK-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, decisions/DEC-020-prd-001-story-rulings.md, context/strategy.md, context/glossary.md, factory/runs/RUN-2026-12-20-24/outputs.md, factory/runs/RUN-2026-12-20-22/outputs.md]
updated: 2026-12-21
graded: none
light: amber
---

# PRD-001 at station grill, session 2

## Asked
"Grill PRD-001 on what the domain model and the risk register raised, so the model can close.", Sam Rivera, through the coordinator of the line.

## Stop switch
`factory/STOP` is absent. Checked before this station.

## Station
grill (stage define), skill grill-me, mode prd. A second session on PRD-001: session 1 (G1 to G17) closed in RUN-2026-12-20-6 to RUN-2026-12-20-8. The folder keeps the id the coordinator gave it, RUN-2026-12-20-25, though the work runs on 21 December.

## Inputs passed
- PRD: `prds/PRD-001-guide-calendar-sync.md`, at approved, graded pass.
- Grill record: `prds/PRD-001-grill.md`, session 1; this run adds `## Session 2`.
- Domain model: `models/MOD-001-departure-availability.md`, its Reconciliation rows R1 to R9, all open, each needing a decision before the model can close.
- Risk register: `prds/RISK-001-guide-calendar-sync.md`, R1 to R3, high impact with no control, each waiting for Sam Rivera to choose a control or accept the risk.
- The stories in `stories/` the answers may touch, all approved.
- Read as the person's queue, not as evidence: `factory/runs/RUN-2026-12-20-24/outputs.md` (drafted options and before and after text for R1 to R9) and `factory/runs/RUN-2026-12-20-22/outputs.md` (RISK-001's waiting list).
- done_when, station grill in `factory/line.yaml`: "grill record has no open branches and every answer is reflected in the amended PRD".

## How it runs
The doer writes the questions in order into `questions.md` and stops. Sam Rivera answers through the coordinator. The answers, the decisions and every drafted change follow in the second half; the grill record and the decisions then go to a separate grader.

## Gate
- Writing the questions, the grill record, the transcript and decision files: write-workspace-draft, Green.
- Amending PRD-001, the stories and the glossary, each approved: amend-approved-artifact, Amber. Each change is shown before and after in `outputs.md` and waits for Sam Rivera's yes to that exact change.
- MOD-001 and RISK-001 are drafts; their rows are drafted with the rest and applied only once the decision they cite is in PRD-001.

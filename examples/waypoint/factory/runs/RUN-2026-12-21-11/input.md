---
id: RUN-2026-12-21-11
type: run
title: Rework of grill session 2 on PRD-001 after two failed grades
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001, PRD-001-grill, RUN-2026-12-20-25, RUN-2026-12-21-8-grade, RUN-2026-12-21-9-grade]
sources: [factory/runs/RUN-2026-12-21-8/grader.md, factory/runs/RUN-2026-12-21-9/grader.md, factory/runs/RUN-2026-12-20-25/outputs.md, prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md]
updated: 2026-12-21
graded: none
light: amber
---

# Rework of grill session 2 on PRD-001 after two failed grades

## Asked
Rework the outputs of grill session 2 (RUN-2026-12-20-25) after two grades failed, red: draft every finding as an item, sweep every file for each class of fault the grades name, put the Confirmation last in both sessions of the grill record, and draft nothing as applied. Sam Rivera approved every text these items change, so each waits for Sam Rivera's yes. Through the coordinator of the line.

## Why
- `factory/runs/RUN-2026-12-21-8/grader.md`: DEC-021 to DEC-032, fail, red. Two majors (DEC-030's confidence above PRD-001 Q12; DEC-028's check date reads a record that cannot show its case) and 17 minors, among them "To be carried ... once Sam Rivera says yes" in all twelve files.
- `factory/runs/RUN-2026-12-21-9/grader.md`: PRD-001, the grill record, the glossary and DEC-020, fail, red. One major (PRD-001 D21's assumption with no `[A]`) and four minors, with a note on RISK-001 R9.
- grill-me step 8 now asks for the confidence check on drafts before the person sees them, a test of each check date's source, and "to be carried" lines rewritten once applied.

## Stop switch
`factory/STOP` is absent. Checked before this run.

## Station
grill (stage define), skill grill-me, mode prd, step 8's rework. No new question is asked; nothing is applied.

## Outputs
- `factory/runs/RUN-2026-12-21-11/drafts.md`: R7-1 to R7-41, each with its full before and after.
- `factory/runs/RUN-2026-12-21-11/sam-round-7.md`: the items, one line each, for Sam Rivera's answer.
- `factory/runs/RUN-2026-12-21-11/audit.md`: the sweep, the confidence check on the drafts, and the label audit of every label the drafts add or change.

## Not touched
DEC-001, DEC-002, DEC-033, IDEA-001, REV-001, REV-002, RUN-2026-12-21-7 and RUN-2026-12-21-10. Nothing is graded, committed or pushed.

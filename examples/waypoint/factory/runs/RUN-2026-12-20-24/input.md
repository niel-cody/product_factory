---
id: RUN-2026-12-20-24
type: run
title: PRD-001 at station model, rework
status: draft
station: model
owner: Sam Rivera
links: [PRD-001, PRD-001-grill, MOD-001, RUN-2026-12-20-23, RUN-2026-12-20-23-grade, RUN-2026-12-20-24-audit]
sources: [factory/runs/RUN-2026-12-20-23/grader.md, factory/runs/RUN-2026-12-20-23/outputs.md, models/MOD-001-departure-availability.md, prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, context/glossary.md, decisions/DEC-002-guide-calendar-sync-verdict.md, decisions/DEC-007-checkout-under-way-completes.md, decisions/DEC-020-prd-001-story-rulings.md, stories/STORY-002-judge-overlap-at-the-edges-of-a-departure.md, stories/STORY-003-keep-a-busy-departure-closed-until-the-calendar-frees-it.md, stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md, stories/STORY-013-close-a-leaving-guides-departures-until-another-is-named.md, stories/STORY-019-keep-the-pilot-counts-for-each-guide.md]
updated: 2026-12-20
graded: none
light: green
---

# PRD-001 at station model, rework

## Asked
"Model PRD-001 before we design it.", Sam Rivera, 20 December 2026. MOD-001 failed its grade in RUN-2026-12-20-23 (`factory/runs/RUN-2026-12-20-23/grader.md`: GRADE fail, LIGHT red), so this run reworks it, as the run record's rule for a fail says: a new folder that links the failed run, every finding fixed, then a sweep of the whole model for each kind of fault the grade named.

## Stop switch
`factory/STOP` is absent. Checked before this station.

## Station
model (stage define), skill domain-model, `enabled: false` in `factory/line.yaml`; run alone at the person's request, as in RUN-2026-12-20-23.

## Inputs passed
- The failed model: `models/MOD-001-departure-availability.md`, set to `graded: fail`, `light: red` from RUN-2026-12-20-23's grade before this rework started.
- The grade: one blocker, two majors, four minors, and five assumptions to state.
- The sources RUN-2026-12-20-23 read: PRD-001 at approved, its grill record, DEC-002 to DEC-019, DEC-020's story rulings, STORY-001 to STORY-019.

## Order of work
1. Blocker: the INV-2 walk settled a silence itself (when overlap is judged again after a departure is edited). Raise it as R8, with question, options and a recommended answer, and walk it in INV-3.
2. Major, numbers: INV-3 row 6, "Start < 13:00", reads both yes.
3. Major, done when: R1 to R8 stay open. Nothing here answers them; each goes to Sam Rivera under "Waiting for the person" in `outputs.md`, for a grill session.
4. Minors: DEC-020 in links; the part-read line pointed to Q3 as an assumption; R6 reads STORY-010 AC8; a held seat in the INV-4 person-changes walk, and R3 widened to the leaving close.
5. Sweep, every kind of fault the grade named: any other place the model closes a gap by its own reading, and every count.
6. Recount the labels and the pairs, run the workspace check, set MOD-001 back to `graded: none` for a fresh grader.

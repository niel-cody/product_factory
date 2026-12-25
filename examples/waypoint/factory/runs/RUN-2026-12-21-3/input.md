---
id: RUN-2026-12-21-3
type: run
title: Rework of the pronoun correction after its fail grade
status: draft
station: none
owner: Sam Rivera
links: [RUN-2026-12-21-1, RUN-2026-12-21-1-grade, RUN-2026-12-21-1-correction, PRD-001]
sources: [factory/runs/RUN-2026-12-21-1/grader.md, factory/runs/RUN-2026-12-21-1/correction.md, factory/runs/RUN-2026-12-21-1/outputs.md, prds/PRD-001-guide-calendar-sync.md, .factory/config.yaml]
updated: 2026-12-21
graded: pass
light: amber
---

# Rework of the pronoun correction after its fail grade

## Asked
The coordinator, 21 December 2026, for Sam Rivera: rework RUN-2026-12-21-1 after its grade, `factory/runs/RUN-2026-12-21-1/grader.md` (GRADE fail, LIGHT red: one major, four minors), in this new folder, following log-correction's steps 4 to 6. Draft for Sam Rivera the major (a fourth let-through in the pronoun check and a config key documented in start-here, neither shown) and minors 2, 4 and 5, each as before and after; note minor 3 in this run's record; then stop, with every question under "Waiting for the person" in `outputs.md`. Apply nothing outside this folder.

## Stop switch
`factory/STOP` is absent.

## Station
None on the line. `log-correction` is a job skill run alone, so `station: none`. The rework goes in a new folder, as `skills/run-the-line/references/run-record.md`, After the grade, sets out. RUN-2026-12-21-2 is another run's folder, so this one is RUN-2026-12-21-3.

## Skill
`skills/log-correction/SKILL.md` steps 4 to 6, with `references/correction-line.md`. Also read: `scripts/lib/workspace.mjs`, `checkPronouns`, as committed in 124cf2f; `skills/start-here/references/workspace.md`, the paragraph beginning "Optional, any mode: `pronouns`"; `skills/prd-to-stories/references/corrections.md`; PRD-001's change log.

## Inputs passed
- The grade: `factory/runs/RUN-2026-12-21-1/grader.md`.
- The graded output: `factory/runs/RUN-2026-12-21-1/correction.md`, left as it is; its Step 5 holds Sam Rivera's 14 answers word for word.
- The files the findings name, as they stand after commit 124cf2f.

## Gate
- Drafting in this folder: write-workspace-draft, Green.
- The check's fourth case, the start-here paragraph, a skill log's lines and preamble: changes to the factory, the default class, Amber.
- PRD-001's change log line: PRD-001 is approved, so amend-approved-artifact, Amber.
- Nothing is applied; each draft waits for Sam Rivera's yes to that exact text.
- Autonomy level: 1.

## Not done here
- `correction.md` in RUN-2026-12-21-1 is not edited, as the coordinator asked, so its frontmatter still reads `graded: none`, `light: amber`. The run record's rule copies a fail into the output's frontmatter (`graded: fail`, `light: red`); that copy is left to the coordinator.

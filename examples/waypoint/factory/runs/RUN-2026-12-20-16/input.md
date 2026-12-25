---
id: RUN-2026-12-20-16
type: run
title: Rework of the PRD-001 stories after the set grade failed
status: draft
station: stories
owner: Sam Rivera
links: [IDEA-002, PRD-001, RUN-2026-12-20-15, RUN-2026-12-20-15-grade, RUN-2026-12-20-16-source-check, RUN-2026-12-20-16-audit]
sources: [factory/runs/RUN-2026-12-20-15/grader.md, prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, decisions/DEC-020-prd-001-story-rulings.md, context/glossary.md]
updated: 2026-12-20
graded: none
light: green
---

# IDEA-002 at station stories: rework after the failed set grade

## Asked
The coordinator, 20 December 2026: "The story set grade failed with a red light: 3 majors, 13 minors and no blockers." Rework in this new folder, as run-the-line sets out: fix the three majors and all 13 minors, run `count-words.mjs` on the stories folder until it exits 0, then the self-audit and the workspace check. A second fail stops and goes to Sam Rivera.

## Board
- IDEA-002 · station stories · 19 stories, `status: draft`, `graded: none` · the set grade in RUN-2026-12-20-15 failed, Red.

## Station
stories, skill prd-to-stories, rework of every finding in `factory/runs/RUN-2026-12-20-15/grader.md`, then a sweep of the whole set for each kind of fault the grade named.

## Gate
Green: the stories, DEC-020's notes and the track record are `write-workspace-draft`. Autonomy level 1. No story was split, so no new story needs a first and second check.

## Inputs passed
- failed run: `factory/runs/RUN-2026-12-20-15/`, its grade `grader.md`
- stories: `stories/STORY-001` to `STORY-019`
- needs: `prds/PRD-001-guide-calendar-sync.md`, `prds/PRD-001-grill.md`, `decisions/DEC-020-prd-001-story-rulings.md`, `context/glossary.md`
- workspace: the workspace root

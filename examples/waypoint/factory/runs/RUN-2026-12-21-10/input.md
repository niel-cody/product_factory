---
id: RUN-2026-12-21-10
type: run
title: Rework of DEC-033 and its impact list after the grade
status: draft
station: signal
owner: Sam Rivera
links: [DEC-033, RUN-2026-12-21-7, RUN-2026-12-21-7-grade]
sources: [factory/runs/RUN-2026-12-21-7/grader.md, factory/runs/RUN-2026-12-21-7/sam-review-4.md, factory/runs/RUN-2026-12-21-7/impact.md, factory/runs/RUN-2026-12-21-7/pending-changes.md, decisions/DEC-033-tag-now-decide-on-the-named-yes-test-in-march.md]
updated: 2026-12-21
graded: pass
light: amber
---

# Rework of DEC-033 and its impact list after the grade

## Why this run
The grade of DEC-033 and RUN-2026-12-21-7's `impact.md` is fail, red: [grader.md](../RUN-2026-12-21-7/grader.md). It found one major and four minors. The major is in `impact.md`: five lines that cite DEC-001's changed parts, or wait on the question DEC-033 answers, have no row. Three minors are in DEC-033: the Check date, the Context line on DEC-001's change line, and the log reading. One minor is three wrong line numbers in `impact.md`. Sam Rivera also answered round 4 in `factory/runs/RUN-2026-12-21-7/sam-review-4.md`.

## Asked
The coordinator, 21 December 2026, in a message to the doer:
1. Record Sam Rivera's round 4 answers word for word in `pending-changes.md`.
2. In `impact.md`, add rows for all five missed lines and fix every line number, then run `node skills/decision-log/scripts/check-impact.mjs` until it is clean. Sweep for any other line the signing or DEC-033 made untrue or waits on.
3. Draft fixes for DEC-033's three minors as before-and-after items, not applied, because Sam Rivera approved the text, and sweep the whole file for the same faults.
4. Write `sam-round-5.md`, listing exactly what Sam Rivera must read. Then stop.

Limits, as in RUN-2026-12-21-7: do not grade, commit or push; do not start a model from the shell; do not touch PRD-001, its stories, the glossary, MOD-001, DEC-020 to DEC-032 or `factory/runs/RUN-2026-12-20-25/`; REV-001 and REV-002's bodies and every approved artifact stay unedited.

## Skill
`skills/decision-log/SKILL.md`, steps 6, 7 and 9, with the new `scripts/check-impact.mjs`.

## Where the work is
- `impact.md` and `pending-changes.md` stay in RUN-2026-12-21-7, where Sam Rivera reads them. Their edits are logged here, in `audit.md`.
- The DEC-033 items are P9a to P9h in this folder's `pending-changes.md`.
- What Sam Rivera must read is in `sam-round-5.md`.

## Waiting before the grade
- Sam Rivera's answers to P9a to P9h: answered in `sam-review.md` and applied.
- The re-grade of DEC-033 and `impact.md`: below.

## Grade
Pass, amber: [grader.md](grader.md), in this folder. Two minors, both in RUN-2026-12-21-7's `impact.md` search notes, fixed by the coordinator; none in DEC-033. Copied into DEC-033's frontmatter and `impact.md`'s as `graded: pass`, `light: amber`, as `skills/run-the-line/references/run-record.md` sets for a pass.

## Made after the grade
P3 and P4 (Amber, Sam Rivera's yes in `factory/runs/RUN-2026-12-21-7/sam-review-2.md`), P5, P7 and P8 (Green, Sam Rivera's yes) were made on 21 December 2026, exactly as approved, each before confirmed once in its file. Logged in `audit.md`, rows 19 to 27.

## Waiting
- P10, IDEA-001's link to DEC-033 and its change log line (impact row 4), for Sam Rivera's answer.

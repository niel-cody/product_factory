---
id: RUN-2026-12-20-12
type: run
title: PRD-001 rework after the RUN-2026-12-20-11 grade
status: draft
station: prd
owner: Sam Rivera
links: [IDEA-002, PRD-001, RUN-2026-12-20-11, RUN-2026-12-20-10]
sources: [prds/PRD-001-guide-calendar-sync.md, factory/runs/RUN-2026-12-20-11/grader.md, factory/runs/RUN-2026-12-20-11/outputs.md, factory/runs/RUN-2026-12-20-10/input.md, decisions/DEC-008-tentative-and-all-day-times-close.md, prds/PRD-001-grill.md]
updated: 2026-12-20
graded: none
light: amber
---

# PRD-001 rework after the RUN-2026-12-20-11 grade

## Asked
Sam Rivera, through the coordinator, 20 December 2026. The grade of PRD-001 in RUN-2026-12-20-11 failed, red, with two majors and four minors (`factory/runs/RUN-2026-12-20-11/grader.md`). Rework it here, following write-prd's rules for changing a PRD a person has approved.

On major 1, word for word: "Keep the D7 measure, and keep as little as it needs. Don't keep the times. Keep, per guide and only during the pilot, two counts: tentative times that a later read showed as busy at the same start and end, and tentative times that left the feed without firming up. Say plainly that removing or untying a feed deletes the times but not those counts, and check that against Rules 7, 11 and 12. If you think that can't work, tell me why and give me your option instead."

On the rest: draft every change for the two majors and the four minors as before and after in this run's `outputs.md`, with a recommendation, and hand back for his yes. No PRD change is applied before he answers. Major 2's fix quotes his yes word for word in the change log.

His RUN-2026-12-20-11 words, as the coordinator relayed them on 20 December 2026:
- The reversal: "I was wrong. D7's count needs to know which busy times were tentative, so we keep the flag. Amend Rule 1 as you first recommended."
- Rule 1: "I say yes to this after text, exactly: "1. Waypoint stores only the start and end of each busy time from a feed, and whether the feed marks it tentative. A tester who connects a feed with titled events, locations and attendees finds none of them in anything Waypoint stores, shows or exports.""
- The Scope line: "Yes to the Scope line exactly as you drafted it in RUN-11's outputs.md: "…each busy time, whether the feed marks it tentative, and nothing else.""

RUN-2026-12-20-11's `input.md` records the Rule 1 yes in the third person ("He said yes to this after text, exactly"); the first-person words above are the ones the change log quotes.

Separately, applied now because no PRD change is needed: copy the second-round source checks into `factory/runs/RUN-2026-12-20-10/source-check.md`, without fixing the stories, and plan one decision file under `decisions/` for his story rulings, written only once this rework settles, so it carries the final Rule 1.

His answer to the drafts, word for word: "Yes to changes 1 to 9, exactly as drafted in RUN-2026-12-20-12. Your option is better than mine: count closures, not times."

## Board
- IDEA-002 · station prd (rework of PRD-001) · PRD-001 `status: in-review`, `graded: fail`, `light: red` after RUN-2026-12-20-11, reworked here · 18 stories drafted in RUN-2026-12-20-10, `graded: none`, waiting on this rework.

## Station
prd, write-prd, rework against a failed grade. Mode: change a PRD a person has approved, `amend-approved-artifact`.

## Gate
Amber. Each change is shown before and after in `outputs.md`, and nothing is applied until Sam Rivera says yes to it.

## Inputs passed
- `prds/PRD-001-guide-calendar-sync.md`, as RUN-2026-12-20-11 left it.
- `factory/runs/RUN-2026-12-20-11/grader.md`.
- `decisions/DEC-008-tentative-and-all-day-times-close.md` and `prds/PRD-001-grill.md`, for D7's count as Sam Rivera set it at G7.

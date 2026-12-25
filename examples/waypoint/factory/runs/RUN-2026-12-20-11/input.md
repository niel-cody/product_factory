---
id: RUN-2026-12-20-11
type: run
title: PRD-001 Rule 1 amended to keep the tentative mark
status: draft
station: prd
owner: Sam Rivera
links: [IDEA-002, PRD-001, RUN-2026-12-20-10]
sources: [prds/PRD-001-guide-calendar-sync.md, factory/runs/RUN-2026-12-20-10/input.md]
updated: 2026-12-20
graded: none
light: amber
---

# PRD-001 Rule 1 amended to keep the tentative mark

## Asked
Sam Rivera, through the coordinator, 20 December 2026, word for word: "I was wrong. D7's count needs to know which busy times were tentative, so we keep the flag. Amend Rule 1 as you first recommended."

He said yes to this after text, exactly: "1. Waypoint stores only the start and end of each busy time from a feed, and whether the feed marks it tentative. A tester who connects a feed with titled events, locations and attendees finds none of them in anything Waypoint stores, shows or exports."

And directed: do it as a PRD amendment in this run, not inside RUN-2026-12-20-10; show Rule 1 before and after here; draft, not apply, anything else in PRD-001 that has to change to agree, and hand back for his yes; add a change log line naming this run and his reversal; set the PRD back to `status: in-review`, `graded: none`, for a fresh grade; record the reversal in RUN-2026-12-20-10's Rulings; put STORY-001 and STORY-002 back to keeping the tentative mark; run count-words, the self-audit and the workspace check; do not grade it and do not run the source checks.

## Stop switch
`factory/STOP` is absent.

## Station
prd, skill write-prd, run in this session from `skills/write-prd/SKILL.md`. The amendment reverses Sam Rivera's ruling on STORY-001 OQ3 recorded in RUN-2026-12-20-10.

## Gate
- Change a PRD a person has approved: amend-approved-artifact, Amber, "show the exact change and wait" (write-prd, Mode). Sam Rivera gave the exact after text of Rule 1 and his yes; the before and after are in `outputs.md`. Only Rule 1 changes on that yes.
- The frontmatter and the change log line were directed by Sam Rivera in the same message.
- Any further change to PRD-001 is drafted in `outputs.md` and waits for his yes. The Scope line, Read busy and free times only, was drafted and then applied on his yes: "Yes to the Scope line exactly as you drafted it in RUN-11's outputs.md".
- Writing STORY-001 and STORY-002 (drafts, nobody has approved them): write-workspace-draft, Green.
- Autonomy level: 1.

## Inputs passed
- `prds/PRD-001-guide-calendar-sync.md`
- `factory/runs/RUN-2026-12-20-10/input.md`, the Rulings table
- `stories/STORY-001-connect-a-calendar-so-busy-times-close-departures.md`, `stories/STORY-002-judge-overlap-at-the-edges-of-a-departure.md`

## Decision files
None changed. grill-me's record rule (`skills/grill-me/references/grill-record.md`) supersedes a decision file only when a later answer reverses a root decision. D7, whose root decision is `decisions/DEC-008-tentative-and-all-day-times-close.md`, still holds: busy and tentative times close a departure, and the pilot counts closures from tentative times that never firmed up. What Sam Rivera reversed was his own story-owner ruling in RUN-2026-12-20-10, which has no decision file. write-prd asks for no decision file for an amendment.

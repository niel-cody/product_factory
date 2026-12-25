---
id: RUN-2026-12-20-11-audit
type: run
title: Self-audit of the PRD-001 Rule 1 amendment
status: draft
station: prd
owner: Sam Rivera
links: [RUN-2026-12-20-11, PRD-001]
sources: [prds/PRD-001-guide-calendar-sync.md, factory/runs/RUN-2026-12-20-10/input.md]
updated: 2026-12-20
graded: none
light: amber
---

# Self-audit of the PRD-001 Rule 1 amendment

## Labels
Rule 1 is a rule, not a claim, and leans on no source, so it carries no label (write-prd, step 4). The new change log line quotes Sam Rivera word for word. No claim in PRD-001 was added or changed, so `evidence` stays 0.55.

## Lines changed
| File | Part | Change |
|---|---|---|
| PRD-001 | Rules, Rule 1 | Sam Rivera's after text, word for word |
| PRD-001 | Frontmatter | status in-review, graded none |
| PRD-001 | Scope, Read busy and free times only | the drafted text, on Sam Rivera's yes |
| PRD-001 | Change log | one new first line, naming Rule 1 and the Scope line |
| STORY-001 | AC4, E5, E9, Constraints, Open questions, brief | AC4 and E9 keep the tentative mark and cite the amended Rule 1. The quoted ruling "on the tentative mark" is removed, because it was reversed. An OQ4 on the clash with the Scope line was added, then removed once Sam Rivera said yes to the Scope change. Must hold, the AC4 test and Done follow |
| STORY-002 | E3, Constraints, brief | E3 keeps the mark, as STORY-001 AC4 holds. Rule 1 is quoted with `Home: STORY-001`. The AC2 test's Leaves open points to STORY-001 AC4 |
| RUN-2026-12-20-10 | input.md, outputs.md | The reversal as a new Rulings row under the old one. The inherited-rules note says Rule 1 has since been amended |
| record/track-record.md | RUN-2026-12-20-10's row, note | Names this run's reversal |

## Checks run
- `node skills/prd-to-stories/scripts/count-words.mjs examples/waypoint/stories/`: all eighteen between 230 and 398 words. STORY-001 is now 390.
- The stories' script check (rules cited are quoted, hand-offs land, OQ tags resolve, example ids in order, no em dashes): clean. Only STORY-001 and STORY-002 quote Rule 1, so no other story changed.
- `node scripts/check-workspace.mjs examples/waypoint`: one fail, expected: "examples/waypoint/prds/PRD-001-guide-calendar-sync.md: IDEA-002 builds on it, so it must be graded pass".
- Not run here: verify-before-send on PRD-001, and the stories' source checks.

---
id: RUN-2026-12-20-20-audit
type: run
title: Self-audit of the PRD-001 stories after Sam Rivera's fourth edits
status: draft
station: stories
owner: Sam Rivera
links: [RUN-2026-12-20-20, PRD-001]
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, decisions/DEC-020-prd-001-story-rulings.md, context/glossary.md]
updated: 2026-12-20
graded: none
light: green
---

# Self-audit of the PRD-001 stories after Sam Rivera's fourth edits

The edits are Sam Rivera's own, applied exactly as drafted in `outputs.md`, the three rows included; this audit changed no line.

- Applied stories match the tried copies line for line; 16 stories changed (all but STORY-003, STORY-008 and STORY-018).
- `check-set.mjs` on `examples/waypoint/stories`: clean (16 items before), the four new checks included.
- `count-words.mjs`: exit 0; every story 150 to 400 words and 3 to 8 criteria, and each size fits its five-day line (STORY-017 400, STORY-006 399).
- Kept cells: every one takes `kept: none`, `kept: by id (...)` or a part of the same rule with the criteria and examples that cite it; STORY-010's `kept: none` keeps a note that names no story or criterion.
- Rows and criteria: every example's Given fits its criterion's Given, and STORY-011 E3, STORY-012 E6 and STORY-013 E9 show their criterion's own When.
- Open questions name nothing back; every PRD question a tag carries is held or listed as held in.
- Quotes: the one the edits add, Rule 2's "if and only if their times overlap" in STORY-009 AC5 and STORY-010 AC2, is word for word in PRD-001.
- Every criterion has one Given, one When and one Then.
- Links: every rule, row and Scope line a story cites outside Links is in Links.
- No strikethrough in any story; no em dashes; no claim label added or changed.
- Workspace check: pass.

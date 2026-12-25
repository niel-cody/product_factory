---
id: RUN-2026-12-20-19-audit
type: run
title: Self-audit of the PRD-001 stories after Sam Rivera's third edits
status: draft
station: stories
owner: Sam Rivera
links: [RUN-2026-12-20-19, PRD-001]
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, decisions/DEC-020-prd-001-story-rulings.md, context/glossary.md]
updated: 2026-12-20
graded: none
light: green
---

# Self-audit of the PRD-001 stories after Sam Rivera's third edits

The edits are Sam Rivera's own, applied exactly as drafted in `outputs.md`; this audit changed no line.

- Applied stories match the tried copy line for line; nine stories changed (STORY-001, 004, 005, 006, 008, 009, 010, 016, 019).
- `check-set.mjs` on `examples/waypoint/stories`: clean.
- `count-words.mjs`: exit 0; every story 150 to 400 words and 3 to 8 criteria, and each size fits its five-day line (STORY-001 400, STORY-006 399, STORY-019 396).
- One fact, one home: Rule 4's no-refund case is tested in STORY-004 only, D6's closing to new checkouts in STORY-015 only; STORY-016 E1 and STORY-004 E3 point to them.
- Quotes: the two the edits add, the Scope line in STORY-019 and Q10's Blocks words in STORY-005, are word for word in PRD-001.
- Every criterion still has one Given, one When and one Then.
- Links: every rule, row and Scope line a story cites outside Links is in Links.
- No strikethrough is left in any story. One run id is left: STORY-014's call 34 ruling row says the ruling's "AC8" is today's AC7, "as renumbered in RUN-2026-12-20-16". It explains the quoted ruling and was not graded; not changed, since it is outside the eight edits.
- No em dashes; no claim label added or changed.
- Workspace check: pass.

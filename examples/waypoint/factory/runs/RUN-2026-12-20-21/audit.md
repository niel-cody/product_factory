---
id: RUN-2026-12-20-21-audit
type: run
title: Self-audit of the PRD-001 stories after Sam Rivera's fifth edits
status: draft
station: stories
owner: Sam Rivera
links: [RUN-2026-12-20-21, PRD-001]
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, decisions/DEC-020-prd-001-story-rulings.md, context/glossary.md, signals/2026-12-14-double-booking-cause-review.md]
updated: 2026-12-20
graded: none
light: green
---

# Self-audit of the PRD-001 stories after Sam Rivera's fifth edits

The edits are Sam Rivera's own, applied exactly as drafted in `outputs.md`; this audit changed no line.

- Applied stories match the tried copy line for line; 12 stories changed (STORY-001, 002, 004, 006, 007, 008, 009, 012, 014, 015, 016 and 019).
- `check-set.mjs` on `examples/waypoint/stories`: clean (3 items before), its two new checks included: every cited [E] path is in the story's sources, and no two criteria quote the same screen words in full.
- `count-words.mjs`: exit 0; every story 150 to 400 words and 3 to 8 criteria (STORY-014 and STORY-017 400, STORY-006 399, STORY-019 398).
- Tentative times: every row that rests on a tentative time carries `STORY-006 OQ1` or sits in STORY-006, and every story with that tag lists Q3 as held in STORY-006 OQ1.
- Leaves open: every cell names its own test, an Out of scope line or a question, or reads "nothing:" with the reason.
- Kept cells: STORY-019's new Out of scope line keeps a part of the same Scope line (its third sentence) with the criteria that cite it.
- Quotes: the one the edits add, D1's "are lived with for the pilot and counted in support's record of pilot double-bookings" in STORY-002, is word for word in PRD-001.
- Links: every rule, row and Scope line a story cites outside Links is in Links.
- No strikethrough in any story; no em dashes; no claim label added or changed.
- Workspace check: pass.

## After the pass: the nine minors

The fixes are the grade's nine minors, applied as the grade states them on Sam Rivera's yes; this audit changed no line.

- Applied stories match the tried copy line for line; 8 stories changed (STORY-005, 007, 009, 010, 011, 012, 016 and 019), besides `graded: pass`, `light: green` and `status: approved` on all 19.
- `check-set.mjs`: clean. `count-words.mjs`: exit 0 (STORY-010 399; STORY-014, STORY-017 and STORY-019 400).
- Screen words: "Busy (connected calendar)" in STORY-005 and STORY-016, "keep open" in STORY-010, and the refusal words in STORY-011 and STORY-012 are each quoted once in that story's criteria and rows; every other place cites the criterion. STORY-005's end-to-end test title still quotes its words, outside the finding.
- Rows and criteria: in STORY-007, STORY-009 and STORY-016 every row's Given fits its criterion's Given and its When is its criterion's When; the new rows (STORY-007 E8, STORY-009 E10, STORY-016 E10 and E11) are named in their Must hold lines and tests.
- Out of scope: STORY-019's week-six read goes to "not planned", keeping the quote of who reads it.
- Links: every rule, row and Scope line a story cites outside Links is in Links. No strikethrough in any story; no em dashes; no claim label added or changed.
- Workspace check: pass.

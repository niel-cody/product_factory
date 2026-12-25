---
id: RUN-2026-12-20-16-audit
type: run
title: Self-audit of the PRD-001 stories after the rework
status: draft
station: stories
owner: Sam Rivera
links: [RUN-2026-12-20-16, PRD-001]
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, decisions/DEC-020-prd-001-story-rulings.md, context/glossary.md]
updated: 2026-12-20
graded: none
light: green
---

# Self-audit of the PRD-001 stories after the rework

## The 16 findings
| # | Finding | Fix |
|---|---|---|
| 1 | STORY-010 has 9 criteria, STORY-014 10 | STORY-010 AC9 merged into AC6 (same Given and When, the tentative case added to the Given): 8. STORY-014 old AC1 and AC4 merged, old AC8 and AC9 merged: 8. No split, so no new story |
| 2 | STORY-014 and STORY-019 sized S at about three days | Both M; the set is 12 S and 7 M. RUN-2026-12-20-10's track-record row, plan row and outputs annotated with a strike-through |
| 3 | STORY-003 and STORY-010 changed after their last check | Traced to change F in RUN-2026-12-20-13, a PRD amendment, not a ruling: fresh checks due (`source-check.md`) |
| 4 | Criteria with no When; STORY-011 AC6 joins two pairs | When added to STORY-003 AC7, STORY-009 AC6, STORY-014 AC8 (old AC10; old AC9 merged into AC7), STORY-017 AC4; STORY-011 AC6 split into AC6 and AC7 |
| 5 | STORY-007's story line carries an open tag | Removed; AC1 and AC2 already carry Q2 |
| 6 | STORY-019's role is not a PRD role | The tentative row's reader, as PRD-001's Goals and success metrics name it |
| 7 | Links gaps | STORY-006 Rule 5, STORY-009 Rule 2, STORY-007, STORY-013 and STORY-017 Rule 14, STORY-013 row 8 |
| 8 | STORY-006 shows Rule 5's guide words unquoted | AC2 quotes them whole; the Constraints cell points to it |
| 9 | STORY-014 re-tests Rule 5's words | The AC7 test names STORY-003 AC3's and STORY-010 AC6's tests instead |
| 10 | STORY-006 AC5 leaves the office's words open | New OQ3, owner call by 2027-02-26, tagged on AC5, E5 and the test; then ruled by Sam Rivera (DEC-020 call 36) and applied: AC5 quotes Rule 5's office words with AC3's notice beside them, and OQ3 is closed |
| 11 | STORY-009 Out of scope row with many targets | Split in five, one target a line |
| 12 | STORY-014 row 9 cell points at Terms | Now "Home: STORY-013" |
| 13 | STORY-003 E10 repeats a time unmarked | Marked as copied from E9, itself illustrative |
| 14 | STORY-012 and STORY-014 Problem lack the cost | Both quote PRD-001's double-booking count |
| 15 | Track record says 0.6 where DEC-020 says 0.5 | Struck through and set to 0.5 in the RUN-2026-12-20-10 row and both RUN-2026-12-20-15 rows |
| 16 | Reused ids STORY-008 OQ2 and STORY-018 OQ1 | Noted beside DEC-020 calls 5 and 11 and in the RUN-2026-12-20-10 row |

## The sweep, for each kind of fault
- Criteria count and numbering: every story 3 to 8, AC1 upward with no gaps.
- Given, When and Then: one of each in every criterion (Scope names such as "When a feed breaks" set aside).
- Open tags on the story line: none left.
- Links: every Rule and row cited outside Links is in Links, in all 19 (the script finds the six grade gaps in the stories as they were, and none now).
- Out of scope: STORY-013 and STORY-015 rows with two targets also split.
- Problem: STORY-003 and STORY-017 named no cost; each now does.
- Home pointers: STORY-009 and STORY-010 pointed Rule 13 at STORY-014 AC7, not its home AC1; mended. Every cross-reference to a renumbered criterion (STORY-010 to STORY-014, DEC-020 call 34) checked.
- Quotes: every quote added in this rework is word for word in its source.

## After the fresh checks of STORY-003 and STORY-010
Six fails on STORY-003 and 14 on STORY-010, all fixed (`source-check.md`). The fixes add no claim label and no new quote; every criterion in both still has one Given, one When and one Then; STORY-010 stays at 8 criteria. The open-tag check finds every `open:` tag in both stories listed in Open questions, STORY-002 OQ1 as held. The Links check finds every cited rule and row in Links.

## Checks run
- `count-words.mjs` on `examples/waypoint/stories`: exit 0; every story 150 to 400 words, 3 to 8 criteria, size fits its five-day line.
- No em dashes, no banned words in the stories, DEC-020 or the track record.
- DEC-020 evidence recounted after call 36: 41 `[E]` and 4 `[I]` labels (mentions of the label in the change log not counted), 0.91.
- Workspace check: see `outputs.md`.

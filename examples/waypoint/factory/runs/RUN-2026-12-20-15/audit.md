---
id: RUN-2026-12-20-15-audit
type: run
title: Self-audit of STORY-015 to STORY-019 after their source checks
status: draft
station: stories
owner: Sam Rivera
links: [RUN-2026-12-20-15, PRD-001]
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, context/glossary.md]
updated: 2026-12-20
graded: none
light: green
---

# Self-audit of STORY-015 to STORY-019 after their source checks

## Labels
No Problem line changed in STORY-015 to STORY-019, so no claim label changed. STORY-017's story line changed its so-that clause only, which carries no claim.

## Lines the self-audit changed
| Story | Part | Change | Why |
|---|---|---|---|
| STORY-016, STORY-017, STORY-019 | Criteria, open questions, Constraints, worked examples | Cut back to 400 words or fewer, mostly by quoting the PRD's words in place of a paraphrase (STORY-016 AC1; STORY-017 AC1; STORY-019 AC1, AC3, AC4) and by shortening the worked example and the open questions; no criterion dropped beyond STORY-016 AC7, which the check asked for | The fixes took STORY-016 to 434, STORY-017 to 476 and STORY-019 to 465 |
| STORY-019 | Examples | E10 and E11 sorted after E9, so ids run in order | They were first written in beside E6 |
| STORY-015 | Build brief | The end-to-end test rejects "A checkout started" | Its old "The booking made" no longer matched AC3 |

## Checks run
- `node skills/prd-to-stories/scripts/count-words.mjs`, each story: all nineteen between 261 and 400 words. STORY-016 (398), STORY-017 (390), STORY-019 (399) and, unchanged here, STORY-006, STORY-010 to STORY-013 sit within 10 of the limit; the three changed here were read after their cuts.
- The script check over the set: each rule, row and scope line a criterion cites is quoted in that story's Constraints, and each `OQn` and `STORY-n OQn` tag names a question that exists. Clean.
- Every quoted phrase in STORY-015 to STORY-019 was searched for in PRD-001, the grill record, DEC-020 and the glossary: each is found, apart from the rendered table rows of row 2, row 5, row 8 and the Goals row, which are quoted cell by cell with " / " between cells.
- By search: no em dash and no banned word in any story or in this run's files; no story lists DEC-020 or a run in its frontmatter links.
- `node scripts/check-workspace.mjs examples/waypoint`: pass.
- ~~Not run here: the second check of STORY-019, the fresh checks of STORY-009, STORY-013 and STORY-014 that step 6 now asks for, and verify-before-send on the set.~~ The checks ran in the last round (source-check.md, Last check round); verify-before-send on the set is still to come, after the grade.

## Lines changed by Sam Rivera's rulings, after the checks
| Story | Part | Change | Ruling |
|---|---|---|---|
| STORY-016 | AC5, E6, Constraints, open questions, build brief | OQ1 removed and its tags dropped; a lead guide whose feed is not the source sees what guide B sees; the ruling quoted | DEC-020 call 26 |
| STORY-017 | AC1, E1, E5, Constraints, open questions, build brief | OQ3 removed and its tags dropped; call 27 cited; the ruling quoted | DEC-020 call 27 |
| STORY-017 | AC4, E6, Constraints, build brief | "the story's own reading" replaced by call 29; the text of AC4 is otherwise as it was | DEC-020 call 29 |
| STORY-019 | AC1, E7, Constraints, open questions, build brief | OQ1 removed and its tags dropped; AC1 quotes the ruling; E7 gives the first count up by one and is tagged AC1 and AC3 | DEC-020 call 28 |
| STORY-011 | AC6, E6, Constraints, open questions, build brief | OQ1 removed and its tags dropped; the refusal words in AC6 and E6 | DEC-020 call 30 |
| STORY-011 | Done | The line repeated its opening words and its closing sentence; each now appears once. Not a ruling | none |

~~STORY-001's and STORY-019's quotes of the lines PRD-001's M and N changed are held at their old words until Sam Rivera's yes to P and Q (RUN-2026-12-20-14 outputs.md); until then those two quotes do not match PRD-001.~~ Applied 2026-12-20 on Sam Rivera's answer: "Yes to P, Q and R exactly as drafted." Each story's quote now matches PRD-001; nothing else in either story changed.

## Checks run, after the rulings
- `node skills/prd-to-stories/scripts/count-words.mjs`, each story: all nineteen between 261 and 400 (STORY-011 391, STORY-016 392, STORY-017 372, STORY-019 384).
- The script check over the set: clean, apart from three quotes of Sam Rivera's earlier answers ("STORY-011 OQ1: yes.", "STORY-016 OQ1: yes.", "STORY-019 OQ1: yes, ...") that name open questions since removed; they are his words, as DEC-020 calls 23 to 25 hold them.
- Each new quote is found in DEC-020 or PRD-001.
- By search: no em dash and no banned word in the stories, DEC-020, PRD-001 or this run's files.
- `node scripts/check-workspace.mjs examples/waypoint`: pass.

## Lines the self-audit changed, last check round
No story line or Problem line changed in any story in this round, so no claim label changed.

| Story | Part | Change | Why |
|---|---|---|---|
| STORY-009, STORY-011, STORY-013, STORY-014, STORY-006 | Criteria, examples, Out of scope, Constraints, worked lines | Cut back to 400 words or fewer, mostly by quoting the PRD's words in place of a paraphrase, by citing a rule by id where another story is its home, and by shortening own cells; no criterion or example dropped | The fixes took STORY-009 to 469, STORY-011 to 512, STORY-013 to 450, STORY-014 to 522 and STORY-006 to 402 |
| STORY-006, STORY-007, STORY-011, STORY-012, STORY-014, STORY-016 | Constraints, Rule 3 | Own cell "Home: STORY-010" now reads "Home: STORY-010 (third sentence: STORY-009)" | The sweep reaches Constraints as well as Out of scope and Hands off |
| STORY-019 | Out of scope, Hands off | Rule 6 is handed to STORY-006 whole, with E5 citing its first sentence | The new row first named only the first sentence, which left the rest with no hand-off |
| STORY-011 | Constraints | The D4 row quotes D4's Who and when line whole, and is named "D4, heading and Who and when"; the call 23 row says that Sam Rivera's "STORY-011 OQ1" named an earlier question | A part quote of the line, and an id that now names a new question |
| STORY-011 | Criteria | AC3 rewritten so its Then reads as one sentence | The fix for who sees what had broken its grammar |

## Checks run, after the last round
- `node skills/prd-to-stories/scripts/count-words.mjs`, each story: all nineteen between 265 and 400. Within 10 of the limit: STORY-002 (397), STORY-006 (399), STORY-010 (399), STORY-011 (399), STORY-012 (399), STORY-014 (400) and STORY-019 (396). The four stories with the largest changes were read whole after their cuts.
- Every straight-quoted phrase in a criterion, example, open question or ruling row, and every curly-quoted Constraints quote, was searched for in PRD-001, the grill record, the decision files and the glossary: each is found.
- Every `OQn` and `STORY-n OQn` tag names a question that exists, apart from Sam Rivera's own words "STORY-016 OQ1: yes" and "STORY-019 OQ1: yes, ...", which name questions since ruled and removed, as DEC-020 holds them.
- By search: no story still hands Rule 3's third sentence to STORY-010 in Out of scope, Constraints or Hands off.
- By search: no em dash and no banned word in any story or in this run's files.
- `node scripts/check-workspace.mjs examples/waypoint`: pass.
- Not run here: the set's grade and verify-before-send on the set.

## Lines changed by Sam Rivera's rulings, after the last round
| Story | Part | Change | Ruling |
|---|---|---|---|
| STORY-011 | AC6, E7, new E8, Constraints, open questions, build brief | OQ1 and OQ2 removed and their tags dropped; AC6 refuses a tie to a guide who has a company feed and quotes what a moved tie does; the rulings quoted | DEC-020 calls 31 and 32 |
| STORY-013 | AC2, new E9, row 10's own cell, Constraints, open questions, build brief | OQ2 removed and its tags dropped; AC2 quotes the ruling | DEC-020 call 33 |
| STORY-014 | AC8, new AC10, new E11 and E12, Constraints, open questions, build brief | OQ1 and OQ2 removed and their tags dropped; AC10 gives a hand close a failing feed holds; AC8 gives the tied guide row 10's words; calls 17, 34 and 35 quoted | DEC-020 calls 34 and 35 |

STORY-014 went to 430 words; AC10 was cut to point to AC8's case and the tied guide moved into a bracketed note, which brought it to 400. No story line or Problem line changed.

## Checks run, after the last round's rulings
- `node skills/prd-to-stories/scripts/count-words.mjs`, each story: all nineteen between 265 and 400 (STORY-011 385, STORY-013 368, STORY-014 400).
- Every quoted phrase in a criterion, example or ruling row is found in PRD-001, the grill record, the decision files or the glossary.
- Every `OQn` tag names a question that exists, apart from Sam Rivera's own words naming questions since ruled ("STORY-011 OQ1: yes.", "STORY-016 OQ1: yes", "STORY-019 OQ1: yes, ...") and STORY-011's note on its call 23 row.
- By search: no em dash and no banned word in the stories, DEC-020, the track record or this run's files.
- `node scripts/check-workspace.mjs examples/waypoint`: pass.

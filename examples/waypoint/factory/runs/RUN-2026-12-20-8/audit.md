---
id: RUN-2026-12-20-8-audit
type: run
title: Label audit and confidence check after Sam Rivera's edits
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001, PRD-001-grill, DEC-010, DEC-014]
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, decisions/DEC-010-guide-leaves-outfitter.md, decisions/DEC-014-departed-guide-departures-close.md, record/track-record.md, context/glossary.md, factory/runs/RUN-2026-12-20-8/pending-changes.md]
updated: 2026-12-20
graded: none
light: green
---

# Label audit and confidence check after Sam Rivera's edits

This is grill-me step 8 after the changes Sam Rivera said yes to in `factory/runs/RUN-2026-12-20-8/pending-changes.md`. Every label those changes added or moved was checked against its cited file with that file open. The RUN-2026-12-20-7 audit still holds for every line not changed since.

## Confidence check, decision on decision and across the bet

Each row is taken from the decision file's own Confidence row. Only the pairs these edits touched changed.

| Decision or bet | Confidence | Rests on, as its Confidence row names | Holds |
|---|---|---|---|
| DEC-014 | 0.4 | DEC-003 (0.4) and DEC-005 (0.4), which the parts it carries from DEC-010 rest on; it no longer rests on DEC-010, which it supersedes | yes |
| DEC-010 | 0.4, superseded | DEC-003 (0.4), DEC-005 (0.4); Q2 (0.5) | yes; it no longer counts as a live call |
| PRD-001 D9 | root DEC-014, 0.4 | as DEC-014 | yes |
| PRD-001 headline | 0.4 | the register: Q1 0.55, Q2 0.5, Q3 0.5, Q6 0.5, Q7 0.4, Q8 0.4, Q9 0.6, Q10 0.4 | yes |
| Record, sharpest remaining risk | 0.4 | Q10 and the decisions on it, each 0.4 | yes |

All the other pairs are as listed in `factory/runs/RUN-2026-12-20-7/audit.md`, because no other Confidence row changed:
- DEC-003 and DEC-005 rest on Q10.
- DEC-011, DEC-015 and DEC-017 rest on DEC-003.
- DEC-011 and DEC-016 rest on DEC-005.
- DEC-018 rests on DEC-011.
- DEC-012 rests on DEC-008, and DEC-019 rests on DEC-012.
- DEC-009 rests on Q3.

The new track record row for DEC-014 is 0.4 with a check date of 2027-02-26, which matches the file's Check date cell. DEC-014's status line now names 2027-02-26 first, then 2027-06-30 (change 120, applied on Sam Rivera's yes). Change 121 took the superseded DEC-010 out of the record's list of decisions at 0.4, and the risk's 0.4 still holds.

## Labels added or moved

| Where | Label | Backing words |
|---|---|---|
| PRD-001 D1 Why, first sentence | `[E: context/glossary.md]` | Trip: "a length"; Departure: "One run of a trip on a set date (or dates, for multi-day trips), with a start time and a meeting point." The sentence says no more than these two entries. |
| PRD-001 D1 Why, second sentence | `[I]` | The reasoning is in the sentence: neither entry gives an end, so the end comes from the start time and the length. |
| PRD-001 D17 Why, second sentence | `[E: context/glossary.md]` | Departure: "with a start time and a meeting point" |
| PRD-001 D17 Why, third sentence | `[I]` | The reasoning is in the sentence. |
| PRD-001 working-days row, baseline | `[E: context/glossary.md]`, then `[I]` | Calendar sync: "Not built." That no office has been asked follows from it, so it is `[I]`. |
| DEC-010 Options, row A | `[I]` | Back to the text decided at G9, as change 92 in RUN-2026-12-20-7 shows it before. |
| DEC-014 Confidence | `[I]` | The reasoning names DEC-003 and DEC-005 and the parts it carries. |
| Grill record, the note under the first confirmation | none | It is a fact about the record's own order, not a claim. |

Counts:
- PRD-001: 70 evidence, 53 inference and 5 assumption, so 70 of 128, 0.55, as its frontmatter now says.
- DEC-010 and DEC-014: their counts did not change (0.36 and 0.40).

The workspace check recomputes every share and finds no mismatch.

## --unlabelled

On PRD-001, the listing names the following, and none of them makes a claim that needs a label:
- rules;
- rows of who may change it;
- the register row;
- decision headings and their "Who and when", "Turned down" and status lines;
- Related.

D1's and D17's Why lines and the working-days row are no longer listed, since every sentence in them now carries a label.

On DEC-010 and DEC-014, the listing names the following, which other decision files also carry unlabelled:
- the note under the title;
- the Decision paragraphs;
- the status lines;
- the Check date cells.

## Workspace check

Run from `examples/waypoint` after applying. There are 18 problems, all of them "must be graded pass". The count fell from 19 because DEC-010 is superseded and no longer has to pass.

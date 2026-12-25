---
id: RUN-2026-12-20-12-audit
type: run
title: Self-audit of the PRD-001 rework drafts
status: draft
station: prd
owner: Sam Rivera
links: [RUN-2026-12-20-12, PRD-001]
sources: [prds/PRD-001-guide-calendar-sync.md, factory/runs/RUN-2026-12-20-11/grader.md, decisions/DEC-008-tentative-and-all-day-times-close.md, prds/PRD-001-grill.md]
updated: 2026-12-20
graded: none
light: amber
---

# Self-audit of the PRD-001 rework drafts

Write-prd step 8, run on the nine drafts in `outputs.md` as they would stand in PRD-001. The drafts were first applied to a scratch copy of the workspace to run the checks, then applied to PRD-001 on Sam Rivera's yes, and the checks run again.

## Each finding against its draft
| Finding | Draft | Met |
|---|---|---|
| Major 1, tentative row reads data no rule keeps | Changes 1 to 5 and 7: rule 14 keeps two counts and no times; Rule 1 and Scope point to it; the row's source is rule 14; the four assumptions are stated, three as `[A]` and the adviser's cover in the register row and Q2; removing, leaving and untying spelt out in rule 14 | yes, once approved |
| Major 2, change log paraphrases the yeses | Change 9: the RUN-2026-12-20-11 line quotes the reversal, the Rule 1 yes and the Scope yes, each word for word, as "Sam Rivera answered: ..." | yes, once approved; checked by script against the words in `input.md` |
| Minor 3, light green | Change 8: light red with graded fail, the line's rule after a fail | yes, stricter than asked |
| Minor 4, Rule 1's test omits descriptions | Change 2 | yes |
| Minor 5, inference under `[E]` | Changes 4 and 6 | yes |
| Minor 6, station grill | Change 8: station prd | yes |

## Labels
Seven labels added and no `[E]`: two `[I]` in changes 4 and 6, three `[A]` and one `[I]` in change 5, one `[I]` in change 7. 70 of 135 is 0.519, so `evidence: 0.52`, in change 8. The workspace check on the scratch copy agrees.

## Numbers
- 30 June 2027 in rule 14: the strategy's goal date and PRD-001's check date. The pilot starts by 12 May 2027 and runs six weeks, so the week-six read falls before it.
- 70 of 135: 70 of 128 before (the grade's count) plus seven non-`[E]` labels.
- 188, 146, 42 and 9 in `outputs.md`: summed from the 18 lists by script and matched to each list's Fails lines.

## Voice
No em dashes, British spelling, sentence case headings, no word from house-style.md's list, found by search.

## Checks run
- Workspace check, real tree: one expected fail, "IDEA-002 builds on it, so it must be graded pass".
- Workspace check, scratch copy with all nine drafts applied: the same one fail, and no other.
- After applying to PRD-001: the workspace check gives the same one expected fail; `--unlabelled` on PRD-001 lists the rules, scope lines, Who may change it rows and Decisions lines, which are the PRD's own decisions, with rule 14 among the rules as the only new line; count-words gives ok for all 18 stories.
- Each before text occurs exactly once in PRD-001, so each draft applies as shown.

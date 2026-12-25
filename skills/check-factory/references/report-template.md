# The checkup report

Written to `record/checkup-<YYYY-MM-DD>.md`. It is a dated log, not an artifact on the line, so it carries no id. Sections appear in this order, each one saying "None" when empty, so a reader can see the check ran.

```markdown
# Checkup, 3 January 2027

Window: 20 December 2026 to 3 January 2027. Owner: Sam Rivera. Run: scheduled.

## Reversed

| Decision | What was decided | What happened | Lesson |
|---|---|---|---|
| DEC-005 | Hide unconfirmed trips from search | Guides re-listed them as new trips | A rule that costs the supplier invites a workaround |

## Calls due

| # | Row | Call | Confidence | What to read | Reading now | Recommended outcome |
|---|---|---|---|---|---|---|
| 1 | 2026-12-19, idea-to-verdict, DEC-002 | Go on guide calendar sync | 0.7 | Double bookings per 100 bookings | 2.8 over the last four weeks, from `signals/2026-11-30-booking-funnel.csv`; no newer reading, because the pilot waits for the 18 December to 6 January freeze | keep open |

## Promotions

| Proposal | Evidence | Baseline | Trade-off | Confidence | Check date |
|---|---|---|---|---|---|
| write-external-tool to Green | RUN-... to RUN-... | 9 of 10 passed, no correction | Idea updates reach the tracker without a pause; a wrong one is visible to the team until reverted | 0.7 | 2027-02-02 |

Not yet: amend-approved-artifact, 6 of 7 passed.

## Personas

| Persona | Flag | Evidence | Recommended |
|---|---|---|---|
| weekend-organiser | Stale: validated 2026-08-30 | | Refresh with build-personas |

## Stuck ideas

| Idea | Next station | Waiting on | Owner | Since |
|---|---|---|---|---|
| IDEA-002 | grill | An Amber change to PRD-002 (RUN-2026-12-22-1) | Sam Rivera | 2026-12-22 |

## Corrections

| Skill | Seen | What was wrong | Proposed check |
|---|---|---|---|
| write-prd | 2 | Success metric had no baseline | "Each success metric names its baseline and source" in the definition of done |

## Questions

1. DEC-002 "Go on guide calendar sync" is due. Recommended: keep it open and move the check date, because the pilot has not started. Your outcome and one line?
2. ...

## Answers

Filled in as the person answers. Each line: the question number, the answer, and what was written where.
```

## Rules for the report

- Every number in it comes from a file and names that file, because the grader will trace it.
- Questions are numbered once, at the end, so the person answers in one sitting.
- A recommended outcome is a suggestion beside the question; the outcome column in the track record is written only from the answer.
- A dry run says "Run: dry run" in the header and leaves the Answers section empty.

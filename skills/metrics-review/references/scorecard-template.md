# Scorecard template

One page, 600 words at most, labels not counted. Standard frontmatter with `type: metric`, `station: measure`, `links` to the PRD, the release and the last review, and an `evidence` share. The verdict cells carry no label of their own: the result's label covers the row.

The results below are made up to show the shape. Waypoint has no pilot data. The targets are PRD-002's.

```markdown
# Calendar sync pilot: six-week review

**Missed, by one double-booking.** 11 on 620 bookings, against a target of 1.75 per 100 or lower.

Window: 2027-05-12 to 2027-06-22. Compared with: 2026-11-30 to 2027-02-21. Set carried from: first review.

## Scorecard

| Metric | Kind | Baseline | Target | Result | Verdict |
|---|---|---|---|---|---|
| Double-bookings per 100 bookings | headline | 3.5 (43 of 1,240) | 1.75 or lower over six weeks | 1.77 (11 of 620) [E: record/metrics/...] | missed |
| The same, from calendars a read reaches | diagnostic | 2.3 (29 of 1,240) | 0.6 or lower | 0.65 (4 of 620) [E: record/metrics/...] | missed |
| Departure days open | guardrail | 2,150 in 12 weeks | no fall (open: Q6) | 1,020 in 6 weeks [E: record/metrics/...] | cannot be measured |
| Pilot guides still connected | guardrail | none | 40 or more of 50 | 44 of 50 [E: record/metrics/...] | hit |
| Double-bookings per 100 bookings | kill signal | 3.5 (43 of 1,240) | Above 1.75 per 100, read by 2027-06-30 | 1.77 (11 of 620) [E: record/metrics/...] | tripped |

## Reading

Six sentences at most, each labelled.

## Cannot be measured

| Metric | What is missing | Who fixes it | By |
|---|---|---|---|
| Departure days open | No fall was agreed before the result was seen (Q6) | Sam Rivera | before the next review |

## Calls that were due

| Row | Called | What happened | Right? | Drafted outcome |
|---|---|---|---|---|

## Data notes

What is counted, who is not in the data, and the second count of the headline.

## Output contract

| Baseline | Trade-off | Confidence | Check date |
|---|---|---|---|

## What the owner decided

"..." [E: Sam Rivera, date], or: waiting on Sam Rivera since [date].

## Change log
```

## Rules

- **Targets are copied, not tidied.** Keep the PRD's words, its "or lower" and its open-question tag.
- **Copy the kind too:** `headline`, `guardrail`, `diagnostic` or `kill signal`. A number that a decision said would reopen it is a `decision trigger`: name the decision in the metric's cell, and read it as `tripped` or `not tripped`.
- **Labels** go in the cell as they are, never in code style, or the workspace check cannot count them.
- **Verdicts:** `hit`, `missed`, `too early`, `cannot be measured`. For a kill signal or a decision trigger: `tripped`, `not tripped`, `too early`, `cannot be measured`.
- **The first line of the page is the headline verdict** with its counts. A reader who stops there has the answer.
- **Leave out an empty section**, apart from the scorecard, the reading, the output contract and the owner's decision.

## A recurring review

Write a new `MET` each time and link the last one; never edit an old one. The set line reads "Set carried from: MET-n", then "Added: ..." and "Removed: ...", each with its reason, or "no changes". If the PRD's target was changed for this period, cite the decision. Add a column with the last review's result, so a trend shows.

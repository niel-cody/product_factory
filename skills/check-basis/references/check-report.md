# The check report format

The shape of `check-STORY-n-<cycle>.md` in the run folder. Every item carries an id, so the rebuild, the scenarios and the test basis can cite it. The example is a sample first check of Waypoint's STORY-026, written for this page.

## Frontmatter

`run` frontmatter as the [run record](../../run-the-line/references/run-record.md) sets out, with the id `RUN-<date>-<n>-check-story-026-1` and `links` to the story and its PRD. The report is a named test result: the grader may read it.

## The parts, in order

| Part | Holds |
|---|---|
| Header | The story path and basis path given; anything set aside; `fresh sub-agent` or `fresh session, not independent` |
| Own list | What must be true, read from the sources before the basis was opened: one line each, with its source. A count is enough where the list matches the basis line for line |
| Stale | T1 upward: the source, the version the basis recorded, the version now, and every claim citing it |
| Missed | M1 upward: the statement, its source, and the criterion it bears on |
| Unsupported | U1 upward: the claim id, and what its quote or kind fails to carry |
| Wrong | W1 upward: the claim id, what it says, what the source says, both quoted |
| Not checked | The claim id, why it could not be compared, and who can check it |
| Gaps | The table below |
| Story not well formed | One line per failed contract check: `story fails contract: <part>: <the fault>`, for `prd-to-stories` |
| Questions, ranked | The gap ids that need a person, highest consequence first, each with the criteria it blocks |
| Testable today | The criteria that can have scenarios with real values now, and why each other one cannot |
| Contract | Only when run alone: baseline, trade-off, confidence and check date |

A section with nothing in it says `none`, so a reader can tell an empty result from a skipped one.

## The gaps table

| Id | Lens | Criterion | Kind | What is open | Oracle | Proposed criterion, row or question | Consequence |
|---|---|---|---|---|---|---|---|

- **Kind**: criterion gap, decision needed, new requirement, or story not well formed.
- **Oracle**: the source that says what is expected, by id. Blank only for a decision needed or a new requirement.
- **Proposed**: for a criterion gap, the criterion in Given/When/Then or the example row with its values, citing the oracle; for a decision needed, one question; for a new requirement, where it might go.
- **Consequence**: high or not, with the reason in a few words.

## Worked example: STORY-026, first check

Header: `stories/STORY-026-connect-a-calendar-so-busy-times-close-departures.md` and `tests/STORY-026-basis.md`; nothing set aside; fresh sub-agent.

Stale: none. Every source's last commit, or `updated` date where it was uncommitted, matches the basis.

Missed:

- M1. AC8 says no event title, description, place or guest "is ever stored or shown". The basis's AC8 claim covers only what is stored, so what is shown has no claim. Source: STORY-026 AC8, PRD-002 Rule 5.

Unsupported: none. Wrong: none. Not checked: none.

Gaps:

| Id | Lens | Criterion | Kind | What is open | Oracle | Proposed criterion, row or question | Consequence |
|---|---|---|---|---|---|---|---|
| G01 | Refusals | AC3 | Decision needed | No words when the link opens a file that is not a calendar | none | What does the refusal say then? | not high: nothing is saved either way |
| G02 | Edges | AC5 | Criterion gap | No row where a busy time runs one minute over the start | PRD-002 Rule 9 | Row: E5's departure, busy 07:00 to 09:01; the read; closed. Rule 9: 09:01 is after 09:00, so they overlap | not high: the rule is clear, the row shows the sum |
| G03 | Edges | AC4 | Decision needed | The same link connected a second time | none | Is it refused, or added as a second calendar? | not high: it closes the same departures either way |

Story not well formed: none.

Questions, ranked: G01 (blocks one of AC3's refusals), then G03 (blocks one AC4 row).

Testable today: all eight criteria with real values, but for AC3's words when the link opens a file that is not a calendar.

## What the rebuild takes from it

`build-basis` rebuilds M1 only, quoting Rule 5 for the shown part. The second checker gets the same two paths and never sees this report. G01 to G03 go to `write-scenarios` and the owner; they are the story's gaps, not the basis's, so they do not start a second cycle on their own.

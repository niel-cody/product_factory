# The checks

Each check's exact rule, where its data comes from, and why the threshold is what it is. Change a threshold here, with its reason, rather than in the workflow.

## Calls due

| Rule | Source |
|---|---|
| Outcome is `open` and check date is on or before today | `record/track-record.md` |
| Allowed outcomes: `held`, `missed`, `reversed`, `superseded`, each with one line on what happened | `standards/output-contract.md` |

If the row names a measure, fetch its current value through the metrics adapter and show it beside the question, with the file or query it came from. Show it; do not judge it. A row whose decision file has `status: reversed` but whose outcome is still `open` is asked first, because the record already disagrees with itself.

## Personas

| Flag | Rule | Why |
|---|---|---|
| Stale | `last_validated` more than 90 days before today | Markets and users drift; a quarter is long enough for a persona to describe last year's user |
| Contradicted | A signal dated after `last_validated` says the opposite of a line labelled evidence or inference | One contradicting signal is a question, not a verdict, so the flag proposes a refresh rather than an edit |
| Thin | `evidence_count` under three, or an evidence share under 0.6 | Under 60% evidence a persona is a proto-persona everywhere it appears, and councils should say so |

## Stuck ideas

An idea is open unless it is `retired` or its verdict is No or Not yet. For each open idea:

| Stuck when | Why |
|---|---|
| No artifact in its chain has a later `updated` than 14 days ago | Two weeks covers a sprint and a holiday; longer silence is a decision nobody made |
| An Amber change in a run's `outputs.md` has waited more than seven days | A queued approval that sits for a week usually means the person did not see it |
| Its latest output is `graded: fail` and no newer run has reworked it | A failed grade with no follow-up leaves the line blocked without anyone saying so |

Name the blocker (the station, the waiting change or the failed finding) and the owner from the artifact's frontmatter.

## Corrections

- Source: every `references/corrections.md` under the installed skills folder. Each line is: date, what was wrong, what it became.
- Group lines by what was wrong, matching on meaning, not exact words.
- A group of two or more lines with no check named is due. Draft one sentence that would have prevented it, say where it goes in the skill (workflow step or definition of done), and show the exact edit.
- On a yes, add the check to the skill and append "check: <the check>" to each line in the group, so the log shows the correction was paid off.

## Promotions

Read every run folder in `factory/runs/`. A run counts as graded when its `grader.md` ends with the grade line. Its action class is in `input.md` under "Gate".

| Promotion | Earned when | Why |
|---|---|---|
| A class to Green | 8 of its last 10 graded runs passed, and no correction was logged against the skills of those runs between the first and last of them | Ten runs is enough to see a pattern and few enough to earn in a month; a correction means a person had to step in, so it resets trust |
| Level 1 to 2 | The last three runs, in date order, had no Red stop | A short clean streak shows the chief and grader work in this workspace |
| Level 2 to 3 | At least one class promoted to Green | Level 3 means named classes run alone; it needs one |
| Level 3 to 4 | Most stations' classes are Green and the runner is installed | Level 4 hands the schedule to the runner, which must exist |

A class with fewer than 10 graded runs is "not yet", with its count, such as "6 of 7 passed".

**Demotion.** A promoted class that has a fail or a correction since its promotion date is proposed for return to its old light. Show the run or correction that triggered it.

**Applying a yes.** Append to `promotions` in `factory/reversibility.yaml`:

```yaml
promotions:
  - { class: amend-approved-artifact, light: green, date: 2027-02-14, evidence: "9 of 10: RUN-2027-01-03-1 to RUN-2027-02-12-2" }
```

For a level change, set `autonomy_level` in `.factory/config.yaml`. Show both edits exactly before making them.

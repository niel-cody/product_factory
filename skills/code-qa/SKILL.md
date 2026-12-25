---
name: code-qa
description: >-
  Reads a repo or a change, without touching it, to show which acceptance criteria its tests cover, which
  they miss, and whether an approved test was loosened. Drafts the missing tests for engineers. Use for
  "which criteria have no tests", "what does this change put at risk", "review the tests on this PR",
  "which test would have caught this". Do NOT use to write a story's scenarios (story-to-tests) or to sort
  results into bugs (tests-to-bugs).
license: Apache-2.0
metadata:
  tier: job
  stage: verify
  station: "any"
  status: new
  tested-on: claude-opus
---

# Code QA

## What it is

Read-only test intelligence, any time after a build exists. It speeds up the part of a code review a product manager cannot do alone: finding out whether the things they asked for are checked every time the code changes.

The one principle: **a test covers a criterion only if it would fail when the criterion is broken.** A test's name proves nothing, and neither does a coverage percentage, which counts lines run and not results checked. So this skill reads what each test asserts.

## The map

| Reads | Writes |
|---|---|
| The repo, or one change to it: the difference, the tests, and the history of both | `tests/STORY-n-coverage.md`, one file for a change or a whole release, named for its lowest story; or `coverage.md` in the run folder when the change has no story |
| The stories' criteria and example rows, and each `tests/STORY-n-basis.md` | One row in `record/track-record.md` |
| For an incident: what happened, when, and the fix if there is one | |

Through the docs adapter for the workspace, and read access to the code. If the code cannot be reached, say so and stop, because coverage guessed from a story is worthless.

## Mode

| Action | Class | Light |
|---|---|---|
| Read code, tests and history; write the draft report | write-workspace-draft | Green |
| Run the test suite | default: it can write data or call outside services | Amber: name the command, and wait |
| Comment on the change in the code host | write-external-tool | Amber: show the exact words, and wait |
| Break a scratch copy on purpose, and delete it after | write-workspace-draft | Green, once running the suite is agreed |
| Change code or tests, commit or push | never: draft the test in the report and an engineer owns it | |

## Workflow

1. **Name the change.** Fix the repo, the version compared from and to, and the stories it serves. Write one sentence a product manager can read: what a user can now do, or what now works differently. If the change also does something no story asked for, say that in a second. Done when the versions and the sentence are written.
2. **Follow who uses it.** For each changed part, list what calls it, and what calls that, until you reach something a user or a schedule sets off. Flag every use on a high-harm path: money, permission, safety, personal data, deletes. Rate a shared helper by its most harmful user, not by its size. Done when each changed part has its users and a harm, or `none found` with how you searched.
3. **Show the plan.** List the criteria to map, the test folders, and the high-harm paths you will read first. Done when the person confirms, or under `run-the-line` when the plan is in `input.md`.
4. **Map criteria to tests.** For each criterion, find the tests that exercise it and read what they assert. Mark it covered, partly covered or not covered, by the rules in the [coverage format](references/coverage-format.md), with file and line. For partly covered, name the missing cases; look at refusals and boundaries first. A skipped test covers nothing. Then test the tests: in a scratch copy, make one small break for each high-harm criterion you marked covered and each gap you suspect, and run the suite. A break that nothing notices moves the mark to partly covered. Never break the real code. Done when every criterion has a mark, and the report counts the breaks noticed and missed, or says why none could be tried.
5. **Check the bar was not lowered.** Compare each test and criterion with the version that was approved. Report any approved test edited, skipped or deleted, any expected value or threshold loosened, and any criterion edited after approval. Give file and line, before and after, and whether the change's description declares it. Each is a question to the owner, never a verdict, because a test can change for a good reason. Done when each one is listed, or the report says none was found and against which version.
6. **Draft the missing tests.** For each gap, write one test in Given, When, Then with real values from the story or PRD, at the lowest level that can catch the fault. If the sources give no value, ask the owner; never take it from the code. Highest harm first. Done when every gap has a draft or a question.
7. **After an incident, work backwards.** Name the test that would have caught it, its level, and why it was missing: no criterion, a criterion with no test, or a test that asserted too little. A missing criterion goes to `log-correction`. Done when all three are answered, or the step does not apply.
8. **Check and hand off.** Check the report against the definition of done, write the track-record row, and hand it to `verify-before-send` as a separate pass. Give the drafts to the engineers who own the code. If you see behaviour that looks wrong, pass it to `tests-to-bugs` as something to try on a build. Done when the grade is pass.

Split work: on more than five stories, one sub-agent per story can do step 4, given only its criteria and the repo. Without sub-agents, take the stories in turn, highest harm first.

When `.factory/config.yaml` has `teach: true`, add the step's note from the teach notes after each step.

## Definition of done

- The first line answers the question: how many criteria are covered, and which gap matters most.
- The versions compared are named, so someone can repeat the reading.
- Every criterion has a mark. Every covered or partly covered one cites the assertion by file and line.
- Every partly covered criterion names its missing cases.
- Every change to an approved test, value or criterion is a question marked `declared` or `undeclared`. None accuses anyone.
- Every draft test has real values, a level and a source. None was written into the repo.
- No gap is called a bug. A missing test means nobody would know, not that it is broken.
- The report is 900 words or fewer, table marks not counted. Covered criteria may share one row a story. Past ten gaps, keep the ten most harmful and give the count of the rest. Never cut a lowered bar.
- In the workspace, the frontmatter is valid: `type: test`, id `STORY-n-coverage`, `station: verify`, where n is the lowest-numbered story covered and `links` lists them all.

## Output contract

The call is which gaps to close first.

- **Baseline**: criteria covered, partly covered and not covered, out of all of them, at the named version.
- **Trade-off**: what closing the top gaps costs, in tests to write, and what stays uncovered.
- **Confidence**: a band, lowered by code that could not be read, uses found by text search alone, and tests read but not run, with what would raise it.
- **Check date**: the next change to the same code, or 30 days. Read then: which drafts were taken up, and any fault in an uncovered criterion.

One row in `record/track-record.md`, outcome `open`.

## Teach notes

See [teach notes](references/teach.md): for each step, what it did, why it matters and what a strong product person watches for.

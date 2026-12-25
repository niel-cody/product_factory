---
name: write-scenarios
description: >-
  Step in story-to-tests: writes a story's test scenarios from its checked basis, one check each, a
  positive and a negative for every breakable claim, every expected value from the story, PRD or a worked
  example. Use for "write the scenarios", "turn this basis into test cases", "what are the negative tests
  for STORY-001". Do NOT use for listing claims (build-basis), to find gaps (check-basis) or to turn results
  into bugs (tests-to-bugs).
license: Apache-2.0
metadata:
  tier: step
  stage: deliver
  station: "10"
  status: new
  tested-on: claude-opus
user-invocable: false
---

# Write scenarios

## What it is

The third step of `story-to-tests`. It turns a checked basis into the scenarios a tester runs and a coding agent builds against, and adds them to the station's file, `tests/STORY-n-basis.md`. It does the part of test design that takes longest by hand: values for every edge, a negative for every refusal, and a check on what the neighbouring stories already test.

The one principle: **a scenario needs a claim to test and a value to expect.** Every scenario cites the claim it tests, and every expected value is taken from the story, the PRD, a screen or a worked example, never from what a build does. A value that waits on the owner holds its row with a question in its place, because a guessed value turns a test into a record of the guess.

## The map

| Reads | Writes |
|---|---|
| The basis in `tests/STORY-n-basis.md`, and the check reports in the run folder | The rest of `tests/STORY-n-basis.md`, in the [test basis format](../story-to-tests/references/test-basis-format.md), with scenarios in the [scenario format](references/scenario-format.md) |
| The story, for its example rows, blockers and owner | |
| Every other file in `tests/`, for the neighbour check | |

Through the docs adapter, files by default. It never reads code, build output or an earlier run's basis.

## Mode

| Action | Class | Light |
|---|---|---|
| Write or rewrite a draft `tests/STORY-n-basis.md` | write-workspace-draft | Green |
| Change a test basis a person approved | amend-approved-artifact | Amber: show before and after, and wait |
| Change another story's test file | not this step: a contradiction goes to the owner | |

## Workflow

1. **Read what the scenarios rest on.** List every claim id from the basis with its marks, every gap from the last check report, and every item the reports left open. Done when each claim and gap is listed once.
2. **Check the order.** Read the story's links for any `blocked by STORY-n`. Say which stories it waits on and whether their test files exist, because a scenario that needs another story's behaviour cannot run before it. Done when the waits-on line is written.
3. **Show the outline.** For each claim, the scenarios planned: from which example row, positive or negative, held or not. In the chain, the outline goes to the run folder; run alone, show it and wait. Done when every claim has a planned scenario, a held row or a Not covered reason.
4. **Start from the example rows.** Each row is covered, with its exact values, in one of two ways: by a scenario of its own, citing the row id, or by a named scenario that already proves it. That scenario cites both rows and says why, such as "13:00 to 15:00, which is E6's time". Fold only a row that cannot fail unless the other does. An illustrative input is a test choice and stands; an illustrative expected value holds the row with `Ask owner: <question>`. Done when every example row has a scenario or names the one that proves it.
5. **Add what the rows miss.** Every claim gets at least one scenario. Every breakable claim (a never line, a limit, who may act, a refusal) gets one scenario that is allowed and one that is turned away, and the second checks both what is refused, with its message, and what stayed as it was, compared with its starting value. Look at limits, combinations of conditions, changes of state, who may act, dates, records that already exist and a step that fails halfway, as the [scenario format](references/scenario-format.md) sets out. A criterion gap's proposed row is written with its oracle's value and marked `proposed` until the owner says yes. Leave out a row that can only fail when another row already fails. Aim for 10 to 14 scenarios; 16 is the limit, because a tester skims a longer list. Done when every claim and every gap that names a row is covered.
6. **One check each.** Each scenario checks a single value that could come out wrong, looked at in one place at one moment. Split any "and also check" into a follow-on, `After S<n>`. The one exception is an example row with two results, or a refusal and what it left unchanged: keep them in one scenario, as checks (a) and (b), so a failure still says which broke. Done when no Then holds two checks without letters, and none holds three.
7. **Check the neighbours.** Read every other test file that cites the same PRD rules. Same start and action with a different result is a contradiction: never settle it, put both rows to the owner as a gap. A scenario another file already holds is not written again: name the covering id under Not covered. Done when every overlap is named and every contradiction is a gap.
8. **Write the file.** Add to `tests/STORY-n-basis.md`: the check findings, the gaps, the scenarios and any new Not covered lines, with the verdict `Amber (not run)`, because nothing has run yet. On a rerun, keep each scenario's id where its claim is unchanged and mark a scenario whose claim is gone `retired`; never renumber or delete. Before anything has run, a repeat may be folded: its id is not used again, and a line under the table says where it went (`S06 into S05`). Point any other test file that cites it to the new row. Done when the file passes the definition of done.

Split work: one doer per group of stories, and the neighbour check once every group has written, as [the chain](../story-to-tests/references/chain.md) sets out.

## Definition of done

- Every scenario cites at least one claim id; every claim has a scenario, a held row or a Not covered line with its reason.
- Every breakable claim has a positive, and a negative that checks the refusal with its message, where it has one, and what did not change, with its before and after values.
- Every example row in the story has a scenario with its exact values, or is cited by the named scenario that already proves it.
- Every expected value is a count, amount, status or exact screen words, from a named source, with arithmetic shown; none comes from a build.
- Every value that waits on the owner holds its row with `Ask owner: <question>` and the gap id.
- Each scenario makes one check, or two lettered (a) and (b) for an example row with two results or a refusal; follow-ons read `After S<n>`.
- 10 to 14 live scenarios where the claims allow it, never more than 16, and none that can only fail when another already does.
- The waits-on line is written; every neighbour overlap is named and every contradiction is a gap.
- The verdict is `Amber (not run)`; ids are never renumbered; no scenario is deleted, and a folded one says where it went.

## Output contract

The verdict `Amber (not run)` is the call: nothing is tested until a build runs the scenarios. Inside the chain, `story-to-tests` carries baseline, trade-off, confidence and check date in its hand-off and writes the one track-record row. Run alone, the file's hand-off gives the four parts: baseline (scenarios with real values against held), trade-off (what the held rows leave untested), confidence (lowered by contradictions and held critical rows), and the check date when the results file is written, with a row in `record/track-record.md`.

## Teach notes

See [teach notes](references/teach.md): for each step, what it did, why it matters and what a strong product person watches for.

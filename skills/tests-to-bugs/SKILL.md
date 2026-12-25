---
name: tests-to-bugs
description: >-
  Turns test results into bugs, improvements and questions, each held against the rule that says what
  should happen, then gives a Red, Amber or Green release verdict. Use for "turn these results into
  bugs", "bug or just an improvement", "can we release this", "retest the fix". Do NOT use to write
  the scenarios (story-to-tests), to hunt for faults (exploratory-qa) or to map criteria to code tests
  (code-qa).
license: Apache-2.0
metadata:
  tier: workflow
  stage: verify
  station: "13"
  status: new
  tested-on: claude-opus
---

# Tests to bugs

## What it is

The last step of station 13. It speeds up triage: the meeting where a tester, an engineer and a product manager argue about whether something is a bug, how bad it is, and whether it can ship.

The one principle: **a bug is a broken promise, so name the promise.** The source that says what should happen is the **oracle**: a criterion, an example row, a PRD rule, a decision, a design or a model. If one is broken, it is a bug, even if the story missed it. If none speaks, nobody can say it is a bug yet, and the owner gets a question.

## The map

| Reads | Writes |
|---|---|
| `tests/STORY-n-basis.md`: every live scenario row | `tests/REL-n-verdict.md`: the verdict, every row, every finding |
| What was found on a named build: `tests/STORY-n-results.md` from `exploratory-qa`, `tests/REV-n-persona-uat.md`, `tests/REV-n-accessibility.md`, a tester's notes, screenshots | `tests/bugs/BUG-n-<slug>.md`, one per bug |
| The oracles: stories, PRD, decisions, `designs/`, `models/` | One row in `record/track-record.md` |
| Open and closed bugs, in `tests/bugs/` and the tracker | Bugs in an outside tracker, through its adapter, after a yes |

One verdict file covers one release. It takes the REL number of `stories/REL-n-build-brief.md`, or the next free one if there is no brief. The story results files belong to `exploratory-qa`: read them, never edit them.

## Mode

| Action | Class | Light |
|---|---|---|
| Write or update the draft verdict and bug files | write-workspace-draft | Green |
| File, change or close a bug in an outside tracker | write-external-tool | Amber: show the exact words, and wait |
| Change a story, PRD or scenario to match what was found | not this skill: `prd-to-stories`, `grill-me` or `write-scenarios` | |
| Send results outside the workspace | publish-or-send | Red |
| Release, or accept a known fault | a person, always | |

## Workflow

1. **Fix the build and the rows.** Name the build under test and its version. List every live row from each story's test basis, and mark each `pass`, `fail`, `blocked` or `not run`, with its evidence. Copy results from the story results files as they stand. A result with nothing to show for it is `not run`, and so is a row with a held value. Done when every live row is listed once.
2. **Show the plan.** Say how many rows failed, what was seen that no row covers, and which results come from another build. Done when the person confirms, or under `run-the-line` when the plan is in `input.md`.
3. **Try each fault again.** Take the count from the tester's file if it was seen twice or more. Repeat every other fail and unexpected sighting from the same start, and write `Seen: 2 of 3 tries`. If you cannot reach the build, use the tester's count and say so. A fault in the tester's own set-up makes the row `not run`, with the reason. Done when each has a count.
4. **Find the oracle and sort.** For each one, search the sources in the order the [sorting rules](references/sorting-rules.md) give, cite the line, and sort it: bug, improvement, question, idea or scenario fix. When no oracle speaks, or two disagree, draft the question with options and a recommendation. Never settle it yourself. Done when every finding has an oracle cited, or a question.
5. **Merge and match.** One defect is one bug. If the happy path fails, write one blocking bug that names the rows it blocks. Then search open and closed bugs by place and symptom: add a sighting to an open one, and reopen a closed one as a regression. Done when no two bugs share a cause you can see.
6. **Rank and rule.** Give each bug where it came from, its severity by harm, and whether it blocks, all from the [sorting rules](references/sorting-rules.md). Write which blocking rule applies (B1 to B4), or `no`. Done when no bug blocks without a rule.
7. **Raise a critical fault at once.** Do not wait for the file: tell the owner what was seen, how often and on which build. Seen once and with no blocking rule, it stays `unconfirmed`, and is not filed as a bug until it is seen again or the owner says to. Done when the owner has been told, or there is none.
8. **Write the files.** Follow the [verdict format](references/verdict-format.md). Then run `node scripts/check-verdict.mjs <verdict file> <basis file> ...` from this skill's folder. It works out the verdict from the tables and fails on a missing row, a bug with no oracle or a verdict that does not match. Fix the table, never the verdict alone. Done when it prints `ok`.
9. **Hand off.** Put the verdict to the person with its reasons, then the questions one at a time. The verdict is advice. Their release decision goes to `decision-log`, in their words. An answer that changes the spec needs the exact words, before and after: put them through the spec's own size check first, so the person is not asked twice. Offer the bugs to the tracker, showing each before it is filed. Route the rest: ideas to `feedback-to-idea`, scenario fixes to `write-scenarios`, and a bug that a story or PRD let through to `log-correction`, naming the check it escaped. Hand the verdict file to `verify-before-send` as a separate pass. Done when the grade is pass and each question has an answer, or an owner and a date.

**Retest.** On a new build, name it at the top and have the rows run again (`exploratory-qa`). A bug closes only when its row passes on that build. "Fixed" from an engineer moves it to `fixed`, not `closed`. A bug with no row gets one first, through `write-scenarios`. A pass from an older build counts as `not run`, because the fix may have broken it. Then repeat steps 3 to 9.

Split work: with more than ten findings, one sub-agent per story can find oracles for step 4, given only the findings and the sources. Steps 5 to 9 stay with one reader, who can see the repeats. Without sub-agents, take the stories in turn.

When `.factory/config.yaml` has `teach: true`, add the step's note from the teach notes after each step.

## Definition of done

- `scripts/check-verdict.mjs` passes, run with the basis file of every story in the release.
- The verdict is on the first line under the title, with the build it is about and one sentence of reasons.
- Every fail and every unexpected sighting is in one finding that names where it was reported (file and id), with its oracle cited by file and rule, or a question with options, a recommendation, an owner and a date.
- No improvement blocks. Every blocking bug names its rule.
- Each bug file holds one defect, can be followed by someone who was not there, and is 200 words or fewer.
- Each accepted known fault quotes the owner's words, with name and date.
- The verdict file is 700 words or fewer outside the rows and findings tables. Cut improvements to one line each first; never cut a blocking bug or a question.
- Nothing went to a tracker without a yes. No release decision was made by the skill.

## Output contract

The verdict is the call: Red, Amber or Green, by the rules in the [sorting rules](references/sorting-rules.md).

- **Baseline**: rows passed, failed, blocked and not run, out of all live rows, on the named build.
- **Trade-off**: what shipping now would put on users, and what waiting would delay.
- **Confidence**: a band, lowered by rows not run, faults seen once and high-harm passes no person looked at, with what would raise it.
- **Check date**: 30 days after release, or the next build if it is not released. Read then: bugs users found that a row should have caught.

One row in `record/track-record.md` per verdict, outcome `open`. A new verdict on a new build is a new row.

## Teach notes

See [teach notes](references/teach.md): for each step, what it did, why it matters and what a strong product person watches for.

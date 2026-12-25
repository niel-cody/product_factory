---
name: story-to-tests
description: >-
  Turns each story into a test basis: the claims the story and its PRD make, the gaps a tester would
  find, and scenarios with expected values, checked by a fresh reader. Use for "write the tests
  for this story", "is this story ready to test", "build the test basis for STORY-003", "what should we
  test". Do NOT use to cut or fix stories (prd-to-stories), to grade a document
  (verify-before-send) or to turn test results into bugs (tests-to-bugs).
license: Apache-2.0
metadata:
  tier: workflow
  stage: deliver
  station: "10"
  status: new
  tested-on: claude-opus
---

# Story to tests

## What it is

Takes each story from station 9 to a test basis that a tester can run and a coding agent can build against. It speeds up the test planning a tester does when a story reaches the top of the backlog, and turns the "what about...?" questions of refinement into answers before anyone builds.

The one principle: **the chain fixes the order, the steps do the work, and nothing leaves the workspace without a person.** Three steps run in order. `build-basis` lists every claim with its source. `check-basis` reads the sources afresh, in a clean context, and finds what the basis missed and what the story leaves open. `write-scenarios` turns the checked claims into scenarios. Scenarios written before the claims are checked test what the writer assumed, so the order is fixed. This skill adds no method of its own: it runs the steps, keeps the checker clean, routes each gap to the person who can answer it, and writes the station's output.

## The map

| Reads | Writes |
|---|---|
| `stories/STORY-n`, its status, owner and links, through the docs adapter | `tests/STORY-n-basis.md` per story, in [the test basis format](references/test-basis-format.md) |
| What each step reads: the PRD, grill record, decisions, glossary, `designs/PRD-n/`, `models/` | `factory/runs/RUN-<date>-<n>/`: `input.md`, `outputs.md` and each check report, as [the chain](references/chain.md) names them. No copy of the basis |
| Other `tests/` files, for the neighbour check | One row in `record/track-record.md` |
| `.factory/config.yaml`: owners, teach mode | Gaps and proposed criteria in the work tracker, through the ideas adapter, only on the owner's yes |

Leave files from earlier runs closed: whatever they missed, you would miss too. Start from the sources every time. It never reads comments, code or build output, because a test written from the build only proves the build does what it does.

## Mode

| Action | Class | Light |
|---|---|---|
| Write run folder files and a draft `tests/STORY-n-basis.md` | write-workspace-draft | Green |
| Change a test basis a person approved | amend-approved-artifact | Amber: show before and after, and wait |
| Change a draft story to close a gap | not this skill: route it to `prd-to-stories` | Green there |
| Change an approved story (a new criterion, new words) | amend-approved-artifact, run through `prd-to-stories` | Amber |
| Write gaps, questions or scenarios into a tracker | write-external-tool | Amber |
| Send questions to anyone outside the workspace | publish-or-send | Red |

The skill never edits a story, because a test basis that rewrites its own subject can no longer find the subject's gaps. A source it cannot read is never skipped quietly: it names the source and asks the person to go on without it or stop. Under `run-the-line`, it lists the source in `input.md`, goes on, and marks every claim resting on it `not checked`.

## Workflow

1. **Find the stories and their state.** Read each story's frontmatter and links: status, owner, PRD, and any story it is blocked by. Draft stories run in pre-build mode: nothing goes to a tracker, and gaps route back to `prd-to-stories`. Approved stories run in owner mode: gaps go to the story owner. Done when the plan names each story, its mode, owner and PRD, and every source that could not be read.
2. **Show the plan.** List the stories, how they group, which sources each step will read, and the run folder. Done when the person confirms; under `run-the-line`, when the plan is written to `input.md`.
3. **Build the basis.** Run `build-basis` on each story. Done when each `tests/STORY-n-basis.md` holds its basis, with a version for every source.
4. **Check it in a clean context.** Run `check-basis` as a separate pass given only the story path and the basis path, nothing else from this run. Done when each story has a numbered check report.
5. **Rebuild once, at most.** If the report lists any stale, missed, unsupported or wrong item, run `build-basis` on exactly those items, then a new clean `check-basis`. There is no third cycle, because a basis still wrong after two checks needs a person, not another pass. Whatever the second check still lists goes to Open items in the hand-off, and the rows resting on it are held for the story owner. Done when the basis has a clean check, or two checks with the remainder listed.
6. **Write the scenarios.** Run `write-scenarios`, which adds the scenarios to the same file. Done when every claim has a scenario, a held row or a Not covered line.
7. **Put the gaps to the owner.** Show the gaps ranked, highest consequence first, as [the chain](references/chain.md) routes them. Ask at most seven on their own: money, permissions, personal data, and what leaves the product. Put the rest in one table, each with the words or value you recommend, and ask for one yes or the rows to change, because an owner facing seventeen questions stops reading. Pre-build mode: story-not-well-formed lines and criterion gaps go to `prd-to-stories` for a re-cut, and product questions go into the story's open questions through it. Owner mode: proposed criteria, each with its oracle and values, and questions go to the story owner; a yes that changes the story goes through `prd-to-stories` as an Amber change. Record each answer in its gap word for word, with the person's name and date, or hold the gap. Where an answer gives a value, rerun `write-scenarios` on those rows only. Done when every gap is answered or held.
8. **Hand off and grade.** Write the hand-off section, `outputs.md` and the track-record row. Run `node scripts/check-size.mjs <file>` from this skill's folder: it fails a basis over 2,000 words or 16 scenarios. Cut repeats first. If every scenario still tests something different, the story is too big, so tell the owner and offer `prd-to-stories` for a split. Check the file against the definition of done, then hand it to `verify-before-send` as a separate pass that sees only the test basis, the story, the sources the basis lists, the station's `done_when`, this definition of done and the run's check reports, named as test-result files it may read. Fix what it finds and set `graded: pass`. Offer `stories-to-build` once it exists (check `skills/`). A correction the owner makes goes to `log-correction`. Done when the grade is pass.

Split work: a large set splits into groups of stories, one doer per group for steps 3 and 6, one fresh checker per group, then one grader over the set. Without sub-agents the checker runs in a fresh session and the run record says it was not independent. [The chain](references/chain.md) has the detail.

When `.factory/config.yaml` has `teach: true`, add the step's note from the teach notes after each step.

## Definition of done

Each story:

- `tests/STORY-n-basis.md` exists in [the test basis format](references/test-basis-format.md), with valid frontmatter: `type: test`, `station: test-basis`, id `STORY-n-basis`, a person as owner, links to the story and its PRD.
- `scripts/check-size.mjs` passes: 2,000 words or fewer, one to 16 live scenarios. A row added for a bug found on a build names it (`BUG-004`) and counts towards neither. Aim for 10 to 14, with no repeats.
- The basis is written once, in the tests file; the run folder holds the check reports.
- Every source the steps read is listed with its version; every source that could not be read is named.
- The basis was checked by a fresh reader, in no more than two cycles, or the run record marks the check not independent.
- Every gap is answered: the owner's answer quoted word for word with name and date, or the gap held with an owner, a date and the scenario rows it holds.
- Every claim has at least one scenario, a held row, or a Not covered line with its reason; every breakable claim has a positive and a negative scenario; every example row has a scenario or is cited by the one that proves it.
- No expected value comes from a build; a value waiting on the owner holds its row with `Ask owner: <question>`.
- The verdict reads `Amber (not run)`, and the hand-off names what was written and where.
- Nothing went to a tracker or a person outside the workspace without a yes.

The set: each contradiction between neighbouring test files is put to the owner, never settled; each story names the stories it waits on.

## Output contract

The test basis makes calls: which gaps matter and how much, which criteria can be tested with real values today, and the verdict `Amber (not run)`. The hand-off carries the four parts:

- **Baseline**: the story as it stands: criteria, example rows, claims found, and how many claims have a scenario with real values today.
- **Trade-off**: what the held rows and Not covered lines leave untested until answers arrive, and which criteria cannot be built with confidence until then.
- **Confidence**: that the basis is complete, as a band, lowered by an unread source, a check not independent, or items left after the second check.
- **Check date**: when the story's results file is written at station 13, or 30 days after its build starts, whichever is first. Read then: bugs whose cause is the story or PRD (an escaped gap), by lens, and held rows still unanswered.

One row in `record/track-record.md` per run: date, `story-to-tests`, the basis ids, the call as counts (for example `STORY-026: 37 claims, 3 gaps, 3 held, 16 scenarios, 13 with real values`), confidence, check date and what is read on it, outcome `open`. The steps write no rows of their own inside the chain.

## Teach notes

See [teach notes](references/teach.md): for each step, what it did, why it matters and what a strong product person watches for.

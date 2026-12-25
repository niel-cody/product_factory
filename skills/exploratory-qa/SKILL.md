---
name: exploratory-qa
description: >-
  Runs a release's approved test scenarios on one named build, keeps evidence, then explores around them in
  short timed sessions aimed at the riskiest parts. Use for "test this build", "run the scenarios", "try to
  break it", "poke around for bugs". Do NOT use to write scenarios (story-to-tests), try it as a user would
  (persona-uat), check access needs (accessibility-audit) or rate and file what was found (tests-to-bugs).
license: Apache-2.0
metadata:
  tier: job
  stage: verify
  station: "13"
  status: new
  tested-on: claude-opus
---

# Exploratory QA

## What it is

The first work of station 13. It runs the scenarios a story was approved with, on the build that was handed over, then goes looking for what nobody wrote a scenario for. It speeds up the day a tester spends clicking through a release before anyone dares show it.

The one principle: **a result belongs to the build it ran on.** "It passed" means nothing without which build, where and what was seen. So every result names its build, every new build empties the results nobody reran, and a row that was not properly run says "not run".

## The map

| Reads | Writes |
|---|---|
| `tests/STORY-n-basis.md` for each story in the release, through the docs adapter | `tests/STORY-n-results.md` per story, to [the results format](references/results-format.md) |
| The build notes and release build brief: what is simulated, held or different | Evidence in `tests/evidence/STORY-n/`: screenshots and copied output |
| `prds/RISK-n`, the PRD's rules, and the test cards in `context/personas/`, to aim the charters | One row in `record/track-record.md` |
| The build, through a browser tool; or screenshots and what a person reports | |

It never takes an expected value from the build or its code, because the build would then be marking its own work.

## Mode

| Action | Class | Light |
|---|---|---|
| Write results, evidence and charters | write-workspace-draft | Green |
| Use a test copy of the build with invented data | write-external-tool | Amber: one yes covers the run, for the build, place and accounts shown |
| Anything that reaches a real person, or changes a real customer's record | publish-or-send | Red |
| A real payment | spend-money | Red |
| Fix the build, change a scenario, or rate or file a finding | not this skill: `stories-to-build`, `story-to-tests`, `tests-to-bugs` | |

If the only copy is the live one, say so and run just the rows that read and change nothing, until the person decides about the rest.

## Workflow

1. **Name the build.** Write down its exact version, where it runs, the date, the accounts and data, and what the build notes call simulated or held. If the builder's opinions would steer you, take this from the README or the build brief instead. If the version cannot be told, ask; a run on an unknown build cannot be repeated. If this session also built it, write "not independent" in the results. Done when a stranger could open the same build.
2. **Carry forward honestly.** If results exist from an earlier build, set every row to not run and note its earlier result, as [the results format](references/results-format.md) shows. Done when no row shows a result from another build.
3. **Show the plan.** The rows in order: each story's happy path first, in build order, then money, permission, safety and personal data rows, then the rest. Then three to five charters with their time boxes. Done when the person has said yes to the build, the place and the plan.
4. **Run the happy paths.** If one fails, run it once more from a clean start. If it fails again, stop the run: record one finding, mark every row that needs that path `blocked` by it, and mark the rest `not run`. Do not log each symptom, because they all go away with one fix. Go on only with a new build, or if the person asks for the rows that do not need it. Done when every happy path passes or the run has stopped.
5. **Run the other rows.** Set up the Given exactly, take the one action, then look where the Then says to look. Record what was seen, not "as expected". Use the four results in the results format. Two results that contradict each other are both rerun from a clean start before either is recorded. Done when every live row has a result.
6. **Keep the evidence.** Save it for every fail, and for every pass on a money, permission, safety or personal data row, so another person can look at the same proof. Use invented data only. Done when each of those rows links a file that shows the value.
7. **Explore.** Pick and run charters from [the charter guide](references/charters.md): a mission, a time box, what was tried, what was seen. Stop when the time is up, and write what was left. Something odd is a finding only once it has been seen twice; seen once, say so. Done when each charter is written up, including the ones that found nothing.
8. **Check and hand over.** Run `node scripts/check-results.mjs <basis> <results>` from this skill's folder on each story. Then hand the results to `verify-before-send`, and write the track-record row. Offer `persona-uat` and `accessibility-audit`, then `tests-to-bugs` to rate and file the findings. Done when the script prints ok and the grade is pass.

**Without a browser tool**, give the person one row at a time: the set-up, the one action, and where to look, but not the expected value until they have said what they saw. Record their words and their name.

**Splitting the work.** After step 4, rows can go to one sub-agent per story and charters to one each, if each has its own account and data. Two testers on one account cause faults that are not there. Without sub-agents, run them in turn.

When `.factory/config.yaml` has `teach: true`, add the step's note from the teach notes after each step.

## Definition of done

- Every results file names one build, one place and one date, and every result ran there.
- Every live scenario has a row, and every row is pass, fail, blocked or not run. Blocked names its blocker; not run says why.
- No row whose set-up was skipped is marked fail. No half-checked row is marked pass: it is split.
- Every fail has evidence, and so does every pass on money, permission, safety or personal data.
- Three to five charters ran, or the run stopped at a happy path and says so. Each has a mission, a time box, what was tried and what was seen.
- Every finding gives steps from a clean start, what was expected and its source, what was seen, and how many times.
- No finding is rated, filed or fixed here.
- `scripts/check-results.mjs` passes: 900 words or fewer a file. Over that, shorten what was tried in charters that found nothing; never cut a row or a finding.

## Output contract

The call is how far this build has been tested. It gives no release verdict; `tests-to-bugs` does that. The hand-off carries:

- **Baseline:** the live rows across the release, and the counts for each result on this build.
- **Trade-off:** what is still untested, by row and by charter not run, and which risk in the register that leaves open.
- **Confidence:** a band that the results would come out the same for someone else. Low if the run was not independent or stopped early.
- **Check date:** the next build, or 30 days after launch, whichever is first. Read then: faults found later that a row or charter here should have caught.

One row goes to `record/track-record.md`: date, `exploratory-qa`, the results ids, the counts, confidence, check date, outcome `open`.

## Teach notes

See [teach notes](references/teach.md): for each step, what it did, why it matters and what a strong product person watches for.

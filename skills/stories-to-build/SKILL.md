---
name: stories-to-build
description: >-
  Hands ready stories to a coding agent or a team with a one-page build brief, tracks the build, checks it
  and links it back to each story. Also builds a small working prototype app. Use for "build these stories",
  "hand this to the coding agent", "give the team the build brief", "is the build done". Do NOT use for
  clickable screens (prd-to-prototype), cutting stories (prd-to-stories) or testing a build (exploratory-qa).
license: Apache-2.0
metadata:
  tier: workflow
  stage: build
  station: "12"
  status: new
  tested-on: claude-opus
---

# Stories to build

## What it is

Takes one release's ready stories to a build that someone can run and test. It speeds up the hand-over a product manager gives engineers at the start of a build, and the chasing at the end of it: what was built, what differs, where it is. A product manager with a coding agent can use it to build a small working prototype app.

The one principle: **the builder does not lower the bar.** Whoever builds may not change the criteria, the approved scenarios or the expected values. A builder under pressure can always make a test pass by changing the test, so a change to the bar is declared, with a reason, and goes back to its owner.

## The map

| Reads | Writes |
|---|---|
| The release's stories, their PRD and decisions, through the docs adapter | `stories/REL-n-build-brief.md`, one page, to [the brief template](references/brief-template.md) |
| `tests/STORY-n-basis.md` for each story | In the run folder: `bar.json` and one `build-STORY-n.md` per story, to [the build notes](references/build-notes.md) |
| `context/glossary.md`, `models/` and `designs/PRD-n/`, where they exist | In each story: `station: build` and a two-line Build section |
| The code's own instructions, structure and checks | One row in `record/track-record.md`; the tracker, through its adapter, on a yes |

## Mode

| Action | Class | Light |
|---|---|---|
| Write the brief, the bar and the build notes | write-workspace-draft | Green |
| Let a coding agent write code in the named repo or folder, inside the workspace or out, never on the main branch | write-external-tool | Amber: one yes covers the release, for the repo, branch and stories shown |
| Send the brief or stories to the team's tracker | write-external-tool | Amber: show the exact items |
| Add the Build section to an approved story | amend-approved-artifact | Amber: show the exact lines |
| Change a criterion, scenario or expected value | not this skill: the owner decides, through `prd-to-stories` or `story-to-tests` | |
| Use a paid service, or real customers' data | spend-money, or publish-or-send | Red |

Putting the build in front of customers is never in scope. The skill stops at a build that can be run and tested, and does not merge to the main branch.

## Workflow

1. **Check the stories are ready.** From this skill's folder run `node scripts/bar.mjs set <workspace> <run folder>/bar.json STORY-n ...`. It checks that each story and its test basis exist and are graded pass, then records every criterion, example row, scenario and build brief as it stands. If it fails, name what is missing and the skill that makes it (`prd-to-stories`, `story-to-tests` or `verify-before-send`), and stop. Then look for anything that must happen before code: an approval in a story's Done line, or a step in the PRD's Order. A pass grade is not a person's approval. Find where each is recorded; one that is not goes to its owner with the yes in step 5. Done when `bar.json` is written and each such condition is met or has an owner.
2. **Pick the route.** Ask which one, unless the person has said: a **coding agent**, or a **team** through their tracker. For a prototype app, take the coding agent route, with invented data and a folder that runs on the person's own machine. Suggest one to three stories; build more if the person asks. Done when the route, the repo or folder, and the branch are named.
3. **Set the order.** Put each story after every story it waits on, from its links and the basis's waits-on line. A loop, or a wait on a story outside the release that is not built, goes to the owner. Then read the scenarios for one that needs a later story, such as a check on removal in a story built before removal. Name it as run later, after that story. Done when every story has a place, and every scenario a story after which it can run.
4. **Write the brief.** Show the order and the not-building list first. Then write one page from [the template](references/brief-template.md), at most 500 words. Point to files by path and id; do not copy criteria, because a copy goes stale. A new app has none of what the stories call "as today", so list those parts and give them to the first story as stand-ins. List every held scenario: the builder leaves that part out and says so, and never guesses its value. Run `node scripts/bar.mjs brief <brief> <run folder>/bar.json`. Done when it prints ok and `verify-before-send` has graded the brief pass.
5. **Get the yes, then hand over.** Show the brief, each unmet condition from step 1 as a question, the repo and branch, and anything that will go to the tracker, word for word. Done when the person has said yes to what they saw.
6. **Build.** Done when every story has build notes or a named reason it stopped.
   - **Coding agent:** one story at a time, in order, one fresh sub-agent each, given the brief, its story, its basis and the code. It writes the story's checks first, runs them and keeps the failing output, because a check never seen to fail may test nothing. Then it writes code until they pass. Run every earlier story's checks before starting the next. Without sub-agents, take the stories in turn and finish each before the next.
   - **Where a story says something is deleted:** list everything that points at it, not only the field that holds it: marks, messages, log lines, the time of the opposite event, and ids that count up. Each goes too, or its owner says it may stay.
   - **Team:** create or link one tracker item per story, in order. Read the items' state when the person asks or the line runs, and report what moved, what is stuck and who holds it.
7. **Run the checks yourself.** "It passes" is a claim until someone other than the builder has run it. Run the checks on the finished build, from a clean copy, outside the builder's session, or read the team's own build check. Record the run: which build, who ran it, when, and the counts. Done when each story names its run, or says "not yet run by anyone but the builder".
8. **Check the bar.** Run `node scripts/bar.mjs check <workspace> <run folder>/bar.json`, and read what changed in the code's own checks since they were first written. Match each change to one declared in the build notes. An undeclared change is a question for the owner ("S05 expected 0, now expects 1. Did you agree this?"), not a verdict on the builder. Write each agreed change in that story's Bar line; the script fails notes that say "no changes" when there is one. Done when every change is declared or asked.
9. **Link it back.** Show the Build lines for every story together, and add them on one yes. Hand the stories and build notes to `verify-before-send`, then write the track-record row. Offer `exploratory-qa` with the build's name and how to run it. Done when each story links to its build and is graded.

When `.factory/config.yaml` has `teach: true`, add the step's note from the teach notes after each step.

## Definition of done

- Every story and basis was graded pass before the build began, and `bar.json` was written first.
- The brief passes `scripts/bar.mjs brief`: 500 words or fewer, every story in its order, after each story it waits on, with its held scenarios.
- Every approval or step that had to come before code is recorded, or its owner answered.
- Each story's checks were seen to fail before its code was written, and the build notes say where that output is. On the team route, the notes say so if nobody recorded it.
- Each story has a link to the build that delivers it, and build notes of 120 words or fewer: what was built, what differs and why, what is simulated, how to run it.
- Each story names the run that checked it and who ran it, someone other than the builder.
- `scripts/bar.mjs check` ran on the finished build, and every change to the bar is declared or put to its owner.
- Held scenarios were left out, not guessed. Nothing was put in front of customers.

## Output contract

The call is "built to the bar", made for each story in the hand-off.

- **Baseline:** the stories, criteria and live scenarios in `bar.json`, and how many scenarios are held.
- **Trade-off:** what was left out or simulated, and what that stops a tester from checking.
- **Confidence:** a band. Low while only the builder has run the checks; no higher than medium while a change to the bar is unanswered.
- **Check date:** when station 13 has results for this build, or 14 days after hand-over, whichever is first. Read then: the happy paths that failed, and faults the build's own checks missed.

One row goes to `record/track-record.md`: date, `stories-to-build`, the brief's id, the call as counts, confidence, check date, outcome `open`.

## Teach notes

See [teach notes](references/teach.md): for each step, what it did, why it matters and what a strong product person watches for.

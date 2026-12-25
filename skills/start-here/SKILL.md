---
name: start-here
description: >-
  The onboarding journey: a ten-minute tour of the line on a worked example, then set-up of a
  workspace with context, personas, line and gate, then a first real idea taken to a graded PRD,
  then the autonomy ladder. Use for "I'm new, where do I start", "set up the factory", "give me
  the tour", "onboard my team", "how do I level up". Do NOT use to route one request
  (factory-compass) or to build personas alone (build-personas).
license: Apache-2.0
metadata:
  tier: way-in
  stage: all
  station: "all"
  status: new
  tested-on: claude-opus
---

# Start here

## What it is

The way in for a new person or team: a first real win inside an hour, and a factory they trust inside a month. It replaces the onboarding week nobody has time for: the shadowing, the template hunt and the first spec written alone. The principle: **show the whole loop before asking for anything**, so every set-up question lands on an idea the person has already seen work.

Four stages. Run them in order for a newcomer; jump to the right one for anyone returning.

| Stage | Time | They leave with |
|---|---|---|
| 1. The tour | about 10 minutes, no set-up | The six ideas: line, station, gate, council, record, correction |
| 2. Set up | 30 to 45 minutes | A reviewed workspace with context, personas, line and gate |
| 3. First real run | under an hour | One graded PRD on a real idea they would show their team |
| 4. Level up | weeks | A factory that runs more of the line each week |

## The map

- **Reads:** the chosen folder (an existing `.factory/config.yaml` means resume, not restart); everything in `signals/`; the worked example at `../../examples/waypoint/` and its script `TOUR.md`; the starters in `../../verticals/`, if that folder exists; the adapters in `../../adapters/`; on return visits, `record/track-record.md`, `factory/runs/` and `factory/reversibility.yaml`.
- **Writes:** the workspace layout in [workspace.md](references/workspace.md); `factory/line.yaml`, `factory/reversibility.yaml` and `.factory/config.yaml`, copied from [line defaults](../../line/line.yaml); `context/product-brief.md`, `strategy.md`, `glossary.md`; the set-up run record. All through the files adapter.
- **Calls:** `build-personas` (stage 2), `run-the-line` (stage 3), `verify-before-send` (the grader), `check-factory` (promotions in stage 4), `build-vertical` when no starter fits.

## Mode

| Action | Class | Light |
|---|---|---|
| Copy the tour example, create folders, write context drafts and the run record | write-workspace-draft | Green |
| Change an existing workspace's context, line or gate, or raise `autonomy_level` | amend-approved-artifact | Amber |
| Test or configure an adapter other than files | write-external-tool | Amber |
| Push a team workspace to a shared remote, or invite anyone | publish-or-send | Red |
| Remove or overwrite any file the person already has | delete | Red |

Nothing here spends money: every default is free. Overwriting counts as delete, so an existing file is kept and the change is shown as a diff instead.

## Workflow

Teach mode: when `teach: true` or the person says "teach me as you go", add three short lines after each step from [teach.md](references/teach.md). Stage 1 always teaches.

1. **Read the situation.** No workspace in the folder: recommend the tour, then set-up. A workspace with no runs: stage 3. Runs on record: stage 4. Done when you have named the stage, said why, and the person has agreed or picked another.

*Stage 1, the tour.*

2. **Run the tour.** Copy `../../examples/waypoint/` to `waypoint-tour/` in the current folder, so the person's actions never change the committed example. Follow `TOUR.md` beat by beat in the order of [tour.md](references/tour.md): the six ideas in order, a grader catching a fault, two council members disagreeing, a Red light stopping the line, and three acts by the person (answer one grill question, overrule one council verdict, approve one Amber action). Done when all three acts are recorded in the tour copy and the person has said in their own words what the gate is for.

*Stage 2, set up.*

3. **Lay out the workspace.** Ask which folder or repo to use; recommend a new private repo, because git gives the record its history. Show the tree first, then create it and copy the line defaults. Done when the tree matches [workspace.md](references/workspace.md) and no existing file was changed.
4. **Read the signals first.** Invite the person to drop notes, transcripts, tickets, reviews or CSVs into `signals/`, then read every file and pre-answer the [question bank](references/interview.md) with sources. Done when each question is marked answered from signals (with the path), to ask, or safe to default.
5. **Interview.** Ask who is setting up first, and the name to record (never one found on the machine), because it shapes everything after (see [roles.md](references/roles.md)). Then use the `grill-me` [interview engine](../grill-me/references/interview-engine.md): one question at a time, each with your recommended answer and why; show pre-answered questions for confirmation rather than asking cold; challenge a weak answer once, then accept the person's call; park what cannot be answered with an owner. Ask twelve at most, the starred ones, and show the defaults for the rest as one list, because set-up must leave time for a first run. Write the record as you go to `factory/runs/RUN-<date>-<n>/interview.md` (the run's record, not the question bank of the same name): each question, your recommended answer, the person's answer in their words, and whether it was resolved, parked or defaulted. It is a test-result file, so keep it apart from the run's `input.md`, which no grader reads. Done when every branch is resolved, parked or defaulted and each has its row in `interview.md`.
6. **Load the vertical starter, if one exists.** Match the industry to a folder in `../../verticals/` and read its five files. If that folder is missing or nothing in it fits, offer `build-vertical`; where it is not installed, set `vertical: custom` and carry on, taking segments, risks and metrics from the signals and the interview instead, because a missing starter only means more interview questions. Done when `vertical` is set in the config.
7. **Write the context.** Show the outline of `product-brief.md`, `strategy.md` and `glossary.md`, then write them. Label every claim: signal-backed lines `[E: path]`, reasoning `[I]`, the person's beliefs `[A]`. A meaning read from how a word is used is `[I]`. A pre-answer from step 4 cites the line that holds it, or goes back to "to ask". Then audit every `[E]` line as `build-personas` step 10 does, copying its backing words into the run folder's `audit.md`. Done when all three carry valid frontmatter and a computed `evidence` share, and every `[E]` line has its backing words in `audit.md`.
8. **Build the personas.** Call `build-personas`: synthesis mode when signals hold real people, interview mode otherwise. A fresh workspace has no seat or lens files, so every member starts as a proto-persona; that is expected, and its validation plan is how it grows. The personas take their own run and their own grade, so step 11 grades the set-up alone. A doer that cannot start sub-agents stops after the calibration answers and hands them back for marking, as `build-personas` says. Done when `context/personas/README.md` and `context/segments.md` exist and the personas run is graded.
9. **Offer adapters.** Detect which tools the agent can reach (connected servers, command-line tools) and match each to a folder in `../../adapters/`. Recommend files unless the team already works in a tool every day. For an outside tool, ask which repo, project or page to use and save it under `adapter_targets`. Done when each of the four adapter slots in the config has a value, and any non-files adapter has passed one read and the person knows its writes wait as Amber.
10. **Shape the line and the gate.** Adapt `factory/line.yaml` to the role and the product (switch off stations they will not use, set run conditions) and show the diff. Keep `reversibility.yaml` at the defaults or stricter: everything Amber or Red except workspace drafts, no promotions. Set `autonomy_level: 1`, `setup_role` and `teach`. For a leader, add team mode from [roles.md](references/roles.md) and hand over the [team walkthrough](references/team-walkthrough.md). Done when the person has approved the line diff and the gate, and the run record says so.
11. **Grade the set-up.** Run the workspace check first (`node scripts/check-workspace.mjs <workspace> --unlabelled <context file>` from the factory folder, after one `npm ci` there, where Node is installed; otherwise check every quote against its file by hand) and fix what fails, except "must be graded pass", which only the grade clears. Then hand the context files and the run's `interview.md` to `verify-before-send`, which reads it as a test-result file. Done when its last line is `GRADE: pass`, or every finding is fixed or parked with the person.

*Stage 3, first real run.*

12. **Pick the smallest real idea.** From `signals/`, propose three candidates ranked by size (one user group, one problem, a result visible within weeks, no Red action needed) and recommend one. Write the three and the person's pick, word for word, to `candidates.md` in a new run folder for the pick (not the set-up run), a test-result file the triage and the idea may cite. The pick is not a station, so it takes no grade. Done when the person has picked and the pick is in `candidates.md`.
13. **Run it to a graded PRD.** Hand the idea to `run-the-line` from signal to PRD, with the person at every Amber. The signal station still triages every theme in `signals/` (attached, held or ignored), because the other candidates live there. Note the time from step 3 to the grade. A verdict of Not yet or No is a real result, not a failure: record it and offer the next candidate. Offer `grill-me` and `prd-to-stories` if they want to go on. Done when the PRD carries `graded: pass` (or a fail the person chose to fix later) and the time is in the run record.

*Stage 4, level up.*

14. **Show the ladder.** On a return visit, read the record and place the workspace on the [autonomy ladder](references/ladder.md): current level, the evidence for the next one, and what is missing. Promotions come only from `check-factory` and only a person accepts them. Done when the person has seen their level and one concrete next step.

## Definition of done

- Tour: three acts recorded in `waypoint-tour/`, the six ideas shown in order, the gate explained back in the person's words.
- Workspace matches the layout; `.factory/config.yaml` has product, owner, vertical, four adapters, `teach`, `autonomy_level: 1` and `setup_role`.
- `factory/reversibility.yaml` is the defaults or stricter: only `write-workspace-draft` is Green, `promotions` is empty.
- Context files have valid frontmatter, a person as owner, every claim labelled and the `evidence` share computed.
- Every interview question carried a recommended answer; every branch is resolved, parked with an owner, or defaulted.
- Personas and segments exist from `build-personas`; the line diff was approved by the person.
- Stage 3 ends with a PRD graded by `verify-before-send` and the elapsed time recorded.
- Nothing left the workspace without an Amber approval; no existing file was removed or overwritten.

Then hand the set-up to `verify-before-send` as the grader.

## Output contract

The set-up recommendation is a call: the line shape, the adapters and the first idea. It goes in the run record with a **baseline** (level 1, no runs, the evidence share of the context), the **trade-off** (stations switched off and what that skips), a **confidence** and what would change it, and a **check date** 30 days on, reading runs completed, graded passes, Red stops and corrections. Write one row to `record/track-record.md`. Stage 4 makes no call of its own; promotions are `check-factory`'s.

## Teach notes

See [teach.md](references/teach.md): per step, what it did, why it matters, and what a strong product person watches for.

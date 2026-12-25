---
name: run-the-line
description: >-
  The chief: reads where an idea stands from its files, works the next station through that
  station's skill, has a separate pass grade the output, and applies the gate. Use for
  "run the line on IDEA-002", "what's next for this idea", "keep it moving", "where is it all
  up to". Do NOT use to do one station's job by name (use write-prd, prd-to-stories and the
  rest), to find a skill (use factory-compass) or for the weekly read-back (use check-factory).
license: Apache-2.0
metadata:
  tier: workflow
  stage: all
  station: "all"
  status: new
  tested-on: claude-opus
---

# Run the line

## What it is

The chief. It reads where an idea stands, hands the next station to that station's skill, has a separate grader check the output, and applies the gate. It only routes and gates. It never does a station's work itself, because a chief that also does the work ends up grading its own homework and stops seeing the line.

It speeds up the weekly pipeline review: where each idea is, what it waits on, and who has to sign what.

## The map

| Reads | Writes |
|---|---|
| `factory/STOP` (whether it exists) | `factory/runs/RUN-<date>-<n>/input.md` and `outputs.md` |
| `.factory/config.yaml`: `autonomy_level`, `owner` | `graded` and `light` in each gated output's frontmatter |
| `factory/line.yaml`, `factory/reversibility.yaml` | |
| The frontmatter of every artifact | |

The grader writes `grader.md` into the same run folder. Station skills write their own outputs through their own adapters. The chief reads and writes through the files adapter only, because state must be readable from files even when ideas live in another tool (that adapter keeps a stub per artifact).

## Mode

- **Runs alone (Green):** reading state, writing run records, and setting `graded` and `light` on a draft output. All of it is `write-workspace-draft`.
- **Promoted classes:** a class listed under `promotions` in `factory/reversibility.yaml` also runs alone, at autonomy level 3 or above.
- **Waits for a person (Amber):** any station action in `amend-approved-artifact` or `write-external-tool`. The chief queues the exact change and pauses that idea. A yes covers only the exact change the person has seen, before and after; a yes given in advance, to changes not yet written, approves nothing. The same holds for an approval on a condition ("once these are fixed, approved"): it takes effect when the person has seen the fixes and says so.
- **Stops and asks (Red):** `publish-or-send`, `delete`, `spend-money`, and any failed grade.
- **Autonomy level** from `.factory/config.yaml`: 1 works one station per request, then stops and shows the result; 2 keeps going while each station passes Green; 3 adds promoted classes; 4 behaves as 3 in chat (the runner does scheduled work). A missing or unknown level counts as 1, because the gate fails safe.

## Workflow

1. **Check the stop switch.** If `factory/STOP` exists, say so and run nothing. Check again before every station, because a person may drop the file mid-run. Done when STOP is absent, or you have stopped and said why.
2. **Fix the idea.** Use the id the person named. With none named, list each open idea with its next station, one line each, recommend one and wait. With signals but no idea yet, start at the signal station, which writes the idea and gives it its id. With no `.factory/config.yaml`, offer start-here and stop. Done when one idea id is fixed, or the signal station is next.
3. **Read the state.** From frontmatter alone, build the idea's chain: the idea, every artifact linked to or from it, and every artifact linked to or from those. Mark each station in `factory/line.yaml`, in order, as done, in progress, skipped or missing by the rules in [station-picking.md](references/station-picking.md). Done when every station has a mark.
4. **Pick the station.** Take the first station that is not done or skipped and whose `needs` are all done or skipped: a station that is switched off holds nothing up. Apply `enabled`, `optional`, `run_if` and `proceed_if` as the reference says; a condition that needs the body of an artifact is read once and quoted in the run record. Show the person the board (station, mark, artifact) and the pick. Done when one station is picked, or the line has stopped for this idea with its reason.
5. **Open the run record.** Create `factory/runs/RUN-<date>-<n>/input.md` from [run-record.md](references/run-record.md): idea, station, skill, inputs passed, action class and autonomy level. Done when the file exists with valid frontmatter.
6. **Delegate.** Give the station's skill only the idea id, the paths of its `needs` outputs, the station's `done_when` and the workspace path. Start one sub-agent per station where the client allows; otherwise run the skill in this session and keep your routing notes out of it. Run `also` skills the same way, and `also_if` skills when their condition holds. If the station's own skill is not installed, stop and name it, because a chief that fills the gap itself has stopped routing. An `also` skill that is not installed is named in the hand-back and the station goes on without it. Done when each skill has reported its output paths.
7. **Grade.** First run the workspace check where Node is installed (`node scripts/check-workspace.mjs <workspace>` from the factory folder) and send failures, other than "must be graded pass" and "which is not graded pass" (an approved artifact citing an ungraded decision, which clears when that decision's grade passes), back to the station's skill, because a grader's time is for judgement, not for what a script finds. Then run verify-before-send as a separate pass that sees four things only: the output, the station's `done_when`, the skill's Definition of done and the sources the output cites (plus the skill's templates, to check shape). Use a fresh sub-agent where allowed, or a fresh pass told to set aside everything else. Never pass it the doer's notes or this run's reasoning, because a reviewer who reads the reasoning grades the reasoning. Done when `grader.md` exists and its last line parses as `GRADE: pass|fail LIGHT: green|amber|red`. A missing or malformed line counts as fail and Red.
8. **Apply the light.** Take the stricter of the grader's light and the light of the next action's class (after promotions and the autonomy level). Then:
   - **Pass and Green:** set `graded: pass` and `light: green` on the output and move on. At level 1, stop and show instead.
   - **Pass and Amber:** write the exact change waiting for approval into `outputs.md`, set `light: amber`, pause this idea and ask the person to approve it. On a yes, hand that exact change back to the station's skill to apply, nothing wider, then continue. Anything the person adds beyond the change they were shown is their own edit, even a one-word fix.
   - **Fail, or Red:** set `light: red`, and `graded: fail` on a fail, then stop, give the grader's blockers and majors in plain words, and ask: rework with the findings, the person edits and you re-grade, or the person switches the station off in `factory/line.yaml`.
   A rework or a person's edits run in a new run folder with a fresh grader, as [run-record.md](references/run-record.md) sets out. Done when the output's frontmatter and `outputs.md` both show the light applied.
9. **Close the run.** Fill `outputs.md`: a path for every output, the grade, the light and what happened (moved on, queued or stopped). If the output makes a call, check its row is in `record/track-record.md`; a missing row goes back to the station skill as a fail. Loop to step 1 for the next station when the level allows. Done when the run folder holds `input.md`, `outputs.md` and `grader.md`, and the person has one line per station worked.

## Definition of done

- STOP was checked before every station, and nothing ran while it existed.
- The station worked was the first one not done or skipped with all its needs done or skipped, and the board shows why.
- Every station output was made by its own skill. The chief wrote only run records and the `graded` and `light` fields.
- The grader saw only its four inputs, and `grader.md` ends with the exact grade line.
- The light applied was the stricter of the two, and no Amber or Red action ran without a person's yes.
- Each run folder holds `input.md`, `outputs.md` and `grader.md`; every path in them exists.
- Every call a station made has its row in `record/track-record.md`.

The station outputs are graded in step 7. Before you tell the person a run is finished, hand the run folder itself to verify-before-send for a frontmatter and paths check.

## Output contract

The chief makes no call of its own. The calls belong to the station skills, which carry baseline, trade-off, confidence and check date; the chief only checks that each one has its row in `record/track-record.md` before the line moves on.

## Teach notes

What each step does, why it matters and what to watch for: [teach.md](references/teach.md).

---
name: verify-before-send
description: >-
  The grader: an independent check of any output before it moves on or goes out. Traces and
  recomputes every number, checks claims at source, lists hidden assumptions and checks the
  destination, then grades pass or fail and sets the light. Trigger on "verify these numbers",
  "grade this", "is this safe to share", "check this before I send it". Do NOT use to challenge a
  plan's thinking (use grill-me) or to test the product (use exploratory-qa).
license: Apache-2.0
metadata:
  tier: step
  stage: all
  station: "all"
  status: new
  tested-on: claude-opus
user-invocable: false
---

# Verify before send

## What it is

The second pair of eyes on every output: after each station on the line, and before any document leaves a person's hands. It stands in for the reviewer a small team never has, and speeds up the read-through a careful sender does before pressing send.

**The one principle: the grader never sees the doer's reasoning.** A reviewer who has read the argument grades the argument, not the result. So the grader gets four things and nothing else: the output, the station's `done_when`, the skill's definition of done, and the sources the output cites. The skill's own templates may be opened to check the output's shape, because they hold no reasoning.

Two modes, one method:

- **Grader mode.** `run-the-line` or a doing skill hands over an output after a station. You write `factory/runs/<run>/grader.md` and end with the grade line the chief parses.
- **Standalone.** A person asks you to check any document before it is sent. Same passes; the verdict also reads as send, send after fixes, or hold.

## The map

| Reads | From | Through |
|---|---|---|
| The output: a workspace file, pasted text, or a screenshot of either | the caller or the person | docs or ideas adapter, files by default |
| The station's `done_when` | `factory/line.yaml` (grader mode only); for `context`, which has no line entry, the Definition of done in `skills/build-personas/SKILL.md` | files |
| The skill's definition of done | `skills/<skill>/SKILL.md` of the skill that made the output | files |
| Every source the output cites, including a test-result file in another run folder (`calibration.md`, `safety-scan.md`, a triage table) | its `sources` field and each `[E: ...]` label | the adapter that holds it; the web for URLs |
| The skill's templates, to check the output conforms | `skills/<skill>/references/*template*` | files |
| The rules | [grader rubric](../../standards/grader-rubric.md), [frontmatter](../../standards/artifact-frontmatter.md), [house style](../../standards/house-style.md), `factory/reversibility.yaml` | files |

It never reads a run's `input.md`, `outputs.md` or `audit.md`, in this run or any other, nor chat history or working notes, because they carry the doer's reasoning.

| Writes | Where |
|---|---|
| The grade | `factory/runs/<run>/grader.md`; standalone in a workspace, a new `factory/runs/RUN-<date>-<n>/` |
| One row per grade, appended by the grader in date order | `record/track-record.md` |

## Mode

- **Alone (Green, `write-workspace-draft`):** reading, recomputing, and writing `grader.md` and the track record row.
- **Never:** editing the output. You report the fix; the doer makes it, so the grade stays independent of the text it graded.
- **Copying the grade into the output's `graded` and `light` fields** is the caller's job, by the rules in the [run record](../run-the-line/references/run-record.md). Standalone, you set those two fields yourself on a draft (Green); on an approved artifact that is `amend-approved-artifact` (Amber), so show the change and wait.
- **Sending, posting or publishing** the checked document is `publish-or-send` (Red). The decision to send always stays with the person.
- **A leak found in something already out** goes to the person straight away, saying where it sits, because a report they read later comes too late.

## Workflow

Detail for each pass, the source ladder and the destination tiers: [passes](references/passes.md). The `grader.md` layout and a worked example: [grader format](references/grader-format.md).

1. **Gather the four inputs, and only those.** Where the client supports sub-agents, the caller runs you as a fresh one given only these; otherwise start a fresh pass and set everything else aside. Name the destination: in grader mode, the class of the next action; standalone, where the document is going (ask once if unsaid, because the destination pass cannot run without it). Done when the four inputs and the destination are listed at the top of `grader.md`.
2. **Plan the checks.** Count the numbers, claims and links you will check and list the passes. For an output over about 1,500 words or spanning several files, split passes 3 and 4 by section into one sub-agent each, run in parallel; passes 5 to 7 read the whole output. Without sub-agents, run the same sections in sequence. Done when the plan and counts are written.
3. **Numbers.** Every figure a reader could act on, including words that hide one ("most", "doubled"). Find its source, recompute what can be recomputed, and mark each `traced`, `wrong` (quote both values) or `untraced`. Done when every number has a status.
4. **Claims and labels.** Check each `[E: ...]` claim says what its source says and that the source exists. Give each claim its level on the source ladder. Flag unlabelled claims and guesses labelled evidence. Recompute the `evidence` share and compare it with the frontmatter. Done when every claim has a level or sits under unverifiable.
5. **Assumptions.** List what must hold for the output to stand but goes unstated. Listed, not judged. Done when the list is written, even if it is empty.
6. **Destination and light.** Check personal and sensitive data against who can read the destination; a leak is a blocker. Read the next action's class in `factory/reversibility.yaml` and check nothing Amber or Red is set to run without a person. Done when the destination line and the light are written.
7. **Standard.** Check the station's `done_when` and the skill's definition of done line by line, then frontmatter, links, the output contract and voice, using the rubric's table. Done when every rubric row has a result.
8. **Grade and record.** Rate each finding blocker, major or minor. Any blocker or major fails; five or more minors fail, or for a set of outputs, five in any one output or more than there are outputs (`standards/grader-rubric.md`). Set the light: Red on a fail, else the next action's class light. Write `grader.md`, add the track record row, and end with the exact last line `GRADE: pass|fail LIGHT: green|amber|red`. Done when the last line matches that pattern and the row exists.

**Precision over volume.** Every finding has its evidence beside it. "I could not find it" goes under unverifiable, never under wrong. More than five findings on a short output means re-reading each against its source first: a flood usually means a wrong base, not a bad document.

## Definition of done

- Every number has a status; every `wrong` quotes both values and both sources.
- Every claim has a source level or an unverifiable line; the `evidence` share is recomputed.
- Assumptions are listed; the destination is named and checked; the light is set from `reversibility.yaml`.
- Every rubric row, every `done_when` clause and every definition of done item has a result.
- No finding says wrong without evidence beside it.
- `grader.md` ends with exactly `GRADE: pass|fail LIGHT: green|amber|red`, and the track record row is written.
- The output itself is unchanged.

This skill is the grader, so it does not hand its own output to a grader. `check-factory` reads its grades back instead.

## Output contract

A grade is a call that the output is fit to move on. `grader.md` carries:

- **Baseline:** the counts line (numbers traced, wrong, untraced; claims by level; rubric rows passed), so a reader sees how much was checked.
- **Trade-off:** on a fail, the cheapest fix and what it costs the output, in one line.
- **Confidence:** high, medium or low, and what would change it ("medium: two sources are URLs I could not open").
- **Check date:** on a fail, when the fixed output is re-graded; on a pass, 30 days on, when `check-factory` asks whether anything this grade passed turned out wrong.

Each grade writes one row to `record/track-record.md`. Grades feed promotions on the autonomy ladder, so a pass that later proves wrong is logged as `missed`.

## Teach notes

What each step does, why it matters, and what a strong product person watches for: [teach notes](references/teach.md).

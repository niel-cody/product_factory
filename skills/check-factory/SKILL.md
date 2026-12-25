---
name: check-factory
description: >-
  The weekly checkup: reads the record back, asks for outcomes on calls past their check date,
  flags stale personas, stuck ideas and corrections seen twice, and proposes autonomy promotions.
  Use for "run the checkup", "what's overdue", "did our calls hold", "can the factory do more on
  its own". Do NOT use to move an idea on (use run-the-line), to score a release's metrics (use
  metrics-review) or to rebuild personas (use build-personas).
license: Apache-2.0
metadata:
  tier: scheduled
  stage: learn
  station: "16"
  status: new
  tested-on: claude-opus
user-invocable: false
---

# Check the factory

## What it is

The weekly checkup. It reads the record against what happened and lists what needs a person: outcomes now due, personas gone stale, ideas stuck at a station, corrections that should be checks, and autonomy the record has earned. It proposes and a person decides. It never fills in an outcome or applies a promotion, because a factory that marks its own homework earns trust it has not got.

It speeds up the retro, the "did that decision hold?" look-back nobody books, and the persona refresh that slips every quarter.

## The map

| Reads | Writes |
|---|---|
| `record/track-record.md`, `decisions/` | `record/checkup-<date>.md` |
| `context/personas/*.md` (`last_validated`, `evidence_count`), `signals/` | Outcomes in `record/track-record.md`, only as the person gave them |
| Artifact frontmatter for every idea's chain | `promotions` in `factory/reversibility.yaml`, only after a yes |
| `factory/runs/*/` (`input.md`, `outputs.md`, `grader.md`) | `autonomy_level` in `.factory/config.yaml`, only after a yes |
| `skills/*/references/corrections.md` in the install | A new check in a skill, only after a yes |
| `.factory/config.yaml`, `factory/reversibility.yaml`, the last checkup report | |

Files go through the files adapter. A measure a call named (a funnel rate, a complaint count) is read through the metrics adapter.

## Mode

- **Runs alone (Green):** reading, writing the checkup report, and writing an outcome into the track record in the person's own words. All `write-workspace-draft`.
- **Waits for a person (Amber):** adding a promotion, raising `autonomy_level`, and adding a check to a skill. Each is `amend-approved-artifact`, because each changes what the factory may do alone. Show the exact change and wait.
- **Stops and asks (Red):** nothing here publishes, sends, deletes or spends. A stale persona is flagged for a refresh, never deleted.
- **On a schedule** (weekly, by the runner or the client's scheduler) it writes the report and asks its questions. **On a dry run** a person asks for, it writes the report marked dry run and changes nothing else.

## Workflow

1. **Check the stop switch and set the window.** If `factory/STOP` exists, say so and write nothing. The window runs from the date of the last `record/checkup-*.md` to today, or from the first row of the track record on a first checkup. Done when both dates are fixed.
2. **Reversed first.** List every decision whose status became `reversed`, and every track-record row marked `reversed`, in the window: what was decided, what happened, and the one-line lesson. They go first because they teach the most. Done when the list is drafted, or says none.
3. **Calls due.** Find rows with outcome `open` and a check date on or before today. For each, note the call, its confidence and what was to be read; if the row names a measure, fetch the current reading through the metrics adapter. Draft the question to the person; never fill the outcome yourself, even when the measure looks clear, because reading a number and judging a call are different jobs. Done when every due row has a drafted question.
4. **Personas.** Flag each persona whose `last_validated` is more than 90 days old, and each one contradicted by a signal filed since that date (a proposed change from feedback-to-idea, or a signal that says the opposite of a labelled line). Quote the line and the signal. Recommend a refresh with build-personas; never edit a persona here. Done when every persona is listed as current or flagged with its reason.
5. **Stuck ideas.** For each open idea, find its next station as run-the-line would. It is stuck when nothing in its chain has changed for 14 days, an Amber change has waited more than seven days, or a failed grade has not been reworked. Name what it waits on and who. Thresholds and their reasons are in [checks.md](references/checks.md). Done when each stuck idea has a named blocker and owner.
6. **Corrections.** Read every `corrections.md` in the installed skills and group lines by what was wrong. For any group of two or more with no check named, draft the check (one sentence for that skill's workflow or definition of done) and the exact edit. Done when every repeated correction has an existing or drafted check.
7. **Promotions.** Work out each promotion the record has earned, by the rules in [checks.md](references/checks.md): a class with 8 of its last 10 graded runs passed and no correction in that span earns Green; three runs in a row with no Red stop earn level 2. Also flag a promoted class that has since failed or drawn a correction, for demotion. List the run ids as evidence. Done when every class not already Green shows proposed, not yet (with its count), or demote.
8. **Write the report.** Write `record/checkup-<date>.md` from [report-template.md](references/report-template.md), in the order reversed, calls due, promotions, personas, stuck ideas, corrections. Done when the file exists and every item has an owner or a question.
9. **Ask once, then write back.** Put every question to the person in one numbered batch, each with a recommended answer, so the checkup takes one sitting. Write each outcome exactly as given. Apply an accepted promotion (class, light, date, evidence) or check only after its yes. Leave unanswered rows `open`; they carry to the next checkup. Done when the report records each answer, or that it is still waiting.

## Definition of done

- The report exists, dated, with reversed decisions first.
- Every row past its check date is answered by a person or listed as waiting; no outcome was written that a person did not give.
- Every persona, open idea and repeated correction is either clear or flagged with its evidence.
- Every promotion proposal lists its run ids and its count; nothing was promoted or raised without a yes.
- Nothing was deleted; stale items were flagged, not removed.

Then hand the report to verify-before-send to check counts, dates and run ids against their sources.

## Output contract

Each promotion proposal is a call. It carries the **baseline** (passes out of the last 10, with run ids), the **trade-off** (what will now run without a person, and what a wrong Green would cost), a **confidence** and a **check date** 30 days out, when the class's passes are read again and a fail means demotion. Each proposal, accepted or declined, adds a row to `record/track-record.md`. The other findings are flags, not calls, and add no row.

## Teach notes

What each step does, why it matters and what to watch for: [teach.md](references/teach.md).

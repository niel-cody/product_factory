---
name: feedback-to-idea
description: >-
  Turns raw signal (notes, transcripts, tickets, reviews, CSVs) into one de-duplicated idea with
  problem, hypothesis, success metric and sources, or attaches it to the idea that already covers it.
  Trigger on "turn this feedback into an idea", "is this already an idea", "log this signal", "sweep
  the signals folder". Do NOT use to research an idea; use research-brief. Do NOT use to decide on an
  idea; use idea-to-verdict.
license: Apache-2.0
metadata:
  tier: workflow
  stage: discover
  station: "1"
  status: new
  tested-on: claude-opus
---

# Feedback to idea

## What it is

The intake end of the line: raw signal in, a well-formed idea out, or a stronger existing one. It speeds up the weekly triage of feedback, where someone reads the support queue, the interview notes and the reviews and decides what is new.

**The one principle: attach before you create.** Nearly every piece of signal strengthens a problem someone has already logged. A backlog of near-copies spreads the evidence thin, which does more harm than one note that slips through. Write a new idea only for a problem nobody has logged yet.

## The map

| Reads | Through |
|---|---|
| The signal: a named file in `signals/`, pasted text, or every unprocessed file in `signals/` for a sweep | files |
| Every idea in every status, including retired and superseded | the ideas adapter |
| `context/personas/` (the panel and its README), `context/segments.md`, `context/glossary.md` | files |
| `context/strategy.md`, and `metrics.md` from the vertical starter named in `.factory/config.yaml`, if one exists | files |
| Earlier sweep triage tables in `factory/runs/*/triage.md` | files |

| Writes | Through |
|---|---|
| A new idea, `ideas/IDEA-<n>-<slug>.md`, or new evidence on an existing idea | the ideas adapter |
| A proposed persona change, as a comment on the persona file, or in the run record when that file is under grading or not yours to edit | files |
| For a sweep, `factory/runs/RUN-<date>-<n>/triage.md` | files |
| The pre-handover label audit, `factory/runs/RUN-<date>-<n>/audit.md` | files |
| One row per call in `record/track-record.md` | files |

Formats, title rules and the strength ladder: [idea format](references/idea-format.md). Sweeps and the persona check: [intake rules](references/intake-rules.md).

## Mode

- **Alone (Green, `write-workspace-draft`):** drafting a new idea, adding evidence to a draft idea, writing the triage table, commenting a proposed persona change.
- **Waits for a person (Amber):** adding evidence to an approved idea (`amend-approved-artifact`); any write to the ideas tool when the adapter is not files (`write-external-tool`; the file comes first and stays Green); applying a persona change (`amend-approved-artifact`), because the panel shapes every council.
- **Red:** sending the reply to whoever raised the signal is `publish-or-send`. You draft it; the person sends it.
- **A graded idea stays as graded.** To groom an idea already graded pass, write the proposed change in the run record. It lands at the idea's next rework, so the grade is not voided.
- **Asks once:** when a signal sits between an existing idea and a new one, show the closest match and ask, because a silent guess either buries a new problem or makes a duplicate.

## Workflow

1. **Find the signal and the context.** Take the named file or pasted text; for a sweep, list files in `signals/` that no idea cites in `sources` and no earlier triage table settled (a held row is not settled). A signal is one item, such as one ticket, review or interview; an item that speaks to several themes gives one row per theme. Read the panel, segments, glossary and strategy. Done when the signal list and the context you read are written down.
2. **Extract the problem.** For each signal write four lines: the problem in the user's terms, not the feature they asked for (dig one level below the request); who has it, as a persona and segment; the evidence, a verbatim quote stripped of anything identifying, with its path and date; the strength, from the ladder. For a CSV, compute the figure and name the rows and filter. Done when every signal has four lines and every quote traces to a path.
3. **De-duplicate against every idea.** Find through the ideas adapter in all statuses, searching on the problem's nouns and their glossary synonyms, not the requester's wording. Read titles and first sections. Pick one outcome: **covers it** (attach), **related but distinct** (create and link the neighbour), **new** (create), or **held** when the person puts it off. Done when each signal has an outcome and names its closest match, or says none came close.
4. **Check against the panel.** Compare each signal with the persona it maps to. Mark it consistent, contradicting (draft the proposed change: persona, current line, proposed line, evidence; it goes in the run record if the persona file is under grading or not yours to edit) or outside the panel (a possible gap for `build-personas`). Done when every signal has one of the three marks.
5. **Show the outline.** One table: signal, problem, persona, closest idea, action, draft title with its character count. In a run by `run-the-line`, the table goes in the run record and you carry on, because drafts are Green. Done when the outline is shown or recorded, and any between-case is answered.
6. **Write the idea or attach the evidence.** New: the frontmatter and body in the idea format, a title of 65 characters at most (count them), a hypothesis only as firm as the signal allows, a success metric with its baseline or "baseline unknown" and where to measure it. A signal that limits the answer is evidence too: list every one, with its quote. Attach: add the quote under `## Evidence`, the path to `sources`, recompute `evidence`, and raise strength only if the ladder says so. Done when the idea file or the attachment exists and every claim carries `[E: path]`, `[I]` or `[A]`.
7. **Audit and hand over.** Re-read any context file that changed since the run started, and note the date of the version you used. Then audit every evidence label against the file it cites and log each line you changed in the run's `audit.md`, as the [output contract](../../standards/output-contract.md) sets out. Check the output against the definition of done and hand it to `verify-before-send` with the station's `done_when`. On a fail, the rework is a new run: it fixes what the grade names, and writes corrected run-level outputs, such as the triage table, into the new run folder under a header naming the table they supersede. A second fail stops and asks the person. Done when the output is with the grader; the line, not you, waits for the grade line to read pass.
8. **Close the loop.** Write the track record row. Draft a one-line reply for whoever raised the signal, so they learn it landed. Offer the next step: `research-brief` for a new idea, `idea-to-verdict` when the evidence is already strong. Done when the row exists and the reply and next step are in your hand-back.

**Splitting a sweep.** With more than ten signals, give each sub-agent a batch for step 2 only. Run steps 3 to 6 yourself, in one pass, so two agents never create the same idea. Without sub-agents, run the batches in sequence.

## Definition of done

- Each signal is on the list exactly once, one row per item (or per theme in an item): attached to an existing idea, written as a new one, held, or ignored with a reason in the triage table. Held means in scope but put off by the person, after being shown it, so ask first; the next sweep reads it again.
- A new idea has problem, hypothesis, success metric and at least one source, and its frontmatter meets the standard.
- The title is sentence case, 65 characters at most, capability-led, with no prefix, tag or trailing full stop.
- Quotes are verbatim and stripped of identifying details; strength matches the ladder, not hope.
- The closest existing idea is named, with the reason it was or was not merged.
- Every persona contradiction has a proposed change waiting for a person, and nothing on the panel changed without a yes.
- A persona claim cites the signal the persona rests on, not the persona file.
- Every evidence label was audited against its cited file before handover, with changed lines logged in `audit.md`.
- The output went to `verify-before-send` with the station's `done_when`.

## Output contract

Each new idea and each attachment is a call: "this is a new problem" or "this is the same problem as IDEA-<n>". The row and the idea's `## The call` section carry:

- **Baseline:** the signal count and strength before and after this intake, and the metric's current value or where it will be measured.
- **Trade-off:** the closest idea you chose not to merge with, or for an attachment, the nuance lost by merging.
- **Confidence:** from the strength ladder, with what would change it.
- **Check date:** 30 days on, when `check-factory` asks whether the idea was later merged as a duplicate or retired as noise.

## Teach notes

What each step does, why it matters, and what a strong product person watches for: [teach notes](references/teach.md).

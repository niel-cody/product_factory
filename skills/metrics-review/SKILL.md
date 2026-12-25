---
name: metrics-review
description: >-
  Reads a release's success metrics back against real data and gives a one-page scorecard: hit, missed,
  too early or cannot be measured, and the one thing to do next. Use for "did it work", "review the
  metrics", "how did the pilot do against its targets", "run the monthly metrics review". Do NOT use to
  set targets (write-prd), to gather outside evidence (research-brief) or to chase every overdue call in
  the record (check-factory).
license: Apache-2.0
metadata:
  tier: job
  stage: learn
  station: "15"
  status: new
  tested-on: claude-opus
---

# Metrics review

## What it is

The answer to "did it work?", on one page. It speeds up the review meeting after a release, and the monthly one where the same numbers are read again.

The one principle: **the target was set before the result, and it stays set.** Targets come word for word from the PRD, and every number traces to a file. A target moved after the result is seen will always be hit, and teaches nothing.

## The map

| Reads | Writes |
|---|---|
| The PRD: metrics, baselines, targets, kill signals, dates (docs adapter) | `record/MET-n-<slug>.md`, `type: metric`, `station: measure`, in the [scorecard template](references/scorecard-template.md) |
| Exports and their notes, through the metrics adapter (by default files in `record/metrics/`) | `numbers.md` in the run folder: each figure, how it was counted, and the second count |
| `launch/REL-n/facts.md`: what went live, when, for whom | Rows in `record/track-record.md` |
| `record/track-record.md`, and the last `MET` for this product area | |

If the metrics tool cannot be reached, ask for an export and work from that. Never fill a gap with a remembered figure.

## Mode

| Action | Class | Light |
|---|---|---|
| Read data; write the draft review and `numbers.md`; add track-record rows | write-workspace-draft | Green |
| Write an outcome in the track record | write-workspace-draft | Green, but only in the words the owner gave |
| Change a target in an approved PRD | not this skill: `write-prd`, for the next period only | Amber there |
| Share the scorecard outside the workspace | publish-or-send | Red |

## Workflow

1. **Fix the set before opening the data.** Copy each headline, guardrail, diagnostic and due kill signal from the PRD, with its baseline and target word for word. Add any number that a held decision says would reopen it. If a target is still open, ask the owner to set it now, before anyone sees the result, and record it as a decision. In recurring mode, start from the last review's set and name anything added or removed, with the reason. Show the set as the outline. Done when the person confirms it.
2. **Define the count, then find the data.** For each metric, write what one row is, what is counted, who is in it, and the two windows: this one and the one it is compared with. Then find the export and read its note. Look for a promise to delete any of it, and when: if that day is near, tell the owner first and keep only totals that name nobody. If the note is missing, ask the person who made the export for it before you trust the file. If there is no data, the verdict is "cannot be measured": name what is missing, who can fix it and by when. Done when each metric has a definition and a source, or that finding.
3. **Count and check.** For a file export, count with `node <this skill>/scripts/read-export.mjs <file>`; it also shows blanks, repeated rows and dates outside the window. Then work through the traps in [reading data](references/reading-data.md). Count a surprising number, and always the headline, a second way: from another file, or by another route through the same one. If the two disagree, find out why before you go on. Done when `numbers.md` holds each figure, its file, its count and the checks made.
4. **Give each metric its verdict.**
   - **hit** or **missed**: the window is complete and the count meets the target or does not. One case short is missed.
   - **too early**: the window the PRD set has not ended. Give the count so far and the date it ends.
   - **cannot be measured**: the data or the target is missing. A target nobody set before the result was seen stays missing for this review.

   A kill signal reads **tripped** or **not tripped** instead, because "hit" there sounds like good news. Work out how many cases would turn the headline's verdict; if it is three or fewer, say the result is close and put confidence at low. Done when each row has one verdict and its counts.
5. **Write the reading.** Six sentences at most: what happened, how much of it the release can claim, what else could explain it, and the one thing to do next. Two things moving at the same time does not prove one caused the other. Claim more only if a comparison group stayed put. Done when a rival explanation is named and there is one next step.
6. **Compare the calls that were due.** Find the open track-record rows that rest on these metrics and are due by today. For each, say what was called, what happened, and whether the call was right, partly right or wrong. Draft the outcome: `held` if the thing named was met in full, otherwise `missed`, with a note on the part that held. Leave every other row to `check-factory`. Done when each such row has a drafted outcome.
7. **Check and grade.** Run `node <this skill>/scripts/check-scorecard.mjs <MET file> <PRD file>`. It fails a target that is not in the PRD word for word, a PRD metric left out, a rate with no counts, and a page over 600 words. Over the limit, cut data notes first, then wording; never a metric or a missing-data finding. Audit the labels as `standards/output-contract.md` sets out. Hand the page to `verify-before-send` as a separate pass, with the PRD, the exports and `numbers.md`. Done when the script and the grade both pass.
8. **Put it to the owner.** Show the page and ask: carry on, change or stop? Then ask one question for each decision trigger that tripped: keep the decision, or reverse it? Ask one at a time, and recommend each time. Write their answer on the page, and each outcome in the track record, in their words. If a decision is reversed, ask what it teaches and which skill or step should have caught it; `decision-log` records the reversal and `log-correction` the lesson. Done when the answer is written, or the page says it is waiting and on whom.

**Split work.** Step 3 can run one sub-agent per export, each given the definition and the file. The second count of the headline goes to a fresh one that has not seen the first answer. Without sub-agents, write the first count down, then redo it from the file.

When `.factory/config.yaml` has `teach: true`, add the step's note from the teach notes after each step.

## Definition of done

- Every PRD metric and due kill signal has a row, with its target word for word.
- Every number traces to a file, with its window and the window it is compared with.
- Every rate shows its counts; the headline was counted twice.
- Every row has one verdict. Each "cannot be measured" names what is missing, who fixes it and by when.
- The reading is six sentences or fewer, names a rival explanation and gives one next step.
- Each due call on these metrics has a drafted outcome; none was written without the owner.
- `check-scorecard.mjs` passes, `evidence` matches the labels, and the page is 600 words or fewer.

## Output contract

The headline verdict and the next step are the calls. The page's Output contract table holds:

- **Baseline**: the PRD's figure, its window and its counts.
- **Trade-off**: what the recommended next step gives up.
- **Confidence**: in the verdict, with the number of cases that would turn it, and what would change it.
- **Check date**: when the metric is next read, and from which source.

They share one new row in `record/track-record.md`, outcome `open`.

## Teach notes

See [teach notes](references/teach.md): for each step, what it did, why it matters and what a strong product person watches for.

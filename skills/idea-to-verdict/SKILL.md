---
name: idea-to-verdict
description: >-
  Takes one idea to a verdict: grooms it, de-duplicates it, gathers cited evidence for and against, convenes the council and records Go, Not yet or No as a decision with what would change it. Use for "is this idea worth doing", "take IDEA-004 to a verdict", "should we build this", "go or no-go on this". Do NOT use for raw feedback with no idea yet; use feedback-to-idea. Do NOT use for a decision that is not about one idea; use convene-council.
license: Apache-2.0
metadata:
  tier: workflow
  stage: discover
  station: "3"
  status: new
  tested-on: claude-opus
---

# Idea to verdict

## What it is

Station 3. One idea in, one verdict out: Go, Not yet or No, recorded as a decision the idea links to. The principle: **no claim moves the verdict unless it cites a source, and every verdict says what would change it.** A Not yet that names the evidence it is waiting for is worth more than a confident yes on a hunch.

It speeds up the prioritisation or triage meeting where somebody has to say yes, not yet or no to an idea, and usually does it on instinct because there was no time to gather the evidence.

## The map

| | What | Through |
|---|---|---|
| Reads | The idea, and the research brief it links to, if it has one | the ideas adapter; the docs adapter |
| Reads | Every other idea, in every status | the ideas adapter (find) |
| Reads | `signals/`, `record/metrics/`, `decisions/`, `record/track-record.md` | files |
| Reads | `context/strategy.md`, `context/personas/`, `context/segments.md`, and the vertical starter's `risks.md` if one exists | files |
| Writes | The groomed idea, links between related ideas, the decision in its `links`, a `## Verdict` section, a change log line and a new `updated` date | the ideas adapter |
| Writes | `decisions/DEC-n-<slug>.md`, type `verdict`, through convene-council | the docs adapter, files by default |
| Writes | One row in `record/track-record.md`, and `audit.md` in the run folder | files |

## Mode

- **Green, write-workspace-draft**: grooming a draft idea, linking related ideas, the verdict in draft, the idea's verdict section, the track-record row.
- **Green, write-workspace-draft** on a re-run: marking the earlier, unsigned verdict superseded.
- **Amber, amend-approved-artifact**: any change to an idea or decision a person approved, a signed earlier verdict included. Moving the idea on after the verdict also waits for the owner, because it moves the line.
- **Amber, write-external-tool**: any write to the ideas tool when the adapter is not files. The file comes first.
- **Red, publish-or-send**: telling whoever raised the idea. Draft the note; a person sends it.
- Never merge, retire or supersede an idea yourself, even an obvious duplicate. Propose it to the owner, because they may know why both exist.

## Workflow

1. **Find the idea and check it is ready.** One idea per run: by id, by title, or the oldest idea past research with no verdict. Stop if it is superseded or retired. If a verdict already links to it, ask before running again, because a new verdict supersedes the old one. A re-run is a full run: the council sits again and the earlier table carries over, as "Re-runs" in [verdict-rules.md](references/verdict-rules.md) sets out. Done when the idea, and its research brief if it has one, are read.
2. **Groom.** Bring the idea to station 1's bar: problem, hypothesis, a success metric with a baseline, at least one source, a title of 65 characters at most in sentence case, and every claim labelled. Fill gaps from its own sources and label anything unsourced `[A]`. If there is only raw signal and no idea, hand to feedback-to-idea. Done when every field is present and the changes are shown as a before and after.
3. **De-duplicate.** Read every idea in every status: titles and first section. Compare the problem, who has it and the outcome sought. Same problem and outcome is a duplicate: stop, say which should survive, and ask the owner. Overlap: link both ways and go on. A match already at station 4 or later: stop, because the work may already be under way. Done when the matches, each with its call, are in the draft.
4. **Gather evidence, for and against.** Follow [evidence.md](references/evidence.md). Use what is already gathered and cited first; only fill the gaps. Each item is one line with its source, its direction and a weight from 1 to 5. On a re-run, start from the earlier table row for row and retire each row the new evidence settles, logged in the change log before anything is weighed. Search as hard for evidence against as for it. On the line, the verdict station lists research as a required input (`line/line.yaml`), so the chief never reaches this step without a brief. Run on its own, this skill may go on without one: offer research-brief first; if the person still wants to go on, carry on, cap confidence at low and say why in the record. Done when the evidence table is written and holds at least one item against, or says none was found and lists where you looked.
5. **Show the plan.** Show the decision sentence ("Should we take IDEA-n to a PRD now?"), the success criteria and confidence bar from [verdict-rules.md](references/verdict-rules.md), and the outline of the verdict record. Done when shown; go on unless the person changes it.
6. **Convene the council.** Run convene-council with the decision sentence, the evidence table, the success criteria, the scoring rubric and the record type `verdict`. On a re-run the council sits again from round 1, briefed with the carried table, its change log lines and the new evidence. Done when the council's record is in draft with every clash closed or escalated.
7. **Score and call.** Before weighing, set each evidence item's direction against the option the council backs, logging any carried row that now points another way; then add up the weights once. Never re-weigh, drop or move an item after the table is drawn to break a tie: an even table is Not yet, never Go. Check each row for reach: a row counts for a read only if that read could act on it. Score desirability, feasibility, viability and strategic fit from 1 to 5, each with a reason and its evidence; a score that rests on an assumption names every `[A]` line it rests on, a price or rate held fixed included. Apply the verdict rules to call Go, Not yet or No. Write what would change the verdict as a test someone can run: a Not yet test lifts every dimension scored under 3 and leads to a re-run, not a straight Go, and the record carries one kill line. Done when the scores, the verdict, the change lines and the kill line are in the record.
8. **Loop if the gap can be closed now.** If Not yet rests on a gap the workspace can close (an unread signal, a number not yet computed), close it and go back to step 4. Three passes at most; stop after two passes in a row that change nothing, and say so. Done when the verdict stands or the loop stops with its reason recorded.
9. **Record and link.** Complete the record's output contract. Update the idea as [verdict-rules.md](references/verdict-rules.md) sets out: the decision id in `links`, a `## Verdict` section with the call and its turn line, a line in its change log, and a new `updated` date. A later run that changes the decision's change line updates the idea's Verdict section in the same run. Add the track-record row; a rework keeps or adds one as the verdict rules say. On a re-run, this step also marks the earlier decision superseded: status, links, sign-off block and change log, as the verdict rules set out. Done when the idea links to the decision, its Verdict section matches the record, the row exists, and any earlier decision is marked superseded.
10. **Hand over.** First list the record's lines with no label (`node scripts/check-workspace.mjs <workspace> --unlabelled <record>`) and label each that states a fact, table cells, the kill line and the owner's role included. Then audit every evidence label against the file it cites, fix any line that says more than its file, and log each changed line in the run's `audit.md` (the rule is in `standards/output-contract.md`). Then send the record to verify-before-send as the grader. Then ask the owner to approve, change or overrule. Only after approval does the idea move: Go goes to write-prd, Not yet waits for its check date, and No is retired if the owner agrees. Done when the grader's verdict is written and the owner's question is open.

## Definition of done

- The idea meets station 1's bar, and every change to it is shown.
- Every other idea was checked; duplicates are proposed to the owner and overlaps are linked both ways.
- Every evidence item has a source that exists, a direction set against the option backed before weighing, and a weight; at least one item is against, or the search for one is listed.
- The council record meets convene-council's definition of done, and names its proto-personas or says none sat.
- The verdict is Go, Not yet or No, matches the verdict rules, and carries four scores with reasons. An even table is Not yet. With no research brief, confidence is low.
- On a re-run, the council sat again, each carried row retired or re-pointed is in the change log with its reason, and the earlier decision is superseded in its frontmatter, links and sign-off block.
- What would change the verdict is written as a test with a source and a threshold; a Not yet test lifts every score under 3 and leads to a re-run.
- One kill line, with a number a person can check by a date, agreeing with the changes required and the turn line, and named alike in the record, the idea and the track record.
- Every evidence label was audited against its file, and changed lines are logged in `audit.md`.
- The output contract is complete; `type: verdict`, `status: in-review`, owner a person; the idea links to the decision, carries a Verdict section that matches it, a change log line and a new `updated` date; the track-record row exists.
- Then hand the record to verify-before-send.

## Output contract

The verdict is a call and carries all four parts: **baseline** (how big the problem is today, from a source), **trade-off** (for Go, what waits while this is built; for Not yet, the cost of waiting; for No, who keeps the problem), **confidence** (band and number against the bar, and what would move it) and **check date** (for Go, when the success metric is read; for Not yet, when the missing evidence is due; for No, when to count new signal on the problem). Each run writes one row to `record/track-record.md` with outcome `open`; the council does not write a second.

## Teach notes

What each step does, why it matters and what to watch for: [teach.md](references/teach.md). What graded runs caught, and the checks they became: [corrections.md](references/corrections.md).

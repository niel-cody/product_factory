# Verdict rules

The criteria, scores and rules idea-to-verdict uses to call Go, Not yet or No, and what it adds to the council's decision record.

## Default success criteria

Hand these to the council at step 6. Adapt them to the idea, but write them before the council convenes.

1. **The problem is real.** At least two independent sources show people have it.
2. **We know who has it.** The personas with the problem are named, and any proto-persona among them is marked.
3. **The metric can be read.** The success metric has a baseline from a source, so the check date has something to compare against.
4. **No hard floor is broken.** Nothing breaks a safety, legal or money rule from `context/strategy.md`, or from the vertical starter's `risks.md` if one exists, or a changed option exists that keeps to it.
5. **It fits the strategy.** It serves a bet in `context/strategy.md` and is not on its "will not do" list.

**Confidence bar for Go: medium (0.5) or above.** A workspace may raise it in `context/strategy.md`.

**No research brief: confidence is capped at low.** On the line this cannot happen, because the verdict station needs research in `line/line.yaml` and the chief works that station first. Run on its own, idea-to-verdict may go on without a brief. The cap then holds whatever the scores say, and the success criteria, the recommendation and the output contract each say why.

## The rubric

Give each dimension a score between 1 and 5. Beside it, write the reason in a single line and the evidence numbers behind it.

| Dimension | The question | 1 | 3 | 5 |
|---|---|---|---|---|
| Desirability | Do the people with the problem want it solved enough to change what they do? | One anecdote | Several sources, one kind | Independent sources and observed behaviour |
| Feasibility | Can it be built and run with what the team has? | Needs something we lack and cannot get | Possible with known unknowns | Done before, or an estimate of the whole says it is within reach |
| Viability | Does it hold up on money, law and support load? | Costs more than it returns, or breaks a rule | Pays back on assumptions | Pays back on measured numbers |
| Strategic fit | Does it serve a stated bet? | On the "will not do" list | Fits a bet loosely | Is the bet |

A score that rests only on assumptions is capped at 3, because a high score nobody can check would carry the verdict on a guess.

## The three verdicts

| Verdict | Call it when | What happens after the owner approves |
|---|---|---|
| **Go** | Every success criterion is met, no blocking clash is left open, confidence is at or above the bar, and no dimension scores below 3 | The idea moves to station 4 and write-prd |
| **Not yet** | The idea may be right, but a criterion is unmet, confidence is below the bar, or a dimension scores 2 or less, and more evidence or a changed option could fix it | The idea stays at station 3 until its check date |
| **No** | The evidence against outweighs the evidence for, the idea is on the "will not do" list, a hard floor cannot be kept by any option, or a better idea already covers it | The owner may retire the idea |

**When the evidence is even, call Not yet, never Go.** A Go commits build time that is hard to win back; a Not yet costs only the wait.

**When against outweighs for, choose between No and Not yet by what is in reach.** Call Not yet when one named test before the check date could turn the table, and say how many weight points it could move; call No when no evidence in reach could. The owner may choose the other at sign-off, with a reason.

How the table is weighed:

- **Set directions first.** Before adding anything up, set each item's direction against the option the council backs, not against the idea in general. An item that bears only on an option the council dropped says so in its row.
- **Weigh once.** Add the weights for and against, and write both totals. The even rule is judged against the chosen option, on that table.
- **One fact, one row.** On a re-run, carry the earlier table, then test each carried item against the new evidence before weighing. Where a new measurement settles what an earlier item argued from a gap or a guess, the measurement replaces that item: take it out, and name it and the reason in the change log. A fact is never counted twice, once as a gap and once as a count.
- **Across samples.** A count taken on one sample retires an item drawn from another sample (other weeks, other people) only where the two measure the same thing. Support's cause review of 100 double-bookings could retire the interview rows that guessed what share a read would reach, because it counted that same share (Waypoint's first verdict re-run). Where they measure different things, both rows stay, each weighted by how sound it is, since a count does not answer a question it never asked.
- **A count that splits.** A count with a part the option reaches and a part it cannot enters as two rows: the reached part for, the rest against, each weighted by how sound the count is, not by its size. Meeting a line set in advance earns the re-run; it is not a row of its own.
- **A measurement read against a line.** One number read against a line written before it was known (a rate, a time, a share) enters as one row: for when it meets the line, against when it falls short, weighted by how sound it is. The line was drawn so the number would settle the question, so meeting it or not is what the number says; choosing one row or two after seeing the result would let each run shape its own table. The one exception is a count that splits, above.
- **Name rules without quote marks** in the record: the one fact, one row rule, not the rule in quotes. The workspace check reads any quoted phrase on a line that cites a source as words from that source, and fails the line when the source lacks them.
- **Never re-weigh to break a tie.** Once the totals are written, no item is set aside, moved or reweighted to tip the balance. If a direction was wrong, redraw the table and weigh it again from the start, and say so in the change log.

## What would change the verdict

Every verdict carries at least one line in this form, in a section headed `## What would change the verdict`:

- **Go:** "Turns to Not yet if <signal> from <source> shows <threshold> by <date>." This is the kill signal for the work.
- **Not yet:** "Turns to a re-run of idea-to-verdict if <evidence> from <source> shows <threshold> by <date>." Name the test someone can run: who to talk to, what to count, which file to read. The test has a leg for every dimension scored under 3, because Go needs all four at 3 or above. Meeting it means a re-run that rescores, not a straight Go; say so in the line.
- **No:** "Reopen if <change>." For example, new signal on the problem crossing a count, or a strategy change.

**Older records.** Some Not yet records were written when the line read "Turns to Go if ...". Read them under the current rule: meeting the test earns a re-run, not a Go. DEC-002's line was met by the cause review, and led to the DEC-003 re-run, which rescored the idea before calling it.

A line someone cannot act on ("if more research supports it") does not count.

**Set bars per unit.** A money or volume bar is set per unit sold or worked (for Waypoint, per seat or per guide-day), never as a whole group's total against one booking's average. A group clears a per-booking bar by its size alone, so the test can hardly fail. DEC-001's first takings leg did this and was failed for it (RUN-2026-12-09-1).

**The kill line.** Every Go carries one, and a Not yet carries it under the heading "Kill line, carried into any Go". It holds a number a person can check by a date. It agrees with the changes required and with the turn line, so no Go that passes the test can fail the kill line by design. It has one name, used alike in the record, the idea and the track-record row.

## Loop guards

- **Three passes at most** from evidence to verdict, then stop and hand the owner what you have.
- **Two passes in a row with no change** to the verdict, the scores or the evidence table: stop, and say why the loop stalled.
- Loop only for gaps the workspace can close now. A gap that needs a new interview or a survey becomes the Not yet's test instead.

## What the verdict record adds

idea-to-verdict uses convene-council's decision record and adds three sections after `## Findings`:

1. `## Evidence`: the evidence table and its gaps line, from `evidence.md`.
2. `## Scores`: the four dimensions, each with its score, reason and evidence numbers.
3. `## Related ideas`: each match from de-duplication with its call (duplicate, overlap, already in work).

`## What would change the verdict` goes straight after `## Output contract`. The recommendation line uses Go, Not yet or No. Frontmatter: `type: verdict`, `station: verdict`, `links` holding the idea and its research brief.

## Updating the idea

After the verdict, the idea gets four things, and nothing above its verdict section is rewritten:

1. The decision id in its `links`.
2. A `## Verdict` section at the end, with the call, its confidence and date, a relative link to the decision, and the turn line.
3. A dated line in its `## Change log` (never under the Verdict section) saying what was added.
4. A new `updated` date.

```markdown
## Verdict

Not yet, confidence low (0.4), 2026-12-20. Decision: DEC-003 (link to its file in decisions/).
Turns to a re-run of idea-to-verdict if <evidence> from <source> shows <threshold> by <date>.
Awaiting sign-off by <owner>.
```

Update the last line when the owner signs. When a later run changes the decision's change line, update the idea's Verdict section in that same run, so the idea never says something its decision no longer does.

**Reworks.** A rework that changes the call adds a `## Verdict, reworked <date>` section under the first, opening with what it replaces and why, so the idea shows how the call moved. A rework that changes only wording edits the Verdict section in place and logs the change. Either way, the decision's change log names every run that changed the call or redrew the table, so no move is missing from it.

The track-record row splits the same way. A rework that keeps the call edits the row's note and keeps its date (a figure the grade found wrong is corrected, and the note names the run that corrected it), because the call was made that day. A rework that changes the call adds a new row dated on the rework, and the earlier row's note names the run that replaced it, so the record shows the day each call was made (in Waypoint's track record, DEC-010's first row names RUN-2026-12-20-7, which replaced it).

## Re-runs

A re-run is a full run on the same idea, started when the earlier verdict's test has been run or new evidence arrives.

1. **The council sits again.** Seat it afresh from round 1 through convene-council, because the earlier members answered a table that has since changed. Earlier findings are cited, never reused as answers.
2. **The earlier table carries over** row for row, with its words, weights and numbers. Each row is tested against the new evidence before weighing: one the new evidence settles is retired under the one fact, one row rule; one that now bears on a different option is re-pointed once the council has backed an option, keeping its words and weight. Each retired or re-pointed row goes in the change log, with its number and reason, before any weights are added.
3. **The earlier decision is superseded.** When the new record is written, idea-to-verdict sets the earlier one's `status: superseded`, adds the new id to its `links`, sets its sign-off block to `Decision status: superseded by DEC-n on <date>`, updates its `updated` date and logs the change. Nothing else in it changes. If its owner had signed it, this waits for them, because it amends an approved record.

## The note to whoever raised the idea

If the idea came from a person (a colleague, a customer, a support agent), draft a short note in plain product-team words: the outcome, what it rests on, and what would change it. Leave it in the run folder's `note-to-raiser.md` for the owner, never inside the record. Sending it is Red: a person sends it. Its shape: frontmatter as a run file, then three short paragraphs headed **What we decided**, **What it rests on** (two or three facts, each with where it came from) and **What would change it** (the turn line in plain words, with its date), and a last line naming who will send it.

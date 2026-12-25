# The output contract

When a skill makes a call (it recommends, predicts, judges or reports a result), the call comes with four parts. Each answers a question a sceptical reader would ask next, and each is backed by something in the workspace.

| Part | What it says | Example |
|---|---|---|
| **Baseline** | Where things stand today, with the source of that figure | "38% of guides who start a trip listing abandon it (record/metrics/listing-funnel.csv, November)" |
| **Trade-off** | The cost of the call: what we give up or delay to make it | "Calendar sync delays the payouts work by one sprint" |
| **Confidence** | How sure, as a band (low, medium, high) or a number from 0 to 1, and what evidence would change it | "Medium (0.6). Five interviews agree; a drop-off cohort under 200 would lower it" |
| **Check date** | When the outcome is read back, and what will be read | "2027-03-01: double-booking complaints per 100 bookings, from support tags" |

## How a skill adopts it

- The skill's SKILL.md has a section headed `## Output contract`. It lists the outputs that make calls and shows where in each output the four parts appear.
- A skill that makes no call says so in that section in one line. It still has the section.
- Every call is also written as a line in the workspace's `record/track-record.md` (see below).

## The track record line

`record/track-record.md` is one table. Each call adds a row:

| Date | Skill | Artifact | Call | Confidence | Check date | Outcome | Note |
|---|---|---|---|---|---|---|---|
| 2026-12-19 | idea-to-verdict | DEC-002 | Go on guide calendar sync | 0.7 | 2027-03-01 | open | |

- **Outcome** starts as `open`. On the check date, `check-factory` asks for it: `held`, `missed`, `reversed` or `superseded`, with one line on what happened.
- **Reversed** decisions are listed first in every read-back, because they teach the most.
- A skill never fills in its own outcome. A person, or a measure the person named, does.
- **A row's call, confidence and check date stay as called.** A rework that keeps the call may add to the row's note, and may correct a figure the grade found wrong if the note names the run that corrected it; a changed call gets a new row dated on the rework, and the earlier row's note names the run that replaced it, as idea-to-verdict's verdict rules set out.

## Confidence across a bet

A bet often rests on parts that each carry their own confidence: an open question, an assumption, a narrower decision. The confidence for the whole bet is never higher than that of any part it depends on, because the bet fails if that part fails. Before handover, find every confidence that shares a bet across the outputs, their decision files and the track record, and lower the whole, or say why the part does not bear on it. In the Waypoint example, RUN-2026-12-20-2 failed on 0.6 for DEC-007 that no kind of feed is lost, against 0.4 for PRD-001 Q11, a part of that same bet.

## Decisions

A decision is one file in `decisions/`, `DEC-n-<slug>.md`, with: context, the options considered, the choice, who decided (a person), confidence, check date, and status (`held`, `reversed`, `superseded`). Its track record row points at the file.

## The doer's self-audit before handover

A doing skill audits its own evidence labels before it hands an output to the grader, so the grader spends its pass on the work and not on slips. Take one file at a time, with every file it cites open beside it, and check each labelled line:

- **The line says only what the cited file says.** Copy into `audit.md` the words of the cited file that back it. A word the line adds that those words do not hold (a pronoun, a place, a number, a qualifier) gets its own label from the file that does, or the line becomes `[I]` with its reasoning, or `[A]`.
- **The backing is evidence in its own file.** A line its file labels `[I]` or `[A]` cannot back an `[E]`: cite the file that holds the evidence, or label the line `[I]`.
- **Every claim carries a label**, risks and caveats included. Where Node is installed, `node scripts/check-workspace.mjs <workspace> --unlabelled <file>` lists every line with no label; read each, and give a label to any that says something is true about people, the product or the world. A rule, a scope line or a lead-in needs none. `--hedges <file>` lists every line that sizes or counts with a hedge word ("usually", "often", "a little") and has no evidence label or figure: give it a source, or drop the word. `--movers <file>` lists each decision's Confidence cell that names nothing that would raise or lower it, or that says "would raise" while citing a decision at or below its own figure. `--stale <file>` lists each line naming another artifact as "updated <date>" when that is no longer its date, and each change log line still waiting on a yes.
- **A person's answer backs only what they know first-hand.** For every `[E: Name, date]`, ask whether the line is about their own work (their team, their prices, what they did or decided) or about customers, the market or the future. The second is `[A]`, however sure they sounded: their saying it is evidence of the belief, not the fact.
- **Words keep the glossary's meaning.** A term `context/glossary.md` defines means what it says there; a line that uses it for something else says more than its source.
- **A figure said twice reads the same.** A threshold, count or date named in more than one place (the body, a transcript option, a track-record row) is the same everywhere it appears.
- **A figure keeps its kind.** A median, an average, a total and a single count are not swapped. A sum that multiplies one by another says which each is, and that the result is a rough guide.
- **A link the source does not make is not claimed.** A line that joins two figures (these returns came from those sends) needs a source that joins them; otherwise the join is `[I]` with its reasoning.
- **One claim per label.** Split a line that joins two claims.
- **Quotes are word for word**, checked against the file at any length, not only the three words the workspace check reads.
- **A run's `input.md` is never cited.** Point to the signal or the named test-result file instead.

Log every line you change in `audit.md` in the run folder, in every run that changes a label or a claim, a run holding the person's own edits included: the file, the line before, the line after, and the reason. An audit that changed nothing says so in one line. Then recount `evidence` from the labels. The grader never reads `audit.md`; it checks the output afresh. In the Waypoint example, `factory/runs/RUN-2026-12-05-2/audit.md` shows the shape.

## What fails the contract

- A recommendation with no baseline, or a baseline with no source.
- "There are no downsides." There always are; name the cheapest one.
- A confidence with no word on what would change it.
- A confidence for a whole bet above the confidence of a part it depends on.
- A check date with nothing named to read on that date.

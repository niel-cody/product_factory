# The passes in detail

A companion to `SKILL.md`. For steps 3 to 7 it sets out the scope of the pass, the method, the results it can give, and the mistakes that make a grader report faults that are not there.

## Numbers (step 3)

**In scope.** Anything numeric that could change what a reader does next. That covers counts, shares, money, dates, durations and rankings ("the top three"). It also covers vague words doing a number's job, such as "most", "a third", "doubled" or "rarely".

**Method.**

- Begin with whatever source the output cites. With no citation, go to the usual home for that kind of figure: `record/metrics/` holds measures, `signals/` holds interview, ticket and review counts, and approved PRDs and decisions hold agreed targets.
- Rebuild the figure wherever the inputs allow. Work a share out from numerator and denominator, add up the rows behind a total, take the difference behind a change, count the days between two dates, and sum any table column.
- When a CSV is the source, record the rows and filter applied. Anyone re-checking should get the same answer.
- Match the dates before you judge. An output written from a 1 November snapshot may honestly disagree with a file pulled this morning, so name both dates first.

**Results.**

| Result | Use it when |
|---|---|
| `traced` | The source exists and agrees, allowing a difference of one in the final digit shown |
| `wrong` | The source exists and disagrees. Give both figures and where each one sits |
| `untraced` | You looked in the right places and found nothing |

**How serious.** Lines people act on are the title, the summary, a success metric and the ask, so a `wrong` figure in any of them is a blocker. Anywhere else, `wrong` is a major. An `untraced` figure carrying `[E]` is a major too: the label promises a source that does not back it, and the fix is a real citation or a change to `[A]`. An `untraced` figure that already says `[A]` is fine and is not reported.

**Mistakes to avoid.**

- Mixing bases, such as a third of guides read as a third of bookings.
- A total that drops cancelled rows without saying so.
- Times recorded in a different zone.
- One figure rounded differently in two places. That is not an error; mention it once.

## Claims and labels (step 4)

**In scope.** Statements of fact about the market, the product, its users or a competitor that a reader would believe as written. A recommendation or opinion is not itself a claim. If it leans on one, though, any finding against that claim carries over to it.

**The source ladder.** Rank each claim by the strongest source behind it. Rung 1 is the strongest.

| Rung | Kind of source | For instance |
|---|---|---|
| 1 | Measured data | `record/metrics/` files, exports, logs, the live product |
| 2 | Approved knowledge | Artifacts at `status: approved`, entries in `decisions/` |
| 3 | First-hand signal | Interview notes, transcripts, tickets and reviews in `signals/` |
| 4 | Authoritative outside source | Regulators, standards bodies, official statistics, peer-reviewed studies |
| 5 | Secondary outside source | Press, analysts, vendor marketing, what a competitor says about itself |
| 6 | Generated | Summaries, syntheses and agent output, earlier factory runs included |

- Sources on different rungs conflict: go with the stronger rung, and name both in the finding.
- Sources on the same rung conflict: report the clash and let the doer choose. Do not average them into a figure neither source gives.
- Rung 6 can point you to a source, but it cannot be the source. A claim with only rung 6 behind it is `unsupported`.
- A person's answer quoted in the output word for word, with their name and the date, is its own record, a first-hand signal (`standards/artifact-frontmatter.md`). Check that it is labelled, that it is a fact about their own work or their decision rather than a belief about customers, and that no readable source contradicts it. That the same words cannot be found in another file is not a finding; say once, in the plan, how many such quotes there are.
- A statement about the product or its users with nothing behind it is `unsupported`. The fix is to find the source or take the statement out.

**Labels.** Check against [artifact frontmatter](../../../standards/artifact-frontmatter.md).

- Each claim needs `[E: path]`, `[I]` or `[A]`. A claim with no label is a major.
- An `[E: path]` path has to exist and has to support the claim. A guess dressed as evidence is a blocker, because every station after this one would build on it.
- An `[I]` claim gives its reasoning in the same sentence.
- Work out the `evidence` share yourself: `[E: ...]` labels divided by all three kinds, to two decimal places. Any difference from the frontmatter value is a minor; more than 0.05, or one that moves the share across a line the skill sets (such as 0.60 for a persona), is a major.

## Assumptions (step 5)

Write down what has to hold for the output to stand, where the output stays silent on it. Typical ones: a rate staying where it is, a date another team owns not slipping, an export of unknown age, a price staying put, a setting being switched on. Give each its own line and leave them unjudged. Whether to state them is the doer's call; once stated, each becomes an `[A]` line.

## Destination and light (step 6)

**What counts as sensitive.** Contact details for a named person. A named customer's or partner's own numbers, such as revenue, takings, margin or pay. Wording lifted from a private ticket or email. A complaint linked to someone by name. Any payment or card data.

| Where it is going | Readers | A named party's figures | Contact details |
|---|---|---|---|
| Private draft or direct message | One or two people | Allowed | Allowed |
| The team's own space or channel | The team | Roll up or remove the name, unless the task needs it | Leave out |
| Organisation-wide page or leadership pack | Everyone in the organisation | Roll up | Leave out |
| Public, or sent to customers | Anyone at all | Not allowed | Not allowed |

Ways to fix it: leave the detail out ("one pilot guide"), roll it up ("across the 12 pilot guides"), describe without naming ("a two-person guiding business"), or point to the record so people with access can open it there. Any leak is a blocker.

**The light.** Look up the class of the next action in `factory/reversibility.yaml`, `promotions` included. An Amber or Red action lined up to run with no person to approve it is a blocker under the destination row of the rubric.

## Standard (step 7)

Take the [grader rubric](../../../standards/grader-rubric.md) row by row. Break each `done_when` into its separate clauses and mark every one. Mark every item in the skill's definition of done the same way. For voice, quote the offending line and name the fix; rewriting the document is the doer's job.

## When you cannot check something

- A source you cannot reach, such as a page behind a login or a file outside the workspace, goes under unverifiable along with what you would need. It lowers confidence and, by itself, counts as a minor.
- A difference of one in the final digit shown is still `traced`.
- A figure that agrees with a dated source is `traced` even if the value has moved since; record the date.
- Anything the house style permits is not a voice finding.

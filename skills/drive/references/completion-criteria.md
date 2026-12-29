# Completion criteria

The done-when lines for the contract, by the kind of thing being made. Take the section that fits each deliverable, drop lines that do not apply, and add any the task needs. Each line should be something you can check, not a feeling.

## An idea

- Problem, hypothesis, success metric and at least one source are present.
- It was checked against every existing idea; a near-match was merged or linked, not duplicated.
- The title is 65 characters at most, in sentence case.
- Every claim carries a label, and the evidence share in the frontmatter matches the labels.

## A research brief

- At least two independent sources stand behind each main finding.
- Every claim is cited, and the citation says what the claim says.
- Fact and inference are labelled apart.
- What is still unknown has its own section.
- It ends in a conclusion the reader can act on.

## A PRD or spec

- Problem and target users are defined, with the personas they come from.
- Goals have success metrics, each with a baseline and its source.
- Scope and non-scope are both written down.
- Rules are specific enough for a builder to follow without asking.
- Risks and dependencies are named.
- Open questions are listed together under their own heading.

## Stories

- Each story is a vertical slice a user could notice, sized S or M.
- Acceptance criteria are in Given, When, Then form, with an examples table.
- Each story links to its PRD and carries a build brief.

## A decision or recommendation

- The options considered are listed, including doing nothing.
- The choice names who decided: a person.
- It carries baseline, trade-off, confidence and a check date, and has its row in the track record.

## A document or message for other people

- Every section the reader needs is present, in an order that reads top to bottom.
- Every number traces to a source and recomputes.
- It is written for its reader: their role, what they already know and what they must decide.
- It was read back once for repetition and contradiction.
- If it leaves the workspace, the send itself waits for a yes (Red).

## An analysis or table of numbers

- The source data was opened and looked at before any sum.
- Totals reconcile, and each calculation can be followed by a person.
- Assumptions are written where a reader will see them.
- Outliers were looked into before they went into a total.

## Tidying files

- The target structure exists and the rule for placing files is stated.
- Nothing was overwritten or removed without a yes. Moving and renaming are drafts; deleting is Red.
- Links that pointed at moved files were updated.
- Files that are duplicates or fit nowhere go on a list for the person to decide.

## Actions through an adapter

- The record changed is the one meant, confirmed by its id rather than a similar title.
- The action happened, and the record now shows it.
- Only the fields the contract names were changed; other problems on the record are reported.
- The action's light was respected: Amber and Red waited for a yes.
- If the adapter's tool was not reachable, the change was written to files instead and the hand-back says so.

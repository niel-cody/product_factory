# Teach notes: domain-model

One note per workflow step. In teach mode the skill adds the step's note after it runs. The site's Learn page for station 6 is built from this file.

## 1. Fix the release

- **What it did.** Named the PRD version and the one release this model covers.
- **Why it matters.** A model of every release at once is too long to read, and most of it will change before it is built.
- **What to watch for.** A model started before the grill closed. The grill settles most of the rules it tests.

## 2. Load the earlier models

- **What it did.** Listed the rules already written that share a word with this PRD, or said there were none.
- **Why it matters.** Expensive bugs live between features: a new rule quietly breaks an old one.
- **What to watch for.** "We have no models yet" used to skip the check. The first model still checks the PRD against its own decisions.

## 3. Show the outline

- **What it did.** Showed the terms, what changes together, and up to eight rules, before writing.
- **Why it matters.** Agreeing the names in one message saves a rewrite.
- **What to watch for.** A ninth rule. It usually means two rules are one, or the release is too big.

## 4. Write the page

- **What it did.** Wrote one line per term and one heading per rule, each with its source.
- **Why it matters.** Stories and tests cite these rules, so people have to be able to find and read them.
- **What to watch for.** A rule filled in because the PRD was silent. Silence is a question for the owner.

## 5. Work the numbers

- **What it did.** Tried each rule on three to six cases with real sums, and marked the hardest one.
- **Why it matters.** Words hide disagreements that numbers expose.
- **What to watch for.** A table of easy cases. If the hardest row looks safe, ask what happens with two buyers at once or a payment halfway through.

## 6. Check for contradictions

- **What it did.** Set each rule against the PRD, its decisions and earlier models, and listed only the pairs that clash.
- **Why it matters.** A PRD can be clear on its own and still go against a decision made two months ago.
- **What to watch for.** An old rule edited to make the new one fit. Someone built on it; it changes only by a proposal.

## 7. Raise the breaks

- **What it did.** Turned each break into a question for the owner, with options and a recommendation.
- **Why it matters.** Who gets the last seat is a product choice, and it belongs to the person accountable for it.
- **What to watch for.** An answer given in passing. The row closes only when it cites a recorded decision.

## 8. Check, record and grade

- **What it did.** Checked the size and the sums, logged each break, and sent the model to an independent grader once every break was settled.
- **Why it matters.** A PRD approved with an open break ships a known contradiction.
- **What to watch for.** Pressure to approve with rows still open. Name the rows and say it should wait.

# Teach notes: tests-to-bugs

One note per workflow step. In teach mode the skill adds the step's note after it runs.

## 1. Fix the build and the rows

- **What it did.** Named one build and listed every row, including the ones nobody ran.
- **Why it matters.** The rows left out of a report are the ones that surprise you after release.
- **What to watch for.** "All tests passed", with no count of how many there were.

## 2. Show the plan

- **What it did.** Said what failed, what was unexpected, and which results are from another build.
- **Why it matters.** A pass from last week's build says nothing about today's.
- **What to watch for.** Results with no build named.

## 3. Try each fault again

- **What it did.** Repeated each fault and wrote how many tries showed it.
- **Why it matters.** Engineers put aside a bug they cannot see. A count and a starting point stop that.
- **What to watch for.** "Sometimes". Ask for the number.

## 4. Find the oracle and sort

- **What it did.** Found the written promise behind each finding, or asked the owner where there was none.
- **Why it matters.** Most arguments about "is it a bug?" are really about a rule nobody wrote.
- **What to watch for.** Many questions on one story. The gap is in the story, not the build.

## 5. Merge and match

- **What it did.** Made one bug per defect and checked it against the ones already known.
- **Why it matters.** Ten tickets for one fault look like ten faults, and hide the second real one.
- **What to watch for.** A closed bug that comes back. Ask what test should have caught it.

## 6. Rank and rule

- **What it did.** Judged harm first, then applied four fixed rules for what blocks.
- **Why it matters.** Without rules, whoever argues longest decides what ships.
- **What to watch for.** Pressure to lower a severity to get to Green. Change the decision, not the facts.

## 7. Raise a critical fault at once

- **What it did.** Told the owner straight away, and said plainly it had been seen once.
- **Why it matters.** Wrong money or a data leak cannot wait for a tidy report, and a false alarm costs trust if it is told as fact.
- **What to watch for.** An unconfirmed fault that stays that way. Someone has to try again.

## 8. Write the files

- **What it did.** Wrote the results and had a script work out the verdict from the tables.
- **Why it matters.** The same facts always give the same verdict, whoever is tired or in a hurry.
- **What to watch for.** Amber because high-harm rows were passed and no person looked. That is an hour's work, not a delay.

## 9. Hand off

- **What it did.** Gave the verdict as advice, put the questions, and sent each finding where it belongs.
- **Why it matters.** Shipping on Red can be right. Shipping on Red without a name against it never is.
- **What to watch for.** Bugs that keep coming from the story or PRD. Fix the step that lets them through.

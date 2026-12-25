# Teach notes: write-scenarios

One note per workflow step. In teach mode the skill adds the step's note after it runs. The site's Learn page for station 10 draws on this file.

## 1. Read what the scenarios rest on

- **What it did.** Listed every claim, gap and open item the scenarios must answer to.
- **Why it matters.** A scenario with no claim behind it tests someone's idea of the product, not the story.
- **What to watch for.** Open items left by the second check. Their rows are held until the owner rules.

## 2. Check the order

- **What it did.** Named the stories this one waits on, and whether their tests exist.
- **Why it matters.** A scenario that needs another story's behaviour fails for the wrong reason if run first.
- **What to watch for.** A story that waits on one whose tests are not written. Its scenarios may assume behaviour nobody has pinned down.

## 3. Show the outline

- **What it did.** Planned the scenarios per claim, positive and negative, before writing any.
- **Why it matters.** A claim with no planned scenario is easy to see in a list and hard to see in a long table.
- **What to watch for.** Breakable claims with only a happy path planned.

## 4. Start from the example rows

- **What it did.** Covered each example row with its exact values, in a scenario of its own or in one that already proves it, and held any whose expected value was illustrative.
- **Why it matters.** The rows are what the owner and the team already agreed. Starting there keeps tests and story in step.
- **What to watch for.** An illustrative price, fee or count used as the expected value. That is a guess the test will enforce.

## 5. Add what the rows miss

- **What it did.** Added a refusal and a not-changed scenario for every breakable claim, then the edges, roles, states and failures the rows skip.
- **Why it matters.** A refusal that shows the right message but still changes the record passes a one-check test and fails the customer.
- **What to watch for.** Negatives with no before value. "Nothing changed" needs a number to compare.

## 6. One check each

- **What it did.** Split any scenario checking two things into a follow-on, or lettered the two results of one example row (a) and (b).
- **Why it matters.** When a two-check test fails, nobody knows which half broke, and the fix starts with a hunt.
- **What to watch for.** "And" in a Then with no letters. It usually hides a second check.

## 7. Check the neighbours

- **What it did.** Read the other stories' test files for the same rules, named the overlaps and raised every contradiction.
- **Why it matters.** Two stories that expect different results from the same start cannot both pass. Better found now than in a failing build.
- **What to watch for.** A contradiction resolved by picking the newer story. The owner decides which is right.

## 8. Write the file

- **What it did.** Wrote the test basis with the verdict Amber (not run), keeping every id fixed.
- **Why it matters.** Amber says nothing has run yet. Green comes only from results against a build.
- **What to watch for.** A deleted scenario. Retire it instead, so any result that cites it still makes sense.

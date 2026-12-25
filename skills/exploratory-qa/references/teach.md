# Teach notes: exploratory-qa

One note per workflow step. In teach mode the skill adds the step's note after it runs. The site's Learn page for station 13 draws on this file.

## 1. Name the build

- **What it did.** Wrote down the exact version, the place, the accounts and what is pretended.
- **Why it matters.** Many an "I can't reproduce it" argument is two people on two builds.
- **What to watch for.** "The latest one". By tomorrow that is a different build.

## 2. Carry forward honestly

- **What it did.** Set every earlier result back to not run for the new build.
- **Why it matters.** The fix for one fault is a common cause of the next.
- **What to watch for.** Green rows nobody has touched for three builds.

## 3. Show the plan

- **What it did.** Put the rows in order and chose where to explore.
- **Why it matters.** Testing runs out of time. What runs first is what you will know.
- **What to watch for.** Charters aimed at what is easy to try, not at what would hurt.

## 4. Run the happy paths

- **What it did.** Checked that the main thing works before anything else, and stopped if it did not.
- **Why it matters.** Twenty findings from one broken step cost a morning to sort and teach nothing.
- **What to watch for.** The urge to press on "while we're here".

## 5. Run the other rows

- **What it did.** Ran each scenario from its exact start and wrote down what was seen.
- **Why it matters.** "Works" cannot be checked later. "Status reads Closed" can.
- **What to watch for.** Rows marked fail because the set-up was wrong. They send an engineer after nothing.

## 6. Keep the evidence

- **What it did.** Saved a picture or output for every fail, and for every pass where being wrong would hurt someone.
- **Why it matters.** A pass on a refund is a claim about money. Someone will ask to see it.
- **What to watch for.** Real names or card numbers in a screenshot.

## 7. Explore

- **What it did.** Took short, timed looks at the riskiest places the scenarios do not reach.
- **Why it matters.** Scenarios only find faults someone already imagined.
- **What to watch for.** A charter with no mission. It is just clicking.

## 8. Check and hand over

- **What it did.** Checked that every row has an honest result, then passed the findings on unrated.
- **Why it matters.** The person who found a fault tends to overrate it. Rating them together is fairer.
- **What to watch for.** The not run count. It is the number people leave out when they say "testing's done".

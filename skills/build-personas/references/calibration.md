# Testing personas before use

Three tests. A persona that has not passed them does not sit on a council, because a council of look-alike or invented people agrees with itself.

## Distinct: the five calibration questions

Each persona answers all five in character, using only what its own file says. Where a sub-agent is available, give each persona's file to its own sub-agent and nothing else, so one persona's answer cannot colour another's.

1. **The last time it went wrong.** "Tell me about the last time this part of your work went badly. What did you do in the first ten minutes?"
2. **The squeeze.** "You have one hour and three things that need doing. Which goes first, and which do you let slip?"
3. **The switch.** "What would make you stop using what you use for this today?"
4. **The yes.** "Who would you need to convince before you changed how you do this, and what would they ask you?"
5. **The good week.** "What does a good week look like, in the numbers somebody checks?"

The questions are the same in every industry because they probe pressure, priorities, loyalty, power and measures, which differ between real segments wherever they are.

### Comparing answers

For each pair of personas, mark each question **same** if the two answers would lead the team to the same product decision, and **different** if they would not.

The marks come from a separate pass, never from whoever wrote the personas. Where a sub-agent is available, give one the answers alone, with no persona files and no notes. A doer that is itself a sub-agent and cannot start one hands the answer table back to the session that started it, to mark that way. Otherwise stop and ask the person to run the marking in a separate session, handing over only the answer table and this section. Only if they cannot, mark them yourself in a fresh pass, and write in the README's Tests line that the marks came from the writer and the distinct test is not independent.

| Pair | 1 | 2 | 3 | 4 | 5 | Same |
|---|---|---|---|---|---|---|
| PER-001 / PER-002 | different | same | different | different | same | 2 |

- **Four or five the same:** propose a merge. Show the person both files, the answers, and a merged draft. Merging changes approved personas, so it waits as Amber.
- **Three the same:** keep both, and note in the README which questions they agree on, so councils do not count them as two independent votes there.
- An answer the persona's file cannot support is a gap, not an answer. Write "Not known" and add it to the persona's gaps.

The marks go in `calibration-marks.md` in the run folder: frontmatter as `standards/artifact-frontmatter.md` sets (type `test`, the marker named in `owner`), the pair table above, then the same counts worked out from the table by script or by a second count, never typed from memory. Answers are given from the final persona files: an edit to a persona after its answers were marked means its answers are asked again and marked again.

## Realistic: three answers to a real decision

1. Find a recent real decision in `decisions/`. When that folder is empty, a call in `context/strategy.md` counts: a bet, a stop rule or a "will not do" line. Failing both, ask the person for one they made in the last month.
2. Pick three personas whose cells the decision touches. Write each one's in-character answer in three to five lines.
3. The person marks each **sounds right** or **off**. Ask for one line on what is off.
4. Each "off" is a correction. Fix the persona lines that produced it, relabel them (often from `[I]` to `[A]`), recompute the share, add a change log line, and log the correction in [corrections.md](corrections.md) in the person's install: date, what was wrong, what it became. `check-factory` reads that file, and a correction seen twice becomes a check.

Record the marks in the README. A persona with two "off" marks in its last three answers is flagged for its validation plan first.

## Safe: composites with nothing identifying

Scan every persona file and the README for:

| Look for | Do instead |
|---|---|
| A person's name, from a signal or anywhere else | A role-led name ("the weekend guide") |
| Email, phone, handle, account number | Remove |
| Employer, client or school name | The kind of organisation ("a small travel agency") |
| An exact place smaller than a region | The region |
| A figure unique to one person or firm (a salary, a firm's exact team size) | A band ("from a handful to about a dozen guides") |
| A quote that only one person could have said | Paraphrase it as `[I]`, or pick another quote |

A booking's party size is not a person's attribute: "a family of nine" on one ticket can stay as written. A firm's team size is, so band it. Search for bare figures next to words like guides, staff or people, not only for the phrase the signal used.

The scan covers each file's body; the `owner` field names the person who answers for the file, as the frontmatter standard needs, and is not a finding. Any edit the scan causes is listed in `safety-scan.md` and in the README's test-age line.

Then confirm each synthesis persona cites at least two different people. A persona drawn from one person is a portrait of that person: merge it into a neighbour, or keep it as a proto-persona with a validation plan to find two more. The same holds when one person carries most of it: if more than half its `[E]` labels trace to one person, it is a proto-persona whatever its share.

## Recording the results

Each test writes a named file in the run folder: `factory/runs/<run>/calibration.md` for the answers, the marks and the realism results, and `safety-scan.md` for what was searched and found. Their frontmatter says `type: run`, never `test`, which belongs to a story. These are outputs, so the README and the personas may cite them as `[E: factory/runs/<run>/calibration.md]`.

The README's **Tests** section holds one line per test: the date, the run file, the result, and what changed. Below them sits the test-age assumption: the date the tests ran, every rework and edit since, by run, and that none of them is taken to change the results. A grader then knows what the tests did not see.

A test file is a record of what was shown to the person. When a later run finds it wrong, add a dated correction line beside the wrong line; never rewrite what was shown.

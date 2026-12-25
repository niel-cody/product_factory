# Teach notes: prd-to-stories

One note per workflow step. In teach mode the skill adds the step's note after it runs. The site's Learn page for station 9 is built from this file.

## 1. Read the PRD and its state

- **What it did.** Read the PRD, its grill record, model, designs and existing stories, checked the PRD's size, and named the owner and the tester.
- **Why it matters.** Stories cut from an ungrilled PRD carry its open questions into every ticket. Stories cut from an oversized one carry its size.
- **What to watch for.** Nobody named to test. If no person approves the tests, the coding agent ends up approving its own work.

## 2. Cut

- **What it did.** Found the thinnest end-to-end path first, then split the rest by workflow step, rule, data, unhappy path and complexity.
- **Why it matters.** A vertical story can be shown working, shipped alone and dropped without breaking the others. A layer story can do none of those.
- **What to watch for.** "Front end" and "back end" stories, or one story per screen. They look tidy and cannot be demonstrated until all of them are done.

## 3. Show the cut

- **What it did.** Showed every story with its size, what it adds, why it stands alone and how sure the skill is, before writing any of them.
- **Why it matters.** Moving a line in a table is cheap. Rewriting six drafted stories is not.
- **What to watch for.** Two stories that change the same behaviour. Merge them now, or two people will build the same thing twice.

## 4. Draft each story

- **What it did.** Wrote each behaviour in plain words with its rule's id, an examples table with real numbers and boundaries, and a short build brief.
- **Why it matters.** A story nobody reads protects nobody. Two minutes of plain words and seven good examples beat four pages of quoted rules.
- **What to watch for.** A story growing past 700 words. It is repeating the PRD, or it is two stories. And a number marked illustrative is a question for the owner, not an answer.

## 5. Source-check each story once

- **What it did.** Gave each story to a fresh reader with only the story and the PRD, and fixed what they found once.
- **Why it matters.** The writer reads what they meant. A fresh reader catches the dropped condition, the missed rule and the invented label.
- **What to watch for.** Fixes that add words. Correct the line; do not add a note beside it.

## 6. Write and link

- **What it did.** Put the stories in the tracker where there is one, and added the cut to the track record.
- **Why it matters.** The track record shows later whether the stories really were S or M.
- **What to watch for.** Stories that grew in build. If many split after the cut, the cut was too coarse, and that is worth a correction.

## 7. Grade and hand on

- **What it did.** Sent the set to a separate grader, then offered the test basis and the build.
- **Why it matters.** The grader checks the whole set against the station's evidence of done before anyone builds from it.
- **What to watch for.** Building before the tests are approved. Approved tests are the line between what was asked and what was guessed.

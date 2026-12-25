# Teach notes: write-prd

One note per workflow step. In teach mode the skill adds the step's note after it runs. The site's Learn page for station 4 is built from this file.

## 1. Find the idea and its state

- **What it did.** Read the idea, the council's verdict, the research and the sources behind them.
- **Why it matters.** A PRD written from an idea nobody tested inherits every weakness in it, and the build pays for them.
- **What to watch for.** A verdict of Not yet treated as Go. If you go on anyway, say so in the PRD, so the risk is visible to the people who build it.

## 2. Ground it

- **What it did.** Read the personas, the strategy, the glossary, the nearest PRDs and the data that holds each baseline.
- **Why it matters.** A PRD that names real people and real numbers can be argued with. One about "users" and "engagement" cannot.
- **What to watch for.** Proto-personas, personas built mostly from assumption. They are fine to use, but the PRD should say which they are, because a reader trusts a named person more than they should.

## 3. Show the outline

- **What it did.** Showed the one line, the release, what waits, what the PRD decides and the headline metric before writing the rest.
- **Why it matters.** Changing the frame costs one message now and a full rewrite later.
- **What to watch for.** A release with two kinds of customer in it. Ask which one alone would test the bet.

## 4. Draft

- **What it did.** Wrote each section to the format and labelled every claim as evidence, inference or assumption.
- **Why it matters.** Labels show the reader how much of the PRD is known and how much is hoped. The evidence share in the frontmatter is that ratio.
- **What to watch for.** Non-scope that nobody would have assumed was in scope. A useful exclusion is one somebody will ask about.

## 5. Check the size

- **What it did.** Counted the body, each rule and each decision against the limits.
- **Why it matters.** A PRD nobody finishes decides nothing. Size is the first sign that one release has become two.
- **What to watch for.** Trimming words to get under. Move people or behaviour to a later PRD instead.

## 6. Call the risk register, and test the draft

- **What it did.** Handed money, health, personal data, safety or regulation to `risk-register`, then ran six tests on the draft.
- **Why it matters.** Each test catches a fault that otherwise surfaces in build, when it costs a sprint.
- **What to watch for.** "We don't store anything sensitive": a calendar or a location can be personal data. And a question with no owner is a decision nobody is making.

## 7. Write and link

- **What it did.** Wrote the PRD file, linked it to the idea and the verdict, noted the link in the idea's change log, and added the headline bet to the track record.
- **Why it matters.** The links let anyone trace why this exists. The track record lets the factory check, on a date, whether the bet paid.
- **What to watch for.** A check date nobody will notice. `check-factory` reads the track record weekly so the date is not missed.

## 8. Grade and hand on

- **What it did.** Sent the PRD to a separate grader that sees only the PRD, the rules and the sources, then offered the grill.
- **Why it matters.** The writer of a document reads what they meant, not what they wrote. A fresh reader catches the gap.
- **What to watch for.** Approving a PRD before it is grilled. The grill is where most of the open questions close.

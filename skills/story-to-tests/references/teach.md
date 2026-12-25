# Teach notes: story-to-tests

One note per workflow step. In teach mode the skill adds the step's note after it runs. The site's Learn page for station 10 is built from this file.

## 1. Find the stories and their state

- **What it did.** Read each story's status, owner, PRD and blockers, and chose pre-build mode for drafts and owner mode for approved stories.
- **Why it matters.** A gap in a draft story is fixed by re-cutting it. A gap in an approved story is a change someone signed off, so it needs their yes.
- **What to watch for.** A story with no owner, or an owner who is an agent. Nobody can answer its gaps, so nothing can be held against a name and a date.

## 2. Show the plan

- **What it did.** Listed the stories, how they group and what each step will read.
- **Why it matters.** A missing source is cheapest to find now, before three steps lean on it.
- **What to watch for.** A design or decision the story cites that is not in the workspace. Testing without it means guessing what the screen says.

## 3. Build the basis

- **What it did.** Listed every claim the story and its PRD make, each with its source and that source's version.
- **Why it matters.** A claim missed here is a test nobody writes. The basis is the tester's checklist of promises.
- **What to watch for.** Claims that come only from the PRD. The story cites part of the PRD; the rest still applies to the build.

## 4. Check it in a clean context

- **What it did.** Gave a fresh reader only the story and the basis, to read the sources first and compare after.
- **Why it matters.** The person who built the basis reads what they meant. A fresh reader finds the dropped condition and the quote that carries half a claim.
- **What to watch for.** A check that agrees with everything. Either the basis is very good, or the checker read the basis before the sources.

## 5. Rebuild once, at most

- **What it did.** Fixed exactly the items the check listed, then checked again with a new reader.
- **Why it matters.** A third pass rarely finds what two missed. What survives two checks is a disagreement for a person to settle.
- **What to watch for.** A fix that adds a second copy of a claim instead of correcting the first. Two copies drift apart.

## 6. Write the scenarios

- **What it did.** Turned each checked claim into scenarios with values a tester can see are wrong, and held any row whose value waits on the owner.
- **Why it matters.** "It works" is not a result. "3 seats left, was 4" is.
- **What to watch for.** An expected value nobody decided. If the story's example marks it illustrative, it is a question for the owner, not a test.

## 7. Put the gaps to the owner

- **What it did.** Ranked the gaps by consequence and sent each to the person who can close it, with a proposed criterion where a source says what is expected.
- **Why it matters.** A gap answered now costs one reply. Found in build, it costs a guess; found by a customer, a bug.
- **What to watch for.** A proposed criterion with no source behind it. That is a new decision dressed as a fix, and the owner should see it as a question.

## 8. Hand off and grade

- **What it did.** Wrote the hand-off with counts, the contract and what was written where, then sent the file to a separate grader.
- **Why it matters.** The verdict stays Amber until the scenarios run against a build. The hand-off tells the builder which criteria have real values today.
- **What to watch for.** Held rows that never get answered. The check date reads them back, and each one is a test the build ships without.

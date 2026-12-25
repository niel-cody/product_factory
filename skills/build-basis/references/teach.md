# Teach notes: build-basis

One note per workflow step. In teach mode the skill adds the step's note after it runs. The site's Learn page for station 10 draws on this file.

## 1. Gather the sources and their versions

- **What it did.** Opened the story, the PRD rules, the decisions, the glossary, the screens and any model, and wrote down which version of each it read.
- **Why it matters.** A PRD changes after the stories are cut. Without the version, nobody can tell whether a test was written against the rule as it stands.
- **What to watch for.** A source the story links that is not there. A test basis built around a missing screen guesses what the screen says.

## 2. Show the outline

- **What it did.** Counted the criteria, rows, brief lines and rules it would turn into claims.
- **Why it matters.** The counts make a skipped part visible before the work starts, not after.
- **What to watch for.** A story with many criteria and few example rows. The rows are where the values live.

## 3. List the story's claims

- **What it did.** Turned each criterion, example row and brief line into a claim, splitting any that made two promises at once.
- **Why it matters.** "Refused, and nothing saved" is two promises. A build can keep one and break the other, and one test would not notice.
- **What to watch for.** An example row whose sum does not match its criterion, and an expected value marked illustrative. Both are questions for the owner before anyone builds.

## 4. Add the claims in reach

- **What it did.** Read every PRD rule against every criterion, and added the ones the story does not cite but the build must still keep.
- **Why it matters.** A story cites part of the PRD. The rest still applies to what gets built, and a tester who reads only the story misses it.
- **What to watch for.** A rule another story holds. It is still a claim here; the scenarios point to the other story's test rather than write it twice.

## 5. Mark each claim

- **What it did.** Marked each claim quoted, shown or derived, and flagged money, permissions, what leaves the product, and anything breakable.
- **Why it matters.** The marks decide where testing effort goes: a breakable claim needs a test that tries to break it, and a critical one needs it first.
- **What to watch for.** A derived claim with no step shown. If you cannot follow the reasoning, neither can the tester.

## 6. Find conflicts and silences

- **What it did.** Listed every place two sources disagree, or none says what happens, with each version and one question.
- **Why it matters.** A silence on money or a refund is where a coding agent fills the gap with a confident guess.
- **What to watch for.** A conflict the basis quietly resolved. Surface it with both versions; the owner decides.

## 7. Check and hand back

- **What it did.** Checked the basis against its definition of done and handed it to a fresh checker.
- **Why it matters.** The builder of a basis reads what they meant. A second reader, who has not seen the reasoning, reads what is there.
- **What to watch for.** A rebuild that renumbers claims. Every later step cites the ids, so they stay fixed.

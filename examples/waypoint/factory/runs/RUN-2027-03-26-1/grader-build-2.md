---
id: RUN-2027-03-26-1-grade-build-2
type: run
title: Regrade for STORY-026 and 5 more at station build
status: draft
station: build
owner: Sam Rivera
links: [STORY-026, STORY-027, STORY-028, STORY-029, STORY-030, STORY-031, REL-001-build, PRD-002]
sources: [stories/REL-001-build-brief.md, stories/STORY-026-connect-a-calendar-so-busy-times-close-departures.md, stories/STORY-027-reopen-a-departure-when-the-calendar-frees.md, stories/STORY-028-tell-the-people-a-closed-departure-affects.md, stories/STORY-029-find-the-closes-a-calendar-should-not-have-made.md, stories/STORY-030-keep-dates-closed-while-a-calendar-cannot-be-read.md, stories/STORY-031-remove-a-calendar-after-seeing-what-reopens.md, tests/STORY-026-basis.md, tests/STORY-027-basis.md, tests/STORY-028-basis.md, tests/STORY-029-basis.md, tests/STORY-030-basis.md, tests/STORY-031-basis.md, prds/PRD-002-calendar-sync-for-solo-guides.md, factory/runs/RUN-2027-03-26-1/sam-answers.md, factory/runs/RUN-2027-03-26-1/bar.json, build/README.md, factory/runs/RUN-2027-03-26-1/grader-build.md]
updated: 2027-05-07
graded: none
light: green
---

# Regrade for STORY-026 and 5 more at station build

## Inputs

- Output: the same set as `grader-build.md`, after the fixes: six Build lines, six build notes, the brief as carried out, `bar.json` and the failing-first outputs
- Done when: "each story links to the PR or build that delivers it, with build notes"
- Definition of done: `skills/stories-to-build/SKILL.md`, with its build notes template
- Sources read: those listed above, with all six notes and the Build section of `sam-answers.md` read again
- Destination: testers read the notes and test the build, class `write-workspace-draft` (Green)
- Plan: the six findings, every changed line, the word counts, and the checks once more; passes run in sequence

## Checks

| Check | Result | Note |
|---|---|---|
| Done when | pass | Six stories link to `build/`, commit daedee1, and to their notes |
| Definition of done | pass | Longest note is 120 words, at the limit. Three checks were not seen to fail, and the notes now say so |
| Numbers | pass | Every count matches. 0 wrong |
| Claims | pass | Each new line matches its source |
| Labels | pass | Not a claim type; no evidence share is needed |
| Contract | not due | The hand-off call and its track-record row follow this grade |
| Frontmatter | pass | |
| Links | pass | |
| Voice | pass | |
| Destination | pass | Nothing leaves the machine |

## The first findings

| Finding | Result | Evidence |
|---|---|---|
| 1. Bar lines, STORY-027 and STORY-028 | closed | Both name the changed test wording and "Sam Rivera agreed, 2027-05-06", as in `sam-answers.md` |
| 2. The one-way code, STORY-029 | closed | "Sam Rivera has not decided: test it" |
| 3. No failing output, STORY-029 and STORY-030 | closed | S15, S16 and S05 are named as not seen to fail |
| 4. Differs, STORY-031 | closed | It gives the reason, and "No owner asked" |
| 5. Who checked, all six stories | closed | "checked by a second session from a clean copy"; Sam Rivera's yes is recorded |
| 6. Out of date line, STORY-026 | closed | The line is gone |

The code has not changed since commit daedee1. On a fresh clean copy, 105 of 105 checks pass, 93 scenarios among them. `bar.mjs check` still lists the two briefs, both now declared. On a copy where one note says "no changes" again, it prints UNDECLARED. The 17 deliberate faults were not repeated, because the code is the same.

## Findings

None.

## Unverifiable

- The branch `calendar-sync-r1`: this repo has no branch of that name. The commit is found without it.
- That STORY-026 S17 was run first, and that the second session was not the builder.

## Assumptions to state

- The connect screen says "We keep two things" while a third is kept. Its words match AC2, but Sam Rivera's answer after testing may change them.
- S05, S15 and S16 were never seen to fail, so testers should try those three by hand.

## Contract

- Baseline: 6 of 6 findings closed, 0 new; 93 of 93 scenarios and 42 of 42 criteria have a passing check.
- Trade-off: none needed.
- Confidence: high. A fault that testers find on a ticked criterion would lower it.
- Check date: 2027-06-06, when `check-factory` asks whether anything this grade passed turned out wrong.

GRADE: pass LIGHT: green

---
id: RUN-2027-03-26-1-grade-build
type: run
title: Grade for STORY-026 and 5 more at station build
status: draft
station: build
owner: Sam Rivera
links: [STORY-026, STORY-027, STORY-028, STORY-029, STORY-030, STORY-031, REL-001-build, PRD-002]
sources: [stories/REL-001-build-brief.md, stories/STORY-026-connect-a-calendar-so-busy-times-close-departures.md, stories/STORY-027-reopen-a-departure-when-the-calendar-frees.md, stories/STORY-028-tell-the-people-a-closed-departure-affects.md, stories/STORY-029-find-the-closes-a-calendar-should-not-have-made.md, stories/STORY-030-keep-dates-closed-while-a-calendar-cannot-be-read.md, stories/STORY-031-remove-a-calendar-after-seeing-what-reopens.md, tests/STORY-026-basis.md, tests/STORY-027-basis.md, tests/STORY-028-basis.md, tests/STORY-029-basis.md, tests/STORY-030-basis.md, tests/STORY-031-basis.md, prds/PRD-002-calendar-sync-for-solo-guides.md, factory/runs/RUN-2027-03-26-1/sam-answers.md, factory/runs/RUN-2027-03-26-1/bar.json, build/README.md]
updated: 2027-05-06
graded: none
light: green
---

# Grade for STORY-026 and 5 more at station build

## Inputs

- Output: the Build lines and ticked boxes on STORY-026 to STORY-031, the six build notes, the brief as carried out, `bar.json` and the six failing-first outputs
- Done when: "each story links to the PR or build that delivers it, with build notes"
- Definition of done: `skills/stories-to-build/SKILL.md`, with its build notes template
- Sources read: those listed above, and the code and checks in `build/`
- Destination: testers read the notes and test the build, class `write-workspace-draft` (Green)
- Plan: all counts, every criterion and scenario, the notes line by line, and 17 deliberate faults; passes run in sequence

## Checks

| Check | Result | Note |
|---|---|---|
| Done when | pass | Six stories link to `build/`, commit daedee1, and to their notes |
| Definition of done | fail | Findings 1, 3, 4 and 5. The brief is 496 words, every story and basis is graded pass, and no note is over 110 words |
| Numbers | pass | All scenario and failing-first counts match. 0 wrong |
| Claims | fail | "Bar: no changes" is untrue twice (finding 1); one weak point is out of date (finding 6) |
| Labels | pass | Not a claim type; no evidence share is needed |
| Contract | not due | The hand-off call and its track-record row follow this grade |
| Frontmatter | pass | |
| Links | pass | Every path and id exists |
| Voice | pass | |
| Destination | pass | Nothing leaves the machine, and nothing is in front of customers |

## The build itself

- `node --test` on a clean copy of commit daedee1: 105 of 105 pass. 93 of those are the scenarios; the other 12 are extra checks.
- Scenarios by story: 16, 15, 16, 16, 15 and 15. Each live scenario in the six bases has a check of its own name. None is missing.
- 17 faults were put in, one at a time, across all six stories. The checks caught all 17. One made times that only touch count as an overlap (STORY-026 AC6): S08 and others failed.
- `bar.mjs check` finds no change to a criterion, example, scenario or expected value. It finds two changed build briefs.

## Findings

1. Major. Claims. Build notes for STORY-027 and STORY-028, Bar. Both say "no changes". Evidence: `bar.mjs check` prints "CHANGED STORY-027 build brief changed." and the same for STORY-028. The template's Bar line holds each change to an "approved check, with its reason". Sam Rivera agreed both on 6 May (`sam-answers.md`), but the notes do not say so. Fix: in each, "the last test's wording in the story's brief; same meaning, clearer fail. Sam Rivera agreed, 2027-05-06".
2. Minor. Template. Build notes for STORY-029, Differs. The one-way code is given with no word on its owner. Evidence: the template asks "whether its owner agreed". Sam Rivera left it open: "Put it through testing with the rest." Fix: add "Sam Rivera has not decided; test it".
3. Minor. Definition of done. Build notes for STORY-029 and STORY-030, Failed first. S15 and S16, and S05, are in no failing output, and the notes only say they came with STORY-031. Evidence: "Each story's checks were seen to fail before its code was written". Fix: add "not seen to fail", if that is so, or name the output. This counts as one minor in each.
4. Minor. Definition of done. Build notes for STORY-031, Differs. "any change to the list shows it again" gives no reason and no owner. Evidence: "what differs and why". Fix: add the reason, and "No owner asked" if so.
5. Minor. Definition of done. The Build lines on all six stories do not say who ran the checks. Evidence: "Each story names the run that checked it and who ran it"; the notes say "a second session". Fix: "checked by a second session from a clean copy". This counts as one minor in each.
6. Minor. Claims. Build notes for STORY-026, Weak. "Ended times go at the next try" is no longer true of commit daedee1. Evidence: STORY-031 S14 passes: a busy time goes as it ends. Fix: cut it.

Eleven minors across 12 outputs, and no more than two in one output, would not fail the set. Finding 1 does.

## Unverifiable

- The branch `calendar-sync-r1`, which the brief names: this repo has no branch of that name. The commit is found without it.
- That STORY-026 S17 was run first, and that the second session was not the builder.

## Assumptions to state

- The connect screen still says "We keep two things" while a third is kept. Its words match AC2, so the box stands, but the words may change after testing.

## Contract

- Baseline: 93 of 93 scenarios and 42 of 42 criteria have a passing check; 17 of 17 faults caught; 1 major and 11 minors.
- Trade-off: the fixes are a few words in each file, and touch no code. The story lines are on approved stories, so Sam Rivera sees the changed words first.
- Confidence: high. The checks were run and the code was read. A person using the screens could still find what the checks miss.
- Check date: 2027-05-07, the regrade after the fixes.

GRADE: fail LIGHT: red

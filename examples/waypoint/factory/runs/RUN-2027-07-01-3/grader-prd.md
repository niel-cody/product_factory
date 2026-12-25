---
id: RUN-2027-07-01-3-grade-prd
type: run
title: Grade for PRD-002's amendments at station grill
status: draft
station: grill
owner: Sam Rivera
links: [PRD-002, MOD-002, RISK-002, DEC-013, DEC-065, STORY-026, STORY-027, STORY-028, STORY-029, STORY-030, STORY-031]
sources: [prds/PRD-002-calendar-sync-for-solo-guides.md, factory/runs/RUN-2027-05-08-1/sam-answers.md, factory/runs/RUN-2027-05-08-1/proposed-rows.md, factory/runs/RUN-2027-05-10-1/people-answers.md, factory/runs/RUN-2027-07-01-1/sam-answers.md, models/MOD-002-calendar-closes-for-solo-guides.md, prds/RISK-002-calendar-sync-for-solo-guides.md, decisions/DEC-013-departure-end.md, tests/STORY-026-basis.md, tests/STORY-029-basis.md, tests/REL-001-verdict.md, stories/STORY-026-connect-a-calendar-so-busy-times-close-departures.md, stories/STORY-027-reopen-a-departure-when-the-calendar-frees.md, stories/STORY-028-tell-the-people-a-closed-departure-affects.md, stories/STORY-029-find-the-closes-a-calendar-should-not-have-made.md, stories/STORY-030-keep-dates-closed-while-a-calendar-cannot-be-read.md, stories/STORY-031-remove-a-calendar-after-seeing-what-reopens.md]
updated: 2027-07-01
graded: none
light: amber
---

# Grade for PRD-002's amendments at station grill

This grades the amendments of 2027-05-09, 2027-05-11 and 2027-07-01. The rest of the PRD passed its last grade and was not graded again. The spec's own words are right, and match what Sam Rivera agreed. What follows from them was not all carried through.

## Inputs

- Output: `prds/PRD-002-calendar-sync-for-solo-guides.md`: rules 9, 13, 17, 24, 29 and 31, the cut under Why, Q9, D27 to D29, three change log lines and the frontmatter
- Done when: "grill record has no open branches and every answer is reflected in the amended PRD"
- Definition of done: skills/grill-me/SKILL.md, the PRD mode items an amendment touches, with write-prd's PRD format
- Sources read: those in the frontmatter, and the file's history since its last pass
- Destination: the workspace. Next action: changes to approved files (`amend-approved-artifact`, Amber)
- Plan: each changed line against the owner's answer and the version last graded; then six stories, the model and the risks against each changed rule. Passes run in sequence, with no sub-agents

## Checks

| Check | Result | Note |
|---|---|---|
| Done when | pass | Every agreed wording is in, word for word. Q9 is the one open question, with an owner and a date |
| Definition of done | pass | Short in places: findings 1 to 3. The size script exits 0: 2,500 of 2,500 words, longest rule 60 of 60 |
| Numbers | pass | Two years, 2027-07-14 and 0.3 match their sources |
| Claims | pass | Every quote in the three change log lines is word for word |
| Labels | pass | Evidence share stated 0.71, recomputed 22 of 31 = 0.71 after the cut |
| Contract | pass | Q9 blocks a rule change that is not in this release, so it does not cap the headline |
| Frontmatter | pass | |
| Links | pass | |
| Voice | pass | |
| Destination | pass | Each change was shown before and after, and accepted. Nothing else changed since the last pass |

## Agreement with the changed rules

| Rule | Stories | MOD-002 | RISK-002 |
|---|---|---|---|
| 9, two years | STORY-026 agrees and does not give the limit; its test basis does (C39, S21, S22) | INV-1 does not: finding 3 | silent |
| 13, shorter | STORY-028 AC1 cites it for words it no longer holds: finding 3 | agrees | agrees |
| 17, part reads | STORY-026 AC3 and STORY-030 agree | INV-2 agrees | R11 agrees |
| 24, number of entries | STORY-029 AC4 and AC6 are incomplete: finding 3 | INV-3 agrees, 2 - 0 = 2 | R1 agrees |
| 29, shorter | STORY-029 AC8 agrees | INV-7 agrees | R7 agrees |
| 31, WCAG | no story contradicts it | not touched | not touched |

Q9 changes no rule, so nothing has to follow it yet. STORY-027 and STORY-031 agree throughout.

## Findings

1. Minor. Definition of done. Decisions. Two of Sam Rivera's answers have no line: the two-year limit in rule 9 (2027-05-11), and accepting that one entry swapped for another at the same hours keeps its mark (2027-05-09, F27). Rule 9 now credits the limit to DEC-013, which does not hold it. The second is a way a taken day can go back on sale, and only the release verdict records it. Rule: "every answer, deferral and change is in the PRD". Fix: add one line for each, and cite the first in rule 9. Decisions do not count towards the 2,500 words. `pending-changes.md` already uses D30, so take D31 and D32 or renumber it.
2. Minor. Definition of done. Change log, 2027-05-09. It names rules 17, 24 and 31, but rules 13 and 29 also changed that day. Rule: "Each change adds one line". Fix: add "Rules 13 and 29 are shorter, with no change in meaning."
3. Minor. Definition of done. Files that follow the changed rules. `proposed-rows.md` said STORY-029 AC2 and AC4 follow rule 24, and the story has not changed since 6 May.
   - STORY-029 AC4 says a marked entry counts again "When its start or end changes", and AC6 "If a mark is undone or its entry's times change". Neither gives the number of entries.
   - MOD-002 INV-1 is "Always true", yet a daily entry with no end leaves a departure on 18 May 2029 open (STORY-026-basis S22).
   - STORY-028 AC1 cites rule 13 for "beside the busy time", which rule 13 dropped.
   Rule: grill-me's record page says "each section the decision changes reads as current truth". The build and the test bases are right, so no guide is affected. Fix: show Sam Rivera the four lines, before and after, and add INV-1's limit to change 14 in `pending-changes.md`.

## Unverifiable

- Whether the pilot email told guides to undo a mark when they swap a job. No launch folder holds it.

## Assumptions to state

- Rule 29's date has passed, and "During the pilot" now covers a second six weeks the PRD does not mention. `pending-changes.md` says so under "Not proposed".
- The headline's 0.4 was read on 30 June and held. DEC-012's fall to 0.3 came after that.

## Contract

- Baseline: 14 changed lines compared with the owner's answers, 0 wrong; six stories, the model and the risks read against six rules; 10 of 10 rubric rows pass, with three minors
- Trade-off: none needed for the pass. The fixes cost one more yes from Sam Rivera, and can go with Q9
- Confidence: high. The changed lines are few and each has the owner's words. A reader who builds from STORY-029 alone and misses the number of entries would change it
- Check date: 2027-07-14, with Q9: whether the three fixes went in

GRADE: pass LIGHT: amber

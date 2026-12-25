---
id: RUN-2027-03-24-2-grade
type: run
title: Grade for STORY-026 and 5 more at station stories
status: draft
station: stories
owner: Sam Rivera
links: [STORY-026, STORY-027, STORY-028, STORY-029, STORY-030, STORY-031, PRD-002]
sources: [stories/STORY-026-connect-a-calendar-so-busy-times-close-departures.md, stories/STORY-027-reopen-a-departure-when-the-calendar-frees.md, stories/STORY-028-tell-the-people-a-closed-departure-affects.md, stories/STORY-029-find-the-closes-a-calendar-should-not-have-made.md, stories/STORY-030-keep-dates-closed-while-a-calendar-cannot-be-read.md, stories/STORY-031-remove-a-calendar-after-seeing-what-reopens.md, prds/PRD-002-calendar-sync-for-solo-guides.md, models/MOD-002-calendar-closes-for-solo-guides.md, designs/PRD-002/DES-001-calendar-sync-for-solo-guides.md, decisions/DEC-008-tentative-and-all-day-times-close.md, decisions/DEC-059-guide-marks-own-booking.md, decisions/DEC-063-traveller-who-pays-late-is-told.md, signals/2027-03-24-engineering-sizes-for-six-stories.md, factory/runs/RUN-2027-03-24-2/source-check.md, factory/runs/RUN-2027-03-24-2/sam-answers.md]
updated: 2027-03-25
graded: none
light: green
---

# Grade for STORY-026 and 5 more at station stories

## Inputs
- Output: STORY-026 to STORY-031, graded as one set, and one changed line in PRD-002, rule 23. The rest of PRD-002 was not graded again.
- Done when: "stories are vertical slices sized S or M, with Given/When/Then criteria, an examples table and a build brief, each linked to the PRD"
- Definition of done: skills/prd-to-stories/SKILL.md
- Sources read: those in the frontmatter, and the text of the 24 prototype screens.
- Destination: the test basis for each story, a workspace draft (`write-workspace-draft`, Green).
- Plan: 42 criteria against their rules, 61 example rows, 6 sizes, 7 source-check fails; passes run in sequence.

## Checks
| Check | Result | Note |
|---|---|---|
| Done when | pass | Six slices, all M, each with criteria, examples, a brief and a link to PRD-002 |
| Definition of done | pass | Both scripts exit 0. The longest story is 700 words. Findings 1 to 3 are minor |
| Numbers | pass | 6 sizes match the engineer's, and add up to 26 days. The sums in the examples recompute. 0 wrong, 0 untraced |
| Claims | pass | Stories make no labelled claims. All 42 criteria read against the rules they cite: 40 say what the rule says, 2 are in findings 1 and 2 |
| Labels | pass | Not used in stories |
| Contract | pass | The call for the cut is in the track record, with its confidence and check date |
| Frontmatter | pass | The workspace check passes |
| Links | pass | Every id, path and screen named exists |
| Voice | pass | |
| Destination | pass | No Amber or Red action is set to run |

**Who owns each rule.** Every one of the 30 is cited by the criteria of exactly one story, and no behaviour is in two.

| Story | Rules |
|---|---|
| STORY-026 | 1 to 6, 8 to 12 |
| STORY-027 | 15, 16, 21, 28 |
| STORY-028 | 13, 14, 22, 25, 30 |
| STORY-029 | 23, 24, 29 |
| STORY-030 | 17 to 19 |
| STORY-031 | 7, 20, 26, 27 |

**The source check.** All seven fails are fixed in the stories. Finding 1 is what is left of the sixth.

**The screens.** Each of the 24 is reached from one of the six stories, and the quoted words match the PRD.

**Each file alone.** All six stories pass. PRD-002's changed line passes: it matches Sam Rivera's approved words exactly and agrees with MOD-002 INV-6.

## Findings
1. Minor. Claims. PRD-002 rule 23, and STORY-029 AC6 which cites it. AC6 says closing the departure again after an undone mark "adds no second close". Rule 23 does not say so. Evidence: the rule counts "how often each guide's calendars close an open departure", which alone gives 2 for E11, not 1. The ruling is only in sam-answers.md ("One mistake, one count"), and the skill's source check says an answer "becomes a rule in the PRD, never a ruling kept in a story". Fix: add to rule 23, on Sam Rivera's yes, "Closing it again after a mark is undone is the same close."
2. Minor. Definition of done. STORY-028 AC2 and E7. AC2 says that when a departure closes on a traveller who has started to pay, "the guide sees a clash". E7 says "No clash at 09:00, one checkout under way". Evidence: MOD-002 INV-5 agrees with E7, and PRD-002 defines a clash as a booking or a held seat. Fix: in AC2, say a checkout becomes a clash once it is paid.
3. Minor. Definition of done. STORY-029 AC4 to AC6. Nothing says how to count a marked entry that changes and closes the departure again (E5). Evidence: AC6 and Sam Rivera's answer cover only an undone mark. Fix: ask Sam Rivera whether that is also the same close, then add it to rule 23 with finding 1, and one example row.

## Unverifiable
- The sizes are the engineer's estimates. They match their source, but nothing here can test them.

## Assumptions to state
- Sam Rivera gets the pilot counts from the engineer, out of the data. STORY-029 says only that there is no screen.
- Link storage and the 30-minute run are ready when STORY-026 needs them.

## Contract
- Baseline: 42 criteria and 61 example rows read; 6 sizes traced, 0 wrong, 0 untraced; 10 of 10 rubric rows pass; 3 minors across 6 stories and one PRD line.
- Trade-off: none needed. The three fixes are a sentence each, though STORY-028 and STORY-029 have only one and two words to spare.
- Confidence: high. Every rule, row and screen was read. A builder's first question on the counts would lower it.
- Check date: 2027-04-24, whether anything this grade passed turned out wrong in the build.

GRADE: pass LIGHT: green

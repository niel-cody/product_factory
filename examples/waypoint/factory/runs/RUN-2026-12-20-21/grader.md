---
id: RUN-2026-12-20-21-grade
type: run
title: Grade for STORY-001 and 18 more at station stories
status: draft
station: stories
owner: Sam Rivera
links: [STORY-001, STORY-002, STORY-003, STORY-004, STORY-005, STORY-006, STORY-007, STORY-008, STORY-009, STORY-010, STORY-011, STORY-012, STORY-013, STORY-014, STORY-015, STORY-016, STORY-017, STORY-018, STORY-019]
sources: [stories/STORY-001-connect-a-calendar-so-busy-times-close-departures.md, stories/STORY-002-judge-overlap-at-the-edges-of-a-departure.md, stories/STORY-003-keep-a-busy-departure-closed-until-the-calendar-frees-it.md, stories/STORY-004-tell-the-guide-when-a-busy-time-hits-a-booking.md, stories/STORY-005-show-the-guide-when-each-calendar-was-last-read.md, stories/STORY-006-keep-departures-closed-while-a-calendar-cannot-be-read.md, stories/STORY-007-remove-a-calendar-to-put-its-dates-back-on-sale.md, stories/STORY-008-ask-guides-to-write-phone-bookings-into-their-calendar.md, stories/STORY-009-show-the-office-its-undecided-departures-before-any-read.md, stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md, stories/STORY-011-tie-the-company-booking-feed-to-one-guide.md, stories/STORY-012-connect-a-guides-own-calendar-on-an-outfitter-account.md, stories/STORY-013-close-a-leaving-guides-departures-until-another-is-named.md, stories/STORY-014-let-a-named-guide-close-an-outfitter-departure-by-hand.md, stories/STORY-015-show-travellers-a-closed-seat-with-no-sync-claim.md, stories/STORY-016-tell-the-office-when-a-busy-time-hits-a-booking.md, stories/STORY-017-tell-the-office-when-a-company-feed-stops-being-read.md, stories/STORY-018-record-that-a-guide-has-left.md, stories/STORY-019-keep-the-pilot-counts-for-each-guide.md, record/track-record.md, prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, decisions/DEC-020-prd-001-story-rulings.md, decisions/DEC-017-office-names-the-guide.md, context/glossary.md, signals/2026-12-14-double-booking-cause-review.md, factory/runs/RUN-2026-12-20-10/source-check.md, factory/runs/RUN-2026-12-20-15/source-check.md, factory/runs/RUN-2026-12-20-16/source-check.md, factory/runs/RUN-2026-12-20-18/source-check.md, factory/line.yaml, factory/reversibility.yaml]
updated: 2026-12-20
graded: none
light: green
---

# Grade for STORY-001 and 18 more at station stories

## Inputs
- Output: stories/STORY-001 to stories/STORY-019 (19 files), and the set's row in record/track-record.md
- Done when: "stories are vertical slices sized S or M, with Given/When/Then criteria, an examples table and a build brief, each linked to the PRD"
- Definition of done: skills/prd-to-stories/SKILL.md (the Definition of done section, with story-contract.md, story-standard.md, build-brief.md and source-check.md)
- Sources read: PRD-001, PRD-001-grill, decisions/ and context/ (for quotes), DEC-020 in full, DEC-017, the glossary, the double-booking cause review, persona files PER-001, PER-002 and PER-004, and the source-check files of RUN-2026-12-20-10, -15, -16 and -18
- Destination: the stories stay drafts in the workspace; the next action is copying the grade into their `graded` and `light` fields, class write-workspace-draft (Green)
- Plan: every number in the 19 examples tables, 473 quote fragments, 65 ruling rows, 25 [E] claims, every hand-off; passes run in sequence; scripts count-words.mjs (all 19 ok), check-set.mjs (clean), check-workspace.mjs (pass)

## Checks
| Check | Result | Note |
|---|---|---|
| Done when | pass | 19 vertical slices, 12 S and 7 M; Given/When/Then criteria, an examples table and a ten-part build brief in each; each links PRD-001 |
| Definition of done | pass | 3 to 8 criteria and 150 to 400 words in each; at most one end-to-end test each; no story fails its source check, and the open "source check incomplete" marks on STORY-009 are carried; minors below |
| Numbers | pass | every date, weekday, time, span, count and share traced or recomputed (09:00 + 4 h, Paris UTC+1 and Auckland UTC+13 on 13 March 2027, two working days from Thursday 11 March, 12 May + 42 days, 251 of 702 = 36%, 656 of 921, 17 phone sales); 0 wrong, 0 untraced |
| Claims | pass | 25 [E], 20 [I], 5 [A]; every [E] path is in sources and holds the claim; 473 quote fragments found word for word; 65 DEC-020 ruling quotes word for word with owner, date and file; unsupported 0 |
| Labels | pass | evidence share not stated (stories carry no evidence field), recomputed 25 of 50 = 0.50; open-question labels as the contract lists |
| Contract | pass | 9 minors (findings 1 to 9), none in one story more than two; set threshold is 10 for 19 outputs |
| Frontmatter | pass | all 19: id, type story, status draft, station stories, owner Sam Rivera, updated 2026-12-20; titles verb first, at most 57 characters, matching the H1 |
| Links | pass | every Out of scope hand-off lands in the named story's Constraints; no circle; check-set clean |
| Voice | pass | British English, sentence case, no em dashes |
| Destination | pass | no personal data beyond the workspace; nothing Amber or Red lined up to run |

## Findings
1. Minor. Contract. STORY-005 AC2 and AC6, E3 and E5. "Busy (connected calendar)" is quoted in full in two criteria and again in two rows. Evidence: story-contract.md, Acceptance criteria: screen words are quoted in full "once per story: in a criterion, or in its row with the criterion naming the row". Fix: quote the words once (AC2), and have AC6, E3 and E5 cite "AC2's words".
2. Minor. Contract, check 16. STORY-007 E4 and E5 (tagged AC3) and E1. AC3's Given is "a removed feed" and its When "the guide calendar next refreshes"; E4 and E5 start from a feed still connected and their When is "The guide removes" it, a step before AC3's When. Evidence: check 16, "each Given fits all its rows and each row's When is its criterion's When". Fix: give E4 and E5 the removed feed as Given and "The guide calendar next refreshes" as When, or tag them to AC1 and AC2 and add the refresh row under AC3.
3. Minor. Contract, check 16. STORY-009 E1, E2 and E5. E2 is tagged AC3 but its When is "Thursday's reads", not "they open it"; E5 is tagged AC2 but its When is the office opening the list, not "a read would run"; E1 is tagged AC6 but its When is "The feed connects", not "the office later sees the list". Fix: split the rows so each row's When is its criterion's When.
4. Minor. Contract. STORY-010 AC3 and AC8, E10 and E19. "keep open" is quoted in full in two criteria and two rows, and the Constraints row names two homes, "Words: AC3, AC8". Evidence: story-contract.md, Acceptance criteria: "`Words: ACn`, and that criterion quotes them in full", once per story. Fix: quote it in one criterion, name that one in the Constraints row, and cite it elsewhere.
5. Minor. Contract. STORY-011 E6 and E8. Both rows repeat "This guide already has a company calendar." in full, which AC6 already quotes. Fix: "AC6's words" in both rows.
6. Minor. Contract. STORY-012 E3 and E4. Both rows repeat "Only the guide can connect or remove this calendar." in full, which AC3 already quotes. Fix: "AC3's words" in both rows.
7. Minor. Contract. STORY-016 E5 and E6. Both rows repeat "Busy (connected calendar)" in full, which AC5 already quotes. Fix: "AC5's words".
8. Minor. Contract, check 16. STORY-016 E6. Tagged AC4 and AC5, whose When is that a guide "looks", but its When is "The read". Fix: tag E6 to AC1 for the read, and add the looking under AC4 and AC5 as their own rows, or make E6's When the looking with the read in its Given.
9. Minor. Contract, check 7. STORY-019 Out of scope, "Reading the share at week six". Where it went reads "Sam Rivera, outside the build", which is none of the three targets. Evidence: story-contract.md part 5, "says where it went: a story id, a later PRD, or "not planned"". Fix: "not planned" (for the build), keeping the quote of who reads it.

## Unverifiable
- Word counts: count-words.mjs reports all 19 within 150 to 400; STORY-003 (399), STORY-006 (399), STORY-014 (400) and STORY-017 (400) sit at the limit and were not hand-counted.
- STORY-009 AC5, AC7 and E6 to E8: the RUN-2026-12-20-15 source check holds them "source check incomplete: DEC-020 not read"; the mark is carried, and I read those lines against DEC-020 only for the ruling quotes.

## Assumptions to state
- Rows that repeat screen words a criterion already quotes break the contract's "once per story"; earlier grades did not flag them.
- A row tagged to several criteria must fit each of them under check 16.
- Each story's breach of one check is one finding, whatever the number of rows.

## Contract
- Baseline: numbers 0 wrong, 0 untraced; 50 labelled claims (25 [E], 20 [I], 5 [A]), 0 unsupported; 473 quotes and 65 ruling rows word for word; 10 of 10 rubric rows pass; 9 minors across 19 outputs, at most 2 in one.
- Trade-off: none needed; the nine fixes are edits of single rows or cells, minutes each.
- Confidence: high. Every story, its sources and the scripts were read and run in full; a reading of check 16 that lets a multi-tag row fit only one criterion would drop findings 3 and 8, and a stricter count of one finding per row would raise the total past nine and fail the set.
- Check date: 2027-01-19, whether these stories held at the build station.

GRADE: pass LIGHT: green

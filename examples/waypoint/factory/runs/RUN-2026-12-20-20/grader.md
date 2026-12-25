---
id: RUN-2026-12-20-20-grade
type: run
title: Grade for STORY-001 and 18 more at station stories
status: draft
station: stories
owner: Sam Rivera
links: [STORY-001, STORY-002, STORY-003, STORY-004, STORY-005, STORY-006, STORY-007, STORY-008, STORY-009, STORY-010, STORY-011, STORY-012, STORY-013, STORY-014, STORY-015, STORY-016, STORY-017, STORY-018, STORY-019]
sources: [stories/STORY-001-connect-a-calendar-so-busy-times-close-departures.md, stories/STORY-002-judge-overlap-at-the-edges-of-a-departure.md, stories/STORY-003-keep-a-busy-departure-closed-until-the-calendar-frees-it.md, stories/STORY-004-tell-the-guide-when-a-busy-time-hits-a-booking.md, stories/STORY-005-show-the-guide-when-each-calendar-was-last-read.md, stories/STORY-006-keep-departures-closed-while-a-calendar-cannot-be-read.md, stories/STORY-007-remove-a-calendar-to-put-its-dates-back-on-sale.md, stories/STORY-008-ask-guides-to-write-phone-bookings-into-their-calendar.md, stories/STORY-009-show-the-office-its-undecided-departures-before-any-read.md, stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md, stories/STORY-011-tie-the-company-booking-feed-to-one-guide.md, stories/STORY-012-connect-a-guides-own-calendar-on-an-outfitter-account.md, stories/STORY-013-close-a-leaving-guides-departures-until-another-is-named.md, stories/STORY-014-let-a-named-guide-close-an-outfitter-departure-by-hand.md, stories/STORY-015-show-travellers-a-closed-seat-with-no-sync-claim.md, stories/STORY-016-tell-the-office-when-a-busy-time-hits-a-booking.md, stories/STORY-017-tell-the-office-when-a-company-feed-stops-being-read.md, stories/STORY-018-record-that-a-guide-has-left.md, stories/STORY-019-keep-the-pilot-counts-for-each-guide.md, record/track-record.md, prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, decisions/DEC-020-prd-001-story-rulings.md, context/glossary.md, factory/line.yaml, factory/reversibility.yaml, factory/runs/RUN-2026-12-20-10/source-check.md, factory/runs/RUN-2026-12-20-15/source-check.md, factory/runs/RUN-2026-12-20-16/source-check.md, factory/runs/RUN-2026-12-20-18/source-check.md]
updated: 2026-12-20
graded: none
light: green
---

# Grade for STORY-001 and 18 more at station stories

## Inputs
- Output: stories/STORY-001 to STORY-019 (19 files) and the set's row in record/track-record.md
- Done when: "stories are vertical slices sized S or M, with Given/When/Then criteria, an examples table and a build brief, each linked to the PRD"
- Definition of done: skills/prd-to-stories/SKILL.md (section Definition of done, with story-contract.md, story-standard.md, build-brief.md and source-check.md)
- Sources read: PRD-001, its grill record, DEC-020 (calls 1 to 36), the glossary, the source checks in RUN-2026-12-20-10, -15, -16 and -18, factory/line.yaml (stories done_when), factory/reversibility.yaml, .factory/config.yaml (owner only)
- Destination: the next station, test-basis, writes workspace drafts from these stories: write-workspace-draft, green
- Plan: 22 calculated example values plus the PRD figures the stories carry, every quote of three words or more, 135 DEC-020 call citations, every link and hand-off; passes run in sequence. Scripts: count-words.mjs ok on all 19 (276 to 400 words, 3 to 8 criteria), check-set.mjs clean, check-workspace.mjs pass

## Checks
| Check | Result | Note |
|---|---|---|
| Done when | pass | all 19 are vertical slices sized S (12) or M (7), with Given/When/Then criteria, an examples table and a build brief, each linking PRD-001 |
| Definition of done | fail | the set holds 10 minors, more than half its 19 outputs |
| Numbers | pass | 22 calculated values and every PRD figure traced (dates and weekdays in March and May 2027, 09:00 + 4 hours, Paris UTC+1 and Auckland UTC+13 conversions, two-working-day counts, 12 May 2027 + 42 days = 23 June 2027, 656 of 921, 251 of 702, 12 S and 7 M in the set row); 0 wrong, 0 untraced |
| Claims | pass | every quote of the PRD, grill, glossary and DEC-020 found word for word; every owner ruling cited to its DEC-020 call; STORY-009 AC5, AC7 and E6 to E8 match call 12; unsupported 0 |
| Labels | fail | stories carry no evidence field, so no share is stated; two stories cite an [E] path their sources omit (findings 1 and 2) |
| Contract | fail | open-question tags, screen words once per story, example criteria, hand-offs (findings 3 to 8) |
| Frontmatter | fail | STORY-008 and STORY-012 sources miss the signal their [E] cites; all else as the standard asks |
| Links | pass | every hand-off lands in a story whose Constraints quote it; every Rule has one home; set row sizes match |
| Voice | pass | |
| Destination | pass | write-workspace-draft is green; the grade's light is red because the set fails |

## Findings
1. Minor. Frontmatter. STORY-008, Constraints, Scope row. The quoted Scope line carries [E: signals/2026-12-14-double-booking-cause-review.md], but sources lists only the PRD, grill and glossary. Evidence: standards/artifact-frontmatter.md, "every path an [E] label cites is listed". Fix: add signals/2026-12-14-double-booking-cause-review.md to sources, or cut the label from the quote with "...".
2. Minor. Frontmatter. STORY-012, Constraints, Scope row. Same [E: signals/2026-12-14-double-booking-cause-review.md] inside the quote, same path missing from sources. Evidence: as finding 1. Fix: as finding 1.
3. Minor. Contract (check e). STORY-001 AC4 and E9. Both turn on "whether the feed marks it tentative" yet carry only open: OQ1, and the story lists no "held in STORY-006 OQ1". Evidence: PRD-001 Q3 asks "whether each kind of feed marks tentative times in a form the read can use"; the grill's tentative assumption is "Tested by the engineering estimate (Q3)"; STORY-002, STORY-003, STORY-010 and STORY-019 tag such rows open: STORY-006 OQ1. Fix: tag AC4 and E9 open: STORY-006 OQ1 and add the held-in line.
4. Minor. Contract (check e). STORY-014 AC7 ("a tentative one included") and E10 (a time marked tentative). Both carry only open: Q10; the story lists no "held in STORY-006 OQ1". Evidence: as finding 3. Fix: tag AC7 and E10 open: STORY-006 OQ1 and add the held-in line.
5. Minor. Contract. STORY-014 AC2 and AC7. Both criteria quote row 10's "Only your office can reopen this departure." in full. Evidence: story-contract.md, screen words are quoted in full "once per story: in a criterion, or in its row with the criterion naming the row". Fix: keep the words in AC2 and have AC7 point to them ("row 10's words, AC2").
6. Minor. Contract. STORY-016 E6. Its Then has guide A, the lead guide whose feed is not the source, seeing only "Busy (connected calendar)", which is AC5's last sentence ("So does a lead guide whose feed is not the source."), but its AC cell names AC1, AC4 only. Evidence: STORY-016 AC5. Fix: make E6's AC cell AC1, AC4, AC5, and add E6 to AC5's Must hold line and test.
7. Minor. Contract (check e). STORY-019 AC4. Its guide-leaving and untying cases are what E10 and E11 tag open: Q10, but AC4 carries only open: Q2, STORY-006 OQ1. Evidence: PRD-001 Q10 Blocks "rules 11 and 13; personal calendars on outfitter accounts in the pilot"; AC4 cites Rules 7, 11 and 12. Fix: add Q10 to AC4's tag.
8. Minor. Contract. STORY-019 Out of scope. The build brief's Hands off sends "Scope, Read busy and free times only, but its third sentence" to STORY-001, and the Constraints row says Home: STORY-001, but Out of scope has no line for that cell's first and second sentences. Evidence: story-contract.md, "every sentence of a cited rule is either kept or handed off somewhere"; build-brief.md part 10, Hands off is "the ids from Out of scope". Fix: add the line "What the read keeps | Scope, Read busy and free times only, first and second sentences | STORY-001; kept: the third sentence (AC1, AC7)".
9. Minor. Contract (build brief). STORY-002, First tests, the AC4 and multi-day rows. Leaves open reads "Clock changes: the builder adds a row if one bites" and "Overruns past the trip's length, which D1 accepts": neither is a test of its own, an Out of scope line or an OQ number. Evidence: build-brief.md, Leaves open "either has its own test, is named out of scope, or is an open question named by its OQ number". Fix: name each in Out of scope, or write "nothing:" with the reason.
10. Minor. Contract (build brief). STORY-015, First tests, the AC2 integration row. Leaves open reads "Words a later PRD adds", which is no test, Out of scope line or OQ. Evidence: as finding 9. Fix: add an Out of scope line handing later wording to "a later PRD", or write "nothing:" with the reason.

## Unverifiable
- RUN-2026-12-20-10 source-check.md: read for carried contract fails only, not in full; RUN-2026-12-20-15 and -16 state none is carried and every fail is fixed.
- Where it lives and Seams in every build brief: the workspace names no repository, so nothing can be checked against code.

## Assumptions to state
- Screen words repeated in an example's Then cell, as the outcome a tester checks, are read as the row the contract allows, not a second quote; only a second criterion quoting the same words is counted (finding 5).
- The set rule is read as written: more minors than half the outputs fails, so 10 minors on 19 outputs fails.

## Contract
- Baseline: 22 calculated values and every PRD figure traced, 0 wrong, 0 untraced; every quote and every DEC-020 call citation word for word; 0 blockers, 0 majors, 10 minors across 8 stories (most in one story: 2); 6 of 10 rubric rows pass.
- Trade-off: the cheapest fix is ten edits of a line or a cell each, about half an hour, with no fresh source check needed (tag, pointer and hand-off changes); fixing any one leaves 9, which the set rule passes, though all ten should go.
- Confidence: high. Every finding rests on a line read in the story and a rule read in the contract or standard; it would drop if the contract read example Then cells as second quotes, which would add minors, not remove them.
- Check date: 2026-12-21, the re-grade after the fixes.

GRADE: fail LIGHT: red

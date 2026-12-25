---
id: RUN-2026-12-20-18-grade
type: run
title: Grade for STORY-001 and 18 more at station stories
status: draft
station: stories
owner: Sam Rivera
links: [STORY-001, STORY-002, STORY-003, STORY-004, STORY-005, STORY-006, STORY-007, STORY-008, STORY-009, STORY-010, STORY-011, STORY-012, STORY-013, STORY-014, STORY-015, STORY-016, STORY-017, STORY-018, STORY-019, PRD-001]
sources: [stories/, record/track-record.md, prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, decisions/DEC-017-office-names-the-guide.md, decisions/DEC-020-prd-001-story-rulings.md, context/glossary.md, context/personas/, factory/runs/RUN-2026-12-20-10/source-check.md, factory/runs/RUN-2026-12-20-15/source-check.md, factory/runs/RUN-2026-12-20-16/source-check.md, factory/runs/RUN-2026-12-20-18/source-check.md, factory/line.yaml, factory/reversibility.yaml]
updated: 2026-12-20
graded: none
light: green
---

# Grade for STORY-001 and 18 more at station stories

## Inputs
- Output: `stories/STORY-001` to `stories/STORY-019` (19 files, nothing else in the folder), plus the set's rows in `record/track-record.md` (the prd-to-stories rows for RUN-2026-12-20-10 and RUN-2026-12-20-15).
- Done when: "stories are vertical slices sized S or M, with Given/When/Then criteria, an examples table and a build brief, each linked to the PRD"
- Definition of done: skills/prd-to-stories/SKILL.md, its Definition of done section, with references/story-contract.md, story-standard.md, build-brief.md and source-check.md
- Sources read: PRD-001 in full; its grill record in full; DEC-020 (all 36 calls) and DEC-017; context/glossary.md; the persona files the stories quote; the source-check files of RUN-2026-12-20-10, -15, -16 and -18
- Destination: the next station, test-base (story-to-tests), which writes workspace drafts: class write-workspace-draft, green
- Plan: about 160 figures (dates, weekdays, offsets, durations, counts) in 159 example rows; 112 criteria and 50 labelled claims; 19 Links sections; passes run in sequence

## Checks
| Check | Result | Note |
|---|---|---|
| Done when | pass | every story sized S or M (12 S, 7 M), Given/When/Then criteria, an examples table, a build brief, PRD-001 in links |
| Definition of done | fail | eight minors against the contract and the build brief (findings 1 to 6, 8); set checks otherwise met: every rule, scope line and row has one home, no circular or missing hand-off, each shared question held in one story, STORY-001 standalone |
| Numbers | pass | about 160 traced, 0 wrong, 0 untraced; every weekday, UTC offset (Paris +1, Auckland +13 in March 2027), duration, "+ 42 days" and working-day sum recomputed; 656/921 = 71% and 251/702 = 36% hold |
| Claims | pass | by level: L1 0, L2 0, L3 25, L4 0, L5 20, L6 5; unsupported 0. Every quote of three or more words of the PRD, the grill, a decision, the glossary or a persona found word for word; every owner ruling cited to the DEC-020 call that holds it |
| Labels | pass | the stories carry no evidence field; bodies hold 25 [E], 20 [I], 5 [A] (some inside quoted PRD cells), share 0.50; every [E] path exists and supports its line |
| Contract | fail | findings 1 to 6 and 8 |
| Frontmatter | pass | all 19: id matches file, type story, status draft, station stories, owner Sam Rivera, updated 2026-12-20, title equals the H1, verb-first, 7 to 10 words |
| Links | pass | every Links section names PRD-001 and the parts cited; some list parts not cited in the body (left as a note, not a finding) |
| Voice | fail | finding 7 |
| Destination | pass | test-base writes workspace drafts only |

## Findings
1. Minor. Contract, one fact one home. STORY-016 E1 against STORY-004 AC2 and E5. STORY-016 E1's Then, "both bookings stand, nothing refunded", holds Rule 4's first sentence for an outfitter departure chosen to close, and STORY-016's Out of scope keeps that sentence for E1 while handing it to STORY-004. STORY-004 AC2 and E5 already hold the same case: an outfitter departure the office chose to close, two bookings, busy 10:00 to 11:00, "Neither booking is cancelled, moved or refunded". Evidence: PRD-001 Rule 4, first sentence; the set check "no behaviour changed by two stories". Fix: drop the refund clause from STORY-016 E1 and its "kept: the first sentence (E1)", leaving STORY-004 the one home.
2. Minor. Contract, one fact one home. STORY-004 E3. "no checkout starts after 10:00" asserts D6's closing to new checkouts, whose home is STORY-015 AC3 ("Then no new checkout starts. (PRD-001: D6)"); STORY-004 AC3 covers only the checkout already under way. Fix: drop the clause, or name STORY-015 AC3.
3. Minor. Contract, Out of scope. STORY-001, the "Pilot counts" line. It hands two rules, Rule 1's opening clause and Rule 14, on one line, against "One target a line: one rule or part of a cell" (story-contract.md part 5). The Constraints row for Scope, Read busy and free times only quotes the line whole with "none" as the story's own, yet its third sentence (the two closure counts in rule 14) is used by no STORY-001 criterion and handed off by no line. Fix: split the line in two, and add a line handing that Scope sentence to STORY-019.
4. Minor. Contract, open question labels. STORY-005 AC1, AC3, AC5 and AC6 carry "open: Q10". Q10's Blocks cell names rows 2, 8 and 10 and rules 11 and 13 only, not Scope, Show the read's state or row 5, and the story does not mark the tie as its own reading. Evidence: PRD-001 Q10, Blocks cell. Fix: drop the tags, or label each as the story's own reading with its reason.
5. Minor. Contract, Out of scope. STORY-006, the "Outfitter departures" line, "kept: AC1, AC5". It lists criteria but not the part of Rule 3 kept, and AC1 does not cite Rule 3. Evidence: story-contract.md, "A kept part lists exactly the criteria and examples that use it". Fix: name the kept sentence and list only the criteria that use it.
6. Minor. Contract, open question tags. STORY-008 E2 and E4 rest on AC2's "once", which carries open: OQ2, but their Then cells carry open: OQ1 only (E3 carries both). Fix: add OQ2 to E2 and E4.
7. Minor. Voice. STORY-009 and STORY-010, the Constraints row for Rule 13: "Home: STORY-014 (~~AC7~~ AC1, its own Rule 13 cell; swept in RUN-2026-12-20-16)". A strikethrough and a run id are history, not the story. Fix: "Home: STORY-014 (AC1)".
8. Minor. Contract, build brief. STORY-006 and STORY-019, Test data: "the builder names one for the end-to-end test", but neither First tests table holds an end-to-end test. Fix: drop the clause, or add the one end-to-end test.

## Unverifiable
- none. The source checks were read as test results only; RUN-2026-12-20-17 and -18's reworks had no fresh check, which source-check.md step 6 allows for a rework against a grade, so this grade read those lines against their sources. STORY-009 AC5, AC7 and E6 to E8, marked "source check incomplete", were read against DEC-020 call 12 and hold. Every "story fails contract" item in the four source-check files is fixed or struck and cleared.

## Assumptions to state
- The set's rows are the two prd-to-stories rows for RUN-2026-12-20-10 and RUN-2026-12-20-15 (and the RUN-2026-12-20-15 row for STORY-009, STORY-011, STORY-013, STORY-014 and STORY-019); their figures check out: 12 S and 7 M, confidence 0.5 as DEC-020 states, 2027-02-26 + 30 days = 2027-03-28, and DEC-020 calls 15 to 25, 26 to 30 and 31 to 35 match 11, 5 and 5 rulings. No set row records DEC-020 call 36; not counted as a finding, since rework rows are not required.
- A hand-off of a whole rule to its lead story, which quotes it and names the other homes (Rule 6 to STORY-006, Rule 11 to STORY-013), lands under story-contract.md's "or names a third story that does".
- DEC-020 call 15 reuses STORY-003 OQ1, call 2's id, with no reuse note; that is DEC-020's matter, not the stories'.

## Contract
- Baseline: about 160 figures (160 traced, 0 wrong, 0 untraced); 50 labelled claims (25 at level 3, 20 inferences, 5 assumptions, 0 unsupported); every quote word for word; 0 blockers, 0 majors, 8 minors; 7 of 10 check rows pass.
- Trade-off: each fix is a line edit in one story, under an hour for all eight; findings 1 to 3 touch home lines, so the doer runs check-set.mjs after them.
- Confidence: high. Every story, source and test-result file read in full; the three scripts ran clean (count-words, check-set, check-workspace). Lower if a source outside the brief's list holds a line a story quotes.
- Check date: 2026-12-21, the re-grade after the doer's fixes.

GRADE: fail LIGHT: red

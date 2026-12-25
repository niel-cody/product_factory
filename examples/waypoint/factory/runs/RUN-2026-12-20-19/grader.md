---
id: RUN-2026-12-20-19-grade
type: run
title: Grade for STORY-001 and 18 more at station stories
status: draft
station: stories
owner: Sam Rivera
links: [STORY-001, STORY-002, STORY-003, STORY-004, STORY-005, STORY-006, STORY-007, STORY-008, STORY-009, STORY-010, STORY-011, STORY-012, STORY-013, STORY-014, STORY-015, STORY-016, STORY-017, STORY-018, STORY-019]
sources: [stories/, prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, decisions/DEC-020-prd-001-story-rulings.md, context/glossary.md, factory/runs/RUN-2026-12-20-10/source-check.md, factory/runs/RUN-2026-12-20-15/source-check.md, factory/runs/RUN-2026-12-20-16/source-check.md, factory/runs/RUN-2026-12-20-18/source-check.md, factory/line.yaml, .factory/config.yaml]
updated: 2026-12-20
graded: none
light: green
---

# Grade for STORY-001 and 18 more at station stories

## Inputs
- Output: `stories/STORY-001-*.md` to `stories/STORY-019-*.md` (19 files)
- Done when: "stories are vertical slices sized S or M, with Given/When/Then criteria, an examples table and a build brief, each linked to the PRD"
- Definition of done: skills/prd-to-stories/SKILL.md (Definition of done, with story-contract.md, story-standard.md, build-brief.md and source-check.md)
- Sources read: PRD-001 in full; PRD-001-grill (quotes searched); DEC-020 in full; context/glossary.md; the source-check files of RUN-2026-12-20-10, -15, -16 and -18; factory/line.yaml (stories done_when); .factory/config.yaml (owner)
- Destination: the test-basis station (story-to-tests); on a fail the stories go back to the doer
- Plan: 22 calculations and every date, weekday, time and offset in 159 example rows; 377 quotes, 43 ruling rows, 115 rule, row and scope rows; every Links, hand-off and held-in line; passes run in sequence, with checking scripts for quotes, rule rows and rulings

## Checks
| Check | Result | Note |
|---|---|---|
| Done when | pass | all 19 are vertical slices, 12 sized S and 7 M, with Given/When/Then criteria, an examples table and a build brief, each linked to PRD-001 |
| Definition of done | fail | the set rule: 11 minors across 19 outputs, above half the number of outputs |
| Numbers | pass | 22 calculated traced and recomputed, 0 wrong, 0 untraced; every weekday, time-zone offset and working-day count right |
| Claims | pass | by level: every [E] in Problem traced to PRD-001; every quote of PRD-001, the grill, the glossary and DEC-020 found word for word (377); 43 ruling rows each match the DEC-020 call cited; unsupported 0 |
| Labels | pass | [E], [I] and [A] on every Problem claim; stories carry no evidence share |
| Contract | fail | findings 1 to 11: questions naming back, Given not fitting a row, kept cells, a missing held-in line, screen words in full twice |
| Frontmatter | pass | count-words.mjs ok for all 19 (275 to 400 words, 3 to 8 criteria); check-set.mjs clean; check-workspace.mjs pass |
| Links | pass | every Links section, blocked-by line and hand-off lands in the story named; every held-in line points to a question its holder carries |
| Voice | pass | |
| Destination | pass | build briefs carry all ten parts, at most one end-to-end test each |

## Findings
1. Minor. Contract. STORY-001, Open questions, OQ2. "STORY-011 AC2 waits on them too." names another story's criterion back; open questions name nothing back. Evidence: story-contract.md, "The open questions name nothing back". Fix: delete the sentence; STORY-011 AC2's own tag carries the link.
2. Minor. Contract. STORY-005, Open questions, the held-in row. "(AC1, AC3, AC5, AC6)" names this story's criteria back. Evidence: story-contract.md, as in finding 1. Fix: drop the list; the tags on those criteria carry it.
3. Minor. Contract. STORY-006, Open questions, OQ1. "(and, for STORY-002, the feed formats …)" still names a story back, as RUN-2026-12-20-17 found with its criteria. Evidence: story-contract.md, as in finding 1. Fix: ask for the feed formats without naming STORY-002.
4. Minor. Contract. STORY-007, AC5 and E4. AC5's Given is "another feed whose busy time overlaps the departure" and its Then "the departure stays closed"; E4, tagged AC5, has a roster time 13:00 to 14:00 that only meets a departure ending at 13:00, and the departure opens. Evidence: story-contract.md check 16, "each Given fits all its rows". Fix: tag E4 to the criterion it shows (the removal that reopens), or make it an overlapping time.
5. Minor. Contract. STORY-010, Constraints, Scope, Choose per departure for an outfitter. The row quotes "keep open" in full while AC3 and AC8 (and E10, E19) show it; STORY-009 and STORY-014 cut the same words to "..." with a Words note. Evidence: story-contract.md, screen words "quoted in full … once per story", the rule row cut to "..." with `Words: ACn`. Fix: cut it to "..." and add "Words: AC3, AC8".
6. Minor. Contract. STORY-011, Out of scope. Rule 10 and Rule 12 both read "kept: AC1"; Rule 7 reads "kept: row 6's refusal (AC4)" and Show the read's state "kept: row 6's view (AC1)". None names the part of the handed-off rule kept. Evidence: story-contract.md part 5, "names the part kept". Fix: name the part of each rule kept, or "kept: none" or "kept: by id" where the rule is handed off whole.
7. Minor. Contract. STORY-013, Out of scope. Rule 12 "kept: Rule 11's untying (AC1)", Rule 7 "kept: "as rule 7 does" (AC1)", Rule 10 "kept: Rule 11's cover (AC3, OQ1)" name parts of Rule 11, not of the rule handed off, the defect RUN-2026-12-20-18 found in STORY-006. Evidence: story-contract.md part 5. Fix: "kept: by id (AC1)" and the like.
8. Minor. Contract. STORY-014, Out of scope. Rule 11 "kept: AC5" and the two Rule 5 word lines "kept: AC7" name criteria, not the part kept. Evidence: story-contract.md part 5. Fix: "kept: by id (AC5)"; "kept: the guide's words, shown in AC7" and the office's the same.
9. Minor. Contract. STORY-017, AC1, E1 and E5. They carry `open: Q2`, but the story neither holds Q2 nor lists "held in STORY-001 OQ1", as STORY-007, -011, -012, -013, -018 and -019 do. Evidence: story-contract.md, "Each question two stories share lives in one, and the other lists it as held in". Fix: add the held-in row.
10. Minor. Contract. STORY-017, E2. Tagged AC1, its Given is E1's feed after E1, untied; AC1's Given is "a company feed tied to a guide". Evidence: story-contract.md check 16. Fix: give the retie its own criterion, or widen AC1's Given to cover the untied feed being tied again.
11. Minor. Contract. STORY-019, Out of scope. "Untying a company feed | Rule 12 | STORY-017; kept: none", while AC4 cites Rule 12 and E11 rests on it; the Rule 7 and Rule 11 lines beside it read "kept: by id". RUN-2026-12-20-17 found the same in this story. Evidence: story-contract.md part 5. Fix: "kept: by id (AC4, E11)".

Cleared from RUN-2026-12-20-18: STORY-016 E1 now points the bookings to STORY-004 AC2 and E5; STORY-004 E3 points to STORY-015 AC3; STORY-001's pilot rows split into one line a rule; STORY-005's Q10 tags rest on Q10's Blocks cell; STORY-006's Rule 3 kept cell names sentences and AC5 cites Rule 3; STORY-008 E2 and E4 carry OQ2; STORY-009 and STORY-010 Rule 13 cells clean; STORY-006 and STORY-019 test data name no end-to-end test.

## Unverifiable
- STORY-009 AC5, AC7, E6 to E8: marked "source check incomplete: DEC-020 not read". I checked them against DEC-020 call 12 and found them consistent; the mark is the doer's to clear with a check.
- Any source check recorded in a run file other than the four source-check files allowed: not read.

## Assumptions to state
- A Constraints row may cut screen words to "..." when the story shows none of them, as twelve rows across the set do; not counted as a finding.
- A story changed only to apply a ruling or a sweep needs no fresh source check (source-check.md); STORY-001's change for PRD-001 amendment N is listed in RUN-2026-12-20-18's source check and its quote now matches the PRD.

## Contract
- Baseline: 22 calculations (22 traced, 0 wrong, 0 untraced); 377 quotes and 43 ruling rows word for word; 115 rule, row and scope rows quoted whole or cut in order, 0 differing; 8 of 10 rubric rows pass; 0 blockers, 0 majors, 11 minors, none above one in any output.
- Trade-off: eleven one-line edits in nine stories, minutes each; they change no criterion's meaning, so per source-check.md the set goes straight back to the grader.
- Confidence: high. Every finding cites a contract line read in full; findings 5 and 7 are the closest calls; were both overruled, the set would hold 9 minors, under the line, and pass.
- Check date: 2026-12-21, the re-grade after the doer's fixes.

GRADE: fail LIGHT: red

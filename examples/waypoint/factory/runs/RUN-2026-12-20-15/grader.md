---
id: RUN-2026-12-20-15-grade
type: run
title: Grade for STORY-001 and 18 more at station stories
status: draft
station: stories
owner: Sam Rivera
links: [STORY-001, STORY-002, STORY-003, STORY-004, STORY-005, STORY-006, STORY-007, STORY-008, STORY-009, STORY-010, STORY-011, STORY-012, STORY-013, STORY-014, STORY-015, STORY-016, STORY-017, STORY-018, STORY-019, PRD-001]
sources: [stories/, record/track-record.md, prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, decisions/DEC-020-prd-001-story-rulings.md, decisions/DEC-017-office-names-the-guide.md, context/glossary.md, factory/runs/RUN-2026-12-20-10/source-check.md, factory/runs/RUN-2026-12-20-15/source-check.md, factory/line.yaml, factory/reversibility.yaml, .factory/config.yaml]
updated: 2026-12-20
graded: none
light: red
---

# Grade for STORY-001 and 18 more at station stories

## Inputs
- Output: `stories/STORY-001` to `stories/STORY-019` (19 files), and the set's rows in `record/track-record.md` (the RUN-2026-12-20-10 row and the two RUN-2026-12-20-15 rows)
- Done when: "stories are vertical slices sized S or M, with Given/When/Then criteria, an examples table and a build brief, each linked to the PRD"
- Definition of done: skills/prd-to-stories/SKILL.md, with story-contract.md, story-standard.md, build-brief.md and source-check.md
- Sources read: PRD-001 (approved), the PRD-001 grill record, everything under `decisions/` and `context/` that the stories cite (DEC-020 and DEC-017 in full, the glossary), the two source-check test-result files (summaries, plans, the round lists for the stories changed after a check, and RUN-2026-12-20-15's rulings and sweep)
- Commands: `count-words.mjs stories/` exit 0, every story within 150 to 400 words (STORY-014 at 400, four more at 397 to 399); `check-workspace.mjs` pass, exit 0
- Destination: the next action is test-basis (`story-to-tests`), which writes a workspace draft; class write-workspace-draft, green; no promotion
- Plan: every number, quote, ruling, home and hand-off in the 19 stories; passes run in sequence

## Checks
| Check | Result | Note |
|---|---|---|
| Done when | pass | All 19 are vertical slices marked S or M, with criteria, an examples table and a build brief, and linked to PRD-001; the sizing and missing-When defects are under Contract |
| Definition of done | fail | STORY-010 and STORY-014 hold more than eight criteria; STORY-003 and STORY-010 lack a fresh source check after their last change |
| Numbers | pass | Every figure traced or recomputed, 0 wrong, 0 untraced: dates and weekdays in March and May 2027, the Paris and Auckland offsets and every zone sum, 09:00 + 4h, 12 May + 42 days, two working days, 656 of 921, 251 of 702, 17 phone sales, and every example row's overlap outcome |
| Claims | pass | L1: every quoted Rule, row and Scope line whole against PRD-001, the grill quotes against the grill, all 42 Ruling rows against their DEC-020 calls; L2 to L6: none needed; unsupported 0 |
| Labels | pass | Problem lines hold 20 [E], 18 [I], 0 [A]; each [E] is a PRD-001 quote found word for word; the story type has no evidence field, so no share to recompute |
| Contract | fail | Criteria count in two stories, size in two stories, and the minors below |
| Frontmatter | pass | All 19 carry type, status draft, station stories, owner Sam Rivera, graded none, light green, updated 2026-12-20; titles match the H1s |
| Links | fail | Minor only: rules used in criteria and Constraints missing from Links in five stories, one Constraints pointer to the wrong Terms line |
| Voice | pass | No em dashes or banned words; sentence case headings |
| Destination | pass | Next action write-workspace-draft, green, from `factory/reversibility.yaml` |

## Findings
1. Major. Definition of done and Contract. STORY-010 Acceptance criteria (AC1 to AC9) and STORY-014 Acceptance criteria (AC1 to AC10). Nine and ten criteria. Evidence: the definition of done and story-contract.md set three to eight, and story-standard says needing a ninth is the cue to slice. Fix: slice each story, or merge criteria, so each holds at most eight.
2. Major. Contract. STORY-014 and STORY-019 size lines. Both are sized S, but their own five-day test reads "about three" days. Evidence: story-standard's size table gives S up to 2 working days and M 3 to 5. Fix: size both M (the set becomes 12 S and 7 M) and correct the "14 S and 5 M" count in the RUN-2026-12-20-10 track-record row, or slice them.
3. Major. Definition of done. STORY-003 AC7, E9 and E10, and STORY-010 AC9, E16 and E17. These were added for Rule 5's tentative sentence after the stories' last (round two) source check. The change was not a ruling and not a home-pointer sweep. RUN-2026-12-20-15 re-checked only STORY-009, 011, 013, 014 and 019, and these lines are not marked `source check incomplete`. Evidence: source-check.md step 6, "A story that is re-cut, or changed for any other reason, gets a fresh check". The definition of done requires a fresh reader's check. I read the lines against Rule 5 and their content agrees. Fix: a fresh source check of STORY-003 and STORY-010.
4. Minor. Contract. Five criteria have no When: STORY-003 AC7, STORY-009 AC6, STORY-014 AC9 and AC10, and STORY-017 AC4. STORY-011 AC6 joins two When/Then pairs in one criterion. Fix: add the event, and split AC6.
5. Minor. Contract. STORY-007's story line carries "(open: Q2)". Evidence: story-contract keeps open-question tags in criteria and Open questions. Fix: move the tag to the criterion it governs.
6. Minor. Contract. STORY-019's role is "the product owner". No PRD line names that role, and the tentative row it cites names Sam Rivera. Fix: use the role as PRD-001 names it.
7. Minor. Links. Links leave out rules that the story uses:
   - STORY-006 omits Rule 5 (AC2).
   - STORY-009 omits Rule 2 (AC5).
   - STORY-007, STORY-013 and STORY-017 omit Rule 14, and STORY-013 omits row 8. These are cited only in Out of scope.

   Fix: list them.
8. Minor. Contract. STORY-006 AC2 shows Rule 5's guide words but no line in the story quotes them whole. Evidence: story-contract check (a). Fix: quote Rule 5 in Constraints with its home.
9. Minor. Contract. STORY-014's AC8 unit test re-tests Rule 5's words. Those words have their test home in STORY-003 and STORY-010. Fix: name those tests rather than repeat them.
10. Minor. Contract. STORY-006's AC5 test leaves "The office's words, which the PRD does not give" open. That is neither an open question nor out of scope. Fix: raise an OQ or send it out of scope.
11. Minor. Contract. STORY-009 Out of scope has a "Bookings on a closed departure" row that names three rules and two target stories. Evidence: story-contract asks for one target a line. Fix: split the row.
12. Minor. Links. STORY-014 Constraints, the row 9 line, says "cited for "named on" (Terms)". The Terms line cites row 10, not row 9. Fix: point the Terms line at row 9, or drop row 9's citation.
13. Minor. Contract. STORY-003 E10 repeats 10:00 to 11:00 with no illustrative mark, where E9 marks it. Fix: mark it illustrative.
14. Minor. Contract. The Problem lines of STORY-012 and STORY-014 say what goes wrong but not what it costs the user. Fix: add the cost, cited.
15. Minor. Contract (track record). The prd-to-stories rows for RUN-2026-12-20-10 and RUN-2026-12-20-15 (two rows) call at confidence 0.6. Those calls depend on DEC-020, which stands at 0.5. Evidence: output-contract, confidence across a bet. Fix: set 0.5, or state why the calls stand above it.
16. Minor. Contract (track record). The RUN-2026-12-20-10 row's note names STORY-008 OQ2 and STORY-018 OQ1 as ruled. Those ids now hold different, unruled questions, and DEC-020 calls 5 and 11 do not note the reuse, as calls 7 to 9, 18 to 20, 23 and 30 do. Fix: note the renumbering in the row or in DEC-020.

## Unverifiable
- The two source-check files: read in the parts that bear on this grade (summaries, plans, the round lists for STORY-003 and STORY-010, RUN-2026-12-20-15's rulings and sweep), not line by line. Every "story fails contract" item I read there is fixed in the stories, and none is carried. An item in an unread part could be missed.
- STORY-009 AC5, AC7 and E6 to E8 are marked `source check incomplete`. I read them against DEC-020 call 12, which sets only their home, and found them consistent, but they still need their checker's re-read.

## Assumptions to state
- The stories rest on DEC-020, which is a draft with confidence 0.5 and is not graded. A later change to any of its 35 calls reopens the criteria that cite it.
- Logins on outfitter accounts (Q10, DEC-017, check date 2027-02-26) and feed formats (Q3) are still open. Every criterion tagged with them is provisional.

## Contract
- Baseline: 19 stories. Every number traced (0 wrong, 0 untraced). Every quote and all 42 Ruling rows word for word at L1, 0 unsupported. Problem lines hold 20 [E], 18 [I] and 0 [A]. Every Rule 1 to 14, row 1 to 10 and Scope line has exactly one home, and every hand-off lands. 7 of 10 rubric rows pass. 3 majors, 13 minors.
- Trade-off: the cheapest fix is a fresh source check of STORY-003 and STORY-010, re-sizing STORY-014 and STORY-019 as M, and slicing or merging criteria in STORY-010 and STORY-014. Slicing may add two stories and one more check round.
- Confidence: high. I read every story and the PRD, the grill and DEC-020 in full. A line-by-line read of the two source-check files could add an unfixed item.
- Check date: 2026-12-21, the re-grade after the doer's fixes.

GRADE: fail LIGHT: red

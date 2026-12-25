---
id: RUN-2026-12-20-16-grade
type: run
title: Grade for STORY-001 and 18 more at station stories
status: draft
station: stories
owner: Sam Rivera
links: [STORY-001, STORY-002, STORY-003, STORY-004, STORY-005, STORY-006, STORY-007, STORY-008, STORY-009, STORY-010, STORY-011, STORY-012, STORY-013, STORY-014, STORY-015, STORY-016, STORY-017, STORY-018, STORY-019, PRD-001]
sources: [stories/, prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, decisions/DEC-020-prd-001-story-rulings.md, context/glossary.md, factory/runs/RUN-2026-12-20-10/source-check.md, factory/runs/RUN-2026-12-20-15/source-check.md, factory/runs/RUN-2026-12-20-16/source-check.md, factory/line.yaml, factory/reversibility.yaml, .factory/config.yaml, record/track-record.md]
updated: 2026-12-20
graded: none
light: green
---

# Grade for STORY-001 and 18 more at station stories

## Inputs
- Output: stories/STORY-001 to stories/STORY-019 (the full set cut from PRD-001, reworked after the failed grade in RUN-2026-12-20-15)
- Done when: "stories are vertical slices sized S or M, with Given/When/Then criteria, an examples table and a build brief, each linked to the PRD"
- Definition of done: skills/prd-to-stories/SKILL.md (Definition of done section), with references/story-contract.md, story-standard.md, build-brief.md and source-check.md
- Sources read: PRD-001 (approved), PRD-001-grill.md, DEC-020 (36 calls), context/glossary.md, the source-check files of RUN-2026-12-20-10, -15 and -16 as test results, the stories station in factory/line.yaml, record/track-record.md (set sizes and the last row)
- Destination: the stories go to the next station as workspace drafts: class write-workspace-draft, green; the grade fails, so the light is red
- Plan: 159 example rows, 112 criteria, 221 quoted passages, 43 ruling rows, 22 calculated cells; passes run in sequence; scripts count-words.mjs (exit 0, all 19 within 150 to 400 words, 3 to 8 criteria each) and check-workspace.mjs (pass)

## Checks
| Check | Result | Note |
|---|---|---|
| Done when | pass | all 19 are vertical slices sized S or M (12 S, 7 M, as the track record states), each with Given/When/Then criteria, an examples table and a build brief, each linked to PRD-001 |
| Definition of done | fail | one shared question in two stories (finding 3); one rule sentence with two homes (finding 5) |
| Numbers | pass | 22 calculated cells and every date, time, zone offset and count traced and recomputed (13 March 2027 a Saturday, Paris UTC+1, Auckland UTC+13, 12 May + 42 days = 23 June, 251/702 = 36%, 17 + 9 + 8 = 34); 0 wrong, 0 untraced |
| Claims | fail | levels do not apply to stories; 221 quoted passages and 43 ruling rows checked word for word against PRD-001, the grill, DEC-020 and the glossary; unsupported 1 (finding 1) |
| Labels | pass | evidence share stated none (stories carry no evidence field), recomputed n/a; every row marked sourced, calculated, copied or illustrative; STORY-009 AC5, AC7 and E6 to E8 keep `source check incomplete`, and DEC-020 call 12 agrees with them |
| Contract | fail | findings 2, 3, 4 and 5; source checks meet source-check.md: the RUN-15 majors on STORY-003 AC7, E9, E10 and STORY-010 AC9, E16, E17 were followed by a fresh check in RUN-16 for PRD change F, with no story fails contract |
| Frontmatter | fail | finding 6 |
| Links | pass | every hand-off lands both ways; every scope line and rule has a home; STORY-001 stands alone |
| Voice | pass | no em dashes, banned words or title-case headings |
| Destination | pass | stories station, workspace drafts |

## Findings
1. Minor. Claims. STORY-003, Out of scope, line "Reads that fail". It quotes "next read that works" as if a source said it. Evidence: no source holds those words; Rule 6 says "until a read works again", and the phrase is AC1's own unquoted wording. Fix: write "kept: AC1's reopening at the next working read", with no quote marks, or quote Rule 6's words.
2. Minor. Contract. STORY-014, Constraints, Rule 5 row. The row quotes Rule 5's screen words in full though AC7 quotes them too, so the words stand twice in the story, and it names "Homes: STORY-003, STORY-010" where STORY-003, STORY-006, STORY-010 and STORY-019 all name STORY-003 as Rule 5's one home. Evidence: story-contract.md, Acceptance criteria: the Constraints row quotes the rule "with them cut to `"..."` and the note `Words: ACn`". Fix: cut both sets of words to "..." and write "Words: AC7; Home: STORY-003".
3. Minor. Contract. STORY-002 OQ1 and STORY-006 OQ1. PRD-001 Q3 lives in two stories: STORY-002 asks it for the feed formats, STORY-006 for how long before a broken feed is reported; and STORY-002 OQ1 does not quote Q3 whole. Evidence: story-contract.md, part 7: "A PRD question is quoted whole" and "A question two stories share lives in one; the other lists it ... as `held in`". Fix: keep Q3 in STORY-006 OQ1 and make STORY-002's line "held in STORY-006 OQ1", or quote Q3 whole in STORY-002 and hold it from STORY-006; retag the criteria that point at the moved question.
4. Minor. Contract. STORY-011 AC4 and AC5, STORY-014 AC2 and AC3, STORY-018 AC3. Each writes "they see "..." and "it stays closed"" (or "the feed stays as it was", "the tie stays as it was", "it stays as it was", "nothing changes"), so the outcome reads as words on screen and a tester may look for it. Evidence: the RUN-2026-12-20-16 source check fixed the same fault in STORY-010 AC4, which now reads "and the choice stays as it was". Fix: drop the quote marks around the outcome in each, as in STORY-010 AC4, citing the row for it.
5. Minor. Contract. STORY-016, Out of scope, line "The choice itself". It keeps Rule 3's first sentence (AC1, E6) while STORY-010 keeps it too, and STORY-004 and STORY-009 hand it to STORY-010; STORY-016's own Constraints row says "Home: STORY-010". Evidence: story-contract.md: one rule or part of a rule, one home; STORY-009's line was mended the same way after the RUN-2026-12-20-15 grade ("kept: none, AC5 cites the first"). Fix: hand the first sentence to STORY-010 and write "kept: none, AC1 cites the first".
6. Minor. Frontmatter. STORY-019. Its Terms and Constraints quote context/glossary.md, but its `sources` list leaves the glossary out; the other 18 stories list it. Evidence: artifact-frontmatter.md, sources: every file the artifact quotes. Fix: add context/glossary.md to STORY-019's sources.

Six minors: five or more fail the grade.

## Unverifiable
- Ruling quotes tagged [E: Sam Rivera, 2026-12-20] inside PRD-001 lines: checked against DEC-020 where it holds the call; the owner's words outside DEC-020 cannot be checked.
- Citations to run files other than the three source-check files (for example notes naming RUN-2026-12-20-8 or RUN-2026-12-20-15 as where a change was made): a run file is not a source, so these were not opened.

## Assumptions to state
- A PRD question split by part across two stories counts as one shared question, as story-contract.md part 7 reads it.
- The quoted outcomes in finding 4 are PRD words, so they are rated as a weak phrase that may mislead a tester, not an unsupported claim.

## Contract
- Baseline: 19 stories, 12 S and 7 M; 112 criteria; 159 example rows; 221 quoted passages and 43 ruling rows checked; 22 calculated cells traced; 0 blockers, 0 majors, 6 minors; the three majors of RUN-2026-12-20-15 cleared
- Trade-off: the cheapest fix is a rework pass over seven stories (STORY-002 or STORY-006, STORY-003, STORY-011, STORY-014, STORY-016, STORY-018, STORY-019), about half an hour, all wording and markers with no PRD line changed; fixing two of the six would bring the set under the five-minor limit
- Confidence: high; it would change if Sam Rivera ruled that a PRD question may be split by part across stories (finding 3 would drop, leaving five)
- Check date: 2026-12-21, the reworked stories and the regrade

GRADE: fail LIGHT: red

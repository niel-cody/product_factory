---
id: RUN-2026-12-20-17-grade
type: run
title: Grade for STORY-001 and 18 more at station stories
status: draft
station: stories
owner: Sam Rivera
links: [STORY-001, PRD-001]
sources: [stories/, record/track-record.md, prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, decisions/DEC-020-prd-001-story-rulings.md, context/glossary.md, context/personas/, factory/runs/RUN-2026-12-20-10/source-check.md, factory/runs/RUN-2026-12-20-15/source-check.md, factory/runs/RUN-2026-12-20-16/source-check.md, factory/line.yaml, factory/reversibility.yaml]
updated: 2026-12-20
graded: none
light: green
---

# Grade for STORY-001 and 18 more at station stories

## Inputs
- Output: `stories/STORY-001` to `STORY-019` (19 files) and the set rows in `record/track-record.md`
- Done when: "stories are vertical slices sized S or M, with Given/When/Then criteria, an examples table and a build brief, each linked to the PRD"
- Definition of done: skills/prd-to-stories/SKILL.md, with story-contract.md, story-standard.md, build-brief.md and source-check.md
- Sources read: PRD-001 (approved) in full, PRD-001-grill.md, DEC-020 (36 calls), context/glossary.md, the personas the stories cite, the three source-check files RUN-2026-12-20-10, -15 and -16, line.yaml, reversibility.yaml, the owner field of .factory/config.yaml
- Destination: the stories go to test basis (story-to-tests), a workspace draft: Green on a pass
- Plan: over 100 figures, 22 labelled claims, 381 quoted fragments, 43 ruling rows, every Out of scope hand-off and every Constraints home; passes run in sequence, quotes and hand-offs checked by script and by reading every story in full

## Checks
| Check | Result | Note |
|---|---|---|
| Done when | pass | 12 S and 7 M, as the set row says; every story has Given/When/Then criteria, an examples table, a build brief and PRD-001 in links |
| Definition of done | fail | findings 1 to 9; 3 to 8 criteria each, 150 to 400 own words each (count-words.mjs exit 0), every title verb-first in 7 to 10 words |
| Numbers | pass | over 100 traced (times, dates, weekdays, counts, every worked example and the 12 May + 42 days = 23 June 2027 sum), 0 wrong, 0 untraced |
| Claims | pass | by level: L1 0, L2 22 (approved PRD-001), L3 0, L4 0, L5 0, L6 0; unsupported 0; 381 quoted fragments found word for word in a source the story lists; 43 ruling rows word for word against DEC-020 |
| Labels | pass | no evidence share stated in story frontmatter; 22 [E] and 20 [I] in the stories' own text, each [I] with its reasoning |
| Contract | fail | findings 1 to 8 |
| Frontmatter | pass | check-workspace.mjs: pass; owner Sam Rivera; sources hold every file cited, the glossary now in STORY-019 |
| Links | pass | every link and cited path resolves |
| Voice | pass | no em dash, no banned word, sentence-case headings |
| Destination | pass | test basis is a workspace draft, Green |

## Findings
1. Minor. Contract. STORY-016 Constraints, Who may change it, row 5; STORY-018 Constraints, row 8. Screen words are quoted in full inside the rule rows of stories whose criteria show them: row 5's "Busy (connected calendar)" in STORY-016 (shown in AC5, and no `Words: AC5` note), and row 8's "Only the guide or your office can record this." in STORY-018 beside `Words: AC3`. Evidence: story-contract.md: "Where the words sit inside a rule, its Constraints row quotes the rule with them cut to `"..."` and the note `Words: ACn`". Fix: cut both to `"..."`; add `Words: AC5` in STORY-016.
2. Minor. Contract. STORY-016 and STORY-019, Out of scope against their criteria. STORY-016 hands Rule 3 to STORY-010 with "kept: none, AC1 and E6 cite the first", yet AC1 quotes Rule 3's first sentence word for word and tests it, E2 cites "Rule 3, second sentence", and E1's "nothing refunded" rests on Rule 4's first sentence, which goes to STORY-004 unkept. STORY-019 says "kept: none, E5 cites its first sentence" for Rule 6 while its own Constraints row reads "first sentence (E5)". Evidence: story-contract.md: "A criterion that leans on a sentence the story hands off makes that sentence kept". Fix: name each kept part (or, in STORY-016 AC1, point to STORY-010 AC1 for whose busy times apply rather than quoting and testing it).
3. Minor. Contract. STORY-006 OQ1, last clause. It names criteria back: "if a feed source lacks either, STORY-002 AC2, AC4 and AC5 cannot hold for it", and omits STORY-003, 010, 017 and 019, which also hold it. Evidence: story-contract.md: "The open questions name nothing back, so there is no Touches column". Fix: drop the clause; STORY-002's own `open:` tags carry it.
4. Minor. Contract. STORY-012 AC5, AC6 and Open questions. Both criteria meet STORY-008 OQ2 (a guide connects "from their guide calendar", so both of the ask's triggers fire; what "once" means), but STORY-012 holds only STORY-008 OQ1. Evidence: PRD-001 Scope, Connect a feed and Phone bookings go in the guide's own calendar; STORY-008 OQ2. Fix: add `held in STORY-008 OQ2` and tag AC5, AC6 and their rows `open: STORY-008 OQ2`.
5. Minor. Contract. STORY-006 AC1: "other than a company feed the office unties (STORY-017)". The owner ruled out an office untie. Evidence: DEC-020 call 27: "No separate untie action. Keep the PRD as it is: untied only through rule 11, retie to move, remove to stop."; STORY-017 unties only when the guide leaves. Fix: "other than a company feed untied when its guide leaves (STORY-017)".
6. Minor. Contract. STORY-010 Must hold, AC8; STORY-009 Must hold, AC4. STORY-010 says "open: Q10, through Rule 3 and D4, which Q10's Blocks cell names", but the cell names rows 2, 8 and 10, rules 11 and 13 and D4, not Rule 3. STORY-009's AC4 line adds Rule 11, which AC4 does not cite. Evidence: PRD-001 Q10 row; build-brief.md, Must hold lines point to the criterion's citations. Fix: correct the STORY-010 clause to D4 only; drop Rule 11 from STORY-009's line or cite it in AC4.
7. Minor. Contract. STORY-011 AC3 against STORY-010 AC1. Both specify the office seeing a tied company feed's busy times against the guide's departures (Scope, Choose per departure for an outfitter, first sentence; row 5's outfitter view), and STORY-011's Hands off lists both parts as gone to STORY-010 and STORY-005 while AC3 keeps them. Evidence: story-standard.md: "If two stories alter the same behaviour, merge them or cut again". Fix: STORY-011 AC3 keeps the tie (the feed applies to that guide's departures) and points to STORY-010 AC1 for the showing; align Hands off.
8. Minor. Contract. STORY-015 Out of scope, D6 line, and AC3. The line hands "D6, all but 'the departure closes to new checkouts'" to STORY-004, whose Constraints do not quote D6; and AC3 rests on D6's words with no Constraints row. Evidence: story-contract.md: "The story an Out of scope line names quotes that rule in its Constraints, or names a third story that does", and Out of scope holds rules only. Fix: quote D6 in STORY-015's Constraints with its kept words (AC3) and drop the D6 line, since the Rule 4 last-sentence line already hands the checkout case to STORY-004.
9. Minor. Definition of done (source checks). STORY-001, Constraints, Scope, Read busy and free times only. The quote follows PRD-001 amendment N (the trailing "(DEC-002-C1)" dropped, change log 2026-12-20, applied after RUN-2026-12-20-14, whose track-record row names "the follow-on quotes in STORY-001"), made after STORY-001's last check (RUN-2026-12-20-10, round 2). No source-check file lists it. The quote now matches PRD-001 word for word, so nothing unchecked rests on it. Evidence: source-check.md step 6: a story "changed for any other reason before its grade (a PRD amendment, say), gets a fresh check", and the file "lists each story changed after its last check". Fix: list the change and record a fresh check of that row.

RUN-2026-12-20-16's six minors: five are cleared (STORY-003's quote, STORY-014's Rule 5 row, Q3 now held only in STORY-006 OQ1, the quoted outcomes after "they see", the glossary in STORY-019's sources); the sixth, STORY-016's Rule 3 first sentence, was relabelled "kept: none" against the contract (finding 2).

## Unverifiable
- STORY-001, finding 9: which lines changed for amendments M and N, and when, sits in run outputs the grader may not read; inferred from the RUN-2026-12-20-14 track-record row and PRD-001's change log.
- STORY-009 AC5, AC7, E6 to E8, marked "source check incomplete: DEC-020 not read": read against DEC-020 call 12 here and consistent with it ("Yes, it lives in STORY-009."); the marks stay in the story's Must hold lines.
- Signals cited inside quoted PRD lines were not opened: they are PRD-001's own labels, and PRD-001 is approved and graded.

## Assumptions to state
- A Constraints row marked `Home: STORY-n` needs no Out of scope line, as story-contract.md says; build brief Hands off entries beyond Out of scope were not counted as faults.
- One fault found in several stories counts as one minor.
- Story frontmatter `graded: fail` and `light: red` are carried from the last grade; the caller sets them.

## Contract
- Baseline: over 100 numbers (all traced, 0 wrong, 0 untraced); 22 claims at level 2, 20 inferences, 0 unsupported; 381 quotes and 43 ruling rows word for word; 8 of 10 rubric rows pass; no blocker or major, 9 minors.
- Trade-off: nine text edits, about an hour in all; only finding 7 moves a behaviour between stories, and finding 9 needs one fresh check of one row.
- Confidence: high. Every story was read in full and every quote and hand-off checked by script and by eye; finding 9 would drop if a source-check file already recorded STORY-001's change.
- Check date: 2026-12-21, the re-grade after the fixes.

GRADE: fail LIGHT: red

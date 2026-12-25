---
id: RUN-2027-03-25-1-grade
type: run
title: Grade for STORY-026-basis and 5 more at station test-basis
status: draft
station: test-basis
owner: Sam Rivera
links: [STORY-026-basis, STORY-027-basis, STORY-028-basis, STORY-029-basis, STORY-030-basis, STORY-031-basis, PRD-002]
sources: [tests/STORY-026-basis.md, tests/STORY-027-basis.md, tests/STORY-028-basis.md, tests/STORY-029-basis.md, tests/STORY-030-basis.md, tests/STORY-031-basis.md, prds/PRD-002-calendar-sync-for-solo-guides.md, models/MOD-002-calendar-closes-for-solo-guides.md, designs/PRD-002/DES-001-calendar-sync-for-solo-guides.md, factory/runs/RUN-2027-03-25-1/sam-answers.md, factory/runs/RUN-2027-03-25-1/story-changes-a.md, factory/runs/RUN-2027-03-25-1/story-changes-b.md, factory/runs/RUN-2027-03-24-2/sam-answers.md]
updated: 2027-03-25
graded: none
light: green
---

# Grade for STORY-026-basis and 5 more at station test-basis

## Inputs
- Output: `tests/STORY-026-basis.md` to `tests/STORY-031-basis.md`, graded as one set. Also checked: the 25 March changes to the stories and to PRD-002 rules 23, 24 and 28.
- Done when: "each story has a test basis with claims, gaps and scenarios, and every gap is answered"
- Definition of done: `skills/story-to-tests/SKILL.md`
- Sources read: the six stories, PRD-002 and its grill, MOD-002, DES-001 and the text of its cited screens, DEC-007, DEC-008, DEC-059 to DEC-061, DEC-063, the glossary, the engineering sizes, the third check report for each story, both files of Sam Rivera's answers, and both story change files.
- Destination: a draft in the workspace, class `write-workspace-draft`. Next, Sam Rivera and Ellis Marr approve the tests.
- Plan: 159 claims, 93 live scenarios, 63 example rows, 42 criteria. Passes run in sequence.

## Checks
| Check | Result | Note |
|---|---|---|
| Done when | pass | Six files, each with claims and scenarios; 6 gaps, all answered in Sam Rivera's words |
| Definition of done | fail | STORY-028 S18 cannot fail; one repeat in STORY-031; PRD-002's version is out of date in all six |
| Numbers | pass | Every sum and date recomputed, 0 wrong. Hand-off counts match their tables |
| Claims | pass | 114 quoted claims matched to source by script; the other 45 read against theirs |
| Labels | pass | A test basis has no evidence share |
| Contract | fail | No `story-to-tests` row in the track record for this run |
| Frontmatter | pass | |
| Links | pass | Every scenario cited in a neighbour's file exists and is live |
| Voice | pass | |
| Destination | pass | Nothing leaves the workspace |

`check-size.mjs` passes all six: 1,206 to 1,863 words, 15 or 16 scenarios each.

## Each file alone

| File | Major | Minor | Alone |
|---|---|---|---|
| STORY-026-basis | 0 | 2 | pass |
| STORY-027-basis | 0 | 1 | pass |
| STORY-028-basis | 1 | 1 | fail |
| STORY-029-basis | 0 | 1 | pass |
| STORY-030-basis | 0 | 1 | pass |
| STORY-031-basis | 0 | 3 | pass |

A scenario that no wrong build can fail is a major. One that catches part of a wrong build is a minor.

## Findings
1. Major. Definition of done. STORY-028-basis S18. A traveller "tries to start a checkout at 09:05" and the only check is "Seats booked: 4 (was 4)". Starting a checkout books nothing, so a build that wrongly lets it start also shows 4. S18 is the only test of C30, a money claim. Evidence: MOD-002 INV-4 counts a seat as sold once it is paid for; S03 counts the seat in checkout apart from the booked ones. Fix: When, "A traveller with no hold tries to start a checkout at 09:05, and to pay". Then, "(a) Checkouts started: 0. (b) Seats booked: 4 (was 4)".
2. Minor. Definition of done. STORY-031-basis S11. "Offers to connect a calendar: 0" passes a build that hides the button but accepts a request sent another way. The same fault was fixed in STORY-026-basis S01 (b). Evidence: rule 2, "only invited solo guides can". Fix: add to When, "then sends a connect request another way"; Then, "(a) Offers to connect a calendar: 0. (b) Calendars connected: 0 (was 0)".
3. Minor. Definition of done. STORY-026-basis S09. The all-day half of C12 has no test that can fail. All day on 12 June covers 09:00 to 13:00 in UTC too. Evidence: rule 12, an all-day time "is read in the local time of the departure's meeting point". Fix: add S17 for C12: a Chamonix departure, 00:30 to 08:30 on 12 June, open; busy all day on 11 June; the read runs; Departure: Open. Read in UTC, 11 June would end at 02:00 in Chamonix and close it.
4. Minor. Definition of done, "no repeats". STORY-031-basis S12. S15 makes the same try and checks the same words, so S12 cannot fail alone. Fix: fold S12 into S15, add E9 and `support-refused.html` to S15's Value from, drop "After S12", change the count to 15, and change "S12 and S15" to "S15" in STORY-026-basis, Not covered.
5. Minor, once in each of the six files. Definition of done, source versions. PRD-002 is listed at 2027-03-24, before the changes to rules 23, 24 and 28. Its frontmatter now says 2027-03-25. Fix: change the version to 2027-03-25 in all six.
6. Minor, for the run. Contract. `record/track-record.md` has no `story-to-tests` row. Evidence: the skill asks for "One row in `record/track-record.md` per run". Fix: add it, with the counts for the six bases.

That is one major and ten minors: more minors than the six files allow, so the set would fail on those too.

## The changes made on 25 March

- **Stories: every grade stands.** The changes to STORY-026, STORY-027, STORY-029 and STORY-031 match the two change files and Sam Rivera's yes to each. STORY-028 and STORY-030 did not change.
- **PRD-002: its grade stands.** Rules 23, 24 and 28 say what Sam Rivera agreed to, and MOD-002 INV-3 and INV-6 agree with them.
- **One slip in PRD-002's change log, outside this grade.** It credits rule 23's yes to RUN-2027-03-25-1. The answer is in `factory/runs/RUN-2027-03-24-2/sam-answers.md`. Fix: name that run for rule 23.

## Unverifiable
- STORY-029-basis check date, 2027-05-02: the other screen stories use 2027-05-05, 30 days after 5 April. No reason for the earlier date is given.
- The third check reports are lists handed on by the session, not the reader's own full reports.

## Assumptions to state
- STORY-031-basis S07 accepts any build that leaves 24 May closed. It does not say whether the removal goes ahead or the list is shown again.
- The connect screen says the link is kept until the guide removes the calendar. A backup may hold it longer, on Sam Rivera's yes.

## Contract
- Baseline: 42 criteria and 63 example rows, all covered; 93 live scenarios, 0 wrong expected values; 8 of 10 rubric rows pass.
- Trade-off: the cheapest fix is one row in STORY-028-basis and five small edits. It costs no scenario and frees one in STORY-031-basis.
- Confidence: high. Every source was in the workspace and was read. A tester running S18 on a build that lets the checkout start would settle the major.
- Check date: 2027-03-26, the regrade after the fixes.

First grade: fail, light red. The regrade below replaces it.

## Regrade, 2027-03-25

Read again: every line changed since the first grade, and what those lines touch.

| First finding | Result |
|---|---|
| 1. STORY-028-basis S18 | Closed. A build that lets the checkout start now fails (a) |
| 2. STORY-031-basis S11 | Closed. A request sent another way is tested in (b) |
| 3. STORY-026-basis, all-day times | Closed by S17. Midnight in Chamonix is before 00:30, so Open is right; read in UTC, the busy time runs to 02:00 and closes it |
| 4. STORY-031-basis S12 | Closed. S15 holds E9, the words and what stayed as it was. STORY-026-basis now cites S15 only |
| 5. PRD-002's version | Closed in all six files |
| 6. Track-record row | Closed. Its 159 claims, 6 gaps, 93 scenarios and 25 faults recount correctly |

PRD-002's change log now names the right run for rule 23. MOD-002 reads 2027-03-25 in its frontmatter and in all six files. `check-size.mjs` passes all six: 1,206 to 1,907 words, 15 or 16 scenarios. Every claim and example row is still covered, and every neighbour cited is live.

### Findings
1. Minor. Contract. The `story-to-tests` row's check date, 2027-05-10, is in none of the six files, which say 2027-04-21, 2027-05-02 or 2027-05-05. Fix: use 2027-04-21, the first of them.
2. Minor. Definition of done. STORY-031-basis has no S12 and does not say why. STORY-026-basis to STORY-028-basis each name their folded rows. Fix: under the table, add "Repeats folded before any run: S12 into S15."

### Contract
- Baseline: six findings closed, none open; two new minors; all six files pass alone.
- Trade-off: none needed.
- Confidence: high. Every changed line was read against its source.
- Check date: 2027-04-24, whether anything this grade passed turned out wrong in the build.

GRADE: pass LIGHT: green

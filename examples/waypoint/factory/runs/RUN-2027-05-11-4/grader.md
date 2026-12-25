---
id: RUN-2027-05-11-4-grade
type: run
title: Grade for REL-001-verdict and 23 more at station verify
status: draft
station: verify
owner: Sam Rivera
links: [REL-001-verdict, STORY-026-results, STORY-027-results, STORY-028-results, STORY-029-results, STORY-030-results, STORY-031-results, STORY-026-coverage, REV-006, REV-008, BUG-001, BUG-002, BUG-003, BUG-004, BUG-005, BUG-006, BUG-007, BUG-008, BUG-009, BUG-010, BUG-011, BUG-012, BUG-013, STORY-029-basis, PRD-002]
sources: [prds/PRD-002-calendar-sync-for-solo-guides.md, tests/STORY-026-basis.md, tests/STORY-027-basis.md, tests/STORY-028-basis.md, tests/STORY-029-basis.md, tests/STORY-030-basis.md, tests/STORY-031-basis.md, tests/REV-007-persona-uat.md, factory/runs/RUN-2027-05-07-2/tries.txt, factory/runs/RUN-2027-05-08-1/sam-answers.md, factory/runs/RUN-2027-05-10-1/people-answers.md, factory/runs/RUN-2027-05-10-1/retest.md, factory/runs/RUN-2027-05-11-2/evidence-2.md, factory/runs/RUN-2027-05-11-2/retest-2.md, factory/runs/RUN-2027-05-11-2/sam-answers.md, factory/runs/RUN-2027-05-11-2/grader.md, factory/runs/RUN-2027-05-11-3/evidence.md, factory/runs/RUN-2027-05-11-3/scripted-run.txt, factory/runs/RUN-2027-05-11-3/sam-answers.md, factory/runs/RUN-2027-05-11-3/uat-log.md, build/README.md, record/track-record.md]
updated: 2027-05-11
graded: none
light: red
---

# Grade for REL-001-verdict and 23 more at station verify

Pass, with four minors. Amber on bc87c32 is the right verdict: the tables give it, the suite passes, and every row tried by hand agrees, STORY-029 S20, S23 and S24 included.

## Inputs

- Output: the verdict, six results files, the coverage report, REV-006, REV-008, BUG-005 and BUG-013 in full, the other 11 bugs for state and size, and rows S23 and S24 of STORY-029-basis
- Done when: "results are recorded, bugs are filed, and a Red, Amber or Green release verdict is recorded"
- Definition of done: those of `exploratory-qa`, `code-qa`, `persona-uat`, `accessibility-audit` and `tests-to-bugs`, with their format references
- Sources read: those listed above
- Destination: Sam Rivera sends the invitation on the strength of the verdict, class `publish-or-send` (Red)
- Plan: rerun the suite and both check scripts, try rows by hand on the running app, recount the tables, compare the quotes; passes run in sequence. Answers from Sam Rivera and Ellis Marr are taken as their own record

## Checks

| Check | Result | Note |
|---|---|---|
| Done when | pass | Results, 13 bug files and an Amber verdict are recorded |
| Definition of done | pass | Findings 1 to 3 are minor gaps in it |
| Numbers | pass | Every count in the recount below agrees; the few with no record are under Unverifiable |
| Claims | pass | Quotes from both people match word for word. One claim says more than was seen: finding 4 |
| Labels | pass | REV-006: 4 of 5 is 0.80. REV-008: no labels, so 0, as its format expects |
| Contract | pass | Each has its four parts. Two verdicts have no row: finding 2 |
| Frontmatter | pass | Every source exists |
| Links | pass | Every link in the bodies opens |
| Voice | pass | No em dash and no banned word |
| Destination | pass | Invented data only. The outputs send nothing; a person does |

**Rerun, on a clean copy of bc87c32:** 139 of 139 tests pass. `check-results.mjs` prints ok for all six stories, and `check-verdict.mjs` prints ok and works out Amber, on STORY-029 S20b alone. The build folder in the workspace is the same as at bc87c32.

**Recounted**

| What | Stated | Found |
|---|---|---|
| Rows in the verdict | 112: 111 pass, 1 blocked | the same; 111 live scenarios, with S20 split in two |
| Rows by script alone | 68 | 13 + 14 + 3 + 16 + 11 + 11 = 68 |
| Rows with harm | not stated | 33; Ellis Marr is named on all 32 that pass |
| Goals in REV-008 | 9 of 9, six sessions, five personas | the same in the log |
| Criteria in the coverage report | 28 covered, 14 partly | the same |
| Size | 900, 700 and 200 words at most | every file is within its limit; STORY-029-results is at 900 |

**By hand, on the running app, bc87c32**

| Row | Seen | Agrees? |
|---|---|---|
| STORY-029 S20a | Closed on connecting, and by a later read. On 1 July: no closing times, and the store and log match a quiet run line for line | yes |
| STORY-029 S20b, F35 | With a checkout left at 09:04 and the calendar stopped after 09:05, the closing time can be worked out | yes, the first way; finding 4 on the second |
| STORY-029 S23 | On 16 May and on 9 July: 1 mark on 30 June, then 0 in all 4 files. The two bookings differ in id, who paid and when. Every log line is from 1 July | yes |
| STORY-029 S24 | 1 date says when it reopened, then 0. The later one says "Opened Thu 1 July, 00:05" | yes |
| STORY-028 S18, S17 | 409, "This date is closed."; 0 checkouts; 4 of 6 booked, still £70 each | yes |
| STORY-026 S01, S03 | 404 for the guide not invited. The web page is refused, 0 calendars, the link in 0 files | yes |
| STORY-026 S12, S20 | Title, description, place, guest and hidden id: 0 in all 4 files. Only a start, an end, tentative and a random id are stored | yes |
| STORY-026 S21, S22 | 11 May 2029 Closed; 18 May 2029 Open | yes |
| STORY-027 S14, STORY-031 S15 | 403 with the agreed words; Closed; still 1 calendar | yes |
| STORY-031 S14, S16 | Busy time and mark held at 13:59, gone at 14:00. After an old copy is put back, the link is in 0 files and 1 calendar is left | yes |

**The line Sam Rivera drew.** "Anything we keep that points at the time goes, and the rest is people's own." Sam Rivera has ruled that who paid and when, a date a calendar still closes, and when a calendar was connected may all stay. Measured by that, nothing seen on bc87c32 breaks the promise, outside the checkout record the real product does not keep.

## Findings

1. Minor. Claims. REL-001-verdict, rows STORY-026 S21 and S22. Both cite RUN-2027-05-11-3/evidence.md, which has neither row. STORY-026-results counts them among its 8 rows by hand and links nothing. The result is right: tests 21 and 22 of the scripted run pass, and so did my own try. Evidence: the file lists six STORY-026 rows, S01, S02, S03, S12, S14 and S20. Fix: cite the scripted run, or add the two rows to the evidence.
2. Minor. Contract. REL-001-verdict, Builds tested. It gives Red on dcd3f19 and on 82998d8, and neither has a `tests-to-bugs` row in `record/track-record.md`. The skill asks for one row per verdict. Evidence: 82998d8 appears there only in the notes of other skills, and dcd3f19 not at all. Fix: add two rows.
3. Minor. Definition of done. REL-001-verdict, "Release decision". The format takes `none yet` or a decision's id, and the skill sends the owner's decision to `decision-log`. The line quotes Sam Rivera, correctly, but no file in `decisions/` records the release. Fix: record it, and put its id beside the quote.
4. Minor. Claims. STORY-029-results, F35: "The same without step 4 if a second busy calendar connects at 09:06". The first way holds. This second one does not. I ran it beside a run where both calendars turned busy a week later, on 20 May. On 1 July the two stores were the same, line for line, with ids blanked, though one date closed on 13 May and the other on 20 May. So the order of the calendars does not give the time. It makes the fault look wider than it is, and changes no result. Fix: cut that sentence, and note it in evidence.md under way 2.

## Unverifiable

- What the tester saw by hand on the rows I did not try, and that the tester did not build it.
- Retest counts with no record of each try: 5 out of 5 for F33, and F06 to F08, F29 and F30 on bc87c32.
- The real checkout, which only Ellis Marr tried.
- The 30 breaks in the coverage report: no list of them is kept.
- The persona briefs as sent. The log gives the goals and links the persona files, but does not hold the whole text.

## Assumptions to state

- The persona sessions ran on 82998d8, and the audit and the coverage report describe daedee1. Each says so; the verdict does not.
- F35 was accepted on the words that a calendar that stops within an hour leaves "two times, not one". If it stops before its second read, it leaves one: I saw a connect time and a last read both at 18:30, which is when the date closed. Sam Rivera has already let both the connect time and a date still closed stay, so this is not a finding. It is worth telling Sam Rivera.
- The pilot starts on a clean store, as Sam Rivera asked, so no old log line comes along.
- The real store and log are cleared on 1 July as the practice copy's are.

## Contract

- Baseline: 0 blockers, 0 majors and 4 minors in 24 files; 139 of 139 tests; 16 rows tried by hand, all agreeing; 10 of 10 rubric rows pass.
- Trade-off: none needed. The four fixes take minutes and change no result.
- Confidence: high (0.85). A look at the real checkout's stored data, or a real calendar export, would raise it.
- Check date: 2027-06-10. Read then: whether pilot guides or support met a fault that a row here passed.

No row was added to `record/track-record.md`, because the caller allowed this file only. The caller adds it.

GRADE: pass LIGHT: red

---
id: RUN-2027-05-11-2-grade
type: run
title: Grade for REL-001-verdict and 28 more at station verify
status: draft
station: verify
owner: Sam Rivera
links: [REL-001-verdict, STORY-026-results, STORY-027-results, STORY-028-results, STORY-029-results, STORY-030-results, STORY-031-results, STORY-026-coverage, REV-006, REV-007, BUG-001, BUG-002, BUG-003, BUG-004, BUG-005, BUG-006, BUG-007, BUG-008, BUG-009, BUG-010, BUG-011, BUG-012, BUG-013, STORY-026-basis, STORY-027-basis, STORY-028-basis, STORY-029-basis, STORY-030-basis, STORY-031-basis, PRD-002]
sources: [prds/PRD-002-calendar-sync-for-solo-guides.md, stories/STORY-029-find-the-closes-a-calendar-should-not-have-made.md, designs/PRD-002/DES-001-calendar-sync-for-solo-guides.md, factory/runs/RUN-2027-05-07-1/exploratory-qa.md, factory/runs/RUN-2027-05-07-2/tries.txt, factory/runs/RUN-2027-05-08-1/sam-answers.md, factory/runs/RUN-2027-05-08-1/proposed-rows.md, factory/runs/RUN-2027-05-10-1/evidence.md, factory/runs/RUN-2027-05-10-1/retest.md, factory/runs/RUN-2027-05-10-1/scripted-run.txt, factory/runs/RUN-2027-05-10-1/people-answers.md, build/README.md, record/track-record.md]
updated: 2027-05-11
graded: none
light: green
---

# Grade for REL-001-verdict and 28 more at station verify

The work is careful, and nearly every number holds. It fails mainly on one personal data row: the log still says when dates closed after 30 June.

## Inputs

- Output: the verdict, six results files, the coverage report, REV-006, REV-007, 13 bugs, and the rows added to six test bases after the build
- Done when: "results are recorded, bugs are filed, and a Red, Amber or Green release verdict is recorded"
- Definition of done: those of `exploratory-qa`, `code-qa`, `persona-uat`, `accessibility-audit` and `tests-to-bugs`, with their format references
- Sources read: those listed above
- Destination: Sam Rivera releases on the verdict, class `publish-or-send` (Red)
- Plan: rerun the checks, run rows by hand, compare every count and quote; passes run in sequence

## Checks

| Check | Result | Note |
|---|---|---|
| Done when | pass | All three are recorded |
| Definition of done | fail | Findings 1 to 5 |
| Numbers | fail | 109 rows, 51 by hand, 58 scripted, 30 with harm, 28 and 14 criteria all recount. One does not: finding 6 |
| Claims | fail | Quotes from Sam Rivera and Ellis Marr match. S20 does not hold: finding 1 |
| Labels | pass | REV-006: 4 of 5 is 0.80. REV-007: 0, as its format expects |
| Contract | fail | Every report has its four parts; three calls have no track-record row: findings 9 to 11 |
| Frontmatter | fail | Finding 8 |
| Links | pass | |
| Voice | pass | |
| Destination | pass | Nothing has been sent |

**Rerun:** on a clean copy of d658402, 134 of 134 tests pass, and all 107 scenarios with a check are among them. `check-verdict.mjs` and the six runs of `check-results.mjs` print ok.

**By hand, on the running app:**

| Row | Seen | Agrees? |
|---|---|---|
| STORY-028 S18 | 409, "This date is closed."; 0 checkouts, 4 seats still booked. The same request works while the date is open | yes |
| STORY-031 S16 | The link in 0 files after the old copy is put back; one calendar left | yes |
| STORY-026 S20 | Only a start, an end, tentative and Waypoint's own number kept | yes |
| STORY-026 S21, S22 | 11 May 2029 closes; 18 May 2029 stays open | yes |
| STORY-029 S20 | The closing time of 3 departures out of 3 can still be found | **no** |

**S20, step by step.** Robin Ashdown has three booked departures, on 14, 20 and 27 May. Connecting a calendar at 18:35 on 12 May closes all three. The clock moves to 1 July, 00:00. In `.data`:

1. `state.json` still says this calendar closed each of the three, and that it was connected at 17:35 UTC.
2. `app.log` holds "2027-05-12T17:35:00.000Z mail sent: clash, to robin", the only clash message in the log.

That is when all three closed. With the calendar connected empty and turning busy later, the log gives 18:05 UTC, the true time, while `state.json` no longer holds it. With no bookings there is no clash message, and the time cannot be told. The build deletes clash messages on 1 July because they say when dates closed, but not their log lines. `evidence.md` counts every file in `.data` as stored, yet says the moment is "still stored once"; Ellis Marr accepted it on those words. The scripted check never reads the log.

## Findings

1. Major. Claims. STORY-029-results, S20: "3 closing times, then 0 on 1 July". The row asks for 0 departures "whose closing time can be found in the stored data"; 3 can be. Record S20 as a fail, with the steps above.
2. Major. Definition of done. REL-001-verdict: "Verdict: Green". S20 is a personal data row and does not pass, so the sorting rules give Red (B3). If the log line counts as part of the pretend email, it is a question for Sam Rivera, and the verdict is Amber. Neither is Green. Correct the row and the finding, then the verdict, and show Sam Rivera before 12 May. Nothing is kept too long until 1 July, so Sam Rivera may still choose to ship.
3. Major. Definition of done. BUG-005: "State: closed". It closes on S20. Reopen it, naming the log line. The fix is small: leave the kind of message out of the log, or clear those lines on 1 July. Have the check read `app.log` too.
4. Major. Definition of done. REV-007: "No transcript was kept", and the player "had read the build's README and the PRD's rules". The skill asks for every session word for word, and for no brief to hold the PRD. The report says so openly, which is right, but its quotes cannot be checked. Run the sessions again, apart, on d658402 with a transcript; or have Sam Rivera accept it as a walk-through and retitle it.
5. Minor. Definition of done. BUG-013 is 215 words; the limit is 200. The script misses it because F28 is no longer sorted as a bug. Cut 15 words.
6. Minor. Numbers. STORY-029-results, F01: "not seen on d658402, 6 times out of 6". `retest.md` says 4 of 4. Use one count, or say what the other two were.
7. Minor. Definition of done. REL-001-verdict, Questions: "Do you release d658402 to the 50 invited guides on 12 May?" is still asked, though the top gives Sam Rivera's yes. Move it to the answered ones. After finding 2 it must be asked again.
8. Minor. Frontmatter. REV-007 lists `new-guide.md`, which is PER-003. The person who sat was PER-001, `solo-guide.md`. Change the source.
9. Minor. Contract. STORY-026-coverage has no row in `record/track-record.md`. Add it.
10. Minor. Contract. REV-006 has no row there. Add it.
11. Minor. Contract. REV-007 has no row there. Add it.

## Unverifiable

- The 30 breaks in the coverage report: no list or output of them is kept.
- What the tester saw by hand on the other rows, and that the tester did not build it.
- The real checkout, which only Ellis Marr tried.

## Assumptions to state

- The accessibility and persona reports describe daedee1, not the build being released. The retest covers A01, A02 and A04 on d658402.
- Sam Rivera's yes to the release was given on a Green verdict. No decision file records it yet.
- The 15 rows added or changed on 2027-05-09, and S21 and S22, match what Sam Rivera agreed.

## Contract

- Baseline: 4 majors and 7 minors in 29 outputs; 5 of the 6 rows tried by hand agree.
- Trade-off: a day of rework is tight against 12 May. Shipping on Red or Amber is open to Sam Rivera, and the log can be fixed by 30 June.
- Confidence: high (0.8) in S20: seen in two set-ups, and the same log line appears with the app's own starting data. Sam Rivera ruling that the log is outside "stored data" would lower it.
- Check date: 2027-06-30, when the closing times must go. Read then: whether `app.log` still holds a clash line.

GRADE: fail LIGHT: red

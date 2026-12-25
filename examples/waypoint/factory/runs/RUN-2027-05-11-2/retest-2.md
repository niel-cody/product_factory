---
id: RUN-2027-05-11-2-retest-2
type: run
title: Second retest of calendar sync, release 1, after the log fix
status: draft
station: verify
owner: Sam Rivera
links: [PRD-002, STORY-026-results, STORY-027-results, STORY-028-results, STORY-029-results, STORY-030-results, STORY-031-results]
sources: [prds/PRD-002-calendar-sync-for-solo-guides.md, build/README.md, factory/runs/RUN-2027-05-11-2/grader.md, factory/runs/RUN-2027-05-11-2/sam-answers.md, tests/STORY-026-results.md, tests/STORY-027-results.md, tests/STORY-028-results.md, tests/STORY-029-results.md, tests/STORY-030-results.md, tests/STORY-031-results.md]
updated: 2027-05-11
graded: none
light: green
---

# Second retest of calendar sync, release 1, after the log fix

The log fix works, but STORY-029 S20 does not fully pass. When travellers pay just before and just after a close, the stored data still shows when that date closed, after 30 June. The other 108 rows pass. This is not a release verdict: `tests-to-bugs` rates the finding.

## The build

Commit dcd3f19, on a fresh copy of `build/` on this machine, 2027-05-11. The people, payment, email, clock and calendar sites are stand-ins.

## Who ran what

| Run | By | Result |
|---|---|---|
| Scripted, clean copy, 2027-05-11 | Reported by the session that asked for this test, as run by a session that did not build it; this tester did not see it | 137 of 137 tests |
| By hand, 2027-05-11 | A fresh tester that did not build it | 41 of the 109 rows: 40 pass; S20 passes in part and fails in part |

The 41 are all 30 rows on money, permission or what leaves; every row that rests on a message being sent; and STORY-026 S21 and S22. The other 68 rest on the scripted run alone. The twelve bugs' own steps and the charters were not run again on this build.

## What went wrong last time

S20 was recorded as a pass on d658402, and it was a fail. The log named each clash message with its time. The evidence even noted that the moment was still stored, and read past it. This time each "deleted" or "never kept" row was searched for in every file Waypoint writes.

There are four: `.data/state.json`, which also holds the Outbox; `.data/links.json`; `.data/app.log`; and `.data-removed.json`. The files in `.outside` are the pretend calendar sites, not Waypoint's.

## STORY-029 S20, four ways

Three booked departures, on 14, 20 and 27 May, except in the last.

| Set up | Closing times found on 1 July |
|---|---|
| Closed on connecting, at 18:35 on 12 May | 0 in all 4 files. When the calendar was connected is kept, in the state and the log |
| Connected empty; closed by the 19:05 read | 0 in all 4 files |
| The same, with nothing closed, to compare | The log is the same, line for line |
| One departure, with a payment at 09:04, the close at 09:05 and a payment at 09:06 | **1 of 1**, from `state.json` and the log together |

Each was run twice, but for the comparison.

The first is a pass because Sam Rivera has ruled on it: the time a calendar was connected may stay. Nobody has ruled on the last.

## New finding, not rated

**F31: a booking record still shows when its date closed.** A booking paid after a close is stored with `"toldDateClosed":true` beside the time it was paid. That is not deleted on 1 July. With a booking paid just before, and the log's list of reads, it gives the closing time to the minute. One late payment alone shows only that the date was closed by then. A date closed by hand sets the same mark, so it does not say which kind of close it was. Steps are in STORY-029-results.

**The question for Sam Rivera:** may a booking keep that mark after 30 June, or does it go with the closing times?

## Messages

The log no longer has a line for any message, so messages were counted in the Outbox. Every row that rests on one still holds: STORY-028 S05, S06, S08, S09, S10, S11, S16 and S17, and STORY-030 S11 to S14.

## The grade's finding 6

"6 times out of 6" for F01 and "4 of 4" for BUG-001 were both true and did not say why they differed. Four tries were by the bug's own steps and two by row S19. STORY-029-results now says so.

## Hand-off

- **Baseline:** 109 live rows: 108 pass, 1 split (S20a pass, S20b fail), 0 blocked, 0 not run.
- **Trade-off:** 68 rows rest on the scripted run alone. No real calendar export, screen reader or checkout has been tried.
- **Confidence:** high (0.85) that someone else would get the same results.
- **Check date:** the next build, or 2027-06-30, when the closing times must go. Read then: whether any file still shows when a date closed.

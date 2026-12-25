---
id: RUN-2027-05-10-1-retest
type: run
title: Retest of calendar sync, release 1, after the fixes
status: draft
station: verify
owner: Sam Rivera
links: [PRD-002, STORY-026-results, STORY-027-results, STORY-028-results, STORY-029-results, STORY-030-results, STORY-031-results]
sources: [prds/PRD-002-calendar-sync-for-solo-guides.md, build/README.md, tests/STORY-026-results.md, tests/STORY-027-results.md, tests/STORY-028-results.md, tests/STORY-029-results.md, tests/STORY-030-results.md, tests/STORY-031-results.md]
updated: 2027-05-11
graded: none
light: green
---

# Retest of calendar sync, release 1, after the fixes

All 109 rows pass on the fixed build, two of them added on 2027-05-11, and none of the twelve bugs was seen again. Three new findings came up; F28 has since been closed by a clearer rule. This is not a release verdict, and no bug is closed here: `tests-to-bugs` does both.

## The build

Commit d658402, on a fresh copy of `build/` on this machine, 2027-05-10. The people, payment, email, clock and calendar sites are stand-ins.

## Who ran what

| Run | By | Result |
|---|---|---|
| Scripted, clean copy, 2027-05-10 | Reported by the session that asked for this test, as run by a session that did not build it; this tester did not see it | 134 of 134 tests, 107 rows |
| By hand, 2027-05-10 | A fresh tester that did not build it | 49 of the 107 rows, all pass |
| By hand, 2027-05-11, on another fresh copy | The same tester | STORY-026 S21 and S22, both pass |
| One charter, X06 | The same tester | 3 findings |

The 49 include every row on money, permission or what leaves, every row that names a bug, and STORY-029 S05. The other 58 rest on the scripted run alone. "By hand" means driving the real pages in a browser, with a script where a step repeats. The money, permission and personal data values are in `evidence.md`, beside this file.

## Each bug, by its own steps

| Bug | Seen on d658402 | Again? |
|---|---|---|
| BUG-001 | "Nothing was marked. Your calendar has changed since you opened that page." 15 May Closed | no, 4 of 4 |
| BUG-002 | "Did not work, 14:35"; 15 May Closed | no, 4 of 4 |
| BUG-003 | Closed, busy 16:00 to 17:00. "Tokyo Standard Time" and "Turkey Standard Time" are refused at connecting. If they arrive later, the try fails and dates stay closed | no, 4 of 4 |
| BUG-004 | 15 May Closed | no, 4 of 4 |
| BUG-005 | 6 closing times and a list of 6 departures before; 0 and no list on 1 July | no, 2 of 2 |
| BUG-006 | "Message your guide" opens a page headed "Message Robin Ashdown" | no, 4 of 4 |
| BUG-007 | 2 calendars still; the list came back with Sat 5 June | no, 2 of 2 |
| BUG-008 | No code stored; two calendars differing only in hidden id store the same thing | no, 2 of 2 |
| BUG-009 | 1 close, whichever calendar was connected first | no, 2 of 2 |
| BUG-010 | Enter on the tick does nothing, on both pages; Space ticks it | no, 4 of 4 each |
| BUG-011 | "Choose a date that has not passed." The Date field is marked and has focus, on List and on Change | no, 4 of 4 each |
| BUG-012 | 15, 18, 20 and 25 May each name their date in the title, the heading and the Close or Reopen button | no, 2 of 2 |

STORY-029 S14 needed its counts typed into the stored data, because 40 closes cannot be made in one sitting.

## By keyboard

- **A01:** Tab to "Close Sat 15 May by hand". Enter, Shift and Enter, Control and Enter, and the number pad's Enter all left the calendar in place. Space, then Enter on Remove calendar, removed it and left 15 May closed by hand. With script off, Enter showed the page again and removed nothing.
- **A02:** Enter on List it, and on Save, with 1 May 2027: focus moved to the Date field. In a 320 by 256 window, the size at 400% zoom, the field was in view.
- **A04:** the four tabs can be told apart by title.

## Earlier findings with no bug

F06, F07 and F08 were each seen again, 2 times out of 2. Ellis Marr tried them on the real checkout on 2027-05-09, and none is there to fix.

## Added on 2027-05-11

PRD-002 rule 9 now says a repeat counts for two years ahead, so F28 is not a bug (BUG-013). Two approved rows test that edge. Each was run twice from a clean start, on Wed 12 May 2027, with a daily entry from 14 May 2027, 10:00 to 10:30 Chamonix time, no end.

| Row | Departure, 10:00 to 11:00 in Chamonix | Before the read | After the 19:00 read |
|---|---|---|---|
| STORY-026 S21 | Fri 11 May 2029 | Open | Closed, busy 10:00 to 10:30 Chamonix time |
| STORY-026 S22 | Fri 18 May 2029 | Open | Open |

The read worked each time. The last repeat held was on 12 May 2029.

## New findings, not rated

| Id | What happens | Written up in |
|---|---|---|
| F28 | Repeats more than two years ahead are not held, so a departure that far off stays on sale. Closed by the rule, BUG-013 | STORY-026 |
| F29 | A refused calendar does not say which entry is at fault, even one from 2019 | STORY-026 |
| F30 | When one entry cannot be read, the page and the message tell the guide to check the link, or do not say why | STORY-030 |

**F28, as seen on 12 May 2027.** Departures from 10:00 to 11:00; entries from 10:00 to 10:30 starting 14 May 2027, with no end.

| Repeats | Busy times held | Last held | 11 May 2029 | 18 or 20 May 2029 |
|---|---|---|---|---|
| Daily | 730 | 12 May 2029 | Closed | Open |
| Weekly | 105 | 11 May 2029 | Closed | Open |
| Hourly | 17,488 | 12 May 2029, 00:00 UTC | Closed | Open |

**F29, the words shown:** "We could not read all of this calendar. It has an entry in a time zone we do not know. Nothing was saved." Then: "Change that entry in your calendar and try again, or close dates here by hand."

**F30, the words shown:** the page says "Did not work, 19:00" and "We keep trying." The message a day later says "Check the link, or close dates by hand."

## Hand-off

- **Baseline:** 109 live rows: 109 pass, 0 fail, 0 blocked, 0 not run.
- **Trade-off:** 58 rows rest on the scripted run alone. Nobody has tried a real export from a real calendar product, a real screen reader, or a lost network during payment.
- **Confidence:** high (0.8) that someone else would get the same results.
- **Check date:** the next build, or 2027-06-11, whichever is first. Read then: faults found later that a row or charter here should have caught.

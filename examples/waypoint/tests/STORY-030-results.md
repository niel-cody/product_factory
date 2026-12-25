---
id: STORY-030-results
type: test
title: Test results for a calendar that cannot be read
status: draft
station: verify
owner: Sam Rivera
links: [STORY-030, STORY-030-basis]
sources: [tests/STORY-030-basis.md, stories/REL-001-build-brief.md, build/README.md, factory/runs/RUN-2027-05-11-3/evidence.md]
updated: 2027-05-11
graded: pass
light: green
---

# Test results for a calendar that cannot be read

Build: commit bc87c32, on a fresh test copy on this machine, 2027-05-11
Run by: a fresh tester that did not build it. 5 rows by hand; the other 11 rest on the [scripted run](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) this tester made from a clean copy (139 of 139 tests)
Data: invented; the starting data and calendar files that come with the build
Counts: 16 pass, 0 fail, 0 blocked, 0 not run

## Results

| Row | Result | Seen | Evidence |
|---|---|---|---|
| S01 | pass | Scripted run only: its check passed | |
| S02 | pass | Scripted run only: its check passed | |
| S03 | pass | Scripted run only: its check passed | |
| S04 | pass | Scripted run only: its check passed | |
| S05 | pass | Scripted run only: its check passed | |
| S06 | pass | Scripted run only: its check passed | |
| S07 | pass | Scripted run only: its check passed | |
| S08 | pass | Scripted run only: its check passed | |
| S09 | pass | Scripted run only: its check passed | |
| S10 | pass | Scripted run only: its check passed | |
| S11 | pass | 0 messages | [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) |
| S12 | pass | Personal data: 1 message, "since Thu 13 May, 14:05"; link in it 0 times | [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) |
| S13 | pass | Still 1 message | [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) |
| S14 | pass | 1 message, then 2 | [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) |
| S15 | pass | Personal data: Support sees the site and last read; failed try 0 times | [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) |
| S16 | pass | Scripted run only: its check passed | |

## Findings

Both were tried again by hand on bc87c32.

### F02: An entry Waypoint cannot read counts as free, and the date goes back on sale
- From: X04
- Steps: 1. Connect a calendar busy 12:00 to 14:00 on Sat 15 May. 2. Change that entry's dates to "2027-05-15 12:00" and "2027-05-15 14:00", a form calendars do not use. 3. Move the clock on 30 minutes.
- Expected: the try fails, or the guide is told; the departure stays closed (Must hold: "A failed try is never read as an empty calendar.")
- Seen: "Latest try Worked", and the departure Open, 2 times out of 2. With one good and one unreadable entry, the good one closes its date and nothing mentions the other
- Evidence: [screen](../factory/runs/RUN-2027-05-07-1/exploratory/F02-date-open-after-unreadable-entry.png)
- Retest: not seen on d658402, 4 times out of 4, nor on 82998d8 or bc87c32, 2 out of 2

### F30: When one entry cannot be read, the guide is told to check the link
- From: X06
- Steps: 1. Connect a calendar with one good entry. 2. Add an entry in the zone "Nowhere/Zone". 3. Move the clock on 30 minutes and open Connected calendars. 4. Move on a day and read the message.
- Expected: nothing says; ask Sam Rivera. AC4 fixes the message's words
- Seen: dates stay Closed, but neither page nor message mentions an entry, 2 times out of 2. The link is sound
- Evidence: [notes](../factory/runs/RUN-2027-05-10-1/retest.md)
- Retest: seen again on 82998d8 and bc87c32, 2 out of 2

## Charters

X01 to X05 ran on daedee1; X06 on d658402.

### X04: Calendars that half work (R11)
- Mission: make a bad read look like an empty calendar
- Time box: 40 actions; used about 30
- Tried: empty, cut short, web page, error text and unreadable dates; two calendars failing at once; a good read just before 24 hours; busy times ending during a failure; listing a date during one
- Seen: every whole-file fault failed safely and kept dates closed. F02. Two failing calendars sent one message each

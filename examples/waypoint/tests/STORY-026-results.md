---
id: STORY-026-results
type: test
title: Test results for connecting a calendar
status: draft
station: verify
owner: Sam Rivera
links: [STORY-026, STORY-026-basis]
sources: [tests/STORY-026-basis.md, stories/REL-001-build-brief.md, build/README.md, factory/runs/RUN-2027-05-11-3/evidence.md]
updated: 2027-05-11
graded: pass
light: green
---

# Test results for connecting a calendar

Build: commit bc87c32, on a fresh test copy on this machine, 2027-05-11
Run by: a fresh tester that did not build it. 6 rows by hand, on record; the other 15 rest on the [scripted run](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) this tester made from a clean copy (139 of 139 tests)
Data: invented; it comes with the build
Counts: 21 pass, 0 fail, 0 blocked, 0 not run

## Results

| Row | Result | Seen | Evidence |
|---|---|---|---|
| S01 | pass | "Connect a calendar" 0 times; the direct request 404; 0 calendars | [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) |
| S02 | pass | Personal data: The two things kept, and until when, above the button | [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) |
| S03 | pass | Personal data: Refused; 0 calendars; the link 0 in all 4 files | [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) |
| S04 | pass | Scripted run only: its check passed | |
| S05 | pass | Scripted run only: its check passed | |
| S06 | pass | Scripted run only: its check passed | |
| S07 | pass | Scripted run only: its check passed | |
| S08 | pass | Scripted run only: its check passed | |
| S09 | pass | Scripted run only: its check passed | |
| S10 | pass | Scripted run only: its check passed | |
| S11 | pass | Scripted run only: its check passed | |
| S12 | pass | Personal data: Support reads "Busy (connected calendar)"; title, description, place and guest 0 in all 4 files and on 0 pages | [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) |
| S14 | pass | Personal data: The link on 0 of 15 pages and in 0 log lines; only the links file holds it | [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) |
| S15 | pass | Scripted run only: its check passed | |
| S16 | pass | Scripted run only: its check passed | |
| S17 | pass | Scripted run only: its check passed | |
| S18 | pass | Scripted run only: its check passed | |
| S19 | pass | Scripted run only: its check passed | |
| S20 | pass | Personal data: Stored: start, end, tentative; hidden id 0 in all 4 files | [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) |
| S21 | pass | Open, then Closed | |
| S22 | pass | Open, and still Open | |

## Findings

All five were tried again by hand on bc87c32.

### F03: An entry in a time zone Waypoint does not know closes the wrong hours
- From: X05
- Steps: 1. In a calendar file, define a zone called "Customized Time Zone" as two hours ahead of UTC. 2. Add 17:00 to 18:00 in it on Tue 18 May. 3. Connect the calendar as Robin Ashdown.
- Expected: Closed. That is 16:00 in London, and the departure ends at 16:30 (PRD-002 Rule 12)
- Seen: Open, 2 times out of 2, and no warning. The busy time is read as 17:00 local. The same with names such as "Tokyo Standard Time" and "Turkey Standard Time"; common European and American names worked
- Evidence: [output](../factory/runs/RUN-2027-05-07-1/exploratory/copied-output.txt)
- Retest: not seen on d658402, 4 times out of 4, nor on 82998d8 or bc87c32, 2 out of 2

### F04: An entry that repeats every hour is ignored
- From: X05
- Steps: 1. Add 10:00 to 10:30 on 14 May, repeating hourly. 2. Connect it.
- Expected: 15 May Closed (PRD-002 Rule 9)
- Seen: Open, with "It shows no busy times", 2 times out of 2. Daily, weekly, monthly and yearly repeats worked
- Evidence: [output](../factory/runs/RUN-2027-05-07-1/exploratory/copied-output.txt)
- Retest: not seen on d658402, 4 times out of 4, nor on 82998d8 or bc87c32, 2 out of 2. See F28

### F09: Waypoint keeps a code for each entry that the guide is not told about
- From: X05
- Steps: 1. Connect a calendar with one entry. 2. Read `.data/state.json`. 3. Change only the entry's hidden id, and connect afresh.
- Expected: only start, end, tentative and the mark kept (PRD-002 Rules 4 and 5; RISK-002 R7)
- Seen: a "code" beside each busy time, 2 times out of 2. It changes with the entry's id, not its title or time. The connect screen does not name it
- Evidence: [output](../factory/runs/RUN-2027-05-07-1/exploratory/copied-output.txt)
- Retest: not seen on d658402, 82998d8 or bc87c32. No code is stored

### F28: Repeats more than two years ahead are not held
- From: X06
- Steps: On 12 May 2027: 1. List a departure on 18 May 2029, 10:00 to 11:00. 2. Connect a calendar with 10:00 to 10:30 daily from 14 May 2027, no end.
- Expected: Closed, as Rule 9 stood then
- Seen: Open, with no warning; daily, weekly and hourly
- Evidence: [notes](../factory/runs/RUN-2027-05-10-1/retest.md)
- Retest: seen again on d658402, 82998d8 and bc87c32. Closed by the rule (two years ahead), BUG-013; see S21, S22

### F29: A refused calendar does not say which entry is at fault
- From: X06
- Steps: 1. In a file with one good entry, add one on 18 May 2019 in the zone "Nowhere/Zone". 2. Connect it.
- Expected: nothing says; ask Sam Rivera
- Seen: refused, 2 times out of 2, with "It has an entry in a time zone we do not know." and "Change that entry". No date or zone is given. An unreadable cancelled or free entry is refused too
- Evidence: [notes](../factory/runs/RUN-2027-05-10-1/retest.md)
- Retest: seen again on 82998d8 and bc87c32, 2 out of 2

## Charters

X01 to X05 ran on daedee1; X06 on d658402.

### X05: Time zones and odd entries (R6, R7, R8)
- Mission: find an entry that is read at the wrong time, or not at all
- Time box: 40 actions; ran over, about 70 set-ups, by script
- Tried: edges to the minute; zones; all-day times; the clocks changing; about fifteen kinds of repeat; trips past midnight; odd links
- Seen: the edges and that repeat held. F03, F04, F09. The same link connects twice, and each copy then needs its own mark
- Left: a trip on the night the clocks change, where the right answer was not clear; a real export from each main calendar product

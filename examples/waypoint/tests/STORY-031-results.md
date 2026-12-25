---
id: STORY-031-results
type: test
title: Test results for removing a calendar
status: draft
station: verify
owner: Sam Rivera
links: [STORY-031, STORY-031-basis]
sources: [tests/STORY-031-basis.md, stories/REL-001-build-brief.md, build/README.md, factory/runs/RUN-2027-05-11-3/evidence.md]
updated: 2027-05-11
graded: pass
light: green
---

# Test results for removing a calendar

Build: commit bc87c32, on a fresh test copy on this machine, 2027-05-11
Run by: a fresh tester that did not build it. 7 rows by hand; the other 11 rest on the [scripted run](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) this tester made from a clean copy (139 of 139 tests)
Data: invented; the starting data and calendar files that come with the build
Counts: 18 pass, 0 fail, 0 blocked, 0 not run

## Results

| Row | Result | Seen | Evidence |
|---|---|---|---|
| S01 | pass | Scripted run only: its check passed | |
| S02 | pass | Scripted run only: its check passed | |
| S03 | pass | Scripted run only: its check passed | |
| S04 | pass | Scripted run only: its check passed | |
| S05 | pass | Personal data: 5 and 4 busy times, then 4; A's five 0 in all 4 files | [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) |
| S06 | pass | Personal data: The link and the mark 0 in all 4 files | [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) |
| S07 | pass | Scripted run only: its check passed | |
| S08 | pass | Scripted run only: its check passed | |
| S09 | pass | Scripted run only: its check passed | |
| S10 | pass | Scripted run only: its check passed | |
| S11 | pass | Offers 0 for both guides; both requests 404; 0 calendars | [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) |
| S13 | pass | Personal data: 5 busy times, then 3; the two ended 0 in all 4 files | [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) |
| S14 | pass | Personal data: Busy time and mark held at 13:59; at 14:00 0 in all 4 files | [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) |
| S15 | pass | 403 twice with the refusal; still only A | [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) |
| S16 | pass | Personal data: The link in 1 file of the copy; after the start 0 in all 4 files | [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) |
| S17 | pass | Scripted run only: its check passed | |
| S18 | pass | Scripted run only: its check passed | |
| S19 | pass | Scripted run only: its check passed | |

## Findings

None.

## Charters

X01 to X05 ran on daedee1; X06 on d658402.

### X03: Remove a calendar while things move (R3, R10)
- Mission: put a date on sale that the guide was not shown
- Time box: 40 actions; used about 35
- Tried: a read landing with the list open; the other calendar clearing; a departure moved; two tabs; a double click; a restart; removal while failing, while marked, and while a clash is open; adding a second guide with a calendar reconnected in another tab
- Seen: nothing wrong. A list that had changed was always shown again first. With two calendars, only dates nothing else closed reopened
- Left: a departure moved while the list is open keeps its place in the list, and the new date is not shown before removal; seen once

### X06: What the fixes could have broken
- Stories: STORY-026, STORY-029, STORY-030 and this one
- Mission: put a taken date on sale through a fix, or lose a calendar by keyboard
- Time box: 40 actions; ran over, about 60 set-ups, by script
- Tried: two and three entries at the same hours, in one calendar and in two, in London and Paris time; marking, undoing, adding, deleting and shortening them; a stale page when one entry became two; readable and unreadable entries together, then the file mended; Enter four ways on the ticks, a double click, no script, a list that changed with boxes ticked; the clock past 30 June and a year on
- Seen: F28, F29, F30. No mark outlived a change in number. A part-read calendar changed nothing until it was whole. Ticks were kept when the list came back. After 30 June a new close left no closing time or count
- Left: a real screen reader; a real export

---
id: STORY-029-results
type: test
title: Test results for finding wrong calendar closes
status: draft
station: verify
owner: Sam Rivera
links: [STORY-029, STORY-029-basis]
sources: [factory/runs/RUN-2027-05-11-3/sam-answers.md, tests/STORY-029-basis.md, stories/REL-001-build-brief.md, build/README.md, factory/runs/RUN-2027-05-11-3/evidence.md]
updated: 2027-05-11
graded: pass
light: green
---

# Test results for finding wrong calendar closes

Build: commit bc87c32, on a fresh test copy on this machine, 2027-05-11
Run by: a fresh tester that did not build it. 6 rows by hand; the other 16 rest on this tester's [scripted run](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) from a clean copy (139 of 139 tests)
Data: invented; it comes with the build
Counts: 22 pass, 0 fail, 1 blocked, 0 not run

S20 failed on d658402 and in part on dcd3f19 (F31). S23 failed on 82998d8 (F32, F34). The tester failed S20b; it is blocked since Ellis Marr found that the real checkout keeps no such record.

## Results

| Row | Result | Seen | Evidence |
|---|---|---|---|
| S01 | pass | Scripted run only | |
| S02 | pass | Scripted run only | |
| S04 | pass | Scripted run only | |
| S05 | pass | Scripted run only | |
| S06 | pass | Scripted run only | |
| S07 | pass | Scripted run only | |
| S09 | pass | Scripted run only | |
| S10 | pass | Scripted run only | |
| S11 | pass | Scripted run only | |
| S12 | pass | Scripted run only | |
| S13 | pass | Scripted run only | |
| S14 | pass | Personal data: 25 and 1; 15 and 3; 0 dates or times | [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) |
| S15 | pass | Personal data: On 29 June, 3 closing times and 3 closes | [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) |
| S16 | pass | Personal data: On 1 July, closing times, counts and reopening times 0 in all 4 files | [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) |
| S17 | pass | Scripted run only | |
| S18 | pass | Scripted run only | |
| S19 | pass | Scripted run only | |
| S20a | pass | Personal data: Closing times 0 in all 4 files; the store matches a quiet run | [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) |
| S20b | blocked | Personal data: By the practice checkout, which keeps unpaid ones for good. With one, 1 can be worked out; F35 | [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) |
| S21 | pass | Scripted run only | |
| S22 | pass | Scripted run only | |
| S23 | pass | Personal data: Nothing. Ids have no order; log lines from before 1 July: 0 | [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) |
| S24 | pass | Personal data: 1, then 0. The later one says "Opened Thu 1 July, 00:05" | [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) |

## Findings

F35 is new on bc87c32. The rest were retried.

### F01: A mark lands on a busy time the guide was never shown
- From: X02
- Steps: 1. Connect a calendar busy 12:00 to 14:00 on 15 May. 2. Open the clash list. 3. Move that entry to 09:00 to 10:00. 4. Move on 30 minutes. 5. Press "This is my Waypoint booking". 6. Move on 30 minutes.
- Expected: nothing marked (AC4, PRD-002 Rule 24)
- Seen: 09:00 to 10:00 marked, and a seat then sold, 2 times out of 2
- Evidence: [screen](../factory/runs/RUN-2027-05-07-1/exploratory/F01-mark-on-a-changed-entry.png)
- Retest: not seen on d658402, 82998d8 or bc87c32

### F05: The count of closes depends on which calendar was connected first
- From: X02
- Steps: 1. Connect A, busy on 15 May, then B, empty. 2. Clear A, make B busy, move on 30 minutes. Repeat, B first.
- Expected: the same count both ways (AC5)
- Seen: 2 closes, then 1, 2 times out of 2
- Evidence: [output](../factory/runs/RUN-2027-05-07-1/exploratory/copied-output.txt)
- Retest: not seen on d658402, 82998d8 or bc87c32

### F31: A booking record still shows when its date closed, after 30 June
- From: S20
- Steps: 1. On 13 May at 08:35, connect an empty calendar. Start two checkouts for 16 May. 2. Make that day busy. 3. Pay one at 09:04, one at 09:06. 4. On 1 July, read `.data`.
- Expected: 0 closing times found (AC8; Rule 29)
- Seen: 1 found, 2 times out of 2. Only the second booking holds `"toldDateClosed":true`; the one read between is 09:05
- Evidence: [evidence](../factory/runs/RUN-2027-05-11-2/evidence-2.md)
- Retest: not seen on 82998d8 or bc87c32

### F32: The numbers Waypoint gives things still show when a date closed
- From: S23
- Steps: as F31, for a departure on 9 July
- Expected: as F31
- Seen: `booking-4`, `busy-7`, `booking-9`, 2 times out of 2, with one read between, at 09:05
- Evidence: [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md)
- Retest: not seen on bc87c32, 4 out of 4

### F33: A date keeps the time it reopened, after 30 June
- From: S16, S20
- Steps: 1. Connect a calendar busy on three May dates. 2. Move to 1 July and read `state.json`.
- Expected: no such time (Sam Rivera, 2027-05-11)
- Seen: `openedAt` on all three, 3 times out of 3
- Evidence: [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md)
- Retest: not seen on bc87c32, 5 out of 5

### F34: The log shows when a date closed, by what travellers did
- From: S23
- Steps: as F31, but Tom Reyes also starts a checkout at 09:04 and tries again at 09:06
- Expected: as F31
- Seen: a checkout started, a read at 09:05, then a 409, 2 times out of 2
- Evidence: [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md)
- Retest: not seen on bc87c32, 4 out of 4

### F35: An unpaid checkout still helps show when a date closed
- From: S20
- Steps: 1. On 13 May at 08:35, connect an empty calendar. List 9 July. 2. At 09:04 start a checkout; do not pay. 3. Make the calendar busy that day; move to 09:06. 4. Press "Stop answering". 5. Move to 1 July and read `state.json`.
- Expected: as F31
- Seen: the checkout's `startedAt` is 09:04, so the date was open; the calendar's `lastRead` is 09:05. 2 times out of 2
- Evidence: [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md)
- Answered: the real checkout drops an unpaid one, seat and record, within 25 minutes (Ellis Marr, 2027-05-11)

## Charters

X01 to X05 ran on daedee1; X06 on d658402.

### X02: Marks, and two calendars on one departure (R1)
- Mission: put a taken date on sale, or lose a mark
- Time box: 40 actions; all used
- Tried: undo; failed reads; twin entries; two calendars
- Seen: F01, F05

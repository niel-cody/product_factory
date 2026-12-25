---
id: STORY-030-basis
type: test
title: Test basis for a calendar that cannot be read
status: draft
station: test-basis
owner: Sam Rivera
links: [STORY-030, PRD-002, STORY-026, DES-001, MOD-002]
sources: [stories/STORY-030-keep-dates-closed-while-a-calendar-cannot-be-read.md, prds/PRD-002-calendar-sync-for-solo-guides.md, prds/PRD-002-grill.md, models/MOD-002-calendar-closes-for-solo-guides.md, designs/PRD-002/DES-001-calendar-sync-for-solo-guides.md, factory/runs/RUN-2027-03-24-2/sam-answers.md, factory/runs/RUN-2027-03-25-1/sam-answers.md, context/glossary.md, factory/runs/RUN-2027-05-08-1/sam-answers.md]
updated: 2027-05-09
graded: pass
light: green
---

# Test basis for a calendar that cannot be read

Verdict: Amber (not run)  
Run: RUN-2027-03-25-1, cycles: 2 of 2  
Check: independent, by a fresh reader on 2027-03-25; fixes made once

## Sources and versions

Versions are `updated` dates, as some files had uncommitted changes when read on 2027-03-25.

| Source | Version |
|---|---|
| `stories/STORY-030-keep-dates-closed-while-a-calendar-cannot-be-read.md` | 2027-03-24 |
| `prds/PRD-002-calendar-sync-for-solo-guides.md` | 2027-03-25 |
| `prds/PRD-002-grill.md` | 2027-03-18 |
| `models/MOD-002-calendar-closes-for-solo-guides.md` | 2027-03-25 |
| `designs/PRD-002/DES-001-calendar-sync-for-solo-guides.md` | 2027-03-24 |
| `factory/runs/RUN-2027-03-24-2/sam-answers.md` | 2027-03-24 |
| `factory/runs/RUN-2027-03-25-1/sam-answers.md` | 2027-03-25 |
| `context/glossary.md` | 2026-12-22 |
| `factory/runs/RUN-2027-05-08-1/sam-answers.md` | 2027-05-09 |
| Screens: `calendars-read.html`, `calendars-failed.html`, `calendar-failed.html`, `message-not-read.html` | 2027-03-24, with DES-001 |

## Basis

### Claims

- C01 · must · AC1 · quoted "each stays closed until a read works or the guide removes the calendar" · breakable
- C02 · must · E2 · derived from INV-2: 1 closer until the read, then 1 - 1 = 0, so it opens at that read and not before · illustrative: the times, input
- C03 · must · E3 · derived from Rule 17: B clears, A still closes it; 2 - 1 = 1, so closed
- C04 · must not · Must hold · quoted "A failed try is never read as an empty calendar." · breakable
- C05 · must · AC2 · quoted "beside each they see when it was last read, whether the latest try worked"
- C06 · must say · AC2 · quoted "Some calendars take a few hours to show changes."
- C07 · must · AC3 · quoted "it says so, from the first failed try until one works" · breakable
- C08 · must · AC4 · quoted "When the 24 hours are up, Then the guide gets one message" · breakable
- C09 · must say · AC4 · quoted "We have not been able to read your calendar since [time]. Departures it closed stay closed, and new busy times will not close anything."
- C10 · must say · AC4 · quoted "Check the link, or close dates by hand."
- C11 · must not · AC5 · quoted "When tries go on failing, Then no other is sent for that calendar." · breakable
- C12 · must · AC5 · quoted "After a good read, a new failure of 24 hours sends a new one."
- C13 · must not · Must hold · quoted "Support sees only the site's name and when it was last read (row 1)." · critical: permission, leaves · breakable
- C14 · must · What to build · quoted "The message goes the way guides hear of a new booking today."
- C15 · must · PRD-002 Rule 20 · uncited · quoted "Departures that only that calendar kept closed reopen at once" · breakable
- C16 · must · PRD-002 Rule 28 · uncited · quoted "While a calendar cannot be read, its busy times that Waypoint holds still close it."
- C17 · must not · PRD-002 Rule 6 · uncited · quoted "the guide sees only its site's name" · shown: `message-not-read.html`, the site named, no link · critical: leaves
- C18 · must · PRD-002 Rule 7 · uncited · quoted "Waypoint deletes each busy time, and any mark on it, once it has ended." · critical: leaves
- C19 · must · AC3 · shown: `calendar-failed.html`, the notice names the calendar and when it was last read

### Conflicts

None.

### Silences

None.

### Rules in reach, not cited

C15 (AC1; STORY-031 AC2), C16 (AC1; STORY-027 AC6), C17 (AC4; STORY-026 AC4), C18 (AC1; STORY-031 AC7).

### Story parts missing

None.

## Check findings

- M1, first check: rule 7 still runs while reads fail. Settled by C18.
- M2, first check: the notice names the calendar and its last read. Settled by C19, from `calendar-failed.html`.
- Second check: no T, M, U or W items.
- Third check, by a fresh reader on 2027-03-25: two faults, no wrong expected value. Fixed once, in S07 and S12.

## Gaps

None.

## Scenarios

Waits on: STORY-026 (its read closes the departures and its list shows the calendars).

Calendar A, calendar.example.com, was last read at 14:05 on Thursday 13 May 2027. Every try since has failed, from 14:35 on, unless a row differs. Calendar B, climbs.example.org, reads well.

| Id | Claims | Gaps | Given | When | Then | Marks | Value from |
|---|---|---|---|---|---|---|---|
| S01 | C01, C04 | | A departure closed by A alone; A's link now opens a web page | Three days of failed tries pass | Departure: closed | negative, breakable | E1 |
| S02 | C02 | | Closed by A alone; at 15:00 the guide moves it clear of the busy time | The 15:05 try fails | Departure: closed | negative, breakable | E2; INV-2 |
| S03 | After S02, C01, C02 | | As S02 | A is read again | Departure: open | breakable | E2: 1 - 1 = 0 |
| S04 | C03 | | A departure closed by A and by B | B's busy time goes, and B is read | Departure: closed | negative, breakable | E3: 2 - 1 = 1 |
| S05 | C01, C15 | | A departure closed by A alone, A still failing | The guide removes A | Departure: open at once | breakable | Rules 17 and 20 |
| S06 | C05 | | A's 16:05 try failed | The guide opens connected calendars at 16:20 | Beside A: "Last read Thu 13 May, 14:05", "Latest try Did not work, 16:05" | | E4; `calendars-failed.html` |
| S07 | C05 | | As S06; B was read at 16:05 | As S06 | Beside B: "Last read Thu 13 May, 16:05", "Latest try Worked" | negative | E4 |
| S08 | C06 | | As S06 | As S06 | "Some calendars take a few hours to show changes." shows beside each: 2 times | | AC2 |
| S09 | C07, C19 | | A's first failed try was at 14:35 | The guide opens the guide calendar at 14:36 | "We could not read calendar.example.com. Last read Thu 13 May, 14:05." | breakable | `calendar-failed.html`; 14:05 + 30 minutes |
| S10 | C07 | | A has failed for two hours, and the notice shows | A try works | Notices on the guide calendar: 0 (was 1) | negative, breakable | E9 |
| S11 | C08 | | A still failing | 13:35 on Friday 14 May | Messages sent: 0 | negative, breakable | E5: 23 hours 30 minutes |
| S12 | C08, C09, C10, C17 | | A still failing | 14:05 on Friday 14 May | (a) One message, in AC4's words, with "since Thu 13 May, 14:05". (b) It names calendar.example.com; link shown: 0 | leaves, breakable | E6; `message-not-read.html` |
| S13 | After S12, C11 | | Messages sent: 1 | 14:05 on Saturday 15 May, still failing | Messages sent: 1 | negative, breakable | E7 |
| S14 | After S13, C12 | | A is read at 10:05 on Sunday 16 May, then fails | 10:05 on Monday 17 May | Messages sent: 2 (was 1) | | E8 |
| S15 | C13 | | As S06 | A support agent views the guide's calendars | Beside A: its site's name and last read only, no failed try | permission, leaves, negative, breakable | Row 1 |
| S16 | C01, C04 | | A departure on Sat 15 May, 08:30 to 16:30, closed by A alone, whose one entry is 12:00 to 14:00. After the 14:05 read, that entry's start and end become "2027-05-15 12:00" and "2027-05-15 14:00", which is no calendar's form | The 14:35 try runs | Departure: closed | negative, breakable, BUG-002 | AC1; Rule 17; Must hold |

## Not covered

- E9's second half, that no message was sent: it fails only when S11 fails.
- C14, how the message travels: as a new booking's does today. Ellis Marr checks it while running S12.
- C16, listing or changing a departure while reads fail: covered by STORY-027-basis S13.
- C18, deleting ended busy times while reads fail: covered by STORY-031-basis S13.
- How often calendars are read: not touched. Covered by STORY-026-basis S06.
- A link that never worked: handed to STORY-026 (Out of scope).
- A message sooner than 24 hours: not planned (Out of scope).

## Hand-off

### Claims checked and open items

19 claims; no wrong expected value on the independent check, and its faults fixed once. Open: none.

### Gaps

0 gaps.

### For the owner

Nothing to answer.

### Scenarios

15 scenarios, all with real values today, 0 held.

Added from bugs, approved by Sam Rivera on 2027-05-09: S16.

### Not covered

7 lines, each with its home: see Not covered.

### What was written

`tests/STORY-030-basis.md`; in `factory/runs/RUN-2027-03-25-1/`: `check-STORY-030-1.md`, `check-STORY-030-2.md`, `check-STORY-030-3.md`. Nothing outside the workspace.

### Contract

- **Baseline:** 5 criteria and 9 example rows; 19 claims, 16 with a scenario.
- **Trade-off:** none held. What rides on other stories is under Not covered.
- **Confidence:** medium (0.6). The rules are plain and a fresh reader checked it, but nobody has re-read the fixes.
- **Check date:** 2027-05-05, or when the results file is written if sooner. Read then: bugs that trace to the story or PRD, by lens.

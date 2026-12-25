---
id: STORY-029
type: story
title: Find the closes a calendar should not have made
status: approved
station: build
owner: Sam Rivera
links: [PRD-002, STORY-026, STORY-027, STORY-028, DEC-008, DEC-059, DES-001, MOD-002]
sources: [prds/PRD-002-calendar-sync-for-solo-guides.md, designs/PRD-002/DES-001-calendar-sync-for-solo-guides.md, models/MOD-002-calendar-closes-for-solo-guides.md, decisions/DEC-059-guide-marks-own-booking.md, factory/runs/RUN-2027-03-24-2/sam-answers.md, factory/runs/RUN-2027-03-25-1/sam-answers.md, signals/2027-03-24-engineering-sizes-for-six-stories.md]
updated: 2027-05-06
graded: pass
light: green
---

# Find the closes a calendar should not have made

## Story

As PER-001, the solo guide, I want to say a busy time is only my copy of a Waypoint booking, so that the date goes back on sale.

Size: M, about five days.

## Acceptance criteria

- [x] @STORY-029 @AC1 Given a clash, When the guide, told that marking puts the departure back on sale, chooses "This is my Waypoint booking", Then Waypoint ignores that entry for that departure, and the next read reopens it if nothing else closes it. (PRD-002: Rule 24)
- [x] @STORY-029 @AC2 Given a departure closed by two entries, When the guide marks one, Then it stays closed: each entry needs its own mark. (PRD-002: Rule 24)
- [x] @STORY-029 @AC3 Given a marked entry, When the guide undoes the mark, Then the entry counts again, and closes the departure at the next read if it had opened. (PRD-002: Rule 24)
- [x] @STORY-029 @AC4 Given a marked entry, When its start or end changes, Then it counts again until marked afresh. (PRD-002: Rule 24, D1)
- [x] @STORY-029 @AC5 Given the pilot, When a guide's calendars close an open departure, Then their count rises by one. If only tentative times held it and none became firm, a second count rises. (PRD-002: Rule 23, D17)
- [x] @STORY-029 @AC6 Given a counted close, When every busy time behind it is marked, Then it leaves both counts. If a mark is undone or its entry's times change, it returns, counted once. When a busy time ends, the close keeps its place. (PRD-002: Rule 23)
- [x] @STORY-029 @AC7 Given the pilot's counts, When Sam Rivera reads them, Then they see both for each guide, without dates or times, and whether, for all pilot guides together, the second tops one in ten of the first. (PRD-002: Rules 23 and 29; DEC-008)
- [x] @STORY-029 @AC8 Given the pilot, When a departure closes, Then its booking records keep the time it closed. Times and counts outlast a removed calendar, and go by 30 June 2027. (PRD-002: Rule 29)

## Examples

E1 to E5 use a 09:00 to 13:00 departure with one booking. INV rows: MOD-002.

| ID | AC | Given | When | Then | Source |
|---|---|---|---|---|---|
| E1 | AC1 | Busy 09:00 to 13:00, the copied booking | Marked | Open after the next read | INV-3 |
| E2 | AC1 | Busy 09:00 to 14:00, also over a 13:30 departure | Marked for the first | First opens, second closed | INV-3 |
| E3 | AC2 | E1's entry, marked, and a private client's, same hours | The next read | Closed | INV-3 |
| E4 | AC3 | Open after E1 | The mark is undone | Closed at the next read | INV-3 |
| E5 | AC4 | Marked | The entry moves to 09:30 to 13:30 | Closed at the next read | INV-3 |
| E6 | AC5 | A tentative and a firm time close it together | Both go | One close, none for nothing | INV-6 |
| E7 | AC7 | All guides: 40 closes, 4 for nothing | Read | 4 / 40 = 0.10: not above | INV-6 |
| E8 | AC6, AC7 | All guides: 100 closes, 60 marked, 8 for nothing | Read | 8 / 40 = 0.20: above | INV-6 |
| E9 | AC8 | Three closes in May | Calendar removed on 1 June | Three times kept to 30 June | INV-7 |
| E10 | AC6 | Two busy times made one close | One is marked | Still counted | Rule 23 |
| E11 | AC6 | E1's close, marked and reopened: 0 counted | The mark is undone, and the next read closes it | 1 counted | `sam-answers.md` |

## Out of scope

- The clash list and message: STORY-028.
- Deleting a mark: STORY-031.

## Open questions

None.

## Build brief

**What to build.** The mark and its undo (`clash-one-marked.html`, `clash-marked.html`, `clash-changed.html`), the two counts, and the closing time on booking records.

**Must hold.**
- A mark never opens a departure itself. Only a good read or a removal does (D12).
- Build the counts and closing times first (Order 2).

**Tests to write first.**
- Unit, AC1, AC2 and AC4: closers left. Fails if E3 or E5 opens.
- Unit, AC5 to AC7: the counts. Fails if E6 counts for nothing, E8 gives 0.08, or E11 gives 2.
- Integration, AC8: what is kept. Fails if E9 loses a time.
- End to end, AC1 and AC3: mark, reopen, undo. Fails if E4 stays open.

**Do not touch.** Bookings.

**Done.** Sam Rivera and Ellis Marr approve the tests before the build. All pass in the build checks, then Ellis Marr signs off.

## Build

Built in [`build/`](../build/README.md), commit daedee1, checked by a second session from a clean copy on 2027-05-06: 16 of 16.
Notes: [build notes](../factory/runs/RUN-2027-03-26-1/build-STORY-029.md).

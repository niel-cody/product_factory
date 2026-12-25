---
id: STORY-027
type: story
title: Reopen a departure when the calendar frees
status: approved
station: build
owner: Sam Rivera
links: [PRD-002, STORY-026, DES-001, MOD-002]
sources: [prds/PRD-002-calendar-sync-for-solo-guides.md, designs/PRD-002/DES-001-calendar-sync-for-solo-guides.md, models/MOD-002-calendar-closes-for-solo-guides.md, factory/runs/RUN-2027-03-24-2/sam-answers.md, factory/runs/RUN-2027-03-25-1/sam-answers.md, signals/2027-03-24-engineering-sizes-for-six-stories.md]
updated: 2027-05-06
graded: pass
light: green
---

# Reopen a departure when the calendar frees

## Story

As PER-001, the solo guide, I want a departure to follow my calendar when plans change, so that freed dates go back on sale.

Size: M, about four days.

## Acceptance criteria

- [x] @STORY-027 @AC1 Given a departure closed only by calendars, When a read finds no connected calendar busy at that time, Then it reopens by itself. (PRD-002: Rule 16)
- [x] @STORY-027 @AC2 Given a departure also closed by hand, When the calendars free, Then it stays closed until the guide reopens it. (PRD-002: Rule 16)
- [x] @STORY-027 @AC3 Given a departure closed only by calendars and still busy, When the guide or anyone else tries to reopen it, Then it stays closed and they read "This time is busy in [each busy calendar]. Change it there first. It then opens by itself." (PRD-002: Rule 15, row 2)
- [x] @STORY-027 @AC4 Given the same departure, also closed by hand, When anyone tries to reopen it, Then it stays closed and AC3's last sentence is left out. (PRD-002: Rule 15, D13)
- [x] @STORY-027 @AC5 Given a departure just listed, or given a new date, start time, length or meeting point, When the next read runs, Then it closes if a busy time overlaps it, or reopens if only a calendar closed it and none is busy then. Until then, pressing Reopen on a date now clear shows "We check it by [time]." (PRD-002: Rule 28)
- [x] @STORY-027 @AC6 Given a calendar that cannot be read, When the guide lists or changes a departure, Then busy times already held still close it at the next try. (PRD-002: Rule 28, D18)
- [x] @STORY-027 @AC7 Given a guide with a connected calendar, When they open the guide calendar, Then they read "Taken a booking by phone? Close the date here now, and put it in your own calendar too." (PRD-002: Rule 21)

## Examples

E1 to E6 use one departure, 08:30 to 16:30 on 18 May 2027, busy 10:00 to 12:00 (DES-001). INV rows: MOD-002.

| ID | AC | Given | When | Then | Source |
|---|---|---|---|---|---|
| E1 | AC1 | Closed by one calendar | The guide deletes the busy time | Open after the next read | Rule 16 |
| E2 | AC1 | Closed by calendars A and B | The guide clears A only | Closed | INV-2 |
| E3 | AC2 | Closed by a calendar and by hand | The busy time goes | Closed | INV-2 |
| E4 | AC3 | Closed by calendar.example.com | The guide presses Reopen | Closed, naming calendar.example.com | `departure-reopen-refused.html` |
| E5 | AC3 | Closed by two calendars on one site | The guide presses Reopen | Closed, naming both by number | Rules 6 and 15 |
| E6 | AC4 | Closed by a calendar and by hand | The guide presses Reopen | Closed, no "It then opens by itself." | Rule 15 |
| E7 | AC5 | 09:00 to 16:00, open, busy 07:30 to 09:00 | The start moves to 08:30 | Open until the next read, then closed | `departure-changed.html` |
| E8 | AC5 | Closed, busy 09:00 to 13:00 | The start moves to 13:00 | Open after the next read | Rules 11 and 28; illustrative |
| E9 | AC6 | Busy 09:00 to 13:00 held, reads failing | A 09:00 to 13:00 departure is listed | Closed at the next try | INV-1 |
| E10 | AC3 | Closed by a calendar | A support agent tries, with no button | Closed, with AC3's words | Row 2 |

## Out of scope

- Marking a clash as the guide's: STORY-029.
- What a failed read keeps closed: STORY-030.
- Removing a calendar: STORY-031.

## Open questions

None.

## Build brief

**What to build.** After every try, work out what still closes each departure. Screens: `departure-reopen-refused.html`, `calendar-reopened.html` and `departure-changed.html`. Each open date has a Close control, which closes by hand as today. Support gets no Reopen button.

**Must hold.**
- Lifting a hand close never lifts a calendar's, or the reverse (D13).

**Tests to write first.**
- Unit, AC1 and AC2: what still closes it. Fails if E2 or E3 opens.
- Integration, AC3 and AC4: every way to reopen is refused. Fails if E5 names one calendar, E6 promises to open, or E10 opens.
- Integration, AC5 and AC6: changes. Fails if E7 or E9 stays open.
- End to end, AC1 and AC7: Fails if E1 stays closed or lacks the phone line.

**Do not touch.** Closing by hand.

**Done.** Sam Rivera and Ellis Marr approve the tests before the build. All pass, then Ellis Marr signs off.

## Build

Built in [`build/`](../build/README.md), commit daedee1, checked by a second session from a clean copy on 2027-05-06: 15 of 15.
Notes: [build notes](../factory/runs/RUN-2027-03-26-1/build-STORY-027.md).

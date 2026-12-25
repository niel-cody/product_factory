---
id: STORY-026
type: story
title: Connect a calendar so busy times close departures
status: approved
station: build
owner: Sam Rivera
links: [PRD-002, DES-001, MOD-002]
sources: [prds/PRD-002-calendar-sync-for-solo-guides.md, designs/PRD-002/DES-001-calendar-sync-for-solo-guides.md, models/MOD-002-calendar-closes-for-solo-guides.md, factory/runs/RUN-2027-03-24-2/sam-answers.md, factory/runs/RUN-2027-03-25-1/sam-answers.md, signals/2027-03-24-engineering-sizes-for-six-stories.md]
updated: 2027-05-06
graded: pass
light: green
---

# Connect a calendar so busy times close departures

## Story

As PER-001, the solo guide, I want to connect my calendar, so that its busy times close my departures.

Size: M, about five days.

## Acceptance criteria

- [x] @STORY-026 @AC1 Given a solo guide, When they open their guide calendar, Then only invited ones can connect a calendar, until the July decision. The listing form never asks. (PRD-002: Rules 1 and 2)
- [x] @STORY-026 @AC2 Given an invited guide, When the connect screen opens, Then they read first: "We keep two things. Your calendar's link, when you are busy, which times are tentative and which you mark as Waypoint bookings: until each time ends, or you remove the calendar. How often and when your calendar closes a departure, and how often only for a tentative time: until 30 June 2027, even if you remove it." (PRD-002: Rule 4)
- [x] @STORY-026 @AC3 Given a link Waypoint cannot read, When the guide connects it, Then Waypoint refuses it at once, says why and saves nothing. If it opens nothing, they read "We could not open that link. Check it and try again." (PRD-002: Rule 3)
- [x] @STORY-026 @AC4 Given a readable link, When the guide connects it, Then Waypoint reads it at once and every 30 minutes. The guide sees its site's name, numbered if shared, and can add more. (PRD-002: Rules 2, 6 and 8)
- [x] @STORY-026 @AC5 Given a guide's open departures, When a read finds a busy time, tentative and all-day included, Then only those it overlaps close. (PRD-002: Rules 9 and 10)
- [x] @STORY-026 @AC6 Given an open departure, When a busy time only touches it, Then it stays open. (PRD-002: Rule 11)
- [x] @STORY-026 @AC7 Given a busy time, When it is compared, Then time zones are converted. All-day times, and any with no zone, take the meeting point's local time. (PRD-002: Rule 12)
- [x] @STORY-026 @AC8 Given a departure a calendar closed, When it is viewed, Then the guide sees the busy times, support only "Busy (connected calendar)", and no event title, description, place or guest is ever stored or shown. (PRD-002: Rule 5, row 3)

## Examples

Each Open row uses one Chamonix departure, 09:00 to 13:00 on 12 June 2027. INV rows: MOD-002.

| ID | AC | Given | When | Then | Source |
|---|---|---|---|---|---|
| E1 | AC3 | A link to a web page | Connected | Refused, nothing saved | `connect-refused.html` |
| E2 | AC3 | A link opening nothing | Connected | AC3's words | `sam-answers.md`, 1 |
| E3 | AC4 | Two calendars on one site | Connected | Its name, numbered 1 and 2 | Rule 6; illustrative |
| E4 | AC5 | Open | Busy 12:59 to 15:00, tentative | Closed | Rule 9; illustrative |
| E5 | AC6 | Open | Busy 07:00 to 09:00 | Open | Rule 11; illustrative |
| E6 | AC6 | Open | Busy 13:00 to 15:00 | Open | Rule 11; illustrative |
| E7 | AC7 | Open | Busy 12:00 to 14:00, London | Open: 13:00 to 15:00 there | INV-1 |
| E8 | AC5, AC7 | Open | Busy all day on 12 June | Closed | INV-1 |
| E9 | AC7 | Open | Busy 12:00 to 14:00, no zone | Closed | Rule 12; illustrative |
| E10 | AC8 | Open | Busy 10:00 to 11:00, titled "Dentist" | Closed, no title stored | Rule 5; illustrative |
| E11 | AC5 | A trip of 12 to 14 June | Busy 19:00 to 21:00 on 14 June | Closed: ends midnight | INV-1 |
| E12 | AC1 | Not invited | Opens the guide calendar | No offer | Rule 2 |
| E13 | AC5 | Open | Marked free, 10:00 to 11:00 | Open | Basis G01 |
| E14 | AC5 | Open | Weekly from 5 June, 09:00 to 13:00 | Closed | Basis G01 |

## Out of scope

- Reopening, changed departures: STORY-027.
- Clashes: STORY-028.
- Marks, counts, closing times: STORY-029.
- Failed reads: STORY-030.
- Removal, deletion, permissions: STORY-031.

## Open questions

None.

## Build brief

**What to build.** The read first, on test calendars, then `calendar-first.html`, `connect-form.html`, `connect-refused.html`, `connect-empty.html` and `calendar-closed.html`.

**Must hold.**
- The link is never shown again or logged (Rule 6).
- Outside this size: link storage, 30-minute reads.

**Tests to write first.**
- Unit, AC5 to AC7: overlap. Fails if E4 or E14 stays open, or E5 or E13 closes.
- Integration, AC1, AC3, AC4, AC8: storage and access. Fails if E1's link or E10's title is stored, or E12 connects.
- End to end, AC2, AC4, AC5: Fails if E8 stays open.

**Do not touch.** The listing form and checkout.

**Done.** Sam Rivera and Ellis Marr approve the tests before the build. All pass, then Ellis Marr signs off.

## Build

Built in [`build/`](../build/README.md), commit daedee1, checked by a second session from a clean copy on 2027-05-06: 16 of 16.
Notes: [build notes](../factory/runs/RUN-2027-03-26-1/build-STORY-026.md).

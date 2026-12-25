---
id: STORY-030
type: story
title: Keep dates closed while a calendar cannot be read
status: approved
station: build
owner: Sam Rivera
links: [PRD-002, STORY-026, DES-001, MOD-002]
sources: [prds/PRD-002-calendar-sync-for-solo-guides.md, designs/PRD-002/DES-001-calendar-sync-for-solo-guides.md, models/MOD-002-calendar-closes-for-solo-guides.md, factory/runs/RUN-2027-03-24-2/sam-answers.md, signals/2027-03-24-engineering-sizes-for-six-stories.md]
updated: 2027-05-06
graded: pass
light: green
---

# Keep dates closed while a calendar cannot be read

## Story

As PER-001, the solo guide, I want to know when Waypoint has stopped reading my calendar, so that I can close dates by hand until it works.

Size: M, about three days.

## Acceptance criteria

- [x] @STORY-030 @AC1 Given departures a calendar closed, When that calendar cannot be read, Then each stays closed until a read works or the guide removes the calendar. (PRD-002: Rule 17)
- [x] @STORY-030 @AC2 Given connected calendars, When the guide looks at them, Then beside each they see when it was last read, whether the latest try worked, and "Some calendars take a few hours to show changes." (PRD-002: Rule 18)
- [x] @STORY-030 @AC3 Given a calendar whose latest try failed, When the guide opens the guide calendar, Then it says so, from the first failed try until one works. (PRD-002: Rule 18)
- [x] @STORY-030 @AC4 Given a calendar not read for 24 hours, When the 24 hours are up, Then the guide gets one message: "We have not been able to read your calendar since [time]. Departures it closed stay closed, and new busy times will not close anything. Check the link, or close dates by hand." (PRD-002: Rule 19)
- [x] @STORY-030 @AC5 Given that message has gone, When tries go on failing, Then no other is sent for that calendar. After a good read, a new failure of 24 hours sends a new one. (PRD-002: Rule 19)

## Examples

Calendar A was last read at 14:05 on Thursday 13 May 2027 (`message-not-read.html`). Waypoint tries every 30 minutes.

| ID | AC | Given | When | Then | Source |
|---|---|---|---|---|---|
| E1 | AC1 | A departure closed by A | A fails for three days | Closed throughout | Rule 17; length illustrative |
| E2 | AC1 | Closed by A, moved clear of the busy time while A fails | A is read again | Closed until that read, then open | MOD-002 INV-2 |
| E3 | AC1 | Closed by A and by calendar B | B clears while A fails | Closed | Rule 17 |
| E4 | AC2, AC3 | A failed at 16:05, B was read at 16:05 | The guide looks at 16:20 | A: last read 14:05, latest try did not work. B: worked | `calendars-failed.html` |
| E5 | AC4 | A still failing | 13:35 on Friday 14 May: 23 hours 30 minutes | No message | Rule 19; time calculated |
| E6 | AC4 | A still failing | 14:05 on Friday 14 May: 24 hours | One message | `message-not-read.html` |
| E7 | AC5 | E6's message sent | 14:05 on Saturday 15 May, still failing | No message | Rule 19; time illustrative |
| E8 | AC5 | Read at 10:05 on Sunday 16 May, then failing | 10:05 on Monday 17 May | A second message | Rule 19; times illustrative |
| E9 | AC3 | A failing for two hours | A read works | The notice goes, and no message was sent | Rules 18 and 19; length illustrative |

## Out of scope

- Closing a listed or changed departure from the busy times already held: STORY-027.
- Refusing a link that never worked: STORY-026.
- Removing a calendar: STORY-031.
- A message sooner than 24 hours: not planned, as most failures mend within two.

## Open questions

None.

## Build brief

**What to build.** For each calendar, show the last good read and the latest try on the connected calendars page (`calendars-read.html`, `calendars-failed.html`) and a notice on the guide calendar (`calendar-failed.html`). The message goes the way guides hear of a new booking today.

**Must hold.**
- A failed try is never read as an empty calendar. That would put every date back on sale (Rule 17).
- Support sees only the site's name and when it was last read (row 1).

**Tests to write first.**
- Integration, AC1: failed tries lift nothing. Fails if E2 opens early or E3 opens.
- Unit, AC4 and AC5: when a message is due. Fails if E5 or E7 sends one, or E8 does not.
- Integration, AC2: each calendar shows its own state. Fails if E4 shows B as failing.
- End to end, AC3: a failed try shows on the guide calendar, and a good one clears it. Fails if E9's notice stays.

**Do not touch.** How often calendars are read.

**Done.** Sam Rivera and Ellis Marr approve the tests before the build. All pass in the build checks, then Ellis Marr signs off.

## Build

Built in [`build/`](../build/README.md), commit daedee1, checked by a second session from a clean copy on 2027-05-06: 15 of 15.
Notes: [build notes](../factory/runs/RUN-2027-03-26-1/build-STORY-030.md).

---
id: STORY-031
type: story
title: Remove a calendar after seeing what reopens
status: approved
station: build
owner: Sam Rivera
links: [PRD-002, STORY-026, STORY-027, DEC-061, DES-001, MOD-002]
sources: [prds/PRD-002-calendar-sync-for-solo-guides.md, designs/PRD-002/DES-001-calendar-sync-for-solo-guides.md, models/MOD-002-calendar-closes-for-solo-guides.md, decisions/DEC-061-second-guide-ends-sync.md, factory/runs/RUN-2027-03-24-2/sam-answers.md, factory/runs/RUN-2027-03-25-1/sam-answers.md, signals/2027-03-24-engineering-sizes-for-six-stories.md]
updated: 2027-05-06
graded: pass
light: green
---

# Remove a calendar after seeing what reopens

## Story

As PER-001, the solo guide, I want to see which dates go back on sale before I disconnect a calendar, so that I can close any I cannot run.

Size: M, about four days.

## Acceptance criteria

- [x] @STORY-031 @AC1 Given a connected calendar, When the guide starts to remove it, Then they see every departure that will reopen, and can close any by hand or keep the calendar. (PRD-002: Rule 26)
- [x] @STORY-031 @AC2 Given that list, When the guide removes the calendar, Then its link, busy times and the guide's marks on them are deleted, and departures only it kept closed reopen at once. (PRD-002: Rule 20)
- [x] @STORY-031 @AC3 Given a departure also closed by hand, or by another connected calendar, When the first calendar is removed, Then it stays closed. (PRD-002: Rule 20)
- [x] @STORY-031 @AC4 Given a connected guide adding a second guide, When they start, Then they read "If you add a second guide, calendar sync stops and these departures go back on sale: [list]. Close any you cannot run, or go back." (PRD-002: Rule 27)
- [x] @STORY-031 @AC5 Given that warning, When the guide goes on, Then all their calendars are removed before the second guide is added. If they go back, nothing changes. (PRD-002: Rule 27)
- [x] @STORY-031 @AC6 Given anyone but the guide, support included, When they try to connect or remove a calendar, Then nothing changes and they read "Only the guide can connect or remove this calendar." (PRD-002: row 1)
- [x] @STORY-031 @AC7 Given a busy time that has ended, When its end passes, Then Waypoint deletes it and any mark on it, whether or not the calendar can still be read. (PRD-002: Rule 7)

## Examples

The guide has calendars A and B. INV rows: MOD-002.

| ID | AC | Given | When | Then | Source |
|---|---|---|---|---|---|
| E1 | AC1 | A alone closes 15, 22 and 25 May; A and B close 31 May; 20 May is closed by hand | The guide starts to remove A | 15, 22 and 25 May listed as reopening | `calendar-remove.html` |
| E2 | AC1, AC2 | E1, with 15 May ticked to close by hand | A is removed | 22 and 25 May open at once, 15 May closed | `calendar-remove.html` |
| E3 | AC3 | E1 | A is removed | 20 and 31 May closed | `calendar-remove.html` |
| E4 | AC1 | E1 | The guide keeps the calendar | Nothing changes | Rule 26 |
| E5 | AC4, AC5 | E1's closes, both calendars connected | A second guide is added | 15, 22, 25 and 31 May listed, calendars removed, guide added | `second-guide.html` |
| E6 | AC2 | A holds 5 busy times, one marked; B holds 4 | A is removed | 9 - 5 = 4 held; A's link and mark gone | INV-7 |
| E7 | AC7 | A holds 5, and cannot be read for three days | 2 of them end | 5 - 2 = 3 held | INV-7 |
| E8 | AC7 | A busy time ends at 14:00 | 13:59, then 14:00 passes | Held, then deleted | Rule 7; illustrative |
| E9 | AC6 | A support agent | Tries to remove A | Refused | `support-refused.html` |

## Out of scope

- Reopening after a read: STORY-027.
- Pilot counts and closing times: STORY-029.
- Ending sync for everyone: not planned before the July decision (Order 4).

## Open questions

None.

## Build brief

**What to build.** One list of what will reopen, before a removal (`calendar-remove.html`, `calendar-removed.html`) and a second guide (`second-guide.html`, `second-guide-stopped.html`). Support's view is `support-refused.html`.

**Must hold.**
- The list matches what reopens, even if a read lands in between (Rule 26).
- No account ever has two guides and a connected calendar (Rule 27, DEC-061).
- A deleted link leaves no copy, logs included (Rules 6 and 20). Backups may hold it until they expire, but no restore brings it back.

**Tests to write first.**
- Unit, AC1 and AC3: the list. Fails if E1 lists 20 or 31 May.
- Integration, AC2 and AC7: what is deleted. Fails if E6 keeps A's time, link or mark, or E7 holds 5.
- Integration, AC4 to AC6: order, permission. Fails if E5 adds the guide first, or E9 removes a calendar.
- End to end, AC1 and AC2. Fails if E2's 15 May opens.

**Do not touch.** Adding a guide with no calendar connected.

**Done.** Sam Rivera and Ellis Marr approve the tests before the build. All pass in the build checks, then Ellis Marr signs off.

## Build

Built in [`build/`](../build/README.md), commit daedee1, checked by a second session from a clean copy on 2027-05-06: 15 of 15.
Notes: [build notes](../factory/runs/RUN-2027-03-26-1/build-STORY-031.md).

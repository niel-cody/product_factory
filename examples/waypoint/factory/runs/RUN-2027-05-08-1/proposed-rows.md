---
id: RUN-2027-05-08-1-proposed-rows
type: run
title: Test rows proposed for the twelve bugs
status: draft
station: verify
owner: Sam Rivera
links: [PRD-002, STORY-026, STORY-027, STORY-028, STORY-029, STORY-030, STORY-031]
sources: [factory/runs/RUN-2027-05-08-1/sam-answers.md, tests/REL-001-verdict.md, tests/REV-006-accessibility.md, prds/PRD-002-calendar-sync-for-solo-guides.md, designs/PRD-002/traveller-paid.html, tests/STORY-026-basis.md, tests/STORY-027-basis.md, tests/STORY-028-basis.md, tests/STORY-029-basis.md, tests/STORY-030-basis.md, tests/STORY-031-basis.md]
updated: 2027-05-09
graded: none
light: amber
---

# Test rows proposed for the twelve bugs

Fourteen new rows and one changed row. No basis has been edited: each waits for Sam Rivera's yes. Two bugs need two rows, and the reason is given.

`proposed` comes off a row when it is agreed.

## One question first

**Should a mark also drop when one entry replaces another at the same hours?** Robin deletes a marked entry, and adds a private client at the same hours before the next read. The number of entries is 1 before and 1 after, so the agreed rule keeps the mark, and the taken day goes on sale. Without the code, Waypoint cannot see the swap.

- **A:** accept it for the pilot, and tell guides to undo the mark first.
- **B:** keep something that tells entries apart, which was turned down on 8 May.

Recommended: A. The swap has to fall between two reads, 30 minutes apart. Doing nothing: the gap is there and nobody has agreed to it. No row below tests it.

## New rows

### STORY-026

New claim C38 · must · PRD-002 Rule 5 · quoted "Waypoint keeps the start and end of each busy time, whether it is marked tentative, and the guide's own mark under rule 24" · critical: leaves · breakable

| Id | Claims | Gaps | Given | When | Then | Marks | Value from |
|---|---|---|---|---|---|---|---|
| S18 | C12 | | The departure open; an entry 13:30 to 14:30 in "Customized Time Zone", which the calendar file defines as 3 hours ahead of UTC | The read runs | Departure: Closed | breakable, proposed, BUG-003 | Rule 12: 13:30 - 3 hours + 2 hours = 12:30 in Chamonix, before 13:00 |
| S19 | C10, C37 | G01 | The departure open; an entry first on 11 June, 10:00 to 10:30 Chamonix time, repeating every hour with no end | The read runs | Departure: Closed | breakable, proposed, BUG-004 | Rule 9; G01: 11 June 10:00 + 24 hours = 12 June 10:00 |
| S20 | C38 | | A calendar with one entry, 10:00 to 11:00, tentative, with a title, a hidden id and a guest; no mark | The read runs, and Ellis Marr looks at what is stored for that busy time | Details that came from the entry: its start, its end and that it is tentative, and no others | leaves, negative, breakable, proposed, BUG-008 | Rule 5; Sam Rivera, 2027-05-08 |

### STORY-027

New claims: C31 · must · WCAG 2.2, 3.3.1 · a refused field is named in words · breakable. C32 · must · WCAG 2.2, 2.4.2 · a page's title says what it is about · breakable.

| Id | Claims | Gaps | Given | When | Then | Marks | Value from |
|---|---|---|---|---|---|---|---|
| S18 | C31 | | Wed 12 May 2027; the "List a departure" form filled in, with the date 1 May 2027 | The guide presses List it | (a) The Date field is marked as wrong, with an error that says "date". (b) Departures listed: no more than before | negative, breakable, proposed, BUG-011 | WCAG 2.2, 3.3.1; Sam Rivera, 2027-05-08 |
| S19 | C32 | | Two Crib Goch departures, on Sat 15 May and Tue 18 May | The guide opens each page | Page titles: one holds "Sat 15 May", the other "Tue 18 May" | breakable, proposed, BUG-012 | WCAG 2.2, 2.4.2; Sam Rivera, 2027-05-08 |

### STORY-028

New claim C31 · must · DES-001 · shown: `traveller-paid.html`, a "Message your guide" button

| Id | Claims | Gaps | Given | When | Then | Marks | Value from |
|---|---|---|---|---|---|---|---|
| S20 | C31 | | A traveller has paid for a held seat after the departure closed; the guide is Robin Ashdown | On the confirmation page, they press "Message your guide" | A page opens for a message to Robin Ashdown | proposed, BUG-006 | `traveller-paid.html` |

### STORY-029

New claim C24 · must · Sam Rivera, 2027-05-08 · quoted "If the number of entries at those hours changes, drop the marks there." · breakable

| Id | Claims | Gaps | Given | When | Then | Marks | Value from |
|---|---|---|---|---|---|---|---|
| S19 | C08 | | D closed by X, and the clash list open, showing 09:00 to 13:00. X then moves to 10:00 to 11:00, and a read runs | On the open page, the guide presses "This is my Waypoint booking"; the next read runs | D: Closed (was Closed) | negative, breakable, proposed, BUG-001 | AC4; DEC-059: the guide was not asked about 10:00 to 11:00, so 1 - 0 = 1 |
| S20 | C16 | | Connecting a calendar closed three departures in May; it is still connected | 1 July comes | Departures whose closing time can be found in the stored data: 0 (was 3) | leaves, negative, breakable, proposed, BUG-005 | AC8; Rule 29 |
| S21 | C24 | | X and Y, both 09:00 to 13:00 and both marked; D open | The guide deletes Y, and the next read runs | D: Closed (was Open) | negative, breakable, proposed, BUG-008 | Sam Rivera, 2027-05-08: 2 entries become 1, so marks there are 0, and 1 - 0 = 1 |
| S22 | C09 | | D closed by calendar A, connected first; B, connected second, has nothing. Closes: 1 | A clears, B becomes busy 09:00 to 13:00, and the next read of both runs | Closes: 1 (was 1) | negative, breakable, proposed, BUG-009 | AC5; Sam Rivera, 2027-05-08: "it is one close" |

BUG-008 has two rows, S20 in STORY-026 and S21 here. One shows the code is gone. The other shows marks are safe without it.

### STORY-030

| Id | Claims | Gaps | Given | When | Then | Marks | Value from |
|---|---|---|---|---|---|---|---|
| S16 | C01, C04 | | A departure on Sat 15 May, 08:30 to 16:30, closed by A alone, whose one entry is 12:00 to 14:00. After the 14:05 read, that entry's start and end become "2027-05-15 12:00" and "2027-05-15 14:00", which is no calendar's form | The 14:35 try runs | Departure: closed | negative, breakable, proposed, BUG-002 | AC1; Rule 17; Must hold |

### STORY-031

New claim C21 · must not · WCAG 2.2, 3.3.4 · nothing is deleted until the guide chooses to · breakable

| Id | Claims | Gaps | Given | When | Then | Marks | Value from |
|---|---|---|---|---|---|---|---|
| S17 | C11 | | The start, with S01's list on screen. In another tab the guide moves the 15 May departure to 5 June, when A is not busy | The guide presses Remove on the open list | (a) Calendars connected: 2 (was 2). (b) The list shows again, with 5 June in place of 15 May | negative, breakable, proposed, BUG-007 | Must hold; Rule 26 |
| S18 | C21 | | The start, with S01's list on screen and the keyboard on "Close Sat 15 May by hand" | The guide presses Enter | Calendars connected: 2 (was 2) | negative, breakable, proposed, BUG-010 | WCAG 2.2, 3.3.4; Sam Rivera, 2027-05-08 |
| S19 | C21 | | The start, with S08's warning on screen and the keyboard on "Close Sat 15 May by hand" | The guide presses Enter | Calendars connected: 2 (was 2) | negative, breakable, proposed, BUG-010 | As S18 |

BUG-010 has two rows because it is on two pages, and one page can be fixed without the other.

## One approved row to change

STORY-029 S05, example E3. The result stays Closed, but its sum rests on telling X from Y, which Waypoint will no longer do.

| | Given | Value from |
|---|---|---|
| Before | X marked; a private client's entry Y, also 09:00 to 13:00, not marked | E3: 2 - 1 = 1 |
| After | X marked, D open; the guide then adds a private client's entry Y, also 09:00 to 13:00 | E3; Sam Rivera, 2027-05-08: 1 entry becomes 2, so marks there are 0, and 2 - 0 = 2 |

No other approved row contradicts the answers. The swap contradicts none: no row has one calendar clear as another turns busy.

## Values I had to choose

| Row | Chosen | Why it needs a look |
|---|---|---|
| STORY-027 S18 | The error says "date", beside the Date field | The standard asks for the field to be named, not for these words. The exact words are open |
| STORY-027 S19 | The day and date in the title, as "Sat 15 May" | The design's heading has no date, so the design changes too |
| STORY-028 S20 | The button opens a page for a message to the guide | The design draws the button, not where it leads |
| STORY-030 S16 | The one entry is unreadable, so the date stays closed | Nothing says what happens when one entry is good and another is not |
| STORY-031 S18, S19 | Enter removes nothing | Whether Enter ticks the box or does nothing is open |

Not a choice, but not covered: S18 in STORY-026 uses a zone the file defines. Nothing says what to do with a zone name that is neither known nor defined.

## Neighbours

STORY-031 S07 is close to S17, but a read adds a date there. STORY-029 S16 is close to S20, but its calendar has been removed. STORY-029 S07 is close to S19, but there the mark comes before the move. None contradicts.

## Sources these answers also change

Not touched here:

- **PRD-002 rule 24, and its change log of 2027-03-25,** which says only a new start or end drops a mark. MOD-002 INV-3 and STORY-029 AC2 and AC4 follow it.
- **PRD-002:** the WCAG 2.2 AA promise is in no rule yet.
- **DES-001:** the departure page's heading.

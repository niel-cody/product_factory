---
id: RUN-2027-03-22-1-design-changes
type: run
title: What changed in DES-001 after the design review
status: draft
station: design-review
owner: Sam Rivera
links: [DES-001, REV-003, REV-004, PRD-002, DEC-063]
sources: [designs/PRD-002/DES-001-calendar-sync-for-solo-guides.md, designs/PRD-002/REV-003-design-lenses.md, designs/PRD-002/REV-004-user-panel.md, factory/runs/RUN-2027-03-22-1/sam-review.md, factory/runs/RUN-2027-03-22-1/review-transcript.md, factory/runs/RUN-2027-03-24-1/sam-answers.md, factory/runs/RUN-2027-03-24-1/grader-design.md, prds/PRD-002-calendar-sync-for-solo-guides.md]
updated: 2027-03-24
graded: none
light: green
---

# What changed in DES-001 after the design review

## New screens

| Screen | Shows | Answers |
|---|---|---|
| 2.3 clash-one-marked | Sat 15 May with one busy time marked, one left, still closed, and undo | REV-003-C1 |
| 4.2 calendar-failed | The guide calendar naming the calendar that failed, when it was last read, and what to do | REV-003-C5, REV-004-C2 |
| 5.2 second-guide-stopped | Sync stopped, what is back on sale and what stayed closed | REV-003-C14 |
| 7.2 traveller-paid | The confirmation after a late payment, in rule 30's words of 2027-03-24, with a way to message the guide | REV-004-C9 |

## Changed screens

| Screen | Change | Answers |
|---|---|---|
| 1.1, 1.4, 2.1, 7.1 | Fit at 200% zoom | REV-003-C19 |
| 1.2 connect-form | Short steps, a line on spreadsheets, what we keep as two items, and a working wait that takes one press | REV-003-C7, C8, C9, C20; REV-004-C5, C7 |
| 1.3 connect-refused | The refusal is an alert, a note says where focus goes, and the help is new | REV-003-C7, C8, C9 |
| 1.5 calendar-closed | Rule 21's new words beside a link to the dates; when each departure closed; the date in each "Decide" link | REV-004-C1; REV-003-C13, C18 |
| 2.2 clashes | Says first that marking puts the departure back on sale and that it can be left; bookings linked; held seats covered; names carry date and time | REV-003-C2, C3, C10; REV-004-C3, C4 |
| 2.4 clash-marked | The clashes left, and Fri 28 May waiting to open, with undo | REV-003-C4, C12 |
| 2.5 clash-changed | "Busy time" in place of "entry"; bookings linked | REV-003-C3, C17 |
| 3.1 departure-reopen-refused | Names the calendar, and says the departure then opens by itself and when we next read | REV-003-C6 |
| 3.2 calendar-reopened | Date and time on each row that opened or closed by itself; undo on marked rows; Thu 20 May has a reopen link | REV-003-C4, C13, C18 |
| 3.3 departure-changed | Now the guide calendar, with both departures waiting for the next read | REV-003-C12, C17 |
| 4.1 calendars-read | Larger Remove links | REV-003-C18 |
| 4.3 calendars-failed | Says Waypoint keeps trying, and to close dates by hand meanwhile | REV-003-C11 |
| 4.4 message-not-read | Says where to check the link, below the PRD's words | REV-003-C17 |
| 4.5 calendar-remove | Why each departure closed; no count that a tick makes untrue; cannot be undone; keeping is the filled button | REV-003-C16, C17; REV-004-C6 |
| 4.6 calendar-removed | Connected calendars link back; the busy calendar named | REV-003-C15; REV-004-C8 |
| 5.1 second-guide | Why each departure closed; says both links must be pasted again | REV-003-C17; REV-004-C6 |
| 6.1 support-refused | Plain text in place of a Remove button that could only refuse | REV-003-C18 |

The map says which links must be real buttons in the build (REV-003-C18).

## After PER-001's second look, 2027-03-24

- **1.1, 1.5, 3.2, 3.3, 4.2, 4.6 and 5.2:** every open date has its own Close control, named with its date and trip. Closing by hand already exists in Waypoint, so it is not drawn.
- **1.5, 3.2, 3.3, 4.2 and 4.6:** beside rule 21's words, a drafted line says a date closed by hand stays closed until the guide reopens it (rules 15, 16 and 20).
- **3.1 and 4.1:** the notes say two calendars on one site are numbered (rule 6). No screen draws two on one site.

## After the grade in RUN-2027-03-24-1, 2027-03-24

| Finding | Screens | Fix |
|---|---|---|
| 1 | 2.2, 2.3, 2.4 | Sam Rivera chose the PRD's label, "This is my Waypoint booking", on every button. The drafted line above says a held seat counts too |
| 2 | 4.2, 4.6, 5.2 | Tue 18 and Fri 28 May show when they opened, and Thu 20 May has its Reopen link. So do the other dates closed by hand on 1.1, 4.6 and 5.2 |
| 3 | 2.2, 2.3, 2.4, 4.2 | Names spoken by a screen reader say Sun 23 May, and 09:00 to 16:00 |
| 4 | 1.4, 3.2, 3.3, 4.2 | The notes say which moment each link opens |
| 5 | 4.5 | Says the tentative count is kept too |
| 6 | Front file and map | Rule 6's numbering is under Not shown |

## Not done

| Finding | Why |
|---|---|
| A summary of everything changed since the guide last looked | Sam Rivera left it until the pilot shows somebody wants it |
| The failed read message sooner than 24 hours | Sam Rivera kept 24 hours; the guide calendar shows the failure at once instead |
| REV-004-C10, a time by which the guide must answer | Sam Rivera: not in the pilot |
| REV-004-C11, telling a traveller their hold stands | Sam Rivera: no change to holds in this release |
| REV-004-C12, what "Closed" means | Sam Rivera: rule 22 stays |
| REV-004-C13, what could still stop an open trip | Sam Rivera sent it to the ideas list |
| Warning the traveller before they pay | Sam Rivera chose the confirmation page and email (DEC-063) |
| "Check the link" and "sync stops" | PRD words, so they stand; a drafted line beside each explains it |
| Steps for each kind of calendar | The steps name no product, so they are general |

## Checked

- `check-prototype.mjs` passes, with 24 of 24 screens.
- In a browser: nothing scrolls sideways at 390 or 195 pixels, lowest text contrast 6.5 to 1, Tab order right, no request off the machine, no two controls on a screen share a name, and the wait takes one press.
- The words marked as the PRD's were compared with PRD-002 as updated 2027-03-24.
- Not tried with a screen reader.

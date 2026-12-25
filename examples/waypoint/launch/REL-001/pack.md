---
id: REL-001-pack
type: release
title: Launch pack for calendar sync, release 1
status: draft
station: launch
owner: Sam Rivera
links: [PRD-002, REL-001-facts, REL-001, DEC-062]
sources: [launch/REL-001/facts.md, prds/PRD-002-calendar-sync-for-solo-guides.md, signals/2026-11-18-guide-interviews.md, signals/2027-02-25-data-protection-adviser-note.md, signals/2027-02-26-pilot-guides-booking-data.csv, signals/2027-04-02-five-guides-try-the-prototype.md, decisions/DEC-062-sync-goes-on-until-14-july.md, factory/runs/RUN-2027-05-10-1/people-answers.md, factory/runs/RUN-2027-04-06-3/sam-answers.md, build/pages/guide.mjs, factory/runs/RUN-2027-05-11-1/sam-answers.md, factory/runs/RUN-2027-05-11-1/changes.md, factory/runs/RUN-2027-05-11-2/sam-answers.md, factory/runs/RUN-2027-05-11-3/sam-answers.md, signals/2027-05-11-before-the-pilot-opens.md]
updated: 2027-05-11
graded: pass
light: green
---

# Launch pack for calendar sync, release 1

## Size

Invited. Only 50 guides can use it. Agreed by Sam Rivera, 2027-05-11.
Left out: the one-pager, because nobody outside the pilot can have it. The invitation and the support sheet replace the customer and support notes.

## Message

- **Who it is for:** solo guides who keep their real dates in their own calendar.
- **The problem:** they copy busy dates into Waypoint by hand. When the copy falls behind, a traveller can book a day already sold.
- **What it does:** reads their calendar and closes the departures it overlaps.
- **Proof today:** none yet on double-bookings. Four of five solo guides connected a prototype without help.
- **The honest limit:** some calendars take a few hours to show changes, and it sees only what is in the calendar.

Agreed by Sam Rivera, 2027-05-11.

## Claims

| # | Claim, as written | Kind | Source |
|---|---|---|---|
| C1 | Copies fall behind, and a sold day gets booked | problem | signals/2026-11-18-guide-interviews.md |
| C2 | Waypoint closes and reopens departures from your calendar | does | F1, F2 |
| C3 | No booking is cancelled; you decide | does | F3 |
| C4 | We expect double-bookings among the 50 to halve. We will know by 30 June 2027 | expected | PRD-002, Goals and success metrics |
| C5 | You list five trips or more and have a calendar we can read | limit | signals/2027-02-26-pilot-guides-booking-data.csv |
| C6 | Six weeks; we decide by 14 July; if it stops, 14 days' notice, and closed dates stay closed | limit | PRD-002, Order; DEC-062 |
| C7 | Only 50 invited solo guides | limit | people-answers.md, The release |
| C8 | Copy your calendar's link in a web browser: phone apps often leave it out | does | F1, connect screen |
| C9 | Whoever holds a calendar's link can read it | limit | signals/2027-02-25-data-protection-adviser-note.md |

## Rollout

| Step | Who gets what | Date | Owner | Only if |
|---|---|---|---|---|
| 1 | Sam Rivera: word that emails, sign-in and payment are real, and how reading stops | Done, 11 May | Engineering lead | none |
| 2 | Sam Rivera: one real calendar tried | Done, 11 May | Ellis Marr | none |
| 3 | Support: the sheet | 12 May, morning | Support lead | Sheet approved. Support has agreed to log each double-booking |
| 4 | The 50: access, then the invitation. The team: its notes | 12 May | Sam Rivera | Support has read the sheet; the store is clean |
| 5 | The 50: a question on SummitSeat's import | By 26 May | Sam Rivera | none |

**How to stop.** Signal: a date sold because a calendar failed to keep it closed, or anyone but the guide seeing a link or an event's title. Who decides: Sam Rivera. What is switched off: every read, by one setting the engineering lead has tried on a copy. Dates stay closed and nothing is removed. What people are told: "We have stopped reading your calendar. Dates it closed stay closed until you open them. Close new ones by hand."

## Output contract

| Baseline | Trade-off | Confidence | Check date |
|---|---|---|---|
| 50 guides; 43 double-bookings on 1,240 bookings, 3.5 per 100 (booking data) | Other guides and outfitters do not hear yet | Low to medium (0.4), PRD-002's own; a fault in week one would lower it | 2027-06-30: double-bookings per 100 |

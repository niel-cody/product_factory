---
id: RUN-2027-05-11-3-evidence
type: run
title: What was seen on every money, permission, data and message row
status: draft
station: verify
owner: Sam Rivera
links: [PRD-002, STORY-026-results, STORY-027-results, STORY-028-results, STORY-029-results, STORY-030-results, STORY-031-results]
sources: [prds/PRD-002-calendar-sync-for-solo-guides.md, build/README.md, factory/runs/RUN-2027-05-11-2/evidence-2.md, factory/runs/RUN-2027-05-11-3/sam-answers.md, factory/runs/RUN-2027-05-11-3/scripted-run.txt, tests/STORY-026-basis.md, tests/STORY-027-basis.md, tests/STORY-028-basis.md, tests/STORY-029-basis.md, tests/STORY-030-basis.md, tests/STORY-031-basis.md]
updated: 2027-05-11
graded: none
light: green
---

# What was seen on every money, permission, data and message row

Of these 41 rows, 40 pass on commit bc87c32. STORY-029 S20 passes as the row is written and fails on one wider try: with a checkout left unpaid, a closing time can still be worked out after 30 June. A fresh tester that did not build it ran all 41 by hand on 2027-05-11, on fresh copies of `build/`. "Leaves" marks a row about what Waypoint keeps, sends or shows of a person's data. "Message" marks a row that rests on a message being sent, and is neither money, permission nor leaves. All data is invented.

**"All 4 files"** means every file Waypoint writes: `.data/state.json`, which also holds the Outbox; `.data/links.json`; `.data/app.log`; and `.data-removed.json`. The pretend calendar sites, in `.outside`, are not Waypoint's.

The tester recorded S20b as a fail. It is blocked instead since Ellis Marr found, later that day, that the real checkout keeps no such record (`sam-answers.md`). What was seen has not been changed.

Look hardest at STORY-029 S20b. On 82998d8, S23 failed; what was seen then is kept at the end.

## STORY-026, connect a calendar

| Row | Set up | Seen |
|---|---|---|
| S01, permission | Lena Brook, a solo guide who is not invited | "Connect a calendar" on their page: 0 times (Robin Ashdown's: 1). The connect request sent directly: 404, "Page not found". Calendars stored: 0 |
| S02, leaves | Robin Ashdown, invited, opens the connect screen | "We keep two things." Then: "Your calendar's link, when you are busy, which times are tentative and which you mark as Waypoint bookings: until each time ends, or you remove the calendar." And: "How often and when your calendar closes a departure, and how often only for a tentative time: until 30 June 2027, even if you remove it." All above the button |
| S03, leaves | Robin Ashdown pastes the link of a web page | "We could not read this link. It opens a web page, not a calendar. Nothing was saved." Calendars: 0. The link: 0 in all 4 files |
| S12, permission and leaves | One entry: title Dentist, description Rootcanal, place Bangorplace, guest Gwenguest | Open, then Closed. Support reads "Closed" and "Busy (connected calendar)". The four words and the guest's email: on 0 of 9 pages, and 0 in all 4 files |
| S14, leaves | A calendar connected by a link ending empty.ics, and read | The link: on 0 of 15 pages, and 0 in `app.log`. It is held in `links.json`, where it is used, and in none of the other 3 files |
| S20, leaves | A tentative entry with title, guest and the hidden id hidden-id-77 | Stored: `{"id":"busy-71fcd10531ed","start":"2027-06-12T09:00:00Z","end":"2027-06-12T10:00:00Z","tentative":true}`. The id is Waypoint's own, made at random. The hidden id, title, description, place, guest and guest's email: 0 in all 4 files |

## STORY-027, close and reopen by hand

| Row | Set up | Seen |
|---|---|---|
| S05, permission | 18 May closed by the calendar; Robin Ashdown presses Reopen | "This time is busy in calendar.example.com. Change it there first. It then opens by itself." 18 May: Closed |
| S08, permission | The same, and closed by hand too | "This time is busy in calendar.example.com. Change it there first." The words "It then opens by itself.": 0 times. 18 May: Closed by you |
| S14, permission | A support agent sends the reopen request directly | 403, with the words of S05. 18 May: Closed. "Reopen" on the support page: 0 times. Log: `POST /departures/:id/reopen support 403` |

## STORY-028, bookings on a date that closes

| Row | Set up | Seen |
|---|---|---|
| S01, money | 16 May, 6 seats: 4 booked, 1 held, 1 in checkout. The 09:00 read closes it | "4 of 6 booked" before and after. "1 clash", "Calendar busy", "10:00 to 11:00" |
| S17, money | As S01 | Paid, before and after: £70, £70, £70, £70. Messages with "refund": 0 |
| S18, money | As S01; at 09:05 Tom Reyes sends a booking request | 409, "This date is closed. Sun 16 May takes no new bookings. Nothing was charged." Checkouts: 1, then 1. A pay request for no checkout: 404. "4 of 6 booked" |
| S03, money and leaves | As S01; the held seat and the checkout are then paid | "6 of 6 booked". Both pages: "This date has closed to new bookings. Please check with your guide before you book travel." |
| S05, money and leaves | A seat held at 10:00, after the close, and paid at 11:00 | Email to Tom Reyes, "Thu 13 May, 11:00", "Payment received": the line of S03, then "Paid: £70" |
| S06, leaves | One read finds clashes on 15, 22 and 28 May | 1 message, "3 departures clash with your calendar", naming "Sat 15 May, Crib Goch ridge day", "Sat 22 May, Learn to lead, two days" and "Fri 28 May, Glacier walk, Chamonix". Clock times in its body: 0 |
| S08, message | 16 May, 0 booked and 0 held; the 09:00 read closes it | Closed. Messages: 0 |
| S09, message | The held seat on 22 May is in the 09:00 message; paid at 15:00; the 15:30 read runs | Messages that list it: 1, then 1. The list still reads "1 clash" |
| S19, message | As S09; the busy time is deleted and the 16:00 read runs | "No clashes". 22 May: Open |
| S11, message | As S19; the busy time is put back and the 16:30 read runs | Messages that list it: 1, then 2 |
| S10, message | 16 May, 1 in checkout at 09:00; paid at 09:02 | Messages that list it: 0 at 09:00, 0 at 09:02, 1 at 09:30 |
| S12, leaves | 16 May closed by hand only; the held seat is paid | The line of S03 is on the page |
| S15, leaves | Ada Finch opens a trip: 15 May closed by the calendar, 20 May by hand | Both read "08:30 to 16:30" and "Closed". The words busy and calendar on the page: 0 |
| S16, message | As S03; two trip pages, two confirmations, Your seats and the Outbox | "synced", "live" and "real time": 0 each |

## STORY-029, wrong closes and the counts

| Row | Set up | Seen |
|---|---|---|
| S14, leaves | Counts typed into the stored data for two invited guides | Robin Ashdown 25 and 1. Lena Brook 15 and 3. Dates or times on the page: 0 |
| S15, leaves | Three dates closed in May; calendar removed 1 June; clock at 29 June | Calendars: 0. Closing times in `state.json`: 3. Counts page, Robin Ashdown: 3 |
| S16, leaves | The same, at 1 July 00:00 | `"closingTimes": {}`, `"counts": {}`; 3 closing times were still held at 23:59 on 30 June. `openedAt`, `closedAt`, `forNothing` and the moment they closed: 0 in all 4 files. Page: "The pilot is over, and its counts have been deleted." |
| S20a, leaves | Three booked departures, on 14, 20 and 27 May; calendar still connected at 1 July | Closing times found: 3, then 0 in all 4 files. See below |
| **S20b, leaves: fail** | One departure on 9 July, closed by the 09:05 read, with a checkout started at 09:04 and never paid | `closingTimes` is empty, but the closing time can be worked out from `state.json`: F35. See below |
| S23, leaves | Two checkouts for one departure, paid at 09:04 and 09:06; the 09:05 read closes it; clock at 1 July | `toldDateClosed`: 1 on 30 June, then 0 in all 4 files. The two bookings differ in id, who paid and when. See below |
| S24, leaves | Closed 9 and 10 July on connecting; 9 July reopened by the 09:05 read on 13 May | "Opened Thu 13 May, 09:05", and `openedAt` on 1 date up to 23:59 on 30 June. At 1 July 00:00: on 0, and no such line on the page. 10 July, freed by the 00:05 read, says "Opened Thu 1 July, 00:05", and still does a day later. 2 runs, the same |

### S16, S20, S23 and S24, against runs where nothing closed

Each was compared with a run that had as many busy times, none of them over the departures. Ids are random, so they were blanked first.

| Row | `state.json`, on 1 July | `app.log`, on 1 July |
|---|---|---|
| S20a, closed on connecting at 18:35 | The same, line for line | The same: 2 lines, both from 1 July |
| S20a, closed by the 19:05 read | The same, line for line | The same: 2 lines, both from 1 July |
| S23, 16 May, 2 runs | The same, but for the line in the late payer's own email | The same: 2 lines, both from 1 July |
| S23, 9 July, 2 runs | As above, and what the calendar is still closing: `closedBy`, `clashTold` and the busy time itself. None has a time of its own but the busy time's | The same: 2 lines, both from 1 July |
| S24 | Only that 10 July is still closed, and its busy time. Nothing on 9 July | Not compared line by line |

S16 was not compared with a quiet run. Its files were searched, as the table above says. When the calendar was connected is kept; Sam Rivera has ruled that it may. In the S23 runs a traveller also started and left a checkout at 09:04, was refused at 09:06, and the late payer pressed "Message your guide". None of it is left.

### S20b, from `state.json` alone

Times are in UTC, an hour behind London. 09:05 in London is `08:05`.

| What it holds on 1 July | Way 1: the calendar stops answering after 09:05. 2 runs | Way 2: a second busy calendar connected at 09:06. 2 runs |
|---|---|---|
| The unpaid checkout, `startedAt` | `2027-05-13T08:04:00.000Z` | `2027-05-13T08:04:00.000Z` |
| The first calendar, `connectedAt` | `2027-05-13T07:35:00.000Z` | `2027-05-13T07:35:00.000Z` |
| The first calendar, `lastRead` | `2027-05-13T08:05:00.000Z` | `2027-06-30T22:35:00.000Z` |
| The second calendar, `connectedAt` | None | `2027-05-13T08:06:00.000Z` |
| `closedBy` on 9 July | The first calendar | The first calendar, then the second |

A checkout starts only on an open date, so 9 July was open at 09:04. In way 1 the calendar that closes it has read nothing since 09:05. In way 2 `closedBy` keeps the order the calendars closed it in, so the first had closed it before 09:06. Reads come every 30 minutes from when a calendar was connected, 08:35, so the one that closed it was at 09:05. Where the first calendar was made busy only after 09:06, `closedBy` listed the second one first.

Both ways need the record of a checkout left unpaid. The practice copy keeps it for good (F06). Ellis Marr has said the real checkout lets go of the seat after 20 minutes. Whether its record goes too has not been asked. Without one, way 1 leaves two reads to choose from, 08:35 and 09:05.

### What failed on 82998d8

S23 failed there. For 9 July the store held `booking-4` (paid 09:04), `busy-7` and `booking-9` (paid 09:06), with one read between, at 09:05: F32. The log held a checkout started at 09:04, that read, then `POST /checkouts tom 409` and `GET /bookings/:id/message ada 200` at 09:06: F34. Each date a calendar had closed kept `openedAt`, such as `2027-05-14T11:05:00.000Z`: F33.

## STORY-030, a calendar that cannot be read

| Row | Set up | Seen |
|---|---|---|
| S11, message | Last read 14:05 on Thu 13 May; clock at 13:35 on Fri 14 May | Messages: 0 |
| S12, leaves | The same, at 14:05 on Fri 14 May | 1 message: "We have not been able to read your calendar since Thu 13 May, 14:05. Departures it closed stay closed, and new busy times will not close anything. Check the link, or close dates by hand." It names calendar.example.com. The link in it: 0 times |
| S13, message | The same, at 14:05 on Sat 15 May | Messages: 1 |
| S14, message | Read at 10:05 on Sun 16 May, then failing | 1 message at 09:35 on Mon 17 May; 2 at 10:05. The second says "since Sun 16 May, 10:05" |
| S15, permission and leaves | A failing at 16:20; a support agent opens the guide's calendars | "calendar.example.com", "Last read", "Thu 13 May, 14:05". Any word of a failed try: 0 times. The guide's own page says "Did not work, 16:05" |

## STORY-031, remove a calendar

| Row | Set up | Seen |
|---|---|---|
| S05, leaves | A holds 5 busy times, one marked; B holds 4; A is removed | Busy times stored: 5 and 4, then 4. A's times: 0 in all 4 files |
| S06, leaves | As S05 | A's link: 1 file, then 0 in all 4. A's mark: 1, then 0 in all 4. The log keeps the time the guide pressed the mark, with no date or calendar named; Sam Rivera has ruled that may stay |
| S11, permission | Robin Ashdown has added a second guide, Mia Hart | "Connect a calendar", for each guide: 0 times. Connect request from each: 404. Calendars: 0 |
| S13, leaves | A holds 5 busy times and fails for three days; 2 end | Stored: 5, then 3. The two that ended: 0 in all 4 files |
| S14, leaves | A marked busy time ends at 14:00 on 15 May | At 13:59: 1 busy time and `"marks":["crib-05-15"]`. At 14:00, each: 0 in all 4 files. The press stays in the log, as in S06 |
| S15, permission | A support agent tries to remove A, then to connect another | 403 each time: "Only the guide can connect or remove this calendar." Calendars after each: 1, the same one |
| S16, leaves | A copy taken before the removal is put back, and Waypoint started | A's link: 1 file of the copy; after the start, 0 in all 4 files. Calendars: 1, B |

## Corrected after the grade

Way 2 of S20b does not hold. A grader ran it beside a run where both calendars turned busy a week later. On 1 July the two stores were the same, so the order of the calendars does not give the time (`RUN-2027-05-11-4/grader.md`, finding 4). F35 rests on way 1.

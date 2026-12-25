---
id: RUN-2027-05-11-2-evidence-2
type: run
title: What was seen on every money, permission and data row
status: draft
station: verify
owner: Sam Rivera
links: [PRD-002, STORY-026-results, STORY-027-results, STORY-028-results, STORY-029-results, STORY-030-results, STORY-031-results]
sources: [prds/PRD-002-calendar-sync-for-solo-guides.md, build/README.md, factory/runs/RUN-2027-05-11-2/grader.md, factory/runs/RUN-2027-05-11-2/sam-answers.md, tests/STORY-026-results.md, tests/STORY-027-results.md, tests/STORY-028-results.md, tests/STORY-029-results.md, tests/STORY-030-results.md, tests/STORY-031-results.md]
updated: 2027-05-11
graded: none
light: green
---

# What was seen on every money, permission and data row

Of the 30 rows that touch money, permission or what leaves, 29 pass on commit dcd3f19. STORY-029 S20 passes in part and fails in part. A fresh tester that did not build it ran all 30 by hand on 2027-05-11. "Leaves" marks a row about what Waypoint keeps, sends or shows of a person's data. All data is invented.

**"All 4 files"** means every file Waypoint writes: `.data/state.json`, which also holds the Outbox; `.data/links.json`; `.data/app.log`; and `.data-removed.json`. The pretend calendar sites, in `.outside`, are not Waypoint's.

Look hardest at STORY-029 S20.

## STORY-026, connect a calendar

| Row | Set up | Seen |
|---|---|---|
| S01, permission | Lena Brook, a solo guide who is not invited | "Connect a calendar" on their page: 0 times. The connect request sent directly: 404, "Page not found". Calendars stored: 0 |
| S02, leaves | Robin Ashdown, invited, opens the connect screen | "We keep two things." Then: "Your calendar's link, when you are busy, which times are tentative and which you mark as Waypoint bookings: until each time ends, or you remove the calendar." And: "How often and when your calendar closes a departure, and how often only for a tentative time: until 30 June 2027, even if you remove it." All above the button |
| S03, leaves | Robin Ashdown pastes the link of a web page | "We could not read this link. It opens a web page, not a calendar. Nothing was saved." Calendars: 0. The link: 0 in all 4 files |
| S12, permission and leaves | One entry: title Dentist, description Rootcanal, place Bangorplace, guest Gwenguest | Support reads "Closed" and "Busy (connected calendar)". The four words: on 0 of 5 pages, and 0 in all 4 files |
| S14, leaves | A calendar connected by a link ending empty.ics | The link: on 0 of 12 pages, and in 0 lines of `app.log`. It is held in `links.json`, where it is used, and in none of the other 3 files |
| S20, leaves | A tentative entry with title, guest and the hidden id hidden-id-77 | Stored: `{"id":"busy-2","start":"2027-06-12T08:00:00Z","end":"2027-06-12T09:00:00Z","tentative":true}`. The id is Waypoint's own number. The hidden id, title, description, place, guest and guest's email: 0 in all 4 files |

## STORY-027, close and reopen by hand

| Row | Set up | Seen |
|---|---|---|
| S05, permission | 18 May closed by the calendar; Robin Ashdown presses Reopen | "This time is busy in calendar.example.com. Change it there first. It then opens by itself." 18 May: Closed |
| S08, permission | The same, and closed by hand too | "This time is busy in calendar.example.com. Change it there first." The words "It then opens by itself.": 0 times. 18 May: Closed by you |
| S14, permission | A support agent sends the reopen request directly | 403, with the words of S05. 18 May: Closed. Log: `POST /departures/:id/reopen support 403` |

## STORY-028, bookings on a date that closes

| Row | Set up | Seen |
|---|---|---|
| S01, money | 16 May, 6 seats: 4 booked, 1 held, 1 in checkout. The 09:00 read closes it | "4 of 6 booked" before and after. "1 clash", "Calendar busy", "10:00 to 11:00" |
| S17, money | As S01 | Paid, before and after: £70, £70, £70, £70. Messages with "refund": 0 |
| S18, money | As S01; at 09:05 Tom Reyes sends a booking request | 409, "This date is closed. Sun 16 May takes no new bookings. Nothing was charged." New checkouts: 0 |
| S03, money and leaves | As S01; the held seat and the checkout are then paid | "6 of 6 booked". Both pages: "This date has closed to new bookings. Please check with your guide before you book travel." |
| S05, money and leaves | A seat held at 10:00, after the close, and paid at 11:00 | Email to Tom Reyes, "Thu 13 May, 11:00", "Payment received": the line of S03, then "Paid: £70" |
| S06, leaves | One read finds clashes on 15, 22 and 28 May | 1 message, "3 departures clash with your calendar", naming "Sat 15 May, Crib Goch ridge day", "Sat 22 May, Learn to lead, two days" and "Fri 28 May, Glacier walk, Chamonix". Clock times in its body: 0 |
| S12, leaves | 16 May closed by hand only; the held seat is paid | The line of S03 is on the page |
| S15, leaves | Ada Finch opens a trip: 15 May closed by the calendar, 20 May by hand | Both read "08:30 to 16:30" and "Closed". The words busy and calendar on the page: 0 |

## STORY-029, wrong closes and the counts

| Row | Set up | Seen |
|---|---|---|
| S14, leaves | Counts typed into the stored data for two invited guides | Robin Ashdown 25 and 1. Lena Brook 15 and 3. Dates or times on the page: 0 |
| S15, leaves | Three dates closed in May; calendar removed 1 June; clock at 29 June | Closing times in `state.json`: 3. Counts page, Robin Ashdown: 3 |
| S16, leaves | The same, at 1 July 00:00 | `"closingTimes": {}`, `"counts": {}`. The time they closed, any count, and any clash message: 0 in all 4 files. The log has a read at that time, as at every half hour. Page: "The pilot is over, and its counts have been deleted." |
| S20a, leaves | Three booked departures closed on connecting at 18:35 on 12 May, then again by a 19:05 read; calendar still connected at 1 July | Closing times stored: 3, then 0 in all 4 files. Clash messages: 1, then 0 in all 4. `app.log` is the same, line for line, as one where nothing closed. When the calendar was connected stays; Sam Rivera has ruled that it may |
| **S20b, leaves: fail** | One departure. A payment at 09:04, the close at 09:05, a payment at 09:06; clock at 1 July | `closingTimes` is empty. But one booking has `"paidAt":"2027-05-13T08:04:00.000Z"`, the next `"paidAt":"2027-05-13T08:06:00.000Z","toldDateClosed":true`, and `app.log` has one read between them, `2027-05-13T08:05:00.000Z`. That is the closing time (times in UTC). F31 |

## STORY-030, a calendar that cannot be read

| Row | Set up | Seen |
|---|---|---|
| S12, leaves | Last read 14:05 on Thu 13 May; clock at 14:05 on Fri 14 May | 1 message: "We have not been able to read your calendar since Thu 13 May, 14:05. Departures it closed stay closed, and new busy times will not close anything. Check the link, or close dates by hand." It names calendar.example.com. The link in it: 0 times |
| S15, permission and leaves | A failing; a support agent opens the guide's calendars | "calendar.example.com", "Last read", "Thu 13 May, 14:05". Any word of a failed try: 0 times |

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

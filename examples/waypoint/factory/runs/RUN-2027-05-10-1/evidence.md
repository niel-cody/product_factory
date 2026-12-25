---
id: RUN-2027-05-10-1-evidence
type: run
title: What was seen on every money, permission and personal data row
status: draft
station: verify
owner: Sam Rivera
links: [PRD-002, STORY-026-results, STORY-027-results, STORY-028-results, STORY-029-results, STORY-030-results, STORY-031-results]
sources: [prds/PRD-002-calendar-sync-for-solo-guides.md, build/README.md, tests/STORY-026-results.md, tests/STORY-027-results.md, tests/STORY-028-results.md, tests/STORY-029-results.md, tests/STORY-030-results.md, tests/STORY-031-results.md]
updated: 2027-05-10
graded: none
light: green
---

# What was seen on every money, permission and personal data row

All 30 rows that touch money, permission or what leaves pass on commit d658402. For each: what was set up, and the exact value seen. A fresh tester that did not build it ran them by hand on 2027-05-10. "Leaves" marks a row about what Waypoint keeps, sends or shows of a person's data. All data is invented. "Stored" means the files in `.data`. There are no screenshots, because words were enough.

Look hardest at STORY-028 S18, STORY-029 S20 and STORY-031 S16.

## STORY-026, connect a calendar

| Row | Set up | Seen |
|---|---|---|
| S01, permission | Lena Brook, a solo guide who is not invited | "Connect a calendar" on their page: 0 times. The connect request sent directly: 404, "Page not found". Calendars stored: 0 |
| S02, leaves | Robin Ashdown, invited, opens the connect screen | "We keep two things." Then: "Your calendar's link, when you are busy, which times are tentative and which you mark as Waypoint bookings: until each time ends, or you remove the calendar." And: "How often and when your calendar closes a departure, and how often only for a tentative time: until 30 June 2027, even if you remove it." All above the button |
| S03, leaves | Robin Ashdown pastes the link of a web page | "We could not read this link. It opens a web page, not a calendar. Nothing was saved." Calendars: 0. Files holding the link: 0 |
| S12, permission and leaves | One entry: title Dentist, description Rootcanal, place Bangorplace, guest Gwenguest | Support reads "Closed" and "Busy (connected calendar)". The four words, in five pages and every stored file: 0 times each |
| S14, leaves | A calendar connected by a link ending empty.ics | Pages holding the link: 0 of 12. Log lines: 0. The only file holding it: `.data/links.json` |
| S20, leaves | A tentative entry with title, guest and the hidden id hidden-id-77 | Stored: `{"id":"busy-2","start":"2027-06-12T08:00:00Z","end":"2027-06-12T09:00:00Z","tentative":true}`. The id is Waypoint's own number. Files holding the hidden id, title or guest: 0 |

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
| S15, leaves | Three dates closed in May; calendar removed 1 June; clock at 29 June | Closing times stored: 3. Counts page, Robin Ashdown: 3 |
| S16, leaves | The same, at 1 July 00:00 | `"closingTimes": {}`, `"counts": {}`. Page: "The pilot is over, and its counts have been deleted." |
| S20, leaves | Three dates closed in May; calendar still connected at 1 July | Closing times stored: 3, each `2027-05-12T17:30:00.000Z`, then 0. The list of departures closed on connecting is gone too. That moment is still stored once, as when the calendar was connected |

## STORY-030, a calendar that cannot be read

| Row | Set up | Seen |
|---|---|---|
| S12, leaves | Last read 14:05 on Thu 13 May; clock at 14:05 on Fri 14 May | 1 message: "We have not been able to read your calendar since Thu 13 May, 14:05. Departures it closed stay closed, and new busy times will not close anything. Check the link, or close dates by hand." It names calendar.example.com. The link in it: 0 times |
| S15, permission and leaves | A failing; a support agent opens the guide's calendars | "calendar.example.com", "Last read", "Thu 13 May, 14:05". Any word of a failed try: 0 times |

## STORY-031, remove a calendar

| Row | Set up | Seen |
|---|---|---|
| S05, leaves | A holds 5 busy times, one marked; B holds 4; A is removed | Busy times stored: 5 and 4, then 4 |
| S06, leaves | As S05 | Files holding A's link: 1, then 0. Log lines: 0. Marks stored: 1, then 0 |
| S11, permission | Robin Ashdown has added a second guide, Mia Hart | "Connect a calendar", for each guide: 0 times. Connect request from each: 404. Calendars: 0 |
| S13, leaves | A holds 5 busy times and fails for three days; 2 end | Stored: 5, then 3 |
| S14, leaves | A marked busy time ends at 14:00 on 15 May | At 13:59: 1 busy time and `"marks":["crib-05-15"]`. At 14:00: neither |
| S15, permission | A support agent tries to remove A, then to connect another | 403 each time: "Only the guide can connect or remove this calendar." Calendars after each: 1, the same one |
| S16, leaves | A copy taken before the removal is put back, and Waypoint started | Files holding A's link: 1 in the copy, 0 after the start. Calendars: 1, B |

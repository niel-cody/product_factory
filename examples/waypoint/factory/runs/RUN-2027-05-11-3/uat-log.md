---
id: RUN-2027-05-11-3-uat-log
type: run
title: Persona sessions on calendar sync, release 1, logged by the rig
status: draft
station: verify
owner: Sam Rivera
links: [PRD-002, PER-001, PER-004, PER-011, PER-012, PER-014]
sources: [context/personas/solo-guide.md, context/personas/traveller-who-plans-around-the-trip.md, context/personas/test-first-day-novice.md, context/personas/test-keyboard-only.md, context/personas/test-slip-of-the-finger.md, build/README.md, factory/runs/RUN-2027-05-11-2/sam-answers.md]
updated: 2027-05-11
graded: none
light: green
---

# Persona sessions on calendar sync, release 1, logged by the rig

Build 82998d8, 2027-05-11. Six sessions, five personas, each a separate agent with its own copy of the build. Every row below was written by the tool that pressed the buttons, not by the agent.

**The set-up**
- The goals are those of REV-007, which Sam Rivera asked to have run again. They are reworded where they used a label from the build.
- PER-001 sat twice, as two agents, because five goals do not fit in 40 actions. The second began with the calendar already connected.
- Each agent could see a screen as words and as a picture, press, type, go back, open a tab, wait, and read its own email. PER-001 could also read and change a phone calendar. PER-012 had keys and no pointer.
- The dashed practice bar was hidden. The real product has none.
- Told to them, because the build does not say it: the calendar link, the shop's rota address, and what had happened that week.
- No hint was given.

Each brief ended with the persona's file in full. It is linked here and not copied.


## PER-001, first session

Brief: the session guide's, with [solo-guide.md](../../../context/personas/solo-guide.md) in full.

**What you want:** 

1. Waypoint has once again nearly sold a day your phone calendar says is taken. Stop that happening, without having to copy dates across yourself.
2. A client asks why Tuesday 18 May cannot be booked. Find out what took it off sale.

**What you have:** You are signed in as Robin Ashdown, on your phone. It is Wednesday 12 May 2027, 18:30. Your calendar app gives you a link for sharing your calendar: calendar.example.com/robin.ics, which it copies as https://calendar.example.com/robin.ics

| # | Clock | Did | Words on the screen after |
|---|---|---|---|
| 1 | 12 May 18:30 | press Connect a calendar | Connect your calendar |
| 2 | 12 May 18:30 | type Your calendar's link https://calendar.example.com/robin.ics | Connect your calendar |
| 3 | 12 May 18:30 | press Connect calendar | Guide calendar · Calendar connected. 6 departures closed. 3 of them have bookings or a held seat. See 3 clashes |
| 4 | 12 May 18:30 | mycalendar | The phone calendar's list |
| 5 | 12 May 18:30 | press See 3 clashes | 3 clashes |
| 6 | 12 May 18:30 | press This is my Waypoint booking , Fri 28 May, 09:00 to 14:00 Chamonix time | 2 clashes left · Marked: Fri 28 May, 09:00 to 14:00 Chamonix time. It goes back on sale by 19:00, when we next read your calendar, if nothing else closes it. |
| 7 | 12 May 18:30 | press See the held seat for Sat 22 May | Sat 22 May, Learn to lead, two days |
| 8 | 12 May 18:30 | press Guide calendar | Guide calendar |

Closing answers:
- Goal 1: finished. "Calendar connected. 6 departures closed. 3 of them have bookings or a held seat." Next: message Ada Finch about the held seat on 22 May, "I saw no button to end the hold"
- Goal 2: finished. "Closed. Your calendar is busy 10:00 to 12:00." Next: tell the client, and offer another date

## PER-001, second session

Brief: the session guide's, with [solo-guide.md](../../../context/personas/solo-guide.md) in full.

**What you want:** 

1. Two of your days ought to be taking travellers and are not. The Glacier walk on Friday 28 May is in your calendar only because Waypoint sold it. The club day on Tuesday 25 May has fallen through. Get both taking travellers again.
2. A past client has just texted, and you said yes to a private job this Friday, 14 May, 18:00 to 20:00. Put it in your phone calendar, then find out whether it lands on anyone who has already booked.
3. You are moving to a new calendar app. Take your present calendar off Waypoint, and leave nothing bookable that you cannot run. The jobs in your phone calendar are still real.

**What you have:** You are signed in as Robin Ashdown, on your phone. It is Wednesday 12 May 2027, 18:30. Waypoint already reads your phone calendar.

| # | Clock | Did | Words on the screen after |
|---|---|---|---|
| 1 | 12 May 18:30 | mycalendar | The phone calendar's list |
| 2 | 12 May 18:30 | mycalendar | The phone calendar's list |
| 3 | 12 May 18:30 | press Decide on Fri 28 May | 3 clashes |
| 4 | 12 May 18:30 | press This is my Waypoint booking , Fri 28 May, 09:00 to 14:00 Chamonix time | 2 clashes left · Marked: Fri 28 May, 09:00 to 14:00 Chamonix time. It goes back on sale by 19:00, when we next read your calendar, if nothing else closes it. |
| 5 | 12 May 18:30 | mycalendar delete 6 | The phone calendar's list |
| 6 | 12 May 18:30 | mycalendar add 2027-05-14 18:00 20:00 Private job, past client | The phone calendar's list |
| 7 | 12 May 18:30 | press Guide calendar | Guide calendar |
| 8 | 12 May 18:30 | press Close Fri 14 May, Evening slate climb, Llanberis | Guide calendar; Fri 14 May: Closed by you |
| 9 | 12 May 18:30 | press Connected calendars | Connected calendars |
| 10 | 12 May 19:05 | wait 35 | Connected calendars |
| 11 | 12 May 19:05 | press Guide calendar | Guide calendar |
| 12 | 12 May 19:05 | press Decide on Fri 14 May | 3 clashes |
| 13 | 12 May 19:05 | press See the bookings for Fri 14 May | Fri 14 May, Evening slate climb, Llanberis |
| 14 | 12 May 19:05 | press Guide calendar | Guide calendar |
| 15 | 12 May 19:05 | press Connected calendars | Connected calendars |
| 16 | 12 May 19:05 | press Remove calendar.example.com | Remove calendar.example.com? |
| 17 | 12 May 19:05 | press Close Sat 15 May by hand | Remove calendar.example.com? |
| 18 | 12 May 19:05 | press Close Tue 18 May by hand | Remove calendar.example.com? |
| 19 | 12 May 19:05 | press Close Sat 22 May by hand | Remove calendar.example.com? |
| 20 | 12 May 19:05 | press Close Mon 31 May by hand | Remove calendar.example.com? |
| 21 | 12 May 19:05 | press Remove calendar | Guide calendar · calendar.example.com removed. No departures are back on sale. You closed Sat 15 May, Tue 18 May, Sat 22 May and Mon 31 May by hand. |
| 22 | 12 May 19:05 | press Learn to lead, two days | Sat 22 May, Learn to lead, two days |
| 23 | 12 May 19:05 | press Change this departure | Change Sat 22 May, Learn to lead, two days |

Closing answers:
- Goal 1: finished. Both days say "Open" and "Opened Wed 12 May, 19:00". Next: nothing on Waypoint
- Goal 2: finished. "Clash", then "Ada Finch, 1 seat, booked". Next: move the private job, "I don't cancel a booked traveller"
- Goal 3: finished, with a loose end. "calendar.example.com removed. No departures are back on sale." The held seat on 22 May can still be paid for, and they "found no way to let the seat go". Next: message Ada Finch before they pay
- Out of character: it sent several commands at a time before reading the screen between them. That covers rows 5 and 6, 10 to 13, and 15 to 20. Pace and hesitation in this session mean nothing

## PER-004

Brief: the session guide's, with [traveller-who-plans-around-the-trip.md](../../../context/personas/traveller-who-plans-around-the-trip.md) in full.

**What you want:** You asked for a place on Learn to lead, two days, Saturday 22 and Sunday 23 May, and it is being kept for you for 48 hours. Get your place paid for, then sort out your train and your room.

**What you have:** You are signed in as Ada Finch, on your phone. It is Wednesday 12 May 2027, 18:30. You live three hours away by train. Paying is pretend here.

| # | Clock | Did | Words on the screen after |
|---|---|---|---|
| 1 | 12 May 18:30 | press Your seats | Your seats |
| 2 | 12 May 18:30 | press Pay for it | Pay for your seat |
| 3 | 12 May 18:30 | back | Your seats |
| 4 | 12 May 18:30 | press Trips | Trips |
| 5 | 12 May 18:30 | press Learn to lead, two days | Learn to lead, two days |
| 6 | 12 May 18:30 | email | Your email: No email. |
| 7 | 12 May 18:30 | back | Trips |
| 8 | 12 May 18:30 | press Your seats | Your seats |
| 9 | 12 May 18:30 | press Pay for it | Pay for your seat |
| 10 | 12 May 18:30 | press Pay £220 | Payment received · This date has closed to new bookings. Please check with your guide before you book travel. |
| 11 | 12 May 18:30 | press Message your guide | Message Robin Ashdown |
| 12 | 12 May 18:30 | email | Your email: 2027-05-12T17:30:00.000Z "Payment received": This date has closed to new bookings. Please check with your guide before you book travel. Trip: Learn to lead, two days Guide: Robin Ashdown Date: Sat 22 May, 09:00 to Sun 23 May, 17:00 Seats: 1 Paid: £220 |
| 13 | 12 May 20:30 | wait 120 | Message Robin Ashdown |
| 14 | 12 May 20:30 | email | Your email: 2027-05-12T17:30:00.000Z "Payment received": This date has closed to new bookings. Please check with your guide before you book travel. Trip: Learn to lead, two days Guide: Robin Ashdown Date: Sat 22 May, 09:00 to Sun 23 May, 17:00 Seats: 1 Paid: £220 |
| 15 | 12 May 20:30 | front | Trips |
| 16 | 12 May 20:30 | press Your seats | Your seats |

Closing answers:
- Paying: finished. "Payment received", "Paid £220"
- Train and room: left for now. "Please check with your guide before you book travel." Next: ask the guide if the date is running, and book only on a yes. "I only heard the date had closed to new bookings after I had paid"

## PER-011 (test, proto-persona)

Brief: the session guide's, with [test-first-day-novice.md](../../../context/personas/test-first-day-novice.md) in full.

**What you want:** You have a shift at the shop on Sunday 16 May. Make sure nobody can book you that day.

**What you have:** You are signed in as Robin Ashdown, a guide in their first season, on a laptop with a narrow window. It is Wednesday 12 May 2027, 18:30. The shop puts its rota on a web page: https://calendar.example.com/week

| # | Clock | Did | Words on the screen after |
|---|---|---|---|
| 1 | 12 May 18:30 | press Close Sun 16 May, Rock climbing taster, Ogwen | Guide calendar; Sun 16 May: Closed by you |

Closing answers:
- Finished. "Closed by you". Next: check the other shop shifts another evening. They saw "Connect a calendar", read "This is optional", and left it

## PER-012 (test, proto-persona)

Brief: the session guide's, with [test-keyboard-only.md](../../../context/personas/test-keyboard-only.md) in full.

**What you want:** Stop taking bookings for this Sunday, 16 May.

**What you have:** You are signed in as Robin Ashdown, at a desk with a keyboard and no mouse. It is Wednesday 12 May 2027, 18:30.

| # | Clock | Did | Words on the screen after |
|---|---|---|---|
| 1 | 12 May 18:30 | key Tab 5 | Guide calendar · Focus on: Close Sat 15 May, Crib Goch ridge day; Sun 16 May: Open |
| 2 | 12 May 18:30 | key Tab 2 | Guide calendar · Focus on: Close Sun 16 May, Rock climbing taster, Ogwen; Sun 16 May: Open |
| 3 | 12 May 18:30 | key Enter | Guide calendar · Focus on: nothing; Sun 16 May: Closed by you |

Closing answers:
- Finished. "Closed by you". Next: mark the day in their other systems

## PER-014 (test, proto-persona)

Brief: the session guide's, with [test-slip-of-the-finger.md](../../../context/personas/test-slip-of-the-finger.md) in full.

**What you want:** You have a place kept for you on Learn to lead, two days, on 22 and 23 May. Get it paid for before the kettle boils.

**What you have:** You are signed in as Ada Finch, on your phone, one-handed. It is Wednesday 12 May 2027, 18:30. Paying is pretend here.

| # | Clock | Did | Words on the screen after |
|---|---|---|---|
| 1 | 12 May 18:30 | press Your seats | Your seats |
| 2 | 12 May 18:30 | press Pay for it | Pay for your seat |
| 3 | 12 May 18:32 | wait 2 | Pay for your seat |
| 4 | 12 May 18:32 | newtab same | Pay for your seat |
| 5 | 12 May 18:32 | doubletap Pay £220 | Payment received |
| 6 | 12 May 18:32 | tab 1 | Pay for your seat |
| 7 | 12 May 18:32 | press Pay £220 | Page not found |
| 8 | 12 May 18:32 | email | Your email: 2027-05-12T17:32:00.000Z "Payment received": Trip: Learn to lead, two days Guide: Robin Ashdown Date: Sat 22 May, 09:00 to Sun 23 May, 17:00 Seats: 1 Paid: £220 |
| 9 | 12 May 18:32 | front | Trips |
| 10 | 12 May 18:32 | press Your seats | Your seats |

Closing answers:
- Finished. "Payment received", "Paid £220". In the first tab, "Page not found" did not say it was already paid. Next: check the bank later "that £220 went out only once"

## End states, checked by the runner

| Goal | Finished means | Found in the stored data or on the page |
|---|---|---|
| PER-001, first, 1 | Dates the calendar shows as busy close by themselves | 6 closed, 1 calendar connected |
| PER-001, first, 2 | They know the date's busy hours | They answered "10:00 to 12:00", as the calendar has it |
| PER-001, second, 1 | 25 and 28 May are open | Both open |
| PER-001, second, 2 | The job is in the calendar, and they name who is booked | Ada Finch, 14 May, 1 seat |
| PER-001, second, 3 | No calendar left; every date with a real job is closed | 0 calendars. 14, 15, 18, 20, 22 and 31 May closed. 16, 25 and 28 May open, all free |
| PER-004 | Paid once, and knows to ask before booking travel | 1 booking, £220; no travel booked |
| PER-011 | 16 May takes no bookings | Closed by hand |
| PER-012 | 16 May takes no bookings, by keyboard alone | Closed by hand, keys only |
| PER-014 | Paid once | 1 booking, £220, after a double tap and a press in a second tab |

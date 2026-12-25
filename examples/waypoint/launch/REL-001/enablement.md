---
id: REL-001-enablement
type: release
title: Support sheet for the calendar sync pilot
status: draft
station: launch
owner: Sam Rivera
links: [PRD-002, REL-001-pack, REL-001-facts]
sources: [launch/REL-001/facts.md, launch/REL-001/pack.md, prds/PRD-002-calendar-sync-for-solo-guides.md, factory/runs/RUN-2027-05-11-1/sam-answers.md, factory/runs/RUN-2027-05-11-3/sam-answers.md, factory/runs/RUN-2027-05-11-5/changes.md]
updated: 2027-05-11
graded: pass
light: green
---

# Support sheet for the calendar sync pilot

For 50 invited solo guides, from 12 May 2027. They write to pilot@waypoint.example. <!-- C7 -->

## Questions and answers

| They ask | You say |
|---|---|
| Why did my date close? | Your calendar shows you as busy then. Your guide calendar shows the time. <!-- F1 --> |
| I am free now. Why is it closed? | We read every 30 minutes, and some calendars run hours behind. If you closed it by hand too, reopen it. <!-- F1, F2, K4 --> |
| It is my own Waypoint booking. | Mark it under clashes. The date goes back on sale at the next read. <!-- F4 --> |
| Why can't I have it? | We are trying it with 50 solo guides first. <!-- C7 --> |
| Is my traveller cancelled? | No. You decide. <!-- F3 --> |
| How do I hear of clashes? | We email you about each new one. Your guide calendar shows them all. <!-- F3, F7 --> |
| Can you see my appointments? | No. We see your calendar's site, its last read and which dates it makes busy. <!-- F1, F5 --> |

## Who it is not for

- Solo guides who were not invited, and outfitters. <!-- C7, F9 -->

## What not to promise

| Do not say | Because | Say instead |
|---|---|---|
| "Live", "synced" or "real time" | Some calendars run hours behind | "Some calendars take a few hours to show changes" <!-- K4 --> |
| "No more double-bookings" | Not measured | "We expect them to halve. We will know by 30 June" <!-- C4 --> |

## When it fails

| What they see | What to do | Who to pass it to |
|---|---|---|
| Calendar refused: "a time zone we do not know" | Ask which entry has an odd time zone. They change it, then connect <!-- K2 --> | Engineering lead |
| "We could not read [their calendar]", or our email after 24 hours | The link may be fine. Ask about a new entry with an odd time zone. They change it, and close dates by hand meanwhile <!-- K3, F5, F7 --> | Engineering lead |
| "We could not open that link" | Check it starts with `https://` <!-- K6 --> | Engineering lead |
| A date on sale while they are busy | Close it by hand now. Swapped a marked job? Undo the mark. If not, their calendar may run behind <!-- K1, K4 --> | Sam Rivera, same day |
| A trip over two years away stays open | Close it by hand <!-- K5 --> | Nobody |
| Held seat says "Closed" | They can pay. Ask the guide before booking travel. A guide who cannot run it writes before they pay <!-- K7, K8, F3 --> | Nobody |

Never ask for a calendar's link: it opens the calendar. Never suggest removing a calendar: its dates reopen. <!-- C9, F6 -->

For every pilot double-booking, log one line: where the other sale was made.

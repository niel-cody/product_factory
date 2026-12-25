---
id: REL-001
type: release
title: Release notes for calendar sync, release 1
status: draft
station: launch
owner: Sam Rivera
links: [PRD-002, REL-001-facts, STORY-026, STORY-027, STORY-028, STORY-029, STORY-030, STORY-031]
sources: [launch/REL-001/facts.md, factory/runs/RUN-2027-05-11-1/sam-answers.md]
updated: 2027-05-11
graded: pass
light: green
---

# Release notes for calendar sync, release 1

Only the team's version is sent. The invitation (`announcement.md`) replaces the customers' version, and the support sheet (`enablement.md`) replaces support's. Sam Rivera, 2027-05-11.

## For customers

If you copy busy dates into Waypoint by hand, a busy week can slip through. From 12 May, Waypoint can read your own calendar. <!-- G1, F1 -->

### What changed

- Your busy times close the departures they overlap. When a time clears, the date reopens. <!-- F1, F2 -->
- No booking is cancelled. You see each clash and decide. <!-- F3 -->
- If a busy time is only your copy of a Waypoint booking, mark it. The date goes back on sale. <!-- F4 -->
- You can see when each calendar was last read, and remove one at any time. <!-- F5, F6 -->

### What to do

- Open your guide calendar and choose "Connect a calendar". Paste the whole link, with `https://`. <!-- F1, K6 -->
- If you swap a marked job for another at the same hours, undo the mark. Otherwise the date can stay on sale. <!-- K1 -->

### What it does not do

- Some calendars take a few hours to show changes. If a date cannot wait, close it by hand. <!-- K4 -->
- It does not see a booking that is not in your calendar, or add Waypoint bookings to it. <!-- F10, F11 -->
- It cannot read a calendar with an entry in a time zone it does not know. Change that entry, or ask support. <!-- K2, K3 -->
- A repeating entry counts for two years ahead. <!-- K5 -->

## For the team

### Live

From 12 May, for 50 invited solo guides only: connect a calendar, close and reopen dates, clashes, marks, last read, emails, and removal. <!-- F1, F2, F3, F4, F5, F6, F7 -->

### Not live

- Outfitter accounts. <!-- F9 -->

### Known faults

- A swapped job can keep its mark. <!-- K1 -->
- One odd time zone stops a whole calendar, and the page does not name the entry. <!-- K2, K3 -->
- Some calendars run hours behind. <!-- K4 -->
- A repeat counts for two years only, and a link needs its `https://`. <!-- K5, K6 -->
- A held seat can still be paid for after a close. The page does not say so, and the guide cannot end the hold. <!-- K7, K8 -->

### Who to ask

Sam Rivera for the release. Ellis Marr for what was tested. Guides write to pilot@waypoint.example.

## For support

### What people will ask

| They ask | You say |
|---|---|
| Why did my date close? | Your calendar shows you as busy then. Your guide calendar shows the time. <!-- F1 --> |
| I am free now. Why is it still closed? | We read every 30 minutes, and some calendars take a few hours to show changes. If you closed it by hand too, reopen it yourself. <!-- F1, F2, K4 --> |
| Why can't I press Reopen? | Change the time in your own calendar, and the date opens by itself. If the time is your Waypoint booking, mark it under clashes. <!-- F2, F4 --> |
| Has my traveller been cancelled? | No. You decide. <!-- F3 --> |
| Can you see my appointments? | No. We see your calendar's site, its last read and which dates it makes busy. <!-- F1, F5 --> |

### Known faults

- **"It has an entry in a time zone we do not know."** Ask which entry has an odd time zone. They change it and connect again. The page does not name it. <!-- K2 -->
- **"We could not read [their calendar]."** The link may be fine. Ask whether they added an entry with an odd time zone. Closed dates stay closed; they close new ones by hand. <!-- K3 -->
- **A date is on sale but the guide is busy.** Close it by hand. If they swapped a marked job, they undo the mark. <!-- K1 -->
- **"We could not open that link."** Check it starts with `https://`. <!-- K6 -->
- **A trip over two years away stays open.** Close it by hand. <!-- K5 -->
- **A traveller's held seat shows "Closed".** They can still pay. A guide who cannot run it writes before they pay. <!-- K7, K8 -->

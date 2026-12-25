---
id: RUN-2027-05-11-5-changes
type: run
title: Launch lines changed after the grade, for Sam Rivera
status: draft
station: launch
owner: Sam Rivera
links: [REL-001-facts, REL-001, REL-001-pack, REL-001-announcement, REL-001-enablement]
sources: [factory/runs/RUN-2027-05-11-5/grader.md, factory/runs/RUN-2027-05-11-2/sam-answers.md, factory/runs/RUN-2027-05-11-3/launch-changes.md]
updated: 2027-05-11
graded: none
light: amber
---

# Launch lines changed after the grade, for Sam Rivera

The grade found that support tells guides too little about what it can see, and that three pieces leave out known faults. These are every line that changed, before and after. Nothing has been sent.

## announcement.md

1. Before: `` When you copy busy dates into Waypoint by hand, the copy can fall behind. Then a traveller books a day you already sold. ``
   After: `` When you copy busy dates into Waypoint by hand, the copy can fall behind. Then a traveller books a day you sold. ``
2. Before: `` **To start,** open your guide calendar in a web browser and choose "Connect a calendar". ``
   After: `` **To start,** open your calendar in a web browser and copy its link. In Waypoint, choose "Connect a calendar" and paste it, with `https://`. ``
3. Before: `` - Some calendars take a few hours to show changes. Close urgent dates by hand. ``
   After: `` - Some calendars take hours to show changes. Close urgent dates by hand. ``
4. Before: `` - If you mark a job as your Waypoint booking, then swap it for another at the same hours, undo the mark. Otherwise the date can stay on sale. ``
   After: `` - If you mark a job as your Waypoint booking, then swap it for another, undo the mark. Otherwise it can stay on sale. ``
5. Before: `` It runs six weeks. Stay connected, and tell us about any double-booking. We expect them to halve, and will know by 30 June. ``
   After: `` It runs six weeks. Stay connected. Tell us about any double-booking. We expect them to halve, and will know by 30 June. ``

## enablement.md

1. Before: `` | I am free now. Why is it closed? | We read every 30 minutes. If you closed it by hand too, reopen it yourself. | ``
   After: `` | I am free now. Why is it closed? | We read every 30 minutes, and some calendars run hours behind. If you closed it by hand too, reopen it. | ``
2. Before: none
   After: `` | Why can't I have it? | We are trying it with 50 solo guides first. | ``
3. Before: `` | Can you see my appointments? | No. Only your calendar's site and when it was last read. | ``
   After: `` | Can you see my appointments? | No. We see its site, when it was last read, and which dates it makes busy. | ``
4. Before: `` - Solo guides who were not invited. ``
   After: `` - Solo guides who were not invited, and outfitters. ``
5. Before: `` - Outfitters and their guides. No date is set. ``
   After: none, line cut
6. Before: `` | "No more double-bookings" | Not measured yet | "We expect them to halve. We will know by 30 June" | ``
   After: `` | "No more double-bookings" | Not measured | "We expect them to halve. We will know by 30 June" | ``
7. Before: `` | Calendar refused: "a time zone we do not know" | Ask which entry has an odd time zone. They change it and connect again | Engineering lead | ``
   After: `` | Calendar refused: "a time zone we do not know" | Ask which entry has an odd time zone. They change it, then connect | Engineering lead | ``
8. Before: `` | "We could not read [their calendar]", or our email after 24 hours | The link may be fine. Ask about a new entry with an odd time zone. Close new dates by hand | Engineering lead | ``
   After: `` | "We could not read [their calendar]", or our email after 24 hours | The link may be fine. Ask about a new entry with an odd time zone. They change it, and close dates by hand meanwhile | Engineering lead | ``
9. Before: `` | A date on sale while they are busy | Close it by hand now. Did they swap a marked job? If so, undo the mark. If not, their calendar may be running behind | Sam Rivera, same day | ``
   After: `` | A date on sale while they are busy | Close it by hand now. Swapped a marked job? Undo the mark. If not, their calendar may run behind | Sam Rivera, same day | ``
10. Before: `` | Traveller's held seat says "Closed" | They can still pay, and should ask the guide before booking travel. A guide who cannot run it messages them first | Nobody | ``
   After: `` | Held seat says "Closed" | They can still pay, but should ask the guide first. A guide who cannot run it writes to them | Nobody | ``
11. Before: `` Never ask for a calendar's link: whoever holds it can read the calendar. Never suggest removing a calendar as a fix: its dates reopen. ``
   After: `` Never ask for a calendar's link: it opens the calendar. Never suggest removing a calendar: its dates reopen. ``

## notes.md

1. Before: none
   After: `` - A repeat counts for two years only, and a link needs its `https://`. ``
2. Before: none
   After: `` - A held seat can still be paid for after a close. The page does not say so, and the guide cannot end the hold. ``
3. Before: `` | Can you see my appointments? | No. We see your calendar's site and when it was last read. | ``
   After: `` | Can you see my appointments? | No. We see its site, when it was last read, and which dates it makes busy. | ``
4. Before: `` - **"We could not read [their calendar]."** The link may be fine. Ask whether they added an entry with an odd time zone. Dates already closed stay closed; they close new ones by hand. ``
   After: `` - **"We could not read [their calendar]."** The link may be fine. Ask whether they added an entry with an odd time zone. Closed dates stay closed; they close new ones by hand. ``
5. Before: `` - **A date is on sale but the guide is busy.** Ask if they swapped a marked job. If so, they undo the mark. They close the date by hand now. ``
   After: `` - **A date is on sale but the guide is busy.** Close it by hand. If they swapped a marked job, they undo the mark. ``
6. Before: `` - **A traveller's held seat shows "Closed".** They can still pay. ``
   After: `` - **A traveller's held seat shows "Closed".** They can still pay. A guide who cannot run it writes to them. ``

## pack.md

1. Before: `` | C8 | Open a web browser: phone apps often leave the link out | does | F1, connect screen | ``
   After: `` | C8 | Copy your calendar's link in a web browser: phone apps often leave it out | does | F1, connect screen | ``
2. Before: `` | 4 | The 50: access, then the invitation | 12 May | Sam Rivera | Support has read the sheet | ``
   After: `` | 4 | The 50: access, then the invitation. The team: its notes | 12 May | Sam Rivera | Support has read the sheet; the store is clean | ``

## facts.md

1. Before: `` | F5 | STORY-030 | See when each calendar was last read. Its dates stay closed if it cannot be read | shipped | The 50; support sees the last read | bc87c32 | pass | tests/REL-001-verdict.md | ``
   After: `` | F5 | STORY-030 | See when each calendar was last read. Its dates stay closed if it cannot be read | shipped | The 50; support sees the site, the last read and which dates are busy | bc87c32 | pass | tests/REL-001-verdict.md | ``
2. Before: `` F7 and F8 were `not shipped` until 11 May, because the tested build used stand-ins. That day the engineering lead confirmed in writing that the real ones are live, and Ellis Marr connected a real calendar. The email, the payment and the calendar were tried on d658402. bc87c32 changes none of the three: it changes Waypoint's own ids, its log, and what is deleted on 1 July. ``
   After: `` F7 and F8 were `not shipped` until 11 May, because the tested build used stand-ins. That day the engineering lead confirmed in writing that the real ones are live, and Ellis Marr connected a real calendar. The email, the payment and the calendar were tried that day, before bc87c32. bc87c32 changes none of the three: it changes Waypoint's own ids, its log, and what is deleted on 1 July. ``

## Sam Rivera's answer, 2027-05-11

Shown: every line above.

> "Yes to all of it. The one about what we can see matters most. A guide has to be able to trust that answer."

Asked too: may the invitation leave out the odd time zone, the two-year limit and the held seat?

> "Yes. Those stay on the support sheet. Few will meet them, and the page tells them when they do."

## After the second grade

It passed, with four small wording faults (`grader-2.md`). Each line that changed:

1. `facts.md`. Before: `` were tried that day, before bc87c32. bc87c32 changes ``
   After: `` were tried that day, on a build the notes do not name. bc87c32 changes ``
2. `enablement.md`. Before: `` They can still pay, but should ask the guide first. A guide who cannot run it writes to them ``
   After: `` They can pay. Ask the guide before booking travel. A guide who cannot run it writes before they pay ``
3. `enablement.md`. Before: `` No. We see its site, when it was last read, and which dates it makes busy. ``
   After: `` No. We see your calendar's site, its last read and which dates it makes busy. ``
4. `notes.md`. Before: `` A guide who cannot run it writes to them. ``
   After: `` A guide who cannot run it writes before they pay. ``
5. `notes.md`. Before: `` No. We see its site, when it was last read, and which dates it makes busy. ``
   After: `` No. We see your calendar's site, its last read and which dates it makes busy. ``
6. `announcement.md`. Before: `` Otherwise it can stay on sale. ``
   After: `` Otherwise the date can stay on sale. ``
7. `announcement.md`. Before: `` Tell us about any double-booking. ``
   After: `` Tell us about double-bookings. ``

Sam Rivera, 2027-05-11, shown each line, and told that no page mentions the two-year limit on repeats, so the page does not tell a guide as Sam Rivera had thought:

> "Yes to these. The two-year one can still stay out of the invitation. Nobody lists a trip for 2029 yet, and support has the line."

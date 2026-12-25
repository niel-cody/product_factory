---
id: RUN-2027-05-11-1-changes
type: run
title: Changed lines in the launch pieces, for Sam Rivera
status: draft
station: launch
owner: Sam Rivera
links: [REL-001-facts, REL-001, REL-001-pack, REL-001-announcement, REL-001-enablement]
sources: [factory/runs/RUN-2027-05-11-1/sam-answers.md, signals/2027-05-11-before-the-pilot-opens.md]
updated: 2027-05-11
graded: none
light: amber
---

# Changed lines in the launch pieces, for Sam Rivera

Every line that changed after the answers of 11 May 2027, before and after. Nothing has been sent. Hidden row markers are left out. Each file's `sources` also names the answers it now rests on.

In the support sheet, "No more double-bookings" and "A date on sale while they are busy" changed for length only.

## The invitation

`launch/REL-001/announcement.md`

1. Before: `` Questions: [Ask: contact] ``
   After: `` Questions: write to pilot@waypoint.example ``

## The support sheet

`launch/REL-001/enablement.md`

1. Before: `` For 50 invited solo guides, from 12 May 2027. ``
   After: `` For 50 invited solo guides, from 12 May 2027. They write to pilot@waypoint.example. ``
2. Before: none
   After: `` | How do I hear of clashes? | We email you about each new one. Your guide calendar shows them all. | ``
3. Before: `` | "No more double-bookings" | Not measured, and it sees only the calendar | "We expect them to halve. We will know by 30 June" | ``
   After: `` | "No more double-bookings" | Not measured yet | "We expect them to halve. We will know by 30 June" | ``
4. Before: `` | "We will email you" | Real emails are unconfirmed | "Check your guide calendar" | ``
   After: none, line cut
5. Before: `` | Calendar refused: "a time zone we do not know" | Ask which entry has an odd time zone. They change it and connect again | Engineering (Ask) | ``
   After: `` | Calendar refused: "a time zone we do not know" | Ask which entry has an odd time zone. They change it and connect again | Engineering lead | ``
6. Before: `` | "We could not read [their calendar]" | The link may be fine. Ask about a new entry with an odd time zone. Close new dates by hand meanwhile | Engineering (Ask) | ``
   After: `` | "We could not read [their calendar]", or our email after 24 hours | The link may be fine. Ask about a new entry with an odd time zone. Close new dates by hand | Engineering lead | ``
7. Before: `` | "We could not open that link" | Check it starts with `https://` | Engineering (Ask) | ``
   After: `` | "We could not open that link" | Check it starts with `https://` | Engineering lead | ``
8. Before: `` | A date on sale while they are busy | Close it by hand now. Then ask: did they swap a marked job? If so, undo the mark. If not, their calendar may be running behind | Sam Rivera, same day | ``
   After: `` | A date on sale while they are busy | Close it by hand now. Did they swap a marked job? If so, undo the mark. If not, their calendar may be running behind | Sam Rivera, same day | ``
9. Before: `` For every pilot double-booking, log where the other sale was made. ``
   After: `` For every pilot double-booking, log one line: where the other sale was made. ``

## The notes

`launch/REL-001/notes.md`

1. Before: none
   After: `` Only the team's version is sent. The invitation (`announcement.md`) replaces the customers' version, and the support sheet (`enablement.md`) replaces support's. Sam Rivera, 2027-05-11. ``
2. Before: `` From 12 May, for 50 invited solo guides only: connect a calendar, close and reopen dates, clashes, marks, last read, and removal. ``
   After: `` From 12 May, for 50 invited solo guides only: connect a calendar, close and reopen dates, clashes, marks, last read, emails, and removal. ``
3. Before: `` - Unconfirmed: real emails, sign-in, payment and calendar sites. The tested build used stand-ins. ``
   After: none, line cut
4. Before: `` Sam Rivera for the release. Ellis Marr for what was tested. ``
   After: `` Sam Rivera for the release. Ellis Marr for what was tested. Guides write to pilot@waypoint.example. ``

## The pack

`launch/REL-001/pack.md`

1. Before: `` Recommended: invited. Only 50 guides can use it. Waiting for Sam Rivera's yes. ``
   After: `` Invited. Only 50 guides can use it. Agreed by Sam Rivera, 2027-05-11. ``
2. Before: `` Left out: the one-pager, because nobody outside the pilot can have it. ``
   After: `` Left out: the one-pager, because nobody outside the pilot can have it. The invitation and the support sheet replace the customer and support notes. ``
3. Before: `` Waiting for Sam Rivera's yes. ``
   After: `` Agreed by Sam Rivera, 2027-05-11. ``
4. Before: `` | 1 | Sam Rivera: word that emails, sign-in and payment are real, and how reading stops | 11 May | Ask: engineering lead | none | ``
   After: `` | 1 | Sam Rivera: word that emails, sign-in and payment are real, and how reading stops | Done, 11 May | Engineering lead | none | ``
5. Before: `` | 2 | Sam Rivera: one real calendar tried | 11 May | Ask: Ellis Marr | Step 1 | ``
   After: `` | 2 | Sam Rivera: one real calendar tried | Done, 11 May | Ellis Marr | none | ``
6. Before: `` | 3 | Support: the sheet | 12 May, morning | Ask: support lead | Sheet approved; support agrees to log each double-booking's cause | ``
   After: `` | 3 | Support: the sheet | 12 May, morning | Support lead | Sheet approved. Support has agreed to log each double-booking | ``
7. Before: `` | 4 | The 50: access, then the invitation | 12 May | Sam Rivera | Steps 1 to 3 | ``
   After: `` | 4 | The 50: access, then the invitation | 12 May | Sam Rivera | Support has read the sheet | ``
8. Before: `` **How to stop (proposed).** Signal: a date sold because a calendar failed to keep it closed, or anyone but the guide seeing a link or an event's title. Who decides: Sam Rivera. What is switched off: Ask; no stop for everyone was tested. Never remove calendars, as that reopens dates. What people are told: "We have stopped reading your calendar. Dates it closed stay closed until you open them. Close new ones by hand." ``
   After: `` | 5 | The 50: a question on SummitSeat's import | By 26 May | Sam Rivera | none | ``
9. Before: none
   After: `` **How to stop.** Signal (proposed): a date sold because a calendar failed to keep it closed, or anyone but the guide seeing a link or an event's title. Who decides: Sam Rivera. What is switched off: every read, by one setting the engineering lead has tried on a copy. Dates stay closed and nothing is removed. What people are told (proposed): "We have stopped reading your calendar. Dates it closed stay closed until you open them. Close new ones by hand." ``
10. Before: `` | 50 guides; 43 double-bookings on 1,240 bookings, 3.5 per 100 (booking data) | Other guides and outfitters do not hear yet | Low to medium (0.4), PRD-002's own; a failed step 2 would lower it | 2027-06-30: double-bookings per 100 | ``
   After: `` | 50 guides; 43 double-bookings on 1,240 bookings, 3.5 per 100 (booking data) | Other guides and outfitters do not hear yet | Low to medium (0.4), PRD-002's own; a fault in week one would lower it | 2027-06-30: double-bookings per 100 | ``

## The facts

`launch/REL-001/facts.md`

1. Before: `` | F7 | part of STORY-028, STORY-030 | Get these messages as real emails | not shipped | nobody: a practice outbox only | none | words and timing only | build/README.md, What is pretend | ``
   After: `` | F7 | part of STORY-028, STORY-030 | Get an email about new clashes, and about a calendar not read for 24 hours | shipped | The 50, from 12 May | d658402, live email by a setting | words and timing pass; one real email sent | signals/2027-05-11-before-the-pilot-opens.md | ``
2. Before: `` | F8 | part of all six | Use it with real sign-in, payment and outside calendar sites | not shipped | nobody: stand-ins | none | none | build/README.md, What is pretend | ``
   After: `` | F8 | part of all six | Use it with real sign-in, payment and calendar sites | shipped | The 50 and their travellers, from 12 May | d658402, live parts by settings | one £1 payment; one real calendar | signals/2027-05-11-before-the-pilot-opens.md | ``
3. Before: `` F7 and F8 are the skill's rule: a part the build notes call simulated has not shipped. They may work in the live product. No file here says so. ``
   After: `` F7 and F8 were `not shipped` until 11 May, because the tested build used stand-ins. That day the engineering lead confirmed in writing that the real ones are live, and Ellis Marr connected a real calendar. ``
4. Before: `` | What the reader can now do | Rows | Why it matters to them | Source | ``
   After: `` | # | What the reader can now do | Rows | Why it matters to them | Source | ``
5. Before: `` |---|---|---|---| ``
   After: `` |---|---|---|---|---| ``
6. Before: `` | Let their own calendar close and reopen dates | F1, F2 | One guide spends about 40 minutes a week copying dates, and skips busy weeks | signals/2026-11-18-guide-interviews.md, 1 | ``
   After: `` | G1 | Let their own calendar close and reopen dates | F1, F2 | One guide spends about 40 minutes a week copying dates, and skips busy weeks | signals/2026-11-18-guide-interviews.md, 1 | ``
7. Before: `` | Decide each clash themselves | F3, F4 | One of five guides left all three clashes alone, to ring the travellers first | signals/2027-04-02-five-guides-try-the-prototype.md | ``
   After: `` | G2 | Decide each clash themselves | F3, F4, F7 | One of five guides left all three clashes alone, to ring the travellers first | signals/2027-04-02-five-guides-try-the-prototype.md | ``
8. Before: `` | Know how fresh it is, and leave when they like | F5, F6 | One guide would accept half an hour's delay, but not half a day's | signals/2027-04-02-five-guides-try-the-prototype.md | ``
   After: `` | G3 | Know how fresh it is, and leave when they like | F5, F6 | One guide would accept half an hour's delay, but not half a day's | signals/2027-04-02-five-guides-try-the-prototype.md | ``
9. Before: `` Waiting for Sam Rivera's yes to the table and the groups. ``
   After: `` Owner's answer: "Yes to the table and the groups. Change the two rows on stand-ins, now we know." Sam Rivera, 2027-05-11 ``
10. Before: `` | Five of six guides interviewed copy dates into Waypoint by hand (signals/2026-11-18-guide-interviews.md) | Telling guides now means some meet K1 to K6, and support explains them | Medium (0.5). F7 and F8 hold it down; engineering's word and one real calendar connected would raise it | 2027-05-26: each shipped row against the live product, and support's questions so far | ``
   After: `` | Five of six guides interviewed copy dates into Waypoint by hand (signals/2026-11-18-guide-interviews.md) | Telling guides now means some meet K1 to K6, and support explains them | Medium (0.5), as called. Engineering's word and one real calendar have since come in. A second kind of real calendar would raise it; a fault in week one would lower it | 2027-05-26: each shipped row against the live product, and support's questions so far | ``

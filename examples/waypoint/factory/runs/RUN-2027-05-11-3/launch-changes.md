---
id: RUN-2027-05-11-3-launch-changes
type: run
title: Launch lines moved to the released build, for Sam Rivera
status: draft
station: launch
owner: Sam Rivera
links: [REL-001-facts, REL-001-enablement, REL-001-verdict]
sources: [tests/REL-001-verdict.md, factory/runs/RUN-2027-05-11-3/sam-answers.md, factory/runs/RUN-2027-05-11-1/changes.md]
updated: 2027-05-11
graded: none
light: amber
---

# Launch lines moved to the released build, for Sam Rivera

Every line that changed when the release moved from d658402 to bc87c32, before and after. The invitation and the notes do not change. In the pack, the word "(proposed)" goes twice, on Sam Rivera's yes to the signal and the words. Each file's `sources` also names what it now rests on. Nothing has been sent.

## The support sheet

`launch/REL-001/enablement.md`

1. Before: `` | Why can't I have it? | We are trying it with 50 solo guides first. | ``
   After: none, line cut to keep the sheet to its limit. "Who it is not for" says it
2. Before: `` | Traveller's held seat says "Closed" | They can still pay. They should check with the guide before booking travel | Nobody | ``
   After: `` | Traveller's held seat says "Closed" | They can still pay, and should ask the guide before booking travel. A guide who cannot run it messages them first | Nobody | ``

## The facts

`launch/REL-001/facts.md`

1. Before: `` Verdict: Green, 2027-05-11, on build d658402 (tests/REL-001-verdict.md) ``
   After: `` Verdict: Amber, 2027-05-11, on build bc87c32 (tests/REL-001-verdict.md). One part of one row cannot be tried on the practice checkout ``
2. Before: `` Release decision: "Yes. Release d658402 to the 50 invited guides on 12 May. Nobody else." Sam Rivera, 2027-05-11 ``
   After: `` Release decision: "Yes, on Amber. Release bc87c32 to the 50 invited guides on 12 May. Nobody else." Sam Rivera, 2027-05-11 ``
3. Before: `` | F1 | STORY-026 | Connect their own calendars by link. Busy times close the departures they overlap | shipped | The 50, from 12 May | d658402 | pass | tests/REL-001-verdict.md | ``
   After: `` | F1 | STORY-026 | Connect their own calendars by link. Busy times close the departures they overlap | shipped | The 50, from 12 May | bc87c32 | pass | tests/REL-001-verdict.md | ``
4. Before: `` | F2 | STORY-027 | See a departure reopen by itself when the time clears, unless they also closed it by hand | shipped | The 50, from 12 May | d658402 | pass | tests/REL-001-verdict.md | ``
   After: `` | F2 | STORY-027 | See a departure reopen by itself when the time clears, unless they also closed it by hand | shipped | The 50, from 12 May | bc87c32 | pass | tests/REL-001-verdict.md | ``
5. Before: `` | F3 | STORY-028 | See each clash with a booking or held seat, and decide. No booking is cancelled | shipped | The 50; late payers read one line | d658402 | pass | tests/REL-001-verdict.md | ``
   After: `` | F3 | STORY-028 | See each clash with a booking or held seat, and decide. No booking is cancelled | shipped | The 50; late payers read one line | bc87c32 | pass | tests/REL-001-verdict.md | ``
6. Before: `` | F4 | STORY-029 | Mark a busy time as their Waypoint booking, so the date reopens. Undo the mark | shipped | The 50; Sam Rivera sees the counts | d658402 | pass | tests/REL-001-verdict.md | ``
   After: `` | F4 | STORY-029 | Mark a busy time as their Waypoint booking, so the date reopens. Undo the mark | shipped | The 50; Sam Rivera sees the counts | bc87c32 | pass; one part blocked | tests/REL-001-verdict.md | ``
7. Before: `` | F5 | STORY-030 | See when each calendar was last read. Its dates stay closed if it cannot be read | shipped | The 50; support sees the last read | d658402 | pass | tests/REL-001-verdict.md | ``
   After: `` | F5 | STORY-030 | See when each calendar was last read. Its dates stay closed if it cannot be read | shipped | The 50; support sees the last read | bc87c32 | pass | tests/REL-001-verdict.md | ``
8. Before: `` | F6 | STORY-031 | Remove a calendar, after seeing which dates reopen | shipped | The 50, from 12 May | d658402 | pass | tests/REL-001-verdict.md | ``
   After: `` | F6 | STORY-031 | Remove a calendar, after seeing which dates reopen | shipped | The 50, from 12 May | bc87c32 | pass | tests/REL-001-verdict.md | ``
9. Before: `` | F7 | part of STORY-028, STORY-030 | Get an email about new clashes, and about a calendar not read for 24 hours | shipped | The 50, from 12 May | d658402, live email by a setting | words and timing pass; one real email sent | signals/2027-05-11-before-the-pilot-opens.md | ``
   After: `` | F7 | part of STORY-028, STORY-030 | Get an email about new clashes, and about a calendar not read for 24 hours | shipped | The 50, from 12 May | bc87c32, live email by a setting | words and timing pass; one real email sent | signals/2027-05-11-before-the-pilot-opens.md | ``
10. Before: `` | F8 | part of all six | Use it with real sign-in, payment and calendar sites | shipped | The 50 and their travellers, from 12 May | d658402, live parts by settings | one £1 payment; one real calendar | signals/2027-05-11-before-the-pilot-opens.md | ``
   After: `` | F8 | part of all six | Use it with real sign-in, payment and calendar sites | shipped | The 50 and their travellers, from 12 May | bc87c32, live parts by settings | one £1 payment; one real calendar | signals/2027-05-11-before-the-pilot-opens.md | ``
11. Before: `` F7 and F8 were `not shipped` until 11 May, because the tested build used stand-ins. That day the engineering lead confirmed in writing that the real ones are live, and Ellis Marr connected a real calendar. ``
   After: `` F7 and F8 were `not shipped` until 11 May, because the tested build used stand-ins. That day the engineering lead confirmed in writing that the real ones are live, and Ellis Marr connected a real calendar. The email, the payment and the calendar were tried on d658402. bc87c32 changes none of the three: it changes Waypoint's own ids, its log, and what is deleted on 1 July. ``
12. Before: none
   After: `` | K8 | A guide who cannot run a date cannot end a traveller's hold on it | A guide with a held seat on a closed date | Message the traveller before they pay | tests/REL-001-verdict.md, F36 | ``
13. Before: `` Left out: the verdict's F17, F20 and F21. They are improvements that wait for the pilot's results, and none closes or opens a wrong date. ``
   After: `` Left out: the verdict's F17, F20 and F21. They are improvements that wait for the pilot's results, and none closes or opens a wrong date. F35 is left out too: nobody meets it on a page. ``
14. Before: `` | Five of six guides interviewed copy dates into Waypoint by hand (signals/2026-11-18-guide-interviews.md) | Telling guides now means some meet K1 to K6, and support explains them | Medium (0.5), as called. Engineering's word and one real calendar have since come in. A second kind of real calendar would raise it; a fault in week one would lower it | 2027-05-26: each shipped row against the live product, and support's questions so far | ``
   After: `` | Five of six guides interviewed copy dates into Waypoint by hand (signals/2026-11-18-guide-interviews.md) | Telling guides now means some meet K1 to K8, and support explains them | Medium (0.5), as called. Engineering's word and one real calendar have since come in. A second kind of real calendar would raise it; a fault in week one would lower it | 2027-05-26: each shipped row against the live product, and support's questions so far | ``

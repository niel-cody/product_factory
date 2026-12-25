---
id: REL-001-facts
type: release
title: Facts for calendar sync, release 1
status: draft
station: launch
owner: Sam Rivera
links: [PRD-002, REL-001-build, REL-001-verdict, STORY-026, STORY-027, STORY-028, STORY-029, STORY-030, STORY-031]
sources: [tests/REL-001-verdict.md, factory/runs/RUN-2027-05-10-1/people-answers.md, stories/REL-001-build-brief.md, stories/STORY-026-connect-a-calendar-so-busy-times-close-departures.md, stories/STORY-027-reopen-a-departure-when-the-calendar-frees.md, stories/STORY-028-tell-the-people-a-closed-departure-affects.md, stories/STORY-029-find-the-closes-a-calendar-should-not-have-made.md, stories/STORY-030-keep-dates-closed-while-a-calendar-cannot-be-read.md, stories/STORY-031-remove-a-calendar-after-seeing-what-reopens.md, build/README.md, prds/PRD-002-calendar-sync-for-solo-guides.md, tests/REV-008-persona-uat.md, factory/runs/RUN-2027-05-11-3/sam-answers.md, factory/runs/RUN-2027-05-11-3/build-REL-001-order.md, signals/2026-11-18-guide-interviews.md, signals/2027-04-02-five-guides-try-the-prototype.md, factory/runs/RUN-2027-03-26-1/build-STORY-026.md, factory/runs/RUN-2027-03-26-1/build-STORY-028.md, factory/runs/RUN-2027-03-26-1/build-STORY-030.md, factory/runs/RUN-2027-05-11-1/sam-answers.md, signals/2027-05-11-before-the-pilot-opens.md]
updated: 2027-05-11
graded: pass
light: green
---

# Facts for calendar sync, release 1

Verdict: Amber, 2027-05-11, on build bc87c32 (tests/REL-001-verdict.md). One part of one row cannot be tried on the practice checkout
Release decision: "Yes, on Amber. Release bc87c32 to the 50 invited guides on 12 May. Nobody else." Sam Rivera, 2027-05-11

Written on 11 May, the day before release. `shipped` holds from 12 May 2027. If the release moves, so does every date in these files.

## What shipped

"The 50" are the invited solo guides, by the release decision above.

| # | Story | What someone can now do | State | Who can see it | Build link | Tests | Source |
|---|---|---|---|---|---|---|---|
| F1 | STORY-026 | Connect their own calendars by link. Busy times close the departures they overlap | shipped | The 50, from 12 May | bc87c32 | pass | tests/REL-001-verdict.md |
| F2 | STORY-027 | See a departure reopen by itself when the time clears, unless they also closed it by hand | shipped | The 50, from 12 May | bc87c32 | pass | tests/REL-001-verdict.md |
| F3 | STORY-028 | See each clash with a booking or held seat, and decide. No booking is cancelled | shipped | The 50; late payers read one line | bc87c32 | pass | tests/REL-001-verdict.md |
| F4 | STORY-029 | Mark a busy time as their Waypoint booking, so the date reopens. Undo the mark | shipped | The 50; Sam Rivera sees the counts | bc87c32 | pass; one part blocked | tests/REL-001-verdict.md |
| F5 | STORY-030 | See when each calendar was last read. Its dates stay closed if it cannot be read | shipped | The 50; support sees the site, the last read and which dates are busy | bc87c32 | pass | tests/REL-001-verdict.md |
| F6 | STORY-031 | Remove a calendar, after seeing which dates reopen | shipped | The 50, from 12 May | bc87c32 | pass | tests/REL-001-verdict.md |
| F7 | part of STORY-028, STORY-030 | Get an email about new clashes, and about a calendar not read for 24 hours | shipped | The 50, from 12 May | bc87c32, live email by a setting | words and timing pass; one real email sent | signals/2027-05-11-before-the-pilot-opens.md |
| F8 | part of all six | Use it with real sign-in, payment and calendar sites | shipped | The 50 and their travellers, from 12 May | bc87c32, live parts by settings | one £1 payment; one real calendar | signals/2027-05-11-before-the-pilot-opens.md |
| F9 | none | Connect a calendar on an outfitter's account | not shipped | nobody | none | none | prds/PRD-002-calendar-sync-for-solo-guides.md, Non-scope |
| F10 | none | Have Waypoint bookings written into their own calendar | not shipped | nobody | none | none | prds/PRD-002-calendar-sync-for-solo-guides.md, Non-scope |
| F11 | none | Have sales outside any calendar close a date | not shipped | nobody | none | none | prds/PRD-002-calendar-sync-for-solo-guides.md, Non-scope |

F7 and F8 were `not shipped` until 11 May, because the tested build used stand-ins. That day the engineering lead confirmed in writing that the real ones are live, and Ellis Marr connected a real calendar. The email, the payment and the calendar were tried that day, on a build the notes do not name. bc87c32 changes none of the three: it changes Waypoint's own ids, its log, and what is deleted on 1 July.

## Known faults

| # | What goes wrong | Who meets it | What to do meanwhile | Source |
|---|---|---|---|---|
| K1 | A marked job swapped for another at the same hours keeps its mark, so the date stays on sale | A guide who swaps between two reads | Undo the mark | tests/REL-001-verdict.md, F27 |
| K2 | One entry in an unknown time zone gets the whole calendar refused, and the page does not say which | A guide connecting | Find and change that entry | tests/REL-001-verdict.md, F29 |
| K3 | The same entry added later stops the reading. The guide is told to check the link, which may be fine | A connected guide | Change that entry; close dates by hand | tests/REL-001-verdict.md, F30 |
| K4 | Some calendars take a few hours to show changes | Guides on those calendars | Close the date by hand | PRD-002 rule 18 |
| K5 | A repeating entry counts for two years ahead only | A guide listing further ahead | Close the date by hand | PRD-002 rule 9 |
| K6 | A link without `https://` is refused, and the page does not say why | A guide connecting | Add `https://` | tests/REL-001-verdict.md, F19 |
| K7 | A traveller with a held seat sees "Closed", with no word that they can still pay | Travellers with a held seat | Tell them they can still pay | tests/REL-001-verdict.md, F18 |
| K8 | A guide who cannot run a date cannot end a traveller's hold on it | A guide with a held seat on a closed date | Message the traveller before they pay | tests/REL-001-verdict.md, F36 |

Left out: the verdict's F17, F20 and F21. They are improvements that wait for the pilot's results, and none closes or opens a wrong date. F35 is left out too: nobody meets it on a page.

## Groups

| # | What the reader can now do | Rows | Why it matters to them | Source |
|---|---|---|---|---|
| G1 | Let their own calendar close and reopen dates | F1, F2 | One guide spends about 40 minutes a week copying dates, and skips busy weeks | signals/2026-11-18-guide-interviews.md, 1 |
| G2 | Decide each clash themselves | F3, F4, F7 | One of five guides left all three clashes alone, to ring the travellers first | signals/2027-04-02-five-guides-try-the-prototype.md |
| G3 | Know how fresh it is, and leave when they like | F5, F6 | One guide would accept half an hour's delay, but not half a day's | signals/2027-04-02-five-guides-try-the-prototype.md |

Owner's answer: "Yes to the table and the groups. Change the two rows on stand-ins, now we know." Sam Rivera, 2027-05-11

## Output contract

| Baseline | Trade-off | Confidence | Check date |
|---|---|---|---|
| Five of six guides interviewed copy dates into Waypoint by hand (signals/2026-11-18-guide-interviews.md) | Telling guides now means some meet K1 to K8, and support explains them | Medium (0.5), as called. Engineering's word and one real calendar have since come in. A second kind of real calendar would raise it; a fault in week one would lower it | 2027-05-26: each shipped row against the live product, and support's questions so far |

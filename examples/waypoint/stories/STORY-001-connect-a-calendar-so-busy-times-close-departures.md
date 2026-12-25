---
id: STORY-001
type: story
title: Connect a calendar so its busy times close departures
status: superseded
station: stories
owner: Sam Rivera
links: [PRD-001, PRD-002, DEC-058]
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, context/glossary.md, decisions/DEC-020-prd-001-story-rulings.md]
updated: 2027-03-08
graded: none
light: amber
---

# Connect a calendar so its busy times close departures

> Superseded on 2027-03-08 by [PRD-002](../prds/PRD-002-calendar-sync-for-solo-guides.md), release 1 for solo guides only (DEC-058). Kept as written, as notes for the second release.

## Story

As PER-001, the solo guide whose real calendar lives elsewhere, I want to paste my calendar's feed link into Waypoint, so that departures my busy times overlap stop selling.

Size: M. Watch: yes, a busy time in a test calendar closes a departure on screen. Stop: yes, a solo guide is protected with nothing else built. Five days: yes, about four, for the read and the refusal. One session: yes, it loads what Links lists.

## Problem

The PRD's Problem reads: “Guides keep their real availability in a calendar outside Waypoint and copy it in by hand, so the guide calendar drifts and travellers book seats the guide has already sold or committed elsewhere.” (PRD-001: Problem) [E: prds/PRD-001-guide-calendar-sync.md] The PRD adds: “The copying takes one solo guide about 40 minutes a week” (PRD-001: Problem). [E: prds/PRD-001-guide-calendar-sync.md]

## Acceptance criteria

- [ ] @STORY-001 @AC1 Given a solo guide's own departure, When they connect a readable feed with a busy time over it, Then the read closes it to new bookings. (PRD-001: Scope, Connect a feed, first sentence; Scope, Block for a solo guide; Rule 2; D1) open: OQ3
- [ ] @STORY-001 @AC2 Given that departure, When it is one "that ends before the busy time starts, or starts after it ends", Then it "is not closed by it". (PRD-001: Rule 2) open: OQ3
- [ ] @STORY-001 @AC3 Given "A link that cannot be read", When the guide saves it, Then it "is refused at once, with the reason, and nothing is saved"; the check "fetches it once, keeps nothing from it and closes nothing". (PRD-001: Scope, Connect a feed, fifth sentence) open: OQ2, OQ3
- [ ] @STORY-001 @AC4 Given events with titles, descriptions, locations and attendees, some tentative, some in a named zone, some with none, some by date, When the feed is read, Then "Apart from the pilot counts in rule 14, Waypoint stores only the start and end of each busy time from a feed, and whether the feed marks it tentative" (STORY-019); "Each start and end is kept in the form the feed gives it", and "a time zone the feed names is used to fix the moment and is not kept"; the rest is in nothing "Waypoint stores, shows or exports". (PRD-001: Rule 1, first, second and last sentences; Scope, Read busy and free times only; D24) open: OQ3, OQ1, STORY-006 OQ1
- [ ] @STORY-001 @AC5 Given anyone but the guide, When they try to "Connect or remove a feed on a guide's own account", Then they see "Only the guide can connect or remove this calendar." and the feed stays. (PRD-001: Who may change it, row 1) open: OQ3
- [ ] @STORY-001 @AC6 Given a guide with no feed, When they list and sell a trip, Then they can: connecting "sits outside the listing form and is never needed to list or sell". (PRD-001: Rule 9; Scope, Connect a feed, third sentence)
- [ ] @STORY-001 @AC7 Given two connected feeds, as "A guide may connect more than one feed", When a busy time in either overlaps a solo guide's own departure, Then it closes. (PRD-001: Scope, Connect a feed, fourth sentence; Scope, Block for a solo guide; Rule 2) open: OQ3
- [ ] @STORY-001 @AC8 Given a solo guide's saved feed (a solo account has no office: the story's own reading; a company feed: STORY-011 AC8), When the guide or support looks at it, or a tester searches, Then Waypoint "keeps each feed's link encrypted", "shows only the site it points to", and "never writes it to a log or an error record"; the tester "finds the full link in nothing Waypoint shows, exports or logs"; and the guide changes it "only by removing the feed and connecting it again". (PRD-001: Rule 16, but its first sentence's last clause; Who may change it, last row; Scope, Connect a feed, last sentence; D19) open: OQ3, OQ1, STORY-006 OQ1

## Examples

| ID | AC | Given | When | Then | Source |
|---|---|---|---|---|---|
| E1 | AC1 | Departure Saturday 13 March 2027, 09:00 start, 4-hour trip, so to 13:00; no bookings; busy 10:00 to 11:00 | The read | Closed to new bookings. open: OQ3 | PRD-001: Rule 2, D1; illustrative: the date, the 09:00 start and the 4-hour length; calculated: 09:00 + 4 hours = 13:00; illustrative: no bookings and the busy times |
| E2 | AC2 | E1's departure; busy 14:00 to 15:00 | The read | Not closed by it. open: OQ3 | PRD-001: Rule 2; illustrative: the times |
| E3 | AC2 | E1's departure; busy 06:00 to 08:30 | The read | Not closed by it. open: OQ3 | PRD-001: Rule 2; illustrative: the times |
| E4 | AC3 | A link that returns a web page, not a calendar | The guide saves it | Refused at once with the reason; nothing saved. open: OQ2, OQ3 | PRD-001: Scope, Connect a feed; illustrative: the link |
| E5 | AC4 | An event 10:00 to 11:00 with a client's name as title, a description, a location and two attendees | The read | 10:00 and 11:00 are stored, marked not tentative, and nothing else; no title, description, location or attendee is stored, shown or exported. open: OQ3, OQ1 | PRD-001: Rule 1, Scope, Read busy and free times only; illustrative: the event and each of its fields |
| E6 | AC5 | Another guide, logged in to their own account | Tries to remove the first guide's feed | AC5's words; the feed stays. open: OQ3 | PRD-001: row 1; illustrative: who tries |
| E7 | AC6 | A guide with no feed | Lists a trip, and a traveller books a seat | The trip lists and sells; connecting a feed sits outside the listing form | PRD-001: Rule 9, Scope, Connect a feed; illustrative: the guide and the booking |
| E8 | AC7 | E1's departure; feed A has nothing that day, feed B busy 12:00 to 12:30 | The read of both | Closed by feed B. open: OQ3 | PRD-001: Scope, Connect a feed, Rule 2; illustrative: the two feeds and the times |
| E9 | AC4 | An event 11:00 to 12:00 marked tentative | The read | 11:00 and 12:00 stored as a busy time, marked tentative. open: OQ3, OQ1, STORY-006 OQ1 | PRD-001: Rule 1; illustrative: the times |
| E10 | AC4 | Three busy events: Saturday 13 March 2027, 10:00 to 11:00 Paris time; Saturday 13 March 2027, 14:00 to 15:00 with no time zone; all day on Sunday 14 March 2027 | The read | Kept: the first as a moment, 09:00 to 10:00 UTC; the second as the clock times 14:00 to 15:00 with no zone; the third as the date 14 March. No time zone's name is kept. open: OQ3, OQ1, STORY-006 OQ1 | PRD-001: Rule 1, D24; illustrative: the events; calculated: 10:00 - 1 hour = 09:00 and 11:00 - 1 hour = 10:00 UTC, Paris being UTC+1 on 13 March 2027 |
| E11 | AC8 | The guide has saved the link https://calendar.example.com/feeds/abc123/private.ics | The guide, then a support agent, opens the feed; a feed export and the logs are searched | Each sees calendar.example.com and no more of the link; the link is stored encrypted; "abc123" is on no screen and in no export, log or error record. open: OQ3, OQ1, STORY-006 OQ1 | PRD-001: Rule 16, last row; illustrative: the link |

Edges: no overlap is E2 and E3, on a departure with no bookings; the other edges are STORY-002's; time forms E10.

A guide's 10:00 client call closes their four-hour 09:00 departure (E1); their 14:00 call does not (E2).

## Out of scope

| Thing | Hands off | Where it went |
|---|---|---|
| Overlap edges | Rule 2, its second sentence after its first clause, its third sentence after its first clause, and its fourth to seventh sentences | STORY-002; kept: (the first sentence and the first clause of the second and third: AC1, AC2, AC7) |
| Multi-day | Scope, Block for a solo guide, second sentence, its multi-day and travel clauses | STORY-002; kept: (its first clause: AC1, AC7) |
| Outfitters | Rule 3, first, second and fourth sentences | STORY-010; kept: none |
| Undecided | Rule 3, third sentence | STORY-009; kept: none |
| Reopening | Scope, Block for a solo guide, fourth sentence | STORY-003; kept: none |
| Clashes | Scope, Block for a solo guide, third sentence; Rule 4 | STORY-004; kept: none |
| Support | Who may change it, row 1, middle cell | STORY-005; kept: (its first cell's connect half: AC1; its last cell: AC5) |
| Removal | Who may change it, row 1, the remove half; Rule 7; Scope, Remove a feed | STORY-007; kept: none |
| Phone ask | Scope, Phone bookings go in the guide's own calendar | STORY-008; kept: none |
| Travellers | Scope, Travellers see seats, not sync; Rule 8 | STORY-015; kept: none |
| Company feed | Scope, Connect a feed, second sentence, the office's part | STORY-011; kept: (the first, third, fourth and last sentences and the fifth's refusal and check: AC1, AC3, AC6 to AC8) |
| Link rights | Who may change it, last row, the outfitter account's part | STORY-011; kept: (the guide's and support's parts: AC8) |
| Link shown | Rule 16, first sentence, for a company feed | STORY-011; kept: (a solo guide's feed: AC8) |
| Link check | Scope, Connect a feed, fifth sentence, its outfitter clause | STORY-009; kept: none |
| Guide's feed | Scope, Connect a feed, second sentence, the guide's part, with its open: Q10 | STORY-012; kept: none |
| Words | Scope, Show the read's state, whole | STORY-005; kept: none |
| Pilot counts | Rule 1, its opening clause and third sentence; Rule 14; Scope, Read busy and free times only, third sentence | STORY-019; kept: (the opening clause by id: AC4) |
| Link deleted | Rule 16, first sentence, its last clause | STORY-007; kept: (the rest: AC8) |

## Constraints

| Id | Quoted whole | Story's own |
|---|---|---|
| Scope, Connect a feed | “A guide pastes the link to a calendar feed they already keep, from their guide calendar on their own account. On an outfitter account, the office connects the outfitter's own booking-system feed, one per guide, and ties each to that guide (PRD-001 D4); each guide connects only their own personal calendar, from their own login (PRD-001 D2; open: Q10). Connecting is optional, sits outside the listing form and is never needed to list or sell (DEC-002-C5). A guide may connect more than one feed. A link that cannot be read is refused at once, with the reason, and nothing is saved; checking a link this way fetches it once, keeps nothing from it and closes nothing, so on an outfitter account it is not a read under rule 10 (PRD-001 D5). A saved link is kept as a secret (rule 16): nobody sees it in full again, and it is changed by removing the feed and connecting it again (PRD-001 D19).” | second sentence: STORY-011, STORY-012 |
| Scope, Read busy and free times only | “From each feed, Waypoint keeps the start and end of each busy time, whether the feed marks it tentative, and nothing else. DEC-002-C1 rules out event titles and attendees, and this PRD drops descriptions and locations too, so titles, descriptions, locations and attendees are dropped as the feed is read and never stored or shown. During the pilot Waypoint also keeps, for each pilot guide, the two closure counts in rule 14, which hold no times, and one mark on each closure while it lasts, which holds none either (PRD-001 D31).” | none; third sentence: STORY-019 |
| Scope, Block for a solo guide | “On a guide's own departures, a busy time closes every departure whose time it overlaps, and only those. A departure runs from its start time for the trip's length, and a multi-day departure to the end of its last date; travel to the meeting point is the guide's to block in their own calendar (PRD-001 D1). Seats already sold stay sold. When the busy time ends or is removed in the external calendar, the departure opens again at the next read, unless the guide closed it by hand.” | first sentence and the second's first clause (AC1, AC7) |
| Rule 1 | “Apart from the pilot counts in rule 14, Waypoint stores only the start and end of each busy time from a feed, and whether the feed marks it tentative. Each start and end is kept in the form the feed gives it: a moment, a clock time with no time zone, or a date for an all-day time; a time zone the feed names is used to fix the moment and is not kept (PRD-001 D24). The closure marks in rule 14 are kept too and, like the pilot counts, hold no time (PRD-001 D31). A tester who connects a feed with titled events, descriptions, locations and attendees finds none of them in anything Waypoint stores, shows or exports.” | none; its opening clause and third sentence: STORY-019 |
| Rule 2 | “A busy time on a solo guide's feed closes a departure if and only if their times overlap. A departure runs from its start time for the trip's length, and a multi-day departure runs to the end of its last date (PRD-001 D1). A departure that ends before the busy time starts, or starts after it ends, is not closed by it; when a departure's date, start time, length or meeting point is edited, overlap is judged again at once against the busy times already held, to close it and to lift the close of a busy time it no longer overlaps, on an outfitter departure as the office has chosen (rule 3) (PRD-001 D20); when an edit moves a departure clear of a busy time held from a feed that cannot be read, the departure stays closed until a read works (PRD-001 D50). A time marked busy or tentative closes a departure, all-day times included; a busy time that ends the minute a departure starts, or starts the minute it ends, does not overlap it (PRD-001 D7). Overlap is judged on real moments, and an all-day busy time covers that date in the departure's local time (PRD-001 D11). A busy time with no time zone of its own is read in the departure's local time, as an all-day time is, and a departure's local time is the time zone of its meeting point (PRD-001 D17). Travel to the meeting point is not part of the departure; the guide blocks it in their own calendar.” | Home: STORY-002; the first sentence and the first clause of the second and third (AC1, AC2, AC7) |
| Rule 9 | “A guide can list and sell trips without ever connecting a feed.” | none |
| Who may change it, row 1 | “Connect or remove a feed on a guide's own account / the guide, for their own account / support agents: that a feed is connected and when it was last read / Anyone else trying sees "..." and the feed stays as it was” | Words: AC5 |
| Rule 16 | “Waypoint keeps each feed's link encrypted, shows only the site it points to once it is saved, to the guide, the office and support alike, never writes it to a log or an error record, and deletes it when the feed is removed (rule 7). A tester who connects a feed finds the full link in nothing Waypoint shows, exports or logs (PRD-001 D19).” | Home: this story (AC8), with its last clause at STORY-007 and a company feed's part at STORY-011 |
| Who may change it, last row | “See a feed's link once it is saved / nobody: it is kept as a secret, and changed only by removing the feed and connecting it again (rule 16, PRD-001 D19) / the guide, for their own feeds; the outfitter account, for its company feeds; support agents: in each case only the site the link points to / Anyone else sees no part of it” | none; the outfitter account's part: STORY-011 |
| Ruling, Sam Rivera, 2026-12-20, on the prototype | “Leave the PRD as it is. The prototype station comes back on when its skill ships; until then the stories that the Value test touches say it waits on the prototype.” | decisions/DEC-020-prd-001-story-rulings.md, call 13 (OQ3) |

## Open questions

| OQ | Label | Question |
|---|---|---|
| OQ1 | owner call by 2027-02-26 (date: PRD-001 Q2, Needed by, and the register row: "before any pilot starts, and by 2027-02-26 so it is in before build") | PRD-001 Q2: "What does the law ask of a marketplace that holds a guide's busy times, whether each is marked tentative, and counts of the departures they closed, with one mark on each closure while it lasts (rule 14)? And what do consumer law and the hold and booking lines of Waypoint's terms in each region ask of refusing payment for a seat held before a close (rules 4 and 11, D21), of a checkout that completes after a guide's leaving closed its departure (rule 11, D22), and of a guide's leaving itself and a balance taken on a booking after it (rules 11 and 17, D47)?" Sam Rivera answers through a data protection adviser (DEC-002-C7); which rules each part may change is the story's own reading. |
| OQ2 | owner call by 2027-02-26 (date: the story's own, before any build) | No words are given for the refusal, only "refused at once, with the reason". |
| held in STORY-006 OQ1 | none | PRD-001 Q3 |
| held in STORY-012 OQ1 | none | PRD-001 Q10 |
| OQ3 | stop until Sam Rivera answers: has the prototype station run the Value test? | PRD-001's Value test (Why, the Value row; Order 1) runs at the prototype station, now switched off. Its kill signal may cut back what this story builds, so it waits (DEC-020 call 13). |

## Links

- PRD-001: `prds/PRD-001-guide-calendar-sync.md`
- Why: Stages and their tests, the Value row; Order 1
- Problem; Goals and success metrics, the tentative closures row; Risks
- Scope: Connect a feed; Read busy and free times only; Show the read's state; Block for a solo guide; Travellers see seats, not sync; Remove a feed; Phone bookings go in the guide's own calendar
- Rules 1, 2, 3, 4, 7, 8, 9, 14 and 16
- Who may change it, row 1 and the last row
- Decisions D1, D19 and D24
- Order 2
- Open question Q2, asked here as OQ1; Q3, held in STORY-006 OQ1; Q10, held in STORY-012 OQ1
- Grill record: `prds/PRD-001-grill.md`
- Rulings: `decisions/DEC-020-prd-001-story-rulings.md`, call 13

## Build brief (for engineers and coding agents)

The story above outranks this brief wherever the two differ.

**Terms**

- Departure: “One run of a trip on a set date (or dates, for multi-day trips), with a start time and a meeting point.” (context/glossary.md)
- External calendar: “A calendar the guide keeps outside Waypoint: a phone calendar, a spreadsheet, an outfitter's booking system or a resort roster.” (context/glossary.md)
- Block: “A date or time closed in the guide calendar: marked by hand, by the guide or, on an outfitter account, by the office; or closed by a busy time from a connected feed. Each lifts only by its own route.” (context/glossary.md)
- Seat: “One traveller's place on a departure. A departure has a maximum number of seats set by the guide.” (context/glossary.md)

**Must hold**

- AC1, E1: Scope, Connect a feed, first sentence; Scope, Block for a solo guide; Rule 2; D1; open: OQ3
- AC2, E2, E3: Rule 2; open: OQ3
- AC3, E4: Scope, Connect a feed, fifth sentence; open: OQ2, OQ3
- AC4, E5, E9, E10: Rule 1; Scope, Read busy and free times only; D24; open: OQ1, OQ3; AC4, E9, E10, open: STORY-006 OQ1
- AC5, E6: row 1; open: OQ3
- AC6, E7: Rule 9; Scope, Connect a feed, third sentence
- AC7, E8: Scope, Connect a feed, fourth sentence; Rule 2; open: OQ3
- AC8, E11: Rule 16; who may change it, last row; Scope, Connect a feed, last sentence; D19; open: OQ3, OQ1, STORY-006 OQ1

**Where it lives**

not read from the code: the builder names it. The workspace names no repository.

**Seams**

seam not read from the code: the builder names it.

**First tests**

| Level | Name | Protects | Must reject | Leaves open |
|---|---|---|---|---|
| Unit | STORY-001 AC1: a busy time inside a departure closes it | AC1, E1 | E1's departure left open | How often the read runs (PRD-001 Q3, the engineering estimate); the edges (STORY-002) |
| Unit | STORY-001 AC2: busy times wholly before or after a departure do not close it | AC2, E2, E3 | Either busy time closing it | The minute edges (STORY-002) |
| Unit | STORY-001 AC3: an unreadable link is refused and nothing is saved | AC3, E4 | The link saved, refused with no reason, fetched more than once, or anything kept or closed by the check | The reason's words (OQ2) |
| Unit | STORY-001 AC4: only start, end and the tentative mark are kept from an event, each time in the form the feed gives | AC4, E5, E9, E10 | Anything but start, end and the tentative mark stored, shown or exported (a title, description, location, attendee, organiser, note or link), a tentative mark lost, a time kept in another form than E10's, or "Paris" or any time zone's name kept | OQ1 |
| Unit | STORY-001 AC8: a saved link shows only its site, and is in no screen, export or log | AC8, E11 | The link stored unencrypted, "abc123" on any screen, in an export, a log or an error record, or the site hidden from the guide or support | Deleting the link when the feed is removed (STORY-007 AC8); a company feed's link (STORY-011 AC8) |
| Unit | STORY-001 AC5: anyone but the guide is refused with row 1's words | AC5, E6 | The feed changed, or other words shown | nothing: the test checks the words in full |
| Integration | STORY-001 AC7: two feeds both close one guide's departures | AC7, E8 | Only one feed's busy times applied | What the guide sees (the end-to-end test) |
| Integration | STORY-001 AC6: a trip lists and sells with no feed | AC6, E7 | The listing blocked, or a feed step in the listing form | nothing: the check needs no feed |
| End to end | STORY-001 AC1: a guide connects a test calendar and its busy time closes a departure, which no longer sells on screen | AC1, E1 | The departure still sells | The edges (STORY-002); the closed date's words (STORY-005); OQ1 |

**Test data**

Unit and integration tests make their data inside the test from the examples table. The workspace names no test account, so the builder names one for the end-to-end test; using no guide's real calendar is this story's own test-data choice.

**Approvals**

Sam Rivera, the story owner, signs the tests off before building starts. The workspace names no tester, so the owner signs alone.

**Done**

Every test named above passes in the build checks, the owner signs off, both builder rules in the build brief standard hold, and OQ1 is answered by its label's date; OQ2's words are in AC3; OQ3's stop is cleared: the Value test has run. Then the hand-off note.

**Hands off**

- STORY-002: Rule 2 and Scope, Block for a solo guide, as Out of scope's Overlap edges and Multi-day and travel lines say
- STORY-010: Rule 3, first, second and fourth sentences
- STORY-009: Rule 3, third sentence
- STORY-003: Scope, Block for a solo guide, fourth sentence
- STORY-004: Rule 4; Scope, Block for a solo guide, third sentence
- STORY-005: row 1, middle cell
- STORY-015: Scope, Travellers see seats, not sync; Rule 8
- STORY-011: Scope, Connect a feed, second sentence, the office's part; Rule 16, first sentence, for a company feed
- STORY-009: Scope, Connect a feed, fifth sentence, its outfitter clause
- STORY-007: row 1, the remove half; Rule 7; Scope, Remove a feed
- STORY-008: Scope, Phone bookings go in the guide's own calendar
- STORY-012: Scope, Connect a feed, second sentence, the guide's part
- STORY-005: Scope, Show the read's state, whole
- STORY-019: Rule 14; Rule 1, its opening clause and third sentence; Scope, Read busy and free times only, third sentence
- STORY-007: Rule 16, first sentence, its last clause
- STORY-011: who may change it, last row, the outfitter account's part

## Change log

- 2027-03-08: superseded by PRD-002 (DEC-058), on Sam Rivera's yes in RUN-2027-03-08-1. Status, links, the note under the title and this line are the only changes.
- 2026-12-22 · the glossary's Block entry, in the brief's Terms, re-quoted word for word from `context/glossary.md` as it stands. No criterion, example or test changes.
- 2026-12-22 · Source check round 2 fixes (RUN-2026-12-22-22): AC4 quotes Rule 1 whole; E6 and E11 fixed; OQ3 tags widened; the Multi-day and Closed dates hand-offs name their parts.
- 2026-12-22 · Round 3 (RUN-2026-12-22-22): Scope's Connect a feed line re-quoted after grill session 9 (PRD-001 D5).
- 2026-12-22 · Source check round 4 fixes (RUN-2026-12-22-22): AC8 keeps Rule 16's conditions and AC3 the check clause; E5 fixed; removal, link and phone-ask hand-offs added.

---
id: STORY-002
type: story
title: Judge overlap at the edges of a departure
status: superseded
station: stories
owner: Sam Rivera
links: [PRD-001, STORY-001, PRD-002, DEC-058]
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, context/glossary.md]
updated: 2027-03-08
graded: none
light: amber
---

# Judge overlap at the edges of a departure

> Superseded on 2027-03-08 by [PRD-002](../prds/PRD-002-calendar-sync-for-solo-guides.md), release 1 for solo guides only (DEC-058). Kept as written, as notes for the second release.

## Story

As PER-001, I want each time marked busy or tentative in my calendar, all-day or kept in another zone, judged against my departure's real times, so that a departure closes when a time in my calendar truly overlaps it, and not when it only meets it.

Size: S. Watch: yes, each edge row closes or leaves open a departure on screen. Stop: yes, the read is whole without it but cruder. Five days: yes, about two, on STORY-001's read. One session: yes, it loads what Links lists.

## Problem

One guide already blocks whole weeks to stay safe, and says she is losing bookings for it (PRD-001: Problem). [E: prds/PRD-001-guide-calendar-sync.md] A read that closes too much does the same to every guide, and one that closes too little sells a seat the guide holds elsewhere, a refund and a cancelled traveller. [I]

## Acceptance criteria

- [ ] @STORY-002 @AC1 Given a solo guide's own departure, When a busy time ends the minute the departure starts, or starts the minute it ends, Then it does not overlap it. (PRD-001: Rule 2; D7)
- [ ] @STORY-002 @AC2 Given a solo guide's own departure, When a time marked busy or tentative overlaps it, all-day times included, Then it closes. (PRD-001: Rule 2; D7) open: STORY-006 OQ1
- [ ] @STORY-002 @AC3 Given a solo guide's own departure, When an all-day busy time is read, Then it covers that date in the departure's local time. (PRD-001: Rule 2; D11; D24)
- [ ] @STORY-002 @AC4 Given a solo guide's own departure and a busy time that carries a time zone other than its meeting point's, When the busy time is read, Then overlap is judged on real moments. (PRD-001: Rule 2; D11) open: STORY-006 OQ1
- [ ] @STORY-002 @AC5 Given a solo guide's own departure, When a busy time has no zone of its own, Then it is read in the departure's local time, the zone of its meeting point. (PRD-001: Rule 2; D17; D24) open: STORY-006 OQ1
- [ ] @STORY-002 @AC6 Given a solo guide's own multi-day departure, which runs to the end of its last date, When a busy time overlaps that span, Then it closes. (PRD-001: Rule 2; D1)

## Examples

| ID | AC | Given | When | Then | Source |
|---|---|---|---|---|---|
| E1 | AC1 | Departure Saturday 13 March 2027, 09:00 start, 4-hour trip, so to 13:00, meeting point in Chamonix (Paris time); busy 07:00 to 09:00 Paris time, the drive to the meeting point | The read | Not closed: the times only meet, and travel is not part of the departure | PRD-001: Rule 2, D7, D1 (travel); illustrative: the date, the 09:00 start and the 4-hour length; calculated: 09:00 + 4 hours = 13:00; illustrative: the meeting point and the busy times |
| E2 | AC1 | E1's departure; busy 13:00 to 14:30 Paris time | The read | Not closed | PRD-001: Rule 2, D7; illustrative: the times |
| E3 | AC2 | E1's departure; a time marked tentative, 11:00 to 12:00 Paris time | The read | Closed (the tentative mark: STORY-001 AC4). open: STORY-006 OQ1 | PRD-001: Rule 2, D7; illustrative: the times |
| E4 | AC3 | E1's departure; all-day busy on Saturday 13 March | The read | Closed | PRD-001: Rule 2, D11; illustrative: the date |
| E5 | AC3 | Departure Saturday 13 March 2027, 09:00 start, 4-hour trip, meeting point in Auckland (UTC+13 on 13 March 2027); all-day busy on Friday 12 March | The read | Not closed: Friday is not the departure's date in Auckland. Read in UTC, Friday would run to 13:00 Saturday in Auckland and close it | PRD-001: Rule 2, D11; illustrative: both dates, the start, length and meeting point, and Auckland's offset, UTC+13 under the zone rules for that date; calculated: Friday 00:00 to 24:00 UTC + 13 hours = Friday 13:00 to Saturday 13:00 Auckland |
| E6 | AC4 | E1's departure; busy 08:00 to 08:30 UTC | The read | Closed: 09:00 to 09:30 in Paris. Read as clock times, it would stay open. open: STORY-006 OQ1 | PRD-001: Rule 2, D11; illustrative: the times; calculated: 08:00 + 1 hour = 09:00 and 08:30 + 1 hour = 09:30; illustrative: Paris's offset, UTC+1 under the zone rules for that date |
| E7 | AC4 | E1's departure; busy 07:00 to 08:00 UTC | The read | Not closed: 08:00 UTC is 09:00 in Paris, so the times only meet. open: STORY-006 OQ1 | PRD-001: Rule 2, D7, D11; illustrative: the times and Paris's offset, as E6; calculated: 08:00 + 1 hour = 09:00 |
| E8 | AC5 | E1's departure; busy 12:30 to 13:30 with no zone | The read | Closed: read in Paris time. Read as UTC it would be 13:30 to 14:30 in Paris, and open. open: STORY-006 OQ1 | PRD-001: Rule 2, D17; illustrative: the times; calculated: Paris reading, 12:30 to 13:30 as written; UTC reading, 12:30 + 1 hour = 13:30 and 13:30 + 1 hour = 14:30; illustrative: Paris's offset, as E6 |
| E9 | AC6 | Departure Friday 12 March 2027, 08:00 start, three dates to the end of Sunday 14 March (Paris time); busy Sunday 20:00 to 21:00 Paris time | The read | Closed | PRD-001: Rule 2, D1; illustrative: the dates, the start and the busy times |

Edges: ending at the minute is E1 and E7, starting at the minute E2, all-day E4 and E5, several days E9. Wholly before or after is STORY-001's E2 and E3. An edit is STORY-021's.

A Chamonix guide drives 07:00 to 09:00 and their 09:00 departure stays open (E1); a call at 08:00 UTC, 09:00 in Paris, closes it (E6).

## Out of scope

| Thing | Hands off | Where it went |
|---|---|---|
| Plain overlap | Rule 2, its first sentence and the first clause of its third | STORY-001; kept: (the second sentence, its first clause shared: AC1 to AC6, E1 to E9; the fourth: AC1, AC2, E1 to E5, E7; the fifth: AC3, AC4, E4 to E7; the sixth: AC5, E8; the seventh: E1) |
| An edit to a departure | Rule 2, third sentence, after its first clause | STORY-021; kept: (as Plain overlap's line: AC1 to AC6, E1 to E9) |
| What the read stores | Rule 1 | STORY-001; kept: (the first and second sentences by id: AC3, AC5, E3 to E5, E8) |
| Outfitter departures | Rule 3, first, second and fourth sentences | STORY-010; kept: none |
| Undecided departures | Rule 3, third sentence | STORY-009; kept: none |
| Clashes with bookings | Rule 4 | STORY-004; kept: none |

## Constraints

| Id | Quoted whole | Story's own |
|---|---|---|
| Rule 2 | “A busy time on a solo guide's feed closes a departure if and only if their times overlap. A departure runs from its start time for the trip's length, and a multi-day departure runs to the end of its last date (PRD-001 D1). A departure that ends before the busy time starts, or starts after it ends, is not closed by it; when a departure's date, start time, length or meeting point is edited, overlap is judged again at once against the busy times already held, to close it and to lift the close of a busy time it no longer overlaps, on an outfitter departure as the office has chosen (rule 3) (PRD-001 D20); when an edit moves a departure clear of a busy time held from a feed that cannot be read, the departure stays closed until a read works (PRD-001 D50). A time marked busy or tentative closes a departure, all-day times included; a busy time that ends the minute a departure starts, or starts the minute it ends, does not overlap it (PRD-001 D7). Overlap is judged on real moments, and an all-day busy time covers that date in the departure's local time (PRD-001 D11). A busy time with no time zone of its own is read in the departure's local time, as an all-day time is, and a departure's local time is the time zone of its meeting point (PRD-001 D17). Travel to the meeting point is not part of the departure; the guide blocks it in their own calendar.” | Home: this story; the first sentence and the first clauses of the second and third, shared: STORY-001; the third's edit: STORY-021. Tested here: the second, fourth, fifth and sixth sentences; the seventh is a limit no criterion tests, shown in E1 (D1); the rest: see Out of scope |
| Scope, Block for a solo guide | “On a guide's own departures, a busy time closes every departure whose time it overlaps, and only those. A departure runs from its start time for the trip's length, and a multi-day departure to the end of its last date; travel to the meeting point is the guide's to block in their own calendar (PRD-001 D1). Seats already sold stay sold. When the busy time ends or is removed in the external calendar, the departure opens again at the next read, unless the guide closed it by hand.” | Home: STORY-001; this story's: the second sentence's multi-day and travel clauses (AC6, E1) |

## Open questions

| OQ | Label | Question |
|---|---|---|
| held in STORY-006 OQ1 | none | PRD-001 Q3 |

## Links

- PRD-001: `prds/PRD-001-guide-calendar-sync.md`
- Problem
- Scope: Block for a solo guide; Show the read's state
- Rules 1, 2, 3 and 4
- Decisions D1, D7, D11, D17 and D24
- Grill record: `prds/PRD-001-grill.md`
- blocked by STORY-001
- Open question Q3, and the feed formats under What this PRD decides, held in STORY-006 OQ1

## Build brief (for engineers and coding agents)

The story above outranks this brief wherever the two differ.

**Terms**

- Departure: “One run of a trip on a set date (or dates, for multi-day trips), with a start time and a meeting point.” (context/glossary.md)
- Trip: “What a guide sells: an activity, a place, a length, a price and a description. A trip has one or more departures.” (context/glossary.md)
- Local time: the zone of the departure's meeting point (Rule 2, as AC5 cites)

**Must hold**

- AC1, E1, E2, E7: Rule 2; D7; D1 (E1's travel)
- AC2, E3: Rule 2; D7; open: STORY-006 OQ1
- AC3, E4, E5: Rule 2; D11; D24
- AC4, E6, E7: Rule 2; D11; open: STORY-006 OQ1
- AC5, E8: Rule 2; D17; D24; open: STORY-006 OQ1
- AC6, E9: Rule 2; D1

**Where it lives**

not read from the code: the builder names it. The workspace names no repository.

**Seams**

seam not read from the code: the builder names it.

**First tests**

| Level | Name | Protects | Must reject | Leaves open |
|---|---|---|---|---|
| Unit | STORY-002 AC1: times that only meet do not overlap | AC1, E1, E2 | E1 or E2 closing the departure | Zones (the AC4 tests) |
| Unit | STORY-002 AC2: a tentative time closes like a busy one | AC2, E3 | E3 left open | The tentative mark (STORY-001 AC4); STORY-006 OQ1 |
| Unit | STORY-002 AC3: an all-day time covers its date in local time | AC3, E4, E5 | E4 open, or E5 closed | nothing: E5 is the zone case |
| Unit | STORY-002 AC4: overlap is judged on real moments | AC4, E6, E7 | E6 open, or E7 closed | The clock change: from 28 March 2027 Paris is UTC+2, so E7's times would close the departure; the test fixes E1's date |
| Unit | STORY-002 AC5: a zone-less time is read in local time | AC5, E8 | E8 left open | nothing: one time, one zone |
| Unit | STORY-002 AC6: a multi-day departure runs to the end of its last date | AC6, E9 | E9 left open | nothing: overruns "are lived with for the pilot and counted in support's record of pilot double-bookings" (D1) |
| End to end | STORY-002 AC4: a test calendar holding E1, E6 and E8, each against its own departure, sets each as its row says, on screen | AC1, AC4, AC5, E1, E6, E8 | Any of the three in the wrong state | The other rows, which the unit tests hold; STORY-006 OQ1; the closed date's words, "Busy (connected calendar)" (Scope, Show the read's state, third sentence), tested in STORY-005 AC2 |

**Test data**

Unit and integration tests make their data inside the test from the examples table. The workspace names no test account, so the builder names one for the end-to-end test; using no guide's real calendar is this story's own test-data choice.

**Approvals**

Sam Rivera, the story owner, signs the tests off before building starts. The workspace names no tester, so the owner signs alone.

**Done**

Every test named above passes in the build checks, the owner signs off, both builder rules in the build brief standard hold, and STORY-006 OQ1 is answered by its label's date. Then the hand-off note.

**Hands off**

- STORY-001: Rule 2, its first sentence and the first clause of its third, with the second's first clause shared; Rule 1, its first and second sentences kept here by id
- STORY-021: Rule 2, third sentence, after its first clause
- STORY-010: Rule 3, first, second and fourth sentences
- STORY-009: Rule 3, third sentence
- STORY-004: Rule 4

## Change log

- 2027-03-08: superseded by PRD-002 (DEC-058), on Sam Rivera's yes in RUN-2027-03-08-1. Status, links, the note under the title and this line are the only changes.

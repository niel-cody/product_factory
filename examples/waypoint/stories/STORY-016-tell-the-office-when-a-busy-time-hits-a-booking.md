---
id: STORY-016
type: story
title: Tell the office when a busy time hits a booking
status: superseded
station: stories
owner: Sam Rivera
links: [PRD-001, STORY-004, STORY-010, PRD-002, DEC-058]
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, context/glossary.md, decisions/DEC-020-prd-001-story-rulings.md]
updated: 2027-03-08
graded: none
light: amber
---

# Tell the office when a busy time hits a booking

> Superseded on 2027-03-08 by [PRD-002](../prds/PRD-002-calendar-sync-for-solo-guides.md), release 1 for solo guides only (DEC-058). Kept as written, as notes for the second release.

## Story

As PER-002, the outfitter's booking manager, when a guide's busy time lands on a departure with bookings, I want to see the clash, so that I can move the travellers or find another guide.

Size: S. Watch: yes, the clash shows to the office on a booked test departure. Stop: yes, the office hears of every clash. Five days: yes, about two, on STORY-004 and STORY-010. One session: yes, it loads what Links lists.

## Problem

The office manager interviewed "keeps the company's own booking system as the master and types it into Waypoint by hand", "about six hours a week" (PRD-001: Users; Problem). [E: prds/PRD-001-guide-calendar-sync.md] Otherwise the office hears of clashes from travellers. [I]

## Acceptance criteria

- [ ] @STORY-016 @AC1 Given an outfitter departure "with bookings or held seats", When a read, or an edit (Rule 2, third sentence), finds "a busy time on a guide's own feed, or on a company feed tied to that guide" overlapping it, for a guide who "leads or is named on" it, Then the office "sees the clash with the departure and the time", whatever its choice, and Waypoint "does not tell the traveller the seat was held for: the guide does". (PRD-001: Rule 4; Scope, Tell the guide of a clash; Rule 3; Rule 2, third sentence; Rule 10; Rule 12; Rule 1; D21; D28) open: STORY-004 OQ1, Q10
- [ ] @STORY-016 @AC2 Given that clash, When the read runs, Then the departure closes to new bookings "where rules 2 and 3 close it". (PRD-001: Rule 4; Rule 3) open: Q10
- [ ] @STORY-016 @AC3 Given a checkout already started when a read closes an outfitter departure, When it completes, Then the office and the guide whose own feed it came from, or the guide a company feed is tied to, see its booking as a clash like any other. (PRD-001: Rule 4; Scope, Tell the guide of a clash; D6; Rule 1) open: STORY-004 OQ1, Q10
- [ ] @STORY-016 @AC4 Given a clash on an outfitter departure, When the guide whose own feed it came from, or the guide a company feed is tied to, looks, Then they see the clash too; the tied guide sees the departure and its time, not the busy time. (PRD-001: Rule 4; Scope, Tell the guide of a clash; Who may change it, row 5; DEC-020 call 21; Rule 1) open: STORY-004 OQ1, Q10
- [ ] @STORY-016 @AC5 Given a clash on an outfitter departure and guide B also named on it, When guide B looks, Then on a closed date guide B sees only "Busy (connected calendar)", and not the busy time; on a clash kept open, guide B sees nothing. So does a lead guide whose feed is not the source. (PRD-001: Who may change it, row 5; Rule 4; DEC-020 calls 10, 24 and 26) open: Q10
- [ ] @STORY-016 @AC6 Given an outfitter departure with no bookings, no held seat and no checkout under way, When a busy time closes it, Then no clash is shown. (PRD-001: Scope, Tell the guide of a clash; Rule 4; D28) open: Q10

## Examples

| ID | AC | Given | When | Then | Source |
|---|---|---|---|---|---|
| E1 | AC1, AC2 | Departure Saturday 13 March 2027, 09:00 start, 4-hour trip, so to 13:00, led by guide A, chosen to close; two bookings of one seat each; busy 10:00 to 11:00 on guide A's own feed | The read | Closed; the office sees the clash (the bookings: STORY-004 AC2). open: STORY-004 OQ1, Q10 | PRD-001: Rule 4, Rule 3; illustrative: the date, the 09:00 start and the 4-hour length; calculated: 09:00 + 4 hours = 13:00; illustrative: the guide, the bookings and the busy times |
| E2 | AC1, AC2 | E1's departure and bookings, marked "keep open" before the read | The read | Stays open; the office sees the clash. open: STORY-004 OQ1, Q10 | PRD-001: Rule 4; D28; Rule 3, second sentence; Scope, Choose per departure for an outfitter |
| E3 | AC3 | E1's departure, one booking; a checkout started at 09:58 | The read at 10:00 closes it; the checkout ends at 10:03 | The booking completes; the office and guide A see it as a clash. open: STORY-004 OQ1, Q10 | PRD-001: Rule 4, D6; illustrative: the booking and the times |
| E4 | AC4 | E1's clash | Guide A looks | Guide A sees the clash. open: STORY-004 OQ1, Q10 | PRD-001: Rule 4 |
| E5 | AC5 | E1's clash; guide B also named on the departure | Guide B looks | AC5's words only; 10:00 to 11:00 not shown. open: Q10 | PRD-001: row 5; DEC-020 call 10; copied: 10:00 to 11:00, from E1; illustrative: guide B |
| E6 | AC1 | E1's departure and bookings, led by guide A with guide C also named; busy 10:00 to 11:00 on the company feed tied to guide C, none on guide A's | The read | Closed; the office sees the clash. open: STORY-004 OQ1, Q10 | PRD-001: Rule 3, Rule 4; DEC-020 call 26; copied: E1's departure and times; illustrative: guide C |
| E7 | AC1 | E1's departure and bookings, with no choice made; the list seen | The read | Closed, as a solo guide's; the office sees the clash. open: STORY-004 OQ1, Q10 | PRD-001: Rule 3, third sentence, Home: STORY-009; Rule 4 |
| E8 | AC6 | E1's departure with no bookings, no held seat and no checkout | The read | Closed; no clash shown. open: Q10 | PRD-001: Scope, Tell the guide of a clash |
| E9 | AC5 | E2's clash, kept open; guide B also named | Guide B looks | Nothing shown. open: Q10 | PRD-001: row 5; DEC-020 call 24 |
| E10 | AC4 | E6's clash | Guide C looks | Guide C sees the departure and its time, not 10:00 to 11:00. open: STORY-004 OQ1, Q10 | PRD-001: Rule 4, row 5; DEC-020 call 21; copied: 10:00 to 11:00, from E6 |
| E11 | AC5 | E6's clash, on a closed date | Guide A looks | AC5's words only; 10:00 to 11:00 not shown. open: Q10 | PRD-001: row 5; DEC-020 calls 10 and 26; copied: 10:00 to 11:00, from E6 |
| E12 | AC1 | E1's departure with no bookings and one seat guide A holds for a named traveller, chosen to close; busy 10:00 to 11:00 on guide A's own feed | The read | Closed; the office sees the clash, the held seat in it; Waypoint sends no message to the traveller the seat was held for; the guide tells them. open: STORY-004 OQ1, Q10 | PRD-001: Rule 4, D21; copied: E1's departure and times; illustrative: the held seat |

Edges: chosen to close E1, kept open E2, undecided E7; no bookings E8, one E3, two E1, a held seat E12; a company feed E6; guide B on a kept-open clash E9; overlap: STORY-010.

Guide A's busy time lands on a booked Saturday: the office sees the clash, closed (E1) or kept open (E2); guide B sees only "Busy (connected calendar)" (E5).

## Out of scope

| Thing | Hands off | Where it went |
|---|---|---|
| Held seats | Rule 4, second sentence, its clause on paying for a seat held before the close | STORY-015; kept: ("Waypoint does not tell the traveller the seat was held for: the guide does": AC1, E12); its other parts: AC2 to AC6 |
| Reopen holds | Rule 4, second sentence, its clause on a hold still running at the reopen | STORY-015; kept: none |
| Edit or switch checkouts | Rule 4, third sentence, the edit's and the switch's close | STORY-021; kept: none |
| Solo clash | Rule 4, first sentence, and the solo guide's part of its second and third | STORY-004; kept: (the outfitter part of its second sentence, and of its third for a read's close: AC1 to AC6, E1 to E4, E6 to E8, E10, E12) |
| The choice | Rule 3, first, second and fourth sentences | STORY-010; kept: (the first sentence: AC1, E6; the second: AC2, E1, E2) |
| Undecided | Rule 3, third sentence | STORY-009; kept: by id (E7) |

## Constraints

| Id | Quoted whole | Story's own |
|---|---|---|
| Rule 4 | “A read never cancels, moves or refunds a booking. When a busy time overlaps a departure with bookings or held seats, the departure closes to new bookings where rules 2 and 3 close it, and the clash is shown to the guide and, on an outfitter account, the office; paying for a seat held before the close is a new booking, which the closed departure refuses, and Waypoint does not tell the traveller the seat was held for: the guide does (PRD-001 D21); a seat held before the close whose 48 hours have not run out when the departure opens again can be paid for, as a new booking on an open departure (PRD-001 D55). A checkout already started when a read, an edit to the departure (rule 2) or the office's switch to close (rule 3) closes the departure completes, and its booking is a clash like any other (PRD-001 D6, D34, D54).” | (the outfitter part of its second sentence, and of its third for a read's close: AC1 to AC6); Home: STORY-004 for the first sentence and the solo guide's part (held-seat clauses: STORY-015; the edit's and switch's close: STORY-021) |
| Rule 1 | “Apart from the pilot counts in rule 14, Waypoint stores only the start and end of each busy time from a feed, and whether the feed marks it tentative. Each start and end is kept in the form the feed gives it: a moment, a clock time with no time zone, or a date for an all-day time; a time zone the feed names is used to fix the moment and is not kept (PRD-001 D24). The closure marks in rule 14 are kept too and, like the pilot counts, hold no time (PRD-001 D31). A tester who connects a feed with titled events, descriptions, locations and attendees finds none of them in anything Waypoint stores, shows or exports.” | limits what the clash shows (AC1, AC3, AC4); Home: STORY-001 |
| Scope, Tell the guide of a clash | “When a busy time overlaps a departure that already has bookings or held seats, the departure closes to new bookings where rules 2 and 3 close it, and the guide, and on an outfitter account the office, sees the clash with the departure and the time. Nothing is cancelled by the read. A checkout already started when the departure closes completes, and the guide sees that booking as a clash (PRD-001 D6, D34).” | the outfitter part; Home: STORY-004 for the rest |
| Rule 3 | “On an outfitter account, a busy time on a guide's own feed, or on a company feed tied to that guide, applies to every departure that guide leads or is named on (PRD-001 D4). A busy time closes a departure only as the office has chosen for that departure. A departure the office has not chosen for closes when a busy time lands, as a solo guide's does (PRD-001 D3). The office's choice decides whether a busy time closes a departure; it never reopens one that a busy time has closed while the feed still reads busy (rule 5), a feed that cannot be read included (rule 6), and a choice set then is kept, the office is told so, and it applies from the next busy time: to every busy time but those that held the departure closed when it was set, whether a read brings it or an edit moves the departure over it, so only those hold it under rule 5 (PRD-001 D25); when the office switches a departure from keep open to close while a held busy time overlaps it, it closes at once, as an edit does (rule 2) (PRD-001 D53).” | Home: STORY-010 (third sentence: STORY-009) |
| Who may change it, row 5 | “See the busy times a feed holds / nobody: they are read, not edited / the guide, for their own feeds; the outfitter account, for its guides' feeds against its departures / Support agents and other guides see only "..." on closed dates. Travellers see the seat as unavailable” | Words: AC5; Home: STORY-005 |
| Ruling, Sam Rivera, 2026-12-20, on what guide B sees | “Yes, row 5 wins: B sees only 'Busy (connected calendar)'.” | decisions/DEC-020-prd-001-story-rulings.md, call 10 (AC5) |
| Rule 10 | “On an outfitter account, no feed is read until the office has seen the list of departures it has not chosen for; checking a link as it is connected, which keeps nothing and closes nothing, is not a read (Scope, Connect a feed; PRD-001 D5). A guide whose feed is waiting sees: "Your office needs to check its departures before Waypoint reads your calendar. We have asked them." The office is reminded after two working days (PRD-001 D5).” | no read before the list (AC1); Home: STORY-009 |
| Rule 12 | “A company feed tied to no guide is not read, and every busy time held from it is deleted, until the office ties it to a guide again. The office is told the feed is untied (PRD-001 D14).” | no read while untied (AC1); Home: STORY-017 |
| Ruling, Sam Rivera, 2026-12-20, on a company-feed clash | “Yes to all eight recommendations as you wrote them.” | decisions/DEC-020-prd-001-story-rulings.md, call 21, accepting "row 5 wins: the guide sees the departure and its time, not the busy time" (AC4) |
| Ruling, Sam Rivera, 2026-12-20, on a kept-open clash | “STORY-016 OQ1: yes.” | decisions/DEC-020-prd-001-story-rulings.md, call 24, accepting "guide B sees nothing on a kept-open clash" (AC5) |
| Ruling, Sam Rivera, 2026-12-20, on a lead guide whose feed is not the source | “Yes, as you recommend: guide A sees what any guide sees, and the office sees the clash.” | decisions/DEC-020-prd-001-story-rulings.md, call 26 (AC5, E6) |

## Open questions

| OQ | Label | Question |
|---|---|---|
| held in STORY-004 OQ1 | none | The words of the clash |
| held in STORY-012 OQ1 | none | PRD-001 Q10 |

## Links

- PRD-001: `prds/PRD-001-guide-calendar-sync.md`
- Users
- Scope: Tell the guide of a clash; Choose per departure for an outfitter
- Rules 1, 2, 3, 4, 10 and 12
- Who may change it, rows 5 and 6
- Decisions D6, D21 and D28
- Order 2
- Grill record: `prds/PRD-001-grill.md`
- blocked by STORY-004 and STORY-010
- Rulings: `decisions/DEC-020-prd-001-story-rulings.md`, calls 10, 21, 24 and 26

## Build brief (for engineers and coding agents)

The story above outranks this brief wherever the two differ.

**Terms**

- Booking: “One traveller's purchase of one or more seats on a departure, in a single checkout.” (context/glossary.md)
- Outfitter: “A business with two or more guides, listing under one account. May have an office manager who handles bookings.” (context/glossary.md)
- Clash: the glossary's Clash row (context/glossary.md; PRD-001 D28), with held seats

**Must hold**

- AC1, E1, E2, E6, E7, E12: Rule 4; Scope, Tell the guide of a clash; Rule 3; Rule 2, third sentence; Rule 10; Rule 12; Rule 1; D21; D28; open: STORY-004 OQ1, Q10
- AC2, E1, E2: Rule 4; Rule 3; open: Q10
- AC3, E3: Rule 4; Scope, Tell the guide of a clash; D6; Rule 1; open: STORY-004 OQ1, Q10
- AC4, E4, E10: Rule 4; row 5; DEC-020 call 21; Rule 1; open: STORY-004 OQ1, Q10
- AC5, E5, E9, E11: row 5; Rule 4; DEC-020 calls 10, 24 and 26; open: Q10
- AC6, E8: Scope, Tell the guide of a clash; Rule 4; D28; open: Q10

**Where it lives**

not read from the code: the builder names it. The workspace names no repository.

**Seams**

seam not read from the code: the builder names it.

**First tests**

| Level | Name | Protects | Must reject | Leaves open |
|---|---|---|---|---|
| Unit | STORY-016 AC1: a clash shows to the office whatever the choice, a held seat included | AC1, AC2, AC6, E1, E2, E6 to E8, E12 | No clash for E2, E6, E7 or E12, E2 closed, a clash for E8, or any message to E12's traveller | The words (STORY-004 OQ1); paying for the held seat (STORY-015 AC3) |
| Unit | STORY-016 AC5: guide A sees the clash, and guide B sees only the busy words | AC4, AC5, E4, E5, E9 to E11 | No clash for guide A, a company feed's busy time shown to guide C, more than the busy words shown to guide A for E11, A's time shown to guide B, or anything shown to B for E9 | The words of the clash (STORY-004 OQ1); the busy words themselves, tested in STORY-005 AC6 |
| Integration | STORY-016 AC3: a checkout under way completes and shows to the office as a clash | AC3, E3 | The checkout stopped, or no clash for the office or guide A | The words (STORY-004 OQ1) |
| End to end | STORY-016 AC1: the office sees a clash on a booked test departure | AC1, E1 | No clash on screen | The words (STORY-004 OQ1) |

**Test data**

Unit and integration tests make their data inside the test from the examples table. The workspace names no test account, so the builder names one for the end-to-end test; using no guide's real calendar is this story's own test-data choice.

**Approvals**

Sam Rivera, the story owner, signs the tests off before building starts. The workspace names no tester, so the owner signs alone.

**Done**

Every test named above passes in the build checks, the owner signs off, both builder rules in the build brief standard hold, and the words of the clash (STORY-004 OQ1) are in AC1, AC3 and AC4 and their tests, and DEC-020 call 26 holds in AC5 and E11. Then the hand-off note.

**Hands off**

- STORY-004: Rule 4, first sentence, and the solo guide's part
- STORY-015: Rule 4, second sentence, its clauses on paying for a seat held before the close and on a hold still running at the reopen
- STORY-021: Rule 4, third sentence, the edit's and the switch's close
- STORY-010: Rule 3, first, second and fourth sentences
- STORY-009: Rule 3, third sentence

## Change log

- 2027-03-08: superseded by PRD-002 (DEC-058), on Sam Rivera's yes in RUN-2027-03-08-1. Status, links, the note under the title and this line are the only changes.
- 2026-12-22 · Scope, Tell the guide of a clash, in Constraints, re-quoted word for word from PRD-001 as it stands, now ending "(PRD-001 D6, D34)". No criterion, example or test changes.
- 2026-12-22 · Source check round 2 fixes (RUN-2026-12-22-22): AC1 adds an edit's close and AC5 a kept-open clash; Terms point to the glossary's Clash row; hand-offs for D55 and Rule 4's third sentence.
- 2026-12-22 · Round 3 (RUN-2026-12-22-22): Rule 3 and Rule 10 re-quoted after grill session 9.
- 2026-12-22 · Source check round 4 fixes (RUN-2026-12-22-22): AC1 quotes through "the guide does" and cites D28; AC3 and AC4 name the tied guide; the Rule 4 row names its homes.

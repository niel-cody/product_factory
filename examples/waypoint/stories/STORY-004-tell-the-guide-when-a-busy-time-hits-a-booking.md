---
id: STORY-004
type: story
title: Tell the guide when a busy time hits a booking
status: superseded
station: stories
owner: Sam Rivera
links: [PRD-001, STORY-001, STORY-016, PRD-002, DEC-058]
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, context/glossary.md, decisions/DEC-020-prd-001-story-rulings.md]
updated: 2027-03-08
graded: none
light: amber
---

# Tell the guide when a busy time hits a booking

> Superseded on 2027-03-08 by [PRD-002](../prds/PRD-002-calendar-sync-for-solo-guides.md), release 1 for solo guides only (DEC-058). Kept as written, as notes for the second release.

## Story

As PER-001, when a busy time lands on a departure that already has bookings, I want to see the clash in Waypoint, so that I can sort it out with the traveller myself.

Size: S. Watch: yes, the clash shows on a test departure with a booking. Stop: yes, the guide hears of every clash. Five days: yes, about two, on STORY-001's read. One session: yes, it loads what Links lists.

## Problem

Double-bookings were 656 of 921 guide cancellations in the 12 weeks to 29 November, about seven in ten (PRD-001: Problem). [E: prds/PRD-001-guide-calendar-sync.md] A clash the guide does not see becomes a cancellation on the day, and a refund. [I]

## Acceptance criteria

- [ ] @STORY-004 @AC1 Given a solo guide's own departure "with bookings or held seats", When a busy time overlapping it is read, Then it closes to new bookings, the guide sees the clash with the departure and the time, and Waypoint "does not tell the traveller the seat was held for: the guide does". (PRD-001: Scope, Tell the guide of a clash; Rule 4; Rule 2; Rule 1, a limit on what the clash shows; D21) open: OQ1, STORY-001 OQ1
- [ ] @STORY-004 @AC2 Given a departure with bookings, a solo guide's or an outfitter's, whether or not the read closes it, When the read runs, Then no booking is cancelled, moved or refunded; on a solo guide's own departure, seats already sold stay sold. (PRD-001: Rule 4; Scope, Block for a solo guide)
- [ ] @STORY-004 @AC3 Given a solo guide's own departure and a checkout already started when the read closes it, When the checkout finishes, Then it completes, and the guide sees its booking as a clash like any other. (PRD-001: Rule 4; D6; Rule 1, a limit on what the clash shows) open: OQ1
- [ ] @STORY-004 @AC4 Given a solo guide's own departure with no bookings, no held seat and no checkout under way, When a busy time closes it, Then no clash is shown. (PRD-001: Scope, Tell the guide of a clash; Rule 4, second sentence; D28)

## Examples

| ID | AC | Given | When | Then | Source |
|---|---|---|---|---|---|
| E1 | AC1 | Departure Saturday 13 March 2027, 09:00 start, 4-hour trip, so to 13:00; two bookings of one seat each; busy 10:00 to 11:00 | The read | Closed to new bookings; the guide sees the clash with the departure and the time. open: OQ1 | PRD-001: Scope, Tell the guide of a clash; illustrative: the date, the 09:00 start and the 4-hour length; calculated: 09:00 + 4 hours = 13:00; illustrative: the bookings and the busy times |
| E2 | AC2 | E1's departure and bookings | The read | Neither booking is cancelled, moved or refunded; both seats stay sold | PRD-001: Rule 4; Scope, Block for a solo guide; copied: the departure and bookings, from E1 |
| E3 | AC3 | E1's departure, one booking of one seat; a traveller's checkout started at 09:58 | The read at 10:00 closes it; the checkout ends at 10:03 | The booking completes and shows to the guide as a clash (new checkouts: STORY-015 AC3). open: OQ1 | PRD-001: Rule 4, D6; copied: the departure, from E1; illustrative: the booking and the times |
| E4 | AC4 | E1's departure with no bookings and no held seat | The read closes it | No clash shown | PRD-001: Scope, Tell the guide of a clash; copied: the departure, from E1 |
| E5 | AC3 | E1's departure with no bookings; a traveller's checkout started at 09:58 | The read at 10:00 closes it; the checkout ends at 10:03 | The booking completes and shows to the guide as a clash. open: OQ1 | PRD-001: Rule 4, D6; copied: the departure, from E1; illustrative: the times |
| E6 | AC1 | E1's departure with no bookings and one seat the guide holds for a named traveller | The read | Closed to new bookings; the guide sees the clash, the held seat in it; no message goes to the traveller the seat was held for. open: OQ1, STORY-001 OQ1 | PRD-001: Rule 4, D21; illustrative: the held seat |
| E7 | AC2 | An outfitter departure like E1's, with E1's two bookings, marked keep open; busy 10:00 to 11:00 on the named guide's own feed | The read | Neither booking is cancelled, moved or refunded (its clash: STORY-016 AC1) | PRD-001: Rule 4, first sentence; copied: the departure, bookings and busy time, from E1; illustrative: the outfitter and the choice |

Edges: a read that does not close E7; no bookings is E4, no bookings but a checkout under way E5, one booking E3, two E1, a held seat and no booking E6.

Two travellers hold seats on a Saturday departure when the guide's 10:00 client call lands. The read closes it, keeps both bookings and shows the guide the clash (E1, E2).

## Out of scope

| Thing | Hands off | Where it went |
|---|---|---|
| Outfitter clash | Rule 4, the office's and the outfitter guide's parts of its second and third sentences | STORY-016; kept: (the solo guide's part and the first sentence: AC1 to AC4, E1 to E7) |
| Outfitter clash shown | Scope, Tell the guide of a clash, the office's and the outfitter guide's parts | STORY-016; kept: (the solo guide's part: AC1, AC3, AC4, E1, E3, E4) |
| Outfitters | Rule 3, first, second and fourth sentences | STORY-010; kept: none |
| Undecided | Rule 3, third sentence | STORY-009; kept: none |
| Words | Scope, Show the read's state, third sentence | STORY-005; kept: none |
| Held seats | Rule 4, second sentence, its clauses on paying for a seat held before the close and on a hold still running at the reopen | STORY-015; kept: ("Waypoint does not tell the traveller the seat was held for: the guide does": AC1, E6; the rest of Rule 4, as the other lines keep it: AC2 to AC4) |
| Other closes | Rule 4, third sentence, its edit and the office's switch to close | STORY-021; kept: (the read's close: AC3, E3, E5; the rest of Rule 4, as the other lines keep it: AC1, AC2, AC4) |

## Constraints

| Id | Quoted whole | Story's own |
|---|---|---|
| Scope, Tell the guide of a clash | “When a busy time overlaps a departure that already has bookings or held seats, the departure closes to new bookings where rules 2 and 3 close it, and the guide, and on an outfitter account the office, sees the clash with the departure and the time. Nothing is cancelled by the read. A checkout already started when the departure closes completes, and the guide sees that booking as a clash (PRD-001 D6, D34).” | the solo guide's part; the office's and the outfitter guide's parts: STORY-016 |
| Rule 4 | “A read never cancels, moves or refunds a booking. When a busy time overlaps a departure with bookings or held seats, the departure closes to new bookings where rules 2 and 3 close it, and the clash is shown to the guide and, on an outfitter account, the office; paying for a seat held before the close is a new booking, which the closed departure refuses, and Waypoint does not tell the traveller the seat was held for: the guide does (PRD-001 D21); a seat held before the close whose 48 hours have not run out when the departure opens again can be paid for, as a new booking on an open departure (PRD-001 D55). A checkout already started when a read, an edit to the departure (rule 2) or the office's switch to close (rule 3) closes the departure completes, and its booking is a clash like any other (PRD-001 D6, D34, D54).” | the solo guide's part; the office's and the outfitter guide's parts: STORY-016 |
| Scope, Block for a solo guide | “On a guide's own departures, a busy time closes every departure whose time it overlaps, and only those. A departure runs from its start time for the trip's length, and a multi-day departure to the end of its last date; travel to the meeting point is the guide's to block in their own calendar (PRD-001 D1). Seats already sold stay sold. When the busy time ends or is removed in the external calendar, the departure opens again at the next read, unless the guide closed it by hand.” | third sentence; the first, and the second's first clause: STORY-001; the second's multi-day and travel clauses: STORY-002; the fourth: STORY-003 |
| Rule 2 | “A busy time on a solo guide's feed closes a departure if and only if their times overlap. A departure runs from its start time for the trip's length, and a multi-day departure runs to the end of its last date (PRD-001 D1). A departure that ends before the busy time starts, or starts after it ends, is not closed by it; when a departure's date, start time, length or meeting point is edited, overlap is judged again at once against the busy times already held, to close it and to lift the close of a busy time it no longer overlaps, on an outfitter departure as the office has chosen (rule 3) (PRD-001 D20); when an edit moves a departure clear of a busy time held from a feed that cannot be read, the departure stays closed until a read works (PRD-001 D50). A time marked busy or tentative closes a departure, all-day times included; a busy time that ends the minute a departure starts, or starts the minute it ends, does not overlap it (PRD-001 D7). Overlap is judged on real moments, and an all-day busy time covers that date in the departure's local time (PRD-001 D11). A busy time with no time zone of its own is read in the departure's local time, as an all-day time is, and a departure's local time is the time zone of its meeting point (PRD-001 D17). Travel to the meeting point is not part of the departure; the guide blocks it in their own calendar.” | Home: STORY-002 |
| Rule 1 | “Apart from the pilot counts in rule 14, Waypoint stores only the start and end of each busy time from a feed, and whether the feed marks it tentative. Each start and end is kept in the form the feed gives it: a moment, a clock time with no time zone, or a date for an all-day time; a time zone the feed names is used to fix the moment and is not kept (PRD-001 D24). The closure marks in rule 14 are kept too and, like the pilot counts, hold no time (PRD-001 D31). A tester who connects a feed with titled events, descriptions, locations and attendees finds none of them in anything Waypoint stores, shows or exports.” | Home: STORY-001; here a limit on what the clash shows (AC1, AC3) |

## Open questions

| OQ | Label | Question |
|---|---|---|
| OQ1 | The PRD gives no words for the clash, only that the guide "sees the clash with the departure and the time". Open: the words, for the office too, within Rule 1; and which time a solo guide sees, the departure's or the busy time. Row 5 of who may change it sets who may view a feed's busy times, not what a clash shows; DEC-020 call 21 reads it only for a company feed's tied guide. |
| held in STORY-001 OQ1 | none | PRD-001 Q2 |

## Links

- PRD-001: `prds/PRD-001-guide-calendar-sync.md`
- Problem
- Scope: Tell the guide of a clash; Block for a solo guide
- Rules 1, 2, 3 and 4
- Decisions D6 and D21
- Order 2
- Open question Q2, held in STORY-001 OQ1
- Grill record: `prds/PRD-001-grill.md`
- Rulings: `decisions/DEC-020-prd-001-story-rulings.md`, call 21
- blocked by STORY-001

## Build brief (for engineers and coding agents)

The story above outranks this brief wherever the two differ.

**Terms**

- Booking: “One traveller's purchase of one or more seats on a departure, in a single checkout.” (context/glossary.md)
- Departure: “One run of a trip on a set date (or dates, for multi-day trips), with a start time and a meeting point.” (context/glossary.md)
- Clash: "A booking or a held seat on a departure that a busy time from a connected feed overlaps, or, after a guide leaves, a held seat on a departure that still names them, or a booking a checkout under way completes after that departure closed, marked as made after the close (PRD-001 rules 4 and 11, D35)." (context/glossary.md; PRD-001 D28); here, the first case only, a checkout under way at a read's close included (Rule 4, third sentence). The row's last two sentences are cut, as this story builds only the clash a solo guide sees (AC1; the office's: STORY-016)

**Must hold**

- AC1, E1, E6: Scope, Tell the guide of a clash; Rule 4; Rule 1; D21; open: OQ1; AC1, E6, open: STORY-001 OQ1
- AC2, E2, E7: Rule 4; Scope, Block for a solo guide
- AC3, E3, E5: Rule 4; D6; Rule 1; open: OQ1
- AC4, E4: Scope, Tell the guide of a clash; Rule 4, second sentence; D28

**Where it lives**

not read from the code: the builder names it. The workspace names no repository.

**Seams**

seam not read from the code: the builder names it.

**First tests**

| Level | Name | Protects | Must reject | Leaves open |
|---|---|---|---|---|
| Unit | STORY-004 AC1: a busy time over a booked departure, or one with a held seat, closes it and raises a clash | AC1, E1, E6 | No clash raised, no held seat in E6's clash, any message to E6's traveller, the departure still sells, or a title, description, location or attendee shown | The words (OQ1); paying for the held seat (STORY-015 AC3) |
| Unit | STORY-004 AC2: a read cancels, moves and refunds nothing, closing or not | AC2, E2, E7 | Any booking changed or refunded | nothing: the check reads every booking before and after |
| Unit | STORY-004 AC4: no bookings, no clash | AC4, E4 | A clash shown | nothing: one departure, no bookings |
| Integration | STORY-004 AC3: a checkout under way completes and is shown as a clash | AC3, E3, E5 | The checkout stopped, no clash, or a title, description, location or attendee shown | The words (OQ1) |
| End to end | STORY-004 AC1: a guide with a booked test departure adds a busy time and sees the clash | AC1, E1 | No clash on screen, or a booking gone | The words (OQ1); the office's view (STORY-016) |

**Test data**

Unit and integration tests make their data inside the test from the examples table. The workspace names no test account, so the builder names one for the end-to-end test; using no guide's real calendar is this story's own test-data choice.

**Approvals**

Sam Rivera, the story owner, signs the tests off before building starts. The workspace names no tester, so the owner signs alone.

**Done**

Every test named above passes in the build checks, the owner signs off, both builder rules in the build brief standard hold, and OQ1's words are in AC1 and AC3 and their tests. Then the hand-off note.

**Hands off**

- STORY-016: Rule 4 and Scope, Tell the guide of a clash, the office's and the outfitter guide's parts
- STORY-010: Rule 3, first, second and fourth sentences
- STORY-009: Rule 3, third sentence
- STORY-005: Scope, Show the read's state, third sentence
- STORY-015: Rule 4, second sentence, its clauses on paying for a seat held before the close and on a hold still running at the reopen
- STORY-021: Rule 4, third sentence, its edit and the office's switch to close

## Change log

- 2027-03-08: superseded by PRD-002 (DEC-058), on Sam Rivera's yes in RUN-2027-03-08-1. Status, links, the note under the title and this line are the only changes.
- 2026-12-22 · Scope, Tell the guide of a clash, in Constraints, re-quoted word for word from PRD-001 as it stands, now ending "(PRD-001 D6, D34)". No criterion, example or test changes.
- 2026-12-22 · Source check round 2 fixes (RUN-2026-12-22-22): Terms point to the glossary's Clash row; AC4 cites Rule 4's second sentence and D28; the outfitter row goes; hand-offs name their parts and keep the telling clause.
- 2026-12-22 · Source check round 4 fixes (RUN-2026-12-22-22): AC2 holds whether or not the read closes it (E7 added); clash hand-offs name the outfitter guide's part; OQ1 reworded.

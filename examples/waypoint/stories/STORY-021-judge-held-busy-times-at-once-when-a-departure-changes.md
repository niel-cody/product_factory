---
id: STORY-021
type: story
title: Judge held busy times at once when a departure changes
status: superseded
station: stories
owner: Sam Rivera
links: [PRD-001, STORY-002, STORY-003, STORY-009, STORY-010, PRD-002, DEC-058]
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, context/glossary.md]
updated: 2027-03-08
graded: none
light: amber
---

# Judge held busy times at once when a departure changes

> Superseded on 2027-03-08 by [PRD-002](../prds/PRD-002-calendar-sync-for-solo-guides.md), release 1 for solo guides only (DEC-058). Kept as written, as notes for the second release.

## Story

As PER-001, when a departure's date, start time, length or meeting point changes, I want it closed or opened at once against the busy times already held, so that an edit is judged against the busy times already held, not at the next read.

Size: M. Watch: yes, moving a test departure onto a held busy time closes it before any read. Stop: yes, edits and the office's switch to close are judged at once. Five days: yes, about four, on STORY-002, STORY-003, STORY-009 and STORY-010. One session: yes, it loads what Links lists.

## Problem

A departure's "date, start time, length or meeting point" can be edited between reads (PRD-001: Rule 2). [E: prds/PRD-001-guide-calendar-sync.md] Otherwise an edit sells over a busy time, or stays shut on a free day, until the next read. [I]

## Acceptance criteria

- [ ] @STORY-021 @AC1 Given a solo guide's open departure and a busy time already held, When "a departure's date, start time, length or meeting point is edited", Then "overlap is judged again at once against the busy times already held", and it closes if they now overlap (a meeting point edit moves its real moments only through its time zone: Rule 2, fifth and sixth sentences, D11, D17). (PRD-001: Rule 2, third, fifth and sixth sentences; D11; D17; D20)
- [ ] @STORY-021 @AC2 Given a solo guide's departure closed only by one busy time, from a feed that can be read, When such an edit moves it clear of that time, Then "the close of a busy time it no longer overlaps" lifts at once. (PRD-001: Rule 2, third sentence; D7; D20)
- [ ] @STORY-021 @AC3 Given a departure closed only by one busy time, held from a feed that cannot be read, When such an edit moves it clear of that time, Then "the departure stays closed until a read works". (PRD-001: Rule 2, third sentence; Rule 6, first sentence; D50) open: Q10 (outfitter departures only, E9)
- [ ] @STORY-021 @AC4 Given an outfitter departure, When such an edit is made, Then overlap is judged at once "as the office has chosen": chosen to close or not chosen for, as AC1 to AC3; marked keep open, it stays open over every busy time but those that held it closed when keep open was set, as keep open applies "to every busy time but those that held the departure closed when it was set, whether a read brings it or an edit moves the departure over it"; those hold it (Rule 3, fourth sentence; Rule 5) until an edit moves it clear, as AC2 and AC3. (PRD-001: Rule 2, third sentence; Rule 3, second to fourth sentences; Rule 5; D3; D20; D25) open: Q10
- [ ] @STORY-021 @AC5 Given an outfitter departure marked keep open, left open over a held busy time, When the office switches it to close, Then "it closes at once, as an edit does". (PRD-001: Rule 3, fourth sentence; D53) open: Q10
- [ ] @STORY-021 @AC6 Given a checkout already started on a departure, When an edit or the office's switch to close closes it, Then the checkout "completes, and its booking is a clash like any other". (PRD-001: Rule 4, last sentence; D6; D34; D54) open: Q10 (outfitter departures only, E12)

## Examples

| ID | AC | Given | When | Then | Source |
|---|---|---|---|---|---|
| E1 | AC1 | Guide A's solo departure on Saturday 15 May 2027, 09:00 start, 4-hour trip, so to 13:00, open; busy 15:00 to 16:00 already held from the last read | Guide A moves the start to 14:00, so it runs to 18:00 | Closed at once, before the next read | PRD-001: Rule 2, D20; illustrative: the date, the start, the length, the new start and the busy time; calculated: 09:00 + 4 hours = 13:00, 14:00 + 4 hours = 18:00 |
| E2 | AC2 | Guide A's solo departure on Saturday 15 May 2027, 09:00 to 13:00, closed by busy 10:00 to 11:00 and by nothing else, from a feed that can be read; no other busy time held | Guide A moves the start to 14:00, so it runs to 18:00 | Open at once, before the next read | PRD-001: Rule 2, D20; copied: the departure and new start, from E1; illustrative: the busy time |
| E3 | AC2 | E2's departure and busy time | Guide A moves the start to 11:00, so it runs to 15:00 | Open at once: the times only meet | PRD-001: Rule 2, D7, D20; illustrative: the new start; calculated: 11:00 + 4 hours = 15:00 |
| E4 | AC3 | E2's departure and busy time; the feed cannot be read since 08:00 | Guide A moves the start to 14:00, so it runs to 18:00 | Stays closed; at the first read that works, 10:00 to 11:00 no longer overlaps 14:00 to 18:00, and it opens | PRD-001: Rule 2, D50; Rule 6; copied: E2's departure and new start; illustrative: the time the feed fails |
| E5 | AC4 | An outfitter departure on Saturday 15 May 2027, 09:00 to 13:00, naming guide A, chosen to close; guide A busy 14:00 to 15:00, already held | The office moves the start to 11:30, so it runs to 15:30 | Closed at once, before any read. open: Q10 | PRD-001: Rule 2, Rule 3, D20; illustrative: the departure, the choice and the times; calculated: 11:30 + 4 hours = 15:30 |
| E6 | AC4 | E5's departure and busy time, marked keep open | The office moves the start to 11:30, so it runs to 15:30 | Stays open. open: Q10 | PRD-001: Rule 3, D3, Rule 2, D20; copied: E5's departure and busy time |
| E7 | AC4 | An outfitter departure on Saturday 15 May 2027, 09:00 to 13:00, the office not chosen for it, closed by guide A's busy time 10:00 to 11:00 and nothing else, from a feed that can be read | The office moves the start to 11:30, so it runs to 15:30 | Open again at once, before the next read. open: Q10 | PRD-001: Rule 3, third sentence, Rule 2, D3, D20; illustrative: the departure and the busy time; calculated: 11:30 + 4 hours = 15:30 |
| E8 | AC4 | E7's departure, open, with guide A's busy time 13:00 to 14:00 held in place of 10:00 to 11:00 | The office moves the start to 10:00, so it runs to 14:00 | Closed at once, before the next read. open: Q10 | PRD-001: Rule 3, third sentence, Rule 2, D20; illustrative: the busy time; calculated: 10:00 + 4 hours = 14:00 |
| E9 | AC3, AC4 | E7's departure, but its feed cannot be read since 09:00 | The office moves the start to 11:30, so it runs to 15:30 | Stays closed; at the first read that works, it opens. open: Q10 | PRD-001: Rule 2, D50; Rule 6; copied: E7's departure and new start; illustrative: the time the feed fails |
| E10 | AC5 | An outfitter departure on Saturday 15 May 2027, 09:00 to 13:00, naming guide A, marked keep open and open, with guide A's busy time 10:00 to 11:00 held and no other | The office sets it to close | Closed at once, before any read. open: Q10 | PRD-001: Rule 3, fourth sentence, D53; copied: E5's departure; illustrative: the busy time |
| E11 | AC6 | E1's departure; a traveller's checkout for one seat started at 09:58 on Monday 3 May 2027 and finishes at 10:03 | Guide A moves the start to 14:00 at 10:00 that day | The checkout completes at 10:03; the booking is a clash (STORY-004); no new booking is taken | PRD-001: Rule 4, D34; copied: E1's departure and edit; illustrative: the date and the times |
| E12 | AC6 | E10's departure; a checkout for one seat started at 09:58 on Monday 3 May 2027 and finishes at 10:03 | The office sets it to close at 10:00 that day | The checkout completes at 10:03; the booking is a clash. open: Q10 | PRD-001: Rule 4, D54; copied: E10's departure and the times, from E11 |
| E13 | AC4 | An outfitter departure on Saturday 15 May 2027, 09:00 to 13:00, naming guide A, closed by guide A's busy time 10:00 to 11:00, from a feed that can be read; the office then marks it keep open | The office moves the start to 09:30, so it runs to 13:30 | Stays closed: 10:00 to 11:00 held it when keep open was set. open: Q10 | PRD-001: Rule 3, fourth sentence; D25; Rule 2; illustrative: the departure, the times and the new start; calculated: 09:30 + 4 hours = 13:30 |
| E14 | AC4 | E13's departure and choice; guide A also busy 15:00 to 16:00, already held | The office moves the start to 12:00, so it runs to 16:00 | Open at once: it is clear of 10:00 to 11:00, and keep open covers 15:00 to 16:00. open: Q10 | PRD-001: Rule 3, fourth sentence; D25; Rule 2, D20; copied: E13's departure; illustrative: the second busy time; calculated: 12:00 + 4 hours = 16:00 |
| E15 | AC4 | E14's departure, open | The office moves the start back to 09:00, so it runs to 13:00, over 10:00 to 11:00 | Closed at once: 10:00 to 11:00 held it when keep open was set. open: Q10 | PRD-001: Rule 3, fourth sentence; D25; Rule 2, D20; copied: E13's departure and times; calculated: 09:00 + 4 hours = 13:00 |

Edges: an edit onto a held time E1, E5, E8; clear of it E2, E7; only meeting E3; a feed that cannot be read E4, E9; keep open E6, set while closed E13 to E15; the switch to close E10; a checkout under way at an edit E11 or a switch E12.

Guide A moves Saturday's start onto a held busy time: it stops selling at once (E1).

## Out of scope

| Thing | Hands off | Where it went |
|---|---|---|
| Overlap | Rule 2, all but its third sentence | STORY-002; kept: (the second to sixth sentences: AC1 to AC4, E1 to E11, E13 to E15) |
| Choice | Rule 3, first and second sentences, and the fourth but its switch clause | STORY-010; kept: (the first sentence: E5 to E10, E12 to E15; the second and the fourth's D25 clause: AC4); the switch clause, held here: AC5 |
| Undecided | Rule 3, third sentence | STORY-009; kept: by id (AC4; E7 to E9); the fourth sentence's switch clause, held here: AC5 |
| Clash | Rule 4, all but its last sentence | STORY-004; kept: (the last sentence: AC6, E11, E12) |
| Broken feeds | Rule 6, all but its first sentence | STORY-006; kept: (the first sentence: AC3, E4, E9) |
| Tentative | Rule 5 | STORY-003; kept: by id (AC4, E13) |
| Late checkouts | D34 and D54, their last clause, D28's count | Dependencies, the booking records line, which Waypoint's own records keep (open: Q12); kept: none |
| Hand closes | Rule 13 | STORY-014; kept: none |
| Pilot counts | Rule 14, all but its fourth sentence and the tester clauses on removing a feed and moving a departure | STORY-019; kept: none |
| Edit lifts | Rule 14, fourth sentence, and the tester clauses on removing a feed and moving a departure | STORY-020; kept: none |

## Constraints

| Id | Quoted whole | Story's own |
|---|---|---|
| Rule 2 | “A busy time on a solo guide's feed closes a departure if and only if their times overlap. A departure runs from its start time for the trip's length, and a multi-day departure runs to the end of its last date (PRD-001 D1). A departure that ends before the busy time starts, or starts after it ends, is not closed by it; when a departure's date, start time, length or meeting point is edited, overlap is judged again at once against the busy times already held, to close it and to lift the close of a busy time it no longer overlaps, on an outfitter departure as the office has chosen (rule 3) (PRD-001 D20); when an edit moves a departure clear of a busy time held from a feed that cannot be read, the departure stays closed until a read works (PRD-001 D50). A time marked busy or tentative closes a departure, all-day times included; a busy time that ends the minute a departure starts, or starts the minute it ends, does not overlap it (PRD-001 D7). Overlap is judged on real moments, and an all-day busy time covers that date in the departure's local time (PRD-001 D11). A busy time with no time zone of its own is read in the departure's local time, as an all-day time is, and a departure's local time is the time zone of its meeting point (PRD-001 D17). Travel to the meeting point is not part of the departure; the guide blocks it in their own calendar.” | third sentence (AC1 to AC4); Home: STORY-002 |
| Rule 3 | “On an outfitter account, a busy time on a guide's own feed, or on a company feed tied to that guide, applies to every departure that guide leads or is named on (PRD-001 D4). A busy time closes a departure only as the office has chosen for that departure. A departure the office has not chosen for closes when a busy time lands, as a solo guide's does (PRD-001 D3). The office's choice decides whether a busy time closes a departure; it never reopens one that a busy time has closed while the feed still reads busy (rule 5), a feed that cannot be read included (rule 6), and a choice set then is kept, the office is told so, and it applies from the next busy time: to every busy time but those that held the departure closed when it was set, whether a read brings it or an edit moves the departure over it, so only those hold it under rule 5 (PRD-001 D25); when the office switches a departure from keep open to close while a held busy time overlaps it, it closes at once, as an edit does (rule 2) (PRD-001 D53).” | the fourth sentence's switch clause (AC5); the rest: Out of scope |
| Rule 4 | “A read never cancels, moves or refunds a booking. When a busy time overlaps a departure with bookings or held seats, the departure closes to new bookings where rules 2 and 3 close it, and the clash is shown to the guide and, on an outfitter account, the office; paying for a seat held before the close is a new booking, which the closed departure refuses, and Waypoint does not tell the traveller the seat was held for: the guide does (PRD-001 D21); a seat held before the close whose 48 hours have not run out when the departure opens again can be paid for, as a new booking on an open departure (PRD-001 D55). A checkout already started when a read, an edit to the departure (rule 2) or the office's switch to close (rule 3) closes the departure completes, and its booking is a clash like any other (PRD-001 D6, D34, D54).” | last sentence (AC6); Home: STORY-004 |
| Rule 6 | “While a feed stays connected and cannot be read, nothing it blocked reopens until a read works again. Removing it is covered by rule 7. When an outfitter's company feed cannot be read, the office and the guide it is tied to are told. The guide's message says the office has been told, and that meanwhile the guide can close a departure by hand (PRD-001 D10).” | first sentence (AC3); Home: STORY-006 |

## Open questions

| OQ | Label | Question |
|---|---|---|
| held in STORY-012 OQ1 | none | PRD-001 Q10 |
| held in STORY-006 OQ1 | none | PRD-001 Q3 |
| held in STORY-023 OQ1 | none | PRD-001 Q12 |

## Links

- PRD-001: `prds/PRD-001-guide-calendar-sync.md`
- Rules 2, 3, 4, 5 and 6
- Dependencies, the booking records line
- Decisions D3, D4, D6, D7, D11, D17, D20, D25, D28, D34, D50, D53 and D54
- Open questions Q3, Q10 and Q12
- Orders 2 and 4
- Grill record: `prds/PRD-001-grill.md`, sessions 2, 4 and 5
- blocked by STORY-002, STORY-003, STORY-009 and STORY-010

## Build brief (for engineers and coding agents)

The story above outranks this brief wherever the two differ.

**Terms**

- Departure: “One run of a trip on a set date (or dates, for multi-day trips), with a start time and a meeting point.” (context/glossary.md)
- Edit: the story's own noun for a change to "a departure's date, start time, length or meeting point" (Rule 2)
- Held busy time: a busy time Waypoint holds from the last read, the story's own term from Rule 2's "busy times already held"

**Must hold**

- AC1, E1: Rule 2, third, fifth and sixth sentences; D11; D17; D20
- AC2, E2, E3: Rule 2; D7; D20
- AC3, E4, E9: Rule 2; Rule 6; D50; AC3, E9, open: Q10
- AC4, E5 to E9, E13 to E15: Rule 2; Rule 3; Rule 5; D3; D20; D25; open: Q10
- AC5, E10: Rule 3; D53; open: Q10
- AC6, E11, E12: Rule 4; D6; D34, D54, but their count (Out of scope); AC6, E12, open: Q10
- Q10 on outfitter rows: the story's own reading, as their busy times come from feeds Q10's Blocks cell holds back (D4)

**Where it lives**

not read from the code: the builder names it. The workspace names no repository.

**Seams**

seam not read from the code: the builder names it.

**First tests**

| Level | Name | Protects | Must reject | Leaves open |
|---|---|---|---|---|
| Unit | STORY-021 AC1: an edit onto a held busy time closes at once | AC1, AC4, E1, E5, E8 | Any of them open until the next read | Q10 for E5 and E8 |
| Unit | STORY-021 AC2: an edit clear of the only busy time opens at once | AC2, AC4, E2, E3, E7 | Any of them closed until the next read | Q10 for E7 |
| Unit | STORY-021 AC3: an edit while the feed cannot be read opens nothing until a read works | AC3, E4, E9 | E4 or E9 open before a read works, or closed after it | Q10 for E9; how often a feed is read (STORY-006 OQ1) |
| Unit | STORY-021 AC4: keep open holds through an edit, but not over a busy time that held it when set | AC4, E6, E13 to E15 | E6 or E14 closed, or E13 or E15 open | Q10 |
| Unit | STORY-021 AC5: the switch to close closes at once | AC5, E10 | E10 open until the next read | Q10 |
| Integration | STORY-021 AC6: a checkout under way completes when an edit or the switch closes the departure | AC6, E11, E12 | A checkout refused, or its booking not shown as a clash | Q10 for E12 |
| End to end | STORY-021 AC1: a guide moves a test departure onto a held busy time and it stops selling | AC1, E1 | A booking taken after the edit | none |

**Test data**

Unit and integration tests make their data inside the test from the examples table. The workspace names no test account, so the builder names one for the end-to-end test; using no guide's real calendar is this story's own test-data choice.

**Approvals**

Sam Rivera, the story owner, signs the tests off before building starts. The workspace names no tester, so the owner signs alone.

**Done**

Every test named above passes in the build checks, the owner signs off, both builder rules in the build brief standard hold, and Rules 2, 3, 4 and 6 in PRD-001 read as Constraints quotes them. Then the hand-off note.

**Hands off**

- STORY-002: Rule 2, all but its third sentence
- STORY-010: Rule 3, first and second sentences, and the fourth but its switch clause
- STORY-009: Rule 3, third sentence
- STORY-004: Rule 4, all but its last sentence
- STORY-006: Rule 6, all but its first sentence
- STORY-003: Rule 5
- STORY-014: Rule 13
- STORY-019: Rule 14, all but its fourth sentence and the tester clauses on removing a feed and moving a departure
- STORY-020: Rule 14, fourth sentence, and the tester clauses on removing a feed and moving a departure

## Change log

- 2027-03-08: superseded by PRD-002 (DEC-058), on Sam Rivera's yes in RUN-2027-03-08-1. Status, links, the note under the title and this line are the only changes.

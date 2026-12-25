---
id: STORY-010
type: story
title: Let the office choose which departures a busy time closes
status: superseded
station: stories
owner: Sam Rivera
links: [PRD-001, STORY-009, PRD-002, DEC-058]
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, context/glossary.md, decisions/DEC-020-prd-001-story-rulings.md]
updated: 2027-03-08
graded: none
light: amber
---

# Let the office choose which departures a busy time closes

> Superseded on 2027-03-08 by [PRD-002](../prds/PRD-002-calendar-sync-for-solo-guides.md), release 1 for solo guides only (DEC-058). Kept as written, as notes for the second release.

## Story

As PER-002, the outfitter's booking manager, I want to see each guide's busy times against our departures and choose per departure whether they close it, so that shared departures keep selling.

Size: M. Watch: yes, the office sees a busy time on a departure and chooses. Stop: yes, the office runs its own departures. Five days: yes, about four, on STORY-009's list. One session: yes, it loads what Links lists.

## Problem

The office manager interviewed "keeps the company's own booking system as the master and types it into Waypoint by hand", "about six hours a week" (PRD-001: Users; Problem). [E: prds/PRD-001-guide-calendar-sync.md] Closing a departure on one guide's busy time loses sales another guide could lead. [I]

## Acceptance criteria

- [ ] @STORY-010 @AC1 Given the list seen (STORY-009 AC2) and a busy time on "a guide's own feed, or on a company feed tied to that guide", When the office opens a departure "that guide leads or is named on", Then the busy time is shown against it. (PRD-001: Scope, Choose per departure for an outfitter; Rule 3; D4; row 5) open: Q10
- [ ] @STORY-010 @AC2 Given the list seen (STORY-009 AC2) and a departure chosen to close, When a busy time as in AC1 is read, Then it closes "if and only if their times overlap". (PRD-001: Rule 3; Rule 2; DEC-020 call 6) open: Q10, STORY-006 OQ1
- [ ] @STORY-010 @AC3 Given a departure the office marked "keep open" while no busy time held it closed (set while closed: AC6), When such a busy time overlaps it, Then it stays open. (PRD-001: Rule 3; D3; D25) open: Q10
- [ ] @STORY-010 @AC4 Given a guide on the account, When they try to choose whether a busy time closes a departure, Then they see "Your office chooses this for each departure." and the choice stays as it was. (PRD-001: Who may change it, row 3) open: Q10 (note: the story's own reading, past Q10's Blocks cell)
- [ ] @STORY-010 @AC5 Given the guide who leads a departure, When they open it, Then they see the office's choice. (PRD-001: Who may change it, row 3) open: Q10 (note: the story's own reading, past Q10's Blocks cell)
- [ ] @STORY-010 @AC6 Given a departure a busy time closed, tentative or not (Rule 5, second sentence), the feed still busy, not closed by hand (also closed by hand: STORY-014 AC7), When the office sets it to open or tries to reopen it, Then it sees "This time is busy in the guide's connected calendar. Ask the guide to clear the busy time in their calendar, and Waypoint opens the departure at the next read." and it stays closed; set to open, "the choice is kept" and it also sees "Your choice is saved: from the next busy time on, this departure stays open." (PRD-001: Rule 5, first, second, office's and fifth sentences; Rule 3; Scope, Choose per departure for an outfitter; rows 3 and 4; Rule 2, fourth sentence; DEC-020 call 6; D25) open: Q10, STORY-006 OQ1
- [ ] @STORY-010 @AC7 Given a departure chosen to close, with no other busy time, hand close (STORY-014 AC4) or departed guide on it, When its busy time clears, Then it opens at the next read that works. (PRD-001: Rule 5; Rule 6, first sentence; Rule 13; Rule 11, second sentence) open: Q10, STORY-006 OQ1
- [ ] @STORY-010 @AC8 Given the list seen and no busy time over the departure, When the office sets it to close or to keep open (AC3's words), Then the choice holds at the next read (a switch from keep open to close over a held busy time: D53, STORY-021 AC5). (PRD-001: Who may change it, row 3; D2; Rule 3, second and fourth sentences; D53) open: Q10

## Examples

| ID | AC | Given | When | Then | Source |
|---|---|---|---|---|---|
| E1 | AC1 | Departure Saturday 13 March 2027, 09:00 start, 4-hour trip, so to 13:00, led by guide A; busy 10:00 to 11:00 on guide A's phone calendar | The office opens the departure | 10:00 to 11:00 shown against it. open: Q10 | PRD-001: Scope, Choose per departure for an outfitter, Rule 3, row 5; illustrative: the date, the 09:00 start and the 4-hour length; calculated: 09:00 + 4 hours = 13:00; illustrative: the guide, the calendar and the busy times |
| E2 | AC2 | E1's departure, chosen to close | The next read | Closed. open: Q10 | PRD-001: Rule 3; copied: the departure, from E1 |
| E3 | AC2 | E2's choice; busy 07:00 to 09:00 | The next read | Not closed: the times only meet. open: Q10 | PRD-001: Rule 3, D7; illustrative: the times |
| E4 | AC2 | E2's choice; busy 13:00 to 14:00 | The next read | Not closed. open: Q10 | PRD-001: Rule 3, D7; illustrative: the times |
| E5 | AC2 | E2's choice; all-day busy on 13 March | The next read | Closed. open: Q10 | PRD-001: Rule 3, D11; illustrative: the date |
| E6 | AC2 | A departure from Friday 12 March 2027, 08:00, over three dates, chosen to close; busy Sunday 20:00 to 21:00 | The next read | Closed. open: Q10 | PRD-001: Rule 3, D1; illustrative: the dates and times |
| E7 | AC2 | E2's choice; a time marked tentative 11:00 to 12:00 | The next read | Closed. open: Q10, STORY-006 OQ1 | PRD-001: Rule 3, D7; illustrative: the times |
| E8 | AC2 | E2's choice, meeting point in Paris time (UTC+1 on 13 March 2027); busy 08:00 to 08:30 UTC | The next read | Closed: 09:00 to 09:30 in Paris. open: Q10, STORY-006 OQ1 | PRD-001: Rule 3, D11, D17; illustrative: the zone and times; calculated: 08:00 + 1 hour = 09:00 |
| E9 | AC2 | E8's departure; busy 12:30 to 13:30 with no zone | The next read | Closed: read in Paris time. open: Q10, STORY-006 OQ1 | PRD-001: Rule 3, D17; illustrative: the times |
| E10 | AC3 | E1's departure, marked keep open (AC3's words) before E1's busy time is read | The next read | Stays open. open: Q10 | PRD-001: Rule 3, D3, D25; copied: the departure and the busy time, from E1 |
| E11 | AC4 | E1's departure | Guide A tries to choose | Row 3's words; the choice stays. open: Q10 (note: the story's own reading, past Q10's Blocks cell) | PRD-001: row 3; copied: the departure, from E1 |
| E12 | AC5 | E2's departure | Guide A opens it | Guide A sees it is chosen to close. open: Q10 (note: the story's own reading, past Q10's Blocks cell) | PRD-001: row 3; copied: the departure, from E2 |
| E13 | AC6 | E2's closed departure, busy time still in the feed | The office sets it to open | Rule 5's office words and row 3's saved-choice words; stays closed; the choice is kept, so once the busy time clears, a later busy time leaves it open. open: Q10 | PRD-001: Rule 5, row 3, D25; copied: the closed departure, from E2 |
| E14 | AC7 | E2's closed departure | Guide A deletes the busy time; the next read works | Open again. open: Q10 | PRD-001: Rule 5, Rule 6, Rule 13, Rule 11; copied: the closed departure, from E2 |
| E15 | AC8 | E1's departure and guide, no choice made and no busy time over it; the list seen | The office sets it to close | The choice holds at the next read. open: Q10 | PRD-001: row 3, D2; copied: the departure, from E1 |
| E16 | AC6 | E2's choice; a time marked tentative 11:00 to 12:00 closed it | The office sets it to open | AC6's two sets of words; stays closed; the choice is kept. open: Q10, STORY-006 OQ1 | PRD-001: Rule 5, Rule 2, row 3, D25; DEC-020 call 6; illustrative: the times |
| E17 | AC7 | E16's departure | Guide A deletes the tentative time; the next read works | Open again. open: Q10, STORY-006 OQ1 | PRD-001: Rule 5; copied: the departure, from E16 |
| E18 | AC6 | E2's closed departure, busy time still in the feed | The office presses reopen | Rule 5's office words; stays closed. open: Q10 | PRD-001: Rule 5, row 4; copied: the closed departure, from E2 |
| E19 | AC8 | A departure Sunday 14 March 2027, 09:00 start, led by guide A, no choice made and no busy time over it; the list seen | The office sets it to keep open (AC3's words) | The choice holds at the next read. open: Q10 | PRD-001: row 3, D2, Rule 3, second sentence; illustrative: the date and time |

Edges: E3 to E9, as Rule 2 sets them (DEC-020 call 6).

Guide A's busy time, 10:00 to 11:00, shows against Saturday (E1); chosen to close, it shuts (E2) and opens again once the time clears (E14).

## Out of scope

| Thing | Hands off | Where it went |
|---|---|---|
| First list | Scope, Choose per departure for an outfitter, third to fifth sentences | STORY-009; kept: (first two: AC1, AC6) |
| Shared | Scope, Choose per departure for an outfitter, sixth sentence | not planned: "kept by hand, as today" |
| Undecided | Rule 3, third sentence | STORY-009; kept: (the first, second and fourth sentences, but the fourth's switch, STORY-021 AC5, broken-feed clause, STORY-006 AC5, and edit clause, STORY-021 AC4: AC1 to AC3, AC6, AC8) |
| Guide's | Rule 5, the guide's words; Who may change it, row 4, the guide's parts | STORY-003; kept: (the office's words and parts: AC6, E13, E16, E18; the reopen: AC7, E14, E17) |
| Travellers | Who may change it, row 5, last sentence | STORY-015; kept: none |
| Office clashes | Rule 4, the outfitter part of its second and third sentences | STORY-016; kept: none |
| Clashes | Rule 4, the rest, but its held-seat clauses and its last sentence's edit and switch | STORY-004; kept: none |
| Held seats | Rule 4, second sentence, its held-seat clauses | STORY-015; kept: none |
| Edit closes | Rule 4, last sentence, its edit and switch | STORY-021; kept: none |
| Tying feeds | Who may change it, row 7 | STORY-011; kept: none |
| Edits | Rule 2, third sentence | STORY-021; kept: none |
| Switch | Rule 3, fourth sentence, its switch | STORY-021; kept: by id (AC8) (the rest of Rule 3, as Undecided keeps it: AC1 to AC3, AC6) |
| Read gate | Rule 10 | STORY-009; kept: none |
| Words | Scope, Show the read's state | STORY-005 (kept: none; note: the office's view of a closed departure has no PRD words beyond row 5's busy times against its departures) |

## Constraints

| Id | Quoted whole | Story's own |
|---|---|---|
| Rule 3 | “On an outfitter account, a busy time on a guide's own feed, or on a company feed tied to that guide, applies to every departure that guide leads or is named on (PRD-001 D4). A busy time closes a departure only as the office has chosen for that departure. A departure the office has not chosen for closes when a busy time lands, as a solo guide's does (PRD-001 D3). The office's choice decides whether a busy time closes a departure; it never reopens one that a busy time has closed while the feed still reads busy (rule 5), a feed that cannot be read included (rule 6), and a choice set then is kept, the office is told so, and it applies from the next busy time: to every busy time but those that held the departure closed when it was set, whether a read brings it or an edit moves the departure over it, so only those hold it under rule 5 (PRD-001 D25); when the office switches a departure from keep open to close while a held busy time overlaps it, it closes at once, as an edit does (rule 2) (PRD-001 D53).” | first, second and fourth sentences, all but its switch (STORY-021 AC5) (a broken feed and an edit: STORY-006 AC5, STORY-021 AC4) |
| Rule 2 | “A busy time on a solo guide's feed closes a departure if and only if their times overlap. A departure runs from its start time for the trip's length, and a multi-day departure runs to the end of its last date (PRD-001 D1). A departure that ends before the busy time starts, or starts after it ends, is not closed by it; when a departure's date, start time, length or meeting point is edited, overlap is judged again at once against the busy times already held, to close it and to lift the close of a busy time it no longer overlaps, on an outfitter departure as the office has chosen (rule 3) (PRD-001 D20); when an edit moves a departure clear of a busy time held from a feed that cannot be read, the departure stays closed until a read works (PRD-001 D50). A time marked busy or tentative closes a departure, all-day times included; a busy time that ends the minute a departure starts, or starts the minute it ends, does not overlap it (PRD-001 D7). Overlap is judged on real moments, and an all-day busy time covers that date in the departure's local time (PRD-001 D11). A busy time with no time zone of its own is read in the departure's local time, as an all-day time is, and a departure's local time is the time zone of its meeting point (PRD-001 D17). Travel to the meeting point is not part of the departure; the guide blocks it in their own calendar.” | its edges (AC2, AC6); Home: STORY-002; its edit: STORY-021 |
| Scope, Choose per departure for an outfitter | “On an outfitter account, a busy time on a guide's own feed, or on a company feed the office has tied to that guide, is shown against each departure that guide leads or is named on (PRD-001 D4), and the office chooses, departure by departure, whether it closes the departure (DEC-002-C1). Once a busy time has closed a departure, the office's choice cannot open it while the feed still reads busy (rule 5); the office sees why and is asked to have the guide clear the busy time. A departure the office has not chosen for closes when a busy time lands and stays closed while the feed reads busy, as a solo guide's does. The first time any feed on the account is connected, the guide's or the company's, Waypoint shows the office every departure it has not chosen for, so it can mark the shared ones "..." before the first read. No feed on the account is read until the office has seen that list, and the office is reminded after two working days (PRD-001 D3, D5). Shared departures the office leaves open are kept by hand, as today.” | first two sentences; Words: AC3 (third to fifth: STORY-009; sixth: not planned) |
| Rule 5, first five sentences | “While a departure that a busy time closed is still busy in a connected feed, nobody can reopen it in Waypoint, the office included. A time marked tentative counts as busy for this rule until it leaves the feed or a read shows it free. The guide sees: "..." The office sees: "..." The departure stays closed.” | the office's parts (AC6) and the reopen (AC7) (sixth sentence: STORY-014); Home: STORY-003 |
| Who may change it, row 3 | “Choose whether a busy time closes an outfitter departure / the outfitter account, for its own departures, by whoever holds the account's login (PRD-001 D2) / the guide who leads the departure / A guide on the account who tries sees "..." and the choice stays as it was. An office that sets a departure to open after a busy time has closed it, while the feed still reads busy, sees the office words in rule 5, and the departure stays closed; the choice is kept, and the office also sees "..."; while the feed cannot be read, the failed-read notice shows beside rule 5's words, as DEC-020 call 36 has it (PRD-001 D25)” | Words: AC4 and AC6; the office's choice: AC8 (failed-read notice: STORY-006 AC5) |
| Who may change it, row 4 | “Reopen a departure closed by a busy time / nobody in Waypoint while the time is busy in the feed (rule 5), the office included / the guide; on an outfitter account, the office / The guide sees the guide's words in rule 5 and the office sees the office's words in rule 5; the departure stays closed” | the office's parts (AC6) |
| Who may change it, row 5 | “See the busy times a feed holds / nobody: they are read, not edited / the guide, for their own feeds; the outfitter account, for its guides' feeds against its departures / Support agents and other guides see only "..." on closed dates. Travellers see the seat as unavailable” | the outfitter account's view; Home: STORY-005 |
| Ruling, Sam Rivera, 2026-12-20, on Rule 2's edges | “Yes, the edges hold.” | decisions/DEC-020-prd-001-story-rulings.md, call 6 (AC2, AC6, E16) |
| Rule 6 | “While a feed stays connected and cannot be read, nothing it blocked reopens until a read works again. Removing it is covered by rule 7. When an outfitter's company feed cannot be read, the office and the guide it is tied to are told. The guide's message says the office has been told, and that meanwhile the guide can close a departure by hand (PRD-001 D10).” | Home: STORY-006 for the first sentence (AC7) |
| Rule 13 | “On an outfitter account, a guide named on a departure may close it by hand, from their own login; only the office reopens a departure closed by hand (PRD-001 D16; open: Q10).” | Home: STORY-014 (AC7) |
| Rule 11 | “When a guide leaves an outfitter account, their feed on that account is removed, any company feed tied to them is untied, and every busy time held for them is deleted, as rule 7 does. A departure that still names that guide closes to new bookings until the office names another guide in that guide's place, and only that lifts the close (PRD-001 D41); a checkout already started when it closes completes and its booking stands, with no new notice to the office (PRD-001 D22), and shows on the office's list as a clash, marked as made after the close (PRD-001 D35), and paying for a seat held before it closes is a new booking, which the closed departure refuses, while the held seat shows on the office's list as a clash and Waypoint does not tell the traveller it was held for: the office does (PRD-001 D21, D38); a seat held before it closes whose 48 hours have not run out when the departure opens again, after another guide is named, can be paid for, as a new booking on an open departure (PRD-001 D55). The office's list shows it as closed for that reason, orders its held seats and bookings by whichever deadline comes first, a hold's end or a balance date, with the deadline on each row, and asks the office to tell the travellers whose bookings were made after the close when it names a guide, and the reminder after two working days covers it too (PRD-001 D9, D12, D35, D38, D44). Either the guide, from their own login, or the office records that the guide has left. When the office records it, the guide is sent a message saying so and who recorded it; when the guide records it, the office is sent a message at once, with the departures it closed and the bookings on them (PRD-001 D13, D48; open: Q10).” | Home: STORY-013 for the second sentence (AC7) |

## Open questions

| OQ | Label | Question |
|---|---|---|
| held in STORY-012 OQ1 | none | PRD-001 Q10 |
| held in STORY-006 OQ1 | none | PRD-001 Q3 |

## Links

- PRD-001: `prds/PRD-001-guide-calendar-sync.md`
- Problem; Users
- Scope: Choose per departure for an outfitter; Show the read's state
- Rules 2, 3, 4, 5, 6, 10, 11 and 13
- Who may change it, rows 3, 4, 5 and 7
- Decisions D1, D2, D3, D4, D7, D11, D17, D25 and D53
- Order 2
- Open question Q3, held in STORY-006 OQ1
- Grill record: `prds/PRD-001-grill.md`
- blocked by STORY-009
- Rulings: `decisions/DEC-020-prd-001-story-rulings.md`, call 6

## Build brief (for engineers and coding agents)

The story above outranks this brief wherever the two differ.

**Terms**

- Outfitter: “A business with two or more guides, listing under one account. May have an office manager who handles bookings.” (context/glossary.md)
- Departure: “One run of a trip on a set date (or dates, for multi-day trips), with a start time and a meeting point.” (context/glossary.md)
- Chosen to close: the story's own term for Rule 3's "A busy time closes a departure only as the office has chosen for that departure."

**Must hold**

- AC1, E1: Scope, Choose per departure for an outfitter; Rule 3; D4; row 5; open: Q10
- AC2, E2 to E9: Rule 3; Rule 2; DEC-020 call 6; open: Q10; E7 to E9, open: STORY-006 OQ1
- AC3, E10: Rule 3; D3; D25; open: Q10
- AC4, E11: row 3; open: Q10, the story's own reading
- AC5, E12: row 3; open: Q10, the story's own reading
- AC6, E13, E16, E18: Rule 5, first, second, office's and fifth sentences; Rule 3; Scope, Choose per departure for an outfitter; rows 3 and 4; Rule 2, fourth sentence; DEC-020 call 6; D25; open: Q10; E16, open: STORY-006 OQ1
- AC7, E14, E17: Rule 5; Rule 6, first sentence; Rule 13; Rule 11, second sentence; open: Q10; E17, open: STORY-006 OQ1
- AC8, E15, E19: row 3; D2; Rule 3, second and fourth sentences; D53; open: Q10, through D4, which Q10's Blocks cell names

**Where it lives**

not read from the code: the builder names it. The workspace names no repository.

**Seams**

seam not read from the code: the builder names it.

**First tests**

| Level | Name | Protects | Must reject | Leaves open |
|---|---|---|---|---|
| Unit | STORY-010 AC2: a departure chosen to close closes on overlap | AC2, E2 | E2 left open | nothing: E3 to E9 hold the edges |
| Unit | STORY-010 AC2: the edge rows for a departure chosen to close | AC2, E3 to E9 | Any row in the wrong state | nothing: Rule 2 sets each |
| Unit | STORY-010 AC3: the office's choice holds, and AC3's keep open holds against a busy time | AC3, AC8, E10, E15, E19 | E10 closed, or the choice in E15 or E19 lost | nothing: one departure, one busy time |
| Unit | STORY-010 AC4: a guide cannot make the choice, but can see it | AC4, AC5, E11, E12 | The choice changed, other words, or the choice hidden from guide A | nothing: the check tries each guide |
| Unit | STORY-010 AC6: an office that sets a busy-closed departure to open keeps its choice and sees both sets of words | AC6, E13, E16 | Reopened while busy, the choice lost, a later busy time closing E13 once its first one clears, or either set of words missing | How often reads run (PRD-001 Q3) |
| Integration | STORY-010 AC7: a cleared busy or tentative time reopens a departure chosen to close | AC6, AC7, E14, E16, E17 | E14 or E17 left closed, or E16 opened | How often reads run (PRD-001 Q3) |
| End to end | STORY-010 AC6: the office sees a guide's busy time, chooses close, and cannot reopen while busy | AC1, AC2, AC6, E1, E2, E13, E18 | Reopened while busy, or other words | The edges and the guide's view, which unit tests hold |

**Test data**

Unit and integration tests make their data inside the test from the examples table. The workspace names no test account, so the builder names one for the end-to-end test; using no guide's real calendar is this story's own test-data choice.

**Approvals**

Sam Rivera, the story owner, signs the tests off before building starts. The workspace names no tester, so the owner signs alone.

**Done**

Every test named above passes in the build checks, the owner signs off, both builder rules in the build brief standard hold, and DEC-020 call 6 on the edges, quoted in Constraints, holds in AC2 and its tests. Then the hand-off note.

**Hands off**

- STORY-009: Scope, Choose per departure for an outfitter, third to fifth sentences; Rule 3, third sentence; Rule 10
- STORY-003: Rule 5, the guide's words; row 4, the guide's parts
- STORY-005: row 5, the nobody cell, the guide's view and support's and other guides' words; Scope, Show the read's state
- STORY-015: row 5, last sentence
- STORY-014: Rule 13
- STORY-011: row 7
- STORY-016: Rule 4, the outfitter part of its second and third sentences
- STORY-004: Rule 4, the rest, but for its held-seat clauses (STORY-015) and its last sentence's edit and switch (STORY-021)
- STORY-015: Rule 4, second sentence, its held-seat clauses
- STORY-007: Rule 6, second sentence
- STORY-017: Rule 6, third and fourth sentences
- STORY-013: Rule 11, first sentence and the third's reminder
- STORY-023: Rule 11, third sentence, all but its reminder
- STORY-018: Rule 11, fourth and fifth sentences
- STORY-002: Rule 2, last sentence
- STORY-021: Rule 2, third sentence
- STORY-021: Rule 3, fourth sentence, its switch, which AC8 carries by id
- STORY-021: Rule 4, last sentence, its edit and switch

## Change log

- 2027-03-08: superseded by PRD-002 (DEC-058), on Sam Rivera's yes in RUN-2027-03-08-1. Status, links, the note under the title and this line are the only changes.

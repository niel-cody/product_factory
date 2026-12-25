---
id: STORY-007
type: story
title: Remove a calendar to put its dates back on sale
status: superseded
station: stories
owner: Sam Rivera
links: [PRD-001, STORY-001, PRD-002, DEC-058]
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, context/glossary.md]
updated: 2027-03-08
graded: none
light: amber
---

# Remove a calendar to put its dates back on sale

> Superseded on 2027-03-08 by [PRD-002](../prds/PRD-002-calendar-sync-for-solo-guides.md), release 1 for solo guides only (DEC-058). Kept as written, as notes for the second release.

## Story

As PER-001, I want to remove a connected calendar in one step, so that its busy times stop closing my departures and Waypoint keeps none of them.

Size: S. Watch: yes, removing a test feed opens the departures it alone closed. Stop: yes, a guide can undo connecting. Five days: yes, about one, on STORY-001's read. One session: yes, it loads what Links lists.

## Problem

The PRD's Problem: “Five of six guides interviewed keep their real availability outside Waypoint and copy it in by hand.” (PRD-001: Problem) [E: prds/PRD-001-guide-calendar-sync.md] Without removal, a guide is stuck with blocks from a calendar they no longer keep, and Waypoint holds data for nothing. [I]

## Acceptance criteria

- [ ] @STORY-007 @AC1 Given a connected feed, When the guide removes it, Then it is removed in one step. (PRD-001: Scope, Remove a feed) open: Q2
- [ ] @STORY-007 @AC2 Given a feed the guide removes, When it is removed, Then every busy time held from it is deleted. (PRD-001: Rule 7) open: Q2
- [ ] @STORY-007 @AC3 Given a removed feed, broken or not, When the guide calendar next refreshes, Then its blocks lift. (PRD-001: Scope, Remove a feed; Rule 7; Rule 6, its second sentence governing removal; Scope, When a feed breaks) open: Q2
- [ ] @STORY-007 @AC4 Given a solo guide's own departure, or an outfitter departure (Rule 13), also closed by hand, When the feed is removed, Then it stays closed. (PRD-001: Rule 7; D29; Rule 13; glossary, Block) open: Q2; outfitter, open: STORY-012 OQ1
- [ ] @STORY-007 @AC5 Given a closed departure with another feed's busy time over it (a solo guide's own, or an outfitter departure that time closes: Rule 3, with D25 for a keep open), When one feed is removed, Then it stays closed. (PRD-001: Rule 7; Rule 2; Rule 3; D25) open: Q2; outfitter, open: STORY-012 OQ1
- [ ] @STORY-007 @AC6 Given bookings on a departure, When a feed is removed, Then they stand. (PRD-001: grill record, "knock-on effects, rule 7 (bookings stand, rule 4)"; Rule 4) open: Q2
- [ ] @STORY-007 @AC7 Given the outfitter's company feed, When the office removes it, Then every busy time held from it is deleted and its blocks lift at the next refresh (the timing for the office: the story's own reading of Scope, Remove a feed). (PRD-001: Rule 7; Scope, Remove a feed; Who may change it, row 6) open: Q2
- [ ] @STORY-007 @AC8 Given a feed the guide or the office removes, or a guide's leaving removes, When it is removed, Then its saved link is deleted with it. (PRD-001: Rule 16, its first sentence's last clause; Rule 7; Rule 11, first sentence; D19) open: Q2; a leaving, open: STORY-012 OQ1

## Examples

| ID | AC | Given | When | Then | Source |
|---|---|---|---|---|---|
| E1 | AC1, AC2 | Departure Saturday 13 March 2027, 09:00 start, 4-hour trip, so to 13:00; phone calendar busy 10:00 to 11:00 closing it | The guide removes the feed | Removed in one step; 10:00 to 11:00 deleted; no busy time held from the feed remains. open: Q2 | PRD-001: Rule 7, Scope, Remove a feed; illustrative: the date, the 09:00 start and the 4-hour length; calculated: 09:00 + 4 hours = 13:00; illustrative: the busy times |
| E2 | AC4 | E1's departure, also closed by hand | The guide removes the feed | The departure stays closed. open: Q2 | PRD-001: Rule 7, D29; glossary, Block |
| E3 | AC5 | E1's feed and a roster busy 09:00 to 12:00 the same day | The guide removes the phone calendar | The departure stays closed. open: Q2 | PRD-001: Rule 7, Rule 2; illustrative: the times |
| E4 | AC3 | E1's feed, removed, and a roster busy 13:00 to 14:00 the same day | The guide calendar next refreshes | The departure opens: the roster time only meets it. open: Q2 | PRD-001: Rule 7, Rule 2, D7; illustrative: the times |
| E5 | AC3 | A feed removed after its reads failed since Friday, holding E1's busy time | The guide calendar next refreshes | The departure opens. open: Q2 | PRD-001: Rule 6, Scope, When a feed breaks, Rule 7; illustrative: the day |
| E6 | AC6 | E1's departure with two bookings | The guide removes the feed | Both bookings stand. open: Q2 | PRD-001: grill record, Rule 4; illustrative: the bookings |
| E7 | AC7 | An outfitter's company feed tied to guide A, busy 10:00 to 11:00 closing A's Saturday departure | The office removes it | No busy time held from it remains; its block lifts at the next refresh (whether the departure opens: Rule 3, STORY-010). open: Q2 | PRD-001: Rule 7, Scope, Remove a feed, row 6; illustrative: the times |
| E8 | AC3 | E1's feed, removed | The guide calendar next refreshes | The departure opens. open: Q2 | PRD-001: Rule 7, Scope, Remove a feed |
| E9 | AC8 | E1's feed, saved with the link https://calendar.example.com/feeds/abc123/private.ics | The guide removes the feed | The link is deleted with it; no part of it remains in anything Waypoint stores. open: Q2 | PRD-001: Rule 16, Rule 7, D19; illustrative: the link |
| E10 | AC8 | E7's company feed, saved with the link https://bookings.example.com/export/xyz789/guide-a.ics | The office removes it | The link is deleted with it; no part of it remains in anything Waypoint stores. open: Q2 | PRD-001: Rule 16, Rule 7, D19; illustrative: the link |
| E11 | AC8 | Guide A's own feed on an outfitter account, saved with the link https://calendar.example.com/feeds/def456/private.ics | Guide A leaves the outfitter account | The link is deleted with the feed; no part of it remains in anything Waypoint stores. open: Q2, STORY-012 OQ1 | PRD-001: Rule 11, first sentence, Rule 16, Rule 7; illustrative: the link |
| E12 | AC4 | An outfitter departure naming guide A, closed by hand and by 10:00 to 11:00 on guide A's own feed | Guide A removes the feed | Stays closed. open: Q2, STORY-012 OQ1 | PRD-001: Rule 7, Rule 13; illustrative: the times |
| E13 | AC5 | An outfitter departure not chosen for, naming guide A, closed by 10:00 to 11:00 on guide A's own feed and 10:30 to 11:30 on the company feed tied to guide A | Guide A removes their own feed | Stays closed by 10:30 to 11:30. open: Q2, STORY-012 OQ1 | PRD-001: Rule 7, Rule 3, first and third sentences; illustrative: the times |

Edges: no other feed is E1 and E8, another overlapping E3 and E13, a hand close E2 and E12, another only meeting E4, a broken feed E5; links E9, E10 and a leaving E11.

A guide stops using their phone calendar and removes it. Their departure opens at the next refresh (E8), unless their roster still overlaps it (E3).

## Out of scope

| Thing | Hands off | Where it went |
|---|---|---|
| Refusing others | Who may change it, row 1, Shown to anyone else | STORY-001; kept: (the Setting or action and Can change it cells: AC1) |
| Support's view | Who may change it, row 1, Can view, not change | STORY-005; kept: none |
| Connecting | Scope, Connect a feed | STORY-001; kept: none |
| Leavings | Rule 11, the first two sentences, the third's first clause and its reminder | STORY-013; kept: (the first sentence's removal: AC8, E11) |
| Leavers' list | Rule 11, the rest of the third sentence | STORY-023; kept: none |
| Recording a leaving | Rule 11, fourth and fifth sentences | STORY-018; kept: none |
| An outfitter guide's own feed | Who may change it, row 2 | STORY-012; kept: none |
| The company feed | Who may change it, row 6, Can view, not change, and Shown to anyone else | STORY-011; kept: (the Setting or action and Can change it cells: AC7) |
| Clashes | Rule 4 | STORY-004; kept: the first sentence (AC6, E6) |
| The pilot counts | Rule 14, fourth sentence | STORY-020; kept: none |
| The link kept as a secret | Rule 16, but its first sentence's last clause | STORY-001; kept: the last clause (AC8) |

## Constraints

| Id | Quoted whole | Story's own |
|---|---|---|
| Rule 7 | “Removing a feed deletes every busy time held from it and lifts its blocks.” | none |
| Scope, Remove a feed | “The guide removes a feed in one step. Its blocks lift at the next refresh of the guide calendar and every busy time held from it is deleted.” | none |
| Rule 6 | “While a feed stays connected and cannot be read, nothing it blocked reopens until a read works again. Removing it is covered by rule 7. When an outfitter's company feed cannot be read, the office and the guide it is tied to are told. The guide's message says the office has been told, and that meanwhile the guide can close a departure by hand (PRD-001 D10).” | (second sentence, which governs removal: AC3); Home: STORY-006 for the first; STORY-017 for the third and fourth |
| Rule 2 | “A busy time on a solo guide's feed closes a departure if and only if their times overlap. A departure runs from its start time for the trip's length, and a multi-day departure runs to the end of its last date (PRD-001 D1). A departure that ends before the busy time starts, or starts after it ends, is not closed by it; when a departure's date, start time, length or meeting point is edited, overlap is judged again at once against the busy times already held, to close it and to lift the close of a busy time it no longer overlaps, on an outfitter departure as the office has chosen (rule 3) (PRD-001 D20); when an edit moves a departure clear of a busy time held from a feed that cannot be read, the departure stays closed until a read works (PRD-001 D50). A time marked busy or tentative closes a departure, all-day times included; a busy time that ends the minute a departure starts, or starts the minute it ends, does not overlap it (PRD-001 D7). Overlap is judged on real moments, and an all-day busy time covers that date in the departure's local time (PRD-001 D11). A busy time with no time zone of its own is read in the departure's local time, as an all-day time is, and a departure's local time is the time zone of its meeting point (PRD-001 D17). Travel to the meeting point is not part of the departure; the guide blocks it in their own calendar.” | Home: STORY-002 |
| Rule 4 | “A read never cancels, moves or refunds a booking. When a busy time overlaps a departure with bookings or held seats, the departure closes to new bookings where rules 2 and 3 close it, and the clash is shown to the guide and, on an outfitter account, the office; paying for a seat held before the close is a new booking, which the closed departure refuses, and Waypoint does not tell the traveller the seat was held for: the guide does (PRD-001 D21); a seat held before the close whose 48 hours have not run out when the departure opens again can be paid for, as a new booking on an open departure (PRD-001 D55). A checkout already started when a read, an edit to the departure (rule 2) or the office's switch to close (rule 3) closes the departure completes, and its booking is a clash like any other (PRD-001 D6, D34, D54).” | the first sentence, through the grill line (AC6, E6); Home: STORY-004 |
| Who may change it, row 1 | “Connect or remove a feed on a guide's own account / the guide, for their own account / support agents: that a feed is connected and when it was last read / Anyone else trying sees "..." and the feed stays as it was” | (Setting or action and Can change it cells: AC1) (words cut: Shown to anyone else is STORY-001's, Words in its AC5); Home: STORY-001 |
| Who may change it, row 6 | “Connect or remove the outfitter's company feed / the outfitter account, by whoever holds its login (PRD-001 D2) / the guides on the account: that the company feed is connected and when it was last read / A guide on the account who tries sees "..." and the feed stays as it was” | (Setting or action and Can change it cells: AC7) (words cut: Shown to anyone else is STORY-011's, Words in its AC4); Home: STORY-011 |
| Rule 3 | “On an outfitter account, a busy time on a guide's own feed, or on a company feed tied to that guide, applies to every departure that guide leads or is named on (PRD-001 D4). A busy time closes a departure only as the office has chosen for that departure. A departure the office has not chosen for closes when a busy time lands, as a solo guide's does (PRD-001 D3). The office's choice decides whether a busy time closes a departure; it never reopens one that a busy time has closed while the feed still reads busy (rule 5), a feed that cannot be read included (rule 6), and a choice set then is kept, the office is told so, and it applies from the next busy time: to every busy time but those that held the departure closed when it was set, whether a read brings it or an edit moves the departure over it, so only those hold it under rule 5 (PRD-001 D25); when the office switches a departure from keep open to close while a held busy time overlaps it, it closes at once, as an edit does (rule 2) (PRD-001 D53).” | (the first to fourth sentences, as a removal leaves another busy time: AC5, E13); Home: STORY-010; the third sentence: STORY-009 |
| Scope, When a feed breaks | “If a feed cannot be read, the busy times from its last good read stay blocked, the guide is told that the feed failed and when it was last read, and nothing reopens until a read works again. How long before the guide is told is set by the engineering estimate (Q3). For a company feed, the office and the guide it is tied to are told, and the guide's message says the office has been told and that meanwhile they can close a departure by hand (PRD-001 D10).” | Home: STORY-006 for the first two sentences (third: STORY-017); Rule 6's second sentence puts removal under rule 7 (AC3) |
| Rule 16 | “Waypoint keeps each feed's link encrypted, shows only the site it points to once it is saved, to the guide, the office and support alike, never writes it to a log or an error record, and deletes it when the feed is removed (rule 7). A tester who connects a feed finds the full link in nothing Waypoint shows, exports or logs (PRD-001 D19).” | the last clause (AC8); Home: STORY-001 |

## Open questions

| OQ | Label | Question |
|---|---|---|
| held in STORY-001 OQ1 | none | PRD-001 Q2; the Risks register row's Blocks cell: "rules 1, 4, 7, 11, 14 and 17" |
| held in STORY-012 OQ1 | none | PRD-001 Q10 |

## Links

- PRD-001: `prds/PRD-001-guide-calendar-sync.md`
- Problem; Risks
- Scope: Remove a feed; Connect a feed; When a feed breaks
- Rules 2, 3, 4, 6, 7, 11, 13, 14 and 16
- Who may change it, rows 1, 2 and 6
- Decisions D7, D19, D25 and D29
- Open question Q10, held in STORY-012 OQ1
- Grill record: `prds/PRD-001-grill.md`
- blocked by STORY-001

## Build brief (for engineers and coding agents)

The story above outranks this brief wherever the two differ.

**Terms**

- Block: “A date or time closed in the guide calendar: marked by hand, by the guide or, on an outfitter account, by the office; or closed by a busy time from a connected feed. Each lifts only by its own route.” (context/glossary.md)
- Guide calendar: “The calendar inside Waypoint where a guide opens departures and blocks dates. Today it is set by hand.” (context/glossary.md)
- Booking: “One traveller's purchase of one or more seats on a departure, in a single checkout.” (context/glossary.md)

**Must hold**

- AC1, E1: Scope, Remove a feed; open: Q2
- AC2, E1: Rule 7; open: Q2
- AC3, E4, E5, E8: Scope, Remove a feed; Rule 7; Rule 6; Scope, When a feed breaks; Rule 2 and D7 (E4); open: Q2
- AC4, E2, E12: Rule 7; D29; Rule 13; glossary, Block; open: Q2; E12, open: STORY-012 OQ1
- AC5, E3, E13: Rule 7; Rule 2; Rule 3; D25; open: Q2; E13, open: STORY-012 OQ1
- AC6, E6: grill record; Rule 4; open: Q2
- AC7, E7: Rule 7; Scope, Remove a feed; row 6; open: Q2
- AC8, E9, E10, E11: Rule 16; Rule 7; Rule 11, first sentence; D19; open: Q2; E11, open: STORY-012 OQ1

**Where it lives**

not read from the code: the builder names it. The workspace names no repository.

**Seams**

seam not read from the code: the builder names it.

**First tests**

| Level | Name | Protects | Must reject | Leaves open |
|---|---|---|---|---|
| Unit | STORY-007 AC2: removing a feed deletes every busy time held from it | AC2, E1 | Any busy time from the feed still stored once the removal is done | The refresh (the integration test) |
| Unit | STORY-007 AC4: a hand-closed departure stays closed, an outfitter one too | AC4, E2, E12 | The removal opens either | Q10 for E12 |
| Unit | STORY-007 AC5: another feed still decides the departure, an outfitter one too | AC5, E3, E13 | E3 or E13 opened | Other edges, tested in STORY-002 AC1 to AC6 |
| Unit | STORY-007 AC6: bookings stand | AC6, E6 | Any booking changed | nothing: two bookings read before and after |
| Unit | STORY-007 AC7: the office removes the company feed and its busy times go | AC7, E7 | A busy time from it still stored, or a block left after the refresh | Who else may remove it (STORY-011) |
| Unit | STORY-007 AC8: removing a feed deletes its saved link | AC8, E9, E10, E11 | Any part of E9's, E10's or E11's link still stored once the removal is done | Who sees the site while the feed is connected (STORY-001 AC8, STORY-011 AC8) |
| Integration | STORY-007 AC3: blocks lift at the next refresh, broken feeds included | AC3, E4, E5, E8 | The departure still closed after the refresh | Q2 (STORY-001 OQ1) |
| End to end | STORY-007 AC1: a guide removes a test calendar in one step and the departure opens | AC1, AC3, E1, E8 | More than one step, or still closed | The other feeds and hand closes, which unit tests hold |

**Test data**

Unit and integration tests make their data inside the test from the examples table. The workspace names no test account, so the builder names one for the end-to-end test; using no guide's real calendar is this story's own test-data choice.

**Approvals**

Sam Rivera, the story owner, signs the tests off before building starts. The workspace names no tester, so the owner signs alone.

**Done**

Every test named above passes in the build checks, the owner signs off, both builder rules in the build brief standard hold, and Q2 is answered as STORY-001 OQ1 and the Risks register row set out. Then the hand-off note.

**Hands off**

- STORY-001: row 1, Shown to anyone else; Scope, Connect a feed; Rule 16, but its first sentence's last clause
- STORY-013: Rule 11, the first two sentences, the third's first clause and its reminder
- STORY-023: Rule 11, the rest of the third sentence
- STORY-018: Rule 11, fourth and fifth sentences
- STORY-012: row 2
- STORY-011: row 6, Can view, not change, and Shown to anyone else
- STORY-004: Rule 4
- STORY-005: row 1, Can view, not change
- STORY-020: Rule 14, fourth sentence

## Change log

- 2027-03-08: superseded by PRD-002 (DEC-058), on Sam Rivera's yes in RUN-2027-03-08-1. Status, links, the note under the title and this line are the only changes.
- 2026-12-22 · the glossary's Block entry, in the brief's Terms, re-quoted word for word from `context/glossary.md` as it stands. No criterion, example or test changes.
- 2026-12-22 · Source check round 2 fixes (RUN-2026-12-22-22): AC4, AC5 and AC8 keep their rule's conditions, with new E11; Rule 6 and Rule 11 hand-offs name their homes.
- 2026-12-22 · Round 3 (RUN-2026-12-22-22): Rule 3 re-quoted after grill session 9.
- 2026-12-22 · Source check round 4 fixes (RUN-2026-12-22-22): AC4 and AC5 add outfitter cases (E12, E13); AC8 and E11 name a guide's leaving; Rule 3 and Rule 6 homes fixed.

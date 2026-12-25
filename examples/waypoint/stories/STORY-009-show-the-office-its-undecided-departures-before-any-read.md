---
id: STORY-009
type: story
title: Show the office its undecided departures before any read
status: superseded
station: stories
owner: Sam Rivera
links: [PRD-001, STORY-001, PRD-002, DEC-058]
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, context/glossary.md, decisions/DEC-020-prd-001-story-rulings.md]
updated: 2027-03-08
graded: none
light: amber
---

# Show the office its undecided departures before any read

> Superseded on 2027-03-08 by [PRD-002](../prds/PRD-002-calendar-sync-for-solo-guides.md), release 1 for solo guides only (DEC-058). Kept as written, as notes for the second release.

## Story

As PER-002, the outfitter's booking manager, I want to see every departure I have not chosen for before any calendar is read, so that I can keep shared departures open.

Size: M. Watch: yes, the list shows when the first test feed connects. Stop: yes, no feed reads before the office has looked. Five days: yes, about four, on STORY-001's read. One session: yes, it loads what Links lists.

## Problem

The office manager interviewed "keeps the company's own booking system as the master and types it into Waypoint by hand", "about six hours a week" (PRD-001: Users; Problem). [E: prds/PRD-001-guide-calendar-sync.md] A read before the office looks would close shared departures unseen. [I]

## Acceptance criteria

- [ ] @STORY-009 @AC1 Given an outfitter account with no feed ever connected, When its first feed is connected, "the guide's or the company's", Then the office is shown "every departure it has not chosen for" and can mark the shared ones "keep open" before the first read. (PRD-001: Scope, Choose per departure for an outfitter; Who may change it, row 3; D3, D5) open: Q10
- [ ] @STORY-009 @AC2 Given the list unseen, When a read would run, Then "No feed on the account is read until the office has seen that list", and "checking a link as it is connected, which keeps nothing and closes nothing, is not a read", so a link that cannot be read is refused at once (Scope, Connect a feed: STORY-001). (PRD-001: Rule 10; Scope, Choose per departure for an outfitter, fifth sentence; Scope, Connect a feed; D5) open: Q10
- [ ] @STORY-009 @AC3 Given a guide whose feed is waiting, When they open it, Then they see "Your office needs to check its departures before Waypoint reads your calendar. We have asked them." (PRD-001: Rule 10) open: Q10
- [ ] @STORY-009 @AC4 Given the list unseen, When two working days have passed since the first feed, as this story reads it, Then the office is reminded (what it must get across, the story's own reading: its list is unseen and its guides' feeds wait unread; the words: OQ3). (PRD-001: Rule 10; D5) open: OQ1, OQ3, Q10
- [ ] @STORY-009 @AC5 Given the list seen, When a busy time Rule 3's first sentence applies (Home: STORY-010) is read, Then an undecided departure "closes when a busy time lands and stays closed while the feed reads busy, as a solo guide's does", "if and only if their times overlap" (Rule 2). (PRD-001: Scope, Choose per departure for an outfitter, third sentence; Rule 3, third sentence, and its first by id, Home: STORY-010; Rule 2; Rule 5; D1, D3; DEC-020 call 12) open: Q10
- [ ] @STORY-009 @AC6 Given a first feed connected "on a pilot outfitter account", When the office later sees the list, Then both times are recorded for the pilot's working-days count. (PRD-001: D5; Goals and success metrics, the working-days row and its note; D36) open: Q10, STORY-022 OQ1
- [ ] @STORY-009 @AC7 Given an undecided departure a busy time closed, not closed by hand, and no other busy time over it, When "the busy time ends or is removed in the external calendar", or a read shows a tentative time free (Rule 5), Then "the departure opens again at the next read" that works (Rule 6, first sentence). (PRD-001: Rule 3, third sentence; Scope, Block for a solo guide, fourth sentence, Home: STORY-003; Rule 5; Rule 6, first sentence; Rule 13; Who may change it, row 10; DEC-020 call 12) open: Q10

## Examples

| ID | AC | Given | When | Then | Source |
|---|---|---|---|---|---|
| E1 | AC1 | Pilot outfitter with 12 departures, none chosen for; a guide connects their phone calendar Thursday 11 March 2027, 10:00 | The feed connects | The office is shown all 12. open: Q10 | PRD-001: Scope, Choose per departure for an outfitter, D5; illustrative: the pilot account, the count, the date, the time and the calendar |
| E2 | AC2 | E1's account, list unseen | Thursday's reads | No feed read. open: Q10 | PRD-001: Rule 10; copied: Thursday, from E1 |
| E3 | AC4 | E1's list, unseen | Monday 15 March, 10:00 | The office is reminded. open: OQ1, Q10 | PRD-001: Rule 10, D5; calculated on the story's own reading (OQ1): Thursday + 2 working days (Friday, Monday) = Monday 10:00; copied: 10:00, from E1 |
| E4 | AC4 | E1's list, unseen | Monday 15 March, 09:59 | No reminder yet. open: OQ1, Q10 | PRD-001: Rule 10, D5; calculated on the story's own reading (OQ1): one minute before E3 |
| E5 | AC6 | E1's list | The office opens it Monday 15 March, 11:00 | 10:00 Thursday and 11:00 Monday recorded. open: Q10, STORY-022 OQ1 | PRD-001: D5, Rule 10; copied: 10:00 Thursday, from E1, and Monday 15 March, from E3; illustrative: the time |
| E6 | AC5 | Departure Sunday 21 March 2027, 09:00 start, 4-hour trip, so to 13:00, led by E1's guide, left undecided; their busy Sunday 21 March, 10:00 to 11:00 | The next read after E5 | Closed. open: Q10 | PRD-001: Rule 3, Rule 2, D1, D3; illustrative: the date, the 09:00 start and the 4-hour length; calculated: 09:00 + 4 hours = 13:00; illustrative: the busy date and times |
| E7 | AC5 | E6's departure; their busy Sunday 21 March, 13:00 to 14:00 | The next read after E5 | Not closed: the times only meet. open: Q10 | PRD-001: Rule 3, Rule 2, D7; illustrative: the times |
| E8 | AC7 | E6's departure, closed by 10:00 to 11:00 | The guide deletes it; the next read works | Open again. open: Q10 | PRD-001: Rule 3, Scope, Block for a solo guide; copied: 10:00 to 11:00, from E6 |
| E9 | AC2 | E1's account, list unseen; a company feed the office tied to E1's guide | Thursday's reads | Not read. open: Q10 | PRD-001: Rule 10; copied: Thursday, from E1 |
| E10 | AC3 | E2's guide, their feed waiting | They open it | AC3's words. open: Q10 | PRD-001: Rule 10; copied: the guide, from E1 |
| E11 | AC2 | E1's account, list unseen | A guide pastes a link that cannot be read | Refused at once, with the reason; nothing saved; no read. open: Q10 | PRD-001: Rule 10; Scope, Connect a feed; D5 |

Edges: two working days at E3, one minute short at E4, times that only meet at E7; the rest: STORY-002.

Thursday's calendar waits unread and the guide sees why; Monday brings the reminder (E2, E3); Sunday's busy time closes an undecided departure (E6).

## Out of scope

| Thing | Hands off | Where it went |
|---|---|---|
| The choice | Scope, Choose per departure for an outfitter, first two sentences | STORY-010; kept: (its third to fifth sentences: AC1, AC2, AC4, AC5) |
| Left open | Scope, Choose per departure for an outfitter, sixth sentence | not planned: "kept by hand, as today"; kept: none |
| Rule 3's rest | Rule 3, first, second and fourth sentences | STORY-010; kept: by id (AC5); its third sentence, held here: AC5, AC7 |
| Guide's clash | Rule 4, the solo guide's part | STORY-004; kept: none |
| Guide shown | Scope, Tell the guide of a clash, the solo guide's part | STORY-004; kept: none |
| Office's clash | Rule 4, the office's and the outfitter guide's parts | STORY-016; kept: none |
| Office shown | Scope, Tell the guide of a clash, the office's and the outfitter guide's parts | STORY-016; kept: none |
| Who chooses | Who may change it, row 3 | STORY-010; kept: by id (AC1) |
| Leavings | Rule 11, the first two sentences, the third's first clause and its reminder | STORY-013; kept: none |
| List | Rule 11, the rest of the third sentence | STORY-023; kept: none |
| Recording | Rule 11, fourth and fifth sentences | STORY-018; kept: none |
| Company feed | Who may change it, row 6 | STORY-011; kept: none |
| Guide feeds | Who may change it, row 2 | STORY-012; kept: none |
| Guide reopens | Who may change it, row 4, the guide's parts | STORY-003; kept: none |
| Office reopens | Who may change it, row 4, the office's parts | STORY-010; kept: none |
| Hand closes | Who may change it, row 10 | STORY-014; kept: by id (AC7) |
| Repeats | Rule 17, its reminder clause | STORY-023; kept: none |

## Constraints

| Id | Quoted whole | Story's own |
|---|---|---|
| Rule 10 | “On an outfitter account, no feed is read until the office has seen the list of departures it has not chosen for; checking a link as it is connected, which keeps nothing and closes nothing, is not a read (Scope, Connect a feed; PRD-001 D5). A guide whose feed is waiting sees: "..." The office is reminded after two working days (PRD-001 D5).” | Words: AC3 |
| Scope, Choose per departure for an outfitter | “On an outfitter account, a busy time on a guide's own feed, or on a company feed the office has tied to that guide, is shown against each departure that guide leads or is named on (PRD-001 D4), and the office chooses, departure by departure, whether it closes the departure (DEC-002-C1). Once a busy time has closed a departure, the office's choice cannot open it while the feed still reads busy (rule 5); the office sees why and is asked to have the guide clear the busy time. A departure the office has not chosen for closes when a busy time lands and stays closed while the feed reads busy, as a solo guide's does. The first time any feed on the account is connected, the guide's or the company's, Waypoint shows the office every departure it has not chosen for, so it can mark the shared ones "..." before the first read. No feed on the account is read until the office has seen that list, and the office is reminded after two working days (PRD-001 D3, D5). Shared departures the office leaves open are kept by hand, as today.” | third to fifth sentences; Words: AC1 |
| Rule 3 | “On an outfitter account, a busy time on a guide's own feed, or on a company feed tied to that guide, applies to every departure that guide leads or is named on (PRD-001 D4). A busy time closes a departure only as the office has chosen for that departure. A departure the office has not chosen for closes when a busy time lands, as a solo guide's does (PRD-001 D3). The office's choice decides whether a busy time closes a departure; it never reopens one that a busy time has closed while the feed still reads busy (rule 5), a feed that cannot be read included (rule 6), and a choice set then is kept, the office is told so, and it applies from the next busy time: to every busy time but those that held the departure closed when it was set, whether a read brings it or an edit moves the departure over it, so only those hold it under rule 5 (PRD-001 D25); when the office switches a departure from keep open to close while a held busy time overlaps it, it closes at once, as an edit does (rule 2) (PRD-001 D53).” | third sentence (AC5, AC7; DEC-020 call 12); the rest: STORY-010 |
| Rule 2 | “A busy time on a solo guide's feed closes a departure if and only if their times overlap. A departure runs from its start time for the trip's length, and a multi-day departure runs to the end of its last date (PRD-001 D1). A departure that ends before the busy time starts, or starts after it ends, is not closed by it; when a departure's date, start time, length or meeting point is edited, overlap is judged again at once against the busy times already held, to close it and to lift the close of a busy time it no longer overlaps, on an outfitter departure as the office has chosen (rule 3) (PRD-001 D20); when an edit moves a departure clear of a busy time held from a feed that cannot be read, the departure stays closed until a read works (PRD-001 D50). A time marked busy or tentative closes a departure, all-day times included; a busy time that ends the minute a departure starts, or starts the minute it ends, does not overlap it (PRD-001 D7). Overlap is judged on real moments, and an all-day busy time covers that date in the departure's local time (PRD-001 D11). A busy time with no time zone of its own is read in the departure's local time, as an all-day time is, and a departure's local time is the time zone of its meeting point (PRD-001 D17). Travel to the meeting point is not part of the departure; the guide blocks it in their own calendar.” | Home: STORY-002 (AC5); the edit: STORY-021 |
| Scope, Block for a solo guide | “On a guide's own departures, a busy time closes every departure whose time it overlaps, and only those. A departure runs from its start time for the trip's length, and a multi-day departure to the end of its last date; travel to the meeting point is the guide's to block in their own calendar (PRD-001 D1). Seats already sold stay sold. When the busy time ends or is removed in the external calendar, the departure opens again at the next read, unless the guide closed it by hand.” | (fourth sentence: AC7), Home: STORY-003 (the first sentence and the second's first clause: STORY-001; the second's multi-day and travel clauses: STORY-002; the third: STORY-004) |
| Rule 5 | “While a departure that a busy time closed is still busy in a connected feed, nobody can reopen it in Waypoint, the office included. A time marked tentative counts as busy for this rule until it leaves the feed or a read shows it free. The guide sees: "..." The office sees: "..." The departure stays closed. On an outfitter departure also closed by hand (rule 13), the guide whose calendar holds the time also sees "..." and the office also sees "..." (PRD-001 D60)” | (first two sentences: AC5, AC7); Home: STORY-003 (the sixth sentence: STORY-014) |
| Rule 6 | “While a feed stays connected and cannot be read, nothing it blocked reopens until a read works again. Removing it is covered by rule 7. When an outfitter's company feed cannot be read, the office and the guide it is tied to are told. The guide's message says the office has been told, and that meanwhile the guide can close a departure by hand (PRD-001 D10).” | (first sentence: AC7), Home: STORY-006 (the second: STORY-007; the third and fourth: STORY-017) |
| Rule 13 | “On an outfitter account, a guide named on a departure may close it by hand, from their own login; only the office reopens a departure closed by hand (PRD-001 D16; open: Q10).” | Home: STORY-014 (AC7) |
| Scope, Connect a feed | “A guide pastes the link to a calendar feed they already keep, from their guide calendar on their own account. On an outfitter account, the office connects the outfitter's own booking-system feed, one per guide, and ties each to that guide (PRD-001 D4); each guide connects only their own personal calendar, from their own login (PRD-001 D2; open: Q10). Connecting is optional, sits outside the listing form and is never needed to list or sell (DEC-002-C5). A guide may connect more than one feed. A link that cannot be read is refused at once, with the reason, and nothing is saved; checking a link this way fetches it once, keeps nothing from it and closes nothing, so on an outfitter account it is not a read under rule 10 (PRD-001 D5). A saved link is kept as a secret (rule 16): nobody sees it in full again, and it is changed by removing the feed and connecting it again (PRD-001 D19).” | (its fifth sentence's outfitter clause: AC2, E11); Home: STORY-001 |
| Goals and success metrics, the working-days row | “Working days from the first feed connected on a pilot outfitter account to the office seeing its undecided departures / diagnostic / none: calendar sync is not built [E: context/glossary.md], so no office has been asked [I] / no target: read for how long guides wait unread / feed and office records by outfitter / Sam Rivera, at week six of the pilot”, and the note under the table: “The working-days row reads outfitter accounts only, and none joins the pilot until rule 15's check can run or Sam Rivera decides D18 again in writing (PRD-001 D36), so it may have nothing to read at week six.” | AC6 |
| Ruling, Sam Rivera, 2026-12-20, on where Rule 3's third sentence lives | “Yes, it lives in STORY-009.” | decisions/DEC-020-prd-001-story-rulings.md, call 12 (AC5, AC7) |

## Open questions

| OQ | Label | Question |
|---|---|---|
| OQ1 | team call (owner: Sam Rivera with the engineering lead, by 2027-01-08) | Rule 10, Scope and D5 say only "the office is reminded after two working days". (Counting from the first feed: the story's reading, as the grill record assumes: "Offices look at their undecided departures within two working days of the first feed [A].") Whose working week, from the minute or the day, and does the reminder stop once the list is seen, with no leaver? |
| held in STORY-012 OQ1 | none | PRD-001 Q10 |
| OQ3 | owner call by 2027-02-26 (date: the story's own, before any build) | No words are given for the office's reminder (Rule 10, third sentence). |
| held in STORY-022 OQ1 | none | PRD-001 Q11 |

## Links

- PRD-001: `prds/PRD-001-guide-calendar-sync.md`
- Problem; Users; Goals and success metrics, the working-days row
- Scope: Connect a feed; Choose per departure for an outfitter; Block for a solo guide; Tell the guide of a clash
- Rules 2, 3, 4, 5, 6, 10, 11, 13 and 17
- Who may change it, rows 2, 3, 4, 6 and 10
- Decisions D1, D3, D5, D7 and D36
- Open question Q11, held in STORY-022 OQ1
- Grill record: `prds/PRD-001-grill.md`
- blocked by STORY-001
- Rulings: `decisions/DEC-020-prd-001-story-rulings.md`, call 12

## Build brief (for engineers and coding agents)

The story above outranks this brief wherever the two differ.

**Terms**

- Outfitter: “A business with two or more guides, listing under one account. May have an office manager who handles bookings.” (context/glossary.md)
- Departure: “One run of a trip on a set date (or dates, for multi-day trips), with a start time and a meeting point.” (context/glossary.md)
- Undecided departure: one the office has not chosen for (Rule 10)
- Keep open: the mark in AC1; what it does is STORY-010's

**Must hold**

- AC1, E1: Scope, Choose per departure for an outfitter; row 3; D3, D5; open: Q10
- AC2, E2, E9, E11: Rule 10; Scope, Choose per departure for an outfitter, fifth sentence; Scope, Connect a feed; D5; open: Q10
- AC3, E10: Rule 10; open: Q10
- AC4, E3, E4: Rule 10; D5; open: OQ1, OQ3, Q10
- AC5, E6, E7: Scope, Choose per departure for an outfitter, third sentence; Rule 3, third sentence; Rule 2; Rule 5; D1, D3; DEC-020 call 12; open: Q10
- AC6, E5: D5; Goals, the working-days row; D36; open: Q10, STORY-022 OQ1
- AC7, E8: no other busy time over it (Rule 2); Rule 3, third sentence; Scope, Block for a solo guide, fourth sentence; Rule 5; Rule 6, first sentence; Rule 13; row 10; DEC-020 call 12; open: Q10

**Where it lives**

not read from the code: the builder names it. The workspace names no repository.

**Seams**

seam not read from the code: the builder names it.

**First tests**

| Level | Name | Protects | Must reject | Leaves open |
|---|---|---|---|---|
| Unit | STORY-009 AC2: no feed on the account is read before the list is seen, and an unreadable link is refused at once | AC2, E2, E9, E11 | Any read before the office looks, or E11's link saved | Q10 |
| Unit | STORY-009 AC4: the reminder goes at two working days, not before | AC4, E3, E4 | A reminder at 09:59, or none at 10:00, on the story's own reading | Bank holidays and the counting: the test waits on OQ1 |
| Unit | STORY-009 AC5: an undecided departure closes on its guide's busy time | AC5, AC7, E6 to E8 | E6 left open, E7 closed, or E8 left closed | The other edges, tested for a solo guide in STORY-002 AC1 to AC6 |
| Integration | STORY-009 AC1: the first feed of either kind brings up the list, and both times are recorded | AC1, AC6, E1, E5 | The list missing, or a time not recorded | Q10: a guide's own feed waits on it |
| End to end | STORY-009 AC3: a guide connects a test calendar, sees Rule 10's words, and reads start once the office has looked | AC1, AC2, AC3, E1, E2, E5, E10 | A read before the office looks, none after, or other words | The reminder and the edges, which unit tests hold; Q10 |

**Test data**

Unit and integration tests make their data inside the test from the examples table. The workspace names no test account, so the builder names one for the end-to-end test; using no guide's real calendar is this story's own test-data choice.

**Approvals**

Sam Rivera, the story owner, signs the tests off before building starts. The workspace names no tester, so the owner signs alone.

**Done**

Every test named above passes in the build checks, the owner signs off, both builder rules in the build brief standard hold, and OQ1's counting is in AC4's test. Then the hand-off note.

**Hands off**

- STORY-010: Scope, Choose per departure for an outfitter, first two sentences; Rule 3, first, second and fourth sentences; row 3
- STORY-013: Rule 11, the first two sentences, the third's first clause and its reminder
- STORY-011: row 6
- STORY-012: row 2
- STORY-004: Rule 4, the solo guide's part
- STORY-004: Scope, Tell the guide of a clash, the solo guide's part
- STORY-004: Scope, Block for a solo guide, third sentence
- STORY-001: Scope, Block for a solo guide, the first sentence and the second's first clause; Scope, Connect a feed, all but the fifth sentence's outfitter clause
- STORY-002: Scope, Block for a solo guide, the second's multi-day and travel clauses
- STORY-016: Rule 4, the office's and the outfitter guide's parts
- STORY-016: Scope, Tell the guide of a clash, the office's and the outfitter guide's parts
- STORY-003: Scope, Block for a solo guide, fourth sentence
- STORY-006: Rule 6, first sentence
- STORY-007: Rule 6, second sentence
- STORY-017: Rule 6, third and fourth sentences
- STORY-002: Rule 2
- STORY-023: Rule 11, the rest of the third sentence
- STORY-023: Rule 17, its reminder clause
- STORY-018: Rule 11, fourth and fifth sentences
- STORY-021: Rule 2, third sentence
- STORY-014: Rule 13; row 10
- STORY-003: Rule 5, all but its sixth sentence; row 4, the guide's parts
- STORY-014: Rule 5, sixth sentence
- STORY-010: row 4, the office's parts

## Change log

- 2027-03-08: superseded by PRD-002 (DEC-058), on Sam Rivera's yes in RUN-2027-03-08-1. Status, links, the note under the title and this line are the only changes.

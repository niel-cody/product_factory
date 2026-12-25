---
id: STORY-014
type: story
title: Let a named guide close an outfitter departure by hand
status: superseded
station: stories
owner: Sam Rivera
links: [PRD-001, STORY-012, PRD-002, DEC-058]
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, context/glossary.md, decisions/DEC-020-prd-001-story-rulings.md]
updated: 2027-03-08
graded: none
light: amber
---

# Let a named guide close an outfitter departure by hand

> Superseded on 2027-03-08 by [PRD-002](../prds/PRD-002-calendar-sync-for-solo-guides.md), release 1 for solo guides only (DEC-058). Kept as written, as notes for the second release.

## Story

As a guide named on an outfitter departure (not a panel persona; PRD-001: Who may change it, row 10), I want to close it by hand from my own login, so that sales stop once I know I am busy.

Size: M. Watch: yes, a named test guide closes a departure. Stop: yes, guides can act before a read. Five days: yes, about three, on STORY-012. One session: yes, it loads what Links lists.

## Problem

PRD-001's Problem: “Guides keep their real availability in a calendar outside Waypoint and copy it in by hand, so the guide calendar drifts and travellers book seats the guide has already sold or committed elsewhere.” (PRD-001: Problem) [E: prds/PRD-001-guide-calendar-sync.md] Otherwise a guide who knows first must wait for the office. [I] Double-bookings cost: “They were 656 of 921 guide cancellations, about seven in ten.” (PRD-001: Problem, How often it goes wrong) [E: prds/PRD-001-guide-calendar-sync.md]

## Acceptance criteria

- [ ] @STORY-014 @AC1 Given an outfitter departure, When a guide leading or named on it closes it "by hand, from their own login", or the office closes it by hand, Then it closes to new bookings (note: the story's own reading). (PRD-001: Rule 13; Who may change it, row 10; D16; DEC-020 call 19) open: Q10
- [ ] @STORY-014 @AC2 Given an outfitter departure "closed by hand" that no busy time (Rule 5) or failed read (Rule 6) holds, When a guide tries to reopen it, Then they see "Only your office can reopen this departure." "and it stays closed". (PRD-001: Who may change it, row 10; Rule 5; Rule 6, first sentence; Rule 3, second sentence; row 3; DEC-020 call 9) open: Q10
- [ ] @STORY-014 @AC3 Given a guide neither leading nor named on an outfitter departure, When they try to close it, Then they see "Only a guide on this departure or your office can close it." "and it stays as it was". (PRD-001: Who may change it, row 10; DEC-020 call 19) open: Q10
- [ ] @STORY-014 @AC4 Given an outfitter departure "closed by hand", When a busy time over it ends, Then it stays closed; only the office reopens it, as AC5 sets out. (PRD-001: Rule 13; DEC-020 call 9) open: Q10
- [ ] @STORY-014 @AC5 Given an outfitter departure "closed by hand", held by no busy time (Rule 5) or failed read (Rule 6), and no leaving close in force (Rule 11, second sentence; STORY-013 AC5; DEC-020 call 33: STORY-013 AC2, E9), When the office reopens it, Then it opens. (PRD-001: Rule 13; row 10; Rule 5; Rule 6, first sentence; Rule 3, second sentence; row 3; Rule 11, second sentence; DEC-020 calls 9 and 33) open: Q10
- [ ] @STORY-014 @AC6 Given an outfitter departure "closed by hand", When a guide named on it looks, Then they see it closed. (PRD-001: Who may change it, row 10) open: Q10
- [ ] @STORY-014 @AC7 Given an outfitter departure "closed by hand" and by a busy time still in a connected feed (a tentative one included: Rule 5, second sentence), When anyone tries to reopen it, Then the guide whose calendar holds the time sees "This time is busy in your connected calendar. Change it there and Waypoint opens it at the next read." and "It is also closed by hand, so it stays closed after that read until your office reopens it.", the office "This time is busy in the guide's connected calendar. Ask the guide to clear the busy time in their calendar, and Waypoint opens the departure at the next read." and "It is also closed by hand, so it stays closed after that read until you reopen it.", and any other guide (the tied guide included: DEC-020 call 35) row 10's words (as AC2 quotes them; for a guide not on it: the story's own reading, beyond DEC-020 call 20); it stays closed while Rule 5 holds it (Rule 5, first and second sentences; Rule 2), then as AC4. (PRD-001: Rule 5, first, second and sixth sentences; D60; Who may change it, rows 4 and 10; Rule 13; Rule 3; DEC-020 calls 9, 20 and 35) open: Q10, STORY-006 OQ1
- [ ] @STORY-014 @AC8 Given an outfitter departure "closed by hand" and held by a feed that cannot be read (Rule 6), When a guide or the office tries to reopen it, Then the feed's guide and the office each see their Rule 5 words, its sixth sentence's line included (for a feed that cannot be read: the story's own reading of D60), beside the failed-read notice (DEC-020 calls 17 and 34; the office: the story's own reading, as call 36 rules a setting to open), other guides row 10's (a tied guide included: the story's own reading of call 35), and it stays closed until a read works, then as AC4. (PRD-001: Rule 6, first sentence; Rule 5, sixth sentence; D60; Rule 13; Who may change it, row 10; DEC-020 calls 9, 17, 34, 35 and 36) open: Q10, STORY-006 OQ1, STORY-006 OQ2

## Examples

| ID | AC | Given | When | Then | Source |
|---|---|---|---|---|---|
| E1 | AC1 | Departure Saturday 13 March 2027, 09:00 start, 4-hour trip, so to 13:00, naming guide A | Guide A closes it by hand | Closed to new bookings (the story's own reading). open: Q10 | PRD-001: Rule 13; illustrative: the date, the 09:00 start and the 4-hour length; calculated: 09:00 + 4 hours = 13:00; illustrative: guide A |
| E2 | AC2 | E1's departure, closed by hand; no busy time over it; guide A's feed reads | Guide A tries to reopen it | AC2's words; stays closed. open: Q10 | PRD-001: row 10, Rule 5; DEC-020 call 9; copied: the departure, from E1 |
| E3 | AC3 | E1's departure, open; guide B neither named on it nor leading it | Guide B tries to close it | AC3's words; stays open. open: Q10 | PRD-001: row 10; illustrative: guide B |
| E4 | AC1 | E1's departure, open | The office closes it by hand | Closed to new bookings (the story's own reading). open: Q10 | PRD-001: row 10; copied: the departure, from E1 |
| E5 | AC4 | E1's departure, closed by hand and under busy 10:00 to 11:00, which then ends | The next read | Stays closed. open: Q10 | PRD-001: Rule 13; DEC-020 call 9; illustrative: the busy times |
| E6 | AC5 | E1's departure, closed by hand; no busy time over it; guide A's feed reads; guide A still on the account | The office reopens it | Open. open: Q10 | PRD-001: Rule 13, row 10, Rule 6, Rule 11; STORY-013 AC5; DEC-020 call 9; copied: the departure, from E1 |
| E7 | AC6 | E1's departure, closed by hand; guide C also named | Guide C looks | Sees it closed. open: Q10 | PRD-001: row 10; illustrative: guide C |
| E8 | AC7 | E1's departure, guide B also named, closed by hand and by busy 10:00 to 11:00 on guide A's feed, still in the feed | Guide A, guide B, then the office try to reopen it | Guide A and the office see AC7's words for each; guide B sees row 10's; stays closed. open: Q10 | PRD-001: Rule 5, D60, rows 4 and 10; DEC-020 calls 9 and 20; illustrative: the times |
| E9 | AC5 | E1's departure, closed by hand, marked "keep open" by the office, set before the busy time landed; busy 10:00 to 11:00 still in guide A's feed | The office reopens it | Open: the busy time never closed it. open: Q10 | PRD-001: Rule 3, row 3, Rule 5; Scope, Choose per departure for an outfitter; illustrative: the times |
| E10 | AC7 | E1's departure, closed by hand and also closed by a time marked tentative 10:00 to 11:00 | The office tries to reopen it; later guide A deletes the time | Refused with the office's words in AC7; once the time has left the feed (Rule 5), the office can reopen it. open: Q10, STORY-006 OQ1 | PRD-001: Rule 5, Rule 13; DEC-020 call 9; illustrative: the times |
| E11 | AC8 | E1's departure, guide B also named, closed by hand; guide A's feed cannot be read | Guide A, then guide B, try to reopen it; then a read works and the office reopens it | Guide A sees AC8's words; guide B sees row 10's; closed until the read works, then open. open: Q10, STORY-006 OQ1, STORY-006 OQ2 | PRD-001: Rule 6, Rule 13, row 10; DEC-020 calls 9, 17 and 34; illustrative: guide B |
| E13 | AC8 | E1's departure, closed by hand; the company feed tied to guide C, named on it, cannot be read | Guide C, then the office, try to reopen it | Guide C sees row 10's words; the office sees AC8's words; stays closed (the story's own reading of calls 35 and 36). open: Q10, STORY-006 OQ1, STORY-006 OQ2 | PRD-001: Rule 6, row 10; DEC-020 calls 35 and 36; illustrative: guide C |
| E12 | AC7 | E1's departure, closed by hand and by busy 10:00 to 11:00 on the company feed tied to guide C, who is named on it | Guide C tries to reopen it | Row 10's words; stays closed. open: Q10 | PRD-001: Rule 3, row 10; DEC-020 call 35; illustrative: guide C and the times |

Edges: Rule 5 or not (E8 to E10); busy time gone E5, none E6.

Guide A closes Saturday's departure by hand (E1); only the office opens it (E2, E6).

## Out of scope

| Thing | Hands off | Where it went |
|---|---|---|
| Solo closes | Scope, Block for a solo guide, fourth sentence | STORY-003; kept: none |
| Leavers | Rule 11 | STORY-013; kept: the second sentence by id (AC5, E6) |
| Naming | Who may change it, row 9 | STORY-022; kept: none |

## Constraints

| Id | Quoted whole | Story's own |
|---|---|---|
| Rule 13 | “On an outfitter account, a guide named on a departure may close it by hand, from their own login; only the office reopens a departure closed by hand (PRD-001 D16; open: Q10).” | own reading of closing (AC1, E1, E4) |
| Who may change it, row 10 | “Close or reopen an outfitter departure by hand / close: a guide named on the departure, from their own login, or the outfitter account; reopen: the outfitter account only, by whoever holds its login (PRD-001 D16; open: Q10) / the guides named on the departure / A guide who tries to reopen it sees "..." and it stays closed. A guide not named on it who tries to close it sees "..." and it stays as it was” | Words: AC2, AC3 |
| Rule 2, fourth sentence | “A time marked busy or tentative closes a departure, all-day times included; a busy time that ends the minute a departure starts, or starts the minute it ends, does not overlap it (PRD-001 D7).” | (the tentative case: AC7); Home: STORY-002 |
| Rule 5, first five sentences | “While a departure that a busy time closed is still busy in a connected feed, nobody can reopen it in Waypoint, the office included. A time marked tentative counts as busy for this rule until it leaves the feed or a read shows it free. The guide sees: "..." The office sees: "..." The departure stays closed.” | Words: AC7; Home: STORY-003 (the office's words: tested in STORY-010 AC6) |
| Rule 5, sixth sentence, to the guide's line | “On an outfitter departure also closed by hand (rule 13), the guide whose calendar holds the time also sees "..."” | Words: AC7; held here (AC7, AC8) |
| Rule 5, sixth sentence, the office's line | “and the office also sees "..." (PRD-001 D60)” | Words: AC7; held here (AC7, AC8) |
| Rule 6 | “While a feed stays connected and cannot be read, nothing it blocked reopens until a read works again. Removing it is covered by rule 7. When an outfitter's company feed cannot be read, the office and the guide it is tied to are told. The guide's message says the office has been told, and that meanwhile the guide can close a departure by hand (PRD-001 D10).” | Home: STORY-006 for the first sentence (AC2, AC5, AC8) |
| Scope, Choose per departure for an outfitter | “On an outfitter account, a busy time on a guide's own feed, or on a company feed the office has tied to that guide, is shown against each departure that guide leads or is named on (PRD-001 D4), and the office chooses, departure by departure, whether it closes the departure (DEC-002-C1). Once a busy time has closed a departure, the office's choice cannot open it while the feed still reads busy (rule 5); the office sees why and is asked to have the guide clear the busy time. A departure the office has not chosen for closes when a busy time lands and stays closed while the feed reads busy, as a solo guide's does. The first time any feed on the account is connected, the guide's or the company's, Waypoint shows the office every departure it has not chosen for, so it can mark the shared ones "..." before the first read. No feed on the account is read until the office has seen that list, and the office is reminded after two working days (PRD-001 D3, D5). Shared departures the office leaves open are kept by hand, as today.” | "keep open" (E9); Home: STORY-010 for the first two sentences; STORY-009 for the third to fifth |
| Rule 11 | “When a guide leaves an outfitter account, their feed on that account is removed, any company feed tied to them is untied, and every busy time held for them is deleted, as rule 7 does. A departure that still names that guide closes to new bookings until the office names another guide in that guide's place, and only that lifts the close (PRD-001 D41); a checkout already started when it closes completes and its booking stands, with no new notice to the office (PRD-001 D22), and shows on the office's list as a clash, marked as made after the close (PRD-001 D35), and paying for a seat held before it closes is a new booking, which the closed departure refuses, while the held seat shows on the office's list as a clash and Waypoint does not tell the traveller it was held for: the office does (PRD-001 D21, D38); a seat held before it closes whose 48 hours have not run out when the departure opens again, after another guide is named, can be paid for, as a new booking on an open departure (PRD-001 D55). The office's list shows it as closed for that reason, orders its held seats and bookings by whichever deadline comes first, a hold's end or a balance date, with the deadline on each row, and asks the office to tell the travellers whose bookings were made after the close when it names a guide, and the reminder after two working days covers it too (PRD-001 D9, D12, D35, D38, D44). Either the guide, from their own login, or the office records that the guide has left. When the office records it, the guide is sent a message saying so and who recorded it; when the guide records it, the office is sent a message at once, with the departures it closed and the bookings on them (PRD-001 D13, D48; open: Q10).” | second sentence; Home: STORY-013 |
| Who may change it, row 9 | “Change the guide named on an outfitter departure / the outfitter account, by whoever holds its login (PRD-001 D15) / the guides named on the departure / A guide on the account who tries sees "..." and the departure stays as it was. An office that names a guide whose qualification does not cover the trip's activity sees "..." and the departure stays as it was (rule 15, PRD-001 D18; open: Q11). An office that names a guide with no qualification on record sees "..." and the departure stays as it was (rule 15, PRD-001 D39; open: Q11). If the sign-up records hold expiry, an office that names a guide whose award expires before the departure ends sees "..." and the departure stays as it was (rule 15, PRD-001 D40; open: Q11)” | Home: STORY-022 |
| Ruling, Sam Rivera, 2026-12-20, on hand and busy closes | “Yes: Rule 5 holds while busy; after that only the office reopens.” | decisions/DEC-020-prd-001-story-rulings.md, call 9, answering "An outfitter departure closed by hand and by a busy time still in the feed: who reopens it?" (AC2, AC4, AC5, AC7) |
| Rule 3 | “On an outfitter account, a busy time on a guide's own feed, or on a company feed tied to that guide, applies to every departure that guide leads or is named on (PRD-001 D4). A busy time closes a departure only as the office has chosen for that departure. A departure the office has not chosen for closes when a busy time lands, as a solo guide's does (PRD-001 D3). The office's choice decides whether a busy time closes a departure; it never reopens one that a busy time has closed while the feed still reads busy (rule 5), a feed that cannot be read included (rule 6), and a choice set then is kept, the office is told so, and it applies from the next busy time: to every busy time but those that held the departure closed when it was set, whether a read brings it or an edit moves the departure over it, so only those hold it under rule 5 (PRD-001 D25); when the office switches a departure from keep open to close while a held busy time overlaps it, it closes at once, as an edit does (rule 2) (PRD-001 D53).” | (first and second sentences: the first, AC7, E12; the second, AC2, AC5); Home: STORY-010 (third sentence: STORY-009) |
| Who may change it, row 3 | “Choose whether a busy time closes an outfitter departure / the outfitter account, for its own departures, by whoever holds the account's login (PRD-001 D2) / the guide who leads the departure / A guide on the account who tries sees "..." and the choice stays as it was. An office that sets a departure to open after a busy time has closed it, while the feed still reads busy, sees the office words in rule 5, and the departure stays closed; the choice is kept, and the office also sees "..."; while the feed cannot be read, the failed-read notice shows beside rule 5's words, as DEC-020 call 36 has it (PRD-001 D25)” | (the office's choice: AC2, AC5); Home: STORY-010 |
| Who may change it, row 4 | “Reopen a departure closed by a busy time / nobody in Waypoint while the time is busy in the feed (rule 5), the office included / the guide; on an outfitter account, the office / The guide sees the guide's words in rule 5 and the office sees the office's words in rule 5; the departure stays closed” | Home: STORY-003; the office's parts: STORY-010 |
| Ruling, Sam Rivera, 2026-12-20, on leading and named | “Yes to all eight recommendations as you wrote them.” | decisions/DEC-020-prd-001-story-rulings.md, call 19, accepting "a lead guide may close by hand" (AC1, AC3) |
| Ruling, Sam Rivera, 2026-12-20, on another guide's busy time | “Yes to all eight recommendations as you wrote them.” | decisions/DEC-020-prd-001-story-rulings.md, call 20, accepting row 10's words, "since that guide's own calendar is not busy" (AC7) |
| Ruling, Sam Rivera, 2026-12-20, on a reopen while reads fail | “Yes to all eight recommendations as you wrote them.” | decisions/DEC-020-prd-001-story-rulings.md, call 17, accepting "Rule 5's words with STORY-006's failed-read notice beside them, and no new words" (AC8, E11) |
| Ruling, Sam Rivera, 2026-12-20, on failing-feed hand closes | “Yes, handle it like AC8, as you wrote it.” | decisions/DEC-020-prd-001-story-rulings.md, call 34 (AC8, E11) (AC8 then: today's AC7, as renumbered in RUN-2026-12-20-16) |
| Ruling, Sam Rivera, 2026-12-20, on a tied guide's words | “Yes, row 10's words.” | decisions/DEC-020-prd-001-story-rulings.md, call 35 (AC7, E12; AC8, E13: the story's own reading) |
| Ruling, Sam Rivera, 2026-12-20, on the office's words | “Yes: the office sees Rule 5's office words with the failed-read notice beside them, as call 17 gives the guide.” | decisions/DEC-020-prd-001-story-rulings.md, call 36 (AC8, E13: the story's own reading) |

## Open questions

| OQ | Label | Question |
|---|---|---|
| held in STORY-012 OQ1 | none | PRD-001 Q10 |
| held in STORY-006 OQ1 | none | PRD-001 Q3 |
| held in STORY-006 OQ2 | none | The words |
| held in STORY-022 OQ1 | none | PRD-001 Q11 |

## Links

- PRD-001: `prds/PRD-001-guide-calendar-sync.md`
- Problem
- Scope: Block for a solo guide; Choose per departure for an outfitter
- Rules 2, 3, 4, 5, 6, 11 and 13
- Who may change it, rows 3, 4, 9 and 10
- Decisions D16 and D60
- Open questions Q3 and Q10
- Order 2
- Grill record: `prds/PRD-001-grill.md`
- blocked by STORY-012
- Rulings: `decisions/DEC-020-prd-001-story-rulings.md`, calls 9, 17, 19, 20, 33, 34, 35 and 36

## Build brief (for engineers and coding agents)

The story above outranks this brief wherever the two differ.

**Terms**

- Departure: “One run of a trip on a set date (or dates, for multi-day trips), with a start time and a meeting point.” (context/glossary.md)
- Block: “A date or time closed in the guide calendar: marked by hand, by the guide or, on an outfitter account, by the office; or closed by a busy time from a connected feed. Each lifts only by its own route.” (context/glossary.md)
- Named on a departure: as row 10 uses it; for closing by hand, a guide who leads it counts as named (DEC-020 call 19)

**Must hold**

- AC1, E1, E4: Rule 13; row 10; D16; DEC-020 call 19; open: Q10
- AC2, E2: row 10; Rule 5; Rule 6; Rule 3; row 3; DEC-020 call 9; open: Q10
- AC3, E3: row 10; DEC-020 call 19; open: Q10
- AC4, E5: Rule 13; DEC-020 call 9; open: Q10
- AC5, E6, E9: Rule 13; row 10; Rule 5; Rule 6; Rule 3; row 3; Rule 11, second sentence; STORY-013 AC5; DEC-020 calls 9 and 33; open: Q10
- AC6, E7: row 10; open: Q10
- AC7, E8, E10, E12: Rule 5, first, second and sixth sentences; D60; Rule 2, fourth sentence; rows 4 and 10; Rule 13; Rule 3; DEC-020 calls 9, 20 and 35; open: Q10; AC7, E10, open: STORY-006 OQ1
- AC8, E11, E13: Rule 6, first sentence; Rule 5, sixth sentence; D60, the story's own reading for a failed read; Rule 13; row 10; DEC-020 calls 9, 17, 34, 35 and 36; open: Q10, STORY-006 OQ1, STORY-006 OQ2

**Where it lives**

not read from the code: the builder names it. The workspace names no repository.

**Seams**

seam not read from the code: the builder names it.

**First tests**

| Level | Name | Protects | Must reject | Leaves open |
|---|---|---|---|---|
| Unit | STORY-014 AC2: a guide cannot reopen a hand close | AC2, E2 | Reopened by a guide, or other words | A failed read's hold, which AC8's test holds |
| Unit | STORY-014 AC3: a guide not named cannot close | AC3, E3 | Closed by guide B, or other words | nothing: the check tries each guide not named |
| Unit | STORY-014 AC4: a read never reopens a hand close | AC4, E5 | E5 reopened | Overlap edges, tested in STORY-010 AC2 |
| Unit | STORY-014 AC7: a busy or tentative hand-closed departure stays closed, then only the office reopens it | AC7, E8, E10, E12 | Reopened by anyone while busy or tentative, row 10's words not shown to guide B or guide C, reopened by a guide once free, or "It is also closed by hand, so it stays closed after that read until your office reopens it." missing for guide A or "It is also closed by hand, so it stays closed after that read until you reopen it." missing for the office (Rule 5, sixth sentence; D60) | Rule 5's guide words, tested in STORY-003 AC3's end-to-end test, and its office words, tested in STORY-010 AC6's; overlap edges, tested in STORY-010 AC2 |
| Unit | STORY-014 AC8: a hand close a failing feed holds stays closed until a read works | AC8, E11, E13 | Reopened before the read works, other words for either guide, left closed once the office reopens it, or Rule 5's sixth-sentence line missing for the feed's guide or the office | The failed-read notice's words (STORY-006 OQ2) |
| Integration | STORY-014 AC5: the office reopens a hand close | AC1, AC5, E4, E6, E9 | E6 or E9 left closed | Q10 |
| End to end | STORY-014 AC1: a named test guide closes a departure from their own login and another named guide sees it | AC1, AC6, E1, E7 | Still selling, or closed by a guide neither leading nor named | Q10: pending if guides have no login |

**Test data**

Unit and integration tests make their data inside the test from the examples table. The workspace names no test account, so the builder names one for the end-to-end test; using no guide's real calendar is this story's own test-data choice.

**Approvals**

Sam Rivera, the story owner, signs the tests off before building starts. The workspace names no tester, so the owner signs alone.

**Done**

Every test named above passes in the build checks, the owner signs off, both builder rules in the build brief standard hold, DEC-020 calls 34 and 35 hold in AC8 and AC7; STORY-012 OQ1 is answered; if guides have no login of their own, this story goes back to Sam Rivera before it is built. Then the hand-off note.

**Hands off**

- STORY-003: Rule 5, but its sixth sentence, the guide's words and their test; Scope, Block for a solo guide, fourth sentence
- STORY-010: Rule 5, the office's words, their test
- STORY-010: Rule 3, but its third sentence; row 3; row 4, the office's parts; Scope, Choose per departure for an outfitter, first two sentences
- STORY-009: Rule 3, third sentence; Scope, Choose per departure for an outfitter, third to fifth sentences
- STORY-003: row 4, the guide's parts
- STORY-002: Rule 2
- STORY-013: Rule 11
- STORY-022: row 9
- STORY-006: Rule 6, first sentence

## Change log

- 2027-03-08: superseded by PRD-002 (DEC-058), on Sam Rivera's yes in RUN-2027-03-08-1. Status, links, the note under the title and this line are the only changes.
- 2026-12-22 · the glossary's Block entry, in the brief's Terms, re-quoted word for word from `context/glossary.md` as it stands. No criterion, example or test changes.
- 2026-12-22 · Source check round 2 fixes (RUN-2026-12-22-22): AC5, AC7 and AC8 keep their rule's conditions, with new E13; rows 4, 6 and 9 name their homes; an open question carried the clash on Rule 5's words.
- 2026-12-22 · Round 3 (RUN-2026-12-22-22): Rule 3, Rule 5, Rule 11 and row 3 re-quoted after grill session 9; AC7, AC8 and E8 carry Rule 5's sixth sentence (PRD-001 D60); the clash question dropped.
- 2026-12-22 · Source check round 4 fixes (RUN-2026-12-22-22): AC7 and AC8 tests check Rule 5's sixth sentence; a Rule 2 row added; the Scope, Rule 3 and Hands off homes fixed.

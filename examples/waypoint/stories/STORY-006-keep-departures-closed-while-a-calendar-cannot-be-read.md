---
id: STORY-006
type: story
title: Keep departures closed while a calendar cannot be read
status: superseded
station: stories
owner: Sam Rivera
links: [PRD-001, STORY-001, PRD-002, DEC-058]
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, context/glossary.md, decisions/DEC-020-prd-001-story-rulings.md]
updated: 2027-03-08
graded: none
light: amber
---

# Keep departures closed while a calendar cannot be read

> Superseded on 2027-03-08 by [PRD-002](../prds/PRD-002-calendar-sync-for-solo-guides.md), release 1 for solo guides only (DEC-058). Kept as written, as notes for the second release.

## Story

As PER-001, when Waypoint cannot read my calendar, I want what it last blocked to stay blocked and to be told, so that a broken link never reopens my busy days.

Size: S. Watch: yes, a broken test feed keeps its departures closed and the guide is told. Stop: yes, a broken feed is safe. Five days: yes, about two, on STORY-001's read. One session: yes, it loads what Links lists.

## Problem

Double-bookings: “They were 656 of 921 guide cancellations, about seven in ten.” (PRD-001: Problem, How often it goes wrong) [E: prds/PRD-001-guide-calendar-sync.md] A feed that reopened its departures when it broke would resell sold seats. [I]

## Acceptance criteria

- [ ] @STORY-006 @AC1 Given a connected feed whose reads fail, other than an untied company feed (Rule 12; DEC-020 call 4; held in STORY-017 AC1), When each read fails, Then "the busy times from its last good read stay blocked" and nothing it blocked reopens. (PRD-001: Rule 6; Scope, When a feed breaks; DEC-020 call 4)
- [ ] @STORY-006 @AC2 Given a solo guide's own feed whose reads fail, and a busy time from it deleted in the external calendar, When the next read also fails, Then the departure stays closed; a reopen try shows "This time is busy in your connected calendar. Change it there and Waypoint opens it at the next read." (tested in STORY-003 AC3) and, once due, AC3's notice. (PRD-001: Rule 6; Rule 5; DEC-020 calls 3 and 17) open: OQ1, OQ2
- [ ] @STORY-006 @AC3 Given a guide's own feed that keeps failing, When the engineering estimate's time has passed, Then the guide is told that the feed failed and when it was last read. (PRD-001: Scope, When a feed breaks; DEC-020 call 16) open: OQ1, OQ2
- [ ] @STORY-006 @AC4 Given a solo guide's own departure the broken feed blocked, not closed by hand and with no other busy time over it, whose busy time went meanwhile, When a read works again, Then it opens at that read (STORY-003 AC1). (PRD-001: Scope, When a feed breaks; Scope, Block for a solo guide; Rule 2)
- [ ] @STORY-006 @AC5 Given an outfitter departure a guide's own failing feed blocked, not closed by hand (also closed by hand: STORY-014 AC8), When the office sets it to open while the reads fail, Then it stays closed, "a feed that cannot be read included" (Rule 3, fourth sentence), the choice is kept, and the office sees "This time is busy in the guide's connected calendar. Ask the guide to clear the busy time in their calendar, and Waypoint opens the departure at the next read." (tested in STORY-010 AC6) with AC3's notice beside it, once due (the story's own reading of call 3, which times the guide's notice), and "Your choice is saved: from the next busy time on, this departure stays open." (Who may change it, row 3; tested in STORY-010 AC6). (PRD-001: Rule 6; Rule 3; Rule 5; Who may change it, row 3; D25; DEC-020 calls 3 and 36) open: OQ1, OQ2

## Examples

| ID | AC | Given | When | Then | Source |
|---|---|---|---|---|---|
| E1 | AC1 | Departure Saturday 13 March 2027, 09:00 start, 4-hour trip, so to 13:00; last good read Friday 12 March, 18:00, holds busy Saturday 10:00 to 11:00; reads fail from 18:30 | Each read Friday night | The departure stays closed | PRD-001: Rule 6; illustrative: the date, the 09:00 start and the 4-hour length; calculated: 09:00 + 4 hours = 13:00; illustrative: the read times and the busy times |
| E2 | AC2 | E1's feed; the guide deletes the busy time Saturday 07:00 | The 07:30 read fails | Stays closed; a reopen try shows Rule 5's words. open: OQ1, OQ2 | PRD-001: Rule 6; illustrative: the times |
| E3 | AC3 | E1's feed, failing past the time Q3 sets | The next read fails | The guide is told the feed failed, and its last read. open: OQ1, OQ2 | PRD-001: Scope, When a feed breaks; copied: the feed, from E1 |
| E4 | AC4 | E2's feed | The 08:00 read works | The departure opens: the busy time is gone | PRD-001: Scope, When a feed breaks, Scope, Block for a solo guide; illustrative: the time |
| E5 | AC5 | An outfitter departure Saturday 13 March 2027, chosen to close, not closed by hand; the guide's feed blocked it with busy 10:00 to 11:00 and fails from Friday 18:30 | The office sets it to open at 19:00 Friday | It stays closed; the choice is kept; the office sees Rule 5's office words, the failed-read notice once due (the story's own reading), and row 3's saved-choice words. open: OQ1, OQ2 | PRD-001: Rule 6, Rule 3, Rule 5, row 3, D25; DEC-020 call 36; illustrative: the date and times |

Edges: overlap is STORY-002's; OQ1 holds the delay before the guide is told, so no row tests it.

A guide's phone calendar link breaks on Friday evening: their Saturday departure stays closed though freed (E2), until the first good read (E4).

## Out of scope

| Thing | Hands off | Where it went |
|---|---|---|
| Notices | Rule 6, its third and fourth sentences | STORY-017; kept: (the first sentence: AC1, AC2, AC5) |
| Company feed told | Scope, When a feed breaks, third sentence | STORY-017; kept: (the first two sentences: AC1 to AC5, E1 to E5) |
| Removal | Rule 6, second sentence | STORY-007; kept: none |
| Undecided | Rule 3, third sentence | STORY-009; kept: none |
| Hand closes | Rule 13 | STORY-014; kept: none |
| Leavings | Rule 11, first three sentences | STORY-013; kept: none |
| Recording | Rule 11, fourth and fifth sentences | STORY-018; kept: none |

## Constraints

| Id | Quoted whole | Story's own |
|---|---|---|
| Rule 6 | “While a feed stays connected and cannot be read, nothing it blocked reopens until a read works again. Removing it is covered by rule 7. When an outfitter's company feed cannot be read, the office and the guide it is tied to are told. The guide's message says the office has been told, and that meanwhile the guide can close a departure by hand (PRD-001 D10).” | first sentence |
| Scope, When a feed breaks | “If a feed cannot be read, the busy times from its last good read stay blocked, the guide is told that the feed failed and when it was last read, and nothing reopens until a read works again. How long before the guide is told is set by the engineering estimate (Q3). For a company feed, the office and the guide it is tied to are told, and the guide's message says the office has been told and that meanwhile they can close a departure by hand (PRD-001 D10).” | first two sentences |
| Scope, Block for a solo guide | “On a guide's own departures, a busy time closes every departure whose time it overlaps, and only those. A departure runs from its start time for the trip's length, and a multi-day departure to the end of its last date; travel to the meeting point is the guide's to block in their own calendar (PRD-001 D1). Seats already sold stay sold. When the busy time ends or is removed in the external calendar, the departure opens again at the next read, unless the guide closed it by hand.” | Home: STORY-001 for the first sentence and the second's first clause; the rest of the second: STORY-002; the third: STORY-004; the fourth: STORY-003 (AC4) |
| Rule 2 | “A busy time on a solo guide's feed closes a departure if and only if their times overlap. A departure runs from its start time for the trip's length, and a multi-day departure runs to the end of its last date (PRD-001 D1). A departure that ends before the busy time starts, or starts after it ends, is not closed by it; when a departure's date, start time, length or meeting point is edited, overlap is judged again at once against the busy times already held, to close it and to lift the close of a busy time it no longer overlaps, on an outfitter departure as the office has chosen (rule 3) (PRD-001 D20); when an edit moves a departure clear of a busy time held from a feed that cannot be read, the departure stays closed until a read works (PRD-001 D50). A time marked busy or tentative closes a departure, all-day times included; a busy time that ends the minute a departure starts, or starts the minute it ends, does not overlap it (PRD-001 D7). Overlap is judged on real moments, and an all-day busy time covers that date in the departure's local time (PRD-001 D11). A busy time with no time zone of its own is read in the departure's local time, as an all-day time is, and a departure's local time is the time zone of its meeting point (PRD-001 D17). Travel to the meeting point is not part of the departure; the guide blocks it in their own calendar.” | Home: STORY-002 |
| Rule 12 | “A company feed tied to no guide is not read, and every busy time held from it is deleted, until the office ties it to a guide again. The office is told the feed is untied (PRD-001 D14).” | Home: STORY-017 |
| Ruling, Sam Rivera, 2026-12-20, on a broken feed that is untied | “Yes, Rule 12 wins: untying deletes the busy times.” | decisions/DEC-020-prd-001-story-rulings.md, call 4 (AC1; the untied case: STORY-017 AC1) |
| Rule 3 | “On an outfitter account, a busy time on a guide's own feed, or on a company feed tied to that guide, applies to every departure that guide leads or is named on (PRD-001 D4). A busy time closes a departure only as the office has chosen for that departure. A departure the office has not chosen for closes when a busy time lands, as a solo guide's does (PRD-001 D3). The office's choice decides whether a busy time closes a departure; it never reopens one that a busy time has closed while the feed still reads busy (rule 5), a feed that cannot be read included (rule 6), and a choice set then is kept, the office is told so, and it applies from the next busy time: to every busy time but those that held the departure closed when it was set, whether a read brings it or an edit moves the departure over it, so only those hold it under rule 5 (PRD-001 D25); when the office switches a departure from keep open to close while a held busy time overlaps it, it closes at once, as an edit does (rule 2) (PRD-001 D53).” | the first sentence and the fourth's broken-feed clause (AC5, E5); Home: STORY-010; the third sentence: STORY-009; the fourth's switch: STORY-021 |
| Rule 5, first five sentences | “While a departure that a busy time closed is still busy in a connected feed, nobody can reopen it in Waypoint, the office included. A time marked tentative counts as busy for this rule until it leaves the feed or a read shows it free. The guide sees: "..." The office sees: "..." The departure stays closed.” | Home: STORY-003 (the guide's words: AC2; the office's: AC5, tested in STORY-010 AC6); the sixth sentence: STORY-014 |
| Who may change it, row 3 | “Choose whether a busy time closes an outfitter departure / the outfitter account, for its own departures, by whoever holds the account's login (PRD-001 D2) / the guide who leads the departure / A guide on the account who tries sees "..." and the choice stays as it was. An office that sets a departure to open after a busy time has closed it, while the feed still reads busy, sees the office words in rule 5, and the departure stays closed; the choice is kept, and the office also sees "..."; while the feed cannot be read, the failed-read notice shows beside rule 5's words, as DEC-020 call 36 has it (PRD-001 D25)” | Words: AC5; the failed-read clause (AC5, E5); Home: STORY-010 |
| Ruling, Sam Rivera, 2026-12-20, on which read is named | “Yes to all eight recommendations as you wrote them.” | decisions/DEC-020-prd-001-story-rulings.md, call 16, accepting "the latest read's own time, whether it worked or not" (AC3) |
| Ruling, Sam Rivera, 2026-12-20, on a reopen while reads fail | “Yes to all eight recommendations as you wrote them.” | decisions/DEC-020-prd-001-story-rulings.md, call 17, accepting "Rule 5's words with STORY-006's failed-read notice beside them, and no new words" (AC2) |
| Ruling, Sam Rivera, 2026-12-20, on the office opening it | “Yes: the office sees Rule 5's office words with the failed-read notice beside them, as call 17 gives the guide.” | decisions/DEC-020-prd-001-story-rulings.md, call 36 (AC5, E5) |
| Ruling, Sam Rivera, 2026-12-20, on notice timing | “Yes: a failed read shows at once on the calendar; the notice waits on Q3.” | decisions/DEC-020-prd-001-story-rulings.md, call 3 ("once due": AC2, AC5) |

## Open questions

| OQ | Label | Question |
|---|---|---|
| OQ1 | owner call by 2027-03-05 (date: Q3's) | PRD-001 Q3: "How often must a feed be read, how long before a broken feed is reported to the guide, whether each kind of feed marks tentative times in a form the read can use, how many feeds carry busy times with no time zone (PRD-001 D23), what a feed's link opens to whoever holds it (PRD-001 D19), and what do the read, judging overlap again when a departure is edited (PRD-001 D20), and the read's support load cost?" Sam Rivera answers through the engineering lead's estimate (DEC-002-C8). Asked here for how long before a broken feed is reported (and the feed formats: the grill record holds “Feeds carry a tentative status, and for most busy times a time zone, in a form the read can use [A]. Tested by the engineering estimate (Q3), which reads the feed formats.”) |
| OQ2 | owner call by 2027-02-26 (date: the story's own, before any build) | No words are given, only that the guide "is told that the feed failed and when it was last read". |

## Links

- PRD-001: `prds/PRD-001-guide-calendar-sync.md`
- Problem
- Scope: When a feed breaks; Block for a solo guide
- Rules 2, 3, 5, 6, 7, 11, 12 and 13
- Who may change it, row 3
- Order 2
- Open question Q3, asked here as OQ1
- Grill record: `prds/PRD-001-grill.md`
- blocked by STORY-001
- Rulings: `decisions/DEC-020-prd-001-story-rulings.md`, calls 3, 4, 16, 17 and 36

## Build brief (for engineers and coding agents)

The story above outranks this brief wherever the two differ.

**Terms**

- External calendar: “A calendar the guide keeps outside Waypoint: a phone calendar, a spreadsheet, an outfitter's booking system or a resort roster.” (context/glossary.md)
- Block: “A date or time closed in the guide calendar: marked by hand, by the guide or, on an outfitter account, by the office; or closed by a busy time from a connected feed. Each lifts only by its own route.” (context/glossary.md)
- Last good read: a feed's latest read that worked; the notice names the latest read, worked or not (DEC-020 call 16)

**Must hold**

- AC1, E1: Rule 6; Scope, When a feed breaks; DEC-020 call 4
- AC2, E2: Rule 6; Rule 5; DEC-020 calls 3 and 17; open: OQ1, OQ2
- AC3, E3: Scope, When a feed breaks; DEC-020 call 16; open: OQ1, OQ2
- AC4, E4: Scope, When a feed breaks; Scope, Block for a solo guide; Rule 2
- AC5, E5: Rule 6; Rule 3; Rule 5; row 3; D25; DEC-020 calls 3 and 36; open: OQ1, OQ2

**Where it lives**

not read from the code: the builder names it. The workspace names no repository.

**Seams**

seam not read from the code: the builder names it.

**First tests**

| Level | Name | Protects | Must reject | Leaves open |
|---|---|---|---|---|
| Unit | STORY-006 AC1: a failed read keeps the last good read's blocks | AC1, E1 | The departure reopened after a failed read | The notice (AC3) |
| Unit | STORY-006 AC2: a busy time freed during failures does not reopen it | AC2, E2 | The departure reopened while reads fail, or words other than Rule 5's and the notice | An untied company feed (STORY-017) |
| Unit | STORY-006 AC4: the first good read applies its times | AC4, E4 | The departure left closed after a good read | Overlap edges, tested in STORY-002 AC1 to AC6 |
| Unit | STORY-006 AC5: the office cannot open a departure a failing feed blocked | AC5, E5 | The departure opened before a read works, or words other than Rule 5's office words and the notice | The office's words themselves, tested in STORY-010 AC6 |
| Integration | STORY-006 AC3: the guide is told once the set time passes | AC3, E3 | No notice, one before the time, or the guide calendar's own failed-read state (STORY-005 AC3) taken for the notice | The time (OQ1) and the words (OQ2) |

**Test data**

Unit and integration tests make their data inside the test from the examples table. Using no guide's real calendar is this story's own test-data choice.

**Approvals**

Sam Rivera, the story owner, signs the tests off before building starts. The workspace names no tester, so the owner signs alone.

**Done**

Every test named above passes in the build checks, the owner signs off, both builder rules in the build brief standard hold, and OQ1's time and OQ2's words are in AC3 and its test; DEC-020 calls 16, 17 and 36 hold in AC2, AC3 and AC5. Then the hand-off note.

**Hands off**

- STORY-017: Rule 6, third and fourth sentences
- STORY-017: Scope, When a feed breaks, third sentence
- STORY-017: Rule 12
- STORY-007: Rule 6, second sentence
- STORY-010: Rule 3 and row 3, as their Constraints rows say; the fourth sentence's switch: STORY-021
- STORY-014: Rule 5, sixth sentence, a departure also closed by hand
- STORY-009: Rule 3, third sentence
- STORY-014: Rule 13
- STORY-013: Rule 11, first three sentences
- STORY-018: Rule 11, fourth and fifth sentences

## Change log

- 2027-03-08: superseded by PRD-002 (DEC-058), on Sam Rivera's yes in RUN-2027-03-08-1. Status, links, the note under the title and this line are the only changes.
- 2026-12-22 · the glossary's Block entry, in the brief's Terms, re-quoted word for word from `context/glossary.md` as it stands. No criterion, example or test changes.
- 2026-12-22 · Source check round 2 fixes (RUN-2026-12-22-22): AC2, AC4 and AC5 keep their rule's conditions; the Block row and Rule 12's carve-out point to their homes; an open question carried the clash on the office's choice.
- 2026-12-22 · Round 3 (RUN-2026-12-22-22): Rule 3 and Rule 5 re-quoted after grill session 9; AC5 and E5 settled by G71 (PRD-001 D25, row 3): the choice is kept and the saved-choice words show; the clash question dropped.
- 2026-12-22 · Source check round 4 fixes (RUN-2026-12-22-22): AC5 excludes a hand close and quotes the saved-choice words; Rule 3, Rule 5 and row 3 rows name their homes.

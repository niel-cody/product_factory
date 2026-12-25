---
id: STORY-012
type: story
title: Connect a guide's own calendar on an outfitter account
status: superseded
station: stories
owner: Sam Rivera
links: [PRD-001, STORY-001, STORY-009, PRD-002, DEC-058]
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, context/glossary.md, decisions/DEC-020-prd-001-story-rulings.md, signals/2026-12-14-double-booking-cause-review.md]
updated: 2027-03-08
graded: none
light: amber
---

# Connect a guide's own calendar on an outfitter account

> Superseded on 2027-03-08 by [PRD-002](../prds/PRD-002-calendar-sync-for-solo-guides.md), release 1 for solo guides only (DEC-058). Kept as written, as notes for the second release.

## Story

As a guide on an outfitter account (not a panel persona; PRD-001: Who may change it, row 2), I want to connect my own personal calendar from my own login, so that my private plans count against the departures I lead or am named on.

Size: S. Watch: yes, a guide connects a test calendar on an outfitter account. Stop: yes, the guide's own diary is read. Five days: yes, about two, on STORY-001 and STORY-009. One session: yes, it loads what Links lists.

## Problem

The PRD's Problem reads: “Guides keep their real availability in a calendar outside Waypoint and copy it in by hand, so the guide calendar drifts and travellers book seats the guide has already sold or committed elsewhere.” (PRD-001: Problem) [E: prds/PRD-001-guide-calendar-sync.md] A guide's private plans sit in no company system, so the office cannot type them in. [I] Double-bookings cost: “They were 656 of 921 guide cancellations, about seven in ten.” (PRD-001: Problem, How often it goes wrong) [E: prds/PRD-001-guide-calendar-sync.md]

## Acceptance criteria

- [ ] @STORY-012 @AC1 Given a guide on an outfitter account, When they connect their personal calendar from their own login, Then it is connected as their own feed, "A guide may connect more than one feed.", and its busy times apply as Rule 3 sets. (PRD-001: Scope, Connect a feed; row 2; D2; Rule 3) open: OQ1, Q2, STORY-001 OQ3
- [ ] @STORY-012 @AC2 Given that feed, When the outfitter account looks at it, Then it sees that the feed is connected and when it was last read. (PRD-001: Who may change it, row 2; DEC-020 call 16) open: OQ1, Q2
- [ ] @STORY-012 @AC3 Given the office or anyone but the guide, When they try to connect or remove the guide's own feed, Then they see "Only the guide can connect or remove this calendar." and the feed stays as it was. (PRD-001: Who may change it, row 2) open: OQ1, Q2
- [ ] @STORY-012 @AC4 Given the guide's own feed, When the guide removes it from their own login, Then Rule 7 and Scope, Remove a feed apply, as STORY-007 tests them. (PRD-001: Who may change it, row 2; Rule 7; Scope, Remove a feed) open: OQ1, Q2
- [ ] @STORY-012 @AC5 Given a guide on an outfitter account, When they connect their own feed, Then they see the phone-booking ask, with the words STORY-008 OQ1 asks for; a company feed tied to them does not count as connected for the ask. (PRD-001: Scope, Phone bookings go in the guide's own calendar; DEC-020 call 5) open: OQ1, STORY-008 OQ1, STORY-008 OQ2
- [ ] @STORY-012 @AC6 Given a guide on an outfitter account who connected their own feed, When they open the guide calendar, Then they see the same ask, "while one is connected", and not once their last own feed is removed. (PRD-001: Scope, Phone bookings go in the guide's own calendar; DEC-020 call 5) open: OQ1, STORY-008 OQ1, STORY-008 OQ2

## Examples

| ID | AC | Given | When | Then | Source |
|---|---|---|---|---|---|
| E1 | AC1, AC5 | Guide A on an outfitter account, signed in as guide A | Guide A pastes their phone calendar's link | Connected as guide A's own feed; the ask shows. open: OQ1, Q2, STORY-008 OQ1, STORY-008 OQ2, STORY-001 OQ3 | PRD-001: Scope, Connect a feed, row 2, Scope, Phone bookings go in the guide's own calendar; illustrative: the guide and the phone calendar |
| E2 | AC2 | E1's feed, read at 10:00 on Saturday 13 March 2027 | The office looks at guide A's feed | Connected, last read 10:00 Saturday 13 March. open: OQ1, Q2 | PRD-001: row 2; illustrative: the date and time |
| E3 | AC3 | E1's feed | The office tries to remove it | AC3's words; the feed stays. open: OQ1, Q2 | PRD-001: row 2 |
| E4 | AC3 | Guide A, no feed | The office tries to connect guide A's personal calendar | AC3's words; nothing connected. open: OQ1, Q2 | PRD-001: row 2 |
| E5 | AC4 | E1's feed | Guide A removes it | Removed, as STORY-007 tests. open: OQ1, Q2 | PRD-001: row 2, Rule 7 |
| E6 | AC5 | Guide B on an outfitter account, a company feed tied to guide B and no ask shown | Guide B connects their own feed | The ask shows: the tied company feed did not count as connected. open: OQ1, STORY-008 OQ1, STORY-008 OQ2 | PRD-001: Scope, Phone bookings go in the guide's own calendar; DEC-020 call 5; illustrative: guide B |
| E7 | AC1 | E1's feed | Guide A pastes a second calendar's link | Both connected as guide A's own. open: OQ1, Q2 | PRD-001: Scope, Connect a feed; illustrative: the second calendar |
| E8 | AC6 | E1's feed connected | Guide A opens the guide calendar | The ask shows. open: OQ1, STORY-008 OQ1, STORY-008 OQ2 | PRD-001: Scope, Phone bookings go in the guide's own calendar |
| E9 | AC6 | E5's removal done, no other own feed | Guide A opens the guide calendar | No ask. open: OQ1 | PRD-001: Scope, Phone bookings go in the guide's own calendar |

Edges: no time is judged here; the refusal is tried both ways, removing (E3) and connecting (E4), and row 2's words are tested here.

Guide A connects their phone calendar (E1); the office sees it connected and when it was read, but cannot remove it (E2, E3).

## Out of scope

| Thing | Hands off | Where it went |
|---|---|---|
| What an outfitter guide's busy times close | Rule 3, first, second and fourth sentences | STORY-010 (kept: by id, AC1) |
| Undecided departures | Rule 3, third sentence | STORY-009 (kept: by id, AC1) |
| No read before the list | Rule 10 | STORY-009; kept: none |
| The office removing a guide's feed when they leave | Who may change it, row 2, last cell, its exception, the removal | STORY-013; kept: the rest of row 2 (AC1 to AC4) |
| Telling the guide who recorded it | Who may change it, row 2, last cell, its exception, the telling | STORY-018; kept: none |

## Constraints

| Id | Quoted whole | Story's own |
|---|---|---|
| Scope, Connect a feed | “A guide pastes the link to a calendar feed they already keep, from their guide calendar on their own account. On an outfitter account, the office connects the outfitter's own booking-system feed, one per guide, and ties each to that guide (PRD-001 D4); each guide connects only their own personal calendar, from their own login (PRD-001 D2; open: Q10). Connecting is optional, sits outside the listing form and is never needed to list or sell (DEC-002-C5). A guide may connect more than one feed. A link that cannot be read is refused at once, with the reason, and nothing is saved; checking a link this way fetches it once, keeps nothing from it and closes nothing, so on an outfitter account it is not a read under rule 10 (PRD-001 D5). A saved link is kept as a secret (rule 16): nobody sees it in full again, and it is changed by removing the feed and connecting it again (PRD-001 D19).” | the guide's part of the second and the fourth sentence (AC1); Home: STORY-001 |
| Who may change it, row 2 | “Connect or remove a feed for a guide on an outfitter account / the guide, for their own feed, from their own login (PRD-001 D2; open: Q10) / the outfitter account: that a guide's feed is connected and when it was last read / Anyone else trying, the office included, sees "..." and the feed stays as it was. The one exception: when the office records that the guide has left the account, the feed is removed, and the guide is told who recorded it (rule 11, PRD-001 D13)” | Words: AC3; tested here |
| Rule 7 | “Removing a feed deletes every busy time held from it and lifts its blocks.” | Home: STORY-007 |
| Scope, Remove a feed | “The guide removes a feed in one step. Its blocks lift at the next refresh of the guide calendar and every busy time held from it is deleted.” | Home: STORY-007 |
| Scope, Phone bookings go in the guide's own calendar | “When a guide connects a feed, and on the guide calendar while one is connected, Waypoint asks the guide to write phone bookings into their own calendar straight away, so the read sees them. Waypoint adds no place to type a phone booking (DEC-002-C3). Three phone-sale guides already do this. [E: signals/2026-12-14-double-booking-cause-review.md]” | for a guide on an outfitter account (AC5, AC6); Home: STORY-008 |
| Rule 3 | “On an outfitter account, a busy time on a guide's own feed, or on a company feed tied to that guide, applies to every departure that guide leads or is named on (PRD-001 D4). A busy time closes a departure only as the office has chosen for that departure. A departure the office has not chosen for closes when a busy time lands, as a solo guide's does (PRD-001 D3). The office's choice decides whether a busy time closes a departure; it never reopens one that a busy time has closed while the feed still reads busy (rule 5), a feed that cannot be read included (rule 6), and a choice set then is kept, the office is told so, and it applies from the next busy time: to every busy time but those that held the departure closed when it was set, whether a read brings it or an edit moves the departure over it, so only those hold it under rule 5 (PRD-001 D25); when the office switches a departure from keep open to close while a held busy time overlaps it, it closes at once, as an edit does (rule 2) (PRD-001 D53).” | Home: STORY-010 (third sentence: STORY-009) |
| Ruling, Sam Rivera, 2026-12-20, on the phone-booking ask | “No, a tied company feed does not count.” | decisions/DEC-020-prd-001-story-rulings.md, call 5 (AC5, AC6) |
| Ruling, Sam Rivera, 2026-12-20, on the prototype | “Leave the PRD as it is. The prototype station comes back on when its skill ships; until then the stories that the Value test touches say it waits on the prototype.” | decisions/DEC-020-prd-001-story-rulings.md, call 13 (STORY-001 OQ3) |
| Ruling, Sam Rivera, 2026-12-20, on which read is named | “Yes to all eight recommendations as you wrote them.” | decisions/DEC-020-prd-001-story-rulings.md, call 16, accepting "the latest read's own time, whether it worked or not" (AC2) |

## Open questions

| OQ | Label | Question |
|---|---|---|
| OQ1 | owner call by 2027-02-26 (date: Q10's) | PRD-001 Q10: "Do guides on an outfitter account have a login of their own, so they can connect their personal calendar, and can each pilot outfitter's booking system publish a feed per guide?" Sam Rivera answers by asking the two pilot outfitters. Asked here whole; other stories list it as held here. |
| held in STORY-001 OQ1 | none | PRD-001 Q2, which may change row 2 and Rule 7 |
| held in STORY-001 OQ3 | none | The prototype stop: this story waits on it (DEC-020 call 13) |
| held in STORY-008 OQ1 | none | The ask's words |
| held in STORY-008 OQ2 | none | One ask or two |

## Links

- PRD-001: `prds/PRD-001-guide-calendar-sync.md`
- Why: Stages and their tests, the Value row; Order 1
- Problem
- Scope: Connect a feed; Remove a feed; Phone bookings go in the guide's own calendar
- Rules 3, 7 and 10
- Who may change it, row 2
- Decision D2
- Open questions Q2 and Q10, Q10 asked here as OQ1
- Grill record: `prds/PRD-001-grill.md`
- blocked by STORY-001 and STORY-009
- Rulings: `decisions/DEC-020-prd-001-story-rulings.md`, calls 5, 13 and 16

## Build brief (for engineers and coding agents)

The story above outranks this brief wherever the two differ.

**Terms**

- Guide: “A qualified person who lists trips and leads them. May work alone or for an outfitter.” (context/glossary.md)
- Outfitter: “A business with two or more guides, listing under one account. May have an office manager who handles bookings.” (context/glossary.md)
- External calendar: “A calendar the guide keeps outside Waypoint: a phone calendar, a spreadsheet, an outfitter's booking system or a resort roster.” (context/glossary.md)

**Must hold**

- AC1, E1, E7: Scope, Connect a feed; row 2; D2; Rule 3; open: OQ1, Q2, STORY-001 OQ3
- AC2, E2: row 2; DEC-020 call 16; open: OQ1, Q2
- AC3, E3, E4: row 2; open: OQ1, Q2
- AC4, E5: row 2; Rule 7; open: OQ1, Q2
- AC5, E1, E6: Scope, Phone bookings go in the guide's own calendar; DEC-020 call 5; open: OQ1, STORY-008 OQ1, STORY-008 OQ2
- AC6, E8, E9: Scope, Phone bookings go in the guide's own calendar; DEC-020 call 5; open: OQ1, STORY-008 OQ1; AC6, E8, open: STORY-008 OQ2

**Where it lives**

not read from the code: the builder names it. The workspace names no repository.

**Seams**

seam not read from the code: the builder names it.

**First tests**

| Level | Name | Protects | Must reject | Leaves open |
|---|---|---|---|---|
| Unit | STORY-012 AC3: the office sees row 2's words and cannot connect or remove a guide's own feed | AC3, E3, E4 | The office changing the feed, or other words | nothing: the words are checked in full here |
| Unit | STORY-012 AC2: the outfitter sees connected and last read | AC2, E2 | No last read shown to the office | The busy times against departures (STORY-010) |
| Integration | STORY-012 AC4: removing a guide's own feed runs STORY-007's removal | AC4, E5 | The feed kept | Leaving the account (STORY-013, STORY-018) |
| End to end | STORY-012 AC1: a guide on a test outfitter account connects their own calendars and sees the ask, and a tied company feed brings none | AC1, AC5, AC6, E1, E6 to E9 | No feed, a second feed refused, a personal calendar the office connected, an ask for E9 or for E6's tie alone, or none for E1, E6 or E8 | Everything until OQ1 is answered: pending if guides have no login |

**Test data**

Unit and integration tests make their data inside the test from the examples table. The workspace names no test account, so the builder names one for the end-to-end test; using no guide's real calendar is this story's own test-data choice.

**Approvals**

Sam Rivera, the story owner, signs the tests off before building starts. The workspace names no tester, so the owner signs alone.

**Done**

Every test named above passes in the build checks, the owner signs off, both builder rules in the build brief standard hold, and OQ1 is answered; if guides have no login of their own, this story goes back to Sam Rivera before it is built; Q2's answer is in the tags of AC1 to AC4; STORY-001 OQ3's stop is cleared: the Value test has run. Then the hand-off note.

**Hands off**

- STORY-010: Rule 3, first, second and fourth sentences
- STORY-009: Rule 3, third sentence
- STORY-009: Rule 10
- STORY-013: row 2, its exception, the removal
- STORY-018: row 2, its exception, the telling

## Change log

- 2027-03-08: superseded by PRD-002 (DEC-058), on Sam Rivera's yes in RUN-2027-03-08-1. Status, links, the note under the title and this line are the only changes.

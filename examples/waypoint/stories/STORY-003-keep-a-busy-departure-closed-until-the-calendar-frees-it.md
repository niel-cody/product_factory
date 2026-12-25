---
id: STORY-003
type: story
title: Keep a busy departure closed until the calendar frees it
status: superseded
station: stories
owner: Sam Rivera
links: [PRD-001, STORY-001, PRD-002, DEC-058]
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, context/glossary.md, decisions/DEC-020-prd-001-story-rulings.md]
updated: 2027-03-08
graded: none
light: amber
---

# Keep a busy departure closed until the calendar frees it

> Superseded on 2027-03-08 by [PRD-002](../prds/PRD-002-calendar-sync-for-solo-guides.md), release 1 for solo guides only (DEC-058). Kept as written, as notes for the second release.

## Story

As PER-001, when a busy time in my own calendar ends or moves, I want the departure back on sale by itself, so that I manage my days in one place.

Size: S. Watch: yes, deleting a test busy time reopens a departure. Stop: yes, the read now closes and reopens. Five days: yes, about two, on STORY-001's read. One session: yes, it loads what Links lists.

## Problem

Five of six guides interviewed copy their real availability into Waypoint by hand (PRD-001: Problem). [E: prds/PRD-001-guide-calendar-sync.md] Reopening in Waypoint too means two calendars again, and drift sells taken seats. [I]

## Acceptance criteria

- [ ] @STORY-003 @AC1 Given a solo guide's own departure a busy time closed, and closed by nothing else, When "the busy time ends or is removed in the external calendar", Then it opens again at the next read that works. (PRD-001: Scope, Block for a solo guide; Rule 6; Rule 2)
- [ ] @STORY-003 @AC2 Given a solo guide's own departure a busy time closed and the guide also closed by hand, When the busy time goes, Then it stays closed until reopened by hand. (PRD-001: Scope, Block for a solo guide; DEC-020 call 2)
- [ ] @STORY-003 @AC3 Given a solo guide's own departure a busy time closed and still busy in a connected feed, closed by hand or not, When the guide tries to reopen it in Waypoint, Then they see "This time is busy in your connected calendar. Change it there and Waypoint opens it at the next read." and the departure stays closed; a hand close stays after the refusal. (PRD-001: Rule 5; Who may change it, row 4; D60; DEC-020 calls 2 and 15)
- [ ] @STORY-003 @AC4 Given a busy time moved from one of a solo guide's own departures to another, the first closed by nothing else, When the next read works, Then the first opens and the second closes. (PRD-001: Scope, Block for a solo guide; Rule 2)
- [ ] @STORY-003 @AC5 Given a solo guide's own departure closed by two busy times, When one is removed, Then it stays closed. (PRD-001: Rule 2)
- [ ] @STORY-003 @AC6 Given a solo guide's own departure closed both by a busy time and by hand, When, the busy time gone, the guide reopens it by hand, Then it opens. (PRD-001: Scope, Block for a solo guide; DEC-020 call 2)
- [ ] @STORY-003 @AC7 Given a solo guide's own departure a time marked tentative closed, not by hand, When the guide tries to reopen it, or a read runs, Then AC3 holds until "it leaves the feed or a read shows it free", and then AC1 holds. (PRD-001: Rule 5, second sentence; Rule 2, fourth sentence; Scope, Block for a solo guide) open: STORY-006 OQ1

## Examples

| ID | AC | Given | When | Then | Source |
|---|---|---|---|---|---|
| E1 | AC1 | Departure Saturday 13 March 2027, 09:00 start, 4-hour trip, so to 13:00; closed by busy 10:00 to 11:00 | The guide deletes the busy time; the next read works | Open again | PRD-001: Scope, Block for a solo guide; illustrative: the date, the 09:00 start and the 4-hour length; calculated: 09:00 + 4 hours = 13:00; illustrative: the busy times |
| E2 | AC1 | E1's departure, closed by busy 08:00 to 10:00 | The guide cuts it to 08:00 to 09:00; the next read works | Open again: the times only meet | PRD-001: Scope, Block for a solo guide, Rule 2; illustrative: the times |
| E3 | AC2 | E1's departure, closed by busy 10:00 to 11:00 and by hand | The busy time is deleted; the next read | Stays closed until the guide reopens it by hand | PRD-001: Scope, Block for a solo guide; DEC-020 call 2; illustrative: the times |
| E4 | AC3 | E1's departure, closed by hand too, busy time still in the feed | The guide presses reopen | AC3's words; stays closed | PRD-001: Rule 5, row 4; DEC-020 calls 2 and 15; copied: the departure, from E1 |
| E5 | AC4 | E1's busy time moved to Sunday 14 March, 10:00 to 11:00, over a Sunday departure like E1's | The next read works | Saturday open, Sunday closed | PRD-001: Scope, Block for a solo guide, Rule 2; illustrative: the date and times |
| E6 | AC5 | E1's departure, closed by busy 10:00 to 11:00 and 12:00 to 12:30 | The 10:00 time is deleted; the next read | Stays closed by 12:00 to 12:30 | PRD-001: Rule 2; illustrative: the times |
| E7 | AC6 | E3's departure, busy time gone | The guide reopens it by hand | Open | PRD-001: Scope, Block for a solo guide; DEC-020 call 2; copied: the departure, from E3 |
| E8 | AC3 | E1's departure, not closed by hand, busy time still in the feed | The guide presses reopen | AC3's words; stays closed | PRD-001: Rule 5, row 4; copied: the departure, from E1 |
| E9 | AC7 | E1's departure, closed by a time marked tentative 10:00 to 11:00, not by hand | The guide presses reopen | AC3's words; stays closed. open: STORY-006 OQ1 | PRD-001: Rule 5, Rule 2; illustrative: the times |
| E10 | AC7 | E9's departure | A read that works shows 10:00 to 11:00 free | Open again. open: STORY-006 OQ1 | PRD-001: Rule 5, Scope, Block for a solo guide; copied: 10:00 to 11:00, from E9, itself illustrative |

Edges: E2 ends at the minute; the rest are STORY-002's, as reopening uses the same overlap; an edit's, STORY-021's.

A client moved from Saturday to Sunday: Saturday sells again, Sunday stops (E5).

## Out of scope

| Thing | Hands off | Where it went |
|---|---|---|
| Failed reads | Rule 6, first sentence | STORY-006; kept: (“until a read works again”: AC1) |
| Office | Rule 5, the office's words; Who may change it, row 4, the office's parts | STORY-010; kept: (the guide's words and parts: AC3, AC7) |
| Outfitters | Rule 3, first, second and fourth sentences, but the fourth's switch clause | STORY-010; kept: none |
| Switch | Rule 3, fourth sentence, its switch clause | STORY-021; kept: none |
| Undecided | Rule 3, third sentence | STORY-009; kept: none |
| Hand closes | Rule 13 | STORY-014; kept: none |
| Both closes | Rule 5, sixth sentence | STORY-014; kept: none |
| Edges | Rule 2, the multi-day clause of its second sentence, the fourth sentence's all-day words and its fifth to seventh sentences | STORY-002; kept: (the first sentence: AC1, AC4, AC5; the first clauses of the second and third: AC4, E1, E5; the fourth's tentative and minute clauses: AC7, E2) |
| Edits | Rule 2, third sentence, after its first clause | STORY-021; kept: none |
| Held seats | Rule 4, second sentence, its clause on a hold still running at the reopen | STORY-015; kept: none |
| Sold seats | Scope, Block for a solo guide, third sentence | STORY-004; kept: none |

## Constraints

| Id | Quoted whole | Story's own |
|---|---|---|
| Scope, Block for a solo guide | “On a guide's own departures, a busy time closes every departure whose time it overlaps, and only those. A departure runs from its start time for the trip's length, and a multi-day departure to the end of its last date; travel to the meeting point is the guide's to block in their own calendar (PRD-001 D1). Seats already sold stay sold. When the busy time ends or is removed in the external calendar, the departure opens again at the next read, unless the guide closed it by hand.” | fourth sentence; Home: STORY-001 for the first sentence and the second's first clause; the second's multi-day and travel clauses: STORY-002; third sentence: STORY-004 |
| Rule 2 | “A busy time on a solo guide's feed closes a departure if and only if their times overlap. A departure runs from its start time for the trip's length, and a multi-day departure runs to the end of its last date (PRD-001 D1). A departure that ends before the busy time starts, or starts after it ends, is not closed by it; when a departure's date, start time, length or meeting point is edited, overlap is judged again at once against the busy times already held, to close it and to lift the close of a busy time it no longer overlaps, on an outfitter departure as the office has chosen (rule 3) (PRD-001 D20); when an edit moves a departure clear of a busy time held from a feed that cannot be read, the departure stays closed until a read works (PRD-001 D50). A time marked busy or tentative closes a departure, all-day times included; a busy time that ends the minute a departure starts, or starts the minute it ends, does not overlap it (PRD-001 D7). Overlap is judged on real moments, and an all-day busy time covers that date in the departure's local time (PRD-001 D11). A busy time with no time zone of its own is read in the departure's local time, as an all-day time is, and a departure's local time is the time zone of its meeting point (PRD-001 D17). Travel to the meeting point is not part of the departure; the guide blocks it in their own calendar.” | Home: STORY-002; the third sentence's edit: STORY-021 |
| Rule 5 | “While a departure that a busy time closed is still busy in a connected feed, nobody can reopen it in Waypoint, the office included. A time marked tentative counts as busy for this rule until it leaves the feed or a read shows it free. The guide sees: "..." The office sees: "..." The departure stays closed. On an outfitter departure also closed by hand (rule 13), the guide whose calendar holds the time also sees "..." and the office also sees "..." (PRD-001 D60)” | Words: AC3, the guide's; the office's: STORY-010 AC6; tentative (AC7) (sixth sentence: STORY-014); Home: this story |
| Rule 6 | “While a feed stays connected and cannot be read, nothing it blocked reopens until a read works again. Removing it is covered by rule 7. When an outfitter's company feed cannot be read, the office and the guide it is tied to are told. The guide's message says the office has been told, and that meanwhile the guide can close a departure by hand (PRD-001 D10).” | first sentence (AC1); Home: STORY-006 for the first sentence; the second: STORY-007; the third and fourth: STORY-017 |
| Who may change it, row 4 | “Reopen a departure closed by a busy time / nobody in Waypoint while the time is busy in the feed (rule 5), the office included / the guide; on an outfitter account, the office / The guide sees the guide's words in rule 5 and the office sees the office's words in rule 5; the departure stays closed” | the guide's parts |
| Ruling, Sam Rivera, 2026-12-20, on a departure closed both ways | “Yes, as you recommend: each close lifts only by its own route, and Rule 5's words show while the time is busy.” | decisions/DEC-020-prd-001-story-rulings.md, call 2 (AC2, AC3, AC6) |
| Ruling, Sam Rivera, 2026-12-20, on a refused reopen | “Yes to all eight recommendations as you wrote them.” | decisions/DEC-020-prd-001-story-rulings.md, call 15, accepting "the close stays until the guide reopens by hand" (AC3) |

## Open questions

| OQ | Label | Question |
|---|---|---|
| held in STORY-006 OQ1 | none | PRD-001 Q3 |

## Links

- PRD-001: `prds/PRD-001-guide-calendar-sync.md`
- Problem
- Scope: Block for a solo guide
- Rules 2, 3, 4, 5, 6 and 13
- Who may change it, row 4
- Decisions D7 and D60
- Order 2
- Open question Q3, held in STORY-006 OQ1
- Grill record: `prds/PRD-001-grill.md`
- blocked by STORY-001
- Rulings: `decisions/DEC-020-prd-001-story-rulings.md`, calls 2 and 15

## Build brief (for engineers and coding agents)

The story above outranks this brief wherever the two differ.

**Terms**

- Departure: “One run of a trip on a set date (or dates, for multi-day trips), with a start time and a meeting point.” (context/glossary.md)
- Block: “A date or time closed in the guide calendar: marked by hand, by the guide or, on an outfitter account, by the office; or closed by a busy time from a connected feed. Each lifts only by its own route.” (context/glossary.md)
- External calendar: “A calendar the guide keeps outside Waypoint: a phone calendar, a spreadsheet, an outfitter's booking system or a resort roster.” (context/glossary.md)
- Next read: the read after the change; how often reads run is PRD-001 Q3's, through the engineering estimate (the story's own definition)

**Must hold**

- AC1, E1, E2: Scope, Block for a solo guide; Rule 6; Rule 2
- AC2, E3: Scope, Block for a solo guide; DEC-020 call 2
- AC3, E4, E8: Rule 5; row 4; DEC-020 calls 2 and 15
- AC4, E5: Scope, Block for a solo guide; Rule 2
- AC5, E6: Rule 2
- AC6, E7: Scope, Block for a solo guide; DEC-020 call 2
- AC7, E9, E10: Rule 5, second sentence; Rule 2; Scope, Block for a solo guide; open: STORY-006 OQ1

**Where it lives**

not read from the code: the builder names it. The workspace names no repository.

**Seams**

seam not read from the code: the builder names it.

**First tests**

| Level | Name | Protects | Must reject | Leaves open |
|---|---|---|---|---|
| Unit | STORY-003 AC1: a deleted busy time, or a tentative time shown free, reopens the departure | AC1, AC7, E1, E9, E10 | E1 or E10 left closed, or E9 reopened | How often reads run (PRD-001 Q3) |
| Unit | STORY-003 AC1: a busy time cut back to the minute reopens it | AC1, E2 | Meeting at 09:00 keeps it closed | The other edges (STORY-002) |
| Unit | STORY-003 AC2: a hand-closed departure stays closed until the guide reopens it | AC2, AC6, E3, E4, E7 | The read reopens it, or the hand close lifted by the refusal | nothing: DEC-020 call 15 rules the refused reopen |
| Unit | STORY-003 AC5: a second busy time keeps it closed | AC5, E6 | E6 reopened | nothing: two times, one departure |
| Integration | STORY-003 AC4: a moved busy time reopens Saturday and closes Sunday in one read | AC4, E5 | Either day left as it was | What the guide sees (the end-to-end test) |
| End to end | STORY-003 AC3: a guide cannot reopen a busy departure, then frees it in a test calendar and it reopens | AC1, AC3, E1, E8 | Reopened while busy, other words, or closed once freed | The edges, which the unit tests hold |

**Test data**

Unit and integration tests make their data inside the test from the examples table. The workspace names no test account, so the builder names one for the end-to-end test; using no guide's real calendar is this story's own test-data choice.

**Approvals**

Sam Rivera, the story owner, signs the tests off before building starts. The workspace names no tester, so the owner signs alone.

**Done**

Every test named above passes in the build checks, the owner signs off, both builder rules in the build brief standard hold, and DEC-020 call 2 holds in AC2, AC3 and AC6, and call 15 in AC3, with their tests. Then the hand-off note.

**Hands off**

As Out of scope, line for line:

- STORY-006: Rule 6, first sentence
- STORY-010: Rule 5, the office's words; row 4, the office's parts
- STORY-010: Rule 3, first, second and fourth sentences, but the fourth's switch clause
- STORY-021: Rule 3, fourth sentence, its switch clause
- STORY-009: Rule 3, third sentence
- STORY-014: Rule 13
- STORY-014: Rule 5, sixth sentence
- STORY-002: Rule 2, the multi-day clause of its second sentence, the fourth sentence's all-day words and its fifth to seventh sentences
- STORY-021: Rule 2, third sentence, after its first clause
- STORY-015: Rule 4, second sentence, its clause on a hold still running at the reopen
- STORY-004: Scope, Block for a solo guide, third sentence

## Change log

- 2027-03-08: superseded by PRD-002 (DEC-058), on Sam Rivera's yes in RUN-2027-03-08-1. Status, links, the note under the title and this line are the only changes.
- 2026-12-22 · the glossary's Block entry, in the brief's Terms, re-quoted word for word from `context/glossary.md` as it stands. No criterion, example or test changes.
- 2026-12-22 · Source check round 2 fixes (RUN-2026-12-22-22): AC1 and AC6 keep every condition of the sentences they cite; the D55 clause and Rule 2's edit clause name their homes.
- 2026-12-22 · Round 3 (RUN-2026-12-22-22): Rule 5 re-quoted after grill session 9; its sixth sentence points to STORY-014.
- 2026-12-22 · Source check round 4 fixes (RUN-2026-12-22-22): the Edges hand-off, the Block and Rule 2 and 6 homes fixed; switch and both-closes lines added; AC3 cites D60.

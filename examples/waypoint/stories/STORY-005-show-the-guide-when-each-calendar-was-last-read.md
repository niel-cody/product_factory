---
id: STORY-005
type: story
title: Show the guide when each calendar was last read
status: superseded
station: stories
owner: Sam Rivera
links: [PRD-001, STORY-001, PRD-002, DEC-058]
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, context/glossary.md, decisions/DEC-020-prd-001-story-rulings.md]
updated: 2027-03-08
graded: none
light: amber
---

# Show the guide when each calendar was last read

> Superseded on 2027-03-08 by [PRD-002](../prds/PRD-002-calendar-sync-for-solo-guides.md), release 1 for solo guides only (DEC-058). Kept as written, as notes for the second release.

## Story

As PER-001, I want to see when each connected calendar was last read and whether the read worked, so that I know which closed dates I can trust.

Size: S. Watch: yes, the guide calendar shows each feed's last read. Stop: yes, the guide can check the read. Five days: yes, about two, on STORY-001's read. One session: yes, it loads what Links lists.

## Problem

The PRD's Problem reads: “Guides keep their real availability in a calendar outside Waypoint and copy it in by hand, so the guide calendar drifts and travellers book seats the guide has already sold or committed elsewhere.” (PRD-001: Problem) [E: prds/PRD-001-guide-calendar-sync.md] A guide who cannot see whether a read worked checks every date by hand again. [I]

## Acceptance criteria

- [ ] @STORY-005 @AC1 Given a guide's feeds, each read at least once, When they open the guide calendar, Then each feed shows "when it was last read and whether that read worked". (PRD-001: Scope, Show the read's state; DEC-020 call 16) open: Q10, for an outfitter guide only
- [ ] @STORY-005 @AC2 Given a date a busy time closed, When the guide looks at it, Then it reads "Busy (connected calendar)". (PRD-001: Scope, Show the read's state)
- [ ] @STORY-005 @AC3 Given a feed whose latest read failed, When the guide opens the guide calendar, Then that feed shows at once that read's time and that it did not work; telling the guide is STORY-006 AC3's. (PRD-001: Scope, Show the read's state; DEC-020 calls 3 and 16) open: Q10, for an outfitter guide only
- [ ] @STORY-005 @AC4 Given any feed, When anyone tries to edit a busy time it holds, Then they cannot: "they are read, not edited". (PRD-001: Who may change it, row 5)
- [ ] @STORY-005 @AC5 Given a guide's own feeds, When they look at them, Then they see the busy times each holds, "for their own feeds". (PRD-001: Who may change it, row 5) open: Q10, for an outfitter guide only
- [ ] @STORY-005 @AC6 Given a date a guide's busy time closed, When a support agent or another guide looks at that date, Then they see only AC2's words. (PRD-001: Who may change it, row 5) open: Q10, for an outfitter guide only
- [ ] @STORY-005 @AC7 Given a connected feed on a guide's own account, When a support agent looks, Then they see "that a feed is connected and when it was last read". (PRD-001: Who may change it, row 1; DEC-020 call 16)
- [ ] @STORY-005 @AC8 Given a feed whose "last read that worked held busy times with no time zone of their own", When the guide opens the guide calendar, Then it shows "Some busy times in this calendar have no time zone. Waypoint reads them in each departure's own local time, the time zone where it meets." (PRD-001: Scope, Show the read's state; D23) open: Q10, for an outfitter guide only

## Examples

| ID | AC | Given | When | Then | Source |
|---|---|---|---|---|---|
| E1 | AC1 | One feed, read at 10:00 on Saturday 13 March 2027, read worked | The guide opens the guide calendar | 10:00 Saturday 13 March, read worked | PRD-001: Scope, Show the read's state; illustrative: the date, the time and the outcome |
| E2 | AC1, AC3 | Two feeds: one read at 10:00 that worked; one whose 10:00 read failed | The guide opens the guide calendar | The first as E1; the second shows 10:00 and that the read did not work, at once | PRD-001: Scope, Show the read's state; illustrative: the times and outcomes |
| E3 | AC2 | Saturday 13 March departure closed by busy 10:00 to 11:00 | The guide looks at Saturday | AC2's words | PRD-001: Scope, Show the read's state; illustrative: the date and times |
| E4 | AC4, AC5 | E3's feed | The guide opens it and tries to change the busy time | 10:00 to 11:00 listed; the change is refused | PRD-001: row 5; illustrative: the times, from E3 |
| E5 | AC6 | E3's date | A support agent looks at Saturday | AC2's words only; 10:00 to 11:00 not shown | PRD-001: row 5; illustrative: the times, from E3 |
| E6 | AC7 | E1's feed, on a guide's own account | A support agent looks at the guide's feeds | Connected; last read 10:00 Saturday 13 March | PRD-001: row 1; illustrative: the time, from E1 |
| E7 | AC8 | One feed, whose 10:00 read on Saturday 13 March 2027 worked and held a busy time 09:00 to 12:00 on Sunday 14 March with no time zone of its own | The guide opens the guide calendar | The feed shows AC8's words beside its last read; a feed whose last read that worked held no such time shows no such line | PRD-001: Scope, Show the read's state, D23; illustrative: the dates and times |
| E8 | AC8 | E7's feed, whose next read at 11:00 failed | The guide opens the guide calendar | The feed still shows AC8's words, from the 10:00 read that worked, beside the 11:00 read that failed | PRD-001: Scope, Show the read's state, D23; DEC-020 call 16; illustrative: the 11:00 time |

Edges: no time is judged here; one feed E1, two E2, a failed read E2, a zone-less time E7, a failed read after it E8. A feed never read has no case, the story's own reading, since an unreadable link is refused (STORY-001 AC3). A waiting outfitter feed is STORY-009's.

A guide with a phone calendar and a resort roster sees the roster's 10:00 read failed (E2), so they check only the roster's dates by hand.

## Out of scope

| Thing | Hands off | Where it went |
|---|---|---|
| Feeds waiting for the office | Rule 10 | STORY-009; kept: none |
| Telling the guide a feed failed | Scope, When a feed breaks, first and second sentences | STORY-006; kept: none |
| A company feed that breaks | Scope, When a feed breaks, third sentence | STORY-017; kept: none |
| The office's view | Who may change it, row 5, middle-right cell, the outfitter account's part | STORY-010; kept: none |
| What travellers see | Who may change it, row 5, its last sentence | STORY-015; kept: none |
| What is stored | Rule 1 | STORY-001; kept: none |
| The office's view of a guide's feed | Who may change it, row 2, middle cell | STORY-012; kept: none |
| Guides' view of the company feed | Who may change it, row 6, middle cell | STORY-011; kept: none |

## Constraints

| Id | Quoted whole | Story's own |
|---|---|---|
| Scope, Show the read's state | “On the guide calendar, each feed shows when it was last read and whether that read worked. A feed whose last read that worked held busy times with no time zone of their own also says: "..." (PRD-001 D23). Closed dates read "...".” | Words: AC2 and AC8; tested here |
| Who may change it, row 5 | “See the busy times a feed holds / nobody: they are read, not edited / the guide, for their own feeds; the outfitter account, for its guides' feeds against its departures / Support agents and other guides see only "..." on closed dates. Travellers see the seat as unavailable” | Words: AC2; tested here |
| Who may change it, row 1 | “Connect or remove a feed on a guide's own account / the guide, for their own account / support agents: that a feed is connected and when it was last read / Anyone else trying sees "..." and the feed stays as it was” | its middle cell; Home: STORY-001 for the rest |
| Ruling, Sam Rivera, 2026-12-20, on a failed read | “Yes: a failed read shows at once on the calendar; the notice waits on Q3.” | decisions/DEC-020-prd-001-story-rulings.md, call 3: rules the clash between Scope, Show the read's state and Scope, When a feed breaks (AC3) |
| Ruling, Sam Rivera, 2026-12-20, on which read is named | “Yes to all eight recommendations as you wrote them.” | decisions/DEC-020-prd-001-story-rulings.md, call 16, accepting "the latest read's own time, whether it worked or not" (AC3, AC7) |

## Open questions

| OQ | Label | Question |
|---|---|---|
| held in STORY-012 OQ1 | none | PRD-001 Q10, for an outfitter guide's own view, as Q10's Blocks cell holds "personal calendars on outfitter accounts in the pilot, which wait if not"; a solo guide does not wait |

## Links

- PRD-001: `prds/PRD-001-guide-calendar-sync.md`
- Problem
- Scope: Show the read's state; When a feed breaks
- Rules 1 and 10; Decision D23; Open question Q10, held in STORY-012 OQ1
- Who may change it, rows 1, 2, 5 and 6
- Order 2
- Grill record: `prds/PRD-001-grill.md`
- blocked by STORY-001
- Rulings: `decisions/DEC-020-prd-001-story-rulings.md`, calls 3 and 16

## Build brief (for engineers and coding agents)

The story above outranks this brief wherever the two differ.

**Terms**

- Guide calendar: “The calendar inside Waypoint where a guide opens departures and blocks dates. Today it is set by hand.” (context/glossary.md)
- External calendar: “A calendar the guide keeps outside Waypoint: a phone calendar, a spreadsheet, an outfitter's booking system or a resort roster.” (context/glossary.md)
- Last read: the latest read's own time, worked or not (DEC-020 call 16)

**Must hold**

- AC1, E1, E2: Scope, Show the read's state; DEC-020 call 16; open: Q10
- AC2, E3: Scope, Show the read's state
- AC3, E2: Scope, Show the read's state; DEC-020 calls 3 and 16; open: Q10
- AC4, AC5, E4: row 5
- AC6, E5: row 5
- AC7, E6: row 1; DEC-020 call 16
- AC8, E7, E8: Scope, Show the read's state; D23; open: Q10

**Where it lives**

not read from the code: the builder names it. The workspace names no repository.

**Seams**

seam not read from the code: the builder names it.

**First tests**

| Level | Name | Protects | Must reject | Leaves open |
|---|---|---|---|---|
| Unit | STORY-005 AC1: each read feed carries its last read time and outcome | AC1, E1, E2 | A read feed with no time, or one feed's time on another | Feeds not yet read (STORY-009) |
| Unit | STORY-005 AC3: a failed read shows its own time and that it failed | AC3, E2 | The failure hidden | When the guide is told (STORY-006 OQ1) |
| Unit | STORY-005 AC4: no one can edit a busy time | AC4, E4 | Any change accepted, from anyone | nothing: the check tries every role |
| Unit | STORY-005 AC8: a feed whose last read that worked held a busy time with no time zone carries the zone line, even after a read that failed | AC8, E7, E8 | The line missing for E7, other words, the line on a feed whose last read that worked held no such time, or the line dropped for E8 | How such a time is judged (STORY-002, rule 2); a zone setting for each feed, which waits on Q3 (PRD-001 D23) |
| Integration | STORY-005 AC6: support and other guides get the words only | AC6, AC7, E5, E6 | A busy time in their view, or the last read hidden from support | The office's view (STORY-010) |
| End to end | STORY-005 AC2: a guide connects a test calendar and sees its last read and "Busy (connected calendar)" | AC1, AC2, AC5, E1, E3, E4 | Other words, no last read, or the times hidden from the guide | The failed read, which the unit tests hold |

**Test data**

Unit and integration tests make their data inside the test from the examples table. The workspace names no test account, so the builder names one for the end-to-end test; using no guide's real calendar is this story's own test-data choice.

**Approvals**

Sam Rivera, the story owner, signs the tests off before building starts. The workspace names no tester, so the owner signs alone.

**Done**

Every test named above passes in the build checks, the owner signs off, both builder rules in the build brief standard hold, and DEC-020 calls 3 and 16, quoted in Constraints, hold in AC3 and AC7 and their tests. Then the hand-off note.

**Hands off**

- STORY-009: Rule 10
- STORY-006: Scope, When a feed breaks, first and second sentences
- STORY-010: row 5, the outfitter account's part
- STORY-015: row 5, last sentence
- STORY-001: Rule 1
- STORY-017: Scope, When a feed breaks, third sentence
- STORY-012: row 2, middle cell
- STORY-011: row 6, middle cell

## Change log

- 2027-03-08: superseded by PRD-002 (DEC-058), on Sam Rivera's yes in RUN-2027-03-08-1. Status, links, the note under the title and this line are the only changes.

---
id: STORY-017
type: story
title: Tell the office when a company feed stops being read
status: superseded
station: stories
owner: Sam Rivera
links: [PRD-001, STORY-011, PRD-002, DEC-058]
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, context/glossary.md, decisions/DEC-020-prd-001-story-rulings.md]
updated: 2027-03-08
graded: none
light: amber
---

# Tell the office when a company feed stops being read

> Superseded on 2027-03-08 by [PRD-002](../prds/PRD-002-calendar-sync-for-solo-guides.md), release 1 for solo guides only (DEC-058). Kept as written, as notes for the second release.

## Story

As PER-002, the outfitter's booking manager, I want to be told when our company feed is not being read, because it is tied to nobody or cannot be read, so that I can tie it again or fix it.

Size: S. Watch: yes, an untied or broken test feed tells the office. Stop: yes, the office knows when the read stops. Five days: yes, about two, on STORY-011. One session: yes, it loads what Links lists.

## Problem

The office manager interviewed "keeps the company's own booking system as the master" (PRD-001: Users). [E: prds/PRD-001-guide-calendar-sync.md] A company feed that silently stops being read leaves its guides unprotected: its new bookings can be sold again on Waypoint. [I]

## Acceptance criteria

- [ ] @STORY-017 @AC1 Given a company feed tied to a guide, failing or not, When it becomes tied to no guide, Then it "is not read, and every busy time held from it is deleted, until the office ties it to a guide again", "The office is told the feed is untied", and its blocks lift at the next refresh; other closes stay (STORY-007 AC4, AC5; STORY-013 AC2). (PRD-001: Rule 12; D14; Rule 11; DEC-020 calls 4, 22 and 27) open: OQ1, Q10, Q2
- [ ] @STORY-017 @AC2 Given a tied company feed that keeps failing, When the time the estimate sets for telling the guide has passed, Then the office and the tied guide are told; the office's timing is the story's own reading. (PRD-001: Rule 6; Scope, When a feed breaks; D10) open: STORY-006 OQ1, OQ2, Q10
- [ ] @STORY-017 @AC3 Given that failure, When the tied guide's message shows, Then the guide is told "that the feed failed and when it was last read", and that the office has been told and that meanwhile they can close a departure by hand. (PRD-001: Scope, When a feed breaks, first and third sentences; Rule 6; D10; Rule 13; DEC-020 call 16) open: STORY-006 OQ1, STORY-006 OQ2, OQ2, Q10
- [ ] @STORY-017 @AC4 Given a company feed connected but never tied, When a read would run, Then it is not read and holds no busy time, with no untied notice (STORY-011 AC1). (PRD-001: Rule 12; D14; DEC-020 call 29) open: Q10
- [ ] @STORY-017 @AC5 Given a company feed untied as in AC1, When the office ties it to a guide again, Then it is read from the next read. (PRD-001: Rule 12; Who may change it, row 7) open: Q10

## Examples

| ID | AC | Given | When | Then | Source |
|---|---|---|---|---|---|
| E1 | AC1 | A company feed tied to guide A, holding busy 14:00 to 15:00 | Guide A leaves the account, which unties it (Rule 11) | 14:00 to 15:00 deleted; its block lifts at the next refresh; the office is told; no later read. open: OQ1, Q10, Q2 | PRD-001: Rule 12, Rule 11; DEC-020 calls 22 and 27; illustrative: guide A and the times |
| E2 | AC5 | E1's feed | The office ties it to guide B | Read again from the next read. open: Q10 | PRD-001: Rule 12, row 7; illustrative: guide B |
| E3 | AC2 | A company feed tied to guide A, failing past the time the estimate sets | The next read fails | The office and guide A are told. open: STORY-006 OQ1, OQ2, Q10 | PRD-001: Rule 6, D10; Scope, When a feed breaks; illustrative: guide A |
| E4 | AC3 | E3's failure | Guide A opens the message | Scope's telling and Rule 6's two points (AC3). open: STORY-006 OQ1, STORY-006 OQ2, OQ2, Q10 | PRD-001: Scope, When a feed breaks, first and third sentences; Rule 6; D10; DEC-020 call 16 |
| E5 | AC1 | A company feed tied to guide A, failing since Friday, holding busy 14:00 to 15:00 from its last good read | Guide A leaves the account, which unties it (Rule 11) | 14:00 to 15:00 deleted; its block lifts at the next refresh, though reads were failing; the office is told. open: OQ1, Q10, Q2 | PRD-001: Rule 12, Rule 11; DEC-020 calls 4, 22 and 27; illustrative: guide A, the day and times |
| E6 | AC4 | A company feed the office has just connected, tied to nobody | The next read time | Not read; nothing held; no untied notice. open: Q10 | PRD-001: Rule 12; DEC-020 call 29; STORY-011 AC1 |

Edges: no time is judged here; untied E1, untied while failing E5, tied again E2, tied and failing E3, never tied E6.

Guide A's company feed breaks on Friday; once the set time passes, the office and guide A hear (E3, E4).

## Out of scope

| Thing | Hands off | Where it went |
|---|---|---|
| Blocks held | Rule 6, first sentence | STORY-006; kept: (its third and fourth sentences: AC2, AC3) |
| Removal | Rule 6, second sentence | STORY-007; kept: none |
| Broken feeds | Scope, When a feed breaks, first two sentences | STORY-006; kept: (the telling and timing for a company feed's guide: AC2, AC3, E3, E4) |
| Hand closes | Rule 13 | STORY-014; kept: by id (AC3) |
| Tying a feed | Who may change it, row 7 | STORY-011 (kept: by id, AC5, E2) |
| Pilot counts | Rule 14, fourth sentence | STORY-019; kept: none |

## Constraints

| Id | Quoted whole | Story's own |
|---|---|---|
| Rule 12 | “A company feed tied to no guide is not read, and every busy time held from it is deleted, until the office ties it to a guide again. The office is told the feed is untied (PRD-001 D14).” | none |
| Rule 11 | “When a guide leaves an outfitter account, their feed on that account is removed, any company feed tied to them is untied, and every busy time held for them is deleted, as rule 7 does. A departure that still names that guide closes to new bookings until the office names another guide in that guide's place, and only that lifts the close (PRD-001 D41); a checkout already started when it closes completes and its booking stands, with no new notice to the office (PRD-001 D22), and shows on the office's list as a clash, marked as made after the close (PRD-001 D35), and paying for a seat held before it closes is a new booking, which the closed departure refuses, while the held seat shows on the office's list as a clash and Waypoint does not tell the traveller it was held for: the office does (PRD-001 D21, D38); a seat held before it closes whose 48 hours have not run out when the departure opens again, after another guide is named, can be paid for, as a new booking on an open departure (PRD-001 D55). The office's list shows it as closed for that reason, orders its held seats and bookings by whichever deadline comes first, a hold's end or a balance date, with the deadline on each row, and asks the office to tell the travellers whose bookings were made after the close when it names a guide, and the reminder after two working days covers it too (PRD-001 D9, D12, D35, D38, D44). Either the guide, from their own login, or the office records that the guide has left. When the office records it, the guide is sent a message saying so and who recorded it; when the guide records it, the office is sent a message at once, with the departures it closed and the bookings on them (PRD-001 D13, D48; open: Q10).” | its untying (E1, E5) and second sentence (AC1); Home: STORY-013 |
| Rule 6 | “While a feed stays connected and cannot be read, nothing it blocked reopens until a read works again. Removing it is covered by rule 7. When an outfitter's company feed cannot be read, the office and the guide it is tied to are told. The guide's message says the office has been told, and that meanwhile the guide can close a departure by hand (PRD-001 D10).” | third and fourth sentences; Home: STORY-006 for the first; STORY-007 for the second |
| Scope, When a feed breaks | “If a feed cannot be read, the busy times from its last good read stay blocked, the guide is told that the feed failed and when it was last read, and nothing reopens until a read works again. How long before the guide is told is set by the engineering estimate (Q3). For a company feed, the office and the guide it is tied to are told, and the guide's message says the office has been told and that meanwhile they can close a departure by hand (PRD-001 D10).” | a company feed guide's telling, timing and message (AC2, AC3); office timing: the story's own; Home: STORY-006 |
| Rule 13 | “On an outfitter account, a guide named on a departure may close it by hand, from their own login; only the office reopens a departure closed by hand (PRD-001 D16; open: Q10).” | Home: STORY-014 |
| Ruling, Sam Rivera, 2026-12-20, on a broken feed that is untied | “Yes, Rule 12 wins: untying deletes the busy times.” | decisions/DEC-020-prd-001-story-rulings.md, call 4 (AC1) |
| Rule 7 | “Removing a feed deletes every busy time held from it and lifts its blocks.” | Home: STORY-007; untying lifts blocks the same way (AC1) |
| Ruling, Sam Rivera, 2026-12-20, on a broken feed that is untied, its blocks | “Yes to all eight recommendations as you wrote them.” | decisions/DEC-020-prd-001-story-rulings.md, call 22, accepting "with blocks lifting at the next refresh, as Rules 7 and 11 do" (AC1) |
| Ruling, Sam Rivera, 2026-12-20, on which read is named | “Yes to all eight recommendations as you wrote them.” | decisions/DEC-020-prd-001-story-rulings.md, call 16, accepting "the latest read's own time, whether it worked or not" (AC3) |
| Ruling, Sam Rivera, 2026-12-20, on untying a company feed | “No separate untie action. Keep the PRD as it is: untied only through rule 11, retie to move, remove to stop.” | decisions/DEC-020-prd-001-story-rulings.md, call 27 (AC1, E1, E5) |
| Ruling, Sam Rivera, 2026-12-20, on a feed never tied | “Keep it as written.” | decisions/DEC-020-prd-001-story-rulings.md, call 29 (AC4, E6) |

## Open questions

| OQ | Label | Question |
|---|---|---|
| OQ1 | owner call by 2027-02-26 (date: the story's own, before any build) | No words are given for the untied notice, only that "The office is told the feed is untied". Sam Rivera to supply them. |
| OQ2 | owner call by 2027-03-05 (date: Q3's) | Words for the office's message and for D10's points, "the guide's message says the office has been told and that meanwhile the guide can close a departure by hand", are not given. |
| held in STORY-006 OQ1 | none | How long before a broken feed is reported |
| held in STORY-012 OQ1 | none | PRD-001 Q10 |
| held in STORY-006 OQ2 | none | The words telling the guide the feed failed |
| held in STORY-001 OQ1 | none | PRD-001 Q2 |

## Links

- PRD-001: `prds/PRD-001-guide-calendar-sync.md`
- Users
- Scope: When a feed breaks
- Rules 6, 7, 11, 12, 13 and 14
- Who may change it, row 7
- Decisions D10 and D14
- Open questions Q2, Q3 and Q10
- Order 2
- Grill record: `prds/PRD-001-grill.md`
- blocked by STORY-011
- Rulings: `decisions/DEC-020-prd-001-story-rulings.md`, calls 4, 16, 22, 27 and 29

## Build brief (for engineers and coding agents)

The story above outranks this brief wherever the two differ.

**Terms**

- Outfitter: “A business with two or more guides, listing under one account. May have an office manager who handles bookings.” (context/glossary.md)
- Company feed: as STORY-011's Terms set it
- Untied: tied to no guide (Rule 12)

**Must hold**

- AC1, E1, E5: Rule 12; D14; Rule 11; DEC-020 calls 4, 22 and 27; open: OQ1, Q10, Q2
- AC2, E3: Rule 6; Scope, When a feed breaks; D10; open: STORY-006 OQ1, OQ2, Q10
- AC3, E4: Scope, When a feed breaks; Rule 6; D10; Rule 13; DEC-020 call 16; open: STORY-006 OQ1, STORY-006 OQ2, OQ2, Q10
- AC4, E6: Rule 12; D14; DEC-020 call 29; open: Q10
- AC5, E2: Rule 12; row 7; open: Q10

**Where it lives**

not read from the code: the builder names it. The workspace names no repository.

**Seams**

seam not read from the code: the builder names it.

**First tests**

| Level | Name | Protects | Must reject | Leaves open |
|---|---|---|---|---|
| Unit | STORY-017 AC1: an untied feed is not read and holds nothing, until tied again | AC1, AC4, AC5, E1, E2, E5, E6 | A read after E1, E5 or E6, a busy time kept, a block kept past the next refresh, E2 still unread, or an untied notice for E6 | The words (OQ1); Q2 |
| Integration | STORY-017 AC2: a broken tied feed tells the office and the guide | AC2, E3 | Either not told | The timing (STORY-006 OQ1); the words (OQ2) |
| End to end | STORY-017 AC3: a test company feed breaks and guide A sees the message | AC2, AC3, E3, E4 | No message, or one without the failure, its last read, or Rule 6's two points | The words (OQ2, STORY-006 OQ2) |

**Test data**

Unit and integration tests make their data inside the test from the examples table. The workspace names no test account, so the builder names one for the end-to-end test; using no guide's real calendar is this story's own test-data choice.

**Approvals**

Sam Rivera, the story owner, signs the tests off before building starts. The workspace names no tester, so the owner signs alone.

**Done**

Every test named above passes in the build checks, the owner signs off, both builder rules in the build brief standard hold, and OQ1's and OQ2's words are in AC1 and AC3 and their tests; DEC-020 calls 4, 22 and 27 hold in AC1, and call 29 in AC4. Then the hand-off note.

**Hands off**

- STORY-006: Rule 6, first sentence; Scope, When a feed breaks, first two sentences, for a guide's own feed
- STORY-007: Rule 6, second sentence
- STORY-014: Rule 13
- STORY-011: row 7
- STORY-019: Rule 14, fourth sentence
- STORY-013: Rule 11

## Change log

- 2027-03-08: superseded by PRD-002 (DEC-058), on Sam Rivera's yes in RUN-2027-03-08-1. Status, links, the note under the title and this line are the only changes.

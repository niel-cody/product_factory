---
id: STORY-011
type: story
title: Tie the company booking feed to one guide
status: superseded
station: stories
owner: Sam Rivera
links: [PRD-001, STORY-009, PRD-002, DEC-058]
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, context/glossary.md, decisions/DEC-020-prd-001-story-rulings.md]
updated: 2027-03-08
graded: none
light: amber
---

# Tie the company booking feed to one guide

> Superseded on 2027-03-08 by [PRD-002](../prds/PRD-002-calendar-sync-for-solo-guides.md), release 1 for solo guides only (DEC-058). Kept as written, as notes for the second release.

## Story

As PER-002, the outfitter's booking manager, I want each guide's feed from our booking system tied to that guide, so that bookings I keep there apply to their departures.

Size: M. Watch: yes, a tied test feed's busy time shows on its guide's departure. Stop: yes, the company calendar is read. Five days: yes, about four, on STORY-009's list. One session: yes, it loads what Links lists.

## Problem

The office manager interviewed "keeps the company's own booking system as the master and types it into Waypoint by hand", "about six hours a week" (PRD-001: Users; Problem). [E: prds/PRD-001-guide-calendar-sync.md] Until that feed is read, a booking the office takes there can be sold again on Waypoint. [I]

## Acceptance criteria

- [ ] @STORY-011 @AC1 Given an outfitter account, When the office connects the booking system's feed, Then it is saved and the guides see "that the company feed is connected and when it was last read" (DEC-020 call 16); it is not read until tied (STORY-017 AC4; DEC-020 call 29) and the list is seen (STORY-009 AC2). (PRD-001: Scope, Connect a feed; row 6; Rule 12; Rule 10; D4; DEC-020 calls 16 and 29) open: Q10, Q2, STORY-001 OQ3
- [ ] @STORY-011 @AC2 Given a company-feed link, When the office saves it, Then "A link that cannot be read is refused at once, with the reason, and nothing is saved." (PRD-001: Scope, Connect a feed) open: Q10, STORY-001 OQ2, STORY-001 OQ3
- [ ] @STORY-011 @AC3 Given a connected company feed and the list seen (Rule 10), When the office ties it to a guide, "one per guide", Then its busy times apply to every departure "that guide leads or is named on" (shown to the office: STORY-010 AC1); the guide sees the tie. (PRD-001: Who may change it, row 7; Scope, Connect a feed; Rule 3, first sentence by id, Home: STORY-010; Rule 10; D4) open: Q10, Q2, STORY-001 OQ3
- [ ] @STORY-011 @AC4 Given a guide on the account, When they try to connect or remove the company feed, Then they see "Only your office can connect or remove the company calendar." and the feed stays as it was. (PRD-001: Who may change it, row 6; DEC-020 call 7) open: Q10, STORY-001 OQ3
- [ ] @STORY-011 @AC5 Given a guide on the account, When they try to tie the company feed, Then they see "Only your office can choose whose calendar this is." and the tie stays as it was. (PRD-001: Who may change it, row 7; DEC-020 call 7) open: Q10, STORY-001 OQ3
- [ ] @STORY-011 @AC6 Given guide A's tied company feed, When the office ties a second one to guide A, or ties A's feed to a guide who has one, Then the office sees "This guide already has a company calendar." and the tie stays as it was. (PRD-001: Scope, Connect a feed; D4; DEC-020 calls 23, 30 and 31) open: Q10, STORY-001 OQ3
- [ ] @STORY-011 @AC7 Given guide A's tied company feed, When the office ties it to guide B, who has none, Then the tie moves: "guide A's busy times from that feed are deleted and the blocks lift at the next refresh; the next read applies the feed to guide B; hand closes stay". (PRD-001: Scope, Connect a feed; D4; DEC-020 calls 23, 31 and 32) open: Q10, STORY-001 OQ3
- [ ] @STORY-011 @AC8 Given a saved company feed, When the office, a support agent or a guide on the account looks at it, Then the office and support see "only the site the link points to", and the guide "sees no part of it". (PRD-001: Rule 16, its first sentence for a company feed; Who may change it, last row, the outfitter account's part, support's part and its last cell; D19) open: Q10, STORY-001 OQ3

## Examples

| ID | AC | Given | When | Then | Source |
|---|---|---|---|---|---|
| E1 | AC1 | Outfitter with guides A and B | The office connects the booking system's feed for guide A | Saved; A and B see it connected and not yet read; no read yet. open: Q10, Q2, STORY-001 OQ3 | PRD-001: Scope, Connect a feed, row 6, Rule 12, Rule 10; DEC-020 calls 16 and 29; illustrative: the guides |
| E2 | AC2 | A link that returns a web page | The office saves it | Refused at once with the reason; nothing saved. open: Q10, STORY-001 OQ2, STORY-001 OQ3 | PRD-001: Scope, Connect a feed; illustrative: the link |
| E3 | AC3 | E1's feed; guide A leads the departure Saturday 13 March 2027, 09:00 start, 4-hour trip, so to 13:00; the office has seen its list; busy 10:00 to 11:00 | The office ties the feed to guide A; the next read | The busy time applies to the departure, shown to the office as in STORY-010 AC1; A sees the tie. open: Q10, Q2, STORY-001 OQ3 | PRD-001: row 7, Rule 3, first sentence, Rule 10; illustrative: the date, the 09:00 start and the 4-hour length; calculated: 09:00 + 4 hours = 13:00; illustrative: the busy times |
| E4 | AC4 | E1's feed | Guide B tries to remove it | Row 6's words; the feed stays. open: Q10, STORY-001 OQ3 | PRD-001: row 6 |
| E5 | AC5 | E1's feed | Guide B tries to tie it to guide B | Row 7's words; the tie stays. open: Q10, STORY-001 OQ3 | PRD-001: row 7 |
| E6 | AC6 | E3's tie | The office ties a second company feed to guide A | Refused: the office sees AC6's words; E3's tie stays. open: Q10, STORY-001 OQ3 | PRD-001: D4; DEC-020 calls 23 and 30 |
| E7 | AC7 | E3's tie and busy time; guide B with no company feed | The office ties that feed to guide B | The tie moves to guide B; guide A's busy time from it is deleted, and its block on E3's departure lifts at the next refresh; the next read applies the feed to guide B. open: Q10, STORY-001 OQ3 | PRD-001: D4; DEC-020 calls 23, 31 and 32; copied: the busy time, from E3; illustrative: guide B |
| E8 | AC6 | E3's tie; guide B with a company feed of their own | The office ties E3's feed to guide B | Refused: the office sees AC6's words; both ties stay. open: Q10, STORY-001 OQ3 | PRD-001: D4; DEC-020 calls 30 and 31; illustrative: guide B's feed |

| E9 | AC8 | E1's feed, saved with the link https://bookings.example.com/export/xyz789/guide-a.ics | The office, then a support agent, opens the feed; then guides A and B look at the company feed | The office and the support agent see bookings.example.com and no more; A and B see the feed connected and when it was last read, and no part of the link. open: Q10, STORY-001 OQ3 | PRD-001: Rule 16, the last row, row 6, D19; illustrative: the link |

Edges: no overlap here; ties E3, E6, E7; the link E9.

Tied to guide A (E3), the feed's Saturday booking applies to A's Saturday departure.

## Out of scope

| Thing | Hands off | Where it went |
|---|---|---|
| No read before the list | Rule 10 | STORY-009 (kept: by id, AC1, AC3, E1, E3) |
| The office's choice | Rule 3, first, second and fourth sentences | STORY-010; kept: the first, by id (AC3, E3) |
| Undecided departures | Rule 3, third sentence | STORY-009; kept: none |
| A feed tied to nobody | Rule 12 | STORY-017 (kept: by id, AC1, E1) |
| A company feed that breaks | Rule 6, third and fourth sentences | STORY-017; kept: none |
| Untying when a guide leaves | Rule 11, its first sentence, the untie part | STORY-013; kept: none |
| Removing the company feed | Rule 7 | STORY-007 (its AC7); kept: none |
| A guide's own feed | Scope, Connect a feed, second sentence, the guide's part | STORY-012; kept: none |
| The read's state | Scope, Show the read's state, first sentence | STORY-005; kept: none |
| Busy times shown | Scope, Choose per departure for an outfitter, first sentence | STORY-010; kept: none |
| The office's view | Who may change it, row 5, the outfitter account's view | STORY-010; kept: none |
| The link's other keeping | Rule 16, but its first sentence for a company feed | STORY-001; kept: the company feed's link (AC8) |
| A guide's own feed's link | Who may change it, last row, the guide's part | STORY-001; kept: the rest (AC8) |

## Constraints

| Id | Quoted whole | Story's own |
|---|---|---|
| Scope, Connect a feed | “A guide pastes the link to a calendar feed they already keep, from their guide calendar on their own account. On an outfitter account, the office connects the outfitter's own booking-system feed, one per guide, and ties each to that guide (PRD-001 D4); each guide connects only their own personal calendar, from their own login (PRD-001 D2; open: Q10). Connecting is optional, sits outside the listing form and is never needed to list or sell (DEC-002-C5). A guide may connect more than one feed. A link that cannot be read is refused at once, with the reason, and nothing is saved; checking a link this way fetches it once, keeps nothing from it and closes nothing, so on an outfitter account it is not a read under rule 10 (PRD-001 D5). A saved link is kept as a secret (rule 16): nobody sees it in full again, and it is changed by removing the feed and connecting it again (PRD-001 D19).” | the office's part (AC1 to AC3, AC6, AC7) and the last sentence (AC2); Home: STORY-001 |
| Who may change it, row 6 | “Connect or remove the outfitter's company feed / the outfitter account, by whoever holds its login (PRD-001 D2) / the guides on the account: that the company feed is connected and when it was last read / A guide on the account who tries sees "..." and the feed stays as it was” | Words: AC4 |
| Who may change it, row 7 | “Tie a company feed to a guide / the outfitter account, by whoever holds its login (PRD-001 D4) / the guide it is tied to / A guide on the account who tries sees "..." and the tie stays as it was” | Words: AC5 |
| Rule 3 | “On an outfitter account, a busy time on a guide's own feed, or on a company feed tied to that guide, applies to every departure that guide leads or is named on (PRD-001 D4). A busy time closes a departure only as the office has chosen for that departure. A departure the office has not chosen for closes when a busy time lands, as a solo guide's does (PRD-001 D3). The office's choice decides whether a busy time closes a departure; it never reopens one that a busy time has closed while the feed still reads busy (rule 5), a feed that cannot be read included (rule 6), and a choice set then is kept, the office is told so, and it applies from the next busy time: to every busy time but those that held the departure closed when it was set, whether a read brings it or an edit moves the departure over it, so only those hold it under rule 5 (PRD-001 D25); when the office switches a departure from keep open to close while a held busy time overlaps it, it closes at once, as an edit does (rule 2) (PRD-001 D53).” | first sentence, cited by id (AC3); Home: STORY-010 (third sentence: STORY-009) |
| D4, heading and Who and when | “The office ties each company feed to one guide; a feed's busy times apply to every departure that guide leads or is named on. / Who and when: Sam Rivera, 2026-12-20, grill session 1, G4, who and where. If a pilot outfitter's booking system cannot publish a feed per guide, its company feed waits; asked under Q10, by 2027-02-26.” | Q10's wait (AC1 to AC3, AC6, AC7) |
| Ruling, Sam Rivera, 2026-12-20, on rows 6 and 7 | “Yes, the guide-facing parts of rows 6 and 7 wait on Q10.” | decisions/DEC-020-prd-001-story-rulings.md, call 7 (AC1 to AC5) |
| Ruling, Sam Rivera, 2026-12-20, on the prototype | “Leave the PRD as it is. The prototype station comes back on when its skill ships; until then the stories that the Value test touches say it waits on the prototype.” | decisions/DEC-020-prd-001-story-rulings.md, call 13 (STORY-001 OQ3) |
| Rule 12 | “A company feed tied to no guide is not read, and every busy time held from it is deleted, until the office ties it to a guide again. The office is told the feed is untied (PRD-001 D14).” | not read while untied (AC1); Home: STORY-017 |
| Rule 10 | “On an outfitter account, no feed is read until the office has seen the list of departures it has not chosen for; checking a link as it is connected, which keeps nothing and closes nothing, is not a read (Scope, Connect a feed; PRD-001 D5). A guide whose feed is waiting sees: "Your office needs to check its departures before Waypoint reads your calendar. We have asked them." The office is reminded after two working days (PRD-001 D5).” | no read before the list (AC1); Home: STORY-009 |
| Ruling, Sam Rivera, 2026-12-20, on a second tie | “STORY-011 OQ1: yes.” | decisions/DEC-020-prd-001-story-rulings.md, call 23, accepting "refusing a second company feed tied to a guide who already has one" and "Tying an already-tied feed to another guide moves the tie" (AC6, AC7) (OQ1 then: the second-tie question; the id later named call 31's question) |
| Ruling, Sam Rivera, 2026-12-20, on the refusal words for a second tie | “Use the first: 'This guide already has a company calendar.' and the tie stays as it was.” | decisions/DEC-020-prd-001-story-rulings.md, call 30 (AC6, E6) |
| Ruling, Sam Rivera, 2026-12-20, on what "when it was last read" names | “Yes to all eight recommendations as you wrote them.” | decisions/DEC-020-prd-001-story-rulings.md, call 16, accepting "the latest read's own time, whether it worked or not" (AC1, E1) |
| Ruling, Sam Rivera, 2026-12-20, on a feed never tied | “Keep it as written.” | decisions/DEC-020-prd-001-story-rulings.md, call 29 (AC1, E1) |
| Ruling, Sam Rivera, 2026-12-20, on a tie to a guide who has a company feed | “Yes: refuse it with call 30's words. A tie moves only to a guide with no company feed.” | decisions/DEC-020-prd-001-story-rulings.md, call 31, answering which half of call 23 wins (AC6, AC7, E7, E8) |
| Ruling, Sam Rivera, 2026-12-20, on guide A's departures when a tie moves | “Yes as you recommend: guide A's busy times from that feed are deleted and the blocks lift at the next refresh; the next read applies the feed to guide B; hand closes stay.” | decisions/DEC-020-prd-001-story-rulings.md, call 32 (AC7, E7) |
| Rule 16 | “Waypoint keeps each feed's link encrypted, shows only the site it points to once it is saved, to the guide, the office and support alike, never writes it to a log or an error record, and deletes it when the feed is removed (rule 7). A tester who connects a feed finds the full link in nothing Waypoint shows, exports or logs (PRD-001 D19).” | the company feed's link (AC8); Home: STORY-001 |
| Who may change it, last row | “See a feed's link once it is saved / nobody: it is kept as a secret, and changed only by removing the feed and connecting it again (rule 16, PRD-001 D19) / the guide, for their own feeds; the outfitter account, for its company feeds; support agents: in each case only the site the link points to / Anyone else sees no part of it” | the company feed's link (AC8); Home: STORY-001 |

## Open questions

| OQ | Label | Question |
|---|---|---|
| held in STORY-001 OQ3 | none | The prototype stop: this story waits on it (DEC-020 call 13) |
| held in STORY-001 OQ1 | none | PRD-001 Q2 |
| held in STORY-012 OQ1 | none | PRD-001 Q10 |
| held in STORY-001 OQ2 | none | The refusal's words |

## Links

- PRD-001: `prds/PRD-001-guide-calendar-sync.md`
- Why: Stages and their tests, the Value row; Order 1
- Users
- Scope: Connect a feed; Show the read's state; Choose per departure for an outfitter
- Rules 3, 6, 7, 10, 11, 12 and 16
- Who may change it, rows 5, 6 and 7 and the last row
- Decisions D4 and D19
- Open questions Q2 and Q10
- Order 2
- Grill record: `prds/PRD-001-grill.md`
- blocked by STORY-009
- Rulings: `decisions/DEC-020-prd-001-story-rulings.md`, calls 7, 13, 16, 23, 29, 30, 31 and 32

## Build brief (for engineers and coding agents)

The story above outranks this brief wherever the two differ.

**Terms**

- Outfitter: “A business with two or more guides, listing under one account. May have an office manager who handles bookings.” (context/glossary.md)
- External calendar: “A calendar the guide keeps outside Waypoint: a phone calendar, a spreadsheet, an outfitter's booking system or a resort roster.” (context/glossary.md)
- Company feed: the outfitter's booking-system feed, one per guide (Scope, Connect a feed)
- Tied: linked by the office to one guide (row 7; D4: "The office ties each company feed to one guide")

**Must hold**

- AC1, E1: Scope, Connect a feed; row 6; Rule 12; Rule 10; D4; DEC-020 calls 16 and 29; open: Q10, Q2, STORY-001 OQ3
- AC2, E2: Scope, Connect a feed; open: Q10, STORY-001 OQ2, STORY-001 OQ3
- AC3, E3: row 7; Scope, Connect a feed; Rule 3, first sentence; Rule 10; D4; open: Q10, Q2, STORY-001 OQ3
- AC4, E4: row 6; DEC-020 call 7; open: Q10, STORY-001 OQ3
- AC5, E5: row 7; DEC-020 call 7; open: Q10, STORY-001 OQ3
- AC6, E6, E8: Scope, Connect a feed; D4; DEC-020 calls 23, 30 and 31; open: Q10, STORY-001 OQ3
- AC7, E7: Scope, Connect a feed; D4; DEC-020 calls 23, 31 and 32; open: Q10, STORY-001 OQ3
- AC8, E9: Rule 16; the last row; D19; open: Q10, STORY-001 OQ3

**Where it lives**

not read from the code: the builder names it. The workspace names no repository.

**Seams**

seam not read from the code: the builder names it.

**First tests**

| Level | Name | Protects | Must reject | Leaves open |
|---|---|---|---|---|
| Unit | STORY-011 AC4: a guide cannot connect or remove the company feed | AC4, E4 | The feed changed, or other words | Q10: whether guides have a login of their own |
| Unit | STORY-011 AC5: a guide cannot tie the company feed | AC5, E5 | The tie changed, or other words | Q10: whether guides have a login of their own |
| Unit | STORY-011 AC2: an unreadable company link is refused | AC2, E2 | The link saved | The words (STORY-001 OQ2); Q10 |
| End to end | STORY-011 AC3: the office connects and ties a test feed, and its busy time applies to guide A's departure | AC1, AC3, E1, E3 | The guides not shown the feed connected, a read before the tie or before the list, the busy time missing from the office's view of A's departure, or A not shown the tie | Untied feeds (STORY-017 AC4); no read before the list (STORY-009 AC2); Q10; Q2; STORY-001 OQ3; the refusals, which unit tests hold |
| Unit | STORY-011 AC6: a second tie to one guide is refused | AC6, E6, E8 | E6 or E8 saved, or other words shown | Q10; STORY-001 OQ3 |
| Unit | STORY-011 AC7: a tie moves to a guide with no company feed | AC7, E7 | E7 left with guide A, or guide A's block not lifted | Q10; STORY-001 OQ3 |
| Unit | STORY-011 AC8: a company feed's link shows only its site to the office and support, and nothing to a guide | AC8, E9 | More than bookings.example.com shown to the office or the support agent, or any part of the link shown to guide A or B | Logs and exports (STORY-001 AC8); deleting the link (STORY-007 AC8); Q10; STORY-001 OQ3 |

**Test data**

Unit and integration tests make their data inside the test from the examples table. The workspace names no test account, so the builder names one for the end-to-end test; using no guide's real calendar is this story's own test-data choice.

**Approvals**

Sam Rivera, the story owner, signs the tests off before building starts. The workspace names no tester, so the owner signs alone.

**Done**

Every test named above passes in the build checks, the owner signs off, both builder rules in the build brief standard hold, and every open tag in the criteria and examples is cleared. Then the hand-off note.

**Hands off**

- STORY-009: Rule 10
- STORY-010: Rule 3, first, second and fourth sentences; Scope, Choose per departure for an outfitter, first sentence; row 5, the outfitter account's view
- STORY-009: Rule 3, third sentence
- STORY-017: Rule 12; Rule 6, third and fourth sentences
- STORY-013: Rule 11, the untie part
- STORY-007: Rule 7, the office's removal (its AC7)
- STORY-012: Scope, Connect a feed, the guide's part
- STORY-005: Scope, Show the read's state
- STORY-001: Rule 16, but its first sentence for a company feed; who may change it, last row, the guide's part

## Change log

- 2027-03-08: superseded by PRD-002 (DEC-058), on Sam Rivera's yes in RUN-2027-03-08-1. Status, links, the note under the title and this line are the only changes.

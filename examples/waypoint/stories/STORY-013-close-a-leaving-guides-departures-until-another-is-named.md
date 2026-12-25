---
id: STORY-013
type: story
title: Close a leaving guide's departures until another is named
status: superseded
station: stories
owner: Sam Rivera
links: [PRD-001, STORY-009, STORY-011, STORY-012, STORY-018, PRD-002, DEC-058]
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, context/glossary.md, decisions/DEC-020-prd-001-story-rulings.md]
updated: 2027-03-08
graded: none
light: amber
---

# Close a leaving guide's departures until another is named

> Superseded on 2027-03-08 by [PRD-002](../prds/PRD-002-calendar-sync-for-solo-guides.md), release 1 for solo guides only (DEC-058). Kept as written, as notes for the second release.

## Story

As PER-002, the outfitter's booking manager, I want a leaving guide's calendars dropped and their departures closed until I name another guide, so that no departure sells without a guide.

Size: M. Watch: yes, recording a test guide's leaving closes their departures. Stop: yes, a guide can leave cleanly. Five days: yes, about three, on STORY-009, STORY-011, STORY-012 and STORY-018. One session: yes, it loads what Links lists.

## Problem

Outfitters list "two or more guides" under one account (PRD-001: Users). [E: prds/PRD-001-guide-calendar-sync.md] Otherwise a leaver's calendars keep closing departures, and others sell with no guide. [I]

## Acceptance criteria

- [ ] @STORY-013 @AC1 Given a guide on an outfitter account, When their leaving is recorded, Then "their feed on that account is removed, any company feed tied to them is untied, and every busy time held for them is deleted, as rule 7 does"; the blocks lift at the next refresh (STORY-007 AC3). (PRD-001: Rule 11; Rule 7; Scope, Remove a feed; Who may change it, row 2, its exception; D9) open: Q10, Q2
- [ ] @STORY-013 @AC2 Given a departure still naming the guide who left, with or without another guide, When the leaving is recorded, Then it closes to new bookings and "The office's list shows it as closed for that reason"; checkouts under way and held seats follow Rule 11's second sentence, but for the late mark (STORY-023); AC5 says what lifts it, and "the office cannot reopen by hand while the guide who left is still named". (PRD-001: Rule 11, second and third sentences; D12; D21; D22; Who may change it, row 10; DEC-020 calls 8 and 33) open: Q10, Q2, STORY-022 OQ1
- [ ] @STORY-013 @AC3 Given that departure still closed for that reason, When two working days have passed since the leaving was recorded, Then "the reminder after two working days covers it too". (PRD-001: Rule 11; Rule 10; D5, D12) open: Q2, OQ1, STORY-009 OQ1, Q10
- [ ] @STORY-013 @AC4 Given "a seat held before it closes whose 48 hours have not run out when the departure opens again, after another guide is named", When that traveller pays for it, Then it "can be paid for, as a new booking on an open departure". (PRD-001: Rule 11, second sentence; D55) open: Q2, OQ3, Q10
- [ ] @STORY-013 @AC5 Given a departure closed because guide A left, When the office names a guide not already named on it in place of A, Then that closure lifts, and only then, and Rule 3 applies the named guides' busy times, so "a named guide's own busy time keeps a leaver's departure closed" (PRD-001-grill, session 9, Decisions reached). (PRD-001: Rule 11, second sentence; Rule 3, first to third sentences, Home: STORY-010; D15; D41; D52) open: Q2, Q10, STORY-022 OQ1

## Examples

| ID | AC | Given | When | Then | Source |
|---|---|---|---|---|---|
| E1 | AC1 | Guide A with their own feed, the company feed tied to guide A, and a busy time that closed a departure | The office records guide A has left (STORY-018) | Guide A's feed removed, the company feed untied, every busy time held for guide A deleted; the block lifts at the next refresh, but the departure stays closed under AC2 while it names guide A (E2). open: Q10, Q2 | PRD-001: Rule 11, Rule 7, Scope, Remove a feed; illustrative: guide A, the feeds and the busy time |
| E2 | AC2 | Departure Saturday 20 March 2027, 09:00 start, 4-hour trip, so to 13:00, naming guide A only, open | E1 | Closed; shown on the office's list as closed for that reason (a description: the PRD gives no words). open: Q2, Q10 | PRD-001: Rule 11, D12; illustrative: the date, the 09:00 start and the 4-hour length; calculated: 09:00 + 4 hours = 13:00 |
| E3 | AC3 | E2's departure; the leaving recorded Thursday 11 March 2027, 10:00 | Monday 15 March 2027, 10:00, no other guide named | The office is reminded, the departure still to come. open: Q2, OQ1, STORY-009 OQ1, Q10 | PRD-001: Rule 11, Rule 10, D12; illustrative: the recording date and time; calculated: two working days, Friday 12 and Monday 15 March, counted Monday to Friday from the recording (OQ1, STORY-009 OQ1) |
| E4 | AC4 | E11's held seat, its 48 hours running to 11:00 on Friday 12 March 2027 | The office names guide B in place of guide A at 15:00 on Thursday 11 March 2027, guide B free that day; the traveller then pays for the seat | The checkout starts, and the booking stands on the open departure. open: Q2, OQ3, Q10 | PRD-001: Rule 11, D55; copied: the held seat, from E11; illustrative: the times; calculated: the hold's end, 48 hours after 11:00 on Wednesday 10 March 2027 |
| E5 | AC5 | E2's departure, for which the office has made no choice | The office names guide B in place of guide A, guide B free that day | Open again. open: Q2, Q10 | PRD-001: Rule 11, D15; Rule 3, third sentence, and D3, STORY-009's; illustrative: guide B |
| E6 | AC5 | E5's Given | The office names guide B in place of guide A, guide B busy 10:00 to 11:00 that day | Stays closed, now by guide B's busy time, with no gap before the next read (PRD-001-grill, session 9); a held seat still running cannot be paid for until it opens. open: Q2, Q10 | PRD-001: Rule 11, second sentence; Rule 3, third sentence, D3, STORY-009's; illustrative: the times |
| E7 | AC2 | A departure naming guides A and B | E1 | Closed, though guide B is named. open: STORY-022 OQ1, Q2, Q10 | PRD-001: Rule 11, rows 9 and 10; DEC-020 call 8; illustrative: the guides |
| E8 | AC5 | E7's departure, closed; guide B free that day | The office takes guide A off it | Stays closed: no guide is named in guide A's place. open: STORY-022 OQ1, Q2, Q10 | PRD-001: Rule 11, D41; illustrative: the guides |
| E9 | AC2 | E2's departure, guide A still named | E1; then the office tries to reopen it by hand | Closed by the leaving; the reopen is refused while guide A is named. open: Q2, Q10 | PRD-001: Rule 11, row 10; DEC-020 call 33; copied: the departure, from E2 |
| E10 | AC2 | E2's departure; a traveller's checkout for one seat started at 09:58 on Thursday 11 March 2027 and finishes at 10:03 | E1, recorded at 10:00 that day | The checkout completes at 10:03 and its booking stands, with no new notice to the office, and shows on the office's list as a clash (its mark: STORY-023); the departure takes no new booking. open: Q2, Q10 | PRD-001: Rule 11, D22; illustrative: the times; copied: the recording time, from E3 |
| E11 | AC2 | E2's departure, with one seat guide A held for a named traveller before the leaving | E1; then that traveller tries to pay for the held seat | No checkout starts; the office's list shows the held seat as a clash; Waypoint sends no message to the traveller the seat was held for. open: Q2, Q10 | PRD-001: Rule 11, D21; illustrative: the held seat |
| E12 | AC5 | E7's departure, closed; guide B free that day | The office names guide B, already named on it, in guide A's place | Stays closed: no guide new to it is named in guide A's place. open: STORY-022 OQ1, Q2, Q10 | PRD-001: Rule 11, D41, D52; illustrative: the guides |

Edges: two working days at E3 (counting: STORY-009 OQ1; start: OQ1); A taken off E8; a checkout under way E10; a held seat E11; a hold still running at the naming E4.

Guide A leaves: their calendars stop counting and Saturday stops selling (E1, E2) until guide B is named (E5, E6).

## Out of scope

| Thing | Hands off | Where it went |
|---|---|---|
| Recording | Rule 11, fourth and fifth sentences | STORY-018; kept: by id (AC1 to AC5) |
| The list | Rule 11, third sentence, from "orders its held seats" to "when it names a guide" | STORY-023; kept: "shows it as closed for that reason" (AC2, E2) and the reminder (AC3, E3); its other parts: AC1, AC4, AC5 |
| Late mark | Rule 11, second sentence, the late booking's mark on the office's list | STORY-023; kept: none |
| Telling travellers | Rule 17 | STORY-023; kept: none |
| Naming rules | Rule 15 | STORY-022; kept: none |
| Recorders | Who may change it, row 8 | STORY-018; kept: none |
| Untied feeds | Rule 12 | STORY-017; kept: none |
| Telling the guide | Who may change it, row 2, its exception, the telling | STORY-018; kept: none |
| Its link | Rule 16, its first sentence's last clause | STORY-007; kept: none |
| Pilot counts | Rule 14, fourth sentence | STORY-020; kept: none |

## Constraints

| Id | Quoted whole | Story's own |
|---|---|---|
| Rule 11 | “When a guide leaves an outfitter account, their feed on that account is removed, any company feed tied to them is untied, and every busy time held for them is deleted, as rule 7 does. A departure that still names that guide closes to new bookings until the office names another guide in that guide's place, and only that lifts the close (PRD-001 D41); a checkout already started when it closes completes and its booking stands, with no new notice to the office (PRD-001 D22), and shows on the office's list as a clash, marked as made after the close (PRD-001 D35), and paying for a seat held before it closes is a new booking, which the closed departure refuses, while the held seat shows on the office's list as a clash and Waypoint does not tell the traveller it was held for: the office does (PRD-001 D21, D38); a seat held before it closes whose 48 hours have not run out when the departure opens again, after another guide is named, can be paid for, as a new booking on an open departure (PRD-001 D55). The office's list shows it as closed for that reason, orders its held seats and bookings by whichever deadline comes first, a hold's end or a balance date, with the deadline on each row, and asks the office to tell the travellers whose bookings were made after the close when it names a guide, and the reminder after two working days covers it too (PRD-001 D9, D12, D35, D38, D44). Either the guide, from their own login, or the office records that the guide has left. When the office records it, the guide is sent a message saying so and who recorded it; when the guide records it, the office is sent a message at once, with the departures it closed and the bookings on them (PRD-001 D13, D48; open: Q10).” | first two sentences, and the third's first clause (AC2, E2) and reminder (AC3, E3); the rest: as Out of scope hands it |
| Rule 7 | “Removing a feed deletes every busy time held from it and lifts its blocks.” | Home: STORY-007 |
| Rule 10 | “On an outfitter account, no feed is read until the office has seen the list of departures it has not chosen for; checking a link as it is connected, which keeps nothing and closes nothing, is not a read (Scope, Connect a feed; PRD-001 D5). A guide whose feed is waiting sees: "Your office needs to check its departures before Waypoint reads your calendar. We have asked them." The office is reminded after two working days (PRD-001 D5).” | Home: STORY-009 |
| Rule 3 | “On an outfitter account, a busy time on a guide's own feed, or on a company feed tied to that guide, applies to every departure that guide leads or is named on (PRD-001 D4). A busy time closes a departure only as the office has chosen for that departure. A departure the office has not chosen for closes when a busy time lands, as a solo guide's does (PRD-001 D3). The office's choice decides whether a busy time closes a departure; it never reopens one that a busy time has closed while the feed still reads busy (rule 5), a feed that cannot be read included (rule 6), and a choice set then is kept, the office is told so, and it applies from the next busy time: to every busy time but those that held the departure closed when it was set, whether a read brings it or an edit moves the departure over it, so only those hold it under rule 5 (PRD-001 D25); when the office switches a departure from keep open to close while a held busy time overlaps it, it closes at once, as an edit does (rule 2) (PRD-001 D53).” | first to third sentences (AC5, E5, E6); Home: STORY-010; the third: STORY-009 |
| Who may change it, row 2 | “Connect or remove a feed for a guide on an outfitter account / the guide, for their own feed, from their own login (PRD-001 D2; open: Q10) / the outfitter account: that a guide's feed is connected and when it was last read / Anyone else trying, the office included, sees "..." and the feed stays as it was. The one exception: when the office records that the guide has left the account, the feed is removed, and the guide is told who recorded it (rule 11, PRD-001 D13)” | its exception's removal (AC1); Home: STORY-012 |
| Who may change it, row 9 | “Change the guide named on an outfitter departure / the outfitter account, by whoever holds its login (PRD-001 D15) / the guides named on the departure / A guide on the account who tries sees "..." and the departure stays as it was. An office that names a guide whose qualification does not cover the trip's activity sees "..." and the departure stays as it was (rule 15, PRD-001 D18; open: Q11). An office that names a guide with no qualification on record sees "..." and the departure stays as it was (rule 15, PRD-001 D39; open: Q11). If the sign-up records hold expiry, an office that names a guide whose award expires before the departure ends sees "..." and the departure stays as it was (rule 15, PRD-001 D40; open: Q11)” | the office's naming (AC5); its refusals and Home: STORY-022 |
| Who may change it, row 10 | “Close or reopen an outfitter departure by hand / close: a guide named on the departure, from their own login, or the outfitter account; reopen: the outfitter account only, by whoever holds its login (PRD-001 D16; open: Q10) / the guides named on the departure / A guide who tries to reopen it sees "..." and it stays closed. A guide not named on it who tries to close it sees "..." and it stays as it was” | "named" (E7) and the office's reopen (AC2, E9; DEC-020 call 33); Home: STORY-014 |
| Ruling, Sam Rivera, 2026-12-20, on a departure naming two guides | “Yes, it closes.” | decisions/DEC-020-prd-001-story-rulings.md, call 8, answering "Guide A leaves an outfitter account, and a departure also names guide B: does it close?" (AC2) |
| Scope, Remove a feed | “The guide removes a feed in one step. Its blocks lift at the next refresh of the guide calendar and every busy time held from it is deleted.” | next refresh (AC1); Home: STORY-007 |
| PRD-001 D41, on what lifts a leaving closure | “On an outfitter account, a trip's activity cannot be edited while any of its departures that has not ended names a guide, and only naming a guide in a leaver's place lifts the close rule 11 makes.” | replaces DEC-020 call 18 (AC5, E8) |
| Ruling, Sam Rivera, 2026-12-20, on a reopen by hand while the guide who left is named | “No: the office cannot reopen by hand while the guide who left is still named.” | decisions/DEC-020-prd-001-story-rulings.md, call 33 (AC2, E9) |

## Open questions

| OQ | Label | Question |
|---|---|---|
| OQ1 | team call (owner: Sam Rivera with the engineering lead, by 2027-01-08) | When do a leaving's two working days start? The story's own reading: from the recording. |
| held in STORY-012 OQ1 | none | PRD-001 Q10 |
| held in STORY-009 OQ1 | none | How two working days are counted |
| held in STORY-001 OQ1 | none | PRD-001 Q2 |
| held in STORY-022 OQ1 | none | PRD-001 Q11 |
| OQ3 | owner call by 2027-02-26 (date: Q13's) | PRD-001 Q13: "If a departure reopens while a hold refused at its close is still within its 48 hours, can the hold be paid? Sam Rivera leans to yes, since the traveller did nothing wrong, unless Waypoint's terms, read under Q2, end a hold when its departure closes, when the answer is no (PRD-001-grill, G42). D55 decides yes now, at low (0.4), on that lean; this row's answer is D55's check, and a no reverses it." |

## Links

- PRD-001: `prds/PRD-001-guide-calendar-sync.md`
- Users
- Scope: Remove a feed
- Rules 3, 4, 7, 10, 11, 12, 14, 15, 16 and 17
- Who may change it, rows 2, 8, 9 and 10
- Decisions D3, D5, D9, D12, D15, D21, D22, D41, D52 and D55
- Open questions Q2, Q10 and Q13
- Order 2
- Grill record: `prds/PRD-001-grill.md`
- blocked by STORY-009, STORY-011, STORY-012 and STORY-018
- Rulings: `decisions/DEC-020-prd-001-story-rulings.md`, calls 8, 18 and 33

## Build brief (for engineers and coding agents)

The story above outranks this brief wherever the two differ.

**Terms**

- Outfitter: “A business with two or more guides, listing under one account. May have an office manager who handles bookings.” (context/glossary.md)
- Guide: “A qualified person who lists trips and leads them. May work alone or for an outfitter.” (context/glossary.md)
- Leaving: the record that a guide has left an outfitter account (Rule 11; STORY-018 records it)
- Named on a departure: as row 9 uses it (PRD-001 D15); that one departure may name more than one guide is the grill record's assumption, session 5: "A departure can name two guides, as row 9 of who may change it reads [A]." Q11 tests it (held in STORY-022 OQ1)

**Must hold**

- AC1, E1: Rule 11; Rule 7; Scope, Remove a feed; row 2, its exception; D9; open: Q10, Q2
- AC2, E2, E7, E9, E10, E11: Rule 11; D12; D21; D22; row 10; DEC-020 calls 8 and 33; open: Q2, Q10; AC2, E7, open: STORY-022 OQ1
- AC3, E3: Rule 11; Rule 10; D5, D12; open: Q2, OQ1, STORY-009 OQ1, Q10
- AC4, E4: Rule 11; D55; open: Q2, OQ3, Q10
- AC5, E5, E6, E8, E12: Rule 11; Rule 3; row 9; D15; D41; D52; grill record, session 9; open: Q2, Q10, STORY-022 OQ1

**Where it lives**

not read from the code: the builder names it. The workspace names no repository.

**Seams**

seam not read from the code: the builder names it.

**First tests**

| Level | Name | Protects | Must reject | Leaves open |
|---|---|---|---|---|
| Unit | STORY-013 AC1: leaving drops every feed and busy time held for the guide and lifts their blocks | AC1, E1 | Any feed, tie, busy time or block left | Who may record it (STORY-018) |
| Unit | STORY-013 AC4: a hold still running when another guide is named can be paid | AC4, E4 | No checkout for E4's held seat, or one started before guide B is named | Q13 (OQ3): a no drops AC4 |
| Unit | STORY-013 AC5: only naming a guide in guide A's place lifts the closure, and Rule 3 applies the named guides' busy times | AC5, E5, E6, E8, E12 | E5 closed, or E6, E8 or E12 open | Q10 |
| Unit | STORY-013 AC2: a leaving lets a checkout under way complete and refuses payment for a held seat | AC2, E10, E11 | E10's checkout refused or its booking cancelled, a new notice to the office for E10, E10's booking missing from the office's list as a clash, a checkout started for E11's held seat, E11's held seat missing from the office's list as a clash, or any message from Waypoint to E11's traveller | Q10 |
| Integration | STORY-013 AC3: the reminder covers departures closed by a leaving | AC3, E3 | No reminder on Monday 15 March | The start (OQ1) and the counting (STORY-009 OQ1) |
| End to end | STORY-013 AC2: the office records a test guide's leaving and sees their departures closed and why | AC1, AC2, E1, E2, E7, E9 | A departure in E2 or E7 still selling, E9 reopened by hand, or no reason shown | Q10 |

**Test data**

Unit and integration tests make their data inside the test from the examples table. The workspace names no test account, so the builder names one for the end-to-end test; using no guide's real calendar is this story's own test-data choice.

**Approvals**

Sam Rivera, the story owner, signs the tests off before building starts. The workspace names no tester, so the owner signs alone.

**Done**

Every test named above passes in the build checks, the owner signs off, both builder rules in the build brief standard hold, and OQ1's answer is in AC3 and OQ3's in AC4, a no dropping it; DEC-020 calls 8 and 33 hold in AC2, and PRD-001 D41 in AC5; Q2's answer is in AC1's tags. Then the hand-off note.

**Hands off**

- STORY-018: Rule 11, fourth and fifth sentences; row 8; row 2, its exception's telling
- STORY-007: Rule 16, its first sentence's last clause
- STORY-017: Rule 12
- STORY-007: Rule 7
- STORY-009: Rule 10; Rule 3, third sentence
- STORY-010: Rule 3, first, second and fourth sentences
- STORY-012: row 2, all but its exception
- STORY-020: Rule 14, fourth sentence
- STORY-022: Rule 15; row 9, its refusals
- STORY-023: Rule 11, third sentence, from "orders its held seats" to "when it names a guide"; Rule 11, second sentence, the late booking's mark; Rule 17

## Change log

- 2027-03-08: superseded by PRD-002 (DEC-058), on Sam Rivera's yes in RUN-2027-03-08-1. Status, links, the note under the title and this line are the only changes.
- 2026-12-22 · OQ3 quotes PRD-001 Q13 whole, word for word as it stands, in place of its first sentence alone. No criterion, example or test changes.
- 2026-12-22 · Source check round 2 fixes (RUN-2026-12-22-22): AC2 and AC5 point to Rule 11's second sentence; Late mark and link lines hand off by id; an open question on when a naming applies added, and one for the clash on a paid hold.
- 2026-12-22 · Round 3 (RUN-2026-12-22-22): Rule 3, Rule 10 and Rule 11 re-quoted after grill session 9; AC4, E4 and E6 settled by Rule 11 (PRD-001 D55): a held seat is paid for once the departure opens again; the clash question dropped.
- 2026-12-22 · Source check round 4 fixes (RUN-2026-12-22-22): AC5 quotes the grill's session 9 line in place of a question; E10 shows the clash; the Rule 3 row keeps the first to third sentences.

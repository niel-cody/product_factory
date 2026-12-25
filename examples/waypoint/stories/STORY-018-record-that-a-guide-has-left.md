---
id: STORY-018
type: story
title: Record that a guide has left an outfitter account
status: superseded
station: stories
owner: Sam Rivera
links: [PRD-001, STORY-012, PRD-002, DEC-058]
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, context/glossary.md, decisions/DEC-020-prd-001-story-rulings.md]
updated: 2027-03-08
graded: none
light: amber
---

# Record that a guide has left an outfitter account

> Superseded on 2027-03-08 by [PRD-002](../prds/PRD-002-calendar-sync-for-solo-guides.md), release 1 for solo guides only (DEC-058). Kept as written, as notes for the second release.

## Story

As PER-002, the outfitter's booking manager, I want either a guide or my office to record that the guide has left, with the guide told when we do it, so that a leaving is never missed and never a surprise.

Size: S. Watch: yes, a test guide's leaving is recorded and they are told. Stop: yes, a leaving can be recorded. Five days: yes, about two, on STORY-012. One session: yes, it loads what Links lists.

## Problem

Outfitters list two or more guides under one account, which may have an office manager who handles bookings (PRD-001: Users). [E: prds/PRD-001-guide-calendar-sync.md] If only one side can record a leaving, it waits on whoever forgets, and a guide whose calendar is dropped without word learns it from a missing booking. [I]

## Acceptance criteria

- [ ] @STORY-018 @AC1 Given a guide on an outfitter account, When they record from their own login that they have left, Then the leaving is recorded; if guides have no login of their own, "only the office can record it" (D13's Why) and this criterion drops. (PRD-001: Rule 11; row 8; D13) open: Q10, Q2
- [ ] @STORY-018 @AC2 Given a guide on the account, When the office records that they have left, Then it is recorded and the guide is sent a message saying so and that the outfitter account recorded it. (PRD-001: Rule 11; Who may change it, row 2, its exception, and row 8; D13; DEC-020 call 11) open: OQ1, Q10, Q2
- [ ] @STORY-018 @AC3 Given another guide on the account, When they try to record it, Then they see "Only the guide or your office can record this." and nothing changes; with no guide logins (Q10), this criterion drops, the story's own reading. (PRD-001: Who may change it, row 8) open: Q10
- [ ] @STORY-018 @AC4 Given a guide on the account, When they record their own leaving, Then the office is sent, at once, "[Guide's name] has recorded that they have left your account. These departures are closed to new bookings until you name another guide: [departures]. Bookings on them: [bookings]. Your list shows them in deadline order.", with the departures it closed and the bookings on them filled in; with no guide logins (Q10), this criterion drops with AC1. (PRD-001: Rule 11; row 8; D48) open: Q10, Q2

## Examples

| ID | AC | Given | When | Then | Source |
|---|---|---|---|---|---|
| E1 | AC1 | Guide A on the account | Guide A records their own leaving from their own login | Recorded. open: Q10, Q2 | PRD-001: Rule 11, row 8; illustrative: guide A |
| E2 | AC2 | Guide A on the account | The office records guide A's leaving | Recorded; guide A gets AC2's message. open: OQ1, Q10, Q2 | PRD-001: Rule 11, D13, row 8; illustrative: guide A |
| E3 | AC3 | Guide A still on the account | Guide B tries to record guide A's leaving | AC3's words; nothing changes. open: Q10 | PRD-001: row 8; illustrative: guides A and B |
| E4 | AC4 | Guide A on the account, named on two departures with three bookings between them | Guide A records their own leaving from their own login | The office gets AC4's words at once, with guide A's name, the two departures and the three bookings filled in. open: Q10, Q2 | PRD-001: Rule 11, row 8, D48; illustrative: the departures and bookings |

Edges: no time is judged here; the guide records at E1, the office at E2, another guide is refused at E3; the office is told at E4.

The office records guide A's leaving, and guide A gets AC2's message (E2). What then closes is STORY-013's.

## Out of scope

| Thing | Hands off | Where it went |
|---|---|---|
| What a leaving does | Rule 11, the first two sentences and the third's first clause and reminder | STORY-013; kept: (its fourth and fifth sentences: AC1, AC2, AC4) |
| The office's list | Rule 11, the rest of the third sentence | STORY-023; kept: (its fourth and fifth sentences: AC1, AC2, AC4) |
| Removing the guide's feed | Who may change it, row 2, its exception's removal | STORY-013; kept: the telling (AC2) |
| A guide's own feed | Who may change it, row 2, all but its exception | STORY-012; kept: its exception's telling (AC2) |

## Constraints

| Id | Quoted whole | Story's own |
|---|---|---|
| Rule 11 | “When a guide leaves an outfitter account, their feed on that account is removed, any company feed tied to them is untied, and every busy time held for them is deleted, as rule 7 does. A departure that still names that guide closes to new bookings until the office names another guide in that guide's place, and only that lifts the close (PRD-001 D41); a checkout already started when it closes completes and its booking stands, with no new notice to the office (PRD-001 D22), and shows on the office's list as a clash, marked as made after the close (PRD-001 D35), and paying for a seat held before it closes is a new booking, which the closed departure refuses, while the held seat shows on the office's list as a clash and Waypoint does not tell the traveller it was held for: the office does (PRD-001 D21, D38); a seat held before it closes whose 48 hours have not run out when the departure opens again, after another guide is named, can be paid for, as a new booking on an open departure (PRD-001 D55). The office's list shows it as closed for that reason, orders its held seats and bookings by whichever deadline comes first, a hold's end or a balance date, with the deadline on each row, and asks the office to tell the travellers whose bookings were made after the close when it names a guide, and the reminder after two working days covers it too (PRD-001 D9, D12, D35, D38, D44). Either the guide, from their own login, or the office records that the guide has left. When the office records it, the guide is sent a message saying so and who recorded it; when the guide records it, the office is sent a message at once, with the departures it closed and the bookings on them (PRD-001 D13, D48; open: Q10).” | fourth and fifth sentences; Home: STORY-013 for the first two sentences and the third's first clause and reminder; STORY-023 for the third from "orders its held seats" to "when it names a guide" |
| Who may change it, row 8 | “Record that a guide has left an outfitter account / the guide, from their own login; the outfitter account, by whoever holds its login (PRD-001 D13; open: Q10) / the guide, when the office records it: a message saying so and who recorded it; the office, when the guide records it: a message at once with the departures it closed and the bookings on them (PRD-001 D48) / Another guide on the account who tries sees "..." and nothing changes” | Words: AC3 |
| Who may change it, row 2 | “Connect or remove a feed for a guide on an outfitter account / the guide, for their own feed, from their own login (PRD-001 D2; open: Q10) / the outfitter account: that a guide's feed is connected and when it was last read / Anyone else trying, the office included, sees "Only the guide can connect or remove this calendar." and the feed stays as it was. The one exception: when the office records that the guide has left the account, the feed is removed, and the guide is told who recorded it (rule 11, PRD-001 D13)” | its exception's telling (AC2); Home: STORY-012 for all but its exception; STORY-013 for its exception's removal |
| Ruling, Sam Rivera, 2026-12-20, on who recorded it | “Yes, 'who' names the account.” | decisions/DEC-020-prd-001-story-rulings.md, call 11, answering "Does "who recorded it", in the guide's message, name the person holding the login or the account?" (AC2) |

## Open questions

| OQ | Label | Question |
|---|---|---|
| OQ1 | owner call by 2027-02-26 (date: the story's own, before any build) | No words are given (Rule 11, fifth sentence; row 8); "who" names the account (Constraints). Sam Rivera to supply the words. |
| held in STORY-012 OQ1 | none | PRD-001 Q10 |
| held in STORY-001 OQ1 | none | PRD-001 Q2 |

## Links

- PRD-001: `prds/PRD-001-guide-calendar-sync.md`
- Users
- Rule 11
- Who may change it, rows 2 and 8
- Decisions D13 and D48
- Open questions Q2 and Q10
- Order 2
- Grill record: `prds/PRD-001-grill.md`
- blocked by STORY-012
- Rulings: `decisions/DEC-020-prd-001-story-rulings.md`, call 11

## Build brief (for engineers and coding agents)

The story above outranks this brief wherever the two differ.

**Terms**

- Outfitter: “A business with two or more guides, listing under one account. May have an office manager who handles bookings.” (context/glossary.md)
- Guide: “A qualified person who lists trips and leads them. May work alone or for an outfitter.” (context/glossary.md)
- Leaving: the story's own noun for the record "that the guide has left" (Rule 11)

**Must hold**

- AC1, E1: Rule 11; row 8; D13 and its Why; open: Q10, Q2
- AC2, E2: Rule 11; rows 2 and 8; D13; DEC-020 call 11; open: OQ1, Q10, Q2
- AC3, E3: row 8; open: Q10
- AC4, E4: Rule 11; row 8; D48, its words; open: Q10, Q2

**Where it lives**

not read from the code: the builder names it. The workspace names no repository.

**Seams**

seam not read from the code: the builder names it.

**First tests**

| Level | Name | Protects | Must reject | Leaves open |
|---|---|---|---|---|
| Unit | STORY-018 AC3: another guide cannot record a leaving | AC3, E3 | The record made, or other words | Q10: with no guide logins, AC3 drops, the story's own reading |
| Integration | STORY-018 AC1: a guide records their own leaving from their own login | AC1, E1 | Not recorded | Everything until Q10 is answered: pending if guides have no login; Q2 |
| Integration | STORY-018 AC4: a guide's own record sends the office its message at once | AC4, E4 | No message, a late one, words other than AC4's, or one missing the guide's name, a departure or a booking | Q10: pending if guides have no login; Q2 |
| End to end | STORY-018 AC2: the office records a test guide's leaving and the guide gets the message | AC2, E2 | No message, or one that does not say the outfitter account recorded it | The words (OQ1); Q10; Q2 |

**Test data**

Unit and integration tests make their data inside the test from the examples table. The workspace names no test account, so the builder names one for the end-to-end test; using no guide's real calendar is this story's own test-data choice.

**Approvals**

Sam Rivera, the story owner, signs the tests off before building starts. The workspace names no tester, so the owner signs alone.

**Done**

Every test named above passes in the build checks, the owner signs off, both builder rules in the build brief standard hold, and Q10 is answered, and if guides have no login of their own, AC1 is dropped as D13's Why says, AC4 with AC1, and AC3 by the story's own reading; OQ1's words are in AC2, with its test; Q2's answer is in AC2's tags. Then the hand-off note.

**Hands off**

- STORY-013: Rule 11, the first two sentences and the third's first clause and reminder; row 2, its exception's removal
- STORY-023: Rule 11, the rest of the third sentence
- STORY-012: row 2, all but its exception

## Change log

- 2027-03-08: superseded by PRD-002 (DEC-058), on Sam Rivera's yes in RUN-2027-03-08-1. Status, links, the note under the title and this line are the only changes.

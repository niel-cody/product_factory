---
id: STORY-015
type: story
title: Show travellers a closed seat with no sync claim
status: superseded
station: stories
owner: Sam Rivera
links: [PRD-001, STORY-001, PRD-002, DEC-058]
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, context/glossary.md]
updated: 2027-03-08
graded: none
light: amber
---

# Show travellers a closed seat with no sync claim

> Superseded on 2027-03-08 by [PRD-002](../prds/PRD-002-calendar-sync-for-solo-guides.md), release 1 for solo guides only (DEC-058). Kept as written, as notes for the second release.

## Story

As PER-004, the traveller who plans around the trip, I want a seat the read closed to look like any closed seat, with no claim that the calendar is live, so that availability promises no more than the read gives.

Size: S. Watch: yes, a traveller sees a busy-closed seat on the trip page. Stop: yes, travellers are told nothing new. Five days: yes, about two, on STORY-001's read. One session: yes, it loads what Links lists.

## Problem

Tickets about availability, a guide cancellation or a double-booking were 251 of 702 traveller tickets in October, 36%, and one review reads "I've stopped trusting the availability shown in the app." (PRD-001: Problem). [E: prds/PRD-001-guide-calendar-sync.md] A sync claim the read cannot keep, since it misses places with no feed, would cost that trust again at the next double-booking. [I]

## Acceptance criteria

- [ ] @STORY-015 @AC1 Given a departure closed by a busy time or by hand, When a traveller views it, Then its seat shows the same either way. (PRD-001: Scope, Travellers see seats, not sync; Who may change it, row 5) open: OQ1
- [ ] @STORY-015 @AC2 Given any traveller-facing page, When it speaks of a guide's availability, Then it never uses the words synced, live or real time. (PRD-001: Rule 8; Scope, Travellers see seats, not sync, third sentence)
- [ ] @STORY-015 @AC3 Given a departure a busy time closed, When a traveller tries to start a checkout on it, a checkout to pay for a seat held before the close included, Then no new checkout starts. (PRD-001: D6; Rule 4; D21; Scope, Travellers see seats, not sync, second sentence) open: STORY-001 OQ1, OQ1
- [ ] @STORY-015 @AC4 Given "a seat held before the close whose 48 hours have not run out when the departure opens again", When that traveller pays for it, Then it "can be paid for, as a new booking on an open departure". (PRD-001: Rule 4; D55) open: STORY-013 OQ3

## Examples

| ID | AC | Given | When | Then | Source |
|---|---|---|---|---|---|
| E1 | AC1 | Departure Saturday 13 March 2027, 09:00 start, 4-hour trip, so to 13:00, closed by busy 10:00 to 11:00 | A traveller opens the trip page | The seat shows as unavailable, exactly as for a seat closed by hand. open: OQ1 | PRD-001: Who may change it, row 5; Scope, Travellers see seats, not sync; illustrative: the date, the start, the 4-hour length and the busy time; calculated: 09:00 + 4 hours = 13:00 |
| E2 | AC1 | A Sunday 14 March departure like E1's, closed by hand | A traveller opens the trip page | Shown the same way as E1. open: OQ1 | PRD-001: Scope, Travellers see seats, not sync; illustrative: the date |
| E3 | AC2 | E1's guide, feed connected | A traveller reads the trip page and the booking confirmation | Neither says synced, live or real time about availability | PRD-001: Rule 8; illustrative: the two pages |
| E4 | AC3 | E1's departure | A traveller tries to start a checkout for one seat after the close | No checkout starts | PRD-001: D6; illustrative: one seat |
| E5 | AC3 | E1's departure, with one seat the guide held for a named traveller before the close | That traveller tries to start a checkout to pay for the held seat | No checkout starts. open: STORY-001 OQ1, OQ1 | PRD-001: Rule 4, D21, Scope, Travellers see seats, not sync; illustrative: the held seat |
| E6 | AC4 | E5's held seat, held at 11:00 on Friday 12 March 2027 | The busy time goes and the next read, at 08:00 on Saturday 13 March, reopens the departure; the traveller pays at 08:15 | The checkout starts, and the booking stands. open: STORY-013 OQ3 | PRD-001: Rule 4, D55; copied: the held seat, from E5; illustrative: the times; calculated: the hold runs to 11:00 on Sunday 14 March, 48 hours on |

Edges: closed by a busy time is E1, by hand E2, and the two must look the same; a hold still running at the reopen is E6.

A traveller looking at Saturday sees a closed seat, as they would if the guide had closed it by hand (E1, E2), and no page says the calendar is live (E3).

## Out of scope

| Thing | Hands off | Where it went |
|---|---|---|
| Solo closes | Rule 2, the first sentence and the first clause of the second and third | STORY-001; kept: none |
| Overlap edges | Rule 2, the second sentence after its first clause, and the fourth to seventh sentences | STORY-002; kept: none |
| Edits | Rule 2, third sentence, after its first clause | STORY-021; kept: none |
| Outfitter closes | Rule 3, first, second and fourth sentences, but the fourth's switch clause | STORY-010; kept: none |
| Switch | Rule 3, fourth sentence, its switch clause | STORY-021; kept: none |
| Undecided | Rule 3, third sentence | STORY-009; kept: none |
| Guide's clash | Rule 4, first sentence, and the second sentence's guide part | STORY-004; kept: none |
| Office's clash | Rule 4, second sentence, the office's part | STORY-016; kept: none |
| Telling the traveller | Rule 4, second sentence, from "and Waypoint does not tell the traveller" to the end of that clause | STORY-004 and STORY-016; kept: none |
| Checkouts at a read | Rule 4, last sentence, its read's close | STORY-004 and STORY-016; kept: none |
| Checkouts at an edit or switch | Rule 4, last sentence, the edit's and the switch's close | STORY-021; kept: none |
| Other viewers | Who may change it, row 5, all but its last sentence | STORY-005; kept: its last sentence (AC1, E1) |

## Constraints

| Id | Quoted whole | Story's own |
|---|---|---|
| Scope, Travellers see seats, not sync | “A seat closed by a busy time shows to travellers exactly as a seat closed by hand. Paying for a seat held before a busy time's close is refused as rule 4 says (PRD-001 D21), whatever today's behaviour is for a seat held before a close by hand, which the engineering lead states (open: Q16). No traveller page says the calendar is synced, live or real time (DEC-002-C4).” | none |
| Rule 8 | “No traveller-facing page uses the words synced, live or real time about a guide's availability.” | none |
| Rule 4 | “A read never cancels, moves or refunds a booking. When a busy time overlaps a departure with bookings or held seats, the departure closes to new bookings where rules 2 and 3 close it, and the clash is shown to the guide and, on an outfitter account, the office; paying for a seat held before the close is a new booking, which the closed departure refuses, and Waypoint does not tell the traveller the seat was held for: the guide does (PRD-001 D21); a seat held before the close whose 48 hours have not run out when the departure opens again can be paid for, as a new booking on an open departure (PRD-001 D55). A checkout already started when a read, an edit to the departure (rule 2) or the office's switch to close (rule 3) closes the departure completes, and its booking is a clash like any other (PRD-001 D6, D34, D54).” | its second sentence's clauses on paying for a seat held before the close, its refusal (AC3, E5), and on a hold still running at the reopen (AC4, E6); the rest: as Out of scope hands it |
| D6, heading | “A checkout already started when a read closes the departure completes; the departure closes to new checkouts and the clash goes to the guide under rule 4.” | the departure closing to new checkouts (AC3, E4); the rest: Rule 4, last sentence, as Out of scope hands it |
| Who may change it, row 5 | “See the busy times a feed holds / nobody: they are read, not edited / the guide, for their own feeds; the outfitter account, for its guides' feeds against its departures / Support agents and other guides see only "Busy (connected calendar)" on closed dates. Travellers see the seat as unavailable” | its last sentence; Home: STORY-005 for the rest |

## Open questions

| OQ | Label | Question |
|---|---|---|
| OQ1 | owner call by 2027-02-26 (date: Q16's) | PRD-001 Q16: "What does Waypoint do today with a seat held before the guide closes its departure by hand: can the traveller still pay for it, or is payment refused?" |
| held in STORY-013 OQ3 | none | PRD-001 Q13 |
| held in STORY-001 OQ1 | none | PRD-001 Q2 |

## Links

- PRD-001: `prds/PRD-001-guide-calendar-sync.md`
- Problem
- Users, PER-004
- Scope: Travellers see seats, not sync
- Rules 2, 3, 4 and 8
- Who may change it, row 5
- Decisions D6, D21 and D55
- Open questions Q2, Q13 and Q16
- Grill record: `prds/PRD-001-grill.md`
- blocked by STORY-001

## Build brief (for engineers and coding agents)

The story above outranks this brief wherever the two differ.

**Terms**

- Seat: “One traveller's place on a departure. A departure has a maximum number of seats set by the guide.” (context/glossary.md)
- Traveller: “A person who books a seat. May book for others: a family, a team or a club.” (context/glossary.md)
- Calendar sync: “Waypoint reading a guide's external calendar and blocking the busy times, without the guide copying them. Not built.” (context/glossary.md)

**Must hold**

- AC1, E1, E2: Scope, Travellers see seats, not sync; row 5; open: OQ1
- AC2, E3: Rule 8; Scope, Travellers see seats, not sync, third sentence
- AC3, E4, E5: D6; Rule 4; D21; Scope, Travellers see seats, not sync; AC3, E5, open: STORY-001 OQ1, OQ1
- AC4, E6: Rule 4; D55; open: STORY-013 OQ3

**Where it lives**

not read from the code: the builder names it. The workspace names no repository.

**Seams**

seam not read from the code: the builder names it.

**First tests**

| Level | Name | Protects | Must reject | Leaves open |
|---|---|---|---|---|
| Unit | STORY-015 AC1: a busy-closed seat and a hand-closed seat render the same | AC1, E1, E2 | Any difference a traveller can see | nothing: the check compares both |
| Integration | STORY-015 AC2: no traveller-facing page carries the three words about availability | AC2, E3 | Synced, live or real time on any traveller page | nothing: the check reads every traveller-facing page for the three words |
| Unit | STORY-015 AC3: a held seat cannot be paid for once a busy time closes its departure | AC3, E5 | A checkout started for E5's held seat | The clash the held seat shows (STORY-004 AC1); a leaving's close (STORY-013 AC2) |
| Unit | STORY-015 AC4: a hold still running when the departure reopens can be paid | AC4, E6 | No checkout for E6's held seat | Q13 (STORY-013 OQ3): a no drops AC4 |
| End to end | STORY-015 AC3: a traveller cannot start a checkout on a departure a test calendar closed | AC1, AC3, E1, E4 | A checkout started | The other pages (the integration test); a checkout already under way (STORY-004) |

**Test data**

Unit and integration tests make their data inside the test from the examples table. The workspace names no test account, so the builder names one for the end-to-end test; using no guide's real calendar is this story's own test-data choice.

**Approvals**

Sam Rivera, the story owner, signs the tests off before building starts. The workspace names no tester, so the owner signs alone.

**Done**

Every test named above passes in the build checks, the owner signs off, both builder rules in the build brief standard hold. Then the hand-off note.

**Hands off**

- STORY-001: Rule 2, the first sentence and the first clause of the second and third
- STORY-002: Rule 2, the second sentence after its first clause, and the fourth to seventh sentences
- STORY-021: Rule 2, third sentence, after its first clause; Rule 3, fourth sentence, its switch clause; Rule 4, last sentence, the edit's and the switch's close
- STORY-010: Rule 3, first, second and fourth sentences, but the fourth's switch clause
- STORY-009: Rule 3, third sentence
- STORY-005: row 5, all but its last sentence
- STORY-004: Rule 4, first sentence, its second sentence's guide part and telling-the-traveller clause, and its last sentence's read's close
- STORY-016: Rule 4, second sentence, the office's part and telling-the-traveller clause, and its last sentence's read's close on an outfitter departure

## Change log

- 2027-03-08: superseded by PRD-002 (DEC-058), on Sam Rivera's yes in RUN-2027-03-08-1. Status, links, the note under the title and this line are the only changes.

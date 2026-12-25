---
id: STORY-023
type: story
title: Show the office whom to tell after a guide leaves
status: superseded
station: stories
owner: Sam Rivera
links: [PRD-001, STORY-009, STORY-013, PRD-002, DEC-058]
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, context/glossary.md]
updated: 2027-03-08
graded: none
light: amber
---

# Show the office whom to tell after a guide leaves

> Superseded on 2027-03-08 by [PRD-002](../prds/PRD-002-calendar-sync-for-solo-guides.md), release 1 for solo guides only (DEC-058). Kept as written, as notes for the second release.

## Story

As PER-002, the outfitter's booking manager, I want the bookings and held seats on a leaver's departures listed by deadline, with a dated mark for each traveller I have told, so that the office knows whom to tell and whom it has told (PRD-001: Rule 17, first sentence).

Size: M. Watch: yes, a test leaving lists the departure's bookings in deadline order, each with a told mark the office can set. Stop: yes, the office knows whom to tell and whom it has told. Five days: yes, about four, on STORY-009 and STORY-013. One session: yes, it loads what Links lists.

## Problem

After a leaving, the office tells each booked traveller and marks it (PRD-001: Rule 17, first sentence). [E: prds/PRD-001-guide-calendar-sync.md] Untold, a traveller can pay the balance still expecting that guide (PRD-001: D44, Why). [I]

## Acceptance criteria

- [ ] @STORY-023 @AC1 Given a departure closed under rule 11 with bookings, held seats or both, When the office opens its list, Then they show "in order of whichever deadline comes first, a hold's end or a balance date, with the deadline on each row", and, where it has bookings, the list asks the office "to tell each booked traveller that the guide has left". (PRD-001: Rule 11, third sentence; Rule 17, first sentence; D9; D38) open: OQ2
- [ ] @STORY-023 @AC2 Given a departure closed under rule 11 and a checkout on it started before that close and completed after it, When the office opens its list, Then the booking shows as a clash, "marked as made after the close". (PRD-001: Rule 11, second sentence; D35) open: OQ1, OQ2
- [ ] @STORY-023 @AC3 Given a booking on a departure closed under rule 11, When the office tells that traveller of the leaving, and of the naming, Then it marks the booking "as told on its list, with the date and time, each time". (PRD-001: Rule 17, first sentence; D44; D61) open: OQ2
- [ ] @STORY-023 @AC4 Given a departure closed under rule 11, with bookings or not (Rule 17, first sentence, as session 10 amended it), When the office names a guide in the leaver's place (Rule 11, second sentence; D41; a guide already on the departure, D52: STORY-024 OQ6), Then the list asks it to tell each booked traveller again, those "whose bookings were made after the close" among them; the office also "tells each traveller whose seat was held before the close and whose hold still runs, and marks the held seat as told, with the date and time"; the naming keeps its time (D61). (PRD-001: Rule 11, third sentence; Rule 17, first sentence; D35; D44; D56; D61) open: OQ1, OQ2, STORY-013 OQ3, STORY-024 OQ6
- [ ] @STORY-023 @AC5 Given a held seat marked as told, whose hold still runs, When that traveller pays for it, Then the booking keeps the held seat's mark. (PRD-001: Rule 17, first sentence; Rule 11, second sentence; D55; D56) open: STORY-013 OQ3
- [ ] @STORY-023 @AC6 Given a departure closed under rule 11 that has bookings, still closed, When it is a week before its first balance date, Then "the reminder after two working days repeats each working day" from then. (PRD-001: Rule 17, first sentence; Rule 11, third sentence, its reminder, by id, Home: STORY-013; D43) open: STORY-009 OQ1, STORY-013 OQ1

## Examples

| ID | AC | Given | When | Then | Source |
|---|---|---|---|---|---|
| E1 | AC1 | Departure Wednesday 19 May 2027, 09:00 start, 4-hour trip, naming guide A only; traveller T1 booked, balance due Wednesday 5 May 2027; a seat held for traveller T2 at 11:00 on Sunday 18 April 2027; guide A's leaving recorded at 10:00 on Monday 19 April 2027 (STORY-013) | The office opens its list | T2's held seat first, with Tuesday 20 April 2027, 11:00; then T1's booking, with Wednesday 5 May 2027. open: OQ2 | PRD-001: Rules 11 and 17, D38; glossary, Balance and Hold; illustrative: the dates, the times and the travellers; calculated: 19 May 2027 less 14 days = 5 May 2027; 11:00 on 18 April + 48 hours = 11:00 on 20 April |
| E2 | AC2 | E1's departure; traveller T3's checkout started at 09:58 on 19 April 2027 and completed at 10:03 | The office opens its list | T3's booking shows as a clash, marked as made after the close. open: OQ1, OQ2 | PRD-001: Rule 11, D22, D35; copied: E1's departure and the leaving's time; illustrative: the checkout times |
| E3 | AC3 | E1's booking for T1 | The office tells T1 that guide A has left, at 08:15 on Tuesday 20 April 2027 | T1's booking marked told, 20 April 2027, 08:15. open: OQ2 | PRD-001: Rule 17, D44, D61; copied: T1, from E1; illustrative: the date and time |
| E4 | AC4 | E1 to E3; T2's hold still runs | The office names guide B at 09:00 on Tuesday 20 April 2027 | The list asks the office to tell T1 and T3 again; the office tells T2 at 09:20 and T2's held seat is marked told, 20 April 2027, 09:20; the naming keeps its time, 09:00, after T1's 08:15 mark. open: OQ1, OQ2, STORY-013 OQ3 | PRD-001: Rules 11 and 17, D35, D44, D56, D61; copied: the travellers and the hold, from E1 to E3; illustrative: the naming's and telling's times |
| E5 | AC5 | E4's held seat, marked told on 20 April 2027 | T2 pays for it at 10:30 that day, before the hold ends at 11:00 | T2's booking keeps the mark of 20 April 2027, 09:20. open: STORY-013 OQ3 | PRD-001: Rule 17, Rule 11, D55, D56; copied: the mark and the hold's end, from E1 and E4; illustrative: the payment's time |
| E6 | AC6 | E1's departure, still closed, no guide named; the reminder after two working days sent at 10:00 on Wednesday 21 April 2027 | It is Wednesday 28 April 2027, a week before the first balance date | Reminded that day and each working day after it. open: STORY-009 OQ1, STORY-013 OQ1 | PRD-001: Rules 11 and 17, D43; copied: the leaving and the balance date, from E1; calculated: 10:00 Monday 19 April + two working days = 10:00 Wednesday 21 April, counted Monday to Friday (STORY-009 OQ1, STORY-013 OQ1); 5 May 2027 less 7 days = 28 April 2027 |
| E7 | AC1, AC4 | A departure Thursday 20 May 2027, naming guide C only, no bookings; a seat held for traveller T6 at 11:00 on Monday 19 April 2027, before guide C's leaving at 12:00 that day | The office opens its list, then names guide B at 09:00 on Tuesday 20 April 2027 and tells T6 at 09:10 | T6's held seat listed with Wednesday 21 April 2027, 11:00, and no ask; then T6's seat marked told, 20 April 2027, 09:10. open: OQ2, STORY-013 OQ3 | PRD-001: Rules 11 and 17, D56; PRD-001-grill, session 10; illustrative: the departure, the times and the traveller; calculated: 11:00 on 19 April + 48 hours = 11:00 on 21 April |

Edges: a hold ending before a balance at E1; held seats and no bookings E7; a checkout across the close E2; the second telling E4; a held seat paid after the naming E5; the daily reminder E6.

Guide A leaves a month before a May departure: T2's hold, ending the next day, shows above T1's balance, and each telling is marked (E1, E3).

## Out of scope

| Thing | Hands off | Where it went |
|---|---|---|
| Leaving's close | Rule 11, first sentence, the second but its mark after the close, and the third's "shows it as closed for that reason" and its reminder | STORY-013; kept: by id (Constraints: the Rule 11 row) |
| Recording | Rule 11, fourth and fifth sentences | STORY-018; kept: none |
| Undecided list | Rule 10 | STORY-009; kept: by id (the reminder: AC6) |
| Support | Rule 17, second, fifth and sixth sentences, and the fourth's support step | STORY-024; kept: none |
| Refunds | Rule 17, third and fourth sentences, their refunds after the pilot | STORY-025; kept: none |
| Pilot refunds | Rule 17, third and fourth sentences, their refunds during the pilot | not planned: support's guidance (Dependencies: Support's guidance and alerts after a leaving; D45, D49); kept: none |

## Constraints

| Id | Quoted whole | Story's own |
|---|---|---|
| Rule 17 | “When rule 11 closes a departure that has bookings, the office's list shows those bookings with the departure's held seats, in order of whichever deadline comes first, a hold's end or a balance date, with the deadline on each row, and asks the office to tell each booked traveller that the guide has left, and to tell them again when it names a guide, marking the booking as told on its list, with the date and time, each time (PRD-001 D38, D44); when it names a guide on any departure rule 11 closed, with bookings or not, it also tells each traveller whose seat was held before the close and whose hold still runs, and marks the held seat as told, with the date and time, a mark the booking keeps if that traveller pays for the seat (PRD-001 D55, D56); the reminder after two working days repeats each working day from a week before the first balance date (PRD-001 D43). If no guide is named three working days before a balance on such a departure falls due, support is alerted: it reads a booking with no mark as not told and tells that traveller, and holds that balance where it can, or refunds it and charges it again only once a guide is named and either that traveller's week to cancel, set out below, has ended or the traveller says they are going (PRD-001 D43, D44, D49). A traveller who cancels a booking on such a departure before a guide is named gets a full refund of what they paid Waypoint on request, whoever cancels, as for a weather cancellation: during the pilot through a line in support's guidance, and after it through a rule in the refund logic (PRD-001 D45). Once the office names a new guide on such a departure, a booked traveller who cancels within seven days of being told of the new guide, as the mark's date shows, and before the departure starts, gets a full refund of what they paid Waypoint on request, not cut short by the balance date, and a balance charged inside those seven days is refunded too; support reads a booking whose mark, by its time, is older than the naming as not told of the new guide, tells that traveller and marks it: during the pilot through support's guidance, and after it through the refund logic (PRD-001 D49); a traveller who pays for a held seat after the naming (PRD-001 D55) gets the same seven days, from being told or from paying, whichever comes later (PRD-001 D56). Seven days before any departure still closed under rule 11 starts, with bookings or not, if no guide is named, support asks the office to name one or to cancel with a full refund (PRD-001 D46, D59); whether the payout run skips a departure still closed under rule 11 at its start is decided with Q14 (open: Q14). During the pilot, none of these steps changes the payment flow (PRD-001 D6; open: Q15).” | first sentence (AC1, AC3 to AC6); Home: STORY-023 (the second, the fourth's support step, the fifth and the sixth: STORY-024; the third and fourth's refunds after the pilot: STORY-025; their refunds during the pilot: not planned, support's guidance) |
| Rule 11 | “When a guide leaves an outfitter account, their feed on that account is removed, any company feed tied to them is untied, and every busy time held for them is deleted, as rule 7 does. A departure that still names that guide closes to new bookings until the office names another guide in that guide's place, and only that lifts the close (PRD-001 D41); a checkout already started when it closes completes and its booking stands, with no new notice to the office (PRD-001 D22), and shows on the office's list as a clash, marked as made after the close (PRD-001 D35), and paying for a seat held before it closes is a new booking, which the closed departure refuses, while the held seat shows on the office's list as a clash and Waypoint does not tell the traveller it was held for: the office does (PRD-001 D21, D38); a seat held before it closes whose 48 hours have not run out when the departure opens again, after another guide is named, can be paid for, as a new booking on an open departure (PRD-001 D55). The office's list shows it as closed for that reason, orders its held seats and bookings by whichever deadline comes first, a hold's end or a balance date, with the deadline on each row, and asks the office to tell the travellers whose bookings were made after the close when it names a guide, and the reminder after two working days covers it too (PRD-001 D9, D12, D35, D38, D44). Either the guide, from their own login, or the office records that the guide has left. When the office records it, the guide is sent a message saying so and who recorded it; when the guide records it, the office is sent a message at once, with the departures it closed and the bookings on them (PRD-001 D13, D48; open: Q10).” | (the second's mark after the close: AC2; the third sentence but its reason and reminder: AC1, AC4; by id, the second's naming and paid-hold clauses: AC4, AC5, and the third's reminder: AC6); Home: STORY-013 (the fourth and fifth sentences: STORY-018) |

## Open questions

| OQ | Label | Question |
|---|---|---|
| OQ1 | owner call by 2027-02-26 (date: Q12's) | PRD-001 Q12: "Do Waypoint's booking records keep when each departure closed, by a read, by an edit to it, by the office's switch to close or by a guide's leaving?" Its Blocks cell names "the mark on the office's list for a booking made after a leaving's close (PRD-001 D35); if the records do not keep it, it is built before the pilot". |
| OQ2 | owner call by 2027-02-26 (date: the story's own, before any build) | What words does the office's list show for a row's deadline, the ask to tell, a told mark and a booking made after the close? |
| held in STORY-009 OQ1 | none | How two working days are counted |
| held in STORY-013 OQ1 | none | When a leaving's two working days start |
| held in STORY-012 OQ1 | none | PRD-001 Q10, which Rule 11 as quoted carries |
| held in STORY-013 OQ3 | none | PRD-001 Q13 |
| held in STORY-024 OQ2 | none | PRD-001 Q14 |
| held in STORY-024 OQ3 | none | PRD-001 Q15 |
| held in STORY-024 OQ6 | none | session 11: D52's naming |

## Links

- PRD-001: `prds/PRD-001-guide-calendar-sync.md`
- Rules 10, 11 and 17
- Decisions D9, D22, D35, D38, D41, D43, D44, D52, D55, D56 and D61
- Open questions Q12, Q13, Q14 and Q15
- Order 2
- Grill record: `prds/PRD-001-grill.md`, sessions 4, 6 and 10
- blocked by STORY-009 and STORY-013

## Build brief (for engineers and coding agents)

The story above outranks this brief wherever the two differ.

**Terms**

- Hold: “A seat a guide reserves for a named traveller without payment. Ends after 48 hours with no reminder to anyone.” (context/glossary.md)
- Balance: “The rest of the fare. Charged 14 days before departure by default. Guides can move the due date on multi-day trips.” (context/glossary.md)
- Told mark: Rule 17's mark "as told on its list, with the date and time", on a booking or a held seat

**Must hold**

- AC1, E1, E7: Rule 11; Rule 17; D9; D38; D56; open: OQ2
- AC2, E2: Rule 11; D22; D35; open: OQ1, OQ2
- AC3, E3: Rule 17; D44; D61; open: OQ2
- AC4, E4: Rule 11; Rule 17; D35; D41; D44; D52; D56; D61; open: OQ1, OQ2, STORY-013 OQ3, STORY-024 OQ6
- AC5, E5: Rule 17; Rule 11, second sentence; D55; D56; open: STORY-013 OQ3
- AC6, E6: Rule 17; Rule 11, its reminder; D43; open: STORY-009 OQ1, STORY-013 OQ1

**Where it lives**

not read from the code: the builder names it. The workspace names no repository.

**Seams**

seam not read from the code: the builder names it.

**First tests**

| Level | Name | Protects | Must reject | Leaves open |
|---|---|---|---|---|
| Unit | STORY-023 AC1: the list orders by the first deadline and shows it | AC1, E1, E7 | T1 above T2, a row with no deadline, or E7's held seat untold or unmarked at the naming | the words (OQ2) |
| Unit | STORY-023 AC2: a booking made after the close is marked so | AC2, E2 | T3's booking unmarked, or not a clash | Whether the records keep when a departure closed (OQ1); the words (OQ2) |
| Unit | STORY-023 AC3: each telling is marked with its date and time, a held seat's included, and a payment keeps it | AC3, AC4, AC5, E3 to E5 | A mark with no date or time, T3 missing from E4's ask, the naming's time not kept, or E5's booking without the mark | Q13, through STORY-013 OQ3; Q12 (OQ1); the words (OQ2); naming a guide already on the departure (STORY-024 OQ6) |
| Integration | STORY-023 AC6: the reminder repeats each working day from a week before the first balance | AC6, E6 | No reminder on 28 April, or a working day missed after it | The counting (STORY-009 OQ1) and the start (STORY-013 OQ1) |
| End to end | STORY-023 AC1: the office records a test guide's leaving, sees the list by deadline and marks a test traveller told | AC1, AC3, E1, E3 | A row out of order, or a mark not kept | the words (OQ2) |

**Test data**

Unit and integration tests make their data inside the test from the examples table. The workspace names no test account, so the builder names one for the end-to-end test; using no real traveller's booking is this story's own test-data choice.

**Approvals**

Sam Rivera, the story owner, signs the tests off before building starts. The workspace names no tester, so the owner signs alone.

**Done**

Every test named above passes in the build checks, the owner signs off, both builder rules in the build brief standard hold, and OQ1's answer is in AC2. Then the hand-off note.

**Hands off**

- STORY-013: Rule 11, first sentence, the second but its mark after the close, and the third's reason and reminder
- STORY-018: Rule 11, fourth and fifth sentences
- STORY-009: Rule 10
- STORY-024: Rule 17, second, fifth and sixth sentences, and the fourth's support step
- STORY-025: Rule 17, third and fourth sentences, their refunds after the pilot

## Change log

- 2027-03-08: superseded by PRD-002 (DEC-058), on Sam Rivera's yes in RUN-2027-03-08-1. Status, links, the note under the title and this line are the only changes.

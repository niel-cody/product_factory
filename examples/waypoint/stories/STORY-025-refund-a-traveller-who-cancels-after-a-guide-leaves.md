---
id: STORY-025
type: story
title: Refund a traveller who cancels after a guide leaves
status: superseded
station: stories
owner: Sam Rivera
links: [PRD-001, STORY-013, STORY-023, STORY-024, PRD-002, DEC-058]
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, context/glossary.md]
updated: 2027-03-08
graded: none
light: amber
---

# Refund a traveller who cancels after a guide leaves

> Superseded on 2027-03-08 by [PRD-002](../prds/PRD-002-calendar-sync-for-solo-guides.md), release 1 for solo guides only (DEC-058). Kept as written, as notes for the second release.

## Story

As PER-004, the traveller who plans around the trip, when my departure's guide has left, I want a full refund if I cancel before a new guide is named or within a week of hearing who, so that I do not lose money because the outfitter lost its guide.

Size: M. Watch: yes, a test traveller cancels on a leaver's departure and is refused nothing. Stop: yes, the refund logic carries rule 17 once the pilot ends. Five days: yes, about three, on STORY-013 and STORY-023. One session: yes, it loads what Links lists.

## Problem

"A traveller should not lose money because the outfitter lost its guide." (PRD-001: D45, Why). [E: prds/PRD-001-guide-calendar-sync.md] After the pilot, without a rule in the refund logic, the trip's cancellation policy would cut the refund. [I]

## Acceptance criteria

- [ ] @STORY-025 @AC1 Given a booking on a departure closed under rule 11 and no guide named (a guide already on it, named in the leaver's place: STORY-024 OQ6), When it is cancelled, "whoever cancels", and the traveller asks, Then they get "a full refund of what they paid Waypoint", as for a weather cancellation. (PRD-001: Rule 17, third sentence; D45; Rule 11, second sentence; D52) open: OQ3, OQ4, STORY-001 OQ1, STORY-024 OQ6
- [ ] @STORY-025 @AC2 Given a new guide named on a departure closed under rule 11 and a booked traveller told of it, as the mark's date shows (STORY-023 AC3; a mark older than the naming: STORY-024 AC3), When that traveller cancels within seven days of the mark's date (the count's start: D61) and before the departure starts, and asks, Then they get AC1's full refund, "not cut short by the balance date". (PRD-001: Rule 17, fourth sentence; D49; D61) open: OQ1, OQ3, STORY-001 OQ1
- [ ] @STORY-025 @AC3 Given a booking whose balance was charged inside the seven days of AC2, When the traveller cancels as AC2, Then that balance is refunded too. (PRD-001: Rule 17, fourth sentence; D49) open: OQ1, STORY-001 OQ1
- [ ] @STORY-025 @AC4 Given a traveller who pays for a held seat after a new guide is named on a departure closed under rule 11 (D55), When they cancel within seven days "from being told or from paying, whichever comes later", before the departure starts, and ask, Then they get the same refund. (PRD-001: Rule 17, fourth sentence; D56; Rule 11, second sentence) open: OQ1, STORY-001 OQ1, STORY-013 OQ3
- [ ] @STORY-025 @AC5 Given a new guide named on a departure closed under rule 11, When a booked traveller cancels past the seven days of AC2 or AC4, or after the departure starts, and asks, Then this rule adds nothing: the trip's cancellation policy sets the refund (the story's own reading: glossary, Cancellation policy; no guide named at the start: OQ4). (PRD-001: Rule 17, fourth sentence; D49) open: OQ1, OQ3, OQ4, STORY-001 OQ1
- [ ] @STORY-025 @AC6 Given the pilot still running, When any such cancellation comes in, Then the refund logic does not change: support refunds from its guidance (Dependencies), as "During the pilot, none of these steps changes the payment flow". (PRD-001: Rule 17, third, fourth and sixth sentences; D6; D45; D49) open: OQ2, STORY-024 OQ3

## Examples

| ID | AC | Given | When | Then | Source |
|---|---|---|---|---|---|
| E1 | AC1 | Departure Wednesday 15 September 2027, naming guide A only; guide A's leaving recorded at 10:00 on Monday 16 August 2027; traveller T3 booked, deposit paid; no guide named | T3 cancels at 09:00 on Tuesday 17 August 2027 and asks for a refund | T3 gets back all T3 paid Waypoint. open: STORY-001 OQ1 | PRD-001: Rule 17, D45; glossary, Weather cancellation; illustrative: the dates, the times and the traveller |
| E2 | AC1 | E1's departure; traveller T4 booked | The office cancels T4's booking at 11:00 on 17 August 2027, and T4 asks for a refund | T4 gets back all T4 paid Waypoint. open: STORY-001 OQ1 | PRD-001: Rule 17, D45 ("whoever cancels"); copied: E1's departure; illustrative: T4 and the time |
| E3 | AC2 | E1's departure; the office names guide B at 15:00 on 17 August 2027 and marks T1 told at 15:20 that day | T1 cancels on Monday 23 August 2027 and asks | T1 gets back all T1 paid Waypoint. open: OQ1, STORY-001 OQ1 | PRD-001: Rule 17, D49, D61; copied: E1's departure; illustrative: T1, the naming's date, the times and the cancel date |
| E4 | AC3 | Departure Saturday 4 September 2027, guide A's leaving as E1; guide B named on it at 15:00 on 17 August 2027; T5 marked told at 15:30 that day; T5's balance charged on Saturday 21 August 2027 | T5 cancels on Monday 23 August 2027 and asks | T5 gets back the deposit and the balance. open: OQ1, STORY-001 OQ1 | PRD-001: Rule 17, D49; glossary, Balance; copied: the leaving, from E1; illustrative: the departure, the naming, T5's mark and the cancel date; calculated: 4 September 2027 less 14 days = 21 August 2027 |
| E5 | AC4 | E1's departure; a seat held for T2 at 09:00 on 16 August 2027, still running at the naming; T2 marked told at 15:10 on 17 August | T2 pays at 08:00 on Wednesday 18 August, then cancels on Tuesday 24 August 2027 and asks | T2 gets back all T2 paid Waypoint: the week runs from the payment, the later date. open: OQ1, STORY-001 OQ1, STORY-013 OQ3 | PRD-001: Rule 17, D55, D56; copied: the departure and the naming, from E1 and E3; calculated: 09:00 on 16 August + 48 hours = 09:00 on 18 August; illustrative: the times, the payment's date and the cancel date |
| E6 | AC5 | E3's departure and T1's mark | T1 cancels on Thursday 26 August 2027, nine days after the mark, and asks | The trip's cancellation policy sets T1's refund. open: OQ1, STORY-001 OQ1 | PRD-001: Rule 17, D49; glossary, Cancellation policy; copied: T1's mark, from E3; illustrative: the cancel date; calculated: 17 August + 9 days = 26 August |
| E7 | AC6 | A pilot that started on Wednesday 12 May 2027; a leaver's departure with no guide named | A traveller cancels on Monday 7 June 2027 and asks | Support refunds from its guidance; the refund logic is unchanged. open: OQ2, STORY-024 OQ3 | PRD-001: Rule 17, D6, D8, Order 4; copied: D8's latest start; illustrative: the cancel date; calculated: 12 May 2027 + 6 weeks = 23 June 2027 |

Edges: before a naming E1, by the office E2; inside the week E3, with a balance charged in it E4; a held seat paid after the naming E5; past the week E6; during the pilot E7 (between naming and telling: OQ3; after a guideless start: OQ4).

T3 cancels the morning after guide A leaves and gets every penny back (E1).

## Out of scope

| Thing | Hands off | Where it went |
|---|---|---|
| The list | Rule 17, first sentence | STORY-023; kept: by id (Constraints: the Rule 17 row) |
| Alerts | Rule 17, second and fifth sentences, the fourth's support step and the sixth | STORY-024; kept: by id (Constraints: the Rule 17 row) |
| Pilot refunds | Rule 17, third and fourth sentences, during the pilot | not planned: support's guidance (Dependencies: Support's guidance and alerts after a leaving; D45, D49); kept: by id (Constraints: the Rule 17 row) |
| Leaving's close | Rule 11, second sentence | STORY-013; kept: by id (no guide named, the naming and a held seat paid after it: AC1, AC4) |

## Constraints

| Id | Quoted whole | Story's own |
|---|---|---|
| Rule 17 | “When rule 11 closes a departure that has bookings, the office's list shows those bookings with the departure's held seats, in order of whichever deadline comes first, a hold's end or a balance date, with the deadline on each row, and asks the office to tell each booked traveller that the guide has left, and to tell them again when it names a guide, marking the booking as told on its list, with the date and time, each time (PRD-001 D38, D44); when it names a guide on any departure rule 11 closed, with bookings or not, it also tells each traveller whose seat was held before the close and whose hold still runs, and marks the held seat as told, with the date and time, a mark the booking keeps if that traveller pays for the seat (PRD-001 D55, D56); the reminder after two working days repeats each working day from a week before the first balance date (PRD-001 D43). If no guide is named three working days before a balance on such a departure falls due, support is alerted: it reads a booking with no mark as not told and tells that traveller, and holds that balance where it can, or refunds it and charges it again only once a guide is named and either that traveller's week to cancel, set out below, has ended or the traveller says they are going (PRD-001 D43, D44, D49). A traveller who cancels a booking on such a departure before a guide is named gets a full refund of what they paid Waypoint on request, whoever cancels, as for a weather cancellation: during the pilot through a line in support's guidance, and after it through a rule in the refund logic (PRD-001 D45). Once the office names a new guide on such a departure, a booked traveller who cancels within seven days of being told of the new guide, as the mark's date shows, and before the departure starts, gets a full refund of what they paid Waypoint on request, not cut short by the balance date, and a balance charged inside those seven days is refunded too; support reads a booking whose mark, by its time, is older than the naming as not told of the new guide, tells that traveller and marks it: during the pilot through support's guidance, and after it through the refund logic (PRD-001 D49); a traveller who pays for a held seat after the naming (PRD-001 D55) gets the same seven days, from being told or from paying, whichever comes later (PRD-001 D56). Seven days before any departure still closed under rule 11 starts, with bookings or not, if no guide is named, support asks the office to name one or to cancel with a full refund (PRD-001 D46, D59); whether the payout run skips a departure still closed under rule 11 at its start is decided with Q14 (open: Q14). During the pilot, none of these steps changes the payment flow (PRD-001 D6; open: Q15).” | (the first sentence's told marks, by id: AC2 to AC5; the third and fourth sentences, their refunds after the pilot: AC1 to AC5, and their pilot route, by id: AC6; the sixth, a limit: AC6); Home: STORY-025 (the first: STORY-023; the second, the fourth's support step, the fifth and the sixth: STORY-024; the third and fourth's refunds during the pilot: not planned, support's guidance) |

## Open questions

| OQ | Label | Question |
|---|---|---|
| OQ1 | owner call by 2027-02-26 (date: the story's own, before any build) | Counted from the told mark's date (D61), does the seventh day run to its end? |
| OQ2 | owner call by 2027-02-26 (date: the story's own, before any build) | On what date does the pilot start (Order 4: six weeks; D8: by 12 May 2027), and so when does the refund logic take over? |
| OQ3 | owner call by 2027-02-26 (date: the story's own, before any build) | What refund does a booked traveller get who cancels after a guide is named but before being told (rule 17: neither its third sentence nor its fourth)? |
| OQ4 | owner call by 2027-02-26 (date: the story's own, before any build; grill session 11) | Does the full refund before a guide is named end at the departure's start (D45; D46; weather cancellation: "up to the start time"; session 4: D49's week ends there)? |
| held in STORY-001 OQ1 | none | PRD-001 Q2 |
| held in STORY-013 OQ3 | none | PRD-001 Q13 |
| held in STORY-024 OQ2 | none | PRD-001 Q14 |
| held in STORY-024 OQ3 | none | PRD-001 Q15 |
| held in STORY-024 OQ6 | none | session 11: D52's naming |

## Links

- PRD-001: `prds/PRD-001-guide-calendar-sync.md`
- Users, PER-004
- Rules 11 and 17
- Dependencies: support's guidance and alerts after a leaving
- Decisions D6, D8, D45, D46, D49, D52, D55, D56 and D61
- Order 4
- Open questions Q2, Q13, Q14 and Q15
- Grill record: `prds/PRD-001-grill.md`, sessions 4 and 10
- blocked by STORY-013 and STORY-023

## Build brief (for engineers and coding agents)

The story above outranks this brief wherever the two differ.

**Terms**

- Weather cancellation: “A guide cancelling for weather, conditions or safety, up to the start time. The traveller gets a full refund of what they paid Waypoint.” (context/glossary.md)
- Cancellation policy: “One of three presets (flexible, moderate, strict) the guide picks for each trip. Sets the refund when a traveller cancels.” (context/glossary.md)
- Balance: “The rest of the fare. Charged 14 days before departure by default. Guides can move the due date on multi-day trips.” (context/glossary.md)

**Must hold**

- AC1, E1, E2: Rule 17, third sentence; D45; Rule 11, second sentence; D52; open: OQ3, OQ4, STORY-001 OQ1, STORY-024 OQ6
- AC2, E3: Rule 17, fourth sentence; D49; D61; open: OQ1, OQ3, STORY-001 OQ1
- AC3, E4: Rule 17, fourth sentence; D49; open: OQ1, STORY-001 OQ1
- AC4, E5: Rule 17, fourth sentence; D55; D56; open: OQ1, STORY-001 OQ1, STORY-013 OQ3
- AC5, E6: Rule 17, fourth sentence; D49; glossary, Cancellation policy, the story's own reading; open: OQ1, OQ3, OQ4, STORY-001 OQ1
- AC6, E7: Rule 17, sixth sentence; D6; Dependencies, support's guidance; open: OQ2, STORY-024 OQ3

**Where it lives**

not read from the code: the builder names it. The workspace names no repository.

**Seams**

seam not read from the code: the builder names it.

**First tests**

| Level | Name | Protects | Must reject | Leaves open |
|---|---|---|---|---|
| Unit | STORY-025 AC1: a cancellation before a naming refunds in full | AC1, E1, E2 | Any refund less than all paid, or E2 refused because the office cancelled | Q2 (STORY-001 OQ1); after the start (OQ4); a guide already on it named (STORY-024 OQ6) |
| Unit | STORY-025 AC2: a cancellation in the week after the telling refunds in full | AC2, AC3, E3, E4 | A refund cut by the balance date, or E4's balance kept | The counting (OQ1); before the telling (OQ3) |
| Unit | STORY-025 AC4: a held seat paid after the naming gets the week from the payment | AC4, E5 | E5 refused, or its week counted from the telling | Q13 (STORY-013 OQ3): a no drops AC4 |
| Unit | STORY-025 AC5: past the week, the cancellation policy applies | AC5, E6 | A full refund under this rule for E6 | The counting (OQ1); before the telling (OQ3); no guide named at the start (OQ4); Q2 (STORY-001 OQ1) |
| Integration | STORY-025 AC6: the refund logic is unchanged while the pilot runs | AC6, E7 | Any change to the refund logic or payment flow during the pilot | The pilot's start date, and so its end (OQ2) |

**Test data**

Unit and integration tests make their data inside the test from the examples table. Using no real traveller's booking is this story's own test-data choice.

**Approvals**

Sam Rivera, the story owner, signs the tests off before building starts. The workspace names no tester, so the owner signs alone.

**Done**

Every test named above passes in the build checks, the owner signs off, both builder rules in the build brief standard hold. Then the hand-off note.

**Hands off**

- STORY-023: Rule 17, first sentence
- STORY-024: Rule 17, second and fifth sentences, the fourth's support step and the sixth
- STORY-013: Rule 11, second sentence

## Change log

- 2027-03-08: superseded by PRD-002 (DEC-058), on Sam Rivera's yes in RUN-2027-03-08-1. Status, links, the note under the title and this line are the only changes.

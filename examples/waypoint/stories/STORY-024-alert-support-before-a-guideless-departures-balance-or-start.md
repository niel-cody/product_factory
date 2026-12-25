---
id: STORY-024
type: story
title: Alert support before a guideless departure's balance or start
status: superseded
station: stories
owner: Sam Rivera
links: [PRD-001, STORY-023, PRD-002, DEC-058]
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, context/glossary.md, decisions/DEC-057-waypoint-raises-supports-alerts-after-a-leaving.md]
updated: 2027-03-08
graded: none
light: amber
---

# Alert support before a guideless departure's balance or start

> Superseded on 2027-03-08 by [PRD-002](../prds/PRD-002-calendar-sync-for-solo-guides.md), release 1 for solo guides only (DEC-058). Kept as written, as notes for the second release.

## Story

As a support agent, who handles traveller tickets (not a panel persona; PRD-001: Users), I want an alert when a departure a guide's leaving closed still has no guide named before a balance date or its start, with the told marks to hand, so that I reach each traveller in time.

Size: S. Watch: yes, a test departure with no guide named raises the alert on the day it falls. Stop: yes, support hears in time to act. Five days: yes, about two, on STORY-023. One session: yes, it loads what Links lists.

## Problem

"Support agents handle traveller tickets" (PRD-001: Users). [E: prds/PRD-001-guide-calendar-sync.md] Otherwise a balance is charged, or a start date comes, for a departure nobody leads, and support hears of it from the traveller. [I]

## Acceptance criteria

- [ ] @STORY-024 @AC1 Given a departure closed under rule 11 that has bookings and no guide named (a guide already on it, named in the leaver's place: OQ6), When it is "three working days before a balance on such a departure falls due", Then Waypoint alerts support, as "support is alerted". (PRD-001: Rule 17, second sentence; Rule 11, second sentence; D43; D52; D59) open: OQ3, OQ5, OQ6, STORY-001 OQ1
- [ ] @STORY-024 @AC2 Given that alert, When support opens it, Then it shows the told marks of each booking on the departure, or none (the story's own: every row, and none), as DEC-057 sets: "the alert shows the told mark of `decisions/DEC-044-booked-travellers-told-of-a-leaving.md`", so that support "reads a booking with no mark as not told". (PRD-001: Rule 17, second sentence; D44; D61; DEC-057, its Decision) open: STORY-001 OQ1
- [ ] @STORY-024 @AC3 Given a departure closed under rule 11 that has bookings, on which the office has named another guide, When support reads a booking on the office's list (STORY-023), Then the list shows the naming beside its marks (the story's own: for the pilot's guidance), so that support "reads a booking whose mark, by its time, is older than the naming as not told of the new guide"; when support then "tells that traveller and marks it", the booking takes a told mark with the date and time (D61). (PRD-001: Rule 17, fourth sentence; D49; D61) open: STORY-001 OQ1
- [ ] @STORY-024 @AC4 Given a departure still closed under rule 11, with bookings or not, and no guide named (a guide already on it, named in the leaver's place: OQ6), When it is "Seven days before any departure still closed under rule 11 starts", Then Waypoint alerts support to ask the office "to name one or to cancel with a full refund". (PRD-001: Rule 17, fifth sentence; Rule 11, second sentence; D46; D52; D59) open: OQ2, OQ6, STORY-001 OQ1
- [ ] @STORY-024 @AC5 Given a departure closed under rule 11, When the office names another guide in the leaver's place, not one already on it (that case: OQ6), before either alert falls due, Then neither alert goes. (PRD-001: Rule 17, second and fifth sentences; Rule 11, second sentence; D52) open: OQ2, OQ3, OQ5, OQ6, STORY-001 OQ1

## Examples

| ID | AC | Given | When | Then | Source |
|---|---|---|---|---|---|
| E1 | AC1 | Departure Wednesday 19 May 2027, closed by guide A's leaving on Monday 19 April 2027; traveller T1 booked, balance due Wednesday 5 May 2027; no guide named | Friday 30 April 2027 comes | Waypoint alerts support. open: OQ3, OQ5, STORY-001 OQ1 | PRD-001: Rule 17, D43, D59; illustrative: the dates and the traveller; calculated: 19 May 2027 less 14 days = 5 May 2027; three working days before, counted Monday to Friday, the story's own reading (OQ5): 4, 3 May and 30 April |
| E2 | AC2 | E1's alert; T1's booking marked told at 08:15 on Tuesday 20 April 2027; traveller T4's booking with no mark | Support opens the alert | T1 with its mark, 20 April 2027, 08:15; T4 with none. open: STORY-001 OQ1 | PRD-001: Rule 17, D44, D61; DEC-057; copied: E1's departure; illustrative: T4 and the mark's date and time |
| E3 | AC3 | E1's departure; T1 told again at 08:15 on Monday 3 May 2027; the office names guide B at 09:00 that day | Support looks at T1's booking, then tells T1 of guide B at 10:00 | 3 May 2027, 09:00 shown beside T1's mark of 08:15 that day: older, so not told of guide B; T1's booking then marked told, 3 May 2027, 10:00. open: STORY-001 OQ1 | PRD-001: Rule 17, D49, D61; copied: T1, from E1; illustrative: the times and the naming's date |
| E4 | AC4 | E1's departure, no guide named | Wednesday 12 May 2027 comes | Waypoint alerts support to ask the office to name a guide or cancel. open: OQ2, STORY-001 OQ1 | PRD-001: Rule 17, D46, D59; copied: E1's departure; calculated: 19 May 2027 less 7 days = 12 May 2027 |
| E5 | AC5 | E1's departure | The office names guide B on Wednesday 28 April 2027 | No alert on 30 April or 12 May. open: OQ2, OQ3, OQ5, STORY-001 OQ1 | PRD-001: Rule 17; copied: the dates, from E1 and E4; illustrative: the naming's date |
| E6 | AC1, AC5 | E1's departure, naming guide C as well as guide A | The office names guide C in guide A's place on 28 April 2027; 30 April 2027 comes | Still closed; whether support is alerted: OQ6. open: OQ3, OQ5, OQ6, STORY-001 OQ1 | PRD-001: Rule 11, D52; Rule 17; copied: E1's departure and dates; 28 April 2027, from E5, illustrative there; illustrative: guide C |
| E7 | AC4 | A departure on Wednesday 19 May 2027, closed by guide A's leaving, no bookings, one seat held; no guide named | Wednesday 12 May 2027 comes | Waypoint alerts support. open: OQ2, STORY-001 OQ1 | PRD-001: Rule 17, D46, D59; copied: the dates, from E1 and E4; illustrative: the held seat |

Edges: balance alert E1, start alert E4; a mark and no mark E2; a mark older than the naming E3; held seats and no bookings E7; a naming before both E5; naming a guide already named E6.

T1's balance falls due on 5 May with no guide named: support is alerted on 30 April and sees T4 untold (E1, E2).

## Out of scope

| Thing | Hands off | Where it went |
|---|---|---|
| List | Rule 17, first sentence | STORY-023; kept: by id (Constraints: the Rule 17 row) |
| Balance hold | Rule 17, second sentence, its last clause | not planned: support's guidance (Dependencies: Support's guidance and alerts after a leaving; D43, D59; the payment flow: OQ3, PRD-001 Q15, Order 4); kept: none |
| Pilot refunds | Rule 17, third and fourth sentences, their refunds during the pilot | not planned: support's guidance (Dependencies: Support's guidance and alerts after a leaving; D45, D49); kept: none |
| Refund logic | Rule 17, third and fourth sentences, their refunds after the pilot | STORY-025; kept: none |
| Payout skip | Rule 17, fifth sentence, its last clause | not planned: Sam Rivera's call with the engineering lead (D46; Q14: OQ2); kept: by id (Constraints: the Rule 17 row) |
| Telling | Rule 17, second and fourth sentences, support's telling | not planned: support's guidance (Dependencies: Support's guidance and alerts after a leaving; D59); kept: by id (Constraints: the Rule 17 row) |
| Leaving's close | Rule 11, second sentence | STORY-013; kept: by id (AC1, AC4, AC5) |

## Constraints

| Id | Quoted whole | Story's own |
|---|---|---|
| Rule 17 | “When rule 11 closes a departure that has bookings, the office's list shows those bookings with the departure's held seats, in order of whichever deadline comes first, a hold's end or a balance date, with the deadline on each row, and asks the office to tell each booked traveller that the guide has left, and to tell them again when it names a guide, marking the booking as told on its list, with the date and time, each time (PRD-001 D38, D44); when it names a guide on any departure rule 11 closed, with bookings or not, it also tells each traveller whose seat was held before the close and whose hold still runs, and marks the held seat as told, with the date and time, a mark the booking keeps if that traveller pays for the seat (PRD-001 D55, D56); the reminder after two working days repeats each working day from a week before the first balance date (PRD-001 D43). If no guide is named three working days before a balance on such a departure falls due, support is alerted: it reads a booking with no mark as not told and tells that traveller, and holds that balance where it can, or refunds it and charges it again only once a guide is named and either that traveller's week to cancel, set out below, has ended or the traveller says they are going (PRD-001 D43, D44, D49). A traveller who cancels a booking on such a departure before a guide is named gets a full refund of what they paid Waypoint on request, whoever cancels, as for a weather cancellation: during the pilot through a line in support's guidance, and after it through a rule in the refund logic (PRD-001 D45). Once the office names a new guide on such a departure, a booked traveller who cancels within seven days of being told of the new guide, as the mark's date shows, and before the departure starts, gets a full refund of what they paid Waypoint on request, not cut short by the balance date, and a balance charged inside those seven days is refunded too; support reads a booking whose mark, by its time, is older than the naming as not told of the new guide, tells that traveller and marks it: during the pilot through support's guidance, and after it through the refund logic (PRD-001 D49); a traveller who pays for a held seat after the naming (PRD-001 D55) gets the same seven days, from being told or from paying, whichever comes later (PRD-001 D56). Seven days before any departure still closed under rule 11 starts, with bookings or not, if no guide is named, support asks the office to name one or to cancel with a full refund (PRD-001 D46, D59); whether the payout run skips a departure still closed under rule 11 at its start is decided with Q14 (open: Q14). During the pilot, none of these steps changes the payment flow (PRD-001 D6; open: Q15).” | (here: the second but its telling and its balance hold, AC1, AC2, AC5; the fourth's support step but its telling, AC3; the fifth but its payout clause, AC4, AC5; the sixth, a limit, OQ3; by id, the first's list and told marks, AC2, AC3); Home: STORY-023 for the first; STORY-025 for the third and fourth's refunds after the pilot (the rest: not planned, as Out of scope sets out) |
| Users, the roles line | “Support agents handle traveller tickets.” | the persona (Story, Problem) |
| Dependencies, Support's guidance and alerts after a leaving | “what support does with each alert Waypoint raises before a balance date and seven days before a start (PRD-001 D59), the told mark it reads, on bookings and on held seats (PRD-001 D56), and the lines on a full refund before a guide is named and within seven days of being told of a new one (rule 17, PRD-001 D43 to D46, D49, D56).” | (not built here: Out of scope; the alert is Waypoint's: D59) |
| Ruling, Sam Rivera, 2026-12-22, on who raises support's alerts | “Waypoint raises both alerts. Support cannot see that a departure has no guide named unless Waypoint tells it, and a traveller should not pay a balance, or turn up, for a trip nobody leads. The Dependencies line covers what support does with an alert, its guidance, not the alert itself.” | decisions/DEC-057-waypoint-raises-supports-alerts-after-a-leaving.md, The choice, carried in PRD-001 D59, answering whether Waypoint or support's own process raises the alerts (AC1, AC4, E1, E4) |

## Open questions

| OQ | Label | Question |
|---|---|---|
| OQ2 | owner call by 2027-02-26 (date: Q14's) | PRD-001 Q14: "Where does the payout on an outfitter departure go: to the guide named on it, to the outfitter account, or elsewhere; and what does the payout run read, so that it can skip a departure still closed under rule 11 at its start?" |
| OQ3 | owner call by 2027-02-26 (date: Q15's) | PRD-001 Q15: "Where does a traveller's balance sit between its charge and the payout: in the client money account, as deposits do, or elsewhere?" |
| OQ5 | owner call by 2027-02-26 (date: the story's own, before any build) | How are the three working days before a balance counted: whose working week, and is a bank holiday one? (the story's own count: Monday to Friday; 3 May 2027, a UK bank holiday, would move a 5 May balance's alert to Thursday 29 April) (Rule 17, second sentence: D43) |
| OQ6 | owner call by 2027-02-26 (date: the story's own, before any build; grill session 11) | Is a guide already on the departure, named in the leaver's place, a guide named for rule 17's alerts, tellings and marks (D52: the close stays; rule 17: "if no guide is named")? |
| held in STORY-001 OQ1 | none | PRD-001 Q2 |

## Links

- PRD-001: `prds/PRD-001-guide-calendar-sync.md`
- Users
- Rule 17
- Dependencies: support's guidance and alerts after a leaving
- Rule 11, second sentence
- Decisions D43, D44, D45, D46, D49, D52, D59 and D61
- Open questions Q2, Q14 and Q15
- Order 2
- Grill record: `prds/PRD-001-grill.md`, session 4
- Decision record: `decisions/DEC-057-waypoint-raises-supports-alerts-after-a-leaving.md`
- blocked by STORY-023

## Build brief (for engineers and coding agents)

The story above outranks this brief wherever the two differ.

**Terms**

- Balance: “The rest of the fare. Charged 14 days before departure by default. Guides can move the due date on multi-day trips.” (context/glossary.md)
- Told mark: as STORY-023's Terms set it, on a booking or a held seat
- Naming: Rule 11, second sentence; D52; open: OQ6

**Must hold**

- AC1, E1, E6: Rule 17; Rule 11; D43; D52; D59; open: OQ3, OQ5, OQ6, STORY-001 OQ1
- AC2, E2: Rule 17; D44; D61; DEC-057; open: STORY-001 OQ1
- AC3, E3: Rule 17; D49; D61; open: STORY-001 OQ1
- AC4, E4, E7: Rule 17; Rule 11; D46; D52; D59; open: OQ2, OQ6, STORY-001 OQ1
- AC5, E5, E6: Rule 17; Rule 11; D52; open: OQ2, OQ3, OQ5, OQ6, STORY-001 OQ1

**Where it lives**

not read from the code: the builder names it. The workspace names no repository.

**Seams**

seam not read from the code: the builder names it.

**First tests**

| Level | Name | Protects | Must reject | Leaves open |
|---|---|---|---|---|
| Unit | STORY-024 AC1: the balance alert falls three working days before | AC1, AC5, E1, E5 | No alert on 30 April for E1, or one for E5 | the counting (OQ5); Q2 (STORY-001 OQ1); E6, a guide already on it named (OQ6) |
| Unit | STORY-024 AC4: the start alert falls seven days before, with bookings or not | AC4, AC5, E4, E5, E7 | No alert on 12 May for E4 or E7, or one for E5 | the payout (OQ2); Q2 (STORY-001 OQ1); a guide already on it named (OQ6) |
| Integration | STORY-024 AC2: the alert and the booking show the marks and the naming, each with its date and time | AC2, AC3, E2, E3 | A mark or its time missing, no naming time beside T1's mark, or no mark with its time after support tells T1 | Q2 (STORY-001 OQ1) |

**Test data**

Unit and integration tests make their data inside the test from the examples table. Using no real traveller's booking is this story's own test-data choice.

**Approvals**

Sam Rivera, the story owner, signs the tests off before building starts. The workspace names no tester, so the owner signs alone.

**Done**

Every test named above passes in the build checks, the owner signs off, both builder rules in the build brief standard hold, and OQ2's answer is in AC4's tags and OQ3's in AC1's (PRD-001 Q15; Order 4). Then the hand-off note.

**Hands off**

- STORY-023: Rule 17, first sentence
- STORY-013: Rule 11, second sentence
- STORY-025: Rule 17, third and fourth sentences, their refunds after the pilot

## Change log

- 2027-03-08: superseded by PRD-002 (DEC-058), on Sam Rivera's yes in RUN-2027-03-08-1. Status, links, the note under the title and this line are the only changes.

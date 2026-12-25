---
id: RUN-2026-12-20-25-review
type: run
title: Sam Rivera's review of the session 2 changes
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001, PRD-001-grill, MOD-001, RISK-001, CTX-003, DEC-020, DEC-021, DEC-022, DEC-023, DEC-024, DEC-025, DEC-026, DEC-027, DEC-028, DEC-029, DEC-030, DEC-031, DEC-032]
sources: [factory/runs/RUN-2026-12-20-25/outputs.md, factory/runs/RUN-2026-12-20-25/grill-transcript.md, factory/runs/RUN-2026-12-20-25/questions.md, factory/runs/RUN-2026-12-20-25/questions-2.md, prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, models/MOD-001-departure-availability.md, prds/RISK-001-guide-calendar-sync.md, context/glossary.md, decisions/DEC-020-prd-001-story-rulings.md, record/track-record.md]
updated: 2026-12-21
graded: none
light: amber
---

# Sam Rivera's review of the session 2 changes

Each answer below is given against the before and after shown in `outputs.md`, read in full, with each before checked against the file as it stands. Every before matches its file, once the earlier items it says it holds are applied in order. A Change answer gives my own words, to be used exactly. Nothing here is applied.

## Items 1 to 68

| Item | What it changes | Sam Rivera's answer |
|---|---|---|
| 1 | PRD-001 rule 1: a new second sentence on the form each start and end is kept in (D24) | Yes. |
| 2 | PRD-001 rule 1: the first sentence's opening clause gains the closure marks (D31) | Change: my G24 answer kept rule 1's first sentence word for word, and G31 did not undo that, so the first sentence stays exactly as it is. Instead add a new third sentence to rule 1, after the one item 1 adds and before the tester sentence: "The closure marks in rule 14 are kept too and, like the pilot counts, hold no time (PRD-001 D31)." |
| 3 | PRD-001 rule 2, third sentence: overlap judged again at once when a departure is edited (D20) | Yes. |
| 4 | PRD-001 rule 3, last sentence: a keep open choice set while a busy time holds the departure is kept and the office told (D25) | Yes. |
| 5 | PRD-001 rule 4, second sentence: held seats join a clash, paying for one is refused, Waypoint does not tell the traveller (D21) | Change: replace "and Waypoint does not tell the traveller who held the seat: the guide does (PRD-001 D21)" with "and Waypoint does not tell the traveller the seat was held for: the guide does (PRD-001 D21)". The glossary's hold is a seat the guide reserves for a named traveller, so the traveller holds nothing. |
| 6 | PRD-001 rule 11, second sentence: a checkout under way at a leaving completes, and a held seat is refused and shown to the office (D21, D22) | Change: the second sentence reads "A departure that still names that guide closes to new bookings until the office names another guide; a checkout already started when it closes completes and its booking stands, with no new notice to the office (PRD-001 D22), and paying for a seat held before it closes is a new booking, which the closed departure refuses, while the held seat shows on the office's list as a clash and Waypoint does not tell the traveller it was held for (PRD-001 D21)." The drafted "as in rule 4" brings rule 4's "its booking is a clash" to that checkout, which is the option C I turned down at G22. |
| 7 | PRD-001 rule 14, whole: one closure per departure going from open to closed, no new closure for a time that moves, one mark per closure, three new tester cases (D26, D30, D31, D32) | Yes. |
| 8 | PRD-001: a new rule 15, the qualification check on naming a guide (D18, Q11) | Yes. |
| 9 | PRD-001: a new rule 16, the feed link kept as a secret and deleted with the feed (D19) | Yes. |
| 10 | Who may change it, row 3: the kept choice and the office's new words (D25) | Yes. |
| 11 | Who may change it, row 9: a mismatch refused with the office's words (D18) | Yes. |
| 12 | Who may change it: a new last row for seeing a saved feed link (D19) | Yes. |
| 13 | Scope, Connect a feed: a new last sentence on the secret link (D19) | Yes. |
| 14 | Scope, Read busy and free times only: the closure mark added to the third sentence (D31) | Yes. |
| 15 | Scope, Tell the guide of a clash: "or held seats" (D21) | Yes. |
| 16 | Scope, Show the read's state: the zone-less times line for the guide (D23) | Yes. |
| 17 | Risks, Personal data: the closure mark and the feed link (D19, D31) | Yes. |
| 18 | Risks, Safety: from "None" to the risk rule 11 adds and rule 15's check (D18) | Yes. |
| 19 | Goals and success metrics, the note on the tentative row: when a closure counts as never firmed up (D26, D30, D31, D32) | Yes. |
| 20 | Q2, Question cell: names the mark on each closure (D31) | Yes. |
| 21 | Q3: counts feeds with zone-less times, and the setting comes back if they are common (D23) | Yes. |
| 22 | Open questions: a new Q11 on the sign-up records (D18) | Yes. |
| 23 | Dependencies, Where the other sale was made: booking records count every checkout completed after a read's close (D28) | Yes. |
| 24 | Decisions: D18 to D32 appended after D17 | Change: in D21's "Who and when", replace "A hold on a departure closed by hand is left to today's behaviour." with "A hold on a departure closed by hand was not asked about; it is assumed to follow today's behaviour." D28's heading becomes "**PRD-001 D28 · A clash is rule 4's meaning, a booking or a held seat on a departure a busy time overlaps, and, after a guide leaves, a held seat on a departure rule 11 closes (D21); Waypoint's booking records also count every checkout that completed after a read closed its departure.**" The rest of D18 to D32 as drafted. |
| 25 | PRD-001 change log: fifteen new lines and the frontmatter line | Yes. |
| 26 | Related, the grill record line: names DEC-021 to DEC-032 | Yes. |
| 27 | PRD-001 frontmatter: status in-review, station grill | Yes. |
| 28 | PRD-001 frontmatter: evidence 0.47, graded none | Yes. |
| 29 | PRD-001 frontmatter: links gain DEC-021 to DEC-032 once each passes its grade | Yes. |
| 30 | STORY-001: quote cells, new AC8 (link) and AC9 (form), Must hold, Links, frontmatter | No: AC8 rests on rule 16 and the new last row of who may change it, but neither is quoted in Constraints, and AC8 and AC9 get no example row and no first test, so Done can be met without testing either. Its Rule 1 quote also copies item 2 as drafted, which I have changed. |
| 31 | STORY-002: Rule 2 quote, new AC7 (an edit closes at once), Must hold, Links, frontmatter | No: the new AC7 has no example row and no first test, so Done can be met without ever testing an edit, where every other criterion in the story has both. |
| 32 | STORY-003: Rule 2 quote, new AC8 (an edit reopens at once), Must hold, frontmatter | No: the new AC8 has no example row and no first test, so Done can be met without testing that an edit lifts the close. |
| 33 | STORY-004: four quote cells, AC1 and AC4 gain the held seat, Must hold, Links, frontmatter | No: its Rule 4 and Rule 1 quote cells copy items 5 and 2 as drafted, which I have changed, so they would not match the PRD. AC1 now covers a held seat, and no example row shows one. |
| 34 | STORY-005: Show the read's state quote, new AC8 (the zone line), Must hold, Links, frontmatter | No: the new AC8 has no example row and no first test, so the zone line can ship untested. |
| 35 | STORY-006: Rule 2, Rule 3 and OQ1 quote cells, frontmatter | Yes. |
| 36 | STORY-007: three quote cells, new AC8 (the link deleted with the feed), Must hold, Links, frontmatter | No: AC8 rests on rule 16, which the item does not quote in Constraints, and AC8 has no example row or first test. Its Rule 4 quote also copies item 5 as drafted, which I have changed. |
| 37 | STORY-009: Rule 3, Rule 2 and Rule 11 quote cells, frontmatter | No: its Rule 11 quote copies item 6 as drafted, which I have changed, so it must be redrafted to the rule 11 text I approve. |
| 38 | STORY-010: four quote cells, AC6 gains the kept choice, new AC9 (an edit on an outfitter departure), Must hold, Links, frontmatter | No: the new AC9 has no example row and no first test. Its Rule 11 quote also copies item 6 as drafted, which I have changed. |
| 39 | STORY-011: two quote cells, new AC8 (the company feed's link), Must hold, Links, frontmatter | No: AC8 says a guide on the account sees a company feed's site, but the new last row (item 12) shows a guide only their own feeds' sites, and anyone else sees no part of the link. AC8 also rests on rule 16 with no Constraints quote, and has no example row or first test. |
| 40 | STORY-012: Scope, Connect a feed and Rule 3 quote cells, frontmatter | Yes. |
| 41 | STORY-013: three quote cells, AC2 gains the checkout and the held seat, new AC6 (the qualification check), Must hold, Links, frontmatter | No: AC6 rests on rule 15, which is not quoted in Constraints, row 9's "Words" note still names AC4 only though AC6 now quotes the office's words, and AC6 has no example row or first test. Its Rule 11 quote also copies item 6 as drafted, which I have changed. |
| 42 | STORY-014: four quote cells, frontmatter | No: its Rule 11 quote copies item 6 as drafted, which I have changed. |
| 43 | STORY-015: AC3 names a checkout to pay for a held seat, Must hold, Links, frontmatter | Yes. |
| 44 | STORY-016: four quote cells, AC1 and AC6 gain the held seat, Must hold, Links, frontmatter | No: its Rule 4 and Rule 1 quote cells copy items 5 and 2 as drafted, which I have changed. |
| 45 | STORY-017: Rule 11 quote cell, frontmatter | No: its Rule 11 quote copies item 6 as drafted, which I have changed. |
| 46 | STORY-018: Rule 11 quote cell, frontmatter | No: its Rule 11 quote copies item 6 as drafted, which I have changed. |
| 47 | STORY-019: six quote cells, AC1, AC3, AC5, E7, new E13 and E14, Must hold, Links, frontmatter | No: the first test for AC3 still fails a build where E7 is "not up by one in each count", and Done still says "DEC-020 call 28 holds in AC1 and E7", both against the new E7 and D30; the call 28 row in Constraints is not marked as narrowed, and E13 and E14 sit in no first test. Its Rule 1 and Rule 11 quotes also copy items 2 and 6 as drafted, which I have changed. |
| 48 | DEC-020: the Rule 1 quote dated and re-cited, call 28 narrowed, status line, change log, updated | Change: in part (a), the Context line opens "PRD-001 Rule 1 read, word for word, on 2026-12-21, before grill session 2 changed it:" in place of "PRD-001 Rule 1 read, word for word, when these calls were made:". Calls 1 to 25 were made in RUN-2026-12-20-10's rounds, before rule 1 had its pilot counts clause, so the drafted words are not true. Parts (b) to (f) as drafted. |
| 49 | Glossary, Block: a second sense, the close from a connected feed (D29) | Yes. |
| 50 | Glossary: "clash" leaves Double-booking's heard words, and a new Clash row (D28) | Change: part (a) as drafted. Keep the new row after Double-booking (the Availability table is not alphabetical: Guide calendar comes before Block), with its Also heard cell empty and its Meaning cell reading: "A booking or a held seat on a departure that a busy time from a connected feed overlaps, or, after a guide leaves, a held seat on a departure that still names them (PRD-001 rules 4 and 11). Shown to the guide and, on an outfitter account, the office; after a leaving, to the office alone. A clash is counted as a double-booking only if the guide cancels the booking for the reason "already booked elsewhere"." The drafted row leaves out the clash I set for a leaving at G21, and its "becomes a double-booking only if" clashes with the Double-booking row, where the double-booking is the sale and the cancellation is only how the funnel counts it. |
| 51 | Glossary frontmatter: in-review, updated, graded none, light amber | Yes. |
| 52 | Grill record: session 2 added after session 1 | Change: under "Assumptions now on the record", the first line ends "so D28's count can be taken [A]. No open question asks it yet." in place of "Tested by the engineering estimate (Q3).", since Q3 does not ask it. The fourth line reads "- A checkout under way when an edit closes the departure is left to today's behaviour, as MOD-001's walk assumes for a hand close [A].", as the transcript's lens walk and DEC-023 have it. The rest as drafted. |
| 53 | Grill record frontmatter: the transcript joins sources, graded none, light amber | Yes. |
| 54 | MOD-001 R1: settled by D29 | Yes. |
| 55 | MOD-001 R2: settled by D28 | Yes. |
| 56 | MOD-001 R3: settled by D21 | Change: in the Decision cell, replace "A hand close is left to today's behaviour." with "A held seat on a departure closed by hand was not asked about; it is left to today's behaviour, as walk P5 assumes." I decided nothing about a hand close. |
| 57 | MOD-001 R4: settled by D22 | Yes. |
| 58 | MOD-001 R5: settled by D27 and D32 | Yes. |
| 59 | MOD-001 R6: settled by D25 | Yes. |
| 60 | MOD-001 R7: settled by D24 | Yes. |
| 61 | MOD-001 R8: settled by D20 | Yes. |
| 62 | MOD-001 R9: settled by D26, D30 and D31 | Yes. |
| 63 | MOD-001: updated, the Result line, the line after the table, change log | Change: in part (b), "(D20 to D32, RUN-2026-12-20-25)" becomes "(D20 to D22 and D24 to D32, RUN-2026-12-20-25)", since D23 settles RISK-001 R3, not a row here. Parts (a), (c) and (d) as drafted. |
| 64 | RISK-001 R1: control from rule 16 (D19) | Yes. |
| 65 | RISK-001 R2: control from rule 15, waiting on Q11 (D18) | Yes. |
| 66 | RISK-001 R3: control from D23 | Yes. |
| 67 | RISK-001: the Waiting for a person lines, frontmatter, change log | Yes. |
| 68 | Track record: twelve new rows, appended once DEC-021 to DEC-032 are settled | Yes. |

## DEC-021 to DEC-032

| Decision | What it records | Sam Rivera's answer |
|---|---|---|
| DEC-021 | G18: a guide is named only where their qualification fits the trip, open on Q11 | Yes. |
| DEC-022 | G19: each feed's link is kept as a secret | Yes. |
| DEC-023 | G20: overlap judged again at once when a departure is edited | Yes. |
| DEC-024 | G21: a seat held before a close cannot be paid for once it closes | Change: in Decision, "Waypoint does not tell the traveller who held it; the guide does." becomes "Waypoint does not tell the traveller the seat was held for; the guide does.", as the glossary's hold is the guide's. The rest records my answer and reasons truly. |
| DEC-025 | G22: a checkout under way when a guide leaves completes | Yes. |
| DEC-026 | G23: a feed with zone-less times tells the guide how they are read | Yes. |
| DEC-027 | G24: rule 1's start and end keep the form the feed gives | Change: I chose option B in full, so the Decision's last sentence reads "Rule 1 says so in a new second sentence, and its first sentence stays word for word.", and option B's "What it means" cell reads "Yes, and rule 1 says so in a new second sentence; its first sentence stays word for word". The draft drops the half of my answer that item 2 would have broken. |
| DEC-028 | G25: keep open set on a closed departure is kept, the office told | Yes. |
| DEC-029 | G26: the first count adds one per departure going from open to closed | Yes. |
| DEC-030 | G28: booking records count every checkout completed after a close | Change: the Decision's first two sentences read "A clash is rule 4's meaning: a booking or a held seat on a departure that a busy time from a connected feed overlaps; after a guide leaves, a held seat on a departure rule 11 closes is a clash too (`decisions/DEC-024-held-seat-refused-at-close.md`). A clash is counted as a double-booking only if the guide cancels the booking for the reason "already booked elsewhere"." I never said a booking becomes a double-booking by being cancelled. |
| DEC-031 | G30: a busy time that moves within its departure starts no new closure | Yes. |
| DEC-032 | G31 and G32: a closure counts as needless only if no firm busy time held it | Yes. |

## For the doer

Apply nothing yet. My Change answers are my own words, so use them as given, but every story item that quotes rules 1, 4 or 11 (30, 33, 36 to 38, 41, 42 and 44 to 47) has to be redrafted to the text I have now approved and shown to me again, before and after. Every new criterion needs its example row, its first test and a Constraints quote of the rule it rests on, rules 15 and 16 and the new last row included, and STORY-019 must stop testing for call 28 as it stood. Three things are missing altogether, so draft them as new items: the mark named everywhere the legal question is named (What this PRD decides, Why line 4, which says the question covers "only" the rest, the Rules stage, Risks, Regulation, and the register row), as we did for the tentative mark in RUN-2026-12-20-13; the Block quotes in the Terms of STORY-001, STORY-003, STORY-006, STORY-007 and STORY-014, which item 49 leaves out of date; and STORY-001's hand-off of rule 1's new marks sentence to STORY-019. While you are in DEC-024 and DEC-025, look again at their check dates: support's record holds double-bookings only, so it cannot show a refused held seat or a checkout completed after a leaving.

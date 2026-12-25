---
id: STORY-020
type: story
title: Leave closures no read ended out of the tentative count
status: superseded
station: stories
owner: Sam Rivera
links: [PRD-001, STORY-019, PRD-002, DEC-058]
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, context/glossary.md]
updated: 2027-03-08
graded: none
light: amber
---

# Leave closures no read ended out of the tentative count

> Superseded on 2027-03-08 by [PRD-002](../prds/PRD-002-calendar-sync-for-solo-guides.md), release 1 for solo guides only (DEC-058). Kept as written, as notes for the second release.

## Story

As Sam Rivera, the tentative row's reader (not a panel persona; PRD-001: Goals and success metrics, the tentative row, Read by), I want closures that a deletion or an edit ended kept out of the second count, so that a removed feed or a moved departure does not raise the week-six share.

Size: S. Watch: yes, removing a test guide's feed leaves both counts as they were. Stop: yes, the second count holds only closures a read ended. Five days: yes, about two, on STORY-019. One session: yes, it loads what Links lists.

## Problem

The second count is "the closures from tentative times that never firmed up" (PRD-001: Rule 14). [E: prds/PRD-001-guide-calendar-sync.md] A closure that ends because a feed was removed or a departure was moved says nothing about a tentative time, so counting it would make the share read high. [I]

## Acceptance criteria

- [ ] @STORY-020 @AC1 Given a tentative time that closed departures, When its feed is removed, its guide leaves an outfitter account, or its company feed is untied, Then those "delete the busy times but not these counts", and "a tentative time deleted that way is not counted as never firmed up, nor is a closure that ends that way". (PRD-001: Rule 14, fourth sentence; Rules 7, 11 and 12) open: Q2, STORY-006 OQ1, Q10
- [ ] @STORY-020 @AC2 Given a departure closed by a tentative time, When "an edit to its departure lifts its close", Then the closure ends uncounted, and its mark goes at the edit. (PRD-001: Rule 14, fourth sentence; Rule 2, third sentence; D20; D33) open: Q2, STORY-006 OQ1
- [ ] @STORY-020 @AC3 Given a departure closed only by a tentative time held from a feed that cannot be read, When an edit moves the departure clear of that time and onto no other busy time (one that holds it keeps it closed: PRD-001-grill, session 8), Then at the first read that works, which opens it, whether it finds the time "still in the feed and clear of the departure, or gone from the feed or shown free", "while the departure is still clear of that time", "the closure ends at that read as an edit's lift, uncounted, and its mark goes"; "If a later edit has moved the departure back over that time by that read, no edit lifts the close there, and the closure ends as a read's end when the time goes, counted if it was never marked". (PRD-001: Rule 14, fourth sentence; Rule 2, third sentence; Rule 6, first sentence; D50; D57; grill record, session 8) open: Q2, STORY-006 OQ1
- [ ] @STORY-020 @AC4 Given a time still marked tentative at the week-six read, When that read is done, Then the second count leaves out its closures, which "count only in the whole". (PRD-001: Goals and success metrics, the note on the tentative row; Rule 14, third sentence) open: Q2, STORY-006 OQ1

## Examples

| ID | AC | Given | When | Then | Source |
|---|---|---|---|---|---|
| E1 | AC1 | Two of guide A's departures on Saturday 15 May 2027, 09:00 to 13:00 and 10:30 to 12:00, both closed by a time marked tentative 10:00 to 11:00 | Guide A removes the feed | Both counts unchanged; the time deleted. open: Q2, STORY-006 OQ1 | PRD-001: Rule 14, its test; Rule 7; illustrative: the date, the departures and the times |
| E2 | AC1 | E1's departures, guide A on an outfitter account, the tentative time in guide A's own feed | The office records that guide A has left | Both counts unchanged; the time deleted. open: Q2, STORY-006 OQ1, Q10 | PRD-001: Rule 14, Rule 11; copied: the departures, from E1; illustrative: the account |
| E3 | AC1 | E1's departures, the tentative time in the company feed tied to guide A | Guide A leaves the account, which unties the feed | Both counts unchanged; the time deleted. open: Q2, STORY-006 OQ1, Q10 | PRD-001: Rule 14, Rules 11 and 12; copied: the departures, from E1; illustrative: the feed |
| E4 | AC2 | Guide A's departure on Saturday 15 May 2027, 09:00 start, 4-hour trip, so to 13:00, closed by a time marked tentative 10:00 to 11:00, not yet firmed up | Guide A moves its start to 14:00, so it runs to 18:00; later guide A deletes the time and the next read works | Both counts unchanged: the closure ended uncounted at the edit, and its mark went; the time going later holds no closure. open: Q2, STORY-006 OQ1 | PRD-001: Rule 14, fourth sentence and its test; D20; D33; illustrative: the date, the time, the start, the length and the new start; calculated: 09:00 + 4 hours = 13:00, 14:00 + 4 hours = 18:00 |
| E5 | AC3 | E4's departure and time; guide A's feed cannot be read | Guide A moves its start to 14:00, so it runs to 18:00; the next read works and finds the time still in the feed, tentative | Both counts unchanged at that read, with the departure still clear of the time: the closure ends as an edit's lift, and its mark goes. open: Q2, STORY-006 OQ1 | PRD-001: Rule 14, fourth sentence; D50; D57; copied: E4's departure and new start |
| E6 | AC3 | E5's departure, edit and broken feed | Guide A moves its start to 14:00 and deletes the time before the feed can be read; the next read works and finds it gone | Both counts unchanged: with the departure still clear of the time, the closure ends as an edit's lift, as in E5, not as a read's end. open: Q2, STORY-006 OQ1 | PRD-001: Rule 14, fourth sentence; D57; copied: E5's departure, edit and feed |
| E7 | AC4 | E1's two departures; the time still marked tentative on 23 June 2027, week six of a pilot that started on 12 May 2027 | The week-six read is done | Both closures in the first count only; second count unchanged. open: Q2, STORY-006 OQ1 | PRD-001: Goals and success metrics, the note on the tentative row; D8; illustrative: the pilot's start; calculated: 12 May 2027 + 42 days = 23 June 2027 |
| E8 | AC3 | E5's departure, edit and broken feed | Guide A moves its start to 14:00, then back to 09:00, and deletes the time, all before the feed can be read; the next read works and finds it gone | Second count up by one at that read: the departure is back over the time, so no edit lifts the close, and the closure ends as a read's end, never marked. open: Q2, STORY-006 OQ1 | PRD-001: Rule 14, its last tester line; D57; copied: E5's departure, edit and feed; illustrative: the move back to 09:00; calculated: 09:00 + 4 hours = 13:00, over the time's 10:00 to 11:00 |

Edges: removal E1, leaving E2, untying E3; an edit that lifts at once E4; after a broken feed, with the departure still clear, the time still there E5 or gone E6 (gone stands for shown free, which Rule 14's third sentence treats the same: "gone from the feed or shown free, whichever comes first"), and with the departure moved back over it before the read E8; still tentative at week six E7.

Guide A removes a feed whose tentative time closed two departures: both counts stay as they were (E1).

## Out of scope

| Thing | Hands off | Where it went |
|---|---|---|
| Counting closures | Rule 14, all but its fourth sentence and the tester clauses on removing a feed and moving a departure | STORY-019; kept: by id (AC3, AC4, E7, E8); the fourth sentence, held here: AC1 to AC3 |
| What an edit closes or lifts | Rule 2, third sentence | STORY-021; kept: by id (AC2, AC3) |
| Removing a feed | Rule 7 | STORY-007 (kept: by id, AC1, E1) |
| A guide leaving | Rule 11 | STORY-013 (kept: by id, AC1, E2, E3) |
| Untying a company feed | Rule 12 | STORY-017 (kept: by id, AC1, E3) |

## Constraints

| Id | Quoted whole | Story's own |
|---|---|---|
| Rule 14 | “During the pilot, Waypoint keeps two counts for each pilot guide, and no times: the closures their busy times make, one each time a departure open to new bookings closes because a busy time now overlaps it, the office's switch from keep open to close over a held busy time included (rule 3, PRD-001 D58), however many busy times close it at once, so a busy time that moves but still overlaps a departure it closed starts no new closure (PRD-001 D26, D30); and the closures from tentative times that never firmed up. A tentative time firms up when a later read shows it busy at the same start and end, and is then stored as busy. When a read that works finds the last busy time holding a closure gone from the feed or shown free, whichever comes first, the closure ends, and the second count goes up by one unless a busy time not marked tentative, or one that firmed up, held that closure at any point, which Waypoint knows from one mark it keeps on each closure while the closure lasts, with no time (PRD-001 D31); that is the read at which rule 5 stops holding the departure. Removing a feed (rule 7), a guide leaving (rule 11) and untying a company feed (rule 12) delete the busy times but not these counts, and a tentative time deleted that way is not counted as never firmed up, nor is a closure that ends that way, nor one that ends when an edit to its departure lifts its close (rule 2), whose mark goes with it at the edit (PRD-001 D20, D33); when an edit moves a departure clear of a busy time held from a feed that cannot be read, and the first read that works finds that time still in the feed and clear of the departure, or gone from the feed or shown free, while the departure is still clear of that time, the closure ends at that read as an edit's lift, uncounted, and its mark goes (PRD-001 D50, D57). Nothing in Waypoint shows the counts or the marks, and they are deleted once the week-six read is done, by 30 June 2027 at the latest (PRD-001 D8). A tester whose tentative time closes two departures and who then deletes it from their calendar finds the second count up by two, and so does a tester who marks that time free in their calendar; a tester who removes the feed instead finds it unchanged. A tester whose busy time and tentative time close one departure in the same read finds the first count up by one, and the second count unchanged when the tentative time goes and still unchanged when the busy time goes after it; a tester whose tentative time moves but still overlaps the departure it closed finds both counts unchanged; a tester whose tentative time firms up, is marked tentative again and then goes finds the second count unchanged; a tester who moves a departure's start so that the tentative time that closed it no longer overlaps it finds both counts unchanged, and the second count still unchanged when that time later goes; a tester whose office switches a departure kept open over their tentative time to close finds the first count up by one, and the second count up by one when that time then goes; a tester who moves a departure's start clear of the tentative time that closed it while their feed cannot be read finds the departure closed until a read works, and both counts unchanged when that read opens it while the departure is still clear of that time, whether the time is then still in the feed or gone; and a tester who then moves it back over that time before a read works, and deletes the time, finds the second count up by one at the first read that works (PRD-001 D26, D30, D31, D32, D33, D57, D58).” | Home: STORY-019; the fourth sentence and its tester clauses: this story (AC1 to AC3) |
| Rule 2 | “A busy time on a solo guide's feed closes a departure if and only if their times overlap. A departure runs from its start time for the trip's length, and a multi-day departure runs to the end of its last date (PRD-001 D1). A departure that ends before the busy time starts, or starts after it ends, is not closed by it; when a departure's date, start time, length or meeting point is edited, overlap is judged again at once against the busy times already held, to close it and to lift the close of a busy time it no longer overlaps, on an outfitter departure as the office has chosen (rule 3) (PRD-001 D20); when an edit moves a departure clear of a busy time held from a feed that cannot be read, the departure stays closed until a read works (PRD-001 D50). A time marked busy or tentative closes a departure, all-day times included; a busy time that ends the minute a departure starts, or starts the minute it ends, does not overlap it (PRD-001 D7). Overlap is judged on real moments, and an all-day busy time covers that date in the departure's local time (PRD-001 D11). A busy time with no time zone of its own is read in the departure's local time, as an all-day time is, and a departure's local time is the time zone of its meeting point (PRD-001 D17). Travel to the meeting point is not part of the departure; the guide blocks it in their own calendar.” | third sentence (AC2, AC3); Home: STORY-002; its third sentence's edit: STORY-021 |
| Rule 6 | “While a feed stays connected and cannot be read, nothing it blocked reopens until a read works again. Removing it is covered by rule 7. When an outfitter's company feed cannot be read, the office and the guide it is tied to are told. The guide's message says the office has been told, and that meanwhile the guide can close a departure by hand (PRD-001 D10).” | first sentence (AC3); Home: STORY-006 |
| Rule 7 | “Removing a feed deletes every busy time held from it and lifts its blocks.” | Home: STORY-007 (AC1) |
| Rule 11 | “When a guide leaves an outfitter account, their feed on that account is removed, any company feed tied to them is untied, and every busy time held for them is deleted, as rule 7 does. A departure that still names that guide closes to new bookings until the office names another guide in that guide's place, and only that lifts the close (PRD-001 D41); a checkout already started when it closes completes and its booking stands, with no new notice to the office (PRD-001 D22), and shows on the office's list as a clash, marked as made after the close (PRD-001 D35), and paying for a seat held before it closes is a new booking, which the closed departure refuses, while the held seat shows on the office's list as a clash and Waypoint does not tell the traveller it was held for: the office does (PRD-001 D21, D38); a seat held before it closes whose 48 hours have not run out when the departure opens again, after another guide is named, can be paid for, as a new booking on an open departure (PRD-001 D55). The office's list shows it as closed for that reason, orders its held seats and bookings by whichever deadline comes first, a hold's end or a balance date, with the deadline on each row, and asks the office to tell the travellers whose bookings were made after the close when it names a guide, and the reminder after two working days covers it too (PRD-001 D9, D12, D35, D38, D44). Either the guide, from their own login, or the office records that the guide has left. When the office records it, the guide is sent a message saying so and who recorded it; when the guide records it, the office is sent a message at once, with the departures it closed and the bookings on them (PRD-001 D13, D48; open: Q10).” | Home: STORY-013 (AC1) |
| Rule 12 | “A company feed tied to no guide is not read, and every busy time held from it is deleted, until the office ties it to a guide again. The office is told the feed is untied (PRD-001 D14).” | Home: STORY-017 (AC1) |
| Goals and success metrics, the note on the tentative row | “The tentative row rests on three assumptions: a tentative mark is part of the busy and free times DEC-002-C1 allows, though neither DEC-002-C1 nor the strategy names it [A]; the three kinds of feed in the cause review, a guide's own calendar, another marketplace's calendar and an outfitter's booking system, mark tentative times in a form the read can use, which the engineering estimate settles with the feed formats (Q3) [A]; and a tentative time that firms up keeps its start and end, since nothing else ties one read to the next [A]. A closure counts as never firmed up when a read that works finds the last busy time holding it gone from the feed or shown free, and no busy time not marked tentative, nor one that firmed up, held it (rule 14, PRD-001 D31). A time that moves off a departure as it firms up counts the same way, and so does a closure the office's switch to close made over a tentative time that then goes (PRD-001 D58), so the share can read high; closures whose busy times are deleted under rules 7, 11 and 12, or still held at week six, and closures that end when an edit lifts their close, at once or, after a broken feed, at the first read that works (PRD-001 D33, D57), count only in the whole, so it can also read low. [I]” | its last sentence (AC4, E7) |

## Open questions

| OQ | Label | Question |
|---|---|---|
| held in STORY-001 OQ1 | none | PRD-001 Q2 |
| held in STORY-006 OQ1 | none | PRD-001 Q3 |
| held in STORY-012 OQ1 | none | PRD-001 Q10 |

## Links

- PRD-001: `prds/PRD-001-guide-calendar-sync.md`
- Goals and success metrics: the tentative row and its note
- Rules 2, 6, 7, 11, 12 and 14
- Decisions D8, D20, D33, D50 and D57
- Open questions Q2, Q3 and Q10
- Order 4
- Grill record: `prds/PRD-001-grill.md`, sessions 3, 5, 7 and 8
- blocked by STORY-019

## Build brief (for engineers and coding agents)

The story above outranks this brief wherever the two differ.

**Terms**

- Never firmed up: Rule 14's second count, "the closures from tentative times that never firmed up"
- An edit's lift: Rule 14's own words for a closure that "ends when an edit to its departure lifts its close"

**Must hold**

- AC1, E1 to E3: Rule 14; Rules 7, 11 and 12; open: Q2, STORY-006 OQ1; AC1, E2, E3, open: Q10
- AC2, E4: Rule 14; Rule 2; D20; D33; open: Q2, STORY-006 OQ1
- AC3, E5, E6, E8: Rule 14; Rule 2; Rule 6, first sentence; D50; D57; grill record, session 8, on a departure moved onto another busy time; open: Q2, STORY-006 OQ1
- AC4, E7: Goals and success metrics, the note on the tentative row; Rule 14; D8; open: Q2, STORY-006 OQ1

**Where it lives**

not read from the code: the builder names it. The workspace names no repository.

**Seams**

seam not read from the code: the builder names it.

**First tests**

| Level | Name | Protects | Must reject | Leaves open |
|---|---|---|---|---|
| Unit | STORY-020 AC1: deletions keep both counts | AC1, E1 to E3 | Either count changed | Q2; Q10; how each feed marks tentative times (STORY-006 OQ1) |
| Unit | STORY-020 AC2: an edit that lifts a close, at once or at the first read that works, counts nothing | AC2, AC3, E4 to E6 | Either count changed, E4's mark kept after the edit, or E5's or E6's kept after the read that works | Q2; STORY-006 OQ1 |
| Unit | STORY-020 AC3: a departure moved back over the time before the first read that works counts as a read's end | AC3, E8 | The second count unchanged at E8's read, the close lifted by an edit, or a count changed before that read | Q2; STORY-006 OQ1 |
| Unit | STORY-020 AC4: a time still tentative at week six stays out of the second count | AC4, E7 | A second count raised for E7 | Q2; STORY-006 OQ1 |

**Test data**

Unit tests make their data inside the test from the examples table. Using no guide's real calendar is this story's own test-data choice.

**Approvals**

Sam Rivera, the story owner, signs the tests off before building starts. The workspace names no tester, so the owner signs alone.

**Done**

Every test named above passes in the build checks, the owner signs off, both builder rules in the build brief standard hold, and Rule 14 in PRD-001 reads as Constraints quotes it. Then the hand-off note.

**Hands off**

- STORY-019: Rule 14, all but its fourth sentence and the tester clauses on removing a feed and moving a departure
- STORY-021: Rule 2, third sentence
- STORY-007: Rule 7
- STORY-013: Rule 11
- STORY-017: Rule 12
- STORY-006: Rule 6, first sentence

## Change log

- 2027-03-08: superseded by PRD-002 (DEC-058), on Sam Rivera's yes in RUN-2027-03-08-1. Status, links, the note under the title and this line are the only changes.

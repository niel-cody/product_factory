---
id: STORY-019
type: story
title: Keep the pilot counts for each guide
status: superseded
station: stories
owner: Sam Rivera
links: [PRD-001, STORY-001, PRD-002, DEC-058]
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, context/glossary.md, decisions/DEC-020-prd-001-story-rulings.md, decisions/DEC-031-moved-time-starts-no-new-closure.md]
updated: 2027-03-08
graded: none
light: amber
---

# Keep the pilot counts for each guide

> Superseded on 2027-03-08 by [PRD-002](../prds/PRD-002-calendar-sync-for-solo-guides.md), release 1 for solo guides only (DEC-058). Kept as written, as notes for the second release.

## Story

As Sam Rivera, the tentative row's reader (not a panel persona; PRD-001: Goals and success metrics, the tentative row, Read by), I want two closure counts kept for each pilot guide, and no times, so that week six shows whether tentative times close too much.

Size: M. Watch: yes, a test guide's second count moves when a tentative time is deleted or marked free. Stop: yes, the tentative row can be read at week six. Five days: yes, about three, on STORY-001's read. One session: yes, it loads what Links lists.

## Problem

The pilot reads closures from tentative times that never firmed up against "one in ten or fewer; above that, rule 2 is looked at again" (PRD-001: Goals and success metrics; D7). [E: prds/PRD-001-guide-calendar-sync.md] Without the counts, nobody can tell whether tentative closures cost guides sales. [I]

## Acceptance criteria

- [ ] @STORY-019 @AC1 Given a pilot guide, "During the pilot", When "a departure open to new bookings closes because a busy time now overlaps it", the busy time theirs (a company feed tied to them included: Rule 3, first sentence, D4), "the office's switch from keep open to close over a held busy time included", Then the first count goes up by one, "however many busy times close it at once", and holds no time; "a busy time that moves but still overlaps a departure it closed starts no new closure". (PRD-001: Rule 14, first sentence; Rule 1, opening clause; Scope, Read busy and free times only, third sentence; Rule 3, first and fourth sentences; D4; D26; D30; D53; D58; DEC-020 call 28, as narrowed by D30) open: Q2, STORY-006 OQ1, Q10, STORY-022 OQ1 (outfitter departures)
- [ ] @STORY-019 @AC2 Given a tentative time that closed departures, When "a later read shows it busy at the same start and end", Then it firms up, "is then stored as busy", and the firming up sets the closure's mark (D32), so the second count does not move when the closure ends. (PRD-001: Rule 14, second and third sentences; D32) open: Q2, STORY-006 OQ1
- [ ] @STORY-019 @AC3 Given a closure no edit lifts, at once or at a later read (Rule 14, fourth sentence: STORY-020), When a read that works finds "the last busy time holding a closure gone from the feed or shown free, whichever comes first", Then "the closure ends, and the second count goes up by one unless a busy time not marked tentative, or one that firmed up, held that closure at any point", at that read only, known from "one mark it keeps on each closure while the closure lasts, with no time" (a time moved off the departure ends its closure as a time gone does: DEC-031, Trade-off). (PRD-001: Rule 14, third sentence; Rule 1, third sentence; Rule 5, second sentence; D31; DEC-031) open: Q2, STORY-006 OQ1
- [ ] @STORY-019 @AC4 Given the counts and the closure marks, When anyone uses Waypoint, Then "Nothing in Waypoint shows the counts or the marks"; the counts reach Sam Rivera as "a one-off export to me at week six, outside any screen". (PRD-001: Rule 14, fifth sentence; Rule 1, third sentence; D31; DEC-020 call 25) open: Q2
- [ ] @STORY-019 @AC5 Given the counts and marks, When "the week-six read is done", Then they and the export are deleted, and "by 30 June 2027 at the latest", read or not. (PRD-001: Rule 14, fifth sentence; Rule 1, third sentence; D8; D31; DEC-020 call 25) open: Q2
- [ ] @STORY-019 @AC6 Given a guide not in the pilot, When a busy time closes their departure, Then no count is kept for that guide. (PRD-001: Rule 14, first sentence; Scope, Read busy and free times only, third sentence) open: Q2
- [ ] @STORY-019 @AC7 Given a departure that names two pilot guides, When a read closes it on busy times of both, Then the closure "joins the first count of each guide whose time closed it, and carries one mark, so one guide's firm time marks it for both"; "when it ends it joins the second count of each of those guides only if no firm time, from either, held it". (PRD-001: Rule 14, first and third sentences; Rule 3, first sentence; D4; D26; D31; D51; DEC-049) open: Q2, STORY-006 OQ1, Q10, STORY-022 OQ1

## Examples

| ID | AC | Given | When | Then | Source |
|---|---|---|---|---|---|
| E1 | AC1 | Departure Saturday 15 May 2027, 09:00 start, 4-hour trip, so to 13:00, guide A in the pilot; busy 10:00 to 11:00 | The read closes it | First count up by one; the count holds no time. open: Q2 | PRD-001: Rule 14; illustrative: the date, the 09:00 start and the 4-hour length; calculated: 09:00 + 4 hours = 13:00; illustrative: guide A and the busy time |
| E2 | AC2 | E1's departure, closed by a time marked tentative 10:00 to 11:00 | The next read that works shows 10:00 to 11:00 busy | Firmed up, stored as busy; second count unchanged. open: Q2, STORY-006 OQ1 | PRD-001: Rule 14; illustrative: the times |
| E3 | AC3 | Two of guide A's departures that day, 09:00 to 13:00 and 10:30 to 12:00, both closed by a time marked tentative 10:00 to 11:00 | Guide A deletes it; the next read works | Second count up by two; both closures end and their marks are deleted. open: Q2, STORY-006 OQ1 | PRD-001: Rule 14, its test; D31; copied: the date, from E1; illustrative: the departures and times |
| E4 | AC3 | E3's two departures and tentative time | Guide A marks it free; the next read works | Second count up by two. open: Q2, STORY-006 OQ1 | PRD-001: Rule 14, its test; copied: the two departures and the tentative time, from E3 |
| E5 | AC3 | E3's two departures and tentative time | Guide A deletes it; the next read fails, the one after works | Unchanged at the failed read; up by two at the read that works. open: Q2, STORY-006 OQ1 | PRD-001: Rule 14, Rule 6; copied: the two departures and the tentative time, from E3 |
| E6 | AC1, AC3 | E1's departure, closed by a time marked tentative 10:00 to 11:00, not yet firmed up | The time moves to 10:30 to 11:30; the next read works | Both counts unchanged: the departure stays closed, held by the moved time, so no closure ends and none begins. open: Q2, STORY-006 OQ1 | PRD-001: Rule 14; D30; D31; copied: E2's Given; illustrative: the new times |
| E7 | AC5 | The pilot started on 12 May 2027 | Sam Rivera reads the week-six export on 23 June 2027 | Both counts deleted, and with them every closure mark still kept. open: Q2 | PRD-001: Rule 14, D8; DEC-020 call 25; copied: D8's latest start; calculated: 12 May 2027 + 42 days = 23 June 2027; illustrative: the read on the last day |
| E15 | AC5 | E7's pilot; no week-six read by 30 June 2027 | 30 June 2027 ends | Both counts and every closure mark deleted by then, with no export. open: Q2 | PRD-001: Rule 14, fifth sentence; D8; illustrative: no read |
| E8 | AC6 | E1's departure, its guide not in the pilot | The read closes it | No count. open: Q2 | PRD-001: Rule 14; illustrative: the guide |
| E9 | AC1, AC3 | E3's two departures, open; one read brings a time marked tentative 10:00 to 11:00 and a busy time 10:15 to 11:00 | The read closes them; later guide A deletes the tentative time and the next read works; later still the busy time goes and the next read works | First count up by two, one per departure; second count unchanged when the tentative time goes, as the busy time still holds both, and unchanged when the busy time goes, as a busy time not marked tentative held them (PRD-001 D26, D31). open: STORY-006 OQ1, Q2 | PRD-001: Rule 14, first and third sentences; D26; D31; illustrative: the times |
| E10 | AC2, AC3 | E2's departure, the time firmed up and stored as busy, so its closure is marked | Guide A marks it tentative again, then deletes it; the next read works | Second count unchanged: a time that firmed up held the closure (PRD-001 D31, D32). open: Q2, STORY-006 OQ1 | PRD-001: Rule 14, second and third sentences; D31; D32; illustrative: the steps |
| E11 | AC1, AC3 | E1's departure, closed by a time marked tentative 10:00 to 11:00, not yet firmed up; guide A's departure that day from 14:00, a 2-hour trip, so to 16:00, open | The time moves to 14:30 to 15:30; the next read works | First count up by one: the second departure goes from open to closed. Second count up by one: E1's closure ends, held only by a tentative time, as the time moves off it (PRD-001 D30, D31; DEC-031, Trade-off). open: Q2, STORY-006 OQ1 | PRD-001: Rule 14, first and third sentences; D30; D31; DEC-020 call 28; copied: E1's departure; illustrative: the second departure, its start and length, and the new times; calculated: 14:00 + 2 hours = 16:00 |
| E12 | AC7 | E1's departure, naming pilot guides A and B; one read brings guide A's time marked tentative 10:00 to 11:00 and guide B's busy time 10:15 to 11:00 | The read closes it; later both times go and the next read works | First count up by one for guide A and one for guide B; the closure's one mark is set by guide B's busy time, so neither second count goes up. open: STORY-022 OQ1, Q10, Q2, STORY-006 OQ1 | PRD-001: Rule 14, D26, D31, D51; copied: the departure, from E1; illustrative: guide B and the times |
| E13 | AC1, AC3 | Guide A's outfitter departure, Saturday 15 May 2027, 09:00 start, 4-hour trip, so to 13:00, set by the office to keep open; a time marked tentative 10:00 to 11:00 is read and overlaps it, so it stays open | The office switches it to close, and it closes at once; later guide A deletes the time and the next read works | First count up by one at the switch; second count up by one when the time goes, as no busy time not marked tentative held the closure (PRD-001 D53, D58). open: STORY-022 OQ1, Q10, Q2, STORY-006 OQ1 | PRD-001: Rule 14, first and third sentences; Rule 3, fourth sentence; D53; D58; copied: E1's departure; calculated: 09:00 + 4 hours = 13:00; illustrative: the office's choice and the times |
| E14 | AC7 | E1's departure, naming pilot guides A and B; one read brings guide A's time marked tentative 10:00 to 11:00 and guide B's time marked tentative 10:15 to 11:00 | The read closes it; later both times go and the next read works | First count up by one for each guide; the closure carries no mark, so each guide's second count goes up by one. open: STORY-022 OQ1, Q10, Q2, STORY-006 OQ1 | PRD-001: Rule 14, D31, D51; DEC-049; copied: the departure, from E1; illustrative: guide B and the times |

Edges: firmed up E2; gone or shown free E3, E4; a failed read E5; a moved time E6, moved onto an open departure E11; the office's switch to close E13; last day E7, no read by 30 June E15; two times E9; tentative again E10; two pilot guides E12, E14.

Guide A deletes a tentative hold that closed two departures: the second count goes up by two (E3); removing the feed instead is STORY-020's.

## Out of scope

| Thing | Hands off | Where it went |
|---|---|---|
| Closes | Rule 2 | STORY-002; kept: none |
| Deletions | Rule 14, fourth sentence, and the tester clauses of its sixth and seventh on removing a feed and moving a departure | STORY-020; kept: none |
| Choice | Rule 3, first, second and fourth sentences, but the fourth's switch | STORY-010; kept: (the first sentence: AC1, AC7) |
| Switch | Rule 3, fourth sentence, its switch | STORY-021; kept: (its count: AC1, E13; the first sentence, as Choice keeps it: AC7) |
| Undecided | Rule 3, third sentence | STORY-009; kept: none |
| Storage | Rule 1, all but its opening clause and third sentence | STORY-001; kept: (the opening clause and third sentence: AC1, AC3, AC4, AC5) |
| Read | Scope, Read busy and free times only, first and second sentences | STORY-001; kept: (the third sentence: AC1, AC6) |
| Tentative | Rule 5, second sentence | STORY-003; kept: (when it ends: AC3) |
| Removal | Rule 6, second sentence | STORY-007; kept: none |
| Broken feeds | Rule 6, third and fourth sentences | STORY-017; kept: none |
| Week six | Goals and success metrics, the tentative row, its read | not planned: read outside the build by "Sam Rivera, at week six of the pilot"; kept: (the two pilot counts by guide: AC4, AC5, E7) |

## Constraints

| Id | Quoted whole | Story's own |
|---|---|---|
| Rule 14 | “During the pilot, Waypoint keeps two counts for each pilot guide, and no times: the closures their busy times make, one each time a departure open to new bookings closes because a busy time now overlaps it, the office's switch from keep open to close over a held busy time included (rule 3, PRD-001 D58), however many busy times close it at once, so a busy time that moves but still overlaps a departure it closed starts no new closure (PRD-001 D26, D30); and the closures from tentative times that never firmed up. A tentative time firms up when a later read shows it busy at the same start and end, and is then stored as busy. When a read that works finds the last busy time holding a closure gone from the feed or shown free, whichever comes first, the closure ends, and the second count goes up by one unless a busy time not marked tentative, or one that firmed up, held that closure at any point, which Waypoint knows from one mark it keeps on each closure while the closure lasts, with no time (PRD-001 D31); that is the read at which rule 5 stops holding the departure. Removing a feed (rule 7), a guide leaving (rule 11) and untying a company feed (rule 12) delete the busy times but not these counts, and a tentative time deleted that way is not counted as never firmed up, nor is a closure that ends that way, nor one that ends when an edit to its departure lifts its close (rule 2), whose mark goes with it at the edit (PRD-001 D20, D33); when an edit moves a departure clear of a busy time held from a feed that cannot be read, and the first read that works finds that time still in the feed and clear of the departure, or gone from the feed or shown free, while the departure is still clear of that time, the closure ends at that read as an edit's lift, uncounted, and its mark goes (PRD-001 D50, D57). Nothing in Waypoint shows the counts or the marks, and they are deleted once the week-six read is done, by 30 June 2027 at the latest (PRD-001 D8). A tester whose tentative time closes two departures and who then deletes it from their calendar finds the second count up by two, and so does a tester who marks that time free in their calendar; a tester who removes the feed instead finds it unchanged. A tester whose busy time and tentative time close one departure in the same read finds the first count up by one, and the second count unchanged when the tentative time goes and still unchanged when the busy time goes after it; a tester whose tentative time moves but still overlaps the departure it closed finds both counts unchanged; a tester whose tentative time firms up, is marked tentative again and then goes finds the second count unchanged; a tester who moves a departure's start so that the tentative time that closed it no longer overlaps it finds both counts unchanged, and the second count still unchanged when that time later goes; a tester whose office switches a departure kept open over their tentative time to close finds the first count up by one, and the second count up by one when that time then goes; a tester who moves a departure's start clear of the tentative time that closed it while their feed cannot be read finds the departure closed until a read works, and both counts unchanged when that read opens it while the departure is still clear of that time, whether the time is then still in the feed or gone; and a tester who then moves it back over that time before a read works, and deletes the time, finds the second count up by one at the first read that works (PRD-001 D26, D30, D31, D32, D33, D57, D58).” | Home: STORY-019; the fourth sentence and its tester clauses: STORY-020 |
| Scope, Read busy and free times only | “From each feed, Waypoint keeps the start and end of each busy time, whether the feed marks it tentative, and nothing else. DEC-002-C1 rules out event titles and attendees, and this PRD drops descriptions and locations too, so titles, descriptions, locations and attendees are dropped as the feed is read and never stored or shown. During the pilot Waypoint also keeps, for each pilot guide, the two closure counts in rule 14, which hold no times, and one mark on each closure while it lasts, which holds none either (PRD-001 D31).” | third sentence (AC1, AC6); Home: STORY-001 |
| Rule 1 | “Apart from the pilot counts in rule 14, Waypoint stores only the start and end of each busy time from a feed, and whether the feed marks it tentative. Each start and end is kept in the form the feed gives it: a moment, a clock time with no time zone, or a date for an all-day time; a time zone the feed names is used to fix the moment and is not kept (PRD-001 D24). The closure marks in rule 14 are kept too and, like the pilot counts, hold no time (PRD-001 D31). A tester who connects a feed with titled events, descriptions, locations and attendees finds none of them in anything Waypoint stores, shows or exports.” | its opening clause (AC1) and third sentence (AC3, AC4, AC5); Home: STORY-001 |
| Rule 5 | “While a departure that a busy time closed is still busy in a connected feed, nobody can reopen it in Waypoint, the office included. A time marked tentative counts as busy for this rule until it leaves the feed or a read shows it free. The guide sees: "..." The office sees: "..." The departure stays closed. On an outfitter departure also closed by hand (rule 13), the guide whose calendar holds the time also sees "..." and the office also sees "..." (PRD-001 D60)” | second sentence (AC3); Home: STORY-003; words elided: no screen here (STORY-003 AC3; STORY-010 AC6) |
| Rule 6 | “While a feed stays connected and cannot be read, nothing it blocked reopens until a read works again. Removing it is covered by rule 7. When an outfitter's company feed cannot be read, the office and the guide it is tied to are told. The guide's message says the office has been told, and that meanwhile the guide can close a departure by hand (PRD-001 D10).” | first sentence (E5); Home: STORY-006 (the second: STORY-007; the third and fourth: STORY-017) |
| Goals and success metrics, the tentative row | “Closures from tentative times that never firmed up, as a share of all closures made by busy times among pilot guides / diagnostic / none: calendar sync is not built [E: context/glossary.md], so no feed has been read [I] / one in ten or fewer; above that, rule 2 is looked at again (PRD-001 D7) / the two pilot counts by guide (rule 14): the second over the first, summed over the pilot guides / Sam Rivera, at week six of the pilot” | why the counts exist |
| Ruling, Sam Rivera, 2026-12-20, on reading the counts | “STORY-019 OQ1: yes, a one-off export to me at week six, outside any screen, deleted after I read it.” | decisions/DEC-020-prd-001-story-rulings.md, call 25 (AC4, AC5) |
| D7, Who and when | “The pilot counts closures from tentative times that never firmed up; above one in ten, rule 2 is looked at again.” | the threshold (Problem) |
| Ruling, Sam Rivera, 2026-12-20, on a moved tentative time | “Yes, a moved tentative time that closes a departure counts again.” | decisions/DEC-020-prd-001-story-rulings.md, call 28, as D30 narrows it (AC1, E11) |
| D30, heading | “A busy time that moves but still overlaps a departure it closed starts no new closure; DEC-020 call 28 holds only where the moved time closes a departure that was open.” | narrows call 28 (AC1, E6, E11) |
| D51, heading | “A closure made by two pilot guides' busy times joins the first count of each guide whose time closed it, and carries one mark, so one guide's firm time marks it for both.” | two pilot guides (AC7, E12) |
| Rule 3, first sentence | “On an outfitter account, a busy time on a guide's own feed, or on a company feed tied to that guide, applies to every departure that guide leads or is named on (PRD-001 D4).” | (a company feed's time is the tied guide's: AC1, AC7); Home: STORY-010 |
| Rule 3, fourth sentence | “The office's choice decides whether a busy time closes a departure; it never reopens one that a busy time has closed while the feed still reads busy (rule 5), a feed that cannot be read included (rule 6), and a choice set then is kept, the office is told so, and it applies from the next busy time: to every busy time but those that held the departure closed when it was set, whether a read brings it or an edit moves the departure over it, so only those hold it under rule 5 (PRD-001 D25); when the office switches a departure from keep open to close while a held busy time overlaps it, it closes at once, as an edit does (rule 2) (PRD-001 D53).” | (the switch to close: AC1, E13); Home: STORY-010; its switch clause: STORY-021 AC5 |

## Open questions

| OQ | Label | Question |
|---|---|---|
| held in STORY-001 OQ1 | none | PRD-001 Q2, which covers "counts of the departures they closed, with one mark on each closure while it lasts (rule 14)" |
| held in STORY-006 OQ1 | none | PRD-001 Q3 |
| held in STORY-012 OQ1 | none | PRD-001 Q10 |
| held in STORY-022 OQ1 | none | PRD-001 Q11 |

## Links

- PRD-001: `prds/PRD-001-guide-calendar-sync.md`
- Scope: Read busy and free times only
- Goals and success metrics: the tentative row
- Rules 1, 3, 5, 6 and 14
- Decisions D4, D7, D8, D26, D30, D31, D32, D51, D53 and D58
- Open questions Q2, Q3, Q10 and Q11
- Order 4
- Grill record: `prds/PRD-001-grill.md`
- blocked by STORY-001
- Rulings: `decisions/DEC-020-prd-001-story-rulings.md`, calls 25 and 28
- Decision: `decisions/DEC-031-moved-time-starts-no-new-closure.md`, Trade-off

## Build brief (for engineers and coding agents)

The story above outranks this brief wherever the two differ.

**Terms**

- Departure: “One run of a trip on a set date (or dates, for multi-day trips), with a start time and a meeting point.” (context/glossary.md)
- Firms up: Rule 14's own words, "when a later read shows it busy at the same start and end"
- Never firmed up: Rule 14's second count, "the closures from tentative times that never firmed up"

**Must hold**

- AC1, E1, E6, E9, E11, E13: Rule 14; Rule 1; Scope, Read busy and free times only; Rule 3, first and fourth sentences; D4; DEC-031, Trade-off; D26; D30; D53; D58; DEC-020 call 28, as narrowed by D30; open: Q2; AC1, E6, E9, E11, E13, open: STORY-006 OQ1; AC1, E13, open: Q10, STORY-022 OQ1
- AC2, E2, E10: Rule 14, second and third sentences; D32; open: Q2, STORY-006 OQ1
- AC3, E3 to E5, E6, E9 to E11, E13: Rule 14; Rule 1, third sentence; Rule 5; Rule 6; D30; D31; D32; open: Q2, STORY-006 OQ1
- AC4: Rule 14; Rule 1, third sentence; D31; DEC-020 call 25; open: Q2
- AC5, E7, E15: Rule 14; Rule 1, third sentence; D8; D31; DEC-020 call 25; open: Q2
- AC6, E8: Rule 14; Scope, Read busy and free times only; open: Q2
- AC7, E12, E14: Rule 14; Rule 3, first sentence; D4; D26; D31; D51; DEC-049; open: Q2, STORY-006 OQ1, Q10, STORY-022 OQ1

**Where it lives**

not read from the code: the builder names it. The workspace names no repository.

**Seams**

seam not read from the code: the builder names it.

**First tests**

| Level | Name | Protects | Must reject | Leaves open |
|---|---|---|---|---|
| Unit | STORY-019 AC3: a closure held only by tentative times raises the second count once, when it ends | AC1, AC3, E3, E4, E6, E9 to E11, E13 | E3 or E4 not up by two, E6 raising either count, E9's first count not up by two or its second raised, E10's second count raised, E11's first or second count not up by one, E13's first count not up by one at the switch or its second not up by one when the time goes, a closure mark kept after its closure ends, or a count raised twice | Q2; STORY-006 OQ1 |
| Unit | STORY-019 AC3: a failed read does not count | AC3, E5 | A count raised at the failed read | Q2; STORY-006 OQ1 |
| Unit | STORY-019 AC2: a firmed-up time does not count | AC2, AC1, AC6, E1, E2, E8 | Second count raised for E2, no first count for E1, or a count for E8 | Q2; how each feed marks tentative times (STORY-006 OQ1) |
| Integration | STORY-019 AC4: the counts show on no screen, reach Sam Rivera once, and go after the read | AC4, AC5, E7, E15 | A count or a closure mark on any screen, more than the one week-six export, or counts, marks or the export kept after it is read or past 30 June 2027 | Q2 |
| Unit | STORY-019 AC7: a closure two pilot guides' times make joins each one's first count, with one mark | AC7, E12, E14 | E12 counted for one guide only, a second count raised for E12, or one guide's second count raised alone for E14 | Q2; STORY-006 OQ1 |

**Test data**

Unit and integration tests make their data inside the test from the examples table. Using no guide's real calendar is this story's own test-data choice.

**Approvals**

Sam Rivera, the story owner, signs the tests off before building starts. The workspace names no tester, so the owner signs alone.

**Done**

Every test named above passes in the build checks, the owner signs off, both builder rules in the build brief standard hold, and DEC-020 call 28, as narrowed by D30, holds in AC1 and E11, and D30 holds in E6; DEC-020 call 25, quoted in Constraints, holds in AC4 and AC5; Rule 14 in PRD-001 reads as Constraints quotes it. Then the hand-off note.

**Hands off**

- STORY-002: Rule 2
- STORY-001: Rule 1, all but its opening clause and third sentence; Scope, Read busy and free times only, but its third sentence
- STORY-003: Rule 5, second sentence
- STORY-007: Rule 6, second sentence
- STORY-017: Rule 6, third and fourth sentences
- STORY-020: Rule 14, fourth sentence, and the sixth and seventh sentences' tester clauses on removing a feed and moving a departure
- STORY-010: Rule 3, first, second and fourth sentences, but the fourth's switch
- STORY-021: Rule 3, fourth sentence, its switch
- STORY-009: Rule 3, third sentence

## Change log

- 2027-03-08: superseded by PRD-002 (DEC-058), on Sam Rivera's yes in RUN-2027-03-08-1. Status, links, the note under the title and this line are the only changes.

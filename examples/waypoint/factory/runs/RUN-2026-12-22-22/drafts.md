---
id: RUN-2026-12-22-22-drafts
type: run
title: Drafts for the stories after PRD-001's grill sessions 2 to 7
status: draft
station: stories
owner: Sam Rivera
links: [PRD-001, PRD-001-grill, STORY-001, STORY-002, STORY-003, STORY-006, STORY-009, STORY-010, STORY-013, STORY-014, STORY-015, STORY-018, STORY-019]
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, stories/STORY-019-keep-the-pilot-counts-for-each-guide.md, stories/STORY-013-close-a-leaving-guides-departures-until-another-is-named.md]
updated: 2026-12-22
graded: none
light: amber
---

# Drafts for the stories after PRD-001's grill sessions 2 to 7

Grill sessions 2 to 7 changed PRD-001 after the stories were cut. These drafts re-cut STORY-001, 003, 009, 010, 013 and 019, clear the 11 lines `check-set.mjs` lists on STORY-003, 006 and 014, and give D50 to D58 criteria. STORY-019 splits in place: its edit and leaving parts go to a new STORY-020. Five stories are new, STORY-020 to STORY-024, and five more change because a part they held moved: STORY-002, 014, 015 and 018, and STORY-006 by one cell. `sam-round-1.md` in this folder has the cut and the calls. Nothing here is applied.

The edits, counted with `grep -c '^Before:$'` on this file: 118, in 11 files. New files: 5, each given whole below. Each before was made from the real file and matches it exactly once. Where a before is the line above a new line, the after repeats that line and adds the new one.

Drafted from PRD-001 as it stands on 2026-12-22, before grill session 8. Every criterion that cites D57, rule 14 or DEC-055 is listed in `sam-round-1.md`, so it can follow session 8.

## What the checks found, on a copy

On a copy of the workspace with every edit and new file applied:

- `check-set.mjs`: clean. It listed 11 lines on the real tree.
- `count-words.mjs`: every changed and new story is between 150 and 400 words, with three to eight criteria and a size its days fit. STORY-005, 007, 011 and 016 are over 400 words on the real tree and are not changed here.
- The workspace check: the same 9 lines as on an untouched copy, each a link from REV-001 or REV-002 to a folder outside the copy. No new line.
- `--unlabelled`, `--hedges`, `--movers` and `--stale` on the changed and new stories and this folder's files: see `audit.md`.
- The source check (step 5) has not run.

## STORY-001

Edit 1, STORY-001, Acceptance criteria (`stories/STORY-001-connect-a-calendar-so-busy-times-close-departures.md`):

Before:

```text
- [ ] @STORY-001 @AC2 Given that departure, When a busy time ends before it starts or starts after it ends, Then it is not closed by that busy time. (PRD-001: Rule 2)
- [ ] @STORY-001 @AC3 Given a guide's link that cannot be read, When they save it, Then it is refused at once, with the reason, and nothing is saved. (PRD-001: Scope, Connect a feed, fifth sentence) open: OQ2, OQ3
```

After:

```text
- [ ] @STORY-001 @AC2 Given that departure, When it is one "that ends before the busy time starts, or starts after it ends", Then it "is not closed by it". (PRD-001: Rule 2)
- [ ] @STORY-001 @AC3 Given "A link that cannot be read", When the guide saves it, Then it "is refused at once, with the reason, and nothing is saved". (PRD-001: Scope, Connect a feed, fifth sentence) open: OQ2, OQ3
```

Edit 2, STORY-001, Acceptance criteria (`stories/STORY-001-connect-a-calendar-so-busy-times-close-departures.md`):

Before:

```text
- [ ] @STORY-001 @AC5 Given anyone but the guide, When they try to connect or remove a feed on the guide's own account, Then they see "Only the guide can connect or remove this calendar." and the feed stays as it was. (PRD-001: Who may change it, row 1)
- [ ] @STORY-001 @AC6 Given a guide with no feed, When they list and sell a trip, Then they can, and connecting a feed sits outside the listing form. (PRD-001: Rule 9; Scope, Connect a feed, third sentence)
- [ ] @STORY-001 @AC7 Given two connected feeds, When a busy time in either overlaps a solo guide's own departure, Then it closes. (PRD-001: Scope, Connect a feed, fourth sentence; Scope, Block for a solo guide; Rule 2) open: OQ3
```

After:

```text
- [ ] @STORY-001 @AC5 Given anyone but the guide, When they try to "Connect or remove a feed on a guide's own account", Then they see "Only the guide can connect or remove this calendar." and the feed stays as it was. (PRD-001: Who may change it, row 1)
- [ ] @STORY-001 @AC6 Given a guide with no feed, When they list and sell a trip, Then they can: connecting "sits outside the listing form and is never needed to list or sell". (PRD-001: Rule 9; Scope, Connect a feed, third sentence)
- [ ] @STORY-001 @AC7 Given two connected feeds, as "A guide may connect more than one feed", When a busy time in either overlaps a solo guide's own departure, Then it closes. (PRD-001: Scope, Connect a feed, fourth sentence; Scope, Block for a solo guide; Rule 2) open: OQ3
```

Edit 3, STORY-001, Out of scope (`stories/STORY-001-connect-a-calendar-so-busy-times-close-departures.md`):

Before:

```text
| Sold seats | Scope, Block for a solo guide, third sentence | STORY-004; kept: none |
| Clashes | Rule 4 | STORY-004; kept: none |
```

After:

```text
| Sold seats and clashes | Scope, Block for a solo guide, third sentence; Rule 4 | STORY-004; kept: none |
```

Edit 4, STORY-001, Out of scope (`stories/STORY-001-connect-a-calendar-so-busy-times-close-departures.md`):

Before:

```text
| Travellers' view | Scope, Travellers see seats, not sync | STORY-015; kept: none |
| Sync words | Rule 8 | STORY-015; kept: none |
| Company feed | Scope, Connect a feed, second sentence, the office's part | STORY-011; kept: the rest (AC1, AC3, AC6, AC7) |
```

After:

```text
| Travellers | Scope, Travellers see seats, not sync; Rule 8 | STORY-015; kept: none |
| Company feed | Scope, Connect a feed, second sentence, the office's part; Who may change it, last row, the outfitter account's part | STORY-011; kept: the rest (AC1, AC3, AC6 to AC8) |
```

Edit 5, STORY-001, Out of scope (`stories/STORY-001-connect-a-calendar-so-busy-times-close-departures.md`):

Before:

```text
| Rule 1's pilot clause | Rule 1, its opening clause | STORY-019; kept: none |
| Rule 1's marks sentence | Rule 1, third sentence | STORY-019; kept: none |
```

After:

```text
| The pilot counts | Rule 1, its opening clause and third sentence; Rule 14; Scope, Read busy and free times only, third sentence | STORY-019; kept: none |
```

Edit 6, STORY-001, Out of scope (`stories/STORY-001-connect-a-calendar-so-busy-times-close-departures.md`):

Before:

```text
| A removed feed's link | Rule 16, first sentence, its last clause | STORY-007; kept: the rest (AC8) |
| A company feed's link | Who may change it, last row, the outfitter account's part | STORY-011; kept: the rest (AC8) |
| Pilot counts | Rule 14 | STORY-019; kept: none |
| Scope's pilot sentence | Scope, Read busy and free times only, third sentence | STORY-019; kept: none |
```

After:

```text
| A removed feed's link | Rule 16, first sentence, its last clause | STORY-007; kept: the rest (AC8) |
```


## STORY-002

Edit 7, STORY-002, Acceptance criteria (`stories/STORY-002-judge-overlap-at-the-edges-of-a-departure.md`):

Before:

```text
- [ ] @STORY-002 @AC6 Given a solo guide's own multi-day departure, which runs to the end of its last date, When a busy time overlaps that span, Then it closes. (PRD-001: Rule 2; D1)
- [ ] @STORY-002 @AC7 Given a solo guide's departure and a busy time already held, When "a departure's date, start time, length or meeting point is edited", Then "overlap is judged again at once against the busy times already held", and it closes if they now overlap. (PRD-001: Rule 2, third sentence; D20)
```

After:

```text
- [ ] @STORY-002 @AC6 Given a solo guide's own multi-day departure, which runs to the end of its last date, When a busy time overlaps that span, Then it closes. (PRD-001: Rule 2; D1)
```

Edit 8, STORY-002, Examples (`stories/STORY-002-judge-overlap-at-the-edges-of-a-departure.md`):

Before:

```text
| E9 | AC6 | Departure Friday 12 March 2027, 08:00 start, three dates to the end of Sunday 14 March (Paris time); busy Sunday 20:00 to 21:00 Paris time | The read | Closed | PRD-001: Rule 2, D1; illustrative: the dates, the start and the busy times |
| E10 | AC7 | E1's departure, open; busy 15:00 to 16:00 Paris time already held from the last read | The guide moves the start to 14:00, so the trip runs to 18:00 | Closed at once, before the next read | PRD-001: Rule 2, third sentence, D20; illustrative: the new start and the busy time; calculated: 14:00 + 4 hours = 18:00 |
```

After:

```text
| E9 | AC6 | Departure Friday 12 March 2027, 08:00 start, three dates to the end of Sunday 14 March (Paris time); busy Sunday 20:00 to 21:00 Paris time | The read | Closed | PRD-001: Rule 2, D1; illustrative: the dates, the start and the busy times |
```

Edit 9, STORY-002, Examples (`stories/STORY-002-judge-overlap-at-the-edges-of-a-departure.md`):

Before:

```text
Edges: ending at the minute is E1 and E7, starting at the minute E2, all-day E4 and E5, several days E9. Wholly before or after is STORY-001's E2 and E3. An edit is E10.
```

After:

```text
Edges: ending at the minute is E1 and E7, starting at the minute E2, all-day E4 and E5, several days E9. Wholly before or after is STORY-001's E2 and E3. An edit is STORY-021's.
```

Edit 10, STORY-002, Out of scope (`stories/STORY-002-judge-overlap-at-the-edges-of-a-departure.md`):

Before:

```text
| Plain overlap | Rule 2, its first sentence and the first clause of its second and third | STORY-001; kept: the rest, but the next two lines (AC1 to AC7; E1 to E10) |
| Lifting a close | Rule 2, third sentence, its lift of the close of a busy time no longer overlapped | STORY-003; kept: as above (AC1 to AC7; E1 to E10) |
| Outfitter edits | Rule 2, third sentence, its outfitter part | STORY-010; kept: as above (AC1 to AC7; E1 to E10) |
```

After:

```text
| Plain overlap | Rule 2, its first sentence and the first clause of its second and third | STORY-001; kept: the rest, but the next line (AC1 to AC6; E1 to E9) |
| An edit to a departure | Rule 2, third sentence, after its first clause | STORY-021; kept: as above (AC1 to AC6; E1 to E9) |
```

Edit 11, STORY-002, Constraints (`stories/STORY-002-judge-overlap-at-the-edges-of-a-departure.md`):

Before:

```text
| Rule 2 | “A busy time on a solo guide's feed closes a departure if and only if their times overlap. A departure runs from its start time for the trip's length, and a multi-day departure runs to the end of its last date (PRD-001 D1). A departure that ends before the busy time starts, or starts after it ends, is not closed by it; when a departure's date, start time, length or meeting point is edited, overlap is judged again at once against the busy times already held, to close it and to lift the close of a busy time it no longer overlaps, on an outfitter departure as the office has chosen (rule 3) (PRD-001 D20); when an edit moves a departure clear of a busy time held from a feed that cannot be read, the departure stays closed until a read works (PRD-001 D50). A time marked busy or tentative closes a departure, all-day times included; a busy time that ends the minute a departure starts, or starts the minute it ends, does not overlap it (PRD-001 D7). Overlap is judged on real moments, and an all-day busy time covers that date in the departure's local time (PRD-001 D11). A busy time with no time zone of its own is read in the departure's local time, as an all-day time is, and a departure's local time is the time zone of its meeting point (PRD-001 D17). Travel to the meeting point is not part of the departure; the guide blocks it in their own calendar.” | Home: this story. Tested here: its multi-day clause, its third sentence's edit as it closes (AC7) and its fourth to sixth sentences; its seventh is a limit no criterion tests, shown in E1 (D1); the rest: see Out of scope |
```

After:

```text
| Rule 2 | “A busy time on a solo guide's feed closes a departure if and only if their times overlap. A departure runs from its start time for the trip's length, and a multi-day departure runs to the end of its last date (PRD-001 D1). A departure that ends before the busy time starts, or starts after it ends, is not closed by it; when a departure's date, start time, length or meeting point is edited, overlap is judged again at once against the busy times already held, to close it and to lift the close of a busy time it no longer overlaps, on an outfitter departure as the office has chosen (rule 3) (PRD-001 D20); when an edit moves a departure clear of a busy time held from a feed that cannot be read, the departure stays closed until a read works (PRD-001 D50). A time marked busy or tentative closes a departure, all-day times included; a busy time that ends the minute a departure starts, or starts the minute it ends, does not overlap it (PRD-001 D7). Overlap is judged on real moments, and an all-day busy time covers that date in the departure's local time (PRD-001 D11). A busy time with no time zone of its own is read in the departure's local time, as an all-day time is, and a departure's local time is the time zone of its meeting point (PRD-001 D17). Travel to the meeting point is not part of the departure; the guide blocks it in their own calendar.” | Home: this story. Tested here: its multi-day clause and its fourth to sixth sentences; its third sentence's edit: STORY-021; its seventh is a limit no criterion tests, shown in E1 (D1); the rest: see Out of scope |
```

Edit 12, STORY-002, Links (`stories/STORY-002-judge-overlap-at-the-edges-of-a-departure.md`):

Before:

```text
- Decisions D1, D7, D11, D17 and D20
```

After:

```text
- Decisions D1, D7, D11 and D17
```

Edit 13, STORY-002, Build brief, Must hold (`stories/STORY-002-judge-overlap-at-the-edges-of-a-departure.md`):

Before:

```text
- AC6, E9: Rule 2; D1
- AC7, E10: Rule 2, third sentence; D20
```

After:

```text
- AC6, E9: Rule 2; D1
```

Edit 14, STORY-002, Build brief, First tests (`stories/STORY-002-judge-overlap-at-the-edges-of-a-departure.md`):

Before:

```text
| Unit | STORY-002 AC6: a multi-day departure runs to the end of its last date | AC6, E9 | E9 left open | nothing: overruns "are lived with for the pilot and counted in support's record of pilot double-bookings" (D1) |
| Unit | STORY-002 AC7: an edit that brings a departure onto a held busy time closes it at once | AC7, E10 | E10 left open until the next read | An edit that lifts a close (STORY-003 AC8); an edit to an outfitter departure (STORY-010 AC2, AC3, AC7); how often reads run (STORY-006 OQ1) |
```

After:

```text
| Unit | STORY-002 AC6: a multi-day departure runs to the end of its last date | AC6, E9 | E9 left open | nothing: overruns "are lived with for the pilot and counted in support's record of pilot double-bookings" (D1) |
```

Edit 15, STORY-002, Build brief, Hands off (`stories/STORY-002-judge-overlap-at-the-edges-of-a-departure.md`):

Before:

```text
- STORY-003: Rule 2, third sentence, its lift of the close of a busy time no longer overlapped
- STORY-010: Rule 2, third sentence, its outfitter part; Rule 3, first, second and fourth sentences
```

After:

```text
- STORY-021: Rule 2, third sentence, after its first clause
- STORY-010: Rule 3, first, second and fourth sentences
```


## STORY-003

Edit 16, STORY-003, Acceptance criteria (`stories/STORY-003-keep-a-busy-departure-closed-until-the-calendar-frees-it.md`):

Before:

```text
- [ ] @STORY-003 @AC4 Given a busy time moved from one of a solo guide's own departures to another, the first not closed by hand and with no other busy time over it, When the next read works, Then the first opens and the second closes. (PRD-001: Scope, Block for a solo guide; Rule 2)
```

After:

```text
- [ ] @STORY-003 @AC4 Given a busy time moved from one of a solo guide's own departures to another, the first closed by nothing else, When the next read works, Then the first opens and the second closes. (PRD-001: Scope, Block for a solo guide; Rule 2)
```

Edit 17, STORY-003, Acceptance criteria (`stories/STORY-003-keep-a-busy-departure-closed-until-the-calendar-frees-it.md`):

Before:

```text
- [ ] @STORY-003 @AC7 Given a solo guide's own departure a time marked tentative closed, not by hand, When the guide tries to reopen it, or a read runs, Then AC3 holds until "it leaves the feed or a read shows it free", and then AC1 holds. (PRD-001: Rule 5, second sentence; Rule 2, fourth sentence; Scope, Block for a solo guide) open: STORY-006 OQ1
- [ ] @STORY-003 @AC8 Given a solo guide's departure closed only by one busy time, from a feed that can be read, When "a departure's date, start time, length or meeting point is edited", Then "the close of a busy time it no longer overlaps" lifts "at once". (PRD-001: Rule 2, third sentence; D20; D50)
- [ ] @STORY-003 @AC9 Given a solo guide's departure closed only by one busy time, held from a feed that cannot be read, When an edit moves it clear of that busy time, Then "the departure stays closed until a read works". (PRD-001: Rule 2, third sentence; D50)
```

After:

```text
- [ ] @STORY-003 @AC7 Given a solo guide's own departure a time marked tentative closed, not by hand, When the guide tries to reopen it, or a read runs, Then AC3 holds until "it leaves the feed or a read shows it free", and then AC1 holds. (PRD-001: Rule 5, second sentence; Rule 2, fourth sentence; Scope, Block for a solo guide) open: STORY-006 OQ1
```

Edit 18, STORY-003, Examples (`stories/STORY-003-keep-a-busy-departure-closed-until-the-calendar-frees-it.md`):

Before:

```text
| E10 | AC7 | E9's departure | A read that works shows 10:00 to 11:00 free | Open again. open: STORY-006 OQ1 | PRD-001: Rule 5, Scope, Block for a solo guide; copied: 10:00 to 11:00, from E9, itself illustrative |
| E11 | AC8 | E1's departure, closed by busy 10:00 to 11:00, not by hand | The guide moves the start to 14:00, so the trip runs to 18:00 | Open at once, before the next read | PRD-001: Rule 2, third sentence, D20; illustrative: the new start; calculated: 14:00 + 4 hours = 18:00 |
| E12 | AC8 | E1's departure, closed by busy 10:00 to 11:00, not by hand | The guide moves the start to 11:00, so the trip runs to 15:00 | Open at once: the times only meet | PRD-001: Rule 2, third sentence, D7, D20; illustrative: the new start; calculated: 11:00 + 4 hours = 15:00 |
| E13 | AC9 | E1's departure, closed by busy 10:00 to 11:00, not by hand; the feed cannot be read since 09:00 | The guide moves the start to 14:00, so the trip runs to 18:00 | Stays closed; at the first read that works, 10:00 to 11:00 no longer overlaps 14:00 to 18:00, and it opens | PRD-001: Rule 2, third sentence, D50; Rule 6; illustrative: the new start and the time the feed fails; calculated: 14:00 + 4 hours = 18:00 |
```

After:

```text
| E10 | AC7 | E9's departure | A read that works shows 10:00 to 11:00 free | Open again. open: STORY-006 OQ1 | PRD-001: Rule 5, Scope, Block for a solo guide; copied: 10:00 to 11:00, from E9, itself illustrative |
```

Edit 19, STORY-003, Examples (`stories/STORY-003-keep-a-busy-departure-closed-until-the-calendar-frees-it.md`):

Before:

```text
Edges: E2 and E12 end at the minute; the rest are STORY-002's, as reopening uses the same overlap.
```

After:

```text
Edges: E2 ends at the minute; the rest are STORY-002's, as reopening uses the same overlap; an edit's, STORY-021's.
```

Edit 20, STORY-003, Out of scope (`stories/STORY-003-keep-a-busy-departure-closed-until-the-calendar-frees-it.md`):

Before:

```text
| The office's words | Rule 5, the office's words | STORY-010; kept: the guide's words (AC3) |
```

After:

```text
| The office's words | Rule 5, the office's words | STORY-010; kept: the guide's words (AC3, AC7) |
```

Edit 21, STORY-003, Out of scope (`stories/STORY-003-keep-a-busy-departure-closed-until-the-calendar-frees-it.md`):

Before:

```text
| Overlap edges | Rule 2, the multi-day clause of its second sentence and its fourth to sixth sentences | STORY-002; kept: tentative times (AC7), the minute edge (E2) |
```

After:

```text
| Overlap edges | Rule 2, the multi-day clause of its second sentence and its fourth to sixth sentences | STORY-002; kept: overlap itself (AC1, AC4, AC5), tentative times (AC7), the minute edge (E2) |
| An edit to a departure | Rule 2, third sentence | STORY-021; kept: none |
```

Edit 22, STORY-003, Links (`stories/STORY-003-keep-a-busy-departure-closed-until-the-calendar-frees-it.md`):

Before:

```text
- Decisions D7 and D20
```

After:

```text
- Decision D7
```

Edit 23, STORY-003, Build brief, Must hold (`stories/STORY-003-keep-a-busy-departure-closed-until-the-calendar-frees-it.md`):

Before:

```text
- AC7, E9, E10: Rule 5, second sentence; Rule 2; Scope, Block for a solo guide; open: STORY-006 OQ1
- AC8, E11, E12: Rule 2, third sentence; D20
- AC9, E13: Rule 2, third sentence; D50; Rule 6
```

After:

```text
- AC7, E9, E10: Rule 5, second sentence; Rule 2; Scope, Block for a solo guide; open: STORY-006 OQ1
```

Edit 24, STORY-003, Build brief, First tests (`stories/STORY-003-keep-a-busy-departure-closed-until-the-calendar-frees-it.md`):

Before:

```text
| Unit | STORY-003 AC5: a second busy time keeps it closed | AC5, E6 | E6 reopened | nothing: two times, one departure |
| Unit | STORY-003 AC8: an edit that takes a departure off its only busy time opens it at once | AC8, E11, E12 | E11 or E12 left closed until the next read | An edit onto a busy time (STORY-002 AC7); a hand close (AC2) |
| Unit | STORY-003 AC9: an edit does not lift the close of a busy time held from a feed that cannot be read | AC9, E13 | E13 opened before a read works | How long feeds stay unread (PRD-001 Q3) |
```

After:

```text
| Unit | STORY-003 AC5: a second busy time keeps it closed | AC5, E6 | E6 reopened | nothing: two times, one departure |
```

Edit 25, STORY-003, Build brief, Hands off (`stories/STORY-003-keep-a-busy-departure-closed-until-the-calendar-frees-it.md`):

Before:

```text
- STORY-002: Rule 2, the multi-day clause of its second sentence and its fourth to sixth sentences
```

After:

```text
- STORY-002: Rule 2, the multi-day clause of its second sentence and its fourth to sixth sentences
- STORY-021: Rule 2, third sentence
```


## STORY-006

Edit 26, STORY-006, Out of scope (`stories/STORY-006-keep-departures-closed-while-a-calendar-cannot-be-read.md`):

Before:

```text
| Company feed notices | Rule 6, its third and fourth sentences | STORY-017; kept: its first sentence (AC1, AC2) |
```

After:

```text
| Company feed notices | Rule 6, its third and fourth sentences | STORY-017; kept: its first sentence (AC1, AC2, AC5) |
```


## STORY-009

Edit 27, STORY-009, Acceptance criteria (`stories/STORY-009-show-the-office-its-undecided-departures-before-any-read.md`):

Before:

```text
- [ ] @STORY-009 @AC4 Given the list unseen, When two working days have passed since the first feed, as this story reads it, Then the office is reminded; a leaving's reminder is STORY-013's. (PRD-001: Rule 10; D5) open: OQ1, Q10
- [ ] @STORY-009 @AC5 Given the list seen, When a busy time Rule 3's first sentence applies (Home: STORY-010) is read, or "a departure's date, start time, length or meeting point is edited", Then an undecided departure "closes when a busy time lands and stays closed while the feed reads busy, as a solo guide's does", "if and only if their times overlap" (Rule 2), after an edit at once. (PRD-001: Scope, Choose per departure for an outfitter, third sentence; Rule 3, third sentence, and its first by id, Home: STORY-010; Rule 2; D1, D3, D20; DEC-020 call 12; source check incomplete: DEC-020 not read) open: Q10
```

After:

```text
- [ ] @STORY-009 @AC4 Given the list unseen, When two working days have passed since the first feed, as this story reads it, Then the office is reminded. (PRD-001: Rule 10; D5) open: OQ1, Q10
- [ ] @STORY-009 @AC5 Given the list seen, When a busy time Rule 3's first sentence applies (Home: STORY-010) is read, Then an undecided departure "closes when a busy time lands and stays closed while the feed reads busy, as a solo guide's does", "if and only if their times overlap" (Rule 2). (PRD-001: Scope, Choose per departure for an outfitter, third sentence; Rule 3, third sentence, and its first by id, Home: STORY-010; Rule 2; D1, D3; DEC-020 call 12; source check incomplete: DEC-020 not read) open: Q10
```

Edit 28, STORY-009, Acceptance criteria (`stories/STORY-009-show-the-office-its-undecided-departures-before-any-read.md`):

Before:

```text
- [ ] @STORY-009 @AC7 Given an undecided departure a busy time closed, When "the busy time ends or is removed in the external calendar", or an edit ends the overlap, Then "the departure opens again at the next read, unless the guide closed it by hand", after an edit at once while its feed can be read, and "the departure stays closed until a read works" after an edit while it cannot; a failed read reopens nothing (Rule 6) and only the office reopens an outfitter hand close (Rule 13). (PRD-001: Rule 3, third sentence; Scope, Block for a solo guide, fourth sentence, Home: STORY-003; Rule 6, first sentence; Rule 13; Rule 2, third sentence; D20; D50; DEC-020 call 12; source check incomplete: DEC-020 not read) open: Q10
```

After:

```text
- [ ] @STORY-009 @AC7 Given an undecided departure a busy time closed, When "the busy time ends or is removed in the external calendar", Then "the departure opens again at the next read, unless the guide closed it by hand"; a failed read reopens nothing (Rule 6) and only the office reopens an outfitter hand close (Rule 13). (PRD-001: Rule 3, third sentence; Scope, Block for a solo guide, fourth sentence, Home: STORY-003; Rule 6, first sentence; Rule 13; DEC-020 call 12; source check incomplete: DEC-020 not read) open: Q10
```

Edit 29, STORY-009, Examples (`stories/STORY-009-show-the-office-its-undecided-departures-before-any-read.md`):

Before:

```text
| E10 | AC3 | E2's guide, their feed waiting | They open it | AC3's words. open: Q10 | PRD-001: Rule 10; copied: the guide, from E1 |
| E11 | AC5 | E7's departure, open, and its busy time 13:00 to 14:00, held from the last read | The office moves the start to 10:00, so the trip runs to 14:00 | Closed at once, before the next read. open: Q10 | PRD-001: Rule 3, Rule 2, D20; copied: the busy time, from E7; illustrative: the new start; calculated: 10:00 + 4 hours = 14:00 |
| E12 | AC7 | E6's departure, closed by its busy time 10:00 to 11:00 and by nothing else, from a feed that can be read | The office moves the start to 11:30, so the trip runs to 15:30 | Open again at once, before the next read. open: Q10 | PRD-001: Rule 3, Rule 2, D20, D50; copied: the busy time, from E6; illustrative: the new start; calculated: 11:30 + 4 hours = 15:30 |
| E13 | AC7 | E12's departure, but its feed cannot be read since 09:00 | The office moves the start to 11:30, so the trip runs to 15:30 | Stays closed; at the first read that works, 10:00 to 11:00 no longer overlaps 11:30 to 15:30, and it opens. open: Q10 | PRD-001: Rule 3, Rule 2, third sentence, D50; Rule 6; copied: the busy time and the new start, from E12; illustrative: the time the feed fails; calculated: 11:30 + 4 hours = 15:30 |
```

After:

```text
| E10 | AC3 | E2's guide, their feed waiting | They open it | AC3's words. open: Q10 | PRD-001: Rule 10; copied: the guide, from E1 |
```

Edit 30, STORY-009, Examples (`stories/STORY-009-show-the-office-its-undecided-departures-before-any-read.md`):

Before:

```text
Edges: two working days at E3, one minute short at E4, times that only meet at E7, edits E11 and E12; the rest as for a solo guide (STORY-002).
```

After:

```text
Edges: two working days at E3, one minute short at E4, times that only meet at E7; the rest as for a solo guide (STORY-002).
```

Edit 31, STORY-009, Examples (`stories/STORY-009-show-the-office-its-undecided-departures-before-any-read.md`):

Before:

```text
Thursday's calendar is not read, the guide sees why, Monday brings the reminder (E2, E3), and Sunday's busy time closes an undecided departure (E6).
```

After:

```text
Thursday's calendar is not read and the guide sees why; Monday brings the reminder (E2, E3); Sunday's busy time closes an undecided departure (E6).
```

Edit 32, STORY-009, Out of scope (`stories/STORY-009-show-the-office-its-undecided-departures-before-any-read.md`):

Before:

```text
| The office's choice | Rule 3, first, second and fourth sentences | STORY-010; kept: the third (AC5, AC7; E6 to E8, E11, E12) and the first, by id (AC5) |
```

After:

```text
| The office's choice | Rule 3, first, second and fourth sentences | STORY-010; kept: the third (AC5, AC7; E6 to E8) and the first, by id (AC5) |
| Edits | Rule 2, third sentence | STORY-021; kept: none |
```

Edit 33, STORY-009, Out of scope (`stories/STORY-009-show-the-office-its-undecided-departures-before-any-read.md`):

Before:

```text
| A leaving guide's departures in the reminder | Rule 11, its third sentence | STORY-013; kept: none |
```

After:

```text
| A leaver's departures in the reminder | Rule 11, its third sentence | STORY-013; kept: none |
```

Edit 34, STORY-009, Constraints (`stories/STORY-009-show-the-office-its-undecided-departures-before-any-read.md`):

Before:

```text
| Rule 2 | “A busy time on a solo guide's feed closes a departure if and only if their times overlap. A departure runs from its start time for the trip's length, and a multi-day departure runs to the end of its last date (PRD-001 D1). A departure that ends before the busy time starts, or starts after it ends, is not closed by it; when a departure's date, start time, length or meeting point is edited, overlap is judged again at once against the busy times already held, to close it and to lift the close of a busy time it no longer overlaps, on an outfitter departure as the office has chosen (rule 3) (PRD-001 D20); when an edit moves a departure clear of a busy time held from a feed that cannot be read, the departure stays closed until a read works (PRD-001 D50). A time marked busy or tentative closes a departure, all-day times included; a busy time that ends the minute a departure starts, or starts the minute it ends, does not overlap it (PRD-001 D7). Overlap is judged on real moments, and an all-day busy time covers that date in the departure's local time (PRD-001 D11). A busy time with no time zone of its own is read in the departure's local time, as an all-day time is, and a departure's local time is the time zone of its meeting point (PRD-001 D17). Travel to the meeting point is not part of the departure; the guide blocks it in their own calendar.” | Home: STORY-002 (AC5); the edit, tested here (AC5, AC7; E11, E12) |
```

After:

```text
| Rule 2 | “A busy time on a solo guide's feed closes a departure if and only if their times overlap. A departure runs from its start time for the trip's length, and a multi-day departure runs to the end of its last date (PRD-001 D1). A departure that ends before the busy time starts, or starts after it ends, is not closed by it; when a departure's date, start time, length or meeting point is edited, overlap is judged again at once against the busy times already held, to close it and to lift the close of a busy time it no longer overlaps, on an outfitter departure as the office has chosen (rule 3) (PRD-001 D20); when an edit moves a departure clear of a busy time held from a feed that cannot be read, the departure stays closed until a read works (PRD-001 D50). A time marked busy or tentative closes a departure, all-day times included; a busy time that ends the minute a departure starts, or starts the minute it ends, does not overlap it (PRD-001 D7). Overlap is judged on real moments, and an all-day busy time covers that date in the departure's local time (PRD-001 D11). A busy time with no time zone of its own is read in the departure's local time, as an all-day time is, and a departure's local time is the time zone of its meeting point (PRD-001 D17). Travel to the meeting point is not part of the departure; the guide blocks it in their own calendar.” | Home: STORY-002 (AC5); the edit: STORY-021 |
```

Edit 35, STORY-009, Links (`stories/STORY-009-show-the-office-its-undecided-departures-before-any-read.md`):

Before:

```text
- Decisions D1, D3, D5, D7 and D20
```

After:

```text
- Decisions D1, D3, D5 and D7
```

Edit 36, STORY-009, Build brief, Must hold (`stories/STORY-009-show-the-office-its-undecided-departures-before-any-read.md`):

Before:

```text
- AC5, E6, E7, E11: Scope, Choose per departure for an outfitter, third sentence; Rule 3, third sentence; Rule 2; D1, D3, D20; DEC-020 call 12; open: Q10; source check incomplete: DEC-020 not read
```

After:

```text
- AC5, E6, E7: Scope, Choose per departure for an outfitter, third sentence; Rule 3, third sentence; Rule 2; D1, D3; DEC-020 call 12; open: Q10; source check incomplete: DEC-020 not read
```

Edit 37, STORY-009, Build brief, Must hold (`stories/STORY-009-show-the-office-its-undecided-departures-before-any-read.md`):

Before:

```text
- AC7, E8, E12, E13: Rule 3, third sentence; Scope, Block for a solo guide, fourth sentence; Rule 6; Rule 13; Rule 2, third sentence; D20; D50; DEC-020 call 12; open: Q10; source check incomplete: DEC-020 not read
```

After:

```text
- AC7, E8: Rule 3, third sentence; Scope, Block for a solo guide, fourth sentence; Rule 6; Rule 13; DEC-020 call 12; open: Q10; source check incomplete: DEC-020 not read
```

Edit 38, STORY-009, Build brief, First tests (`stories/STORY-009-show-the-office-its-undecided-departures-before-any-read.md`):

Before:

```text
| Unit | STORY-009 AC5: an undecided departure closes on its guide's busy time | AC5, AC7, E6 to E8 | E6 left open, E7 closed, or E8 left closed | The other edges, tested for a solo guide in STORY-002 AC1 to AC6 |
| Unit | STORY-009 AC5: an edit judges an undecided departure's overlap again at once, and keeps a broken feed's close | AC5, AC7, E11 to E13 | E11 left open, or E12 left closed, until the next read, or E13 opened before a read works | A departure the office has chosen for (STORY-010 AC2, AC3, AC7); a hand close (STORY-014) |
```

After:

```text
| Unit | STORY-009 AC5: an undecided departure closes on its guide's busy time | AC5, AC7, E6 to E8 | E6 left open, E7 closed, or E8 left closed | The other edges, tested for a solo guide in STORY-002 AC1 to AC6 |
```

Edit 39, STORY-009, Build brief, Hands off (`stories/STORY-009-show-the-office-its-undecided-departures-before-any-read.md`):

Before:

```text
- STORY-006: Rule 6
```

After:

```text
- STORY-006: Rule 6
- STORY-021: Rule 2, third sentence
```


## STORY-010

Edit 40, STORY-010, Problem (`stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md`):

Before:

```text
The office manager interviewed "keeps the company's own booking system as the master and types it into Waypoint by hand", "about six hours a week" (PRD-001: Users; Problem). [E: prds/PRD-001-guide-calendar-sync.md] One guide's busy time need not close a departure another guide can lead, and closing it loses that departure's sales for nothing. [I]
```

After:

```text
The office manager interviewed "keeps the company's own booking system as the master and types it into Waypoint by hand", "about six hours a week" (PRD-001: Users; Problem). [E: prds/PRD-001-guide-calendar-sync.md] Closing a departure on one guide's busy time loses its sales when another guide could lead it. [I]
```

Edit 41, STORY-010, Acceptance criteria (`stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md`):

Before:

```text
- [ ] @STORY-010 @AC2 Given the list seen (STORY-009 AC2) and a departure chosen to close, When a busy time as in AC1 is read, or "a departure's date, start time, length or meeting point is edited", Then it closes "if and only if their times overlap", after an edit "at once". (PRD-001: Rule 3; Rule 2; D20; DEC-020 call 6) open: Q10, STORY-006 OQ1
- [ ] @STORY-010 @AC3 Given a departure the office marked "keep open", When such a busy time overlaps it, or after an edit, Then it stays open. (PRD-001: Rule 3; D3; Rule 2, third sentence; D20) open: Q10
- [ ] @STORY-010 @AC4 Given a guide on the account, When they try to choose whether a busy time closes a departure, Then they see "Your office chooses this for each departure." and the choice stays as it was. (PRD-001: Who may change it, row 3) open: Q10 (note: the story's own reading; row 3 lies past Q10's Blocks cell)
- [ ] @STORY-010 @AC5 Given the guide who leads a departure, When they open it, Then they see the office's choice. (PRD-001: Who may change it, row 3) open: Q10 (note: the story's own reading; row 3 lies past Q10's Blocks cell)
- [ ] @STORY-010 @AC6 Given a departure a busy time closed and the feed still busy, a time marked tentative included (Rule 5, second sentence), When the office sets it to open or tries to reopen it, Then it sees "This time is busy in the guide's connected calendar. Ask the guide to clear the busy time in their calendar, and Waypoint opens the departure at the next read." and the departure stays closed; set to open, "the choice is kept", and it also sees "Your choice is saved: from the next busy time on, this departure stays open." (PRD-001: Rule 5, first, second, office's and last sentences; Rule 3; Scope, Choose per departure for an outfitter; rows 3 and 4; Rule 2, fourth sentence; DEC-020 call 6; D25) open: Q10, STORY-006 OQ1
- [ ] @STORY-010 @AC7 Given a departure chosen to close, with no other busy time, hand close (STORY-014 AC4) or departed guide on it, When its busy time clears, or an edit ends the overlap, Then it opens at the next read that works, or after an edit "at once" while its feed can be read. (PRD-001: Rule 5; Rule 6, first sentence; Rule 13; Rule 11, second sentence; Rule 2, third sentence; D20; D50) open: Q10, STORY-006 OQ1
- [ ] @STORY-010 @AC8 Given the list seen, When the office sets a departure to close or to keep open (AC3's words), Then the choice holds at the next read; a switch from keep open to close while a held busy time overlaps the departure closes it "at once". (PRD-001: Who may change it, row 3; D2; Rule 3, second sentence; Rule 3, fourth sentence; D53) open: Q10
```

After:

```text
- [ ] @STORY-010 @AC2 Given the list seen (STORY-009 AC2) and a departure chosen to close, When a busy time as in AC1 is read, Then it closes "if and only if their times overlap". (PRD-001: Rule 3; Rule 2; DEC-020 call 6) open: Q10, STORY-006 OQ1
- [ ] @STORY-010 @AC3 Given a departure the office marked "keep open", When such a busy time overlaps it, Then it stays open. (PRD-001: Rule 3; D3) open: Q10
- [ ] @STORY-010 @AC4 Given a guide on the account, When they try to choose whether a busy time closes a departure, Then they see "Your office chooses this for each departure." and the choice stays as it was. (PRD-001: Who may change it, row 3) open: Q10 (note: the story's own reading, past Q10's Blocks cell)
- [ ] @STORY-010 @AC5 Given the guide who leads a departure, When they open it, Then they see the office's choice. (PRD-001: Who may change it, row 3) open: Q10 (note: the story's own reading, past Q10's Blocks cell)
- [ ] @STORY-010 @AC6 Given a departure a busy time closed, tentative or not (Rule 5, second sentence), the feed still busy, When the office sets it to open or tries to reopen it, Then it sees "This time is busy in the guide's connected calendar. Ask the guide to clear the busy time in their calendar, and Waypoint opens the departure at the next read." and it stays closed; set to open, "the choice is kept" and it also sees "Your choice is saved: from the next busy time on, this departure stays open." (PRD-001: Rule 5, first, second, office's and last sentences; Rule 3; Scope, Choose per departure for an outfitter; rows 3 and 4; Rule 2, fourth sentence; DEC-020 call 6; D25) open: Q10, STORY-006 OQ1
- [ ] @STORY-010 @AC7 Given a departure chosen to close, with no other busy time, hand close (STORY-014 AC4) or departed guide on it, When its busy time clears, Then it opens at the next read that works. (PRD-001: Rule 5; Rule 6, first sentence; Rule 13; Rule 11, second sentence) open: Q10, STORY-006 OQ1
- [ ] @STORY-010 @AC8 Given the list seen, When the office sets a departure to close or to keep open (AC3's words), Then the choice holds at the next read. (PRD-001: Who may change it, row 3; D2; Rule 3, second sentence) open: Q10
```

Edit 42, STORY-010, Examples (`stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md`):

Before:

```text
| E11 | AC4 | E1's departure | Guide A tries to choose | Row 3's words; the choice stays. open: Q10 (note: the story's own reading; row 3 lies past Q10's Blocks cell) | PRD-001: row 3 |
| E12 | AC5 | E2's departure | Guide A opens it | Guide A sees it is chosen to close. open: Q10 (note: the story's own reading; row 3 lies past Q10's Blocks cell) | PRD-001: row 3 |
```

After:

```text
| E11 | AC4 | E1's departure | Guide A tries to choose | Row 3's words; the choice stays. open: Q10 (note: the story's own reading, past Q10's Blocks cell) | PRD-001: row 3 |
| E12 | AC5 | E2's departure | Guide A opens it | Guide A sees it is chosen to close. open: Q10 (note: the story's own reading, past Q10's Blocks cell) | PRD-001: row 3 |
```

Edit 43, STORY-010, Examples (`stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md`):

Before:

```text
| E15 | AC8 | E1's departure, no choice made; the list seen | The office sets it to close | The choice holds at the next read; a switch to close over a busy time already held closes at once (E23). open: Q10 | PRD-001: row 3, D2, D53 |
```

After:

```text
| E15 | AC8 | E1's departure, no choice made; the list seen | The office sets it to close | The choice holds at the next read; a switch to close over a held busy time is STORY-021's. open: Q10 | PRD-001: row 3, D2 |
```

Edit 44, STORY-010, Examples (`stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md`):

Before:

```text
| E19 | AC8 | A departure Sunday 14 March 2027, 09:00 start, led by guide A, no choice made and no busy time over it; the list seen | The office sets it to keep open (AC3's words) | The choice holds at the next read. open: Q10 | PRD-001: row 3, D2, Rule 3, second sentence; illustrative: the date and time |
| E20 | AC2 | E2's choice; guide A busy 14:00 to 15:00 that day, already held, clear of 09:00 to 13:00 | The departure's start is moved to 11:30, so it runs to 15:30 | Closed at once, before any read. open: Q10 | PRD-001: Rule 2, Rule 3, D20; illustrative: the times; calculated: 11:30 + 4 hours = 15:30 |
| E21 | AC3 | E10's keep open; guide A busy 14:00 to 15:00 that day, already held | The departure's start is moved to 11:30, so it runs to 15:30 | Stays open. open: Q10 | PRD-001: Rule 3, D3, Rule 2, D20; illustrative: the times; calculated: 11:30 + 4 hours = 15:30 |
| E22 | AC7 | E2's departure, closed by E1's busy time 10:00 to 11:00 only | The departure's start is moved to 11:30, so it runs to 15:30 | Open again at once, before any read. open: Q10 | PRD-001: Rule 2, D20; copied: the busy time, from E1; calculated: 11:30 + 4 hours = 15:30 |
| E23 | AC8 | E10's departure, marked keep open, open; E1's busy time 10:00 to 11:00 already held | The office sets it to close | Closed at once, before any read. open: Q10 | PRD-001: Rule 3, fourth sentence, D53; copied: the busy time, from E1 |
```

After:

```text
| E19 | AC8 | A departure Sunday 14 March 2027, 09:00 start, led by guide A, no choice made and no busy time over it; the list seen | The office sets it to keep open (AC3's words) | The choice holds at the next read. open: Q10 | PRD-001: row 3, D2, Rule 3, second sentence; illustrative: the date and time |
```

Edit 45, STORY-010, Examples (`stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md`):

Before:

```text
Edges: E3 to E9, as Rule 2 sets them (DEC-020 call 6); edits E20 to E22.
```

After:

```text
Edges: E3 to E9, as Rule 2 sets them (DEC-020 call 6).
```

Edit 46, STORY-010, Examples (`stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md`):

Before:

```text
Guide A's 10:00 call shows against Saturday (E1); chosen to close, it stops selling, and stays shut while guide A is busy (E13).
```

After:

```text
Guide A's 10:00 call shows against Saturday (E1); chosen to close, it shuts until the time clears (E13).
```

Edit 47, STORY-010, Out of scope (`stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md`):

Before:

```text
| Shared departures left open | Scope, Choose per departure for an outfitter, sixth sentence | not planned: "kept by hand, as today" |
```

After:

```text
| Shared departures | Scope, Choose per departure for an outfitter, sixth sentence | not planned: "kept by hand, as today" |
```

Edit 48, STORY-010, Out of scope (`stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md`):

Before:

```text
| Other viewers | Who may change it, row 5, all but the outfitter account's view and its last sentence | STORY-005; kept: the outfitter account's view (AC1) |
```

After:

```text
| Viewers | Who may change it, row 5, all but the outfitter account's view and its last sentence | STORY-005; kept: the outfitter account's view (AC1) |
```

Edit 49, STORY-010, Out of scope (`stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md`):

Before:

```text
| Clashes the office sees | Rule 4, the outfitter part of its second and third sentences | STORY-016; kept: none |
```

After:

```text
| Office clashes | Rule 4, the outfitter part of its second and third sentences | STORY-016; kept: none |
```

Edit 50, STORY-010, Out of scope (`stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md`):

Before:

```text
| Tying a company feed | Who may change it, row 7 | STORY-011; kept: none |
| Travel | Rule 2, last sentence | STORY-002; kept: the rest, its edges by DEC-020 call 6 (AC2, AC6; E3 to E9, E16) and its edit by PRD-001 D20 (AC2, AC3, AC7; E20 to E22) |
```

After:

```text
| Tying feeds | Who may change it, row 7 | STORY-011; kept: none |
| Travel | Rule 2, last sentence | STORY-002; kept: the rest (AC2, AC6; E3 to E9, E16) |
| Edits | Rule 2, third sentence; Rule 3, fourth sentence, its switch | STORY-021; kept: none |
```

Edit 51, STORY-010, Constraints (`stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md`):

Before:

```text
| Rule 2 | “A busy time on a solo guide's feed closes a departure if and only if their times overlap. A departure runs from its start time for the trip's length, and a multi-day departure runs to the end of its last date (PRD-001 D1). A departure that ends before the busy time starts, or starts after it ends, is not closed by it; when a departure's date, start time, length or meeting point is edited, overlap is judged again at once against the busy times already held, to close it and to lift the close of a busy time it no longer overlaps, on an outfitter departure as the office has chosen (rule 3) (PRD-001 D20); when an edit moves a departure clear of a busy time held from a feed that cannot be read, the departure stays closed until a read works (PRD-001 D50). A time marked busy or tentative closes a departure, all-day times included; a busy time that ends the minute a departure starts, or starts the minute it ends, does not overlap it (PRD-001 D7). Overlap is judged on real moments, and an all-day busy time covers that date in the departure's local time (PRD-001 D11). A busy time with no time zone of its own is read in the departure's local time, as an all-day time is, and a departure's local time is the time zone of its meeting point (PRD-001 D17). Travel to the meeting point is not part of the departure; the guide blocks it in their own calendar.” | its edges and its edit (AC2, AC3, AC6, AC7); an undecided departure's edit: STORY-009 (AC5, AC7); Home: STORY-002 |
```

After:

```text
| Rule 2 | “A busy time on a solo guide's feed closes a departure if and only if their times overlap. A departure runs from its start time for the trip's length, and a multi-day departure runs to the end of its last date (PRD-001 D1). A departure that ends before the busy time starts, or starts after it ends, is not closed by it; when a departure's date, start time, length or meeting point is edited, overlap is judged again at once against the busy times already held, to close it and to lift the close of a busy time it no longer overlaps, on an outfitter departure as the office has chosen (rule 3) (PRD-001 D20); when an edit moves a departure clear of a busy time held from a feed that cannot be read, the departure stays closed until a read works (PRD-001 D50). A time marked busy or tentative closes a departure, all-day times included; a busy time that ends the minute a departure starts, or starts the minute it ends, does not overlap it (PRD-001 D7). Overlap is judged on real moments, and an all-day busy time covers that date in the departure's local time (PRD-001 D11). A busy time with no time zone of its own is read in the departure's local time, as an all-day time is, and a departure's local time is the time zone of its meeting point (PRD-001 D17). Travel to the meeting point is not part of the departure; the guide blocks it in their own calendar.” | its edges (AC2, AC6); its edit: STORY-021; Home: STORY-002 |
```

Edit 52, STORY-010, Links (`stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md`):

Before:

```text
- Decisions D1, D2, D3, D4, D7, D11, D17, D20 and D25
```

After:

```text
- Decisions D1, D2, D3, D4, D7, D11, D17 and D25
```

Edit 53, STORY-010, Build brief, Must hold (`stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md`):

Before:

```text
- AC2, E2 to E9, E20: Rule 3; Rule 2; D20; DEC-020 call 6; open: Q10; E7 to E9, open: STORY-006 OQ1
- AC3, E10, E21: Rule 3; D3; Rule 2, third sentence; D20; open: Q10
```

After:

```text
- AC2, E2 to E9: Rule 3; Rule 2; DEC-020 call 6; open: Q10; E7 to E9, open: STORY-006 OQ1
- AC3, E10: Rule 3; D3; open: Q10
```

Edit 54, STORY-010, Build brief, Must hold (`stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md`):

Before:

```text
- AC7, E14, E17, E22: Rule 5; Rule 6, first sentence; Rule 13; Rule 11, second sentence; Rule 2, third sentence; D20; D50; open: Q10; E17, open: STORY-006 OQ1
- AC8, E15, E19, E23: row 3; D2; Rule 3, second sentence; Rule 3, fourth sentence; D53; open: Q10, through D4, which Q10's Blocks cell names
```

After:

```text
- AC7, E14, E17: Rule 5; Rule 6, first sentence; Rule 13; Rule 11, second sentence; open: Q10; E17, open: STORY-006 OQ1
- AC8, E15, E19: row 3; D2; Rule 3, second sentence; open: Q10, through D4, which Q10's Blocks cell names
```

Edit 55, STORY-010, Build brief, First tests (`stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md`):

Before:

```text
| Unit | STORY-010 AC4: a guide cannot make the choice, but can see it | AC4, AC5, E11, E12 | The choice changed, other words, or the choice hidden from guide A | nothing: the check tries each guide |
| Unit | STORY-010 AC2: an edit judges overlap again at once, as the office has chosen | AC2, AC3, AC7, E20, E21, E22 | E20 open, or closed only at the next read; E21 closed; E22 still closed | A departure the office has not chosen for (STORY-009 AC5, AC7) |
| Unit | STORY-010 AC8: a switch from keep open to close over a busy time already held closes at once | AC8, E23 | E23 open until the next read | How often reads run (PRD-001 Q3) |
```

After:

```text
| Unit | STORY-010 AC4: a guide cannot make the choice, but can see it | AC4, AC5, E11, E12 | The choice changed, other words, or the choice hidden from guide A | nothing: the check tries each guide |
```

Edit 56, STORY-010, Build brief, Hands off (`stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md`):

Before:

```text
- STORY-002: Rule 2, last sentence
```

After:

```text
- STORY-002: Rule 2, last sentence
- STORY-021: Rule 2, third sentence; Rule 3, fourth sentence, its switch
```


## STORY-013

Edit 57, STORY-013, frontmatter (`stories/STORY-013-close-a-leaving-guides-departures-until-another-is-named.md`):

Before:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, context/glossary.md, decisions/DEC-020-prd-001-story-rulings.md, decisions/DEC-017-office-names-the-guide.md]
```

After:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, context/glossary.md, decisions/DEC-020-prd-001-story-rulings.md]
```

Edit 58, STORY-013, Acceptance criteria (`stories/STORY-013-close-a-leaving-guides-departures-until-another-is-named.md`):

Before:

```text
- [ ] @STORY-013 @AC4 Given a guide on the account, When they try to change the guide named on a departure, Then they see "Only your office can change who leads this departure." and it stays as it was. (PRD-001: Who may change it, row 9; D15; DEC-017, Check date) open: Q10
```

After:

```text
- [ ] @STORY-013 @AC4 Given "a seat held before it closes whose 48 hours have not run out when another guide is named", When that traveller pays for it, Then it "can be paid for, as a new booking on an open departure". (PRD-001: Rule 11, second sentence; D55) open: OQ3, Q10
```

Edit 59, STORY-013, Acceptance criteria (`stories/STORY-013-close-a-leaving-guides-departures-until-another-is-named.md`):

Before:

```text
- [ ] @STORY-013 @AC5 Given a departure closed because guide A left, When the office names a guide not already named on it in place of A, Then that closure lifts, and only then, and Rule 3 applies the named guides' busy times. (PRD-001: Rule 11, second sentence; Rule 3, first sentence by id, Home: STORY-010; D15; D41; D52) open: Q10
- [ ] @STORY-013 @AC6 Given an outfitter departure and a guide on the account whose qualification does not cover the trip's activity, When the office names that guide on it, Then the office sees "This guide's qualification does not cover this trip's activity. Name a guide whose qualification does." and the departure stays as it was, a closure from a leaving included. (PRD-001: Rule 15; Who may change it, row 9; D18) open: Q10, OQ2
```

After:

```text
- [ ] @STORY-013 @AC5 Given a departure closed because guide A left, When the office names a guide not already named on it in place of A, Then that closure lifts, and only then, and Rule 3 applies the named guides' busy times. (PRD-001: Rule 11, second sentence; Rule 3, first sentence by id, Home: STORY-010; D15; D41; D52) open: Q10
```

Edit 60, STORY-013, Examples (`stories/STORY-013-close-a-leaving-guides-departures-until-another-is-named.md`):

Before:

```text
| E4 | AC4 | E2's departure | Guide B tries to name guide B on it | Row 9's words; unchanged. open: Q10 | PRD-001: row 9; illustrative: guide B |
```

After:

```text
| E4 | AC4 | E11's held seat, its 48 hours running to 11:00 on Friday 12 March 2027 | The office names guide B in place of guide A at 15:00 on Thursday 11 March 2027, guide B free that day; the traveller then pays for the seat | The checkout starts, and the booking stands on the open departure. open: OQ3, Q10 | PRD-001: Rule 11, D55; copied: the held seat, from E11; illustrative: the times; calculated: the hold's end, 48 hours after 11:00 on Wednesday 10 March 2027 |
```

Edit 61, STORY-013, Examples (`stories/STORY-013-close-a-leaving-guides-departures-until-another-is-named.md`):

Before:

```text
| E12 | AC6 | E2's departure, a glacier walk, closed by guide A's leaving; guide C on the account, whose qualification covers rock climbing only | The office names guide C in place of guide A | The office sees row 9's qualification words; guide A is still named and the departure stays closed. open: Q10, OQ2 | PRD-001: Rule 15, row 9, D18; illustrative: the activities and guide C |
| E13 | AC5 | E7's departure, closed; guide B free that day | The office names guide B, already named on it, in guide A's place | Stays closed: no guide new to it is named in guide A's place. open: Q10 | PRD-001: Rule 11, D41, D52; illustrative: the guides |
```

After:

```text
| E12 | AC5 | E7's departure, closed; guide B free that day | The office names guide B, already named on it, in guide A's place | Stays closed: no guide new to it is named in guide A's place. open: Q10 | PRD-001: Rule 11, D41, D52; illustrative: the guides |
```

Edit 62, STORY-013, Examples (`stories/STORY-013-close-a-leaving-guides-departures-until-another-is-named.md`):

Before:

```text
Edges: two working days fall at E3 (counting: STORY-009 OQ1; start: OQ1); A taken off is E8; a checkout under way E10, a held seat E11, an unfit qualification E12; overlap edges are STORY-002's and STORY-010's.
```

After:

```text
Edges: two working days fall at E3 (counting: STORY-009 OQ1; start: OQ1); A taken off is E8; a checkout under way E10, a held seat E11, a hold still running at the naming E4; overlap edges are STORY-002's and STORY-010's.
```

Edit 63, STORY-013, Out of scope (`stories/STORY-013-close-a-leaving-guides-departures-until-another-is-named.md`):

Before:

```text
| Recording a leaving | Rule 11, fourth and fifth sentences | STORY-018; kept: the first three sentences (AC1 to AC3, AC5) |
```

After:

```text
| Recording a leaving | Rule 11, fourth and fifth sentences | STORY-018; kept: by id (AC1 to AC5) |
| The office's list, and telling travellers | Rule 11, third sentence, all but its reminder; Rule 17 | STORY-023; kept: by id (AC1 to AC5) |
| Who may be named | Rule 15; row 9, its refusals | STORY-022; kept: the naming, by id (AC5) |
```

Edit 64, STORY-013, Out of scope (`stories/STORY-013-close-a-leaving-guides-departures-until-another-is-named.md`):

Before:

```text
| The pilot counts | Rule 14, fourth sentence | STORY-019; kept: none |
```

After:

```text
| The pilot counts | Rule 14, fourth sentence | STORY-020; kept: none |
```

Edit 65, STORY-013, Constraints (`stories/STORY-013-close-a-leaving-guides-departures-until-another-is-named.md`):

Before:

```text
| Who may change it, row 9 | “Change the guide named on an outfitter departure / the outfitter account, by whoever holds its login (PRD-001 D15) / the guides named on the departure / A guide on the account who tries sees "..." and the departure stays as it was. An office that names a guide whose qualification does not cover the trip's activity sees "..." and the departure stays as it was (rule 15, PRD-001 D18; open: Q11). An office that names a guide with no qualification on record sees "..." and the departure stays as it was (rule 15, PRD-001 D39; open: Q11). If the sign-up records hold expiry, an office that names a guide whose award expires before the departure ends sees "..." and the departure stays as it was (rule 15, PRD-001 D40; open: Q11)” | Words: AC4 and AC6 |
```

After:

```text
| Who may change it, row 9 | “Change the guide named on an outfitter departure / the outfitter account, by whoever holds its login (PRD-001 D15) / the guides named on the departure / A guide on the account who tries sees "..." and the departure stays as it was. An office that names a guide whose qualification does not cover the trip's activity sees "..." and the departure stays as it was (rule 15, PRD-001 D18; open: Q11). An office that names a guide with no qualification on record sees "..." and the departure stays as it was (rule 15, PRD-001 D39; open: Q11). If the sign-up records hold expiry, an office that names a guide whose award expires before the departure ends sees "..." and the departure stays as it was (rule 15, PRD-001 D40; open: Q11)” | the office's naming (AC5); Home: STORY-022 |
```

Edit 66, STORY-013, Constraints (`stories/STORY-013-close-a-leaving-guides-departures-until-another-is-named.md`):

Before:

```text
| Who may change it, row 10 | “Close or reopen an outfitter departure by hand / close: a guide named on the departure, from their own login, or the outfitter account; reopen: the outfitter account only, by whoever holds its login (PRD-001 D16; open: Q10) / the guides named on the departure / A guide who tries to reopen it sees "..." and it stays closed. A guide not named on it who tries to close it sees "..." and it stays as it was” | "named" (E7, Terms); the office's reopen, not while the guide who left is named (AC2, E9; DEC-020 call 33); Home: STORY-014 |
| DEC-017, Check date | “2027-02-26: the two pilot outfitters' answers under PRD-001 Q10, whether their guides have logins, which decides who meets the refusal.” | the Q10 tag on AC4 and E4 |
```

After:

```text
| Who may change it, row 10 | “Close or reopen an outfitter departure by hand / close: a guide named on the departure, from their own login, or the outfitter account; reopen: the outfitter account only, by whoever holds its login (PRD-001 D16; open: Q10) / the guides named on the departure / A guide who tries to reopen it sees "..." and it stays closed. A guide not named on it who tries to close it sees "..." and it stays as it was” | "named" (E7, Terms); the office's reopen, not while the guide who left is named (AC2, E9; DEC-020 call 33); Home: STORY-014 |
```

Edit 67, STORY-013, Constraints (`stories/STORY-013-close-a-leaving-guides-departures-until-another-is-named.md`):

Before:

```text
| Ruling, Sam Rivera, 2026-12-20, on a reopen by hand while the guide who left is named | “No: the office cannot reopen by hand while the guide who left is still named.” | decisions/DEC-020-prd-001-story-rulings.md, call 33, answering whether row 10 lets the office reopen it (AC2, E9) |
| Rule 15 | “On an outfitter account, a guide can be named on a departure only if their qualification, as Waypoint checks it at sign-up and every year, covers the trip's activity; a guide with no qualification on record is refused as a mismatch is, with its own reason (PRD-001 D39), and, if the sign-up records hold when each award expires, so is a guide whose award expires before the departure ends (PRD-001 D40). On an outfitter account, a trip's activity cannot be edited while any of its departures that has not ended names a guide; the editor sees "A guide is named on a departure of this trip, so its activity cannot change." and the trip stays as it was (PRD-001 D41). A tester who names a guide whose qualification covers another activity finds the departure unchanged and the office told why (PRD-001 D18; open: Q11); a tester who names a guide with no qualification on record finds the same, with that reason (PRD-001 D39); a tester who edits the activity of a trip one of whose departures that has not ended names a guide finds the trip unchanged (PRD-001 D41); and a tester who edits the activity of a trip whose departures that name a guide have all ended finds the edit saved (PRD-001 D41).” | tested here (AC6, E12); the record: OQ2 |
```

After:

```text
| Ruling, Sam Rivera, 2026-12-20, on a reopen by hand while the guide who left is named | “No: the office cannot reopen by hand while the guide who left is still named.” | decisions/DEC-020-prd-001-story-rulings.md, call 33, answering whether row 10 lets the office reopen it (AC2, E9) |
```

Edit 68, STORY-013, Open questions (`stories/STORY-013-close-a-leaving-guides-departures-until-another-is-named.md`):

Before:

```text
| OQ2 | owner call by 2027-02-26 (date: Q11's) | PRD-001 Q11: "Does Waypoint's sign-up record hold, for each guide, which activities their qualification covers, at the level trips are sold (such as multi-pitch, glacier or winter), and when each award expires; does every guide on the two pilot outfitter accounts have a qualification on record; what does the yearly check do today when it finds a lapsed qualification or lapsed insurance; and which departures on the two pilot outfitter accounts already name a guide, and would rule 15 refuse any of those guides?" Its Blocks cell: "Rule 15 and row 9 of who may change it; Order 4, since no outfitter account joins the pilot until rule 15's check can run or Sam Rivera decides D18 again in writing (PRD-001 D36); if the records do not hold the activities, the check cannot run and D18 comes back to Sam Rivera; if they hold no expiry, D40's refusal cannot run; whether a lapse found at the yearly check closes that guide's outfitter departures, as rule 11 closes a leaver's, comes back to Sam Rivera with the answer (PRD-001 D39, D40); the office names another guide on any listed departure whose guide rule 15 would refuse, and an account with such a name left on it does not join the pilot (PRD-001 D36)". |
```

After:

```text
| held in STORY-022 OQ1 | none | PRD-001 Q11 |
| OQ3 | owner call by 2027-02-26 (date: Q13's) | PRD-001 Q13: "If a departure reopens while a hold refused at its close is still within its 48 hours, can the hold be paid?" D55 decides yes now, at low (0.4); Q13's answer is its check, and "a no reverses it". |
```

Edit 69, STORY-013, Links (`stories/STORY-013-close-a-leaving-guides-departures-until-another-is-named.md`):

Before:

```text
- Rules 3, 7, 10, 11, 12, 14 and 15
```

After:

```text
- Rules 3, 7, 10, 11, 12, 14, 15 and 17
```

Edit 70, STORY-013, Links (`stories/STORY-013-close-a-leaving-guides-departures-until-another-is-named.md`):

Before:

```text
- Decisions D3, D5, D9, D12, D15, D18, D21 and D22
- Open questions Q2, Q10 and Q11
```

After:

```text
- Decisions D3, D5, D9, D12, D15, D21, D22, D41, D52 and D55
- Open questions Q2, Q10 and Q13
```

Edit 71, STORY-013, Links (`stories/STORY-013-close-a-leaving-guides-departures-until-another-is-named.md`):

Before:

```text
- blocked by STORY-009, STORY-011, STORY-012 and STORY-018
- Decision record: `decisions/DEC-017-office-names-the-guide.md`, Check date
```

After:

```text
- blocked by STORY-009, STORY-011, STORY-012 and STORY-018
```

Edit 72, STORY-013, Build brief, Must hold (`stories/STORY-013-close-a-leaving-guides-departures-until-another-is-named.md`):

Before:

```text
- AC4, E4: row 9; D15; DEC-017, Check date; open: Q10
- AC5, E5, E6, E8, E13: Rule 11; Rule 3; D15; D41; D52; open: Q10
- AC6, E12: Rule 15; row 9; D18; open: Q10, OQ2
```

After:

```text
- AC4, E4: Rule 11; D55; open: OQ3, Q10
- AC5, E5, E6, E8, E12: Rule 11; Rule 3; row 9; D15; D41; D52; open: Q10
```

Edit 73, STORY-013, Build brief, First tests (`stories/STORY-013-close-a-leaving-guides-departures-until-another-is-named.md`):

Before:

```text
| Unit | STORY-013 AC4: a guide cannot change the guide named | AC4, E4 | The departure changed, or other words | Q10: whether guides have a login of their own |
| Unit | STORY-013 AC5: only naming a guide in guide A's place lifts the closure, and Rule 3 applies the named guides' busy times | AC5, E5, E6, E8, E13 | E5 closed, or E6, E8 or E13 open | Q10 |
```

After:

```text
| Unit | STORY-013 AC4: a hold still running when another guide is named can be paid | AC4, E4 | No checkout for E4's held seat, or one started before guide B is named | Q13 (OQ3): a no drops AC4 |
| Unit | STORY-013 AC5: only naming a guide in guide A's place lifts the closure, and Rule 3 applies the named guides' busy times | AC5, E5, E6, E8, E12 | E5 closed, or E6, E8 or E12 open | Q10 |
```

Edit 74, STORY-013, Build brief, First tests (`stories/STORY-013-close-a-leaving-guides-departures-until-another-is-named.md`):

Before:

```text
| Unit | STORY-013 AC2: a leaving lets a checkout under way complete and refuses payment for a held seat | AC2, E10, E11 | E10's checkout refused or its booking cancelled, a new notice to the office for E10, a checkout started for E11's held seat, E11's held seat missing from the office's list as a clash, or any message to E11's traveller | Q10 |
| Unit | STORY-013 AC6: a guide whose qualification does not cover the trip's activity cannot be named | AC6, E12 | Guide C named, the closure lifted, or other words | Q10; whether the sign-up record holds the activities (OQ2) |
```

After:

```text
| Unit | STORY-013 AC2: a leaving lets a checkout under way complete and refuses payment for a held seat | AC2, E10, E11 | E10's checkout refused or its booking cancelled, a new notice to the office for E10, a checkout started for E11's held seat, E11's held seat missing from the office's list as a clash, or any message to E11's traveller | Q10 |
```

Edit 75, STORY-013, Build brief, Done (`stories/STORY-013-close-a-leaving-guides-departures-until-another-is-named.md`):

Before:

```text
Every test named above passes in the build checks, the owner signs off, both builder rules in the build brief standard hold, and OQ1's answer is in AC3 and OQ2's in AC6; DEC-020 calls 8 and 33 hold in AC2, and PRD-001 D41 in AC5; Q2's answer is in AC1's tags. Then the hand-off note.
```

After:

```text
Every test named above passes in the build checks, the owner signs off, both builder rules in the build brief standard hold, and OQ1's answer is in AC3 and OQ3's in AC4, a no dropping it; DEC-020 calls 8 and 33 hold in AC2, and PRD-001 D41 in AC5; Q2's answer is in AC1's tags. Then the hand-off note.
```

Edit 76, STORY-013, Build brief, Hands off (`stories/STORY-013-close-a-leaving-guides-departures-until-another-is-named.md`):

Before:

```text
- STORY-019: Rule 14, fourth sentence
```

After:

```text
- STORY-020: Rule 14, fourth sentence
- STORY-022: Rule 15; row 9, its refusals
- STORY-023: Rule 11, third sentence, all but its reminder; Rule 17
```


## STORY-014

Edit 77, STORY-014, Out of scope (`stories/STORY-014-let-a-named-guide-close-an-outfitter-departure-by-hand.md`):

Before:

```text
| The guide's busy words | Rule 5, the guide's words | STORY-003 (kept: the guide's words, AC7, AC8, E8, E11) |
| The office's busy words | Rule 5, the office's words | STORY-010 (kept: the office's words, AC7, E8, E10) |
```

After:

```text
| The guide's busy words | Rule 5, the guide's words | STORY-003 (kept: the guide's words, AC7, AC8, E8, E11, and the rule's hold, AC2, AC5) |
| The office's busy words | Rule 5, the office's words | STORY-010 (kept: the office's words, AC7, E8, E10, and the rule's hold, AC2, AC5) |
```

Edit 78, STORY-014, Out of scope (`stories/STORY-014-let-a-named-guide-close-an-outfitter-departure-by-hand.md`):

Before:

```text
| Changing the guide named | Who may change it, row 9 | STORY-013; kept: none |
```

After:

```text
| Changing the guide named | Who may change it, row 9 | STORY-022; kept: none |
```

Edit 79, STORY-014, Open questions (`stories/STORY-014-let-a-named-guide-close-an-outfitter-departure-by-hand.md`):

Before:

```text
| held in STORY-013 OQ2 | none | PRD-001 Q11 |
```

After:

```text
| held in STORY-022 OQ1 | none | PRD-001 Q11 |
```

Edit 80, STORY-014, Build brief, Hands off (`stories/STORY-014-let-a-named-guide-close-an-outfitter-departure-by-hand.md`):

Before:

```text
- STORY-013: Rule 11; row 9
```

After:

```text
- STORY-013: Rule 11
- STORY-022: row 9
```


## STORY-015

Edit 81, STORY-015, Story (`stories/STORY-015-show-travellers-a-closed-seat-with-no-sync-claim.md`):

Before:

```text
Size: S. Watch: yes, a traveller sees a busy-closed seat on the trip page. Stop: yes, travellers are told nothing new. Five days: yes, about one, on STORY-001's read. One session: yes, it loads what Links lists.
```

After:

```text
Size: S. Watch: yes, a traveller sees a busy-closed seat on the trip page. Stop: yes, travellers are told nothing new. Five days: yes, about two, on STORY-001's read. One session: yes, it loads what Links lists.
```

Edit 82, STORY-015, Acceptance criteria (`stories/STORY-015-show-travellers-a-closed-seat-with-no-sync-claim.md`):

Before:

```text
- [ ] @STORY-015 @AC3 Given a departure a busy time closed, When a traveller tries to start a checkout on it, a checkout to pay for a held seat included, Then no new checkout starts. (PRD-001: D6; Rule 4; D21)
```

After:

```text
- [ ] @STORY-015 @AC3 Given a departure a busy time closed, When a traveller tries to start a checkout on it, a checkout to pay for a held seat included, Then no new checkout starts. (PRD-001: D6; Rule 4; D21)
- [ ] @STORY-015 @AC4 Given "a seat held before the close whose 48 hours have not run out when the departure opens again", When that traveller pays for it, Then it "can be paid for, as a new booking on an open departure". (PRD-001: Rule 4; D55) open: STORY-013 OQ3
```

Edit 83, STORY-015, Examples (`stories/STORY-015-show-travellers-a-closed-seat-with-no-sync-claim.md`):

Before:

```text
| E5 | AC3 | E1's departure, with one seat the guide held for a named traveller before the close | That traveller tries to start a checkout to pay for the held seat | No checkout starts | PRD-001: Rule 4, D21; illustrative: the held seat |
```

After:

```text
| E5 | AC3 | E1's departure, with one seat the guide held for a named traveller before the close | That traveller tries to start a checkout to pay for the held seat | No checkout starts | PRD-001: Rule 4, D21; illustrative: the held seat |
| E6 | AC4 | E5's held seat, held at 11:00 on Friday 12 March 2027 | The busy time goes and the next read, at 08:00 on Saturday 13 March, reopens the departure; the traveller pays at 08:15 | The checkout starts, and the booking stands. open: STORY-013 OQ3 | PRD-001: Rule 4, D55; copied: the held seat, from E5; illustrative: the times; calculated: the hold runs to 11:00 on Sunday 14 March, 48 hours on |
```

Edit 84, STORY-015, Examples (`stories/STORY-015-show-travellers-a-closed-seat-with-no-sync-claim.md`):

Before:

```text
Edges: no time is judged here; closed by a busy time is E1, by hand E2, and the two must look the same.
```

After:

```text
Edges: closed by a busy time is E1, by hand E2, and the two must look the same; a hold still running at the reopen is E6.
```

Edit 85, STORY-015, Constraints (`stories/STORY-015-show-travellers-a-closed-seat-with-no-sync-claim.md`):

Before:

```text
| Rule 4 | “A read never cancels, moves or refunds a booking. When a busy time overlaps a departure with bookings or held seats, the departure closes to new bookings where rules 2 and 3 close it, and the clash is shown to the guide and, on an outfitter account, the office; paying for a seat held before the close is a new booking, which the closed departure refuses, and Waypoint does not tell the traveller the seat was held for: the guide does (PRD-001 D21); a seat held before the close whose 48 hours have not run out when the departure opens again can be paid for, as a new booking on an open departure (PRD-001 D55). A checkout already started when a read, an edit to the departure (rule 2) or the office's switch to close (rule 3) closes the departure completes, and its booking is a clash like any other (PRD-001 D6, D34, D54).” | its second sentence's clause on paying for a seat held before the close (AC3, E5); the rest: Home: STORY-004 and STORY-016 |
```

After:

```text
| Rule 4 | “A read never cancels, moves or refunds a booking. When a busy time overlaps a departure with bookings or held seats, the departure closes to new bookings where rules 2 and 3 close it, and the clash is shown to the guide and, on an outfitter account, the office; paying for a seat held before the close is a new booking, which the closed departure refuses, and Waypoint does not tell the traveller the seat was held for: the guide does (PRD-001 D21); a seat held before the close whose 48 hours have not run out when the departure opens again can be paid for, as a new booking on an open departure (PRD-001 D55). A checkout already started when a read, an edit to the departure (rule 2) or the office's switch to close (rule 3) closes the departure completes, and its booking is a clash like any other (PRD-001 D6, D34, D54).” | its second sentence's clauses on paying for a seat held before the close (AC3, E5) and on a hold still running at the reopen (AC4, E6); the rest: Home: STORY-004 and STORY-016 |
```

Edit 86, STORY-015, Open questions (`stories/STORY-015-show-travellers-a-closed-seat-with-no-sync-claim.md`):

Before:

```text
None.
```

After:

```text
| OQ | Label | Question |
|---|---|---|
| held in STORY-013 OQ3 | none | PRD-001 Q13 |
```

Edit 87, STORY-015, Links (`stories/STORY-015-show-travellers-a-closed-seat-with-no-sync-claim.md`):

Before:

```text
- Decisions D6 and D21
```

After:

```text
- Decisions D6, D21 and D55
- Open question Q13
```

Edit 88, STORY-015, Build brief, Must hold (`stories/STORY-015-show-travellers-a-closed-seat-with-no-sync-claim.md`):

Before:

```text
- AC3, E4, E5: D6; Rule 4; D21
```

After:

```text
- AC3, E4, E5: D6; Rule 4; D21
- AC4, E6: Rule 4; D55; open: STORY-013 OQ3
```

Edit 89, STORY-015, Build brief, First tests (`stories/STORY-015-show-travellers-a-closed-seat-with-no-sync-claim.md`):

Before:

```text
| Unit | STORY-015 AC3: a held seat cannot be paid for once a busy time closes its departure | AC3, E5 | A checkout started for E5's held seat | The clash the held seat shows (STORY-004 AC1); a leaving's close (STORY-013 AC2) |
```

After:

```text
| Unit | STORY-015 AC3: a held seat cannot be paid for once a busy time closes its departure | AC3, E5 | A checkout started for E5's held seat | The clash the held seat shows (STORY-004 AC1); a leaving's close (STORY-013 AC2) |
| Unit | STORY-015 AC4: a hold still running when the departure reopens can be paid | AC4, E6 | No checkout for E6's held seat | Q13 (STORY-013 OQ3): a no drops AC4 |
```


## STORY-018

Edit 90, STORY-018, Acceptance criteria (`stories/STORY-018-record-that-a-guide-has-left.md`):

Before:

```text
- [ ] @STORY-018 @AC3 Given another guide on the account, When they try to record it, Then they see "Only the guide or your office can record this." and nothing changes; with no guide logins (Q10), this criterion drops, the story's own reading. (PRD-001: Who may change it, row 8) open: Q10
```

After:

```text
- [ ] @STORY-018 @AC3 Given another guide on the account, When they try to record it, Then they see "Only the guide or your office can record this." and nothing changes; with no guide logins (Q10), this criterion drops, the story's own reading. (PRD-001: Who may change it, row 8) open: Q10
- [ ] @STORY-018 @AC4 Given a guide on the account, When they record their own leaving, Then the office is sent a message at once, "with the departures it closed and the bookings on them"; with no guide logins (Q10), this criterion drops with AC1. (PRD-001: Rule 11; row 8; D48) open: OQ2, Q10
```

Edit 91, STORY-018, Examples (`stories/STORY-018-record-that-a-guide-has-left.md`):

Before:

```text
| E3 | AC3 | Guide A still on the account | Guide B tries to record guide A's leaving | AC3's words; nothing changes. open: Q10 | PRD-001: row 8; illustrative: guides A and B |
```

After:

```text
| E3 | AC3 | Guide A still on the account | Guide B tries to record guide A's leaving | AC3's words; nothing changes. open: Q10 | PRD-001: row 8; illustrative: guides A and B |
| E4 | AC4 | Guide A on the account, named on two departures with three bookings between them | Guide A records their own leaving from their own login | The office gets AC4's message at once, naming the two departures and the three bookings. open: OQ2, Q10 | PRD-001: Rule 11, row 8, D48; illustrative: the departures and bookings |
```

Edit 92, STORY-018, Examples (`stories/STORY-018-record-that-a-guide-has-left.md`):

Before:

```text
Edges: no time is judged here; the guide records at E1, the office at E2, another guide is refused at E3.
```

After:

```text
Edges: no time is judged here; the guide records at E1, the office at E2, another guide is refused at E3; the office is told at E4.
```

Edit 93, STORY-018, Out of scope (`stories/STORY-018-record-that-a-guide-has-left.md`):

Before:

```text
| What a leaving does | Rule 11, first three sentences | STORY-013; kept: its fourth and fifth sentences (AC1 to AC3) |
```

After:

```text
| What a leaving does | Rule 11, first two sentences and the third sentence's reminder | STORY-013; kept: its fourth and fifth sentences (AC1 to AC4) |
| The office's list | Rule 11, third sentence, all but its reminder | STORY-023; kept: its fourth and fifth sentences (AC1 to AC4) |
```

Edit 94, STORY-018, Open questions (`stories/STORY-018-record-that-a-guide-has-left.md`):

Before:

```text
| OQ1 | owner call by 2027-02-26 (date: the story's own, before any build) | No words are given, only "a message saying so and who recorded it"; "who" names the account (Constraints). Sam Rivera to supply the words. |
```

After:

```text
| OQ1 | owner call by 2027-02-26 (date: the story's own, before any build) | No words are given, only "a message saying so and who recorded it"; "who" names the account (Constraints). Sam Rivera to supply the words. |
| OQ2 | owner call by 2027-02-26 (date: the story's own, before any build) | No words are given for the office's message, only "a message at once with the departures it closed and the bookings on them". Sam Rivera to supply the words. |
```

Edit 95, STORY-018, Links (`stories/STORY-018-record-that-a-guide-has-left.md`):

Before:

```text
- Decision D13
```

After:

```text
- Decisions D13 and D48
```

Edit 96, STORY-018, Build brief, Must hold (`stories/STORY-018-record-that-a-guide-has-left.md`):

Before:

```text
- AC3, E3: row 8; open: Q10
```

After:

```text
- AC3, E3: row 8; open: Q10
- AC4, E4: Rule 11; row 8; D48; open: OQ2, Q10
```

Edit 97, STORY-018, Build brief, First tests (`stories/STORY-018-record-that-a-guide-has-left.md`):

Before:

```text
| Integration | STORY-018 AC1: a guide records their own leaving from their own login | AC1, E1 | Not recorded | Everything until Q10 is answered: pending if guides have no login |
```

After:

```text
| Integration | STORY-018 AC1: a guide records their own leaving from their own login | AC1, E1 | Not recorded | Everything until Q10 is answered: pending if guides have no login |
| Integration | STORY-018 AC4: a guide's own record sends the office its message at once | AC4, E4 | No message, a late one, or one missing a departure or booking | The words (OQ2); Q10: pending if guides have no login |
```

Edit 98, STORY-018, Build brief, Done (`stories/STORY-018-record-that-a-guide-has-left.md`):

Before:

```text
Every test named above passes in the build checks, the owner signs off, both builder rules in the build brief standard hold, and Q10 is answered, and if guides have no login of their own, AC1 is dropped as D13's Why says, and AC3 by the story's own reading; OQ1's words are in AC2 and its test; Q2's answer is in AC2's tags. Then the hand-off note.
```

After:

```text
Every test named above passes in the build checks, the owner signs off, both builder rules in the build brief standard hold, and Q10 is answered, and if guides have no login of their own, AC1 is dropped as D13's Why says, and AC3 by the story's own reading; OQ1's words are in AC2 and OQ2's in AC4, with their tests; Q2's answer is in AC2's tags. Then the hand-off note.
```

Edit 99, STORY-018, Build brief, Hands off (`stories/STORY-018-record-that-a-guide-has-left.md`):

Before:

```text
- STORY-013: Rule 11, first three sentences; row 2, its exception's removal
```

After:

```text
- STORY-013: Rule 11, first two sentences and the third sentence's reminder; row 2, its exception's removal
- STORY-023: Rule 11, third sentence, all but its reminder
```


## STORY-019

Edit 100, STORY-019, Acceptance criteria (`stories/STORY-019-keep-the-pilot-counts-for-each-guide.md`):

Before:

```text
- [ ] @STORY-019 @AC4 Given a tentative time that closed departures, When its feed is removed, its guide leaves an outfitter account, or its company feed is untied, Then those "delete the busy times but not these counts", and it "is not counted as never firmed up"; nor is a closure counted "that ends when an edit to its departure lifts its close"; and when "an edit moves a departure clear of a busy time held from a feed that cannot be read", and the first read that works finds that time still in the feed, gone from it or shown free, "the closure ends at that read as an edit's lift, uncounted, and its mark goes". (PRD-001: Rule 14, fourth sentence; Rules 7, 11 and 12; Rule 2, third sentence; Rule 6, first sentence; D20; D33; D50; D57) open: Q2, STORY-006 OQ1, Q10
- [ ] @STORY-019 @AC5 Given the counts and the closure marks, When anyone uses Waypoint, Then "Nothing in Waypoint shows the counts or the marks"; the counts reach Sam Rivera once, as a week-six export outside any screen. (PRD-001: Rule 14, fifth sentence; Rule 1, third sentence; D31; DEC-020 call 25) open: Q2
- [ ] @STORY-019 @AC6 Given the counts and marks, When Sam Rivera has read the week-six export, or on 30 June 2027 if that comes first, Then they are deleted. (PRD-001: Rule 14, fifth sentence; Rule 1, third sentence; D8; D31; DEC-020 call 25) open: Q2
- [ ] @STORY-019 @AC7 Given a guide not in the pilot, When a busy time closes their departure, Then no count is kept. (PRD-001: Rule 14, first sentence; Scope, Read busy and free times only, third sentence) open: Q2
- [ ] @STORY-019 @AC8 Given a time still marked tentative when the week-six export is taken, When the export is made, Then the second count leaves out its closures, which "count only in the whole". (PRD-001: Goals and success metrics, the note on the tentative row; Rule 14, third sentence) open: Q2, STORY-006 OQ1
- [ ] @STORY-019 @AC9 Given a departure that names two pilot guides, When a read closes it on busy times of both, Then the one closure joins the first count of each guide whose time closed it, and carries one mark, so either guide's firm time marks it for both. (PRD-001: Rule 14; D26; D31; D51) open: Q2, STORY-006 OQ1
```

After:

```text
- [ ] @STORY-019 @AC4 Given the counts and the closure marks, When anyone uses Waypoint, Then "Nothing in Waypoint shows the counts or the marks"; the counts reach Sam Rivera once, as a week-six export outside any screen. (PRD-001: Rule 14, fifth sentence; Rule 1, third sentence; D31; DEC-020 call 25) open: Q2
- [ ] @STORY-019 @AC5 Given the counts and marks, When Sam Rivera has read the week-six export, or on 30 June 2027 if that comes first, Then they are deleted. (PRD-001: Rule 14, fifth sentence; Rule 1, third sentence; D8; D31; DEC-020 call 25) open: Q2
- [ ] @STORY-019 @AC6 Given a guide not in the pilot, When a busy time closes their departure, Then no count is kept. (PRD-001: Rule 14, first sentence; Scope, Read busy and free times only, third sentence) open: Q2
- [ ] @STORY-019 @AC7 Given a departure that names two pilot guides, When a read closes it on busy times of both, Then the closure "joins the first count of each guide whose time closed it, and carries one mark, so one guide's firm time marks it for both". (PRD-001: Rule 14; D26; D31; D51) open: Q2, STORY-006 OQ1
```

Edit 101, STORY-019, Examples (`stories/STORY-019-keep-the-pilot-counts-for-each-guide.md`):

Before:

```text
| E6 | AC4 | E3's two departures and tentative time | Guide A removes the feed | Both counts unchanged; the time deleted. open: Q2, STORY-006 OQ1 | PRD-001: Rule 14, its test; Rule 7 |
| E7 | AC1, AC3 | E1's departure, closed by a time marked tentative 10:00 to 11:00, not yet firmed up | The time moves to 10:30 to 11:30; the next read works | Both counts unchanged: the departure stays closed, held by the moved time, so no closure ends and none begins. open: Q2, STORY-006 OQ1 | PRD-001: Rule 14; D30; D31; copied: E2's Given; illustrative: the new times |
| E8 | AC6 | The pilot started on 12 May 2027 | Sam Rivera reads the week-six export on 23 June 2027 | Both counts deleted, and every closure mark still kept. open: Q2 | PRD-001: Rule 14, D8; DEC-020 call 25; copied: D8's latest start; calculated: 12 May 2027 + 42 days = 23 June 2027; illustrative: the read on the last day |
| E9 | AC7 | E1's departure, its guide not in the pilot | The read closes it | No count. open: Q2 | PRD-001: Rule 14; illustrative: the guide |
| E10 | AC4 | E3's departures, guide A on an outfitter account, the tentative time in guide A's own feed | The office records that guide A has left | Both counts unchanged; the time deleted. open: Q2, STORY-006 OQ1, Q10 | PRD-001: Rule 14, Rule 11; illustrative: the account |
| E11 | AC4 | E3's departures, the tentative time in the company feed tied to guide A | Guide A leaves the account, which unties the feed | Both counts unchanged; the time deleted. open: Q2, STORY-006 OQ1, Q10 | PRD-001: Rule 14, Rules 11 and 12; illustrative: the feed |
| E12 | AC8 | E3's two departures; the time still marked tentative on 23 June 2027 | The week-six export is taken | Both closures in the first count only; second count unchanged. open: Q2, STORY-006 OQ1 | PRD-001: Goals and success metrics, the note on the tentative row; copied: 23 June 2027, from E8 |
| E13 | AC1, AC3 | E3's two departures, open; one read brings a time marked tentative 10:00 to 11:00 and a busy time 10:15 to 11:00 | The read closes them; later guide A deletes the tentative time and the next read works; later still the busy time goes and the next read works | First count up by two, one per departure; second count unchanged when the tentative time goes, as the busy time still holds both, and unchanged when the busy time goes, as a busy time not marked tentative held them (PRD-001 D26, D31). open: Q2 | PRD-001: Rule 14, first and third sentences; Rule 2; D26; D31; illustrative: the times |
| E14 | AC2, AC3 | E2's departure, the time firmed up and stored as busy, so its closure is marked | Guide A marks it tentative again, then deletes it; the next read works | Second count unchanged: a time that firmed up held the closure (PRD-001 D31, D32). open: Q2, STORY-006 OQ1 | PRD-001: Rule 14, second and third sentences; D31; D32; illustrative: the steps |
| E15 | AC1, AC3 | E1's departure, closed by a time marked tentative 10:00 to 11:00, not yet firmed up; guide A's departure that day from 14:00, a 2-hour trip, so to 16:00, open | The time moves to 14:30 to 15:30; the next read works | First count up by one: the second departure goes from open to closed. Second count up by one: E1's closure ends, held only by a tentative time (PRD-001 D30, D31). open: Q2, STORY-006 OQ1 | PRD-001: Rule 14, first and third sentences; D30; D31; DEC-020 call 28; copied: E1's departure; illustrative: the second departure, its start and length, and the new times; calculated: 14:00 + 2 hours = 16:00 |
| E16 | AC4 | E1's departure, closed by a time marked tentative 10:00 to 11:00, not yet firmed up | Guide A moves its start to 14:00, so it runs to 18:00; later guide A deletes the tentative time and the next read works | Both counts unchanged: the edit lifts the close, so the closure ends uncounted and its mark goes; the time going later holds no closure (PRD-001 D20, D33). open: Q2, STORY-006 OQ1 | PRD-001: Rule 14, fourth sentence and its test; Rule 2, third sentence; D20; D33; copied: E1's departure; illustrative: the new start; calculated: 14:00 + 4 hours = 18:00 |
| E17 | AC9 | E1's departure, naming pilot guides A and B; one read brings guide A's time marked tentative 10:00 to 11:00 and guide B's busy time 10:15 to 11:00 | The read closes it; later both times go and the next read works | First count up by one for guide A and one for guide B; the closure's one mark is set by guide B's busy time, so neither second count goes up. open: Q2, STORY-006 OQ1 | PRD-001: Rule 14, D26, D31, D51; copied: the departure, from E1; illustrative: guide B and the times |
| E18 | AC1, AC3 | Guide A's outfitter departure, Saturday 15 May 2027, 09:00 start, 4-hour trip, so to 13:00, set by the office to keep open; a time marked tentative 10:00 to 11:00 is read and overlaps it, so it stays open | The office switches it to close, and it closes at once; later guide A deletes the time and the next read works | First count up by one at the switch; second count up by one when the time goes, as no busy time not marked tentative held the closure (PRD-001 D53, D58). open: Q2, STORY-006 OQ1 | PRD-001: Rule 14, first and third sentences; Rule 3, fourth sentence; D53; D58; copied: E1's departure; calculated: 09:00 + 4 hours = 13:00; illustrative: the office's choice and the times |
| E19 | AC4 | E1's departure, closed by a time marked tentative 10:00 to 11:00, not yet firmed up; guide A's feed cannot be read | Guide A moves its start to 14:00, so it runs to 18:00, and it stays closed; the next read works and finds the time still in the feed, tentative | The departure opens at that read; both counts unchanged: the closure ends as an edit's lift, uncounted, and its mark goes (PRD-001 D50, D57). open: Q2, STORY-006 OQ1 | PRD-001: Rule 14, fourth sentence; Rule 2, third sentence; Rule 6, first sentence; D50; D57; copied: E16's departure and new start; calculated: 14:00 + 4 hours = 18:00 |
| E20 | AC4 | E19's departure, edit and broken feed | Guide A deletes the tentative time before the feed can be read; the next read works and finds it gone | The departure opens at that read; both counts unchanged: the closure ends as an edit's lift, as in E19, not as a read's end (PRD-001 D57). open: Q2, STORY-006 OQ1 | PRD-001: Rule 14, fourth sentence; D57; copied: E19's departure, edit and feed |
```

After:

```text
| E6 | AC1, AC3 | E1's departure, closed by a time marked tentative 10:00 to 11:00, not yet firmed up | The time moves to 10:30 to 11:30; the next read works | Both counts unchanged: the departure stays closed, held by the moved time, so no closure ends and none begins. open: Q2, STORY-006 OQ1 | PRD-001: Rule 14; D30; D31; copied: E2's Given; illustrative: the new times |
| E7 | AC5 | The pilot started on 12 May 2027 | Sam Rivera reads the week-six export on 23 June 2027 | Both counts deleted, and every closure mark still kept. open: Q2 | PRD-001: Rule 14, D8; DEC-020 call 25; copied: D8's latest start; calculated: 12 May 2027 + 42 days = 23 June 2027; illustrative: the read on the last day |
| E8 | AC6 | E1's departure, its guide not in the pilot | The read closes it | No count. open: Q2 | PRD-001: Rule 14; illustrative: the guide |
| E9 | AC1, AC3 | E3's two departures, open; one read brings a time marked tentative 10:00 to 11:00 and a busy time 10:15 to 11:00 | The read closes them; later guide A deletes the tentative time and the next read works; later still the busy time goes and the next read works | First count up by two, one per departure; second count unchanged when the tentative time goes, as the busy time still holds both, and unchanged when the busy time goes, as a busy time not marked tentative held them (PRD-001 D26, D31). open: Q2 | PRD-001: Rule 14, first and third sentences; Rule 2; D26; D31; illustrative: the times |
| E10 | AC2, AC3 | E2's departure, the time firmed up and stored as busy, so its closure is marked | Guide A marks it tentative again, then deletes it; the next read works | Second count unchanged: a time that firmed up held the closure (PRD-001 D31, D32). open: Q2, STORY-006 OQ1 | PRD-001: Rule 14, second and third sentences; D31; D32; illustrative: the steps |
| E11 | AC1, AC3 | E1's departure, closed by a time marked tentative 10:00 to 11:00, not yet firmed up; guide A's departure that day from 14:00, a 2-hour trip, so to 16:00, open | The time moves to 14:30 to 15:30; the next read works | First count up by one: the second departure goes from open to closed. Second count up by one: E1's closure ends, held only by a tentative time (PRD-001 D30, D31). open: Q2, STORY-006 OQ1 | PRD-001: Rule 14, first and third sentences; D30; D31; DEC-020 call 28; copied: E1's departure; illustrative: the second departure, its start and length, and the new times; calculated: 14:00 + 2 hours = 16:00 |
| E12 | AC7 | E1's departure, naming pilot guides A and B; one read brings guide A's time marked tentative 10:00 to 11:00 and guide B's busy time 10:15 to 11:00 | The read closes it; later both times go and the next read works | First count up by one for guide A and one for guide B; the closure's one mark is set by guide B's busy time, so neither second count goes up. open: Q2, STORY-006 OQ1 | PRD-001: Rule 14, D26, D31, D51; copied: the departure, from E1; illustrative: guide B and the times |
| E13 | AC1, AC3 | Guide A's outfitter departure, Saturday 15 May 2027, 09:00 start, 4-hour trip, so to 13:00, set by the office to keep open; a time marked tentative 10:00 to 11:00 is read and overlaps it, so it stays open | The office switches it to close, and it closes at once; later guide A deletes the time and the next read works | First count up by one at the switch; second count up by one when the time goes, as no busy time not marked tentative held the closure (PRD-001 D53, D58). open: Q2, STORY-006 OQ1 | PRD-001: Rule 14, first and third sentences; Rule 3, fourth sentence; D53; D58; copied: E1's departure; calculated: 09:00 + 4 hours = 13:00; illustrative: the office's choice and the times |
```

Edit 102, STORY-019, Examples (`stories/STORY-019-keep-the-pilot-counts-for-each-guide.md`):

Before:

```text
Edges: firmed up E2; gone or shown free E3, E4; a failed read E5; a moved time E7, moved onto an open departure E15; removal E6, leaving E10, untying E11, an edit that lifts the close E16, at the first read that works after a broken feed E19, E20; the office's switch to close E18; last day E8; still tentative E12; two times E13; tentative again E14.
```

After:

```text
Edges: firmed up E2; gone or shown free E3, E4; a failed read E5; a moved time E6, moved onto an open departure E11; the office's switch to close E13; last day E7; two times E9; tentative again E10; two pilot guides E12.
```

Edit 103, STORY-019, Examples (`stories/STORY-019-keep-the-pilot-counts-for-each-guide.md`):

Before:

```text
Guide A deletes a tentative hold that closed two departures: the second count goes up by two (E3); removing the feed instead moves nothing (E6).
```

After:

```text
Guide A deletes a tentative hold that closed two departures: the second count goes up by two (E3); removing the feed instead is STORY-020's.
```

Edit 104, STORY-019, Out of scope (`stories/STORY-019-keep-the-pilot-counts-for-each-guide.md`):

Before:

```text
| What a busy time closes | Rule 2 | STORY-002; kept: by id (AC4) |
| An outfitter's choice | Rule 3, first, second and fourth sentences | STORY-010; kept: the fourth sentence's switch to close (AC1, E18) |
```

After:

```text
| What a busy time closes | Rule 2 | STORY-002; kept: none |
| Deletions and edits in the counts | Rule 14, fourth sentence | STORY-020; kept: none |
| An outfitter's choice | Rule 3, first, second and fourth sentences | STORY-010; kept: the fourth sentence's switch to close (AC1, E13) |
```

Edit 105, STORY-019, Out of scope (`stories/STORY-019-keep-the-pilot-counts-for-each-guide.md`):

Before:

```text
| What else is stored | Rule 1, all but its opening clause and third sentence | STORY-001; kept: the opening clause and third sentence (AC1, AC3, AC5, AC6) |
| What the read keeps | Scope, Read busy and free times only, first and second sentences | STORY-001 (kept: the third sentence, AC1, AC7) |
```

After:

```text
| What else is stored | Rule 1, all but its opening clause and third sentence | STORY-001; kept: the opening clause and third sentence (AC1, AC3, AC4, AC5) |
| What the read keeps | Scope, Read busy and free times only, first and second sentences | STORY-001 (kept: the third sentence, AC1, AC6) |
```

Edit 106, STORY-019, Out of scope (`stories/STORY-019-keep-the-pilot-counts-for-each-guide.md`):

Before:

```text
| Removing a feed | Rule 7 | STORY-007 (kept: by id, AC4, E6) |
| A guide leaving | Rule 11 | STORY-013 (kept: by id, AC4, E10, E11) |
| Untying a company feed | Rule 12 | STORY-017 (kept: by id, AC4, E11) |
| A feed that cannot be read | Rule 6, all but its first sentence | STORY-006; kept: the first sentence (AC4, E5, E19) |
| Reading the share at week six | Goals and success metrics, the tentative row, its read | not planned: read outside the build by "Sam Rivera, at week six of the pilot"; kept: the counts and their one-off export (AC5, AC6, E8) |
```

After:

```text
| A feed that cannot be read | Rule 6, all but its first sentence | STORY-006; kept: the first sentence (E5) |
| Reading the share at week six | Goals and success metrics, the tentative row, its read | not planned: read outside the build by "Sam Rivera, at week six of the pilot"; kept: the counts and their one-off export (AC4, AC5, E7) |
```

Edit 107, STORY-019, Constraints (`stories/STORY-019-keep-the-pilot-counts-for-each-guide.md`):

Before:

```text
| Rule 14 | “During the pilot, Waypoint keeps two counts for each pilot guide, and no times: the closures their busy times make, one each time a departure open to new bookings closes because a busy time now overlaps it, the office's switch from keep open to close over a held busy time included (rule 3, PRD-001 D58), however many busy times close it at once, so a busy time that moves but still overlaps a departure it closed starts no new closure (PRD-001 D26, D30); and the closures from tentative times that never firmed up. A tentative time firms up when a later read shows it busy at the same start and end, and is then stored as busy. When a read that works finds the last busy time holding a closure gone from the feed or shown free, whichever comes first, the closure ends, and the second count goes up by one unless a busy time not marked tentative, or one that firmed up, held that closure at any point, which Waypoint knows from one mark it keeps on each closure while the closure lasts, with no time (PRD-001 D31); that is the read at which rule 5 stops holding the departure. Removing a feed (rule 7), a guide leaving (rule 11) and untying a company feed (rule 12) delete the busy times but not these counts, and a tentative time deleted that way is not counted as never firmed up, nor is a closure that ends that way, nor one that ends when an edit to its departure lifts its close (rule 2), whose mark goes with it at the edit (PRD-001 D20, D33); when an edit moves a departure clear of a busy time held from a feed that cannot be read, and the first read that works finds that time still in the feed and clear of the departure, or gone from the feed or shown free, the closure ends at that read as an edit's lift, uncounted, and its mark goes (PRD-001 D50, D57). Nothing in Waypoint shows the counts or the marks, and they are deleted once the week-six read is done, by 30 June 2027 at the latest (PRD-001 D8). A tester whose tentative time closes two departures and who then deletes it from their calendar finds the second count up by two, and so does a tester who marks that time free in their calendar; a tester who removes the feed instead finds it unchanged. A tester whose busy time and tentative time close one departure in the same read finds the first count up by one, and the second count unchanged when the tentative time goes and still unchanged when the busy time goes after it; a tester whose tentative time moves but still overlaps the departure it closed finds both counts unchanged; a tester whose tentative time firms up, is marked tentative again and then goes finds the second count unchanged; a tester who moves a departure's start so that the tentative time that closed it no longer overlaps it finds both counts unchanged, and the second count still unchanged when that time later goes; a tester whose office switches a departure kept open over their tentative time to close finds the first count up by one, and the second count up by one when that time then goes; and a tester who moves a departure's start clear of the tentative time that closed it while their feed cannot be read finds the departure closed until a read works, and both counts unchanged when that read opens it, whether the time is then still in the feed or gone (PRD-001 D26, D30, D31, D32, D33, D57, D58).” | none: this story is its home |
| Scope, Read busy and free times only | “From each feed, Waypoint keeps the start and end of each busy time, whether the feed marks it tentative, and nothing else. DEC-002-C1 rules out event titles and attendees, and this PRD drops descriptions and locations too, so titles, descriptions, locations and attendees are dropped as the feed is read and never stored or shown. During the pilot Waypoint also keeps, for each pilot guide, the two closure counts in rule 14, which hold no times, and one mark on each closure while it lasts, which holds none either (PRD-001 D31).” | third sentence (AC1, AC7); Home: STORY-001 |
| Rule 1 | “Apart from the pilot counts in rule 14, Waypoint stores only the start and end of each busy time from a feed, and whether the feed marks it tentative. Each start and end is kept in the form the feed gives it: a moment, a clock time with no time zone, or a date for an all-day time; a time zone the feed names is used to fix the moment and is not kept (PRD-001 D24). The closure marks in rule 14 are kept too and, like the pilot counts, hold no time (PRD-001 D31). A tester who connects a feed with titled events, descriptions, locations and attendees finds none of them in anything Waypoint stores, shows or exports.” | its opening clause (AC1) and third sentence (AC3, AC5, AC6); Home: STORY-001 |
```

After:

```text
| Rule 14 | “During the pilot, Waypoint keeps two counts for each pilot guide, and no times: the closures their busy times make, one each time a departure open to new bookings closes because a busy time now overlaps it, the office's switch from keep open to close over a held busy time included (rule 3, PRD-001 D58), however many busy times close it at once, so a busy time that moves but still overlaps a departure it closed starts no new closure (PRD-001 D26, D30); and the closures from tentative times that never firmed up. A tentative time firms up when a later read shows it busy at the same start and end, and is then stored as busy. When a read that works finds the last busy time holding a closure gone from the feed or shown free, whichever comes first, the closure ends, and the second count goes up by one unless a busy time not marked tentative, or one that firmed up, held that closure at any point, which Waypoint knows from one mark it keeps on each closure while the closure lasts, with no time (PRD-001 D31); that is the read at which rule 5 stops holding the departure. Removing a feed (rule 7), a guide leaving (rule 11) and untying a company feed (rule 12) delete the busy times but not these counts, and a tentative time deleted that way is not counted as never firmed up, nor is a closure that ends that way, nor one that ends when an edit to its departure lifts its close (rule 2), whose mark goes with it at the edit (PRD-001 D20, D33); when an edit moves a departure clear of a busy time held from a feed that cannot be read, and the first read that works finds that time still in the feed and clear of the departure, or gone from the feed or shown free, the closure ends at that read as an edit's lift, uncounted, and its mark goes (PRD-001 D50, D57). Nothing in Waypoint shows the counts or the marks, and they are deleted once the week-six read is done, by 30 June 2027 at the latest (PRD-001 D8). A tester whose tentative time closes two departures and who then deletes it from their calendar finds the second count up by two, and so does a tester who marks that time free in their calendar; a tester who removes the feed instead finds it unchanged. A tester whose busy time and tentative time close one departure in the same read finds the first count up by one, and the second count unchanged when the tentative time goes and still unchanged when the busy time goes after it; a tester whose tentative time moves but still overlaps the departure it closed finds both counts unchanged; a tester whose tentative time firms up, is marked tentative again and then goes finds the second count unchanged; a tester who moves a departure's start so that the tentative time that closed it no longer overlaps it finds both counts unchanged, and the second count still unchanged when that time later goes; a tester whose office switches a departure kept open over their tentative time to close finds the first count up by one, and the second count up by one when that time then goes; and a tester who moves a departure's start clear of the tentative time that closed it while their feed cannot be read finds the departure closed until a read works, and both counts unchanged when that read opens it, whether the time is then still in the feed or gone (PRD-001 D26, D30, D31, D32, D33, D57, D58).” | Home: STORY-019; fourth sentence: STORY-020 |
| Scope, Read busy and free times only | “From each feed, Waypoint keeps the start and end of each busy time, whether the feed marks it tentative, and nothing else. DEC-002-C1 rules out event titles and attendees, and this PRD drops descriptions and locations too, so titles, descriptions, locations and attendees are dropped as the feed is read and never stored or shown. During the pilot Waypoint also keeps, for each pilot guide, the two closure counts in rule 14, which hold no times, and one mark on each closure while it lasts, which holds none either (PRD-001 D31).” | third sentence (AC1, AC6); Home: STORY-001 |
| Rule 1 | “Apart from the pilot counts in rule 14, Waypoint stores only the start and end of each busy time from a feed, and whether the feed marks it tentative. Each start and end is kept in the form the feed gives it: a moment, a clock time with no time zone, or a date for an all-day time; a time zone the feed names is used to fix the moment and is not kept (PRD-001 D24). The closure marks in rule 14 are kept too and, like the pilot counts, hold no time (PRD-001 D31). A tester who connects a feed with titled events, descriptions, locations and attendees finds none of them in anything Waypoint stores, shows or exports.” | its opening clause (AC1) and third sentence (AC3, AC4, AC5); Home: STORY-001 |
```

Edit 108, STORY-019, Constraints (`stories/STORY-019-keep-the-pilot-counts-for-each-guide.md`):

Before:

```text
| Rule 5 | “While a departure that a busy time closed is still busy in a connected feed, nobody can reopen it in Waypoint, the office included. A time marked tentative counts as busy for this rule until it leaves the feed or a read shows it free. The guide sees: "..." The office sees: "..." The departure stays closed.” | second sentence (AC3); Home: STORY-003; words elided |
| Rule 7 | “Removing a feed deletes every busy time held from it and lifts its blocks.” | Home: STORY-007 (AC4) |
| Rule 11 | “When a guide leaves an outfitter account, their feed on that account is removed, any company feed tied to them is untied, and every busy time held for them is deleted, as rule 7 does. A departure that still names that guide closes to new bookings until the office names another guide in that guide's place, and only that lifts the close (PRD-001 D41); a checkout already started when it closes completes and its booking stands, with no new notice to the office (PRD-001 D22), and shows on the office's list as a clash, marked as made after the close (PRD-001 D35), and paying for a seat held before it closes is a new booking, which the closed departure refuses, while the held seat shows on the office's list as a clash and Waypoint does not tell the traveller it was held for: the office does (PRD-001 D21, D38); a seat held before it closes whose 48 hours have not run out when another guide is named can be paid for, as a new booking on an open departure (PRD-001 D55). The office's list shows it as closed for that reason, orders its held seats and bookings by whichever deadline comes first, a hold's end or a balance date, with the deadline on each row, and asks the office to tell the travellers whose bookings were made after the close when it names a guide, and the reminder after two working days covers it too (PRD-001 D9, D12, D35, D38, D44). Either the guide, from their own login, or the office records that the guide has left. When the office records it, the guide is sent a message saying so and who recorded it; when the guide records it, the office is sent a message at once, with the departures it closed and the bookings on them (PRD-001 D13, D48; open: Q10).” | Home: STORY-013 (AC4) |
| Rule 12 | “A company feed tied to no guide is not read, and every busy time held from it is deleted, until the office ties it to a guide again. The office is told the feed is untied (PRD-001 D14).” | Home: STORY-017 (AC4) |
| Rule 2 | “A busy time on a solo guide's feed closes a departure if and only if their times overlap. A departure runs from its start time for the trip's length, and a multi-day departure runs to the end of its last date (PRD-001 D1). A departure that ends before the busy time starts, or starts after it ends, is not closed by it; when a departure's date, start time, length or meeting point is edited, overlap is judged again at once against the busy times already held, to close it and to lift the close of a busy time it no longer overlaps, on an outfitter departure as the office has chosen (rule 3) (PRD-001 D20); when an edit moves a departure clear of a busy time held from a feed that cannot be read, the departure stays closed until a read works (PRD-001 D50). A time marked busy or tentative closes a departure, all-day times included; a busy time that ends the minute a departure starts, or starts the minute it ends, does not overlap it (PRD-001 D7). Overlap is judged on real moments, and an all-day busy time covers that date in the departure's local time (PRD-001 D11). A busy time with no time zone of its own is read in the departure's local time, as an all-day time is, and a departure's local time is the time zone of its meeting point (PRD-001 D17). Travel to the meeting point is not part of the departure; the guide blocks it in their own calendar.” | third sentence (AC4, E16); Home: STORY-002 |
```

After:

```text
| Rule 5 | “While a departure that a busy time closed is still busy in a connected feed, nobody can reopen it in Waypoint, the office included. A time marked tentative counts as busy for this rule until it leaves the feed or a read shows it free. The guide sees: "..." The office sees: "..." The departure stays closed.” | second sentence (AC3); Home: STORY-003; words elided |
```

Edit 109, STORY-019, Constraints (`stories/STORY-019-keep-the-pilot-counts-for-each-guide.md`):

Before:

```text
| Ruling, Sam Rivera, 2026-12-20, on reading the counts | “STORY-019 OQ1: yes, a one-off export to me at week six, outside any screen, deleted after I read it.” | decisions/DEC-020-prd-001-story-rulings.md, call 25 (AC5, AC6) |
```

After:

```text
| Ruling, Sam Rivera, 2026-12-20, on reading the counts | “STORY-019 OQ1: yes, a one-off export to me at week six, outside any screen, deleted after I read it.” | decisions/DEC-020-prd-001-story-rulings.md, call 25 (AC4, AC5) |
```

Edit 110, STORY-019, Constraints (`stories/STORY-019-keep-the-pilot-counts-for-each-guide.md`):

Before:

```text
| Goals and success metrics, the note on the tentative row | “The tentative row rests on three assumptions: a tentative mark is part of the busy and free times DEC-002-C1 allows, though neither DEC-002-C1 nor the strategy names it [A]; the three kinds of feed in the cause review, a guide's own calendar, another marketplace's calendar and an outfitter's booking system, mark tentative times in a form the read can use, which the engineering estimate settles with the feed formats (Q3) [A]; and a tentative time that firms up keeps its start and end, since nothing else ties one read to the next [A]. A closure counts as never firmed up when a read that works finds the last busy time holding it gone from the feed or shown free, and no busy time not marked tentative, nor one that firmed up, held it (rule 14, PRD-001 D31). A time that moves off a departure as it firms up counts the same way, and so does a closure the office's switch to close made over a tentative time that then goes (PRD-001 D58), so the share can read high; closures whose busy times are deleted under rules 7, 11 and 12, or still held at week six, and closures that end when an edit lifts their close, at once or, after a broken feed, at the first read that works (PRD-001 D33, D57), count only in the whole, so it can also read low. [I]” | its last sentence (AC8, E12) |
| Ruling, Sam Rivera, 2026-12-20, on a moved tentative time | “Yes, a moved tentative time that closes a departure counts again.” | decisions/DEC-020-prd-001-story-rulings.md, call 28, as D30 narrows it (AC1, E15) |
| D30, heading | “A busy time that moves but still overlaps a departure it closed starts no new closure; DEC-020 call 28 holds only where the moved time closes a departure that was open.” | narrows call 28 (AC1, E7, E15) |
| Rule 3, fourth sentence | “The office's choice decides whether a busy time closes a departure; it never reopens one that a busy time has closed while the feed still reads busy (rule 5), and a choice set then is kept, the office is told so, and it applies from the next busy time (PRD-001 D25); when the office switches a departure from keep open to close while a held busy time overlaps it, it closes at once, as an edit does (rule 2) (PRD-001 D53).” | the switch to close (AC1, E18); Home: STORY-010 |
```

After:

```text
| Ruling, Sam Rivera, 2026-12-20, on a moved tentative time | “Yes, a moved tentative time that closes a departure counts again.” | decisions/DEC-020-prd-001-story-rulings.md, call 28, as D30 narrows it (AC1, E11) |
| D30, heading | “A busy time that moves but still overlaps a departure it closed starts no new closure; DEC-020 call 28 holds only where the moved time closes a departure that was open.” | narrows call 28 (AC1, E6, E11) |
| D51, heading | “A closure made by two pilot guides' busy times joins the first count of each guide whose time closed it, and carries one mark, so one guide's firm time marks it for both.” | two pilot guides (AC7, E12) |
| Rule 3, fourth sentence | “The office's choice decides whether a busy time closes a departure; it never reopens one that a busy time has closed while the feed still reads busy (rule 5), and a choice set then is kept, the office is told so, and it applies from the next busy time (PRD-001 D25); when the office switches a departure from keep open to close while a held busy time overlaps it, it closes at once, as an edit does (rule 2) (PRD-001 D53).” | the switch to close (AC1, E13); Home: STORY-010 |
```

Edit 111, STORY-019, Open questions (`stories/STORY-019-keep-the-pilot-counts-for-each-guide.md`):

Before:

```text
| held in STORY-006 OQ1 | none | PRD-001 Q3 |
| held in STORY-012 OQ1 | none | PRD-001 Q10 |
```

After:

```text
| held in STORY-006 OQ1 | none | PRD-001 Q3 |
```

Edit 112, STORY-019, Links (`stories/STORY-019-keep-the-pilot-counts-for-each-guide.md`):

Before:

```text
- Goals and success metrics: the tentative row and its note
- Rules 1, 2, 3, 5, 6, 7, 11, 12 and 14
- Decisions D7, D8, D20, D26, D30, D31, D32, D33, D50, D53, D57 and D58
- Open questions Q2, Q3 and Q10
```

After:

```text
- Goals and success metrics: the tentative row
- Rules 1, 3, 5, 6 and 14
- Decisions D7, D8, D26, D30, D31, D32, D51, D53 and D58
- Open questions Q2 and Q3
```

Edit 113, STORY-019, Build brief, Must hold (`stories/STORY-019-keep-the-pilot-counts-for-each-guide.md`):

Before:

```text
- AC1, E1, E7, E13, E15, E18: Rule 14; Rule 1; Scope, Read busy and free times only; Rule 3, fourth sentence; D26; D30; D53; D58; DEC-020 call 28, as narrowed by D30; open: Q2; AC1, E7, E15, E18, open: STORY-006 OQ1
- AC2, E2, E14: Rule 14; D32; open: Q2, STORY-006 OQ1
- AC3, E3 to E5, E7, E13 to E15, E18: Rule 14; Rule 1, third sentence; Rule 5; Rule 6; Goals note; D30; D31; D32; open: Q2, STORY-006 OQ1
- AC4, E6, E10, E11, E16, E19, E20: Rule 14; Rules 7, 11 and 12; Rule 2, third sentence; Rule 6, first sentence; D20; D33; D50; D57; open: Q2, STORY-006 OQ1; AC4, E10, E11, open: Q10
- AC5: Rule 14; Rule 1, third sentence; D31; DEC-020 call 25; open: Q2
- AC6, E8: Rule 14; Rule 1, third sentence; D8; D31; DEC-020 call 25; open: Q2
- AC7, E9: Rule 14; Scope, Read busy and free times only; open: Q2
- AC8, E12: Goals and success metrics, the note on the tentative row; open: Q2, STORY-006 OQ1
- AC9, E17: Rule 14; D26; D31; D51; open: Q2, STORY-006 OQ1
```

After:

```text
- AC1, E1, E6, E9, E11, E13: Rule 14; Rule 1; Scope, Read busy and free times only; Rule 3, fourth sentence; D26; D30; D53; D58; DEC-020 call 28, as narrowed by D30; open: Q2; AC1, E6, E11, E13, open: STORY-006 OQ1
- AC2, E2, E10: Rule 14; D32; open: Q2, STORY-006 OQ1
- AC3, E3 to E5, E6, E9 to E11, E13: Rule 14; Rule 1, third sentence; Rule 5; Rule 6; D30; D31; D32; open: Q2, STORY-006 OQ1
- AC4: Rule 14; Rule 1, third sentence; D31; DEC-020 call 25; open: Q2
- AC5, E7: Rule 14; Rule 1, third sentence; D8; D31; DEC-020 call 25; open: Q2
- AC6, E8: Rule 14; Scope, Read busy and free times only; open: Q2
- AC7, E12: Rule 14; D26; D31; D51; open: Q2, STORY-006 OQ1
```

Edit 114, STORY-019, Build brief, First tests (`stories/STORY-019-keep-the-pilot-counts-for-each-guide.md`):

Before:

```text
| Unit | STORY-019 AC3: a closure held only by tentative times raises the second count once, when it ends | AC1, AC3, E3, E4, E7, E13 to E15, E18 | E3 or E4 not up by two, E7 raising either count, E13's first count not up by two or its second raised, E14's second count raised, E15's first or second count not up by one, E18's first count not up by one at the switch or its second not up by one when the time goes, a closure mark kept after its closure ends, or a count raised twice | Q2; STORY-006 OQ1 |
```

After:

```text
| Unit | STORY-019 AC3: a closure held only by tentative times raises the second count once, when it ends | AC1, AC3, E3, E4, E6, E9 to E11, E13 | E3 or E4 not up by two, E6 raising either count, E9's first count not up by two or its second raised, E10's second count raised, E11's first or second count not up by one, E13's first count not up by one at the switch or its second not up by one when the time goes, a closure mark kept after its closure ends, or a count raised twice | Q2; STORY-006 OQ1 |
```

Edit 115, STORY-019, Build brief, First tests (`stories/STORY-019-keep-the-pilot-counts-for-each-guide.md`):

Before:

```text
| Unit | STORY-019 AC4: deletions, and an edit that lifts a close, at once or at the first read that works, keep both counts | AC4, E6, E10, E11, E16, E19, E20 | Either count changed, E16's closure mark kept after the edit, or E19's or E20's kept after the read that opens it | Q2; Q10; how each feed marks tentative times (STORY-006 OQ1) |
| Unit | STORY-019 AC2: a firmed-up time does not count | AC2, AC1, AC7, E1, E2, E9 | Second count raised for E2, no first count for E1, or a count for E9 | Q2; how each feed marks tentative times (STORY-006 OQ1) |
| Integration | STORY-019 AC5: the counts show on no screen, reach Sam Rivera once, and go after the read | AC5, AC6, E8 | A count or a closure mark on any screen, more than the one week-six export, or counts or marks kept after it is read | Q2 |
| Unit | STORY-019 AC8: a time still tentative at week six stays out of the second count | AC8, E12 | A count raised for E12 | Q2; STORY-006 OQ1 |
| Unit | STORY-019 AC9: a closure two pilot guides' times make joins each one's first count, with one mark | AC9, E17 | E17 counted for one guide only, or a second count raised | Q2; whether a departure can name two guides (row 9's wording); STORY-006 OQ1 |
```

After:

```text
| Unit | STORY-019 AC2: a firmed-up time does not count | AC2, AC1, AC6, E1, E2, E8 | Second count raised for E2, no first count for E1, or a count for E8 | Q2; how each feed marks tentative times (STORY-006 OQ1) |
| Integration | STORY-019 AC4: the counts show on no screen, reach Sam Rivera once, and go after the read | AC4, AC5, E7 | A count or a closure mark on any screen, more than the one week-six export, or counts or marks kept after it is read | Q2 |
| Unit | STORY-019 AC7: a closure two pilot guides' times make joins each one's first count, with one mark | AC7, E12 | E12 counted for one guide only, or a second count raised | Q2; whether a departure can name two guides (row 9's wording); STORY-006 OQ1 |
```

Edit 116, STORY-019, Build brief, Done (`stories/STORY-019-keep-the-pilot-counts-for-each-guide.md`):

Before:

```text
Every test named above passes in the build checks, the owner signs off, both builder rules in the build brief standard hold, and DEC-020 call 28, as narrowed by D30, holds in AC1 and E15, and D30 holds in E7; DEC-020 call 25, quoted in Constraints, holds in AC5 and AC6; Rule 14 in PRD-001 reads as Constraints quotes it. Then the hand-off note.
```

After:

```text
Every test named above passes in the build checks, the owner signs off, both builder rules in the build brief standard hold, and DEC-020 call 28, as narrowed by D30, holds in AC1 and E11, and D30 holds in E6; DEC-020 call 25, quoted in Constraints, holds in AC4 and AC5; Rule 14 in PRD-001 reads as Constraints quotes it. Then the hand-off note.
```

Edit 117, STORY-019, Build brief, Hands off (`stories/STORY-019-keep-the-pilot-counts-for-each-guide.md`):

Before:

```text
- STORY-003: Rule 5, second sentence
- STORY-007: Rule 7
- STORY-013: Rule 11
- STORY-017: Rule 12
```

After:

```text
- STORY-003: Rule 5, second sentence
```

Edit 118, STORY-019, Build brief, Hands off (`stories/STORY-019-keep-the-pilot-counts-for-each-guide.md`):

Before:

```text
- STORY-006: Rule 6
```

After:

```text
- STORY-006: Rule 6
- STORY-020: Rule 14, fourth sentence
```

## STORY-020, new (`stories/STORY-020-leave-closures-no-read-ended-out-of-the-tentative-count.md`)

The whole file:

````markdown
---
id: STORY-020
type: story
title: Leave closures no read ended out of the tentative count
status: draft
station: stories
owner: Sam Rivera
links: [PRD-001, STORY-019]
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, context/glossary.md]
updated: 2026-12-22
graded: none
light: amber
---

# Leave closures no read ended out of the tentative count

## Story

As Sam Rivera, the tentative row's reader (not a panel persona; PRD-001: Goals and success metrics, the tentative row, Read by), I want closures that a deletion or an edit ended kept out of the second count, so that the week-six share counts only tentative times that came to nothing.

Size: S. Watch: yes, removing a test guide's feed leaves both counts as they were. Stop: yes, the second count holds only closures a read ended. Five days: yes, about two, on STORY-019. One session: yes, it loads what Links lists.

## Problem

The second count is "the closures from tentative times that never firmed up" (PRD-001: Rule 14). [E: prds/PRD-001-guide-calendar-sync.md] A closure that ends because a feed was removed or a departure was moved says nothing about a tentative time, so counting it would make the share read high. [I]

## Acceptance criteria

- [ ] @STORY-020 @AC1 Given a tentative time that closed departures, When its feed is removed, its guide leaves an outfitter account, or its company feed is untied, Then those "delete the busy times but not these counts", and it "is not counted as never firmed up". (PRD-001: Rule 14, fourth sentence; Rules 7, 11 and 12) open: Q2, STORY-006 OQ1, Q10
- [ ] @STORY-020 @AC2 Given a departure closed by a tentative time, When "an edit to its departure lifts its close", Then the closure ends uncounted, and its mark goes at the edit. (PRD-001: Rule 14, fourth sentence; Rule 2, third sentence; D20; D33) open: Q2, STORY-006 OQ1
- [ ] @STORY-020 @AC3 Given a departure closed by a tentative time held from a feed that cannot be read, When an edit moves the departure clear of that time, Then at the first read that works, whether it finds the time "still in the feed and clear of the departure, or gone from the feed or shown free", "the closure ends at that read as an edit's lift, uncounted, and its mark goes". (PRD-001: Rule 14, fourth sentence; Rule 2, third sentence; Rule 6, first sentence; D50; D57) open: Q2, STORY-006 OQ1
- [ ] @STORY-020 @AC4 Given a time still marked tentative when the week-six export is taken, When the export is made, Then the second count leaves out its closures, which "count only in the whole". (PRD-001: Goals and success metrics, the note on the tentative row; Rule 14, third sentence) open: Q2, STORY-006 OQ1

## Examples

| ID | AC | Given | When | Then | Source |
|---|---|---|---|---|---|
| E1 | AC1 | Two of guide A's departures on Saturday 15 May 2027, 09:00 to 13:00 and 10:30 to 12:00, both closed by a time marked tentative 10:00 to 11:00 | Guide A removes the feed | Both counts unchanged; the time deleted. open: Q2, STORY-006 OQ1 | PRD-001: Rule 14, its test; Rule 7; illustrative: the date, the departures and the times |
| E2 | AC1 | E1's departures, guide A on an outfitter account, the tentative time in guide A's own feed | The office records that guide A has left | Both counts unchanged; the time deleted. open: Q2, STORY-006 OQ1, Q10 | PRD-001: Rule 14, Rule 11; copied: the departures, from E1; illustrative: the account |
| E3 | AC1 | E1's departures, the tentative time in the company feed tied to guide A | Guide A leaves the account, which unties the feed | Both counts unchanged; the time deleted. open: Q2, STORY-006 OQ1, Q10 | PRD-001: Rule 14, Rules 11 and 12; copied: the departures, from E1; illustrative: the feed |
| E4 | AC2 | Guide A's departure on Saturday 15 May 2027, 09:00 start, 4-hour trip, so to 13:00, closed by a time marked tentative 10:00 to 11:00, not yet firmed up | Guide A moves its start to 14:00, so it runs to 18:00; later guide A deletes the time and the next read works | Both counts unchanged: the closure ended uncounted at the edit, and its mark went; the time going later holds no closure. open: Q2, STORY-006 OQ1 | PRD-001: Rule 14, fourth sentence and its test; D20; D33; illustrative: the start, the length and the new start; calculated: 09:00 + 4 hours = 13:00, 14:00 + 4 hours = 18:00 |
| E5 | AC3 | E4's departure and time; guide A's feed cannot be read | Guide A moves its start to 14:00, so it runs to 18:00; the next read works and finds the time still in the feed, tentative | Both counts unchanged at that read: the closure ends as an edit's lift, and its mark goes. open: Q2, STORY-006 OQ1 | PRD-001: Rule 14, fourth sentence; D50; D57; copied: E4's departure and new start |
| E6 | AC3 | E5's departure, edit and broken feed | Guide A moves its start to 14:00 and deletes the time before the feed can be read; the next read works and finds it gone | Both counts unchanged: the closure ends as an edit's lift, as in E5, not as a read's end. open: Q2, STORY-006 OQ1 | PRD-001: Rule 14, fourth sentence; D57; copied: E5's departure, edit and feed |
| E7 | AC4 | E1's two departures; the time still marked tentative on 23 June 2027, week six of a pilot that started on 12 May 2027 | The week-six export is taken | Both closures in the first count only; second count unchanged. open: Q2, STORY-006 OQ1 | PRD-001: Goals and success metrics, the note on the tentative row; D8; illustrative: the pilot's start; calculated: 12 May 2027 + 42 days = 23 June 2027 |

Edges: removal E1, leaving E2, untying E3; an edit that lifts at once E4; after a broken feed, the time still there E5 or gone E6; still tentative at week six E7.

Guide A removes a feed whose tentative time closed two departures: both counts stay as they were (E1).

## Out of scope

| Thing | Hands off | Where it went |
|---|---|---|
| Counting closures | Rule 14, all but its fourth sentence | STORY-019; kept: by id (AC1 to AC4) |
| What an edit closes or lifts | Rule 2, third sentence | STORY-021; kept: by id (AC2, AC3) |
| Removing a feed | Rule 7 | STORY-007 (kept: by id, AC1, E1) |
| A guide leaving | Rule 11 | STORY-013 (kept: by id, AC1, E2, E3) |
| Untying a company feed | Rule 12 | STORY-017 (kept: by id, AC1, E3) |
| A feed that cannot be read | Rule 6, all but its first sentence | STORY-006; kept: the first sentence (AC3) |

## Constraints

| Id | Quoted whole | Story's own |
|---|---|---|
| Rule 14 | “During the pilot, Waypoint keeps two counts for each pilot guide, and no times: the closures their busy times make, one each time a departure open to new bookings closes because a busy time now overlaps it, the office's switch from keep open to close over a held busy time included (rule 3, PRD-001 D58), however many busy times close it at once, so a busy time that moves but still overlaps a departure it closed starts no new closure (PRD-001 D26, D30); and the closures from tentative times that never firmed up. A tentative time firms up when a later read shows it busy at the same start and end, and is then stored as busy. When a read that works finds the last busy time holding a closure gone from the feed or shown free, whichever comes first, the closure ends, and the second count goes up by one unless a busy time not marked tentative, or one that firmed up, held that closure at any point, which Waypoint knows from one mark it keeps on each closure while the closure lasts, with no time (PRD-001 D31); that is the read at which rule 5 stops holding the departure. Removing a feed (rule 7), a guide leaving (rule 11) and untying a company feed (rule 12) delete the busy times but not these counts, and a tentative time deleted that way is not counted as never firmed up, nor is a closure that ends that way, nor one that ends when an edit to its departure lifts its close (rule 2), whose mark goes with it at the edit (PRD-001 D20, D33); when an edit moves a departure clear of a busy time held from a feed that cannot be read, and the first read that works finds that time still in the feed and clear of the departure, or gone from the feed or shown free, the closure ends at that read as an edit's lift, uncounted, and its mark goes (PRD-001 D50, D57). Nothing in Waypoint shows the counts or the marks, and they are deleted once the week-six read is done, by 30 June 2027 at the latest (PRD-001 D8). A tester whose tentative time closes two departures and who then deletes it from their calendar finds the second count up by two, and so does a tester who marks that time free in their calendar; a tester who removes the feed instead finds it unchanged. A tester whose busy time and tentative time close one departure in the same read finds the first count up by one, and the second count unchanged when the tentative time goes and still unchanged when the busy time goes after it; a tester whose tentative time moves but still overlaps the departure it closed finds both counts unchanged; a tester whose tentative time firms up, is marked tentative again and then goes finds the second count unchanged; a tester who moves a departure's start so that the tentative time that closed it no longer overlaps it finds both counts unchanged, and the second count still unchanged when that time later goes; a tester whose office switches a departure kept open over their tentative time to close finds the first count up by one, and the second count up by one when that time then goes; and a tester who moves a departure's start clear of the tentative time that closed it while their feed cannot be read finds the departure closed until a read works, and both counts unchanged when that read opens it, whether the time is then still in the feed or gone (PRD-001 D26, D30, D31, D32, D33, D57, D58).” | fourth sentence (AC1 to AC3); Home: STORY-019 |
| Rule 2 | “A busy time on a solo guide's feed closes a departure if and only if their times overlap. A departure runs from its start time for the trip's length, and a multi-day departure runs to the end of its last date (PRD-001 D1). A departure that ends before the busy time starts, or starts after it ends, is not closed by it; when a departure's date, start time, length or meeting point is edited, overlap is judged again at once against the busy times already held, to close it and to lift the close of a busy time it no longer overlaps, on an outfitter departure as the office has chosen (rule 3) (PRD-001 D20); when an edit moves a departure clear of a busy time held from a feed that cannot be read, the departure stays closed until a read works (PRD-001 D50). A time marked busy or tentative closes a departure, all-day times included; a busy time that ends the minute a departure starts, or starts the minute it ends, does not overlap it (PRD-001 D7). Overlap is judged on real moments, and an all-day busy time covers that date in the departure's local time (PRD-001 D11). A busy time with no time zone of its own is read in the departure's local time, as an all-day time is, and a departure's local time is the time zone of its meeting point (PRD-001 D17). Travel to the meeting point is not part of the departure; the guide blocks it in their own calendar.” | third sentence (AC2, AC3); Home: STORY-002 |
| Rule 6 | “While a feed stays connected and cannot be read, nothing it blocked reopens until a read works again. Removing it is covered by rule 7. When an outfitter's company feed cannot be read, the office and the guide it is tied to are told. The guide's message says the office has been told, and that meanwhile the guide can close a departure by hand (PRD-001 D10).” | first sentence (AC3); Home: STORY-006 |
| Rule 7 | “Removing a feed deletes every busy time held from it and lifts its blocks.” | Home: STORY-007 (AC1) |
| Rule 11 | “When a guide leaves an outfitter account, their feed on that account is removed, any company feed tied to them is untied, and every busy time held for them is deleted, as rule 7 does. A departure that still names that guide closes to new bookings until the office names another guide in that guide's place, and only that lifts the close (PRD-001 D41); a checkout already started when it closes completes and its booking stands, with no new notice to the office (PRD-001 D22), and shows on the office's list as a clash, marked as made after the close (PRD-001 D35), and paying for a seat held before it closes is a new booking, which the closed departure refuses, while the held seat shows on the office's list as a clash and Waypoint does not tell the traveller it was held for: the office does (PRD-001 D21, D38); a seat held before it closes whose 48 hours have not run out when another guide is named can be paid for, as a new booking on an open departure (PRD-001 D55). The office's list shows it as closed for that reason, orders its held seats and bookings by whichever deadline comes first, a hold's end or a balance date, with the deadline on each row, and asks the office to tell the travellers whose bookings were made after the close when it names a guide, and the reminder after two working days covers it too (PRD-001 D9, D12, D35, D38, D44). Either the guide, from their own login, or the office records that the guide has left. When the office records it, the guide is sent a message saying so and who recorded it; when the guide records it, the office is sent a message at once, with the departures it closed and the bookings on them (PRD-001 D13, D48; open: Q10).” | Home: STORY-013 (AC1) |
| Rule 12 | “A company feed tied to no guide is not read, and every busy time held from it is deleted, until the office ties it to a guide again. The office is told the feed is untied (PRD-001 D14).” | Home: STORY-017 (AC1) |
| Goals and success metrics, the note on the tentative row | “The tentative row rests on three assumptions: a tentative mark is part of the busy and free times DEC-002-C1 allows, though neither DEC-002-C1 nor the strategy names it [A]; the three kinds of feed in the cause review, a guide's own calendar, another marketplace's calendar and an outfitter's booking system, mark tentative times in a form the read can use, which the engineering estimate settles with the feed formats (Q3) [A]; and a tentative time that firms up keeps its start and end, since nothing else ties one read to the next [A]. A closure counts as never firmed up when a read that works finds the last busy time holding it gone from the feed or shown free, and no busy time not marked tentative, nor one that firmed up, held it (rule 14, PRD-001 D31). A time that moves off a departure as it firms up counts the same way, and so does a closure the office's switch to close made over a tentative time that then goes (PRD-001 D58), so the share can read high; closures whose busy times are deleted under rules 7, 11 and 12, or still held at week six, and closures that end when an edit lifts their close, at once or, after a broken feed, at the first read that works (PRD-001 D33, D57), count only in the whole, so it can also read low. [I]” | its last sentence (AC4, E7) |

## Open questions

| OQ | Label | Question |
|---|---|---|
| held in STORY-001 OQ1 | none | PRD-001 Q2, which covers "counts of the departures they closed, with one mark on each closure while it lasts (rule 14)" |
| held in STORY-006 OQ1 | none | PRD-001 Q3 |
| held in STORY-012 OQ1 | none | PRD-001 Q10 |

## Links

- PRD-001: `prds/PRD-001-guide-calendar-sync.md`
- Goals and success metrics: the tentative row and its note
- Rules 2, 6, 7, 11, 12 and 14
- Decisions D8, D20, D33, D50 and D57
- Open questions Q2, Q3 and Q10
- Order 4
- Grill record: `prds/PRD-001-grill.md`, sessions 5 and 7
- blocked by STORY-019

## Build brief (for engineers and coding agents)

The story above outranks this brief wherever the two differ.

**Terms**

- Never firmed up: Rule 14's second count, "the closures from tentative times that never firmed up"
- An edit's lift: Rule 14's own words for a closure that "ends when an edit to its departure lifts its close"

**Must hold**

- AC1, E1 to E3: Rule 14; Rules 7, 11 and 12; open: Q2, STORY-006 OQ1; AC1, E2, E3, open: Q10
- AC2, E4: Rule 14; Rule 2; D20; D33; open: Q2, STORY-006 OQ1
- AC3, E5, E6: Rule 14; Rule 2; Rule 6, first sentence; D50; D57; open: Q2, STORY-006 OQ1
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
| Unit | STORY-020 AC4: a time still tentative at week six stays out of the second count | AC4, E7 | A second count raised for E7 | Q2; STORY-006 OQ1 |

**Test data**

Unit tests make their data inside the test from the examples table. Using no guide's real calendar is this story's own test-data choice.

**Approvals**

Sam Rivera, the story owner, signs the tests off before building starts. The workspace names no tester, so the owner signs alone.

**Done**

Every test named above passes in the build checks, the owner signs off, both builder rules in the build brief standard hold, and Rule 14 in PRD-001 reads as Constraints quotes it. Then the hand-off note.

**Hands off**

- STORY-019: Rule 14, all but its fourth sentence
- STORY-021: Rule 2, third sentence
- STORY-007: Rule 7
- STORY-013: Rule 11
- STORY-017: Rule 12
- STORY-006: Rule 6
````


## STORY-021, new (`stories/STORY-021-judge-held-busy-times-at-once-when-a-departure-changes.md`)

The whole file:

````markdown
---
id: STORY-021
type: story
title: Judge held busy times at once when a departure changes
status: draft
station: stories
owner: Sam Rivera
links: [PRD-001, STORY-002, STORY-003, STORY-009, STORY-010]
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, context/glossary.md]
updated: 2026-12-22
graded: none
light: amber
---

# Judge held busy times at once when a departure changes

## Story

As PER-001, when a departure's date, start time, length or meeting point changes, I want it closed or opened at once against the busy times already held, so that an edit never sells a day I am busy, nor keeps shut a day I am free.

Size: M. Watch: yes, moving a test departure onto a held busy time closes it before any read. Stop: yes, edits and the office's switch to close are judged at once. Five days: yes, about four, on STORY-002, STORY-003, STORY-009 and STORY-010. One session: yes, it loads what Links lists.

## Problem

A departure's "date, start time, length or meeting point" can be edited between reads (PRD-001: Rule 2). [E: prds/PRD-001-guide-calendar-sync.md] Waiting for the next read leaves an edited departure selling over a busy time, or closed on a day that is now free. [I]

## Acceptance criteria

- [ ] @STORY-021 @AC1 Given a solo guide's open departure and a busy time already held, When "a departure's date, start time, length or meeting point is edited", Then "overlap is judged again at once against the busy times already held", and it closes if they now overlap. (PRD-001: Rule 2, third sentence; D20)
- [ ] @STORY-021 @AC2 Given a solo guide's departure closed only by one busy time, from a feed that can be read, When such an edit moves it clear of that time, Then "the close of a busy time it no longer overlaps" lifts at once. (PRD-001: Rule 2, third sentence; D7; D20)
- [ ] @STORY-021 @AC3 Given a departure closed only by one busy time, held from a feed that cannot be read, When such an edit moves it clear of that time, Then "the departure stays closed until a read works". (PRD-001: Rule 2, third sentence; Rule 6, first sentence; D50)
- [ ] @STORY-021 @AC4 Given an outfitter departure, When such an edit is made, Then overlap is judged at once "as the office has chosen": a departure chosen to close, or not chosen for, closes or opens as AC1 to AC3 say, and one marked keep open stays open. (PRD-001: Rule 2, third sentence; Rule 3, second and third sentences; D3; D20) open: Q10
- [ ] @STORY-021 @AC5 Given an outfitter departure marked keep open, left open over a held busy time, When the office switches it to close, Then "it closes at once, as an edit does". (PRD-001: Rule 3, fourth sentence; D53) open: Q10
- [ ] @STORY-021 @AC6 Given a checkout already started on a departure, When an edit or the office's switch to close closes it, Then the checkout "completes, and its booking is a clash like any other". (PRD-001: Rule 4, last sentence; D6; D34; D54)

## Examples

| ID | AC | Given | When | Then | Source |
|---|---|---|---|---|---|
| E1 | AC1 | Guide A's solo departure on Saturday 15 May 2027, 09:00 start, 4-hour trip, so to 13:00, open; busy 15:00 to 16:00 already held from the last read | Guide A moves the start to 14:00, so it runs to 18:00 | Closed at once, before the next read | PRD-001: Rule 2, D20; illustrative: the date, the start, the length, the new start and the busy time; calculated: 09:00 + 4 hours = 13:00, 14:00 + 4 hours = 18:00 |
| E2 | AC2 | E1's departure, closed by busy 10:00 to 11:00 and by nothing else, from a feed that can be read | Guide A moves the start to 14:00, so it runs to 18:00 | Open at once, before the next read | PRD-001: Rule 2, D20; copied: the departure and new start, from E1; illustrative: the busy time |
| E3 | AC2 | E2's departure and busy time | Guide A moves the start to 11:00, so it runs to 15:00 | Open at once: the times only meet | PRD-001: Rule 2, D7, D20; illustrative: the new start; calculated: 11:00 + 4 hours = 15:00 |
| E4 | AC3 | E2's departure and busy time; the feed cannot be read since 08:00 | Guide A moves the start to 14:00, so it runs to 18:00 | Stays closed; at the first read that works, 10:00 to 11:00 no longer overlaps 14:00 to 18:00, and it opens | PRD-001: Rule 2, D50; Rule 6; copied: E2's departure and new start; illustrative: the time the feed fails |
| E5 | AC4 | An outfitter departure on Saturday 15 May 2027, 09:00 to 13:00, naming guide A, chosen to close; guide A busy 14:00 to 15:00, already held | The office moves the start to 11:30, so it runs to 15:30 | Closed at once, before any read. open: Q10 | PRD-001: Rule 2, Rule 3, D20; illustrative: the departure, the choice and the times; calculated: 11:30 + 4 hours = 15:30 |
| E6 | AC4 | E5's departure and busy time, marked keep open | The office moves the start to 11:30, so it runs to 15:30 | Stays open. open: Q10 | PRD-001: Rule 3, D3, Rule 2, D20; copied: E5's departure and busy time |
| E7 | AC4 | An outfitter departure on Saturday 15 May 2027, 09:00 to 13:00, the office not chosen for it, closed by guide A's busy time 10:00 to 11:00 and nothing else, from a feed that can be read | The office moves the start to 11:30, so it runs to 15:30 | Open again at once, before the next read. open: Q10 | PRD-001: Rule 3, third sentence, Rule 2, D3, D20; illustrative: the departure and the busy time; calculated: 11:30 + 4 hours = 15:30 |
| E8 | AC4 | E7's departure, open, with guide A's busy time 13:00 to 14:00 held in place of 10:00 to 11:00 | The office moves the start to 10:00, so it runs to 14:00 | Closed at once, before the next read. open: Q10 | PRD-001: Rule 3, third sentence, Rule 2, D20; illustrative: the busy time; calculated: 10:00 + 4 hours = 14:00 |
| E9 | AC3, AC4 | E7's departure, but its feed cannot be read since 09:00 | The office moves the start to 11:30, so it runs to 15:30 | Stays closed; at the first read that works, it opens. open: Q10 | PRD-001: Rule 2, D50; Rule 6; copied: E7's departure and new start; illustrative: the time the feed fails |
| E10 | AC5 | E6's departure, marked keep open and open, with guide A's busy time 10:00 to 11:00 already held | The office sets it to close | Closed at once, before any read. open: Q10 | PRD-001: Rule 3, fourth sentence, D53; copied: E6's departure; illustrative: the busy time |
| E11 | AC6 | E1's departure; a traveller's checkout for one seat started at 09:58 on Monday 3 May 2027 and finishes at 10:03 | Guide A moves the start to 14:00 at 10:00 that day | The checkout completes at 10:03; the booking is a clash (STORY-004); no new booking is taken | PRD-001: Rule 4, D34; copied: E1's departure and edit; illustrative: the date and the times |
| E12 | AC6 | E10's departure; a checkout for one seat started at 09:58 on Monday 3 May 2027 and finishes at 10:03 | The office sets it to close at 10:00 that day | The checkout completes at 10:03; the booking is a clash. open: Q10 | PRD-001: Rule 4, D54; copied: E10's departure and the times, from E11 |

Edges: an edit onto a held time E1, E5, E8; clear of it E2, E7; only meeting E3; a feed that cannot be read E4, E9; keep open E6; the switch to close E10; a checkout under way at an edit E11 or a switch E12.

Guide A moves Saturday's start to 14:00, onto a busy time Waypoint already holds: the departure stops selling at once, before any read (E1).

## Out of scope

| Thing | Hands off | Where it went |
|---|---|---|
| Overlap and its edges | Rule 2, all but its third sentence | STORY-002; kept: the third sentence (AC1 to AC4) |
| The office's choice | Rule 3, first, second and fourth sentences | STORY-010; kept: the second sentence's choice and the fourth sentence's switch (AC4, AC5) |
| Undecided departures | Rule 3, third sentence | STORY-009; kept: the sentence, by id (E7 to E9) |
| The clash itself | Rule 4, all but its last sentence | STORY-004; kept: the last sentence (AC6) |
| A feed that cannot be read | Rule 6, all but its first sentence | STORY-006; kept: the first sentence (AC3) |
| Hand closes | Rule 13 | STORY-014; kept: none |
| The pilot counts | Rule 14, all but its fourth sentence | STORY-019; kept: none |
| An edit's lift in the counts | Rule 14, fourth sentence | STORY-020; kept: none |

## Constraints

| Id | Quoted whole | Story's own |
|---|---|---|
| Rule 2 | “A busy time on a solo guide's feed closes a departure if and only if their times overlap. A departure runs from its start time for the trip's length, and a multi-day departure runs to the end of its last date (PRD-001 D1). A departure that ends before the busy time starts, or starts after it ends, is not closed by it; when a departure's date, start time, length or meeting point is edited, overlap is judged again at once against the busy times already held, to close it and to lift the close of a busy time it no longer overlaps, on an outfitter departure as the office has chosen (rule 3) (PRD-001 D20); when an edit moves a departure clear of a busy time held from a feed that cannot be read, the departure stays closed until a read works (PRD-001 D50). A time marked busy or tentative closes a departure, all-day times included; a busy time that ends the minute a departure starts, or starts the minute it ends, does not overlap it (PRD-001 D7). Overlap is judged on real moments, and an all-day busy time covers that date in the departure's local time (PRD-001 D11). A busy time with no time zone of its own is read in the departure's local time, as an all-day time is, and a departure's local time is the time zone of its meeting point (PRD-001 D17). Travel to the meeting point is not part of the departure; the guide blocks it in their own calendar.” | third sentence (AC1 to AC4); Home: STORY-002 |
| Rule 3 | “On an outfitter account, a busy time on a guide's own feed, or on a company feed tied to that guide, applies to every departure that guide leads or is named on (PRD-001 D4). A busy time closes a departure only as the office has chosen for that departure. A departure the office has not chosen for closes when a busy time lands, as a solo guide's does (PRD-001 D3). The office's choice decides whether a busy time closes a departure; it never reopens one that a busy time has closed while the feed still reads busy (rule 5), and a choice set then is kept, the office is told so, and it applies from the next busy time (PRD-001 D25); when the office switches a departure from keep open to close while a held busy time overlaps it, it closes at once, as an edit does (rule 2) (PRD-001 D53).” | second, third and fourth sentences (AC4, AC5); Home: STORY-010; third: STORY-009 |
| Rule 4 | “A read never cancels, moves or refunds a booking. When a busy time overlaps a departure with bookings or held seats, the departure closes to new bookings where rules 2 and 3 close it, and the clash is shown to the guide and, on an outfitter account, the office; paying for a seat held before the close is a new booking, which the closed departure refuses, and Waypoint does not tell the traveller the seat was held for: the guide does (PRD-001 D21); a seat held before the close whose 48 hours have not run out when the departure opens again can be paid for, as a new booking on an open departure (PRD-001 D55). A checkout already started when a read, an edit to the departure (rule 2) or the office's switch to close (rule 3) closes the departure completes, and its booking is a clash like any other (PRD-001 D6, D34, D54).” | last sentence (AC6); Home: STORY-004 |
| Rule 6 | “While a feed stays connected and cannot be read, nothing it blocked reopens until a read works again. Removing it is covered by rule 7. When an outfitter's company feed cannot be read, the office and the guide it is tied to are told. The guide's message says the office has been told, and that meanwhile the guide can close a departure by hand (PRD-001 D10).” | first sentence (AC3); Home: STORY-006 |

## Open questions

| OQ | Label | Question |
|---|---|---|
| held in STORY-012 OQ1 | none | PRD-001 Q10 |

## Links

- PRD-001: `prds/PRD-001-guide-calendar-sync.md`
- Rules 2, 3, 4 and 6
- Decisions D3, D6, D7, D20, D34, D50, D53 and D54
- Open question Q10
- Orders 2 and 4
- Grill record: `prds/PRD-001-grill.md`, sessions 2, 4 and 5
- blocked by STORY-002, STORY-003, STORY-009 and STORY-010

## Build brief (for engineers and coding agents)

The story above outranks this brief wherever the two differ.

**Terms**

- Departure: “One run of a trip on a set date (or dates, for multi-day trips), with a start time and a meeting point.” (context/glossary.md)
- Edit: the story's own noun for a change to "a departure's date, start time, length or meeting point" (Rule 2)
- Held busy time: a busy time Waypoint holds from the last read, the story's own term from Rule 2's "busy times already held"

**Must hold**

- AC1, E1: Rule 2; D20
- AC2, E2, E3: Rule 2; D7; D20
- AC3, E4, E9: Rule 2; Rule 6; D50; E9, open: Q10
- AC4, E5 to E9: Rule 2; Rule 3; D3; D20; open: Q10
- AC5, E10: Rule 3; D53; open: Q10
- AC6, E11, E12: Rule 4; D6; D34; D54; E12, open: Q10

**Where it lives**

not read from the code: the builder names it. The workspace names no repository.

**Seams**

seam not read from the code: the builder names it.

**First tests**

| Level | Name | Protects | Must reject | Leaves open |
|---|---|---|---|---|
| Unit | STORY-021 AC1: an edit onto a held busy time closes at once | AC1, AC4, E1, E5, E8 | Any of them open until the next read | Q10 for E5 and E8 |
| Unit | STORY-021 AC2: an edit clear of the only busy time opens at once | AC2, AC4, E2, E3, E7 | Any of them closed until the next read | Q10 for E7 |
| Unit | STORY-021 AC3: an edit while the feed cannot be read opens nothing until a read works | AC3, E4, E9 | E4 or E9 open before a read works, or closed after it | Q10 for E9; how often a feed is read (STORY-006 OQ1) |
| Unit | STORY-021 AC4: keep open holds through an edit | AC4, E6 | E6 closed | Q10 |
| Unit | STORY-021 AC5: the switch to close closes at once | AC5, E10 | E10 open until the next read | Q10 |
| Integration | STORY-021 AC6: a checkout under way completes when an edit or the switch closes the departure | AC6, E11, E12 | A checkout refused, or its booking not shown as a clash | Q10 for E12 |
| End to end | STORY-021 AC1: a guide moves a test departure onto a held busy time and it stops selling | AC1, E1 | A booking taken after the edit | none |

**Test data**

Unit and integration tests make their data inside the test from the examples table. The workspace names no test account, so the builder names one for the end-to-end test; using no guide's real calendar is this story's own test-data choice.

**Approvals**

Sam Rivera, the story owner, signs the tests off before building starts. The workspace names no tester, so the owner signs alone.

**Done**

Every test named above passes in the build checks, the owner signs off, both builder rules in the build brief standard hold, and Rules 2, 3 and 4 in PRD-001 read as Constraints quotes them. Then the hand-off note.

**Hands off**

- STORY-002: Rule 2, all but its third sentence
- STORY-010: Rule 3, first, second and fourth sentences
- STORY-009: Rule 3, third sentence
- STORY-004: Rule 4, all but its last sentence
- STORY-006: Rule 6
- STORY-014: Rule 13
- STORY-019: Rule 14
- STORY-020: Rule 14, fourth sentence
````


## STORY-022, new (`stories/STORY-022-name-only-a-guide-qualified-for-the-trips-activity.md`)

The whole file:

````markdown
---
id: STORY-022
type: story
title: Name only a guide qualified for the trip's activity
status: draft
station: stories
owner: Sam Rivera
links: [PRD-001, STORY-013]
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, context/glossary.md, decisions/DEC-017-office-names-the-guide.md]
updated: 2026-12-22
graded: none
light: amber
---

# Name only a guide qualified for the trip's activity

## Story

As PER-002, the outfitter's booking manager, I want Waypoint to refuse a guide whose qualification does not cover a departure, and to hold a trip's activity still while a guide is named on it, so that no departure sells with a guide who may not lead it.

Size: M. Watch: yes, naming a test guide qualified for another activity is refused with its reason. Stop: yes, the office can name guides safely. Five days: yes, about four, on STORY-013 for E3 only. One session: yes, it loads what Links lists.

## Problem

A qualification "lets a guide lead a given activity" and is checked "at sign-up and every year" (Qualification). [E: context/glossary.md] Once the office names guides on departures, nothing stops it naming one whose award covers another activity, or changing a trip's activity under a guide already named. [I]

## Acceptance criteria

- [ ] @STORY-022 @AC1 Given a guide on an outfitter account, When they try to change the guide named on a departure, Then they see "Only your office can change who leads this departure." and it stays as it was. (PRD-001: Who may change it, row 9; D15; DEC-017, Check date) open: Q10
- [ ] @STORY-022 @AC2 Given an outfitter departure and a guide whose qualification does not cover the trip's activity, When the office names that guide on it, Then the office sees "This guide's qualification does not cover this trip's activity. Name a guide whose qualification does." and the departure stays as it was, a closure from a leaving included. (PRD-001: Rule 15, first sentence; Who may change it, row 9; D18) open: OQ1, Q10
- [ ] @STORY-022 @AC3 Given a guide with no qualification on record, When the office names them on an outfitter departure, Then it sees "This guide has no qualification on record with Waypoint. Name a guide whose qualification covers this trip's activity." and the departure stays as it was. (PRD-001: Rule 15, first sentence; Who may change it, row 9; D39) open: OQ1
- [ ] @STORY-022 @AC4 Given a guide whose award expires before an outfitter departure ends, When the office names them on it, Then it sees "This guide's qualification expires before this departure ends. Name a guide whose qualification covers the whole departure." and the departure stays as it was; if the sign-up records hold no expiry, this criterion drops. (PRD-001: Rule 15, first sentence; Who may change it, row 9; D40) open: OQ1
- [ ] @STORY-022 @AC5 Given a trip on an outfitter account with a departure that has not ended and names a guide, When anyone edits the trip's activity, Then they see "A guide is named on a departure of this trip, so its activity cannot change." and the trip stays as it was. (PRD-001: Rule 15, second sentence; D41)
- [ ] @STORY-022 @AC6 Given a trip whose departures that name a guide have all ended, When the office edits its activity, Then the edit is saved. (PRD-001: Rule 15, second sentence and its last tester line; D41)

## Examples

| ID | AC | Given | When | Then | Source |
|---|---|---|---|---|---|
| E1 | AC1 | Departure Saturday 20 March 2027, 09:00 start, 4-hour trip, so to 13:00, a glacier walk, naming guide A | Guide B tries to name guide B on it | AC1's words; unchanged. open: Q10 | PRD-001: row 9, D15; illustrative: the date, the 09:00 start, the 4-hour length, the activity and the guides; calculated: 09:00 + 4 hours = 13:00 |
| E2 | AC2 | E1's departure, open; guide C on the account, whose qualification covers rock climbing only | The office names guide C in place of guide A | AC2's words; guide A still named. open: OQ1, Q10 | PRD-001: Rule 15, row 9, D18; copied: the departure, from E1; illustrative: guide C and the activity |
| E3 | AC2 | E1's departure, closed by guide A's leaving (STORY-013); guide C as in E2 | The office names guide C in place of guide A | AC2's words; guide A still named and the departure stays closed. open: OQ1, Q10 | PRD-001: Rule 15, row 9, D18; copied: guide C, from E2 |
| E4 | AC3 | E1's departure; guide D on the account, with no qualification on record | The office names guide D on it | AC3's words; unchanged. open: OQ1 | PRD-001: Rule 15, row 9, D39; illustrative: guide D |
| E5 | AC4 | E1's departure; guide E's glacier award expires Friday 19 March 2027 | The office names guide E on it | AC4's words; unchanged. open: OQ1 | PRD-001: Rule 15, row 9, D40; illustrative: the expiry date |
| E6 | AC4 | E1's departure; guide E's glacier award expires Sunday 21 March 2027 | The office names guide E on it | Guide E named: the award runs past 13:00 on 20 March. open: OQ1 | PRD-001: Rule 15, D40; illustrative: the expiry date |
| E7 | AC5 | The glacier walk, with E1's departure still to come, naming guide A | The office edits the trip's activity to rock climbing | AC5's words; the trip unchanged | PRD-001: Rule 15, D41; copied: the trip, from E1; illustrative: the new activity |
| E8 | AC6 | E7's trip, its only departure naming a guide, E1's, ended at 13:00 on 20 March 2027 | The office edits the activity on Monday 22 March 2027 | Saved | PRD-001: Rule 15, D41; copied: the end, from E1; illustrative: the edit's date |

Edges: an award expiring the day before at E5, the day after at E6; a departure still to come at E7, ended at E8; a closed departure at E3.

The office names guide C, qualified for rock climbing, on a glacier walk: refused with AC2's words, and guide A stays named (E2).

## Out of scope

| Thing | Hands off | Where it went |
|---|---|---|
| What lifts a leaving's close | Rule 11, second sentence | STORY-013; kept: none |
| Closing or reopening by hand | Who may change it, row 10 | STORY-014; kept: none |
| A lapse found at the yearly check | Open questions, Q11, its Blocks cell, the lapse | not planned: it "comes back to Sam Rivera with the answer" (Q11); kept: none |
| An outfitter account joining the pilot | Dependencies, Waypoint's sign-up records; D36 | not planned: a gate on Order 4 that Sam Rivera checks; kept: none |

## Constraints

| Id | Quoted whole | Story's own |
|---|---|---|
| Rule 15 | “On an outfitter account, a guide can be named on a departure only if their qualification, as Waypoint checks it at sign-up and every year, covers the trip's activity; a guide with no qualification on record is refused as a mismatch is, with its own reason (PRD-001 D39), and, if the sign-up records hold when each award expires, so is a guide whose award expires before the departure ends (PRD-001 D40). On an outfitter account, a trip's activity cannot be edited while any of its departures that has not ended names a guide; the editor sees "..." and the trip stays as it was (PRD-001 D41). A tester who names a guide whose qualification covers another activity finds the departure unchanged and the office told why (PRD-001 D18; open: Q11); a tester who names a guide with no qualification on record finds the same, with that reason (PRD-001 D39); a tester who edits the activity of a trip one of whose departures that has not ended names a guide finds the trip unchanged (PRD-001 D41); and a tester who edits the activity of a trip whose departures that name a guide have all ended finds the edit saved (PRD-001 D41).” | Home: STORY-022; Words: AC5 |
| Who may change it, row 9 | “Change the guide named on an outfitter departure / the outfitter account, by whoever holds its login (PRD-001 D15) / the guides named on the departure / A guide on the account who tries sees "..." and the departure stays as it was. An office that names a guide whose qualification does not cover the trip's activity sees "..." and the departure stays as it was (rule 15, PRD-001 D18; open: Q11). An office that names a guide with no qualification on record sees "..." and the departure stays as it was (rule 15, PRD-001 D39; open: Q11). If the sign-up records hold expiry, an office that names a guide whose award expires before the departure ends sees "..." and the departure stays as it was (rule 15, PRD-001 D40; open: Q11)” | Home: STORY-022; Words: AC1 to AC4 |
| DEC-017, Check date | “2027-02-26: the two pilot outfitters' answers under PRD-001 Q10, whether their guides have logins, which decides who meets the refusal.” | the Q10 tag on AC1 and E1 |

## Open questions

| OQ | Label | Question |
|---|---|---|
| OQ1 | owner call by 2027-02-26 (date: Q11's) | PRD-001 Q11: "Does Waypoint's sign-up record hold, for each guide, which activities their qualification covers, at the level trips are sold (such as multi-pitch, glacier or winter), and when each award expires; does every guide on the two pilot outfitter accounts have a qualification on record; what does the yearly check do today when it finds a lapsed qualification or lapsed insurance; and which departures on the two pilot outfitter accounts already name a guide, and would rule 15 refuse any of those guides?" Its Blocks cell: "Rule 15 and row 9 of who may change it; Order 4, since no outfitter account joins the pilot until rule 15's check can run or Sam Rivera decides D18 again in writing (PRD-001 D36); if the records do not hold the activities, the check cannot run and D18 comes back to Sam Rivera; if they hold no expiry, D40's refusal cannot run; whether a lapse found at the yearly check closes that guide's outfitter departures, as rule 11 closes a leaver's, comes back to Sam Rivera with the answer (PRD-001 D39, D40); the office names another guide on any listed departure whose guide rule 15 would refuse, and an account with such a name left on it does not join the pilot (PRD-001 D36)". |
| held in STORY-012 OQ1 | none | PRD-001 Q10 |

## Links

- PRD-001: `prds/PRD-001-guide-calendar-sync.md`
- Rule 15
- Who may change it, row 9
- Decisions D15, D18, D39, D40 and D41
- Open questions Q10 and Q11
- Order 4
- Grill record: `prds/PRD-001-grill.md`, sessions 3 and 4
- Decision record: `decisions/DEC-017-office-names-the-guide.md`, Check date
- blocked by STORY-013, for E3 only

## Build brief (for engineers and coding agents)

The story above outranks this brief wherever the two differ.

**Terms**

- Qualification: “A guiding award that lets a guide lead a given activity, such as a mountain guide or sea kayak leader award. Checked with insurance at sign-up and every year.” (context/glossary.md)
- Outfitter: “A business with two or more guides, listing under one account. May have an office manager who handles bookings.” (context/glossary.md)
- Named on a departure: as row 9 uses it (PRD-001 D15)

**Must hold**

- AC1, E1: row 9; D15; DEC-017, Check date; open: Q10
- AC2, E2, E3: Rule 15; row 9; D18; open: OQ1, Q10
- AC3, E4: Rule 15; row 9; D39; open: OQ1
- AC4, E5, E6: Rule 15; row 9; D40; open: OQ1
- AC5, E7: Rule 15; D41
- AC6, E8: Rule 15; D41

**Where it lives**

not read from the code: the builder names it. The workspace names no repository.

**Seams**

seam not read from the code: the builder names it.

**First tests**

| Level | Name | Protects | Must reject | Leaves open |
|---|---|---|---|---|
| Unit | STORY-022 AC1: a guide cannot change the guide named | AC1, E1 | The departure changed, or other words | Q10: whether guides have a login of their own |
| Unit | STORY-022 AC2: a guide qualified for another activity cannot be named | AC2, E2, E3 | Guide C named, E3's closure lifted, or other words | Whether the sign-up record holds the activities (OQ1) |
| Unit | STORY-022 AC3: a guide with no qualification on record cannot be named | AC3, E4 | Guide D named, or AC2's words in place of AC3's | OQ1 |
| Unit | STORY-022 AC4: an award that expires before the departure ends is refused | AC4, E5, E6 | Guide E named at E5, or refused at E6 | Whether the records hold expiry (OQ1): if not, AC4 drops |
| Unit | STORY-022 AC5: a trip's activity holds while a departure still to come names a guide | AC5, AC6, E7, E8 | E7's edit saved, or E8's refused | none |
| End to end | STORY-022 AC2: the office tries to name an unqualified test guide and sees why | AC2, E2 | A test guide named, or no reason shown | OQ1; Q10 |

**Test data**

Unit tests make their data inside the test from the examples table. The workspace names no test account, so the builder names one for the end-to-end test; using no guide's real qualification record is this story's own test-data choice.

**Approvals**

Sam Rivera, the story owner, signs the tests off before building starts. The workspace names no tester, so the owner signs alone.

**Done**

Every test named above passes in the build checks, the owner signs off, both builder rules in the build brief standard hold, and OQ1's answer is in AC2 to AC4: if the records hold no expiry, AC4 is dropped. Then the hand-off note.

**Hands off**

- STORY-013: Rule 11, second sentence
- STORY-014: row 10
````


## STORY-023, new (`stories/STORY-023-show-the-office-whom-to-tell-after-a-guide-leaves.md`)

The whole file:

````markdown
---
id: STORY-023
type: story
title: Show the office whom to tell after a guide leaves
status: draft
station: stories
owner: Sam Rivera
links: [PRD-001, STORY-009, STORY-013]
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, context/glossary.md]
updated: 2026-12-22
graded: none
light: amber
---

# Show the office whom to tell after a guide leaves

## Story

As PER-002, the outfitter's booking manager, I want the bookings and held seats on a leaver's departures listed by deadline, with a dated mark for each traveller I have told, so that every traveller hears of the leaving, and of the new guide, before money or a hold runs out.

Size: M. Watch: yes, a test leaving lists the departure's bookings in deadline order, each with a told mark the office can set. Stop: yes, the office knows whom to tell and whom it has told. Five days: yes, about four, on STORY-009 and STORY-013. One session: yes, it loads what Links lists.

## Problem

After a leaving, Waypoint "does not tell the traveller it was held for: the office does" (PRD-001: Rule 11). [E: prds/PRD-001-guide-calendar-sync.md] With no order and no record of who was told, a traveller can reach a balance date, or the end of a hold, with no word. [I]

## Acceptance criteria

- [ ] @STORY-023 @AC1 Given a departure closed under rule 11 with bookings and held seats, When the office opens its list, Then they show "in order of whichever deadline comes first, a hold's end or a balance date, with the deadline on each row". (PRD-001: Rule 11, third sentence; Rule 17, first sentence; D9; D38) open: Q10
- [ ] @STORY-023 @AC2 Given a checkout started before that close and completed after it, When the office opens its list, Then the booking shows as a clash, "marked as made after the close". (PRD-001: Rule 11, second sentence; D35) open: OQ1, Q10
- [ ] @STORY-023 @AC3 Given a booking on such a departure, When the office tells that traveller the guide has left, and again when it names a guide, Then it marks the booking "as told on its list, with the date, each time". (PRD-001: Rule 17, first sentence; D38; D44) open: Q10
- [ ] @STORY-023 @AC4 Given such a departure, When the office names a guide, Then the list asks it to tell each booked traveller again, those "whose bookings were made after the close" among them, and "each traveller whose seat was held before the close and whose hold still runs", and lets it mark that held seat as told, with the date. (PRD-001: Rule 11, third sentence; Rule 17, first sentence; D35; D44; D56) open: STORY-013 OQ3, Q10
- [ ] @STORY-023 @AC5 Given a held seat marked as told, When that traveller pays for it, Then the booking keeps the held seat's mark. (PRD-001: Rule 17, first sentence; D55; D56) open: STORY-013 OQ3
- [ ] @STORY-023 @AC6 Given such a departure still closed, with the reminder after two working days sent, When it is a week before its first balance date, Then "the reminder after two working days repeats each working day" from then. (PRD-001: Rule 17, first sentence; Rule 10; D43) open: STORY-009 OQ1, STORY-013 OQ1, Q10

## Examples

| ID | AC | Given | When | Then | Source |
|---|---|---|---|---|---|
| E1 | AC1 | Departure Wednesday 19 May 2027, 09:00 start, 4-hour trip, naming guide A only; traveller T1 booked, balance due Wednesday 5 May 2027; a seat held for traveller T2 at 11:00 on Sunday 18 April 2027; guide A's leaving recorded at 10:00 on Monday 19 April 2027 (STORY-013) | The office opens its list | T2's held seat first, with Tuesday 20 April 2027, 11:00; then T1's booking, with Wednesday 5 May 2027. open: Q10 | PRD-001: Rules 11 and 17, D38; glossary, Balance and Hold; illustrative: the dates, the times and the travellers; calculated: 19 May 2027 less 14 days = 5 May 2027; 11:00 on 18 April + 48 hours = 11:00 on 20 April |
| E2 | AC2 | E1's departure; traveller T3's checkout started at 09:58 on 19 April 2027 and completed at 10:03 | The office opens its list | T3's booking shows as a clash, marked as made after the close. open: OQ1, Q10 | PRD-001: Rule 11, D22, D35; copied: E1's departure and the leaving's time; illustrative: the checkout times |
| E3 | AC3 | E1's booking for T1 | The office tells T1 that guide A has left, on Tuesday 20 April 2027 | T1's booking marked told, 20 April 2027. open: Q10 | PRD-001: Rule 17, D38, D44; copied: T1, from E1; illustrative: the date |
| E4 | AC4 | E1 to E3; T2's hold still runs | The office names guide B at 09:00 on Tuesday 20 April 2027 | The list asks the office to tell T1 and T3 again, and T2; the office marks T2's held seat told, 20 April 2027. open: STORY-013 OQ3, Q10 | PRD-001: Rules 11 and 17, D35, D44, D56; copied: the travellers and the hold, from E1 to E3; illustrative: the naming's time |
| E5 | AC5 | E4's held seat, marked told on 20 April 2027 | T2 pays for it at 10:30 that day, before the hold ends at 11:00 | T2's booking keeps the mark of 20 April 2027. open: STORY-013 OQ3 | PRD-001: Rule 17, D55, D56; copied: the mark and the hold's end, from E1 and E4; illustrative: the payment's time |
| E6 | AC6 | E1's departure, still closed, no guide named | The working days pass from the leaving | Reminded on Wednesday 21 April 2027, then each working day from Wednesday 28 April 2027. open: STORY-009 OQ1, STORY-013 OQ1, Q10 | PRD-001: Rules 10 and 17, D43; copied: the leaving and the balance date, from E1; calculated: two working days, Tuesday 20 and Wednesday 21 April, counted Monday to Friday from the recording (STORY-009 OQ1, STORY-013 OQ1); 5 May 2027 less 7 days = 28 April 2027 |

Edges: a hold ending before a balance at E1; a checkout across the close E2; the second telling E4; a held seat paid after the naming E5; the daily reminder from a week before the balance E6.

Guide A leaves a month before a May departure: the office sees T2's hold, ending the next day, above T1's balance, and marks each traveller as it tells them (E1, E3).

## Out of scope

| Thing | Hands off | Where it went |
|---|---|---|
| What closes and what lifts the close | Rule 11, first and second sentences | STORY-013; kept: the second sentence's mark after the close, and the third sentence (AC1, AC2, AC4) |
| Recording a leaving | Rule 11, fourth and fifth sentences | STORY-018; kept: none |
| Telling the travellers | Rule 11, second sentence, the office's telling | not planned: the office tells them, outside Waypoint; kept: none |
| The reminder itself | Rule 10 | STORY-009; kept: by id (AC6, E6) |
| Support's alerts and refunds | Rule 17, second to sixth sentences | STORY-024; kept: the first sentence (AC1, AC3 to AC6) |

## Constraints

| Id | Quoted whole | Story's own |
|---|---|---|
| Rule 17 | “When rule 11 closes a departure that has bookings, the office's list shows those bookings with the departure's held seats, in order of whichever deadline comes first, a hold's end or a balance date, with the deadline on each row, and asks the office to tell each booked traveller that the guide has left, and to tell them again when it names a guide, marking the booking as told on its list, with the date, each time (PRD-001 D38, D44); when it names a guide, it also tells each traveller whose seat was held before the close and whose hold still runs, and marks the held seat as told, with the date, a mark the booking keeps if that traveller pays for the seat (PRD-001 D55, D56); the reminder after two working days repeats each working day from a week before the first balance date (PRD-001 D43). If no guide is named three working days before a balance on such a departure falls due, support is alerted: it reads a booking with no mark as not told and tells that traveller, and holds that balance where it can, or refunds it and charges it again only once a guide is named and either that traveller's week to cancel, set out below, has ended or the traveller says they are going (PRD-001 D43, D44, D49). A traveller who cancels a booking on such a departure before a guide is named gets a full refund of what they paid Waypoint on request, whoever cancels, as for a weather cancellation: during the pilot through a line in support's guidance, and after it through a rule in the refund logic (PRD-001 D45). Once the office names a new guide on such a departure, a booked traveller who cancels within seven days of being told of the new guide, as the mark's date shows, and before the departure starts, gets a full refund of what they paid Waypoint on request, not cut short by the balance date, and a balance charged inside those seven days is refunded too; support reads a booking whose mark is older than the naming as not told of the new guide, tells that traveller and marks it: during the pilot through support's guidance, and after it through the refund logic (PRD-001 D49); a traveller who pays for a held seat after the naming (PRD-001 D55) gets the same seven days, from being told or from paying, whichever comes later (PRD-001 D56). Seven days before such a departure starts, if no guide is named, support asks the office to name one or to cancel with a full refund (PRD-001 D46); whether the payout run skips a departure still closed under rule 11 at its start is decided with Q14 (open: Q14). During the pilot, none of these steps changes the payment flow (PRD-001 D6; open: Q15).” | first sentence (AC1, AC3 to AC6); Home: STORY-023; the rest: STORY-024 |
| Rule 11 | “When a guide leaves an outfitter account, their feed on that account is removed, any company feed tied to them is untied, and every busy time held for them is deleted, as rule 7 does. A departure that still names that guide closes to new bookings until the office names another guide in that guide's place, and only that lifts the close (PRD-001 D41); a checkout already started when it closes completes and its booking stands, with no new notice to the office (PRD-001 D22), and shows on the office's list as a clash, marked as made after the close (PRD-001 D35), and paying for a seat held before it closes is a new booking, which the closed departure refuses, while the held seat shows on the office's list as a clash and Waypoint does not tell the traveller it was held for: the office does (PRD-001 D21, D38); a seat held before it closes whose 48 hours have not run out when another guide is named can be paid for, as a new booking on an open departure (PRD-001 D55). The office's list shows it as closed for that reason, orders its held seats and bookings by whichever deadline comes first, a hold's end or a balance date, with the deadline on each row, and asks the office to tell the travellers whose bookings were made after the close when it names a guide, and the reminder after two working days covers it too (PRD-001 D9, D12, D35, D38, D44). Either the guide, from their own login, or the office records that the guide has left. When the office records it, the guide is sent a message saying so and who recorded it; when the guide records it, the office is sent a message at once, with the departures it closed and the bookings on them (PRD-001 D13, D48; open: Q10).” | second sentence's mark after the close (AC2) and third sentence (AC1, AC4); Home: STORY-013 |
| Rule 10 | “On an outfitter account, no feed is read until the office has seen the list of departures it has not chosen for. A guide whose feed is waiting sees: "Your office needs to check its departures before Waypoint reads your calendar. We have asked them." The office is reminded after two working days (PRD-001 D5).” | Home: STORY-009 (AC6) |

## Open questions

| OQ | Label | Question |
|---|---|---|
| OQ1 | owner call by 2027-02-26 (date: Q12's) | PRD-001 Q12: "Do Waypoint's booking records keep when each departure closed, by a read, by an edit to it, by the office's switch to close or by a guide's leaving?" Its Blocks cell names "the mark on the office's list for a booking made after a leaving's close (PRD-001 D35); if the records do not keep it, it is built before the pilot". |
| held in STORY-012 OQ1 | none | PRD-001 Q10 |
| held in STORY-009 OQ1 | none | How two working days are counted |
| held in STORY-013 OQ1 | none | When a leaving's two working days start |
| held in STORY-013 OQ3 | none | PRD-001 Q13 |
| held in STORY-024 OQ2 | none | PRD-001 Q14 |
| held in STORY-024 OQ3 | none | PRD-001 Q15 |

## Links

- PRD-001: `prds/PRD-001-guide-calendar-sync.md`
- Rules 10, 11 and 17
- Decisions D9, D22, D35, D38, D43, D44, D55 and D56
- Open questions Q10, Q12, Q13, Q14 and Q15
- Order 2
- Grill record: `prds/PRD-001-grill.md`, sessions 4 and 6
- blocked by STORY-009 and STORY-013

## Build brief (for engineers and coding agents)

The story above outranks this brief wherever the two differ.

**Terms**

- Hold: “A seat a guide reserves for a named traveller without payment. Ends after 48 hours with no reminder to anyone.” (context/glossary.md)
- Balance: “The rest of the fare. Charged 14 days before departure by default. Guides can move the due date on multi-day trips.” (context/glossary.md)
- Told mark: Rule 17's mark "as told on its list, with the date", on a booking or a held seat

**Must hold**

- AC1, E1: Rule 11; Rule 17; D9; D38; open: Q10
- AC2, E2: Rule 11; D22; D35; open: OQ1, Q10
- AC3, E3: Rule 17; D38; D44; open: Q10
- AC4, E4: Rule 11; Rule 17; D35; D44; D56; open: STORY-013 OQ3, Q10
- AC5, E5: Rule 17; D55; D56; open: STORY-013 OQ3
- AC6, E6: Rule 17; Rule 10; D43; open: STORY-009 OQ1, STORY-013 OQ1, Q10

**Where it lives**

not read from the code: the builder names it. The workspace names no repository.

**Seams**

seam not read from the code: the builder names it.

**First tests**

| Level | Name | Protects | Must reject | Leaves open |
|---|---|---|---|---|
| Unit | STORY-023 AC1: the list orders by the first deadline and shows it | AC1, E1 | T1 above T2, or a row with no deadline | Q10 |
| Unit | STORY-023 AC2: a booking made after the close is marked so | AC2, E2 | T3's booking unmarked, or not a clash | Whether the records keep when a departure closed (OQ1) |
| Unit | STORY-023 AC3: each telling is marked with its date, a held seat's included, and a payment keeps it | AC3, AC4, AC5, E3 to E5 | A mark with no date, a second telling that overwrites the first, T2 missing from E4's ask, or E5's booking without the mark | Q13, through STORY-013 OQ3 |
| Integration | STORY-023 AC6: the reminder repeats each working day from a week before the first balance | AC6, E6 | No reminder on 28 April, or a working day missed after it | The counting (STORY-009 OQ1) and the start (STORY-013 OQ1) |
| End to end | STORY-023 AC1: the office records a test guide's leaving, sees the list by deadline and marks a test traveller told | AC1, AC3, E1, E3 | A row out of order, or a mark not kept | Q10 |

**Test data**

Unit and integration tests make their data inside the test from the examples table. The workspace names no test account, so the builder names one for the end-to-end test; using no real traveller's booking is this story's own test-data choice.

**Approvals**

Sam Rivera, the story owner, signs the tests off before building starts. The workspace names no tester, so the owner signs alone.

**Done**

Every test named above passes in the build checks, the owner signs off, both builder rules in the build brief standard hold, and OQ1's answer is in AC2: if the records do not keep when a departure closed, that record is built first. Then the hand-off note.

**Hands off**

- STORY-013: Rule 11, first and second sentences
- STORY-018: Rule 11, fourth and fifth sentences
- STORY-009: Rule 10
- STORY-024: Rule 17, second to sixth sentences
````


## STORY-024, new (`stories/STORY-024-alert-support-before-a-guideless-departures-balance-or-start.md`)

The whole file:

````markdown
---
id: STORY-024
type: story
title: Alert support before a guideless departure's balance or start
status: draft
station: stories
owner: Sam Rivera
links: [PRD-001, STORY-023]
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, context/glossary.md]
updated: 2026-12-22
graded: none
light: amber
---

# Alert support before a guideless departure's balance or start

## Story

As a support agent, who handles traveller tickets (not a panel persona; PRD-001: Users), I want an alert when a departure a guide's leaving closed still has no guide named before a balance falls due or before it starts, with the told marks to hand, so that I reach each traveller in time.

Size: S. Watch: yes, a test departure with no guide named raises the alert on the day it falls. Stop: yes, support hears in time to act. Five days: yes, about two, on STORY-023. One session: yes, it loads what Links lists.

## Problem

"Support agents handle traveller tickets" (PRD-001: Users). [E: prds/PRD-001-guide-calendar-sync.md] If the office names no guide, a balance can be charged, or a start date can come, for a departure nobody will lead, and support hears of it only from the traveller. [I]

## Acceptance criteria

- [ ] @STORY-024 @AC1 Given a departure closed under rule 11 that has bookings and no guide named, When it is "three working days before a balance on such a departure falls due", Then "support is alerted". (PRD-001: Rule 17, second sentence; D43) open: OQ1, OQ3, STORY-009 OQ1
- [ ] @STORY-024 @AC2 Given that alert, When support opens it, Then it shows each booking on the departure with its told marks and their dates, or none, so that support "reads a booking with no mark as not told". (PRD-001: Rule 17, second sentence; D44) open: OQ1
- [ ] @STORY-024 @AC3 Given a departure on which the office named a guide after a leaving, When support looks at a booking on it, Then it sees the date the guide was named beside the booking's marks, so that support "reads a booking whose mark is older than the naming as not told of the new guide". (PRD-001: Rule 17, fourth sentence; D49)
- [ ] @STORY-024 @AC4 Given a departure closed under rule 11 with no guide named, When it is "Seven days before such a departure starts", Then support is alerted to ask the office "to name one or to cancel with a full refund". (PRD-001: Rule 17, fifth sentence; D46) open: OQ1, OQ2
- [ ] @STORY-024 @AC5 Given such a departure, When the office names a guide before either alert falls due, Then neither alert goes. (PRD-001: Rule 17, second and fifth sentences) open: OQ1

## Examples

| ID | AC | Given | When | Then | Source |
|---|---|---|---|---|---|
| E1 | AC1 | Departure Wednesday 19 May 2027, closed by guide A's leaving on Monday 19 April 2027; traveller T1 booked, balance due Wednesday 5 May 2027; no guide named | Friday 30 April 2027 comes | Support is alerted. open: OQ1, OQ3, STORY-009 OQ1 | PRD-001: Rule 17, D43; illustrative: the dates and the traveller; calculated: 19 May 2027 less 14 days = 5 May 2027; three working days before, counted Monday to Friday (STORY-009 OQ1): 4, 3 May and 30 April |
| E2 | AC2 | E1's alert; T1's booking marked told on Tuesday 20 April 2027; traveller T4's booking with no mark | Support opens the alert | T1 with the mark of 20 April 2027; T4 with none. open: OQ1 | PRD-001: Rule 17, D44; copied: E1's departure; illustrative: T4 and the mark's date |
| E3 | AC3 | E1's departure; the office names guide B on Monday 3 May 2027; T1's only mark dated 20 April 2027 | Support looks at T1's booking | 3 May 2027 shown beside the mark of 20 April 2027 | PRD-001: Rule 17, D49; copied: T1's mark, from E2; illustrative: the naming's date |
| E4 | AC4 | E1's departure, no guide named | Wednesday 12 May 2027 comes | Support is alerted to ask the office to name a guide or cancel. open: OQ1, OQ2 | PRD-001: Rule 17, D46; copied: E1's departure; calculated: 19 May 2027 less 7 days = 12 May 2027 |
| E5 | AC5 | E1's departure | The office names guide B on Wednesday 28 April 2027 | No alert on 30 April or 12 May. open: OQ1 | PRD-001: Rule 17; copied: the dates, from E1 and E4; illustrative: the naming's date |

Edges: the balance alert E1, the start alert E4; a mark and no mark E2; a mark older than the naming E3; a naming before both E5.

T1's balance falls due on 5 May with no guide named: support is alerted on 30 April and sees that T4 has not been told (E1, E2).

## Out of scope

| Thing | Hands off | Where it went |
|---|---|---|
| The list and its marks | Rule 17, first sentence | STORY-023; kept: none |
| Holding, refunding and charging a balance again, and full refunds | Rule 17, the second sentence's last clause, and the third and fourth sentences' refund lines | not planned: during the pilot "through support's guidance" (Dependencies, Support's guidance and alerts after a leaving); kept: none |
| Whether the payout run skips a departure | Rule 17, fifth sentence, its last clause | not planned: waits on Q14 (OQ2); kept: none |
| Telling the travellers | Rule 17, second and fourth sentences, support's telling | not planned: support tells them, outside Waypoint; kept: none |

## Constraints

| Id | Quoted whole | Story's own |
|---|---|---|
| Rule 17 | “When rule 11 closes a departure that has bookings, the office's list shows those bookings with the departure's held seats, in order of whichever deadline comes first, a hold's end or a balance date, with the deadline on each row, and asks the office to tell each booked traveller that the guide has left, and to tell them again when it names a guide, marking the booking as told on its list, with the date, each time (PRD-001 D38, D44); when it names a guide, it also tells each traveller whose seat was held before the close and whose hold still runs, and marks the held seat as told, with the date, a mark the booking keeps if that traveller pays for the seat (PRD-001 D55, D56); the reminder after two working days repeats each working day from a week before the first balance date (PRD-001 D43). If no guide is named three working days before a balance on such a departure falls due, support is alerted: it reads a booking with no mark as not told and tells that traveller, and holds that balance where it can, or refunds it and charges it again only once a guide is named and either that traveller's week to cancel, set out below, has ended or the traveller says they are going (PRD-001 D43, D44, D49). A traveller who cancels a booking on such a departure before a guide is named gets a full refund of what they paid Waypoint on request, whoever cancels, as for a weather cancellation: during the pilot through a line in support's guidance, and after it through a rule in the refund logic (PRD-001 D45). Once the office names a new guide on such a departure, a booked traveller who cancels within seven days of being told of the new guide, as the mark's date shows, and before the departure starts, gets a full refund of what they paid Waypoint on request, not cut short by the balance date, and a balance charged inside those seven days is refunded too; support reads a booking whose mark is older than the naming as not told of the new guide, tells that traveller and marks it: during the pilot through support's guidance, and after it through the refund logic (PRD-001 D49); a traveller who pays for a held seat after the naming (PRD-001 D55) gets the same seven days, from being told or from paying, whichever comes later (PRD-001 D56). Seven days before such a departure starts, if no guide is named, support asks the office to name one or to cancel with a full refund (PRD-001 D46); whether the payout run skips a departure still closed under rule 11 at its start is decided with Q14 (open: Q14). During the pilot, none of these steps changes the payment flow (PRD-001 D6; open: Q15).” | second, fourth and fifth sentences (AC1 to AC5); Home: STORY-023 |
| Users, the roles line | “Support agents handle traveller tickets.” | the persona (Story, Problem) |
| Dependencies, Support's guidance and alerts after a leaving | “the alert before a balance date and seven days before a start, the told mark it reads, on bookings and on held seats (PRD-001 D56), and the lines on a full refund before a guide is named and within seven days of being told of a new one (rule 17, PRD-001 D43 to D46, D49, D56).” | why OQ1 asks |

## Open questions

| OQ | Label | Question |
|---|---|---|
| OQ1 | owner call by 2027-02-26 (date: the story's own, before any build) | Dependencies lists the alerts among "Support's guidance and alerts after a leaving", beside the guidance lines that are not built. Is the alert raised by Waypoint, as this story reads it, or by support's own process? If by support's, the alerts drop from the build and only the marks support reads stay. |
| OQ2 | owner call by 2027-02-26 (date: Q14's) | PRD-001 Q14: "Where does the payout on an outfitter departure go: to the guide named on it, to the outfitter account, or elsewhere; and what does the payout run read, so that it can skip a departure still closed under rule 11 at its start?" |
| OQ3 | owner call by 2027-02-26 (date: Q15's) | PRD-001 Q15: "Where does a traveller's balance sit between its charge and the payout: in the client money account, as deposits do, or elsewhere?" |
| held in STORY-009 OQ1 | none | How working days are counted |

## Links

- PRD-001: `prds/PRD-001-guide-calendar-sync.md`
- Users
- Rule 17
- Dependencies: support's guidance and alerts after a leaving
- Decisions D43, D44, D46 and D49
- Open questions Q14 and Q15
- Order 2
- Grill record: `prds/PRD-001-grill.md`, session 4
- blocked by STORY-023

## Build brief (for engineers and coding agents)

The story above outranks this brief wherever the two differ.

**Terms**

- Balance: “The rest of the fare. Charged 14 days before departure by default. Guides can move the due date on multi-day trips.” (context/glossary.md)
- Told mark: STORY-023's term for Rule 17's mark "as told on its list, with the date"
- Naming: the office naming a guide on a departure closed under rule 11

**Must hold**

- AC1, E1: Rule 17; D43; open: OQ1, OQ3, STORY-009 OQ1
- AC2, E2: Rule 17; D44; open: OQ1
- AC3, E3: Rule 17; D49
- AC4, E4: Rule 17; D46; open: OQ1, OQ2
- AC5, E5: Rule 17; open: OQ1

**Where it lives**

not read from the code: the builder names it. The workspace names no repository.

**Seams**

seam not read from the code: the builder names it.

**First tests**

| Level | Name | Protects | Must reject | Leaves open |
|---|---|---|---|---|
| Unit | STORY-024 AC1: the balance alert falls three working days before | AC1, AC5, E1, E5 | No alert on 30 April for E1, or one for E5 | OQ1; the counting (STORY-009 OQ1) |
| Unit | STORY-024 AC4: the start alert falls seven days before | AC4, AC5, E4, E5 | No alert on 12 May for E4, or one for E5 | OQ1; the payout (OQ2) |
| Integration | STORY-024 AC2: the alert and the booking show the marks and the naming date | AC2, AC3, E2, E3 | A mark or its date missing, or no naming date beside T1's mark | OQ1 |

**Test data**

Unit and integration tests make their data inside the test from the examples table. Using no real traveller's booking is this story's own test-data choice.

**Approvals**

Sam Rivera, the story owner, signs the tests off before building starts. The workspace names no tester, so the owner signs alone.

**Done**

Every test named above passes in the build checks, the owner signs off, both builder rules in the build brief standard hold, and OQ1 is answered: if the alerts are support's own, AC1, AC4 and AC5 drop; OQ2's answer is in AC4's tags and OQ3's in AC1's: if the balance sits outside client money, it is held in the payment flow before any pilot (Q15). Then the hand-off note.

**Hands off**

- STORY-023: Rule 17, first sentence
````

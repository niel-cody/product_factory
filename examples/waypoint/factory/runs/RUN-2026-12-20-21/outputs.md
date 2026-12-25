# Outputs of RUN-2026-12-20-21

## Outputs
~~Drafts only: nothing in `stories/` is changed yet.~~ Applied as Sam Rivera's own edits, 2026-12-20: "Yes to all of them exactly as drafted. Drop 'payment screens, untouched' from STORY-004 and STORY-016. Tag STORY-014 AC8 and E11 with STORY-006 OQ1 and OQ2." The 12 stories changed match the tried copy line for line; `check-set.mjs` prints "clean" and `count-words.mjs` exits 0 on them. Each draft below shows the lines before and after. They cover the grade's ten minors, the set check's 3 items (the same lines as findings 1, 2 and 5), and what the two sweeps found: one more tentative row (STORY-019 AC1) and Leaves open cells in seven more stories, plus STORY-014 AC7 and AC8. They touch 12 stories: STORY-001, 002, 004, 006, 007, 008, 009, 012, 014, 015, 016 and 019. All of them were tried together on a copy of the stories: `check-set.mjs` prints "clean" (3 items before), `count-words.mjs` exits 0 (STORY-014 400 words, STORY-019 398), every rule and row a story cites is in its Links, and no line holds an em dash.

## Drafts for your edits
### 1. An [E] path cited but not in the sources (findings 1 and 2; the set check)
The Scope row both stories quote carries `[E: signals/2026-12-14-double-booking-cause-review.md]`. The file exists; each story's sources gain it.

STORY-008, before:
```text
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, context/glossary.md]
```
After:
```text
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, context/glossary.md, signals/2026-12-14-double-booking-cause-review.md]
```

STORY-012, before:
```text
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, context/glossary.md, decisions/DEC-020-prd-001-story-rulings.md]
```
After:
```text
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, context/glossary.md, decisions/DEC-020-prd-001-story-rulings.md, signals/2026-12-14-double-booking-cause-review.md]
```

### 2. STORY-001: a tentative row with no tag for Q3 (finding 3)
AC4 and E9 rest on a time marked tentative, which Q3 holds ("whether each kind of feed marks tentative times in a form the read can use"). Both gain `open: STORY-006 OQ1`; the story lists Q3 as held in STORY-006 OQ1, in its Open questions, Links and AC4's Must hold line.

STORY-001, before:
```text
- [ ] @STORY-001 @AC4 Given events with titles, descriptions, locations and attendees, some marked tentative, When the feed is read, Then Waypoint "stores only the start and end of each busy time from a feed, and whether the feed marks it tentative", and the rest is in nothing "Waypoint stores, shows or exports". (PRD-001: Rule 1; Scope, Read busy and free times only) open: OQ1
```
After:
```text
- [ ] @STORY-001 @AC4 Given events with titles, descriptions, locations and attendees, some marked tentative, When the feed is read, Then Waypoint "stores only the start and end of each busy time from a feed, and whether the feed marks it tentative", and the rest is in nothing "Waypoint stores, shows or exports". (PRD-001: Rule 1; Scope, Read busy and free times only) open: OQ1, STORY-006 OQ1
```

Then, before:
```text
| E9 | AC4 | An event 11:00 to 12:00 marked tentative | The read | 11:00 and 12:00 stored as a busy time, marked tentative. open: OQ1 | PRD-001: Rule 1; illustrative: the times |
```
After:
```text
| E9 | AC4 | An event 11:00 to 12:00 marked tentative | The read | 11:00 and 12:00 stored as a busy time, marked tentative. open: OQ1, STORY-006 OQ1 | PRD-001: Rule 1; illustrative: the times |
```

Then, before:
(none: a new line)
After:
```text
| held in STORY-006 OQ1 | none | PRD-001 Q3 |
```

Then, before:
```text
- Open question Q2, asked here as OQ1; Q10, held in STORY-012 OQ1
```
After:
```text
- Open question Q2, asked here as OQ1; Q3, held in STORY-006 OQ1; Q10, held in STORY-012 OQ1
```

Then, before:
```text
- AC4, E5, E9: Rule 1; Scope, Read busy and free times only; open: OQ1
```
After:
```text
- AC4, E5, E9: Rule 1; Scope, Read busy and free times only; open: OQ1; AC4, E9, open: STORY-006 OQ1
```

### 3. STORY-014: Q3, the duplicate screen words, and the notice's words (findings 4 and 5; the set check; the sweep)
- Finding 4: AC7 and E10 rest on the tentative time; both gain `STORY-006 OQ1`, with a held-in row.
- Finding 5 and the set check: AC7 no longer quotes "Only your office can reopen this departure."; it reads "row 10's words (as AC2 quotes them; ...)". AC2 keeps the quote.
- Sweep: AC8 and E11 rest on the failed-read notice. How long before a broken feed is reported is in Q3 (STORY-006 OQ1), and its words are STORY-006 OQ2, so both gain those two tags, with held-in rows. Links read "Open questions Q3 and Q10".

STORY-014, before:
```text
- [ ] @STORY-014 @AC7 Given an outfitter departure "closed by hand" and by a busy time still in a connected feed (a tentative one included: Rule 5, second sentence), When anyone tries to reopen it, Then the guide whose own feed it is sees "This time is busy in your connected calendar. Change it there and Waypoint opens it at the next read.", the office "This time is busy in the guide's connected calendar. Ask the guide to clear the busy time in their calendar, and Waypoint opens the departure at the next read.", and any other guide (the tied guide included: DEC-020 call 35) row 10's "Only your office can reopen this departure." (for a guide not on it: the story's own reading, beyond DEC-020 call 20); it stays closed until the time "leaves the feed or a read shows it free", and then only the office reopens it. (PRD-001: Rule 5, first and second sentences; Who may change it, rows 4 and 10; Rule 13; Rule 3; DEC-020 calls 9, 20 and 35) open: Q10
- [ ] @STORY-014 @AC8 Given an outfitter departure "closed by hand" and held by a feed that cannot be read (Rule 6), When a guide tries to reopen it, Then the feed's guide sees Rule 5's guide words beside the failed-read notice (DEC-020 calls 17 and 34), other guides see row 10's words, and it stays closed until a read works, then only the office reopens it. (PRD-001: Rule 6, first sentence; Rule 13; Who may change it, row 10; DEC-020 calls 9, 17 and 34) open: Q10
```
After:
```text
- [ ] @STORY-014 @AC7 Given an outfitter departure "closed by hand" and by a busy time still in a connected feed (a tentative one included: Rule 5, second sentence), When anyone tries to reopen it, Then the guide whose own feed it is sees "This time is busy in your connected calendar. Change it there and Waypoint opens it at the next read.", the office "This time is busy in the guide's connected calendar. Ask the guide to clear the busy time in their calendar, and Waypoint opens the departure at the next read.", and any other guide (the tied guide included: DEC-020 call 35) row 10's words (as AC2 quotes them; for a guide not on it: the story's own reading, beyond DEC-020 call 20); it stays closed until the time "leaves the feed or a read shows it free", and then only the office reopens it. (PRD-001: Rule 5, first and second sentences; Who may change it, rows 4 and 10; Rule 13; Rule 3; DEC-020 calls 9, 20 and 35) open: Q10, STORY-006 OQ1
- [ ] @STORY-014 @AC8 Given an outfitter departure "closed by hand" and held by a feed that cannot be read (Rule 6), When a guide tries to reopen it, Then the feed's guide sees Rule 5's guide words beside the failed-read notice (DEC-020 calls 17 and 34), other guides see row 10's words, and it stays closed until a read works, then only the office reopens it. (PRD-001: Rule 6, first sentence; Rule 13; Who may change it, row 10; DEC-020 calls 9, 17 and 34) open: Q10, STORY-006 OQ1, STORY-006 OQ2
```

Then, before:
```text
| E10 | AC7 | E1's departure, closed by hand and also closed by a time marked tentative 10:00 to 11:00 | The office tries to reopen it; later guide A deletes the time | Refused with the office's words in AC7; once the time has left the feed (Rule 5), the office can reopen it. open: Q10 | PRD-001: Rule 5, Rule 13; DEC-020 call 9; illustrative: the times |
| E11 | AC8 | E1's departure, guide B also named, closed by hand; guide A's feed cannot be read | Guide A, then guide B, try to reopen it; then a read works and the office reopens it | Guide A sees Rule 5's words with the failed-read notice; guide B sees row 10's; closed until the read works, then open. open: Q10 | PRD-001: Rule 6, Rule 13, row 10; DEC-020 calls 9, 17 and 34; illustrative: guide B |
```
After:
```text
| E10 | AC7 | E1's departure, closed by hand and also closed by a time marked tentative 10:00 to 11:00 | The office tries to reopen it; later guide A deletes the time | Refused with the office's words in AC7; once the time has left the feed (Rule 5), the office can reopen it. open: Q10, STORY-006 OQ1 | PRD-001: Rule 5, Rule 13; DEC-020 call 9; illustrative: the times |
| E11 | AC8 | E1's departure, guide B also named, closed by hand; guide A's feed cannot be read | Guide A, then guide B, try to reopen it; then a read works and the office reopens it | Guide A sees Rule 5's words with the failed-read notice; guide B sees row 10's; closed until the read works, then open. open: Q10, STORY-006 OQ1, STORY-006 OQ2 | PRD-001: Rule 6, Rule 13, row 10; DEC-020 calls 9, 17 and 34; illustrative: guide B |
```

Then, before:
(none: a new line)
After:
```text
| held in STORY-006 OQ1 | none | PRD-001 Q3 |
| held in STORY-006 OQ2 | none | The words |
```

Then, before:
```text
- Open question Q10
```
After:
```text
- Open questions Q3 and Q10
```

Then, before:
```text
- AC7, E8, E10, E12: Rule 5, first and second sentences; rows 4 and 10; Rule 13; Rule 3; DEC-020 calls 9, 20 and 35; open: Q10
- AC8, E11: Rule 6, first sentence; Rule 13; row 10; DEC-020 calls 9, 17 and 34; open: Q10
```
After:
```text
- AC7, E8, E10, E12: Rule 5, first and second sentences; rows 4 and 10; Rule 13; Rule 3; DEC-020 calls 9, 20 and 35; open: Q10; AC7, E10, open: STORY-006 OQ1
- AC8, E11: Rule 6, first sentence; Rule 13; row 10; DEC-020 calls 9, 17 and 34; open: Q10, STORY-006 OQ1, STORY-006 OQ2
```

### 4. STORY-016 E6 under AC5 too (finding 6)
In E6, guide A is a lead guide whose feed is not the source, which AC5's last sentence covers. Its AC cell adds AC5 and it joins AC5's Must hold line; AC5's test row already names E6.

STORY-016, before:
```text
| E6 | AC1, AC4 | E1's departure and bookings, led by guide A with guide C also named; busy 10:00 to 11:00 on the company feed tied to guide C, none on guide A's | The read | Closed; the office sees the clash; guide C sees the departure and its time, not 10:00 to 11:00; guide A sees only "Busy (connected calendar)". open: STORY-004 OQ1, Q10 | PRD-001: Rule 3, Rule 4, row 5; DEC-020 calls 21 and 26; copied: E1's departure and times; illustrative: guide C |
```
After:
```text
| E6 | AC1, AC4, AC5 | E1's departure and bookings, led by guide A with guide C also named; busy 10:00 to 11:00 on the company feed tied to guide C, none on guide A's | The read | Closed; the office sees the clash; guide C sees the departure and its time, not 10:00 to 11:00; guide A sees only "Busy (connected calendar)". open: STORY-004 OQ1, Q10 | PRD-001: Rule 3, Rule 4, row 5; DEC-020 calls 21 and 26; copied: E1's departure and times; illustrative: guide C |
```

Then, before:
```text
- AC5, E5, E9: row 5; Rule 4; DEC-020 calls 10, 24 and 26; open: Q10
```
After:
```text
- AC5, E5, E6, E9: row 5; Rule 4; DEC-020 calls 10, 24 and 26; open: Q10
```

### 5. STORY-019: Q10 on AC4, Q3 on AC1, and an Out of scope line (findings 7 and 8; the sweep)
- Finding 7: AC4 gains Q10, as E10 and E11 already carry it; the Must hold line now names AC4 with them.
- Sweep: AC1 quotes the ruling on a moved tentative time and E7 already carries `STORY-006 OQ1`; AC1 gains it, and its Must hold line adds AC1 and E7.
- Finding 8: a new Out of scope line hands Scope, Read busy and free times only, first and second sentences, to STORY-001, keeping the third sentence (AC1, AC7). It is in the zero-count bracket form, which holds STORY-019 at 398 words.

STORY-019, before:
```text
- [ ] @STORY-019 @AC1 Given a pilot guide, "During the pilot", When a busy time closes a departure, Then the first count rises, "one each time a busy time closes a departure", and the count holds no time; "a moved tentative time that closes a departure counts again". (PRD-001: Rule 14, first sentence; Rule 1, opening clause; Scope, Read busy and free times only, third sentence; DEC-020 call 28) open: Q2
```
After:
```text
- [ ] @STORY-019 @AC1 Given a pilot guide, "During the pilot", When a busy time closes a departure, Then the first count rises, "one each time a busy time closes a departure", and the count holds no time; "a moved tentative time that closes a departure counts again". (PRD-001: Rule 14, first sentence; Rule 1, opening clause; Scope, Read busy and free times only, third sentence; DEC-020 call 28) open: Q2, STORY-006 OQ1
```

Then, before:
```text
- [ ] @STORY-019 @AC4 Given a tentative time that closed departures, When its feed is removed, its guide leaves an outfitter account, or its company feed is untied, Then those "delete the busy times but not these counts", and it "is not counted as never firmed up". (PRD-001: Rule 14, fourth sentence; Rules 7, 11 and 12) open: Q2, STORY-006 OQ1
```
After:
```text
- [ ] @STORY-019 @AC4 Given a tentative time that closed departures, When its feed is removed, its guide leaves an outfitter account, or its company feed is untied, Then those "delete the busy times but not these counts", and it "is not counted as never firmed up". (PRD-001: Rule 14, fourth sentence; Rules 7, 11 and 12) open: Q2, STORY-006 OQ1, Q10
```

Then, before:
(none: a new line)
After:
```text
| What the read keeps | Scope, Read busy and free times only, first and second sentences | STORY-001 (kept: the third sentence, AC1, AC7) |
```

Then, before:
```text
- AC1, E1, E7: Rule 14; Rule 1; Scope, Read busy and free times only; DEC-020 call 28; open: Q2
```
After:
```text
- AC1, E1, E7: Rule 14; Rule 1; Scope, Read busy and free times only; DEC-020 call 28; open: Q2; AC1, E7, open: STORY-006 OQ1
```

Then, before:
```text
- AC4, E6, E10, E11: Rule 14; Rules 7, 11 and 12; open: Q2, STORY-006 OQ1; E10, E11, open: Q10
```
After:
```text
- AC4, E6, E10, E11: Rule 14; Rules 7, 11 and 12; open: Q2, STORY-006 OQ1; AC4, E10, E11, open: Q10
```

### 6. Leaves open cells that name no test, Out of scope line or question (findings 9 and 10; the sweep)
- Findings 9 and 10: STORY-002 AC4 and AC6, and STORY-015 AC2, now read "nothing:" with the reason. STORY-002 AC6 quotes D1 ("Who and when") for the overruns.
- Sweep: STORY-004 AC3 and STORY-016 AC3 also named "payment screens, untouched", which neither story tests, puts out of scope or asks about; the payment screens are not in the change, so the words go and each cell keeps only its question.
- Sweep: STORY-006 AC4, STORY-007 AC5 and STORY-009 AC5 named STORY-002 for the edges with no Out of scope line; each now names the tests, "tested in STORY-002 AC1 to AC6".
- Sweep: STORY-014 AC4 and AC7 named STORY-002 for an outfitter's overlap edges, which are STORY-010's; each now reads "tested in STORY-010 AC2". AC8's "(STORY-006)" becomes "(STORY-006 OQ2)", shown in section 3.

STORY-002, before:
```text
| Unit | STORY-002 AC4: overlap is judged on real moments | AC4, E6, E7 | E6 open, or E7 closed | Clock changes: the builder adds a row if one bites |
```
After:
```text
| Unit | STORY-002 AC4: overlap is judged on real moments | AC4, E6, E7 | E6 open, or E7 closed | nothing: real moments do not move with the clocks, so E6 and E7 hold on any date |
```

Then, before:
```text
| Unit | STORY-002 AC6: a multi-day departure runs to the end of its last date | AC6, E9 | E9 left open | Overruns past the trip's length, which D1 accepts |
```
After:
```text
| Unit | STORY-002 AC6: a multi-day departure runs to the end of its last date | AC6, E9 | E9 left open | nothing: overruns "are lived with for the pilot and counted in support's record of pilot double-bookings" (D1) |
```

STORY-015, before:
```text
| Integration | STORY-015 AC2: no traveller-facing page carries the three words about availability | AC2, E3 | Synced, live or real time on any traveller page | Words a later PRD adds |
```
After:
```text
| Integration | STORY-015 AC2: no traveller-facing page carries the three words about availability | AC2, E3 | Synced, live or real time on any traveller page | nothing: the check reads every traveller-facing page for the three words |
```

STORY-004, before:
```text
| Integration | STORY-004 AC3: a checkout under way completes and is shown as a clash | AC3, E3, E6 | The checkout stopped, no clash, or a title, description, location or attendee shown | The words (OQ1); payment screens, untouched |
```
After:
```text
| Integration | STORY-004 AC3: a checkout under way completes and is shown as a clash | AC3, E3, E6 | The checkout stopped, no clash, or a title, description, location or attendee shown | The words (OQ1) |
```

STORY-016, before:
```text
| Integration | STORY-016 AC3: a checkout under way completes and shows to the office as a clash | AC3, E3 | The checkout stopped, or no clash for the office or guide A | Payment screens, untouched; the words (STORY-004 OQ1) |
```
After:
```text
| Integration | STORY-016 AC3: a checkout under way completes and shows to the office as a clash | AC3, E3 | The checkout stopped, or no clash for the office or guide A | The words (STORY-004 OQ1) |
```

STORY-006, before:
```text
| Unit | STORY-006 AC4: the first good read applies its times | AC4, E4 | The departure left closed after a good read | Overlap edges (STORY-002) |
```
After:
```text
| Unit | STORY-006 AC4: the first good read applies its times | AC4, E4 | The departure left closed after a good read | Overlap edges, tested in STORY-002 AC1 to AC6 |
```

STORY-007, before:
```text
| Unit | STORY-007 AC5: another feed still decides the departure | AC5, E3 | E3 opened | Other edges (STORY-002) |
```
After:
```text
| Unit | STORY-007 AC5: another feed still decides the departure | AC5, E3 | E3 opened | Other edges, tested in STORY-002 AC1 to AC6 |
```

STORY-009, before:
```text
| Unit | STORY-009 AC5: an undecided departure closes on its guide's busy time | AC5, AC7, E6 to E8 | E6 left open, E7 closed, or E8 left closed | The other edges, held for a solo guide (STORY-002) |
```
After:
```text
| Unit | STORY-009 AC5: an undecided departure closes on its guide's busy time | AC5, AC7, E6 to E8 | E6 left open, E7 closed, or E8 left closed | The other edges, tested for a solo guide in STORY-002 AC1 to AC6 |
```

STORY-014, before:
```text
| Unit | STORY-014 AC4: a read never reopens a hand close | AC4, E5 | E5 reopened | Overlap edges (STORY-002) |
| Unit | STORY-014 AC7: a busy or tentative hand-closed departure stays closed, then only the office reopens it | AC7, E8, E10, E12 | Reopened by anyone while busy or tentative, row 10's words not shown to guide B or guide C, or reopened by a guide once free | Rule 5's guide words, tested in STORY-003 AC3's end-to-end test, and its office words, tested in STORY-010 AC6's; overlap edges (STORY-002) |
| Unit | STORY-014 AC8: a hand close a failing feed holds stays closed until a read works | AC8, E11 | Reopened before the read works, other words for either guide, or left closed once the office reopens it | The failed-read notice's words (STORY-006) |
```
After:
```text
| Unit | STORY-014 AC4: a read never reopens a hand close | AC4, E5 | E5 reopened | Overlap edges, tested in STORY-010 AC2 |
| Unit | STORY-014 AC7: a busy or tentative hand-closed departure stays closed, then only the office reopens it | AC7, E8, E10, E12 | Reopened by anyone while busy or tentative, row 10's words not shown to guide B or guide C, or reopened by a guide once free | Rule 5's guide words, tested in STORY-003 AC3's end-to-end test, and its office words, tested in STORY-010 AC6's; overlap edges, tested in STORY-010 AC2 |
| Unit | STORY-014 AC8: a hand close a failing feed holds stays closed until a read works | AC8, E11 | Reopened before the read works, other words for either guide, or left closed once the office reopens it | The failed-read notice's words (STORY-006 OQ2) |
```

## The minors after the pass
Fixed as the grade states them, under prd-to-stories step 7 ("Fix what it finds and set `graded: pass`"): a fix to a passed draft needs no new grade. Sam Rivera, 2026-12-20, said yes to fixes for these nine as the grade states them, and nothing wider. Each line below shows before and after; the `graded`, `light` and `status` fields are left out. Tried on a copy first; the 8 stories changed match it line for line.

### Finding 1. STORY-005: "Busy (connected calendar)" quoted once, in AC2
AC6, E3 and E5 cite "AC2's words", and the row 5 Constraints line names the one home, "Words: AC2". The end-to-end test's title still quotes the words; the finding names AC6, E3 and E5 only, so it is left as written.

STORY-005, before:
```text
- [ ] @STORY-005 @AC6 Given a date a guide's busy time closed, When a support agent or another guide looks at that date, Then they see only "Busy (connected calendar)". (PRD-001: Who may change it, row 5) open: Q10, for an outfitter guide only
```
After:
```text
- [ ] @STORY-005 @AC6 Given a date a guide's busy time closed, When a support agent or another guide looks at that date, Then they see only AC2's words. (PRD-001: Who may change it, row 5) open: Q10, for an outfitter guide only
```

Then, before:
```text
| E3 | AC2 | Saturday 13 March departure closed by busy 10:00 to 11:00 | The guide looks at Saturday | "Busy (connected calendar)" | PRD-001: Scope, Show the read's state; illustrative: the date and times |
```
After:
```text
| E3 | AC2 | Saturday 13 March departure closed by busy 10:00 to 11:00 | The guide looks at Saturday | AC2's words | PRD-001: Scope, Show the read's state; illustrative: the date and times |
```

Then, before:
```text
| E5 | AC6 | E3's date | A support agent looks at Saturday | "Busy (connected calendar)" only; 10:00 to 11:00 not shown | PRD-001: row 5; illustrative: the times, from E3 |
```
After:
```text
| E5 | AC6 | E3's date | A support agent looks at Saturday | AC2's words only; 10:00 to 11:00 not shown | PRD-001: row 5; illustrative: the times, from E3 |
```

Then, before:
```text
| Who may change it, row 5 | “See the busy times a feed holds / nobody: they are read, not edited / the guide, for their own feeds; the outfitter account, for its guides' feeds against its departures / Support agents and other guides see only "..." on closed dates. Travellers see the seat as unavailable” | Words: AC6; tested here |
```
After:
```text
| Who may change it, row 5 | “See the busy times a feed holds / nobody: they are read, not edited / the guide, for their own feeds; the outfitter account, for its guides' feeds against its departures / Support agents and other guides see only "..." on closed dates. Travellers see the seat as unavailable” | Words: AC2; tested here |
```

### Finding 2. STORY-007: each AC3 row's When is the refresh
E4 and E5 take the removed feed as Given and "The guide calendar next refreshes" as When. E1 keeps AC1 and AC2, whose When is the removal, and its opening moves to a new row under AC3, E8, so the Edges line, the worked line, AC3's Must hold line and both tests name E8.

STORY-007, before:
```text
| E1 | AC1, AC2, AC3 | Departure Saturday 13 March 2027, 09:00 start, 4-hour trip, so to 13:00; phone calendar busy 10:00 to 11:00 closing it | The guide removes the feed | Removed in one step; 10:00 to 11:00 deleted; no busy time held from the feed remains; the departure opens at the next refresh. open: Q2 | PRD-001: Rule 7, Scope, Remove a feed; illustrative: the date, the 09:00 start and the 4-hour length; calculated: 09:00 + 4 hours = 13:00; illustrative: the busy times |
```
After:
```text
| E1 | AC1, AC2 | Departure Saturday 13 March 2027, 09:00 start, 4-hour trip, so to 13:00; phone calendar busy 10:00 to 11:00 closing it | The guide removes the feed | Removed in one step; 10:00 to 11:00 deleted; no busy time held from the feed remains. open: Q2 | PRD-001: Rule 7, Scope, Remove a feed; illustrative: the date, the 09:00 start and the 4-hour length; calculated: 09:00 + 4 hours = 13:00; illustrative: the busy times |
```

Then, before:
```text
| E4 | AC3 | E1's feed and a roster busy 13:00 to 14:00 the same day | The guide removes the phone calendar | The departure opens: the roster time only meets it. open: Q2 | PRD-001: Rule 7, Rule 2, Rule 3, D7; illustrative: the times |
| E5 | AC3 | A feed whose reads have failed since Friday, holding E1's busy time | The guide removes it | The departure opens at the next refresh. open: Q2 | PRD-001: Rule 6, Scope, When a feed breaks, Rule 7; illustrative: the day |
```
After:
```text
| E4 | AC3 | E1's feed, removed, and a roster busy 13:00 to 14:00 the same day | The guide calendar next refreshes | The departure opens: the roster time only meets it. open: Q2 | PRD-001: Rule 7, Rule 2, Rule 3, D7; illustrative: the times |
| E5 | AC3 | A feed removed after its reads failed since Friday, holding E1's busy time | The guide calendar next refreshes | The departure opens. open: Q2 | PRD-001: Rule 6, Scope, When a feed breaks, Rule 7; illustrative: the day |
```

Then, before:
(none: a new line)
After:
```text
| E8 | AC3 | E1's feed, removed | The guide calendar next refreshes | The departure opens. open: Q2 | PRD-001: Rule 7, Scope, Remove a feed |
```

Then, before:
```text
Edges: no other feed is E1, another overlapping E3, another only meeting E4, a broken feed E5; the other overlap edges are STORY-002's.
```
After:
```text
Edges: no other feed is E1 and E8, another overlapping E3, another only meeting E4, a broken feed E5; the other overlap edges are STORY-002's.
```

Then, before:
```text
A guide stops using their phone calendar and removes it. Their departure opens at the next refresh (E1), unless their roster still overlaps it (E3).
```
After:
```text
A guide stops using their phone calendar and removes it. Their departure opens at the next refresh (E8), unless their roster still overlaps it (E3).
```

Then, before:
```text
- AC3, E1, E4, E5: Scope, Remove a feed; Rule 7; Rule 6; Scope, When a feed breaks; Rule 2 and D7 (E4); open: Q2
```
After:
```text
- AC3, E4, E5, E8: Scope, Remove a feed; Rule 7; Rule 6; Scope, When a feed breaks; Rule 2 and D7 (E4); open: Q2
```

Then, before:
```text
| Integration | STORY-007 AC3: blocks lift at the next refresh, broken feeds included | AC3, E1, E4, E5 | The departure still closed after the refresh | Q2 (STORY-001 OQ1) |
| End to end | STORY-007 AC1: a guide removes a test calendar in one step and the departure opens | AC1, AC3, E1 | More than one step, or still closed | The other feeds and hand closes, which unit tests hold |
```
After:
```text
| Integration | STORY-007 AC3: blocks lift at the next refresh, broken feeds included | AC3, E4, E5, E8 | The departure still closed after the refresh | Q2 (STORY-001 OQ1) |
| End to end | STORY-007 AC1: a guide removes a test calendar in one step and the departure opens | AC1, AC3, E1, E8 | More than one step, or still closed | The other feeds and hand closes, which unit tests hold |
```

### Finding 3. STORY-009: rows split so each When is its criterion's
- E1 keeps AC1 ("The feed connects"); its recorded 10:00 moves to E5, which keeps AC6 alone ("The office opens it") and shows both times.
- E2 keeps AC2 ("Thursday's reads"); a new row under AC3, E10, has the guide open the waiting feed and see AC3's words.
- E5 drops "reads start": AC2's Given is a list unseen, so the start of reads cannot sit under it, and E6 and E7 already run "the next read after E5".

STORY-009, before:
```text
| E1 | AC1, AC6 | Outfitter with 12 departures, none chosen for; a guide connects their phone calendar Thursday 11 March 2027, 10:00 | The feed connects | The office is shown all 12; 10:00 Thursday recorded. open: Q10 | PRD-001: Scope, Choose per departure for an outfitter, D5; illustrative: the count, the date, the time and the calendar |
| E2 | AC2, AC3 | E1's account, list unseen | Thursday's reads | No feed read; the guide sees Rule 10's words. open: Q10 | PRD-001: Rule 10; copied: Thursday, from E1 |
```
After:
```text
| E1 | AC1 | Outfitter with 12 departures, none chosen for; a guide connects their phone calendar Thursday 11 March 2027, 10:00 | The feed connects | The office is shown all 12. open: Q10 | PRD-001: Scope, Choose per departure for an outfitter, D5; illustrative: the count, the date, the time and the calendar |
| E2 | AC2 | E1's account, list unseen | Thursday's reads | No feed read. open: Q10 | PRD-001: Rule 10; copied: Thursday, from E1 |
```

Then, before:
```text
| E5 | AC2, AC6 | E1's list | The office opens it Monday 15 March, 11:00 | 11:00 Monday recorded; reads start. open: Q10 | PRD-001: D5, Rule 10; copied: Monday 15 March, from E3; illustrative: the time |
```
After:
```text
| E5 | AC6 | E1's list | The office opens it Monday 15 March, 11:00 | 10:00 Thursday and 11:00 Monday recorded. open: Q10 | PRD-001: D5, Rule 10; copied: 10:00 Thursday, from E1, and Monday 15 March, from E3; illustrative: the time |
```

Then, before:
(none: a new line)
After:
```text
| E10 | AC3 | E2's guide, their feed waiting | They open it | AC3's words. open: Q10 | PRD-001: Rule 10; copied: the guide, from E1 |
```

Then, before:
```text
- AC2, E2, E5, E9: Rule 10; D5; open: Q10
- AC3, E2: Rule 10; open: Q10
```
After:
```text
- AC2, E2, E9: Rule 10; D5; open: Q10
- AC3, E10: Rule 10; open: Q10
```

Then, before:
```text
- AC6, E1, E5: D5; Goals, the working-days row; open: Q10
```
After:
```text
- AC6, E5: D5; Goals, the working-days row; open: Q10
```

Then, before:
```text
| End to end | STORY-009 AC3: a guide connects a test calendar, sees Rule 10's words, and reads start once the office has looked | AC1, AC2, AC3, E1, E2, E5 | A read before the office looks, none after, or other words | The reminder and the edges, which unit tests hold; Q10 |
```
After:
```text
| End to end | STORY-009 AC3: a guide connects a test calendar, sees Rule 10's words, and reads start once the office has looked | AC1, AC2, AC3, E1, E2, E5, E10 | A read before the office looks, none after, or other words | The reminder and the edges, which unit tests hold; Q10 |
```

### Finding 4. STORY-010: "keep open" quoted once, in AC3
AC8, E10, E19 and the AC3 test cite "AC3's words"; the Constraints row names one home, "Words: AC3". STORY-010 is at 399 words.

STORY-010, before:
```text
- [ ] @STORY-010 @AC8 Given the list seen, When the office sets a departure to close or "keep open", Then the choice holds at the next read. (PRD-001: Who may change it, row 3; D2; Rule 3, second sentence) open: Q10
```
After:
```text
- [ ] @STORY-010 @AC8 Given the list seen, When the office sets a departure to close or to keep open (AC3's words), Then the choice holds at the next read. (PRD-001: Who may change it, row 3; D2; Rule 3, second sentence) open: Q10
```

Then, before:
```text
| E10 | AC3 | E1's departure, marked "keep open"; E1's busy time | The next read | Stays open. open: Q10 | PRD-001: Rule 3, D3 |
```
After:
```text
| E10 | AC3 | E1's departure, marked keep open (AC3's words); E1's busy time | The next read | Stays open. open: Q10 | PRD-001: Rule 3, D3 |
```

Then, before:
```text
| E19 | AC8 | A departure Sunday 14 March 2027, 09:00 start, led by guide A, no choice made and no busy time over it; the list seen | The office sets it to "keep open" | The choice holds at the next read. open: Q10 | PRD-001: row 3, D2, Rule 3, second sentence; illustrative: the date and time |
```
After:
```text
| E19 | AC8 | A departure Sunday 14 March 2027, 09:00 start, led by guide A, no choice made and no busy time over it; the list seen | The office sets it to keep open (AC3's words) | The choice holds at the next read. open: Q10 | PRD-001: row 3, D2, Rule 3, second sentence; illustrative: the date and time |
```

Then, before:
```text
| Scope, Choose per departure for an outfitter | “On an outfitter account, a busy time on a guide's own feed, or on a company feed the office has tied to that guide, is shown against each departure that guide leads or is named on (PRD-001 D4), and the office chooses, departure by departure, whether it closes the departure (DEC-002-C1). Once a busy time has closed a departure, the office's choice cannot open it while the feed still reads busy (rule 5); the office sees why and is asked to have the guide clear the busy time. A departure the office has not chosen for closes when a busy time lands and stays closed while the feed reads busy, as a solo guide's does. The first time any feed on the account is connected, the guide's or the company's, Waypoint shows the office every departure it has not chosen for, so it can mark the shared ones "..." before the first read. No feed on the account is read until the office has seen that list, and the office is reminded after two working days (PRD-001 D3, D5). Shared departures the office leaves open are kept by hand, as today.” | first two sentences; Words: AC3, AC8; Home: STORY-009 |
```
After:
```text
| Scope, Choose per departure for an outfitter | “On an outfitter account, a busy time on a guide's own feed, or on a company feed the office has tied to that guide, is shown against each departure that guide leads or is named on (PRD-001 D4), and the office chooses, departure by departure, whether it closes the departure (DEC-002-C1). Once a busy time has closed a departure, the office's choice cannot open it while the feed still reads busy (rule 5); the office sees why and is asked to have the guide clear the busy time. A departure the office has not chosen for closes when a busy time lands and stays closed while the feed reads busy, as a solo guide's does. The first time any feed on the account is connected, the guide's or the company's, Waypoint shows the office every departure it has not chosen for, so it can mark the shared ones "..." before the first read. No feed on the account is read until the office has seen that list, and the office is reminded after two working days (PRD-001 D3, D5). Shared departures the office leaves open are kept by hand, as today.” | first two sentences; Words: AC3; Home: STORY-009 |
```

Then, before:
```text
| Unit | STORY-010 AC3: the office's choice holds, and "keep open" holds against a busy time | AC3, AC8, E10, E15, E19 | E10 closed, or the choice in E15 or E19 lost | nothing: one departure, one busy time |
```
After:
```text
| Unit | STORY-010 AC3: the office's choice holds, and AC3's keep open holds against a busy time | AC3, AC8, E10, E15, E19 | E10 closed, or the choice in E15 or E19 lost | nothing: one departure, one busy time |
```

### Finding 5. STORY-011: E6 and E8 cite AC6's words

STORY-011, before:
```text
| E6 | AC6 | E3's tie | The office ties a second company feed to guide A | Refused: the office sees "This guide already has a company calendar."; E3's tie stays. open: Q10, STORY-001 OQ3 | PRD-001: D4; DEC-020 calls 23 and 30 |
```
After:
```text
| E6 | AC6 | E3's tie | The office ties a second company feed to guide A | Refused: the office sees AC6's words; E3's tie stays. open: Q10, STORY-001 OQ3 | PRD-001: D4; DEC-020 calls 23 and 30 |
```

Then, before:
```text
| E8 | AC6 | E3's tie; guide B with a company feed of their own | The office ties E3's feed to guide B | Refused: the office sees "This guide already has a company calendar."; both ties stay. open: Q10, STORY-001 OQ3 | PRD-001: D4; DEC-020 calls 30 and 31; illustrative: guide B's feed |
```
After:
```text
| E8 | AC6 | E3's tie; guide B with a company feed of their own | The office ties E3's feed to guide B | Refused: the office sees AC6's words; both ties stay. open: Q10, STORY-001 OQ3 | PRD-001: D4; DEC-020 calls 30 and 31; illustrative: guide B's feed |
```

### Finding 6. STORY-012: E3 and E4 cite AC3's words

STORY-012, before:
```text
| E3 | AC3 | E1's feed | The office tries to remove it | "Only the guide can connect or remove this calendar."; the feed stays. open: OQ1, Q2 | PRD-001: row 2 |
| E4 | AC3 | Guide A, no feed | The office tries to connect guide A's personal calendar | "Only the guide can connect or remove this calendar."; nothing connected. open: OQ1, Q2 | PRD-001: row 2 |
```
After:
```text
| E3 | AC3 | E1's feed | The office tries to remove it | AC3's words; the feed stays. open: OQ1, Q2 | PRD-001: row 2 |
| E4 | AC3 | Guide A, no feed | The office tries to connect guide A's personal calendar | AC3's words; nothing connected. open: OQ1, Q2 | PRD-001: row 2 |
```

### Findings 7 and 8. STORY-016: E5 cites AC5's words, and E6 is split
E6 keeps AC1 for the read. The looking moves to two new rows: E10 under AC4 (guide C, whose company feed it is) and E11 under AC5 (guide A, the lead guide whose feed is not the source), which cites AC5's words. The Must hold lines, the AC5 test and the Done line follow.

STORY-016, before:
```text
| E5 | AC5 | E1's clash; guide B also named on the departure | Guide B looks | "Busy (connected calendar)" only; 10:00 to 11:00 not shown. open: Q10 | PRD-001: row 5; DEC-020 call 10; copied: 10:00 to 11:00, from E1; illustrative: guide B |
| E6 | AC1, AC4, AC5 | E1's departure and bookings, led by guide A with guide C also named; busy 10:00 to 11:00 on the company feed tied to guide C, none on guide A's | The read | Closed; the office sees the clash; guide C sees the departure and its time, not 10:00 to 11:00; guide A sees only "Busy (connected calendar)". open: STORY-004 OQ1, Q10 | PRD-001: Rule 3, Rule 4, row 5; DEC-020 calls 21 and 26; copied: E1's departure and times; illustrative: guide C |
```
After:
```text
| E5 | AC5 | E1's clash; guide B also named on the departure | Guide B looks | AC5's words only; 10:00 to 11:00 not shown. open: Q10 | PRD-001: row 5; DEC-020 call 10; copied: 10:00 to 11:00, from E1; illustrative: guide B |
| E6 | AC1 | E1's departure and bookings, led by guide A with guide C also named; busy 10:00 to 11:00 on the company feed tied to guide C, none on guide A's | The read | Closed; the office sees the clash. open: STORY-004 OQ1, Q10 | PRD-001: Rule 3, Rule 4; DEC-020 call 26; copied: E1's departure and times; illustrative: guide C |
```

Then, before:
(none: a new line)
After:
```text
| E10 | AC4 | E6's clash | Guide C looks | Guide C sees the departure and its time, not 10:00 to 11:00. open: STORY-004 OQ1, Q10 | PRD-001: Rule 4, row 5; DEC-020 call 21; copied: 10:00 to 11:00, from E6 |
| E11 | AC5 | E6's clash, on a closed date | Guide A looks | AC5's words only; 10:00 to 11:00 not shown. open: Q10 | PRD-001: row 5; DEC-020 calls 10 and 26; copied: 10:00 to 11:00, from E6 |
```

Then, before:
```text
- AC4, E4, E6: Rule 4; row 5; DEC-020 calls 21 and 26; Rule 1; open: STORY-004 OQ1, Q10
- AC5, E5, E6, E9: row 5; Rule 4; DEC-020 calls 10, 24 and 26; open: Q10
```
After:
```text
- AC4, E4, E10: Rule 4; row 5; DEC-020 calls 21 and 26; Rule 1; open: STORY-004 OQ1, Q10
- AC5, E5, E9, E11: row 5; Rule 4; DEC-020 calls 10, 24 and 26; open: Q10
```

Then, before:
```text
| Unit | STORY-016 AC5: guide A sees the clash, and guide B sees only the busy words | AC4, AC5, E4 to E6, E9 | No clash for guide A, a company feed's busy time shown to guide C, more than the busy words shown to guide A for E6, A's time shown to guide B, or anything shown to B for E9 | The words of the clash (STORY-004 OQ1); the busy words themselves, tested in STORY-005 AC6 |
```
After:
```text
| Unit | STORY-016 AC5: guide A sees the clash, and guide B sees only the busy words | AC4, AC5, E4, E5, E9 to E11 | No clash for guide A, a company feed's busy time shown to guide C, more than the busy words shown to guide A for E11, A's time shown to guide B, or anything shown to B for E9 | The words of the clash (STORY-004 OQ1); the busy words themselves, tested in STORY-005 AC6 |
```

Then, before:
```text
Every test named above passes in the build checks, the owner signs off, both builder rules in the build brief standard hold, and the words of the clash (STORY-004 OQ1) are in AC1, AC3 and AC4 and their tests, and DEC-020 call 26 holds in AC5 and E6. Then the hand-off note.
```
After:
```text
Every test named above passes in the build checks, the owner signs off, both builder rules in the build brief standard hold, and the words of the clash (STORY-004 OQ1) are in AC1, AC3 and AC4 and their tests, and DEC-020 call 26 holds in AC5 and E11. Then the hand-off note.
```

### Finding 9. STORY-019: the week-six read is not planned
Sam Rivera, 2026-12-20: "Not planned: it is my one-off export, outside the build." The cell keeps the quote of who reads it. STORY-019 is at 400 words.

STORY-019, before:
```text
| Reading the share at week six | Goals and success metrics, the tentative row, its read | Sam Rivera, outside the build: "Sam Rivera, at week six of the pilot"; kept: the counts and their one-off export (AC5, AC6, E8) |
```
After:
```text
| Reading the share at week six | Goals and success metrics, the tentative row, its read | not planned: read outside the build by "Sam Rivera, at week six of the pilot"; kept: the counts and their one-off export (AC5, AC6, E8) |
```


## Grade
~~Not graded yet. Due:~~ ~~once your edits are in,~~ ~~a fresh grade of the set in this folder, now that the edits are in.~~ Pass, Green (`grader.md`): no blockers, no majors, nine minors across 19 stories, at most two in one, under the set's threshold of ten. The nine are fixed above, with no new grade (prd-to-stories step 7).

## Light applied
~~None yet.~~ Green: grader green, class write-workspace-draft green, applied green. All 19 stories carry `graded: pass` and `light: green`.

## Approval
Sam Rivera, 2026-12-20: "Once the nine minors are fixed, the stories are approved." The nine are fixed above, as the grade states them, so all 19 stories carry `status: approved` from 2026-12-20. A change to any of them from here is amend-approved-artifact (Amber): shown before and after, and applied only on a yes.

Sam Rivera, 2026-12-20, having read each of the nine fixes before and after in "The minors after the pass": "I've seen all nine fixes as they stand. They are what I asked for, and nothing more. The 19 stories are approved." [E: Sam Rivera, 2026-12-20]

## What happened
One draft for each of the ten minors and for the set check's 3 items, then two sweeps of the whole set: every row resting on a tentative time against the tag for STORY-006 OQ1, which holds Q3, and every Leaves open cell against the three things it may name. The tentative sweep found STORY-019 AC1 beside findings 3 and 4. The Leaves open sweep found STORY-004 and STORY-016 ("payment screens, untouched"), STORY-006, STORY-007 and STORY-009 (edges named to STORY-002 with no test), and STORY-014 AC4, AC7 and AC8. Two stories sit at the edge of the word limit: STORY-014 at 400 (its new held-in row for OQ2 reads "The words") and STORY-019 at 398.

The set passed. The nine minors are fixed as the grade states them, and the stories are approved on Sam Rivera's word. `check-set.mjs` prints "clean", `count-words.mjs` exits 0 (STORY-010 399, STORY-014, STORY-017 and STORY-019 400), the self-audit is in `audit.md` and the workspace check passes. The track record has this run's prd-to-stories row.

Next station: test-basis (stage deliver), skill story-to-tests, which needs stories, now done. Autonomy level 1, so the line stops here and shows the result. story-to-tests is not among this factory's skills, so the station cannot run until it is installed (run-the-line step 6); the line names it and runs nothing in its place. run-the-line sets no hand-off file for the stories station: this section is the hand-on.

## Waiting for you
- ~~Your edits, from the drafts above, or your own wording.~~ Applied as drafted, on your yes.
- ~~STORY-004 AC3 and STORY-016 AC3: "payment screens, untouched" goes, as the payment screens are not in the change. Recommended: yes, as drafted. Other: keep the words and add an Out of scope line to each story, which takes STORY-016 near 400 words.~~ Dropped, on your answer.
- ~~STORY-014 AC8 and E11: tagged for STORY-006 OQ1 (how long before a broken feed is reported) and OQ2 (the notice's words), beyond the grade's findings. Recommended: yes, as drafted. Other: tag OQ2 only and leave the Q3 timing to STORY-006.~~ Tagged with both, on your answer.
- ~~The fresh grade of the set,~~ ~~once your edits are in~~ ~~now that the edits are in.~~ Graded: pass.
- ~~The nine minors after the pass.~~ Fixed as the grade states them, on your yes; shown above, before and after.
- ~~The next station, test-basis: install story-to-tests, or switch the station off in `factory/line.yaml`.~~ Sam Rivera, 2026-12-20: "Leave test-basis on. The line waits there until story-to-tests is installed."

# Outputs of RUN-2026-12-20-19

## Outputs
~~Drafts only: nothing in `stories/` is changed yet.~~ Applied as Sam Rivera's own edits, 2026-12-20: "Yes to all eight exactly as drafted. On STORY-005, keep the tags as you recommend. On STORY-009 and STORY-010, yes: a story shows current truth, and the old wording stays in the run records." The stories changed: STORY-001, STORY-004, STORY-005, STORY-006, STORY-008, STORY-009, STORY-010, STORY-016 and STORY-019, each exactly as drafted below. `factory/runs/RUN-2026-12-20-19/audit.md` holds the self-audit. Each draft below shows the lines before and after, one section for each of the grade's eight minors, and touches STORY-001, 004, 005, 006, 008, 009, 010, 016 and 019. All of them were tried together on a copy of the stories, and the applied stories match that copy line for line: `check-set.mjs` prints "clean", `count-words.mjs` exits 0 (STORY-001 400 words, STORY-006 399, STORY-019 396), every rule and row a story cites is in its Links, and no line holds an em dash.

## Drafts for your edits
### 1. STORY-016 E1 holds Rule 4's no-refund case STORY-004 AC2 and E5 already test (finding 1)
STORY-004 owns Rule 4's first sentence and keeps the test (AC2, E2, E5). STORY-016 E1 drops "both bookings stand, nothing refunded" for a pointer, and the first sentence leaves its kept part and its Rule 4 row. No third test is added.

STORY-016, before:
```text
| E1 | AC1, AC2 | Departure Saturday 13 March 2027, 09:00 start, 4-hour trip, so to 13:00, led by guide A, chosen to close; two bookings of one seat each; busy 10:00 to 11:00 on guide A's own feed | The read | Closed; both bookings stand, nothing refunded; the office sees the clash. open: STORY-004 OQ1, Q10 | PRD-001: Rule 4, Rule 3; illustrative: the date, the 09:00 start and the 4-hour length; calculated: 09:00 + 4 hours = 13:00; illustrative: the guide, the bookings and the busy times |
```
After:
```text
| E1 | AC1, AC2 | Departure Saturday 13 March 2027, 09:00 start, 4-hour trip, so to 13:00, led by guide A, chosen to close; two bookings of one seat each; busy 10:00 to 11:00 on guide A's own feed | The read | Closed; the office sees the clash (the bookings: STORY-004 AC2, E5). open: STORY-004 OQ1, Q10 | PRD-001: Rule 4, Rule 3; illustrative: the date, the 09:00 start and the 4-hour length; calculated: 09:00 + 4 hours = 13:00; illustrative: the guide, the bookings and the busy times |
```

Then, before:
```text
| The solo guide's clash | Rule 4, first sentence, and the solo guide's part of its second and third | STORY-004; kept: the first sentence (E1); the outfitter part of its second and third sentences (AC1 to AC6; E1 to E4, E6 to E8) |
```
After:
```text
| The solo guide's clash | Rule 4, first sentence, and the solo guide's part of its second and third | STORY-004; kept: the outfitter part of its second and third sentences (AC1 to AC6; E1 to E4, E6 to E8) |
```

Then, before:
```text
| Rule 4 | “A read never cancels, moves or refunds a booking. When a busy time overlaps a departure with bookings, the departure closes to new bookings where rules 2 and 3 close it, and the clash is shown to the guide and, on an outfitter account, the office. A checkout already started when a read closes the departure completes, and its booking is a clash like any other (PRD-001 D6).” | the first sentence (E1); the outfitter part of its second and third sentences; Home: STORY-004 |
```
After:
```text
| Rule 4 | “A read never cancels, moves or refunds a booking. When a busy time overlaps a departure with bookings, the departure closes to new bookings where rules 2 and 3 close it, and the clash is shown to the guide and, on an outfitter account, the office. A checkout already started when a read closes the departure completes, and its booking is a clash like any other (PRD-001 D6).” | the outfitter part of its second and third sentences; Home: STORY-004 |
```

### 2. STORY-004 E3 asserts D6's closing to new checkouts (finding 2)
STORY-015 AC3 owns it and keeps the test. STORY-004 E3 drops "no checkout starts after 10:00" for a pointer; AC3 covers only the checkout already under way, so no criterion changes.

STORY-004, before:
```text
| E3 | AC3 | E1's departure, one booking of one seat; a traveller's checkout started at 09:58 | The read at 10:00 closes it; the checkout ends at 10:03 | The booking completes and shows to the guide as a clash; no checkout starts after 10:00. open: OQ1 | PRD-001: Rule 4, D6; illustrative: the booking and the times |
```
After:
```text
| E3 | AC3 | E1's departure, one booking of one seat; a traveller's checkout started at 09:58 | The read at 10:00 closes it; the checkout ends at 10:03 | The booking completes and shows to the guide as a clash (new checkouts: STORY-015 AC3). open: OQ1 | PRD-001: Rule 4, D6; illustrative: the booking and the times |
```

### 3. STORY-001's Pilot counts line hands two rules, and the Scope line's third sentence has no home (finding 3)
Each rule gets its own Out of scope line, and a third line hands the pilot-count sentence of Scope, Read busy and free times only to STORY-019, which already tests the two counts. STORY-019 quotes that Scope line, keeps its third sentence for AC1 (the count holds no time) and AC7 (pilot guides only), cites it there, lists it in Links, and hands the rest back to STORY-001. STORY-001 comes to 400 words exactly.

STORY-001, before:
```text
| Pilot counts | Rule 1, its opening clause, and Rule 14 | STORY-019; kept: none |
```
After:
```text
| Rule 1's pilot clause | Rule 1, its opening clause | STORY-019; kept: none |
| Pilot counts | Rule 14 | STORY-019; kept: none |
| Scope's pilot sentence | Scope, Read busy and free times only, third sentence | STORY-019; kept: none |
```

Then, before:
```text
| Scope, Read busy and free times only | “From each feed, Waypoint keeps the start and end of each busy time, whether the feed marks it tentative, and nothing else. DEC-002-C1 rules out event titles and attendees, and this PRD drops descriptions and locations too, so titles, descriptions, locations and attendees are dropped as the feed is read and never stored or shown. During the pilot Waypoint also keeps, for each pilot guide, the two closure counts in rule 14, which hold no times.” | none |
```
After:
```text
| Scope, Read busy and free times only | “From each feed, Waypoint keeps the start and end of each busy time, whether the feed marks it tentative, and nothing else. DEC-002-C1 rules out event titles and attendees, and this PRD drops descriptions and locations too, so titles, descriptions, locations and attendees are dropped as the feed is read and never stored or shown. During the pilot Waypoint also keeps, for each pilot guide, the two closure counts in rule 14, which hold no times.” | none; third sentence: STORY-019 |
```

Then, before:
```text
- STORY-019: Rule 14; Rule 1, its opening clause
```
After:
```text
- STORY-019: Rule 14; Rule 1, its opening clause; Scope, Read busy and free times only, third sentence
```

STORY-019, before:
```text
- [ ] @STORY-019 @AC1 Given a pilot guide, "During the pilot", When a busy time closes a departure, Then the first count rises, "one each time a busy time closes a departure", and the count holds no time; "a moved tentative time that closes a departure counts again". (PRD-001: Rule 14, first sentence; Rule 1, opening clause; DEC-020 call 28) open: Q2
```
After:
```text
- [ ] @STORY-019 @AC1 Given a pilot guide, "During the pilot", When a busy time closes a departure, Then the first count rises, "one each time a busy time closes a departure", and the count holds no time; "a moved tentative time that closes a departure counts again". (PRD-001: Rule 14, first sentence; Rule 1, opening clause; Scope, Read busy and free times only, third sentence; DEC-020 call 28) open: Q2
```

Then, before:
```text
- [ ] @STORY-019 @AC7 Given a guide not in the pilot, When a busy time closes their departure, Then no count is kept. (PRD-001: Rule 14, first sentence) open: Q2
```
After:
```text
- [ ] @STORY-019 @AC7 Given a guide not in the pilot, When a busy time closes their departure, Then no count is kept. (PRD-001: Rule 14, first sentence; Scope, Read busy and free times only, third sentence) open: Q2
```

Then, before:
(none: a new line)
After:
```text
| Scope, Read busy and free times only | “From each feed, Waypoint keeps the start and end of each busy time, whether the feed marks it tentative, and nothing else. DEC-002-C1 rules out event titles and attendees, and this PRD drops descriptions and locations too, so titles, descriptions, locations and attendees are dropped as the feed is read and never stored or shown. During the pilot Waypoint also keeps, for each pilot guide, the two closure counts in rule 14, which hold no times.” | third sentence (AC1, AC7); Home: STORY-001 |
```

Then, before:
(none: a new line)
After:
```text
- Scope: Read busy and free times only
```

Then, before:
```text
- AC1, E1, E7: Rule 14; Rule 1; DEC-020 call 28; open: Q2
```
After:
```text
- AC1, E1, E7: Rule 14; Rule 1; Scope, Read busy and free times only; DEC-020 call 28; open: Q2
```

Then, before:
```text
- AC7, E9: Rule 14; open: Q2
```
After:
```text
- AC7, E9: Rule 14; Scope, Read busy and free times only; open: Q2
```

Then, before:
```text
- STORY-001: Rule 1, all but its opening clause
```
After:
```text
- STORY-001: Rule 1, all but its opening clause; Scope, Read busy and free times only, but its third sentence
```

### 4. STORY-005's Q10 tags (finding 4)
Recommended: keep the tags and give the reason. Q10's Blocks cell names more than rows and rules: it also holds "personal calendars on outfitter accounts in the pilot, which wait if not". An outfitter guide's own feeds are those calendars, so AC1, AC3, AC5 and AC6 wait on Q10 for an outfitter guide only; a solo guide does not. Each tag says so, and the open question row quotes the Blocks cell. Other: drop the four tags, as the grade also offers; nothing would then mark an outfitter guide's view as waiting on Q10.

STORY-005, before:
```text
- [ ] @STORY-005 @AC1 Given a guide's feeds, each read at least once, When they open the guide calendar, Then each feed shows "when it was last read and whether that read worked". (PRD-001: Scope, Show the read's state; DEC-020 call 16) open: Q10
```
After:
```text
- [ ] @STORY-005 @AC1 Given a guide's feeds, each read at least once, When they open the guide calendar, Then each feed shows "when it was last read and whether that read worked". (PRD-001: Scope, Show the read's state; DEC-020 call 16) open: Q10, for an outfitter guide only
```

Then, before:
```text
- [ ] @STORY-005 @AC3 Given a feed whose latest read failed, When the guide opens the guide calendar, Then that feed shows at once that read's time and that it did not work; telling the guide is STORY-006 AC3's. (PRD-001: Scope, Show the read's state; DEC-020 calls 3 and 16) open: Q10
```
After:
```text
- [ ] @STORY-005 @AC3 Given a feed whose latest read failed, When the guide opens the guide calendar, Then that feed shows at once that read's time and that it did not work; telling the guide is STORY-006 AC3's. (PRD-001: Scope, Show the read's state; DEC-020 calls 3 and 16) open: Q10, for an outfitter guide only
```

Then, before:
```text
- [ ] @STORY-005 @AC5 Given a guide's own feeds, When they look at them, Then they see the busy times each holds, "for their own feeds". (PRD-001: Who may change it, row 5) open: Q10
- [ ] @STORY-005 @AC6 Given a date a guide's busy time closed, When a support agent or another guide looks at that date, Then they see only "Busy (connected calendar)". (PRD-001: Who may change it, row 5) open: Q10
```
After:
```text
- [ ] @STORY-005 @AC5 Given a guide's own feeds, When they look at them, Then they see the busy times each holds, "for their own feeds". (PRD-001: Who may change it, row 5) open: Q10, for an outfitter guide only
- [ ] @STORY-005 @AC6 Given a date a guide's busy time closed, When a support agent or another guide looks at that date, Then they see only "Busy (connected calendar)". (PRD-001: Who may change it, row 5) open: Q10, for an outfitter guide only
```

Then, before:
```text
| held in STORY-012 OQ1 | none | PRD-001 Q10, for an outfitter guide's own view (AC1, AC3, AC5, AC6); a solo guide does not wait |
```
After:
```text
| held in STORY-012 OQ1 | none | PRD-001 Q10, for an outfitter guide's own view (AC1, AC3, AC5, AC6), as Q10's Blocks cell holds "personal calendars on outfitter accounts in the pilot, which wait if not"; a solo guide does not wait |
```

### 5. STORY-006's Outfitter departures line lists criteria, not the part of Rule 3 kept (finding 5)
AC5 and E5 use Rule 3's second sentence (a departure "chosen to close") and its fourth (the office's choice reopens nothing, which the Rule 3 row says Rule 6 extends to a failing feed). AC1 does not cite Rule 3, so it leaves the line and the Hands off line.

STORY-006, before:
```text
| Outfitter departures | Rule 3, first, second and fourth sentences | STORY-010; kept: AC1, AC5 |
```
After:
```text
| Outfitter departures | Rule 3, first, second and fourth sentences | STORY-010 (kept: the second and fourth sentences, AC5, E5) |
```

Then, before:
```text
- STORY-010: Rule 3, first, second and fourth sentences, but for AC1 and AC5
```
After:
```text
- STORY-010: Rule 3, first, second and fourth sentences, but for the second and fourth as AC5 and E5 use them
```

### 6. STORY-008 E2 and E4 rest on AC2's "once" (finding 6)

STORY-008, before:
```text
| E2 | AC2 | E1's guide, one feed | Opens the guide calendar | The ask shows. open: OQ1 | PRD-001: Scope, Phone bookings go in the guide's own calendar |
```
After:
```text
| E2 | AC2 | E1's guide, one feed | Opens the guide calendar | The ask shows. open: OQ1, OQ2 | PRD-001: Scope, Phone bookings go in the guide's own calendar |
```

Then, before:
```text
| E4 | AC2 | E3's guide removes one of the two feeds | Opens the guide calendar | The ask still shows. open: OQ1 | PRD-001: Scope, Phone bookings go in the guide's own calendar, Scope, Remove a feed |
```
After:
```text
| E4 | AC2 | E3's guide removes one of the two feeds | Opens the guide calendar | The ask still shows. open: OQ1, OQ2 | PRD-001: Scope, Phone bookings go in the guide's own calendar, Scope, Remove a feed |
```

### 7. History in STORY-009's and STORY-010's Rule 13 rows (finding 7)
The struck AC7 and the run id go; RUN-2026-12-20-16's record keeps that history.

STORY-009, before:
```text
| Rule 13 | “On an outfitter account, a guide named on a departure may close it by hand, from their own login; only the office reopens a departure closed by hand (PRD-001 D16; open: Q10).” | Home: STORY-014 (~~AC7~~ AC1, its own Rule 13 cell; swept in RUN-2026-12-20-16) |
```
After:
```text
| Rule 13 | “On an outfitter account, a guide named on a departure may close it by hand, from their own login; only the office reopens a departure closed by hand (PRD-001 D16; open: Q10).” | Home: STORY-014 (AC1) |
```

STORY-010, before:
```text
| Rule 13 | “On an outfitter account, a guide named on a departure may close it by hand, from their own login; only the office reopens a departure closed by hand (PRD-001 D16; open: Q10).” | Home: STORY-014 (~~AC7~~ AC1, its own Rule 13 cell; swept in RUN-2026-12-20-16) |
```
After:
```text
| Rule 13 | “On an outfitter account, a guide named on a departure may close it by hand, from their own login; only the office reopens a departure closed by hand (PRD-001 D16; open: Q10).” | Home: STORY-014 (AC1) |
```

### 8. Test data names an end-to-end test that neither story has (finding 8)
Drop the clause: neither story's First tests needs an end-to-end test, and the sweep finds no other story with the clause and no such test.

STORY-006, before:
```text
Unit and integration tests make their data inside the test from the examples table. The workspace names no test account, so the builder names one for the end-to-end test; using no guide's real calendar is this story's own test-data choice.
```
After:
```text
Unit and integration tests make their data inside the test from the examples table. Using no guide's real calendar is this story's own test-data choice.
```

STORY-019, before:
```text
Unit and integration tests make their data inside the test from the examples table. The workspace names no test account, so the builder names one for the end-to-end test; using no guide's real calendar is this story's own test-data choice.
```
After:
```text
Unit and integration tests make their data inside the test from the examples table. Using no guide's real calendar is this story's own test-data choice.
```

### The sweep
- Two rules on one Out of scope line (finding 3): none left after STORY-001's split.
- The end-to-end clause with no end-to-end test (finding 8): only STORY-006 and STORY-019, both drafted.
- A history mark in a story (finding 7): only STORY-009 and STORY-010, both drafted.
- An example tag missing one its criterion carries (finding 6): 16 more rows in STORY-005, 010, 012 and 017. Not drafted: the rows read use no tagged part (STORY-010's rows hold no tentative time, STORY-012 E6 and E9 show no ask), and STORY-005's rows follow finding 4's answer.

## Grade
~~Not graded yet. Due:~~ ~~once your edits are in,~~ ~~a fresh grade of the set in this folder, now that the edits are in. It is the first grade under the rubric's new line for a set graded in one pass.~~ Fail, Red (`grader.md`): no blockers, no majors, eleven minors, over the set's limit of nine for 19 stories under the rubric's new line; no story has more than one. All eight minors from RUN-2026-12-20-18's grade are cleared.

## Light applied
~~None yet.~~ Red: class write-workspace-draft is green, but a fail applies Red. All 19 stories carry `graded: fail` and `light: red`, now from this grade.

## What happened
Eight drafts, one for each minor in RUN-2026-12-20-18's grade. The two minors where one fact had two homes keep the test in the story that owns the rule (STORY-004 for Rule 4's first sentence, STORY-015 for D6's closing to new checkouts) and put a pointer in the other. STORY-001's Scope sentence on the pilot counts is handed to STORY-019, which tests them.

## Waiting for you
- ~~Your edits, from the drafts above, or your own wording.~~ Applied as drafted, on your yes.
- ~~Finding 4, which changes what the tags mean: STORY-005's Q10 tags kept, for an outfitter guide only, with the Blocks cell as the reason. Recommended: yes, as drafted. Other: drop the four tags.~~ Kept, as drafted: "On STORY-005, keep the tags as you recommend."
- ~~The rubric as it now reads (`standards/grader-rubric.md`): a set graded in one pass fails on five or more minors in one output, or more minors than half the number of outputs. RUN-2026-12-20-18's grade has eight minors across 19 stories, two at most in one story (STORY-006), so by that line it would not fail on minors. Recommended: ask the grader to re-read that grade against the rubric before you make the edits; the edits are wanted either way. Other: keep the fail as it stands.~~ Not re-read: RUN-2026-12-20-18's grade stands as a fail, given before the rubric changed. The fresh grade of this folder is the first under the new line.
- ~~The fresh grade of the set.~~ Graded: fail.
- ~~After this fail: rework, your own edits again, or switch the stories station off in `factory/line.yaml`? Recommended: your own edits, as each minor is a line edit in one story.~~ Answered 2026-12-20: "Same again: draft a fix for each of the eleven and for everything the set check now flags, show me each line before and after, and I'll make them my own edits." The drafts are in RUN-2026-12-20-20, applied to nothing yet.

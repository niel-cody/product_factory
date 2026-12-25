---
id: RUN-2026-12-20-16-source-check
type: run
title: Stories changed after their last source check, and why
status: draft
station: stories
owner: Sam Rivera
links: [RUN-2026-12-20-16, RUN-2026-12-20-15-grade, PRD-001]
sources: [factory/runs/RUN-2026-12-20-15/grader.md, factory/runs/RUN-2026-12-20-10/source-check.md, decisions/DEC-020-prd-001-story-rulings.md]
updated: 2026-12-20
graded: none
light: green
---

# Stories changed after their last source check, and why

Source-check step 6: a story changed only to apply a ruling, or only in where a home points after a sweep, needs no new check; ~~any other change gets a fresh check~~ any other change before its grade (a PRD amendment, say) gets a fresh check, and a rework against a grade does not: the next grade checks it (step 6 as aligned with prd-to-stories step 5 on 2026-12-20). This list names each story changed after its last check, the parts and the reason.

## What changed STORY-003 and STORY-010 without a check (major 3)
Not a ruling. STORY-003 AC7, E9 and E10, STORY-010 AC9, E16 and E17, and STORY-014's then AC9 and E10 were added in RUN-2026-12-20-10's third round to apply Rule 5 as amended by change F in RUN-2026-12-20-13 (the tentative sentence, a PRD amendment on Sam Rivera's yes), as `factory/runs/RUN-2026-12-20-10/source-check.md` records: "Rule 5 as amended in RUN-2026-12-20-13: the tentative case added to STORY-003 (AC7, E9, E10), STORY-010 (AC9, E16, E17) and STORY-014 (AC9, E10)." No DEC-020 call made them and no check read them after. STORY-014 was checked again in RUN-2026-12-20-15; STORY-003 and STORY-010 were not. Both need a fresh check.

## ~~Changed for a reason other than a ruling or a sweep: fresh check due~~ Changed to fix the grade's findings
| Story | Parts changed | Why |
|---|---|---|
| STORY-003 | AC7 (When added), E10 (copied time marked), Problem (cost added) | Grade minors 4, 13 and the Problem sweep; fresh check due for major 3 above, the PRD amendment, not for the rework |
| STORY-006 | AC2 (Rule 5's guide words quoted whole), AC5, E5, Must hold and test (new OQ3), Problem, Links (Rule 5), Constraints Rule 5 cell | Grade minors 7, 8 and 10; ~~fresh check due~~ no fresh check: a rework against a grade goes straight back to the grade (prd-to-stories step 5; source-check step 6) |
| STORY-007 | Story line (open tag removed), Links (Rule 14) | Grade minors 5 and 7; ~~fresh check due~~ no fresh check: a rework against a grade goes straight back to the grade (prd-to-stories step 5; source-check step 6) |
| STORY-009 | AC6 (When added), Out of scope row split in five, Hands off, Links (Rule 2), worked line | Grade minors 4, 7 and 11; ~~fresh check due~~ no fresh check: a rework against a grade goes straight back to the grade (prd-to-stories step 5; source-check step 6) |
| STORY-010 | AC9 merged into AC6 (same Given and When; Rule 5 second sentence), E16 to AC6, E17 to AC7, Constraints, Must hold, test, Problem (cost) | Grade major 1 and the Problem sweep; fresh check due for major 3 above, the PRD amendment, not for the rework |
| STORY-011 | AC6 split into AC6 (refusal) and AC7 (the tie moves), E7, Constraints, Must hold, tests | Grade minor 4; ~~fresh check due~~ no fresh check: a rework against a grade goes straight back to the grade (prd-to-stories step 5; source-check step 6) |
| STORY-012 | Problem (cost), worked line | Grade minor 14; ~~fresh check due~~ no fresh check: a rework against a grade goes straight back to the grade (prd-to-stories step 5; source-check step 6) |
| STORY-013 | Out of scope row split in two, Links (Rule 14, row 8) | Grade minor 7 and the Out of scope sweep; ~~fresh check due~~ no fresh check: a rework against a grade goes straight back to the grade (prd-to-stories step 5; source-check step 6) |
| STORY-014 | Criteria merged and renumbered from 10 to 8 (old 1 and 4 to AC1; 8 and 9 to AC7), AC8 When added, examples, Constraints, Must hold, tests (AC7 now names STORY-003 AC3's and STORY-010 AC6's tests for Rule 5's words), row 9 cell, Problem (cost), size S to M | Grade majors 1 and 2, minors 4, 9, 12 and 14; ~~fresh check due~~ no fresh check: a rework against a grade goes straight back to the grade (prd-to-stories step 5; source-check step 6) |
| STORY-015 | Out of scope row split in two | Out of scope sweep; ~~fresh check due~~ no fresh check: a rework against a grade goes straight back to the grade (prd-to-stories step 5; source-check step 6) |
| STORY-017 | AC4 (When added), Links (Rule 14), Problem (cost) | Grade minors 4 and 7 and the Problem sweep; ~~fresh check due~~ no fresh check: a rework against a grade goes straight back to the grade (prd-to-stories step 5; source-check step 6) |
| STORY-019 | Story line role (Sam Rivera, the tentative row's reader), size S to M | Grade minor 6 and major 2; ~~fresh check due~~ no fresh check: a rework against a grade goes straight back to the grade (prd-to-stories step 5; source-check step 6) |

The ruling rows touched by the renumbering keep their calls and say so: STORY-014's call 34 row reads "AC8 then: today's AC7, as renumbered in RUN-2026-12-20-16", and DEC-020 call 34 carries the same note.

## Changed to apply a ruling: no new check
| Story | Parts changed | Why |
|---|---|---|
| STORY-006 | AC5 (Rule 5's office words quoted, with AC3's notice beside them), E5, Constraints Rule 5 cell and a ruling row, test, Done line, Links; OQ3 closed | DEC-020 call 36, Sam Rivera, 2026-12-20; each changed line cites it |

## Changed only where a home points, after a sweep: no new check
| Story | Parts changed | Why |
|---|---|---|
| STORY-009 | Constraints Rule 13 cell: Home ~~STORY-014 (AC7)~~ STORY-014 (AC1) | Sweep: STORY-014's own Rule 13 cell is AC1 |
| STORY-010 | Constraints Rule 13 cell, as STORY-009; AC7's pointer to STORY-014 AC4 (was AC5) | Sweep after STORY-014's renumbering |
| STORY-016 | AC5 test, Leaves open: "the busy words themselves, tested in STORY-005 AC6" | Sweep of test homes |

## Still open from earlier rounds
STORY-009 AC5, AC7 and E6 to E8 stay `source check incomplete`, as before.

## Fresh checks of STORY-003 and STORY-010, for PRD-001's change F (last round)

Each list is kept as returned, then the fix for each item. These are the last check rounds for both stories. No fail needed a ruling, and none is carried as a contract fail.

### STORY-003

```text
STORY-003 source check
Fails:
- a · AC3, Then: "they see "This time is busy in your connected calendar. Change it there and Waypoint opens it at the next read." and "The departure stays closed."" shows Rule 5's closing sentence as on-screen words. In Rule 5, "The departure stays closed." is what happens, not what the guide sees: the guide's words are only "This time is busy in your connected calendar. Change it there and Waypoint opens it at the next read." Take the quote marks off "The departure stays closed." and write it as the result ("and the departure stays closed"). E4 and E8 ("AC3's words") inherit the error; they come right with AC3.
- b · AC3, Given: "a departure a busy time closed and still busy in a connected feed, closed by hand or not" leaves out "a solo guide's own", but it cites DEC-020 calls 2 and 15. Both calls are about a solo guide only: call 2, "A solo guide's departure closed both by a busy time and by hand"; call 15, "A busy time and a hand close both hold a solo guide's departure". As written, AC3 also covers outfitter departures closed by hand. There, calls 20 and 35 give some guides row 10's "Only your office can reopen this departure." and not Rule 5's words, and Rule 13 is `open: Q10`. Out of scope already hands those cases to STORY-010 and STORY-014. Narrow the Given to "a solo guide's own departure".
- c · Constraints, Rule 5 row: the column is headed "Quoted whole", but both messages are cut to "...". STORY-006, STORY-010 and STORY-014 all name STORY-003 as Rule 5's home ("Home: STORY-003"), and this row does not say so. Quote the guide's message in full in the row, mark the office's message as STORY-010's, and add "Home: this story" in Story's own.
- e · AC7, E9, E10 need the feed to mark tentative times in a form the read can use. PRD Q3 asks exactly that: "whether each kind of feed marks tentative times in a form the read can use". The grill keeps it as an assumption: "Feeds carry a tentative status ... in a form the read can use [A]. Tested by the engineering estimate (Q3)". None of the three carries a tag. Tag AC7, E9 and E10 `open: Q3`, or point to the story that holds the shared question.
- g · Examples, the Edges line: "the other edges are STORY-002's" hands off with no rule part cited. Constraints also hands Scope, Block for a solo guide, third sentence to STORY-004, and that hand-off is in neither Out of scope nor Hands off. Add Out of scope rows citing Rule 2's multi-day clause and its fourth to sixth sentences (D7, D11, D17) → STORY-002, and Scope's third sentence → STORY-004, each with the part kept. Add both stories to Hands off. Both stories were opened and hold these parts.
- g · First tests: no test protects E4, the case where a hand close stays after the refused reopen (DEC-020 call 15). The end-to-end test covers E8 only, and the AC2 unit test covers E3 and E7. Done still says call 15 holds "in AC2, AC3 and AC6 and their tests". Add E4 to the end-to-end test or to the AC2 unit test, with "the hand close lifted by the refusal" under Must reject.
Conflicts:
- None found.
Not read:
- None. Opened: PRD-001 in full, PRD-001-grill, DEC-020, context/glossary.md. Hand-offs confirmed in STORY-001, STORY-002, STORY-004, STORY-006, STORY-009, STORY-010 and STORY-014.
Passes: d, f, h
```

Fixes, in the list's order:
1. AC3 keeps Rule 5's guide words in quotes and gives "and the departure stays closed" as the result, not as words on screen. E4 and E8 ("AC3's words") come right with it.
2. AC3's Given now reads "a solo guide's own departure", as calls 2 and 15 rule; outfitter hand closes stay with STORY-010 and STORY-014.
3. The Rule 5 row's own cell reads "Words: AC3, the guide's; the office's: STORY-010 AC6; tentative (AC7); Home: this story". The row keeps both messages cut to "...", since `story-contract.md` (Screen words) cuts the words in the rule's row and quotes them whole in the criterion, which AC3 does; the home is now named.
4. AC7, E9, E10 and their Must hold line carry `open: STORY-002 OQ1`, where PRD-001 Q3 is held; Open questions lists it as held, and Links names Q3.
5. Out of scope adds "Overlap edges" (Rule 2's multi-day clause and fourth to sixth sentences, to STORY-002; kept: tentative times, AC7, and the minute edge, E2) and "Seats already sold" (Scope, Block for a solo guide, third sentence, to STORY-004). Hands off names both; the Edges line points to Out of scope.
6. The AC2 unit test now protects E4 too and rejects "the hand close lifted by the refusal", so call 15 holds in a test for AC3 as Done says.

To fit 400 words, the worked line, the Edges line, the story line and Problem's own sentence were shortened, with no change of meaning. 399 words, 7 criteria.

### STORY-010

```text
STORY-010 source check
Fails:
- a · AC4 reads Then they see "Your office chooses this for each departure." and "the choice stays as it was". Row 3 reads: A guide on the account who tries sees "Your office chooses this for each departure." and the choice stays as it was. Putting "the choice stays as it was" in quotes after "they see" makes an outcome read as words on screen. Write: Then they see "Your office chooses this for each departure." and the choice stays as it was.
- a · AC6 quotes the office's words in full but cites "Rule 5, first and second sentences". The words sit in Rule 5's office sentence ("The office sees: ...") and "The departure stays closed." is its last sentence; neither is cited. Cite Rule 5's office sentence and last sentence beside the words (Must hold AC6 likewise).
- b · AC6, and the Out of scope row "Row 4 for the guide" ("kept: the office's parts (AC6)"), claim row 4's office parts, but AC6's When is row 3's action, "sets a departure to open". Row 4's action is "Reopen a departure closed by a busy time" and its office part is "the office sees the office's words in rule 5; the departure stays closed". Either add the office's reopen try (row 4) to AC6 and an example, or label "sets it to open" covering both rows as the story's own reading.
- b · E8 cites "Rule 3, D11" for a departure whose 09:00 start is read in Paris time because its meeting point is there. That comes from D17: "a departure's local time is the time zone of its meeting point". Add D17 to E8's Source.
- b · E16's Given ("a time marked tentative 11:00 to 12:00 closed it", on E2's choice, a departure chosen to close) applies Rule 2's tentative edge to a departure the office chose to close, which only DEC-020 call 6 ("Yes, the edges hold.") allows. E16 cites "Rule 5" only, and AC6 cites "Rule 2, fourth sentence" without the call. Cite DEC-020 call 6 on E16 and AC6.
- c · Must hold lines for AC1 and AC2 add "Rule 10", which neither AC1 nor AC2 cites, and no Constraints row or hand-off holds Rule 10. Make each Must hold line a pointer to exactly the AC's citations, or cite Rule 10 on the AC (it is held in STORY-009, Constraints, "Words: AC3", AC2).
- e · Must hold labels AC4 and AC5's open: Q10 "the story's own reading" (Q10's Blocks cell names rows 2, 8 and 10, not row 3), but AC8 rests on the same row 3 and D2 and its Must hold line carries a bare open: Q10. AC4, AC5, AC8 and E11, E12, E15 carry no label on the criterion or row itself. Put the label on each criterion and row whose Q10 tag goes past Q10's words, AC8 included, or give AC8's tag its PRD line.
- e · First tests, Integration row, gives "Leaves open: How often reads run (PRD-001 Q3)" for AC7, and Q3 also asks "whether each kind of feed marks tentative times in a form the read can use", which E7, E16 and E17 rest on (the grill's assumption: "Feeds carry a tentative status, and for most busy times a time zone, in a form the read can use [A]. Tested by the engineering estimate (Q3)", which E8 and E9 also rest on). No AC or row carries open: Q3, and Open questions holds only Q10. Tag the touched criteria and rows open: Q3 and list Q3 (or where it is held), or say in the story why Q3 changes no result here.
- f · E15's When, "then sets another to "keep open"", names a second departure with no values, no source and no illustrative mark, and no state (whether a busy time has already closed it, which Rule 3's fourth sentence would decide). Give it its own values and mark them illustrative, or drop it.
- g · Out of scope, "The first list", says "kept: first two (AC1, AC8)", but Scope's second sentence ("Once a busy time has closed a departure, the office's choice cannot open it while the feed still reads busy (rule 5); the office sees why ...") is kept in AC6. Name AC6.
- g · Out of scope, "Undecided departures", says "kept: the rest (AC1 to AC3, AC8)", but Rule 3's fourth sentence ("it never reopens one that a busy time has closed while the feed still reads busy (rule 5)") is kept in AC6, which cites Rule 3. Name AC6.
- g · Out of scope, "Other viewers", says "kept: none", while Constraints row 5 gives "the outfitter account's view" as the story's own and AC1 cites row 5. The two copies disagree. Make the Out of scope row name the outfitter account's view as kept (AC1).
- g · Build brief Hands off names STORY-006 (Rule 6) and STORY-013 (Rule 11), and Constraints gives Rule 2 "Home: STORY-002", but Out of scope has no row for any of them, and Rule 10 (Links, Must hold) is handed off nowhere though STORY-009 holds it. Give Out of scope a row for each (part handed off, part kept, where it went: Rule 2 all but its edges to STORY-002, kept: the edges via call 6 (AC2); Rule 6 all but its first sentence; Rule 11 all but its second sentence; Rule 10 to STORY-009) so the table and Hands off list the same hand-offs.
- h · Scope, Show the read's state ("Closed dates read "Busy (connected calendar)".") is cited nowhere, yet AC6 ends "the departure stays closed, shown so to the office" and E13 "shown so to the office" with no words for the closed state. Either cite that line for what the office sees on a closed departure, or hand it off to STORY-005 (its AC2 holds it for the guide) and say the office's view of a closed departure has no PRD words beyond row 5's busy times against its departures.
Conflicts:
- None found.
Not read:
- None. Read: the story, PRD-001 (every section), PRD-001-grill, context/glossary.md, decisions/DEC-020 (call 6 and all others). Sibling hand-offs confirmed: STORY-009 (Scope third to fifth sentences, Rule 3 third sentence, Rule 10, AC2), STORY-003 (Rule 5 guide's words, row 4 guide's parts), STORY-005 (row 5 but its last sentence), STORY-015 (row 5 last sentence), STORY-016 and STORY-004 (Rule 4 split), STORY-014 (Rule 13, AC1 and AC4), STORY-011 (row 7), STORY-006 (Rule 6 first sentence), STORY-013 (Rule 11 first three sentences), STORY-002 (Rule 2 home), STORY-012 (OQ1 holds Q10 whole).
Passes: d
```

Fixes, in the list's order:
1. AC4 reads: Then they see "Your office chooses this for each departure." and the choice stays as it was.
2. AC6 and its Must hold line cite "Rule 5, first, second, office's and last sentences".
3. AC6's When adds row 4's action: "When the office sets it to open or tries to reopen it". New E18 is the reopen try (Rule 5, row 4); E13 now cites row 3 alone. Out of scope's row 4 line stands: the office's parts are kept in AC6.
4. E8's Source adds D17.
5. AC6, E16 and the AC6 Must hold line cite DEC-020 call 6; the call 6 ruling row names AC2, AC6 and E16.
6. The AC1 and AC2 Must hold lines drop Rule 10. Rule 10 is handed to STORY-009 in Out of scope and Hands off.
7. AC4, AC5, E11 and E12 carry "the story's own reading" on their `open: Q10` tag itself. AC8's Must hold line gives its tag its line: Rule 3 and D4, which Q10's Blocks cell names, as for AC2 and AC3.
8. AC2, AC6, AC7, E7, E8, E9, E16 and E17 carry `open: STORY-002 OQ1`, where Q3 is held; Open questions lists it as held, Links names Q3, and the Must hold lines say which rows.
9. E15 keeps one departure set to close. New E19 sets a second departure to "keep open", with its own illustrative date and no busy time over it; the AC3 unit test protects E19.
10. "The first list" now keeps the first two sentences in AC1, AC6 and AC8.
11. "Undecided departures" now keeps the rest in AC1 to AC3, AC6 and AC8.
12. "Other viewers" now keeps the outfitter account's view (AC1), as the Constraints row 5 cell says.
13. Out of scope adds one row each: Rule 2's last sentence to STORY-002 (kept: the rest, by call 6, AC2); Rule 6 all but its first sentence to STORY-006 (kept: the first, AC7); Rule 11 all but its second sentence to STORY-013 (kept: the second, AC7); Rule 10 to STORY-009. Hands off lists the same.
14. "Shown so to the office" is gone from AC6 and E13. Scope, Show the read's state is handed to STORY-005 in Out of scope and Hands off, with the note that the office's view of a closed departure has no PRD words beyond row 5's busy times against its departures; Links names it.

STORY-010 stays at 8 criteria; no fix needed a ninth, so nothing was split. To fit 400 words, the worked line, the Edges line and the story line were shortened, with no change of meaning. 397 words.

## Plan
No story fails contract. Nothing is waiting on Sam Rivera from these checks. STORY-009 AC5, AC7 and E6 to E8 stay `source check incomplete`, as above.


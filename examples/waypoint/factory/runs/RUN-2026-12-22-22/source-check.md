---
id: RUN-2026-12-22-22-source-check
type: run
title: Source check of the changed and new stories, rounds 1 and 2
status: draft
station: stories
owner: Sam Rivera
links: [RUN-2026-12-22-22-round-1, PRD-001, PRD-001-grill]
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, context/glossary.md]
updated: 2026-12-22
graded: none
light: amber
---

# Source check of the changed and new stories, rounds 1 and 2

**source check ran in the same context.** This client offers no tool to start a sub-agent, so no fresh checker could be given a story path and PRD-001's path alone. The check ran in sequence, in the context that made the cut, as the source check's "Without sub-agents" part allows. That is not a clean read, and no story below is reported as passed. A fresh session should repeat the check, one checker per story, before the stories reach `story-to-tests`.

Stories checked, as applied on 2026-12-22: STORY-001, 002, 003, 006, 009, 010, 013, 014, 015, 018, 019, 020, 021, 022, 023 and 024.

## How it ran

| Check | How | Stories |
|---|---|---|
| a, b: quoted words | Every phrase in straight quotes in parts 1 to 8, outside Constraints, looked up in PRD-001, its grill record, the glossary and the decision files | all 16 |
| b, c: one home | Every rule quote in Constraints compared with PRD-001's rules 1 to 17: 81 quotes, none differ | all 16 |
| e: tags | Each criterion's cited rules checked for an `open: Qn` the criterion lacks, then each hit read at sentence level | all 16 |
| f: values | Each example row's Source cell checked for a copied, calculated or illustrative mark | all 16 |
| g: hand-offs | `check-set.mjs`: every hand-off lands in a story whose Constraints quote it, and every question is held | all 16 |
| b, d, h: read line by line | Each criterion read against the rule sentences and decisions it cites | STORY-021 and STORY-023 only |

## The lists

```
STORY-006 source check (same context)
Fails:
- b · OQ1 quotes PRD-001 Q3 as it stood before grill sessions 2 to 7. Q3 now also asks "what a feed's link opens to whoever holds it (PRD-001 D19)" and prices "judging overlap again when a departure is edited (PRD-001 D20)". Quote Q3 whole as it stands. Drafted: drafts-2.md, S2-3.
- f · E3, "E1's feed, failing past the time Q3 sets", reuses E1's value with no copied mark. Add "copied: the feed, from E1".
Not read line by line: b, d, h on the criteria.
```

```
STORY-018 source check (same context), on the drafted edits for R1-6
Fails:
- b · S2-2's AC4 and its ruling row cite Sam Rivera's words from a run file, `sam-review.md`, R1-6. A ruling with no decision file is a check b fail. Write the ruling as a decision file and cite it there. sam-round-2.md, S2-4.
Not read line by line: b, d, h on the criteria.
```

```
STORY-024 source check (same context), on the drafted edits for R1-5
Fails:
- b · S2-1's AC1, AC4, E1, E4 and ruling row cite a run file for R1-5, as for STORY-018. sam-round-2.md, S2-4.
Not read line by line: b, d, h on the criteria.
```

```
STORY-003, 010, 013, 014 and 019 source check (same context)
Fails:
- f · Rows that reuse another row's values with no copied mark: STORY-003 E4, E7, E8; STORY-010 E2, E10, E11, E12, E13, E14, E15, E17, E18; STORY-013 E1, E9; STORY-014 E2, E4, E6; STORY-019 E4, E5. Each gives "E1's departure" or the like, which is copied, but its Source cell does not say so. Add "copied: <the value>, from En" to each.
Not read line by line: b, d, h on the criteria.
```

```
STORY-021 source check (same context)
Fails: none found.
Notes:
- AC6 cites D34 and D54, which also put an edit's and a switch's close into D28's count of checkouts completed after a close. No story holds that count. Sam Rivera's R1-8 answer calls D28 a reading; held there, not a fail.
Passes not claimed: same context.
```

```
STORY-023 source check (same context)
Fails: none found.
Passes not claimed: same context.
```

```
STORY-001, 002, 009, 015, 020 and 022 source check (same context)
Fails: none found by the checks above.
Notes:
- STORY-001 E11: "abc123" is not in PRD-001; the row marks the link illustrative. Not a fail.
- STORY-022 AC5 and AC6, STORY-023 and STORY-024: the tag check flagged Q11, Q14 and Q15, which rule 15 and rule 17 carry on other sentences than those the criteria cite. Read at sentence level: not a fail.
- STORY-020 AC3, E5 and E6 read D57 as it stands; they wait for grill session 8.
Not read line by line: b, d, h on the criteria.
```

## Fixes

None of these fixes is applied. S2-3 is drafted in `drafts-2.md`. The rest are proposed in `sam-round-2.md`, for Sam Rivera's answer.

## Round 2: one fresh checker per story

Run on 2026-12-22, after round 1's fixes, the re-cut and the 16 re-quotes. The caller started one fresh general-purpose sub-agent per story, 19 in all: the 16 above plus STORY-004, 007 and 016, changed by the re-quotes. Each was given only the story's path, PRD-001's path and the grill record's path, with the method in `skills/prd-to-stories/references/source-check.md`. None could open a run file. Each list is kept as returned, in `source-check/`, and copied below.

| Story | Fails | Conflicts |
|---|---|---|
| STORY-001 | 7 | 0 |
| STORY-002 | 4 | 0 |
| STORY-003 | 3 | 0 |
| STORY-004 | 10 | 0 |
| STORY-006 | 7 | 1 |
| STORY-007 | 8 | 1 |
| STORY-009 | 9 | 1 |
| STORY-010 | 7 | 0 |
| STORY-013 | 8 | 1 |
| STORY-014 | 11 | 1 |
| STORY-015 | 5 | 1 |
| STORY-016 | 7 | 0 |
| STORY-018 | 3 | 0 |
| STORY-019 | 12 | 0 |
| STORY-020 | 10 | 0 |
| STORY-021 | 6 | 1 |
| STORY-022 | 6 | 0 |
| STORY-023 | 10 | 1 |
| STORY-024 | 11 | 1 |
| All 19 | 144 | 9 |


### STORY-001

```
STORY-001 source check
Fails:
- b · AC4's Then quotes Rule 1's first sentence from "stores only", and drops its opening clause, "Apart from the pilot counts in rule 14". That clause is the exception to "only", so AC4 read alone says nothing else from a feed is stored, which a pilot build that keeps rule 14's counts and closure marks breaks. Out of scope hands the clause to STORY-019, but AC4 leans on the sentence it qualifies, so it is kept here. Cite Rule 1 by id for what is stored, or carry the clause with "(STORY-019)" beside it.
- b · E11's Then reads "Each sees calendar.example.com and no more". Rule 16 and the last row of who may change it limit the link to its site. They do not limit the feed. Row 1 lets support see that a feed is connected and when it was last read, and Scope, Show the read's state shows the guide when it was last read and whether that read worked. Write "and no more of the link".
- b · AC5's Given reads row 1's last cell, "Anyone else trying", as anyone but the guide, and E6 picks a support agent. Row 1 puts support agents in its view column. Row 2 adds "the office included" where it means a viewer to see the words, and row 1 names no viewer. So a support agent seeing row 1's words is the story's reading, and E6 marks who tries as illustrative. Use an actor row 1 plainly covers, such as another guide, or label the support agent case the story's own reading.
- c · Two copies of one kept part disagree. Out of scope, Multi-day and travel, keeps Scope, Block for a solo guide, second sentence, "its first clause (AC1)". The Constraints row for that section keeps "the second's first clause (AC1, AC7)", and E8 runs on E1's four-hour departure. Make the Out of scope cell "(AC1, AC7)".
- e · OQ3 is a stop on the whole story ("so it waits", DEC-020 call 13), and Done holds the story until it clears. Yet only AC1, AC3 and AC7, with E1, E4 and E8, carry open: OQ3. AC2 shares AC1's departure and read, and AC4, AC5 and AC8 hold what a connected feed stores, who may change it and how its link shows. STORY-011 AC8 tags the same Rule 16 test with STORY-001 OQ3, while this story's AC8 has no tag. Tag every criterion the kill could cut, which is all but AC6, with their rows, or say in OQ3 why the others do not wait.
- e · OQ1 adds, after quoting PRD-001 Q2 whole, "the first part may change rules 1 and 7, the second rules 4, 11 and 17 (PRD-001 D37, D47)". No PRD line splits the parts that way. The register row in Risks blocks "rules 1, 4, 7, 11, 14 and 17" as one list, Q2's own Blocks cell names rules 4, 11 and 17, and Q2's first part names rule 14 itself. D37 and D47 support only the second part. Label the split the story's own reading, or cite the register row's Blocks cell as it stands.
- g · Out of scope, Closed dates' words, cites "Scope, Show the read's state, second sentence". The second sentence is the zone-less notice (PRD-001 D23); "Closed dates read "Busy (connected calendar)"" is the last sentence. So the line's label and its citation name different parts, and the first and last sentences of a section Links lists are handed nowhere. The brief's Hands off line repeats "second sentence". STORY-005 holds all three (its AC2 and AC8, and its Constraints row quotes the section whole), so the fix is the citation: hand off the section's first, second and last sentences to STORY-005, kept: none. E10's zone-less read is what raises the second sentence's notice here.
Conflicts:
- None found that touch this story.
Not read:
- PRD-001-grill.md from line 280 on (sessions 5 to 8): searched for this story's rules, terms and story id, not read line by line. Nothing found there changes a criterion here.
- context/glossary.md: only the four quoted entries were checked, each found word for word.
Passes: a, d, f, h
```


### STORY-002

```
STORY-002 source check
Fails:
- c · The story line's so-that clause, "so that only departures I cannot run close", promises more than its sources give. DEC-008, which D7 roots in, names the trade-off: "Tentative times that never firm up close departures for nothing", and AC2 and E3 close on such a time. DEC-013, which D1 roots in, names the other side: "A busy time during travel to the meeting point, or during an overrun, closes nothing unless the guide blocks it". So the clause narrows AC2 and contradicts both trade-offs. Write the outcome without "only", for example "so that a departure closes when a time in my calendar truly overlaps it, and not when it only meets it".
- f · E5, E6, E7 and E8 rest on offsets that are neither copied, calculated nor marked: "UTC+13 on 13 March 2027" (E5) and "Paris being UTC+1 on 13 March 2027" (E6, and used in E7 and E8). E5's Source marks "the date", one date, though the row holds two (Saturday 13 March and the all-day Friday 12 March). Name where each offset comes from (the time zone rules for Paris and Auckland on that date) or mark it, and mark both of E5's dates. The brief's AC4 test also says "real moments do not move with the clocks, so E6 and E7 hold on any date". That is wrong for E7: from 28 March 2027 Paris is UTC+2, so 07:00 to 08:00 UTC is 09:00 to 10:00 in Paris and closes the departure. Its Leaves open should name the clock change, not "nothing".
- g · Out of scope, Plain overlap, hands "the first clause of its second" sentence of Rule 2 ("A departure runs from its start time for the trip's length") to STORY-001, and the Constraints row's own cell does not list it as tested here. Yet every edge in this story rests on it: AC1's "starts the minute it ends" needs the departure's end, and E1, E2, E5, E6, E7 and E8 compute it ("09:00 + 4 hours = 13:00"). The contract makes a sentence a criterion leans on kept. Keep the first clause here as well, with the criteria and rows that use it (AC1, AC3 to AC5; E1, E2, E5 to E8), in both the Out of scope line and the Constraints row.
- g · The two Rule 2 lines in Out of scope name their kept part only by pointing at each other: Plain overlap says "kept: the rest, but the next line", and An edit to a departure says "kept: as above". Neither takes one of the contract's three forms, so a reader cannot tell what is kept without resolving the loop. Write the part in each, for example "kept: the second sentence, the third sentence's first clause and the fourth to seventh sentences (AC1 to AC6; E1 to E9)" on the edit line, and the same, less the first line's parts, on the first.
Conflicts:
- None found. Rule 2, Scope (Block for a solo guide), D1, D7, D11 and D17 and their root decisions (DEC-013, DEC-008, DEC-012, DEC-019) agree on every case the story shows.
Not read:
- None. Hand-offs confirmed by opening only the named stories: STORY-001 quotes Rule 1, Rule 2 (Home: STORY-002) and Scope, Block for a solo guide, and holds the tentative mark (AC4) and the wholly before or after rows (E2, E3); STORY-021 keeps Rule 2's third sentence; STORY-010 keeps Rule 3's first, second and fourth sentences; STORY-009 keeps its third; STORY-004 quotes Rule 4 and names STORY-016 for the office's part; STORY-006 OQ1 holds PRD-001 Q3 and the grill's feed-format assumption on time zones.
Passes: a, b, d, e, h
```


### STORY-003

```
STORY-003 source check
Fails:
- h · Rule 4 is cited nowhere in the story, yet its D55 clause bears on every reopen the story makes: "a seat held before the close whose 48 hours have not run out when the departure opens again can be paid for, as a new booking on an open departure (PRD-001 D55)". AC1, AC4, AC6 and AC7 each open a departure again, so each meets it. D55 is decided at low (0.4), with PRD-001 Q13 open as its check, and "A no reverses D55" (grill record, session 6). The story has no Out of scope line for Rule 4 and no held-in line for Q13, so a builder reading only this page does not know a reopen can let a held seat be paid. Add an Out of scope line handing Rule 4's D55 clause to the story that holds Rule 4 (STORY-001's brief hands Rule 4 to STORY-004; confirm it holds the clause), with "kept: none". If any criterion here keeps it instead, quote it in Constraints and carry Q13 with its tag on each criterion and row it touches.
- b · AC6, "Given a solo guide's own departure the guide closed by hand and no busy time over it", rests on DEC-020 calls 2 and 15. Call 2's question is a departure "closed both by a busy time and by hand", and call 15's is a refused reopen while the time is busy. AC6's Given covers any hand close, including one no busy time ever touched, and does not say that wider reading is the story's own. Call 15 does not support AC6 at all, and AC2 cites call 15 too though AC2 has no refused reopen; the Constraints row for call 15 gives it to AC3 only. Narrow AC6's Given to a departure closed both ways whose busy time has gone, as E7 is, citing call 2; or label the wider case the story's own reading and cite the glossary's Block, which Terms already quotes ("Each lifts only by its own route."). Drop call 15 from AC2, AC6, E3, E7 and their Must hold lines, or list AC2 and AC6 in its Constraints row with the reason.
- g · Out of scope, "An edit to a departure", hands "Rule 2, third sentence" to STORY-021 with "kept: none". That sentence opens "A departure that ends before the busy time starts, or starts after it ends, is not closed by it", which is no edit rule, and AC4 and E5 lean on it: Saturday opens because the moved time no longer overlaps it. STORY-002 hands STORY-021 only "Rule 2, third sentence, after its first clause", and STORY-001 keeps that first clause (its AC2). STORY-021 claims the whole third sentence, so the set also disagrees with itself; the set's grade should settle which story holds the first clause. In this story, write "Rule 2, third sentence, after its first clause" and keep the first clause by id (AC4, E5), or name its home. The "Overlap edges" row has the same gap: its kept cell omits the second sentence's first clause, which E1 calculates from (09:00 + 4 hours = 13:00) and E5 copies, and Rule 2's seventh sentence, on travel, is neither kept nor handed off (STORY-002 holds it).
Conflicts:
- None found. Rule 5's guide words promise a reopen "at the next read" that AC2 withholds from a departure also closed by hand, but DEC-020 call 2 rules that "Rule 5's words show while the time is busy", and the story quotes that call.
Not read:
- None. The grill record was searched for this story's terms (reopen, by hand, tentative, Rule 5, next read, solo guide, STORY-003, D55, Q13) and its decisions-reached lists scanned, not read line by line. Siblings opened only to confirm hand-offs: STORY-001, STORY-002, STORY-004, STORY-006 (Rule 6, Rule 5 test home, OQ1 holding PRD-001 Q3 with the tentative-format part), STORY-009, STORY-010, STORY-014 and STORY-021. Each holds what this story hands it, except the Rule 2 split above.
Passes: a, c, d, e, f
```


### STORY-004

```
STORY-004 source check
Fails:
- b · Build brief, Terms, the Clash line, "here, a busy time over a departure with bookings (the story's own; the glossary hears "clash" for a double-booking)", misreports its source. The glossary has its own Clash row: "A booking or a held seat on a departure that a busy time from a connected feed overlaps, ...", and "clash" left the Double-booking row's heard words at PRD-001 D28 (glossary change log, 2026-12-21). The story's version also drops held seats, which AC1 and E7 need, and the booking a late checkout completes, which AC3 and E6 need. Quote the glossary's Clash row, or cite PRD-001 D28, and drop the story's own reading.
- b · AC4, and its Must hold line, cite D21 for "no clash is shown". D21 covers a seat held before a close, and AC4 has none. The condition that decides AC4 is Scope, Tell the guide of a clash, "a departure that already has bookings or held seats", with Rule 4's same words and D28's meaning of a clash. Cite those, and drop D21 from AC4 and its Must hold line.
- c · Rule 2 has two homes that disagree. Its Constraints row says "Home: STORY-002" for the whole rule, but Out of scope hands STORY-002 only "its multi-day clause and its fourth to seventh sentences" with "kept: none", though AC1 cites Rule 2 for its first sentence. The third sentence's edit, which STORY-002 sends on to STORY-021, sits in neither line. A rule quoted with "Home:" needs no Out of scope line: drop that line, or make its kept cell "its first sentence (AC1)" and add the third sentence's edit with its home.
- c · Constraints, Scope, Block for a solo guide row, "third sentence; Home: STORY-001 for the first two". STORY-001 keeps only "first sentence and the second's first clause"; STORY-002 keeps the second sentence's multi-day and travel clauses. The fourth sentence ("When the busy time ends or is removed ... unless the guide closed it by hand.") has no home here and no Out of scope line. Name each part's home as those stories hold it, and give the fourth sentence one.
- e · OQ1 asks whether "the time" is the departure's time or the busy time, and cites neither source that bears on it. Who may change it, row 5, lets the guide see "the busy times a feed holds" "for their own feeds", so nothing bars a solo guide's clash from showing the busy time. DEC-020 call 21 weighed Scope, Tell the guide of a clash, and Rule 4 as showing the busy time, and ruled that a guide tied to a company feed sees "the departure and its time, not the busy time" (STORY-016's case). Cite row 5 and call 21, apply call 21 only to its own case, and say which part of OQ1 stays open: the words, and the solo guide's time if row 5 is not taken to settle it.
- f · E4 and E6 take their departure from "STORY-001's E1", and neither Source cell says whether those values are copied or illustrative. E4's Source names only the Scope line; E6 marks only "the times". A sibling's row is not a source this check can read. Write the departure out (or use this story's E1, as E7 does) and mark the date, start and length illustrative, as E1 does.
- g · Out of scope, Paying for a held seat, hands STORY-015 "Rule 4, second sentence, its clause on paying for a seat held before the close". Rule 4's second sentence has a second clause on a held seat: "a seat held before the close whose 48 hours have not run out when the departure opens again can be paid for, as a new booking on an open departure (PRD-001 D55)". This story neither keeps nor hands it off. STORY-015 holds both clauses (AC3, E5 and AC4, E6). Write "its clauses on paying for a seat held before the close and on a hold still running at the reopen".
- g · Rule 4's third sentence lets a checkout complete as a clash when "a read, an edit to the departure (rule 2) or the office's switch to close (rule 3)" closes it (D6, D34, D54), and the quoted Scope line cites D34 too. The Constraints row and the Out of scope kept cell keep "the guide's part", which takes in a solo guide's own edit, but AC3, E3 and E6 cover a read only. Add the edit's close to AC3's Given with a row, or hand off "Rule 4, third sentence, the edit's close" to the story that holds it and name it.
- g · E5, "An outfitter departure the office chose to close ... busy 10:00 to 11:00 on the leading guide's feed", rests on Rule 3's first and second sentences (which departures a guide's busy time applies to, and the office's choice). Out of scope hands those to STORY-010 with "kept: none". Either name them kept for E5, or drop E5 and leave the outfitter case to STORY-010 and STORY-016.
- g · Out of scope, The office's clash in Scope, keeps "the guide's part (AC1, AC3)", but AC4, E1, E3 and E4 cite Scope, Tell the guide of a clash, too. A kept part lists exactly the criteria and examples that use it. Write "(AC1, AC3, AC4; E1, E3, E4)".
Conflicts:
- None found. The sources agree on what a solo guide's clash does; the open point on what it shows is an unanswered question (OQ1, and the e fail above), not a clash.
Not read:
- STORY-001 E1, named as the Given of E4 and E6. Only STORY-001's Constraints were opened, to confirm the homes this story names; E4's and E6's departure values could not be checked.
Passes: a, d, h
```


### STORY-006

```
STORY-006 source check
Fails:
- b · AC4, "Then it opens at that read (STORY-003 AC1)", drops a condition from the criterion it points to. STORY-003 AC1's Given reads "not closed by hand and with no other busy time over it". AC4 keeps "not closed by hand" but not "no other busy time over it". Rule 2 closes a departure "if and only if" a busy time overlaps it, and Scope, Connect a feed says "A guide may connect more than one feed". So a second busy time, from this feed or another (working or broken), still holds the departure, and AC4 as written opens it. Give AC4's Given "and no other busy time over it", as STORY-003 AC1 has it, or cut AC4's own Then and point to STORY-003 AC1 for when it opens.
- b · AC2's Given names no feed and no departure, but DEC-020 call 17 rules only for "a guide's reads" failing, and E2 is a solo guide's own feed. Two cases change the result. On an outfitter departure also closed by hand, call 34 (not cited) gives any guide other than the one whose feed fails row 10's "Only your office can reopen this departure.". Rule 13 is handed to STORY-014 with "kept: none". On a company feed tied to the guide, "AC3's notice" does not exist, because AC3 holds only "a guide's own feed". Limit AC2's Given to a solo guide's own departure and own feed, as E2 is. Otherwise cite call 34 and Rule 13 for the outfitter case and say which notice a company feed gets.
- b · AC5 covers "an outfitter departure a failing feed blocked", so it includes a company feed tied to the guide (Rule 3, first sentence). But "AC3's notice" exists only for a guide's own feed, and the company feed notice (Rule 6, third and fourth sentences; Scope, When a feed breaks, third sentence) is handed to STORY-017. Call 36 says "STORY-006's failed-read notice", and this story now holds that notice only for a guide's own feed. For a company feed, name STORY-017's notice by id (Rule 6, third sentence), or limit AC5 to a guide's own feed and hand the company case to STORY-017.
- c and h · Who may change it, row 3 (PRD-001 D25) is cited nowhere and is not in Links. It says that an office that sets a departure to open after a busy time closed it, "while the feed still reads busy", sees the office words in rule 5, "and the departure stays closed; the choice is kept, and the office also sees "Your choice is saved: from the next busy time on, this departure stays open."". Rule 3's fourth sentence says the same ("a choice set then is kept, the office is told so"). AC5 says nothing about whether the choice is kept or whether those words show. Its named test home, STORY-010 AC6, asserts both for a feed still busy. The Constraints row for Rule 3 settles the gap in the story's own column ("its fourth sentence does not cover a feed that cannot be read, so Rule 6 holds (AC5)"). Yet Out of scope keeps that same fourth sentence for AC5 ("kept: the second and fourth sentences, AC5, E5"). Cite row 3, and carry the case as the conflict below. Do not settle it in the Constraints row.
- e · AC2 and AC5 each end with "AC3's notice ... once due", and E2 and E5 rest on them. When the notice is due waits on OQ1, and its words wait on OQ2. None of the four carries "open: OQ1, OQ2". "Once due" also goes beyond calls 17 and 36, which say only "beside them". It is a reading drawn from DEC-020 call 3 ("the notice waits on Q3"), which neither criterion cites. Add the tags to AC2, AC5, E2 and E5. Then cite call 3 for "once due", or label it the story's own reading.
- g · Constraints, Scope, Block for a solo guide row says "Home: STORY-001" for the whole cell. STORY-001 keeps only "first sentence and the second's first clause" and hands the fourth sentence to STORY-003 ("Reopening | Scope, Block for a solo guide, fourth sentence | STORY-003"). STORY-003 quotes it as "fourth sentence". AC4 rests on that fourth sentence. Write "Home: STORY-001 for the first two sentences; fourth sentence: STORY-003 (AC4)".
- g · AC1's Given leaves out "a company feed untied when its guide leaves (STORY-017)", citing DEC-020 call 4 ("Rule 12 wins: untying deletes the busy times"). Out of scope hands Rule 12 to STORY-017 with "kept: none". It hands Rule 11's first three sentences, where a leaving unties the feed, to STORY-013 with "kept: none". A criterion that leans on a handed-off sentence makes that sentence kept. Call 4 rules on any untie, and "when its guide leaves" leans on Rule 11 (and call 27, not cited). Set Rule 12 to "kept: by id (AC1)". Then either reword AC1's carve-out to "other than an untied company feed (Rule 12; DEC-020 call 4), held in STORY-017 AC1", or cite Rule 11's first sentence and call 27 and keep that sentence by id.
Conflicts:
- AC5: the office sets an outfitter departure to open while a feed's reads fail. Rule 3's fourth sentence and Who may change it, row 3 (D25) say the choice "is kept" and the office "also sees "Your choice is saved: from the next busy time on, this departure stays open."", "while the feed still reads busy". STORY-010 AC6, which AC5 names as its test home, asserts both. DEC-020 call 36 gives the office "Rule 5's office words with the failed-read notice beside them" and says nothing of the choice. The story's own reading, that the fourth sentence does not cover a feed that cannot be read, is a choice nobody made. Example: an office sets "keep open" at 19:00 Friday (E5). Under row 3 the choice applies from the next busy time and the office is told so. Under the story's reading, nobody can say whether the choice holds after the first read that works. Carry it as an owner question, citing Rule 3, row 3 and call 36, with "open: OQn" on AC5 and E5.
Not read:
- none. Every cited source was opened: PRD-001 (in full), PRD-001-grill (Q3, Rule 6, G57 and the assumption OQ1 quotes), DEC-020 (in full), DEC-011, context/glossary.md, and models/MOD-001 for rule 6 cases. designs/ holds no screens for PRD-001. Siblings opened only to confirm named homes: STORY-001, STORY-002, STORY-003 (AC1, AC3, Rule 5), STORY-005 AC3, STORY-007, STORY-009, STORY-010 (AC6, Rules 3 and 5), STORY-013, STORY-014, STORY-017 (AC1, Rules 6 and 12, Scope row) and STORY-018. Each holds what this story names, except as listed above.
Passes: a, d, f
```


### STORY-007

```
```
STORY-007 source check
Fails:
- b · AC5, "Given another feed whose busy time overlaps the departure, When one feed is removed, Then the departure stays closed", drops the condition its own source carries. Rule 3, which AC5 cites and whose Constraints note says it "decides what a busy time closes (AC5)" for an outfitter guide's feed, says "A busy time closes a departure only as the office has chosen for that departure." The Given also never says the departure is closed. Give AC5's Given "the departure closed, and another feed's busy time that overlaps it and closes it by Rule 2 or Rule 3", or keep AC5 to a solo guide's own departure, as E3 is.
- b · AC4 cites "Scope, Block for a solo guide, fourth sentence", which covers a busy time "removed in the external calendar", not a feed removed in Waypoint, and bridges the gap as "the story's own reading". The PRD settles the case itself: D29, "Block carries two senses, a guide's own mark and a busy time's close, each lifted only by its own route", turned down its other option because "a reader may think removing a feed lifts a hand close". The glossary's Block row, which the brief's Terms already quote, says the same ("Each lifts only by its own route"). Cite D29 and the Block row at AC4, E2 and its Must hold line, and drop the own-reading label.
- d · AC8, "Given a feed the guide or the office removes", is the only home of Rule 16's last clause ("deletes it when the feed is removed (rule 7)"), but leaves out the third way a feed is removed: a recorded leaving, Rule 11, first sentence ("their feed on that account is removed ... as rule 7 does") and row 2's exception. STORY-013 AC1, which holds that removal, says nothing of the link. Add a row for a feed removed by a leaving, or hand that case to STORY-013 by id and have it hold the test.
- e · AC6 and E6 carry no open: Q2, though both rest on Rule 7 (the grill line is "knock-on effects, rule 7 (bookings stand, rule 4)") and Rule 4, and the Risks register row says Q2 blocks "rules 1, 4, 7, 11, 14 and 17". Every other criterion on Rule 7 carries the tag. Add open: Q2 to AC6, E6 and the AC6 Must hold line. The Open questions line also glosses the register row as blocking "rules 1 and 7"; quote it as it stands or name rule 4 too.
- g · Out of scope, "The pilot counts | Rule 14, fourth sentence | STORY-019", and the brief's Hands off say the same. STORY-019 hands "Rule 14, fourth sentence" on to STORY-020, kept none, and STORY-020 AC1 holds it. Write "STORY-020" in both places.
- g · Out of scope, "What a leaving does | Rule 11, first three sentences | STORY-013", and the brief's Hands off say the same. STORY-013 keeps only the third sentence's reminder and hands "Rule 11, third sentence, all but its reminder" to STORY-023; STORY-018 also reads STORY-013's part as "first two sentences and the third sentence's reminder". Write "STORY-013 for the first two sentences and the third's reminder; STORY-023 for the rest of the third".
- g · Out of scope, "An outfitter guide's own feed | Who may change it, row 2 | STORY-012; kept: none", hides a part this story uses. The Rule 3 Constraints note says AC5 covers "an outfitter guide's feed", which a guide removes under row 2's first cell, and STORY-012 AC4 and E5 send their removal back here ("as STORY-007 tests them"). No example here shows an outfitter guide's own feed. Either keep row 2's first cell by id at AC5 and add an outfitter row to its examples, or drop the outfitter reading from the Rule 3 note so STORY-012's own integration test is the home.
- g · Constraints name one home for lines the named story keeps only in part. "Scope, Block for a solo guide ... Home: STORY-003": STORY-003 keeps the fourth sentence and points to STORY-001 for the first two and STORY-004 for the third. "Scope, When a feed breaks ... Home: STORY-006": STORY-006 keeps the first two sentences and hands the company feed notice to STORY-017. Write "Home: STORY-003 for the fourth sentence" and "Home: STORY-006 for the first two sentences".
Conflicts:
- AC5 on an outfitter departure where a busy time from feed A closed it and the office then set keep open. Rule 3 with D25 says "a choice set then is kept ... and it applies from the next busy time", so a busy time on feed B that landed after the choice closes nothing; Rule 5 says "While a departure that a busy time closed is still busy in a connected feed, nobody can reopen it". When feed A is removed, one reading opens the departure and the other keeps it closed, and AC5 writes "stays closed". Carry it as an open question for the owner, citing Rule 3, D25 and Rule 5, and tag AC5 and E3 with it, or keep AC5 to a solo guide as the first fail says.
Not read:
- none.
Passes: a, c, f, h
```
```


### STORY-009

```
STORY-009 source check
Fails:
- h · AC7 says an undecided departure a busy time closed "opens again at the next read, unless the guide closed it by hand". That condition comes from the solo guide's Scope line. On an outfitter departure, Who may change it, row 10, also lets the outfitter account close by hand: "close: a guide named on the departure, from their own login, or the outfitter account". The story never cites row 10. So under AC7's words, a departure the office closed by hand opens at the next read once the busy time goes. Cite row 10 in AC7, quote it in Constraints (Home: STORY-014), and make the exception cover a close by hand from either the guide or the office.
- h · Rule 5 sits behind AC5's "stays closed while the feed reads busy" and AC7's reopen, but the story neither quotes it nor hands it off. Rule 5 says "nobody can reopen it in Waypoint, the office included". It also says "A time marked tentative counts as busy for this rule until it leaves the feed or a read shows it free". AC7's When names only "ends or is removed in the external calendar", so a busy time the guide marks free has no result. Cite Rule 5 in AC5 and AC7, with a Constraints row naming its home, and add an Out of scope line for the parts kept elsewhere (row 4 included).
- h · Rule 17 changes the reminder that AC4 builds: "the reminder after two working days repeats each working day from a week before the first balance date (PRD-001 D43)". The story hands off Rule 11's third sentence ("the reminder after two working days covers it too") to STORY-013. Rule 17 is not cited anywhere, and STORY-013's Constraints have no Rule 17 row. Add an Out of scope line handing off Rule 17's reminder clause to the story that quotes Rule 17, and check it is quoted there.
- g · Three Constraints rows name one home for a whole rule or cell when that story holds only part of it. Rule 6 says "Home: STORY-006", but STORY-006 keeps only "first sentence". Scope, Block for a solo guide, says "Home: STORY-003", but STORY-003 keeps the fourth sentence and gives "Home: STORY-001 for the first two". Rule 11 says "Home: STORY-013", but STORY-013 keeps "first three sentences" and gives "STORY-018 holds the fourth and fifth". The brief's Hands off line "STORY-006: Rule 6" has the same fault. Write "Home: STORY-006 for the first sentence", "Home: STORY-003 for the fourth sentence; STORY-001 for the first two" and "Home: STORY-013 for the first three sentences; STORY-018 for the fourth and fifth". Name a home for Rule 6's second to fourth sentences, or a story that holds them.
- g · Out of scope hands off "Who may change it, row 3" to STORY-010 with "kept: none". AC1 uses it, though: the office "can mark the shared ones 'keep open'", and row 3 decides who may choose. Write "kept: by id (AC1)" and cite row 3 in AC1. Two more kept cells fall short of the contract's forms. "Shared departures left open" names no kept part, though it hands off one sentence of a cell this story keeps three of. "The office's choice" mixes two forms and lists the third sentence, which that line does not hand off.
- c · AC7 restates two rules in its own words: "a failed read reopens nothing (Rule 6)" and "only the office reopens an outfitter hand close (Rule 13)". Both are quoted whole in Constraints. Rule 6's own words carry a condition, "While a feed stays connected", and the gloss drops it. Replace each gloss with the id alone, or quote the rule's own words.
- c · AC6 rests on Goals and success metrics, the working-days row. AC6 quotes part of it ("on a pilot outfitter account"), but no Constraints row quotes it whole. The note under the table adds a condition that bears on it: "none joins the pilot until rule 15's check can run or Sam Rivera decides D18 again in writing (PRD-001 D36), so it may have nothing to read at week six". Add a Constraints row quoting the row whole, and cite it by id in AC6.
- e · E3 and E4 call their values "calculated: Thursday + 2 working days (Friday, Monday) = Monday 10:00". The sum counts from the minute, Monday to Friday. OQ1 asks exactly that: "Whose working week, from the minute or the day". So the sum is the story's reading, but the row presents it as calculated. In the brief, the AC4 first test lists "A reminder at 09:59, or none at 10:00" under Must reject, which settles the minute reading. Its Leaves open cell then says "the counting (OQ1)" is open. Label the sum "calculated on the story's own reading (OQ1)". Have the first test reject only what OQ1 leaves settled, or say it waits on OQ1.
- d · The brief's Hands off list leaves out STORY-002. Constraints give "Home: STORY-002 (AC5)" for Rule 2, and First tests name "STORY-002 AC1 to AC6" as the home of the other edges. Every other Home in Constraints (STORY-003, STORY-006, STORY-013, STORY-014) is on the list. Add "STORY-002: Rule 2".
Conflicts:
- Scope, Connect a feed, says "A link that cannot be read is refused at once, with the reason, and nothing is saved". Rule 10 says "no feed is read until the office has seen the list". To refuse an unreadable first feed at once, Waypoint must try to read it before the office has looked. AC1 ("When its first feed is connected") and AC2 ("no feed on the account is read") both sit on this. Carry it as an open question for the owner, citing Scope, Connect a feed, and Rule 10, and tag AC1, AC2, E1, E2 and E9. If another story already holds the question, list it here as held in.
Not read:
- None. DEC-020 was read this round. Call 12 reads "Yes, it lives in STORY-009.", word for word as the Constraints quote it, with Sam Rivera's name and the date 2026-12-20. So the marks "source check incomplete: DEC-020 not read" on AC5, AC7, E6 to E8 and the Must hold lines are out of date.
Passes: a, b, f
```


### STORY-010

```
STORY-010 source check
Fails:
- b · AC8, "Then the choice holds at the next read", keeps the timing PRD-001 D53 turned down: "Turned down: at the next read, as STORY-010 AC8 read (the seats that sell in between)". Rule 3's fourth sentence, quoted in this story's Constraints, ends "when the office switches a departure from keep open to close while a held busy time overlaps it, it closes at once, as an edit does (rule 2) (PRD-001 D53)". AC8's Given does not rule that case out, so a builder reading AC8 alone waits for the next read. Only E15 points away. Give AC8's Given E19's "no busy time over it", or say in AC8 that a switch to close over a held busy time closes at once (STORY-021 AC5).
- b · The switch goes to STORY-021 against the owner's words. PRD-001 D53, Who and when, quotes Sam Rivera: "STORY-010 AC8 and E15 gain this line." DEC-051 reads "Carried in PRD-001 D53, rule 3's fourth sentence, and STORY-010 AC8, E15 and E23". This story has no E23. It hands "Rule 3, fourth sentence, its switch" to STORY-021 (Out of scope, Edits; Hands off) and cites no decision file for the move. STORY-021 AC5 and E10 do hold the switch, so the hand-off exists, but the placement is a choice no ruling records. The Constraints Rule 3 row also claims "first, second and fourth sentences" as this story's own while the fourth's switch goes elsewhere. Either carry D53 in AC8 and E15 as Sam Rivera said, or have the move ruled and written as a decision file (with DEC-051's "Carried in" line brought into line), and write the Rule 3 row "fourth sentence, all but its switch (STORY-021)".
- g · Out of scope, Failed reads, and Hands off send "Rule 6, all but its first sentence" to STORY-006. STORY-006 keeps only the first sentence (its Constraints row: "first sentence"). It hands the second sentence to STORY-007 and the third and fourth to STORY-017. Name STORY-007 for the second sentence and STORY-017 for the third and fourth.
- g · Out of scope, Leavers, and Hands off send "Rule 11, all but its second sentence" to STORY-013. STORY-013 keeps "first three sentences; STORY-018 holds the fourth and fifth", and hands "Rule 11, third sentence, all but its reminder" to STORY-023. Name STORY-018 for the fourth and fifth sentences and STORY-023 for the third sentence's list and telling.
- g · Out of scope, Clashes in general, and Hands off send "Rule 4, the rest" to STORY-004. STORY-004 hands the second sentence's clause on paying for a seat held before the close to STORY-015, which also holds the clause on a hold still running at the reopen (STORY-015 AC3, AC4). STORY-021 AC6 holds the last sentence for a close made by an edit or the office's switch. Name STORY-015 and STORY-021 for those parts.
- g · Constraints, Scope, Choose per departure for an outfitter, says "Home: STORY-009" for the whole bullet. STORY-009 keeps only the third to fifth sentences and hands the first two to STORY-010, and this story's own Out of scope keeps the first two. Write "Home: STORY-009 for the third to fifth sentences".
- g · Constraints, Rule 13 row, says "Home: STORY-014 (AC1)". In this story's other rows the bracket names this story's criterion (Rule 6 and Rule 11: "(AC7)"). This story's AC1 does not use Rule 13; AC7 does, through STORY-014 AC4. Write "Home: STORY-014 (AC7)".
Conflicts:
- none
Not read:
- none. The run file DEC-051 cites for Sam Rivera's words was not opened, since a run file is not a source; PRD-001 D53 and DEC-051 both quote the words, so nothing rests on it.
Passes: a, c, d, e, f, h
```


### STORY-013

```
STORY-013 source check
Fails:
- c · AC2 quotes Rule 11's second sentence in parts, and the copy drops two clauses with no hand-off. The checkout quote stops at "with no new notice to the office" and drops the rest of that clause, "and shows on the office's list as a clash, marked as made after the close (PRD-001 D35)". The held-seat quote stops at "Waypoint does not tell the traveller it was held for" and drops ": the office does (PRD-001 D21, D38)". E10's Then and AC2's first tests drop the D35 clause too. No Out of scope line hands either clause off, though STORY-023 AC2 holds the D35 clause and its Out of scope says STORY-013 hands it there ("kept: the second sentence's mark after the close"). Replace AC2's quotes with a pointer to Rule 11, second sentence, and add an Out of scope line: "Rule 11, second sentence, the late booking's mark on the office's list (D35)", to STORY-023.
- c · Rule 11's third sentence has two homes. The Constraints row says the story's own is the "first three sentences", while Out of scope hands "Rule 11, third sentence, all but its reminder" to STORY-023 with "kept: by id". Yet AC2 and E2 use that sentence's first clause, "The office's list shows it as closed for that reason", in quotation marks, which is not by id. STORY-023 quotes Rule 11 as "Home: STORY-013", and its criteria keep the order and the ask to tell, not "closed for that reason". Name the part handed off exactly (the third sentence from "orders its held seats" to "when it names a guide"), write the kept cell as "shows it as closed for that reason (AC2, E2) and the reminder (AC3, E3)", and make the Constraints row say the same.
- b · E11's Then, "no message goes to the traveller the seat was held for", and AC2's first test, which must reject "any message to E11's traveller", reword Rule 11's "Waypoint does not tell the traveller it was held for: the office does". DEC-038 reads "Waypoint still tells the traveller nothing", and the office tells them. The rewording forbids any message, the office's included. Write "Waypoint sends no message to the traveller the seat was held for", and have the test reject a message from Waypoint.
- e · Only AC1 and E1 carry Q2. PRD-001 Q2 also asks what consumer law and Waypoint's terms ask "of refusing payment for a seat held before a close (rules 4 and 11, D21), of a checkout that completes after a guide's leaving closed its departure (rule 11, D22), and of a guide's leaving itself", and its Blocks cell names rule 11, D21 and D22. So AC2, E10 and E11 rest on lines Q2 touches and carry no tag, nor do the other criteria on the leaving itself. The held-in row also glosses Q2 as "which may change Rule 7"; STORY-001 OQ1, where it is held, says "the second rules 4, 11 and 17". Tag Q2 on AC2, E10 and E11 at least, and on every criterion and row resting on the leaving, and write the held-in row as "PRD-001 Q2" with no gloss.
- b · E6's Then, "Stays closed, now by guide B's busy time", has guide B's busy time, already held, close the departure at the moment of naming, with no gap. AC5's "Rule 3 applies the named guides' busy times" says nothing of when. E6 cites Rule 3's third sentence and D3, which say a departure "closes when a busy time lands". The PRD judges held busy times again at once only on an edit to a departure's date, start time, length or meeting point (Rule 2, D20) and on the office's switch to close (Rule 3, D53). No cited line says naming a guide judges that guide's held busy times at once rather than at the next read. Label the "at once" reading the story's own and put it to the owner as an open question, tagging AC5, E5 and E6.
- b · The Terms line "one departure may name more than one guide (rows 9 and 10)" states as settled what the grill record holds as an assumption: session 5, "A departure can name two guides, as row 9 of who may change it reads [A]. D51 and D52 guard that case. Tested by Q11's read of the two pilot outfitter accounts". AC2's "with or without another guide", E7, E8 and E12 rest on it. Label it as the grill record's assumption, cite session 5, and point to Q11 (held in STORY-022 OQ1) as its test.
- h · Rule 16 is not in the story. Rule 11 removes the leaver's feed "as rule 7 does", and Rule 16 says Waypoint "deletes it when the feed is removed (rule 7)", the feed's link. AC1's result and its first test ("Any feed, tie, busy time or block left") are silent on the link, and no Constraints row, Out of scope line or Links entry names Rule 16. Cite Rule 16's deletion in AC1, or hand it off to the story that holds Rule 16.
- g · Three Out of scope lines misstate the part kept. "The office's list, and telling travellers" hands Rule 11's third sentence and Rule 17 in one line with "kept: by id (AC1 to AC5)", but no criterion cites Rule 17 at all, so its kept cell is "none". "Who may be named" hands Rule 15 and row 9's refusals in one line with "kept: the naming, by id (AC5)", but the naming is part of row 9, not of Rule 15, which no criterion uses. "Undecided departures" and "The office's choice" write "kept: the sentence, by id" and "kept: the first, by id", which mix two of the three kept forms. Give each target its own line: Rule 17 to STORY-023, kept: none; Rule 15 to STORY-022, kept: none; row 9's refusals to STORY-022, kept: none; and write the Rule 3 lines as "kept: by id (E5, E6)" and "kept: by id (AC5)".
Conflicts:
- AC4's Given, "a seat held before it closes whose 48 hours have not run out when another guide is named", also fits E6's case, where guide B is named but B's busy time keeps the departure closed. Rule 11, second sentence, makes such a hold payable "as a new booking on an open departure" on the naming. Rule 4, second sentence, keys D55 to "when the departure opens again" and refuses payment for a seat held before the close while the departure is closed. A named guide who is busy leaves the two giving opposite results for the held seat. Carry it as an open question for the owner, citing Rule 11, second sentence, and Rule 4, second sentence (quoting Rule 4, which the Constraints do not), and tag AC4, E4 and E6 with it.
Not read:
- none.
Passes: a, d, f
```


### STORY-014

```
```
STORY-014 source check
Fails:
- b · AC5, "naming no guide who left (STORY-013 AC5)", is the reading DEC-020 call 18 gave and PRD-001 D41 reversed. Rule 11, which this story quotes in Constraints, says the departure stays closed "until the office names another guide in that guide's place, and only that lifts the close (PRD-001 D41)". So an office that takes the leaver off, and names nobody in their place, meets AC5's Given, and AC5 then opens a departure the leaving close still holds (D41, D52). Also, the office's refused reopen while the leaver is named is DEC-020 call 33, which STORY-013 holds in AC2 and E9, not AC5. Write AC5's Given as "and no leaving close in force (Rule 11, second sentence: lifted only when the office names another guide in the leaver's place, STORY-013 AC5; while it holds, the office cannot reopen by hand, DEC-020 call 33, STORY-013 AC2 and E9)".
- b · AC7, "it stays closed until the time "leaves the feed or a read shows it free"", takes that phrase from Rule 5's second sentence, which is about a time marked tentative, and applies it to every busy time. That drops the other ways a busy close ends: Rule 2 lifts it when a read or an edit leaves the time and the departure clear of each other (PRD-001 D20), and D50 keeps it after an edit while the feed cannot be read. Write "it stays closed while Rule 5 holds it (Rule 5, first and second sentences; Rule 2)", or quote each route.
- b · E9, "marked "keep open" by the office; busy 10:00 to 11:00 still in guide A's feed", then "Open: the busy time never closed it". That holds only if "keep open" was set before the busy time landed. Rule 3, fourth sentence, and row 3 (PRD-001 D25) say a keep open set after a busy time closed the departure is kept but applies "from the next busy time", and Rule 5 refuses the office's reopen meanwhile. Add "set before the busy time landed" to E9's Given.
- b · AC3's Given, "a guide who neither leads nor is named on a departure", drops "outfitter". Row 10, its only source, covers "an outfitter departure". Write "on an outfitter departure".
- c · Constraints, the row 9 row, says "Home: STORY-013". This story's own Out of scope and Hands off send row 9 to STORY-022, and STORY-013's row 9 row says "Home: STORY-022". Write "Home: STORY-022".
- c · AC4's Then, "it stays closed until the office reopens it", is a second copy of when it opens, without AC5's conditions (no busy time, no failed read, no leaving close). Read alone, the office's reopen always works. Write "it stays closed; only the office reopens it, as AC5 sets out".
- d · E6 is AC5's example but gives two of its three conditions: "no busy time over it" and "guide A still on the account". It says nothing of a failed read (Rule 6). Add "guide A's feed reads".
- d · AC8's When is "a guide tries to reopen it", but AC7 also covers the office. DEC-020 call 36 gives the office, under a Rule 6 hold, "Rule 5's office words with the failed-read notice beside them". STORY-006 AC5 holds that only for the office setting a departure to open, not for a reopen by hand. Add the office to AC8's When and Then, citing call 36, or hand that case off by name.
- e · AC8 says "the feed's guide sees Rule 5's guide words". It does not say who that is when the failing feed is a company feed. DEC-020 call 34 names "the guide whose feed fails". Call 35 gives the tied guide row 10's words for a busy company feed, because "by D2 the company feed is the office's". So AC8 settles silently which way the tied guide goes. Either carry this as an open question for the owner, citing calls 34 and 35, or apply call 35's reading, label it the story's own beyond call 34, and add a row like E12.
- g · Constraints, the row 4 row, says "Home: STORY-003" for the whole row. STORY-003 keeps only the guide's parts, and its own Out of scope sends "Who may change it, row 4, the office's parts" to STORY-010. AC7 uses the office's part. Write "Home: STORY-003 for the guide's parts; STORY-010 for the office's".
- g · Hands off says "STORY-006: Rule 6" for the whole rule, and Out of scope has no Rule 6 row at all. STORY-006 keeps only Rule 6's first sentence. Its own Out of scope sends the second sentence to STORY-007 and the third and fourth to STORY-017. Add an Out of scope row, "Rule 6, first sentence | STORY-006 (kept: the hold, AC2, AC5, AC8)", and write "STORY-006: Rule 6, first sentence" in Hands off.
Conflicts:
- AC7 shows the guide whose feed is busy, and the office, Rule 5's words. On a departure also closed by hand, those words promise "Waypoint opens it at the next read" and "Waypoint opens the departure at the next read". But Rule 13, DEC-020 call 9 and AC7's own last clause keep the departure closed until the office reopens it. DEC-020 call 2 lets Rule 5's words show over a hand close for a solo guide only. Call 34 points to AC7 (then AC8) only as a model for the failed-read case, and its question is not this one. None of calls 9, 20 or 35, which AC7 cites, settles which words show. Carry it as an open question for the owner, citing Rule 5 and Rule 13, and tag AC7, E8 and E10 with it.
Not read:
- None. No run file and no design is cited. PRD-001's Related says no designs are made yet.
Passes: a, f, h
```

Checked against: PRD-001 (Problem; Scope, Block for a solo guide and Choose per departure for an outfitter; Rules 2 to 6, 11 and 13; Who may change it, rows 3, 4, 9 and 10; D16, D21, D25, D41, D50, D52; Q3, Q10, Q11), its grill record (G16 and Q10), DEC-018, DEC-020 (calls 2, 9, 17 to 20, 33 to 36), context/glossary.md (Departure, Block) and MOD-001 (hand close, the leaving close). Every quote in Constraints, Terms and Problem matches its source word for word. Sibling stories were opened only to confirm the homes this story names: STORY-003 (Rule 5 home, row 4, the Block line's fourth sentence, the AC3 end-to-end test), STORY-006 (Rule 6, OQ1, OQ2, AC5), STORY-009 (the Choose per departure line), STORY-010 (Rule 3, row 3, the office's words, the AC2 and AC6 tests), STORY-012 (OQ1), STORY-013 (AC5, Rule 11, row 9, call 33) and STORY-022 (row 9, OQ1).
```


### STORY-015

```
STORY-015 source check
Fails:
- e · AC3 and E5 rest on D21's refusal of payment for a seat held before the close, and carry no question tag. PRD-001 Q2 asks what consumer law and Waypoint's terms ask "of refusing payment for a seat held before a close (rules 4 and 11, D21)", and its Blocks cell names "rules 4, 11 and 17, D21". The Risks register row lists D21 under "open: Q2 and Q13" too. STORY-001 OQ1 holds Q2 with that clause in it. As written, a tester reads the refusal as final. Add "held in STORY-001 OQ1 | none | PRD-001 Q2" to Open questions, and tag AC3 and E5 `open: STORY-001 OQ1`.
- g · Out of scope, first row, hands "Rule 2, first to third sentences, all but the multi-day clause" to STORY-001. STORY-001 keeps only "the first sentence and the first clause of the second and third". It hands the rest of the third sentence on, and STORY-002 hands that part, the edit clauses (D20, D50), to STORY-021. Write "STORY-001: Rule 2, the first sentence and the first clause of the second and third", and give the third sentence after its first clause its own line to the story that holds it.
- g · Out of scope, third row, hands "Rule 3, first, second and fourth sentences" to STORY-010 whole. STORY-010's own Out of scope hands "Rule 3, fourth sentence, its switch" (D53) on to STORY-021, kept: none. Name the part STORY-010 holds ("the fourth sentence but its switch clause"), and give the switch clause a line of its own to where STORY-010 sends it.
- g · Out of scope, seventh row, is titled "A checkout under way when a read closes" but hands all of "Rule 4, last sentence" to STORY-004. That sentence also covers a close made by an edit (D34) and by the office's switch to close (D54). STORY-004 keeps "the guide's part" and tests only a read's close (STORY-004 AC3). Name the part handed ("its read's close") and say where the edit's and the switch's clauses went, or confirm STORY-004 holds them.
- g · Constraints, Rule 4 row, keeps "its second sentence's clauses on paying for a seat held before the close (AC3, E5)". That clause ends "and Waypoint does not tell the traveller the seat was held for: the guide does (PRD-001 D21)". No criterion or row here tests that part: AC3 and E5 test only that no checkout starts. STORY-004 AC1 tests it ("does not tell the traveller the seat was held for"), yet STORY-004's Out of scope hands the whole clause here with "kept: none". So the part has two claims and no named home. Either test it here, in AC3's Then by Rule 4's id (this is the traveller's story), or hand "Rule 4, second sentence, the D21 clause from 'Waypoint does not tell the traveller'" to STORY-004 by name and narrow the kept cell to the refusal.
Conflicts:
- AC1 says a seat closed by a busy time or by hand "shows the same either way", and E2 sets a hand-closed departure beside E1. For a traveller who holds a seat, AC3 and E5 refuse payment on a busy close (Rule 4, D21), while D21's Who and when says "A hold on a departure closed by hand was not asked about; it is assumed to follow today's behaviour. [A]", and DEC-024's Trade-off says the same. No file says what today's behaviour is. If a hand-closed hold can be paid today, the two closes behave differently for that traveller, which Scope, Travellers see seats, not sync, may not allow. Carry it as an open question for Sam Rivera, citing the Scope line, Rule 4 and D21, and tag AC1, AC3, E2 and E5 with it.
Not read:
- STORY-021, which STORY-002 and STORY-010 name as the home of Rule 2's edit clauses and Rule 3's switch clause. This story does not name it, so it was not opened. The second and third fails above rest on those two stories' own Out of scope lines, not on STORY-021.
Passes: a, b, c, d, f, h
```


### STORY-016

```
STORY-016 source check
Fails:
- d · AC3, "Given a checkout already started when a read closes an outfitter departure", names one closer. Rule 4's third sentence names three: "a read, an edit to the departure (rule 2) or the office's switch to close (rule 3)" (PRD-001 D6, D34, D54). The edit and the switch are left out with no reason, and E3 tests only the read. This story is the home of that part: STORY-010 hands it "Rule 4, the outfitter part of its second and third sentences" with "kept: none", and STORY-004 hands it "the office's part of its second and third sentences". So no story holds a checkout that completes after an edit's close or a switch's close on an outfitter departure. AC1's When, "a read finds", has the same gap for a booked departure an edit moves onto a held busy time (Rule 2, D20), which Rule 4's second sentence also covers. Widen AC3's Given to all three closers, cite D34 and D54 and weigh their "open: Q12", and add a row each for an edit's close and a switch's close; widen AC1's When, or hand the edit case off by id to the story that holds it.
- g · Constraints, Rule 4 row and Scope, Tell the guide of a clash row, both say "Home: STORY-004" for the whole rule. STORY-004 keeps only "the guide's part, and the first sentence", and hands "the office's part" and "the outfitter guide's part" of the second and third sentences back to this story, as STORY-010 and STORY-015 do too. Write "Home: STORY-004 for the first sentence and the solo guide's part; the outfitter part is held here".
- g · Out of scope, "Paying for a held seat", says "kept: none" for Rule 4's clause on paying for a seat held before the close. AC1 quotes that clause's words "does not tell the traveller the seat was held for", and E12 tests them, so "kept: none" hides a part in use. The same sentence's next clause, a seat "whose 48 hours have not run out when the departure opens again can be paid for" (PRD-001 D55), is handed off by no line, though STORY-015 holds it (its AC4, E6). Write "kept: Waypoint does not tell the traveller the seat was held for (AC1, E12)", and add a line handing the D55 clause to STORY-015.
- g · Out of scope, "The solo guide's clash", lists the kept part as "(AC1 to AC6; E1 to E4, E6 to E8, E12)". E10 cites Rule 4 in its Source and is missing. Add E10.
- c · Build brief, Terms, says "Clash: as STORY-004's Terms set it". STORY-004 sets it as "a busy time over a departure with bookings", with no held seats, and says the glossary hears "clash" for a double-booking. The glossary, in this story's sources, has its own Clash row (PRD-001 D28): "A booking or a held seat on a departure that a busy time from a connected feed overlaps ...". AC1, AC6 and E12 rest on held seats, so the pointer drops a condition this story uses. Point to the glossary's Clash row instead.
- c · Build brief, Must hold, the AC4 line cites "DEC-020 calls 21 and 26". AC4 cites call 21 only, and call 26 (a lead guide whose own feed is not the source) is AC5's. The copy adds a source. Drop call 26 from the AC4 line.
- b · AC5's Given, "that clash on a closed date", leaves out the case its own Then and DEC-020 call 24 cover: "guide B sees nothing on a kept-open clash". E9, tagged AC5, is a kept-open clash, so its Given does not fit AC5's. "That clash" also has no clash before it in AC5 to point to. Give AC5 the Given "a clash on an outfitter departure and guide B also named on it", and keep the closed-date and kept-open results in the Then.
Conflicts:
- none
Not read:
- none
Passes: a, e, f, h
```


### STORY-018

```
STORY-018 source check
Fails:
- c · The office's message is quoted in full twice: in AC4, and again in the Constraints row "Ruling, Sam Rivera, 2026-12-22, on the office's message". Screen words are quoted in full once per story, and a second copy drifts. The row also dresses PRD text as a person's ruling: the words sit in PRD-001 D48, Who and when, which says D48 is "Not a root decision", so they are a PRD line, not a ruling with a decision file. Drop the row and let AC4 quote the words with D48 as its line, as it already does; or cut the row's quote to "..." with "Words: AC4".
- g · Constraints, Rule 11 row, says "Home: STORY-013 for the first three". This story's own Out of scope hands "Rule 11, third sentence, all but its reminder" to STORY-023, and only "the third sentence's reminder" to STORY-013. Opened, STORY-023 keeps "third sentence (AC1, AC4)", and STORY-013's own Out of scope hands that same part to STORY-023. So the row names one home and the Out of scope line another for most of the third sentence. Write "Home: STORY-013 for the first two sentences and the third's reminder; STORY-023 for the rest of the third". For the set's sweep: STORY-013's Rule 11 row also says it holds the "first three sentences" while its Out of scope hands the third, bar the reminder, to STORY-023.
- c · The brief's Done says that with no guide logins "AC1 is dropped as D13's Why says, and AC3 by the story's own reading". AC4 says "this criterion drops with AC1", and First tests leave AC4 "pending if guides have no login". The Done copy drops AC4. Add "and AC4 with AC1" to Done, or point Done to the criteria's own Q10 lines.
Conflicts:
- None found. Rule 11, rows 2 and 8, D13, D48, DEC-015 and DEC-020 call 11 agree on who records a leaving and who is told.
Not read:
- None that the story cites. PRD-001 D48 names a run file as where its words were given; not opened, as a run file is not a source, and D48's own text in the approved PRD holds the words AC4 quotes.
Passes: a, b, d, e, f, h
```


### STORY-019

```
STORY-019 source check
Fails:
- b · AC3 drops the carve-out in Rule 14's fourth sentence. Its Given is any "closure", and its When is a read that works finding "the last busy time holding a closure gone from the feed or shown free". That also covers D57's case: an edit moves the departure clear of a time held from a feed that cannot be read, and the first read that works finds the time gone. For that case Rule 14 says "the closure ends at that read as an edit's lift, uncounted, and its mark goes", and STORY-020 E6 tests it. AC3 raises the second count instead. Narrow AC3's Given to a closure no edit has lifted, at once or at the first read that works, and point to Rule 14, fourth sentence (STORY-020).
- b · AC1 and AC6 drop "their busy times" from Rule 14's first sentence ("the closures their busy times make"). AC1's Given is "a pilot guide", but its When does not say whose busy time closed the departure. On a departure that names pilot guides A and B and is closed by A's time, AC1 raises B's count, which D51 rules out ("each guide whose time closed it"). AC6's Then, "no count is kept", forbids every count. On a departure that names pilot guide A and a guide outside the pilot, closed by A's time, Rule 14 still counts it for A. In AC1, make the busy time the pilot guide's own. In AC6, write "no count is kept for that guide".
- d · AC7 and E12 cover two counts out of three: each guide's first count, and the shared mark. DEC-049, the root of D51, also says that when the closure ends, "it joins the second count of each of those guides only if no firm time, from either, held it". E12 has only a closure that guide B's firm time marked. No row has both times tentative, both gone, and each guide's second count up by one. The AC7 first test would pass a build that raises one guide's second count. Add that row, and add "one guide's second count raised alone" to the test's Must reject.
- b · AC5 leaves out the one thing DEC-020 call 25 adds to Rule 14. The ruling reads "a one-off export ... deleted after I read it", so the ruling deletes the export itself. AC5 deletes the counts and marks, which Rule 14 already deletes. The integration test's Must reject also names only counts or marks kept. Add the export to AC5's Then and to that Must reject.
- g · Out of scope hands STORY-020 only "Rule 14, fourth sentence", and the Constraints cell reads "Home: STORY-019; fourth sentence: STORY-020". Rule 14's sixth and seventh sentences hold the tester clauses for the fourth sentence's cases: "a tester who removes the feed instead finds it unchanged", the departure moved clear, the move during a broken feed, and the move back before a read works. STORY-020 tests those clauses (E1, E4, E5, E6, E8). No criterion here uses them, and no line hands them off. Hand them to STORY-020 by name in Out of scope, in the Constraints cell and in Hands off.
- e · E9 has a time marked tentative and is tagged AC1 and AC3, and both carry "STORY-006 OQ1". E9 carries only "open: Q2". The brief disagrees with itself: Must hold puts E9 under STORY-006 OQ1 in AC3's line but not in AC1's ("AC1, E6, E11, E13, open: STORY-006 OQ1"). Tag E9 "open: Q2, STORY-006 OQ1", and add E9 to AC1's Must hold line.
- e · The AC7 first test's Leaves open says "whether a departure can name two guides (row 9's wording)". No open question holds this, and no row carries a tag for it. The sources already treat it as possible: row 9 of who may change it says "the guides named on the departure", Rule 3 says "leads or is named on", and DEC-020 call 8 rules on "a departure also names guide B". Drop it, or carry it as a real open question with tags.
- b · The Rule 5 row cuts both screen lines to "..." with the note "words elided". The note gives no reason, and the column is headed "Quoted whole". Give the reason: this story shows no screen, and the words are tested in STORY-003 AC3 (the guide's) and STORY-010 AC6 (the office's).
- c · Hands off in the brief says "STORY-006: Rule 6", which is the whole rule. Out of scope hands off "Rule 6, all but its first sentence", and this story keeps the first sentence (E5). Write "STORY-006: Rule 6, all but its first sentence". STORY-006 itself hands Rule 6's second sentence to STORY-007 and the third and fourth to STORY-017. Naming those stories in Out of scope would keep to one target per line.
- g · E9's Source cites "Rule 2", but Out of scope hands Rule 2 to STORY-002 with "kept: none", and Links does not list Rule 2. Drop Rule 2 from E9's Source, or name the part kept and list Rule 2 in Links.
- g · Two kept cells break the contract's forms. In the Goals row line, "kept: the counts and their one-off export (AC4, AC5, E7)" names the export, which comes from DEC-020 call 25, not from that row. Name only the row's own part, the two pilot counts by guide. The "What the read keeps" line writes "STORY-001 (kept: the third sentence, AC1, AC6)". Use the form "STORY-001; kept: the third sentence (AC1, AC6)".
- f · E3's Given says "Two of guide A's departures that day", but E3 gives no date. Its Source says only "illustrative: the departures and times". Name the date, or write "copied: the date, from E1".
Conflicts:
- None in the story. Outside it: DEC-056 says it is carried in "STORY-019 AC1 and E18". The story has no E18; the switch to close is now E13.
Not read:
- None. Every source the story cites was opened: PRD-001 (all of it), the grill record, DEC-020 calls 25 and 28, the root decisions behind D8, D26, D30, D31, D51 and D58, and the glossary's Departure row. Sibling stories were opened only to confirm hand-offs and held questions: STORY-001, 002, 003, 006, 009, 010 and 020.
Passes: a, h
```


### STORY-020

```
STORY-020 source check
Fails:
- h · AC3's Given reads "a departure closed by a tentative time", and its When "an edit moves the departure clear of that time". Rule 2, third sentence, lifts only "the close of a busy time it no longer overlaps", and Rule 14 ends a closure only when "the last busy time holding a closure" goes. The grill record, session 8, settled from these: "a departure moved clear of one held busy time but onto another stays closed by that one ... so no read opens it and the closure goes on". AC3 is silent on that case, so a build can end the closure as an edit's lift at the read while the departure stays closed, and a second tentative time that later goes is then never counted. Write AC3's Given as "closed only by a tentative time", as STORY-021 AC3 has "closed only by one busy time".
- b · AC1's Then quotes Rule 14's fourth sentence in part: it keeps "is not counted as never firmed up" for the time and drops "nor is a closure that ends that way". The counts are of closures, so the dropped clause is the one that keeps E1 to E3 at "both counts unchanged". Point to the Constraints row for the outcome, or quote the clause whole.
- b · AC4's Given and When, and E7's When, say "the week-six export". PRD-001 says "the week-six read" (Rule 14, fifth sentence; Goals and success metrics, the tentative row, Read by), and Rule 14 says "Nothing in Waypoint shows the counts or the marks". "Export" is the story's own word and can read as a feature. Use "the week-six read".
- b · Links names the grill record's "sessions 5 and 7". AC3's last quoted sentence and E8 rest on G67 and G68 in session 8, and AC2 rests on G33 (D33) in session 3. Add sessions 3 and 8.
- c · The so-that clause says the change makes "the week-six share counts only tentative times that came to nothing". The Goals note this story quotes says the opposite of that promise: "A time that moves off a departure as it firms up counts the same way, and so does a closure the office's switch to close made over a tentative time that then goes (PRD-001 D58), so the share can read high". Narrow it to what the story does, such as keeping closures a deletion or an edit ended out of the second count.
- c · Open questions, the held in STORY-001 OQ1 line, adds a part quote of PRD-001 Q2 ("which covers ..."). STORY-001 OQ1 is Q2's home and quotes it whole. A held in line names the id with no words. Cut the part quote.
- g · Constraints, Rule 14 row, says "fourth sentence (AC1 to AC3); Home: STORY-019". STORY-019's own Rule 14 row reads "Home: STORY-019; fourth sentence: STORY-020", and its Out of scope hands "Rule 14, fourth sentence" to STORY-020. This row does not say this story is the fourth sentence's home. Write "Home: STORY-019; fourth sentence: this story".
- g · Out of scope, the Rule 14 line, hands off "Rule 14, all but its fourth sentence" with "kept: by id (AC1 to AC4)". AC1 to AC3 cite the fourth sentence, which is not handed off. The parts handed off that this story uses are the third sentence (AC4), the fifth, through D8 (E7), and the tester lines (E1, E4, E8). The kept cell must list exactly the criteria and examples that use the handed-off part: write "kept: by id (AC4, E1, E4, E7, E8)", and match the Constraints row's own column.
- g · Out of scope, the Rule 6 line, hands "Rule 6, all but its first sentence" to STORY-006, keeping the first sentence. STORY-006 keeps only the first sentence; its Out of scope hands the second to STORY-007 and the third and fourth to STORY-017. The brief's Hands off says "STORY-006: Rule 6", a third version. Since this story uses only the first sentence, whose home is STORY-006, write the Constraints row as "first sentence (AC3); Home: STORY-006", drop the Out of scope line, and make the brief's line "STORY-006: Rule 6, first sentence".
- f · E4's Given has "Saturday 15 May 2027" and "a time marked tentative 10:00 to 11:00". Its Source marks only the start, the length and the new start as illustrative. Mark the date and the time as illustrative, or as copied from E1.
Conflicts:
- none
Not read:
- none. The run files that DEC-048 and DEC-055 cite were not opened; the story cites neither them nor the decision files, and nothing in this list rests on them.
Passes: a, d, e
```


### STORY-021

```
STORY-021 source check
Fails:
- h · AC4, "one marked keep open stays open", assumes the departure is open when edited. Rule 3's fourth sentence, which this story hands to STORY-010, keeps a "keep open" choice set while a busy time holds the departure closed: "a choice set then is kept, the office is told so, and it applies from the next busy time (PRD-001 D25)". That departure is closed, so "stays open" cannot hold for it, and the story says nothing of an edit to it. STORY-010 hands every edit to this story (E15, and its Rule 2 row: "its edit: STORY-021"), so no story covers the case. Narrow AC4's keep open branch to a departure open when edited, and carry the D25 case as the open question under Conflicts, tagged on AC4.
- c · The brief's Hands off drifts from Out of scope. It reads "STORY-006: Rule 6", the whole rule, though Out of scope hands off only "Rule 6, all but its first sentence" and AC3 keeps the first. It reads "STORY-019: Rule 14", the whole rule, though Out of scope hands STORY-019 "Rule 14, all but its fourth sentence" and the brief's own next line gives the fourth sentence to STORY-020, so that sentence has two homes. Done also names "Rules 2, 3 and 4" where Constraints quotes Rule 6 too. Replace Hands off with a pointer to Out of scope, or copy its rows word for word.
- c · Constraints, Rule 3 row, claims "second, third and fourth sentences (AC4, AC5)" as the story's own. Out of scope hands the second and fourth sentences to STORY-010, keeping only "the second sentence's choice and the fourth sentence's switch", and hands the third to STORY-009, kept "by id". The row claims the fourth sentence's D25 clause, which Out of scope hands off. Make the row say what Out of scope keeps, or point to it.
- g · Out of scope, Rule 2 row, keeps only "the third sentence (AC1 to AC4)". AC2 cites D7, Rule 2's fourth sentence ("a busy time that ends the minute a departure starts, or starts the minute it ends, does not overlap it"), and E3 turns on it ("the times only meet"). E1 to E10 work each end from the second sentence's span (start plus the trip's length). A criterion that leans on a handed-off sentence makes it kept. Write "kept: the third sentence (AC1 to AC4) and the fourth (AC2, E3)", and say where the second sentence is used. The same holds for the Rule 3 rows: AC4 cites the third sentence, so its kept cell should read "by id (AC4)", not "(E7 to E9)"; and E5, E7 and E8 rest on the first sentence (a guide's busy time applies to a departure that names that guide), which is kept nowhere.
- e · The story reads Q10 as touching every outfitter departure: AC4, AC5, E5 to E10, E9 and E12 carry "open: Q10". AC3's Given ("a departure closed only by one busy time") covers outfitter departures, as E9 shows, and AC6's When names "the office's switch to close", which exists only on an outfitter account, as E12 shows. Neither AC3 nor AC6 carries "open: Q10". Tag both, or narrow their Givens to solo guides and move E9 and E12.
- f · E2 and E10 copy an earlier row's departure without saying which state they copy. E10 takes "E6's departure", which E6 moved to 11:30 to 15:30; busy 10:00 to 11:00 does not overlap that span, so AC5's Given ("left open over a held busy time") fails, and E6's own busy 14:00 to 15:00 would still be held. E2 takes "E1's departure" but does not say whether E1's busy 15:00 to 16:00 is still held; if it is, the move to 14:00 closes the departure, against E2's Then. Give each row its departure's times and every held busy time in full.
Conflicts:
- An outfitter departure the office set to keep open while busy time X held it closed (Rule 3, fourth sentence, D25), then edited. If the edit leaves it over X, Rule 2's third sentence judges overlap again "as the office has chosen", which is keep open, so X no longer closes it; Rule 3's fourth sentence says the choice "never reopens one that a busy time has closed while the feed still reads busy", and Rule 5 says nobody reopens it "the office included". If the edit moves it clear of X onto another held busy time Y, Rule 2 lifts X's close, and whether Y is the "next busy time" from which keep open applies is not said. AC4 shows neither. Carry it as an open question for Sam Rivera, citing Rule 2's third sentence, Rule 3's fourth sentence (D25) and Rule 5, quoting Rule 5 since Constraints does not, and tag AC4.
Not read:
- none. Sources opened: PRD-001 Rules 2, 3, 4, 6, 13 and 14, Scope, D3, D6, D7, D20, D25, D34, D50, D53 to D55, D57 and D58; the grill record, sessions 2 to 5, 7 and 8; DEC-004, DEC-007, DEC-008, DEC-023, DEC-028, DEC-034, DEC-048, DEC-051 and DEC-052; context/glossary.md, the Departure row. Siblings opened only for hand-offs and held questions: STORY-002, STORY-004, STORY-006, STORY-009, STORY-010, STORY-014, STORY-019 and STORY-020 (Constraints, and STORY-006's Out of scope, STORY-010's AC7, AC8, E15 and E16, STORY-004's checkout lines), STORY-012 OQ1 and STORY-006 OQ1. Each hand-off lands: the story named quotes the rule, or names a third that does. No designs exist for PRD-001.
Passes: a, b, d
```


### STORY-022

```
STORY-022 source check
Fails:
- c · The story line's so-that clause, "so that no departure sells with a guide who may not lead it", settles what the sources leave open. Q11's Blocks cell says whether a lapse found at the yearly check closes that guide's outfitter departures "comes back to Sam Rivera with the answer" (PRD-001 D40). D36 says no build checks departures that already name a guide: Q11's read lists them, and the office names another. A guide whose award lapses after naming can still lead under this story. Cut the clause back to what the criteria do (for example, "so that the office cannot name a guide whose qualification does not cover the trip"), or point to OQ1.
- b · AC2's Then ends "a closure from a leaving included", and E3's Then says "the departure stays closed". Both cite only Rule 15, row 9 and D18. None of those says what a refused naming does to a leaving's close. That rests on Rule 11, second sentence ("closes to new bookings until the office names another guide in that guide's place, and only that lifts the close") and on D41's second half. Cite Rule 11, second sentence by id (Home: STORY-013) and D41 in AC2's brackets and in E3's Source cell.
- g · Out of scope, row 1, hands off "Rule 11, second sentence" to STORY-013 with "kept: none". AC2 and E3 lean on that sentence (see the b fail above), so it is kept. STORY-013 does quote Rule 11 whole and tests the lift in its AC5, so the home is right. Write "kept: by id (AC2, E3)".
- g · Out of scope, row 3, hands off "Open questions, Q11, its Blocks cell, the lapse". That is part of a question, not a rule, and Out of scope takes rules only. It also says "not planned", but Q11 and D40 say the lapse comes back to Sam Rivera with Q11's answer, by 2027-02-26, so it is undecided, not dropped. And it quotes Q11's words a second time ("comes back to Sam Rivera with the answer"), though OQ1 already quotes the whole Blocks cell, lapse included (a c fail too). Delete the row. OQ1 already holds the lapse.
- g · The Constraints make this story the home of row 9 ("Home: STORY-022"), and STORY-013 hands "Rule 15; row 9, its refusals" here. But two of row 9's cells are neither kept by a criterion nor handed off. The first is "Can change it": the office names a guide whose qualification covers the trip, and the naming is saved. The second is "Can view, not change": the guides named on the departure see who leads it. No Out of scope line names either one. E6 shows the first cell's result ("Guide E named"), but it is tagged AC4, whose Given (an award that expires before the departure ends) does not hold for it. Add a criterion for a qualified guide named and saved, and move E6 under it. Then either add a criterion for what the named guides see, or hand that cell off with its home.
- e · Q10 tags with no source. In the DEC-017 Constraints row, the story's own label covers "the Q10 tag on AC1 and E1" only. AC2, E2, E3 and the AC2 end-to-end test also carry Q10. E2 has no leaving and no guide acting, so nothing ties it to Q10. Q10's Blocks cell names rule 11, so AC2's leaving clause and E3 could carry Q10 through Rule 11, but only once they cite Rule 11 (see the b fail). Drop Q10 from E2. Keep it on AC2 and E3 only with Rule 11 cited. Then widen the DEC-017 row's label, or add a line saying where the tag comes from.
Conflicts:
- none
Not read:
- none. No screen exists under designs/PRD-001/. No run file was opened. Sibling stories were opened only to confirm STORY-013 (Rule 11, second sentence, AC5), STORY-014 (row 10) and STORY-012 OQ1 (PRD-001 Q10). Each holds what this story claims.
Passes: a, d, f, h
```


### STORY-023

```
STORY-023 source check
Fails:
- g · Out of scope, row 1, and the Rule 11 row of Constraints keep "the third sentence (AC1, AC4)" whole. STORY-013 and STORY-018 each hand this story only "Rule 11, third sentence, all but its reminder". STORY-013 AC3 tests the reminder clause ("the reminder after two working days covers it too"), and STORY-013 AC2 also tests "The office's list shows it as closed for that reason". No criterion here tests either clause. AC6's Given ("with the reminder after two working days sent") rests on that reminder clause, yet AC6 cites Rule 10, whose reminder is for the office's list of undecided departures, a different trigger. Keep "the third sentence, all but its reminder", add a hand-off line for the reminder clause to STORY-013 (AC3), and cite it in AC6 as "Rule 11, third sentence, its reminder, by id; Home: STORY-013". For "shows it as closed for that reason", either add it to AC1's Then or hand it to STORY-013 (AC2); the sweep then fixes whichever sibling line disagrees.
- g · Out of scope, Support's alerts and refunds row, hands "Rule 17, second to sixth sentences" to STORY-024. Opened, STORY-024 keeps only the "second, fourth and fifth sentences (AC1 to AC5)". It sends the third sentence's refund line to "not planned", and names no home for the sixth sentence ("During the pilot, none of these steps changes the payment flow (PRD-001 D6; open: Q15)"). Write one line per part: the second, fourth and fifth sentences to STORY-024, and the third and sixth to where they really sit. A sixth sentence held nowhere is a gap for the set.
- g · Out of scope, rows 1 and 3 send one clause two ways. Row 1 hands all of Rule 11's second sentence but the mark to STORY-013. Row 3 hands the same sentence's "the office does" to "not planned", with "kept: none", though AC1 cites D38, whose decision is that the office tells a held-seat traveller and the list orders by deadline for that reason. Row 1 should except the office's telling, and row 3's kept cell should name what AC1 uses. Also, the Rule 10 row says "kept: by id (AC6, E6)" while Constraints quotes Rule 10 whole. One of the two should go (see the first fail: AC6 may not need Rule 10 at all).
- b · AC3's When has the office tell the traveller unprompted. Rule 17, first sentence, which this story keeps whole, says the list "asks the office to tell each booked traveller that the guide has left". AC4 shows the ask at the naming, but no criterion shows the ask at the close. Give AC3, or AC1, the list's ask at the close, citing Rule 17, first sentence.
- b · AC4, "the list asks it to tell ... "each traveller whose seat was held before the close and whose hold still runs"". Rule 17 and D56 say that at the naming the office "also tells each traveller whose seat was held before the close and whose hold still runs, and marks the held seat as told". Neither says the list asks it to. Only booked travellers get the list's ask. Either keep the ask to booked travellers and say the office tells and marks the held seats, or label the ask for held seats the story's own reading.
- b · AC6's Given adds "with the reminder after two working days sent". Rule 17 says only that "the reminder after two working days repeats each working day from a week before the first balance date", with no such condition. With the condition, a leaving recorded less than two working days before that point is never tested. For example, a leaving on Tuesday 27 April 2027 on E1's departure puts the week before the balance on 28 April, but the first two-working-day reminder on 29 April. Drop the condition, or carry that overlap as an open question for the owner, citing Rule 17, first sentence, and Rule 11, third sentence.
- c · First tests, the AC3 row, must reject "a second telling that overwrites the first". That adds a condition to Rule 17's "with the date, each time". The rule's other lines read one mark that each telling dates again: "within seven days of being told of the new guide, as the mark's date shows", and support "reads a booking whose mark is older than the naming as not told". MOD-001's Office's list row also reads "each booking marked as told, with the date". Drop the reject, or label it the story's own reading and raise it as an open question.
- e · AC1 to AC4 and AC6, and E1 to E4 and E6, carry `open: Q10`. In the PRD, `open: Q10` sits only on Rule 11's fifth sentence, which is about who records a leaving and is handed to STORY-018. Rule 17 carries no Q10 marker. The contract tags only the clause a criterion rests on, "not every clause of that rule or cell". AC5 and E5 rest on the same rules but carry no Q10 tag, so the tagging is uneven. Drop the tag where no Q10-marked clause is used. If Q10's Blocks cell ("rules 11 and 13") is the reason for the tag, label that as the story's own reading and tag AC5 and E5 too.
- h · AC4's When reads "the office names a guide". Rule 11 lifts the close only when the office "names another guide in that guide's place" (D41). D52, which nobody cites here, says "Naming a guide already on a departure in a leaver's place does not lift rule 11's close". DEC-053 says a held seat can be paid "when the office names another guide after a leaving". So on a departure naming two guides, naming the one already named does not lift the close. That changes whether AC4's ask to tell again fires and whether AC5's payment can happen. E1 names guide A only, so no row reaches the case. Write AC4's When as "names another guide in the leaver's place (Rule 11, second sentence; D41; D52)", or carry the two-guide case as an open question.
- f · E6's sum counts "Tuesday 20 and Wednesday 21 April" as the two working days, then puts the reminder on the 21st, the second of those days, not after them. Show the sum that gives the 21st, for example "10:00 Monday 19 April + two working days = 10:00 Wednesday 21 April", still tagged with STORY-009 OQ1 and STORY-013 OQ1. Also, E6's When ("The working days pass from the leaving") is not AC6's When ("it is a week before its first balance date"), and its first reminder is AC6's Given, not part of its Then. Start E6 from the reminder already sent, or move the first reminder to its Given.
Conflicts:
- Rule 17, first sentence, marks a booking or held seat as told "with the date". Rule 17, fourth sentence (STORY-024), runs the week to cancel "as the mark's date shows", and has support read "a booking whose mark is older than the naming as not told of the new guide" (D49). E3 marks T1 told on Tuesday 20 April 2027, and E4 names guide B at 09:00 that same day. A mark that holds only a date cannot show whether T1 was told before or after the naming, so support cannot read it. MOD-001's walk, P10, runs a week from 16:00, a time of day. Carry this as an open question for the owner, date only or date and time, citing Rule 17's first and fourth sentences and D49. Tag AC3, AC4, E3 and E4 with it, and do not put a telling and a naming on the same day until it is answered.
Not read:
- none. Every cited PRD part, sessions 4 and 6 of the grill record, the glossary rows, the decision files behind D9, D22, D35, D38, D43, D44, D55 and D56, and the hand-off and held-in lines of STORY-009, STORY-012, STORY-013, STORY-018 and STORY-024 were opened. The quotes of Rules 10, 11 and 17 match the PRD word for word.
Passes: a, d
```


### STORY-024

```
STORY-024 source check
Fails:
- b · AC2, "Then it shows each booking on the departure with its told marks and their dates, or none", cites Rule 17's second sentence and D44. Neither puts the marks in the alert. D44 says "support reads the list at D43's alert", and that list is the office's (STORY-023). The only line that puts a mark in the alert is DEC-057's Decision paragraph: "the alert shows the told mark of `decisions/DEC-044-booked-travellers-told-of-a-leaving.md`". AC2 does not cite it, and it names the mark, not every booking "or none". Cite DEC-057's line whole and label "each booking ... or none" the story's own, or send support to the office's list, as D44 says.
- b · AC3 quotes Rule 17's fourth sentence only as far as "as not told of the new guide". The sentence goes on: "tells that traveller and marks it: during the pilot through support's guidance, and after it through the refund logic (PRD-001 D49)". Cut there, AC3 reads as a pilot build in Waypoint, while this story's Out of scope and its Dependencies row say support's guidance is not built here. Showing the naming date beside the marks is in neither Rule 17 nor D49: it is the story's reading, unlabelled. AC3 also names no place where support looks, since AC5 stops the alerts once a guide is named. Quote the clause whole, say which half (pilot or after) AC3 serves, label the naming date the story's own, and name the place (the office's list, STORY-023, or another).
- b · AC4's Given is "a departure closed under rule 11 with no guide named", and its When quotes Rule 17's "Seven days before such a departure starts". In Rule 17, "such a departure" is one that "rule 11 closes ... that has bookings" (first sentence), as AC1's Given keeps. AC4 drops "that has bookings", and AC5's "such a departure" inherits the gap. Give AC4 AC1's Given, or carry the wider reading as an open question (see Conflicts).
- c · Constraints, Rule 17 row, says "Home: STORY-023" for the whole rule. STORY-023 keeps only the first sentence, and its own row says "Home: STORY-023; the rest: STORY-024". Write "Home: STORY-023 for the first sentence; this story for the second, fourth and fifth", and name where the third and sixth go (see the third g fail).
- d · AC2 and E2 show bookings only. The Dependencies line this story quotes says support reads "the told mark ..., on bookings and on held seats (PRD-001 D56)", and Rule 17 marks the held seat "as told, with the date". Held seats are missing, with no reason given. The Terms line also cuts STORY-023's term, which reads "on a booking or a held seat". Add held seats to AC2 and E2, or say why they are left out, and make the term a pointer to STORY-023.
- e · AC5 cites "Rule 17, second and fifth sentences" and carries no tag. The fifth sentence is marked "open: Q14", which AC4 carries as OQ2, and the second sentence's alert carries "OQ3, STORY-009 OQ1" in AC1. E5 and the AC5 Must hold line carry none either. Tag AC5, E5 and the Must hold line "open: OQ2, OQ3, STORY-009 OQ1".
- e · PRD-001 Q2 lists "rules 4, 11 and 17, D21, D22 and D43" under Blocks, and asks of "a guide's leaving itself and a balance taken on a booking after it (rules 11 and 17, D47)". AC1 and E1 rest on Rule 17's balance alert and D43 and carry no Q2 tag. The open questions table neither holds Q2 nor names the story that does. Carry Q2 as an OQ, or point to its home, and tag AC1, AC5, E1 and E5.
- g · Open questions, "held in STORY-009 OQ1 | none | How working days are counted". STORY-009 OQ1 asks only of "Rule 10, Scope and D5" and the reminder "after two working days". It names neither Rule 17 nor D43, nor counting back from a balance date. E1's "counted Monday to Friday (STORY-009 OQ1)" is not in that question either: it asks "Whose working week". The count moves E1's result: Monday 3 May 2027 is a bank holiday in the UK, and if it is not a working day the alert falls on Thursday 29 April. Ask for STORY-009 OQ1 to name Rule 17 and D43, or hold the question here, and label Monday to Friday as this story's reading.
- g · Out of scope, row "Holding, refunding and charging a balance again, and full refunds". Its "Where it went" covers the pilot only. Rule 17's third and fourth sentences go on "and after it through a rule in the refund logic" and "and after it through the refund logic". The row names no home and no reason for that half. Its cite is also wrong: "through support's guidance" is Rule 17's words, fourth sentence, not the Dependencies line. Name where the after-pilot refund rule goes, and cite Rule 17 for the quote.
- g · STORY-023 hands this story "Rule 17, second to sixth sentences". This story keeps the second, fourth and fifth and hands on the third. The sixth, "During the pilot, none of these steps changes the payment flow (PRD-001 D6; open: Q15)", is neither kept nor handed on. Nor is the fourth sentence's "and marks it", support's own mark. The row "Telling the travellers" also says "support tells them, outside Waypoint" with no source. Add each part to Constraints as kept, or to Out of scope with a home, and cite a source for "outside Waypoint" or label it the story's own.
- h · Rule 11, second sentence, reads "A departure that still names that guide closes to new bookings until the office names another guide in that guide's place, and only that lifts the close (PRD-001 D41)". D52 reads "Naming a guide already on a departure in a leaver's place does not lift rule 11's close". Neither is cited. Read with them, AC1's and AC4's "no guide named" is false on every departure rule 11 closes, since it still names the leaver. On a two-guide departure the other guide is named too, so no alert goes while the departure stays closed. AC5's "names a guide" stops both alerts even when the office names the guide already on it, which D52 says lifts nothing. Write the Givens as "no other guide named in the leaver's place (Rule 11, second sentence; D52)", write AC5 as naming another guide, and add a row for D52's case.
Conflicts:
- Rule 17 sets both alerts on "such a departure", one that rule 11 closes "that has bookings". D46 reads "Seven days before a departure still closed under rule 11 starts", and D59 and DEC-057 read "When rule 11 closes a departure and no guide is named", with no bookings condition. For a departure with held seats and no bookings, Rule 17 raises no seven-day alert, and D46 and D59 do. AC4 takes D46's side without saying so. Carry it as an open question for the owner, citing Rule 17, D46 and D59, and tag AC4, AC5 and E4.
Not read:
- `factory/runs/RUN-2026-12-22-22/sam-review.md` and `factory/runs/RUN-2026-12-22-22/sam-round-1.md`, which D59 and DEC-057 cite as where Sam Rivera's ruling was given. Run files are outside this check. The story cites DEC-057, and its Ruling row copies DEC-057's quote word for word, so no criterion rests on the run files. Whether DEC-057 copies Sam Rivera's words rightly is not checked here.
Passes: a, f
```


## Round 2 fixes

The doer fixed the round 2 lists on 2026-12-22, under step 5 of prd-to-stories: each fail is fixed in the story by pointing to a fact's home, and each quote is a whole sentence with every condition kept. Each fix sits beside its fail below, in the order of the checker's list. STORY-008 was not touched.

- **In all.** 144 fails.
  - 142 are fixed, as the checker asked or in a way the checker offered. For STORY-024 fail 3, that is the checker's other way: an open question.
  - 1 is fixed in another form: STORY-020 fail 8, since STORY-019 now hands this story the tester clauses.
  - 1 is fixed in part: STORY-010 fail 2, as its entry says.
  - 1 checker point is wrong: STORY-016 fail 1, on who holds an edit's close. Its entry quotes the story text that shows it, and the rest of that fail is fixed.
- **The 9 conflicts.** None is settled in a story. Each criterion and row that rests on one carries `open:` against an open question: STORY-006 OQ3, STORY-009 OQ2, STORY-013 OQ5, STORY-014 OQ1, STORY-015 OQ1, STORY-021 OQ1, STORY-023 OQ2 and STORY-024 OQ4. STORY-007's conflict needs no tag: after its fix 1, no criterion rests on it.
- **PRD-001 moved during this round.** Grill session 9, drafted in RUN-2026-12-22-26, has already answered all 9 conflicts in PRD-001 (G71 to G75, the Rule 11 line settled by D55, and the Rule 17 line settled by G47). Its edits change Rules 3, 5, 10, 11 and 17, Scope (Connect a feed; Travellers see seats, not sync), row 3, D5, D21 and D25, and add D60, D61 and Q16. So the conflict questions carry the label "stop until grill session 9's answer is applied here", not an owner date. No story applies those answers yet. Where a fix in this round had to quote one of those lines, it quotes the PRD as it now stands: Rules 11 and 17 in STORY-023, Rule 17 in STORY-024 and the clause in STORY-024 AC3. Other quotes of those lines still give the text the checkers read. The next round applies session 9 and re-quotes them.
- **A sweep after `check-set.mjs`.** Applying the lists left 40 check-set findings, and they are fixed:
  - decision ids are taken out of Hands off cells where the receiving story does not quote them (STORY-003, 004, 013, 015, 016);
  - each kept cell now lists every criterion that cites the rule it keeps part of (STORY-004, 009, 013, 016, 020, 021, 023);
  - open questions no longer name a row or story back (STORY-004 OQ1, 015 OQ1, 023 OQ2, 024 OQ5);
  - STORY-023 keeps "held in STORY-012 OQ1", as the Rule 11 it quotes carries Q10.
  - So two entries below now read a little differently in the story: STORY-003 fix 1 and STORY-004 fix 8 no longer name D55, Q13, D34 or D54 in the Hands off cell.
- **Not a story fail, for Sam Rivera.** Two decision files name rows that do not exist. DEC-051's "Carried in" names a STORY-010 E23, and DEC-056's names a STORY-019 E18; the switch to close is STORY-019 E13. Decision files are not the doer's to edit.
- **Needs a further fresh check.** All 19 changed stories: 001, 002, 003, 004, 006, 007, 009, 010, 013, 014, 015, 016, 018, 019, 020, 021, 022, 023 and 024. Best done after session 9 is applied.

### STORY-001
1. b (AC4, Rule 1's opening clause): fixed. AC4 now quotes Rule 1's first sentence whole, from "Apart from the pilot counts in rule 14", with STORY-019 beside it.
2. b (E11 "no more"): fixed. E11's Then reads "no more of the link".
3. b (AC5's actor): fixed. E6's actor is now another guide, whom row 1's last cell plainly covers.
4. c (Multi-day kept cell): fixed. The Out of scope cell reads "(AC1, AC7)", as the Constraints row does.
5. e (OQ3 tags): fixed. AC2, AC4, AC5 and AC8, rows E2, E3, E5, E6, E9, E10 and E11, and their Must hold lines carry open: OQ3. AC6 alone stays untagged.
6. e (OQ1's rule split): fixed. The split is labelled the story's own reading.
7. g (Closed dates' words): fixed. The line and the brief's Hands off line hand Scope, Show the read's state, whole, to STORY-005, kept: none.
### STORY-002
1. c (so-that clause): fixed. It reads "so that a departure closes when a time in my calendar truly overlaps it, and not when it only meets it."
2. f (offsets and E5's dates): fixed. E5 marks both dates and Auckland's offset; E6, E7 and E8 mark Paris's offset as illustrative, from the zone rules for that date. The AC4 test's Leaves open names the clock change on 28 March 2027.
3. g (Rule 2's second sentence): fixed. Plain overlap hands STORY-001 only the first sentence and the third's first clause; the second sentence is kept here, in Out of scope and in the Constraints row.
4. g (the kept loop): fixed. Each Rule 2 line names its kept part outright.
### STORY-003
1. h (Rule 4's D55 clause): fixed. A new Out of scope line hands Rule 4's second sentence, its D55 clause, with its open: Q13, to STORY-015, kept: none. STORY-015 holds it (AC4, E6) and carries Q13 as STORY-013 OQ3.
2. b (AC6 and call 15): fixed. AC6's Given is now a departure closed both by a busy time and by hand, the busy time gone, as E7 is, citing call 2. Call 15 is dropped from AC2, AC6, E3, E7 and their Must hold lines, and the Done line gives it to AC3 only.
3. g (Rule 2's split): fixed. The edit line hands "Rule 2, third sentence, after its first clause" to STORY-021. Overlap edges keeps the first clauses of the second and third sentences (AC4; E1, E5) and hands the seventh to STORY-002. Which story holds the third sentence's first clause across the set is left to the set's grade, as the checker asks.
### STORY-004
1. b (Terms, Clash): fixed. Terms quotes the glossary's Clash row's first sentence whole, citing PRD-001 D28, and drops the story's own reading.
2. b (AC4 and D21): fixed. AC4 and its Must hold line cite Scope, Tell the guide of a clash, Rule 4's second sentence and D28, not D21.
3. c (Rule 2's two homes): fixed. The Overlap edges line and its Hands off line are dropped; the Constraints row's "Home: STORY-002" covers the whole rule.
4. c (Block for a solo guide's homes): fixed. The row names each part's home: the first sentence and the second's first clause, STORY-001; the second's multi-day and travel clauses, STORY-002; the fourth, STORY-003.
5. e (OQ1's sources): fixed. OQ1 cites row 5 and DEC-020 call 21, applies call 21 only to a company feed's tied guide (STORY-016), and says what stays open: the words, and which time a solo guide sees if row 5 does not settle it.
6. f (E4 and E6 from STORY-001): fixed. Both now take this story's E1 departure, marked copied from E1. E6 is now E5 after the next fix.
7. g (D55 clause): fixed. Paying for a held seat hands STORY-015 both clauses: paying for a seat held before the close, and a hold still running at the reopen.
8. g (Rule 4's third sentence, the edit's close): fixed. A new line hands "Rule 4, third sentence, its edit and the office's switch to close (D34, D54)" to STORY-021, which holds them (its AC6, E11, E12).
9. g (E5, an outfitter departure): fixed. E5 is dropped and the outfitter case left to STORY-010 and STORY-016; E6 and E7 are renumbered E5 and E6, and AC2's Must hold and test lines now list E2 alone.
10. g (kept list for Tell the guide of a clash): fixed. The cell reads "(AC1, AC3, AC4; E1, E3, E4)".
### STORY-006
1. b (AC4 drops "no other busy time"): fixed. AC4's Given now reads "not closed by hand and with no other busy time over it", the same condition as STORY-003 AC1's "closed by nothing else".
2. b (AC2 names no feed or departure): fixed. AC2's Given is a solo guide's own feed and its departure, as E2 is.
3. b (AC5 and a company feed): fixed. AC5's Given is a guide's own failing feed; the company feed notice stays with STORY-017 (one Out of scope line now holds both company notice parts).
4. c and h (row 3 cited nowhere): fixed. AC5, its Must hold line and Links cite Who may change it, row 3. The Constraints row for Rule 3 no longer settles the case in the story's own column; it points to OQ3, the conflict below.
5. e (tags and "once due"): fixed. AC2, AC5, E2 and E5 and their Must hold lines carry open: OQ1, OQ2. "Once due" cites DEC-020 call 3, quoted in a new Constraints row.
6. g (Block for a solo guide's home): fixed. The row reads "Home: STORY-001; the fourth sentence: STORY-003 (AC4)".
7. g (AC1's untied carve-out): fixed. AC1 reads "other than an untied company feed (Rule 12; DEC-020 call 4; held in STORY-017 AC1)". The Rule 12 Out of scope line is dropped: the Constraints row's "Home: STORY-017" covers it, as the contract allows.
Conflict (AC5, the office's choice while reads fail): left alone, not settled. OQ3 carries it for grill session 9, quoting row 3 and citing Rule 3 and call 36; AC5, E5 and their Must hold line carry open: OQ3.
### STORY-007
1. b (AC5 drops Rule 3's condition): fixed. AC5 is kept to a solo guide's own departure, closed, with another feed's busy time over it, as E3 is. Rule 3 is dropped from AC5, E3, E4 and their Must hold line, and the Rule 3 row's note now points an outfitter guide's removal to STORY-012 AC4.
2. b (AC4's own reading): fixed. AC4, E2 and the Must hold line cite D29 and the glossary's Block row, and the own-reading label is gone. The Scope, Block for a solo guide row, which no criterion now cites, is dropped; Links add D29.
3. d (a feed removed by a leaving): fixed. AC8's Given adds "or a recorded leaving removes", citing Rule 11's first sentence, with a new row E11 and the Must hold and Edges lines to match. Out of scope keeps Rule 11's first sentence's removal by id (AC8, E11).
4. e (Q2 on AC6): fixed. AC6, E6 and the AC6 Must hold line carry open: Q2. The held-in line quotes the register row's Blocks cell as it stands: "rules 1, 4, 7, 11, 14 and 17".
5. g (the pilot counts' home): fixed. Out of scope and Hands off name STORY-020.
6. g (Rule 11's homes): fixed. Out of scope and Hands off name STORY-013 for the first two sentences and the third's reminder, and STORY-023 for the rest of the third.
7. g (an outfitter guide's own feed): fixed by fix 1. The outfitter reading is dropped from the Rule 3 note, so STORY-012's own AC4 and integration test hold that removal.
8. g (one home for parts): fixed. Scope, When a feed breaks reads "Home: STORY-006 for the first two sentences (third: STORY-017)". The Block row is dropped by fix 2.
Conflict (AC5 on an outfitter departure set to keep open): left alone, not settled. After fix 1, AC5 is a solo guide's case and no criterion here rests on the conflict, so no tag is needed; the outfitter case goes to grill session 9.
### STORY-009
1. h (row 10, a hand close by the office): fixed. AC7's Given now reads "not closed by hand", which takes in a close by a named guide or the office; AC7 cites row 10, and a new Out of scope line hands row 10 to STORY-014, kept by id (AC7). Rule 13's row now reads "Home: STORY-014 (AC7)". Row 10 is pointed to, not quoted again.
2. h (Rule 5): fixed. AC5, AC7 and their Must hold lines cite Rule 5; AC7's When adds a tentative time a read shows free. A new Out of scope line hands Rule 5 and row 4 to STORY-003 and STORY-010, kept: Rule 5's first two sentences (AC5, AC7).
3. h (Rule 17's reminder clause): fixed. A new Out of scope line hands Rule 17's reminder clause to STORY-023, which quotes it (its AC6); Hands off names it.
4. g (three single homes): fixed. Rule 6's row names STORY-006 for the first sentence, STORY-007 for the second and STORY-017 for the third and fourth; Block's row names STORY-003 for the fourth and STORY-001 for the rest. The Rule 11 row, which no criterion cites, is dropped; its Out of scope line names STORY-013 for the reminder and STORY-023 for the rest of the third sentence. Hands off matches, with STORY-007, STORY-017, STORY-018 and STORY-023 added.
5. g (row 3 and two kept cells): fixed. AC1 and its Must hold line cite row 3, kept by id (AC1). "Left open" (was "Shared departures left open") ends "kept: none"; Rule 3's line reads "kept: the first sentence by id (AC5)", the third being held here in Constraints.
6. c (glosses of Rules 6 and 13): fixed. AC7's Then quotes "the departure opens again at the next read" and cites Rule 6's first sentence by id; the Rule 13 gloss is gone, the Given's "not closed by hand" covering that case.
7. c (the working-days row): fixed. A Constraints row quotes the Goals row whole, with the note's sentence on D36; AC6 cites it, the note and D36 by id.
8. e (E3 and E4's sum): fixed. Both read "calculated on the story's own reading (OQ1)", and the AC4 first test rejects only on that reading, its Leaves open saying the test waits on OQ1.
9. d (STORY-002 in Hands off): fixed. Hands off lists "STORY-002: Rule 2".
Also: the stale "source check incomplete: DEC-020 not read" marks on AC5, AC7, E6 to E8 and the Must hold lines are removed, as the checker read DEC-020 and found call 12 word for word.
Two lines, Edits (Rule 2's third sentence) and Seats already sold, are dropped from Out of scope: the Rule 2 row's "Home: STORY-002 ... the edit: STORY-021" and the Block row's homes cover them.
Conflict (Connect a feed's refusal against Rule 10): left alone, not settled. OQ2 carries it for grill session 9, quoting the Scope sentence; AC1, AC2, E1, E2, E9 and their Must hold lines carry open: OQ2.
### STORY-010
1. b (AC8 keeps the turned-down timing): fixed. AC8's Given now reads "no busy time over the departure", as E19's does, and AC8 points to D53 and STORY-021 AC5 for a switch to close over a held busy time.
2. b (the switch placed against Sam Rivera's words): fixed in part. D53's line is now carried in AC8 and E15 by id, as Sam Rivera's words in D53 ask ("STORY-010 AC8 and E15 gain this line"), with its test home kept at STORY-021 AC5, and the Rule 3 row reads "first, second and fourth sentences, all but its switch (STORY-021 AC5)". Not fixed: DEC-051's "Carried in" line names a STORY-010 E23 that does not exist, and no decision file records the switch's test home moving to STORY-021 in the re-cut. Both need a decisions/ change, which this run may not make; it goes to Sam Rivera with grill session 9.
3. g (Rule 6's homes): fixed. The Failed reads line is dropped; the Rule 6 row reads "Home: STORY-006 for the first sentence (AC7)", and Hands off names STORY-007 for the second sentence and STORY-017 for the third and fourth.
4. g (Rule 11's homes): fixed. The Leavers line is dropped; the Rule 11 row reads "Home: STORY-013 for the second sentence (AC7)", and Hands off names STORY-013, STORY-023 and STORY-018 for their parts.
5. g (Rule 4, the rest): fixed. The line points to STORY-004 and those it hands on, which are STORY-015 and STORY-021; Hands off names both.
6. g (Choose per departure's home): fixed. The row reads "first two sentences; Words: AC3; the rest: STORY-009".
7. g (Rule 13's bracket): fixed. The row reads "Home: STORY-014 (AC7)". The Hand closes line, a second copy of that home, is dropped.
Also dropped as second copies of a Constraints "Home:" row: Travel (Rule 2) and Viewers (row 5). The row 4 and Rule 5 guide lines are merged into one.
### STORY-013
1. c (AC2's part quotes of Rule 11's second sentence): fixed. AC2 points to Rule 11's second sentence for checkouts under way and held seats instead of quoting it in parts, and a new Out of scope line, Late mark, hands "Rule 11, second sentence, the late booking's mark on the office's list (D35)" to STORY-023, kept: none.
2. c (Rule 11's third sentence, two homes): fixed. The List line hands the third sentence "from "orders its held seats" to "when it names a guide"" to STORY-023, kept: "shows it as closed for that reason" (AC2, E2) and the reminder (AC3, E3); the Constraints row says the same and points to Out of scope for the rest. Hands off matches.
3. b (E11 forbids the office's message): fixed. E11 reads "Waypoint sends no message to the traveller the seat was held for", and the AC2 first test rejects "any message from Waypoint to E11's traveller".
4. e (Q2 tags): fixed. Every criterion and row, all resting on the leaving, carries open: Q2, with the Must hold lines. The held-in row reads "PRD-001 Q2", with no gloss.
5. b (E6's "at once"): fixed. E6 labels it the story's own reading; new OQ4 asks Sam Rivera whether naming a guide applies their held busy times at once or at the next read, citing Rule 2, D20, Rule 3 and D53; AC5, E5, E6 and the Must hold line carry open: OQ4.
6. b (two guides on one departure): fixed. Terms labels it the grill record's assumption, session 5, quoting it, and points to Q11 (held in STORY-022 OQ1); AC2, E7, E8 and E12 carry open: STORY-022 OQ1.
7. h (Rule 16): fixed. A new Out of scope line, Its link, hands Rule 16's first sentence's last clause to STORY-007, whose AC8 now covers a feed removed by a leaving (E11); Links and Hands off name Rule 16.
8. g (Out of scope kept cells): fixed. Rule 17 to STORY-023 and Rule 15 to STORY-022 each have their own line, kept: none. Row 9's refusals sit in the row 9 Constraints row ("its refusals and Home: STORY-022"). The two Rule 3 lines are dropped: the Rule 3 Constraints row already names its homes and keeps the first sentence by id (AC5). Rule 7, Rule 10 and row 2's lines, second copies of their Constraints "Home:" rows, are dropped too.
Also trimmed to stay in 400 words: OQ3's own words that repeated Q13's quote, and three Constraints cells.
Conflict (a hold still running when a busy guide is named): left alone, not settled. OQ5 carries it for grill session 9, quoting Rule 4's second sentence; AC4, E4, E6 and their Must hold lines carry open: OQ5.
### STORY-014
1. b (AC5, "naming no guide who left"): fixed. AC5's Given reads "and no leaving close in force", pointing to Rule 11's second sentence (only naming another guide in the leaver's place lifts it, STORY-013 AC5) and DEC-020 call 33 (STORY-013 AC2, E9); the Must hold line cites both.
2. b (AC7 applies the tentative clause to every busy time): fixed. AC7 reads "it stays closed while Rule 5 holds it (Rule 5, first and second sentences; Rule 2), then as AC4"; Links add Rule 2.
3. b (E9's keep open): fixed. E9's Given adds "set before the busy time landed".
4. b (AC3 drops "outfitter"): fixed. AC3 reads "an outfitter departure".
5. c (row 9's home): fixed. The row reads "Home: STORY-022".
6. c (AC4's second copy of when it opens): fixed. AC4's Then reads "it stays closed; only the office reopens it, as AC5 sets out".
7. d (E6 and a failed read): fixed. E6's Given adds "guide A's feed reads".
8. d (AC8 and the office): fixed. AC8's When and Then add the office, which sees Rule 5's office words beside the failed-read notice, labelled the story's own reading, since DEC-020 call 36 rules a setting to open, not a reopen by hand. Call 36 is quoted in Constraints, and a new row E13 shows it.
9. e (AC8 and a tied guide): fixed. AC8 applies call 35's reading to a guide tied to a failing company feed, labelled the story's own beyond call 34, with row E13 (guide C).
10. g (row 4's home): fixed. The row reads "Home: STORY-003; the office's parts: STORY-010".
11. g (Rule 6's hand-off): fixed. Hands off reads "STORY-006: Rule 6, first sentence", and the Rule 6 Constraints row reads "Home: STORY-006 for the first sentence (AC2, AC5, AC8)". No Out of scope line is added: the contract says a rule quoted with "Home:" needs none, so a line would be a second copy.
Conflict (Rule 5's words over a hand close): left alone, not settled. OQ1 carries it for grill session 9, citing Rule 5, Rule 13 and DEC-020 call 9; AC7, E8, E10 and their Must hold line carry open: OQ1.
### STORY-015
1. e (Q2 on AC3 and E5): fixed. Open questions add "held in STORY-001 OQ1 | none | PRD-001 Q2"; AC3, E5 and their Must hold line carry open: STORY-001 OQ1.
2. g (Rule 2's homes): fixed. STORY-001 gets "the first sentence and the first clause of the second and third"; STORY-002 the second sentence after its first clause and the fourth to seventh; a new Edits line gives the third sentence after its first clause to STORY-021. Hands off matches.
3. g (Rule 3's switch): fixed. STORY-010 gets "first, second and fourth sentences, but the fourth's switch clause"; a new Switch line gives the switch clause to STORY-021.
4. g (Rule 4's last sentence): fixed. "Checkouts at a read" hands its read's close to STORY-004 and STORY-016; a new line hands the edit's and the switch's close to STORY-021, which holds them (its AC6, E11, E12).
5. g (the D21 telling clause): fixed. A new line, Telling the traveller, hands Rule 4's second sentence "from "and Waypoint does not tell the traveller" to the end of that clause" to STORY-004 and STORY-016, which test it (STORY-004 AC1, E6; STORY-016 AC1, E12). The Rule 4 kept cell narrows to the refusal (AC3, E5) and the hold still running (AC4, E6). STORY-004's and STORY-016's Out of scope lines now keep that clause (swept, below).
Conflict (a hold on a departure closed by hand): left alone, not settled. OQ1 carries it for grill session 9, quoting D21's assumption and citing the Scope line and Rule 4; AC1, AC3, E2, E5 and their Must hold lines carry open: OQ1.
### STORY-016
1. d (AC3 and AC1 name one closer): fixed by hand-off, and the checker is wrong on one point: STORY-021 AC6 reads "Given a checkout already started on a departure, When an edit or the office's switch to close closes it, Then the checkout "completes, and its booking is a clash like any other"", with E12 an outfitter departure, so a story does hold that case. A new line hands "Rule 4, third sentence, the edit's and the switch's close (D34, D54)" to STORY-021 by id, and AC1's When now reads "When a read, or an edit (Rule 2, third sentence), finds", so the office sees an edit's clash too.
2. g (Rule 4 and Scope homes): fixed. The rows read "the outfitter part of its second and third sentences; Home: STORY-004 for the rest" and "the outfitter part; Home: STORY-004 for the rest".
3. g (the held-seat clause kept, and D55): fixed. Held seats keeps ""Waypoint does not tell the traveller the seat was held for" (AC1, E12)", and a new line, Reopen holds, hands Rule 4's D55 clause to STORY-015.
4. g (E10 missing from the kept list): fixed. The Solo clash line lists E10.
5. c (Terms, Clash): fixed. Terms points to the glossary's Clash row (PRD-001 D28), with held seats.
6. c (call 26 on the AC4 Must hold line): fixed. The line cites call 21 only.
7. b (AC5's Given): fixed. AC5 reads "Given a clash on an outfitter departure and guide B also named on it", with the closed-date and kept-open results in the Then.
Also swept: E1's pointer to "STORY-004 AC2, E5" now reads "STORY-004 AC2", as STORY-004's old E5 is dropped; E12 reads "Waypoint sends no message", as STORY-013 E11 now does.
### STORY-018
1. c (the office's message quoted twice): fixed. The Constraints row "Ruling, Sam Rivera, 2026-12-22, on the office's message" is dropped. AC4 quotes the words once, citing D48, a PRD line, not a ruling.
2. g (Rule 11's homes): fixed. The row reads "Home: STORY-013 for the first two sentences and the third's first clause and reminder; STORY-023 for the third from "orders its held seats" to "when it names a guide"", as STORY-013 now holds them (STORY-013's own row is fixed under its fail 2).
3. c (Done drops AC4): fixed. Done reads "AC1 is dropped as D13's Why says, AC4 with AC1, and AC3 by the story's own reading".
### STORY-019
1. b (AC3 and D57's case): fixed. AC3's Given reads "a closure no edit lifts, at once or at a later read (Rule 14, fourth sentence: STORY-020)".
2. b (AC1 and AC6 drop "their busy times"): fixed. AC1's When adds "the busy time theirs"; AC6's Then reads "no count is kept for that guide".
3. d (AC7's second counts): fixed. AC7 quotes DEC-049: "when it ends it joins the second count of each of those guides only if no firm time, from either, held it", and cites DEC-049. New row E14 has both times tentative, both gone, and each second count up by one. The AC7 test's Must reject adds "one guide's second count raised alone for E14".
4. b (AC5 and the export): fixed. AC5's Then reads "they and the export are deleted", and the AC4 test's Must reject adds the export kept.
5. g (Rule 14's tester clauses): fixed. Out of scope, the Constraints cell and Hands off hand the fourth sentence and the sixth and seventh sentences' tester clauses on removing a feed and moving a departure to STORY-020.
6. e (E9's tags): fixed. E9 carries open: Q2, STORY-006 OQ1, and AC1's Must hold line lists E9.
7. e (a departure naming two guides): fixed by dropping it. The AC7 test's Leaves open no longer names row 9's wording, as row 9, Rule 3 ("leads or is named on") and DEC-020 call 8 treat it as possible.
8. b (Rule 5's elided words): fixed. The cell reads "words elided: no screen here (STORY-003 AC3; STORY-010 AC6)".
9. c (Hands off, Rule 6): fixed. Out of scope hands Rule 6, all but its first sentence, to STORY-007 and STORY-017, and Hands off reads "STORY-007: Rule 6, second sentence" and "STORY-017: Rule 6, third and fourth sentences".
10. g (Rule 2 in E9's Source): fixed. Rule 2 is dropped from E9's Source.
11. g (two kept cells): fixed. The week-six line keeps "the two pilot counts by guide (AC4, AC5, E7)"; the read line reads "STORY-001; kept: the third sentence (AC1, AC6)".
12. f (E3's date): fixed. E3's Source adds "copied: the date, from E1".
Not a story fail: DEC-056's "Carried in" names a STORY-019 E18 that does not exist; the switch to close is E13. A decision file is not mine to edit, so this goes to Sam Rivera with grill session 9.
### STORY-020
1. h (AC3 and a second busy time): fixed. AC3's Given reads "closed only by a tentative time", as STORY-021 AC3 has "closed only by one busy time".
2. b (AC1's part quote): fixed. AC1 quotes the clause whole: "a tentative time deleted that way is not counted as never firmed up, nor is a closure that ends that way".
3. b ("export"): fixed. AC4 and E7 read "the week-six read", Rule 14's and the Goals row's words.
4. b (grill sessions in Links): fixed. Links read "sessions 3, 5, 7 and 8".
5. c (the so-that): fixed. It reads "so that a removed feed or a moved departure does not raise the week-six share", which is what the story does; the Goals note says the share can still read high for other reasons.
6. c (the held in line's part quote): fixed. It reads "held in STORY-001 OQ1 | none | PRD-001 Q2".
7. g (Rule 14's home): fixed. The row reads "Home: STORY-019; the fourth sentence and its tester clauses: this story (AC1 to AC3)".
8. g (the Rule 14 kept cell): fixed in a different form. STORY-019 now hands the tester clauses on removing a feed and moving a departure here (STORY-019 fail 5), so E1, E4 and E8 use parts this story holds. The line hands "Rule 14, all but its fourth sentence and the tester clauses on removing a feed and moving a departure" to STORY-019, with "kept: by id (AC4, E7)" for the third sentence (AC4) and the fifth, through D8 (E7). Hands off matches.
9. g (Rule 6): fixed. The Out of scope line is dropped; the Constraints row reads "first sentence (AC3); Home: STORY-006"; Hands off reads "STORY-006: Rule 6, first sentence".
10. f (E4's date and time): fixed. E4's Source marks the date and the time illustrative.
### STORY-021
1. h (AC4's keep open branch): fixed. AC4 reads "marked keep open and open when edited, it stays open". The D25 case, a departure kept open while a busy time holds it closed and then edited, is the conflict below, carried as OQ1 and tagged on AC4.
2. c (Hands off and Done): fixed. Hands off copies Out of scope: "STORY-006: Rule 6, all but its first sentence"; STORY-019 gets "Rule 14, all but its fourth sentence and the tester clauses on removing a feed and moving a departure", and STORY-020 the fourth sentence and those clauses, as STORY-019 and STORY-020 now split them. Done reads "Rules 2, 3, 4 and 6".
3. c (the Rule 3 row): fixed. The row reads "the fourth sentence's switch clause (AC5); the rest: Out of scope". Out of scope hands STORY-010 "Rule 3, first and second sentences, and the fourth but its switch clause", as STORY-010 hands the switch clause here.
4. g (kept cells for Rules 2 and 3): fixed. The Rule 2 line keeps "the second to fourth sentences (AC1 to AC4, E1 to E10)": the second for each end, the third, and the fourth for E3. The office's choice line keeps "the first sentence (E5, E7, E8) and the second (AC4)"; the Undecided line keeps "by id (AC4; E7 to E9)".
5. e (Q10 on AC3 and AC6): fixed. AC3 and AC6 carry open: Q10, as do their Must hold lines.
6. f (E2 and E10's copied state): fixed. Each row now gives its departure's times and every held busy time in full: E2, 09:00 to 13:00, closed by busy 10:00 to 11:00 and nothing else, no other busy time held; E10, 09:00 to 13:00, kept open over guide A's busy 10:00 to 11:00 and no other.
Conflict (keep open set over a held busy time, then an edit): left alone, not settled. OQ1 carries it for grill session 9, quoting Rule 2's third sentence, Rule 3's fourth sentence and Rule 5 (which Constraints does not quote), with D25. AC4, E5 to E9 and AC4's Must hold line carry open: OQ1. For the record: Rule 3's fourth sentence also says the choice applies to every later busy time "whether a read brings it or an edit moves the departure over it", which bears on the Y case; that is for Sam Rivera to confirm.
### STORY-022
1. c (the so-that): fixed. It reads "so that a named guide's qualification covered the trip when they were named", which is what the check at naming and the held activity give. A lapse after naming stays with OQ1 (Q11, D40).
2. b (AC2 and E3 lean on Rule 11): fixed. AC2's brackets and E3's Source cite "Rule 11, second sentence" (Home: STORY-013) and D41; the Must hold line matches.
3. g (Rule 11's kept cell): fixed. It reads "kept: by id (AC2, E3)".
4. g (the Q11 lapse row): fixed. The row is deleted; OQ1 holds the lapse in Q11's Blocks cell.
5. g (row 9's two cells): fixed. New AC7: "Given a guide whose qualification covers the trip's activity past the departure's end, When the office names them on an outfitter departure, Then the naming is saved, and "the guides named on the departure" can view it, not change it." E6 moves under AC7, with its own test; AC4's test keeps E5 only. AC7 carries open: OQ1, Q10.
6. e (Q10 tags): fixed. Q10 is dropped from E2 and from the AC2 end-to-end test; AC2 and E3 keep it through Rule 11, which Q10's Blocks cell names. The DEC-017 row's own cell now says where each Q10 tag comes from, AC7 and E6 by the story's own reading (a named guide views from a login).
### STORY-023
1. g (Rule 11's third sentence): fixed. The story keeps "the third sentence but its reason and reminder (AC1, AC4)". A new line, The list's reason and reminder, hands "shows it as closed for that reason" and the reminder to STORY-013, keeping the reminder by id (AC6). AC6 cites "Rule 11, third sentence, its reminder, by id, Home: STORY-013", not Rule 10, so the Rule 10 Constraints row is dropped and its Out of scope line keeps none.
2. g (Rule 17, second to sixth): fixed. One line hands the second, fourth, fifth and sixth sentences to STORY-024, which now holds the sixth (its fixes below); Cancel refunds hands the third to "not planned (STORY-024: Out of scope)". Hands off matches.
3. g (one clause sent two ways): fixed. The first line hands Rule 11's second sentence "but its mark after the close and its "the office does""; Telling the travellers keeps D38's reason by id (AC1). The Rule 10 row is dropped (fail 1).
4. b (the ask at the close): fixed. AC1's Then adds that the list asks the office "to tell each booked traveller that the guide has left".
5. b (the ask for held seats): fixed. AC4 keeps the ask to booked travellers; the office also "tells each traveller whose seat was held before the close and whose hold still runs, and marks the held seat as told".
6. b (AC6's condition): fixed. The condition is dropped. E6 starts from the reminder already sent, in its Given.
7. c (the overwrite reject): fixed. The AC3 test no longer rejects "a second telling that overwrites the first".
8. e (Q10 tags): fixed. No criterion here uses a Q10-marked clause, so Q10 is dropped from AC1 to AC4, AC6, E1 to E4, E6, the tests and Must hold, and the held in STORY-012 OQ1 line goes.
9. h (naming another guide): fixed. AC4's When reads "names another guide in the leaver's place (Rule 11, second sentence; D41; D52)"; Links add D41 and D52.
10. f (E6): fixed. E6's Source shows "10:00 Monday 19 April + two working days = 10:00 Wednesday 21 April", still tagged STORY-009 OQ1 and STORY-013 OQ1; the first reminder is in E6's Given, and its When is AC6's.
Conflict (a told mark's date only, or date and time): left alone, not settled. OQ2 carries it, tagged on AC3, AC4, E3, E4, their Must hold lines and the AC3 and end-to-end tests. AC3 no longer quotes the mark's form.
### STORY-024
1. b (AC2's marks in the alert): fixed. AC2 quotes DEC-057's line, "the alert shows the told mark of `decisions/DEC-044-booked-travellers-told-of-a-leaving.md`", cites DEC-057 and D56, and labels "every row, and none" the story's own.
2. b (AC3's part quote): fixed. AC3 quotes the clause whole, as PRD-001 now reads it: "reads a booking whose mark, by its time, is older than the naming as not told of the new guide, tells that traveller and marks it". It serves the pilot half, through support's guidance; the place is the office's list (STORY-023); showing the naming beside the marks is labelled the story's own. AC3 carries open: STORY-023 OQ2.
3. b (AC4 drops "that has bookings"): not applied as a narrowing. The checker's own other way is taken: the wider reading is the conflict below, carried as OQ4 and tagged on AC4, AC5, E4 and E5.
4. c (the Rule 17 row): fixed. It reads "Home: STORY-023 for the first sentence; here the second, fourth, fifth and sixth (sixth, a limit: OQ3); the third: Out of scope".
5. d (held seats): fixed. AC2 shows "the told marks of each booking and held seat"; E2 adds T5's held seat, marked told; the AC2 test rejects T5's seat missing; Terms points to STORY-023's term, on a booking or a held seat.
6. e (AC5's tags): fixed. AC5, E5 and their Must hold line carry open: OQ2, OQ3 and the working-days question (now OQ5, fail 8).
7. e (Q2): fixed. Open questions add "held in STORY-001 OQ1 | none | PRD-001 Q2"; AC1, AC5, E1, E5 and E6 carry open: STORY-001 OQ1.
8. g (STORY-009 OQ1 does not hold this count): fixed by holding the question here. New OQ5 asks how the three working days before a balance are counted, whose working week, and whether a bank holiday counts, citing Rule 17's second sentence and D43; E1's Monday to Friday is labelled the story's own reading, and 3 May 2027, a UK bank holiday, is named. Tags move from STORY-009 OQ1 to OQ5.
9. g (the refund row): fixed. Its Where it went quotes Rule 17's third and fourth sentences by id and says that after the pilot the refund logic is built by no PRD-001 story, labelled the story's own.
10. g (the sixth sentence, "and marks it", "outside Waypoint"): fixed. The Rule 17 row keeps the sixth sentence as a limit (open: OQ3); AC3 quotes "tells that traveller and marks it"; Telling the travellers cites the Dependencies line and D59 in place of "outside Waypoint".
11. h (D52): fixed. AC1 and AC4 read "no other guide named in the leaver's place (Rule 11, second sentence; D52)"; AC5 reads "names another guide in the leaver's place"; new row E6 names guide C, already on the departure, and the alert still goes.
Conflict (the seven-day alert with held seats and no bookings): left alone, not settled. OQ4 carries it, citing Rule 17's first and fifth sentences, D46 and D59, tagged on AC4, AC5, E4 and E5.

## Round 3

The doer carried grill session 9 into the stories on 2026-12-22, as round 3 of this run. Session 9 is applied and confirmed in RUN-2026-12-22-26 and the grill record's session 9 (G71 to G75). Each quote of a line session 9 changed is re-quoted word for word from PRD-001 as it now reads. Each conflict is settled by the answer PRD-001 now holds, and the open questions that carried the conflicts are dropped. STORY-008 was not touched, and it quotes none of the changed lines. DEC-051 and DEC-056 were not touched.

- **Criteria changed, so a fresh check is due:** STORY-006, 009, 013, 014, 015, 021, 023 and 024.
- **Quotes only, with no criterion changed:** STORY-001, 003, 007, 010, 011, 012, 016, 017, 018, 019 and 020. STORY-003 and 010 also point to the story that holds the new parts.
- **Q16 is new and open.** STORY-015 holds it as OQ1, an owner call by 2027-02-26, and tags AC1, AC3, E2 and E5 with it.

### Criteria changed

**STORY-006**
- AC5, E5 and their Must hold line: settled by G71 (Rule 3's fourth sentence, row 3, D25). While reads fail, the office's choice to open is kept. The departure stays closed, "a feed that cannot be read included". The office sees Rule 5's office words, with the failed-read notice beside them once it is due, and row 3's saved-choice words. Cites D25. The open: OQ3 tags are dropped.
- OQ3 (the conflict) is dropped. The Rule 3 row's own cell names the fourth sentence's broken-feed part as AC5's.
- Rule 3 and Rule 5 are re-quoted.

**STORY-009**
- AC2: settled by G72 (Rule 10, Scope (Connect a feed), D5). It now quotes "checking a link as it is connected, which keeps nothing and closes nothing, is not a read", so a link that cannot be read is refused at once. Cites Scope (Connect a feed).
- New E11: an unreadable link pasted before the office has seen the list is refused at once and nothing is saved. The AC2 test now protects E11 too.
- The open: OQ2 tags on AC1, AC2, E1, E2 and E9 and in Must hold are dropped, and OQ2 is dropped. Links add Scope (Connect a feed).
- Rule 3 and Rule 10 are re-quoted.

**STORY-013**
- AC4: settled by Rule 11's second sentence as D55 now sets it. It quotes "a seat held before it closes whose 48 hours have not run out when the departure opens again, after another guide is named".
- E6: a held seat that is still running cannot be paid for until the departure opens. It cites Rule 11's second sentence.
- The open: OQ5 tags on AC4, E4 and E6 and in Must hold are dropped, and OQ5 is dropped. The round 2 change log line no longer names OQ5.
- Rules 3, 10 and 11 are re-quoted.

**STORY-014**
- AC7: settled by G73 (Rule 5's sixth sentence, D60). The guide whose calendar holds the time also sees "It is also closed by hand, so it stays closed after that read until your office reopens it." The office also sees "It is also closed by hand, so it stays closed after that read until you reopen it." Cites Rule 5's sixth sentence and D60.
- AC8: the same line, beside the failed-read notice. Cites D60. E8 cites D60.
- The open: OQ1 tags on AC7, E8 and E10 and in Must hold are dropped, and OQ1 (the conflict) is dropped.
- The Rule 5 quote is now three rows: its first five sentences (home STORY-003), and the sixth sentence in two parts, held here. That split keeps `check-set.mjs` from reading the words between two cut quotes as screen words.
- The Office's words kept cell now lists AC8. Links add D60. The round 2 change log line no longer names OQ1.
- Rules 3 and 11 and row 3 are re-quoted.

**STORY-015**
- AC3, E5 and their Must hold line: settled by G74 (Scope (Travellers see seats, not sync), D21). Paying for a seat held before a busy close is refused. They cite the Scope line's second sentence.
- OQ1 now holds PRD-001 Q16, quoted word for word, as an owner call by 2027-02-26. The id OQ1 is reused, as the earlier OQ1 was the conflict. Links list Q16.
- What rests on Q16 is tagged open: OQ1. AC3 and E5 are tagged, because if a hand close lets a held seat be paid for, Sam Rivera decides whether the difference stands. AC1 and E2 keep their tag, because a seat shown "exactly as a seat closed by hand" rests on the same answer.
- The Scope line is re-quoted.

**STORY-021**
- AC4: settled by G71 (Rule 3's fourth sentence, D25). A keep open set while a busy time held the departure closed leaves that time keeping it closed while the feed reads busy. Keep open applies "to every busy time but those that held the departure closed when it was set, whether a read brings it or an edit moves the departure over it". Cites D25.
- New E13: an edit leaves the departure over the busy time that held it, so it stays closed. New E14: an edit moves it clear of that time onto another, so it opens. The AC4 test and the Edges line now cover them.
- The open: OQ1 tags on AC4 and E5 to E9 and in Must hold are dropped, and OQ1 is dropped. The office's choice kept cell names the fourth sentence's D25 clause. Links add D25.
- Rule 3 is re-quoted.

**STORY-023**
- AC3: settled by G75 (Rule 17, D61). It quotes the mark "as told on its list, with the date and time, each time" and cites D61.
- AC4 cites D61.
- E3, E4 and E5 now give the time of each telling: T1 at 08:15 and T2 at 09:20, around a naming at 09:00. E4 shows that T1's mark reads as before the naming.
- The tests ask for a date and time. The Told mark term quotes "with the date and time". The open: OQ2 tags and the test notes are dropped, and OQ2 is dropped. Links add D61.

**STORY-024**
- AC4: settled by Rule 17's fifth sentence as it now reads. "Seven days before any departure still closed under rule 11 starts" is quoted, and the Given reads "with bookings or not".
- New E7: a departure with a held seat and no bookings still gets the start alert. The AC4 test now protects E7.
- AC2 and AC3 no longer carry open: STORY-023 OQ2, since that question is gone. AC2 cites D61.
- E2 gives the marks' times. E3 is now the same-day case, a mark at 08:15 and a naming at 09:00, so support reads it as not told of guide B.
- The open: OQ4 tags on AC4, AC5, E4 and E5 and in Must hold are dropped, and OQ4 is dropped. The held-in line for STORY-023 OQ2 is dropped. The AC2 test's note is dropped.

### Quotes only

| Story | Re-quoted | Other parts |
|---|---|---|
| STORY-001 | Scope, Connect a feed | change log line |
| STORY-003 | Rule 5 | own cell: the sixth sentence is STORY-014's; change log line |
| STORY-007 | Rule 3 | change log line |
| STORY-010 | Rule 3, Rule 5 (now its first five sentences), row 3, Rule 11 | own cells point to STORY-006 AC5 for the failed-read notice and a broken feed, to STORY-021 AC4 for an edit, and to STORY-014 for Rule 5's sixth sentence |
| STORY-011 | Scope, Connect a feed; Rule 3; Rule 10 | none |
| STORY-012 | Scope, Connect a feed; Rule 3 | none |
| STORY-016 | Rule 3, Rule 10 | change log line |
| STORY-017 | Rule 11 | none |
| STORY-018 | Rule 11 | none |
| STORY-019 | Rule 5, Rule 3's fourth sentence | none |
| STORY-020 | Rule 11 | none |

STORY-010 holds row 3 and D25. Its criteria already read the choice as D25 now sets it: E13 has the choice kept and a later busy time leave the departure open. So no criterion there changed.

## Round 4: second fresh check, one checker per story

After round 3, a second fresh general-purpose checker read each of the 19 changed stories in a clean context, with only the method, the story contract, the story, PRD-001 and its grill record. Each list is in `source-check/second/`.

| Story | Fails | Conflicts |
|---|---|---|
| STORY-001 | 8 | 0 |
| STORY-002 | 4 | 0 |
| STORY-003 | 6 | 0 |
| STORY-004 | 9 | 0 |
| STORY-006 | 7 | 0 |
| STORY-007 | 9 | 0 |
| STORY-009 | 12 | 0 |
| STORY-010 | 6 | 0 |
| STORY-013 | 4 | 0 |
| STORY-014 | 10 | 0 |
| STORY-015 | 5 | 0 |
| STORY-016 | 4 | 0 |
| STORY-018 | 5 | 0 |
| STORY-019 | 6 | 0 |
| STORY-020 | 3 | 0 |
| STORY-021 | 10 | 0 |
| STORY-022 | 7 | 1 |
| STORY-023 | 8 | 1 |
| STORY-024 | 9 | 0 |
| Total | 132 | 2 |

New PRD conflicts go to the grill, not the stories: STORY-022 (an edit can move a departure past the named guide's award expiry; D40 judges expiry only at the naming) and STORY-023 (Rule 17's telling step keeps "that has bookings", which D56 and DEC-054 do not). A slip seen three times became a check in this round: a rule's Constraints Home and its Out of scope rows naming different homes (`check-set.mjs`, check 14).

### STORY-001

```
STORY-001 source check
Fails:
- b · AC8 cites "Rule 16, but its first sentence's last clause", Scope, Connect a feed, last sentence, and the last row. Its Then holds only "shows only the site it points to" and the tester line. It drops Rule 16's "keeps each feed's link encrypted" and "never writes it to a log or an error record" (the error record is only in the first test), and it drops "changed by removing the feed and connecting it again" from the Scope sentence and the last row. No criterion, row or test checks encryption, so a build that stores the link in plain text passes every test here. Give AC8's Then the encryption and the error record, and add the change by connecting again, or hand each off by id.
- b · E5's Then reads "10:00 and 11:00 are stored, and nothing else". Rule 1's first sentence keeps, for every busy time, "whether the feed marks it tentative", so "nothing else" bars something the rule keeps. Write "10:00 and 11:00 are stored, marked not tentative, and nothing else", or point to AC4.
- e · AC8 and E11 rest on Rule 16 and D19 but carry only OQ3. PRD-001 Q3, held in STORY-006 OQ1, asks "what a feed's link opens to whoever holds it (PRD-001 D19)". Q2, asked here as OQ1, is the adviser's review of "every touch point above" (Risks, the register row), and the Personal data touch point says the link "is kept as a secret (rule 16, PRD-001 D19)". DEC-022's Confidence and Check date tie D19 to that answer. AC4 carries both tags on the same kind of reading. Add "open: OQ1, STORY-006 OQ1" to AC8, E11 and their Must hold line.
- d, g · AC8 names "the guide or support". Rule 16 shows the site "to the guide, the office and support alike", and the story gives no reason for leaving out the office. The office's part lives in STORY-011: its AC8 holds "Rule 16, its first sentence for a company feed", and its Rule 16 row says "Home: STORY-001". This story never hands that part over. The Rule 16 row's own cell names only STORY-007, and the Company feed line hands STORY-011 only the last row's outfitter part, under one "kept: the rest (AC1, AC3, AC6 to AC8)" that covers two rules at once. Split the Company feed line into one line per rule, add "Rule 16, its first sentence for a company feed" to STORY-011, and say a solo guide's account has no office.
- g · The Company feed line keeps "the rest" of Scope, Connect a feed for AC3, but AC3 quotes the fifth sentence only up to "nothing is saved". The rest of that sentence, "checking a link this way fetches it once, keeps nothing from it and closes nothing, so on an outfitter account it is not a read under rule 10 (PRD-001 D5)", is used by no criterion. The outfitter clause cannot be: every criterion here is on a solo guide's account. Hand the outfitter clause off by id to the story that holds rule 10, and keep "fetches it once, keeps nothing from it and closes nothing" in AC3 or hand it off with it.
- g · The pilot counts line hands "Rule 1, its opening clause" to STORY-019 with "kept: none", and STORY-019's Rule 1 row keeps that clause for its own AC1. But AC4 quotes it: "Apart from the pilot counts in rule 14, Waypoint stores only ...". A criterion that uses a handed-off clause keeps it. Write "kept: the opening clause by id (AC4)", or cut it from AC4's quote with "..." and the reason.
- g · The Support's view line keeps row 1's "other cells (AC5)". Row 1's first two cells let "the guide, for their own account" connect or remove a feed. AC1 uses the connect half, which the kept cell does not list. The remove half has no criterion here and no hand-off: Rule 7 and Scope, Remove a feed are cited nowhere in the story, and STORY-005's row 1 says "Home: STORY-001 for the rest". Name AC1 in the kept cell, and either add a criterion for the guide removing their own feed or hand row 1's remove half off by id, with Rule 7.
- h · Scope, Phone bookings go in the guide's own calendar, reads "When a guide connects a feed, and on the guide calendar while one is connected, Waypoint asks the guide to write phone bookings into their own calendar straight away". That is AC1's When. The story neither cites the line nor hands it off, so a build of AC1's connect step with no ask passes. Add an Out of scope line handing it off by id. By its title STORY-008 holds it; that story was not opened, as this story does not name it.
Conflicts:
- None found. Rule 1, Scope, Read busy and free times only, Rule 16, row 1, the last row, D19, D24 and DEC-020 call 13 agree wherever this story uses them.
Not read:
- RUN-2026-12-22-22, named only in the change log. No criterion rests on it, and a run file is not a source.
- STORY-008, named by no line of this story, so not opened.
Passes: a, c, f
```

### STORY-002

```
```
STORY-002 source check
Fails:
- g · Out of scope, "What the read stores", hands off Rule 1 with "kept: none", but AC3 and AC5 lean on Rule 1's second sentence: "Each start and end is kept in the form the feed gives it: a moment, a clock time with no time zone, or a date for an all-day time; a time zone the feed names is used to fix the moment and is not kept (PRD-001 D24)". D24's own Why says "D11 and D17 cannot work without the form". An all-day time must stay a date for AC3 to read it in local time, and a zone-less time must stay a clock time for AC5 to read it in local time. E3 also leans on Rule 1's first sentence through "the tentative mark: STORY-001 AC4". Name the parts kept, by id or as Rule 1's first and second sentences, with the criteria and rows that use them (AC3, AC5, E3 to E5, E8), and cite D24 beside D11 and D17 where they rest on it.
- g · Rule 2's second sentence has three copies that disagree. Out of scope, "Plain overlap", hands off only "its first sentence and the first clause of its third" and keeps "the second sentence"; the Constraints row says "Tested here: its second sentence". The brief's Hands off gives STORY-001 "the first clause of its second" as well, and STORY-001's Rule 2 row keeps "the first sentence and the first clause of the second and third". E1 to E8 lean on that clause too (09:00 + 4 hours = 13:00). Write one reading in all three places: that this story keeps the second sentence, the first clause shared with STORY-001, and change the Hands off line to "its first sentence and the first clause of its third", as Out of scope has it.
- g · The kept cells do not list exactly what uses each part. Out of scope, "Plain overlap", gives "the fourth to seventh (AC1 to AC5; E1 to E8)", yet the Constraints row says the seventh "is a limit no criterion tests, shown in E1 (D1)", so AC1 to AC5 do not keep it. The same cell gives the second sentence as used by "AC1, AC3 to AC6; E1, E2, E5 to E9", leaving out AC2 and E3, whose tentative time 11:00 to 12:00 overlaps only because E1's departure runs to 13:00. List each sentence with its own users: fourth (AC1, AC2; E1 to E5, E7, as "all-day times included" sits there), fifth (AC3, AC4; E4 to E7), sixth (AC5; E8), seventh (E1 only).
- a · Scope, Show the read's state, gives the words for a closed date: 'Closed dates read "Busy (connected calendar)".' The size line ("each edge row closes or leaves open a departure on screen") and the end-to-end test ("sets each as its row says, on screen") check the state on screen, but the story neither quotes those words with their PRD line nor names the story that holds their test. Quote them once, in full, in the end-to-end row or a criterion, or name their test home.
Conflicts:
- none
Not read:
- none. Sibling stories opened only to confirm hand-offs: STORY-001 (Rule 1, Rule 2 and Scope rows, AC4, E2, E3), STORY-021 (Rule 2 row), STORY-010 and STORY-009 (Rule 3 rows), STORY-004 (Rule 4 row), STORY-006 (OQ1). Each holds what this story names, with a third story named where it passes a part on.
Passes: b, c, d, e, f, h
```

Notes on the passes:

- b: the Rule 2 and Scope quotes match PRD-001 word for word. Each criterion's citation (Rule 2 with D1, D7, D11 or D17) fits the decision file it rests on (DEC-013, DEC-008, DEC-012, DEC-019).
- d: the four edge rows are there (E1 and E7 end at the minute, E2 starts at the minute, E4 and E5 are all-day, E9 covers several days). AC2 covers both busy and tentative times.
- e: Q3 is not answered by any source. AC2, AC4 and AC5 and their rows carry STORY-006 OQ1, and STORY-006 OQ1 quotes Q3 with the grill assumption on time zones. No criterion rests on a PRD line marked open.
- f: every value is copied, calculated with the sum shown, or marked illustrative. Paris at UTC+1 and Auckland at UTC+13 on 13 March 2027 are right, and so are the brief's 28 March clock change and E5 to E8's sums.
- h: no rule in an uncited section changes a criterion's result. D23's zone line (Show the read's state) changes no overlap result.
```

### STORY-003

```
STORY-003 source check
Fails:
- g · Out of scope, Overlap edges, hands "Rule 2, the multi-day clause of its second sentence and its fourth to seventh sentences" to STORY-002, yet its kept cell keeps "tentative times (AC7)" and "the minute edge (E2)". Both are clauses of that same fourth sentence: "A time marked busy or tentative closes a departure, all-day times included; a busy time that ends the minute a departure starts, or starts the minute it ends, does not overlap it (PRD-001 D7)." AC7 also cites "Rule 2, fourth sentence". A tester who treats Out of scope as final loses the ground for AC7 and E2. Hand off "the fourth sentence's all-day words and its fifth to seventh sentences", and keep "the fourth sentence's tentative and minute clauses (AC7; E2)".
- g · Constraints, Scope, Block for a solo guide, says "Home: STORY-001 for the first two". STORY-001's row keeps only "first sentence and the second's first clause", and STORY-004's row sends "the second's multi-day and travel clauses" to STORY-002. Write "Home: STORY-001 for the first sentence and the second's first clause; the second's multi-day and travel clauses: STORY-002".
- g · Constraints, Rule 6 row, says "first sentence; Home: STORY-006". STORY-006's Rule 6 row keeps "first sentence" only and claims no home. Rule 6's second to fourth sentences (removal under rule 7, who is told when a company feed breaks, the guide's message) are kept nowhere here and handed nowhere. Write "Home: STORY-006 for the first sentence", and name where the other three sentences live.
- g · Out of scope, Outfitter departures, hands "Rule 3, first, second and fourth sentences" to STORY-010. STORY-010's Rule 3 row keeps the fourth sentence "all but its switch (STORY-021 AC5)". Hand the switch clause (PRD-001 D53) to STORY-021, or give it its own line.
- g · Rule 5's sixth sentence (PRD-001 D60) is handed to STORY-014 only inside the Rule 5 Constraints row. Rule 5's home is this story, so that part needs its own Out of scope line; "Outfitter hand closes" hands off Rule 13 only. STORY-014 does hold it ("Rule 5, sixth sentence, to the guide's line" and "the office's line", both "held here"). Add "Outfitter departure closed both ways | Rule 5, sixth sentence | STORY-014; kept: none".
- c · Build brief, Hands off, is a second copy of Out of scope, and it has drifted. It gives STORY-002 "its fourth to sixth sentences" where Out of scope says "fourth to seventh". It gives STORY-021 "Rule 2, third sentence" where Out of scope hands off only "third sentence, after its first clause" and keeps that first clause (AC4; E1, E5). It has no STORY-015 line for "Rule 4, second sentence, its clause on a hold still running at the reopen". Links also leaves out Rule 4, which Out of scope cites. Make Hands off a pointer to Out of scope, or copy it line for line once the fixes above are in.
Conflicts:
- None. AC3 shows Rule 5's guide words, "Change it there and Waypoint opens it at the next read.", to a guide whose departure is also closed by hand, and AC2 keeps that departure closed after the read. PRD-001 D60 names this gap and keeps it: "A solo guide's words stay as DEC-020 call 2 set them." That is a ruling, not a clash. D60 is text call 2 did not weigh and it confirms the call, so AC3 could cite D60 beside DEC-020 call 2.
Not read:
- None. Opened: PRD-001 Problem, Scope, Rules 2 to 7, 13 and 14, Who may change it rows 4 and 5, Open questions, Order, Decisions D1, D7, D29, D31 and D60; the grill record; DEC-020 calls 2 and 15; the glossary rows the brief quotes. Siblings opened only for the rows this story names: STORY-001, STORY-002, STORY-004, STORY-006 (Rule 6 row, OQ1), STORY-009, STORY-010 (Rule 3, Rule 5 and row 4 rows, AC6), STORY-014, STORY-015 and STORY-021.
Passes: a, b, d, e, f, h
```

### STORY-004

```
STORY-004 source check
Fails:
- b · AC2's Given, "a departure with bookings that a read closes, a solo guide's or an outfitter's", narrows Rule 4's first sentence, "A read never cancels, moves or refunds a booking.", which holds for every read. An outfitter departure the office keeps open still gets a clash (STORY-016 AC1, "whatever its choice"), and STORY-016's Out of scope hands "Rule 4, first sentence" to this story. So no story tests that a read over a kept-open departure with bookings cancels, moves and refunds nothing. Give AC2's Given "with bookings, whether or not the read closes it", and add an example row for an outfitter departure kept open (E2 is a solo departure only).
- c · The hand-offs to STORY-016 disagree with each other and with Constraints. Constraints, Rule 4 and Scope, Tell the guide of a clash, both say "the guide's part" is this story's own. Out of scope's Rule 4 line also keeps "the guide's part", while a second Rule 4 line hands "the outfitter guide's part of its second and third sentences" to the same story with "kept: none". The Scope line hands only "the office's part", yet STORY-016's Constraints hold "the outfitter part" of Scope, so an outfitter guide's part of Scope is kept here and held there. Write one Rule 4 line and one Scope line to STORY-016, each handing off the office's and the outfitter guide's parts, kept: the solo guide's part; and say "the solo guide's part" in both Constraints rows.
- g · Out of scope, "Other closes under way", hands off "Rule 4, third sentence, its edit and the office's switch to close" with "kept: none". AC3, E3 and E5 use the same sentence's read close. Write "kept: the read's close (AC3; E3, E5)". STORY-021 holds the edit and switch part, as claimed.
- g · Out of scope, "Closed dates' words", and the brief's Hands off cite "Scope, Show the read's state, second sentence". "Closed dates read "Busy (connected calendar)"." is that part's third sentence; the second is the zone-less notice (PRD-001 D23). STORY-005 quotes all three sentences and holds the closed-dates words in AC2. Write "third sentence" in both places.
- b · AC1 and the kept cell of "Paying for a held seat" quote Rule 4 as "does not tell the traveller the seat was held for" and stop. The rule goes on ": the guide does (PRD-001 D21)", and D21's title says "the guide, not Waypoint, tells the traveller". The cut has no "..." and no reason, and the clause is neither kept nor handed off. Quote it through "the guide does" in AC1, or mark the cut with its reason and keep the clause in the kept cell. The same kept cell lists "its other parts: AC2 to AC4"; AC2 rests on the first sentence, not the second, so drop AC2 there.
- b · The brief's Terms quote the glossary's Clash row and say "here, the first and last cases". The last case is "a booking a checkout under way completes after that departure closed, marked as made after the close (PRD-001 rules 4 and 11, D35)", where "that departure" is one still naming a guide who left. That is rule 11's case, not this story's. A checkout under way at a read's close is the first case, a booking on a departure a busy time overlaps (Rule 4, third sentence; PRD-001 D28). The quote also stops before the row's last two sentences with no "...". Write "here, the first case only" and mark the cut with its reason.
- e · OQ1 asks "which time a solo guide sees, if row 5 does not settle it". The story leaves open whether a source answers its own question. Row 5 sets who may view the busy times a feed holds, not what a clash shows, so it does not settle it, and DEC-020 call 21 reads Scope's "the time" as the departure's time for a tied guide only. Drop the "if", state the two readings (the departure's time, or the busy time) as the question, and add DEC-020 to sources and Links, since OQ1 cites call 21.
- e · PRD-001 Q2's Blocks cell names "rules 4, 11 and 17, D21", and Q2 asks what the law and Waypoint's terms ask "of refusing payment for a seat held before a close (rules 4 and 11, D21)". AC1 and E6 rest on D21's clause that Waypoint does not tell the traveller, and carry no tag and no reading. STORY-015 lists Q2 as held in STORY-001 OQ1. Either tag AC1 and E6 `open: Q2` and list it as held in STORY-001 OQ1, or say, labelled the story's own reading, that Q2 does not reach who tells the traveller.
- f · E2's Given, "E1's departure and bookings", and E3's "E1's departure" are copied from E1, but neither Source cell says so, where E4 and E5 do. Add "copied: the departure and bookings, from E1" to E2 and "copied: the departure, from E1" to E3.
Conflicts:
- none found. The one clash the sources hold for this story, Scope's "the time" against DEC-020 call 21's reading of it, is carried in OQ1, which needs the rewording above.
Not read:
- none. Every cited PRD section, decision (D6, D21, D28, D34, D55 and their root files DEC-007, DEC-024, DEC-030), DEC-020 calls 10, 21, 24 and 26, the glossary rows and MOD-001's clash lines were opened. PRD-001 says no designs are made yet. The change log names RUN-2026-12-22-22; a run file is not a source and was not opened.
- Sibling stories opened only to confirm hand-offs: STORY-001 (Rule 1; Scope, Block for a solo guide, first sentence and the second's first clause), STORY-002 (Rule 2; the multi-day and travel clauses), STORY-003 (Block, fourth sentence), STORY-005 (closed dates' words, AC2), STORY-009 (Rule 3, third sentence), STORY-010 (Rule 3, first, second and fourth), STORY-015 (AC3 refuses new checkouts and a held seat's payment), STORY-016 (Rule 4 and Scope, the outfitter part; OQ1 held here) and STORY-021 (Rule 4, third sentence, edit and switch). Each holds what is claimed, apart from the parts named in the fails above.
Passes: a, d, h
```

### STORY-006

```
STORY-006 source check
Fails:
- b · AC5's Given, "an outfitter departure a guide's own failing feed blocked", does not leave out a departure also closed by hand. For that case Rule 5's sixth sentence, quoted in this story's own Rule 5 row, has the office also see "It is also closed by hand, so it stays closed after that read until you reopen it." (PRD-001 D60). AC5's Then leaves that line out, so the office's words promise an opening at the next read that the hand close stops, the gap D60 was made to close. Add "not closed by hand" to AC5's Given, as AC4 does, and name STORY-014 for the hand-closed case: its Constraints hold Rule 5's sixth sentence (AC7, AC8).
- b · AC5 shows the office the failed-read notice "once due", resting on DEC-020 call 3 (Constraints, call 3 row: "once due": AC2, AC5). Call 3 answers STORY-005 OQ1, "Does one failed read show at once?", and the notice it times is the guide's, as Scope, When a feed breaks, second sentence, sets ("How long before the guide is told"). Who may change it, row 3, says "while the feed cannot be read, the failed-read notice shows beside rule 5's words", with no wait. Using call 3 for the office's view is a wider use than its question, and the story does not say the reading is its own. Label "once due" in AC5 and E5 as the story's own reading, or carry the timing of the office's notice to the owner as an open question citing row 3 and call 3.
- a · AC5 and E5 show the office "row 3's saved-choice words" without quoting them. Row 3 gives them: "Your choice is saved: from the next busy time on, this departure stays open." Quote them in full once, in AC5, with their source (PRD-001: Who may change it, row 3), and name their test home, STORY-010 AC6, which does quote and test them.
- c · Who may change it, row 3, is cited by AC5, E5, Must hold and Links, but no Constraints row quotes it and no Out of scope line hands it off. Its only home pointer sits inside AC5 ("Home: STORY-010"). STORY-010's own row 3 row names "failed-read notice: STORY-006 AC5", so the clause AC5 rests on has its home here with no quote. Add a Constraints row quoting row 3 whole, its words cut to "..." with "Words: AC5", the failed-read clause as this story's own (AC5) and "Home: STORY-010" for the rest, and take the pointer out of AC5.
- c · Rule 3's kept part is written in three places and the copies differ. The Constraints row keeps "its fourth sentence, a broken feed included (AC5)". Out of scope hands off "Rule 3, first, second and fourth sentences" to STORY-010 and keeps "the second and fourth sentences (AC5, E5)", the same sentences it hands off. The brief's Hands off follows Out of scope. AC5's Given, a guide's own feed closing an outfitter departure, also leans on the first sentence. The row already carries "Home: STORY-010", so it needs no Out of scope line: drop that line and its Hands off entry, and keep one list of kept sentences, in the Constraints row, matching what AC5 and E5 use.
- g · Constraints, Scope, Block for a solo guide row, says "Home: STORY-001" for every sentence but the fourth. STORY-001 keeps only the "first sentence and the second's first clause (AC1, AC7)", and hands the second's multi-day and travel clauses to STORY-002 and the third sentence to STORY-004. Write "Home: STORY-001 for the first sentence and the second's first clause; the rest of the second: STORY-002; the third: STORY-004; the fourth: STORY-003 (AC4)".
- g · Out of scope, Company feed notices, hands off two rules in one line (Rule 6 and Scope, When a feed breaks), and its kept cell names parts of both. The Scope line's kept list, "AC1 to AC4", leaves out AC5 and E5, whose "once due, AC3's notice" uses that line's first two sentences. Give each rule its own line to STORY-017, and add AC5 and E5 to the Scope line's kept list.
Conflicts:
- none
Not read:
- none. Sibling stories were opened only to confirm the homes and test homes this story names (STORY-001, STORY-002, STORY-003, STORY-005, STORY-007, STORY-009, STORY-010, STORY-013, STORY-014, STORY-017, STORY-018); each holds what is claimed, but for the two g items above.
Passes: d, e, f, h
```

### STORY-007

```
STORY-007 source check
Fails:
- h · AC7 and E7. E7's Then says "the departure opens at the next refresh" for an outfitter departure. Whether it opens turns on Rule 3, which AC7 and E7 do not cite: another busy time over it, from guide A's own feed or from another guide named on it, keeps it closed unless the office chose keep open, and since D25 (`decisions/DEC-028-keep-open-kept-and-office-told.md`) every busy time but those that held it when keep open was set is judged as the office chose. Rule 13 also keeps a hand close until the office reopens it. Rule 3 is quoted in Constraints but no criterion or row cites it, and D25 is cited nowhere. Give E7 a Given that settles these ("not chosen for, not closed by hand, no other busy time over it"), cite Rule 3 in AC7 and E7, or cut E7's Then to "its block lifts".
- g · Constraints, Rule 3 row, hands "an outfitter guide's removal" to STORY-012 AC4. Opened, STORY-012 AC4 reads "Then Rule 7 and Scope, Remove a feed apply, as STORY-007 tests them". This story tests a guide's own removal for a solo guide only (AC4, AC5). So the hand-off runs in a circle, and an outfitter guide's own removal with a hand close (Rule 13) or another busy time under the office's choice (Rule 3, D25) is tested in neither story. Name one home and put the test there. If it is here, add a criterion that cites Rule 3, Rule 13 and DEC-028.
- g · Out of scope, "What a leaving does", hands "the rest of the third" sentence of Rule 11 to STORY-023, which takes in its first clause, "The office's list shows it as closed for that reason". Opened, STORY-023 keeps the third sentence "but its reason and reminder", and STORY-013 keeps "the third's first clause". The line also names two stories, where the contract asks one target a line. Write one line for STORY-013 ("the first two sentences, the third's first clause and its reminder") and one for STORY-023 ("the rest of the third"), and match the brief's Hands off.
- g · E11's When, "The office records that guide A has left", and AC8's Given, "a recorded leaving removes", lean on Rule 11's fourth sentence ("Either the guide, from their own login, or the office records that the guide has left.") and on row 2's last cell ("The one exception: when the office records that the guide has left the account, the feed is removed"). Out of scope hands both away with "kept: none" (STORY-018; STORY-012). Keep those parts, naming AC8 and E11, or recast E11's When as "guide A leaves the outfitter account", citing Rule 11's first sentence only.
- e · AC8 and E11 rest on a guide's own feed on an outfitter account, removed by a recorded leaving. Scope, Connect a feed marks that feed "(PRD-001 D2; open: Q10)", row 2 marks it "(PRD-001 D2; open: Q10)", Rule 11 ends "(PRD-001 D13, D48; open: Q10)", and Q10's Blocks cell names "rules 11 and 13". AC8 and E11 carry only open: Q2. Add open: Q10 to both, and list Q10 as held in the story that holds it.
- g · Constraints, Rule 6 row, names a home for the first sentence (STORY-006) and keeps the second. The third and fourth sentences, on a company feed that cannot be read, have no home named here and no Out of scope line. Opened, STORY-017 keeps them. Add "Home: STORY-017 for the third and fourth".
- g · Out of scope and Constraints split rows 1 and 6 by "first", "middle" and "last" cell, but each row has four cells. Row 6 hands its "middle and last cells" to STORY-011 and keeps "the first cell (AC7)", yet AC7 rests on its Can change it cell, "the outfitter account, by whoever holds its login (PRD-001 D2)", which "middle" hands away. Row 1 keeps "the first cell (AC1)" and hands "middle cell" to STORY-005, which leaves its Can change it cell, "the guide, for their own account", the right AC1 rests on, neither kept nor handed off. Name each cell by its column heading, and keep the Can change it cell in each (AC1; AC7).
- b · AC7's Then, "its blocks lift at the next refresh", takes its timing from Scope, Remove a feed, which gives it to a feed that "The guide removes". AC7 is the office removing the company feed, and Rule 7 and row 6 give no timing. Label the timing for an office's removal as the story's own reading, or cite a source that gives it for any removed feed (MOD-001 INV-5 reads "a removed feed's at the next refresh").
- b · Constraints, rows 1 and 6, cut the refusal words to "..." with no reason given. Say why they are cut (the last cell is handed off, to STORY-001 and STORY-011, whose rows carry "Words: AC5" and "Words: AC4"), or quote the rows whole.
Conflicts:
- none.
Not read:
- RUN-2026-12-22-22, named only in the change log. It is a run file, not a source, and no criterion or row rests on it.
Passes: a, c, d, f
```

### STORY-009

```
STORY-009 source check
Fails:
- b · AC7 drops the condition Rule 2 carries. Its Given is "an undecided departure a busy time closed, not closed by hand", and its Then is "the departure opens again at the next read" once "the busy time ends or is removed". Rule 2 closes a departure "if and only if their times overlap", and Rule 5 keeps it closed "while ... still busy in a connected feed". So a departure that a second busy time also overlaps must stay closed, and AC7 promises it opens. This is a wrong open, the costly side (PRD-001 D3, Why). Add "and no other busy time over it" to AC7's Given. E8 has one busy time and stays as it is.
- b · AC2 quotes "No feed on the account is read until the office has seen that list". Those words are the fifth sentence of Scope, Choose per departure for an outfitter. AC2 cites "Rule 10; Scope, Connect a feed; D5", and Rule 10's own words differ ("no feed is read until the office has seen the list of departures it has not chosen for"). Cite Rule 10 by id with no quote, or add "Scope, Choose per departure for an outfitter, fifth sentence" to AC2's brackets.
- b · AC6's Given is a first feed connected "on a pilot outfitter account", the Goals row's condition. E5, its only row, rests on E1, which names an outfitter but not a pilot one. As written, E5 records both times for any outfitter account. Say "pilot" in E1 or in E5's Given.
- a · AC4's Then is "the office is reminded". The PRD gives no words for the reminder, and the story neither says what it must get across nor asks the owner for them. The contract asks for both when the PRD gives none (story-contract.md, Acceptance criteria). Say what the reminder must get across in AC4, and add an open question for its words, or point to the story that asks.
- c · Rule 5 has no home here. Out of scope keeps "Rule 5's first two sentences (AC5, AC7)", and AC7 leans on the second ("A time marked tentative counts as busy for this rule until it leaves the feed or a read shows it free"). Neither sentence is quoted in Constraints, and no row gives Rule 5 a home. Add a Rule 5 row quoting it whole, "Home: STORY-003" (STORY-003 quotes Rule 5 as "Home: this story"), and the note "first two sentences (AC5, AC7)"; the Out of scope line then goes.
- d · Links misses parts the story cites. The size line says "it loads what Links lists", and the contract asks Links to hold every PRD part the story cites, the brief included. Missing: Rule 5 (AC5, AC7, Out of scope), Rule 17 (Out of scope, brief), Who may change it rows 4 and 10 (AC7, Out of scope, brief) and Decision D36 (AC6). Add them to Links.
- e · AC6 cites D36, whose status is "held, open: Q11", and quotes the Goals note that rests on it ("none joins the pilot until rule 15's check can run or Sam Rivera decides D18 again in writing (PRD-001 D36)"). Neither AC6 nor E5 carries open: Q11. Tag both, or drop the D36 citation and say the note is quoted only for why the row may be empty.
- g · AC2 and E11 rest on Scope, Connect a feed for the refusal at once ("A link that cannot be read is refused at once, with the reason, and nothing is saved"), and AC2 points to "STORY-001". The story has no Constraints row for that line with "Home: STORY-001" and no Out of scope line handing it off, and the brief's Hands off does not name STORY-001. Opened, STORY-001 AC3 holds the sentence and quotes Scope, Connect a feed whole, the G72 clause included. Add a Constraints row quoting Scope, Connect a feed with "fifth and sixth sentences (AC2, E11), Home: STORY-001", and a matching Hands off line.
- g · Scope, Block for a solo guide is handed to the wrong places. The Constraints note says "the rest: STORY-001"; the brief hands only "third sentence" to STORY-004. Opened, STORY-001 keeps only "first sentence and the second's first clause", STORY-004 says "the second's multi-day and travel clauses: STORY-002", and STORY-004 keeps the third. Write "the first sentence and the second's first clause: STORY-001; the second's multi-day and travel clauses: STORY-002; the third: STORY-004", and give the brief's Hands off the same three lines.
- g · Rule 11 is cited (Links, Out of scope) but only its third sentence is handed off in Out of scope. Its first and second sentences go nowhere, and its fourth and fifth reach STORY-018 only in the brief's Hands off. Out of scope also gives "STORY-023 the rest" of the third sentence, but STORY-013 keeps "the third's first clause" as well as its reminder (STORY-013 and STORY-018 both say so). Hand off the first two sentences and the third's first clause and reminder to STORY-013, the rest of the third to STORY-023, and the fourth and fifth to STORY-018, one line each.
- g · Four Out of scope lines break "one target a line". "Refused reopens" hands two rules (Rule 5; row 4) to two stories (STORY-003 and STORY-010); the brief splits them as "STORY-003: Rule 5; row 4, the guide's parts" and "STORY-010: row 4, the office's parts". "Guide's clash" and "Office's clash" each hand two rules (Rule 4 and Scope, Tell the guide of a clash), and "Leavers" names two stories. Split each into one rule and one story a line, as the brief does. Also "Rule 3's rest" reads "kept: the first sentence by id (AC5, AC7)", which is none of the three kept forms, and AC7 does not cite Rule 3's first sentence. Write "kept: by id (AC5)".
- g · OQ1 asks how the two working days are counted ("Whose working week, from the minute or the day"). Rule 11's third sentence says "the reminder after two working days covers it too", so it is one reminder, and STORY-013 OQ1 asks when a leaving's two working days start. The counting is one question in two stories. Keep it in one, under its team call, and list it in the other as "held in".
Conflicts:
- none
Not read:
- none. The grill record was read at its G3, G5 and G72 rows, its notes on rule 10 and its assumptions list; the rest bears on no line of this story.
Passes: f, h
```

### STORY-010

```
STORY-010 source check
Fails:
- b · AC3, "Given a departure the office marked "keep open", When such a busy time overlaps it, Then it stays open", drops the condition its own source carries. Rule 3's fourth sentence (PRD-001 D25) says a choice set while a busy time holds the departure closed applies "to every busy time but those that held the departure closed when it was set", and those keep it closed. E10 (E1's departure, marked keep open, E1's busy time: stays open) and E13 (the same departure set to open while E1's busy time holds it: stays closed) give one departure and one busy time opposite results, and AC3's Given cannot tell them apart. AC3 cites D3, not D25. Give AC3's Given "set while no busy time held it closed", cite D25, and say the same in E10's Given. STORY-021 AC4 already draws the line this way.
- b · AC6 cites "Rule 5, first, second, office's and last sentences", and its Must hold line repeats it. Rule 5 now has six sentences. Its last is D60's line for a departure also closed by hand, which this story's own Rule 5 Constraints row hands off ("sixth sentence: STORY-014"). AC6 means the fifth, "The departure stays closed." AC6's Given ("a departure a busy time closed ... the feed still busy") also covers a departure closed by hand as well, where the office also sees D60's line, held in STORY-014 AC7. Write "fifth" for "last" in both places, and add to AC6's Given "not closed by hand (also closed by hand: STORY-014 AC7)".
- b · E15 cites D53 for AC8, but D53 covers a switch "from keep open to close while a held busy time overlaps it". E15's Given is "E1's departure, no choice made", so no switch from keep open arises. It also lacks AC8's "no busy time over the departure", which E19 carries, though E1's departure has a busy time over it in E1. AC8's own pointer, "a switch to close over a held busy time", drops "from keep open". Give E15 AC8's Given ("no busy time over it"), cut the D53 clause from its Then, and in AC8 write "a switch from keep open to close over a held busy time: D53, STORY-021 AC5".
- c · Three cells disagree on what this story keeps of Rule 3 and the Scope line. Out of scope, Undecided departures, keeps "the rest (AC1 to AC3, AC6, AC8)" of Rule 3, but the Edits row hands off the fourth sentence's switch, and the Rule 3 Constraints row hands its broken-feed and edit clauses to STORY-006 AC5 and STORY-021 AC4. The Scope Constraints row says "the rest: STORY-009", but Out of scope sends the sixth sentence to "not planned" and only the third to fifth to STORY-009. The first list's kept cell names AC8, which cites no Scope line. Name the parts kept exactly, for example "kept: the first, second and fourth sentences, but the fourth's switch (STORY-021 AC5), broken-feed clause (STORY-006 AC5) and edit clause (STORY-021 AC4)", and in the Scope row "third to fifth: STORY-009; sixth: not planned".
- g · Out of scope, Edits, says "kept: none" for Rule 3's switch, but AC8 and E15 cite it by id (D53, STORY-021 AC5), as the brief's Hands off says ("which AC8 and E15 carry by id"). Write "kept: by id (AC8, E15)". The same line hands off two rules; give Rule 2's third sentence and Rule 3's switch a line each. Clashes in general hands Rule 4's rest to "STORY-004 and those it hands on", which names no story for the held-seat clauses or the edit and switch; the brief names STORY-015 and STORY-021, so give each its own line. Links names D25 but not D53, which AC8, E15 and the Rule 3 row cite. Every other home named was opened and holds what is claimed: STORY-009 AC2 and its Rule 3 third sentence, STORY-021 AC4 and AC5, STORY-006 AC5 and OQ1 (Q3), STORY-012 OQ1 (Q10), STORY-014 AC4 and Rule 5's sixth sentence, STORY-003, STORY-015, STORY-016, STORY-004, STORY-011, STORY-005, STORY-002 and STORY-013.
- f · The worked example calls E1's busy time "Guide A's 10:00 call". No row says it is a call, and Rule 1 keeps no title, so Waypoint cannot know it. It also cites E13 for "chosen to close, it shuts until the time clears", where E13 is the office setting it to open; E2 holds the close and E14 the reopen. Write "Guide A's busy time, 10:00 to 11:00, shows against Saturday (E1); chosen to close, it shuts (E2) and opens again once the time clears (E14)."
Conflicts:
- None. The keep open question in AC3 is answered by Rule 3's fourth sentence and D25, so it is a fail, not a clash.
Not read:
- None.
Passes: a, d, e, h
```

### STORY-013

```
STORY-013 source check

Fails:
- e · OQ4 asks whether naming a guide applies their held busy times at once or at the next read, and E6 calls "at once" the story's own reading. A source answers it. PRD-001-grill, session 9, Decisions reached, settled from sources in the lens walk: "a named guide's own busy time keeps a leaver's departure closed". A departure kept closed does not open between the naming and the next read. The brief's AC5 unit test also rejects "E6 ... open" and leaves only Q10 open, so the test settles OQ4 as written. Cite that grill line in AC5 and E6 in place of "the story's own reading", drop OQ4 and its tags (AC5, E5, E6, E8, E12 and the AC5 Must hold line), and note the drop in the plan. Do not cite MOD-001 for it: its identity line judges busy times only at a read, an edit or the switch, and its walk step 11 cites this story as its evidence.
- c · E10's Then copies part of Rule 11's second sentence, "completes and its booking stands, with no new notice to the office", and drops the clause that follows, "and shows on the office's list as a clash". This story keeps that clause: its Rule 11 row keeps the first two sentences, and AC2 hands off only "the late mark" (STORY-023, whose Rule 11 row keeps "mark after the close"). E11 shows its held seat as a clash on the list; E10 shows nothing for the late booking, and the AC2 unit test's Must reject has no line for it. Add "shown on the office's list as a clash; its mark: STORY-023" to E10's Then and a matching reject line to the AC2 test, or cut E10's Then to a pointer to Rule 11's second sentence.
- e · AC5 rests on D52, naming "a guide already on a departure", which needs a departure that names two guides. The grill record holds that as an assumption Q11 tests: session 5, Assumptions, "A departure can name two guides, as row 9 of who may change it reads [A]. D51 and D52 guard that case." AC5's rows E8 and E12 carry STORY-022 OQ1, but AC5 does not. Add STORY-022 OQ1 to AC5's tags. The Must hold AC2 line also lists E8 and E12, which are AC5's rows: move them to the AC5 line.
- g · The Rule 3 row keeps only "first sentence, cited by id (AC5)" and gives the third sentence to STORY-009, as Hands off does. E5 and E6 rest on that third sentence ("A departure the office has not chosen for closes when a busy time lands") and cite it, so it is kept here. Write the kept cell as "first sentence (AC5); third sentence (E5, E6), Home: STORY-009; Home: STORY-010". AC5's own citation, "Rule 3, first sentence by id", has the same gap: whether a named guide's busy time closes the departure turns on the second and third sentences, so cite them in AC5 too.

Conflicts:
- none

Not read:
- none

Passes: a, b, d, f, h
```

### STORY-014

```
STORY-014 source check
Fails:
- g · First tests hold no test of Rule 5's sixth sentence. STORY-003's and STORY-010's Rule 5 rows both send it here ("sixth sentence: STORY-014"), and this story's Constraints say "held here (AC7, AC8)". Yet the AC7 test rejects only a reopen and row 10's words, and the AC8 test rejects only "other words for either guide". Neither rejects a missing "It is also closed by hand, so it stays closed after that read until your office reopens it." or "It is also closed by hand, so it stays closed after that read until you reopen it." (PRD-001 Rule 5, sixth sentence; D60). Add both lines to the AC7 and AC8 tests' Must reject, for the guide whose calendar holds the time and for the office.
- g · Constraints, Scope, Choose per departure for an outfitter, says "Home: STORY-009" for the whole cell. STORY-009 keeps only its third to fifth sentences and hands the first two to STORY-010, which keeps them. E9 uses both: the office's choice per departure (first sentence) and "keep open" (fourth sentence). Write "Home: STORY-010 for the first two sentences; STORY-009 for the third to fifth".
- g · Out of scope, "Guide's words" hands off "Rule 5, the guide's words" to STORY-003 and keeps "the guide's words". "Office's words" does the same with STORY-010. A line cannot hand off and keep the same part. What went is the test of those words (the First tests row says "tested in STORY-003 AC3's end-to-end test" and "STORY-010 AC6's"). Name that as the part handed off, or drop both lines, since the Rule 5 Constraints row already gives "Home: STORY-003".
- g · Constraints, Rule 3 row, keeps "second sentence (AC2, AC5)". AC7 and E12 also cite Rule 3, for a busy time on a company feed tied to a guide, which is its first sentence. A kept part lists every criterion and row that uses it. Add the first sentence with AC7 and E12, or point them to STORY-010 as the home.
- b · AC8 gives the feed's guide and the office "their Rule 5 words, its sixth sentence's line included" and cites DEC-020 calls 17 and 34 for it. Call 17's answer accepts "Rule 5's words with STORY-006's failed-read notice beside them, and no new words", and call 34 accepts handling it "like AC8, as you wrote it". Both were made on 2026-12-20, before D60. D60 and Rule 5's sixth sentence cover "a departure closed both by hand and by a busy time still in the feed", not a feed that cannot be read. Grill session 9's lens walk speaks only of the busy case. Label the sixth sentence's line in AC8 the story's own reading of D60, or carry it as a question for the owner.
- b · Two example rows fit their criterion's Given only by a condition they leave out. E3 says guide B is "not named on it", but AC3 needs a guide "neither leading nor named", and DEC-020 call 19 lets a lead guide close. If guide B leads it, E3's refusal is wrong. E2 says "no busy time over it", but AC2 also needs no failed read (Rule 6); if guide A's own feed cannot be read, AC8's words apply instead. Add "guide B does not lead it" to E3, and "guide A's feed reads", as E6 has it, to E2.
- c · AC5 restates Rule 11 in its own words: "only naming another guide in the leaver's place lifts it". Rule 11 is quoted whole in Constraints, with Home: STORY-013. Cite "Rule 11, second sentence" and STORY-013 AC5 by id, with no gloss.
- c · E11 and E13 reword AC8's Then and drop part of it. E11 gives guide A "Rule 5's words with the failed-read notice", and E13 gives the office "Rule 5's office words with the failed-read notice". AC8 adds "its sixth sentence's line included" for both. Point the rows to AC8's words ("AC8's words for each"), as E8 points to AC7's.
- c · Rule 2 has no home in this story. AC7 cites it ("it stays closed while Rule 5 holds it (Rule 5, first and second sentences; Rule 2)"), the Must hold line for AC7 cites it, and Links lists it. No Constraints row quotes it, and no Out of scope line names the story that holds it. Quote the sentence AC7 rests on ("A time marked busy or tentative closes a departure, all-day times included"), with its home story, or cite that story.
- d · The brief's Hands off lists five hand-offs. The Constraints name more homes: STORY-010 for Rule 3, row 3 and row 4's office parts, STORY-003 for row 4, and STORY-009 (and STORY-010) for the Scope cell. A builder reading the brief alone would not know those parts are built elsewhere. List every home the Constraints name.
Conflicts:
- none
Not read:
- RUN-2026-12-20-16, named in the call 34 Constraints row for the renumbering of AC8 to AC7. DEC-020 call 34 states the same renumbering, so nothing here depends on the run file.
- RUN-2026-12-22-22, named in the change log. No criterion or row depends on it.
Passes: a, e, f, h
```

### STORY-015

```
STORY-015 source check
Fails:
- b · AC3, "a checkout to pay for a held seat included", drops the condition its sources carry. Rule 4 refuses "paying for a seat held before the close", and D21's heading reads "A seat held before a close cannot be paid for once the departure closes". As written, AC3 refuses any held seat on a closed departure, which no source says. E5 keeps the condition, so AC3 and E5 now differ. Write "a checkout to pay for a seat held before the close included".
- e · AC2 cites "Scope, Travellers see seats, not sync" as a whole, and that line carries "(open: Q16)", but AC2 has no open: OQ1. AC2 rests only on the line's third sentence, "No traveller page says the calendar is synced, live or real time (DEC-002-C4)." Cite "Scope, Travellers see seats, not sync, third sentence", as AC3 cites its second, or carry open: OQ1.
- e · E1 has no open: OQ1, though its Then, "exactly as for a seat closed by hand", is the same claim as E2's, which carries the tag. Q16's Blocks cell names the risk for both rows: "a traveller could tell the two closes apart". Add open: OQ1 to E1, and to the Must hold line "AC1, E2, open: OQ1".
- a · Constraints, row 5, in the "Quoted whole" column, gives the label as "..." where the PRD reads "Busy (connected calendar)". The quote is cut. Quote the cell whole, with the label, or quote only the last sentence the story keeps, "Travellers see the seat as unavailable", and point to STORY-005 for the rest.
- f · E1, "09:00 start, closed by busy 10:00 to 11:00", gives no trip length, yet whether that busy time closes the departure depends on one. Rule 2: "A departure runs from its start time for the trip's length", and "a busy time that ends the minute a departure starts, or starts the minute it ends, does not overlap it". A trip of an hour or less is not closed. Add an illustrative length, marked as such, so the close follows from the row.
Conflicts:
- none new. The clash between AC1 ("its seat shows the same either way") and today's unknown behaviour for a held seat on a hand close is already carried as OQ1 (PRD-001 Q16), tagged on AC1, AC3, E2 and E5, but see the E1 fail above.
Not read:
- none. Opened: the PRD's Problem, Users, Scope, Non-scope, Rules, Who may change it, Open questions, D6, D21, D54 and D55; the grill record (G74 and session 9's summary); DEC-002 (C4), DEC-007, DEC-024 and DEC-053; MOD-001 (Hold row, INV-4 and the Holds and Travellers' pages rows); the glossary (Seat, Hold, Traveller, Calendar sync). Siblings opened only to confirm hand-offs and test homes: STORY-001 OQ1 holds PRD-001 Q2; STORY-013 OQ3 holds Q13, and its AC2 holds a leaving's close; STORY-004 AC1 and AC3 hold the solo clash, the telling clause and a checkout under way at a read; STORY-016 AC1 to AC3 hold the outfitter's part and hand the held-seat clauses to this story; STORY-005 holds row 5 but its last sentence, and names STORY-010 for the outfitter account's part; STORY-001, STORY-002, STORY-021, STORY-010 and STORY-009 hold the Rule 2 and Rule 3 parts named.
Passes: c, d, g, h
```

### STORY-016

```
STORY-016 source check
Fails:
- g · Constraints, Rule 4 row, says "Home: STORY-004 for the rest" and keeps "the outfitter part of its second and third sentences". The Out of scope rows say otherwise: Held seats and Reopen holds go to STORY-015, and Edit or switch checkouts goes to STORY-021 with "kept: none". STORY-015 holds the held-seat clauses (AC3, AC4) and STORY-021 holds the edit's and switch's close (AC6), not STORY-004. So the row overclaims the third sentence and names the wrong home for part of the rest. Write "the outfitter part of its second sentence, and of its third sentence for a read's close; Home: STORY-004 for the first sentence and the solo guide's part, STORY-015 for the held-seat clauses, STORY-021 for the edit's and the switch's close". Do the same for the Solo clash row's "kept" cell.
- g · Out of scope, Held seats row, keeps only "Waypoint does not tell the traveller the seat was held for" (AC1, E12). Rule 4's clause runs on: ": the guide does (PRD-001 D21)". STORY-015's Telling the traveller row hands this story the clause "from 'and Waypoint does not tell the traveller' to the end of that clause", and STORY-004 cuts it at the same place. So "the guide does" has no home in any story. On an outfitter clash it tells the office who tells the traveller. Quote the clause to its end in AC1 and E12, or name the story that holds it.
- b · AC1 shows the clash to the office "whatever its choice", E2 shows it on a departure kept open, and AC6 shows none with no booking or held seat. The cited lines (Rule 4, second sentence; Scope, Tell the guide of a clash) read "the departure closes to new bookings where rules 2 and 3 close it, and the clash is shown", which a reader can take as a clash only where the departure closes. The line that settles it is D28: "A clash is rule 4's meaning, a booking or a held seat on a departure a busy time overlaps", with the glossary's Clash row. Neither AC1, E2 nor AC6 cites it; AC6 cites D21 instead. Add "D28" to AC1, AC6 and E2's sources, as STORY-004 AC4 does.
- b · AC4 names "the guide whose feed it came from", then adds "from a company feed, they see the departure and its time". DEC-020 call 21 rules for "the guide a company feed is tied to", and by D2 a company feed is the office's own, not the guide's. Read as written, no guide's feed is ever a company feed, so the call 21 half never applies. AC3's "the guide whose busy time it is" has the same gap. Write "the guide whose own feed it came from, or the guide a company feed is tied to", in AC4 and AC3.
Conflicts:
- none
Not read:
- none. The grill record was searched for its lines on clashes, holds and keep open (G21, G25, G28, G60, G71, G73), not read whole. Sibling stories were opened only to confirm the homes this story names: STORY-004 OQ1 and AC2, STORY-015 AC3 and AC4, STORY-021 AC6, STORY-012 OQ1, STORY-010 Rule 3 and AC2, STORY-009 Rule 3 and Rule 10, STORY-005 row 5 and AC6, STORY-001 Rule 1, STORY-017 Rule 12. Each holds what is claimed.
Passes: a, c, d, e, f, h
```

### STORY-018

```
STORY-018 source check
Fails:
- c · Rule 11's third sentence has two homes in this story. The Constraints row, Rule 11, says "Home: STORY-013 for the first two sentences and the third's first clause and reminder; STORY-023 for the third from "orders its held seats" to "when it names a guide"". Out of scope, rows "What a leaving does" and "The office's list", and the brief's Hands off give STORY-013 only "the third sentence's reminder" and STORY-023 "third sentence, all but its reminder", so the first clause, "The office's list shows it as closed for that reason", moves to STORY-023. Opened, STORY-013's Constraints keep "the third's first clause (AC2, E2)", and STORY-023's Out of scope hands that clause to STORY-013, so the Constraints row is right. Make both Out of scope rows and both Hands off lines match it: STORY-013, "first two sentences and the third's first clause and reminder"; STORY-023, "third sentence, from "orders its held seats" to "when it names a guide"".
- g · Constraints, row 2, says "its exception's telling (AC2); Home: STORY-012" for the rest of the row. STORY-012 keeps all of row 2 but its exception: opened, its Out of scope hands "its exception, the removal" to STORY-013 and "the telling" to this story. This story's own Out of scope row "Removing the guide's feed" also hands the removal to STORY-013, and STORY-013's Constraints keep "its exception's removal (AC1)". Write "Home: STORY-012 for all but its exception; STORY-013 for its exception's removal".
- e · Q2 is tagged on AC2 and E2 only, and the held-in line glosses it as "PRD-001 Q2, which may change row 2". Q2's own words ask of "a guide's leaving itself (rules 11 and 17, D47)", and its Blocks cell names rule 11. "Which may change row 2" comes from the register row's Blocks cell in Risks ("the second row of who may change it"), which the story neither cites nor lists in Links, and the line does not say it is the story's own reading. AC1 and AC4, with E1 and E4, record that leaving under Rule 11's fourth and fifth sentences and carry no Q2 tag and no reason why not. Either tag AC1, AC4, E1 and E4 with Q2, or label the narrowing the story's own reading with its reason (Q2's leaving question bears on what a leaving does, STORY-013's), and cite the register row for row 2.
- c · OQ1 quotes "a message saying so and who recorded it" with no id. Those are Rule 11's fifth sentence and row 8's words, both already quoted whole in Constraints. Replace the quote with the ids: "No words are given (Rule 11, fifth sentence; row 8)".
- g · Out of scope, both Rule 11 rows, read "kept: its fourth and fifth sentences (AC1 to AC4)". AC3 cites only row 8, and AC3's Must hold line and first test name no part of Rule 11. Either AC3 cites Rule 11, fourth sentence, or the kept cell reads "(AC1, AC2, AC4)". A kept part lists exactly the criteria that use it (story-contract.md, Quoting the PRD).
Conflicts:
- none.
Not read:
- none. Every cited source was opened: PRD-001 Users, Rule 11, Who may change it rows 2 and 8, D13, D48, Q2, Q10 and the Risks register row; the grill record's G13, G49 and G70 lines and lens walks; DEC-015, D13's root decision; DEC-020 call 11; the glossary's Guide and Outfitter rows. Sibling stories were opened only for the hand-offs and held-in lines this story names: STORY-012 (row 2, OQ1 holding Q10), STORY-013 (Rule 11, row 2), STORY-023 (Rule 11) and STORY-001 (OQ1 holding Q2). Each named hand-off lands, or names a third story that holds it.
Passes: a, b, d, f, h
```

### STORY-019

```
STORY-019 source check
Fails:
- b · AC5 puts the deadline in its When: "the week-six read is done, by 30 June 2027 at the latest". Rule 14, fifth sentence, reads "they are deleted once the week-six read is done, by 30 June 2027 at the latest", so the deadline binds the deletion, not the read. As AC5 stands, a read that slips past 30 June, or never happens, triggers no deletion, and the counts and marks outlive the date Rule 14 sets. E7 and the integration test cover only a read before the deadline. Move "by 30 June 2027 at the latest" into the Then ("deleted once the read is done, and by 30 June 2027 at the latest"), and add a row with no read by 30 June.
- b · E11 says "E1's closure ends, held only by a tentative time (PRD-001 D30, D31)" and raises the second count. The time did not leave the feed and was not shown free; it moved off the departure. Rule 14, third sentence, which AC3 quotes, ends a closure only when the time is "gone from the feed or shown free", and D30 and D31 as cited say nothing of a time that moves off a departure. The line that does is DEC-031's Trade-off: "A time that moves off a departure and onto another that was open still counts in both". Cite DEC-031 for E11's second count, and say in AC3 or E11 that a time moved off the departure ends its closure as a time gone does, citing that line.
- b · AC2's Then, "the second count does not move", cites only Rule 14, second sentence, which says nothing of counts. What keeps the closure out of the second count later is the third sentence ("or one that firmed up, held that closure at any point") and D32 ("the firming up set the closure's mark"). Cite Rule 14, third sentence, and D32 in AC2, and say the firming up sets the closure's mark, so E10's result follows from AC2 and not from AC3 alone.
- e · E12 carries "open: STORY-022 OQ1" (PRD-001 Q11, which blocks row 9 and, through D36, any outfitter account in the pilot), but AC7 and E14, the same two-pilot-guide outfitter case, do not carry it, and Open questions has no "held in STORY-022 OQ1" line. The same reach covers E13 and AC1's switch clause, an outfitter departure in the pilot; STORY-021 AC5, which tests the switch, also carries open: Q10. Tag AC7, E14, E13 and AC1 with STORY-022 OQ1, add "held in STORY-022 OQ1" (and "held in STORY-012 OQ1" for Q10, if the owner agrees Q10 reaches them) to Open questions, and name Q10 and Q11 in Links.
- g · Constraints, Rule 3, fourth sentence row, says "Home: STORY-010", and Hands off lists "STORY-010: Rule 3, first, second and fourth sentences". STORY-010's own row holds the fourth sentence "all but its switch (STORY-021 AC5)", and STORY-021 AC5 tests "it closes at once, as an edit does". So the switch clause this story keeps (AC1, E13) has its home in STORY-021, not STORY-010. Write "Home: STORY-010; its switch clause: STORY-021 AC5" in Constraints, and the same split in Out of scope and Hands off.
- h · AC1 counts a closure when "the busy time [is] theirs", and AC7 counts it for "each guide whose time closed it". Whether a busy time on a company feed the office tied to a pilot guide is that guide's time, and so joins that guide's count, is set by Rule 3, first sentence ("a busy time on a guide's own feed, or on a company feed tied to that guide, applies to every departure that guide leads or is named on", D4). The story hands that sentence to STORY-010 and keeps nothing of it, and no criterion or row says which feed E13's or E12's times come from. Keep that clause in the Out of scope line's kept part and cite it in AC1 and AC7, or carry it as an open question if the owner has not said a company feed's time counts as the tied guide's.
Conflicts:
- none
Not read:
- none
Passes: a, c, d, f
```

### STORY-020

```
STORY-020 source check
Fails:
- h · AC3 lets an edit move the departure clear of the tentative time and onto another held busy time, and its Then still ends the closure "at that read as an edit's lift, uncounted, and its mark goes". Rule 2, third sentence, lifts only "the close of a busy time it no longer overlaps", and the grill record, session 8, settled from it in the lens walk: "a departure moved clear of one held busy time but onto another stays closed by that one (rule 2 lifts only the close of a time it no longer overlaps), so no read opens it and the closure goes on, to end as rule 14 reads". Rule 14's tester clause held here carries the same condition: "both counts unchanged when that read opens it". AC3's Given ("closed only by a tentative time") speaks of the departure before the edit, so the case is open. Give AC3's When the tester clause's words "when that read opens it", or add to its Given that no other held busy time overlaps the departure's new time.
- g · Out of scope, the Rule 14 row, says "kept: by id (AC4, E7)" for everything handed to STORY-019. AC3's second sentence ("the closure ends as a read's end when the time goes, counted if it was never marked") and E8 ("Second count up by one at that read ... never marked") rest on Rule 14's third sentence, which goes to STORY-019, so that sentence is kept by them too. Write "kept: by id (AC3, AC4, E7, E8)".
- d · Rule 14's fourth sentence and AC3 name three states the first read that works can find: "still in the feed and clear of the departure, or gone from the feed or shown free". The Edges line names two ("the time still there E5 or gone E6", and gone again in E8), and no row has a time shown free, with no reason given. Add a row with the time marked free before the read, or say on the Edges line why gone stands for shown free (Rule 14, third sentence: "gone from the feed or shown free, whichever comes first").
Conflicts:
- none. The case in the first fail is not a clash: the grill record, session 8, settles it from Rule 2.
Not read:
- none. Every cited source was opened: PRD-001's Goals and success metrics, Scope, Rules 2, 6, 7, 11, 12 and 14, Open questions, and D8, D20, D31, D33, D50 and D57; the grill record, sessions 3, 5, 7 and 8; DEC-009, DEC-023, DEC-032, DEC-048 and DEC-055. The hand-offs and held questions were confirmed in STORY-019 (Rule 14), STORY-021 and STORY-002 (Rule 2), STORY-006 (Rule 6, and OQ1 holding Q3), STORY-007 (Rule 7), STORY-013 (Rule 11), STORY-017 (Rule 12), STORY-001 (OQ1 holding Q2) and STORY-012 (OQ1 holding Q10).
Passes: a, b, c, e, f
```

### STORY-021

```
STORY-021 source check
Fails:
- b · AC4, "marked keep open and open when edited, it stays open", has no source for one case. Rule 3, fourth sentence, which AC4 itself quotes, keeps the choice off "those that held the departure closed when it was set", "whether a read brings it or an edit moves the departure over it". So E14's departure, open and kept open, moved back to 09:00 over 10:00 to 11:00, closes at once; MOD-001 INV-3, walk row 19, reads Rule 3 the same way. As written, AC4 opens a seat on a time Rule 3 keeps closed. Write "it stays open over every busy time but those that held it closed when keep open was set", and add a row: E14's departure moved back to 09:00, so to 13:00, over 10:00 to 11:00: closed at once.
- b · AC6 cites D34 and D54 whole but uses only their first clause. Each ends "joins D28's count and Q12", and each Status reads "held, open: Q12". The count (Dependencies, the booking records line; D28) is neither kept nor handed off, so a reader cannot tell if this story builds it. Add an Out of scope line handing D28's count, for an edit's and a switch's close, to its home, or write `kept: none` with that home.
- c · AC4, "that busy time keeps it closed while the feed reads busy", is a second copy of Rule 3's D25 clause in the story's own words. It drops "a feed that cannot be read included", and under AC4's When ("such an edit is made") it gives a result E14 denies: E14's edit moves the departure clear of 10:00 to 11:00 while the feed still reads it busy, and the departure opens. Replace it with a pointer: a busy time that held it when keep open was set holds it as Rule 3, fourth sentence, says, until an edit moves it clear, as AC2 and AC3.
- c · Story line, so-that clause, "nor keeps shut a day I am free", contradicts AC3. Under Rule 2's third sentence (D50), an edit that moves a departure clear of a busy time from a feed that cannot be read leaves it shut until a read works, whether or not the guide is free. Cut the clause to what holds, for example "so that an edit is judged against the busy times already held, not at the next read".
- e · AC3 and AC6 carry open: Q10, though each also covers a solo guide (E4 and E11 carry no tag), and no line they rest on (Rule 2, third sentence; Rule 6, first sentence; Rule 4, last sentence) is marked open: Q10. That Q10 touches every outfitter criterion is the story's own reading, and nothing says so. Tag AC3 and AC6 through their outfitter rows only (E9, E12), or write "on an outfitter departure" beside the tag, and say once, as the story's own reading, why Q10 touches outfitter departures.
- g · Out of scope, Rule 2 row, keeps "the second to fourth sentences". AC1's When names a meeting point edit, which moves no clock time; it closes or lifts only by moving the departure's local time, under Rule 2's fifth and sixth sentences (D11, D17). Those go to STORY-002 with nothing kept. Keep the fifth and sixth sentences (AC1, AC2), or add an example row for a meeting point edit.
- g · Out of scope, Rule 3 third sentence row, ends "other parts: AC5". That is not one of the three kept forms, and AC5 does not use the third sentence: its departure is marked keep open, so the office has chosen for it. Drop "other parts: AC5".
- g · Kept cells do not list every criterion and row that uses them. Rule 2 kept names E1 to E10, but E11, E13 and E14 rest on Rule 2 too. Rule 3 first sentence kept names E5, E7 and E8, but E6, E9, E10, E13 and E14 also apply guide A's busy times to an outfitter departure. Rule 4 kept names AC6 only (add E11, E12); Rule 6 kept names AC3 only (add E4, E9).
- g · First tests, AC3 row, leaves open "how often a feed is read (STORY-006 OQ1)". STORY-006 OQ1 holds PRD-001 Q3, which also asks what "judging overlap again when a departure is edited (PRD-001 D20)" costs. This story leans on that question, but its Open questions do not list it. Add "held in STORY-006 OQ1 | none | PRD-001 Q3".
- h · Rule 5 is cited nowhere. AC4 and E13 rest on its hold: Rule 3 ends "so only those hold it under rule 5". Rule 5's second sentence decides how long a tentative time that held the departure keeps holding it: "A time marked tentative counts as busy for this rule until it leaves the feed or a read shows it free." Hand Rule 5 off in Out of scope to the story that holds it, kept: by id (AC4; E13), or quote it with its Home.
Conflicts:
- none
Not read:
- none
Passes: a, d, f
```

### STORY-022

```
STORY-022 source check
Fails:
- b · AC7's Given, "a guide whose qualification covers the trip's activity past the departure's end", drops the condition Rule 15 puts on expiry: "if the sign-up records hold when each award expires, so is a guide whose award expires before the departure ends". AC4 keeps it ("if the sign-up records hold no expiry, this criterion drops"); AC7 does not, so with no expiry on record AC7's Given cannot be met and its pass path asks for data Rule 15 does not require. Give AC7 AC4's condition, or write the Given as covering the trip's activity and point to AC4 for expiry.
- b · Links cites "Grill record: `prds/PRD-001-grill.md`, sessions 3 and 4". Session 3 holds nothing on Rule 15 or row 9. D15 comes from session 1 (G15) and D18 from session 2 (G18); D39 to D41 are session 4. Cite sessions 1, 2 and 4.
- c · AC7 quotes row 9's "Can view, not change" cell again, "the guides named on the departure", though the Constraints row for row 9 already quotes it whole. Cite it as row 9 with no words of its own.
- c · The story line says Waypoint will "hold a trip's activity still while a guide is named on it". That drops Rule 15's condition, "while any of its departures that has not ended names a guide", and AC6 saves an edit the line forbids. Write "while a departure that has not ended names a guide", or cite Rule 15.
- e · AC5, AC6, E7 and E8 rest on Rule 15's second sentence and carry no `open: OQ1`. Q11's Blocks cell, which OQ1 quotes, starts "Rule 15 and row 9 of who may change it" and says "if the records do not hold the activities, the check cannot run and D18 comes back to Sam Rivera". D41 exists only to guard that check: "An activity edit after naming would let a guide lead an activity rule 15 never checked." The story itself tags E3 with Q10 by this route ("through Rule 11: Q10's Blocks cell"). Tag AC5, AC6, E7 and E8 `open: OQ1`, or say in the DEC-017 row's way why Q11 does not touch them.
- g · Out of scope row 3 has two targets, "Dependencies, Waypoint's sign-up records; D36", where the contract allows one a line, and neither is in Links. Cite D36 alone (the Dependencies line restates it), or give each its own line, and add D36 to Links.
- h · AC4, AC6 and AC7, and E1, E5, E6 and E8, turn on when a departure ends. Rule 2's second sentence sets it: "A departure runs from its start time for the trip's length, and a multi-day departure runs to the end of its last date (PRD-001 D1)." The story cites neither Rule 2 nor D1, and E1's "calculated: 09:00 + 4 hours = 13:00" rests on it. Quote that sentence once in Constraints and cite it in E1's Source. No source says at what moment on its date an award expires, so an award expiring on 20 March itself is undecided, and E5 and E6 step round that date with no reason on the Edges line. Carry it under OQ1 or as an owner question, tagged on AC4, AC7, E5 and E6.
Conflicts:
- D40 refuses an award that "expires before the departure ends", judged when the office names the guide. D20 lets "a departure's date, start time, length or meeting point" be edited afterwards, and D41 refuses only an activity edit. So an edit after naming can carry a departure past the named guide's expiry, the very case D40's Why names: "one that expires before a departure ends can pass when the guide is named months ahead". No source says whether rule 15 is judged again on such an edit; D41's turned-down option judged it again only for an activity edit. Carry it as an open question for Sam Rivera, citing D40, D20 and D41, tagged on AC4 and AC7.
Not read:
- none
Passes: a, d, f
```

### STORY-023

```
```
STORY-023 source check
Fails:
- e · AC4 rests on D35: its Then names those "whose bookings were made after the close", and its source cites D35. PRD-001 D35 and DEC-035 both read "held, open: Q12", and OQ1 quotes Q12. AC4 carries only "open: STORY-013 OQ3". E4 includes T3, E2's late booking, and its Source cites D35, but it has no OQ1 tag either. So does the brief's Must hold line for AC4. Add "open: OQ1" to AC4, E4 and that Must hold line.
- b · AC4 quotes Rule 17 as "tells each traveller whose seat was held before the close and whose hold still runs, and marks the held seat as told" and stops there. Rule 17, first sentence, goes on: ", with the date and time, a mark the booking keeps if that traveller pays for the seat". AC3's date and time apply to "the booking" only. So no criterion makes a held seat's mark carry a time, yet D61 says "Each told mark on the office's list holds the date and time of the telling", and E4 and E5 rely on "09:20". Quote AC4 through "with the date and time".
- b · AC5, "Given a held seat marked as told, When that traveller pays for it", drops the condition that lets the seat be paid for. Rule 11, second sentence, reads "a seat held before it closes whose 48 hours have not run out when the departure opens again, after another guide is named, can be paid for" (D55). A hold marked at the naming can still run out before the traveller pays. Add "whose hold still runs" to AC5's Given and cite Rule 11, second sentence, beside D55.
- b · E4's Then has the list ask the office to tell "T1 and T3 again, and T2", and the first test must reject "T2 missing from E4's ask". In Rule 17, the list asks about "each booked traveller". For held seats it says only "it also tells each traveller whose seat was held before the close". D56 and DEC-054 say the same. AC4 does not have the list ask about T2 either. A list that asks about held seats is the story's own reading. Label it the story's own in AC4, or cut "and T2" from E4's ask and the test. E4's When also adds "tells T2 at 09:20", which is a step of AC4's Then, not its When. Move it into the Then.
- c, h · E4's Then ends "T1's 08:15 mark reads as before the naming". That is support's reading under Rule 17, fourth sentence: "support reads a booking whose mark, by its time, is older than the naming as not told of the new guide". This story hands that sentence to STORY-024. The row also rests on the second half of D61, "the naming of a guide keeps its time". No criterion here says so, although AC3 and AC4 cite D61. Either add to AC4's Then that the naming keeps its time (D61) and reword E4's clause to show that, or drop the clause and add an Out of scope line that hands D61's naming time to the story that holds Rule 17, fourth sentence.
- g · Out of scope, "What closes and lifts", hands STORY-013 the whole of Rule 11's second sentence except its mark after the close and its "the office does", with "kept: none". Yet AC4's When cites "Rule 11, second sentence; D41; D52" for the naming that lifts the close, and AC5 rests on the same sentence's D55 clause. The Rule 11 Constraints cell gives a second list of kept parts, "mark after the close (AC2); third sentence but its reason and reminder (AC1, AC4)". That list leaves out AC4's and AC5's use of the second sentence, and AC6's reminder, which Out of scope keeps "by id (AC6)". So the story writes down twice what it keeps from Rule 11, and the two lists disagree. Make it "kept: by id (AC4, AC5)" in that row, and give the Constraints cell the same parts, or point it to Out of scope.
- g · Two kept cells add "other parts", which is not one of the contract's three forms. In "The list's reason and reminder", "other parts: AC1, AC2, AC4" names AC2, which uses the second sentence's mark, not the third sentence. In "Telling the travellers", "kept: by id (AC1)" is wrong because AC1 cites Rule 11's third sentence, not its second. "other parts: AC2, AC4, AC6" names AC6, which uses no part of the second sentence. Drop both "other parts" lists. In "Telling the travellers", write "kept: none", or cite Rule 11, second sentence, in AC1 if AC1 is meant to keep it.
- g · "Cancel refunds" hands off Rule 17, third sentence, as "not planned (STORY-024: Out of scope)". STORY-024 does list it, but as "not planned: during the pilot, support's guidance ...; after it, the refund logic (the story's own: no PRD-001 story builds it)". Rule 17 puts the refund in "a rule in the refund logic" after the pilot. So "not planned" is a reading, not the PRD's word, and this line gives no reason. Give STORY-024's reason here, labelled the story's own as it is there.
Conflicts:
- Held seats on a departure with no bookings. Rule 17, first sentence, begins "When rule 11 closes a departure that has bookings", and the telling and marking of held seats at a naming sit inside that sentence. PRD-001 D56 and DEC-054 read "When the office names a guide on a departure closed under rule 11, it also tells each traveller whose seat was held before the close and whose hold still runs, and marks the held seat as told", with no bookings condition. Rule 11, third sentence, which this story keeps, orders "its held seats and bookings" with or without bookings. AC1's Given, "with bookings and held seats", and AC4 and AC5, through "such a departure", follow Rule 17 without saying so. So a departure with held seats only has no criterion for its ordering, its telling or its mark. Carry it as an open question for the owner, citing Rule 17, first sentence, and D56, and tag AC1, AC4, AC5, E1, E4 and E5.
Not read:
- none. Every cited PRD section, decision and grill session was opened, with the glossary and root decisions DEC-014, DEC-025, DEC-035, DEC-038, DEC-041, DEC-043, DEC-044, DEC-050, DEC-053 and DEC-054. Sibling stories were opened only to confirm the hand-offs and held-in lines this story names: STORY-009 OQ1 and Rule 10, STORY-012 OQ1, STORY-013 OQ1, OQ3 and Rule 11, STORY-018 Rule 11, and STORY-024 OQ2, OQ3, Rule 17 and Out of scope. Each holds what is claimed. Dates and sums in E1 to E6 were recomputed and hold.
Passes: a, d, f
```
```

### STORY-024

```
STORY-024 source check

Fails:
- b · AC2's "each booking and held seat" and E2's T5 row show a held seat marked told at the balance alert. Rule 17, first sentence, and D56 mark a held seat as told only "when it names a guide". AC1's alert goes only while no guide is named (AC5), so no held seat can carry a mark when it goes. E2 also keeps T5's seat held on 30 April 2027 on a departure closed on 19 April. A hold "Ends after 48 hours with no reminder to anyone." (glossary, Hold), so a seat held before the close has ended by then. The integration test rejects a build that leaves out "T5's held seat", so it asks for a mark no PRD line makes. Drop held seats and D56 from AC2 and E2, or show a held seat with no mark. A held seat's mark belongs after a naming, with AC3.
- b · AC1, AC4 and AC5 swap rule 17's trigger, "If no guide is named" (second sentence) and "if no guide is named" (fifth sentence), for "no other guide named in the leaver's place (Rule 11, second sentence; D52)". D52 says naming a guide already on the departure "does not lift rule 11's close". It says nothing of the alerts. E6 then has the office name guide C in guide A's place and still alerts support: in the rule's own words, a guide is named. The fifth sentence's "still closed under rule 11" could carry E6 for the start alert, but E6 is tagged to AC1, the balance alert, whose sentence has no such words. Label the Given in AC1, AC4 and AC5, and E6's result, the story's own reading, or carry it to the owner as an open question citing rule 17 and D52.
- c · Rule 11 is cited by id in AC1, AC4, AC5, E6 and the Must hold lines for AC1, AC4 and AC5 ("Rule 11, second sentence"), but it has no home here. No Constraints row quotes it, and no Out of scope row hands it off. Quote its second sentence in Constraints with its home story, or hand it off by id with the part kept (AC1, AC4, AC5).
- e · AC2 and E2 cite D56, whose status in PRD-001 reads "held, open: Q13, through D55". Neither carries a tag, and the open questions do not list Q13 as held in another story. If held seats stay in AC2 after the first fail is fixed, tag AC2 and E2 with Q13 and list where it is held.
- g · Every Out of scope row that hands off part of a rule says "kept: none", though the story keeps the rest. "The list and its marks" hands Rule 17's first sentence to STORY-023, but AC2 shows its told marks and AC3 reads its list and adds the naming beside its marks. "Telling the travellers" hands the second sentence's telling, but AC1 and AC2 keep its alert and support's reading. "Balance holds and refunds" hands parts of the second and fourth sentences, but AC1, AC2 and AC3 keep their other parts. The payout row hands the fifth sentence's last clause, but AC4 keeps the rest. Name the part kept with its criteria in each, as "kept: the alert and support's reading (AC1, AC2)". STORY-023 does hold the first sentence, so only the kept cell is wrong there.
- g · Out of scope, "Balance holds and refunds", hands three targets in one row with two destinations, and sends one of them to a place no PRD line names. It cites "(Rule 17, third and fourth sentences)" as the pilot route for balance holds, but those sentences give support's guidance for refunds only. The second sentence's balance hold runs through the Dependencies line (D59) and D43, whose hold in the payment flow waits on Q15 (OQ3). "After it, the refund logic" fits the refunds (D45, D49), not holding a balance. And the refund-logic rule after the pilot is PRD-001's own decision (D45, D49), so "not planned" leaves it with no home: that is a gap for the plan, not a settled exclusion. Split the row: one line for the balance hold, one for each refund sentence, each with its own destination.
- g · Out of scope, the payout row, reads "not planned: waits on Q14 (OQ2)". That is a question, not a place. Name where the clause goes (PRD-001 D46 decides it with Q14, Sam Rivera with the engineering lead), and keep the question in OQ2 alone.
- g · Rule 17, fourth sentence: "support reads a booking whose mark, by its time, is older than the naming as not told of the new guide, tells that traveller and marks it". The story keeps the fourth sentence ("here the second, fourth, fifth and sixth"), but this clause sits only in AC3's so-that. No Then tests support's reading or support's mark, and no Out of scope row hands the telling and marking off: "Telling the travellers" covers the second sentence only. Give AC3 a Then for it, or add a row that hands off "Rule 17, fourth sentence, support's telling and marking" and names where support's mark is set.
- f · E6's Source says "copied: E1's departure and dates", but its naming date, 28 April 2027, is not in E1. It is E5's, illustrative there. Write "copied: 28 April 2027, from E5, illustrative there".

Conflicts:
- none

Not read:
- none. The run file that DEC-057 and PRD-001 D59 cite for Sam Rivera's words was not opened, by the limits of this check. The story quotes those words from DEC-057, which holds them word for word.

Passes: a, d, h

Checked and found sound: the Rule 17 row matches PRD-001 word for word; the Users and Dependencies rows and the DEC-057 quotes match their sources; Q14 and Q15 are quoted whole in OQ2 and OQ3; STORY-001 OQ1 holds PRD-001 Q2; STORY-023 hands "Rule 17, second, fourth, fifth and sixth sentences" to this story and quotes the first sentence as its own home; E1, E4 and OQ5's dates fall on the weekdays given (19 May 2027 and 5 May 2027 are Wednesdays, 30 April 2027 a Friday, 3 May 2027 a Monday, 29 April 2027 a Thursday); no source defines how working days are counted, so OQ5 is a real question.
```

## Round 4 fixes

The doer fixed the second fresh check's lists on 2026-12-22, as round 4 of this run, by the round 3 method: each fail read against its cited source, fixed in a working copy, checked, then copied into `stories/`. No PRD, decision, model or risk file was changed, and STORY-008 was not touched.

- **Fails:** 132 in the lists. 131 are fixed. 1 is judged wrong, with its reason (STORY-009, fail 12).
- **Stories changed:** 20. They are the 19 checked, plus STORY-017 for check 14 only.
- **Criteria changed:** 53, counting STORY-022's new AC8.
- **Check 14:** all 13 rows in 9 stories are cleared. Each Constraints Home now names the story its Out of scope line hands the part to. Each receiving story was opened to confirm it holds that part: STORY-007 (Rule 6, second sentence), STORY-015 (Rule 4's held-seat clauses), STORY-017 (Rule 6, third and fourth sentences), STORY-018 (Rule 11, fourth and fifth sentences), STORY-021 (Rule 2's edit and Rule 4's last sentence) and STORY-024 (Rule 17, second, fourth, fifth and sixth sentences).
- **Dropped conditions:** every criterion changed this round was reread against its source sentence. The seven named in the brief now carry their conditions: STORY-001 AC8, 006 AC5, 009 AC7, 010 AC3, 015 AC3, 021 AC4 and 024 AC2.
- **The two conflicts:** the doer first carried each as an open question in its story, for the grill (STORY-022 OQ3; STORY-023 OQ2). Grill session 10 (G76, G77) then answered both, and amended Rule 15, D40, Rule 17 and D56 while this round ran. So both questions are dropped. The changed lines are re-quoted in STORY-022, 023 and 024, and the answers are carried into criteria:
  - STORY-022 gets new AC8 and E9 and E10;
  - STORY-023's AC1 and AC4 Givens change, and it gets new E7.
  Session 10's confirmation is not yet given. If Sam Rivera changes either answer, these lines change with it.
- **Checks after the copy:**
  - check-set: clean.
  - count-words: all within 150 to 400 but STORY-005 (408) and STORY-011 (456), as allowed since round 1.
  - Quote check: every Constraints quote matches PRD-001 as it now reads, but STORY-011's D4 row (a known false positive).
  - Workspace check: 14 fails, none in a story. They are 10 grade gates (PRD-001 cites DEC-006, 028, 040, 055 and 057, none graded pass, and each decision's own gate) and 4 decision pointers (below).
  - Hedges, movers, stale and unlabelled listings: nothing beyond those 14 in the changed stories.

### Passed on: needs a PRD, decision or plan change

- DEC-051 names STORY-010 E23. DEC-055 names STORY-019 E19 and E20. DEC-056 names STORY-019 E18. None of those rows exists. The decision files are not the doer's to edit (DEC-051 and DEC-056 are off limits), and grill session 10 lists these pointers as waiting.
- DEC-006, 028, 040, 055 and 057 need grading before PRD-001's gate clears.
- STORY-024: the refund logic after the pilot (Rule 17, third and fourth sentences; D45, D49) has no story. The Refund logic line now says so as a gap for the plan, not as "not planned".
- STORY-021: D28's count of checkouts completed after an edit's or a switch's close sits with Waypoint's own booking records (Dependencies), with no story, and waits on Q12 (held in STORY-023 OQ1).
- MOD-001's walk of Rules 15 and 17 as session 10 leaves them is the model station's.

### Judged wrong

- STORY-009, fail 12 (OQ1's counting asked in two stories). The counting is one question. STORY-013 holds it ("held in STORY-009 OQ1 | none | How two working days are counted"), and STORY-013 OQ1 asks only when a leaving's two working days start.

### Per story

### STORY-001
1. b (AC8 drops encryption, the error record and the change by connecting again): fixed. AC8 quotes "keeps each feed's link encrypted", "never writes it to a log or an error record" and "only by removing the feed and connecting it again". E11 adds the encrypted store and the error record, and the AC8 test rejects a link stored unencrypted.
2. b (E5's "nothing else"): fixed. E5 reads "10:00 and 11:00 are stored, marked not tentative, and nothing else".
3. e (Q2 and Q3 on AC8): fixed. AC8, E11 and their Must hold line carry open: OQ1, STORY-006 OQ1.
4. d, g (the office and STORY-011): fixed. AC8 says a solo account has no office, labelled the story's own reading, and points a company feed to STORY-011 AC8. The Company feed line is split into one line a rule. A new line hands Rule 16's first sentence, for a company feed, to STORY-011, whose AC8 and Rule 16 row hold it. The Rule 16 row names STORY-011 as well as STORY-007.
5. g (Scope, Connect a feed, fifth sentence): fixed. AC3 keeps "fetches it once, keeps nothing from it and closes nothing", and its test rejects a second fetch or anything kept or closed. A new line hands the outfitter clause to STORY-009, which holds Rule 10.
6. g (Rule 1's opening clause): fixed. The Pilot counts line keeps the opening clause by id (AC4).
7. g (row 1): fixed. The kept cell names AC1 for the connect half. A new line hands row 1's remove half, Rule 7 and Scope, Remove a feed, to STORY-007, whose row 1 row keeps the first cell (AC1).
8. h (Scope, Phone bookings): fixed. A new line hands it to STORY-008, whose AC1 holds the ask. STORY-008 is not touched.
- Brief: Hands off and Links follow. Out of scope thing names are shortened to stay within 400 words.

### STORY-002
1. g (Rule 1 kept none): fixed. What the read stores keeps Rule 1's first and second sentences by id (AC3, AC5, E3 to E5, E8). AC3, AC5 and their Must hold lines cite D24; Links add D24.
2. g (three copies of Rule 2's second sentence): fixed. One reading in all three places: the second sentence is kept here, its first clause shared with STORY-001. Hands off gives STORY-001 "its first sentence and the first clause of its third". The Rule 2 row names STORY-001 for the shared parts, which also clears check 14.
3. g (kept cells): fixed. Plain overlap lists each sentence with its own users: the second (AC1 to AC6; E1 to E9), the fourth (AC1, AC2; E1 to E5, E7), the fifth (AC3, AC4; E4 to E7), the sixth (AC5; E8), the seventh (E1). The edit line points to it.
4. a (the closed date's words): fixed. The end-to-end row quotes "Busy (connected calendar)" with Scope, Show the read's state, third sentence, and names its test home, STORY-005 AC2. Links add the Scope line.

### STORY-003
1. g (Overlap edges keeps parts it hands off): fixed. The line hands off "the fourth sentence's all-day words and its fifth to seventh sentences" and keeps the fourth's tentative and minute clauses (AC7, E2).
2. g (Block row's "the first two"): fixed. It reads "Home: STORY-001 for the first sentence and the second's first clause; the second's multi-day and travel clauses: STORY-002; third sentence: STORY-004".
3. g (Rule 6 row): fixed. It names the first sentence's home, STORY-006, the second's, STORY-007, and the third and fourth's, STORY-017. Each was opened and keeps what is named.
4. g (Rule 3's switch clause): fixed. Outfitter departures keeps out the fourth sentence's switch clause, and a new line hands it to STORY-021.
5. g (Rule 5's sixth sentence): fixed. A new line hands it to STORY-014, which holds it.
6. c (Hands off drifted): fixed. Hands off now copies Out of scope line for line, with STORY-015's held-seat line and "fourth sentence's all-day words and its fifth to seventh". Links add Rule 4.
- Conflict note taken: AC3 cites D60 beside DEC-020 call 2, since D60 keeps a solo guide's words as call 2 set them. Links add D60.
- Check 14: the Rule 2 row names STORY-021 for the third sentence's edit.

### STORY-004
1. b (AC2's Given narrows Rule 4's first sentence): fixed. AC2 reads "with bookings, a solo guide's or an outfitter's, whether or not the read closes it". New E7 is an outfitter departure kept open, whose bookings stand; the AC2 test protects it.
2. c (the hand-offs to STORY-016): fixed. One Rule 4 line and one Scope line hand STORY-016 the office's and the outfitter guide's parts, kept: the solo guide's part. Both Constraints rows say "the solo guide's part". The separate named-guide line is gone.
3. g (Other closes kept none): fixed. It keeps the read's close (AC3, E3, E5).
4. g (Show the read's state, second sentence): fixed. Out of scope and Hands off say "third sentence".
5. b (Rule 4's clause cut before "the guide does"): fixed. AC1 and the held-seat kept cell quote through "the guide does". AC2 is dropped from that cell's other parts.
6. b (Terms, Clash): fixed. Terms say "here, the first case only", a checkout under way at a read's close included, and mark the cut of the row's last two sentences with its reason.
7. e (OQ1's "if"): fixed. OQ1 states the two readings, the departure's time or the busy time, and says row 5 does not settle it and call 21 covers only a tied guide. DEC-020 is added to sources and Links.
8. e (Q2 on AC1 and E6): fixed. AC1, E6 and their Must hold line carry open: STORY-001 OQ1, with a held-in line and Links.
9. f (E2 and E3 copied): fixed.
- Brief: Hands off adds STORY-021 for the edit and switch close and STORY-015's reopen clause.

### STORY-006
1. b (AC5 and a hand close): fixed. AC5 and E5 add "not closed by hand", and AC5 points the hand-closed case to STORY-014 AC8.
2. b (call 3's "once due" for the office): fixed. AC5 and E5 label "once due" the story's own reading of call 3, which times the guide's notice.
3. a (row 3's saved-choice words): fixed. AC5 quotes "Your choice is saved: from the next busy time on, this departure stays open." with row 3 as its source and STORY-010 AC6 as its test home.
4. c (row 3 has no Constraints row): fixed. A new row quotes row 3 whole, its words cut to "..." with "Words: AC5", keeps the failed-read clause (AC5, E5) and names Home: STORY-010. The pointer is out of AC5.
5. c (Rule 3 kept in three places): fixed. The Outfitter departures line and its Hands off entry are gone. The Rule 3 row alone lists what is kept, the first sentence and the fourth's broken-feed clause (AC5, E5), with Home: STORY-010, the third sentence at STORY-009 and the switch at STORY-021.
6. g (Block row's homes): fixed, as the checker wrote it.
7. g (Company feed notices): fixed. One line a rule, both to STORY-017; the Scope line keeps its first two sentences for AC1 to AC5 and E1 to E5.
- The Rule 5 row now quotes the first five sentences only and names STORY-014 for the sixth: the new row 3 row made `check-set.mjs` read the words between Rule 5's cut quotes as quoted twice.

### STORY-007
1. h (E7 opens a departure Rule 3 may keep closed): fixed by the checker's third way. E7's Then reads "its block lifts at the next refresh", and whether the departure opens points to Rule 3 and STORY-010.
2. g (an outfitter guide's own removal, tested nowhere): fixed here, as STORY-012 AC4 already points here. AC4 adds an outfitter departure also closed by hand (Rule 13), with new E12. AC5 adds an outfitter departure another busy time still closes as Rule 3 has it, D25 cited for a keep open, with new E13. The Rule 3 row keeps the first to fourth sentences for AC5 and E13 and drops the circular pointer. The criteria cite DEC-028's decision as D25, as the rest of the set does.
3. g (What a leaving does names two stories): fixed. One line to STORY-013 (the first two sentences, the third's first clause and its reminder), one to STORY-023 (the rest of the third); Hands off matches.
4. g (a recorded leaving): fixed by the checker's second way. AC8 reads "a guide's leaving removes", and E11's When reads "Guide A leaves the outfitter account", citing Rule 11's first sentence only.
5. e (Q10 on AC8 and E11): fixed. Both carry open: STORY-012 OQ1, with a held-in line; Links add Q10. AC4, AC5, E12 and E13 carry it for the outfitter case.
6. g (Rule 6's third and fourth sentences): fixed. The row names STORY-017 for them.
7. g (rows 1 and 6 by "first", "middle", "last"): fixed. Cells are named by column heading, and each row keeps its Setting or action and Can change it cells (AC1; AC7). Out of scope and Hands off follow.
8. b (AC7's timing for the office): fixed. AC7 labels "at the next refresh" for the office's removal the story's own reading of Scope, Remove a feed.
9. b (rows 1 and 6 cut with no reason): fixed. Each row says its Shown to anyone else words are cut because that cell is STORY-001's (its AC5) or STORY-011's (its AC4).
- The Problem now quotes the PRD's line, which frees words for the new parts.

### STORY-009
1. b (AC7 and a second busy time): fixed. AC7's Given adds "and no other busy time over it"; its Must hold line cites Rule 2 for it.
2. b (AC2's quote is the Scope line's): fixed. AC2 and its Must hold line cite Scope, Choose per departure for an outfitter, fifth sentence.
3. b (a pilot account): fixed. E1 names a pilot outfitter, so E5 follows.
4. a (the reminder's words): fixed. AC4 says what the reminder must get across, labelled the story's own reading, and new OQ3 asks the owner for the words, tagged on AC4 and its Must hold line.
5. c (Rule 5 has no home here): fixed. A new Constraints row quotes Rule 5, keeps its first two sentences (AC5, AC7) and names Home: STORY-003, with the sixth sentence at STORY-014. The Out of scope line for Rule 5 goes.
6. d (Links): fixed. Links add Rules 5 and 17, rows 4 and 10, and D36.
7. e (D36 and Q11): fixed. AC6, E5 and their Must hold line carry open: STORY-022 OQ1, with a held-in line and Links.
8. g (Scope, Connect a feed): fixed. A new row quotes it whole, keeps the fifth sentence's outfitter clause (AC2, E11) and names Home: STORY-001. Hands off adds STORY-001.
9. g (Block for a solo guide): fixed, as the checker wrote it, in the row and in Hands off.
10. g (Rule 11's homes): fixed. One line each: STORY-013 the first two sentences and the third's first clause and reminder, STORY-023 the rest of the third, STORY-018 the fourth and fifth.
11. g (one target a line): fixed. Refused reopens, Guide's clash, Office's clash and Leavers are split one rule and one story a line, as the brief has them. "Rule 3's rest" keeps by id (AC5); check 12 also needs its third sentence named, held here (AC5, AC7).
12. g (OQ1's counting in two stories): wrong. The counting is already one question: STORY-013's Open questions read "held in STORY-009 OQ1 | none | How two working days are counted", and STORY-013 OQ1 asks only when a leaving's two working days start.

### STORY-010
1. b (AC3 and a keep open set while closed): fixed. AC3's Given reads "marked "keep open" while no busy time held it closed", points the other case to AC6 and cites D25. E10's Given has the choice made before E1's busy time is read.
2. b (Rule 5's "last" sentence and a hand close): fixed. AC6 and its Must hold line cite the fifth sentence. AC6's Given adds "not closed by hand", pointing that case to STORY-014 AC7.
3. b (E15 and D53): fixed. E15's Given has no busy time over the departure, its Then drops the D53 clause, and AC8's pointer reads "a switch from keep open to close over a held busy time: D53, STORY-021 AC5".
4. c (three cells on Rule 3 and the Scope line): fixed. Undecided names the kept parts exactly, as the checker wrote them. The Scope row reads "third to fifth: STORY-009; sixth: not planned". The First list cell drops AC8.
5. g (Edits, Clashes in general, Links): fixed. Rule 2's third sentence and Rule 3's switch have a line each, the switch kept by id (AC8). Clashes in general is split into STORY-004, STORY-015 (held-seat clauses) and STORY-021 (edit and switch). Links add D53. The Rule 2 row names STORY-021 after its Home, for check 14.
6. f (the worked example): fixed, as the checker wrote it.

### STORY-013
1. e (OQ4 is answered by a source): fixed. AC5 quotes the grill record, session 9, Decisions reached: "a named guide's own busy time keeps a leaver's departure closed", and E6 cites it in place of the story's own reading. OQ4 and its tags are dropped, and the round 2 change log line no longer names it.
2. c (E10 drops the clash on the list): fixed. E10's Then adds that the booking shows on the office's list as a clash, its mark at STORY-023, and the AC2 test rejects it missing.
3. e (STORY-022 OQ1 on AC5): fixed. AC5 carries it, and E8 and E12 move to the AC5 Must hold line.
4. g (Rule 3's third sentence): fixed. The Rule 3 row keeps the first to third sentences (AC5, E5, E6), Home: STORY-010, the third at STORY-009, and AC5 cites the first to third sentences.

### STORY-014
1. g (no test of Rule 5's sixth sentence): fixed. The AC7 test rejects either line missing, for guide A and for the office, and the AC8 test rejects the sixth-sentence line missing for the feed's guide or the office, now protecting E13 too.
2. g (Scope row's home): fixed. "Home: STORY-010 for the first two sentences; STORY-009 for the third to fifth".
3. g (Guide's words and Office's words lines): fixed by dropping both, since the Rule 5 row gives Home: STORY-003. That row now names STORY-010 AC6 as the office words' test home, and Hands off says it is the words' test that goes.
4. g (Rule 3's first sentence): fixed. The row keeps the first sentence (AC7, E12) and the second (AC2, AC5).
5. b (the sixth sentence on a failed read): fixed. AC8 and its Must hold line label the line, for a feed that cannot be read, the story's own reading of D60.
6. b (E2 and E3): fixed. E2 adds "guide A's feed reads"; E3 reads "guide B neither named on it nor leading it".
7. c (AC5's gloss of Rule 11): fixed. AC5 cites "Rule 11, second sentence; STORY-013 AC5" with no gloss.
8. c (E11 and E13 reword AC8): fixed. Both point to "AC8's words".
9. c (Rule 2 has no home here): fixed. A new row quotes Rule 2's fourth sentence, keeps the tentative case (AC7) and names Home: STORY-002. The AC7 Must hold line cites it.
10. d (Hands off): fixed. It lists every home the Constraints name: STORY-010, STORY-009, STORY-003, STORY-002 and STORY-022.

### STORY-015
1. b (AC3's held seat): fixed. AC3 reads "a checkout to pay for a seat held before the close included", as E5 has it.
2. e (AC2 and Q16): fixed. AC2 and its Must hold line cite the Scope line's third sentence, which carries no open tag.
3. e (E1 and Q16): fixed. E1 carries open: OQ1, and the Must hold line tags AC1, E1 and E2.
4. a (row 5 cut): fixed. Row 5 is quoted whole, with "Busy (connected calendar)".
5. f (E1's length): fixed. E1 gives a 4-hour trip, so to 13:00, marked illustrative, with the sum.

### STORY-016
1. g (Rule 4's homes; check 14 on three rows): fixed. The Rule 4 row keeps the outfitter part of the second sentence and of the third for a read's close (AC1 to AC6), and its Home names STORY-004 for the first sentence and the solo guide's part, STORY-015 for the held-seat clauses and STORY-021 for the edit's and switch's close. The Solo clash kept cell says the same.
2. a (held seats cut short): fixed. AC1 quotes through "the guide does", E12 adds that the guide tells the traveller, and the Held seats kept cell quotes the same.
3. e (D28): fixed. AC1, AC6, E2 and their Must hold lines cite D28, and Links add it.
4. b (which guide sees the clash): fixed. AC3 and AC4 read "the guide whose own feed it came from, or the guide a company feed is tied to".

### STORY-017 (check 14 only)
1. Check 14 (Removing a feed to STORY-007): fixed. The Rule 6 row's Home names STORY-006 for the first sentence and STORY-007 for the second. Thing names are shortened to stay within 400 words.

### STORY-018
1. c (Rule 11's third sentence has two homes): fixed. Both Out of scope lines and Hands off now match the Constraints row: STORY-013 the first two sentences and the third's first clause and reminder; STORY-023 the rest of the third.
2. g (row 2's Home): fixed, as the checker wrote it.
3. e (Q2 tagged on AC2 only): fixed. AC1, AC4, E1, E4, their Must hold lines and tests carry Q2, and the held-in line drops the "which may change row 2" gloss.
4. c (OQ1's bare quote): fixed. OQ1 reads "No words are given (Rule 11, fifth sentence; row 8)".
5. g (kept lists): fixed. Both Rule 11 kept cells read AC1, AC2, AC4.

### STORY-019
1. b (AC5's deadline binds the read): fixed. AC5 reads "Then they and the export are deleted, and "by 30 June 2027 at the latest", read or not". New E15 has no read by 30 June, and the integration test rejects anything kept past that date.
2. b (E11's second count): fixed. AC3 and E11 say a time moved off the departure ends its closure as a time gone does, citing DEC-031's Trade-off line. Sources and Links add DEC-031.
3. b (AC2's citation): fixed. AC2 says the firming up sets the closure's mark (D32), so the second count does not move when the closure ends, and cites Rule 14's second and third sentences and D32.
4. e (STORY-022 OQ1 and Q10): fixed. AC1 (for outfitter departures), AC7, E12, E13 and E14 carry STORY-022 OQ1 and Q10, with held-in lines for both and Q10 and Q11 in Links.
5. g (the switch's home): fixed. The Rule 3, fourth sentence row reads "Home: STORY-010; its switch clause: STORY-021 AC5", and Out of scope and Hands off split the same way.
6. h (a company feed's time): fixed by keeping it. A new row quotes Rule 3's first sentence and keeps that a company feed's time is the tied guide's (AC1, AC7), citing D4. The Choice line keeps it by name.

### STORY-020
1. h (an edit onto another busy time): fixed. AC3's When reads "moves the departure clear of that time and onto no other busy time (one that holds it keeps it closed: PRD-001-grill, session 8)", and its Then "at the first read that works, which opens it", the tester clause's condition. The Must hold line cites the session 8 line.
2. g (Rule 14 kept list): fixed. "kept: by id (AC3, AC4, E7, E8)".
3. d (no shown-free row): fixed on the Edges line: gone stands for shown free, which Rule 14's third sentence treats the same ("gone from the feed or shown free, whichever comes first").
4. Check 14 (Rule 2 to STORY-021): fixed. The Rule 2 row names STORY-021 for its third sentence's edit after its Home.

### STORY-021
1. b (AC4 opens a seat Rule 3 keeps closed): fixed. AC4 reads "marked keep open, it stays open over every busy time but those that held it closed when keep open was set". New E15 moves E14's departure back to 09:00 over 10:00 to 11:00: closed at once.
2. b (D34 and D54's count): fixed. A new Out of scope line, Late checkouts, hands D28's count, for an edit's and a switch's close, to the PRD's Dependencies booking records line, open: Q12, kept: none, with a held-in line for STORY-023 OQ1.
3. c (AC4's own copy of the D25 clause): fixed. It is replaced by a pointer: those times hold it (Rule 3, fourth sentence; Rule 5) until an edit moves it clear, as AC2 and AC3.
4. c (the so-that clause): fixed. It now reads "so that an edit is judged against the busy times already held, not at the next read".
5. e (Q10 on AC3 and AC6): fixed. Both tag Q10 for outfitter departures only (E9, E12), and the build brief says once, as the story's own reading, why Q10 reaches outfitter rows: their busy times come from feeds Q10's Blocks cell holds back (D4).
6. g (a meeting point edit): fixed by keeping Rule 2's fifth and sixth sentences. AC1 says a meeting point edit moves the departure's real moments only through its time zone, citing D11 and D17.
7. g ("other parts: AC5"): fixed. Dropped; check 12 still needs AC5 named, so the line says "the fourth sentence's switch clause, held here: AC5".
8. g (kept lists): fixed. Rule 2 kept names E1 to E11 and E13 to E15; Rule 3's first sentence E5 to E10 and E12 to E15; Rule 4 adds E11 and E12; Rule 6 adds E4 and E9.
9. g (Q3): fixed. Open questions add "held in STORY-006 OQ1 | none | PRD-001 Q3".
10. h (Rule 5): fixed. A Tentative line hands Rule 5 to STORY-003, kept: by id (AC4, E13). AC4 cites Rule 5.

### STORY-022
1. b (AC7 drops AC4's expiry condition): fixed. AC7's Given reads "a guide whose qualification covers the trip's activity (its expiry: as AC4)", so with no expiry on record AC7 still runs.
2. b (grill sessions): fixed. Links cite sessions 1, 2 and 4.
3. c (row 9 quoted twice): fixed. AC7 cites row 9 with no words of its own.
4. c (the story line drops Rule 15's condition): fixed. It reads "while a departure that has not ended names a guide".
5. e (Q11 on AC5 and AC6): fixed. AC5, AC6, E7, E8, their Must hold lines and test carry open: OQ1.
6. g (two targets in one line): fixed. The line hands D36 alone, and Links add D36.
7. h (when a departure ends; the expiry moment): fixed. A new row quotes Rule 2's second sentence (Home: STORY-002), cited in AC4, AC7 and E1's Source with D1. New OQ2 asks at what moment on its date an award expires, tagged on AC4, AC7, E5 and E6, and the Edges line points to it.
Conflict (award expiry after an edit): first carried as OQ3, for the grill, citing D40, D20 and D41, tagged on AC4 and AC7. Grill session 10 then answered it (G76) and amended Rule 15 and D40 while this round ran, so OQ3 is dropped, Rule 15 is re-quoted, and new AC8 carries the edit refusal with its words, with E9 (an edit past the expiry, refused) and E10 (an edit within it, saved), a test, and session 10 in Links. No PRD text changed here.

### STORY-023
1. e (D35 and Q12 on AC4): fixed. AC4, E4 and the AC4 Must hold line carry open: OQ1.
2. b (the held seat's mark has no time): fixed. AC4 quotes Rule 17 through "with the date and time".
3. b (AC5's paid hold): fixed. AC5's Given adds "whose hold still runs" and cites Rule 11's second sentence beside D55; E5 cites it too.
4. b (the list asking about T2): fixed by cutting it. E4's ask names T1 and T3 only, the telling of T2 at 09:20 moves into the Then, and the test rejects T3 missing from the ask.
5. c, h (T1's 08:15 mark): fixed. AC4's Then adds "the naming keeps its time (D61)"; E4 reads "the naming keeps its time, 09:00, after T1's 08:15 mark", with no reading of support's, and the test rejects the naming's time not kept.
6. g (Rule 11's kept parts written twice): fixed. The two STORY-013 lines become one, Leaving's close, kept by id (the naming and paid-hold clauses, AC4, AC5; the reminder, AC6), with the parts held here named. The Constraints cell lists the same parts and points the rest to Out of scope.
7. g ("other parts" lists): fixed. Both are dropped; Telling now reads "kept: none".
8. g (Cancel refunds): fixed. The line gives STORY-024's reason, labelled the story's own: during the pilot, support's guidance; after it, the refund logic, which no PRD-001 story builds.
9. Check 14 (Rule 11 to STORY-018; Rule 17 to STORY-024): fixed. The Rule 11 row's Home names STORY-018 for the fourth and fifth sentences, and the Rule 17 row's Home names STORY-024 for the second, fourth, fifth and sixth.
Conflict (held seats on a departure with no bookings): first carried as OQ2, for the grill, citing Rule 17's first sentence, D56 and Rule 11's third sentence, tagged on AC1, AC4, AC5, E1, E4, E5. Grill session 10 then answered it (G77) and amended Rule 17 while this round ran, so OQ2 is dropped, Rule 17 is re-quoted, AC1's Given reads "with bookings, held seats or both" with the ask "where it has bookings", AC4's Given reads "with bookings or not", and new E7 shows a departure with held seats only, listed, told and marked. No PRD text changed here.

### STORY-024
1. b (held seats at the balance alert): fixed. AC2, E2, the Must hold line and the test drop held seats and D56: no held seat carries a mark before a naming.
2. b ("no other guide named in the leaver's place"): fixed. AC1, AC4, AC5 and E6 label it the story's own reading of "no guide is named" (Rule 11, second sentence; D52), and the Must hold lines say so.
3. c (Rule 11 has no home here): fixed. A Leaving's close line hands Rule 11's second sentence to STORY-013, kept: by id (AC1, AC4, AC5).
4. e (Q13 through D56): fixed by the first fix: D56 is no longer cited in AC2 or E2.
5. g (kept: none on every rule line): fixed. Each line names the part it keeps with its criteria.
6. g (Balance holds and refunds): fixed. Split into Balance hold (Dependencies, D43, D59, open: Q15 through OQ3), Pilot refunds (Dependencies, D45, D49) and Refund logic, which now reads "no PRD-001 story yet: a gap for the plan (D45, D49)" in place of "not planned". Passed on: the refund logic after the pilot has no story; that is for the plan.
7. g (the payout row names a question): fixed. It names D46, which Sam Rivera decides with the engineering lead under Q14; OQ2 keeps the question.
8. g (support's telling and marking): fixed. AC3's Then adds that when support "tells that traveller and marks it", the booking takes a told mark with the date and time (D61); E3 and the integration test show and check it.
9. f (E6's naming date): fixed, as the checker wrote it.

### STORY-024 (after grill session 10)
- Rule 17 re-quoted as session 10 amended it. No criterion changes.

### STORY-025 (refunds after the pilot): cut
- Why in scope: PRD-001 Rule 17's third and fourth sentences give the refund "after it through a rule in the refund logic (PRD-001 D45)" and "after it through the refund logic (PRD-001 D49)". D45 and D49 are held. Non-scope names no refund, and no other PRD exists in `prds/`. So PRD-001 owns it.
- New story: STORY-025, "Refund a traveller who cancels after a guide leaves". 6 criteria, 7 examples, 397 words, size M. AC1 a cancellation before a naming, whoever cancels (D45). AC2 within seven days of the told mark (D49, D61). AC3 a balance charged in that week. AC4 a held seat paid after the naming (D55, D56). AC5 past the week, the cancellation policy. AC6 the pilot keeps the refund logic as it is (sixth sentence, D6).
- Its own questions: OQ1, how the seven days are counted; OQ2, the date the pilot ends. It lists Q2, Q13, Q14 and Q15 as held in STORY-001, 013 and 024.
- Hand-offs, both ways. STORY-023: Cancel refunds split into Refunds (to STORY-025) and Pilot refunds (Dependencies); Support now hands the fourth's support step only; the Rule 17 Home and Hands off name STORY-025. STORY-024: Refund logic now names STORY-025 in place of "no PRD-001 story yet"; the Rule 17 own cell and Hands off name it. STORY-025 hands the first sentence to STORY-023, the rest to STORY-024, and Rule 11's second sentence to STORY-013.
- No session 10 line changed: the Rule 17 quotes in STORY-023 and 024, and their criteria and examples, are as they were. STORY-022 untouched.
- Checks: check-set clean (check 14 included); count-words over only on 005 and 011, as allowed; workspace check the same 14 fails as before, none in the stories.
- Passed on: the quote check now flags STORY-022's Rule 15 quote. PRD-001 Rule 15 gained "who has not left the account" after the session 10 re-quote. STORY-022 is held until Sam Rivera confirms session 10, so it is not re-quoted.
- The STORY-024 line above that says the refund logic "has no story" is closed by this cut.

### STORY-022, 023 and 024 (session 10 confirmed)
- Sam Rivera confirmed session 10 on the real file, both rounds included. Each story was re-quoted against PRD-001 and DEC-040 as they now stand.
- STORY-022: Rule 15 re-quoted. Its tester line now reads "a departure that names a guide who has not left the account", and it gains the line for a departure rule 11 closed, "finds the edit saved". AC8 carries G76's adapted answer: the expiry check reads only a named guide who has not left (D40, D12, DEC-040's G76 A, adapted). On a departure rule 11 closed that still names the leaver, the edit is saved (new E11). E9 and E10's Givens now say guide E is still on the account. AC4 gains E12: the guide named in the leaver's place is checked at that naming, against the departure as it then stands. E11 and E12 carry Q10, as E3 does, through rule 11. New Constraints row quoting DEC-040's G76 A, adapted. DEC-040 added to sources and Links, D12 added to Links. Blocked by STORY-013 for E3, E11 and E12. Tests for AC4 and AC8 widened. 399 words.
- STORY-023 and 024: their Rule 17 and D56 quotes already match the confirmed text. No change.
- STORY-010 E15 held for Sam Rivera's ruling on D53. Not touched.
- Checks: check-set clean. Count-words over only on 005 and 011, as allowed. The quote check is clean except the known STORY-011 D4 false positive. The workspace check shows 10 fails, all grade gates (PRD-001's cites of DEC-006, 028, 040, 055 and 057, each listed from both sides), none in the stories. The four decision pointer fails from before are gone, cleared outside this run.
- This closes the STORY-022 Rule 15 drift passed on above.

## Round 5: fresh check of the stories changed since round 4

Grill session 10 changed STORY-022, 023 and 024, and STORY-025 was cut new. One fresh general-purpose checker per story read each in a clean context, with the same inputs as round 4. Each list is in `source-check/third/`.

| Story | Fails | Conflicts |
|---|---|---|
| STORY-022 | 7 | 0 |
| STORY-023 | 10 | 0 |
| STORY-024 | 5 | 1 |
| STORY-025 | 9 | 1 |
| Total | 31 | 2 |

The two PRD conflicts go to the grill as session 11: STORY-024 (a guide already on the departure named in the leaver's place: Rule 17 says no alert, Rule 11 and D52 keep it closed) and STORY-025 (a cancellation after the start on a guideless departure: Rule 17's third sentence sets no start bound, AC5 sends it to the cancellation policy).

### STORY-022

```
STORY-022 source check

Fails:
- b · AC4 says "(no expiry on record: this criterion drops ...)", and AC7 ("its expiry: as AC4") and AC8 ("no expiry on record: as AC4") lean on it. Rule 15's condition is on the records as a whole: "if the sign-up records hold when each award expires". Session 10 reads it the same way: "where the records hold no expiry, the check does not run, as rule 15 reads". Beside AC3's "no qualification on record", a tester will read AC4's words as one guide's record, and pass a guide whose own award has no expiry date while the records hold expiry for others. No source decides that case, and D39's "No record is not a pass." points the other way. Write AC4's condition as Rule 15 has it ("if the sign-up records hold no expiry: this criterion drops (Rule 15)"), and the same in AC7 and AC8. If the story also means the one-guide case, carry it as an open question for the owner, citing Rule 15 and D39.
- b · AC8's Given is "an outfitter departure naming a guide who has not left the account", yet its own bracket and its row E11 cover a departure rule 11 closed, "still naming the guide who left". E11 does not fit the Given it sits under. Rule 15's tester line for that case ("a tester who moves a departure rule 11 closed, which still names the guide who left, past that guide's award expiry finds the edit saved") needs a Given that holds it. Widen AC8's Given to "an outfitter departure naming a guide", and keep the leaver case as the Then's exception, citing that tester line. A ninth criterion would mean slicing.
- b · AC8 turns on when the departure "would end", and E9 and E10 work that end out (E10: "10:00 + 4 hours = 14:00"), but AC8, its Must hold line and the Rule 2 Constraints row cite neither Rule 2, second sentence, nor D1. The row's pointer list names AC4, AC6, AC7, E1, E5, E6 and E8 only. Add Rule 2, second sentence, to AC8's source and Must hold line, and add AC8, E9 and E10 to the row's list.
- b · The Constraints row "DEC-040, G76 A, adapted" quotes the option table's text and names neither Sam Rivera nor the date. The contract asks for the owner's ruling word for word with name and date. DEC-040's The choice holds it: Sam Rivera, 2026-12-22, "A, with one change. ... The check reads the award of a named guide who has not left. A departure rule 11 closed still names the guide who left (D12), and that guide's award should not stop the office moving it: the guide named in the leaver's place is checked at that naming, against the departure as it then stands." Quote that, with the name and date, and keep the citation to `decisions/DEC-040-award-scope-and-expiry.md`. PRD-001 D40, Who and when, now carries the same answer and may be cited beside it.
- c · The story line's so-that clause, "so that a named guide stays qualified", settles more than the sources do. E11 saves an edit that carries the departure past the named leaver's expiry. Q11, quoted in OQ1, leaves open whether a lapse found at the yearly check does anything to a named guide's departures. If the records hold no expiry, nothing checks it at all. Use the PRD's own words from Risks, Safety: "so a guide is named only where their qualification covers the trip's activity".
- e · OQ2 asks "At what moment on its date does an award expire?" and treats it as unanswered. The grill record, session 10, Decisions reached, which E10 already cites, settles from sources that "an edit that leaves the departure ending on or before the expiry is saved". Read with the expiry as a date, that saves an edit leaving the departure ending on the expiry date, which answers OQ2 for an edit and could give the opposite result to a naming of the same departure under Rule 15's "expires before the departure ends". Quote the session 10 line in OQ2, and say which part it answers and what stays open, or carry the two readings for the owner.
- g · Out of scope, "Leaving's close", hands off Rule 11, second sentence, with "kept: by id (AC2, E3)". AC8 and E11 rest on "a departure rule 11 closed", and AC4 and E12 rest on a naming in the leaver's place on that closed departure. The DEC-017 row itself says "AC4, E12 (through Rule 11 ...)". Write "kept: by id (AC2, AC4, AC8, E3, E11, E12)".

Conflicts:
- None found beyond the OQ2 reading under e.

Not read:
- None. STORY-002, STORY-012, STORY-013 and STORY-014 were opened only for the hand-offs and the held question. STORY-002 quotes Rule 2, STORY-013 quotes Rule 11, STORY-014 quotes row 10, and STORY-012 OQ1 holds PRD-001 Q10. STORY-013 and STORY-014 each list "held in STORY-022 OQ1" for Q11.

Passes: a, d, f, h
```

### STORY-023

```
STORY-023 source check
Fails:
- g · Out of scope, row 1 ("the second but its mark after the close and its "the office does"") and the Telling row hand Rule 11's "the office does" to "not planned". STORY-013 keeps it: its Rule 11 row keeps the "first two sentences", its Out of scope takes out only the late mark, and its AC2 says held seats "follow Rule 11's second sentence, but for the late mark (STORY-023)". One clause now has two homes. Hand row 1 "Rule 11, second sentence, but its mark after the close" to STORY-013, and drop the Telling row and its line in Hands off.
- g · Pilot refunds row: "Where it went" reads "(Dependencies: Support's guidance and alerts after a leaving; D45, D49)". That is not a story id, a later PRD or "not planned". Write "not planned: support's guidance (Dependencies, Support's guidance and alerts after a leaving; D45, D49)". The Rule 17 row in Constraints also names no home for the third and fourth sentences' refunds during the pilot: add it there. STORY-024 and STORY-025 carry the same cell, so the fix sweeps both.
- g · Undecided list row: "Rule 10 ... kept: none". AC6 and E6 lean on Rule 10's reminder. Their tag "open: STORY-009 OQ1" is the count of that reminder, which Rule 11's third sentence says "covers it too". Write "kept: by id (the reminder: AC6)".
- b · AC4's When, "names another guide in the leaver's place (Rule 11, second sentence; D41; D52)", narrows Rule 17's "when it names a guide" and D56's "When the office names a guide on a departure closed under rule 11". D41 and D52 decide what lifts the close, not when the office tells. Where the office names a guide already on the departure in the leaver's place (D52), Rule 17's words still ask for the telling and the held-seat mark, and AC4's do not. Label it the story's own reading, citing D49's "Once the office names a new guide" if that is its ground, or carry it as an open question for Sam Rivera.
- a · The office's list shows a deadline on each row, an ask to tell, a told mark and a mark for a booking made after the close (AC1 to AC4). The PRD gives no words for any of them. The criteria quote rule text where the words would go, and no open question asks the owner for the words. Say what each must get across, and add an open question for the words.
- c · The so-that clause, "every traveller hears of the leaving, and of the new guide, before money or a hold runs out", promises more than any rule gives. Rule 17 tells a held-seat traveller only at a naming, and only one "whose hold still runs", so where no guide is named before the hold ends (E7 with no naming), that traveller hears nothing from this story. Rule 17's second sentence also lets support refund a balance already taken. Cut the clause to the outcome the rules give, or point to Rule 17, first sentence.
- b · Problem: the one line quoted, Rule 11's "does not tell the traveller it was held for: the office does", is about a held seat refused at the close, a clause this story hands off. The telling of booked travellers this story serves, and the cost of a balance paid unwarned, come from Rule 17's first sentence and D44's Why: "A traveller who is not told can pay the balance and pass the refund points of the trip's cancellation policy still expecting that guide." [I]. The quote is also a second copy of words the Rule 11 row already quotes (c). Cite Rule 17 and D44 by id instead.
- b · AC2's Given ("before that close"), AC3's ("a booking on such a departure") and AC6's ("such a departure still closed") name no departure. Each Given must hold alone. AC6 so drops the condition of the Rule 17 clause it rests on: "When rule 11 closes a departure that has bookings". Write each Given whole, for example "a departure closed under rule 11 with bookings".
- b · AC3 cites D38. D38 covers the held seat's refusal and the list's order, not the told mark on a booking. Drop it from AC3, which D44 and D61 carry.
- c · Done: "if the records do not keep when a departure closed, that record is built first". Q12's Blocks cell, which OQ1 quotes, says "it is built before the pilot". The second copy drifts. Point Done to OQ1.
Conflicts:
- none
Not read:
- none
Passes: d, e, f, h
```

### STORY-024

```
STORY-024 source check
Fails:
- c · Which parts of Rule 17 this story holds is written five times, and the copies drift. Constraints, Rule 17 row: "here: the second, the fourth's support step, the fifth and the sixth". Out of scope, List row: "the second, fourth and fifth sentences, held here". Payout skip row: "the second and fourth, held here". Telling row: "the fourth and fifth sentences, held here". Yet the Balance hold and Telling rows hand off parts of the second sentence, the Payout skip row hands off the fifth's last clause, and the Pilot refunds and Refund logic rows hand off the fourth's refunds. Make the Constraints row the one home, naming the exact parts held (the second but its telling and its balance hold; the fourth's support step but its telling; the fifth but its payout clause; the sixth), and have each Out of scope "kept" cell point to it with no words of its own.
- c · Build brief, Done, and Out of scope, Balance hold row, restate what Q15's answer does and drop a condition. Done says "if the balance sits outside client money, it is held in the payment flow before any pilot (Q15)"; the row says "held in the payment flow if Q15 says so". PRD-001 Order 4 reads "until a balance on a departure rule 11 closes is held in the payment flow or Sam Rivera decides D43 again in writing (open: Q15; PRD-001 D43)", and Q15's Blocks cell adds "the strategy's money rule and its licence assumption come back to Sam Rivera". Replace both copies with a pointer: "OQ3 (PRD-001 Q15; Order 4)".
- c · Build brief, Terms, "Naming: the office naming a guide on a departure closed under rule 11", drops Rule 11's "another guide in that guide's place" and Rule 17's fourth sentence, "Once the office names a new guide". By the term, E6's naming of guide C, already named, is a naming, so AC3's "older than the naming" could be read against a naming that D52 says lifts nothing. Point the term to Rule 11, second sentence, and D52, with no words of its own.
- e · PRD-001 Q2 (held in STORY-001 OQ1) names "rules 4, 11 and 17" in its Blocks cell, and asks what consumer law asks "of a guide's leaving itself and a balance taken on a booking after it (rules 11 and 17, D47)". AC1, AC5, E1, E5 and E6 carry "STORY-001 OQ1". AC2, AC3 and AC4, and E2, E3, E4 and E7, cite Rule 17 (AC4 also Rule 11) and carry no tag, with no reason given. Tag them, or say in the OQ row which part of Rule 17 Q2 touches, labelled the story's own reading, and why the untagged criteria stand clear of it.
- g · The Telling row hands off "Rule 17, second sentence, support's telling" to support's guidance. The fourth sentence has its own telling, "tells that traveller and marks it: during the pilot through support's guidance", which AC3 uses in its When, and no row hands it off, while Constraints claims "the fourth's support step" whole. Widen the Telling row to "Rule 17, second sentence and fourth sentence, support's telling", kept: the mark (AC3).
Conflicts:
- E6, with AC1 and AC5, and AC4 by the same reading. Guide C, already named, is named in guide A's place. Rule 17's second sentence reads "If no guide is named three working days before a balance on such a departure falls due, support is alerted", and its fifth "if no guide is named", and grill session 8 settles that "rule 17's steps run only while no guide is named": by those words a guide is named, so no alert goes. Rule 11, second sentence, with D52 ("Naming a guide already on a departure in a leaver's place does not lift rule 11's close") keeps the departure closed with no one new in the leaver's place, so the alert should go. The story takes the second side as its own reading, and the AC1 unit test then rejects "none for E6", so the build repeats a choice nobody made. Carry it as an open question for the owner, citing Rule 17's second and fifth sentences, Rule 11's second sentence and D52, and tag AC1, AC4, AC5 and E6 with it.
Not read:
- none. Every cited source was opened: PRD-001 Users, Rules 11 and 17, Dependencies, Order, Q2, Q14, Q15 and D38, D41, D43 to D46, D49, D52, D55, D56, D59 and D61; the grill record, sessions 4, 8, 9 and 10; DEC-057 and DEC-050; the glossary's Balance and Hold rows. Siblings opened only for named hand-offs: STORY-023 (Rule 17, first sentence, its told mark and the naming's time), STORY-013 (Rule 11, second sentence), STORY-025 (Rule 17, third and fourth sentences, refunds after the pilot) and STORY-001 (OQ1 holds PRD-001 Q2). Each holds what is claimed.
Passes: a, b, d, f, h
```

### STORY-025

```
STORY-025 source check
Fails:
- e · OQ1 asks "How are the seven days counted: from the mark's date or its time". A source answers that half. D61 says "the week to cancel still counts from the mark's date, as rule 17 has it", and turns down "the week counted from the mark's time". D49's Who and when, and DEC-047's Decision, add that Sam Rivera kept the call that the week "runs from the date on the office's told mark". AC2 already cites D61, so the story asks what its own source settles. Cut OQ1 to the half no source answers ("does the seventh day run to its end?"), and cite D61 in AC2 for the start of the count.
- e · AC5 and E6 carry no `open: STORY-001 OQ1`. PRD-001 Q2 asks what consumer law and the terms ask "of a guide's leaving itself and a balance taken on a booking after it (rules 11 and 17, D47)". AC5 is the criterion where such a balance can be kept, under the cancellation policy, past the week. AC1 to AC4 carry the tag for a full refund; AC5, which Q2 touches most, does not. Add `open: STORY-001 OQ1` to AC5, E6 and the AC5 Must hold line.
- e · OQ2 asks "On what date does the pilot end". The sources bound it: Order 4 sets the pilot at "50 guides, six weeks", and D8 has it start "by 12 May 2027 at the latest". The question as worded passes over both. Cite Order 4 and D8 in OQ2, and ask only what they leave open: the start date, and so the day the refund logic takes over.
- g · Out of scope, "The list" row, hands off Rule 17's first sentence with "kept: by id (the told mark's date: AC2)". The first sentence also holds the held seat's mark, "a mark the booking keeps if that traveller pays for the seat". AC4 rests on that mark ("from being told"), and AC3 and AC5 count from the told mark as AC2 does. So the kept list is short. The row's added "held here: ..." clause is not one of the three kept forms either. Write "kept: by id (AC2 to AC5)" and drop the "held here" clause.
- g · Out of scope, "Pilot refunds" row, hands off Rule 17's third and fourth sentences "during the pilot" with "kept: none". AC6 cites the third and fourth sentences, and its Then is "support refunds from its guidance"; E7's Then says the same. So a criterion and a row use the part this row says is not kept. The row also sends the part to a Dependency, which is not a story, a later PRD or "not planned". Write "kept: by id (AC6)", and name where the pilot's guidance lines are held: the Dependencies line, as a story's own note, or "not planned" for this build with the reason.
- c · Two copies of what this story holds drift from the Constraints home. Constraints says "the third and fourth sentences' refunds after the pilot: AC1 to AC5". Out of scope's "The list" row says "held here: the third and fourth's refunds, AC1, AC3 to AC5", and the "Alerts" row says "held here: AC1, AC3 to AC5". Both drop AC2, the main criterion on the fourth sentence. The Constraints cell also maps AC6 to the sixth sentence only, while AC6 cites the third, fourth and sixth. Delete the "held here" clauses from Out of scope, so Constraints is the one home, and add AC6 to the third and fourth sentences in the Constraints cell.
- f · Several example values have no source and no mark. E2: "11:00 on 17 August 2027". E3: the naming's date, 17 August, and T1's cancel date, Monday 23 August (the Source marks "the times" only). E4: the departure, Saturday 4 September 2027, T5's mark at 15:30 on 17 August, and the cancel date, Monday 23 August. E5: the payment on Wednesday 18 August and the cancel date, Tuesday 24 August ("illustrative: the times" does not reach dates). E6: the nine days. E4 also says "guide B named as E3", but E3's naming is on E1's departure, not E4's, so "copied" does not hold. E7's Then holds only because 7 June falls inside a six-week pilot, which comes from Order 4, not D8. Mark each of these values illustrative, call E4's naming illustrative, and add to E7's Source "PRD-001: Order 4; calculated: 12 May 2027 + 6 weeks = 23 June 2027".
- h · D52 bears on AC1 and is not cited. AC1's Given reads "no guide yet named in the leaver's place (the story's own reading, as STORY-024 AC1)". D52 says "Naming a guide already on a departure in a leaver's place does not lift rule 11's close", and STORY-024 AC1 rests its own reading on D52. On a two-guide departure where the office names the guide already on it, D52 decides whether AC1's refund still runs. Cite D52 in AC1 and in Links, beside Rule 11's second sentence, instead of resting on a sibling's reading.
- d · The Edges line ("before a naming E1 ... past the week E6; during the pilot E7") misses one span the sources create, with no reason given. That span runs from the naming to the moment a booked traveller is told of the new guide. Rule 17's third sentence covers a cancellation "before a guide is named", and its fourth sentence "within seven days of being told of the new guide". A traveller who cancels between the two falls under neither, and AC5's "past those seven days" does not reach them. No source settles it. Carry it as an open question for the owner, labelled the story's own, and tag AC1, AC2 and AC5.
Conflicts:
- AC1 and AC5 give opposite refunds for a cancellation after the departure starts, on a departure still closed under rule 11 with no guide named. AC1 applies Rule 17's third sentence, which has no start bound: a full refund "before a guide is named". AC5's Given, "or after the departure starts", says "this rule adds nothing, and the trip's cancellation policy sets the refund". The sources point both ways. The third sentence and D45 set no bound. But they refund "as for a weather cancellation", which the glossary defines as "up to the start time". The grill's session 4 call, kept by Sam Rivera, bounds D49's week at the start "as a weather cancellation's refund runs up to the start time", and says nothing of D45. D46 makes the case real, because a departure can reach its start with no guide named. Carry it as an open question for the owner, citing Rule 17's third sentence, D45, D46, the glossary's Weather cancellation row and the grill's session 4 call. Tag AC1 and AC5, and narrow AC5's Given to a guide named until the owner answers.
Not read:
- None. Every cited PRD section, decision and glossary row was opened. So were DEC-045, DEC-047 and DEC-054, the files behind D45, D49 and D56. The run files those decisions cite were not opened, as the method bars them, and no line of the story rests on them.
Passes: a, b
```

## Round 5 fixes

- Fails: 31. Fixed: 31. Judged wrong: none. Criteria changed: 18 (STORY-022 AC4, AC7, AC8; STORY-023 AC1 to AC4, AC6; STORY-024 AC1 to AC5; STORY-025 AC1 to AC5).
- Conflicts: 2, both carried for grill session 11 as owner questions, with no reading picked in any test. STORY-024 OQ6: is a guide already on the departure, named in the leaver's place, a guide named for rule 17 (D52 keeps the close; rule 17 reads "if no guide is named")? Tagged on STORY-024 AC1, AC4, AC5 and E6, and held in by STORY-023 AC4 and STORY-025 AC1. STORY-025 OQ4: does the full refund before a guide is named end at the departure's start (D45, D46, the glossary's Weather cancellation, session 4 on D49)? Tagged on AC1 and AC5. AC5's Given is now narrowed to a new guide named.
- Each criterion touched was reread against its source sentence. The Givens of STORY-023 AC2, AC3 and AC6, STORY-024 AC3 and STORY-025 AC2 to AC4 now name the departure closed under rule 11 in place of "such a departure" or "that close".
- Every word count is within the limit: STORY-022 399, 023 380, 024 398, 025 400.
- Checks on the real tree: check-set clean. Count-words over only on 005 and 011, as allowed. The quote check is clean except the known STORY-011 D4 false positive. The workspace check shows 11 fails, none in the stories: the 10 grade gates, and one new fail in the grill record ("session 10 changed after its last confirmation (S10-23, round 4)"), which this run did not touch. Passed on to the coordinator.
- STORY-008 untouched. STORY-010 E15 held for Sam Rivera's ruling on D53.

### STORY-022
1. b (AC4's expiry condition): fixed. AC4, AC7 and AC8 now read "if the sign-up records hold no expiry", as Rule 15 has it.
2. b (AC8's Given and E11): fixed. The Given is now "an outfitter departure naming a guide". The Then refuses only "where that guide has not left the account", and saves the leaver case, citing Rule 15's tester line.
3. b (Rule 2 for AC8): fixed. Rule 2, second sentence, added to AC8 and its Must hold line. AC8, E9 and E10 added to the Rule 2 row.
4. b (ruling word for word): fixed. The row now quotes Sam Rivera, 2026-12-22, from DEC-040's The choice, citing D40's Who and when. Every "G76 A, adapted" pointer now names DEC-040, The choice.
5. c (so-that clause): fixed. It now quotes Risks, Safety: "a guide is named only where their qualification covers the trip's activity".
6. e (OQ2): fixed. OQ2 quotes the session 10 line for an edit and Rule 15's words for a naming, and asks whether a departure ending on the expiry date passes both.
7. g (Leaving's close kept): fixed, as the checker wrote it.

### STORY-023
1. g (Rule 11's "the office does"): fixed. The clause stays with STORY-013. The Telling row is gone, and Hands off matches.
2. g (Pilot refunds): fixed. Now "not planned: support's guidance", with the Dependencies line in brackets, and the Rule 17 Home names it. The same fix was made in STORY-024 and 025.
3. g (Rule 10 kept): fixed. Now "kept: by id (the reminder: AC6)".
4. b (AC4 narrows the naming): carried. AC4 now reads "names a guide in the leaver's place", and the case of a guide already on the departure is tagged STORY-024 OQ6, held in here.
5. a (screen words for the list): fixed. New OQ2 asks for the words. Tagged on AC1 to AC4, E1 to E4 and E7, and each test leaves the words open.
6. c (so-that clause): fixed. Now "so that the office knows whom to tell and whom it has told" (Rule 17, first sentence).
7. b (Problem): fixed. It now cites Rule 17, first sentence, and D44's Why by id. The Rule 11 quote is gone.
8. b (Givens): fixed for AC2, AC3 and AC6.
9. b (D38 on AC3): fixed. D38 dropped from AC3, its Must hold line and E3.
10. c (Done): fixed. Now points to OQ1.

### STORY-024
1. c (five copies of Rule 17's parts): fixed. The Rule 17 Constraints row is the one home, naming each part held and its criteria. Each Out of scope kept cell reads "kept: by id (Constraints: the Rule 17 row)".
2. c (Q15 copies): fixed. Done and the Balance hold row now point to OQ3 (PRD-001 Q15; Order 4).
3. c (Naming term): fixed. Now "Rule 11, second sentence; D52; open: OQ6".
4. e (Q2 tags): fixed. STORY-001 OQ1 added to AC2 to AC4, E2 to E4, E7, their Must hold lines and tests.
5. g (Telling row): fixed. It now hands off support's telling in the second and fourth sentences, and AC3's mark is kept through the Constraints row.
- Conflict: carried as OQ6 (see above). The AC1 test no longer rejects "none for E6". E6's Then reads "whether support is alerted: OQ6".
- Same sweep: the Payout skip row now reads "not planned: Sam Rivera's call with the engineering lead (D46; Q14: OQ2)", in place of a bracket with no place.

### STORY-025
1. e (OQ1): fixed. Cut to "Counted from the told mark's date (D61), does the seventh day run to its end?". AC2 cites D61 for the count's start.
2. e (Q2 on AC5): fixed. STORY-001 OQ1 added to AC5, E6, the Must hold line and the test.
3. e (OQ2): fixed. It now cites Order 4 and D8 and asks for the start date.
4. g (The list kept): fixed. The "held here" form is dropped, and the kept cell points to the Rule 17 row, which lists the told marks by id: AC2 to AC5. Writing "kept: by id (AC2 to AC5)" would fail check 12, which counts every criterion citing Rule 17.
5. g (Pilot refunds): fixed. Now "not planned: support's guidance", kept through the Rule 17 row (the pilot route, by id: AC6).
6. c (held here copies): fixed. Both deleted. The Constraints cell maps AC6 to the third and fourth sentences too.
7. f (example values): fixed. E2 to E6 mark their dates illustrative. E4's naming is illustrative, not copied. E7 adds Order 4 and 12 May 2027 + 6 weeks = 23 June 2027.
8. h (D52): fixed. D52 is cited in AC1 and Links, and the borrowed reading is replaced by the STORY-024 OQ6 tag.
9. d (between naming and telling): carried as OQ3, the story's own question, tagged on AC1, AC2 and AC5, and named on the Edges line.
- Conflict: carried as OQ4 (see above).

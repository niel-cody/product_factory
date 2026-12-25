---
id: RUN-2026-12-22-22-round-2
type: run
title: For Sam Rivera, round 2, R1-5, R1-6, session 8, source check
status: draft
station: stories
owner: Sam Rivera
links: [RUN-2026-12-22-22-drafts-2, RUN-2026-12-22-22-source-check, RUN-2026-12-22-22-review, RUN-2026-12-22-22-review-2, RUN-2026-12-22-23-review, PRD-001, PRD-001-grill, STORY-006, STORY-018, STORY-019, STORY-020, STORY-024]
sources: [factory/runs/RUN-2026-12-22-22/drafts-2.md, factory/runs/RUN-2026-12-22-22/sam-review-2.md, factory/runs/RUN-2026-12-22-22/source-check.md, factory/runs/RUN-2026-12-22-22/sam-review.md, factory/runs/RUN-2026-12-22-23/sam-review.md, prds/PRD-001-guide-calendar-sync.md]
updated: 2026-12-22
graded: none
light: amber
---

# For Sam Rivera, round 2, R1-5, R1-6, session 8, source check

Round 1's cut is applied: the 118 edits and the 5 new stories, each before matched once in its real file first, with STORY-019's E7 in your words. This round carries your R1-5 and R1-6 answers into STORY-024 and STORY-018, brings the source check's findings, and carries grill session 8 into STORY-020 and STORY-019. The edits are in `drafts-2.md` in this folder, with exact befores and afters: 42 edits in 9 files, counted with a command. The findings are in `source-check.md`. Please answer each item yes, no or change in `sam-review-2.md` in this folder. Nothing is applied until you answer.

Grill session 8 is applied to PRD-001, so STORY-020's AC3, E5 and E6 follow it here, in S2-8.

## Part 1: your answers, carried

| Item | What it does | Your answer |
|---|---|---|
| S2-1 | STORY-024 (12 edits): AC1 and AC4 say Waypoint alerts support, citing your R1-5 answer; OQ1 goes, with its tags on AC1, AC2, AC4, AC5 and E1, E2, E4, E5; your answer is quoted whole as a ruling row in Constraints; the Dependencies row now says what support does with an alert is not built here; the tests and the done line drop OQ1. | |
| S2-2 | STORY-018 (9 edits): AC4 quotes your message whole, the departures and bookings filled in; E4 shows guide A's name, the two departures and the three bookings filled in; OQ2 goes; your words are quoted as a ruling row; the test now rejects other words or a missing name; the done line drops OQ2. OQ1, the guide's message, stays open. | |

## Part 2: the source check

| Item | What it does | Your answer |
|---|---|---|
| S2-3 | STORY-006 (1 edit): OQ1 quotes PRD-001 Q3 whole as it now stands. The old quote leaves out the clauses on D19 and D20 that Q3 now carries. | |
| S2-4 | The source check counts a ruling cited only from a run file as a fail. S2-1 and S2-2 cite `sam-review.md` for now. Session 8's round is drafting one decision file for R1-5 and R1-6, with your words; once it exists, S2-1 and S2-2 will cite it in place of the run file. Recommended: yes. | |
| S2-5 | STORY-024 keeps OQ2 and OQ3 with no OQ1, because STORY-023 holds them by those ids. The other way renumbers them OQ1 and OQ2 and changes STORY-023's two held lines. Recommended: keep. | |
| S2-6 | 21 example rows reuse another row's value, such as "E1's departure", and their Source cell does not say copied: STORY-003 E4, E7, E8; STORY-006 E3; STORY-010 E2, E10 to E15, E17, E18; STORY-013 E1, E9; STORY-014 E2, E4, E6; STORY-019 E4, E5. Most of these lines were already there before this cut. Now drafted as S2-10. | |
| S2-7 | The source check ran in this context, not in a fresh sub-agent per story, as this client offers no way to start one. It is not a clean read, and no story is reported as passed. It read every quote, every rule quote, every tag and every example row in the 16 stories, but read the criteria line by line only in STORY-021 and STORY-023. Proposed: a fresh session repeats the check, one checker per story, before `story-to-tests`. | |

## Part 3: grill session 8, and the copied marks

| Item | What it does | Your answer |
|---|---|---|
| S2-8 | STORY-020 (7 edits): AC3 quotes rule 14's "while the departure is still clear of that time" and D57's second sentence, "If a later edit has moved the departure back over that time by that read, no edit lifts the close there, and the closure ends as a read's end when the time goes, counted if it was never marked". E5 and E6 say the departure is still clear. A new E8 gives G67's case with G68's figure from rule 14's last tester line: guide A moves the start to 14:00, back to 09:00 and deletes the time before the feed can be read, and the second count goes up by one at the first read that works. The Edges line, the rule 14 quote, Must hold and a new unit test follow. | |
| S2-9 | STORY-019 (1 edit): rule 14 quoted whole as session 8 left it. | |
| S2-10 | The copied marks (12 edits, 21 rows in STORY-003, 006, 010, 013, 014 and 019): each row says which value it copies and from which row. STORY-013 E1 copies nothing and is marked illustrative. Rows in the stories this round does not touch, STORY-004, 007, 008, 011, 012, 016 and 017, have the same gap in 24 rows and wait for the groom run R1-7 keeps. | |

## What I called for you

- S2-4: a decision file, as the source check standard asks, so a grade can read the ruling where the stories cite it. [I]
- S2-5: keep, so STORY-023 and round 1 stay right as written. [I]
- S2-8: E8 takes the next free id rather than sitting next to E6, so no row id moves. [I]
- D28's count, which D34 and D54 add an edit's and a switch's close to, is held by your R1-8 answer as a reading, not logged as a fail. [I]

## What the checks found

On the real tree, as applied:

- The workspace check passes.
- `--hedges`, `--movers` and `--stale` list nothing on the 24 stories.
- `--unlabelled` lists 1,514 lines on the 24 stories, against 1,286 on the 19 before the cut. That is a listing, not a fail.
- `check-set.mjs` is clean.
- `count-words.mjs` fails only STORY-005, 007, 011 and 016, as R1-7 keeps them. The set counts 14 S and 10 M.

On a copy with the 22 edits in `drafts-2.md` applied: the same, with STORY-006 at 399 words, STORY-018 at 348 and STORY-024 at 358.

**After these checks, at 09:24, grill session 8 changed PRD-001's rule 14 and D57.** Rechecked then: STORY-019's and STORY-020's Constraints quotes of rule 14 no longer match PRD-001; the other 79 rule quotes still do. They follow session 8 with STORY-020's AC3, E5 and E6, so nothing here changes them. The workspace check now fails twice on PRD-001 citing DEC-055 before DEC-055's new grade, which is session 8's to clear, not this run's.

On a copy with all 42 edits in `drafts-2.md` applied, and with PRD-001, the decisions, MOD-001 and RISK-001 as session 8 left them:

- The workspace check lists the 9 links to folders outside the copy and the same 2 session 8 fails as the real tree: PRD-001 cites DEC-055 before DEC-055's re-grade. Nothing from these edits.
- `--hedges`, `--movers` and `--stale` list nothing on the 24 stories or this folder's files.
- `--unlabelled` lists 1,516 lines on the stories and 186 on this folder's files.
- `check-set.mjs` is clean.
- `count-words.mjs` fails only STORY-005, 007, 011 and 016. STORY-020 is at 295 words.
- Every rule quote in the stories matches PRD-001, rule 14 in STORY-019 and STORY-020 included.

## Sam Rivera's answers, recorded

Sam Rivera answered on 2026-12-22 in `sam-review-2.md` in this folder. S2-3 and S2-5 to S2-10 are a yes. S2-1, S2-2 and S2-4 are changes: the stories cite DEC-057 and PRD-001 D59 for R1-5, and PRD-001 D48 for R1-6, in place of the run file, and STORY-024 quotes the Dependencies line as session 8's S8-11 leaves it. The whole answer, word for word:

> S2-3 and S2-5 to S2-10 are a yes. S2-1, S2-2 and S2-4 are changes. The stories cite DEC-057 and PRD-001 D59 for R1-5, and PRD-001 D48 for R1-6, in place of the run file, and STORY-024 quotes the Dependencies line as S8-11 leaves it. My changes assume S8-10 to S8-12 of RUN-2026-12-22-23 are applied first, as I answered them in `factory/runs/RUN-2026-12-22-23/sam-review-2.md`.
>
> ## How I checked
>
> - **Befores.** All 42 match once in the real stories as round 1 and session 8 left them.
> - **Copies.** I applied the 22 items of session 8's round 2, then MOD-001's 24 edits, then these 42, to a copy. My 17 changes go on a second copy, and each before matches once there. On it, the workspace check raises only the 4 grade gates on DEC-055 and DEC-057 and 9 links to folders outside the copy. `--stale` lists nothing on STORY-018 or STORY-024. `check-set` is clean. `count-words` passes STORY-018 at 355 words, STORY-020 at 295 and STORY-024 at 357.
> - **Quotes.** On that copy, every quote in a criterion or example of the 24 stories is in PRD-001 or the glossary, except four old lines in STORY-007, 011 and 013 that these edits do not touch. STORY-018's AC4 now finds my words in D48. Rule 14 in STORY-019 and STORY-020 matches PRD-001, and so does STORY-006's Q3. Without my change, STORY-024's Dependencies quote no longer matches once S8-11 is in.
> - **New example.** STORY-020 E8 runs 09:00 to 13:00 over the 10:00 to 11:00 time, so the departure is back over it at the read, and the second count goes up by one, as rule 14's last tester line says.
> - **Copied marks.** Each of the 21 rows S2-10 marks names the row its Given cell copies, and STORY-013 E1 copies nothing.
>
> ## The items
>
> | Item | Answer |
> |---|---|
> | S2-1 | Change, below: D59 and DEC-057 in place of the run file, and the Dependencies quote as S8-11 leaves it. The rest is a yes. |
> | S2-2 | Change, below: PRD-001 D48 in place of the run file. The rest is a yes. OQ1 stays open, owner Sam Rivera, by 2027-02-26. |
> | S2-3 | Yes. |
> | S2-4 | Change. Yes to a source in place of the run file, but not one file for both. R1-5 is DEC-057, carried in PRD-001 D59. R1-6 sits in PRD-001 D48, with no file, as I answered S8-12. My changes to S2-1 and S2-2 do this. |
> | S2-5 | Yes, keep OQ2 and OQ3. |
> | S2-6 | Yes, as S2-10. |
> | S2-7 | Yes. A fresh session repeats the check, one checker per story, before `story-to-tests`. No story counts as passed until then. |
> | S2-8 | Yes. |
> | S2-9 | Yes. |
> | S2-10 | Yes. The 24 rows in the untouched stories wait for the groom run, as R1-7 keeps them. |
>
> ## Changes, with full text
>
> ### S2-1, STORY-024
>
> Edit 1 of S2-1 (`stories/STORY-024-alert-support-before-a-guideless-departures-balance-or-start.md`). In the drafted after, this text, matched once:
>
> ```text
> context/glossary.md, factory/runs/RUN-2026-12-22-22/sam-review.md]
> ```
>
> becomes:
>
> ```text
> context/glossary.md, decisions/DEC-057-waypoint-raises-supports-alerts-after-a-leaving.md]
> ```
>
> Edit 2 of S2-1 (`stories/STORY-024-alert-support-before-a-guideless-departures-balance-or-start.md`). In the drafted after, this text, matched once:
>
> ```text
> (PRD-001: Rule 17, second sentence; D43; RUN-2026-12-22-22 R1-5)
> ```
>
> becomes:
>
> ```text
> (PRD-001: Rule 17, second sentence; D43; D59)
> ```
>
> Edit 3 of S2-1 (`stories/STORY-024-alert-support-before-a-guideless-departures-balance-or-start.md`). In the drafted after, this text, matched once:
>
> ```text
> (PRD-001: Rule 17, fifth sentence; D46; RUN-2026-12-22-22 R1-5)
> ```
>
> becomes:
>
> ```text
> (PRD-001: Rule 17, fifth sentence; D46; D59)
> ```
>
> Edit 4 of S2-1 (`stories/STORY-024-alert-support-before-a-guideless-departures-balance-or-start.md`). In the drafted after, this text, matched once:
>
> ```text
> PRD-001: Rule 17, D43; RUN-2026-12-22-22 R1-5;
> ```
>
> becomes:
>
> ```text
> PRD-001: Rule 17, D43, D59;
> ```
>
> Edit 5 of S2-1 (`stories/STORY-024-alert-support-before-a-guideless-departures-balance-or-start.md`). In the drafted after, this text, matched once:
>
> ```text
> PRD-001: Rule 17, D46; RUN-2026-12-22-22 R1-5;
> ```
>
> becomes:
>
> ```text
> PRD-001: Rule 17, D46, D59;
> ```
>
> Edit 6 of S2-1 (`stories/STORY-024-alert-support-before-a-guideless-departures-balance-or-start.md`). In the drafted after, this text, matched once:
>
> ```text
> “the alert before a balance date and seven days before a start, the told mark it reads, on bookings and on held seats (PRD-001 D56), and the lines on a full refund before a guide is named and within seven days of being told of a new one (rule 17, PRD-001 D43 to D46, D49, D56).” | what support does with an alert, its guidance, not built here (Out of scope); the alert is Waypoint's, by the ruling below |
> ```
>
> becomes:
>
> ```text
> “what support does with each alert Waypoint raises before a balance date and seven days before a start (PRD-001 D59), the told mark it reads, on bookings and on held seats (PRD-001 D56), and the lines on a full refund before a guide is named and within seven days of being told of a new one (rule 17, PRD-001 D43 to D46, D49, D56).” | what support does with an alert, its guidance, not built here (Out of scope); the alert is Waypoint's (D59) |
> ```
>
> Edit 6 of S2-1 (`stories/STORY-024-alert-support-before-a-guideless-departures-balance-or-start.md`). In the drafted after, this text, matched once:
>
> ```text
> | factory/runs/RUN-2026-12-22-22/sam-review.md, R1-5, answering whether Waypoint or support's own process raises the alerts (AC1, AC4, E1, E4) |
> ```
>
> becomes:
>
> ```text
> | decisions/DEC-057-waypoint-raises-supports-alerts-after-a-leaving.md, The choice, carried in PRD-001 D59, answering whether Waypoint or support's own process raises the alerts (AC1, AC4, E1, E4) |
> ```
>
> STORY-024's Links (`stories/STORY-024-alert-support-before-a-guideless-departures-balance-or-start.md`). No edit touches this line. In the real file, this text, matched once:
>
> ```text
> - Decisions D43, D44, D46 and D49
> ```
>
> becomes:
>
> ```text
> - Decisions D43, D44, D46, D49 and D59
> ```
>
> Edit 8 of S2-1 (`stories/STORY-024-alert-support-before-a-guideless-departures-balance-or-start.md`). In the drafted after, this text, matched once:
>
> ```text
> - Rulings: `factory/runs/RUN-2026-12-22-22/sam-review.md`, R1-5
> ```
>
> becomes:
>
> ```text
> - Decision record: `decisions/DEC-057-waypoint-raises-supports-alerts-after-a-leaving.md`
> ```
>
> Edit 9 of S2-1 (`stories/STORY-024-alert-support-before-a-guideless-departures-balance-or-start.md`). In the drafted after, this text, matched once:
>
> ```text
> - AC1, E1: Rule 17; D43; R1-5;
> ```
>
> becomes:
>
> ```text
> - AC1, E1: Rule 17; D43; D59;
> ```
>
> Edit 10 of S2-1 (`stories/STORY-024-alert-support-before-a-guideless-departures-balance-or-start.md`). In the drafted after, this text, matched once:
>
> ```text
> - AC4, E4: Rule 17; D46; R1-5;
> ```
>
> becomes:
>
> ```text
> - AC4, E4: Rule 17; D46; D59;
> ```
>
> ### S2-2, STORY-018
>
> Edit 1 of S2-2 (`stories/STORY-018-record-that-a-guide-has-left.md`). In the drafted after, this text, matched once:
>
> ```text
> decisions/DEC-020-prd-001-story-rulings.md, factory/runs/RUN-2026-12-22-22/sam-review.md]
> ```
>
> becomes:
>
> ```text
> decisions/DEC-020-prd-001-story-rulings.md]
> ```
>
> Edit 2 of S2-2 (`stories/STORY-018-record-that-a-guide-has-left.md`). In the drafted after, this text, matched once:
>
> ```text
> (PRD-001: Rule 11; row 8; D48; RUN-2026-12-22-22 R1-6)
> ```
>
> becomes:
>
> ```text
> (PRD-001: Rule 11; row 8; D48)
> ```
>
> Edit 3 of S2-2 (`stories/STORY-018-record-that-a-guide-has-left.md`). In the drafted after, this text, matched once:
>
> ```text
> PRD-001: Rule 11, row 8, D48; RUN-2026-12-22-22 R1-6;
> ```
>
> becomes:
>
> ```text
> PRD-001: Rule 11, row 8, D48;
> ```
>
> Edit 4 of S2-2 (`stories/STORY-018-record-that-a-guide-has-left.md`). In the drafted after, this text, matched once:
>
> ```text
> | factory/runs/RUN-2026-12-22-22/sam-review.md, R1-6, answering the words of the office's message (AC4, E4) |
> ```
>
> becomes:
>
> ```text
> | prds/PRD-001-guide-calendar-sync.md, D48, Who and when, set at G70 in grill session 8, answering the words of the office's message (AC4, E4) |
> ```
>
> Edit 6 of S2-2 (`stories/STORY-018-record-that-a-guide-has-left.md`). In the drafted after, this text, matched once:
>
> ```text
> - Rulings: `decisions/DEC-020-prd-001-story-rulings.md`, call 11; `factory/runs/RUN-2026-12-22-22/sam-review.md`, R1-6
> ```
>
> becomes:
>
> ```text
> - Rulings: `decisions/DEC-020-prd-001-story-rulings.md`, call 11
> ```
>
> Edit 7 of S2-2 (`stories/STORY-018-record-that-a-guide-has-left.md`). In the drafted after, this text, matched once:
>
> ```text
> - AC4, E4: Rule 11; row 8; D48; R1-6's words; open: Q10
> ```
>
> becomes:
>
> ```text
> - AC4, E4: Rule 11; row 8; D48, its words; open: Q10
> ```

Applied on 2026-12-22. The 42 edits in `drafts-2.md` went in first, each before matched once in the real file and once in order. Sam Rivera's 17 changes followed, in Sam Rivera's words, each before matched once in the text the edits left. No story still cites a run file. `audit.md` records the checks.

## Re-quoted to source, for your record

The coordinator asked for these as Green workspace edits, before the source check. Each story re-quotes its source word for word as it stands on 2026-12-22, and each gains a change log line. A sweep of all 24 stories checked 520 quotes against PRD-001, the glossary, the decisions and the grill record, and every quoted PRD question against PRD-001's question table. It found three stale quotes:

- STORY-001, 003, 006, 007 and 014 quoted the glossary's Block entry as it stood before "on an outfitter account, by the office" was added.
- STORY-004 and STORY-016 quoted Scope, Tell the guide of a clash, ending "(PRD-001 D6)" where it now ends "(PRD-001 D6, D34)".
- STORY-013 OQ3 quoted only the first sentence of PRD-001 Q13, where the story contract quotes a PRD question whole.

No criterion, example, test or count changes. The edits, counted with `grep -c '^Before:$'` on this section: 16, in 8 stories, 8 quotes and 8 change log lines. Each before matched once in its real file.

### STORY-001

Re-quote 1, `stories/STORY-001-connect-a-calendar-so-busy-times-close-departures.md`:

Before:

```text
- Block: “A date or time closed in the guide calendar: marked by the guide by hand, or closed by a busy time from a connected feed. Each lifts only by its own route.” (context/glossary.md)
```

After:

```text
- Block: “A date or time closed in the guide calendar: marked by hand, by the guide or, on an outfitter account, by the office; or closed by a busy time from a connected feed. Each lifts only by its own route.” (context/glossary.md)
```

Re-quote 2, `stories/STORY-001-connect-a-calendar-so-busy-times-close-departures.md`:

Before:

```text
- STORY-011: who may change it, last row, the outfitter account's part
```

After:

```text
- STORY-011: who may change it, last row, the outfitter account's part

## Change log

- 2026-12-22 · the glossary's Block entry, in the brief's Terms, re-quoted word for word from `context/glossary.md` as it stands. No criterion, example or test changes.
```


### STORY-003

Re-quote 3, `stories/STORY-003-keep-a-busy-departure-closed-until-the-calendar-frees-it.md`:

Before:

```text
- Block: “A date or time closed in the guide calendar: marked by the guide by hand, or closed by a busy time from a connected feed. Each lifts only by its own route.” (context/glossary.md)
```

After:

```text
- Block: “A date or time closed in the guide calendar: marked by hand, by the guide or, on an outfitter account, by the office; or closed by a busy time from a connected feed. Each lifts only by its own route.” (context/glossary.md)
```

Re-quote 4, `stories/STORY-003-keep-a-busy-departure-closed-until-the-calendar-frees-it.md`:

Before:

```text
- STORY-004: Scope, Block for a solo guide, third sentence
```

After:

```text
- STORY-004: Scope, Block for a solo guide, third sentence

## Change log

- 2026-12-22 · the glossary's Block entry, in the brief's Terms, re-quoted word for word from `context/glossary.md` as it stands. No criterion, example or test changes.
```


### STORY-004

Re-quote 5, `stories/STORY-004-tell-the-guide-when-a-busy-time-hits-a-booking.md`:

Before:

```text
| Scope, Tell the guide of a clash | “When a busy time overlaps a departure that already has bookings or held seats, the departure closes to new bookings where rules 2 and 3 close it, and the guide, and on an outfitter account the office, sees the clash with the departure and the time. Nothing is cancelled by the read. A checkout already started when the departure closes completes, and the guide sees that booking as a clash (PRD-001 D6).” | the guide's part; the office's part: STORY-016 |
```

After:

```text
| Scope, Tell the guide of a clash | “When a busy time overlaps a departure that already has bookings or held seats, the departure closes to new bookings where rules 2 and 3 close it, and the guide, and on an outfitter account the office, sees the clash with the departure and the time. Nothing is cancelled by the read. A checkout already started when the departure closes completes, and the guide sees that booking as a clash (PRD-001 D6, D34).” | the guide's part; the office's part: STORY-016 |
```

Re-quote 6, `stories/STORY-004-tell-the-guide-when-a-busy-time-hits-a-booking.md`:

Before:

```text
- STORY-015: Rule 4, second sentence, its clause on paying for a seat held before the close
```

After:

```text
- STORY-015: Rule 4, second sentence, its clause on paying for a seat held before the close

## Change log

- 2026-12-22 · Scope, Tell the guide of a clash, in Constraints, re-quoted word for word from PRD-001 as it stands, now ending "(PRD-001 D6, D34)". No criterion, example or test changes.
```


### STORY-006

Re-quote 7, `stories/STORY-006-keep-departures-closed-while-a-calendar-cannot-be-read.md`:

Before:

```text
- Block: “A date or time closed in the guide calendar: marked by the guide by hand, or closed by a busy time from a connected feed. Each lifts only by its own route.” (context/glossary.md)
```

After:

```text
- Block: “A date or time closed in the guide calendar: marked by hand, by the guide or, on an outfitter account, by the office; or closed by a busy time from a connected feed. Each lifts only by its own route.” (context/glossary.md)
```

Re-quote 8, `stories/STORY-006-keep-departures-closed-while-a-calendar-cannot-be-read.md`:

Before:

```text
- STORY-018: Rule 11, fourth and fifth sentences
```

After:

```text
- STORY-018: Rule 11, fourth and fifth sentences

## Change log

- 2026-12-22 · the glossary's Block entry, in the brief's Terms, re-quoted word for word from `context/glossary.md` as it stands. No criterion, example or test changes.
```


### STORY-007

Re-quote 9, `stories/STORY-007-remove-a-calendar-to-put-its-dates-back-on-sale.md`:

Before:

```text
- Block: “A date or time closed in the guide calendar: marked by the guide by hand, or closed by a busy time from a connected feed. Each lifts only by its own route.” (context/glossary.md)
```

After:

```text
- Block: “A date or time closed in the guide calendar: marked by hand, by the guide or, on an outfitter account, by the office; or closed by a busy time from a connected feed. Each lifts only by its own route.” (context/glossary.md)
```

Re-quote 10, `stories/STORY-007-remove-a-calendar-to-put-its-dates-back-on-sale.md`:

Before:

```text
- STORY-019: Rule 14, fourth sentence
```

After:

```text
- STORY-019: Rule 14, fourth sentence

## Change log

- 2026-12-22 · the glossary's Block entry, in the brief's Terms, re-quoted word for word from `context/glossary.md` as it stands. No criterion, example or test changes.
```


### STORY-013

Re-quote 11, `stories/STORY-013-close-a-leaving-guides-departures-until-another-is-named.md`:

Before:

```text
| OQ3 | owner call by 2027-02-26 (date: Q13's) | PRD-001 Q13: "If a departure reopens while a hold refused at its close is still within its 48 hours, can the hold be paid?" D55 decides yes now, at low (0.4); Q13's answer is its check, and "a no reverses it". |
```

After:

```text
| OQ3 | owner call by 2027-02-26 (date: Q13's) | PRD-001 Q13: "If a departure reopens while a hold refused at its close is still within its 48 hours, can the hold be paid? Sam Rivera leans to yes, since the traveller did nothing wrong, unless Waypoint's terms, read under Q2, end a hold when its departure closes, when the answer is no (PRD-001-grill, G42). D55 decides yes now, at low (0.4), on that lean; this row's answer is D55's check, and a no reverses it." D55 decides yes now, at low (0.4); Q13's answer is its check, and "a no reverses it". |
```

Re-quote 12, `stories/STORY-013-close-a-leaving-guides-departures-until-another-is-named.md`:

Before:

```text
- STORY-023: Rule 11, third sentence, all but its reminder; Rule 17
```

After:

```text
- STORY-023: Rule 11, third sentence, all but its reminder; Rule 17

## Change log

- 2026-12-22 · OQ3 quotes PRD-001 Q13 whole, word for word as it stands, in place of its first sentence alone. No criterion, example or test changes.
```


### STORY-014

Re-quote 13, `stories/STORY-014-let-a-named-guide-close-an-outfitter-departure-by-hand.md`:

Before:

```text
- Block: “A date or time closed in the guide calendar: marked by the guide by hand, or closed by a busy time from a connected feed. Each lifts only by its own route.” (context/glossary.md)
```

After:

```text
- Block: “A date or time closed in the guide calendar: marked by hand, by the guide or, on an outfitter account, by the office; or closed by a busy time from a connected feed. Each lifts only by its own route.” (context/glossary.md)
```

Re-quote 14, `stories/STORY-014-let-a-named-guide-close-an-outfitter-departure-by-hand.md`:

Before:

```text
- STORY-006: Rule 6
```

After:

```text
- STORY-006: Rule 6

## Change log

- 2026-12-22 · the glossary's Block entry, in the brief's Terms, re-quoted word for word from `context/glossary.md` as it stands. No criterion, example or test changes.
```


### STORY-016

Re-quote 15, `stories/STORY-016-tell-the-office-when-a-busy-time-hits-a-booking.md`:

Before:

```text
| Scope, Tell the guide of a clash | “When a busy time overlaps a departure that already has bookings or held seats, the departure closes to new bookings where rules 2 and 3 close it, and the guide, and on an outfitter account the office, sees the clash with the departure and the time. Nothing is cancelled by the read. A checkout already started when the departure closes completes, and the guide sees that booking as a clash (PRD-001 D6).” | the outfitter part; Home: STORY-004 |
```

After:

```text
| Scope, Tell the guide of a clash | “When a busy time overlaps a departure that already has bookings or held seats, the departure closes to new bookings where rules 2 and 3 close it, and the guide, and on an outfitter account the office, sees the clash with the departure and the time. Nothing is cancelled by the read. A checkout already started when the departure closes completes, and the guide sees that booking as a clash (PRD-001 D6, D34).” | the outfitter part; Home: STORY-004 |
```

Re-quote 16, `stories/STORY-016-tell-the-office-when-a-busy-time-hits-a-booking.md`:

Before:

```text
- STORY-009: Rule 3, third sentence
```

After:

```text
- STORY-009: Rule 3, third sentence

## Change log

- 2026-12-22 · Scope, Tell the guide of a clash, in Constraints, re-quoted word for word from PRD-001 as it stands, now ending "(PRD-001 D6, D34)". No criterion, example or test changes.
```

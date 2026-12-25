---
id: RUN-2026-12-22-26-drafts
type: run
title: PRD-001 grill session 9 drafts, S9-1 to S9-14
status: draft
station: grill
owner: Sam Rivera
links: [RUN-2026-12-22-26-round-1, RUN-2026-12-22-26-transcript, PRD-001, PRD-001-grill, RISK-001, DEC-002, DEC-006, DEC-020, DEC-024, DEC-028, DEC-046, DEC-047, DEC-053, DEC-057]
sources: [factory/runs/RUN-2026-12-22-26/sam-round-1.md, factory/runs/RUN-2026-12-22-26/grill-transcript.md, prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, decisions/DEC-002-guide-calendar-sync-verdict.md, decisions/DEC-006-no-read-before-office-list.md, decisions/DEC-020-prd-001-story-rulings.md, decisions/DEC-024-held-seat-refused-at-close.md, decisions/DEC-028-keep-open-kept-and-office-told.md, decisions/DEC-046-seven-day-check-and-no-payout-while-closed.md, decisions/DEC-053-reopened-hold-can-be-paid.md, prds/RISK-001-guide-calendar-sync.md, record/track-record.md]
updated: 2026-12-22
graded: none
light: amber
---

# PRD-001 grill session 9 drafts, S9-1 to S9-14

Grill session 9 takes the nine places the story source checks in RUN-2026-12-22-22 found where PRD-001's own lines give opposite results. Two are settled by earlier calls (S9-1, S9-2); the other seven make five questions, G71 to G75, put in `sam-round-1.md`. Each item below is drafted on the recommended answer. An item marked "only if you answer A" is redrafted in a second round on any other answer.

Edits, counted with `grep -c '^Before:$'` on this file: 56, in 6 files, no new file. Each before was matched once in its real file on 2026-12-22. The set, in the order below with S9-14 left out, was applied in order to a copy of the real tree. Nothing is applied to the real files.

The amend-or-supersede rule (grill-me step 7): no answer reverses a root decision. G71 widens DEC-028 and G72 narrows DEC-006, so each file is amended in place, with a change log line, and goes back to graded none; each gets a new track-record row of this date, as each was decided on an earlier day. S9-1 and S9-2 bring rule lines into line with D55 and D46, so no decision changes. D60 and D61 are not root decisions, and DEC-024 is not changed by G74.

| File | Items | Edits |
|---|---|---|
| `prds/PRD-001-guide-calendar-sync.md` | S9-1, S9-2, S9-3, S9-6, S9-8, S9-9, S9-10, S9-11 | 29 |
| `decisions/DEC-028-keep-open-kept-and-office-told.md` | S9-4 | 9 |
| `record/track-record.md` | S9-5 | 2 |
| `decisions/DEC-006-no-read-before-office-list.md` | S9-7 | 10 |
| `prds/RISK-001-guide-calendar-sync.md` | S9-12 | 3 |
| `prds/PRD-001-grill.md` | S9-13, S9-14 | 3 |

## The items

#### S9-1. Amber: PRD-001: rule 11's held seat follows D55, payable once the departure opens

From: the source check of STORY-013; settled by D55.

Rule 11 makes a seat held before a leaving's close payable "when another guide is named". D55, which it cites, makes it payable "when its departure opens again". If the named guide's own busy time keeps the departure closed, rule 11 would take payment on a closed departure, which rule 4 refuses. D55 settles it; rule 11 is drafted to follow D55's words. PRD-001 stays approved with exactly these lines if you say yes.

Amber, rules, rule 11, second sentence (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
a seat held before it closes whose 48 hours have not run out when another guide is named can be paid for, as a new booking on an open departure (PRD-001 D55)
```

After:

```text
a seat held before it closes whose 48 hours have not run out when the departure opens again, after another guide is named, can be paid for, as a new booking on an open departure (PRD-001 D55)
```

Amber, change log, new top line (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22 · Rule 11: a seat held before a leaving's close is payable when the departure opens again, after another guide is named, as D55 reads, not at the naming alone. From the source check of STORY-013 in RUN-2026-12-22-22, settled by D55, grill session 9. Drafted in RUN-2026-12-22-26, as an amend-approved-artifact, on Sam Rivera's yes.

```

#### S9-2. Amber: PRD-001: rule 17's seven-day step covers any departure still closed

From: the source check of STORY-024; settled by G47 and DEC-046.

Rule 17's fifth sentence sets the seven-day step on "such a departure", one rule 11 closed that has bookings. G47 asked "What ends rule 11's close if no guide is named", for any departure, and DEC-046 and D46 read "Seven days before a departure still closed under rule 11 starts". D59 and DEC-057 follow D46. G47 settles it; rule 17's sentence is drafted to follow D46. PRD-001 stays approved with exactly these lines if you say yes.

Amber, rules, rule 17, fifth sentence (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
Seven days before such a departure starts, if no guide is named, support asks the office to name one or to cancel with a full refund (PRD-001 D46)
```

After:

```text
Seven days before any departure still closed under rule 11 starts, with bookings or not, if no guide is named, support asks the office to name one or to cancel with a full refund (PRD-001 D46, D59)
```

Amber, change log, new top line (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22 · Rule 17: the seven-day step runs on any departure still closed under rule 11, with bookings or not, as D46 and G47 read. From the source check of STORY-024 in RUN-2026-12-22-22, settled by G47, grill session 9. Drafted in RUN-2026-12-22-26, as an amend-approved-artifact, on Sam Rivera's yes.

```

#### S9-3. Amber: PRD-001: G71, which busy times a keep open covers

From: G71, on A; the source checks of STORY-006, STORY-007 and STORY-021.

Only if you answer A to G71. Rule 3's fourth sentence and D25 say which busy times keep the departure closed and which the choice covers, a broken feed included; row 3 adds the failed-read notice that DEC-020 call 36 already gives. Rule 5 is not changed: rule 3 says which times hold under it. PRD-001 stays approved with exactly these lines if you say yes.

Amber, rules, rule 3, fourth sentence (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
and a choice set then is kept, the office is told so, and it applies from the next busy time (PRD-001 D25)
```

After:

```text
a feed that cannot be read included (rule 6), and a choice set then is kept, the office is told so, and it applies from the next busy time: to every busy time but those that held the departure closed when it was set, whether a read brings it or an edit moves the departure over it, so only those hold it under rule 5 (PRD-001 D25)
```

Amber, who may change it, row 3, last cell (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
the choice is kept, and the office also sees "Your choice is saved: from the next busy time on, this departure stays open." (PRD-001 D25) |
```

After:

```text
the choice is kept, and the office also sees "Your choice is saved: from the next busy time on, this departure stays open."; while the feed cannot be read, the failed-read notice shows beside rule 5's words, as DEC-020 call 36 has it (PRD-001 D25) |
```

Amber, decisions, D25 heading (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
**PRD-001 D25 · A "keep open" choice the office sets while a busy time holds the departure closed is kept, and the office is told it applies from the next busy time.**
```

After:

```text
**PRD-001 D25 · A "keep open" choice the office sets while a busy time holds the departure closed is kept, and the office is told it applies from the next busy time.: the busy times that held the departure closed when it was set keep it closed while the feed still reads busy, a feed that cannot be read included, and every other busy time is judged as the office chose, whether a read brings it or an edit moves the departure over it.**
```

Amber, decisions, D25 Who and when (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
Who and when: Sam Rivera, 2026-12-21, grill session 2, G25, who and where, rule 3 and row 3.
```

After:

```text
Who and when: Sam Rivera, 2026-12-21, grill session 2, G25, who and where, rule 3 and row 3. Widened in grill session 9, G71, states and timing, rules 2, 3, 5 and 6, from the source checks of STORY-006, STORY-007 and STORY-021 in RUN-2026-12-22-22: which busy times the choice covers, after a read, a removal or an edit.
```

Amber, change log, new top line (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22 · Rule 3, row 3 and Decision D25: a keep open set while a busy time holds the departure closed covers every busy time but those that held it then, which keep it closed while the feed still reads busy, a broken feed included, whether a read brings another time or an edit moves the departure over one; row 3 shows the failed-read notice beside rule 5's words while the feed cannot be read. Grill session 9, G71, from the source checks of STORY-006, STORY-007 and STORY-021 in RUN-2026-12-22-22. Drafted in RUN-2026-12-22-26, as an amend-approved-artifact, on Sam Rivera's yes.

```

#### S9-4. DEC-028 amended for G71

From: G71, on A; step 7: a widening amends the file.

Only if you answer A to G71. A widens DEC-028's call to say which busy times the choice covers, and reverses nothing, so the file is amended, with a change log line, and goes back to graded none. Its confidence stays low (0.4), under DEC-003 (0.4). Your answer is quoted at the apply.

Decision (`decisions/DEC-028-keep-open-kept-and-office-told.md`):

Before:

```text
When a busy time has closed an outfitter departure and the office sets it to "keep open" while the feed still reads busy, the departure stays closed (rule 5), the choice is kept, and the office is told it applies from the next busy time.
```

After:

```text
When a busy time has closed an outfitter departure and the office sets it to "keep open" while the feed still reads busy, the departure stays closed (rule 5), the choice is kept, and the office is told it applies from the next busy time. The busy times that held the departure closed when the choice was set keep it closed while the feed still reads busy, a feed that cannot be read included (rule 6); every other busy time is judged as the office chose, whether a read brings it or an edit moves the departure over it.
```

Decided by (`decisions/DEC-028-keep-open-kept-and-office-told.md`):

Before:

```text
Decided by Sam Rivera, 2026-12-21, in grill session 2, G25, who and where. Carried in PRD-001 D25, rule 3 and row 3 of who may change it.
```

After:

```text
Decided by Sam Rivera, 2026-12-21, in grill session 2, G25, who and where. Carried in PRD-001 D25, rule 3 and row 3 of who may change it. Widened by Sam Rivera, 2026-12-22, in grill session 9, G71, states and timing, from the source checks of STORY-006, STORY-007 and STORY-021 in RUN-2026-12-22-22.
```

The choice (`decisions/DEC-028-keep-open-kept-and-office-told.md`):

Before:

```text
Option C. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-20-25/grill-transcript.md`: "C." [E: Sam Rivera, 2026-12-21]
```

After:

```text
Option C. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-20-25/grill-transcript.md`: "C." [E: Sam Rivera, 2026-12-21]

At G71, option A, which busy times the choice covers. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-22-26/sam-review.md`: "<Sam Rivera's answer to G71, word for word>" [E: Sam Rivera, 2026-12-22]
```

Output contract, Trade-off (`decisions/DEC-028-keep-open-kept-and-office-told.md`):

Before:

```text
| Trade-off | One new line on the office's screen, and rule 3, row 3 and one approved story change. [I] |
```

After:

```text
| Trade-off | One new line on the office's screen, and rule 3, row 3 and one approved story change. [I] Since G71, a departure the choice covers can open while a busy time sits over it in another feed, which is what keep open means for a shared departure. [I] |
```

Frontmatter, `sources` (`decisions/DEC-028-keep-open-kept-and-office-told.md`):

Before:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, factory/runs/RUN-2026-12-20-25/grill-transcript.md, factory/runs/RUN-2026-12-20-25/questions.md]
```

After:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, factory/runs/RUN-2026-12-20-25/grill-transcript.md, factory/runs/RUN-2026-12-20-25/questions.md, factory/runs/RUN-2026-12-22-26/grill-transcript.md, factory/runs/RUN-2026-12-22-26/sam-review.md]
```

Frontmatter, `graded` (`decisions/DEC-028-keep-open-kept-and-office-told.md`):

Before:

```text
graded: pass
```

After:

```text
graded: none
```

Frontmatter, `updated` (`decisions/DEC-028-keep-open-kept-and-office-told.md`):

Before:

```text
updated: 2026-12-21
```

After:

```text
updated: 2026-12-22
```

Frontmatter, `evidence` (`decisions/DEC-028-keep-open-kept-and-office-told.md`):

Before:

```text
evidence: 0.36
```

After:

```text
evidence: 0.38
```

Change log, new top line (`decisions/DEC-028-keep-open-kept-and-office-told.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22: Decision, Decided by, The choice and Trade-off: the busy times that held the departure closed when the choice was set keep it closed, a broken feed included, and every other busy time is judged as the office chose, after a read or an edit (PRD-001 D25), from PRD-001's grill session 9, G71, and the source checks of STORY-006, STORY-007 and STORY-021, drafted in RUN-2026-12-22-26, on Sam Rivera's yes; `sources` gains the session's transcript and Sam Rivera's answer. Graded none until its re-grade.

```

#### S9-5. The track record: DEC-028's and DEC-006's amended calls

From: step 7 and the track record rule: a root decision amended on a later day gets a new row.

DEC-028 was decided on 2026-12-21 and DEC-006 on 2026-12-20, so each amended call gets a new row of this date, after the last row; the earlier rows stay as they were called. Each row goes in only on A to its question. The last row is read again before the apply.

A new last row, DEC-028 (on A to G71) (`record/track-record.md`):

Before:

```text
| 2026-12-22 | verify-before-send | DEC-055, DEC-057, PRD-001, PRD-001-grill, RISK-001 and the track record | Fail at grill (session 8): one major (G68 was asked and taken but sits in no entry of PRD-001's Decisions section; the record gives it no decision number) and four minors (G69 and G70 carry the outcome "decided", outside the record's set; the record leaves out the lens walk over G69 and G70 and what they hand on; DEC-055's Options table lacks G67's options, so "My answer: A." reads as the opposite call; DEC-057 cites a round file this grade may not read); done-when met, every quote word for word, every applied edit matched to a draft and Sam Rivera's changes, 4 evidence shares confirmed | high | 2026-12-23 | open | RUN-2026-12-22-25 |
```

After:

```text
| 2026-12-22 | verify-before-send | DEC-055, DEC-057, PRD-001, PRD-001-grill, RISK-001 and the track record | Fail at grill (session 8): one major (G68 was asked and taken but sits in no entry of PRD-001's Decisions section; the record gives it no decision number) and four minors (G69 and G70 carry the outcome "decided", outside the record's set; the record leaves out the lens walk over G69 and G70 and what they hand on; DEC-055's Options table lacks G67's options, so "My answer: A." reads as the opposite call; DEC-057 cites a round file this grade may not read); done-when met, every quote word for word, every applied edit matched to a draft and Sam Rivera's changes, 4 evidence shares confirmed | high | 2026-12-23 | open | RUN-2026-12-22-25 |
| 2026-12-22 | grill-me | DEC-028 | "Keep open" set by the office on a closed departure is kept and applies from the next busy time: the busy times that held it closed then keep it closed while the feed still reads busy, a broken feed included, and every other busy time is judged as the office chose, after a read or an edit | low (0.4) | 2027-06-30 | open | RUN-2026-12-22-26; PRD-001 D25 as widened, grill session 9, G71; replaces the DEC-028 row of 2026-12-21 |
```

A new last row, DEC-006 (on A to G72) (`record/track-record.md`):

Before:

```text
| 2026-12-22 | grill-me | DEC-028 | "Keep open" set by the office on a closed departure is kept and applies from the next busy time: the busy times that held it closed then keep it closed while the feed still reads busy, a broken feed included, and every other busy time is judged as the office chose, after a read or an edit | low (0.4) | 2027-06-30 | open | RUN-2026-12-22-26; PRD-001 D25 as widened, grill session 9, G71; replaces the DEC-028 row of 2026-12-21 |
```

After:

```text
| 2026-12-22 | grill-me | DEC-028 | "Keep open" set by the office on a closed departure is kept and applies from the next busy time: the busy times that held it closed then keep it closed while the feed still reads busy, a broken feed included, and every other busy time is judged as the office chose, after a read or an edit | low (0.4) | 2027-06-30 | open | RUN-2026-12-22-26; PRD-001 D25 as widened, grill session 9, G71; replaces the DEC-028 row of 2026-12-21 |
| 2026-12-22 | grill-me | DEC-006 | On an outfitter account, no feed is read until the office has seen its undecided departures; checking a link as it is connected, which keeps nothing and closes nothing, is not a read | 0.5 | 2027-06-30 | open | RUN-2026-12-22-26; PRD-001 D5 as narrowed, grill session 9, G72; replaces the DEC-006 row of 2026-12-20 |
```

#### S9-6. Amber: PRD-001: G72, checking a link is not a read

From: G72, on A; the source check of STORY-009.

Only if you answer A to G72. Scope's refusal and rule 10 each say that a check as the link is connected keeps nothing and closes nothing, so it is not a read; D5 says so too. PRD-001 stays approved with exactly these lines if you say yes.

Amber, scope, Connect a feed (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
A link that cannot be read is refused at once, with the reason, and nothing is saved.
```

After:

```text
A link that cannot be read is refused at once, with the reason, and nothing is saved; checking a link this way fetches it once, keeps nothing from it and closes nothing, so on an outfitter account it is not a read under rule 10 (PRD-001 D5).
```

Amber, rules, rule 10, first sentence (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
10. On an outfitter account, no feed is read until the office has seen the list of departures it has not chosen for.
```

After:

```text
10. On an outfitter account, no feed is read until the office has seen the list of departures it has not chosen for; checking a link as it is connected, which keeps nothing and closes nothing, is not a read (Scope, Connect a feed; PRD-001 D5).
```

Amber, decisions, D5 heading (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
**PRD-001 D5 · On an outfitter account, the office is shown its undecided departures when any feed is first connected, and no feed is read until it has seen them.**
```

After:

```text
**PRD-001 D5 · On an outfitter account, the office is shown its undecided departures when any feed is first connected, and no feed is read until it has seen them; checking a link as it is connected, which keeps nothing and closes nothing, is not a read.**
```

Amber, decisions, D5 Who and when (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
Who and when: Sam Rivera, 2026-12-20, grill session 1, G5, states and timing. Extends D3. The office is reminded after two working days, and the pilot records how long offices take, because a slow office leaves a guide unprotected.
```

After:

```text
Who and when: Sam Rivera, 2026-12-20, grill session 1, G5, states and timing. Extends D3. The office is reminded after two working days, and the pilot records how long offices take, because a slow office leaves a guide unprotected. Narrowed in grill session 9, G72, states and timing, rule 10 and Scope, Connect a feed, from the source check of STORY-009 in RUN-2026-12-22-22: a link is checked as it is connected, so one that cannot be read is refused at once, as Scope reads.
```

Amber, change log, new top line (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22 · Scope (Connect a feed), rule 10 and Decision D5: checking a link as it is connected, which keeps nothing and closes nothing, is not a read, so an outfitter's link that cannot be read is refused at once, before the office has seen its list. Grill session 9, G72, from the source check of STORY-009 in RUN-2026-12-22-22. Drafted in RUN-2026-12-22-26, as an amend-approved-artifact, on Sam Rivera's yes.

```

#### S9-7. DEC-006 amended for G72

From: G72, on A; step 7: a narrowing amends the file.

Only if you answer A to G72. A narrows what DEC-006 calls a read, and reverses nothing, so the file is amended, with a change log line, and goes back to graded none. Its confidence stays medium (0.5). Your answer is quoted at the apply.

Decision (`decisions/DEC-006-no-read-before-office-list.md`):

Before:

```text
On an outfitter account, the office is shown its undecided departures when any feed on the account is first connected, and no feed is read until it has seen them.
```

After:

```text
On an outfitter account, the office is shown its undecided departures when any feed on the account is first connected, and no feed is read until it has seen them. Checking a link as it is connected, which fetches it once, keeps nothing from it and closes nothing, is not a read, so a link that cannot be read is refused at once.
```

Decided by (`decisions/DEC-006-no-read-before-office-list.md`):

Before:

```text
Decided by Sam Rivera, 2026-12-20, in grill session 1, G5, states and timing. Carried in PRD-001 D5, rule 10, Scope (choose per departure for an outfitter) and the last row but one of Goals and success metrics.
```

After:

```text
Decided by Sam Rivera, 2026-12-20, in grill session 1, G5, states and timing. Carried in PRD-001 D5, rule 10, Scope (choose per departure for an outfitter) and the last row but one of Goals and success metrics. Narrowed by Sam Rivera, 2026-12-22, in grill session 9, G72, states and timing, from the source check of STORY-009 in RUN-2026-12-22-22; carried also in Scope, Connect a feed.
```

Context, a new last line (`decisions/DEC-006-no-read-before-office-list.md`):

Before:

```text
- A guide's own feed can be connected before the company feed, and reading it at once would close shared departures the office never saw. [I]
```

After:

```text
- A guide's own feed can be connected before the company feed, and reading it at once would close shared departures the office never saw. [I]
- Scope reads: "A link that cannot be read is refused at once, with the reason, and nothing is saved." [E: prds/PRD-001-guide-calendar-sync.md] Refusing an outfitter's link at once needs a check before the office has seen its list. [I]
```

Output contract, Trade-off (`decisions/DEC-006-no-read-before-office-list.md`):

Before:

```text
| Trade-off | A guide on an outfitter account is unprotected until the office has looked at the list. [I] |
```

After:

```text
| Trade-off | A guide on an outfitter account is unprotected until the office has looked at the list. [I] Since G72, each link is fetched once as it is connected, before the office looks, and nothing from it is kept. [I] |
```

The choice (`decisions/DEC-006-no-read-before-office-list.md`):

Before:

```text
Option A. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-20-6/grill-transcript.md`: "... G5: A. The office is shown its undecided departures when any feed on the account is first connected, and a guide's calendar is read only after the office has seen that list. Give the office a reminder after two working days, and record how long offices take in the pilot, because a slow office leaves a guide unprotected." [E: Sam Rivera, 2026-12-20]
```

After:

```text
Option A. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-20-6/grill-transcript.md`: "... G5: A. The office is shown its undecided departures when any feed on the account is first connected, and a guide's calendar is read only after the office has seen that list. Give the office a reminder after two working days, and record how long offices take in the pilot, because a slow office leaves a guide unprotected." [E: Sam Rivera, 2026-12-20]

At G72, option A, a check as a link is connected is not a read. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-22-26/sam-review.md`: "<Sam Rivera's answer to G72, word for word>" [E: Sam Rivera, 2026-12-22]
```

Frontmatter, `sources` (`decisions/DEC-006-no-read-before-office-list.md`):

Before:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, factory/runs/RUN-2026-12-20-6/grill-transcript.md, factory/runs/RUN-2026-12-20-6/pending-changes.md]
```

After:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, factory/runs/RUN-2026-12-20-6/grill-transcript.md, factory/runs/RUN-2026-12-20-6/pending-changes.md, factory/runs/RUN-2026-12-22-26/grill-transcript.md, factory/runs/RUN-2026-12-22-26/sam-review.md]
```

Frontmatter, `graded` (`decisions/DEC-006-no-read-before-office-list.md`):

Before:

```text
graded: pass
```

After:

```text
graded: none
```

Frontmatter, `updated` (`decisions/DEC-006-no-read-before-office-list.md`):

Before:

```text
updated: 2026-12-20
```

After:

```text
updated: 2026-12-22
```

Frontmatter, `evidence` (`decisions/DEC-006-no-read-before-office-list.md`):

Before:

```text
evidence: 0.33
```

After:

```text
evidence: 0.38
```

Change log, new top line (`decisions/DEC-006-no-read-before-office-list.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22: Decision, Decided by, Context and Trade-off: checking a link as it is connected, which keeps nothing and closes nothing, is not a read, so a link that cannot be read is refused at once (PRD-001 D5), from PRD-001's grill session 9, G72, and the source check of STORY-009, drafted in RUN-2026-12-22-26, on Sam Rivera's yes; `sources` gains the session's transcript and Sam Rivera's answer. Graded none until its re-grade.

```

#### S9-8. Amber: PRD-001: G73, the words over a hand close

From: G73, on A; the source check of STORY-014.

Only if you answer A to G73. Rule 5 gains one sentence with the two lines, and D60 records it, as a decision that is not a root decision. PRD-001 stays approved with exactly these lines if you say yes.

Amber, rules, rule 5, a new last sentence (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
The office sees: "This time is busy in the guide's connected calendar. Ask the guide to clear the busy time in their calendar, and Waypoint opens the departure at the next read." The departure stays closed.
```

After:

```text
The office sees: "This time is busy in the guide's connected calendar. Ask the guide to clear the busy time in their calendar, and Waypoint opens the departure at the next read." The departure stays closed. On an outfitter departure also closed by hand (rule 13), the guide whose calendar holds the time also sees "It is also closed by hand, so it stays closed after that read until your office reopens it." and the office also sees "It is also closed by hand, so it stays closed after that read until you reopen it." (PRD-001 D60)
```

Amber, decisions, D60 (new, after D59) (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
Status: held. Root decision: `decisions/DEC-057-waypoint-raises-supports-alerts-after-a-leaving.md`.
```

After:

```text
Status: held. Root decision: `decisions/DEC-057-waypoint-raises-supports-alerts-after-a-leaving.md`.

**PRD-001 D60 · On an outfitter departure closed both by hand and by a busy time still in the feed, rule 5's words show to the guide whose calendar holds the time and to the office, each followed by a line saying the hand close keeps it closed after that read until the office reopens it.**
Why: rule 5's words say Waypoint opens the departure at the next read, and after that read only the office reopens a departure closed by hand (rule 13; DEC-020 call 9), so the words alone promise what the read does not do. [I]
Who and when: Sam Rivera, 2026-12-22, grill session 9, G73, words and measure, rule 5, rule 13 and rows 4 and 10, from the source check of STORY-014 in RUN-2026-12-22-22. A solo guide's words stay as DEC-020 call 2 set them, and any other guide sees row 10's words, as calls 20 and 35 set them.
Turned down: rule 5's words alone, as call 2 has them for a solo guide (they promise an opening the read does not make); row 10's words to the guide whose calendar holds the time (they do not say the time is busy).
Status: held. Not a root decision: words on a case rule 13 and DEC-020 call 9 already decide; it changes no money, safety or personal data rule.
```

Amber, change log, new top line (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22 · Rule 5 and Decision D60 (new): on an outfitter departure also closed by hand, the guide whose calendar holds the time and the office each see a line after rule 5's words saying the hand close keeps it closed after that read until the office reopens it. Grill session 9, G73, from the source check of STORY-014 in RUN-2026-12-22-22. Drafted in RUN-2026-12-22-26, as an amend-approved-artifact, on Sam Rivera's yes.

```

#### S9-9. Amber: PRD-001: G74, a held seat on a hand close goes to Q16

From: G74, on A; the source check of STORY-015.

Only if you answer A to G74. Scope's line on travellers says D21 holds for a busy close whatever today's hand close does, D21's assumption gets its question, and Q16 asks the engineering lead, after the last row. DEC-024 is not changed: its call and its Trade-off already leave a hand close to today's behaviour. PRD-001 stays approved with exactly these lines if you say yes.

Amber, scope, Travellers see seats, not sync (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
- **Travellers see seats, not sync.** A seat closed by a busy time shows to travellers exactly as a seat closed by hand.
```

After:

```text
- **Travellers see seats, not sync.** A seat closed by a busy time shows to travellers exactly as a seat closed by hand. Paying for a seat held before a busy time's close is refused as rule 4 says (PRD-001 D21), whatever today's behaviour is for a seat held before a close by hand, which the engineering lead states (open: Q16).
```

Amber, decisions, D21 Who and when (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
A hold on a departure closed by hand was not asked about; it is assumed to follow today's behaviour. [A]
```

After:

```text
A hold on a departure closed by hand was not asked about; it is assumed to follow today's behaviour. [A] Asked in grill session 9, G74, from the source check of STORY-015 in RUN-2026-12-22-22: D21 holds for a busy close whatever today's behaviour is, and today's behaviour is asked of the engineering lead as Q16.
```

Amber, open questions, Q16 (new, after Q15) (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
| Q15 | Where does a traveller's balance sit between its charge and the payout: in the client money account, as deposits do, or elsewhere? | Rule 17's support step on a balance after a leaving (PRD-001 D43); if the balance sits outside client money, the step is not enough, the balance on a departure closed under rule 11 is held in the payment flow before any pilot, and the strategy's money rule and its licence assumption come back to Sam Rivera (PRD-001-grill, G44); the glossary's Balance row | Sam Rivera, through the finance lead | 2027-02-26, before any pilot | low (0.4): the glossary says when the balance is charged and nothing of where it sits |
```

After:

```text
| Q15 | Where does a traveller's balance sit between its charge and the payout: in the client money account, as deposits do, or elsewhere? | Rule 17's support step on a balance after a leaving (PRD-001 D43); if the balance sits outside client money, the step is not enough, the balance on a departure closed under rule 11 is held in the payment flow before any pilot, and the strategy's money rule and its licence assumption come back to Sam Rivera (PRD-001-grill, G44); the glossary's Balance row | Sam Rivera, through the finance lead | 2027-02-26, before any pilot | low (0.4): the glossary says when the balance is charged and nothing of where it sits |
| Q16 | What does Waypoint do today with a seat held before the guide closes its departure by hand: can the traveller still pay for it, or is payment refused? | STORY-015's lines on a held seat on a departure closed by hand (Scope, Travellers see seats, not sync; PRD-001 D21) | Sam Rivera, through the engineering lead | 2027-02-26, before any build | low (0.4): no file says what today's behaviour is |
```

Amber, change log, new top line (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22 · Scope (Travellers see seats, not sync), Decision D21 and Open questions (Q16, new): paying for a seat held before a busy close is refused as rule 4 says, whatever today's behaviour is for a hand close, which the engineering lead states by 2027-02-26 (Q16). Grill session 9, G74, from the source check of STORY-015 in RUN-2026-12-22-22. Drafted in RUN-2026-12-22-26, as an amend-approved-artifact, on Sam Rivera's yes.

```

#### S9-10. Amber: PRD-001: G75, the told mark holds date and time

From: G75, on A; the source check of STORY-023.

Only if you answer A to G75. Rule 17's two marks say date and time, its fourth sentence keeps the week counted by the mark's date, and D61 records it, as a decision that is not a root decision. PRD-001 stays approved with exactly these lines if you say yes.

Amber, rules, rule 17, first sentence, the booking's mark (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
marking the booking as told on its list, with the date, each time (PRD-001 D38, D44)
```

After:

```text
marking the booking as told on its list, with the date and time, each time (PRD-001 D38, D44)
```

Amber, rules, rule 17, first sentence, the held seat's mark (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
and marks the held seat as told, with the date, a mark
```

After:

```text
and marks the held seat as told, with the date and time, a mark
```

Amber, rules, rule 17, fourth sentence (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
support reads a booking whose mark is older than the naming as not told of the new guide
```

After:

```text
support reads a booking whose mark, by its time, is older than the naming as not told of the new guide
```

Amber, decisions, D61 (new, after D60) (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
Status: held. Not a root decision: words on a case rule 13 and DEC-020 call 9 already decide; it changes no money, safety or personal data rule.
```

After:

```text
Status: held. Not a root decision: words on a case rule 13 and DEC-020 call 9 already decide; it changes no money, safety or personal data rule.

**PRD-001 D61 · Each told mark on the office's list holds the date and time of the telling, and the naming of a guide keeps its time, so support can see whether a traveller was told before or after the naming; the week to cancel still counts from the mark's date, as rule 17 has it.**
Why: a mark that holds only a date cannot show whether a traveller told on the day of the naming was told of the new guide, so support cannot read it as D49 asks. [I] Counting the week by date, as now, leaves D49's refund window as it was decided. [I]
Who and when: Sam Rivera, 2026-12-22, grill session 9, G75, states and timing, rule 17, D44, D49 and D56, from the source check of STORY-023 in RUN-2026-12-22-22.
Turned down: the date only, with a mark on the naming's day read as older than the naming, so support tells those travellers again (a second telling for some who were told of the new guide); the week counted from the mark's time (it shortens a traveller's refund window by hours, a money change for no gain).
Status: held. Not a root decision: it sets what a told mark records, and changes no money rule, as the week still counts by date.
```

Amber, change log, new top line (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22 · Rule 17 and Decision D61 (new): each told mark holds the date and time of the telling, support reads a mark older than the naming by its time, and the week to cancel still counts from the mark's date. Grill session 9, G75, from the source check of STORY-023 in RUN-2026-12-22-22. Drafted in RUN-2026-12-22-26, as an amend-approved-artifact, on Sam Rivera's yes.

```

#### S9-11. Amber: PRD-001: Related names the amended decisions, and the evidence share

From: step 7; the answers as recommended.

Related says DEC-006 and DEC-028 wait for their re-grade, if G71 and G72 are answered A. The evidence share is recounted once, after every PRD edit. PRD-001 stays approved with exactly these lines if you say yes.

Amber, related, grill record line (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
- Grill record: [PRD-001-grill](PRD-001-grill.md), with root decisions DEC-003 to DEC-019, DEC-021 to DEC-032 and DEC-034 to DEC-057 in `decisions/`, each graded pass but DEC-055, amended in grill session 8 and waiting for its re-grade, and DEC-057, new in grill session 8 and waiting for its grade, DEC-010 superseded by DEC-014
```

After:

```text
- Grill record: [PRD-001-grill](PRD-001-grill.md), with root decisions DEC-003 to DEC-019, DEC-021 to DEC-032 and DEC-034 to DEC-057 in `decisions/`, each graded pass but DEC-055, amended in grill session 8 and waiting for its re-grade, and DEC-057, new in grill session 8 and waiting for its grade, DEC-006 and DEC-028, amended in grill session 9 and waiting for their re-grade, DEC-010 superseded by DEC-014
```

Amber, frontmatter, `evidence` (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
evidence: 0.50
```

After:

```text
evidence: 0.49
```

Amber, change log, new top line (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22 · Related and the evidence share: Related names DEC-006 and DEC-028 as amended in grill session 9 and waiting for their re-grade. The evidence share is recounted after grill session 9's edits: 123 cited, 116 inferred and 11 assumed, 0.49. Drafted in RUN-2026-12-22-26, as an amend-approved-artifact, on Sam Rivera's yes.

```

#### S9-12. RISK-001: the header and baseline name session 9

From: step 7: a PRD change re-reads the register.

Session 9 changes PRD-001, so the header and baseline name sessions 2 to 9 and D18 to D61. No control changes: F12's control and line 29 say a keep open applies from the next busy time, which G71 keeps; R13, R14 and R19 stay true; no risk names a told mark's precision or a hand-closed hold.

Header, Subject (`prds/RISK-001-guide-calendar-sync.md`):

Before:

```text
- **Subject:** PRD-001, "Guide calendar sync, a read of busy and free times", at approved, updated 2026-12-22, graded pass, after grill sessions 2 to 8 (PRD-001 D18 to D59). [E: prds/PRD-001-guide-calendar-sync.md] The first draft read PRD-001 at approved, updated 2026-12-20, graded pass, with rules 1 to 14 and D1 to D17, as PRD-001's change log shows. [E: prds/PRD-001-guide-calendar-sync.md] The lenses rated R1 to R19 and read F1 to F16 on that version, in RUN-2026-12-20-22. R1 to R3's controls and R9 were read again after session 2, in RUN-2026-12-20-25 and RUN-2026-12-21-11, and every row and flow was read again on PRD-001 as it stands in RUN-2026-12-21-14; F17 to F19, which sessions 2 and 3 added, and F8 as rule 15 sets it were read in RUN-2026-12-21-14 by money, legal and risk, operations and safety, each apart from the others, and their returns gave R20 to R37 and one change to R2. This is the first register on it; PRD-001's own Risks section stood in until now, and its one register row (the data protection review, Q2) is R9 here. Every row and flow that rested on grill session 4 was read again on its answers in RUN-2026-12-21-15, which named the controls session 4 chose. The risk cells of R2, R10, R20 to R22, R25 to R28, R32, R35 and R38 to R41 say what holds with those controls in place (PRD-001 D34 to D49), while each row's likelihood and impact, with the reasons beside them, stay as the lenses rated them in RUN-2026-12-21-14, before session 4, for the register's next review.
```

After:

```text
- **Subject:** PRD-001, "Guide calendar sync, a read of busy and free times", at approved, updated 2026-12-22, graded pass, after grill sessions 2 to 9 (PRD-001 D18 to D61). [E: prds/PRD-001-guide-calendar-sync.md] The first draft read PRD-001 at approved, updated 2026-12-20, graded pass, with rules 1 to 14 and D1 to D17, as PRD-001's change log shows. [E: prds/PRD-001-guide-calendar-sync.md] The lenses rated R1 to R19 and read F1 to F16 on that version, in RUN-2026-12-20-22. R1 to R3's controls and R9 were read again after session 2, in RUN-2026-12-20-25 and RUN-2026-12-21-11, and every row and flow was read again on PRD-001 as it stands in RUN-2026-12-21-14; F17 to F19, which sessions 2 and 3 added, and F8 as rule 15 sets it were read in RUN-2026-12-21-14 by money, legal and risk, operations and safety, each apart from the others, and their returns gave R20 to R37 and one change to R2. This is the first register on it; PRD-001's own Risks section stood in until now, and its one register row (the data protection review, Q2) is R9 here. Every row and flow that rested on grill session 4 was read again on its answers in RUN-2026-12-21-15, which named the controls session 4 chose. The risk cells of R2, R10, R20 to R22, R25 to R28, R32, R35 and R38 to R41 say what holds with those controls in place (PRD-001 D34 to D49), while each row's likelihood and impact, with the reasons beside them, stay as the lenses rated them in RUN-2026-12-21-14, before session 4, for the register's next review.
```

Output contract, Baseline (`prds/RISK-001-guide-calendar-sync.md`):

Before:

```text
| Baseline | PRD-001 at approved, updated 2026-12-22, graded pass, after grill sessions 2 to 8, with the controls in the header, R2's and R22's not in place until Q11. [E: prds/PRD-001-guide-calendar-sync.md] The first draft's baseline was PRD-001 at approved, updated 2026-12-20, graded pass. [E: prds/PRD-001-guide-calendar-sync.md] Double-bookings were 230 of 8,337 bookings in the last four weeks of the funnel export, about 2.8%, the rate the read sets out to cut. [E: signals/2026-11-30-booking-funnel.csv] |
```

After:

```text
| Baseline | PRD-001 at approved, updated 2026-12-22, graded pass, after grill sessions 2 to 9, with the controls in the header, R2's and R22's not in place until Q11. [E: prds/PRD-001-guide-calendar-sync.md] The first draft's baseline was PRD-001 at approved, updated 2026-12-20, graded pass. [E: prds/PRD-001-guide-calendar-sync.md] Double-bookings were 230 of 8,337 bookings in the last four weeks of the funnel export, about 2.8%, the rate the read sets out to cut. [E: signals/2026-11-30-booking-funnel.csv] |
```

Change log, new top line (`prds/RISK-001-guide-calendar-sync.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22 · Grill session 9 (RUN-2026-12-22-26), G71 to G75 and the two settled conflicts, on Sam Rivera's yes: the header and the baseline name PRD-001 at approved after grill sessions 2 to 9 (D18 to D61); no control changes, as F12's keep open still applies from the next busy time and no risk names a told mark's precision or a hand-closed hold. Risk, likelihood and impact words stay as the lenses rated them, for the next review.

```

#### S9-13. Session 9 in the grill record

From: step 6.

Session 9 goes after session 8, drafted on the recommended answers. An answer other than A redrafts that question's lines in a second round. `sources` gains the session's transcript, round and answers.

Session 9, appended after the last line (`prds/PRD-001-grill.md`):

Before:

```text
Sam Rivera, 2026-12-22, having read session 8 top to bottom on the real file: "I've read session 8 as it now stands, both rounds and my changes included. G67 is recorded with my answer from RUN-2026-12-22-21, A, and G68 with my answer, A. G69 and G70 are recorded with my answers on STORY-024 and STORY-018: Waypoint raises both of support's alerts, and the office's message takes my words. D57, rule 14's lines, D59 and D48 carry them in PRD-001 in the words I said yes to. DEC-055 holds D57 as amended until its re-grade, and DEC-057 holds D59 at draft until its grade. MOD-001's walk and the story lines were left to their own stations, as the record says. Every line is true to the files. I confirm it as a true record of the session." [E: Sam Rivera, 2026-12-22]
```

After:

```text
Sam Rivera, 2026-12-22, having read session 8 top to bottom on the real file: "I've read session 8 as it now stands, both rounds and my changes included. G67 is recorded with my answer from RUN-2026-12-22-21, A, and G68 with my answer, A. G69 and G70 are recorded with my answers on STORY-024 and STORY-018: Waypoint raises both of support's alerts, and the office's message takes my words. D57, rule 14's lines, D59 and D48 carry them in PRD-001 in the words I said yes to. DEC-055 holds D57 as amended until its re-grade, and DEC-057 holds D59 at draft until its grade. MOD-001's walk and the story lines were left to their own stations, as the record says. Every line is true to the files. I confirm it as a true record of the session." [E: Sam Rivera, 2026-12-22]

## Session 9 · 2026-12-22

Mode: PRD · Subject: PRD-001 at approved, updated 2026-12-22, graded pass, on the nine places the story source checks in RUN-2026-12-22-22 found where PRD-001's own lines give opposite results · Answered by: Sam Rivera, in writing · Branches: 7 walked, 5 asked, 2 settled from earlier calls, none open · Gap lenses: rules 2 to 6, 10, 11, 13 and 17, D5, D21, D25, D46, D55 and D59 walked over two passes: the first settled six cases from sources, the second added nothing
Every turn, with each conflict word for word, each question's options, the floor it touches and the reasons, and the lens walk: `factory/runs/RUN-2026-12-22-26/grill-transcript.md`. The conflicts are quoted from the source checks of STORY-006, STORY-007, STORY-009, STORY-013, STORY-014, STORY-015, STORY-021, STORY-023 and STORY-024 in `factory/runs/RUN-2026-12-22-22/source-check/`. G71 to G75 were put to Sam Rivera in `factory/runs/RUN-2026-12-22-26/sam-round-1.md` and answered in `factory/runs/RUN-2026-12-22-26/sam-review.md`. Each change, before and after: `factory/runs/RUN-2026-12-22-26/drafts.md`.
Not settled here: Q16, today's behaviour for a seat held before a close by hand; DEC-006's and DEC-028's re-grades; MOD-001's walk of rules 3, 5 and 11 under D25 as widened, D55 as rule 11 now reads and D60, which the model station walks; and the story lines that quote the changed lines, which go to prd-to-stories.

### Questions
| G | Branch | Question | Recommended | Answer | Outcome | Decision |
|---|---|---|---|---|---|---|
| G71 | States and timing · rules 2, 3, 5 and 6, row 3, D25 · STORY-006, STORY-007, STORY-021 | When the office sets "keep open" while a busy time holds an outfitter departure closed, which busy times keep it closed after that, and which does the choice cover? | The busy times that held it then keep it closed, a broken feed included; every other busy time is judged as the office chose | A | taken | PRD-001 D25 widened; `decisions/DEC-028-keep-open-kept-and-office-told.md` amended |
| G72 | States and timing · rule 10, Scope (Connect a feed), D5 · STORY-009 | On an outfitter account, can Waypoint check a new link before the office has seen its list, so a link that cannot be read is refused at once? | Checking a link as it is connected keeps nothing and closes nothing, so it is not a read | A | taken | PRD-001 D5 narrowed; `decisions/DEC-006-no-read-before-office-list.md` amended |
| G73 | Words and measure · rule 5, rule 13, rows 4 and 10 · STORY-014 | On an outfitter departure closed both by hand and by a busy time still in the feed, what do the guide whose calendar holds the time and the office see? | Rule 5's words, then a line saying the hand close keeps it closed until the office reopens it | A | taken | PRD-001 D60 (new, not a root decision) |
| G74 | Edges · rule 4, Scope (Travellers see seats, not sync), D21 · STORY-015 | A seat held before a busy close cannot be paid for (D21). What if today's hand close lets a held seat be paid for? | D21 holds for a busy close; today's hand close is asked of the engineering lead as Q16 | A | taken | PRD-001 D21, Q16 (new) |
| G75 | States and timing · rule 17, D44, D49, D56 · STORY-023 | A told mark holds only the date. When a traveller is told and a guide is named on the same day, how does support know which came first? | The mark holds date and time; the week still counts by date | A | taken | PRD-001 D61 (new, not a root decision) |

### Decisions reached
- States and timing, rules 3, 5 and 6: a keep open set while a busy time holds an outfitter departure closed covers every busy time but those that held it then, which keep it closed while the feed still reads busy, a feed that cannot be read included; a read that brings another busy time, or an edit that moves the departure over one, is judged as the office chose (G71, PRD-001 D25; `decisions/DEC-028-keep-open-kept-and-office-told.md`, amended).
- States and timing, rule 10: checking a link as it is connected, which keeps nothing and closes nothing, is not a read, so an outfitter's link that cannot be read is refused at once (G72, PRD-001 D5; `decisions/DEC-006-no-read-before-office-list.md`, amended).
- Words and measure, rule 5: on an outfitter departure also closed by hand, the guide whose calendar holds the time and the office each see a line after rule 5's words saying the hand close keeps it closed after that read until the office reopens it (G73, PRD-001 D60).
- Edges, rule 4: paying for a seat held before a busy close is refused as D21 has it, whatever today's behaviour is for a hand close, which the engineering lead states as Q16 (G74, PRD-001 D21, Q16).
- States and timing, rule 17: each told mark holds the date and time of the telling, and the week to cancel runs from it (G75, PRD-001 D61).
- Settled by earlier calls, with no question: a seat held before a leaving's close is payable when the departure opens again, after another guide is named, as D55 reads, so rule 11 follows it (STORY-013); the seven-day step runs on any departure still closed under rule 11, with bookings or not, as G47 and D46 read, so rule 17 follows it (STORY-024).

### Calls made for the owner (provisional, veto welcome)
- The conflicts in STORY-006, STORY-007 and STORY-021 are one question, G71, since each turns on which busy times a keep open covers.
- G71 leaves rule 5's text as it is and says in rule 3 which busy times hold under it, so the stories that quote rule 5 keep their quote.
- G73's two lines are drafted words, for Sam Rivera to keep or change.
- D60 and D61 are not root decisions; G74 opens Q16 rather than settling today's behaviour, which no file states.

### Deferred, each with an owner
- Q16, today's behaviour for a seat held before a close by hand: Sam Rivera, through the engineering lead, by 2027-02-26.
- Carried without a question: PRD-001 Q1, Q2, Q3 and Q6 to Q15, each with its owner and date.

### Assumptions now on the record
- D21's assumption on a hold on a departure closed by hand now has a question, an owner and a date in Q16.

### Changes made to the PRD
- [x] S9-1, S9-2, S9-3, S9-6, S9-8, S9-9, S9-10 and S9-11 of `factory/runs/RUN-2026-12-22-26/drafts.md`: rules 3, 5, 10, 11 and 17, Scope, row 3, D5, D21, D25, D60, D61, Q16, Related, the change log and the evidence share. Applied on Sam Rivera's answers and yes to the exact lines in `factory/runs/RUN-2026-12-22-26/sam-review.md`, as an amend-approved-artifact, so PRD-001 stays approved.

### Sharpest remaining risk
G71 lets a departure the office keeps open open again while a busy time sits over it in another feed, so an office that sets keep open on a departure that is not shared gives up the read's protection on it from the next busy time, and the pilot's double-booking record would show it only after a sale. Confidence that D25 holds as widened: low (0.4), no higher than DEC-028 (0.4) or DEC-003 (0.4); the week-six ask of each pilot office in DEC-028's check date would lower it, or raise it no higher than those allow.

### Confirmation
Not yet given. Sam Rivera confirms session 9 after G71 to G75 are answered and the changes are applied, having read it top to bottom on the real file.
```

Frontmatter, `sources` (`prds/PRD-001-grill.md`):

Before:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, factory/runs/RUN-2026-12-20-6/grill-transcript.md, factory/runs/RUN-2026-12-20-7/grill-transcript.md, factory/runs/RUN-2026-12-20-25/grill-transcript.md, factory/runs/RUN-2026-12-21-11/grill-transcript.md, factory/runs/RUN-2026-12-21-15/grill-transcript.md, factory/runs/RUN-2026-12-22-8/sam-review.md, factory/runs/RUN-2026-12-22-9/grill-transcript.md, factory/runs/RUN-2026-12-22-13/sam-review.md, factory/runs/RUN-2026-12-22-15/grill-transcript.md, factory/runs/RUN-2026-12-22-21/sam-review.md, factory/runs/RUN-2026-12-22-23/grill-transcript.md, factory/runs/RUN-2026-12-22-22/sam-round-1.md, factory/runs/RUN-2026-12-22-22/sam-review.md]
```

After:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, factory/runs/RUN-2026-12-20-6/grill-transcript.md, factory/runs/RUN-2026-12-20-7/grill-transcript.md, factory/runs/RUN-2026-12-20-25/grill-transcript.md, factory/runs/RUN-2026-12-21-11/grill-transcript.md, factory/runs/RUN-2026-12-21-15/grill-transcript.md, factory/runs/RUN-2026-12-22-8/sam-review.md, factory/runs/RUN-2026-12-22-9/grill-transcript.md, factory/runs/RUN-2026-12-22-13/sam-review.md, factory/runs/RUN-2026-12-22-15/grill-transcript.md, factory/runs/RUN-2026-12-22-21/sam-review.md, factory/runs/RUN-2026-12-22-23/grill-transcript.md, factory/runs/RUN-2026-12-22-22/sam-round-1.md, factory/runs/RUN-2026-12-22-22/sam-review.md, factory/runs/RUN-2026-12-22-26/grill-transcript.md, factory/runs/RUN-2026-12-22-26/sam-review.md]
```

#### S9-14. Session 9's confirmation

From: step 8; asked last.

After every other item is applied, Sam Rivera reads session 9 top to bottom on the real file and confirms it in Sam Rivera's own words.

Grill record, session 9 Confirmation (after the apply) (`prds/PRD-001-grill.md`):

Before:

```text
Not yet given. Sam Rivera confirms session 9 after G71 to G75 are answered and the changes are applied, having read it top to bottom on the real file.
```

After:

```text
Sam Rivera, <date>, having read session 9 top to bottom on the real file: "<Sam Rivera's words>" [E: Sam Rivera, <date>]
```

## Not drafted here

- MOD-001: its walk of rules 3, 5 and 11 under D25 as widened, rule 11 as it now reads, D60 and D61 goes to the domain-model station, which owns the file. STORY-023's conflict cites MOD-001 P10, which runs a week from 16:00; D61 leaves the week counted by date, which the station checks.
- The stories: each quote of a changed line goes to prd-to-stories, listed in `audit.md`.
- The track-record rows of DEC-006 and DEC-028 at their re-grade, which the grader writes.

## Checks on the copy

Every item but S9-14 was applied in order to a copy of the real tree, with a stand-in for Sam Rivera's answers file so the drafted sources resolve, and `councils/` beside it. Each before matched once. [E: factory/runs/RUN-2026-12-22-26/drafts.md]

- `node scripts/check-workspace.mjs` on the copy: 11 problems. Three are session 8's G68, G69 and G70 rows, which the check's new rule fails and round 3 of RUN-2026-12-22-23 clears; session 9's rows G71 to G75 pass it. The other 8 are grade gates. PRD-001 cites DEC-006, DEC-028, DEC-055 and DEC-057, none graded pass, and each is built on by PRD-001. DEC-055's and DEC-057's are there today; DEC-006's and DEC-028's are new, as each goes back to graded none, and clear at their re-grades. [I]
- `--hedges` and `--movers` over the ten files this run writes or changes: none. `--stale`: one line, the RISK-001 header's before in `drafts.md`, which is meant to read as it did. [I]
- `--unlabelled` lists headings, frontmatter, before and after blocks and the record's own entry lines, of the same kind as session 8's run files and PRD-001's existing entries. [I]
- `check-set.mjs` on the stories: clean. [I]
- On the copy, PRD-001's evidence share moves from 0.50 to 0.49 (123 cited of 250); DEC-028's from 0.36 to 0.38, and DEC-006's from 0.33 to 0.38. [I]


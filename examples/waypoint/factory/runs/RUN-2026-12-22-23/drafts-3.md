---
id: RUN-2026-12-22-23-drafts-3
type: run
title: PRD-001 grill session 8 drafts, round 3, S8-15 to S8-21
status: draft
station: grill
owner: Sam Rivera
links: [RUN-2026-12-22-23-round-3, RUN-2026-12-22-23-transcript, RUN-2026-12-22-25-grade, PRD-001, PRD-001-grill, DEC-055, DEC-057]
sources: [factory/runs/RUN-2026-12-22-23/sam-round-3.md, factory/runs/RUN-2026-12-22-25/grader.md, factory/runs/RUN-2026-12-22-23/grill-transcript.md, factory/runs/RUN-2026-12-22-23/sam-review.md, factory/runs/RUN-2026-12-22-23/sam-review-2.md, prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, decisions/DEC-055-a-lift-that-waits-for-a-read-ends-uncounted.md, decisions/DEC-057-waypoint-raises-supports-alerts-after-a-leaving.md]
updated: 2026-12-22
graded: none
light: amber
---

# PRD-001 grill session 8 drafts, round 3, S8-15 to S8-21

The grade of session 8 in `factory/runs/RUN-2026-12-22-25/grader.md` failed it, red, with one major and four minors. Each item below fixes one finding: S8-15 and S8-16 finding 1, S8-17 finding 2, S8-18 finding 3, S8-19 finding 4 and S8-20 finding 5. S8-21, Sam Rivera's fresh confirmation, is asked last. S8-17 follows the grill record's rule as it now reads, which names the outcome `owner call`, so the line under the table that the grade offered is not drafted.

Edits, counted with `grep -c '^Before:$'` on this file: 20, in 4 files, no new file. Each before was matched once in its real file on 2026-12-22. S8-15 to S8-20 were applied in order to a copy of the real tree. Nothing is applied to the real files.

No decision's call changes, so nothing is superseded or amended in its call, no track-record row is added, and DEC-055 and DEC-057 stay graded none for their grades. RISK-001 is re-read and not changed: its header already names PRD-001 D18 to D59 after sessions 2 to 8.

| File | Items | Edits |
|---|---|---|
| `prds/PRD-001-guide-calendar-sync.md` | S8-15 | 2 |
| `prds/PRD-001-grill.md` | S8-16, S8-17, S8-18, S8-21 | 8 |
| `decisions/DEC-055-a-lift-that-waits-for-a-read-ends-uncounted.md` | S8-19 | 5 |
| `decisions/DEC-057-waypoint-raises-supports-alerts-after-a-leaving.md` | S8-20 | 5 |

## The items

#### S8-15. Amber: PRD-001: D57 records G68

From: the grade in RUN-2026-12-22-25, finding 1 (major).

G68 was answered and taken, but no entry in Decisions records it; D57's Who and when stops at G67. A sentence records G68 with your answer, as G66 is recorded in the same line. No rule changes: rule 14's tester line already carries G68. PRD-001 stays approved with exactly these lines if you say yes.

Amber, decisions, D57 Who and when, a new last sentence (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
And: "D57 needs its missing condition: it applies only while the departure is still clear of that time." [E: Sam Rivera, 2026-12-22]
Turned down:
```

After:

```text
And: "D57 needs its missing condition: it applies only while the departure is still clear of that time." [E: Sam Rivera, 2026-12-22] G68, raised in session 8's lens walk, words and measure, rule 14 and D57, gives rule 14's last tester line the case G67 counts, answered by Sam Rivera in writing in `factory/runs/RUN-2026-12-22-23/sam-review.md`, G68: "My answer: A." And: "My condition turns on this one case, so a tester should have a figure for it." [E: Sam Rivera, 2026-12-22]
Turned down:
```

Amber, change log, new top line (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22 · Decision D57: its Who and when records G68, rule 14's tester line for the case G67 counts, with Sam Rivera's answer, so every answer of grill session 8 is in Decisions. From the grade of session 8 in RUN-2026-12-22-25, finding 1. The evidence share is recounted: 124 cited, 113 inferred and 11 assumed, 0.50, as it was. Drafted in RUN-2026-12-22-23, round 3, as an amend-approved-artifact, on Sam Rivera's yes.

```

#### S8-16. Grill record: G68 names PRD-001 D57

From: the grade in RUN-2026-12-22-25, finding 1 (major), and the grill record's rule on the Decision column.

G68's row and its Decisions reached line end with D57, the decision S8-15 records it in. The workspace check now fails G68's row, which names no decision number; this clears it.

Session 8, Questions, G68 row (`prds/PRD-001-grill.md`):

Before:

```text
| A: yes, a clause after D57's tester line | A | taken | PRD-001 rule 14, the tester line on D57 |
```

After:

```text
| A: yes, a clause after D57's tester line | A | taken | PRD-001 D57 |
```

Session 8, Decisions reached, G68 line (`prds/PRD-001-grill.md`):

Before:

```text
finds the second count up by one at the first read that works (G68).
```

After:

```text
finds the second count up by one at the first read that works (G68, PRD-001 D57).
```

#### S8-17. Grill record: G69 and G70 read owner call

From: the grade in RUN-2026-12-22-25, finding 2, and the grill record's rule, which now names `owner call`.

prd-to-stories put G69 and G70 to you as owner calls, with no recommendation, so their outcome is `owner call`, which the grill record's rules now allow. No line under the table and no log-correction entry are needed, as the rule now names the outcome. The workspace check now fails both rows for "decided"; this clears them.

Session 8, Questions, G69 row (`prds/PRD-001-grill.md`):

Before:

```text
| none: an owner call | A: Waypoint raises both alerts | decided | PRD-001 D59 |
```

After:

```text
| none: an owner call | A: Waypoint raises both alerts | owner call | PRD-001 D59 |
```

Session 8, Questions, G70 row (`prds/PRD-001-grill.md`):

Before:

```text
| none: an owner call | the words, in D48 | decided | PRD-001 D48 |
```

After:

```text
| none: an owner call | the words, in D48 | owner call | PRD-001 D48 |
```

#### S8-18. Grill record: session 8 names its second lens walk

From: the grade in RUN-2026-12-22-25, finding 3.

The header names only the first walk, and Decisions reached lists only its cases. The second walk, over G69 and G70, settled four cases from sources, which go on the record; Not settled here gains the three things G69 and G70 hand on, as your review in `sam-review-2.md` names them.

Session 8, header, Gap lenses (`prds/PRD-001-grill.md`):

Before:

```text
Gap lenses: rule 14, D30, D31, D33, D50, D51, D57 and D58 walked over two passes: the first raised G68, the second added nothing
```

After:

```text
Gap lenses: rule 14, D30, D31, D33, D50, D51, D57 and D58 walked over two passes: the first raised G68, the second added nothing; rule 17, D43, D46 and D48 walked over G69 and G70 in one pass, which settled four cases from sources, and a second that added nothing
```

Session 8, Decisions reached, a new line after the first walk's settled cases (`prds/PRD-001-grill.md`):

Before:

```text
- Settled from sources in the lens walk, with no question: a time gone from the feed or shown free before the first read that works, with the departure still clear of it, ends the closure at that read as an edit's lift, uncounted (G66, MOD-001 step 23), as before; a departure moved back over a time still in the feed at that read stays closed and the closure goes on (step 22, D30), as before; a departure moved clear, back and clear again before that read is judged at that read as the last edit left it (rule 2, D50), so D57 ends the closure uncounted; a departure moved clear of one held busy time but onto another stays closed by that one (rule 2 lifts only the close of a time it no longer overlaps), so no read opens it and the closure goes on, to end as rule 14 reads; a time shown free, not gone, with the departure back over it ends the closure as G67's does; on a departure naming two pilot guides the closure joins each one's counts, with one mark (D51), and a switch's closure (D58) ends as any other; the condition reads only the departure's span and the busy time already held, so nothing new is stored, and rule 1, Scope, Q2 and DEC-002 criterion 4 stand; the Goals note on the tentative row and RISK-001's R17 control name closures an edit ends, which the condition leaves as they were.
```

After:

```text
- Settled from sources in the lens walk, with no question: a time gone from the feed or shown free before the first read that works, with the departure still clear of it, ends the closure at that read as an edit's lift, uncounted (G66, MOD-001 step 23), as before; a departure moved back over a time still in the feed at that read stays closed and the closure goes on (step 22, D30), as before; a departure moved clear, back and clear again before that read is judged at that read as the last edit left it (rule 2, D50), so D57 ends the closure uncounted; a departure moved clear of one held busy time but onto another stays closed by that one (rule 2 lifts only the close of a time it no longer overlaps), so no read opens it and the closure goes on, to end as rule 14 reads; a time shown free, not gone, with the departure back over it ends the closure as G67's does; on a departure naming two pilot guides the closure joins each one's counts, with one mark (D51), and a switch's closure (D58) ends as any other; the condition reads only the departure's span and the busy time already held, so nothing new is stored, and rule 1, Scope, Q2 and DEC-002 criterion 4 stand; the Goals note on the tentative row and RISK-001's R17 control name closures an edit ends, which the condition leaves as they were.
- Settled from sources in the lens walk over G69 and G70, with no question: a guide named before an alert falls due sends neither alert, as rule 17's steps run only while no guide is named (rule 17, PRD-001 D59); the alert goes to support, and what support does with it stays in support's guidance during the pilot (rule 17, PRD-001 D45, D49); the office's message shows only what the office already sees on its list, so DEC-002 criterion 4 stands (rule 17, PRD-001 D48); RISK-001 names no one who raises support's alerts, and its header's range of decisions moves to D59 (S8-13).
```

Session 8, Not settled here, its end (`prds/PRD-001-grill.md`):

Before:

```text
and DEC-055's re-grade.

```

After:

```text
DEC-055's re-grade; and what G69 and G70 hand on, as `factory/runs/RUN-2026-12-22-23/sam-review-2.md` names it: the model station's read of D59, STORY-018 and STORY-024 citing PRD-001 D48, D59 and DEC-057 in place of the run file, and DEC-057's grade.

```

#### S8-19. DEC-055: G67's options in the table

From: the grade in RUN-2026-12-22-25, finding 4.

The table holds only G64's options, so G67's "A" reads as the table's A, the opposite call. G67's two options are added as their own rows, with what each gives up as D57's Turned down and session 8's transcript have it, and The choice points at G67 A. DEC-055's call does not change, so it stays graded none for its re-grade, with no new track-record row.

Options, two new rows after C (`decisions/DEC-055-a-lift-that-waits-for-a-read-ends-uncounted.md`):

Before:

```text
| C | The closure lasts until the busy time leaves the feed or reads free, though the departure is open | Rule 14's tie between a closure and a closed departure [I] |
```

After:

```text
| C | The closure lasts until the busy time leaves the feed or reads free, though the departure is open | Rule 14's tie between a closure and a closed departure [I] |
| G67 A | For G67, a read's end, counted, as at MOD-001 step 22: if a later edit has moved the departure back over the time by the first read that works, no edit lifts the close there, and the closure ends as a read's end when the time goes, counted if it was never marked | D57's words as they stood, which gain a condition [E: factory/runs/RUN-2026-12-22-23/grill-transcript.md] |
| G67 B | For G67, an edit's lift, uncounted, with the departure back over the time at the read, as D57's words read before G67 | Step 22's reading: a closure whose departure sat over its time when the time went is uncounted, unlike any other [E: prds/PRD-001-guide-calendar-sync.md] |
```

The choice, the G67 sentence (`decisions/DEC-055-a-lift-that-waits-for-a-read-ends-uncounted.md`):

Before:

```text
For G67, word for word from
```

After:

```text
For G67, option G67 A in the table above, word for word from
```

Frontmatter, `sources` (`decisions/DEC-055-a-lift-that-waits-for-a-read-ends-uncounted.md`):

Before:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, models/MOD-001-departure-availability.md, factory/runs/RUN-2026-12-22-13/sam-review.md, factory/runs/RUN-2026-12-22-13/drafts.md, factory/runs/RUN-2026-12-22-15/grill-transcript.md, factory/runs/RUN-2026-12-22-15/drafts.md, factory/runs/RUN-2026-12-22-15/sam-review.md, decisions/DEC-023-overlap-judged-again-on-edit.md, decisions/DEC-032-one-mark-on-each-closure.md, decisions/DEC-048-broken-feed-close-stays-after-an-edit.md, factory/runs/RUN-2026-12-22-21/sam-review.md]
```

After:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, models/MOD-001-departure-availability.md, factory/runs/RUN-2026-12-22-13/sam-review.md, factory/runs/RUN-2026-12-22-13/drafts.md, factory/runs/RUN-2026-12-22-15/grill-transcript.md, factory/runs/RUN-2026-12-22-15/drafts.md, factory/runs/RUN-2026-12-22-15/sam-review.md, decisions/DEC-023-overlap-judged-again-on-edit.md, decisions/DEC-032-one-mark-on-each-closure.md, decisions/DEC-048-broken-feed-close-stays-after-an-edit.md, factory/runs/RUN-2026-12-22-21/sam-review.md, factory/runs/RUN-2026-12-22-23/grill-transcript.md]
```

Frontmatter, `evidence` (`decisions/DEC-055-a-lift-that-waits-for-a-read-ends-uncounted.md`):

Before:

```text
evidence: 0.56
```

After:

```text
evidence: 0.61
```

Change log, new top line (`decisions/DEC-055-a-lift-that-waits-for-a-read-ends-uncounted.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22: Options and The choice: G67's two options are added as their own rows, G67 A and G67 B, and The choice's G67 sentence points at G67 A, so G67's answer no longer reads as the table's A. From the grade of session 8 in RUN-2026-12-22-25, finding 4, drafted in RUN-2026-12-22-23, round 3, on Sam Rivera's yes; `sources` gains session 8's transcript. The call is unchanged. Graded none until its re-grade.

```

#### S8-20. DEC-057: Context and Baseline rest on a file anyone may read

From: the grade in RUN-2026-12-22-25, finding 5.

Both `[E]` labels cited RUN-2026-12-22-22's round file, which a grader may not read. Each now rests on your review in that run, which quotes both lines, and on the grill record for the S8-11 step; the re-cut's own reading stays as a pointer to the round, with no label. `sources` swaps the round file for the grill record. The call does not change, so DEC-057 stays graded none for its grade.

Context, the story re-cut line (`decisions/DEC-057-waypoint-raises-supports-alerts-after-a-leaving.md`):

Before:

```text
- The story re-cut quoted the Dependencies line as it stood before G69, "**Support's guidance and alerts after a leaving**: the alert before a balance date and seven days before a start", and read it against rule 17 as a conflict: "The first reads as Waypoint's job, the second as a thing outside it." [E: factory/runs/RUN-2026-12-22-22/sam-round-1.md]
```

After:

```text
- Sam Rivera's review of the story re-cut quotes the Dependencies line as it stood before G69: "the alert before a balance date and seven days before a start". [E: factory/runs/RUN-2026-12-22-22/sam-review.md] The re-cut read that line and rule 17 as two answers to who raises the alerts, so the fix was put to Sam Rivera as S8-11. [E: prds/PRD-001-grill.md] The re-cut's own reading is in `factory/runs/RUN-2026-12-22-22/sam-round-1.md`.
```

Output contract, Baseline (`decisions/DEC-057-waypoint-raises-supports-alerts-after-a-leaving.md`):

Before:

```text
| Baseline | Before R1-5, rule 17 said "support is alerted" without saying by whom, and the Dependencies line listed the alert among support's guidance and alerts; STORY-024 OQ1 asked which. [E: factory/runs/RUN-2026-12-22-22/sam-round-1.md] |
```

After:

```text
| Baseline | Before R1-5, rule 17 said "support is alerted" without saying by whom, and the Dependencies line listed "the alert before a balance date and seven days before a start" among support's guidance and alerts; STORY-024 OQ1 asked which. [E: factory/runs/RUN-2026-12-22-22/sam-review.md] |
```

Frontmatter, `sources` (`decisions/DEC-057-waypoint-raises-supports-alerts-after-a-leaving.md`):

Before:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, decisions/DEC-043-balance-after-a-leaving.md, decisions/DEC-044-booked-travellers-told-of-a-leaving.md, decisions/DEC-046-seven-day-check-and-no-payout-while-closed.md, factory/runs/RUN-2026-12-22-22/sam-review.md, factory/runs/RUN-2026-12-22-22/sam-round-1.md]
```

After:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, decisions/DEC-043-balance-after-a-leaving.md, decisions/DEC-044-booked-travellers-told-of-a-leaving.md, decisions/DEC-046-seven-day-check-and-no-payout-while-closed.md, factory/runs/RUN-2026-12-22-22/sam-review.md, prds/PRD-001-grill.md]
```

Frontmatter, `evidence` (`decisions/DEC-057-waypoint-raises-supports-alerts-after-a-leaving.md`):

Before:

```text
evidence: 0.58
```

After:

```text
evidence: 0.62
```

Change log, new top line (`decisions/DEC-057-waypoint-raises-supports-alerts-after-a-leaving.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22: Context and Baseline: each `[E]` label rests on Sam Rivera's review in RUN-2026-12-22-22 and the grill record, not on that run's round file, which a grade may not read; the re-cut's reading stays as a pointer. From the grade of session 8 in RUN-2026-12-22-25, finding 5, drafted in RUN-2026-12-22-23, round 3, on Sam Rivera's yes. The call is unchanged.

```

#### S8-21. Session 8's fresh confirmation

From: the grade in RUN-2026-12-22-25; step 8: every record edit is confirmed again; asked last.

After S8-15 to S8-20 are applied, you read session 8 top to bottom on the real file again, and confirm it in your own words, below the first confirmation, which stays.

Grill record, session 8 Confirmation, a second line (after the apply) (`prds/PRD-001-grill.md`):

Before:

```text
Sam Rivera, 2026-12-22, having read session 8 top to bottom on the real file: "I've read session 8 as it now stands, both rounds and my changes included. G67 is recorded with my answer from RUN-2026-12-22-21, A, and G68 with my answer, A. G69 and G70 are recorded with my answers on STORY-024 and STORY-018: Waypoint raises both of support's alerts, and the office's message takes my words. D57, rule 14's lines, D59 and D48 carry them in PRD-001 in the words I said yes to. DEC-055 holds D57 as amended until its re-grade, and DEC-057 holds D59 at draft until its grade. MOD-001's walk and the story lines were left to their own stations, as the record says. Every line is true to the files. I confirm it as a true record of the session." [E: Sam Rivera, 2026-12-22]
```

After:

```text
Sam Rivera, 2026-12-22, having read session 8 top to bottom on the real file: "I've read session 8 as it now stands, both rounds and my changes included. G67 is recorded with my answer from RUN-2026-12-22-21, A, and G68 with my answer, A. G69 and G70 are recorded with my answers on STORY-024 and STORY-018: Waypoint raises both of support's alerts, and the office's message takes my words. D57, rule 14's lines, D59 and D48 carry them in PRD-001 in the words I said yes to. DEC-055 holds D57 as amended until its re-grade, and DEC-057 holds D59 at draft until its grade. MOD-001's walk and the story lines were left to their own stations, as the record says. Every line is true to the files. I confirm it as a true record of the session." [E: Sam Rivera, 2026-12-22]
Sam Rivera, <date>, after round 3 of RUN-2026-12-22-23, having read session 8 top to bottom on the real file again: "<Sam Rivera's words>" [E: Sam Rivera, <date>]
```

## Session 9's drafts after this round

S9-13 in `factory/runs/RUN-2026-12-22-26/drafts.md` appends session 9 after the grill record's last line, which S8-21 changes. Its before is taken from the last line at its apply, so it is redrawn then. No other session 9 before is touched by this round. [I]

## Checks on the copy

S8-15 to S8-20 were applied in order to a copy of the real tree, with `councils/` beside it. Each before matched once. [E: factory/runs/RUN-2026-12-22-23/drafts-3.md]

- `node scripts/check-workspace.mjs` on the copy: 4 problems, the grade gates for DEC-055 and DEC-057 that the real tree has today. The real tree's three record failures, G68 with no decision number and G69 and G70 with "decided", are gone. [I]
- `--hedges`, `--movers` and `--stale` over the seven files this round writes or changes: none. `check-set.mjs` on the stories: clean. [I]
- On the copy, PRD-001's evidence share stays 0.50, DEC-055's moves from 0.56 to 0.61, and DEC-057's from 0.58 to 0.62. [I]


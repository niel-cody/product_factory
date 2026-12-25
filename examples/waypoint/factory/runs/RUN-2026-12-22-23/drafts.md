---
id: RUN-2026-12-22-23-drafts
type: run
title: PRD-001 grill session 8 drafts, S8-1 to S8-8
status: draft
station: grill
owner: Sam Rivera
links: [RUN-2026-12-22-23-transcript, RUN-2026-12-22-21-review, PRD-001, PRD-001-grill, RISK-001, MOD-001, STORY-019, DEC-002, DEC-023, DEC-032, DEC-048, DEC-055]
sources: [factory/runs/RUN-2026-12-22-21/sam-review.md, factory/runs/RUN-2026-12-22-21/sam-round-3.md, factory/runs/RUN-2026-12-22-23/grill-transcript.md, prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, prds/RISK-001-guide-calendar-sync.md, models/MOD-001-departure-availability.md, stories/STORY-019-keep-the-pilot-counts-for-each-guide.md, record/track-record.md, decisions/DEC-002-guide-calendar-sync-verdict.md, decisions/DEC-055-a-lift-that-waits-for-a-read-ends-uncounted.md]
updated: 2026-12-22
graded: none
light: amber
---

# PRD-001 grill session 8 drafts, S8-1 to S8-8

MOD-001's rework in RUN-2026-12-22-21 raised one break in rule 14's counts, R17, at INV-10 step 25. Sam Rivera answered A in `factory/runs/RUN-2026-12-22-21/sam-review.md`, part 2: the closure ends as a read's end and counts, at medium (0.5), and D57, rule 14's lines and DEC-055 gain "while the departure is still clear of that time". This round records it as G67, drafts every line it changes, raises G68 from the lens walk with a recommended answer, and drafts G68's lines on A, so a yes needs no second round. MOD-001 is touched only in R17's row and the lines that name it; its walk goes back to domain-model. No story is edited: a story re-cut is being drafted elsewhere, and the sweep below counts what it must carry.

Edits, counted with `grep -c '^Before:$'` on this file: 34, in 6 files, no new files. Each before was matched once in its real file on 2026-12-22, or, where an edit says "after S8-n", once in the text that item leaves. S8-3's and S8-4's befores were matched again on the real files after the model station's rework and its track record row were applied, and none moved. The set was applied in order to two copies, one with G68 answered A and one without. Nothing is applied to the real files.

- **Part A, G67, S8-1 to S8-6.** S8-1 is Amber: PRD-001 is approved, so it stays approved only on Sam Rivera's yes to these exact lines. Then DEC-055, the track record, MOD-001's R17 row, RISK-001 and session 8 in the grill record.
- **Part B, G68, S8-7.** Only if Sam Rivera answers A. Amber.
- **Part C, the confirmation, S8-8.** Asked last, after the apply.

When applied: each changed file's `updated` already reads 2026-12-22, and the track record has none. Then MOD-001 goes to domain-model for a walk of INV-10 under D57 as amended, STORY-019 to prd-to-stories, and, once session 8 is confirmed, DEC-055, RISK-001 and the session go to a grader.

| File | Items | Edits |
|---|---|---|
| `prds/PRD-001-guide-calendar-sync.md` | S8-1, S8-7 | 9 |
| `decisions/DEC-055-a-lift-that-waits-for-a-read-ends-uncounted.md` | S8-2 | 9 |
| `record/track-record.md` | S8-3 | 1 |
| `models/MOD-001-departure-availability.md` | S8-4 | 4 |
| `prds/RISK-001-guide-calendar-sync.md` | S8-5 | 3 |
| `prds/PRD-001-grill.md` | S8-6, S8-7, S8-8 | 8 |

## The items

### Part A: G67

#### S8-1. Amber: PRD-001: D57 and rule 14 gain your condition

From: G67, MOD-001 R17, your answer A in RUN-2026-12-22-21.

Your condition, "while the departure is still clear of that time", goes into rule 14's line on D57, into rule 14's tester line on it and into D57, in your words, at the place that reads after the time's three states, so it holds for each. D57 also says what happens instead, as your answer has it: a read's end, counted if never marked. D57's Why, Who and when and Turned down carry G67, with your words quoted from `factory/runs/RUN-2026-12-22-21/sam-review.md`. Related says DEC-055 waits for its re-grade, as S8-2 sets it to graded none. No sentence of rule 14 is added, so no sentence number a story cites moves. PRD-001 stays approved with exactly these lines if you say yes.

Amber, rules, rule 14 (whole line) (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
14. During the pilot, Waypoint keeps two counts for each pilot guide, and no times: the closures their busy times make, one each time a departure open to new bookings closes because a busy time now overlaps it, the office's switch from keep open to close over a held busy time included (rule 3, PRD-001 D58), however many busy times close it at once, so a busy time that moves but still overlaps a departure it closed starts no new closure (PRD-001 D26, D30); and the closures from tentative times that never firmed up. A tentative time firms up when a later read shows it busy at the same start and end, and is then stored as busy. When a read that works finds the last busy time holding a closure gone from the feed or shown free, whichever comes first, the closure ends, and the second count goes up by one unless a busy time not marked tentative, or one that firmed up, held that closure at any point, which Waypoint knows from one mark it keeps on each closure while the closure lasts, with no time (PRD-001 D31); that is the read at which rule 5 stops holding the departure. Removing a feed (rule 7), a guide leaving (rule 11) and untying a company feed (rule 12) delete the busy times but not these counts, and a tentative time deleted that way is not counted as never firmed up, nor is a closure that ends that way, nor one that ends when an edit to its departure lifts its close (rule 2), whose mark goes with it at the edit (PRD-001 D20, D33); when an edit moves a departure clear of a busy time held from a feed that cannot be read, and the first read that works finds that time still in the feed and clear of the departure, or gone from the feed or shown free, the closure ends at that read as an edit's lift, uncounted, and its mark goes (PRD-001 D50, D57). Nothing in Waypoint shows the counts or the marks, and they are deleted once the week-six read is done, by 30 June 2027 at the latest (PRD-001 D8). A tester whose tentative time closes two departures and who then deletes it from their calendar finds the second count up by two, and so does a tester who marks that time free in their calendar; a tester who removes the feed instead finds it unchanged. A tester whose busy time and tentative time close one departure in the same read finds the first count up by one, and the second count unchanged when the tentative time goes and still unchanged when the busy time goes after it; a tester whose tentative time moves but still overlaps the departure it closed finds both counts unchanged; a tester whose tentative time firms up, is marked tentative again and then goes finds the second count unchanged; a tester who moves a departure's start so that the tentative time that closed it no longer overlaps it finds both counts unchanged, and the second count still unchanged when that time later goes; a tester whose office switches a departure kept open over their tentative time to close finds the first count up by one, and the second count up by one when that time then goes; and a tester who moves a departure's start clear of the tentative time that closed it while their feed cannot be read finds the departure closed until a read works, and both counts unchanged when that read opens it, whether the time is then still in the feed or gone (PRD-001 D26, D30, D31, D32, D33, D57, D58).
```

After:

```text
14. During the pilot, Waypoint keeps two counts for each pilot guide, and no times: the closures their busy times make, one each time a departure open to new bookings closes because a busy time now overlaps it, the office's switch from keep open to close over a held busy time included (rule 3, PRD-001 D58), however many busy times close it at once, so a busy time that moves but still overlaps a departure it closed starts no new closure (PRD-001 D26, D30); and the closures from tentative times that never firmed up. A tentative time firms up when a later read shows it busy at the same start and end, and is then stored as busy. When a read that works finds the last busy time holding a closure gone from the feed or shown free, whichever comes first, the closure ends, and the second count goes up by one unless a busy time not marked tentative, or one that firmed up, held that closure at any point, which Waypoint knows from one mark it keeps on each closure while the closure lasts, with no time (PRD-001 D31); that is the read at which rule 5 stops holding the departure. Removing a feed (rule 7), a guide leaving (rule 11) and untying a company feed (rule 12) delete the busy times but not these counts, and a tentative time deleted that way is not counted as never firmed up, nor is a closure that ends that way, nor one that ends when an edit to its departure lifts its close (rule 2), whose mark goes with it at the edit (PRD-001 D20, D33); when an edit moves a departure clear of a busy time held from a feed that cannot be read, and the first read that works finds that time still in the feed and clear of the departure, or gone from the feed or shown free, while the departure is still clear of that time, the closure ends at that read as an edit's lift, uncounted, and its mark goes (PRD-001 D50, D57). Nothing in Waypoint shows the counts or the marks, and they are deleted once the week-six read is done, by 30 June 2027 at the latest (PRD-001 D8). A tester whose tentative time closes two departures and who then deletes it from their calendar finds the second count up by two, and so does a tester who marks that time free in their calendar; a tester who removes the feed instead finds it unchanged. A tester whose busy time and tentative time close one departure in the same read finds the first count up by one, and the second count unchanged when the tentative time goes and still unchanged when the busy time goes after it; a tester whose tentative time moves but still overlaps the departure it closed finds both counts unchanged; a tester whose tentative time firms up, is marked tentative again and then goes finds the second count unchanged; a tester who moves a departure's start so that the tentative time that closed it no longer overlaps it finds both counts unchanged, and the second count still unchanged when that time later goes; a tester whose office switches a departure kept open over their tentative time to close finds the first count up by one, and the second count up by one when that time then goes; and a tester who moves a departure's start clear of the tentative time that closed it while their feed cannot be read finds the departure closed until a read works, and both counts unchanged when that read opens it while the departure is still clear of that time, whether the time is then still in the feed or gone (PRD-001 D26, D30, D31, D32, D33, D57, D58).
```

Amber, decisions, D57 heading (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
**PRD-001 D57 · When an edit moves a departure clear of a busy time held from a feed that cannot be read (D50), and the first read that works finds that time still in the feed and clear of the departure, or gone from the feed or shown free, the closure ends at that read as an edit's lift: uncounted, and its mark goes, as D33 has it for an edit that lifts a close at once.**
```

After:

```text
**PRD-001 D57 · When an edit moves a departure clear of a busy time held from a feed that cannot be read (D50), and the first read that works finds that time still in the feed and clear of the departure, or gone from the feed or shown free, while the departure is still clear of that time, the closure ends at that read as an edit's lift: uncounted, and its mark goes, as D33 has it for an edit that lifts a close at once. Once a later edit moves the departure back over that time before that read, no edit lifts the close there, and the closure ends as a read's end when the time goes, counted if it was never marked.**
```

Amber, decisions, D57 Why (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
Why: the second count is for tentative times that came to nothing, and here the time stays in the feed while the departure moved, D33's reason; D50 only makes the lift wait for a read. [I] Counting it would add a closure the edit ended to the share read at week six. [I]
```

After:

```text
Why: the second count is for tentative times that came to nothing, and here the time stays in the feed while the departure moved, D33's reason; D50 only makes the lift wait for a read. [I] Counting it would add a closure the edit ended to the share read at week six. [I] Once an edit moves the departure back over the time, nothing lifts the close at the read: the time held it closed and came to nothing, as any other closure counted in the second count, and with a feed that can be read the same edits give the same second count. [I]
```

Amber, decisions, D57 Who and when (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
Who and when: Sam Rivera, 2026-12-22, in writing on MOD-001 R15 (`factory/runs/RUN-2026-12-22-13/sam-review.md`, part 2), recorded in grill session 7, G64, words and measure, rule 14, D33 and D50: A: "The closure ends as an edit's lift (D33), uncounted, and its mark goes." [E: Sam Rivera, 2026-12-22] G66, raised in this session's lens walk, reaches a time gone from the feed or shown free by that read, as Sam Rivera's reason does: "D50 only makes the lift wait for a read." [E: Sam Rivera, 2026-12-22] Answered in round 1 of RUN-2026-12-22-15: "A". [E: Sam Rivera, 2026-12-22]
```

After:

```text
Who and when: Sam Rivera, 2026-12-22, in writing on MOD-001 R15 (`factory/runs/RUN-2026-12-22-13/sam-review.md`, part 2), recorded in grill session 7, G64, words and measure, rule 14, D33 and D50: A: "The closure ends as an edit's lift (D33), uncounted, and its mark goes." [E: Sam Rivera, 2026-12-22] G66, raised in this session's lens walk, reaches a time gone from the feed or shown free by that read, as Sam Rivera's reason does: "D50 only makes the lift wait for a read." [E: Sam Rivera, 2026-12-22] Answered in round 1 of RUN-2026-12-22-15: "A". [E: Sam Rivera, 2026-12-22] G67, from MOD-001 R17, answered by Sam Rivera in writing in `factory/runs/RUN-2026-12-22-21/sam-review.md`, part 2, and recorded in grill session 8, words and measure, rule 14, D33, D50 and D57: A: "The closure ends as a read's end, and counts if it was never marked, as at step 22." And: "D57 needs its missing condition: it applies only while the departure is still clear of that time." [E: Sam Rivera, 2026-12-22]
```

Amber, decisions, D57 Turned down (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
Turned down: as a read's end, the second count up by one if no mark was set (gives up D7's meaning: the time did not come to nothing, the departure moved); the closure lasting until the time leaves the feed or reads free, though the departure is open (gives up rule 14's tie between a closure and a closed departure).
```

After:

```text
Turned down: as a read's end, the second count up by one if no mark was set (gives up D7's meaning: the time did not come to nothing, the departure moved); the closure lasting until the time leaves the feed or reads free, though the departure is open (gives up rule 14's tie between a closure and a closed departure); for G67, an edit's lift, uncounted, once the departure is back over the time (gives up step 22's reading: a closure whose departure sat over its time when the time went is uncounted, unlike any other).
```

Amber, related, grill record line (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
- Grill record: [PRD-001-grill](PRD-001-grill.md), with root decisions DEC-003 to DEC-019, DEC-021 to DEC-032 and DEC-034 to DEC-056 in `decisions/`, each graded pass, DEC-010 superseded by DEC-014
```

After:

```text
- Grill record: [PRD-001-grill](PRD-001-grill.md), with root decisions DEC-003 to DEC-019, DEC-021 to DEC-032 and DEC-034 to DEC-056 in `decisions/`, each graded pass but DEC-055, amended in grill session 8 and waiting for its re-grade, DEC-010 superseded by DEC-014
```

Amber, change log, new top line (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22 · Rule 14, Decision D57 and Related: D57 ends a closure as an edit's lift at the first read that works only while the departure is still clear of that time; once an edit moves the departure back over that time before that read, the closure ends as a read's end when the time goes, counted if it was never marked; rule 14's D57 line and its tester line gain the condition, and no sentence number moves; Related says DEC-055 waits for its re-grade. The evidence share is recounted: 121 cited, 113 inferred and 11 assumed, 0.49, as it was. Grill session 8, G67, from MOD-001 R17, answered by Sam Rivera in RUN-2026-12-22-21 and drafted in RUN-2026-12-22-23, as an amend-approved-artifact, on Sam Rivera's yes.

```

#### S8-2. DEC-055 amended, not superseded

From: G67; the root decision shape.

DEC-055 is amended in place, with a change log line, as grill-me step 7 now sets for an answer that narrows or widens a root decision; only a reversal supersedes. Its Decision, Decided by, Context, The choice and Trade-off carry G67 in your words. `graded` goes to none until its re-grade, as DEC-030's did, so PRD-001, approved, cites a decision not graded pass until then: the workspace check fails that gate, by design. Its confidence stays medium (0.5), no higher than DEC-048, DEC-032 and DEC-023, as your G67 figure is. Recommended: yes.

Decision (`decisions/DEC-055-a-lift-that-waits-for-a-read-ends-uncounted.md`):

Before:

```text
When an edit moves a departure clear of a busy time held from a feed that cannot be read, D50 keeps the departure closed until a read works. If the first read that works finds that time still in the feed and clear of the departure, or gone from the feed or shown free, the closure ends at that read as an edit's lift: it is not counted as never firmed up, and its mark goes, as D33 has it for an edit that lifts a close at once.
```

After:

```text
When an edit moves a departure clear of a busy time held from a feed that cannot be read, D50 keeps the departure closed until a read works. If the first read that works finds that time still in the feed and clear of the departure, or gone from the feed or shown free, while the departure is still clear of that time, the closure ends at that read as an edit's lift: it is not counted as never firmed up, and its mark goes, as D33 has it for an edit that lifts a close at once. Once a later edit moves the departure back over that time before that read, no edit lifts the close there, and the closure ends as a read's end when the time goes, counted if it was never marked.
```

Decided by (`decisions/DEC-055-a-lift-that-waits-for-a-read-ends-uncounted.md`):

Before:

```text
Decided by Sam Rivera, 2026-12-22, in writing on MOD-001 R15 (`factory/runs/RUN-2026-12-22-13/sam-review.md`, part 2), recorded in PRD-001's grill session 7, G64, words and measure. Carried in PRD-001 D57, rule 14's fourth sentence and the Goals note on the tentative row, and in STORY-019 AC4, E19 and E20. It reads the wait of `decisions/DEC-048-broken-feed-close-stays-after-an-edit.md` and the lift of D33, which rests on `decisions/DEC-032-one-mark-on-each-closure.md` and `decisions/DEC-023-overlap-judged-again-on-edit.md`, and changes none of them. G66, from the session's lens walk, reaches a time gone from the feed or shown free by that read; Sam Rivera answered A in `factory/runs/RUN-2026-12-22-15/sam-review.md`.
```

After:

```text
Decided by Sam Rivera, 2026-12-22, in writing on MOD-001 R15 (`factory/runs/RUN-2026-12-22-13/sam-review.md`, part 2), recorded in PRD-001's grill session 7, G64, words and measure. Carried in PRD-001 D57, rule 14's fourth sentence and the Goals note on the tentative row, and in STORY-019 AC4, E19 and E20. It reads the wait of `decisions/DEC-048-broken-feed-close-stays-after-an-edit.md` and the lift of D33, which rests on `decisions/DEC-032-one-mark-on-each-closure.md` and `decisions/DEC-023-overlap-judged-again-on-edit.md`, and changes none of them. G66, from the session's lens walk, reaches a time gone from the feed or shown free by that read; Sam Rivera answered A in `factory/runs/RUN-2026-12-22-15/sam-review.md`. G67, from MOD-001 R17, narrows it to a departure still clear of that time at that read; Sam Rivera answered A in `factory/runs/RUN-2026-12-22-21/sam-review.md`, part 2, recorded in grill session 8.
```

Context, a new bullet after step 20 (`decisions/DEC-055-a-lift-that-waits-for-a-read-ends-uncounted.md`):

Before:

```text
- MOD-001's walk of INV-10, step 20, found the read that opens the departure finds the time neither gone nor free, so "A's second count is 3 if it ends as an edit's lift and 4 if as a read's end with no mark". [E: models/MOD-001-departure-availability.md]
```

After:

```text
- MOD-001's walk of INV-10, step 20, found the read that opens the departure finds the time neither gone nor free, so "A's second count is 3 if it ends as an edit's lift and 4 if as a read's end with no mark". [E: models/MOD-001-departure-availability.md]
- MOD-001's walk of INV-10, step 25, where an edit moves the departure back over the time before the first read that works and the time is gone at that read, found: "D57's words end the closure there as an edit's lift, uncounted". [E: models/MOD-001-departure-availability.md]
```

The choice (`decisions/DEC-055-a-lift-that-waits-for-a-read-ends-uncounted.md`):

Before:

```text
Option A, as recommended. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-22-13/sam-review.md`, part 2: "My answer: A." And: "The closure ends as an edit's lift (D33), uncounted, and its mark goes. The second count is for tentative times that came to nothing. Here the time did not come to nothing; the departure moved. D50 only makes the lift wait for a read. Counting it would add a false closure to the share I read at week six." [E: Sam Rivera, 2026-12-22] For G66: "A". [E: Sam Rivera, 2026-12-22]
```

After:

```text
Option A, as recommended. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-22-13/sam-review.md`, part 2: "My answer: A." And: "The closure ends as an edit's lift (D33), uncounted, and its mark goes. The second count is for tentative times that came to nothing. Here the time did not come to nothing; the departure moved. D50 only makes the lift wait for a read. Counting it would add a false closure to the share I read at week six." [E: Sam Rivera, 2026-12-22] For G66: "A". [E: Sam Rivera, 2026-12-22] For G67, word for word from `factory/runs/RUN-2026-12-22-21/sam-review.md`, part 2: "My answer: A." And: "The closure ends as a read's end, and counts if it was never marked, as at step 22." And: "D57 needs its missing condition: it applies only while the departure is still clear of that time." [E: Sam Rivera, 2026-12-22]
```

Output contract, Trade-off (`decisions/DEC-055-a-lift-that-waits-for-a-read-ends-uncounted.md`):

Before:

```text
| Trade-off | Such a closure counts only in the whole, as D33's do, so the week-six share leaves it out of the second count, and a tentative time that comes to nothing after the lift, or before the read that makes it, is not counted. [I] |
```

After:

```text
| Trade-off | Such a closure counts only in the whole, as D33's do, so the week-six share leaves it out of the second count, and a tentative time that comes to nothing after the lift, or before the read that makes it while the departure is still clear of that time, is not counted; one whose departure an edit moved back over it first counts as any other. [I] |
```

Frontmatter, `sources` (`decisions/DEC-055-a-lift-that-waits-for-a-read-ends-uncounted.md`):

Before:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, models/MOD-001-departure-availability.md, factory/runs/RUN-2026-12-22-13/sam-review.md, factory/runs/RUN-2026-12-22-13/drafts.md, factory/runs/RUN-2026-12-22-15/grill-transcript.md, factory/runs/RUN-2026-12-22-15/drafts.md, factory/runs/RUN-2026-12-22-15/sam-review.md, decisions/DEC-023-overlap-judged-again-on-edit.md, decisions/DEC-032-one-mark-on-each-closure.md, decisions/DEC-048-broken-feed-close-stays-after-an-edit.md]
```

After:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, models/MOD-001-departure-availability.md, factory/runs/RUN-2026-12-22-13/sam-review.md, factory/runs/RUN-2026-12-22-13/drafts.md, factory/runs/RUN-2026-12-22-15/grill-transcript.md, factory/runs/RUN-2026-12-22-15/drafts.md, factory/runs/RUN-2026-12-22-15/sam-review.md, decisions/DEC-023-overlap-judged-again-on-edit.md, decisions/DEC-032-one-mark-on-each-closure.md, decisions/DEC-048-broken-feed-close-stays-after-an-edit.md, factory/runs/RUN-2026-12-22-21/sam-review.md]
```

Frontmatter, `graded` (`decisions/DEC-055-a-lift-that-waits-for-a-read-ends-uncounted.md`):

Before:

```text
graded: pass
```

After:

```text
graded: none
```

Frontmatter, `evidence` (`decisions/DEC-055-a-lift-that-waits-for-a-read-ends-uncounted.md`):

Before:

```text
evidence: 0.50
```

After:

```text
evidence: 0.56
```

Change log, new top line (`decisions/DEC-055-a-lift-that-waits-for-a-read-ends-uncounted.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22: Decision, Decided by, Context, The choice and Trade-off: the closure ends as an edit's lift at that read only while the departure is still clear of that time; once an edit moves the departure back over it before that read, the closure ends as a read's end and counts if it was never marked (PRD-001 D57), from PRD-001's grill session 8, G67, MOD-001 R17, answered by Sam Rivera in RUN-2026-12-22-21 and drafted in RUN-2026-12-22-23, on Sam Rivera's yes; `sources` gains Sam Rivera's answer; the track record gains a row of this date for the narrowed call. Graded none until its re-grade.

```

#### S8-3. The track record: DEC-055's narrowed call

From: G67; the track record rule, append never insert.

A new row of this date for DEC-055's narrowed call, after the last row; the earlier DEC-055 row stays as it was called. DEC-055 was decided today, so the skill asks no new row for a later day; this one is kept because the earlier row's words no longer describe DEC-055 as amended: it ends the closure uncounted "whether the read finds the time still in the feed, gone from it or shown free", with no condition, so it reads step 25's closure as uncounted where DEC-055 now counts it. The before is the track record's last row as the real file stands after the model station's rework.

A new last row (`record/track-record.md`):

Before:

```text
| 2026-12-22 | domain-model | MOD-001 R17 | Break: after D50 and D57, an edit moves a departure back over a broken feed's busy time before any read works, and the time is gone at the first read that works; D57's words leave it uncounted and rule 14 counts it; recommend A, it counts, as a read's end | medium (0.5) | 2027-02-26 | open | RUN-2026-12-22-21; queued for Sam Rivera |
```

After:

```text
| 2026-12-22 | domain-model | MOD-001 R17 | Break: after D50 and D57, an edit moves a departure back over a broken feed's busy time before any read works, and the time is gone at the first read that works; D57's words leave it uncounted and rule 14 counts it; recommend A, it counts, as a read's end | medium (0.5) | 2027-02-26 | open | RUN-2026-12-22-21; queued for Sam Rivera |
| 2026-12-22 | grill-me | DEC-055 | A closure whose lift D50 holds back for a read ends at that read as an edit's lift, uncounted, its mark gone, only while the departure is still clear of that time; once an edit moves it back over the time before that read, the closure ends as a read's end and counts if it was never marked | medium (0.5) | 2027-06-30 | open | RUN-2026-12-22-23; PRD-001 D57 as amended, grill session 8, G67, from MOD-001 R17 |
```

#### S8-4. MOD-001: R17's row cites what settles it

From: G67; MOD-001 R17.

R17's row reads settled, citing D57 as amended and DEC-055, as R15's and R16's rows cite theirs. The note under the table and the Links line follow, and a change log line records it. The walk itself, INV-10 step 25, its rows, the identity, the header, the Baseline and the Result line, goes back to the model station, as a rule change does. The model station and a grader are working on MOD-001 now, so each before is re-matched once on the real file before the apply, and any that no longer matches comes back to you redrafted.

Reconciliation, R17 row (`models/MOD-001-departure-availability.md`):

Before:

```text
| R17 | break | INV-10 against rule 14 and D57: an edit moves the departure back over the time before D57's read, and the time is gone at that read | When an edit moves a departure clear of a busy time held from a feed that cannot be read, a later edit moves it back over that time before any read works, and the first read that works finds the time gone from the feed or shown free: does the closure end as an edit's lift, uncounted, as D57's words read, or as a read's end, counted if it was never marked, as rule 14 counts any other? | A: a read's end: once an edit moves the departure back over the time, D57 no longer applies, and the closure counts when the time goes, as at step 22; gives up D57's words as they stand, which gain a condition. B: an edit's lift, uncounted, as D57's words and rule 14's last tester line read; gives up step 22's reading, so a closure whose departure sat over its time when the time went is uncounted, unlike any other | A: rule 14 counts a closure that ends when the last busy time holding it goes with no mark, and leaves uncounted one that ends when an edit lifts its close [E: prds/PRD-001-guide-calendar-sync.md]; at step 25 no edit lifts the close, since D1 is back over T9 when T9 goes [I]; cost: D57, rule 14's line on it and DEC-055 gain a condition | open | Sam Rivera, 2026-12-22, in `factory/runs/RUN-2026-12-22-21/sam-review.md`: A, a read's end, counted, at medium (0.5); it needs a PRD change, so it goes to grill session 8. With a feed that can be read, the same three edits give a second count of 4, and D57 needs its missing condition: it applies only while the departure is still clear of that time. Waits on grill session 8, with no decision until then | Sam Rivera | 2027-02-26 | real: medium (0.5), needs two edits and a deletion in one broken-feed window on a pilot guide's departure; recommendation holds: medium (0.5), no higher than DEC-055 (0.5), whose end it narrows, DEC-048 (0.5), whose wait it reads, or DEC-032 (0.5) and DEC-023 (0.5), on which D33 rests; the week-six read of how often an edit meets a broken feed would lower it, or raise it no higher than those allow |
```

After:

```text
| R17 | break | INV-10 against rule 14 and D57: an edit moves the departure back over the time before D57's read, and the time is gone at that read | When an edit moves a departure clear of a busy time held from a feed that cannot be read, a later edit moves it back over that time before any read works, and the first read that works finds the time gone from the feed or shown free: does the closure end as an edit's lift, uncounted, as D57's words read, or as a read's end, counted if it was never marked, as rule 14 counts any other? | A: a read's end: once an edit moves the departure back over the time, D57 no longer applies, and the closure counts when the time goes, as at step 22; gives up D57's words as they stand, which gain a condition. B: an edit's lift, uncounted, as D57's words and rule 14's last tester line read; gives up step 22's reading, so a closure whose departure sat over its time when the time went is uncounted, unlike any other | A: rule 14 counts a closure that ends when the last busy time holding it goes with no mark, and leaves uncounted one that ends when an edit lifts its close [E: prds/PRD-001-guide-calendar-sync.md]; at step 25 no edit lifts the close, since D1 is back over T9 when T9 goes [I]; cost: D57, rule 14's line on it and DEC-055 gain a condition | settled | A: a read's end, counted if it was never marked, as recommended (PRD-001 D57, as grill session 8 amended it, `decisions/DEC-055-a-lift-that-waits-for-a-read-ends-uncounted.md`); A's second count in step 25 is 4. Sam Rivera, 2026-12-22, in `factory/runs/RUN-2026-12-22-21/sam-review.md`, recorded in PRD-001's grill session 8, G67 | Sam Rivera | 2027-02-26 | real: medium (0.5), needs two edits and a deletion in one broken-feed window on a pilot guide's departure; recommendation holds: medium (0.5), no higher than DEC-055 (0.5), whose end it narrows, DEC-048 (0.5), whose wait it reads, or DEC-032 (0.5) and DEC-023 (0.5), on which D33 rests; the week-six read of how often an edit meets a broken feed would lower it, or raise it no higher than those allow |
```

Note under the table (`models/MOD-001-departure-availability.md`):

Before:

```text
`grill-me` put R1 to R9 to Sam Rivera in PRD-001's grill session 2 (`factory/runs/RUN-2026-12-20-25/grill-transcript.md`). Each answer became a PRD-001 D-entry first, and each row now cites it. R10 to R14 were raised in RUN-2026-12-22-8; R10, R11, R12 and R14 were settled in grill session 5 and R13 in session 6 (RUN-2026-12-22-9), and each row cites its D-entry. R15 and R16 were raised in RUN-2026-12-22-13, when the model was walked again against PRD-001 as sessions 5 and 6 left it; Sam Rivera answered both in RUN-2026-12-22-13, grill session 7 settled them (RUN-2026-12-22-15), and each row cites its D-entry; the walks that raised them were walked again in RUN-2026-12-22-16 and hold under D57 and D58. R17 was raised in RUN-2026-12-22-21, when every identity was recomputed at every step after the fail grade in RUN-2026-12-22-19; it is open, for Sam Rivera.
```

After:

```text
`grill-me` put R1 to R9 to Sam Rivera in PRD-001's grill session 2 (`factory/runs/RUN-2026-12-20-25/grill-transcript.md`). Each answer became a PRD-001 D-entry first, and each row now cites it. R10 to R14 were raised in RUN-2026-12-22-8; R10, R11, R12 and R14 were settled in grill session 5 and R13 in session 6 (RUN-2026-12-22-9), and each row cites its D-entry. R15 and R16 were raised in RUN-2026-12-22-13, when the model was walked again against PRD-001 as sessions 5 and 6 left it; Sam Rivera answered both in RUN-2026-12-22-13, grill session 7 settled them (RUN-2026-12-22-15), and each row cites its D-entry; the walks that raised them were walked again in RUN-2026-12-22-16 and hold under D57 and D58. R17 was raised in RUN-2026-12-22-21, when every identity was recomputed at every step after the fail grade in RUN-2026-12-22-19; Sam Rivera answered it in RUN-2026-12-22-21, grill session 8 settled it (RUN-2026-12-22-23), and its row cites its D-entry; INV-10 step 25, which raised it, its rows and the Result line wait for the model station's next walk under D57 as amended.
```

Links line (`models/MOD-001-departure-availability.md`):

Before:

```text
Links: DEC-020 to DEC-032 and DEC-034 to DEC-056 have each passed their own grade, so every decision a row cites is in links, with RISK-001.
```

After:

```text
Links: DEC-020 to DEC-032 and DEC-034 to DEC-056 have each passed their own grade, DEC-055 before grill session 8 amended it, so every decision a row cites is in links, with RISK-001.
```

Change log, a new last line (`models/MOD-001-departure-availability.md`):

Before:

```text
- 2026-12-22 · Reworked in RUN-2026-12-22-21 after the fail grade in RUN-2026-12-22-19: INV-3 changes for rule 3's choice, with its reason, in its rule, identity, walk and rule 3 row; every identity recomputed at every step; walk row 11 states its choice, and INV-9 steps 8 and 9 and INV-10 step 18 name the step they start from; R1's recommendation goes to medium (0.5), no higher than DEC-020, and R2, R3, R4, R5, R8, R9, R10, R11 and R12 name every decision they rest on; the header no longer says DEC-048 to DEC-056 are at draft; 99 pairs that share a term are added, 364 listed and 946 left out; INV-10 step 25 reaches a case the sources leave open, raised as R17 for Sam Rivera; on Sam Rivera's yes, with INV-3's statement and this line on Sam Rivera's changes to MR-1 and MR-11, applied in Sam Rivera's words. Evidence 0.72, from 0.77: 313 cited, 116 inferred and 5 assumed by count, as the 99 pair rows and R17 add more inferred lines than cited.
```

After:

```text
- 2026-12-22 · Reworked in RUN-2026-12-22-21 after the fail grade in RUN-2026-12-22-19: INV-3 changes for rule 3's choice, with its reason, in its rule, identity, walk and rule 3 row; every identity recomputed at every step; walk row 11 states its choice, and INV-9 steps 8 and 9 and INV-10 step 18 name the step they start from; R1's recommendation goes to medium (0.5), no higher than DEC-020, and R2, R3, R4, R5, R8, R9, R10, R11 and R12 name every decision they rest on; the header no longer says DEC-048 to DEC-056 are at draft; 99 pairs that share a term are added, 364 listed and 946 left out; INV-10 step 25 reaches a case the sources leave open, raised as R17 for Sam Rivera; on Sam Rivera's yes, with INV-3's statement and this line on Sam Rivera's changes to MR-1 and MR-11, applied in Sam Rivera's words. Evidence 0.72, from 0.77: 313 cited, 116 inferred and 5 assumed by count, as the 99 pair rows and R17 add more inferred lines than cited.
- 2026-12-22 · R17 settled, its note and Links: R17 reads A, a read's end, counted if it was never marked, as PRD-001 D57 reads after grill session 8, G67; the Links line says DEC-055 waits for its re-grade; INV-10 step 25, its rows, the identity, the header, the Baseline and the Result line are left to the model station's next walk; S8-4 of RUN-2026-12-22-23, on Sam Rivera's yes. Evidence still 0.72.
```

#### S8-5. RISK-001: the header and baseline name session 8

From: step 7: a PRD change re-reads the register.

Session 8 changes PRD-001, so the register's header and baseline name sessions 2 to 8. No control names D57's words: R17's control names closures "ended by an edit, at once or at the first read that works after a broken feed", and a closure G67 counts is one no edit ends, so it stays true, as the Goals note on the tentative row does. RISK-001 is draft, graded pass, so it goes to a regrade. Recommended: yes.

Header, Subject (`prds/RISK-001-guide-calendar-sync.md`):

Before:

```text
- **Subject:** PRD-001, "Guide calendar sync, a read of busy and free times", at approved, updated 2026-12-22, graded pass, after grill sessions 2 to 7 (PRD-001 D18 to D58). [E: prds/PRD-001-guide-calendar-sync.md] The first draft read PRD-001 at approved, updated 2026-12-20, graded pass, with rules 1 to 14 and D1 to D17, as PRD-001's change log shows. [E: prds/PRD-001-guide-calendar-sync.md] The lenses rated R1 to R19 and read F1 to F16 on that version, in RUN-2026-12-20-22. R1 to R3's controls and R9 were read again after session 2, in RUN-2026-12-20-25 and RUN-2026-12-21-11, and every row and flow was read again on PRD-001 as it stands in RUN-2026-12-21-14; F17 to F19, which sessions 2 and 3 added, and F8 as rule 15 sets it were read in RUN-2026-12-21-14 by money, legal and risk, operations and safety, each apart from the others, and their returns gave R20 to R37 and one change to R2. This is the first register on it; PRD-001's own Risks section stood in until now, and its one register row (the data protection review, Q2) is R9 here. Every row and flow that rested on grill session 4 was read again on its answers in RUN-2026-12-21-15, which named the controls session 4 chose. The risk cells of R2, R10, R20 to R22, R25 to R28, R32, R35 and R38 to R41 say what holds with those controls in place (PRD-001 D34 to D49), while each row's likelihood and impact, with the reasons beside them, stay as the lenses rated them in RUN-2026-12-21-14, before session 4, for the register's next review.
```

After:

```text
- **Subject:** PRD-001, "Guide calendar sync, a read of busy and free times", at approved, updated 2026-12-22, graded pass, after grill sessions 2 to 8 (PRD-001 D18 to D58). [E: prds/PRD-001-guide-calendar-sync.md] The first draft read PRD-001 at approved, updated 2026-12-20, graded pass, with rules 1 to 14 and D1 to D17, as PRD-001's change log shows. [E: prds/PRD-001-guide-calendar-sync.md] The lenses rated R1 to R19 and read F1 to F16 on that version, in RUN-2026-12-20-22. R1 to R3's controls and R9 were read again after session 2, in RUN-2026-12-20-25 and RUN-2026-12-21-11, and every row and flow was read again on PRD-001 as it stands in RUN-2026-12-21-14; F17 to F19, which sessions 2 and 3 added, and F8 as rule 15 sets it were read in RUN-2026-12-21-14 by money, legal and risk, operations and safety, each apart from the others, and their returns gave R20 to R37 and one change to R2. This is the first register on it; PRD-001's own Risks section stood in until now, and its one register row (the data protection review, Q2) is R9 here. Every row and flow that rested on grill session 4 was read again on its answers in RUN-2026-12-21-15, which named the controls session 4 chose. The risk cells of R2, R10, R20 to R22, R25 to R28, R32, R35 and R38 to R41 say what holds with those controls in place (PRD-001 D34 to D49), while each row's likelihood and impact, with the reasons beside them, stay as the lenses rated them in RUN-2026-12-21-14, before session 4, for the register's next review.
```

Output contract, Baseline (`prds/RISK-001-guide-calendar-sync.md`):

Before:

```text
| Baseline | PRD-001 at approved, updated 2026-12-22, graded pass, after grill sessions 2 to 7, with the controls in the header, R2's and R22's not in place until Q11. [E: prds/PRD-001-guide-calendar-sync.md] The first draft's baseline was PRD-001 at approved, updated 2026-12-20, graded pass. [E: prds/PRD-001-guide-calendar-sync.md] Double-bookings were 230 of 8,337 bookings in the last four weeks of the funnel export, about 2.8%, the rate the read sets out to cut. [E: signals/2026-11-30-booking-funnel.csv] |
```

After:

```text
| Baseline | PRD-001 at approved, updated 2026-12-22, graded pass, after grill sessions 2 to 8, with the controls in the header, R2's and R22's not in place until Q11. [E: prds/PRD-001-guide-calendar-sync.md] The first draft's baseline was PRD-001 at approved, updated 2026-12-20, graded pass. [E: prds/PRD-001-guide-calendar-sync.md] Double-bookings were 230 of 8,337 bookings in the last four weeks of the funnel export, about 2.8%, the rate the read sets out to cut. [E: signals/2026-11-30-booking-funnel.csv] |
```

Change log, new top line (`prds/RISK-001-guide-calendar-sync.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22 · Grill session 8 (RUN-2026-12-22-23), G67, on Sam Rivera's yes: the header and the baseline name PRD-001 at approved after grill sessions 2 to 8 (D18 to D58); no control changes, as R17's names closures an edit ends, at once or at the first read that works after a broken feed, which D57's condition leaves as they were. Risk, likelihood and impact words stay as the lenses rated them, for the next review.

```

#### S8-6. Session 8 in the grill record

From: G67 and G68; the grill record shape.

Session 8 is appended after session 7, laid out as session 7 is. Session 7 stays as it was recorded, its D57 line included, as grill-me never rewrites an earlier session. The header's branch count is recounted from the Questions table: two rows, one open. The Changes made line reads as it will on the apply, naming the file your answers go in, `factory/runs/RUN-2026-12-22-23/sam-review.md`. The confirmation comes last, after the apply. `sources` gains Sam Rivera's answer and this session's transcript.

Session 8, appended after the last line (`prds/PRD-001-grill.md`):

Before:

```text
Sam Rivera, 2026-12-22, having read session 7 top to bottom on the real file, after round 2 of RUN-2026-12-22-15 and the changes in `factory/runs/RUN-2026-12-22-15/sam-review-2.md`: "I've read session 7 as it now stands, my changes included. G64 and G65 are recorded with my answers from RUN-2026-12-22-13, A and A, and G66 with my answer, A. D57 and D58 carry them in PRD-001 in the words I said yes to, and DEC-055 and DEC-056 hold them at draft until their grade. MOD-001's walk of INV-10 and STORY-019's re-cut stay open, as the record says. Every line is true to the files. I confirm it as a true record of the session." [E: Sam Rivera, 2026-12-22]
```

After:

```text
Sam Rivera, 2026-12-22, having read session 7 top to bottom on the real file, after round 2 of RUN-2026-12-22-15 and the changes in `factory/runs/RUN-2026-12-22-15/sam-review-2.md`: "I've read session 7 as it now stands, my changes included. G64 and G65 are recorded with my answers from RUN-2026-12-22-13, A and A, and G66 with my answer, A. D57 and D58 carry them in PRD-001 in the words I said yes to, and DEC-055 and DEC-056 hold them at draft until their grade. MOD-001's walk of INV-10 and STORY-019's re-cut stay open, as the record says. Every line is true to the files. I confirm it as a true record of the session." [E: Sam Rivera, 2026-12-22]

## Session 8 · 2026-12-22

Mode: PRD · Subject: PRD-001 at approved, updated 2026-12-22, graded pass, on the break MOD-001 raised in RUN-2026-12-22-21 (R17) · Answered by: Sam Rivera, in writing · Branches: 2 walked, 1 open (G68) · Gap lenses: rule 14, D30, D31, D33, D50, D51, D57 and D58 walked over two passes: the first raised G68, the second added nothing
Every turn, with each question's options, the floor it touches and the reasons, and the lens walk: `factory/runs/RUN-2026-12-22-23/grill-transcript.md`. G67 was put to Sam Rivera as MOD-001's R17 in `factory/runs/RUN-2026-12-22-21/sam-round-3.md`, question 6, and answered in `factory/runs/RUN-2026-12-22-21/sam-review.md`, part 2, with DEC-002 criterion 4 word for word and the figure; it is recorded here, not asked again. G68 is put to Sam Rivera in `factory/runs/RUN-2026-12-22-23/sam-round-1.md`. Each change, before and after: `factory/runs/RUN-2026-12-22-23/drafts.md`.
Not settled here: MOD-001's walk of INV-10 at step 25, its rows, its identity, its header, its Baseline and the Result line, which the model station walks again under D57 as amended; STORY-019's re-cut, which goes to prd-to-stories with AC4, E20, the rule 14 quote and the Edges line; DEC-055's re-grade; and G68, open.

### Questions
| G | Branch | Question | Recommended | Answer | Outcome | Decision |
|---|---|---|---|---|---|---|
| G67 | Words and measure · rule 14, D33, D50, D57 · MOD-001 R17 | When an edit moves a departure clear of a busy time held from a feed that cannot be read, a later edit moves it back over that time before any read works, and the first read that works finds the time gone from the feed or shown free, does the closure end as an edit's lift, uncounted, as D57's words read, or as a read's end, counted if it was never marked? | A: a read's end, counted, as step 22; D57, rule 14's line on it and DEC-055 gain a condition | A | taken | PRD-001 D57 |
| G68 | Words and measure · rule 14, D57 · lens walk | Rule 14's tester lines give a figure for each case D57 and D58 decide. Does its last tester line gain the case G67 counts, so a tester can check it? | A: yes, a clause after D57's tester line | awaiting Sam Rivera | open | none yet |

### Decisions reached
- Words and measure, rule 14: D57 ends a closure as an edit's lift at the first read that works only while the departure is still clear of that time; once a later edit moves the departure back over that time before that read, no edit lifts the close there, and the closure ends as a read's end when the time goes, counted if it was never marked (PRD-001 D57; `decisions/DEC-055-a-lift-that-waits-for-a-read-ends-uncounted.md`, amended).
- Settled from sources in the lens walk, with no question: a time gone from the feed or shown free before the first read that works, with the departure still clear of it, ends the closure at that read as an edit's lift, uncounted (G66, MOD-001 step 23), as before; a departure moved back over a time still in the feed at that read stays closed and the closure goes on (step 22, D30), as before; a departure moved clear, back and clear again before that read is judged at that read as the last edit left it (rule 2, D50), so D57 ends the closure uncounted; a departure moved clear of one held busy time but onto another stays closed by that one (rule 2 lifts only the close of a time it no longer overlaps), so no read opens it and the closure goes on, to end as rule 14 reads; a time shown free, not gone, with the departure back over it ends the closure as G67's does; on a departure naming two pilot guides the closure joins each one's counts, with one mark (D51), and a switch's closure (D58) ends as any other; the condition reads only the departure's span and the busy time already held, so nothing new is stored, and rule 1, Scope, Q2 and DEC-002 criterion 4 stand; the Goals note on the tentative row and RISK-001's R17 control name closures an edit ends, which the condition leaves as they were.

### Calls made for the owner (provisional, veto welcome)
- The condition goes into rule 14's D57 line and D57 after the time's three states, "still in the feed and clear of the departure, or gone from the feed or shown free", so it holds for each, and into the tester line after "when that read opens it". Sam Rivera's answer named the lines, not the place.
- STORY-019's lines that hold D57's words, AC4, E20, the rule 14 quote and the Edges line, are left to prd-to-stories' re-cut, which is under way, and not drafted here.

### Deferred, each with an owner
- Carried without a question: PRD-001 Q1, Q2, Q3 and Q6 to Q15, each with its owner and date.

### Assumptions now on the record
- None new.

### Changes made to the PRD
- [x] S8-1 of `factory/runs/RUN-2026-12-22-23/drafts.md`: rule 14, D57, Related, the change log and the evidence share. Applied on Sam Rivera's yes to the exact lines in `factory/runs/RUN-2026-12-22-23/sam-review.md`, as an amend-approved-artifact, so PRD-001 stays approved.

### Sharpest remaining risk
D57 now turns on where the departure sits at the first read that works after a broken feed, and the counts keep no times, so the week-six share cannot show which closures ended as a lift and which as a read's end. If edits during broken feeds are common, the share can read high or low by that alone. Confidence that D57 holds as amended: medium (0.5), no higher than DEC-055 (0.5), DEC-048 (0.5), DEC-032 (0.5) or DEC-023 (0.5); the week-six ask of the pilot guides who edited a departure while a feed was broken would lower it, or raise it no higher than those allow.

### Confirmation
Not yet given. Sam Rivera confirms session 8 after G68 is answered and the changes are applied, having read it top to bottom on the real file.
```

Frontmatter, `sources` (`prds/PRD-001-grill.md`):

Before:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, factory/runs/RUN-2026-12-20-6/grill-transcript.md, factory/runs/RUN-2026-12-20-7/grill-transcript.md, factory/runs/RUN-2026-12-20-25/grill-transcript.md, factory/runs/RUN-2026-12-21-11/grill-transcript.md, factory/runs/RUN-2026-12-21-15/grill-transcript.md, factory/runs/RUN-2026-12-22-8/sam-review.md, factory/runs/RUN-2026-12-22-9/grill-transcript.md, factory/runs/RUN-2026-12-22-13/sam-review.md, factory/runs/RUN-2026-12-22-15/grill-transcript.md]
```

After:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, factory/runs/RUN-2026-12-20-6/grill-transcript.md, factory/runs/RUN-2026-12-20-7/grill-transcript.md, factory/runs/RUN-2026-12-20-25/grill-transcript.md, factory/runs/RUN-2026-12-21-11/grill-transcript.md, factory/runs/RUN-2026-12-21-15/grill-transcript.md, factory/runs/RUN-2026-12-22-8/sam-review.md, factory/runs/RUN-2026-12-22-9/grill-transcript.md, factory/runs/RUN-2026-12-22-13/sam-review.md, factory/runs/RUN-2026-12-22-15/grill-transcript.md, factory/runs/RUN-2026-12-22-21/sam-review.md, factory/runs/RUN-2026-12-22-23/grill-transcript.md]
```

### Part B: G68, only on A

#### S8-7. Amber: G68 on A: rule 14's tester line, and the record

From: G68, put to you in `sam-round-1.md`; only if you answer A. Only if you answer A to G68.

Only if you answer A, after S8-1 and S8-6. Rule 14's last tester line gains the case G67 counts, so a tester can check the figure; the "and" before D57's tester line moves to the new last clause. No sentence is added. The record shows G68 answered and no branch open. The transcript's G68 answer is your words, copied in at the apply. PRD-001 stays approved with exactly these lines if you say yes. A B answer leaves rule 14 as S8-1 leaves it, and drafts only the record's lines.

Amber, rules, rule 14 (whole line, after S8-1) (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
14. During the pilot, Waypoint keeps two counts for each pilot guide, and no times: the closures their busy times make, one each time a departure open to new bookings closes because a busy time now overlaps it, the office's switch from keep open to close over a held busy time included (rule 3, PRD-001 D58), however many busy times close it at once, so a busy time that moves but still overlaps a departure it closed starts no new closure (PRD-001 D26, D30); and the closures from tentative times that never firmed up. A tentative time firms up when a later read shows it busy at the same start and end, and is then stored as busy. When a read that works finds the last busy time holding a closure gone from the feed or shown free, whichever comes first, the closure ends, and the second count goes up by one unless a busy time not marked tentative, or one that firmed up, held that closure at any point, which Waypoint knows from one mark it keeps on each closure while the closure lasts, with no time (PRD-001 D31); that is the read at which rule 5 stops holding the departure. Removing a feed (rule 7), a guide leaving (rule 11) and untying a company feed (rule 12) delete the busy times but not these counts, and a tentative time deleted that way is not counted as never firmed up, nor is a closure that ends that way, nor one that ends when an edit to its departure lifts its close (rule 2), whose mark goes with it at the edit (PRD-001 D20, D33); when an edit moves a departure clear of a busy time held from a feed that cannot be read, and the first read that works finds that time still in the feed and clear of the departure, or gone from the feed or shown free, while the departure is still clear of that time, the closure ends at that read as an edit's lift, uncounted, and its mark goes (PRD-001 D50, D57). Nothing in Waypoint shows the counts or the marks, and they are deleted once the week-six read is done, by 30 June 2027 at the latest (PRD-001 D8). A tester whose tentative time closes two departures and who then deletes it from their calendar finds the second count up by two, and so does a tester who marks that time free in their calendar; a tester who removes the feed instead finds it unchanged. A tester whose busy time and tentative time close one departure in the same read finds the first count up by one, and the second count unchanged when the tentative time goes and still unchanged when the busy time goes after it; a tester whose tentative time moves but still overlaps the departure it closed finds both counts unchanged; a tester whose tentative time firms up, is marked tentative again and then goes finds the second count unchanged; a tester who moves a departure's start so that the tentative time that closed it no longer overlaps it finds both counts unchanged, and the second count still unchanged when that time later goes; a tester whose office switches a departure kept open over their tentative time to close finds the first count up by one, and the second count up by one when that time then goes; and a tester who moves a departure's start clear of the tentative time that closed it while their feed cannot be read finds the departure closed until a read works, and both counts unchanged when that read opens it while the departure is still clear of that time, whether the time is then still in the feed or gone (PRD-001 D26, D30, D31, D32, D33, D57, D58).
```

After:

```text
14. During the pilot, Waypoint keeps two counts for each pilot guide, and no times: the closures their busy times make, one each time a departure open to new bookings closes because a busy time now overlaps it, the office's switch from keep open to close over a held busy time included (rule 3, PRD-001 D58), however many busy times close it at once, so a busy time that moves but still overlaps a departure it closed starts no new closure (PRD-001 D26, D30); and the closures from tentative times that never firmed up. A tentative time firms up when a later read shows it busy at the same start and end, and is then stored as busy. When a read that works finds the last busy time holding a closure gone from the feed or shown free, whichever comes first, the closure ends, and the second count goes up by one unless a busy time not marked tentative, or one that firmed up, held that closure at any point, which Waypoint knows from one mark it keeps on each closure while the closure lasts, with no time (PRD-001 D31); that is the read at which rule 5 stops holding the departure. Removing a feed (rule 7), a guide leaving (rule 11) and untying a company feed (rule 12) delete the busy times but not these counts, and a tentative time deleted that way is not counted as never firmed up, nor is a closure that ends that way, nor one that ends when an edit to its departure lifts its close (rule 2), whose mark goes with it at the edit (PRD-001 D20, D33); when an edit moves a departure clear of a busy time held from a feed that cannot be read, and the first read that works finds that time still in the feed and clear of the departure, or gone from the feed or shown free, while the departure is still clear of that time, the closure ends at that read as an edit's lift, uncounted, and its mark goes (PRD-001 D50, D57). Nothing in Waypoint shows the counts or the marks, and they are deleted once the week-six read is done, by 30 June 2027 at the latest (PRD-001 D8). A tester whose tentative time closes two departures and who then deletes it from their calendar finds the second count up by two, and so does a tester who marks that time free in their calendar; a tester who removes the feed instead finds it unchanged. A tester whose busy time and tentative time close one departure in the same read finds the first count up by one, and the second count unchanged when the tentative time goes and still unchanged when the busy time goes after it; a tester whose tentative time moves but still overlaps the departure it closed finds both counts unchanged; a tester whose tentative time firms up, is marked tentative again and then goes finds the second count unchanged; a tester who moves a departure's start so that the tentative time that closed it no longer overlaps it finds both counts unchanged, and the second count still unchanged when that time later goes; a tester whose office switches a departure kept open over their tentative time to close finds the first count up by one, and the second count up by one when that time then goes; a tester who moves a departure's start clear of the tentative time that closed it while their feed cannot be read finds the departure closed until a read works, and both counts unchanged when that read opens it while the departure is still clear of that time, whether the time is then still in the feed or gone; and a tester who then moves it back over that time before a read works, and deletes the time, finds the second count up by one at the first read that works (PRD-001 D26, D30, D31, D32, D33, D57, D58).
```

Amber, change log, new top line (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22 · Rule 14: its last tester line gains the case G67 counts, an edit back over the time before a read works, and the time deleted, with the second count up by one at the first read that works. The evidence share is recounted: 121 cited, 113 inferred and 11 assumed, 0.49, as it was. Grill session 8, G68, raised in its lens walk, drafted in RUN-2026-12-22-23, as an amend-approved-artifact, on Sam Rivera's yes.

```

Grill record, session 8 header (after S8-6) (`prds/PRD-001-grill.md`):

Before:

```text
Mode: PRD · Subject: PRD-001 at approved, updated 2026-12-22, graded pass, on the break MOD-001 raised in RUN-2026-12-22-21 (R17) · Answered by: Sam Rivera, in writing · Branches: 2 walked, 1 open (G68) · Gap lenses: rule 14, D30, D31, D33, D50, D51, D57 and D58 walked over two passes: the first raised G68, the second added nothing
```

After:

```text
Mode: PRD · Subject: PRD-001 at approved, updated 2026-12-22, graded pass, on the break MOD-001 raised in RUN-2026-12-22-21 (R17) · Answered by: Sam Rivera, in writing · Branches: 2 walked, none open · Gap lenses: rule 14, D30, D31, D33, D50, D51, D57 and D58 walked over two passes: the first raised G68, the second added nothing
```

Grill record, session 8 Not settled line (after S8-6) (`prds/PRD-001-grill.md`):

Before:

```text
Not settled here: MOD-001's walk of INV-10 at step 25, its rows, its identity, its header, its Baseline and the Result line, which the model station walks again under D57 as amended; STORY-019's re-cut, which goes to prd-to-stories with AC4, E20, the rule 14 quote and the Edges line; DEC-055's re-grade; and G68, open.
```

After:

```text
Not settled here: MOD-001's walk of INV-10 at step 25, its rows, its identity, its header, its Baseline and the Result line, which the model station walks again under D57 as amended; STORY-019's re-cut, which goes to prd-to-stories with AC4, E20, the rule 14 quote and the Edges line; and DEC-055's re-grade.
```

Grill record, G68 row (after S8-6) (`prds/PRD-001-grill.md`):

Before:

```text
| G68 | Words and measure · rule 14, D57 · lens walk | Rule 14's tester lines give a figure for each case D57 and D58 decide. Does its last tester line gain the case G67 counts, so a tester can check it? | A: yes, a clause after D57's tester line | awaiting Sam Rivera | open | none yet |
```

After:

```text
| G68 | Words and measure · rule 14, D57 · lens walk | Rule 14's tester lines give a figure for each case D57 and D58 decide. Does its last tester line gain the case G67 counts, so a tester can check it? | A: yes, a clause after D57's tester line | A | taken | PRD-001 rule 14, the tester line on D57 |
```

Grill record, Decisions reached (after S8-6) (`prds/PRD-001-grill.md`):

Before:

```text
- Words and measure, rule 14: D57 ends a closure as an edit's lift at the first read that works only while the departure is still clear of that time; once a later edit moves the departure back over that time before that read, no edit lifts the close there, and the closure ends as a read's end when the time goes, counted if it was never marked (PRD-001 D57; `decisions/DEC-055-a-lift-that-waits-for-a-read-ends-uncounted.md`, amended).
```

After:

```text
- Words and measure, rule 14: D57 ends a closure as an edit's lift at the first read that works only while the departure is still clear of that time; once a later edit moves the departure back over that time before that read, no edit lifts the close there, and the closure ends as a read's end when the time goes, counted if it was never marked (PRD-001 D57; `decisions/DEC-055-a-lift-that-waits-for-a-read-ends-uncounted.md`, amended).
- Words and measure, rule 14: its last tester line gains the case G67 counts: a tester who moves a departure back over the time before a read works, and deletes the time, finds the second count up by one at the first read that works (G68).
```

Grill record, Changes made (after S8-6) (`prds/PRD-001-grill.md`):

Before:

```text
- [x] S8-1 of `factory/runs/RUN-2026-12-22-23/drafts.md`: rule 14, D57, Related, the change log and the evidence share. Applied on Sam Rivera's yes to the exact lines in `factory/runs/RUN-2026-12-22-23/sam-review.md`, as an amend-approved-artifact, so PRD-001 stays approved.
```

After:

```text
- [x] S8-1 of `factory/runs/RUN-2026-12-22-23/drafts.md`: rule 14, D57, Related, the change log and the evidence share. Applied on Sam Rivera's yes to the exact lines in `factory/runs/RUN-2026-12-22-23/sam-review.md`, as an amend-approved-artifact, so PRD-001 stays approved.
- [x] S8-7 of `factory/runs/RUN-2026-12-22-23/drafts.md`, G68: rule 14's tester line, the change log and the evidence share. Applied on Sam Rivera's A and yes to the exact lines in `factory/runs/RUN-2026-12-22-23/sam-review.md`, as an amend-approved-artifact, so PRD-001 stays approved.
```

### Part C: the confirmation

#### S8-8. Session 8's confirmation, asked last

From: the grill record: the person confirms the record last, after the last change. Asked last, after the apply.

Asked only after every other item is applied: you read session 8 top to bottom on the real file, and your words replace the waiting line, quoted and labelled with your name and the date. Nothing goes to the grader before it.

Grill record, session 8 Confirmation (after the apply) (`prds/PRD-001-grill.md`):

Before:

```text
Not yet given. Sam Rivera confirms session 8 after G68 is answered and the changes are applied, having read it top to bottom on the real file.
```

After:

```text
Sam Rivera, <date>, having read session 8 top to bottom on the real file: "<Sam Rivera's words>" [E: Sam Rivera, <date>]
```

Dropped as unchanged, their before equal to their after: S8-1, Frontmatter, `evidence`; S8-7, Frontmatter, `evidence`.

## The sweeps

**The wording sweep.** Lines in the workspace that hold D57's words, found with `grep` for "still in the feed and clear of the departure", "whether the time is then still in the feed or gone" and "at the first read that works":

- Rule 14's D57 line and tester line, and D57: S8-1. DEC-055's Decision: S8-2.
- The grill record, session 7's D57 line in Decisions reached: stays, as grill-me never rewrites an earlier session; session 8 records the change.
- The track record's DEC-055 row: stays as it was called; S8-3 adds a row.
- RISK-001's R17 control and its session 7 change log line, and PRD-001's Goals note on the tentative row: each names closures an edit ends, at once or at the first read that works after a broken feed. A closure G67 counts is one no edit ends, so each stays true. S8-5 names session 8 in RISK-001's header and baseline only.
- MOD-001's walk text on step 20, its D57 contradiction row and step 25: the model station's walk, not drafted here. S8-4 drafts R17's row, its note, Links and a change log line.
- STORY-019: listed below for prd-to-stories, not drafted.

**Stories, counted for prd-to-stories.** Criteria that cite rule 14, D57 or DEC-055, by `grep` over every story's criteria: 9, all in STORY-019, AC1 to AC9; no other story has one. Of those, 1 holds the words this session changes: AC4, which quotes rule 14's fourth sentence on D57 and cites D57. AC1 to AC3 and AC5 to AC9 cite rule 14's first, second, third or fifth sentence, or the Goals note, which this session leaves as they are. STORY-019's other lines that hold D57 or rule 14's changed sentences: E19 and E20 (both still true, as the departure is still clear at the read), the Edges line, the rule 14 quote in Constraints, which must re-quote rule 14 whole, the Must hold line for AC4 and the Links line. G67's case has no example yet, and G68's tester line, on A, has none either. STORY-019 is 534 words with 9 criteria by `count-words.mjs`, already listed for a re-cut.

**Confidences that share a bet**, each read from its file:

- G67's answer, medium (0.5), against DEC-055, DEC-048, DEC-032 and DEC-023, each medium (0.5): not above any.
- DEC-055 as amended, medium (0.5), against DEC-048, DEC-032 and DEC-023, each medium (0.5): not above any. Its status line is unchanged.
- G68's recommendation, medium (0.5), against DEC-055 (0.5): not above it.
- Session 8's sharpest remaining risk, medium (0.5), against DEC-055, DEC-048, DEC-032 and DEC-023: not above any.
- MOD-001's R17 recommendation, medium (0.5), as its row gives it: unchanged by S8-4.
- RISK-001's R17, low (0.4), under DEC-056 (0.4) with DEC-055 (0.5) above it: unchanged.

**Check date.** DEC-055's check date, 2027-06-30, asks each pilot guide told a feed could not be read whether they edited a departure while it was broken. That reaches G67's case too, as a guide who moved a departure back can say so. Unchanged.


## Checks on the copies

Two copies of the real tree: A with S8-1 to S8-7, G68 answered A; B with S8-1 to S8-6. On each, with this folder's files in:

- Workspace check: 2 problems on each copy, both the gate S8-2 opens on purpose. PRD-001 is approved and cites DEC-055, and DEC-055 reads graded none until its re-grade; the same gate shows on DEC-055 as a decision PRD-001 builds on. Both clear when DEC-055's re-grade passes. The real tree passes today.
- `--hedges`, `--movers` and `--stale` on PRD-001, DEC-055, the track record, MOD-001, RISK-001, the grill record and this folder's files: nothing on either copy.
- `--unlabelled`: against the real tree, the artifacts gain 18 lines on copy A and 16 on copy B. Each is a line of a kind its peers already carry: session 8's header, table rows, settled cases and record lines in the grill record (16 on A, 14 on B), the new track record row, and MOD-001's Links line. PRD-001, DEC-055 and RISK-001 gain none. This folder's own files list 94 more, the same on both copies and the real tree.
- Shares, by the workspace check's count: PRD-001 121 cited, 113 inferred and 11 assumed, 0.49, as it was, so its evidence edits drop as unchanged; DEC-055 9 cited, 7 inferred, 0.56, from 0.50; MOD-001 still 0.72, as its change log line says; RISK-001 unchanged.
- `check-set.mjs`: the same 11 lines as the real tree, none in STORY-019.
- Quotes: every quote of Sam Rivera in the drafts is copied from `factory/runs/RUN-2026-12-22-21/sam-review.md` by command and matched there. DEC-055's new quote of MOD-001 rests on a line of MOD-001 that carries an [E:] label, and the check's quote test passes.


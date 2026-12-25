---
id: RUN-2026-12-22-15-drafts
type: run
title: PRD-001 grill session 7 drafts, S7-1 to S7-9
status: draft
station: grill
owner: Sam Rivera
links: [RUN-2026-12-22-15-transcript, RUN-2026-12-22-13-review, PRD-001, PRD-001-grill, RISK-001, MOD-001, STORY-019, DEC-002, DEC-023, DEC-029, DEC-032, DEC-048, DEC-051]
sources: [factory/runs/RUN-2026-12-22-13/sam-review.md, factory/runs/RUN-2026-12-22-13/sam-round-1.md, factory/runs/RUN-2026-12-22-13/drafts.md, factory/runs/RUN-2026-12-22-15/grill-transcript.md, prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, prds/RISK-001-guide-calendar-sync.md, models/MOD-001-departure-availability.md, stories/STORY-019-keep-the-pilot-counts-for-each-guide.md, record/track-record.md, decisions/DEC-002-guide-calendar-sync-verdict.md]
updated: 2026-12-22
graded: none
light: amber
---

# PRD-001 grill session 7 drafts, S7-1 to S7-9

MOD-001's walk in RUN-2026-12-22-13 raised two breaks in rule 14's counts, R15 and R16, and Sam Rivera answered A to each in `factory/runs/RUN-2026-12-22-13/sam-review.md`, part 2, and sent both to this session. This round drafts every line the two answers change, raises G66 from the session's lens walk with a recommended answer, and drafts its lines on A, so a yes needs no second round. MOD-001 is touched only in R15's and R16's rows and the lines that name them; its walks go back to domain-model.

Each before was matched once in its real file on 2026-12-22, or, where an edit says "after S7-n", once in the text that item leaves. The set was applied in order to two copies, one with G66 answered A and one without; the checks below name every gate each raises. Nothing is applied to the real files.

- **Part A, G64 and G65, S7-1 to S7-6.** S7-1 is Amber: PRD-001 is approved, so it stays approved only on Sam Rivera's yes to these exact lines. Then DEC-055 and DEC-056 with the track record, MOD-001's two rows, RISK-001, STORY-019 and session 7 in the grill record.
- **Part B, G66, S7-7 and S7-8.** Only if Sam Rivera answers A. S7-7 is Amber.
- **Part C, the confirmation, S7-9.** Asked only after the rest is applied.

When applied: each changed file's `updated` already reads 2026-12-22, and the track record has none; if the apply falls later, `updated`, the change log lines and the new files' dates take that date. Then MOD-001 goes to domain-model for a walk of INV-10 under D57 and D58, and, once session 7 is confirmed, DEC-055, DEC-056 and the session go to a grader.

| File | Items (S7-) | Edits |
|---|---|---|
| `prds/PRD-001-guide-calendar-sync.md` | 1, 7 | 9 |
| `decisions/DEC-055-a-lift-that-waits-for-a-read-ends-uncounted.md` | 2, 8 | 7 |
| `decisions/DEC-056-a-switch-to-close-starts-a-closure.md` | 2 | 1 |
| `record/track-record.md` | 2, 8 | 4 |
| `models/MOD-001-departure-availability.md` | 3 | 5 |
| `prds/RISK-001-guide-calendar-sync.md` | 4 | 4 |
| `stories/STORY-019-keep-the-pilot-counts-for-each-guide.md` | 5, 8 | 21 |
| `prds/PRD-001-grill.md` | 6, 8, 9 | 9 |

## The items

### Part A: G64 and G65

#### S7-1. Amber: PRD-001's lines for G64 and G65

From: G64 and G65, Sam Rivera's answers to MOD-001 R15 and R16 in `factory/runs/RUN-2026-12-22-13/sam-review.md`, part 2.

Rule 14 gains R16's switch in its first sentence and R15's delayed lift in its fourth, each inside its sentence, so no sentence a story cites moves, and one tester line for each in its last sentence. The Goals note names D57's closures among those that count only in the whole, beside D33's. D57 and D58 record the answers; Related names DEC-055 and DEC-056. Shown before and after as an amend-approved-artifact: PRD-001 stays approved only on your yes to these exact lines.

Amber, rules, rule 14 (whole line) (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
14. During the pilot, Waypoint keeps two counts for each pilot guide, and no times: the closures their busy times make, one each time a departure open to new bookings closes because a busy time now overlaps it, however many busy times close it at once, so a busy time that moves but still overlaps a departure it closed starts no new closure (PRD-001 D26, D30); and the closures from tentative times that never firmed up. A tentative time firms up when a later read shows it busy at the same start and end, and is then stored as busy. When a read that works finds the last busy time holding a closure gone from the feed or shown free, whichever comes first, the closure ends, and the second count goes up by one unless a busy time not marked tentative, or one that firmed up, held that closure at any point, which Waypoint knows from one mark it keeps on each closure while the closure lasts, with no time (PRD-001 D31); that is the read at which rule 5 stops holding the departure. Removing a feed (rule 7), a guide leaving (rule 11) and untying a company feed (rule 12) delete the busy times but not these counts, and a tentative time deleted that way is not counted as never firmed up, nor is a closure that ends that way, nor one that ends when an edit to its departure lifts its close (rule 2), whose mark goes with it at the edit (PRD-001 D20, D33). Nothing in Waypoint shows the counts or the marks, and they are deleted once the week-six read is done, by 30 June 2027 at the latest (PRD-001 D8). A tester whose tentative time closes two departures and who then deletes it from their calendar finds the second count up by two, and so does a tester who marks that time free in their calendar; a tester who removes the feed instead finds it unchanged. A tester whose busy time and tentative time close one departure in the same read finds the first count up by one, and the second count unchanged when the tentative time goes and still unchanged when the busy time goes after it; a tester whose tentative time moves but still overlaps the departure it closed finds both counts unchanged; a tester whose tentative time firms up, is marked tentative again and then goes finds the second count unchanged; and a tester who moves a departure's start so that the tentative time that closed it no longer overlaps it finds both counts unchanged, and the second count still unchanged when that time later goes (PRD-001 D26, D30, D31, D32, D33).
```

After:

```text
14. During the pilot, Waypoint keeps two counts for each pilot guide, and no times: the closures their busy times make, one each time a departure open to new bookings closes because a busy time now overlaps it, the office's switch from keep open to close over a held busy time included (rule 3, PRD-001 D58), however many busy times close it at once, so a busy time that moves but still overlaps a departure it closed starts no new closure (PRD-001 D26, D30); and the closures from tentative times that never firmed up. A tentative time firms up when a later read shows it busy at the same start and end, and is then stored as busy. When a read that works finds the last busy time holding a closure gone from the feed or shown free, whichever comes first, the closure ends, and the second count goes up by one unless a busy time not marked tentative, or one that firmed up, held that closure at any point, which Waypoint knows from one mark it keeps on each closure while the closure lasts, with no time (PRD-001 D31); that is the read at which rule 5 stops holding the departure. Removing a feed (rule 7), a guide leaving (rule 11) and untying a company feed (rule 12) delete the busy times but not these counts, and a tentative time deleted that way is not counted as never firmed up, nor is a closure that ends that way, nor one that ends when an edit to its departure lifts its close (rule 2), whose mark goes with it at the edit (PRD-001 D20, D33); when an edit moves a departure clear of a busy time held from a feed that cannot be read, and the first read that works finds that time still in the feed and clear of the departure, the closure ends at that read as an edit's lift, uncounted, and its mark goes (PRD-001 D50, D57). Nothing in Waypoint shows the counts or the marks, and they are deleted once the week-six read is done, by 30 June 2027 at the latest (PRD-001 D8). A tester whose tentative time closes two departures and who then deletes it from their calendar finds the second count up by two, and so does a tester who marks that time free in their calendar; a tester who removes the feed instead finds it unchanged. A tester whose busy time and tentative time close one departure in the same read finds the first count up by one, and the second count unchanged when the tentative time goes and still unchanged when the busy time goes after it; a tester whose tentative time moves but still overlaps the departure it closed finds both counts unchanged; a tester whose tentative time firms up, is marked tentative again and then goes finds the second count unchanged; a tester who moves a departure's start so that the tentative time that closed it no longer overlaps it finds both counts unchanged, and the second count still unchanged when that time later goes; a tester whose office switches a departure kept open over their tentative time to close finds the first count up by one, and the second count up by one when that time then goes; and a tester who moves a departure's start clear of the tentative time that closed it while their feed cannot be read finds the departure closed until a read works, and both counts unchanged when that read opens it (PRD-001 D26, D30, D31, D32, D33, D57, D58).
```

Amber, goals and success metrics, the note on the tentative row (whole line) (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
The tentative row rests on three assumptions: a tentative mark is part of the busy and free times DEC-002-C1 allows, though neither DEC-002-C1 nor the strategy names it [A]; the three kinds of feed in the cause review, a guide's own calendar, another marketplace's calendar and an outfitter's booking system, mark tentative times in a form the read can use, which the engineering estimate settles with the feed formats (Q3) [A]; and a tentative time that firms up keeps its start and end, since nothing else ties one read to the next [A]. A closure counts as never firmed up when a read that works finds the last busy time holding it gone from the feed or shown free, and no busy time not marked tentative, nor one that firmed up, held it (rule 14, PRD-001 D31). A time that moves off a departure as it firms up counts the same way, so the share can read high; closures whose busy times are deleted under rules 7, 11 and 12, or still held at week six, and closures that end when an edit lifts their close (PRD-001 D33), count only in the whole, so it can also read low. [I]
```

After:

```text
The tentative row rests on three assumptions: a tentative mark is part of the busy and free times DEC-002-C1 allows, though neither DEC-002-C1 nor the strategy names it [A]; the three kinds of feed in the cause review, a guide's own calendar, another marketplace's calendar and an outfitter's booking system, mark tentative times in a form the read can use, which the engineering estimate settles with the feed formats (Q3) [A]; and a tentative time that firms up keeps its start and end, since nothing else ties one read to the next [A]. A closure counts as never firmed up when a read that works finds the last busy time holding it gone from the feed or shown free, and no busy time not marked tentative, nor one that firmed up, held it (rule 14, PRD-001 D31). A time that moves off a departure as it firms up counts the same way, so the share can read high; closures whose busy times are deleted under rules 7, 11 and 12, or still held at week six, and closures that end when an edit lifts their close, at once or, after a broken feed, at the first read that works (PRD-001 D33, D57), count only in the whole, so it can also read low. [I]
```

Amber, decisions, D57 and D58 (new, after D56) (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
Status: held, open: Q13, through D55. Root decision: `decisions/DEC-054-paid-hold-after-a-naming-gets-the-week.md`.
```

After:

```text
Status: held, open: Q13, through D55. Root decision: `decisions/DEC-054-paid-hold-after-a-naming-gets-the-week.md`.
**PRD-001 D57 · When an edit moves a departure clear of a busy time held from a feed that cannot be read (D50), and the first read that works finds that time still in the feed and clear of the departure, the closure ends at that read as an edit's lift: uncounted, and its mark goes, as D33 has it for an edit that lifts a close at once.**
Why: the second count is for tentative times that came to nothing, and here the time stays in the feed while the departure moved, D33's reason; D50 only makes the lift wait for a read. [I] Counting it would add a closure the edit ended to the share read at week six. [I]
Who and when: Sam Rivera, 2026-12-22, in writing on MOD-001 R15 (`factory/runs/RUN-2026-12-22-13/sam-review.md`, part 2), recorded in grill session 7, G64, words and measure, rule 14, D33 and D50: A: "The closure ends as an edit's lift (D33), uncounted, and its mark goes." [E: Sam Rivera, 2026-12-22]
Turned down: as a read's end, the second count up by one if no mark was set (gives up D7's meaning: the time did not come to nothing, the departure moved); the closure lasting until the time leaves the feed or reads free, though the departure is open (gives up rule 14's tie between a closure and a closed departure).
Status: held. Root decision: `decisions/DEC-055-a-lift-that-waits-for-a-read-ends-uncounted.md`.
**PRD-001 D58 · When the office switches a departure from keep open to close while a held busy time overlaps it (D53), the close is a closure in rule 14's counts: the pilot guide's first count goes up by one, and the closure ends, and counts, as any other.**
Why: the departure goes from open to new bookings to closed with a busy time over it, as D26 counts a closure, and a tentative time that then comes to nothing closed it for nothing, which the second count measures. [I]
Who and when: Sam Rivera, 2026-12-22, in writing on MOD-001 R16 (`factory/runs/RUN-2026-12-22-13/sam-review.md`, part 2), recorded in grill session 7, G65, words and measure, rule 14, D26 and D53: A: "The switch's close is a closure." [E: Sam Rivera, 2026-12-22]
Turned down: only a read or an edit starts a closure (gives up a count of a departure a tentative time kept closed, which can still come to nothing).
Status: held. Root decision: `decisions/DEC-056-a-switch-to-close-starts-a-closure.md`.
```

Amber, related, the grill record line (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
- Grill record: [PRD-001-grill](PRD-001-grill.md), with root decisions DEC-003 to DEC-019, DEC-021 to DEC-032 and DEC-034 to DEC-054 in `decisions/`, DEC-048 to DEC-054 at draft until their grade, DEC-010 superseded by DEC-014
```

After:

```text
- Grill record: [PRD-001-grill](PRD-001-grill.md), with root decisions DEC-003 to DEC-019, DEC-021 to DEC-032 and DEC-034 to DEC-056 in `decisions/`, DEC-048 to DEC-056 at draft until their grade, DEC-010 superseded by DEC-014
```

Amber, change log, new top line (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22 · Rule 14, Goals and success metrics (the note on the tentative row), Decisions D57 and D58 (new) and Related: when an edit moves a departure clear of a busy time held from a feed that cannot be read, and the first read that works finds that time still in the feed, the closure ends at that read as an edit's lift, uncounted, and its mark goes (D57); the office's switch from keep open to close over a held busy time starts a closure in rule 14's counts (D58); rule 14 gains a tester line for each, in its last sentence, and no sentence number moves; Related names DEC-055 and DEC-056. The evidence share is recounted: 118 cited, 112 inferred and 11 assumed, 0.49, as it was. Grill session 7, G64 and G65, from MOD-001 R15 and R16, answered by Sam Rivera in RUN-2026-12-22-13 and drafted in RUN-2026-12-22-15, as an amend-approved-artifact, on Sam Rivera's yes.

```

#### S7-2. DEC-055 and DEC-056, and the track record

From: G64 and G65; the root decision test in the grill record.

Each answer touches DEC-002 criterion 4, the hard floor, which Sam Rivera showed word for word, and reads rule 14's counts, the measure the tentative row reads, as D51 (DEC-049) does, so each is a root decision with its own file. D33, whose case D57 widens, is not one and stays as it is. Each Confidence cell is Sam Rivera's figure and mover, word for word. Each check date names a source that can show the case: the counts hold no times and no departure, so the pilot guides and the offices are asked. No root decision is amended: DEC-048, DEC-023, DEC-032, DEC-029 and DEC-051 keep their calls, so none gains a row. The R15 and R16 rows name what settles them, as R10 to R14's do, and the two new rows are appended after the last row.

New file, `decisions/DEC-055-a-lift-that-waits-for-a-read-ends-uncounted.md`:

```text
---
id: DEC-055
type: decision
title: A lift that waits for a read ends a closure uncounted
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001, DEC-002, DEC-023, DEC-032, DEC-048]
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, models/MOD-001-departure-availability.md, factory/runs/RUN-2026-12-22-13/sam-review.md, factory/runs/RUN-2026-12-22-13/drafts.md, factory/runs/RUN-2026-12-22-15/grill-transcript.md, factory/runs/RUN-2026-12-22-15/drafts.md, decisions/DEC-023-overlap-judged-again-on-edit.md, decisions/DEC-032-one-mark-on-each-closure.md, decisions/DEC-048-broken-feed-close-stays-after-an-edit.md]
evidence: 0.46
updated: 2026-12-22
graded: none
light: amber
---

# A lift that waits for a read ends a closure uncounted

## Decision

When an edit moves a departure clear of a busy time held from a feed that cannot be read, D50 keeps the departure closed until a read works. If the first read that works finds that time still in the feed and clear of the departure, the closure ends at that read as an edit's lift: it is not counted as never firmed up, and its mark goes, as D33 has it for an edit that lifts a close at once.

Decided by Sam Rivera, 2026-12-22, in writing on MOD-001 R15 (`factory/runs/RUN-2026-12-22-13/sam-review.md`, part 2), recorded in PRD-001's grill session 7, G64, words and measure. Carried in PRD-001 D57, rule 14's fourth sentence and the Goals note on the tentative row, and in STORY-019 AC4 and E19. It reads the wait of `decisions/DEC-048-broken-feed-close-stays-after-an-edit.md` and the lift of D33, which rests on `decisions/DEC-032-one-mark-on-each-closure.md` and `decisions/DEC-023-overlap-judged-again-on-edit.md`, and changes none of them.

Status: held · confidence medium (0.5) · check date 2027-06-30

## Context

- DEC-002 criterion 4, the hard floor, word for word: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot." [E: decisions/DEC-002-guide-calendar-sync-verdict.md]
- Rule 14 keeps two counts and one mark on each closure, with no times; this answer stores nothing new and touches no booking or payment step, so the floor holds, as Sam Rivera wrote. [I]
- D33 reads: "A closure that ends when an edit to its departure lifts its close is not counted as never firmed up: it ends at the edit, and its mark goes with it, as when a feed is removed, a guide leaves or a company feed is untied." [E: prds/PRD-001-guide-calendar-sync.md]
- D50 reads: "When an edit moves a departure clear of a busy time held from a feed that cannot be read, the departure stays closed until a read works." [E: prds/PRD-001-guide-calendar-sync.md]
- MOD-001's walk of INV-10, step 20, found the read that opens the departure finds the time neither gone nor free, so "A's second count is 3 if it ends as an edit's lift and 4 if as a read's end with no mark". [E: models/MOD-001-departure-availability.md]
- The second count is for tentative times that came to nothing; here the time stays in the feed, and the departure moved. [I]

## Options

| Option | What it means | What it gives up |
|---|---|---|
| A | As an edit's lift (D33): it ends uncounted and its mark goes | A second count for a tentative time that may later come to nothing [I] |
| B | As a read's end: the second count goes up by one if no mark was set | D7's meaning, as the tentative time did not come to nothing, the departure moved [I] |
| C | The closure lasts until the busy time leaves the feed or reads free, though the departure is open | Rule 14's tie between a closure and a closed departure [I] |

## The choice

Option A, as recommended. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-22-13/sam-review.md`, part 2: "My answer: A." And: "The closure ends as an edit's lift (D33), uncounted, and its mark goes. The second count is for tentative times that came to nothing. Here the time did not come to nothing; the departure moved. D50 only makes the lift wait for a read. Counting it would add a false closure to the share I read at week six." [E: Sam Rivera, 2026-12-22]

## Output contract

| Part | Value |
|---|---|
| Baseline | Before G64, rule 14 named two ends for a closure, a read that finds its last busy time gone or free and an edit's lift, and MOD-001's walk of step 20 found: "Neither of rule 14's ends names this one" [E: factory/runs/RUN-2026-12-22-13/drafts.md] |
| Trade-off | Such a closure counts only in the whole, as D33's do, so the week-six share leaves it out of the second count, and a tentative time that comes to nothing after the lift is not counted. [I] |
| Confidence | Medium (0.5), no higher than DEC-048 (0.5), whose wait it reads, or DEC-032 (0.5) and DEC-023 (0.5), on which D33 rests. The week-six read of how often an edit meets a broken feed would lower it, or raise it no higher than those allow. [I] |
| Check date | 2027-06-30: at the week-six read, Sam Rivera asks each pilot guide who was told a feed could not be read whether they edited a departure's date, start time, length or meeting point while it was broken; the counts hold no times, so they cannot show the case. |

## Change log

- 2026-12-22: drafted in RUN-2026-12-22-15 from PRD-001's grill session 7, G64, as a root decision of PRD-001 (D57), from MOD-001 R15 and Sam Rivera's answer in RUN-2026-12-22-13; applied on Sam Rivera's yes.
```

New file, `decisions/DEC-056-a-switch-to-close-starts-a-closure.md`:

```text
---
id: DEC-056
type: decision
title: A switch to close starts a closure in the pilot counts
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001, DEC-002, DEC-029, DEC-051]
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, models/MOD-001-departure-availability.md, factory/runs/RUN-2026-12-22-13/sam-review.md, factory/runs/RUN-2026-12-22-13/drafts.md, factory/runs/RUN-2026-12-22-15/grill-transcript.md, factory/runs/RUN-2026-12-22-15/drafts.md, decisions/DEC-029-count-a-departure-once.md, decisions/DEC-051-switch-to-close-applies-at-once.md]
evidence: 0.50
updated: 2026-12-22
graded: none
light: amber
---

# A switch to close starts a closure in the pilot counts

## Decision

When the office switches a departure from keep open to close while a held busy time overlaps it, and it closes at once (D53), the close is a closure in rule 14's counts: the pilot guide's first count goes up by one, and the closure ends, and counts, as any other, so a tentative time that held it alone and then comes to nothing raises the second count by one.

Decided by Sam Rivera, 2026-12-22, in writing on MOD-001 R16 (`factory/runs/RUN-2026-12-22-13/sam-review.md`, part 2), recorded in PRD-001's grill session 7, G65, words and measure. Carried in PRD-001 D58 and rule 14's first sentence, and in STORY-019 AC1 and E18. It counts the switch of `decisions/DEC-051-switch-to-close-applies-at-once.md` as `decisions/DEC-029-count-a-departure-once.md` counts a closure, and changes neither.

Status: held · confidence low (0.4) · check date 2027-06-30

## Context

- DEC-002 criterion 4, the hard floor, word for word: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot." [E: decisions/DEC-002-guide-calendar-sync-verdict.md]
- Rule 14 keeps two counts and one mark on each closure, with no times; this answer stores nothing new and touches no booking or payment step, so the floor holds, as Sam Rivera wrote. [I]
- Rule 14 counts "one each time a departure open to new bookings closes because a busy time now overlaps it" [E: prds/PRD-001-guide-calendar-sync.md]
- D53 reads: "When the office switches a departure from keep open to close while a held busy time overlaps it, it closes at once, as an edit does." [E: prds/PRD-001-guide-calendar-sync.md]
- MOD-001's walk of INV-10, step 21, found that rule 14 does not say whether a switch's close is a closure: "E's first count is 2 if so and 1 if not". [E: models/MOD-001-departure-availability.md]
- A departure kept open is open to new bookings, and the switch closes it with a busy time over it. [I]

## Options

| Option | What it means | What it gives up |
|---|---|---|
| A | Yes, as rule 14's first sentence reads: a departure open to new bookings closes and a busy time overlaps it | A count that measures only what the busy time did, since the office's choice closed it [I] |
| B | No, only a read or an edit starts a closure | A count of a departure a tentative time kept closed, which can still come to nothing [I] |

## The choice

Option A, as recommended. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-22-13/sam-review.md`, part 2: "My answer: A." And: "The switch's close is a closure. The departure goes from open to closed with a busy time over it, as D26 counts. If that time is tentative and comes to nothing, it closed the departure for nothing, which is what the second count is for." [E: Sam Rivera, 2026-12-22]

## Output contract

| Part | Value |
|---|---|
| Baseline | Before G65, rule 14's first count was written before D53, and MOD-001's walk of step 21 found that "rule 14 does not say whether that close is a closure" [E: factory/runs/RUN-2026-12-22-13/drafts.md] |
| Trade-off | The first count holds closures the office's switch made over a held busy time, as well as those a busy time made on its own, so the week-six share reads them too; STORY-019 gains an example. [I] |
| Confidence | Low (0.4), no higher than DEC-051 (0.4), whose switch it counts; DEC-029 (0.5), whose one closure per departure it applies, sits above it. The week-six read of how often offices switch to close would lower it, or raise it no higher than DEC-051 allows. [I] |
| Check date | 2027-06-30: at the week-six read, Sam Rivera asks each pilot outfitter's office how often it switched a departure from keep open to close while a busy time overlapped it; the counts hold no departure, so they cannot show the case. |

## Change log

- 2026-12-22: drafted in RUN-2026-12-22-15 from PRD-001's grill session 7, G65, as a root decision of PRD-001 (D58), from MOD-001 R16 and Sam Rivera's answer in RUN-2026-12-22-13; applied on Sam Rivera's yes.
```

Track record, MOD-001 R15 row (`record/track-record.md`):

Before:

```text
| 2026-12-22 | domain-model | MOD-001 R15 | Break: D50 keeps a departure closed after an edit moves it clear of a broken feed's busy time, and the read that opens it finds the time neither gone nor free; rule 14 names neither end; recommend A, it ends as an edit's lift, uncounted | medium (0.5) | 2027-02-26 | open | RUN-2026-12-22-13; queued for Sam Rivera |
```

After:

```text
| 2026-12-22 | domain-model | MOD-001 R15 | Break: D50 keeps a departure closed after an edit moves it clear of a broken feed's busy time, and the read that opens it finds the time neither gone nor free; rule 14 names neither end; recommend A, it ends as an edit's lift, uncounted | medium (0.5) | 2027-02-26 | open | RUN-2026-12-22-13; queued for Sam Rivera; settled by PRD-001 D57 (`decisions/DEC-055-a-lift-that-waits-for-a-read-ends-uncounted.md`), the call, G64 in RUN-2026-12-22-15 |
```

Track record, MOD-001 R16 row (`record/track-record.md`):

Before:

```text
| 2026-12-22 | domain-model | MOD-001 R16 | Break: whether the office's switch to close over a held tentative time (D53) starts a closure in rule 14's counts; recommend A, it does, as rule 14's first sentence reads | medium (0.5) | 2027-02-26 | open | RUN-2026-12-22-13; queued for Sam Rivera |
```

After:

```text
| 2026-12-22 | domain-model | MOD-001 R16 | Break: whether the office's switch to close over a held tentative time (D53) starts a closure in rule 14's counts; recommend A, it does, as rule 14's first sentence reads | medium (0.5) | 2027-02-26 | open | RUN-2026-12-22-13; queued for Sam Rivera; settled by PRD-001 D58 (`decisions/DEC-056-a-switch-to-close-starts-a-closure.md`), the call, G65 in RUN-2026-12-22-15 |
```

Track record, rows appended after the last row (`record/track-record.md`):

Before:

```text
| 2026-12-22 | grill-me | DEC-030 | Booking records count every checkout completed after a read, an edit or the office's switch to close closed its departure; a clash is rule 4's meaning, a held seat after a leaving and a booking completed after a leaving's close included | low (0.4) | 2027-06-30 | open | RUN-2026-12-22-9, round 2; PRD-001 D54, grill session 5, G61; the call widened from the row of 2026-12-21, which stays as it was called |
```

After:

```text
| 2026-12-22 | grill-me | DEC-030 | Booking records count every checkout completed after a read, an edit or the office's switch to close closed its departure; a clash is rule 4's meaning, a held seat after a leaving and a booking completed after a leaving's close included | low (0.4) | 2027-06-30 | open | RUN-2026-12-22-9, round 2; PRD-001 D54, grill session 5, G61; the call widened from the row of 2026-12-21, which stays as it was called |
| 2026-12-22 | grill-me | DEC-055 | A closure whose lift D50 holds back for a read ends at that read as an edit's lift, uncounted, its mark gone, when the read finds the time still in the feed | medium (0.5) | 2027-06-30 | open | RUN-2026-12-22-15; PRD-001 D57, grill session 7, G64, from MOD-001 R15 |
| 2026-12-22 | grill-me | DEC-056 | The office's switch from keep open to close over a held busy time starts a closure in rule 14's counts | low (0.4) | 2027-06-30 | open | RUN-2026-12-22-15; PRD-001 D58, grill session 7, G65, from MOD-001 R16 |
```

#### S7-3. MOD-001: R15's and R16's rows

From: G64 and G65; MOD-001 as domain-model applied it in RUN-2026-12-22-13.

Only the lines session 7 must change: each row's outcome and answer cite the D-entry and decision file that settle it, as R10 to R14's do; the note under the table and the Links line name them; a change log line is appended, as this file's log runs oldest first. Steps 20 and 21 of INV-10's walk, the breaks under it, INV-10's rows, its identity and the Result line still name R15 and R16 as undecided: the model station walks them again, as grill-me step 7 sends a rule change to domain-model. Nothing else in MOD-001 is touched.

Reconciliation, R15 row (`models/MOD-001-departure-availability.md`):

Before:

```text
| R15 | break | INV-10 against rule 14, D33 and D50: a closure whose departure an edit moved clear of a broken feed's busy time | When D50 keeps a departure closed after an edit moves it clear of a busy time held from a feed that cannot be read, and the first read that works opens it while that busy time is still in the feed, how does the closure end in rule 14's counts? | A: as an edit's lift (D33): it ends uncounted and its mark goes; gives up a second count for a tentative time that may later come to nothing. B: as a read's end: the second count goes up by one if no mark was set; gives up D7's meaning, as the tentative time did not come to nothing, the departure moved. C: the closure lasts until the busy time leaves the feed or reads free, though the departure is open; gives up rule 14's tie between a closure and a closed departure | A: D33 leaves a closure uncounted when an edit ends it, because the departure moved while the tentative time stayed in the feed, and rule 14 leaves uncounted every closure that ends for a reason other than the time going [E: prds/PRD-001-guide-calendar-sync.md]; D50 only delays the lift [I]; cost: rule 14's line on an edit's lift gains D50's case | open | Sam Rivera, 2026-12-22, in `factory/runs/RUN-2026-12-22-13/sam-review.md`: A. The closure ends as an edit's lift (D33), uncounted, and its mark goes; A's second count in step 20 is 3. Waits on PRD-001's grill session 7, which drafts rule 14's line for Sam Rivera to answer | Sam Rivera | 2027-02-26 | real: medium (0.5), needs a broken feed, a tentative time and an edit on one pilot guide's departure in one window; recommendation holds: medium (0.5), no higher than DEC-048 (0.5), whose wait it reads, or DEC-032 (0.5) and DEC-023 (0.5), on which D33 rests; the week-six read of how often an edit meets a broken feed would lower it, or raise it no higher than those allow |
```

After:

```text
| R15 | break | INV-10 against rule 14, D33 and D50: a closure whose departure an edit moved clear of a broken feed's busy time | When D50 keeps a departure closed after an edit moves it clear of a busy time held from a feed that cannot be read, and the first read that works opens it while that busy time is still in the feed, how does the closure end in rule 14's counts? | A: as an edit's lift (D33): it ends uncounted and its mark goes; gives up a second count for a tentative time that may later come to nothing. B: as a read's end: the second count goes up by one if no mark was set; gives up D7's meaning, as the tentative time did not come to nothing, the departure moved. C: the closure lasts until the busy time leaves the feed or reads free, though the departure is open; gives up rule 14's tie between a closure and a closed departure | A: D33 leaves a closure uncounted when an edit ends it, because the departure moved while the tentative time stayed in the feed, and rule 14 leaves uncounted every closure that ends for a reason other than the time going [E: prds/PRD-001-guide-calendar-sync.md]; D50 only delays the lift [I]; cost: rule 14's line on an edit's lift gains D50's case | settled | A: it ends as an edit's lift (D33), uncounted, and its mark goes, as recommended (PRD-001 D57, `decisions/DEC-055-a-lift-that-waits-for-a-read-ends-uncounted.md`); A's second count in step 20 is 3. Sam Rivera, 2026-12-22, in `factory/runs/RUN-2026-12-22-13/sam-review.md`, recorded in PRD-001's grill session 7, G64 | Sam Rivera | 2027-02-26 | real: medium (0.5), needs a broken feed, a tentative time and an edit on one pilot guide's departure in one window; recommendation holds: medium (0.5), no higher than DEC-048 (0.5), whose wait it reads, or DEC-032 (0.5) and DEC-023 (0.5), on which D33 rests; the week-six read of how often an edit meets a broken feed would lower it, or raise it no higher than those allow |
```

Reconciliation, R16 row (`models/MOD-001-departure-availability.md`):

Before:

```text
| R16 | break | INV-10 against rule 14 and D53: a switch to close over a held tentative time | When the office switches a departure from keep open to close while a held tentative time overlaps it (D53), does that close start a closure in the pilot guide's counts? | A: yes, as rule 14's first sentence reads: a departure open to new bookings closes and a busy time overlaps it; gives up a count that measures only what the busy time did, since the office's choice closed it. B: no, only a read or an edit starts a closure; gives up a count of a departure a tentative time kept closed, which can still come to nothing | A: the departure goes from open to closed with a busy time over it, as D26 counts a closure, and a tentative time that comes to nothing still closed it for nothing [I]; cost: rule 14 gains a word for the switch, and STORY-019 an example | open | Sam Rivera, 2026-12-22, in `factory/runs/RUN-2026-12-22-13/sam-review.md`: A. The switch's close is a closure; E's first count in step 21 is 2. Waits on PRD-001's grill session 7, which drafts rule 14's line for Sam Rivera to answer | Sam Rivera | 2027-02-26 | real: medium (0.5), rule 14's words reach it but were written before D53; recommendation holds: low (0.4), no higher than DEC-051 (0.4), whose switch it counts, with DEC-029 (0.5), whose one closure per departure it applies, above it; the week-six read of how often offices switch to close would lower it, or raise it no higher than DEC-051 allows |
```

After:

```text
| R16 | break | INV-10 against rule 14 and D53: a switch to close over a held tentative time | When the office switches a departure from keep open to close while a held tentative time overlaps it (D53), does that close start a closure in the pilot guide's counts? | A: yes, as rule 14's first sentence reads: a departure open to new bookings closes and a busy time overlaps it; gives up a count that measures only what the busy time did, since the office's choice closed it. B: no, only a read or an edit starts a closure; gives up a count of a departure a tentative time kept closed, which can still come to nothing | A: the departure goes from open to closed with a busy time over it, as D26 counts a closure, and a tentative time that comes to nothing still closed it for nothing [I]; cost: rule 14 gains a word for the switch, and STORY-019 an example | settled | A: yes, the switch's close is a closure, as rule 14's first sentence reads, as recommended (PRD-001 D58, `decisions/DEC-056-a-switch-to-close-starts-a-closure.md`); E's first count in step 21 is 2. Sam Rivera, 2026-12-22, in `factory/runs/RUN-2026-12-22-13/sam-review.md`, recorded in PRD-001's grill session 7, G65 | Sam Rivera | 2027-02-26 | real: medium (0.5), rule 14's words reach it but were written before D53; recommendation holds: low (0.4), no higher than DEC-051 (0.4), whose switch it counts, with DEC-029 (0.5), whose one closure per departure it applies, above it; the week-six read of how often offices switch to close would lower it, or raise it no higher than DEC-051 allows |
```

Reconciliation, the note under the table (`models/MOD-001-departure-availability.md`):

Before:

```text
`grill-me` put R1 to R9 to Sam Rivera in PRD-001's grill session 2 (`factory/runs/RUN-2026-12-20-25/grill-transcript.md`). Each answer became a PRD-001 D-entry first, and each row now cites it. R10 to R14 were raised in RUN-2026-12-22-8; R10, R11, R12 and R14 were settled in grill session 5 and R13 in session 6 (RUN-2026-12-22-9), and each row cites its D-entry. R15 and R16 were raised in RUN-2026-12-22-13, when the model was walked again against PRD-001 as sessions 5 and 6 left it; each is open for Sam Rivera, and the station does not pass until both are settled.
```

After:

```text
`grill-me` put R1 to R9 to Sam Rivera in PRD-001's grill session 2 (`factory/runs/RUN-2026-12-20-25/grill-transcript.md`). Each answer became a PRD-001 D-entry first, and each row now cites it. R10 to R14 were raised in RUN-2026-12-22-8; R10, R11, R12 and R14 were settled in grill session 5 and R13 in session 6 (RUN-2026-12-22-9), and each row cites its D-entry. R15 and R16 were raised in RUN-2026-12-22-13, when the model was walked again against PRD-001 as sessions 5 and 6 left it; Sam Rivera answered both in RUN-2026-12-22-13, grill session 7 settled them (RUN-2026-12-22-15), and each row cites its D-entry; the walks that raised them wait on the model station's next walk.
```

Header, Links line (`models/MOD-001-departure-availability.md`):

Before:

```text
Links: DEC-020 to DEC-032 and DEC-034 to DEC-047 are in links, with RISK-001. Each passed its own grade, but DEC-030 is back at graded none until its re-grade, since DEC-052's switch joined its count in RUN-2026-12-22-9. DEC-048 to DEC-054, which the rows and walks cite for D50 to D56, are at draft, graded none; each joins links once it passes its own grade, as Sam Rivera agreed for DEC-048 to DEC-051 in RUN-2026-12-22-9.
```

After:

```text
Links: DEC-020 to DEC-032 and DEC-034 to DEC-047 are in links, with RISK-001. Each passed its own grade, but DEC-030 is back at graded none until its re-grade, since DEC-052's switch joined its count in RUN-2026-12-22-9. DEC-048 to DEC-054, which the rows and walks cite for D50 to D56, and DEC-055 and DEC-056, which rows R15 and R16 cite for D57 and D58, are at draft, graded none; each joins links once it passes its own grade, as Sam Rivera agreed for DEC-048 to DEC-051 in RUN-2026-12-22-9.
```

Change log, line appended at the end (`models/MOD-001-departure-availability.md`):

Before:

```text
- 2026-12-22 · Reconciliation: Sam Rivera's answers to R15 and R16 recorded in their rows, from `sam-review.md` in RUN-2026-12-22-13: A to each; both go to PRD-001's grill session 7, which changes rule 14, and INV-10's identity stays as written until then. Evidence still 0.77.
```

After:

```text
- 2026-12-22 · Reconciliation: Sam Rivera's answers to R15 and R16 recorded in their rows, from `sam-review.md` in RUN-2026-12-22-13: A to each; both go to PRD-001's grill session 7, which changes rule 14, and INV-10's identity stays as written until then. Evidence still 0.77.
- 2026-12-22 · Reconciliation: R15 and R16 settled in PRD-001's grill session 7 (RUN-2026-12-22-15, G64 and G65), each as recommended, and each row's outcome and answer cite the PRD-001 D-entry and decision file that settle it (D57 and D58, DEC-055 and DEC-056); the Links line names both; the walks, the Result line and INV-10's identity are left to the model station's next walk; on Sam Rivera's yes. Evidence still 0.77.
```

#### S7-4. RISK-001: the subject, the baseline and R17

From: G64 and G65; grill-me step 7, a PRD change re-reads the register.

The header and the baseline name the sessions and D-entries PRD-001 stands on, so each moves to session 7 and D58. R17's control lists the closures that count only in the whole and cites D33; D57's closures join them. D58 stores nothing new and adds no risk: a switch's close counts as any closure, and the trade-off and confidence are unchanged.

Header, Subject (`prds/RISK-001-guide-calendar-sync.md`):

Before:

```text
- **Subject:** PRD-001, "Guide calendar sync, a read of busy and free times", at approved, updated 2026-12-22, graded pass, after grill sessions 2 to 6 (PRD-001 D18 to D56). [E: prds/PRD-001-guide-calendar-sync.md] The first draft read PRD-001 at approved, updated 2026-12-20, graded pass, with rules 1 to 14 and D1 to D17, as PRD-001's change log shows. [E: prds/PRD-001-guide-calendar-sync.md] The lenses rated R1 to R19 and read F1 to F16 on that version, in RUN-2026-12-20-22. R1 to R3's controls and R9 were read again after session 2, in RUN-2026-12-20-25 and RUN-2026-12-21-11, and every row and flow was read again on PRD-001 as it stands in RUN-2026-12-21-14; F17 to F19, which sessions 2 and 3 added, and F8 as rule 15 sets it were read in RUN-2026-12-21-14 by money, legal and risk, operations and safety, each apart from the others, and their returns gave R20 to R37 and one change to R2. This is the first register on it; PRD-001's own Risks section stood in until now, and its one register row (the data protection review, Q2) is R9 here. Every row and flow that rested on grill session 4 was read again on its answers in RUN-2026-12-21-15, which named the controls session 4 chose. The risk cells of R2, R10, R20 to R22, R25 to R28, R32, R35 and R38 to R41 say what holds with those controls in place (PRD-001 D34 to D49), while each row's likelihood and impact, with the reasons beside them, stay as the lenses rated them in RUN-2026-12-21-14, before session 4, for the register's next review.
```

After:

```text
- **Subject:** PRD-001, "Guide calendar sync, a read of busy and free times", at approved, updated 2026-12-22, graded pass, after grill sessions 2 to 7 (PRD-001 D18 to D58). [E: prds/PRD-001-guide-calendar-sync.md] The first draft read PRD-001 at approved, updated 2026-12-20, graded pass, with rules 1 to 14 and D1 to D17, as PRD-001's change log shows. [E: prds/PRD-001-guide-calendar-sync.md] The lenses rated R1 to R19 and read F1 to F16 on that version, in RUN-2026-12-20-22. R1 to R3's controls and R9 were read again after session 2, in RUN-2026-12-20-25 and RUN-2026-12-21-11, and every row and flow was read again on PRD-001 as it stands in RUN-2026-12-21-14; F17 to F19, which sessions 2 and 3 added, and F8 as rule 15 sets it were read in RUN-2026-12-21-14 by money, legal and risk, operations and safety, each apart from the others, and their returns gave R20 to R37 and one change to R2. This is the first register on it; PRD-001's own Risks section stood in until now, and its one register row (the data protection review, Q2) is R9 here. Every row and flow that rested on grill session 4 was read again on its answers in RUN-2026-12-21-15, which named the controls session 4 chose. The risk cells of R2, R10, R20 to R22, R25 to R28, R32, R35 and R38 to R41 say what holds with those controls in place (PRD-001 D34 to D49), while each row's likelihood and impact, with the reasons beside them, stay as the lenses rated them in RUN-2026-12-21-14, before session 4, for the register's next review.
```

Output contract, Baseline (`prds/RISK-001-guide-calendar-sync.md`):

Before:

```text
| Baseline | PRD-001 at approved, updated 2026-12-22, graded pass, after grill sessions 2 to 6, with the controls in the header, R2's and R22's not in place until Q11. [E: prds/PRD-001-guide-calendar-sync.md] The first draft's baseline was PRD-001 at approved, updated 2026-12-20, graded pass. [E: prds/PRD-001-guide-calendar-sync.md] Double-bookings were 230 of 8,337 bookings in the last four weeks of the funnel export, about 2.8%, the rate the read sets out to cut. [E: signals/2026-11-30-booking-funnel.csv] |
```

After:

```text
| Baseline | PRD-001 at approved, updated 2026-12-22, graded pass, after grill sessions 2 to 7, with the controls in the header, R2's and R22's not in place until Q11. [E: prds/PRD-001-guide-calendar-sync.md] The first draft's baseline was PRD-001 at approved, updated 2026-12-20, graded pass. [E: prds/PRD-001-guide-calendar-sync.md] Double-bookings were 230 of 8,337 bookings in the last four weeks of the funnel export, about 2.8%, the rate the read sets out to cut. [E: signals/2026-11-30-booking-funnel.csv] |
```

Register, R17 row (`prds/RISK-001-guide-calendar-sync.md`):

Before:

```text
| R17 | Tentative times that never firm up close departures that could have sold, and guides lose bookings | F11; Rule 2; PRD-001 D7; Rule 14 | Medium [A]: no file shows how many tentative times firm up | Medium [I]: lost bookings, the cost one guide already pays by blocking to stay safe: "I'm losing bookings to protect myself from double-bookings." [E: signals/2026-11-18-guide-interviews.md] | Rule 14's count, read at week six; above one in ten, Rule 2 is looked at again (D7). The share can read high, since a time that moves off a departure as it firms up counts as never firmed up, and low, since closures whose times are deleted, still held at week six or ended by an edit count only in the whole (Goals and success metrics, the note on the tentative row; D33) | No new control: the pilot count is the check, at the cost of a pilot's worth of lost bookings if it reads high | Sam Rivera | 2027-06-30 | medium (0.5), no higher than the grill's session 3 risk on the share (0.5): the week-six count reads it, and MOD-001's walk of INV-10 under D33, still to be done at the model station, would show how far the share can move |
```

After:

```text
| R17 | Tentative times that never firm up close departures that could have sold, and guides lose bookings | F11; Rule 2; PRD-001 D7; Rule 14 | Medium [A]: no file shows how many tentative times firm up | Medium [I]: lost bookings, the cost one guide already pays by blocking to stay safe: "I'm losing bookings to protect myself from double-bookings." [E: signals/2026-11-18-guide-interviews.md] | Rule 14's count, read at week six; above one in ten, Rule 2 is looked at again (D7). The share can read high, since a time that moves off a departure as it firms up counts as never firmed up, and low, since closures whose times are deleted, still held at week six or ended by an edit, at once or at the first read that works after a broken feed, count only in the whole (Goals and success metrics, the note on the tentative row; D33; D57) | No new control: the pilot count is the check, at the cost of a pilot's worth of lost bookings if it reads high | Sam Rivera | 2027-06-30 | medium (0.5), no higher than the grill's session 3 risk on the share (0.5): the week-six count reads it, and MOD-001's walk of INV-10 under D33, still to be done at the model station, would show how far the share can move |
```

Change log, new top line (`prds/RISK-001-guide-calendar-sync.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22 · Grill session 7 (RUN-2026-12-22-15), G64 and G65, on Sam Rivera's yes: the header and the baseline name PRD-001 at approved after grill sessions 2 to 7 (D18 to D58); R17's control counts D57's closures, ended by an edit at the first read that works after a broken feed, among those that count only in the whole; D58 adds no risk. Risk, likelihood and impact words stay as the lenses rated them, for the next review.

```

#### S7-5. STORY-019: the switch and the delayed lift

From: G64 and G65; grill-me step 7, the story sweep.

STORY-019 is rule 14's home. AC1 gains the switch's close and AC4 the delayed lift, each with an example, a test row and its Must hold line; Constraints quotes rule 14 and the Goals note again, whole, and rule 3's fourth sentence, which AC1 now cites; Out of scope keeps rule 3's switch and rule 6's first sentence by id. The story keeps nine criteria and was already past the contract's length (488 words), so it stays listed for prd-to-stories' re-cut, untrimmed. No other story quotes rule 14 or the Goals note, and none cites a sentence of rule 14 that moves.

Acceptance criteria, AC1 (`stories/STORY-019-keep-the-pilot-counts-for-each-guide.md`):

Before:

```text
- [ ] @STORY-019 @AC1 Given a pilot guide, "During the pilot", When "a departure open to new bookings closes because a busy time now overlaps it", Then the first count goes up by one, "however many busy times close it at once", and holds no time; "a busy time that moves but still overlaps a departure it closed starts no new closure". (PRD-001: Rule 14, first sentence; Rule 1, opening clause; Scope, Read busy and free times only, third sentence; D26; D30; DEC-020 call 28, as narrowed by D30) open: Q2, STORY-006 OQ1
```

After:

```text
- [ ] @STORY-019 @AC1 Given a pilot guide, "During the pilot", When "a departure open to new bookings closes because a busy time now overlaps it", "the office's switch from keep open to close over a held busy time included", Then the first count goes up by one, "however many busy times close it at once", and holds no time; "a busy time that moves but still overlaps a departure it closed starts no new closure". (PRD-001: Rule 14, first sentence; Rule 1, opening clause; Scope, Read busy and free times only, third sentence; Rule 3, fourth sentence; D26; D30; D53; D58; DEC-020 call 28, as narrowed by D30) open: Q2, STORY-006 OQ1
```

Acceptance criteria, AC4 (`stories/STORY-019-keep-the-pilot-counts-for-each-guide.md`):

Before:

```text
- [ ] @STORY-019 @AC4 Given a tentative time that closed departures, When its feed is removed, its guide leaves an outfitter account, or its company feed is untied, Then those "delete the busy times but not these counts", and it "is not counted as never firmed up"; nor is a closure counted "that ends when an edit to its departure lifts its close". (PRD-001: Rule 14, fourth sentence; Rules 7, 11 and 12; Rule 2, third sentence; D20; D33) open: Q2, STORY-006 OQ1, Q10
```

After:

```text
- [ ] @STORY-019 @AC4 Given a tentative time that closed departures, When its feed is removed, its guide leaves an outfitter account, or its company feed is untied, Then those "delete the busy times but not these counts", and it "is not counted as never firmed up"; nor is a closure counted "that ends when an edit to its departure lifts its close"; and when "an edit moves a departure clear of a busy time held from a feed that cannot be read", and the first read that works finds that time still in the feed, "the closure ends at that read as an edit's lift, uncounted, and its mark goes". (PRD-001: Rule 14, fourth sentence; Rules 7, 11 and 12; Rule 2, third sentence; Rule 6, first sentence; D20; D33; D50; D57) open: Q2, STORY-006 OQ1, Q10
```

Examples, E18 and E19 (new, after E17) (`stories/STORY-019-keep-the-pilot-counts-for-each-guide.md`):

Before:

```text
| E17 | AC9 | E1's departure, naming pilot guides A and B; one read brings guide A's time marked tentative 10:00 to 11:00 and guide B's busy time 10:15 to 11:00 | The read closes it; later both times go and the next read works | First count up by one for guide A and one for guide B; the closure's one mark is set by guide B's busy time, so neither second count goes up. open: Q2, STORY-006 OQ1 | PRD-001: Rule 14, D26, D31, D51; copied: the departure, from E1; illustrative: guide B and the times |
```

After:

```text
| E17 | AC9 | E1's departure, naming pilot guides A and B; one read brings guide A's time marked tentative 10:00 to 11:00 and guide B's busy time 10:15 to 11:00 | The read closes it; later both times go and the next read works | First count up by one for guide A and one for guide B; the closure's one mark is set by guide B's busy time, so neither second count goes up. open: Q2, STORY-006 OQ1 | PRD-001: Rule 14, D26, D31, D51; copied: the departure, from E1; illustrative: guide B and the times |
| E18 | AC1, AC3 | Guide A's outfitter departure, Saturday 15 May 2027, 09:00 start, 4-hour trip, so to 13:00, set by the office to keep open; a time marked tentative 10:00 to 11:00 is read and overlaps it, so it stays open | The office switches it to close, and it closes at once; later guide A deletes the time and the next read works | First count up by one at the switch; second count up by one when the time goes, as no busy time not marked tentative held the closure (PRD-001 D53, D58). open: Q2, STORY-006 OQ1 | PRD-001: Rule 14, first and third sentences; Rule 3, fourth sentence; D53; D58; copied: E1's departure; calculated: 09:00 + 4 hours = 13:00; illustrative: the office's choice and the times |
| E19 | AC4 | E1's departure, closed by a time marked tentative 10:00 to 11:00, not yet firmed up; guide A's feed cannot be read | Guide A moves its start to 14:00, so it runs to 18:00, and it stays closed; the next read works and finds the time still in the feed, tentative | The departure opens at that read; both counts unchanged: the closure ends as an edit's lift, uncounted, and its mark goes (PRD-001 D50, D57). open: Q2, STORY-006 OQ1 | PRD-001: Rule 14, fourth sentence; Rule 2, third sentence; Rule 6, first sentence; D50; D57; copied: E16's departure and new start; calculated: 14:00 + 4 hours = 18:00 |
```

Edges line (`stories/STORY-019-keep-the-pilot-counts-for-each-guide.md`):

Before:

```text
Edges: firmed up E2; gone or shown free E3, E4; a failed read E5; a moved time E7, moved onto an open departure E15; removal E6, leaving E10, untying E11, an edit that lifts the close E16; last day E8; still tentative E12; two times E13; tentative again E14.
```

After:

```text
Edges: firmed up E2; gone or shown free E3, E4; a failed read E5; a moved time E7, moved onto an open departure E15; removal E6, leaving E10, untying E11, an edit that lifts the close E16, at the first read that works after a broken feed E19; the office's switch to close E18; last day E8; still tentative E12; two times E13; tentative again E14.
```

Out of scope, an outfitter's choice (`stories/STORY-019-keep-the-pilot-counts-for-each-guide.md`):

Before:

```text
| An outfitter's choice | Rule 3, first, second and fourth sentences | STORY-010; kept: none |
```

After:

```text
| An outfitter's choice | Rule 3, first, second and fourth sentences | STORY-010; kept: the fourth sentence's switch to close (AC1, E18) |
```

Out of scope, a feed that cannot be read (`stories/STORY-019-keep-the-pilot-counts-for-each-guide.md`):

Before:

```text
| A feed that cannot be read | Rule 6, all but its first sentence | STORY-006; kept: the first sentence (E5) |
```

After:

```text
| A feed that cannot be read | Rule 6, all but its first sentence | STORY-006; kept: the first sentence (AC4, E5, E19) |
```

Constraints, rule 14 (quoted whole again) (`stories/STORY-019-keep-the-pilot-counts-for-each-guide.md`):

Before:

```text
| Rule 14 | “During the pilot, Waypoint keeps two counts for each pilot guide, and no times: the closures their busy times make, one each time a departure open to new bookings closes because a busy time now overlaps it, however many busy times close it at once, so a busy time that moves but still overlaps a departure it closed starts no new closure (PRD-001 D26, D30); and the closures from tentative times that never firmed up. A tentative time firms up when a later read shows it busy at the same start and end, and is then stored as busy. When a read that works finds the last busy time holding a closure gone from the feed or shown free, whichever comes first, the closure ends, and the second count goes up by one unless a busy time not marked tentative, or one that firmed up, held that closure at any point, which Waypoint knows from one mark it keeps on each closure while the closure lasts, with no time (PRD-001 D31); that is the read at which rule 5 stops holding the departure. Removing a feed (rule 7), a guide leaving (rule 11) and untying a company feed (rule 12) delete the busy times but not these counts, and a tentative time deleted that way is not counted as never firmed up, nor is a closure that ends that way, nor one that ends when an edit to its departure lifts its close (rule 2), whose mark goes with it at the edit (PRD-001 D20, D33). Nothing in Waypoint shows the counts or the marks, and they are deleted once the week-six read is done, by 30 June 2027 at the latest (PRD-001 D8). A tester whose tentative time closes two departures and who then deletes it from their calendar finds the second count up by two, and so does a tester who marks that time free in their calendar; a tester who removes the feed instead finds it unchanged. A tester whose busy time and tentative time close one departure in the same read finds the first count up by one, and the second count unchanged when the tentative time goes and still unchanged when the busy time goes after it; a tester whose tentative time moves but still overlaps the departure it closed finds both counts unchanged; a tester whose tentative time firms up, is marked tentative again and then goes finds the second count unchanged; and a tester who moves a departure's start so that the tentative time that closed it no longer overlaps it finds both counts unchanged, and the second count still unchanged when that time later goes (PRD-001 D26, D30, D31, D32, D33).” | none: this story is its home |
```

After:

```text
| Rule 14 | “During the pilot, Waypoint keeps two counts for each pilot guide, and no times: the closures their busy times make, one each time a departure open to new bookings closes because a busy time now overlaps it, the office's switch from keep open to close over a held busy time included (rule 3, PRD-001 D58), however many busy times close it at once, so a busy time that moves but still overlaps a departure it closed starts no new closure (PRD-001 D26, D30); and the closures from tentative times that never firmed up. A tentative time firms up when a later read shows it busy at the same start and end, and is then stored as busy. When a read that works finds the last busy time holding a closure gone from the feed or shown free, whichever comes first, the closure ends, and the second count goes up by one unless a busy time not marked tentative, or one that firmed up, held that closure at any point, which Waypoint knows from one mark it keeps on each closure while the closure lasts, with no time (PRD-001 D31); that is the read at which rule 5 stops holding the departure. Removing a feed (rule 7), a guide leaving (rule 11) and untying a company feed (rule 12) delete the busy times but not these counts, and a tentative time deleted that way is not counted as never firmed up, nor is a closure that ends that way, nor one that ends when an edit to its departure lifts its close (rule 2), whose mark goes with it at the edit (PRD-001 D20, D33); when an edit moves a departure clear of a busy time held from a feed that cannot be read, and the first read that works finds that time still in the feed and clear of the departure, the closure ends at that read as an edit's lift, uncounted, and its mark goes (PRD-001 D50, D57). Nothing in Waypoint shows the counts or the marks, and they are deleted once the week-six read is done, by 30 June 2027 at the latest (PRD-001 D8). A tester whose tentative time closes two departures and who then deletes it from their calendar finds the second count up by two, and so does a tester who marks that time free in their calendar; a tester who removes the feed instead finds it unchanged. A tester whose busy time and tentative time close one departure in the same read finds the first count up by one, and the second count unchanged when the tentative time goes and still unchanged when the busy time goes after it; a tester whose tentative time moves but still overlaps the departure it closed finds both counts unchanged; a tester whose tentative time firms up, is marked tentative again and then goes finds the second count unchanged; a tester who moves a departure's start so that the tentative time that closed it no longer overlaps it finds both counts unchanged, and the second count still unchanged when that time later goes; a tester whose office switches a departure kept open over their tentative time to close finds the first count up by one, and the second count up by one when that time then goes; and a tester who moves a departure's start clear of the tentative time that closed it while their feed cannot be read finds the departure closed until a read works, and both counts unchanged when that read opens it (PRD-001 D26, D30, D31, D32, D33, D57, D58).” | none: this story is its home |
```

Constraints, the Goals note (quoted whole again) (`stories/STORY-019-keep-the-pilot-counts-for-each-guide.md`):

Before:

```text
| Goals and success metrics, the note on the tentative row | “The tentative row rests on three assumptions: a tentative mark is part of the busy and free times DEC-002-C1 allows, though neither DEC-002-C1 nor the strategy names it [A]; the three kinds of feed in the cause review, a guide's own calendar, another marketplace's calendar and an outfitter's booking system, mark tentative times in a form the read can use, which the engineering estimate settles with the feed formats (Q3) [A]; and a tentative time that firms up keeps its start and end, since nothing else ties one read to the next [A]. A closure counts as never firmed up when a read that works finds the last busy time holding it gone from the feed or shown free, and no busy time not marked tentative, nor one that firmed up, held it (rule 14, PRD-001 D31). A time that moves off a departure as it firms up counts the same way, so the share can read high; closures whose busy times are deleted under rules 7, 11 and 12, or still held at week six, and closures that end when an edit lifts their close (PRD-001 D33), count only in the whole, so it can also read low. [I]” | its last sentence (AC8, E12) |
```

After:

```text
| Goals and success metrics, the note on the tentative row | “The tentative row rests on three assumptions: a tentative mark is part of the busy and free times DEC-002-C1 allows, though neither DEC-002-C1 nor the strategy names it [A]; the three kinds of feed in the cause review, a guide's own calendar, another marketplace's calendar and an outfitter's booking system, mark tentative times in a form the read can use, which the engineering estimate settles with the feed formats (Q3) [A]; and a tentative time that firms up keeps its start and end, since nothing else ties one read to the next [A]. A closure counts as never firmed up when a read that works finds the last busy time holding it gone from the feed or shown free, and no busy time not marked tentative, nor one that firmed up, held it (rule 14, PRD-001 D31). A time that moves off a departure as it firms up counts the same way, so the share can read high; closures whose busy times are deleted under rules 7, 11 and 12, or still held at week six, and closures that end when an edit lifts their close, at once or, after a broken feed, at the first read that works (PRD-001 D33, D57), count only in the whole, so it can also read low. [I]” | its last sentence (AC8, E12) |
```

Constraints, rule 3, fourth sentence (new, after the last row) (`stories/STORY-019-keep-the-pilot-counts-for-each-guide.md`):

Before:

```text
| D30, heading | “A busy time that moves but still overlaps a departure it closed starts no new closure; DEC-020 call 28 holds only where the moved time closes a departure that was open.” | narrows call 28 (AC1, E7, E15) |
```

After:

```text
| D30, heading | “A busy time that moves but still overlaps a departure it closed starts no new closure; DEC-020 call 28 holds only where the moved time closes a departure that was open.” | narrows call 28 (AC1, E7, E15) |
| Rule 3, fourth sentence | “The office's choice decides whether a busy time closes a departure; it never reopens one that a busy time has closed while the feed still reads busy (rule 5), and a choice set then is kept, the office is told so, and it applies from the next busy time (PRD-001 D25); when the office switches a departure from keep open to close while a held busy time overlaps it, it closes at once, as an edit does (rule 2) (PRD-001 D53).” | the switch to close (AC1, E18); Home: STORY-010 |
```

Links, decisions (`stories/STORY-019-keep-the-pilot-counts-for-each-guide.md`):

Before:

```text
- Decisions D7, D8, D20, D26, D30, D31, D32 and D33
```

After:

```text
- Decisions D7, D8, D20, D26, D30, D31, D32, D33, D50, D53, D57 and D58
```

Must hold, AC1 (`stories/STORY-019-keep-the-pilot-counts-for-each-guide.md`):

Before:

```text
- AC1, E1, E7, E13, E15: Rule 14; Rule 1; Scope, Read busy and free times only; D26; D30; DEC-020 call 28, as narrowed by D30; open: Q2; AC1, E7, E15, open: STORY-006 OQ1
```

After:

```text
- AC1, E1, E7, E13, E15, E18: Rule 14; Rule 1; Scope, Read busy and free times only; Rule 3, fourth sentence; D26; D30; D53; D58; DEC-020 call 28, as narrowed by D30; open: Q2; AC1, E7, E15, E18, open: STORY-006 OQ1
```

Must hold, AC3 (`stories/STORY-019-keep-the-pilot-counts-for-each-guide.md`):

Before:

```text
- AC3, E3 to E5, E7, E13 to E15: Rule 14; Rule 1, third sentence; Rule 5; Rule 6; Goals note; D30; D31; D32; open: Q2, STORY-006 OQ1
```

After:

```text
- AC3, E3 to E5, E7, E13 to E15, E18: Rule 14; Rule 1, third sentence; Rule 5; Rule 6; Goals note; D30; D31; D32; open: Q2, STORY-006 OQ1
```

Must hold, AC4 (`stories/STORY-019-keep-the-pilot-counts-for-each-guide.md`):

Before:

```text
- AC4, E6, E10, E11, E16: Rule 14; Rules 7, 11 and 12; Rule 2, third sentence; D20; D33; open: Q2, STORY-006 OQ1; AC4, E10, E11, open: Q10
```

After:

```text
- AC4, E6, E10, E11, E16, E19: Rule 14; Rules 7, 11 and 12; Rule 2, third sentence; Rule 6, first sentence; D20; D33; D50; D57; open: Q2, STORY-006 OQ1; AC4, E10, E11, open: Q10
```

First tests, the AC3 row (`stories/STORY-019-keep-the-pilot-counts-for-each-guide.md`):

Before:

```text
| Unit | STORY-019 AC3: a closure held only by tentative times raises the second count once, when it ends | AC1, AC3, E3, E4, E7, E13 to E15 | E3 or E4 not up by two, E7 raising either count, E13's first count not up by two or its second raised, E14's second count raised, E15's first or second count not up by one, a closure mark kept after its closure ends, or a count raised twice | Q2; STORY-006 OQ1 |
```

After:

```text
| Unit | STORY-019 AC3: a closure held only by tentative times raises the second count once, when it ends | AC1, AC3, E3, E4, E7, E13 to E15, E18 | E3 or E4 not up by two, E7 raising either count, E13's first count not up by two or its second raised, E14's second count raised, E15's first or second count not up by one, E18's first count not up by one at the switch or its second not up by one when the time goes, a closure mark kept after its closure ends, or a count raised twice | Q2; STORY-006 OQ1 |
```

First tests, the AC4 row (`stories/STORY-019-keep-the-pilot-counts-for-each-guide.md`):

Before:

```text
| Unit | STORY-019 AC4: deletions, and an edit that lifts a close, keep both counts | AC4, E6, E10, E11, E16 | Either count changed, or E16's closure mark kept after the edit | Q2; Q10; how each feed marks tentative times (STORY-006 OQ1) |
```

After:

```text
| Unit | STORY-019 AC4: deletions, and an edit that lifts a close, at once or at the first read that works, keep both counts | AC4, E6, E10, E11, E16, E19 | Either count changed, E16's closure mark kept after the edit, or E19's kept after the read that opens it | Q2; Q10; how each feed marks tentative times (STORY-006 OQ1) |
```

#### S7-6. Session 7 in the grill record

From: G64 to G66; the grill record shape.

Session 7 is appended after session 6, laid out as sessions 5 and 6 are. The header's branch count is recounted from the Questions table: three rows, one open. The Changes made line reads as it will on the apply, naming the file your answers go in, `factory/runs/RUN-2026-12-22-15/sam-review.md`. The confirmation comes last, after the apply, as the last item of `sam-round-1.md`. `sources` gains this session's transcript and the file that holds the answers.

Session 7, appended after the last line (`prds/PRD-001-grill.md`):

Before:

```text
Sam Rivera, 2026-12-22, having read session 6 top to bottom on the real file, after round 3 of RUN-2026-12-22-9 and the two changes in `factory/runs/RUN-2026-12-22-9/sam-review-3.md`: "I've read session 6 as it now stands, my two changes included. G62 and G63 are recorded with my answers, A and A to both, and D55 and D56 carry them in PRD-001 in the words I said yes to. Q13 stays open as D55's check. Every line is true to the files. I confirm it as a true record of the session." [E: Sam Rivera, 2026-12-22]
```

After:

```text
Sam Rivera, 2026-12-22, having read session 6 top to bottom on the real file, after round 3 of RUN-2026-12-22-9 and the two changes in `factory/runs/RUN-2026-12-22-9/sam-review-3.md`: "I've read session 6 as it now stands, my two changes included. G62 and G63 are recorded with my answers, A and A to both, and D55 and D56 carry them in PRD-001 in the words I said yes to. Q13 stays open as D55's check. Every line is true to the files. I confirm it as a true record of the session." [E: Sam Rivera, 2026-12-22]

## Session 7 · 2026-12-22

Mode: PRD · Subject: PRD-001 at approved, updated 2026-12-22, graded pass, on the two breaks MOD-001 raised in RUN-2026-12-22-13 (R15 and R16) · Answered by: Sam Rivera, in writing · Branches: 3 walked, 1 open (G66) · Gap lenses: rule 14, D26, D30, D31, D33, D50, D51, D53, D57 and D58 walked over two passes: the first raised G66, the second added nothing
Every turn, with each question's options, the floor it touches and the reasons, and the lens walk: `factory/runs/RUN-2026-12-22-15/grill-transcript.md`. G64 and G65 were put to Sam Rivera as MOD-001's R15 and R16 in `factory/runs/RUN-2026-12-22-13/sam-round-1.md`, part 2, and answered in `factory/runs/RUN-2026-12-22-13/sam-review.md`, part 2, with DEC-002 criterion 4 word for word and the figures of each; they are recorded here, not asked again. G66 is put to Sam Rivera in `factory/runs/RUN-2026-12-22-15/sam-round-1.md`. Each change, before and after: `factory/runs/RUN-2026-12-22-15/drafts.md`.
Not settled here: MOD-001's walk of INV-10 at steps 20 and 21, its rows, its identity and the Result line, which still name R15 and R16 as undecided and which the model station walks again under D57 and D58; STORY-019's re-cut, which goes to prd-to-stories; and G66, open.

### Questions
| G | Branch | Question | Recommended | Answer | Outcome | Decision |
|---|---|---|---|---|---|---|
| G64 | Words and measure · rule 14, D33, D50 · MOD-001 R15 | When D50 keeps a departure closed after an edit moves it clear of a busy time held from a feed that cannot be read, and the first read that works opens it while that busy time is still in the feed, how does the closure end in rule 14's counts? | A: as an edit's lift (D33): it ends uncounted and its mark goes | A | taken | PRD-001 D57 |
| G65 | Words and measure · rule 14, D26, D53 · MOD-001 R16 | When the office switches a departure from keep open to close while a held tentative time overlaps it (D53), does that close start a closure in the pilot guide's counts? | A: yes, as rule 14's first sentence reads | A | taken | PRD-001 D58 |
| G66 | Words and measure · rule 14, D31, D50, D57 · lens walk | When an edit moves a departure clear of a tentative time held from a feed that cannot be read, and the time goes or is marked free before a read works, does the closure end at that read as an edit's lift, uncounted, or as a read's end, counted unless marked? | A: as an edit's lift, uncounted, as D57 | awaiting Sam Rivera | open | none yet |

### Decisions reached
- Words and measure, rule 14: when an edit moves a departure clear of a busy time held from a feed that cannot be read, and the first read that works finds that time still in the feed and clear of the departure, the closure ends at that read as an edit's lift, uncounted, and its mark goes (PRD-001 D57; `decisions/DEC-055-a-lift-that-waits-for-a-read-ends-uncounted.md`).
- Words and measure, rule 14: the office's switch from keep open to close over a held busy time starts a closure in rule 14's counts, as any close of an open departure with a busy time over it does (PRD-001 D58; `decisions/DEC-056-a-switch-to-close-starts-a-closure.md`).
- Settled from sources in the lens walk, with no question: a switch to close on a departure closed by hand starts no closure, as it is not open to new bookings; a switch while the feed cannot be read closes against the busy times already held and is counted, and the closure ends only at a read that works (rule 6); a switch back to keep open does not reopen the departure while the feed reads busy (rule 3, D25), so the closure goes on; on a departure that names two pilot guides, the closure joins each one's first count, with one mark (D51); a time that moves back over the departure by D57's read keeps it closed, and the closure goes on (D30); neither answer stores anything new, so rule 1, Scope and Q2 stand.

### Calls made for the owner (provisional, veto welcome)
- D57's line joins rule 14's fourth sentence after D33's, with a semicolon, and D58's its first sentence after "overlaps it", with a comma; the two tester lines join its last sentence; so no sentence number a story cites moves. Neither answer named a place.
- D57 and D58 are root decisions, with files, though D33, whose case D57 widens, is not one: each answer touches DEC-002 criterion 4, the hard floor, as Sam Rivera's answer shows it, and reads rule 14's counts, the measure the tentative row reads, as D51 (DEC-049) does. D33 stays as it is.
- The story lines step 7's sweep adds: STORY-019 AC1 and AC4, E18 and E19, with the Edges line, Out of scope, Constraints, Links, Must hold and First tests. It keeps nine criteria and stays listed for prd-to-stories' re-cut.

### Deferred, each with an owner
- Carried without a question: PRD-001 Q1, Q2, Q3 and Q6 to Q15, each with its owner and date.

### Assumptions now on the record
- None new.

### Changes made to the PRD
- [x] S7-1 of `factory/runs/RUN-2026-12-22-15/drafts.md`: rule 14, the Goals note on the tentative row, D57 and D58, Related, the change log and the evidence share. Applied on Sam Rivera's yes to the exact lines in `factory/runs/RUN-2026-12-22-15/sam-review.md`, as an amend-approved-artifact, so PRD-001 stays approved.

### Sharpest remaining risk
D58 puts closures the office's switch made into the first count. If offices switch often over tentative times that come to nothing, the week-six share reads high against D7's one in ten, and rule 2 is looked at again for closures the office chose. Confidence that D58 holds: low (0.4), no higher than DEC-051 (0.4); the week-six read of how often offices switch to close would lower it, or raise it no higher than DEC-051 allows.

### Confirmation
Not yet given. Sam Rivera confirms session 7 after G66 is answered and the changes are applied, having read it top to bottom on the real file.
```

Frontmatter, `sources` (`prds/PRD-001-grill.md`):

Before:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, factory/runs/RUN-2026-12-20-6/grill-transcript.md, factory/runs/RUN-2026-12-20-7/grill-transcript.md, factory/runs/RUN-2026-12-20-25/grill-transcript.md, factory/runs/RUN-2026-12-21-11/grill-transcript.md, factory/runs/RUN-2026-12-21-15/grill-transcript.md, factory/runs/RUN-2026-12-22-8/sam-review.md, factory/runs/RUN-2026-12-22-9/grill-transcript.md]
```

After:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, factory/runs/RUN-2026-12-20-6/grill-transcript.md, factory/runs/RUN-2026-12-20-7/grill-transcript.md, factory/runs/RUN-2026-12-20-25/grill-transcript.md, factory/runs/RUN-2026-12-21-11/grill-transcript.md, factory/runs/RUN-2026-12-21-15/grill-transcript.md, factory/runs/RUN-2026-12-22-8/sam-review.md, factory/runs/RUN-2026-12-22-9/grill-transcript.md, factory/runs/RUN-2026-12-22-13/sam-review.md, factory/runs/RUN-2026-12-22-15/grill-transcript.md]
```

### Part B: G66, only on A

#### S7-7. Amber: PRD-001's lines for G66, on A

From: G66, put to you in `sam-round-1.md`; only if you answer A. Only if you answer A to G66.

Only if you answer A. Rule 14's D57 line and tester line, and D57 itself, reach a time gone or shown free by the first read that works. The quote in D57 is your answer as you write it; it is drafted as "A", and any other words go in as you write them and come back to you before the apply. Shown before and after as an amend-approved-artifact, after S7-1.

Amber, rules, rule 14 (whole line, after S7-1) (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
14. During the pilot, Waypoint keeps two counts for each pilot guide, and no times: the closures their busy times make, one each time a departure open to new bookings closes because a busy time now overlaps it, the office's switch from keep open to close over a held busy time included (rule 3, PRD-001 D58), however many busy times close it at once, so a busy time that moves but still overlaps a departure it closed starts no new closure (PRD-001 D26, D30); and the closures from tentative times that never firmed up. A tentative time firms up when a later read shows it busy at the same start and end, and is then stored as busy. When a read that works finds the last busy time holding a closure gone from the feed or shown free, whichever comes first, the closure ends, and the second count goes up by one unless a busy time not marked tentative, or one that firmed up, held that closure at any point, which Waypoint knows from one mark it keeps on each closure while the closure lasts, with no time (PRD-001 D31); that is the read at which rule 5 stops holding the departure. Removing a feed (rule 7), a guide leaving (rule 11) and untying a company feed (rule 12) delete the busy times but not these counts, and a tentative time deleted that way is not counted as never firmed up, nor is a closure that ends that way, nor one that ends when an edit to its departure lifts its close (rule 2), whose mark goes with it at the edit (PRD-001 D20, D33); when an edit moves a departure clear of a busy time held from a feed that cannot be read, and the first read that works finds that time still in the feed and clear of the departure, the closure ends at that read as an edit's lift, uncounted, and its mark goes (PRD-001 D50, D57). Nothing in Waypoint shows the counts or the marks, and they are deleted once the week-six read is done, by 30 June 2027 at the latest (PRD-001 D8). A tester whose tentative time closes two departures and who then deletes it from their calendar finds the second count up by two, and so does a tester who marks that time free in their calendar; a tester who removes the feed instead finds it unchanged. A tester whose busy time and tentative time close one departure in the same read finds the first count up by one, and the second count unchanged when the tentative time goes and still unchanged when the busy time goes after it; a tester whose tentative time moves but still overlaps the departure it closed finds both counts unchanged; a tester whose tentative time firms up, is marked tentative again and then goes finds the second count unchanged; a tester who moves a departure's start so that the tentative time that closed it no longer overlaps it finds both counts unchanged, and the second count still unchanged when that time later goes; a tester whose office switches a departure kept open over their tentative time to close finds the first count up by one, and the second count up by one when that time then goes; and a tester who moves a departure's start clear of the tentative time that closed it while their feed cannot be read finds the departure closed until a read works, and both counts unchanged when that read opens it (PRD-001 D26, D30, D31, D32, D33, D57, D58).
```

After:

```text
14. During the pilot, Waypoint keeps two counts for each pilot guide, and no times: the closures their busy times make, one each time a departure open to new bookings closes because a busy time now overlaps it, the office's switch from keep open to close over a held busy time included (rule 3, PRD-001 D58), however many busy times close it at once, so a busy time that moves but still overlaps a departure it closed starts no new closure (PRD-001 D26, D30); and the closures from tentative times that never firmed up. A tentative time firms up when a later read shows it busy at the same start and end, and is then stored as busy. When a read that works finds the last busy time holding a closure gone from the feed or shown free, whichever comes first, the closure ends, and the second count goes up by one unless a busy time not marked tentative, or one that firmed up, held that closure at any point, which Waypoint knows from one mark it keeps on each closure while the closure lasts, with no time (PRD-001 D31); that is the read at which rule 5 stops holding the departure. Removing a feed (rule 7), a guide leaving (rule 11) and untying a company feed (rule 12) delete the busy times but not these counts, and a tentative time deleted that way is not counted as never firmed up, nor is a closure that ends that way, nor one that ends when an edit to its departure lifts its close (rule 2), whose mark goes with it at the edit (PRD-001 D20, D33); when an edit moves a departure clear of a busy time held from a feed that cannot be read, and the first read that works finds that time still in the feed and clear of the departure, or gone from the feed or shown free, the closure ends at that read as an edit's lift, uncounted, and its mark goes (PRD-001 D50, D57). Nothing in Waypoint shows the counts or the marks, and they are deleted once the week-six read is done, by 30 June 2027 at the latest (PRD-001 D8). A tester whose tentative time closes two departures and who then deletes it from their calendar finds the second count up by two, and so does a tester who marks that time free in their calendar; a tester who removes the feed instead finds it unchanged. A tester whose busy time and tentative time close one departure in the same read finds the first count up by one, and the second count unchanged when the tentative time goes and still unchanged when the busy time goes after it; a tester whose tentative time moves but still overlaps the departure it closed finds both counts unchanged; a tester whose tentative time firms up, is marked tentative again and then goes finds the second count unchanged; a tester who moves a departure's start so that the tentative time that closed it no longer overlaps it finds both counts unchanged, and the second count still unchanged when that time later goes; a tester whose office switches a departure kept open over their tentative time to close finds the first count up by one, and the second count up by one when that time then goes; and a tester who moves a departure's start clear of the tentative time that closed it while their feed cannot be read finds the departure closed until a read works, and both counts unchanged when that read opens it, whether the time is then still in the feed or gone (PRD-001 D26, D30, D31, D32, D33, D57, D58).
```

Amber, decisions, D57 heading (after S7-1) (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
**PRD-001 D57 · When an edit moves a departure clear of a busy time held from a feed that cannot be read (D50), and the first read that works finds that time still in the feed and clear of the departure, the closure ends at that read as an edit's lift: uncounted, and its mark goes, as D33 has it for an edit that lifts a close at once.**
```

After:

```text
**PRD-001 D57 · When an edit moves a departure clear of a busy time held from a feed that cannot be read (D50), and the first read that works finds that time still in the feed and clear of the departure, or gone from the feed or shown free, the closure ends at that read as an edit's lift: uncounted, and its mark goes, as D33 has it for an edit that lifts a close at once.**
```

Amber, decisions, D57 who and when (after S7-1) (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
Who and when: Sam Rivera, 2026-12-22, in writing on MOD-001 R15 (`factory/runs/RUN-2026-12-22-13/sam-review.md`, part 2), recorded in grill session 7, G64, words and measure, rule 14, D33 and D50: A: "The closure ends as an edit's lift (D33), uncounted, and its mark goes." [E: Sam Rivera, 2026-12-22]
```

After:

```text
Who and when: Sam Rivera, 2026-12-22, in writing on MOD-001 R15 (`factory/runs/RUN-2026-12-22-13/sam-review.md`, part 2), recorded in grill session 7, G64, words and measure, rule 14, D33 and D50: A: "The closure ends as an edit's lift (D33), uncounted, and its mark goes." [E: Sam Rivera, 2026-12-22] G66, raised in this session's lens walk, reaches a time gone from the feed or shown free by that read, as Sam Rivera's reason does: "D50 only makes the lift wait for a read." [E: Sam Rivera, 2026-12-22] Answered in round 1 of RUN-2026-12-22-15: "A". [E: Sam Rivera, 2026-12-22]
```

Amber, change log, new top line (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22 · Rule 14 and Decision D57: D57 reaches a time gone from the feed or shown free by the first read that works, which ends the closure as an edit's lift, uncounted, and rule 14's tester line says so. The evidence share is recounted: 120 cited, 112 inferred and 11 assumed, 0.49, as it was. Grill session 7, G66, raised in its lens walk, drafted in RUN-2026-12-22-15, as an amend-approved-artifact, on Sam Rivera's yes.

```

#### S7-8. G66 on A: DEC-055, the track record, STORY-019 and the record

From: G66; only if you answer A. Only if you answer A to G66.

Only if you answer A, after S7-2, S7-5 and S7-6. DEC-055 and its track record row reach a time gone or shown free, in the same apply that writes them, so no row is amended. STORY-019's AC4 and its rule 14 quote follow S7-7, with E20 as G66's example. The record shows G66 answered, its decision, the change line and no branch open. The transcript's G66 answer is your words, copied in word for word at the apply, as rounds 2 to 4 of RUN-2026-12-22-9 did. A B answer drafts other lines for your yes.

DEC-055, Decision (`decisions/DEC-055-a-lift-that-waits-for-a-read-ends-uncounted.md`):

Before:

```text
If the first read that works finds that time still in the feed and clear of the departure, the closure ends at that read as an edit's lift
```

After:

```text
If the first read that works finds that time still in the feed and clear of the departure, or gone from the feed or shown free, the closure ends at that read as an edit's lift
```

DEC-055, who decided (`decisions/DEC-055-a-lift-that-waits-for-a-read-ends-uncounted.md`):

Before:

```text
Decided by Sam Rivera, 2026-12-22, in writing on MOD-001 R15 (`factory/runs/RUN-2026-12-22-13/sam-review.md`, part 2), recorded in PRD-001's grill session 7, G64, words and measure. Carried in PRD-001 D57, rule 14's fourth sentence and the Goals note on the tentative row, and in STORY-019 AC4 and E19. It reads the wait of `decisions/DEC-048-broken-feed-close-stays-after-an-edit.md` and the lift of D33, which rests on `decisions/DEC-032-one-mark-on-each-closure.md` and `decisions/DEC-023-overlap-judged-again-on-edit.md`, and changes none of them.
```

After:

```text
Decided by Sam Rivera, 2026-12-22, in writing on MOD-001 R15 (`factory/runs/RUN-2026-12-22-13/sam-review.md`, part 2), recorded in PRD-001's grill session 7, G64, words and measure. Carried in PRD-001 D57, rule 14's fourth sentence and the Goals note on the tentative row, and in STORY-019 AC4 and E19. It reads the wait of `decisions/DEC-048-broken-feed-close-stays-after-an-edit.md` and the lift of D33, which rests on `decisions/DEC-032-one-mark-on-each-closure.md` and `decisions/DEC-023-overlap-judged-again-on-edit.md`, and changes none of them. G66, from the session's lens walk, reaches a time gone from the feed or shown free by that read; Sam Rivera answered A in `factory/runs/RUN-2026-12-22-15/sam-review.md`.
```

DEC-055, The choice (`decisions/DEC-055-a-lift-that-waits-for-a-read-ends-uncounted.md`):

Before:

```text
Option A, as recommended. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-22-13/sam-review.md`, part 2: "My answer: A." And: "The closure ends as an edit's lift (D33), uncounted, and its mark goes. The second count is for tentative times that came to nothing. Here the time did not come to nothing; the departure moved. D50 only makes the lift wait for a read. Counting it would add a false closure to the share I read at week six." [E: Sam Rivera, 2026-12-22]
```

After:

```text
Option A, as recommended. Sam Rivera's answer, word for word from `factory/runs/RUN-2026-12-22-13/sam-review.md`, part 2: "My answer: A." And: "The closure ends as an edit's lift (D33), uncounted, and its mark goes. The second count is for tentative times that came to nothing. Here the time did not come to nothing; the departure moved. D50 only makes the lift wait for a read. Counting it would add a false closure to the share I read at week six." [E: Sam Rivera, 2026-12-22] For G66: "A". [E: Sam Rivera, 2026-12-22]
```

DEC-055, Trade-off (`decisions/DEC-055-a-lift-that-waits-for-a-read-ends-uncounted.md`):

Before:

```text
| Trade-off | Such a closure counts only in the whole, as D33's do, so the week-six share leaves it out of the second count, and a tentative time that comes to nothing after the lift is not counted. [I] |
```

After:

```text
| Trade-off | Such a closure counts only in the whole, as D33's do, so the week-six share leaves it out of the second count, and a tentative time that comes to nothing after the lift, or before the read that makes it, is not counted. [I] |
```

DEC-055, Frontmatter, `evidence` (`decisions/DEC-055-a-lift-that-waits-for-a-read-ends-uncounted.md`):

Before:

```text
evidence: 0.46
```

After:

```text
evidence: 0.50
```

DEC-055, change log (`decisions/DEC-055-a-lift-that-waits-for-a-read-ends-uncounted.md`):

Before:

```text
- 2026-12-22: drafted in RUN-2026-12-22-15 from PRD-001's grill session 7, G64, as a root decision of PRD-001 (D57), from MOD-001 R15 and Sam Rivera's answer in RUN-2026-12-22-13; applied on Sam Rivera's yes.
```

After:

```text
- 2026-12-22: drafted in RUN-2026-12-22-15 from PRD-001's grill session 7, G64 and G66, as a root decision of PRD-001 (D57), from MOD-001 R15 and Sam Rivera's answer in RUN-2026-12-22-13; applied on Sam Rivera's yes.
```

Track record, the DEC-055 row (after S7-2) (`record/track-record.md`):

Before:

```text
| 2026-12-22 | grill-me | DEC-055 | A closure whose lift D50 holds back for a read ends at that read as an edit's lift, uncounted, its mark gone, when the read finds the time still in the feed | medium (0.5) | 2027-06-30 | open | RUN-2026-12-22-15; PRD-001 D57, grill session 7, G64, from MOD-001 R15 |
```

After:

```text
| 2026-12-22 | grill-me | DEC-055 | A closure whose lift D50 holds back for a read ends at that read as an edit's lift, uncounted, its mark gone, whether the read finds the time still in the feed, gone from it or shown free | medium (0.5) | 2027-06-30 | open | RUN-2026-12-22-15; PRD-001 D57, grill session 7, G64 and G66, from MOD-001 R15 and the lens walk |
```

STORY-019, AC4 (after S7-5) (`stories/STORY-019-keep-the-pilot-counts-for-each-guide.md`):

Before:

```text
- [ ] @STORY-019 @AC4 Given a tentative time that closed departures, When its feed is removed, its guide leaves an outfitter account, or its company feed is untied, Then those "delete the busy times but not these counts", and it "is not counted as never firmed up"; nor is a closure counted "that ends when an edit to its departure lifts its close"; and when "an edit moves a departure clear of a busy time held from a feed that cannot be read", and the first read that works finds that time still in the feed, "the closure ends at that read as an edit's lift, uncounted, and its mark goes". (PRD-001: Rule 14, fourth sentence; Rules 7, 11 and 12; Rule 2, third sentence; Rule 6, first sentence; D20; D33; D50; D57) open: Q2, STORY-006 OQ1, Q10
```

After:

```text
- [ ] @STORY-019 @AC4 Given a tentative time that closed departures, When its feed is removed, its guide leaves an outfitter account, or its company feed is untied, Then those "delete the busy times but not these counts", and it "is not counted as never firmed up"; nor is a closure counted "that ends when an edit to its departure lifts its close"; and when "an edit moves a departure clear of a busy time held from a feed that cannot be read", and the first read that works finds that time still in the feed, gone from it or shown free, "the closure ends at that read as an edit's lift, uncounted, and its mark goes". (PRD-001: Rule 14, fourth sentence; Rules 7, 11 and 12; Rule 2, third sentence; Rule 6, first sentence; D20; D33; D50; D57) open: Q2, STORY-006 OQ1, Q10
```

STORY-019, E20 (new, after E19) (`stories/STORY-019-keep-the-pilot-counts-for-each-guide.md`):

Before:

```text
| E19 | AC4 | E1's departure, closed by a time marked tentative 10:00 to 11:00, not yet firmed up; guide A's feed cannot be read | Guide A moves its start to 14:00, so it runs to 18:00, and it stays closed; the next read works and finds the time still in the feed, tentative | The departure opens at that read; both counts unchanged: the closure ends as an edit's lift, uncounted, and its mark goes (PRD-001 D50, D57). open: Q2, STORY-006 OQ1 | PRD-001: Rule 14, fourth sentence; Rule 2, third sentence; Rule 6, first sentence; D50; D57; copied: E16's departure and new start; calculated: 14:00 + 4 hours = 18:00 |
```

After:

```text
| E19 | AC4 | E1's departure, closed by a time marked tentative 10:00 to 11:00, not yet firmed up; guide A's feed cannot be read | Guide A moves its start to 14:00, so it runs to 18:00, and it stays closed; the next read works and finds the time still in the feed, tentative | The departure opens at that read; both counts unchanged: the closure ends as an edit's lift, uncounted, and its mark goes (PRD-001 D50, D57). open: Q2, STORY-006 OQ1 | PRD-001: Rule 14, fourth sentence; Rule 2, third sentence; Rule 6, first sentence; D50; D57; copied: E16's departure and new start; calculated: 14:00 + 4 hours = 18:00 |
| E20 | AC4 | E19's departure, edit and broken feed | Guide A deletes the tentative time before the feed can be read; the next read works and finds it gone | The departure opens at that read; both counts unchanged: the closure ends as an edit's lift, as in E19, not as a read's end (PRD-001 D57). open: Q2, STORY-006 OQ1 | PRD-001: Rule 14, fourth sentence; D57; copied: E19's departure, edit and feed |
```

STORY-019, Edges line (after S7-5) (`stories/STORY-019-keep-the-pilot-counts-for-each-guide.md`):

Before:

```text
after a broken feed E19;
```

After:

```text
after a broken feed E19, E20;
```

STORY-019, Constraints, rule 14 (after S7-5) (`stories/STORY-019-keep-the-pilot-counts-for-each-guide.md`):

Before:

```text
| Rule 14 | “During the pilot, Waypoint keeps two counts for each pilot guide, and no times: the closures their busy times make, one each time a departure open to new bookings closes because a busy time now overlaps it, the office's switch from keep open to close over a held busy time included (rule 3, PRD-001 D58), however many busy times close it at once, so a busy time that moves but still overlaps a departure it closed starts no new closure (PRD-001 D26, D30); and the closures from tentative times that never firmed up. A tentative time firms up when a later read shows it busy at the same start and end, and is then stored as busy. When a read that works finds the last busy time holding a closure gone from the feed or shown free, whichever comes first, the closure ends, and the second count goes up by one unless a busy time not marked tentative, or one that firmed up, held that closure at any point, which Waypoint knows from one mark it keeps on each closure while the closure lasts, with no time (PRD-001 D31); that is the read at which rule 5 stops holding the departure. Removing a feed (rule 7), a guide leaving (rule 11) and untying a company feed (rule 12) delete the busy times but not these counts, and a tentative time deleted that way is not counted as never firmed up, nor is a closure that ends that way, nor one that ends when an edit to its departure lifts its close (rule 2), whose mark goes with it at the edit (PRD-001 D20, D33); when an edit moves a departure clear of a busy time held from a feed that cannot be read, and the first read that works finds that time still in the feed and clear of the departure, the closure ends at that read as an edit's lift, uncounted, and its mark goes (PRD-001 D50, D57). Nothing in Waypoint shows the counts or the marks, and they are deleted once the week-six read is done, by 30 June 2027 at the latest (PRD-001 D8). A tester whose tentative time closes two departures and who then deletes it from their calendar finds the second count up by two, and so does a tester who marks that time free in their calendar; a tester who removes the feed instead finds it unchanged. A tester whose busy time and tentative time close one departure in the same read finds the first count up by one, and the second count unchanged when the tentative time goes and still unchanged when the busy time goes after it; a tester whose tentative time moves but still overlaps the departure it closed finds both counts unchanged; a tester whose tentative time firms up, is marked tentative again and then goes finds the second count unchanged; a tester who moves a departure's start so that the tentative time that closed it no longer overlaps it finds both counts unchanged, and the second count still unchanged when that time later goes; a tester whose office switches a departure kept open over their tentative time to close finds the first count up by one, and the second count up by one when that time then goes; and a tester who moves a departure's start clear of the tentative time that closed it while their feed cannot be read finds the departure closed until a read works, and both counts unchanged when that read opens it (PRD-001 D26, D30, D31, D32, D33, D57, D58).
```

After:

```text
| Rule 14 | “During the pilot, Waypoint keeps two counts for each pilot guide, and no times: the closures their busy times make, one each time a departure open to new bookings closes because a busy time now overlaps it, the office's switch from keep open to close over a held busy time included (rule 3, PRD-001 D58), however many busy times close it at once, so a busy time that moves but still overlaps a departure it closed starts no new closure (PRD-001 D26, D30); and the closures from tentative times that never firmed up. A tentative time firms up when a later read shows it busy at the same start and end, and is then stored as busy. When a read that works finds the last busy time holding a closure gone from the feed or shown free, whichever comes first, the closure ends, and the second count goes up by one unless a busy time not marked tentative, or one that firmed up, held that closure at any point, which Waypoint knows from one mark it keeps on each closure while the closure lasts, with no time (PRD-001 D31); that is the read at which rule 5 stops holding the departure. Removing a feed (rule 7), a guide leaving (rule 11) and untying a company feed (rule 12) delete the busy times but not these counts, and a tentative time deleted that way is not counted as never firmed up, nor is a closure that ends that way, nor one that ends when an edit to its departure lifts its close (rule 2), whose mark goes with it at the edit (PRD-001 D20, D33); when an edit moves a departure clear of a busy time held from a feed that cannot be read, and the first read that works finds that time still in the feed and clear of the departure, or gone from the feed or shown free, the closure ends at that read as an edit's lift, uncounted, and its mark goes (PRD-001 D50, D57). Nothing in Waypoint shows the counts or the marks, and they are deleted once the week-six read is done, by 30 June 2027 at the latest (PRD-001 D8). A tester whose tentative time closes two departures and who then deletes it from their calendar finds the second count up by two, and so does a tester who marks that time free in their calendar; a tester who removes the feed instead finds it unchanged. A tester whose busy time and tentative time close one departure in the same read finds the first count up by one, and the second count unchanged when the tentative time goes and still unchanged when the busy time goes after it; a tester whose tentative time moves but still overlaps the departure it closed finds both counts unchanged; a tester whose tentative time firms up, is marked tentative again and then goes finds the second count unchanged; a tester who moves a departure's start so that the tentative time that closed it no longer overlaps it finds both counts unchanged, and the second count still unchanged when that time later goes; a tester whose office switches a departure kept open over their tentative time to close finds the first count up by one, and the second count up by one when that time then goes; and a tester who moves a departure's start clear of the tentative time that closed it while their feed cannot be read finds the departure closed until a read works, and both counts unchanged when that read opens it, whether the time is then still in the feed or gone (PRD-001 D26, D30, D31, D32, D33, D57, D58).
```

STORY-019, Must hold, AC4 (after S7-5) (`stories/STORY-019-keep-the-pilot-counts-for-each-guide.md`):

Before:

```text
- AC4, E6, E10, E11, E16, E19:
```

After:

```text
- AC4, E6, E10, E11, E16, E19, E20:
```

STORY-019, First tests, the AC4 row (after S7-5) (`stories/STORY-019-keep-the-pilot-counts-for-each-guide.md`):

Before:

```text
| AC4, E6, E10, E11, E16, E19 | Either count changed, E16's closure mark kept after the edit, or E19's kept after the read that opens it |
```

After:

```text
| AC4, E6, E10, E11, E16, E19, E20 | Either count changed, E16's closure mark kept after the edit, or E19's or E20's kept after the read that opens it |
```

Grill record, session 7 header (after S7-6) (`prds/PRD-001-grill.md`):

Before:

```text
Mode: PRD · Subject: PRD-001 at approved, updated 2026-12-22, graded pass, on the two breaks MOD-001 raised in RUN-2026-12-22-13 (R15 and R16) · Answered by: Sam Rivera, in writing · Branches: 3 walked, 1 open (G66) · Gap lenses: rule 14, D26, D30, D31, D33, D50, D51, D53, D57 and D58 walked over two passes: the first raised G66, the second added nothing
```

After:

```text
Mode: PRD · Subject: PRD-001 at approved, updated 2026-12-22, graded pass, on the two breaks MOD-001 raised in RUN-2026-12-22-13 (R15 and R16) · Answered by: Sam Rivera, in writing · Branches: 3 walked, none open · Gap lenses: rule 14, D26, D30, D31, D33, D50, D51, D53, D57 and D58 walked over two passes: the first raised G66, the second added nothing
```

Grill record, session 7 Not settled line (after S7-6) (`prds/PRD-001-grill.md`):

Before:

```text
Not settled here: MOD-001's walk of INV-10 at steps 20 and 21, its rows, its identity and the Result line, which still name R15 and R16 as undecided and which the model station walks again under D57 and D58; STORY-019's re-cut, which goes to prd-to-stories; and G66, open.
```

After:

```text
Not settled here: MOD-001's walk of INV-10 at steps 20 and 21, its rows, its identity and the Result line, which still name R15 and R16 as undecided and which the model station walks again under D57 and D58; and STORY-019's re-cut, which goes to prd-to-stories.
```

Grill record, G66 row (after S7-6) (`prds/PRD-001-grill.md`):

Before:

```text
| G66 | Words and measure · rule 14, D31, D50, D57 · lens walk | When an edit moves a departure clear of a tentative time held from a feed that cannot be read, and the time goes or is marked free before a read works, does the closure end at that read as an edit's lift, uncounted, or as a read's end, counted unless marked? | A: as an edit's lift, uncounted, as D57 | awaiting Sam Rivera | open | none yet |
```

After:

```text
| G66 | Words and measure · rule 14, D31, D50, D57 · lens walk | When an edit moves a departure clear of a tentative time held from a feed that cannot be read, and the time goes or is marked free before a read works, does the closure end at that read as an edit's lift, uncounted, or as a read's end, counted unless marked? | A: as an edit's lift, uncounted, as D57 | A | taken | PRD-001 D57 |
```

Grill record, D57 line in Decisions reached (after S7-6) (`prds/PRD-001-grill.md`):

Before:

```text
- Words and measure, rule 14: when an edit moves a departure clear of a busy time held from a feed that cannot be read, and the first read that works finds that time still in the feed and clear of the departure, the closure ends at that read as an edit's lift, uncounted, and its mark goes (PRD-001 D57; `decisions/DEC-055-a-lift-that-waits-for-a-read-ends-uncounted.md`).
```

After:

```text
- Words and measure, rule 14: when an edit moves a departure clear of a busy time held from a feed that cannot be read, and the first read that works finds that time still in the feed and clear of the departure, or gone from the feed or shown free (G66), the closure ends at that read as an edit's lift, uncounted, and its mark goes (PRD-001 D57; `decisions/DEC-055-a-lift-that-waits-for-a-read-ends-uncounted.md`).
```

Grill record, the story call (after S7-6) (`prds/PRD-001-grill.md`):

Before:

```text
- The story lines step 7's sweep adds: STORY-019 AC1 and AC4, E18 and E19, with the Edges line, Out of scope, Constraints, Links, Must hold and First tests. It keeps nine criteria and stays listed for prd-to-stories' re-cut.
```

After:

```text
- The story lines step 7's sweep adds: STORY-019 AC1 and AC4, E18 to E20, with the Edges line, Out of scope, Constraints, Links, Must hold and First tests. It keeps nine criteria and stays listed for prd-to-stories' re-cut.
```

Grill record, Changes made (after S7-6) (`prds/PRD-001-grill.md`):

Before:

```text
- [x] S7-1 of `factory/runs/RUN-2026-12-22-15/drafts.md`: rule 14, the Goals note on the tentative row, D57 and D58, Related, the change log and the evidence share. Applied on Sam Rivera's yes to the exact lines in `factory/runs/RUN-2026-12-22-15/sam-review.md`, as an amend-approved-artifact, so PRD-001 stays approved.
```

After:

```text
- [x] S7-1 of `factory/runs/RUN-2026-12-22-15/drafts.md`: rule 14, the Goals note on the tentative row, D57 and D58, Related, the change log and the evidence share. Applied on Sam Rivera's yes to the exact lines in `factory/runs/RUN-2026-12-22-15/sam-review.md`, as an amend-approved-artifact, so PRD-001 stays approved.
- [x] S7-7 of `factory/runs/RUN-2026-12-22-15/drafts.md`, G66: rule 14 and D57, the change log and the evidence share. Applied on Sam Rivera's A and yes to the exact lines in `factory/runs/RUN-2026-12-22-15/sam-review.md`, as an amend-approved-artifact, so PRD-001 stays approved.
```

### Part C: the confirmation

#### S7-9. Session 7's confirmation, asked last

From: the grill record: the person confirms the record last, after the last change. Asked last, after the apply.

Asked only after every other item is applied: you read session 7 top to bottom on the real file, and your words replace the waiting line, quoted and labelled with your name and the date. Nothing goes to the grader before it.

Grill record, session 7 Confirmation (after the apply) (`prds/PRD-001-grill.md`):

Before:

```text
Not yet given. Sam Rivera confirms session 7 after G66 is answered and the changes are applied, having read it top to bottom on the real file.
```

After:

```text
Sam Rivera, <date>, having read session 7 top to bottom on the real file: "<Sam Rivera's words>" [E: Sam Rivera, <date>]
```

Dropped as unchanged, their before equal to their after: S7-1, Frontmatter, `evidence`; S7-7, Frontmatter, `evidence`.

## The sweeps

- **Wording.** Every file was searched for rule 14's changed words and for the Goals note's. Only STORY-019 quotes either whole, in Constraints, and S7-5 quotes both again; old run files keep the words they had. No story cites a sentence of rule 14 by a number that moves: each new line sits inside its sentence. [I]
- **Stored data.** Neither answer stores anything new: rule 1, Scope (Read busy and free times only), Dependencies and Q2 already name the two counts and the one mark. [I]
- **Risk register.** The header, the baseline and the trade-off were read again: the header and baseline move to sessions 2 to 7 and D18 to D58; R17's control gains D57; the trade-off and Confidence cell are unchanged. [I]
- **Root decisions amended.** None. DEC-048, DEC-023, DEC-032, DEC-029 and DEC-051 keep their calls word for word: D57 reads DEC-048's wait and D33's lift, and D58 counts DEC-051's switch as DEC-029 counts any closure. So no row of a later date is added for any of them. [I]
- **Stories.** STORY-019 is rule 14's home and takes the switch and the delayed lift (S7-5). STORY-001, STORY-007, STORY-013 and STORY-017 cite rule 14 only in Out of scope or Links, and STORY-004 and STORY-016 quote rule 1's "pilot counts in rule 14"; none changes. STORY-019 keeps nine criteria and grows from 488 words to 534 (528 without G66), so it stays listed for prd-to-stories' re-cut, untrimmed. [I]
- **MOD-001.** Only R15's and R16's rows, the note under the table, the Links line and one change log line. Steps 20 and 21, INV-10's rows and identity, and the Result line still read R15 and R16 as undecided, and go to domain-model's walk. [I]
- **Track record.** R15's and R16's rows name what settles them, as R10 to R14's do; the two new rows go after the last row, which at drafting is DEC-030's row of 2026-12-22. The apply checks the tail again. [I]


## Checks on the copies

Two copies of the real tree, each with every item applied in order, each before matched once: copy A with G66 answered A (S7-1 to S7-8), copy B without G66's items (S7-1 to S7-6). S7-9 is asked after the apply and is not on either copy.

- **Workspace check.** The real tree: 9 problems, the grade gates on DEC-030 and DEC-048 to DEC-054. Each copy: 11, the same 9 and two more, PRD-001 citing DEC-055 and DEC-056, which are at draft until their grade. No other gate. [I]
- **`--hedges` and `--movers`** on the eight artifact files each copy touches and this folder's four files: none. [I]
- **`--stale`** on the same files: none. MOD-001's lines naming D1 to D56 are not listed. [I]
- **`--unlabelled`**: 247 lines on the real tree, 251 on each copy. The four new ones are D57's and D58's heading and Turned down lines, as every D-entry's are. [I]
- **`check-set.mjs`** on each copy's stories: the same 11 lines as the real tree, in STORY-003, STORY-006 and STORY-014; none in STORY-019. [I]
- **Shares.** PRD-001: 118 cited, 112 inferred and 11 assumed on copy B, 120, 112 and 11 on copy A, 0.49 on both, so its `evidence` line is not edited. DEC-055: 0.46 on copy B, 0.50 on copy A. DEC-056: 0.50. [I]


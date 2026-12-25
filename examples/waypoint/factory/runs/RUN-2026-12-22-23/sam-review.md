---
id: RUN-2026-12-22-23-review
type: run
title: Sam Rivera's answers on PRD-001 grill session 8
status: draft
station: grill
owner: Sam Rivera
links: [RUN-2026-12-22-23-round-1, RUN-2026-12-22-23-drafts, RUN-2026-12-22-21-review, PRD-001, PRD-001-grill, DEC-002, DEC-055, MOD-001, RISK-001, STORY-019, STORY-020]
sources: [factory/runs/RUN-2026-12-22-23/sam-round-1.md, factory/runs/RUN-2026-12-22-23/drafts.md, factory/runs/RUN-2026-12-22-21/sam-review.md, prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, decisions/DEC-002-guide-calendar-sync-verdict.md, decisions/DEC-055-a-lift-that-waits-for-a-read-ends-uncounted.md, models/MOD-001-departure-availability.md, record/track-record.md, stories/STORY-020-leave-closures-no-read-ended-out-of-the-tentative-count.md]
updated: 2026-12-22
graded: none
light: amber
---

# Sam Rivera's answers on PRD-001 grill session 8

G68: A, at medium (0.5). S8-4, S8-5 and S8-7 are a yes. S8-1, S8-2, S8-3 and S8-6 are changes, below. PRD-001 stays approved with exactly the S8-1 and S8-7 lines as my changes leave them. S8-8 waits, as asked.

## How I checked

- **Befores.** All 34 match once, in the real files as they stand now, after the model station's rework and the story re-cut. The chained ones match in the text the earlier item leaves.
- **Copies.** I applied S8-1 to S8-7 to one copy, with G68 at A, and S8-1 to S8-6 to another. Then I applied my changes on a third copy. Each of my befores matches once there. On every copy the workspace check raises the same 2 failures, PRD-001 citing DEC-055 while DEC-055 is graded none, and 9 links to folders outside the copy. `--stale`, `--hedges` and `--movers` list nothing on the six changed files.
- **Shares.** PRD-001 is 121 cited, 113 inferred and 11 assumed, 0.49, as it was. DEC-055 is 9 cited and 7 inferred, 0.56. MOD-001 stays 0.72. My changes move none of them.
- **Quotes.** My words in D57, DEC-055 and session 8 match `factory/runs/RUN-2026-12-22-21/sam-review.md`, part 2, word for word. DEC-055's new quote of MOD-001 step 25 matches once in MOD-001.
- **Caps.** G67, G68, DEC-055 as amended and the sharpest remaining risk are each medium (0.5). That is no higher than DEC-055, DEC-048, DEC-032 or DEC-023, each medium (0.5) in its own Confidence cell.

## The items

| Item | Answer |
|---|---|
| S8-1 · Amber | Change, below: D57's second sentence, its Why, Turned down and the change log line. Edits 1, 4 and 6 are a yes. PRD-001 stays approved with exactly these lines as my changes leave them. |
| S8-2 | Change, below: the same sentence in the Decision, the same fix in the Trade-off and change log, and a pointer to STORY-020 in Decided by. The rest is a yes, graded none included. |
| S8-3 | Change, below: my S8-2 words in the new row. The rest is a yes: the earlier row stays as it was called, and the new row goes after the last row. |
| S8-4 | Yes. |
| S8-5 | Yes. |
| S8-6 | Change, below: the Decisions reached line, the Not settled line and the call on stories. The rest is a yes. |
| S8-7 · Amber | Yes, on A. Edits 4 and 6 take my S8-6 text as their before, and their afters carry it, below. PRD-001 stays approved with exactly these lines. |
| S8-8 | Not given yet, as asked. |

## G68

**The floor it touches, word for word.** DEC-002 criterion 4: "4. No hard floor is broken: the option reads only busy and free times, never event titles or attendees; Waypoint does not become an outfitter's booking system; nothing changes the booking or payment flow between 18 December and 6 January; or a changed option keeps to all three. What the law asks of holding busy times is answered before any pilot." [E: decisions/DEC-002-guide-calendar-sync-verdict.md] A keeps to all three. A tester line stores nothing and reads nothing new. [I]

**My answer: A.** My condition turns on this one case, so a tester should have a figure for it. Every other case D57 and D58 decide has one. [I]

**Confidence: medium (0.5)**, no higher than DEC-055 (0.5), whose end the line tests. The week-six ask of guides who edited a departure while a feed was broken would lower it, or raise it no higher than DEC-055 allows. [I]

## Why the changes

**"Once" reads wider than my answer.** I said D57 "applies only while the departure is still clear of that time". [E: factory/runs/RUN-2026-12-22-21/sam-review.md] That is where the departure sits at the read. The drafted "Once a later edit moves the departure back over that time before that read" also catches a departure moved clear, back and clear again before the read. Session 8's own lens walk settles that case as D57's lift, uncounted, so the words would contradict the record. "Has moved ... by that read" ties it to the state at the read, as rule 14's line already does. [I]

**Story ids.** The re-cut in RUN-2026-12-22-22 is now on the real tree. D57's story lines are STORY-020 AC3, E5 and E6, not STORY-019 AC4 and E20. Rule 14 is quoted whole in both STORY-019 and STORY-020. [E: stories/STORY-020-leave-closures-no-read-ended-out-of-the-tentative-count.md] Session 8 should name the lines that hold the words today. DEC-055's own "Carried in" line stays as written. The G67 sentence points to where the lines went. [I]

## Changes, with full text

### S8-1

Edit 2 of S8-1 (`prds/PRD-001-guide-calendar-sync.md`), D57's heading. In the drafted after, this text, matched once:

```text
Once a later edit moves the departure back over that time before that read, no edit lifts the close there
```

becomes:

```text
If a later edit has moved the departure back over that time by that read, no edit lifts the close there
```

Edit 3 of S8-1 (`prds/PRD-001-guide-calendar-sync.md`), D57's Why. In the drafted after, this text, matched once:

```text
Once an edit moves the departure back over the time, nothing lifts the close at the read
```

becomes:

```text
If an edit has moved the departure back over the time by the read, nothing lifts the close there
```

Edit 5 of S8-1 (`prds/PRD-001-guide-calendar-sync.md`), D57's Turned down. In the drafted after, this text, matched once:

```text
for G67, an edit's lift, uncounted, once the departure is back over the time
```

becomes:

```text
for G67, an edit's lift, uncounted, with the departure back over the time at the read
```

Edit 7 of S8-1 (`prds/PRD-001-guide-calendar-sync.md`), the new change log line. In the drafted after, this text, matched once:

```text
once an edit moves the departure back over that time before that read, the closure ends as a read's end
```

becomes:

```text
if an edit has moved the departure back over that time by that read, the closure ends as a read's end
```

### S8-2

Edit 1 of S8-2 (`decisions/DEC-055-a-lift-that-waits-for-a-read-ends-uncounted.md`), Decision. In the drafted after, this text, matched once:

```text
Once a later edit moves the departure back over that time before that read, no edit lifts the close there
```

becomes:

```text
If a later edit has moved the departure back over that time by that read, no edit lifts the close there
```

Edit 2 of S8-2 (`decisions/DEC-055-a-lift-that-waits-for-a-read-ends-uncounted.md`), Decided by. In the drafted after, this text, matched once:

```text
part 2, recorded in grill session 8.
```

becomes:

```text
part 2, recorded in grill session 8; the story re-cut in RUN-2026-12-22-22 carries it in STORY-020 AC1 to AC3, E5 and E6.
```

Edit 5 of S8-2 (`decisions/DEC-055-a-lift-that-waits-for-a-read-ends-uncounted.md`), Trade-off. In the drafted after, this text, matched once:

```text
one whose departure an edit moved back over it first counts as any other
```

becomes:

```text
one whose departure an edit has moved back over it by that read counts as any other
```

Edit 9 of S8-2 (`decisions/DEC-055-a-lift-that-waits-for-a-read-ends-uncounted.md`), the new change log line. In the drafted after, this text, matched once:

```text
once an edit moves the departure back over it before that read, the closure ends
```

becomes:

```text
if an edit has moved the departure back over it by that read, the closure ends
```

### S8-3

Edit 1 of S8-3 (`record/track-record.md`), the new row. In the drafted after, this text, matched once:

```text
once an edit moves it back over the time before that read, the closure ends
```

becomes:

```text
if an edit has moved it back over the time by that read, the closure ends
```

### S8-6, and S8-7's edits 4 and 6

Edit 1 of S8-6 (`prds/PRD-001-grill.md`), Decisions reached. In the drafted after, this text, matched once. It is also in S8-7 edit 6's before and after, once in each, and changes the same way there:

```text
once a later edit moves the departure back over that time before that read, no edit lifts the close there
```

becomes:

```text
if a later edit has moved the departure back over that time by that read, no edit lifts the close there
```

Edit 1 of S8-6 (`prds/PRD-001-grill.md`), Not settled here. In the drafted after, this text, matched once. It is also in S8-7 edit 4's before and after, once in each, and changes the same way there:

```text
STORY-019's re-cut, which goes to prd-to-stories with AC4, E20, the rule 14 quote and the Edges line
```

becomes:

```text
the story lines, which go to prd-to-stories: STORY-020 AC3, E5, E6 and its Edges line, a new example for G67's case, and the rule 14 quote in STORY-019 and STORY-020
```

Edit 1 of S8-6 (`prds/PRD-001-grill.md`), Calls made for the owner. In the drafted after, this text, matched once:

```text
- STORY-019's lines that hold D57's words, AC4, E20, the rule 14 quote and the Edges line, are left to prd-to-stories' re-cut, which is under way, and not drafted here.
```

becomes:

```text
- The story lines that hold D57's words, STORY-020 AC3, E5, E6 and its Edges line, and the rule 14 quote in STORY-019 and STORY-020, are left to prd-to-stories, with a new example for G67's case, and not drafted here. The re-cut in RUN-2026-12-22-22 moved them from STORY-019 AC4, E19 and E20.
```

## Not settled here

- S8-8, my confirmation, after every item is applied and I have read session 8 on the real file.
- The story lines for prd-to-stories: STORY-020 AC3, E5, E6, its Edges line and a new example for G67's case, and the rule 14 quote in STORY-019 and STORY-020. On A, the new example covers G68's tester line too.

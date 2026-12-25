---
id: RUN-2026-12-22-30-drafts-3
type: run
title: PRD-001 grill session 10 drafts, round 3, S10-19 to S10-22
status: draft
station: grill
owner: Sam Rivera
links: [RUN-2026-12-22-30-round-3, RUN-2026-12-22-30-drafts-2, DEC-051, DEC-055, DEC-056, STORY-010, STORY-019, STORY-020, STORY-021, PRD-001-grill]
sources: [factory/runs/RUN-2026-12-22-30/sam-round-3.md, decisions/DEC-051-switch-to-close-applies-at-once.md, decisions/DEC-055-a-lift-that-waits-for-a-read-ends-uncounted.md, decisions/DEC-056-a-switch-to-close-starts-a-closure.md, stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md, stories/STORY-019-keep-the-pilot-counts-for-each-guide.md, stories/STORY-020-leave-closures-no-read-ended-out-of-the-tentative-count.md, stories/STORY-021-judge-held-busy-times-at-once-when-a-departure-changes.md, factory/runs/RUN-2026-12-22-22/source-check.md, prds/PRD-001-grill.md]
updated: 2026-12-22
graded: none
light: amber
---

# PRD-001 grill session 10 drafts, round 3, S10-19 to S10-22

Round 3 repoints the four story rows the workspace check fails in three decision files: DEC-051 names STORY-010 E23, DEC-055 names STORY-019 E19 and E20, and DEC-056 names STORY-019 E18. The stories settled after round 4 of RUN-2026-12-22-22. Each new pointer was read in the story as it stands, against its change log and the round 4 fixes in `factory/runs/RUN-2026-12-22-22/source-check.md`.

Green or Amber: none of the three changes a ruling, so each is Green under BUILD-STATUS's decision of 2026-12-22, which makes re-quoting a story word for word to an approved change Green. A Green change keeps the file's grade and adds no track-record row. If you read one as Amber, DEC-051 or DEC-056 goes back to graded none with a new track-record row, and DEC-055, already graded none, waits for its re-grade as it does now.

Edits, counted with `grep -c '^Before:$'` on this file: 12, in 4 files, no new file. Each before was matched once in the real file on 2026-12-22, after S10-15, and the set was applied in order to a copy. Nothing is applied to the real files.

| File | Items | Edits |
|---|---|---|
| `decisions/DEC-051-switch-to-close-applies-at-once.md` | S10-19 | 3 |
| `decisions/DEC-055-a-lift-that-waits-for-a-read-ends-uncounted.md` | S10-20 | 4 |
| `decisions/DEC-056-a-switch-to-close-starts-a-closure.md` | S10-21 | 3 |
| `prds/PRD-001-grill.md` | S10-22 | 2 |

## The items

#### S10-19. Green: DEC-051: the switch is tested in STORY-021 AC5 and E10

DEC-051 says it is carried in STORY-010 AC8, E15 and E23. STORY-010 has no E23. After round 4 of RUN-2026-12-22-22, the switch to close over a held busy time is tested in STORY-021 AC5 ("it closes at once, as an edit does") and E10 ("Closed at once, before any read"). STORY-010 AC8 points there by id ("a switch from keep open to close over a held busy time: D53, STORY-021 AC5"), and E15 no longer carries the line, as its Given has no busy time to switch over (round 4 fix 3). No ruling changes, so this is Green under BUILD-STATUS's decision of 2026-12-22 (re-quoting to settled stories); the file keeps its grade. One thing for you: your words in D53 were "STORY-010 AC8 and E15 gain this line". E15 no longer holds it. Restoring that is a story change for prd-to-stories, not a change to this file.

Decided by, Carried in (`decisions/DEC-051-switch-to-close-applies-at-once.md`):

Before:

```text
Carried in PRD-001 D53, rule 3's fourth sentence, and STORY-010 AC8, E15 and E23.
```

After:

```text
Carried in PRD-001 D53, rule 3's fourth sentence, and STORY-021 AC5 and E10, which STORY-010 AC8 points to by id (the story re-cut, round 4 of RUN-2026-12-22-22).
```

Frontmatter, `sources` (`decisions/DEC-051-switch-to-close-applies-at-once.md`):

Before:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, models/MOD-001-departure-availability.md, stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md, factory/runs/RUN-2026-12-22-8/sam-review.md, factory/runs/RUN-2026-12-22-9/grill-transcript.md, decisions/DEC-052-checkout-completes-at-a-switchs-close.md]
```

After:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, models/MOD-001-departure-availability.md, stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md, factory/runs/RUN-2026-12-22-8/sam-review.md, factory/runs/RUN-2026-12-22-9/grill-transcript.md, decisions/DEC-052-checkout-completes-at-a-switchs-close.md, stories/STORY-021-judge-held-busy-times-at-once-when-a-departure-changes.md, factory/runs/RUN-2026-12-22-22/source-check.md]
```

Change log, new top line (`decisions/DEC-051-switch-to-close-applies-at-once.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22: Decided by: "Carried in" names STORY-021 AC5 and E10, which now test the switch, and STORY-010 AC8's pointer to them, in place of STORY-010 AC8, E15 and an E23 the story never held, after round 4 of the story re-cut in RUN-2026-12-22-22; `sources` gains STORY-021 and that run's source check. Drafted in round 3 of PRD-001's grill session 10 (RUN-2026-12-22-30), on Sam Rivera's yes. No ruling changes, so Green under BUILD-STATUS's decision of 2026-12-22, and the grade stands.

```

#### S10-20. Green: DEC-055: the lift is carried in STORY-020 AC3, E5, E6 and E8

DEC-055 says it is carried in STORY-019 AC4, E19 and E20. STORY-019 has no E19 or E20, and its AC4 is now "Nothing in Waypoint shows the counts or the marks". The re-cut moved D57's case to STORY-020: AC3 (an edit moves the departure clear of a time held from a feed that cannot be read; the first read that works ends the closure as an edit's lift), E5 and E6, which cite D57, and E8, which cites D57 for G67's case (back over the time, so the closure ends as a read's end). The same line's later pointer, "STORY-020 AC1 to AC3, E5 and E6", names AC1 (feed removed, guide leaves, feed untied) and AC2 (an edit's lift at once, D33), which do not hold D57's case, and leaves out E8. Both pointers now name the same rows. No ruling changes, so this is Green under BUILD-STATUS's decision of 2026-12-22 (re-quoting to settled stories); the file keeps its grade. DEC-055 already waits for its re-grade, so it stays graded none either way.

Decided by, Carried in (`decisions/DEC-055-a-lift-that-waits-for-a-read-ends-uncounted.md`):

Before:

```text
and in STORY-019 AC4, E19 and E20.
```

After:

```text
and in STORY-020 AC3, E5 and E6 (the story re-cut, round 4 of RUN-2026-12-22-22).
```

Decided by, G67's rows (`decisions/DEC-055-a-lift-that-waits-for-a-read-ends-uncounted.md`):

Before:

```text
carries it in STORY-020 AC1 to AC3, E5 and E6.
```

After:

```text
carries it in STORY-020 AC3, E5, E6 and E8.
```

Frontmatter, `sources` (`decisions/DEC-055-a-lift-that-waits-for-a-read-ends-uncounted.md`):

Before:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, models/MOD-001-departure-availability.md, factory/runs/RUN-2026-12-22-13/sam-review.md, factory/runs/RUN-2026-12-22-13/drafts.md, factory/runs/RUN-2026-12-22-15/grill-transcript.md, factory/runs/RUN-2026-12-22-15/drafts.md, factory/runs/RUN-2026-12-22-15/sam-review.md, decisions/DEC-023-overlap-judged-again-on-edit.md, decisions/DEC-032-one-mark-on-each-closure.md, decisions/DEC-048-broken-feed-close-stays-after-an-edit.md, factory/runs/RUN-2026-12-22-21/sam-review.md, factory/runs/RUN-2026-12-22-23/grill-transcript.md]
```

After:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, models/MOD-001-departure-availability.md, factory/runs/RUN-2026-12-22-13/sam-review.md, factory/runs/RUN-2026-12-22-13/drafts.md, factory/runs/RUN-2026-12-22-15/grill-transcript.md, factory/runs/RUN-2026-12-22-15/drafts.md, factory/runs/RUN-2026-12-22-15/sam-review.md, decisions/DEC-023-overlap-judged-again-on-edit.md, decisions/DEC-032-one-mark-on-each-closure.md, decisions/DEC-048-broken-feed-close-stays-after-an-edit.md, factory/runs/RUN-2026-12-22-21/sam-review.md, factory/runs/RUN-2026-12-22-23/grill-transcript.md, stories/STORY-020-leave-closures-no-read-ended-out-of-the-tentative-count.md, factory/runs/RUN-2026-12-22-22/source-check.md]
```

Change log, new top line (`decisions/DEC-055-a-lift-that-waits-for-a-read-ends-uncounted.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22: Decided by: "Carried in" names STORY-020 AC3, E5 and E6, in place of STORY-019 AC4 and an E19 and E20 the story no longer holds, and G67's rows are STORY-020 AC3, E5, E6 and E8, in place of AC1 to AC3, E5 and E6, after round 4 of the story re-cut in RUN-2026-12-22-22; `sources` gains STORY-020 and that run's source check. Drafted in round 3 of PRD-001's grill session 10 (RUN-2026-12-22-30), on Sam Rivera's yes. No ruling changes, so Green under BUILD-STATUS's decision of 2026-12-22; the file still waits for its re-grade.

```

#### S10-21. Green: DEC-056: the switch's closure is STORY-019 E13

DEC-056 says it is carried in STORY-019 AC1 and E18. STORY-019 has no E18; the switch to close is now E13 ("The office switches it to close, and it closes at once ... First count up by one at the switch", citing D53 and D58), and AC1 still holds "the office's switch from keep open to close over a held busy time included". No ruling changes, so this is Green under BUILD-STATUS's decision of 2026-12-22 (re-quoting to settled stories); the file keeps its grade.

Decided by, Carried in (`decisions/DEC-056-a-switch-to-close-starts-a-closure.md`):

Before:

```text
and in STORY-019 AC1 and E18.
```

After:

```text
and in STORY-019 AC1 and E13 (the story re-cut, round 4 of RUN-2026-12-22-22).
```

Frontmatter, `sources` (`decisions/DEC-056-a-switch-to-close-starts-a-closure.md`):

Before:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, models/MOD-001-departure-availability.md, factory/runs/RUN-2026-12-22-13/sam-review.md, factory/runs/RUN-2026-12-22-13/drafts.md, factory/runs/RUN-2026-12-22-15/grill-transcript.md, factory/runs/RUN-2026-12-22-15/drafts.md, decisions/DEC-029-count-a-departure-once.md, decisions/DEC-051-switch-to-close-applies-at-once.md]
```

After:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, models/MOD-001-departure-availability.md, factory/runs/RUN-2026-12-22-13/sam-review.md, factory/runs/RUN-2026-12-22-13/drafts.md, factory/runs/RUN-2026-12-22-15/grill-transcript.md, factory/runs/RUN-2026-12-22-15/drafts.md, decisions/DEC-029-count-a-departure-once.md, decisions/DEC-051-switch-to-close-applies-at-once.md, stories/STORY-019-keep-the-pilot-counts-for-each-guide.md, factory/runs/RUN-2026-12-22-22/source-check.md]
```

Change log, new top line (`decisions/DEC-056-a-switch-to-close-starts-a-closure.md`):

Before:

```text
## Change log


```

After:

```text
## Change log

- 2026-12-22: Decided by: "Carried in" names STORY-019 E13, the switch to close's example, in place of an E18 the story no longer holds, after round 4 of the story re-cut in RUN-2026-12-22-22; `sources` gains STORY-019 and that run's source check. Drafted in round 3 of PRD-001's grill session 10 (RUN-2026-12-22-30), on Sam Rivera's yes. No ruling changes, so Green under BUILD-STATUS's decision of 2026-12-22, and the grade stands.

```

#### S10-22. Record line: The grill record: session 10's header names round 3

Session 10's header names every round and drafts file. Round 3 repoints three decision files and asks no question, so only the header changes. Your confirmation of session 10 stands as given; this line goes in after it, so it is put to you here.

Session 10, header (`prds/PRD-001-grill.md`):

Before:

```text
Each change, before and after: `factory/runs/RUN-2026-12-22-30/drafts.md` and `factory/runs/RUN-2026-12-22-30/drafts-2.md`.
```

After:

```text
Each change, before and after: `factory/runs/RUN-2026-12-22-30/drafts.md` and `factory/runs/RUN-2026-12-22-30/drafts-2.md`. Round 3, `factory/runs/RUN-2026-12-22-30/sam-round-3.md` and `factory/runs/RUN-2026-12-22-30/drafts-3.md`, answered in `factory/runs/RUN-2026-12-22-30/sam-review-4.md`, repoints the story rows DEC-051, DEC-055 and DEC-056 name, after the story re-cut settled; it asks no question.
```

Frontmatter, `sources` (`prds/PRD-001-grill.md`):

Before:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, factory/runs/RUN-2026-12-20-6/grill-transcript.md, factory/runs/RUN-2026-12-20-7/grill-transcript.md, factory/runs/RUN-2026-12-20-25/grill-transcript.md, factory/runs/RUN-2026-12-21-11/grill-transcript.md, factory/runs/RUN-2026-12-21-15/grill-transcript.md, factory/runs/RUN-2026-12-22-8/sam-review.md, factory/runs/RUN-2026-12-22-9/grill-transcript.md, factory/runs/RUN-2026-12-22-13/sam-review.md, factory/runs/RUN-2026-12-22-15/grill-transcript.md, factory/runs/RUN-2026-12-22-21/sam-review.md, factory/runs/RUN-2026-12-22-23/grill-transcript.md, factory/runs/RUN-2026-12-22-22/sam-round-1.md, factory/runs/RUN-2026-12-22-22/sam-review.md, factory/runs/RUN-2026-12-22-26/grill-transcript.md, factory/runs/RUN-2026-12-22-26/sam-review.md, factory/runs/RUN-2026-12-22-30/grill-transcript.md, factory/runs/RUN-2026-12-22-30/sam-review-1.md, factory/runs/RUN-2026-12-22-30/sam-review-2.md, factory/runs/RUN-2026-12-22-30/sam-review-3.md]
```

After:

```text
sources: [prds/PRD-001-guide-calendar-sync.md, decisions/DEC-002-guide-calendar-sync-verdict.md, factory/runs/RUN-2026-12-20-6/grill-transcript.md, factory/runs/RUN-2026-12-20-7/grill-transcript.md, factory/runs/RUN-2026-12-20-25/grill-transcript.md, factory/runs/RUN-2026-12-21-11/grill-transcript.md, factory/runs/RUN-2026-12-21-15/grill-transcript.md, factory/runs/RUN-2026-12-22-8/sam-review.md, factory/runs/RUN-2026-12-22-9/grill-transcript.md, factory/runs/RUN-2026-12-22-13/sam-review.md, factory/runs/RUN-2026-12-22-15/grill-transcript.md, factory/runs/RUN-2026-12-22-21/sam-review.md, factory/runs/RUN-2026-12-22-23/grill-transcript.md, factory/runs/RUN-2026-12-22-22/sam-round-1.md, factory/runs/RUN-2026-12-22-22/sam-review.md, factory/runs/RUN-2026-12-22-26/grill-transcript.md, factory/runs/RUN-2026-12-22-26/sam-review.md, factory/runs/RUN-2026-12-22-30/grill-transcript.md, factory/runs/RUN-2026-12-22-30/sam-review-1.md, factory/runs/RUN-2026-12-22-30/sam-review-2.md, factory/runs/RUN-2026-12-22-30/sam-review-3.md, factory/runs/RUN-2026-12-22-30/sam-review-4.md]
```

## Not drafted here

- Session 5 of the grill record says "E23 is D53's own example" (`prds/PRD-001-grill.md`, session 5's Not settled here). It records what session 5 found then, and session 5 is confirmed, so it stays.
- Whether STORY-010 E15 should carry D53 again, as your words in D53 asked, is a story change for prd-to-stories.

## Checks on the copy

Run on 2026-12-22 on a copy of the real tree after S10-15, with round 3 applied in order and a stand-in for `sam-review-4.md`. [I]

- `node scripts/check-workspace.mjs`: 10 problems, against 14 on the real tree. The four story pointers clear. The 10 left are the grade gates of DEC-006, DEC-028, DEC-040, DEC-055 and DEC-057, each seen from both ends, which clear at their re-grades. Nothing new. [I]
- `--hedges`, `--movers` and `--stale` on the four changed files and round 3's files: nothing. [I]
- Evidence shares do not move, as the new pointers carry no label: DEC-051 0.42, DEC-055 0.61, DEC-056 0.50. No frontmatter `evidence` line changes. [I]


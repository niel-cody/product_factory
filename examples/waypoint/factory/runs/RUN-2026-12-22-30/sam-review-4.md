---
id: RUN-2026-12-22-30-review-4
type: run
title: Sam Rivera's answers on round 3 of PRD-001 grill session 10
status: draft
station: grill
owner: Sam Rivera
links: [RUN-2026-12-22-30-review-3, PRD-001, PRD-001-grill, DEC-051, DEC-055, DEC-056]
sources: [factory/runs/RUN-2026-12-22-30/sam-round-3.md, factory/runs/RUN-2026-12-22-30/drafts-3.md, decisions/DEC-051-switch-to-close-applies-at-once.md, decisions/DEC-055-a-lift-that-waits-for-a-read-ends-uncounted.md, decisions/DEC-056-a-switch-to-close-starts-a-closure.md, stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md, stories/STORY-019-keep-the-pilot-counts-for-each-guide.md, stories/STORY-020-leave-closures-no-read-ended-out-of-the-tentative-count.md, stories/STORY-021-judge-held-busy-times-at-once-when-a-departure-changes.md, prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md]
updated: 2026-12-22
graded: none
light: amber
---

# Sam Rivera's answers on round 3 of PRD-001 grill session 10

- **S10-19, S10-21 and S10-22:** yes.
- **S10-20:** change. Its first pointer leaves out E8, so the two pointers do not name the same rows.
- **Green or Amber:** I read all three repointings as Green.
- **D53:** the story should not put the line back. I want one sentence added to D53's Who and when, with my words left as they are. That is an Amber change to PRD-001, set out below.

## The stories, opened

- **STORY-021.** AC5: "When the office switches it to close, Then "it closes at once, as an edit does"", citing D53. E10: "The office sets it to close | Closed at once, before any read". Both hold the switch.
- **STORY-010.** AC8 points to "D53, STORY-021 AC5" by id. E15's Given is "no choice made and no busy time over it", so it has nothing to switch over. The story has no E23.
- **STORY-020.** AC3 holds D57's case. E5 and E6 end the closure as an edit's lift, citing D57. E8 holds G67's case, citing rule 14's last tester line and D57. AC1 (a feed removed, a guide leaving, a feed untied) and AC2 (an edit's lift at once, D33) do not hold D57's case.
- **STORY-019.** AC1 holds "the office's switch from keep open to close over a held busy time included". E13 is the switch, citing D53 and D58. The story has no E18, E19 or E20. AC4 is now about who sees the counts.
- **The run file.** `factory/runs/RUN-2026-12-22-22/source-check.md` exists, so the new `sources` entry holds.

## Green or Amber

All three are Green. Each moves a story pointer to the rows that now hold the same case. No call, option, confidence or check date changes. BUILD-STATUS's decision of 2026-12-22 covers a story quoted word for word to an approved PRD change. Read literally, that is narrower than a decision file naming a story. But the reason is the same: nothing I ruled changes.

## The items

| Item | Answer |
|---|---|
| S10-19 · Green | Yes. |
| S10-20 · Green | Change, below. |
| S10-21 · Green | Yes. |
| S10-22 | Yes. |

### S10-20, change

The later pointer in the same sentence becomes "STORY-020 AC3, E5, E6 and E8". The first pointer should name the same rows, as the round says it does. D57 as amended includes G67's case, and E8 is its example.

Edit 1 of S10-20 (`decisions/DEC-055-a-lift-that-waits-for-a-read-ends-uncounted.md`). In the drafted after, this text, matched once:

```text
and in STORY-020 AC3, E5 and E6 (the story re-cut
```

becomes:

```text
and in STORY-020 AC3, E5, E6 and E8 (the story re-cut
```

Edit 4 of S10-20 (`decisions/DEC-055-a-lift-that-waits-for-a-read-ends-uncounted.md`). In the drafted after, this text, matched once:

```text
"Carried in" names STORY-020 AC3, E5 and E6, in place of
```

becomes:

```text
"Carried in" names STORY-020 AC3, E5, E6 and E8, in place of
```

## D53: something else

Do not put the line back in E15. Its Given has no busy time, so the line would test nothing there. AC8's pointer and STORY-021 AC5 and E10 do the work. Do not change my words either. D53 quotes what I wrote on R14, and a quote stays as it was said. Instead, add one sentence to D53's Who and when saying where the stories carry the line now.

In `prds/PRD-001-guide-calendar-sync.md`, D53's Who and when, this text, matched once:

```text
E15 gain this line." [E: Sam Rivera, 2026-12-22] A checkout under way at such a close completes, as G61 settled (D54).
```

becomes:

```text
E15 gain this line." [E: Sam Rivera, 2026-12-22] A checkout under way at such a close completes, as G61 settled (D54). Since the story re-cut, round 4 of RUN-2026-12-22-22, STORY-010 AC8 carries the line by id and STORY-021 AC5 and E10 test it; E15 has no busy time to switch over, so it does not carry it. [E: stories/STORY-021-judge-held-busy-times-at-once-when-a-departure-changes.md]
```

This changes approved PRD-001, so it is Amber. Please draft it as an item, with:

- its change log line;
- STORY-021 added to `sources` if the workspace check asks for it;
- the evidence share recounted.

Bring it back to me. PRD-001 stays approved with exactly those lines once I say yes.

## How I checked

- **Befores.** All 12 befores match once in the real files. I applied the set, with my S10-20 change, to a copy. Each of my changes matches once in its drafted after.
- **Copy.** On the copy, the four story pointer failures in DEC-051, DEC-055 and DEC-056 clear. Nothing new is raised about the four changed files, including with `--stale`, `--hedges` and `--movers`. The only exception is "does not exist" for this file, which clears now that it is in place.
- **D53.** Its before matches once in the real PRD-001.

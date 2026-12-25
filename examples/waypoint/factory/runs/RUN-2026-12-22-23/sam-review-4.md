---
id: RUN-2026-12-22-23-review-4
type: run
title: Sam Rivera's answers on round 3 of PRD-001 grill session 8
status: draft
station: grill
owner: Sam Rivera
links: [RUN-2026-12-22-23-round-3, RUN-2026-12-22-23-drafts-3, RUN-2026-12-22-23-transcript, RUN-2026-12-22-25-grade, RUN-2026-12-22-26-review, PRD-001, PRD-001-grill, DEC-055, DEC-057]
sources: [factory/runs/RUN-2026-12-22-23/sam-round-3.md, factory/runs/RUN-2026-12-22-23/drafts-3.md, factory/runs/RUN-2026-12-22-25/grader.md, factory/runs/RUN-2026-12-22-23/grill-transcript.md, factory/runs/RUN-2026-12-22-23/sam-review.md, factory/runs/RUN-2026-12-22-23/sam-review-2.md, factory/runs/RUN-2026-12-22-22/sam-review.md, factory/runs/RUN-2026-12-22-26/drafts.md, prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, decisions/DEC-055-a-lift-that-waits-for-a-read-ends-uncounted.md, decisions/DEC-057-waypoint-raises-supports-alerts-after-a-leaving.md]
updated: 2026-12-22
graded: none
light: amber
---

# Sam Rivera's answers on round 3 of PRD-001 grill session 8

S8-15 to S8-17, S8-19 and S8-20 are a yes. S8-18 is a change, below. S8-21 waits for the apply. PRD-001 stays approved with exactly S8-15's lines.

## How I checked

- **Befores.** All 19 befores of S8-15 to S8-20 match once in the real files as they stand now.
- **Copy.** I applied S8-15 to S8-20 to a copy, then my change on a second copy. On both, the workspace check raises only the 4 grade gates for DEC-055 and DEC-057, and 9 links to folders outside the copy. G68's, G69's and G70's rows no longer fail. `--stale`, `--hedges` and `--movers` list nothing on the four changed files.
- **Shares.** PRD-001 is 124 cited, 113 inferred and 11 assumed, 0.50, as S8-15 says. DEC-055 is 11 and 7, 0.61. DEC-057 is 8 and 5, 0.62.
- **Quotes.** My G68 words in D57 match `factory/runs/RUN-2026-12-22-23/sam-review.md` word for word. DEC-057's quote of the old Dependencies line, and "support is alerted", are in `factory/runs/RUN-2026-12-22-22/sam-review.md`. The grill record's Calls say the fix was put to me as S8-11.
- **Lens walk.** S8-18's four cases match the transcript's walk over G69 and G70. Its Not settled items match what I named in `sam-review-2.md`.
- **DEC-055.** The two G67 rows say what each gives up as D57's Turned down and the transcript's G67 options have it. The choice now points at G67 A, which is my answer.

## The items

| Item | Answer |
|---|---|
| S8-15 · Amber | Yes. G68 belongs in D57, as G66 does. PRD-001 stays approved with exactly these lines. |
| S8-16 | Yes. |
| S8-17 | Yes. Both were my own calls, put with no recommendation. |
| S8-18 | Change, below: the first case reads as if the guide sends the alert. The rest is a yes. |
| S8-19 | Yes. |
| S8-20 | Yes. |
| S8-21 | Left for the apply. |

## Changes, with full text

### S8-18, the first case of the walk over G69 and G70

Waypoint raises the alerts (D59), not the guide. The case is that no alert goes once a guide is named. [E: prds/PRD-001-guide-calendar-sync.md]

Edit 2 of S8-18 (`prds/PRD-001-grill.md`). In the drafted after, this text, matched once:

```text
a guide named before an alert falls due sends neither alert, as rule 17's steps run only while no guide is named (rule 17, PRD-001 D59);
```

becomes:

```text
when a guide is named before an alert falls due, neither alert goes, as rule 17's steps run only while no guide is named (rule 17, PRD-001 D59);
```

## Not settled here

- Session 9's drafts in `factory/runs/RUN-2026-12-22-26/drafts.md` were made before this round, and two of them clash with it.
  - S9-13 puts session 9 straight after session 8's first confirmation. S8-21 adds the fresh confirmation below that line, so session 9 would split session 8's two confirmations. S9-13's first before must become the fresh confirmation, once it is applied.
  - S9-11's share line says 123 cited. With S8-15 in first, PRD-001 has 124 cited, 116 inferred and 11 assumed after session 9. That is still 0.49, but the line must say 124.
- Both must be redrafted before session 9 is applied.

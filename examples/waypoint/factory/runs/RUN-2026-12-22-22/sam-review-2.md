---
id: RUN-2026-12-22-22-review-2
type: run
title: Sam Rivera's answers on round 2 of the stories after session 8
status: draft
station: stories
owner: Sam Rivera
links: [RUN-2026-12-22-22-round-2, RUN-2026-12-22-22-drafts-2, RUN-2026-12-22-22-source-check, RUN-2026-12-22-22-review, RUN-2026-12-22-23-review-2, PRD-001, STORY-006, STORY-018, STORY-019, STORY-020, STORY-024]
sources: [factory/runs/RUN-2026-12-22-22/sam-round-2.md, factory/runs/RUN-2026-12-22-22/drafts-2.md, factory/runs/RUN-2026-12-22-22/source-check.md, factory/runs/RUN-2026-12-22-22/sam-review.md, factory/runs/RUN-2026-12-22-23/sam-review-2.md, factory/runs/RUN-2026-12-22-23/drafts-2.md, prds/PRD-001-guide-calendar-sync.md]
updated: 2026-12-22
graded: none
light: amber
---

# Sam Rivera's answers on round 2 of the stories after session 8

S2-3 and S2-5 to S2-10 are a yes. S2-1, S2-2 and S2-4 are changes. The stories cite DEC-057 and PRD-001 D59 for R1-5, and PRD-001 D48 for R1-6, in place of the run file, and STORY-024 quotes the Dependencies line as S8-11 leaves it. My changes assume S8-10 to S8-12 of RUN-2026-12-22-23 are applied first, as I answered them in `factory/runs/RUN-2026-12-22-23/sam-review-2.md`.

## How I checked

- **Befores.** All 42 match once in the real stories as round 1 and session 8 left them.
- **Copies.** I applied the 22 items of session 8's round 2, then MOD-001's 24 edits, then these 42, to a copy. My 17 changes go on a second copy, and each before matches once there. On it, the workspace check raises only the 4 grade gates on DEC-055 and DEC-057 and 9 links to folders outside the copy. `--stale` lists nothing on STORY-018 or STORY-024. `check-set` is clean. `count-words` passes STORY-018 at 355 words, STORY-020 at 295 and STORY-024 at 357.
- **Quotes.** On that copy, every quote in a criterion or example of the 24 stories is in PRD-001 or the glossary, except four old lines in STORY-007, 011 and 013 that these edits do not touch. STORY-018's AC4 now finds my words in D48. Rule 14 in STORY-019 and STORY-020 matches PRD-001, and so does STORY-006's Q3. Without my change, STORY-024's Dependencies quote no longer matches once S8-11 is in.
- **New example.** STORY-020 E8 runs 09:00 to 13:00 over the 10:00 to 11:00 time, so the departure is back over it at the read, and the second count goes up by one, as rule 14's last tester line says.
- **Copied marks.** Each of the 21 rows S2-10 marks names the row its Given cell copies, and STORY-013 E1 copies nothing.

## The items

| Item | Answer |
|---|---|
| S2-1 | Change, below: D59 and DEC-057 in place of the run file, and the Dependencies quote as S8-11 leaves it. The rest is a yes. |
| S2-2 | Change, below: PRD-001 D48 in place of the run file. The rest is a yes. OQ1 stays open, owner Sam Rivera, by 2027-02-26. |
| S2-3 | Yes. |
| S2-4 | Change. Yes to a source in place of the run file, but not one file for both. R1-5 is DEC-057, carried in PRD-001 D59. R1-6 sits in PRD-001 D48, with no file, as I answered S8-12. My changes to S2-1 and S2-2 do this. |
| S2-5 | Yes, keep OQ2 and OQ3. |
| S2-6 | Yes, as S2-10. |
| S2-7 | Yes. A fresh session repeats the check, one checker per story, before `story-to-tests`. No story counts as passed until then. |
| S2-8 | Yes. |
| S2-9 | Yes. |
| S2-10 | Yes. The 24 rows in the untouched stories wait for the groom run, as R1-7 keeps them. |

## Changes, with full text

### S2-1, STORY-024

Edit 1 of S2-1 (`stories/STORY-024-alert-support-before-a-guideless-departures-balance-or-start.md`). In the drafted after, this text, matched once:

```text
context/glossary.md, factory/runs/RUN-2026-12-22-22/sam-review.md]
```

becomes:

```text
context/glossary.md, decisions/DEC-057-waypoint-raises-supports-alerts-after-a-leaving.md]
```

Edit 2 of S2-1 (`stories/STORY-024-alert-support-before-a-guideless-departures-balance-or-start.md`). In the drafted after, this text, matched once:

```text
(PRD-001: Rule 17, second sentence; D43; RUN-2026-12-22-22 R1-5)
```

becomes:

```text
(PRD-001: Rule 17, second sentence; D43; D59)
```

Edit 3 of S2-1 (`stories/STORY-024-alert-support-before-a-guideless-departures-balance-or-start.md`). In the drafted after, this text, matched once:

```text
(PRD-001: Rule 17, fifth sentence; D46; RUN-2026-12-22-22 R1-5)
```

becomes:

```text
(PRD-001: Rule 17, fifth sentence; D46; D59)
```

Edit 4 of S2-1 (`stories/STORY-024-alert-support-before-a-guideless-departures-balance-or-start.md`). In the drafted after, this text, matched once:

```text
PRD-001: Rule 17, D43; RUN-2026-12-22-22 R1-5;
```

becomes:

```text
PRD-001: Rule 17, D43, D59;
```

Edit 5 of S2-1 (`stories/STORY-024-alert-support-before-a-guideless-departures-balance-or-start.md`). In the drafted after, this text, matched once:

```text
PRD-001: Rule 17, D46; RUN-2026-12-22-22 R1-5;
```

becomes:

```text
PRD-001: Rule 17, D46, D59;
```

Edit 6 of S2-1 (`stories/STORY-024-alert-support-before-a-guideless-departures-balance-or-start.md`). In the drafted after, this text, matched once:

```text
“the alert before a balance date and seven days before a start, the told mark it reads, on bookings and on held seats (PRD-001 D56), and the lines on a full refund before a guide is named and within seven days of being told of a new one (rule 17, PRD-001 D43 to D46, D49, D56).” | what support does with an alert, its guidance, not built here (Out of scope); the alert is Waypoint's, by the ruling below |
```

becomes:

```text
“what support does with each alert Waypoint raises before a balance date and seven days before a start (PRD-001 D59), the told mark it reads, on bookings and on held seats (PRD-001 D56), and the lines on a full refund before a guide is named and within seven days of being told of a new one (rule 17, PRD-001 D43 to D46, D49, D56).” | what support does with an alert, its guidance, not built here (Out of scope); the alert is Waypoint's (D59) |
```

Edit 6 of S2-1 (`stories/STORY-024-alert-support-before-a-guideless-departures-balance-or-start.md`). In the drafted after, this text, matched once:

```text
| factory/runs/RUN-2026-12-22-22/sam-review.md, R1-5, answering whether Waypoint or support's own process raises the alerts (AC1, AC4, E1, E4) |
```

becomes:

```text
| decisions/DEC-057-waypoint-raises-supports-alerts-after-a-leaving.md, The choice, carried in PRD-001 D59, answering whether Waypoint or support's own process raises the alerts (AC1, AC4, E1, E4) |
```

STORY-024's Links (`stories/STORY-024-alert-support-before-a-guideless-departures-balance-or-start.md`). No edit touches this line. In the real file, this text, matched once:

```text
- Decisions D43, D44, D46 and D49
```

becomes:

```text
- Decisions D43, D44, D46, D49 and D59
```

Edit 8 of S2-1 (`stories/STORY-024-alert-support-before-a-guideless-departures-balance-or-start.md`). In the drafted after, this text, matched once:

```text
- Rulings: `factory/runs/RUN-2026-12-22-22/sam-review.md`, R1-5
```

becomes:

```text
- Decision record: `decisions/DEC-057-waypoint-raises-supports-alerts-after-a-leaving.md`
```

Edit 9 of S2-1 (`stories/STORY-024-alert-support-before-a-guideless-departures-balance-or-start.md`). In the drafted after, this text, matched once:

```text
- AC1, E1: Rule 17; D43; R1-5;
```

becomes:

```text
- AC1, E1: Rule 17; D43; D59;
```

Edit 10 of S2-1 (`stories/STORY-024-alert-support-before-a-guideless-departures-balance-or-start.md`). In the drafted after, this text, matched once:

```text
- AC4, E4: Rule 17; D46; R1-5;
```

becomes:

```text
- AC4, E4: Rule 17; D46; D59;
```

### S2-2, STORY-018

Edit 1 of S2-2 (`stories/STORY-018-record-that-a-guide-has-left.md`). In the drafted after, this text, matched once:

```text
decisions/DEC-020-prd-001-story-rulings.md, factory/runs/RUN-2026-12-22-22/sam-review.md]
```

becomes:

```text
decisions/DEC-020-prd-001-story-rulings.md]
```

Edit 2 of S2-2 (`stories/STORY-018-record-that-a-guide-has-left.md`). In the drafted after, this text, matched once:

```text
(PRD-001: Rule 11; row 8; D48; RUN-2026-12-22-22 R1-6)
```

becomes:

```text
(PRD-001: Rule 11; row 8; D48)
```

Edit 3 of S2-2 (`stories/STORY-018-record-that-a-guide-has-left.md`). In the drafted after, this text, matched once:

```text
PRD-001: Rule 11, row 8, D48; RUN-2026-12-22-22 R1-6;
```

becomes:

```text
PRD-001: Rule 11, row 8, D48;
```

Edit 4 of S2-2 (`stories/STORY-018-record-that-a-guide-has-left.md`). In the drafted after, this text, matched once:

```text
| factory/runs/RUN-2026-12-22-22/sam-review.md, R1-6, answering the words of the office's message (AC4, E4) |
```

becomes:

```text
| prds/PRD-001-guide-calendar-sync.md, D48, Who and when, set at G70 in grill session 8, answering the words of the office's message (AC4, E4) |
```

Edit 6 of S2-2 (`stories/STORY-018-record-that-a-guide-has-left.md`). In the drafted after, this text, matched once:

```text
- Rulings: `decisions/DEC-020-prd-001-story-rulings.md`, call 11; `factory/runs/RUN-2026-12-22-22/sam-review.md`, R1-6
```

becomes:

```text
- Rulings: `decisions/DEC-020-prd-001-story-rulings.md`, call 11
```

Edit 7 of S2-2 (`stories/STORY-018-record-that-a-guide-has-left.md`). In the drafted after, this text, matched once:

```text
- AC4, E4: Rule 11; row 8; D48; R1-6's words; open: Q10
```

becomes:

```text
- AC4, E4: Rule 11; row 8; D48, its words; open: Q10
```


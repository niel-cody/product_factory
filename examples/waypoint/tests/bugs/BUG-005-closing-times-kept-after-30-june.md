---
id: BUG-005
type: bug
title: Waypoint still holds when dates closed after 30 June
status: draft
station: verify
owner: Sam Rivera
links: [STORY-029, PRD-002]
sources: [prds/PRD-002-calendar-sync-for-solo-guides.md, stories/STORY-029-find-the-closes-a-calendar-should-not-have-made.md, tests/STORY-026-coverage.md, factory/runs/RUN-2027-05-07-2/tries.txt, factory/runs/RUN-2027-05-10-1/retest.md, factory/runs/RUN-2027-05-11-2/grader.md, tests/STORY-029-results.md, factory/runs/RUN-2027-05-11-3/evidence.md]
updated: 2027-05-11
graded: pass
light: green
---

# BUG-005: Waypoint still holds when dates closed after 30 June

State: closed, 2027-05-11, after a reopening. Severity: medium. Blocks: B3. From: code. Seen: 3 of 3 tries, build daedee1; in other places on d658402, dcd3f19 and 82998d8.

**Start from:** Robin Ashdown, connected on 12 May and still connected.
**Do:** 1. Move the clock to 1 July 2027. 2. Read every file in `.data`.
**Should happen:** "Times and counts outlast a removed calendar, and go by 30 June 2027." (STORY-029 AC8; PRD-002 rule 29)
**What happens:** the closing times are gone, but something else gives them away:
- `firstRead` on the calendar (daedee1, F10)
- the log line for each clash message (d658402)
- a mark on a booking paid after the close (dcd3f19, F31)
- ids that count up, log lines either side of a read, and the time a date reopened (82998d8, F32 to F34)
**Who it hurts:** the guide, who was told these go. Nobody before 1 July.
**Evidence:** [results](../STORY-029-results.md), [retest](../../factory/runs/RUN-2027-05-11-3/evidence.md)
**Rows:** STORY-029 S20, S23, S24.
**Closed by:** S20, S23 and S24 passed on bc87c32, 2027-05-11, for a fresh tester. S20 has one part still blocked, by the practice checkout (F35).

---
id: RUN-2027-03-25-1-check-story-027-3
type: run
title: Independent check of the STORY-027 basis
status: draft
station: test-basis
owner: Sam Rivera
links: [STORY-027, PRD-002]
sources: [stories/STORY-027-reopen-a-departure-when-the-calendar-frees.md, prds/PRD-002-calendar-sync-for-solo-guides.md, prds/PRD-002-grill.md, models/MOD-002-calendar-closes-for-solo-guides.md, designs/PRD-002/DES-001-calendar-sync-for-solo-guides.md, factory/runs/RUN-2027-03-25-1/sam-answers.md]
updated: 2027-03-25
graded: none
light: green
---

# Independent check of the STORY-027 basis

A fresh, independent reader ran `check-basis` on `tests/STORY-027-basis.md` on 25 March 2027. This is the reader's list, as handed on by the session that ran the check. The doer checked each item against the story and PRD-002, found it right, and fixed it once. Nobody has read the fixes again.

## Items

1. STORY-029-basis S03, named for C15, is retired. Settled: S04.
2. S08 said "They read only", but the screen also shows when it is next read and the slow-calendar line, so a right build failed. Settled: S08 (a).
3. Nothing tested a new meeting point, which moves the time zone (C08). Settled: S17.

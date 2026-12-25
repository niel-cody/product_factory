---
id: BUG-009
type: bug
title: One close is counted twice when two calendars swap
status: draft
station: verify
owner: Sam Rivera
links: [STORY-029, PRD-002]
sources: [prds/PRD-002-calendar-sync-for-solo-guides.md, stories/STORY-029-find-the-closes-a-calendar-should-not-have-made.md, tests/STORY-029-results.md, factory/runs/RUN-2027-05-07-2/tries.txt, factory/runs/RUN-2027-05-08-1/sam-answers.md, factory/runs/RUN-2027-05-10-1/retest.md]
updated: 2027-05-10
graded: pass
light: green
---

# BUG-009: One close is counted twice when two calendars swap

State: closed, 2027-05-10. Severity: medium. Blocks: B1. From: code. Seen: 5 of 5 tries (2 by the tester, 3 here), build daedee1.

**Start from:** Robin Ashdown. Calendar A, connected first, is busy on Sat 15 May. Calendar B, connected second, is empty. Closes: 1.
**Do:** 1. Clear A and make B busy on 15 May. 2. Move the clock on 30 minutes. 3. As Sam Rivera, read the counts.
**Should happen:** 1. The count rises when calendars "close an open departure" (STORY-029 AC5). Sam Rivera: "The date never went on sale, so it is one close." ([answers](../../factory/runs/RUN-2027-05-08-1/sam-answers.md))
**What happens:** 2. With B connected first, it is 1.
**Who it hurts:** Sam Rivera. Extra closes make the one in ten test read low, and rule 10 may stand when it should be looked at again.
**Evidence:** [output](../../factory/runs/RUN-2027-05-07-1/exploratory/copied-output.txt), F05; [tries](../../factory/runs/RUN-2027-05-07-2/tries.txt), F05
**Rows:** STORY-029 S22, added 2027-05-09.
**Closed by:** STORY-029 S22 passed on d658402, 2027-05-10, for a fresh tester: 1 close before, 1 after ([retest](../../factory/runs/RUN-2027-05-10-1/retest.md)).

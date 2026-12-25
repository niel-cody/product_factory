---
id: BUG-007
type: bug
title: Removal list shows an old date for a departure since moved
status: draft
station: verify
owner: Sam Rivera
links: [STORY-031, PRD-002]
sources: [prds/PRD-002-calendar-sync-for-solo-guides.md, stories/STORY-031-remove-a-calendar-after-seeing-what-reopens.md, tests/STORY-031-results.md, factory/runs/RUN-2027-05-07-2/tries.txt, factory/runs/RUN-2027-05-10-1/retest.md]
updated: 2027-05-10
graded: pass
light: green
---

# BUG-007: Removal list shows an old date for a departure since moved

State: closed, 2027-05-10. Severity: medium. Blocks: no. From: code. Seen: 4 of 4 tries (1 by the tester, 3 here), build daedee1.

**Start from:** Robin Ashdown, with one calendar that closes Sat 15 May.
**Do:** 1. Open Remove calendar and leave the list open. 2. In a second tab, move the 15 May departure to 5 June. 3. Back on the list, which still says Sat 15 May, press Remove calendar.
**Should happen:** nothing is removed, and the list is shown again with 5 June. "The list matches what reopens" (STORY-031, Must hold; PRD-002 rule 26).
**What happens:** the calendar is removed and 5 June goes on sale. The guide confirmed a list that said 15 May.
**Who it hurts:** a guide with two tabs open. They cannot get the calendar back without its link.
**Evidence:** [tries](../../factory/runs/RUN-2027-05-07-2/tries.txt), F15
**Why it does not block:** the departure was on the list (AC1), under its old date, and the guide had just moved it.
**Rows:** STORY-031 S17, added 2027-05-09.
**Closed by:** STORY-031 S17 passed on d658402, 2027-05-10, for a fresh tester: 2 calendars; the list came back with 5 June ([retest](../../factory/runs/RUN-2027-05-10-1/retest.md)).

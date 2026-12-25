---
id: BUG-004
type: bug
title: An entry that repeats every hour leaves later dates on sale
status: draft
station: verify
owner: Sam Rivera
links: [STORY-026, PRD-002]
sources: [prds/PRD-002-calendar-sync-for-solo-guides.md, stories/STORY-026-connect-a-calendar-so-busy-times-close-departures.md, tests/STORY-026-basis.md, tests/STORY-026-results.md, factory/runs/RUN-2027-05-07-2/tries.txt, factory/runs/RUN-2027-05-10-1/retest.md]
updated: 2027-05-10
graded: pass
light: green
---

# BUG-004: An entry that repeats every hour leaves later dates on sale

State: closed, 2027-05-10. Severity: high. Blocks: B1. From: code. Seen: 5 of 5 tries (2 by the tester, 3 here), build daedee1.

**Start from:** Robin Ashdown, no calendar connected. The Sat 15 May departure runs 08:30 to 16:30.
**Do:** 1. In a calendar file, add 10:00 to 10:30 on 14 May, repeating every hour with no end. 2. Connect the calendar.
**Should happen:** 15 May closes. A busy time closes every departure it overlaps (STORY-026 AC5; PRD-002 rule 9), and each repeat counts (STORY-026 basis, G01).
**What happens:** 15 May is Open. Waypoint holds one busy time, the first, and says the latest try worked.
**Who it hurts:** the guide. Taken dates are on sale and nothing tells them.
**Evidence:** [output](../../factory/runs/RUN-2027-05-07-1/exploratory/copied-output.txt); [tries](../../factory/runs/RUN-2027-05-07-2/tries.txt), F04
**Also seen by the tester:** daily, weekly, monthly and yearly repeats worked.
**Rows:** STORY-026 S19, added 2027-05-09.
**Closed by:** STORY-026 S19 passed on d658402, 2027-05-10, for a fresh tester: Closed ([retest](../../factory/runs/RUN-2027-05-10-1/retest.md)).

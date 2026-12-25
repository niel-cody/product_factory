---
id: BUG-008
type: bug
title: Waypoint keeps a code for each entry that guides are not told of
status: draft
station: verify
owner: Sam Rivera
links: [PRD-002, STORY-026, STORY-029]
sources: [prds/PRD-002-calendar-sync-for-solo-guides.md, stories/STORY-029-find-the-closes-a-calendar-should-not-have-made.md, tests/STORY-026-results.md, factory/runs/RUN-2027-05-08-1/sam-answers.md, factory/runs/RUN-2027-05-10-1/retest.md]
updated: 2027-05-10
graded: pass
light: green
---

# BUG-008: Waypoint keeps a code for each entry that guides are not told of

State: closed, 2027-05-10. Severity: medium. Blocks: B2. From: code. Seen: 2 of 2 tries, build daedee1.

**Start from:** Robin Ashdown, no calendar connected.
**Do:** 1. Connect a calendar with one entry. 2. Read `.data/state.json`.
**Should happen:** each busy time keeps its start, its end, whether it is tentative, and the guide's mark (PRD-002 rule 5). Nothing else from the entry.
**What happens:** a `code` made from the entry's hidden id is kept too.
**Who it hurts:** the guide. The connect screen says "We keep two things", and this is a third.
**Evidence:** [output](../../factory/runs/RUN-2027-05-07-1/exploratory/copied-output.txt), F09
**The fix must follow Sam Rivera's rule:** "If the number of entries at those hours changes, drop the marks there." ([answers](../../factory/runs/RUN-2027-05-08-1/sam-answers.md)) STORY-029 E3 must still hold: a private client's entry at a marked entry's hours keeps the departure closed.
**Rows:** STORY-026 S20 and STORY-029 S21, added 2027-05-09.
**Closed by:** STORY-026 S20, STORY-029 S21 and S05 passed on d658402, 2027-05-10, for a fresh tester: hidden id stored 0 times; marks dropped ([retest](../../factory/runs/RUN-2027-05-10-1/retest.md)).

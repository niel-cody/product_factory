---
id: BUG-010
type: bug
title: Enter on a tick box removes the calendar for a keyboard user
status: draft
station: verify
owner: Sam Rivera
links: [STORY-031]
sources: [tests/REV-006-accessibility.md, factory/runs/RUN-2027-05-08-1/sam-answers.md, factory/runs/RUN-2027-05-10-1/retest.md]
updated: 2027-05-10
graded: pass
light: green
---

# BUG-010: Enter on a tick box removes the calendar for a keyboard user

State: closed, 2027-05-10. Severity: high. Blocks: no. From: PRD. Seen: 3 of 3 tries on each page, build daedee1.

**Start from:** Robin Ashdown, one calendar connected, using a keyboard.
**Do:** 1. Open Remove calendar. 2. Tab to "Close Sat 15 May by hand". 3. Press Enter. The same on "Add a second guide".
**Should happen:** nothing is removed until the guide chooses the button (WCAG 2.2 AA, 3.3.4). Sam Rivera holds the product to that standard, and wants this fixed now ([answers](../../factory/runs/RUN-2027-05-08-1/sam-answers.md)).
**What happens:** the calendar goes for good, and every date only it closed opens, 15 May included.
**Who it hurts:** a keyboard user, whose taken dates are back on sale. They must find the link and connect again.
**Evidence:** [screen](../../factory/runs/RUN-2027-05-07-1/accessibility/a01-after-enter.png); [audit](../REV-006-accessibility.md), A01
**Why it does not block:** no approved criterion fails, as Space ticks the box and the page warns first.
**Rows:** STORY-031 S18 and S19, one a page, added 2027-05-09.
**Closed by:** STORY-031 S18 and S19 passed on d658402, 2027-05-10, for a fresh tester: 2 calendars on both pages ([retest](../../factory/runs/RUN-2027-05-10-1/retest.md)).

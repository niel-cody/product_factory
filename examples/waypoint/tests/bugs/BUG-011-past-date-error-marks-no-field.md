---
id: BUG-011
type: bug
title: A past date is refused without saying which field is wrong
status: draft
station: verify
owner: Sam Rivera
links: [STORY-027]
sources: [tests/REV-006-accessibility.md, factory/runs/RUN-2027-05-08-1/sam-answers.md, factory/runs/RUN-2027-05-10-1/retest.md]
updated: 2027-05-10
graded: pass
light: green
---

# BUG-011: A past date is refused without saying which field is wrong

State: closed, 2027-05-10. Severity: medium. Blocks: no. From: PRD. Seen: 3 of 3 tries on each page, build daedee1.

**Start from:** Robin Ashdown, on Wed 12 May 2027.
**Do:** 1. Open "List a departure". 2. Enter 1 May 2027, with the other fields filled in. 3. Press List it. The same on Change, with Save.
**Should happen:** the error names the date, and the Date field is marked (WCAG 2.2 A, 3.3.1). Sam Rivera holds the product to AA, which includes A, and wants this fixed now ([answers](../../factory/runs/RUN-2027-05-08-1/sam-answers.md)).
**What happens:** "Choose a time that has not passed." No field is named or marked, and focus is lost. At 400% zoom the words are off the window.
**Who it hurts:** a guide who cannot see the whole page, and has to hunt for the fault.
**Evidence:** [screen](../../factory/runs/RUN-2027-05-07-1/accessibility/a02-past-date.png); [audit](../REV-006-accessibility.md), A02
**Why it does not block:** no approved criterion fails, and nothing forbidden gets through.
**Rows:** STORY-027 S18, added 2027-05-09.
**Closed by:** STORY-027 S18 passed on d658402, 2027-05-10, for a fresh tester: Date marked, on Change too ([retest](../../factory/runs/RUN-2027-05-10-1/retest.md)).

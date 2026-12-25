---
id: BUG-012
type: bug
title: Departure pages for different dates share one title
status: draft
station: verify
owner: Sam Rivera
links: [STORY-027, DES-001]
sources: [tests/REV-006-accessibility.md, designs/PRD-002/departure-reopen-refused.html, factory/runs/RUN-2027-05-08-1/sam-answers.md, factory/runs/RUN-2027-05-10-1/retest.md]
updated: 2027-05-10
graded: pass
light: green
---

# BUG-012: Departure pages for different dates share one title

State: closed, 2027-05-10. Severity: low. Blocks: no. From: design. Seen: 4 of 4 pages, build daedee1.

**Start from:** Robin Ashdown, with four Crib Goch departures, on 15, 18, 20 and 25 May.
**Do:** open each departure's page in its own tab.
**Should happen:** each title says which departure it is (WCAG 2.2 A, 2.4.2). Sam Rivera holds the product to AA, which includes A, and wants this fixed now ([answers](../../factory/runs/RUN-2027-05-08-1/sam-answers.md)).
**What happens:** all four share a title and a heading. The buttons name no date either.
**Who it hurts:** a guide with two dates open, most of all one using a screen reader. They could change the wrong date.
**Evidence:** [screen](../../factory/runs/RUN-2027-05-07-1/accessibility/a04-two-dates.png); [audit](../REV-006-accessibility.md), A04
**Note:** the approved design's heading has no date either, so the design changes too.
**Why it does not block:** the date is on the page, and no approved criterion fails.
**Rows:** STORY-027 S19, added 2027-05-09.
**Closed by:** STORY-027 S19 passed on d658402, 2027-05-10, for a fresh tester: the date is in title and heading ([retest](../../factory/runs/RUN-2027-05-10-1/retest.md)).

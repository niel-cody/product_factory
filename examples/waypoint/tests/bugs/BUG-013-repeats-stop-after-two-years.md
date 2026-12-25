---
id: BUG-013
type: bug
title: A repeating busy time stops closing dates two years ahead
status: draft
station: verify
owner: Sam Rivera
links: [STORY-026, PRD-002]
sources: [prds/PRD-002-calendar-sync-for-solo-guides.md, stories/STORY-026-connect-a-calendar-so-busy-times-close-departures.md, tests/STORY-026-results.md, factory/runs/RUN-2027-05-10-1/retest.md, factory/runs/RUN-2027-05-10-1/people-answers.md]
updated: 2027-05-11
graded: pass
light: green
---

# BUG-013: A repeating busy time stops closing dates two years ahead

State: closed, 2027-05-11, as not a bug. Severity: high. Blocks: B1. From: code. Seen: 2 of 2 tries, build d658402.

**Start from:** Robin Ashdown on 12 May 2027, no calendar connected. A departure on 18 May 2029, 10:00 to 11:00.
**Do:** 1. In a calendar file, add 10:00 to 10:30 on 14 May 2027, repeating daily with no end. 2. Connect it.
**Should happen, before the rule changed:** Closed. A busy time closes every departure it overlaps (STORY-026 AC5; PRD-002 rule 9), and each repeat counts (STORY-026 basis, G01).
**What happens:** Open, with no warning. The last repeat held is on 12 May 2029.
**Who it hurts:** a guide who lists more than two years ahead. A taken date is on sale.
**Evidence:** [retest](../../factory/runs/RUN-2027-05-10-1/retest.md), F28
**Accepted:** "Leave it. No pilot guide lists a trip two years out, and it moves forward every day. Write it down as a known limit." (Sam Rivera, [answers](../../factory/runs/RUN-2027-05-10-1/people-answers.md))
**Rows:** STORY-026 S21 and S22, added 2027-05-11; both pass on d658402.
**Closed by:** no fix. On 2027-05-11 Sam Rivera had PRD-002 rule 9 say "A repeat counts for two years ahead." d658402 does that.

---
id: BUG-002
type: bug
title: A date reopens when its calendar entry cannot be read
status: draft
station: verify
owner: Sam Rivera
links: [STORY-030, PRD-002]
sources: [prds/PRD-002-calendar-sync-for-solo-guides.md, stories/STORY-030-keep-dates-closed-while-a-calendar-cannot-be-read.md, tests/STORY-030-results.md, factory/runs/RUN-2027-05-07-2/tries.txt, factory/runs/RUN-2027-05-08-1/sam-answers.md, factory/runs/RUN-2027-05-10-1/retest.md]
updated: 2027-05-10
graded: pass
light: green
---

# BUG-002: A date reopens when its calendar entry cannot be read

State: closed, 2027-05-10. Severity: high. Blocks: B1. From: code. Seen: 5 of 5 tries, build daedee1.

**Start from:** Robin Ashdown, with one calendar busy 12:00 to 14:00 on Sat 15 May. The date is Closed.
**Do:** 1. In the calendar file, write that entry's start and end as "2027-05-15 12:00" and "2027-05-15 14:00", a form calendars do not use. 2. Move the clock on 30 minutes.
**Should happen:** 15 May stays closed until a read works (STORY-030 AC1; PRD-002 rule 17). "A failed try is never read as an empty calendar." (STORY-030, Must hold) A part-read calendar is a failed try too: "Keep the dates closed and say so." (Sam Rivera, 2027-05-09)
**What happens:** the page says "Latest try Worked", and 15 May is Open.
**Who it hurts:** the guide. A taken date is on sale and nothing tells them.
**Evidence:** [screen](../../factory/runs/RUN-2027-05-07-1/exploratory/F02-date-open-after-unreadable-entry.png); [tries](../../factory/runs/RUN-2027-05-07-2/tries.txt), F02
**Also seen:** with one good entry and one bad, the good one closes its date and nothing mentions the other.
**Rows:** STORY-030 S16, added 2027-05-09.
**Closed by:** STORY-030 S16 passed on d658402, 2027-05-10, for a fresh tester: "Did not work, 14:35"; 15 May Closed ([retest](../../factory/runs/RUN-2027-05-10-1/retest.md)).

---
id: BUG-001
type: bug
title: A guide's mark lands on a busy time they were not shown
status: draft
station: verify
owner: Sam Rivera
links: [STORY-029, DEC-059]
sources: [stories/STORY-029-find-the-closes-a-calendar-should-not-have-made.md, decisions/DEC-059-guide-marks-own-booking.md, tests/STORY-029-results.md, factory/runs/RUN-2027-05-07-2/tries.txt, factory/runs/RUN-2027-05-10-1/retest.md]
updated: 2027-05-10
graded: pass
light: green
---

# BUG-001: A guide's mark lands on a busy time they were not shown

State: closed, 2027-05-10. Severity: medium. Blocks: B1. From: code. Seen: 5 of 5 tries (2 by the tester, 3 here), build daedee1.

**Start from:** Robin Ashdown, with one calendar busy 12:00 to 14:00 on Sat 15 May.
**Do:** 1. Open the clash list and leave it open. 2. In the calendar, move that entry to 09:00 to 10:00. 3. Move the clock on 30 minutes. 4. On the open page, which still says 12:00 to 14:00, press "This is my Waypoint booking". 5. Move on 30 minutes.
**Should happen:** nothing is marked. A changed time counts again "until marked afresh" (STORY-029 AC4), and the guide is asked about the new time (DEC-059).
**What happens:** 09:00 to 10:00 is marked, and 15 May goes back on sale. The next page does name the new time and offers Undo.
**Who it hurts:** a guide who misses that line, and the traveller who books the taken date.
**Evidence:** [screen](../../factory/runs/RUN-2027-05-07-1/exploratory/F01-mark-on-a-changed-entry.png); [tries](../../factory/runs/RUN-2027-05-07-2/tries.txt), F01
**Rows:** STORY-029 S19, added 2027-05-09.
**Closed by:** STORY-029 S19 passed on d658402, 2027-05-10, for a fresh tester: "Nothing was marked."; 15 May Closed ([retest](../../factory/runs/RUN-2027-05-10-1/retest.md)).

---
id: BUG-003
type: bug
title: A busy time in an unknown time zone leaves its date on sale
status: draft
station: verify
owner: Sam Rivera
links: [STORY-026, PRD-002]
sources: [prds/PRD-002-calendar-sync-for-solo-guides.md, stories/STORY-026-connect-a-calendar-so-busy-times-close-departures.md, tests/STORY-026-results.md, factory/runs/RUN-2027-05-07-2/tries.txt, factory/runs/RUN-2027-05-08-1/sam-answers.md, factory/runs/RUN-2027-05-10-1/retest.md]
updated: 2027-05-10
graded: pass
light: green
---

# BUG-003: A busy time in an unknown time zone leaves its date on sale

State: closed, 2027-05-10. Severity: high. Blocks: B1. From: code. Seen: 5 of 5 tries, build daedee1.

**Start from:** Robin Ashdown, no calendar connected. The Tue 18 May departure runs 08:30 to 16:30.
**Do:** 1. In a calendar file, define a zone called "Customized Time Zone", two hours ahead of UTC. 2. Add 17:00 to 18:00 in that zone on 18 May. 3. Connect the calendar.
**Should happen:** Closed. "time zones are converted" (STORY-026 AC7; PRD-002 rule 12), and 17:00 there is 16:00 in London. A zone neither known nor defined fails the try: "Keep the dates closed and say so. At connecting, refuse the link and say why." (Sam Rivera, 2027-05-09)
**What happens:** Open, unwarned. The entry is read as 17:00 London time.
**Who it hurts:** a guide whose calendar uses such a zone name. Taken dates stay on sale, and free ones can close.
**Evidence:** [output](../../factory/runs/RUN-2027-05-07-1/exploratory/copied-output.txt); [tries](../../factory/runs/RUN-2027-05-07-2/tries.txt), F03
**Also seen by the tester:** "Tokyo Standard Time" and "Turkey Standard Time" do the same. Common names worked.
**Rows:** STORY-026 S18, added 2027-05-09.
**Closed by:** STORY-026 S18 passed on d658402, 2027-05-10, for a fresh tester: Closed ([retest](../../factory/runs/RUN-2027-05-10-1/retest.md)).

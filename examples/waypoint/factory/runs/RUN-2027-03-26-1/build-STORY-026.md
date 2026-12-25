---
id: RUN-2027-03-26-1-build-story-026
type: run
title: Build notes for STORY-026
status: draft
station: build
owner: Sam Rivera
links: [STORY-026, REL-001-build, PRD-002]
sources: [stories/REL-001-build-brief.md, tests/STORY-026-basis.md]
updated: 2027-05-06
graded: pass
light: green
---

# Build notes for STORY-026

- **Build:** `build/`, commit daedee1
- **Built:** AC1 to AC8
- **Differs:** the empty calendar page has no "Remove it and paste another link" until STORY-031. No owner asked
- **Bar:** no changes
- **Simulated:** people, payment, email, calendar sites and the clock
- **Weak:** repeats are read two years ahead; hourly repeats only once; an unknown time zone name counts as no zone. The same link can be connected twice. An unpaid checkout keeps its seat
- **Held:** none
- **Failed first:** `STORY-026-failing.txt`, 17 of 17
- **Checked by:** a second session, from a clean copy, 2027-05-06: 16 of 16
- **How to run:** `node server.mjs`, open port 4100, choose Robin Ashdown

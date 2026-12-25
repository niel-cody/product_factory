---
id: RUN-2027-03-26-1-build-story-030
type: run
title: Build notes for STORY-030
status: draft
station: build
owner: Sam Rivera
links: [STORY-030, REL-001-build, PRD-002]
sources: [stories/REL-001-build-brief.md, tests/STORY-030-basis.md]
updated: 2027-05-06
graded: pass
light: green
---

# Build notes for STORY-030

- **Build:** `build/`, commit daedee1
- **Built:** AC1 to AC5
- **Differs:** none
- **Bar:** no changes
- **Drafted words:** what a guide reads after moving or marking a departure while its calendar fails
- **Simulated:** as STORY-026. The message goes to the Outbox page
- **Weak:** the message goes at the first failed try once 24 hours are up
- **Held:** none
- **Failed first:** `STORY-030-failing.txt`, 5 of 14. The rest passed on STORY-026 and STORY-027's code. S05 was added at STORY-031 and not seen to fail
- **Checked by:** a second session, from a clean copy, 2027-05-06: 15 of 15
- **How to run:** as STORY-026. Press Stop answering on port 4101, then move the clock

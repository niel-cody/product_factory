---
id: RUN-2027-03-26-1-build-story-027
type: run
title: Build notes for STORY-027
status: draft
station: build
owner: Sam Rivera
links: [STORY-027, REL-001-build, PRD-002]
sources: [stories/REL-001-build-brief.md, tests/STORY-027-basis.md]
updated: 2027-05-06
graded: pass
light: green
---

# Build notes for STORY-027

- **Build:** `build/`, commit daedee1
- **Built:** AC1 to AC7
- **Differs:** none
- **Bar:** the last test's wording in the brief: same meaning, clearer fail. Sam Rivera agreed, 2027-05-06
- **Drafted words:** the messages after listing or changing a departure, beyond `departure-changed.html`
- **Simulated:** as STORY-026
- **Weak:** a departure already under way can show Open again once its busy time ends. It takes no new bookings
- **Held:** none
- **Failed first:** `STORY-027-failing.txt`, 13 of 15. S02 and S03 passed, because no read could open anything yet
- **Checked by:** a second session, from a clean copy, 2027-05-06: 15 of 15
- **How to run:** as STORY-026. Change a calendar on port 4101, then move the clock 30 minutes

---
id: RUN-2027-03-26-1-build-story-028
type: run
title: Build notes for STORY-028
status: draft
station: build
owner: Sam Rivera
links: [STORY-028, REL-001-build, PRD-002]
sources: [stories/REL-001-build-brief.md, tests/STORY-028-basis.md]
updated: 2027-05-06
graded: pass
light: green
---

# Build notes for STORY-028

- **Build:** `build/`, commit daedee1
- **Built:** AC1 to AC7
- **Differs:** the clash list has no mark button, or words about marking, until STORY-029. The payment page has no "Message your guide" button. No owner asked
- **Bar:** the last test's wording in the brief: same meaning, clearer fail. Sam Rivera agreed, 2027-05-06
- **Simulated:** as STORY-026. Email goes to the Outbox page
- **Weak:** no screen cancels a booking or ends a hold early
- **Held:** none
- **Failed first:** `STORY-028-failing.txt`, 9 of 16. The rest check what must not happen, or already did
- **Checked by:** a second session, from a clean copy, 2027-05-06: 16 of 16
- **How to run:** as STORY-026, then choose Ada Finch to pay for a held seat

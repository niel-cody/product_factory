---
id: RUN-2027-03-26-1-build-story-029
type: run
title: Build notes for STORY-029
status: draft
station: build
owner: Sam Rivera
links: [STORY-029, REL-001-build, PRD-002]
sources: [stories/REL-001-build-brief.md, tests/STORY-029-basis.md]
updated: 2027-05-06
graded: pass
light: green
---

# Build notes for STORY-029

- **Build:** `build/`, commit daedee1
- **Built:** AC1 to AC8
- **Differs:** each busy time also keeps a one-way code, so a mark stays on the right one of two at the same hours. PRD-002 rule 5 does not list it. Dropped later: BUG-008
- **Bar:** S05, agreed 2027-05-09
- **Drafted words:** the counts page
- **Simulated:** as STORY-026
- **Weak:** if a calendar renames its entries at each read, marks drop. Removing a calendar counts its tentative closes as for nothing
- **Held:** none
- **Failed first:** `STORY-029-failing.txt`, 16 of 17; S15 and S16 came with STORY-031 and were not seen to fail
- **Checked by:** a second session, from a clean copy, 2027-05-06: 16 of 16
- **How to run:** as STORY-026, then See 3 clashes

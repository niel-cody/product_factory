---
id: RUN-2027-05-11-3-build
type: run
title: Build notes for the booking mark fix to release 1
status: draft
station: build
owner: Sam Rivera
links: [REL-001-build, PRD-002]
sources: [factory/runs/RUN-2027-05-11-3/sam-answers.md]
updated: 2027-05-11
graded: none
light: green
---

# Build notes for the booking mark fix to release 1

- **Fix:** from 1 July, each read deletes the mark on a booking paid after its date closed (`lib/counts.mjs`)
- **STORY-029 S23:** new check. Two seats are paid either side of the read that closes the date, and on 1 July the two bookings may differ in nothing but who paid and when
- **Failed first:** yes, on the build before this fix, at "and no longer"
- **Left:** the traveller's email keeps the line, as Sam Rivera ruled
- **Also seen:** a mark set after 30 June lasts until the next read, 30 minutes at most
- **Checked by:** the builder, 2027-05-11: 138 of 138

---
id: RUN-2027-03-25-1-check-story-028-3
type: run
title: Independent check of the STORY-028 basis
status: draft
station: test-basis
owner: Sam Rivera
links: [STORY-028, PRD-002]
sources: [stories/STORY-028-tell-the-people-a-closed-departure-affects.md, prds/PRD-002-calendar-sync-for-solo-guides.md, prds/PRD-002-grill.md, models/MOD-002-calendar-closes-for-solo-guides.md, designs/PRD-002/DES-001-calendar-sync-for-solo-guides.md, decisions/DEC-007-checkout-under-way-completes.md, decisions/DEC-060-held-seat-can-be-paid.md, decisions/DEC-063-traveller-who-pays-late-is-told.md, context/glossary.md, signals/2027-03-04-engineering-estimate.md]
updated: 2027-03-25
graded: none
light: green
---

# Independent check of the STORY-028 basis

A fresh, independent reader ran `check-basis` on `tests/STORY-028-basis.md` on 25 March 2027. This is the reader's list, as handed on by the session that ran the check. The doer checked each item against the story and PRD-002, found it right, and fixed it once. Nobody has read the fixes again.

## Items

1. STORY-029-basis S03, named for C17, is retired. Settled: S04.
2. S01 passed if bookings were refunded. Settled: S17.
3. S11 cited C14 but only counted messages. Settled: S09 (b) and S19.
4. Missed: after a close, a new traveller cannot start a checkout (MOD-002 INV-4). Settled: C30 and S18.

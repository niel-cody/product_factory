---
id: BUG-006
type: bug
title: Traveller told to check with the guide has no way to
status: draft
station: verify
owner: Sam Rivera
links: [STORY-028, DES-001, DEC-063]
sources: [designs/PRD-002/DES-001-calendar-sync-for-solo-guides.md, designs/PRD-002/traveller-paid.html, stories/STORY-028-tell-the-people-a-closed-departure-affects.md, factory/runs/RUN-2027-03-26-1/build-STORY-028.md, tests/REV-007-persona-uat.md, factory/runs/RUN-2027-05-07-2/tries.txt, factory/runs/RUN-2027-05-10-1/retest.md]
updated: 2027-05-10
graded: pass
light: green
---

# BUG-006: Traveller told to check with the guide has no way to

State: closed, 2027-05-10. Severity: medium. Blocks: no. From: code. Seen: 3 of 3 tries, build daedee1.

**Start from:** Robin Ashdown's calendar connected, so Sat 22 May is Closed. Ada Finch has a seat held on it.
**Do:** 1. As Ada Finch, open Your seats and pay for the held seat. 2. Read the confirmation page.
**Should happen:** a "Message your guide" button under the booking, as on the approved screen (DES-001, screen 7.2).
**What happens:** the page says "Please check with your guide before you book travel." It has no button or link.
**Who it hurts:** the traveller, who has paid £220 and must find another way to reach the guide.
**Evidence:** [screen](../../factory/runs/RUN-2027-05-07-1/persona-uat/after-paying.png); [tries](../../factory/runs/RUN-2027-05-07-2/tries.txt), F11
**Note:** the build notes list the missing button as a difference, with "No owner asked". The practice copy has no messages, so the fix is the button and a stand-in page to open.
**Rows:** STORY-028 S20, added 2027-05-09.
**Closed by:** STORY-028 S20 passed on d658402, 2027-05-10, for a fresh tester: the button opens "Message Robin Ashdown" ([retest](../../factory/runs/RUN-2027-05-10-1/retest.md)).

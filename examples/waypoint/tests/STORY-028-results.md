---
id: STORY-028-results
type: test
title: Test results for telling people about a close
status: draft
station: verify
owner: Sam Rivera
links: [STORY-028, STORY-028-basis]
sources: [tests/STORY-028-basis.md, stories/REL-001-build-brief.md, build/README.md, factory/runs/RUN-2027-05-11-3/evidence.md]
updated: 2027-05-11
graded: pass
light: green
---

# Test results for telling people about a close

Build: commit bc87c32, on a fresh test copy on this machine, 2027-05-11
Run by: a fresh tester that did not build it. 14 rows by hand; the other 3 rest on the [scripted run](../factory/runs/RUN-2027-05-11-3/scripted-run.txt) this tester made from a clean copy (139 of 139 tests)
Data: invented; the starting data and calendar files that come with the build
Counts: 17 pass, 0 fail, 0 blocked, 0 not run

## Results

| Row | Result | Seen | Evidence |
|---|---|---|---|
| S01 | pass | 4 of 6 booked before and after; 1 clash beside 10:00 to 11:00 | [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) |
| S17 | pass | Four payments of £70 before and after; 0 refund messages | [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) |
| S18 | pass | 409, "This date is closed."; 0 new checkouts | [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) |
| S03 | pass | Personal data: 6 of 6; the line on 2 pages | [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) |
| S05 | pass | Personal data: The line is in the 11:00 email | [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) |
| S06 | pass | Personal data: 1 message, three trips and dates, 0 clock times | [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) |
| S08 | pass | 0 messages | [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) |
| S09 | pass | 1 message lists it, before and after; still on the list | [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) |
| S19 | pass | "No clashes" | [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) |
| S10 | pass | 0 messages, then 1 | [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) |
| S11 | pass | 1 message, then 2 | [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) |
| S12 | pass | Personal data: The line is on the page | [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) |
| S13 | pass | Scripted run only: its check passed | |
| S14 | pass | Scripted run only: its check passed | |
| S15 | pass | Personal data: Both dates read "Closed" and nothing more | [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) |
| S16 | pass | 0 on five pages and in the Outbox | [evidence](../factory/runs/RUN-2027-05-11-3/evidence.md) |
| S20 | pass | Scripted run only: its check passed | |

## Findings

All three were tried again by hand on bc87c32.

### F06: An unpaid checkout never ends
- From: X01
- Steps: 1. As Ada Finch, press Book twice on Mon 31 May (2 seats) and leave both unpaid. 2. Move to 30 May. 3. Look as Tom Reyes, then as the guide. Also: book Tue 18 May, move to 19 May, then pay.
- Expected: nothing says; ask Sam Rivera
- Seen: "0 seats left" 18 days on, while the guide reads "0 of 2 booked" and "None yet". The late payer was charged £120 for a trip that ran the day before. Each 2 times out of 2
- Evidence: [screen](../factory/runs/RUN-2027-05-07-1/exploratory/F06-full-with-nobody-booked.png), [screen](../factory/runs/RUN-2027-05-07-1/exploratory/F06-paid-the-day-after.png)
- Retest: seen again on d658402, 82998d8 and bc87c32, 2 times out of 2 on each. Ellis Marr: the real checkout does not do this (2027-05-09)

### F07: A traveller pays for a date they were not shown
- From: X01
- Steps: 1. As Ada Finch, open the held seat for Sat 22 May. 2. As the guide, move it to 5 June. 3. Press Pay on the open page.
- Expected: nothing says; ask Sam Rivera
- Seen: £220 taken for 5 June, with no word that the date moved, 2 times out of 2
- Evidence: [screen](../factory/runs/RUN-2027-05-07-1/exploratory/F07-paid-for-a-moved-date.png)
- Retest: seen again on d658402, 82998d8 and bc87c32, 2 times out of 2 on each. Ellis Marr: the real checkout asks first (2027-05-09)

### F08: Back after paying says "Page not found"
- From: X01
- Steps: 1. Pay for a seat. 2. Press Back.
- Expected: nothing says; ask Ellis Marr
- Seen: "Page not found", with no way on to the booking, 2 times out of 2. No second charge
- Evidence: [output](../factory/runs/RUN-2027-05-07-1/exploratory/copied-output.txt)
- Retest: seen again on d658402, 82998d8 and bc87c32, 2 times out of 2 on each. Ellis Marr: the real one shows the receipt (2027-05-09)

## Charters

X01 to X05 ran on daedee1; X06 on d658402.

### X01: Pay while the calendar changes (R2)
- Mission: pay for a date that closed without being told, or pay twice
- Card: slip of the finger
- Time box: 40 actions; used about 40
- Tried: closing before, during and after payment; reopening first; double taps; Back; four payments at once; an ended hold; another person's hold; a moved date; paying days late
- Seen: with a calendar connected, every payment made while the date was closed told the traveller. No double charge or oversold seat. F06, F07, F08
- Left: the network dropping during payment

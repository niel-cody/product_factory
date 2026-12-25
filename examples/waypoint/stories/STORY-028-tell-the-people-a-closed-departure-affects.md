---
id: STORY-028
type: story
title: Tell the people a closed departure affects
status: approved
station: build
owner: Sam Rivera
links: [PRD-002, STORY-026, DEC-007, DEC-060, DEC-063, DES-001, MOD-002]
sources: [prds/PRD-002-calendar-sync-for-solo-guides.md, designs/PRD-002/DES-001-calendar-sync-for-solo-guides.md, models/MOD-002-calendar-closes-for-solo-guides.md, decisions/DEC-063-traveller-who-pays-late-is-told.md, factory/runs/RUN-2027-03-24-2/sam-answers.md, signals/2027-03-24-engineering-sizes-for-six-stories.md]
updated: 2027-05-06
graded: pass
light: green
---

# Tell the people a closed departure affects

## Story

As PER-001, the solo guide, I want to hear when my calendar clashes with a booking, so that I can act.

Size: M, about five days.

## Acceptance criteria

- [x] @STORY-028 @AC1 Given a departure with bookings, When a read closes it, Then no booking is cancelled, moved or refunded, and the guide sees the departure beside the busy time. (PRD-002: Rule 13)
- [x] @STORY-028 @AC2 Given a traveller who has started to pay, or has a seat held, When the departure closes, Then they can still pay. Paid or held, it clashes if a busy time overlaps. (PRD-002: Rule 14)
- [x] @STORY-028 @AC3 Given a departure closed by a calendar, When the guide holds a seat on it, Then it works as after a close by hand today. (PRD-002: Rule 14, D14)
- [x] @STORY-028 @AC4 Given a read that finds new clashes, When it ends, Then the guide gets one message: "Your calendar is busy during these departures, which have bookings or held seats: [list]. Held seats can still be paid for. Open Waypoint to decide." It never states the busy times. (PRD-002: Rule 25)
- [x] @STORY-028 @AC5 Given a departure already listed in a message, When later reads find the same clash, Then no message lists it again until that clash clears and a new one begins. (PRD-002: Rule 25)
- [x] @STORY-028 @AC6 Given a guide with a connected calendar and a departure closed by calendar or by hand, When a traveller pays for a seat on it, Then the confirmation page and email say "This date has closed to new bookings. Please check with your guide before you book travel." (PRD-002: Rule 30)
- [x] @STORY-028 @AC7 Given a departure closed by a busy time, When a traveller opens the trip page, Then it looks exactly as if closed by hand, and no traveller page calls availability synced, live or real time. (PRD-002: Rule 22)

## Examples

A read closes a six-seat departure at 09:00, unless a row differs. INV rows: MOD-002.

| ID | AC | Given | When | Then | Source |
|---|---|---|---|---|---|
| E1 | AC1 | Four seats booked | The read closes it | Four still booked, one clash shown | Rule 13 |
| E2 | AC2, AC6 | One seat held, one in checkout | Both pay after 09:00 | Both booked, both travellers told | INV-4 |
| E3 | AC3, AC6 | Closed | The guide holds a seat at 10:00, and it is paid at 11:00 | Booked, traveller told | INV-4 |
| E4 | AC4 | Three departures clash | One read finds all three | One message listing three | `clash-message.html` |
| E5 | AC4 | No bookings or holds | The read closes it | No message | Rule 25 |
| E6 | AC5 | A held seat, listed at 09:00 | It is paid at 15:00 | No second message | INV-5 |
| E7 | AC4 | No clash at 09:00, one checkout under way | It is paid at 09:02 | Listed at 09:30 | INV-5 |
| E8 | AC6 | Closed by hand only, one seat held | It is paid | Traveller told | Rule 30 |
| E9 | AC6 | Open | Paid at 08:59 | The usual confirmation | Rule 30; illustrative |
| E10 | AC7 | Two seats booked | The read closes it | The trip page shows "Closed", no reason | `traveller-trip.html` |

## Out of scope

- Marking a clash as the guide's: STORY-029.
- Stopping a traveller before they pay: not planned (DEC-063).

## Open questions

None.

## Build brief

**What to build.** A list of clashes (`clashes.html`), one message a read (`clash-message.html`), and one line on the confirmation page and email (`traveller-paid.html`). The message goes the way guides hear of a new booking today.

**Must hold.**
- A clash stays listed until the busy time, booking or hold goes, or every busy time behind it is marked. It has no dismiss button (DES-001, Q-P5).

**Tests to write first.**
- Integration, AC1 to AC3: bookings and holds stand. Fails if E1 loses a seat or E2 cannot pay.
- Unit, AC4 and AC5: which clashes are new. Fails if E6 sends a message or E7 sends none.
- Integration, AC6: the line. Fails if E8 lacks it or E9 has it.
- End to end, AC4 and AC7: Fails if no message comes, or it or E10's page shows the busy time.

**Do not touch.** The payment step.

**Done.** Sam Rivera and Ellis Marr approve the tests before the build. All pass in the build checks, then Ellis Marr signs off.

## Build

Built in [`build/`](../build/README.md), commit daedee1, checked by a second session from a clean copy on 2027-05-06: 16 of 16.
Notes: [build notes](../factory/runs/RUN-2027-03-26-1/build-STORY-028.md).

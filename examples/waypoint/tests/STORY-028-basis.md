---
id: STORY-028-basis
type: test
title: Test basis for telling people about a close
status: draft
station: test-basis
owner: Sam Rivera
links: [STORY-028, STORY-026, PRD-002, MOD-002, DES-001, DEC-007, DEC-060, DEC-063]
sources: [stories/STORY-028-tell-the-people-a-closed-departure-affects.md, prds/PRD-002-calendar-sync-for-solo-guides.md, prds/PRD-002-grill.md, models/MOD-002-calendar-closes-for-solo-guides.md, designs/PRD-002/DES-001-calendar-sync-for-solo-guides.md, decisions/DEC-007-checkout-under-way-completes.md, decisions/DEC-060-held-seat-can-be-paid.md, decisions/DEC-063-traveller-who-pays-late-is-told.md, context/glossary.md, signals/2027-03-04-engineering-estimate.md, factory/runs/RUN-2027-05-08-1/sam-answers.md]
updated: 2027-05-09
graded: pass
light: green
---

# Test basis for telling people about a close

- Verdict: Amber (not run)
- Run: RUN-2027-03-25-1, cycles: 2 of 2
- Check: fresh reader, independent, 2027-03-25; fixes made once

## Sources and versions

| Source | Version | Read |
|---|---|---|
| `stories/STORY-028-tell-the-people-a-closed-departure-affects.md` | updated 2027-03-24, uncommitted | yes |
| `prds/PRD-002-calendar-sync-for-solo-guides.md` | updated 2027-03-25, uncommitted | yes |
| `prds/PRD-002-grill.md` | cdbc043 | yes |
| `models/MOD-002-calendar-closes-for-solo-guides.md` | updated 2027-03-25, uncommitted | yes |
| `designs/PRD-002/DES-001-calendar-sync-for-solo-guides.md` | cdbc043, and its screens | yes |
| `decisions/DEC-007-checkout-under-way-completes.md` | cdbc043 | yes |
| `decisions/DEC-060-held-seat-can-be-paid.md` | cdbc043 | yes |
| `decisions/DEC-063-traveller-who-pays-late-is-told.md` | cdbc043 | yes |
| `context/glossary.md` | 3e127c8 | yes |
| `signals/2027-03-04-engineering-estimate.md` | bea08ba | yes |
| `factory/runs/RUN-2027-05-08-1/sam-answers.md` | 2027-05-09, uncommitted | yes |

## Basis

7 criteria, 10 example rows, 1 brief line that must hold, 4 screens read as text. Claims: bookings stand, late payment, the clash message, the late payer's line, the trip page.

### Claims

- C01 · must not · AC1 · quoted "no booking is cancelled, moved or refunded" · critical: money · breakable
- C02 · must · AC1 · quoted "the guide sees the departure beside the busy time"
- C03 · must · AC2 · quoted "Given a traveller who has started to pay, or has a seat held, When the departure closes, Then they can still pay." · critical: money
- C04 · must · AC2 · quoted "Paid or held, it clashes if a busy time overlaps."
- C05 · must · AC3 · quoted "When the guide holds a seat on it, Then it works as after a close by hand today." · critical: money
- C06 · must · AC4 · quoted "Given a read that finds new clashes, When it ends, Then the guide gets one message" · critical: leaves · breakable
- C07 · must say · AC4 · quoted "Your calendar is busy during these departures, which have bookings or held seats: [list]. Held seats can still be paid for. Open Waypoint to decide."
- C08 · must not · AC4 · quoted "It never states the busy times." · critical: leaves · breakable
- C09 · must not · AC5 · quoted "no message lists it again until that clash clears and a new one begins" · breakable
- C10 · must say · AC6 · quoted "This date has closed to new bookings. Please check with your guide before you book travel." · critical: leaves
- C11 · must · AC6 · quoted "Given a guide with a connected calendar and a departure closed by calendar or by hand" · breakable
- C12 · must · AC7 · quoted "it looks exactly as if closed by hand" · critical: leaves · breakable
- C13 · must not · AC7 · quoted "no traveller page calls availability synced, live or real time" · breakable
- C14 · must · Must hold · quoted "A clash stays listed until the busy time, booking or hold goes, or every busy time behind it is marked."
- C15 · must not · Must hold · quoted "It has no dismiss button"
- C16 · must not · Glossary, maximum group size · quoted "The most seats a departure can sell." · critical: money · breakable
- C17 · must · PRD-002 Rule 24 · uncited · quoted "Waypoint ignores that entry for that departure"
- C18 · must · E1 · derived from C01, C02: 4 booked stay 4; 1 departure, 1 clash
- C19 · must · E2 · derived from C03, C10, INV-4: 1 held + 1 in checkout = 2 paid, 2 told
- C20 · must · E3 · derived from C05, C10, INV-4: held 10:00, paid 11:00: booked, told
- C21 · must · E4 · derived from C06: 3 clashes, 1 read, 1 message
- C22 · must · E5 · derived from C06: 0 bookings and holds, so 0 messages
- C23 · must · E6 · derived from C09, INV-5: held then paid is one clash: 1 + 0 = 1
- C24 · must · E7 · derived from C04, INV-5: a clash once paid at 09:02, so listed at 09:30
- C25 · must · E8 · derived from C11: closed by hand, so told
- C26 · must · E9 · derived from C11: 08:59 is before 09:00, so not told · illustrative: the time, input
- C27 · must · E10 · derived from C12: "Closed", no reason
- C28 · must · AC6 · quoted "the confirmation page and email say" · critical: leaves
- C29 · must · What to build · quoted "The message goes the way guides hear of a new booking today."
- C30 · must not · MOD-002 INV-4 · uncited · quoted "after a close, only a checkout under way or a held seat can be paid for" · critical: money · breakable
- C31 · must · DES-001 · shown: `traveller-paid.html`, a "Message your guide" button

### Conflicts

None.

### Silences

None.

### Rules in reach, not cited

C17 (AC5; STORY-029 AC1).

### Story parts missing

None.

## Check findings

- M1. The brief says how the message travels, and had no claim. Settled: C29.
- U1. C10 quoted the late payer's words but not where they appear. Settled: C28, the page and the email.
- Stale: none. Wrong: none. Not checked: none. The doer's second reading found nothing more.

From the independent check:

- STORY-029-basis S03, named for C17, is retired. Settled: S04.
- S01 passed if bookings were refunded. Settled: S17.
- S11 cited C14 but only counted messages. Settled: S09 (b) and S19.
- Missed: after a close, a new traveller cannot start a checkout (MOD-002 INV-4). Settled: C30 and S18.

## Gaps

None. PRD-002, its decisions and MOD-002 answer every question the lenses raised.

## Scenarios

Waits on: STORY-026 (its read closes the departure and finds the clash). Its test file exists.

Each departure has six seats and is open until a read closes it at 09:00, unless a row differs.

| Id | Claims | Gaps | Given | When | Then | Marks | Value from |
|---|---|---|---|---|---|---|---|
| S01 | C01, C02, C18 |  | 4 of 6 seats booked | The read closes it | (a) Seats booked: 4 (was 4). (b) The clash list shows 1 departure, beside its busy time | money, negative, breakable | E1; Rule 13; clashes.html |
| S17 | After S01, C01 |  | As S01 | As S01 | Refunds on those bookings: 0 | money, negative, breakable | AC1; Rule 13 |
| S18 | C30 |  | 4 of 6 seats booked, closed at 09:00 | A traveller with no hold tries to start a checkout at 09:05, and to pay | (a) Checkouts started: 0. (b) Seats booked: 4 (was 4) | money, negative, breakable | INV-4; PRD-002: closed takes no new bookings |
| S03 | C03, C10, C16, C19, C28 |  | 4 of 6 booked, 1 held, 1 in checkout, at 09:00 | The read closes it, then both pay | (a) Seats booked: 6 of 6. (b) Confirmation pages that read "This date has closed to new bookings. Please check with your guide before you book travel.": 2 | money, leaves, breakable | E2; INV-4: 4 + 1 + 1 = 6; traveller-paid.html |
| S05 | C05, C10, C20, C28 |  | Closed at 09:00; the guide holds a seat at 10:00 | The traveller pays at 11:00 | The email confirming the booking has S03's line | money, leaves | E3; INV-4 |
| S06 | C06, C07, C08, C21 |  | Three open departures with bookings or held seats, each under a busy time: Crib Goch ridge day (15 May), Learn to lead (22 May), Glacier walk (28 May) | One read finds all three | (a) Messages sent: 1. (b) Its body is AC4's words, with those three trips and dates as the list and no busy time | leaves, negative, breakable | E4; AC4; clash-message.html |
| S08 | C06, C22 |  | 0 booked, 0 held | The read closes it | Messages sent: 0 | negative, breakable | E5; Rule 25 |
| S09 | C09, C14, C23 |  | A held seat, listed in the 09:00 message | It is paid at 15:00, and the 15:30 read runs | (a) Messages that list it: 1 (was 1). (b) It is still on the clash list | negative, breakable | E6; INV-5: 1 + 0 = 1 |
| S19 | After S09, C14 |  | As S09 | The guide deletes the busy time, and the next read runs | S09's clash on the clash list: 0 (was 1) | breakable | Must hold |
| S10 | C04, C24 |  | 0 booked, 0 held, 1 in checkout at 09:00 | It is paid at 09:02, and the 09:30 read runs | Messages that list it: 1 (was 0) |  | E7; INV-5 |
| S11 | After S19, C09 |  | As S19 | The guide puts the busy time back, and the next read runs | Messages that list it: 2 (was 1) | breakable | Rule 25; INV-5: 1 + 1 = 2 |
| S12 | C10, C11, C25 |  | Closed by hand only; the guide has a calendar connected; 1 seat held | It is paid | The confirmation page has S03's line | leaves, breakable | E8; Rule 30 |
| S13 | C11, C26 |  | Open, with a seat in checkout | It is paid at 08:59 | The confirmation page has S03's line: 0 times | negative, breakable | E9; Rule 30 |
| S14 | C11 |  | Closed by hand; the guide has no calendar connected; 1 seat held | It is paid | The confirmation page has S03's line: 0 times | negative, breakable | Rule 30: only "a connected guide" |
| S15 | C12, C27 |  | 2 seats booked; the read closes it | A traveller opens the trip page | The date reads "Closed", with no reason, as one closed by hand does | leaves, negative, breakable | E10; traveller-trip.html |
| S16 | C13 |  | As S15 | Ellis Marr searches the trip, confirmation and email text | "synced", "live" and "real time" said of availability: 0 | negative, breakable | AC7; Rule 22 |
| S20 | C31 | | A traveller has paid for a held seat after the departure closed; the guide is Robin Ashdown | On the confirmation page, they press "Message your guide" | A page opens for a message to Robin Ashdown | BUG-006 | `traveller-paid.html` |

Repeats folded before any run: S02 into S01, S04 into S03, S07 into S06.

## Not covered

- C15, no dismiss button: Ellis Marr reads clashes.html against the build at sign-off.
- C17: covered by STORY-029-basis S04. A clash that ends when it is marked: STORY-029.
- C29, how the message travels: the same way as a new booking's message today; S06 fails if it does not arrive.
- Stopping a traveller before they pay: not planned (DEC-063).
- The payment step: not touched.

## Hand-off

### Claims checked and open items

30 claims. An independent reader raised 4 items; each was fixed once. Open: none.

### Gaps

None.

### For the owner

Nothing to answer. Sam Rivera and Ellis Marr approve these tests before the build.

### Scenarios

16 scenarios: 16 with real values today.

Added from bugs, approved by Sam Rivera on 2027-05-09: S20, C31.

### Not covered

5 lines: see Not covered.

### What was written

`tests/STORY-028-basis.md`; in `factory/runs/RUN-2027-03-25-1/`: `check-STORY-028-1.md` to `check-STORY-028-3.md`. Nothing outside the workspace.

### Contract

- Baseline: 7 criteria, 10 example rows, 30 claims; 27 claims have a scenario with real values today.
- Trade-off: nothing waits on an answer. Until STORY-029 is built, a clash that ends by a mark is untested.
- Confidence: medium (0.6) that the basis is complete. The independent reader's items are fixed but not read again; a second fresh reader who finds nothing would raise it.
- Check date: when the results file is written, or 2027-05-05, 30 days after screens start on 5 April, whichever is first. Read then: bugs that trace back to the story or PRD, by lens, and held rows still unanswered.

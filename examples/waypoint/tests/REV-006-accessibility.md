---
id: REV-006
type: review
title: Accessibility audit of calendar sync, release 1
status: draft
station: verify
owner: Sam Rivera
links: [PRD-002, STORY-026, STORY-027, STORY-028, STORY-029, STORY-030, STORY-031]
sources: [factory/runs/RUN-2027-05-07-1/accessibility/a01-after-enter.png, factory/runs/RUN-2027-05-07-1/accessibility/a02-past-date.png, factory/runs/RUN-2027-05-07-1/accessibility/a03-reopen-at-400.png, factory/runs/RUN-2027-05-07-1/accessibility/a04-two-dates.png]
evidence: 0.80
updated: 2027-05-07
graded: pass
light: green
---

# Accessibility audit: calendar sync, release 1

**Top line:** pressing Enter on a tick box removes the guide's calendar for good and puts clashing dates back on sale. Four findings: one high, one medium, two low. Fix A01 first.

Build: `build/` at commit daedee1, 2027-05-07. Means: Chromium 1243 driven by keyboard, and the HTML and CSS it received.

Checked, 63 page states in four flows:

- **Connect:** form, refusals, wait, empty calendar.
- **Dates and clashes:** list, departure, change, hold, mark, undo.
- **Calendars:** reads, failures, removing, second guide.
- **Traveller:** trips, checkout, confirmation, seats.

This lists the problems found. It does not show that there are no others.

## Findings

| Id | Severity | Page and element | What a person cannot do | Criterion | How it was seen | Smallest fix |
|---|---|---|---|---|---|---|
| A01 | high | "Remove calendar" and "Add a second guide": the "Close Sat 15 May by hand" tick boxes | A guide using a keyboard who presses Enter to tick a box cannot stop or undo what follows: the calendar goes, and all six dates open, three with bookings or a held seat | 3.3.4 AA | Tab to the first box, Enter: 3 of 3 tries on each page. Space ticks [E: factory/runs/RUN-2027-05-07-1/accessibility/a01-after-enter.png] | Ignore Enter on the tick boxes; without script, ask once more before removing |
| A02 | medium | "List a departure" and "Change": the error | A guide who enters a past date is told "Choose a time that has not passed." No field is named or marked, and focus is lost. At 400% zoom the words are off the window | 3.3.1 A | Date 1 May 2027, then List it or Save. 3 of 3 tries on each page [E: factory/runs/RUN-2027-05-07-1/accessibility/a02-past-date.png] | As on the connect form: mark and focus the field, put the error beside it, say "date" |
| A03 | low | Departure page: Reopen, and Hold a seat | A guide who zooms in cannot see any answer. The page returns to its top, with the refusal 498 px down a 256 px window. A held seat gets no message | advice, no criterion | Reopen Tue 18 May at 200% and 400%; hold a seat, 3 of 3 [E: factory/runs/RUN-2027-05-07-1/accessibility/a03-reopen-at-400.png] | Move focus to the refusal, and say "Seat held for Tom Reyes" |
| A04 | low | Departure page: title and heading | A guide with two dates open cannot tell the tabs apart. All four Crib Goch dates share a title and heading, and the buttons name no date | 2.4.2 A | Opened 15, 18, 20 and 25 May [E: factory/runs/RUN-2027-05-07-1/accessibility/a04-two-dates.png] | Put the date in both, as the Change page does |

A01 is high, not critical: no booking is lost, and the guide can find the link and connect again.

## Results by check

A dash means no problem seen; n/a, does not apply.

| Check | Connect | Dates and clashes | Calendars | Traveller |
|---|---|---|---|---|
| 1 Keyboard | - | - | A01 | - |
| 2 Focus | - | A02, A03 | - | - |
| 3 Names | - | A04 | - | - |
| 4 Announced changes, code only | - | A03 | - | - |
| 5 Contrast | - | - | - | - |
| 6 Zoom | - | A02, A03 | - | - |
| 7 Target size | - | - | - | - |
| 8 Motion, timing | n/a | - | n/a | - |
| 9 Errors | - | A02 | A01 | - |
| 10 Words | - | A02, A04 | - | - |

**Contrast, lowest of each kind:**

| Pair | Colours | Ratio | Needs |
|---|---|---|---|
| Quiet text on a closed row | #4c5852 on #eef1ef | 6.53 | 4.5 |
| Link on a closed row | #14583f on #eef1ef | 7.39 | 4.5 |
| Field edge | #4c5852 on #ffffff | 7.43 | 3 |
| Tick box edge, from pixels | #767676 on #ffffff | 4.54 | 3 |
| Focus ring on a closed row | #17201c on #eef1ef | 14.65 | 3 |

"Open", "Closed" and "Clash" are always words, never colour alone.

**Size:** no page scrolled sideways at 640, 320 or 195 px, or with wide text spacing at 320 px. Tick boxes are 22 px and trip links 20 px high, with enough space round them.

## Not tested

- **Real screen readers, voice control and switches:** none here. Whether an alert already there as a page loads is read out is unknown. A daily user could test it.
- **Disabled people using it:** needs sessions.
- **Safari, Firefox and phones:** Chromium only. A01 may differ there.
- **The browser's own zoom:** drawn as 640 and 320 px windows, what 1,280 px becomes at 200% and 400%.
- **A slow first read:** the wait was held open by script.
- **Real email, payment and sign-in:** pretend here.
- **Left out:** the practice bar, support and product manager pages.

The test that would teach most: a guide who uses a screen reader daily settles three clashes, then removes a calendar.

## Scan

No scan was run; none was to hand.

## Contract

- **Baseline:** four flows, 63 states; one high, one medium, two low.
- **Trade-off:** real screen reader use stays unknown, so a worse problem may be hidden. [I]
- **Confidence:** medium (0.6). A session with a daily screen reader user would raise it.
- **Check date:** 2027-05-12, the last day the pilot can start (DEC-009). Read then: is A01 gone?

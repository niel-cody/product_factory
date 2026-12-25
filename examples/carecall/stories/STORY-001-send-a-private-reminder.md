---
id: STORY-001
type: story
title: Send a reminder that gives nothing away
status: draft
station: stories
owner: Leila Okoro
links: [PRD-001]
sources: [prds/PRD-001-private-reminders.md]
updated: 2027-02-16
graded: pass
light: green
---

# Send a reminder that gives nothing away

## Story

As PER-001, the patient whose phone is not private, I want a reminder that shows only a day and a time, so that nobody nearby learns what my visit is for.

Size: M, about three days.

## Acceptance criteria

- [ ] @STORY-001 @AC1 Given a due appointment and reminders on, When it is 10:00 am clinic time the day before, Then the patient's phone gets "Reminder: Tue 9 Mar, 10:20 am. Questions? Ask the place you booked with. Reply STOP to end these.", with their own day and time. (PRD-001: Rule 1, Rule 3)
- [ ] @STORY-001 @AC2 Given any reminder, When it arrives, Then it comes from the one fixed number, with no sender name. (PRD-001: Rule 2)
- [ ] @STORY-001 @AC3 Given reminders off, or no mobile number, When the reminder time comes, Then nothing is sent. (PRD-001: Rule 3)
- [ ] @STORY-001 @AC4 Given an appointment booked after its reminder time, When it is saved, Then no reminder is sent. (PRD-001: Rule 4)
- [ ] @STORY-001 @AC5 Given an appointment cancelled before its reminder time, When that time comes, Then nothing is sent. (PRD-001: Rule 5)
- [ ] @STORY-001 @AC6 Given a patient whose reminders were on before this release, When their next reminder goes, Then it uses the private words. (PRD-001: Rule 6) open: Q1
- [ ] @STORY-001 @AC7 Given a week has ended, When the practice manager opens the count, Then it shows due and missed appointments for reminders on, off and stopped by text, with no names. (PRD-001: Rule 16)

## Examples

The appointment is Tuesday 9 March 2027, 10:20 am (Rule 1's own example). Other values are illustrative.

| ID | AC | Given | When | Then | Source |
|---|---|---|---|---|---|
| E1 | AC1 | Reminders on | Mon 8 Mar, 10:00 am | AC1's words arrive | Rules 1, 3 |
| E2 | AC2 | Reminders on | The text arrives | A number, no name | Rule 2 |
| E3 | AC3 | Reminders off | Mon 8 Mar, 10:00 am | Nothing | Rule 3 |
| E4 | AC4 | Booked Mon 8 Mar, 10:01 am | Saved | Nothing | Rule 4; time illustrative |
| E5 | AC5 | Cancelled Mon 8 Mar, 9:59 am | 10:00 am | Nothing | Rule 5; time illustrative |
| E6 | AC6 | On since 2026 | Mon 8 Mar, 10:00 am | AC1's words, not the old ones | Rule 6; year illustrative |
| E7 | AC7 | On: 130 due, 9 missed. Off: 40 due, 8 missed. Stopped: 0 | Week ends | Those six figures, no names | Rule 16; figures illustrative |

## Out of scope

- Asking for a yes: STORY-002.
- What a reply does: STORY-003.
- Reminders for carers: a later PRD.

## Open questions

None of its own. In the PRD, Q1 and Q3 hold the launch. Q2 holds the Value test, which must pass before the build.

## Build brief

**What to build.** Replace the template, send from one number, and add the weekly count.

**Must hold.**
- Nothing goes to a real patient until Q1, Q2 and Q3 are answered and STORY-003 is built (D7).
- The visit type, clinician and clinic never reach the text, even as a fallback (Rule 1).

**Tests to write first.** Name each by story and criterion.
- Unit, AC1: the words match, letter for letter. Fails if E1 shows anything more.
- Integration, AC2 and AC6: sender and words for a patient already on. Fails if E2 shows a name or E6 the old text.
- Integration, AC3, AC4 and AC5: nothing is sent. Fails if E3, E4 or E5 sends.
- Integration, AC7: the count adds up. Fails if E7 shows a name.

**Do not touch.** Booking and cancelling.

**Done.** Leila Okoro and Tom Brandt approve the tests before the build starts, every test passes in the build checks, and Tom Brandt signs off.

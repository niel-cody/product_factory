---
id: STORY-003
type: story
title: Stop reminders by text without giving anything away
status: draft
station: stories
owner: Leila Okoro
links: [PRD-001, STORY-001, STORY-002]
sources: [prds/PRD-001-private-reminders.md]
updated: 2027-02-16
graded: pass
light: green
---

# Stop reminders by text without giving anything away

## Story

As PER-001, the patient whose phone is not private, I want a reply to stop the texts, and no answer to name anyone, so that whoever holds my phone learns no more from replying or ringing.

Size: M, about four days.

## Acceptance criteria

- [ ] @STORY-003 @AC1 Given reminders on, When STOP arrives in any mix of capitals, with or without spaces around it, Then reminders go off at once and the answer is "Done. No more reminders." (PRD-001: Rule 10)
- [ ] @STORY-003 @AC2 Given two patients share a number, When STOP arrives from it, Then reminders go off for both. (PRD-001: Rule 11)
- [ ] @STORY-003 @AC3 Given a reminder was sent, When any other reply arrives, Then the answer is "This number cannot read replies. Ask the place you booked with.", reminders stay on and the reply is not kept. (PRD-001: Rule 12)
- [ ] @STORY-003 @AC4 Given a patient was stopped by text, When the receptionist opens their record, Then it reads "Stopped by text on 3 Mar. Ask in person only.", with the date of that STOP. (PRD-001: Rule 13)
- [ ] @STORY-003 @AC5 Given that patient is at the desk, When the receptionist asks, out of others' hearing, "Did you send the STOP? We count the answer without your name." and hears no, Then that week's count goes up by one and the record holds nothing about who sent it. (PRD-001: Rule 14)
- [ ] @STORY-003 @AC6 Given a week has ended, When the count is opened, Then it shows how many patients said they did not send their STOP, as a total only. (PRD-001: Rule 17) open: Q3
- [ ] @STORY-003 @AC7 Given anyone has the number, When they ring it, Then they hear "This number cannot take calls. Ask the place you booked with." and the call is not recorded. (PRD-001: Rule 18)
- [ ] @STORY-003 @AC8 Given the practice manager or the lead doctor, When they try to add to that count, Then it stays as it was and they see "Only the front desk can count this." (PRD-001: row 4)

## Examples

The date in E4 is Rule 13's own. Other values are illustrative.

| ID | AC | Given | When | Then | Source |
|---|---|---|---|---|---|
| E1 | AC1 | On | " Stop " | Off, with AC1's words | Rule 10 |
| E2 | AC3 | On | "Stop it" | On, with AC3's words | Rule 12 |
| E3 | AC2 | Two patients, one number | "STOP" | Both off, one answer | Rules 10, 11 |
| E4 | AC4 | STOP on 3 March | Record opened | AC4's words | Rule 13 |
| E5 | AC3 | On | "Who is this?" | On, AC3's words, nothing kept | Rule 12 |
| E6 | AC5 | E4's patient at the desk | Says a partner sent it | Count up by one, nothing on the record | Rule 14 |
| E7 | AC6 | Three stopped patients asked, only E6's says no | Week ends | 1, and no name | Rule 17 |
| E8 | AC7 | A relative has the number | Rings it | AC7's words | Rule 18 |
| E9 | AC8 | Practice manager, count at 1 | Adds one | 1, with AC8's words | row 4 |

## Out of scope

- Turning reminders back on: STORY-002, with a new yes.
- Confirming or cancelling by reply: a later PRD, if ever. PRD-001 leaves it out.

## Open questions

None of its own.

## Build brief

**What to build.** Read replies to the fixed number, answer calls, act on STOP, and show the desk what happened.

**Must hold.**
- No answer names the clinic, a patient or how many share the number (Rules 10 to 12).
- Nothing prompts the desk to ring or text a stopped patient (Rule 13).
- No log holds a reply's text (Rule 12).

**Tests to write first.** Name each by story and criterion.
- Unit, AC1 and AC3: what counts as STOP. Fails if E1 stays on or E2 goes off.
- Integration, AC2: a shared number. Fails if E3 leaves one patient on.
- Integration, AC3: the reply is gone. Fails if E5's words are found anywhere.
- Integration, AC4, AC5, AC6 and AC8: from STOP to count. Fails if E6 leaves a note, or E9 shows 2.
- Integration, AC7: ring the number. Fails if E8 hears the clinic's name.

**Do not touch.** The reminder's words.

**Done.** Leila Okoro and Tom Brandt approve the tests before the build starts, every test passes in the build checks, and Tom Brandt signs off.

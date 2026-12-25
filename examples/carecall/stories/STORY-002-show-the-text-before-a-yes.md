---
id: STORY-002
type: story
title: Show the patient the text before their yes
status: draft
station: stories
owner: Leila Okoro
links: [PRD-001, STORY-001]
sources: [prds/PRD-001-private-reminders.md]
updated: 2027-02-16
graded: pass
light: green
---

# Show the patient the text before their yes

## Story

As PER-002, the receptionist who chases the gaps (proto-persona), I want to show a patient the exact text before I ask, so that they can say yes to something they have seen.

Size: M, about three days.

## Acceptance criteria

- [ ] @STORY-002 @AC1 Given a patient at the desk with reminders off, When the receptionist opens the question, Then the screen shows the exact reminder, the sending number and "This is the whole text, and the number it comes from. Other patients here get texts from the same number, so they may know it. Shall we send you these? We keep your answer and today's date for as long as we keep your record." (PRD-001: Rule 7, Rule 9)
- [ ] @STORY-002 @AC2 Given that screen, When the receptionist records a yes, Then reminders are on. (PRD-001: Rule 7)
- [ ] @STORY-002 @AC3 Given that screen, When the receptionist records a no, Then reminders stay off and the booking is unchanged. (PRD-001: Rule 8)
- [ ] @STORY-002 @AC4 Given an answer was recorded, When the record is opened, Then it holds the answer and its date, with nowhere to write a reason. (PRD-001: Rule 9)
- [ ] @STORY-002 @AC5 Given reminders on, When the patient's mobile number changes, Then reminders go off until a new yes. (PRD-001: Rule 15)
- [ ] @STORY-002 @AC6 Given the practice manager is signed in, When they try to turn reminders on or off, Then nothing changes and they see "Only the front desk can turn this on, with the patient there." or "Only the front desk can change this." (PRD-001: row 1, row 2)
- [ ] @STORY-002 @AC7 Given a patient's record is deleted, When the deletion ends, Then their answer and its date are gone too. (PRD-001: Rule 9)
- [ ] @STORY-002 @AC8 Given reminders on and the patient at the desk, When they ask for the texts to stop, Then the receptionist turns reminders off, and the record keeps a no and its date. (PRD-001: row 2, Rule 9)

## Examples

All values are illustrative.

| ID | AC | Given | When | Then | Source |
|---|---|---|---|---|---|
| E1 | AC1 | Reminders off | The question opens | AC1's words, the text and the number | Rule 7 |
| E2 | AC2 | E1's screen | Yes, 15 Mar | On | Rule 7 |
| E3 | AC3 | E1's screen, booked 18 Mar | No, 15 Mar | Off, 18 Mar still booked | Rule 8 |
| E4 | AC4 | E3's patient | Record opened | "No, 15 Mar" and no reason | Rule 9 |
| E5 | AC5 | On | Last digit of the number changes | Off | Rule 15 |
| E6 | AC6 | Practice manager | Turns reminders on | Off, with AC6's first words | row 1 |
| E7 | AC7 | E2's patient | Record deleted | No answer, no date | Rule 9 |
| E8 | AC8 | On since 15 Mar | Asks to stop, 22 Mar | Off, "No, 22 Mar" | row 2, Rule 9 |
| E9 | AC6 | On, practice manager | Turns reminders off | On, with AC6's second words | row 2 |

## Out of scope

- Sending the reminder: STORY-001.
- Asking a stopped patient who sent the STOP: STORY-003.
- A yes from a carer: a later PRD.

## Open questions

None.

## Build brief

**What to build.** One screen at the desk that replaces the tick.

**Must hold.**
- The screen shows the live template and number, never a typed copy, so the patient sees what will be sent (Rule 7).
- One screen, one question.

**Tests to write first.** Name each by story and criterion.
- Integration, AC2, AC3 and AC4: each answer and what is kept. Fails if E3 moves the booking or E4 holds a reason.
- Integration, AC5 and AC7: a changed number and a deleted record. Fails if E5 stays on or E7 leaves a date.
- Integration, AC6 and AC8: who can turn reminders off. Fails if E6 or E9 changes anything, or E8 stays on.
- End to end, AC1: open the question. Fails if E1's text differs from the one sent.

**Do not touch.** The rest of the patient record.

**Done.** Leila Okoro and Tom Brandt approve the tests before the build starts, every test passes in the build checks, and Tom Brandt signs off.
